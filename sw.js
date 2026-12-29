const CACHE_NAME = "gaza-guide-v1";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./explore.html",
  "./about.html",
  "./details.html",
  "./style.css",
  "./i18n.js",
  "./images/services/health.jpg",
  "./images/services/water.jpg",
  "./images/services/power.jpg",
  "./images/services/school.jpg",
  "./images/services/shelter.jpg",
  "./images/services/aid.jpg",
  "./images/health.svg",
  "./images/water.svg",
  "./images/power.svg",
  "./images/school.svg",
  "./images/shelter.svg",
  "./images/aid.svg"
];

// تثبيت الملفات الأساسية في الكاش
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// تنظيف الكاش القديم عند التحديث
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// استراتيجية جلب البيانات: النت أولاً للـ API، ولو ما في نت يسحب من الكاش
self.addEventListener("fetch", e => {
  const url = e.request.url;

  // بيانات الخدمات من Render (Network First, fallback to Cache)
  if (url.includes("gaza-guide-api.onrender.com")) {
    e.respondWith(
      fetch(e.request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone));
          return res;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }

  // باقي ملفات الموقع والصور (Cache First)
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});