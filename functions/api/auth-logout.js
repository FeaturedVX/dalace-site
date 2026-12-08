export async function onRequest() {
  return new Response(null, {
    status: 302,
    headers: {
      Location: '/',
      'Set-Cookie': 'dalace_user=; Path=/; Max-Age=0; SameSite=Lax; Secure'
    }
  });
}
