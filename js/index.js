'use strict';

// Данные календаря.
const events = [
    { series: 'Formula 1', name: 'Гран-при Лас-Вегаса', venue: 'Лас-Вегас, США', dates: '19–21 ноября 2026', end: '2026-11-21' },
    { series: 'FIA GT', name: 'Гран-при Макао (GT World Cup)', venue: 'Макао', dates: '19–22 ноября 2026', end: '2026-11-22' },
    { series: 'Formula 1', name: 'Гран-при Катара', venue: 'Лусаил, Катар', dates: '27–29 ноября 2026', end: '2026-11-29' },
    { series: 'Formula 1', name: 'Гран-при Абу-Даби', venue: 'Яс-Марина, ОАЭ', dates: '4–6 декабря 2026', end: '2026-12-06' },
    { series: 'FIA WRC', name: 'Ралли Монте-Карло', venue: 'Монако, Французские Альпы', dates: '21–24 января 2027', end: '2027-01-24' },
    { series: 'FIA WEC', name: '1812 км Катара', venue: 'Лусаил, Катар', dates: '25–27 марта 2027', end: '2027-03-27' }
];

const list = document.getElementById('schedule-list');
const filters = document.getElementById('schedule-filters');
let currentSeries = 'all';

function renderSchedule() {
    const now = Date.now();
    // Завершённые этапы не показываем.
    const rows = events.filter(e =>
        (currentSeries === 'all' || e.series === currentSeries) &&
        new Date(e.end + 'T23:59:59').getTime() >= now);

    list.innerHTML = rows.length
        ? rows.map(e => `<li class="event">
            <span>${e.dates}</span>
            <strong>${e.name}</strong>
            <span class="series">${e.series}</span>
            <span class="venue">${e.venue}</span>
            <a class="buy" href="tickets.html">Билеты</a>
          </li>`).join('')
        : '<li class="empty">В этой серии нет ближайших этапов.</li>';
}

filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    currentSeries = button.dataset.filter;
    filters.querySelectorAll('button').forEach(b => {
        b.classList.toggle('active', b === button);
        b.setAttribute('aria-pressed', String(b === button));
    });
    renderSchedule();
});

renderSchedule();
