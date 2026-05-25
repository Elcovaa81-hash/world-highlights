// ============================================================
// js/place.js — рендер страницы отдельной достопримечательности
// Читает ?id=... из URL и строит страницу из данных data.js
// ============================================================
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const container = document.getElementById('pageContent');
  if (!container) return;

  const params  = new URLSearchParams(window.location.search);
  const placeId = params.get('id');
  const place   = PLACES[placeId];

  // Если место не найдено
  if (!place) {
    container.innerHTML = `
      <section class="section">
        <div class="container" style="text-align:center;padding:var(--gap-xl) 0">
          <div style="font-size:4rem;margin-bottom:var(--gap-sm)">🔍</div>
          <h1 style="font-family:var(--font-display);color:var(--navy)">Место не найдено</h1>
          <p style="color:var(--text-muted);margin:var(--gap-sm) 0 var(--gap-lg)">
            Выберите место из каталога страны.
          </p>
          <a href="countries.html" class="btn btn-primary">Все страны</a>
        </div>
      </section>`;
    return;
  }

  // Найти родительскую страну
  const country = COUNTRIES[place.countryId];
  document.title = `${place.name} — World Highlights`;

  // Советы
  const tipsHTML = (place.tips || []).map(tip => `
    <li class="tip-item">
      <span class="tip-icon">💡</span>
      <span>${tip}</span>
    </li>`).join('');

  // Рендер
  container.innerHTML = `

    <!-- Фото-герой -->
    <section class="place-hero">
      <div class="place-hero-bg"
           style="background-image:url('${place.cover}'), linear-gradient(135deg,var(--navy),#2B4A6B)">
        <div class="place-hero-overlay"></div>
      </div>
      <div class="container place-hero-content">
        <nav class="breadcrumb">
          <a href="index.html">Главная</a>
          <span>/</span>
          <a href="countries.html">Страны</a>
          <span>/</span>
          ${country ? `<a href="country.html?id=${country.id}">${country.name}</a>` : ''}
          <span>/</span>
          <span>${place.name}</span>
        </nav>
        <span class="place-type-badge">${place.type}</span>
        <h1 class="place-hero-title">${place.name}</h1>
        ${country ? `<p class="place-hero-country">${country.emoji} ${country.name}</p>` : ''}
      </div>
    </section>

    <!-- Мета -->
    <section class="section" style="padding-bottom:0">
      <div class="container">
        <div class="place-meta reveal">
          <span class="meta-chip">
            <span class="icon">🕐</span> ${place.duration}
          </span>
          <span class="meta-chip">
            <span class="icon">🥾</span> ${place.difficulty}
          </span>
          <span class="meta-chip">
            <span class="icon">📅</span> ${place.season}
          </span>
          ${country ? `<span class="meta-chip">
            <span class="icon">🌍</span> ${country.continentLabel}
          </span>` : ''}
        </div>
      </div>
    </section>

    <!-- Основной контент -->
    <section class="section">
      <div class="container place-layout">

        <!-- Левая колонка: текст -->
        <div class="place-main">
          <div class="reveal">
            <span class="section-label">Об этом месте</span>
            <h2 style="font-family:var(--font-display);font-size:1.6rem;color:var(--navy);margin-bottom:var(--gap-sm)">
              ${place.name}
            </h2>
            <p style="color:var(--text-muted);line-height:1.85;font-size:1.05rem">
              ${place.description}
            </p>
          </div>

          ${tipsHTML ? `
          <div class="tips-block reveal">
            <h3 class="tips-title">Советы путешественнику</h3>
            <ul class="tips-list">${tipsHTML}</ul>
          </div>` : ''}
        </div>

        <!-- Правая колонка: изображения + кнопка -->
        <aside class="place-sidebar">
          <div class="place-sidebar-imgs reveal">
            ${(place.images || [place.cover]).map((img, i) => `
              <div class="sidebar-img ${i === 0 ? 'sidebar-img--main' : ''}">
                <img src="${img}"
                     alt="${place.coverAlt}"
                     loading="${i === 0 ? 'eager' : 'lazy'}"
                     onerror="this.src='https://placehold.co/600x400/1A2E44/E8B86D?text=${encodeURIComponent(place.name)}'">
              </div>`).join('')}
          </div>

          ${country ? `
          <div class="sidebar-back reveal">
            <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:var(--gap-sm)">
              Больше мест в этой стране:
            </p>
            <a href="country.html?id=${country.id}" class="btn btn-primary" style="width:100%;justify-content:center">
              ${country.emoji} Все места в ${country.name}
            </a>
          </div>` : ''}
        </aside>

      </div>
    </section>

  `;

  // Анимации
  initReveal();

});

function initReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}
