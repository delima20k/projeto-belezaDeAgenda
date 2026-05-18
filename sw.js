const CACHE_NAME = 'beleza-agenda-v3';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './src/styles/tokens.css',
  './src/styles/layout.css',
  './src/styles/components.css',
  './src/utils/Sanitizer.js',
  './src/services/SocialDataService.js',
  './src/services/AgendaGlamContentService.js',
  './src/services/ImageUploadPolicy.cjs',
  './src/assets/glamContentData.json',
  './src/modules/AppRouter.js',
  './src/modules/AppController.js',
  './src/components/AppHeader.js',
  './src/components/BaseComponent.js',
  './src/components/PremiumSplash.js',
  './src/components/BottomNavigation.js',
  './src/components/ModalController.js',
  './src/components/StoryRail.js',
  './src/components/FeedCard.js',
  './src/screens/AuthScreen.js',
  './src/screens/HomeScreen.js',
  './src/screens/ScheduleScreen.js',
  './src/screens/QueueScreen.js',
  './src/screens/ChatScreen.js',
  './src/screens/ProfileScreen.js',
  './src/assets/icons/app-icon.svg',
  './src/assets/visuals/studio-aurora.svg',
  './src/assets/visuals/studio-blush.svg',
  './src/assets/visuals/studio-peach.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
