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
      // Загружаем новость как скрипт (это надежнее для Cloudflare)
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = `/assets/news/news_${idx}.js?t=${Date.now()}`; // t=... чтобы кэш не мешал
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });

      // Данные теперь лежат в глобальной переменной window.__news
      if (window.__news) {
        const news = window.__news;
        news.image = `/assets/news/news_${idx}.png`;
        items.push(news);
      }
    } catch (e) { 
      console.warn('news error', idx, e); 
    }
  }

  // Сортировка по дате (новые сверху)
  items.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (items.length === 0) {
    track.innerHTML = '<div style="padding: 40px; text-align: center; color: var(--muted);">Новостей пока нет</div>';
    return;
  }

  // Рендер слайдов
  track.innerHTML = items.map(n => `
    <div class="slide">
      <div class="slide-content">
        <div class="slide-img" style="background-image: url('${n.image}')"></div>
        <div class="slide-text">
          <div class="news-date">${n.date}</div>
          <h3>${n.title || 'Заголовок'}</h3>
          <p>${n.text || 'Описание новости'}</p>
        </div>
      </div>
    </div>
  `).join('');

  // Рендер точек
  dotsContainer.innerHTML = items.map((_, i) => 
    `<button class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></button>`
  ).join('');

  // Обработчики
  const dots = document.querySelectorAll('.slider-dot');
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.index));
      resetTimer();
    });
  });

  // Запуск таймера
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
