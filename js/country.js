// ============================================================
// js/country.js — рендер страницы отдельной страны
// Читает ?id=... из URL и строит страницу из данных data.js
// ============================================================
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const container = document.getElementById('pageContent');
  if (!container) return;

  // Получить id страны из URL (?id=japan)
  const params    = new URLSearchParams(window.location.search);
  const countryId = params.get('id');

  // Найти данные в базе
  const country = COUNTRIES[countryId];

  // Если страна не найдена — показать ошибку
  if (!country) {
    container.innerHTML = `
      <section class="section">
        <div class="container" style="text-align:center;padding:var(--gap-xl) 0">
          <div style="font-size:4rem;margin-bottom:var(--gap-sm)">🗺️</div>
          <h1 style="font-family:var(--font-display);color:var(--navy)">Страна не найдена</h1>
          <p style="color:var(--text-muted);margin:var(--gap-sm) 0 var(--gap-lg)">
            Попробуйте выбрать страну из каталога.
          </p>
          <a href="countries.html" class="btn btn-primary">Все страны</a>
        </div>
      </section>`;
    return;
  }

  // Обновить title страницы
  document.title = `${country.name} — World Highlights`;

  // Собрать карточки мест
  const placesHTML = country.places.map(placeId => {
    const place = PLACES[placeId];
    if (!place) return '';
    return `
      <div class="card reveal">
        <div class="card-media">
          <img src="${place.cover}"
               alt="${place.coverAlt}"
               loading="lazy"
               onerror="this.src='https://placehold.co/600x400/1A2E44/E8B86D?text=${encodeURIComponent(place.name)}'">
          <span class="card-tag">${place.type}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${place.name}</h3>
          <p class="card-text">${place.description}</p>
          <div style="display:flex;gap:var(--gap-xs);flex-wrap:wrap;margin-bottom:var(--gap-sm)">
            <span class="meta-chip"><span class="icon">🕐</span>${place.duration}</span>
            <span class="meta-chip"><span class="icon">📅</span>${place.season}</span>
          </div>
          <a href="place.html?id=${place.id}" class="card-link">Подробнее</a>
        </div>
      </div>`;
  }).join('');

  // Рендерить страницу
  container.innerHTML = `

    <!-- Hero страны -->
    <section class="country-hero">
      <div class="country-hero-bg"
           style="background-image:url('${country.cover}'), linear-gradient(135deg,var(--navy),var(--navy-light))">
        <div class="country-hero-overlay"></div>
      </div>
      <div class="container country-hero-content">
        <nav class="breadcrumb">
          <a href="index.html">Главная</a>
          <span>/</span>
          <a href="countries.html">Страны</a>
          <span>/</span>
          <span>${country.name}</span>
        </nav>
        <div class="country-hero-flag">${country.emoji}</div>
        <h1 class="country-hero-title">${country.name}</h1>
        <span class="country-hero-continent">${country.continentLabel}</span>
      </div>
    </section>

    <!-- Инфо-карточки -->
    <section class="section" style="padding-bottom:0">
      <div class="container">
        <div class="country-meta-row reveal">
          <div class="country-meta-item">
            <span class="country-meta-icon">🏛</span>
            <div>
              <span class="country-meta-label">Столица</span>
              <strong class="country-meta-value">${country.capital}</strong>
            </div>
          </div>
          <div class="country-meta-item">
            <span class="country-meta-icon">🗣</span>
            <div>
              <span class="country-meta-label">Язык</span>
              <strong class="country-meta-value">${country.language}</strong>
            </div>
          </div>
          <div class="country-meta-item">
            <span class="country-meta-icon">💰</span>
            <div>
              <span class="country-meta-label">Валюта</span>
              <strong class="country-meta-value">${country.currency}</strong>
            </div>
          </div>
          <div class="country-meta-item">
            <span class="country-meta-icon">🌤</span>
            <div>
              <span class="country-meta-label">Лучшее время</span>
              <strong class="country-meta-value">${country.bestTime}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Описание -->
    <section class="section" style="padding-bottom:0">
      <div class="container">
        <div class="country-description reveal">
          <span class="section-label">О стране</span>
          <p>${country.description}</p>
        </div>
      </div>
    </section>

    <!-- Места -->
    <section class="section">
      <div class="container">
        <span class="section-label reveal">Что посмотреть</span>
        <h2 class="section-title reveal">Лучшие места</h2>
        <div class="cards-grid cards-grid--3">
          ${placesHTML}
        </div>
      </div>
    </section>

    <!-- Назад к каталогу -->
    <section class="section" style="padding-top:0;text-align:center">
      <a href="countries.html" class="btn btn-outline">← Все страны</a>
    </section>

  `;

  // Запустить анимации reveal для только что созданных элементов
  initReveal();

});

// ── Повторная инициализация анимаций ────────────────────────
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
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}
