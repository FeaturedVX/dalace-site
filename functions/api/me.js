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

export async function onRequest({ request }) {
  const cookieVal = getCookie(request.headers.get('cookie'), 'dalace_user');
  if (!cookieVal) {
    return new Response(JSON.stringify({ loggedIn: false }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const user = JSON.parse(fromBase64(cookieVal));
    return new Response(JSON.stringify({ loggedIn: true, user }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch {
    return new Response(JSON.stringify({ loggedIn: false }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
