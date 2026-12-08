const NEWS_COUNT = 2;
async function loadNews() {
  const grid = document.getElementById('newsGrid');
  if (!grid) return;
  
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