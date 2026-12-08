function getCookie(header, name) {
  if (!header) return null;
  const match = header.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : null;
}

function fromBase64(b64) {
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  return btoa(String.fromCharCode(...bytes));
}

export async function onRequest({ request }) {
  if (request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  const cookieVal = getCookie(request.headers.get('cookie'), 'dalace_user');
  if (!cookieVal) return new Response('Unauthorized', { status: 401 });

  let user;
  try {
    user = JSON.parse(fromBase64(cookieVal));
  } catch {
    return new Response('Unauthorized', { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  if (typeof body.bio === 'string' && body.bio.length <= 300) {
    user.bio = body.bio;
  }

  const newCookie = toBase64(JSON.stringify(user));
  return new Response(JSON.stringify({ ok: true, user }), {
    status: 200,
    headers: {
      'Set-Cookie': `dalace_user=${newCookie}; Path=/; Max-Age=${7 * 24 * 60 * 60}; SameSite=Lax; Secure`,
      'Content-Type': 'application/json'
    }
  });
}
