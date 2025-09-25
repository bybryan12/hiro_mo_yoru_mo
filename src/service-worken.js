self.addEventListener("install", event=> {
    event.waitUmtil (
        caches.open("app-saudacao-cache").then(cache => {
         return cache.addAll([
           "index.html",
           "manifest.json",
           "icon-192.png",
           "icon-512.png",
           "manha.jpg",
           "tarde.jpg",
           "noite.jpg",
           "madrugada.jpg"
         ]);
     })
    );
});
self.addEventListener("fetch", event => {
    event.responWith(
        caches.match(event.request).then(response => response || fetch(event.request))
    );
});