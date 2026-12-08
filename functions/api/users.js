import { jsonResponse } from './_auth.js';

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const rawQ = (url.searchParams.get('q') || '').trim().toLowerCase();
  const cleanQ = rawQ.replace(/^@+/, '');

  let results;
  if (cleanQ) {
    const pattern = `%${cleanQ}%`;
    const res = await env.DB.prepare(
      'SELECT id, username, display_name, bio, avatar_url, banner_url, dm_open FROM users WHERE LOWER(username) LIKE ? OR LOWER(display_name) LIKE ? ORDER BY id DESC LIMIT 50'
    ).bind(pattern, pattern).all();
    results = res.results;
  } else {
    const res = await env.DB.prepare(
      'SELECT id, username, display_name, bio, avatar_url, banner_url, dm_open FROM users ORDER BY id DESC LIMIT 100'
    ).all();
    results = res.results;
  }

  return jsonResponse({ users: results || [] });
}
