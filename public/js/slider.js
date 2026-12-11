const NEWS_COUNT = 2;
let currentSlide = 0;
let slideInterval;

async function initSlider() {
  const track = document.getElementById('sliderTrack');
  const dotsContainer = document.getElementById('sliderDots');
  if (!track) return;

  const items = [];
  for (let i = 0; i < NEWS_COUNT; i++) {
    const idx = String(i).padStart(2, '0');
    try {
      const res = await fetch(`/assets/news/news_${idx}.js`);
      if (!res.ok) continue;
      const text = await res.text();
      
      // Парсим файл как чистый JSON
      const json = text.replace(/^window\.__news\s*=\s*/, '').replace(/;\s*$/, '');
      const news = JSON.parse(json);
      
      news.image = `/assets/news/news_${idx}.png`;
      items.push(news);
    } catch (e) { console.warn('news error', idx, e); }
  }

  if (items.length === 0) {
    track.innerHTML = '<div style="padding: 40px; text-align: center; color: var(--muted);">Новостей пока нет</div>';
    return;
  }

  // Рендерим слайды ровно в том порядке, в котором они загрузились (00, 01)
  track.innerHTML = items.map(n => `
    <div class="slide">
      <div class="slide-content">
        <div class="slide-img" style="background-image: url('${n.image}')"></div>
        <div class="slide-text">
          <div class="news-date">${n.date}</div>
          <h3>${n.title}</h3>
          <p>${n.text}</p>
        </div>
      </div>
    </div>
  `).join('');

  dotsContainer.innerHTML = items.map((_, i) => 
    `<button class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></button>`
  ).join('');

  const dots = document.querySelectorAll('.slider-dot');
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.index));
      resetTimer();
    });
  });

  goToSlide(0);
  startTimer();
}

function goToSlide(index) {
  const track = document.getElementById('sliderTrack');
  const dots = document.querySelectorAll('.slider-dot');
  
  currentSlide = index;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  
  dots.forEach(d => d.classList.remove('active'));
  if (dots[currentSlide]) dots[currentSlide].classList.add('active');
}

function nextSlide() {
  const track = document.getElementById('sliderTrack');
  const totalSlides = track.children.length;
  if (totalSlides === 0) return;
  
  currentSlide = (currentSlide + 1) % totalSlides;
  goToSlide(currentSlide);
}

function startTimer() {
  slideInterval = setInterval(nextSlide, 5000);
}

function resetTimer() {
  clearInterval(slideInterval);
  startTimer();
}

initSlider();
