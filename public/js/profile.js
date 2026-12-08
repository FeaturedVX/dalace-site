async function initProfile() {
  try {
    const res = await fetch('/api/me');
    const data = await res.json();

    if (data.loggedIn) {
      const u = data.user;
      document.getElementById('profileContent').style.display = 'block';
      
      if (u.avatar && u.avatar.trim() !== '') {
        document.getElementById('pAvatar').src = u.avatar;
      } else {
        document.getElementById('pAvatar').style.display = 'none';
      }
      
      document.getElementById('pSteamName').textContent = u.steamName || 'Игрок';
      document.getElementById('pSteamUrl').href = u.profileUrl;
      document.getElementById('bio').value = u.bio || '';
    } else {
      document.getElementById('notLogged').style.display = 'block';
    }
  } catch (e) { console.warn(e); }
}
initProfile();

document.getElementById('profileForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = document.getElementById('saveMsg');
  msg.textContent = 'Сохраняем...';
  msg.style.color = 'var(--muted)';

  const res = await fetch('/api/save-profile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bio: document.getElementById('bio').value.trim() })
  });

  if (res.ok) {
    msg.textContent = '✓ Сохранено';
    msg.style.color = 'var(--ok)';
  } else {
    msg.textContent = 'Ошибка сохранения';
    msg.style.color = '#ff6b6b';
  }
});