// Stub: vite-plugin-pwa removed. Unregister any previously installed service worker.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => self.registration.unregister());
