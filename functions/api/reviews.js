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

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ reviews: [] });
  const { results } = await env.DB.prepare(
    'SELECT id, steam_id, steam_name, avatar, profile_url, rating, content, created_at FROM reviews ORDER BY id DESC LIMIT 50'
  ).all();
  return json({ reviews: results || [] });
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: 'База данных DB не подключена' }, 500);

  const cookieVal = getCookie(request.headers.get('cookie'), 'dalace_user');
  if (!cookieVal) return json({ error: 'Войдите через Steam, чтобы оставить отзыв' }, 401);

  let user;
  try {
    user = JSON.parse(fromBase64(cookieVal));
  } catch {
    return json({ error: 'Ошибка сессии, перезайдите через Steam' }, 401);
  }

  const body = await request.json().catch(() => ({}));
  const content = (body.content || '').trim();
  const rating = Math.min(5, Math.max(1, parseInt(body.rating || '5', 10)));

  if (content.length < 3 || content.length > 600) {
    return json({ error: 'Текст отзыва должен быть от 3 до 600 символов' }, 400);
  }

  await env.DB.prepare(
    'INSERT INTO reviews (steam_id, steam_name, avatar, profile_url, rating, content) VALUES (?, ?, ?, ?, ?, ?)'
  ).bind(
    String(user.id || ''),
    String(user.steamName || 'Player'),
    String(user.avatar || ''),
    String(user.profileUrl || ''),
    rating,
    content
  ).run();

  return json({ ok: true });
}
