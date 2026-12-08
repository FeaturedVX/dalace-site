async function loadUser() {
  try {
    const res = await fetch('/api/me');
    const data = await res.json();
    if (data.loggedIn) {
      const u = data.user;
      const avatarEl = document.getElementById('userAvatar');
      if (u.avatar) avatarEl.src = u.avatar;
      
      document.getElementById('userName').textContent = u.steamName || 'Игрок';
      document.getElementById('userChip').style.display = 'flex';
      document.getElementById('loginBtn').style.display = 'none';
    }
  } catch (e) { console.warn('user load error', e); }
}
loadUser();