const builds = {
  main: [
    { year: 'Main', label: 'Основная сборка', tag: 'Рекомендуется', links: [
        { text: 'Скачать (Новая версия)', url: 'https://drive.google.com/file/d/1sS8XDsbQasimrfo5POhTxtZ3LCW06v6N/view?usp=sharing' },
        { text: 'Скачать (Старая версия)', url: 'https://drive.google.com/file/d/1sH7G2zQFCNMNnT-QYfrygtTfbVVt0Lzq/view?usp=sharing' }
      ]
    }
  ],
  separate: [
    { year: '2021', label: 'CS:GO 2021', links: [
        { text: 'Скачать (Telegram)', url: 'https://t.me/dalace_client/309' },
        { text: 'Зеркало (Google Drive)', url: 'https://drive.google.com/file/d/13vYFeFvEEl21t1KAU9-VrJm3dXPZtkI6/view?usp=sharing' }
      ] 
    },
    { year: '2020', label: 'CS:GO 2020', links: [
        { text: 'Скачать (Telegram)', url: 'https://t.me/dalace_client/272' },
        { text: 'Зеркало (Google Drive)', url: 'https://drive.google.com/file/d/1TPdkbKkLSfG63p_YurfOnq7Yekuc-4l8/view?usp=sharing' }
      ] 
    },
    { year: '2019', label: 'CS:GO 2019', links: [
        { text: 'Скачать (Telegram)', url: 'https://t.me/dalace_client/262' },
        { text: 'Зеркало (Google Drive)', url: 'https://drive.google.com/file/d/1jpprOhmmCaM-hFyWvuFFPmuofgz6Ossg/view?usp=sharing' }
      ] 
    },
    { year: '2018', label: 'CS:GO 2018', links: [
        { text: 'Зеркало (Google Drive)', url: 'https://drive.google.com/file/d/1X2uynuZVjO8YvLkZZDOIEpjwia0FC_q0/view?usp=sharing' }
      ] 
    },
    { year: '2017', label: 'CS:GO 2017', links: [
        { text: 'Зеркало (Google Drive)', url: 'https://drive.google.com/file/d/1-Oiwh18H9wsRP3OBF549b4qpAkAeij57/view?usp=sharing' }
      ] 
    },
    { year: '2016', label: 'CS:GO 2016', links: [
        { text: 'Зеркало (Google Drive)', url: 'https://drive.google.com/file/d/1Cxsz-3d0a6uJxumOcA16e-xRH9BHl43m/view?usp=sharing' }
      ] 
    }
  ],
  depot: [
    { year: '2022', label: 'CS:GO 2022 (депот)', tag: 'Console', instruction: 'depot2022' },
    { year: '2021', label: 'CS:GO 2021 (депот)', tag: 'Console', instruction: 'depot2021' }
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
  if (!mainEl) return;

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

document.getElementById('modalBack')?.addEventListener('click', (e) => {
  if (e.target.id === 'modalBack') e.target.classList.remove('open');
});

renderBuilds();