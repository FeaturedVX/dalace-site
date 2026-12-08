function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  return btoa(String.fromCharCode(...bytes));
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const params = new URLSearchParams(url.search);
  params.set('openid.mode', 'check_authentication');

  const steamLoginUrl = ['https:/', 'steamcommunity.com', 'openid', 'login'].join('/');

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

  let avatar = '', steamName = 'Player';
  let profileUrl = ['https:/', 'steamcommunity.com', 'profiles', steamId].join('/');
  let realName = '', background = '';

  try {
    const apiKey = env.STEAM_API_KEY;
    if (apiKey) {
      const apiBase = ['https:/', 'https://steampowered.com', 'ISteamUser', 'GetPlayerSummaries', 'v2', ''].join('/');
      const apiUrl = `${apiBase}?key=${apiKey}&steamids=${steamId}`;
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
    }
  } catch (e) { console.error(e); }

  const userData = { id: steamId, steamName, avatar, profileUrl, realName, background, bio: '' };
  const cookieValue = toBase64(JSON.stringify(userData));

  return new Response(null, {
    status: 302,
    headers: {
      Location: '/profile.html',
      'Set-Cookie': `dalace_user=${cookieValue}; Path=/; Max-Age=${7 * 24 * 60 * 60}; SameSite=Lax; Secure`
    }
  });
}
