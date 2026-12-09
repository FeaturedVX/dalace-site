export async function onRequest({ request }) {
  const url = new URL(request.url);
  const base = url.origin;
  const returnTo = `${base}/api/auth-steam-return`;
  const realm = base;

  const openidNs = ['http:/', 'specs.openid.net', 'auth', '2.0'].join('/');
  const openidId = [openidNs, 'identifier_select'].join('/');
  const steamLoginUrl = ['https:/', 'steamcommunity.com', 'openid', 'login'].join('/');

  const params = new URLSearchParams({
    'openid.ns': openidNs,
    'openid.mode': 'checkid_setup',
    'openid.return_to': returnTo,
    'openid.realm': realm,
    'openid.identity': openidId,
    'openid.claimed_id': openidId
  });

  return new Response(null, {
    status: 302,
    headers: { Location: `${steamLoginUrl}?${params.toString()}` }
  });
}
