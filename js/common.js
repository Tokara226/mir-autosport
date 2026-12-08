'use strict';

// Общие элементы интерфейса всех пяти страниц.
const menu = document.getElementById('main-nav');
const menuButton = document.getElementById('burger-btn');
const themeButton = document.getElementById('theme-toggle-btn');
let dark = true;
try { dark = localStorage.getItem('race-theme') !== 'light'; } catch (_) {}
if (location.hash === '#dark') dark = true;
function applyTheme() {
    document.body.classList.toggle('dark-theme', dark);
    document.getElementById('theme-toggle-label').textContent = dark ? 'Светлая тема' : 'Тёмная тема';
    themeButton.setAttribute('aria-pressed', String(dark));
    try { localStorage.setItem('race-theme', dark ? 'dark' : 'light'); } catch (_) {}
    document.querySelectorAll('a[href$=".html"], a[href$=".html#dark"]').forEach(a => {
        a.setAttribute('href', a.getAttribute('href').split('#')[0] + (dark ? '#dark' : ''));
    });
}
applyTheme();
themeButton.addEventListener('click', () => {
    dark = !dark;
    applyTheme();
    try { history.replaceState(null, '', location.pathname + location.search + (dark ? '#dark' : '')); } catch (_) {}
});
menuButton.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', String(menu.classList.toggle('open')));
});
document.getElementById('back-to-top').addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));

// Local photo -> remote preview -> original. Never draw a replacement car.
function fallbackImage(img) {
    if (!img.getAttribute('src')) return;
    const stage = img.dataset.photoStage || '';
    if (img.dataset.remote && !stage) {
        img.dataset.photoStage = 'remote'; img.src = img.dataset.remote; return;
    }
    if (img.dataset.original && stage === 'remote' && img.src !== img.dataset.original) {
        img.dataset.photoStage = 'original'; img.src = img.dataset.original; return;
    }
    img.classList.add('photo-missing');
}
document.addEventListener('error', event => {
    if (event.target instanceof HTMLImageElement) fallbackImage(event.target);
}, true);
document.addEventListener('load', event => {
    if (event.target instanceof HTMLImageElement) event.target.classList.remove('photo-missing');
}, true);
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('img[src]').forEach(img => {
        if (img.complete && !img.naturalWidth) fallbackImage(img);
    });
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach(el => el.classList.remove('open'));
        menu.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
    }
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[role="button"]')) {
        event.preventDefault(); event.target.click();
    }
});
