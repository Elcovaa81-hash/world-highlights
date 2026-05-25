// ============================================================
// js/filter.js — фильтрация карточек стран по континентам
// Подключается только на странице countries.html
// ============================================================
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const filterBar   = document.getElementById('filterBar');
  const grid        = document.getElementById('countriesGrid');
  const countLabel  = document.getElementById('countLabel');
  const emptyState  = document.getElementById('emptyState');

  if (!filterBar || !grid) return;

  const filterBtns   = filterBar.querySelectorAll('.filter-btn');
  const allCards     = grid.querySelectorAll('.card[data-continent]');

  // ── Применить фильтр по URL-параметру при загрузке ──────
  const params = new URLSearchParams(window.location.search);
  const initialFilter = params.get('continent') || 'all';
  applyFilter(initialFilter);

  // Отметить активную кнопку
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === initialFilter);
  });

  // ── Обработка кликов ─────────────────────────────────────
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  });

  // ── Функция фильтрации ───────────────────────────────────
  function applyFilter(value) {
    let visibleCount = 0;

    allCards.forEach(card => {
      const match = value === 'all' || card.dataset.continent === value;

      if (match) {
        card.style.display = '';
        // Небольшая задержка для плавного появления
        requestAnimationFrame(() => card.classList.add('visible'));
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    // Обновить счётчик
    if (countLabel) countLabel.textContent = visibleCount;

    // Показать/скрыть empty state
    if (emptyState) {
      emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

});
