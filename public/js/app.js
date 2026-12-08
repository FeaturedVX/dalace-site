// ========== ЗАГРУЗКА ПОЛЬЗОВАТЕЛЯ ==========
async function loadUser() {
  try {
    const res = await fetch('/api/me');
    const data = await res.json();
    if (data.loggedIn) {
      const u = data.user;
      document.getElementById('userAvatar').src = u.avatar;
      document.getElementById('userName').textContent = u.steamName;
      document.getElementById('userChip').style.display = 'flex';
      document.getElementById('loginBtn').style.display = 'none';
    }
  } catch (e) { console.warn('user load error', e); }
}
loadUser();

// ========== НОВОСТИ ==========
const NEWS_COUNT = 2;
async function loadNews() {
  const grid = document.getElementById('newsGrid');
  const items = [];
  for (let i = 0; i < NEWS_COUNT; i++) {
    const idx = String(i).padStart(2, '0');
    try {
      const res = await fetch(`/assets/news/news_${idx}.js`);
      if (!res.ok) continue;
      const text = await res.text();
      const json = text.replace(/^window\.__news\s*=\s*/, '').replace(/;\s*$/, '');
      const news = JSON.parse(json);
      news.image = `/assets/news/news_${idx}.png`;
      items.push(news);
    } catch (e) { console.warn('news error', idx, e); }
  }
  items.sort((a, b) => new Date(b.date) - new Date(a.date));
  grid.innerHTML = items.map(n => `
    <article class="news-card">
      <img src="${n.image}" alt="${n.title}" onerror="this.style.display='none'">
      <div class="news-body">
        <div class="news-date">${n.date}</div>
        <h3>${n.title}</h3>
        <p>${n.text}</p>
      </div>
    </article>
  `).join('');
}
loadNews();

// ========== СБОРКИ ==========
const builds = {
  main: [
    { year: 'Main', label: 'Основная сборка', tag: 'Рекомендуется', links: [
        { text: 'Скачать (Telegram, новый)', url: 'https://t.me/dalace_client/299' },
        { text: 'Скачать (Telegram, старый)', url: 'https://t.me/dalace_client/123' },
        { text: 'Зеркало Google Drive (новая)', url: 'https://drive.google.com/file/d/1sS8XDsbQasimrfo5POhTxtZ3LCW06v6N/view?usp=sharing' },
        { text: 'Зеркало Google Drive (старая)', url: 'https://drive.google.com/file/d/1sH7G2zQFCNMNnT-QYfrygtTfbVVt0Lzq/view?usp=sharing' }
      ]
    }
  ],
  separate: [
    { year: '2021', label: 'CS:GO 2021', links: [{ text: 'Скачать', url: 'https://t.me/dalace_client/309' }] },
    { year: '2020', label: 'CS:GO 2020', links: [{ text: 'Скачать', url: 'https://t.me/dalace_client/272' }, { text: 'GDrive', url: 'https://drive.google.com/file/d/1TPdkbKkLSfG63p_YurfOnq7Yekuc-4l8/view?usp=sharing' }] },
    { year: '2019', label: 'CS:GO 2019', links: [{ text: 'Скачать', url: 'https://t.me/dalace_client/262' }, { text: 'GDrive', url: 'https://drive.google.com/file/d/1jpprOhmmCaM-hFyWvuFFPmuofgz6Ossg/view?usp=sharing' }] },
    { year: '2018', label: 'CS:GO 2018', links: [{ text: 'GDrive', url: 'https://drive.google.com/file/d/1X2uynuZVjO8YvLkZZDOIEpjwia0FC_q0/view?usp=sharing' }] },
    { year: '2017', label: 'CS:GO 2017', links: [{ text: 'GDrive', url: 'https://drive.google.com/file/d/1-Oiwh18H9wsRP3OBF549b4qpAkAeij57/view?usp=sharing' }] },
    { year: '2016', label: 'CS:GO 2016', links: [{ text: 'GDrive', url: 'https://drive.google.com/file/d/1Cxsz-3d0a6uJxumOcA16e-xRH9BHl43m/view?usp=sharing' }] }
  ],
  depot: [
    { year: '2022', label: 'CS:GO 2022', tag: 'Console', instruction: 'depot2022' },
    { year: '2021', label: 'CS:GO 2021', tag: 'Console', instruction: 'depot2021' }
  ]
};

const depotInstructions = {
  depot2022: {
    title: 'CS:GO 2022 — через консоль Steam',
    html: `
      <p>Включаем консоль в Steam: <code>Win + R</code> → <code>steam://open/console</code></p>
      <pre>download_depot 730 731 3517056650044463305\ndownload_depot 730 732 2009524859447497596</pre>
      <p>Скиньте содержимое папок 731 и 732 в любую папку. Путь: <code>C:\\Program Files (x86)\\Steam\\steamapps\\content\\app_730</code></p>
      <p>Добавьте как стороннюю игру. Рекомендую <a href="https://github.com/mikkokko/csgo_gc" target="_blank">CS:GO GC от Mikko</a>.</p>
    `
  },
  depot2021: {
    title: 'CS:GO 2021 — через консоль Steam',
    html: `
      <p>Включаем консоль в Steam: <code>Win + R</code> → <code>steam://open/console</code></p>
      <pre>download_depot 730 731 1886108042584539124\ndownload_depot 730 732 4825420768191060692</pre>
      <p>Скиньте содержимое папок 731 и 732 в любую папку. Путь: <code>C:\\Program Files (x86)\\Steam\\steamapps\\content\\app_730</code></p>
      <p>Добавьте как стороннюю игру. Рекомендую <a href="https://github.com/mikkokko/csgo_gc" target="_blank">CS:GO GC от Mikko</a>.</p>
    `
  }
};

function renderBuilds() {
  const mainEl = document.getElementById('mainBuilds');
  const sepEl = document.getElementById('separateBuilds');
  const depEl = document.getElementById('depotBuilds');

  mainEl.innerHTML = builds.main.map(b => `
    <div class="build-tile main-tile" data-build='${JSON.stringify(b)}'>
      <div><div class="year">${b.year}</div><div class="label">${b.label}</div></div>
      <div class="tag">${b.tag}</div>
    </div>
  `).join('');
  
  sepEl.innerHTML = builds.separate.map(b => `
    <div class="build-tile" data-build='${JSON.stringify(b)}'>
      <div><div class="year">${b.year}</div><div class="label">${b.label}</div></div>
      <div class="tag">Download</div>
    </div>
  `).join('');
  
  depEl.innerHTML = builds.depot.map(b => `
    <div class="build-tile" data-build='${JSON.stringify(b)}'>
      <div><div class="year">${b.year}</div><div class="label">${b.label}</div></div>
      <div class="tag">${b.tag}</div>
    </div>
  `).join('');

  document.querySelectorAll('.build-tile').forEach(tile => {
    tile.addEventListener('click', () => openBuildModal(JSON.parse(tile.dataset.build)));
  });
}

function openBuildModal(build) {
  const back = document.getElementById('modalBack');
  const content = document.getElementById('modalContent');
  if (build.instruction) {
    const ins = depotInstructions[build.instruction];
    content.innerHTML = `<h3>${ins.title}</h3>${ins.html}`;
  } else {
    const links = build.links.map(l => `<p><a class="modal-btn" href="${l.url}" target="_blank" rel="noopener">${l.text}</a></p>`).join('');
    content.innerHTML = `<h3>${build.label}</h3>${links}`;
  }
  back.classList.add('open');
}

document.getElementById('modalBack').addEventListener('click', (e) => {
  if (e.target.id === 'modalBack') e.target.classList.remove('open');
});

document.getElementById('downloadBtn').addEventListener('click', () => {
  const sec = document.getElementById('builds');
  sec.style.display = 'block';
  renderBuilds();
  sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
});