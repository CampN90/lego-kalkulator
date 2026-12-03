const CACHE_NAME = "lego-v1";

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)
        .then(cache => {

            return cache.addAll([
                "/",
                "/index.html",
                "/suche.html",
                "/vip.html",
                "/css/style.css",
                "/js/kalkulator.js",
                "/js/suche.js",
                "/js/vip.js",
                "/js/theme.js"
            ]);

        })

    );
});

self.addEventListener("fetch", event => {

    event.respondWith(

        caches.match(event.request)
        .then(response => {

            return response || fetch(event.request);

        })
    );

});