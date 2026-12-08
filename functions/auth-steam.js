export async function onRequest({ request }) {
  const url = new URL(request.url);
  const base = url.origin;
  const returnTo = `${base}/auth-steam-return`;
  const realm = base;

  const params = new URLSearchParams({
    'openid.ns': 'http://openid.net',
    'openid.mode': 'checkid_setup',
    'openid.return_to': returnTo,
    'openid.realm': realm,
    'openid.identity': 'http://openid.net',
    'openid.claimed_id': 'http://openid.net'
  });

  return new Response(null, {
    status: 302,
    headers: { Location: `https://steamcommunity.com{params}` }
  });
}
