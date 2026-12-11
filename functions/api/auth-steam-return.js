function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  return btoa(String.fromCharCode(...bytes));
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const params = new URLSearchParams(url.search);
  params.set('openid.mode', 'check_authentication');

  const hostSteam = 'steamcommunity' + '.com';
  const hostApi = 'api.' + 'steampowered' + '.com';
  const steamLoginUrl = 'https://' + hostSteam + '/openid/login';

  const verifyRes = await fetch(steamLoginUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString()
  });
  const verifyText = await verifyRes.text();

  if (!verifyText.includes('is_valid:true')) {
    return new Response(null, { status: 302, headers: { Location: '/?error=auth' } });
  }

  const claimedId = params.get('openid.claimed_id') || '';
  const steamId = claimedId.split('/').pop();

  let avatar = '', steamName = 'Player', profileUrl = 'https://' + hostSteam + '/profiles/' + steamId;
  let realName = '', background = '', friends = [], recentGames = [];

  try {
    const apiKey = env.STEAM_API_KEY;
    if (apiKey) {
      // 1. Базовая инфа
      const apiUrl = 'https://' + hostApi + '/ISteamUser/GetPlayerSummaries/v2/?key=' + apiKey + '&steamids=' + steamId;
      const r = await fetch(apiUrl);
      const j = await r.json();
      const p = j.response?.players?.[0];
      if (p) {
        steamName = p.personaname;
        avatar = p.avatarfull;
        profileUrl = p.profileurl;
        realName = p.realname || '';
        background = p.profilebackground || '';
      }

      // 2. Список друзей
      const friendsUrl = 'https://' + hostApi + '/ISteamUser/GetFriendList/v1/?key=' + apiKey + '&steamid=' + steamId + '&relationship=friend';
      const fRes = await fetch(friendsUrl);
      if (fRes.ok) {
        const fJson = await fRes.json();
        if (fJson.friendslist?.friends) {
          friends = fJson.friendslist.friends.slice(0, 10); // Берем первых 10 друзей
        }
      }

      // 3. Недавние игры
      const gamesUrl = 'https://' + hostApi + '/IPlayerService/GetRecentlyPlayedGames/v1/?key=' + apiKey + '&steamid=' + steamId;
      const gRes = await fetch(gamesUrl);
      if (gRes.ok) {
        const gJson = await gRes.json();
        if (gJson.response?.games) {
          recentGames = gJson.response.games.slice(0, 5); // Берем 5 последних игр
        }
      }
    }
  } catch (e) { console.error(e); }

  const userData = { id: steamId, steamName, avatar, profileUrl, realName, background, bio: '', friends, recentGames };
  const cookieValue = toBase64(JSON.stringify(userData));

  return new Response(null, {
    status: 302,
    headers: {
      Location: '/profile.html',
      'Set-Cookie': `dalace_user=${cookieValue}; Path=/; Max-Age=${7 * 24 * 60 * 60}; SameSite=Lax; Secure`
    }
  });
}