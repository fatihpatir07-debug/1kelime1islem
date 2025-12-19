const CACHE_NAME = 'kbi-v1';
const ASSETS = [
    './',
    './index.html',
    './styles.css',
    './app.js',
    './utils/helpers.js',
    './data/dictionary.js',
    './logic/word-logic.js',
    './logic/math-logic.js',
    './logic/ai-logic.js',
    './ui/menu.js',
    './ui/info-modal.js',
    './ui/game-view.js',
    './ui/result-view.js',
    './game_logo.png'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((res) => res || fetch(e.request))
    );
});
