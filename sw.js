// Hors ligne : tout le code, les polices et les images sont mis en cache à l'installation.
// Change VERSION à chaque mise à jour de l'appli pour que le téléphone la récupère.
const VERSION = "anglais-v65";
const ETAT = "anglais-etat"; // dernier jour pratiqué, écrit par l'appli pour le rappel du soir
const VOIX = "anglais-voix"; // les voix enregistrées (voix.js les range elle-même) : gardées d'une version à l'autre
const FICHIERS = [ // liste écrite par outils/construire.mjs
  "./",
  "index.html",
  "style.css",
  "app.js",
  "credits.js",
  "decoupe.js",
  "dessins.js",
  "histoires.js",
  "lecons.js",
  "packs.js",
  "progression.js",
  "videos.js",
  "voix.js",
  "contenu/a1-base.js",
  "contenu/a1-quartiers-1.js",
  "contenu/a1-quartiers-2.js",
  "contenu/a2-aeroport.js",
  "contenu/a2-appart.js",
  "contenu/a2-banque.js",
  "contenu/a2-base.js",
  "contenu/a2-fete.js",
  "contenu/a2-medecin.js",
  "contenu/a2-poste.js",
  "contenu/a2-sport.js",
  "contenu/b1-appels.js",
  "contenu/b1-bureau.js",
  "contenu/b1-garage.js",
  "contenu/b1-infos.js",
  "contenu/b1-location.js",
  "contenu/b1-plage.js",
  "contenu/b1-test.js",
  "contenu/b2-actus.js",
  "contenu/b2-cinema.js",
  "contenu/b2-debat.js",
  "contenu/b2-entretien.js",
  "contenu/b2-labo.js",
  "contenu/b2-series.js",
  "contenu/b2-test.js",
  "contenu/c1-accents.js",
  "contenu/c1-argot.js",
  "contenu/c1-bar.js",
  "contenu/c1-humour.js",
  "contenu/c1-podcast.js",
  "contenu/c1-studio.js",
  "contenu/c1-test.js",
  "contenu/dico-fr.js",
  "contenu/dico-licence.txt",
  "contenu/dico.js",
  "contenu/ecrit.js",
  "contenu/entrees.js",
  "contenu/guides.js",
  "contenu/lexique.js",
  "contenu/outils-contenu.js",
  "contenu/packs-a1.js",
  "contenu/packs-a2.js",
  "contenu/packs-b1.js",
  "contenu/packs-b2.js",
  "contenu/packs-c1.js",
  "contenu/passages-a1.js",
  "contenu/passages-a2.js",
  "contenu/passages-b1.js",
  "contenu/passages-b2.js",
  "contenu/passages-c1.js",
  "contenu/quartiers.js",
  "contenu/roman-a1.js",
  "contenu/roman-a2.js",
  "contenu/roman-b1.js",
  "contenu/roman-b2.js",
  "contenu/roman-c1.js",
  "contenu/serie-b1.js",
  "contenu/serie-b2.js",
  "contenu/serie-c1.js",
  "contenu/sommaire-histoires.js",
  "contenu/sommaire.js",
  "contenu/villes.js",
  "contenu/voix-a1.js",
  "contenu/voix-a2.js",
  "contenu/voix-b1.js",
  "contenu/voix-b2.js",
  "contenu/voix-c1.js",
  "manifest.webmanifest",
  "polices/fredoka.woff2",
  "polices/nunito.woff2",
  "icones/icone-180.png",
  "icones/icone-192.png",
  "icones/icone-512.png",
  "icones/icone-maskable-512.png",
  "img/guides/entier/emilie-banque.webp",
  "img/guides/entier/emilie-cafe.webp",
  "img/guides/entier/emilie-medecin.webp",
  "img/guides/entier/kira-coach.webp",
  "img/guides/entier/kira-fete.webp",
  "img/guides/entier/kira.webp",
  "img/lieux/accents.webp",
  "img/lieux/actus.webp",
  "img/lieux/aeroport.webp",
  "img/lieux/appart.webp",
  "img/lieux/appels.webp",
  "img/lieux/argot.webp",
  "img/lieux/banque.webp",
  "img/lieux/bar.webp",
  "img/lieux/boutique.webp",
  "img/lieux/bureau.webp",
  "img/lieux/cafe.webp",
  "img/lieux/cinema.webp",
  "img/lieux/debat.webp",
  "img/lieux/entretien.webp",
  "img/lieux/fete.webp",
  "img/lieux/garage.webp",
  "img/lieux/gare.webp",
  "img/lieux/hotel.webp",
  "img/lieux/humour.webp",
  "img/lieux/infos.webp",
  "img/lieux/labo.webp",
  "img/lieux/location.webp",
  "img/lieux/medecin.webp",
  "img/lieux/meteo.webp",
  "img/lieux/plage.webp",
  "img/lieux/podcast.webp",
  "img/lieux/poste.webp",
  "img/lieux/restaurant.webp",
  "img/lieux/rue.webp",
  "img/lieux/salon.webp",
  "img/lieux/series.webp",
  "img/lieux/sport.webp",
  "img/lieux/studio.webp",
  "img/lieux/supermarche.webp",
];
const PHOTOS = ["img/guides/emilie.jpg", "img/guides/kira.jpg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then(async (c) => {
    await c.addAll(FICHIERS.map((f) => new Request(f, { cache: "reload" }))); // toujours la dernière version, jamais un vieux reste du navigateur
    // Les photos des guides sont facultatives : on ne bloque pas l'installation si l'une manque.
    await Promise.all(PHOTOS.map((p) => c.add(p).catch(() => {})));
  }).then(() => self.skipWaiting()));
});

// Les caches sont partagés avec les autres applis de loupiotte675.github.io :
// ne supprimer que les anciens caches de cette appli, ceux en « anglais- ».
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((cles) => Promise.all(cles.filter((k) => k.startsWith("anglais-") && k !== VERSION && k !== ETAT && k !== VOIX).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// D'abord le cache (instantané, marche sans réseau), sinon le réseau.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((rep) => {
    const u = new URL(e.request.url);
    if (rep.ok && u.origin === location.origin && !u.pathname.includes("/voix/")) { const copie = rep.clone(); caches.open(VERSION).then((c) => c.put(e.request, copie)); }
    return rep;
  })));
});

// ───────────── Rappel du soir ─────────────
// Entre 20 h et 22 h, une seule fois, et seulement si rien n'a été fait aujourd'hui.
const PHRASES = ["Une minute sur le canapé, et ta journée compte.", "Quatre petites cartes, et c'est plié.", "Kira t'attend pour une minute, pas plus.", "Même fatigué, une minute, ça passe."];
const aujourdhui = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const montrer = () => self.registration.showNotification("T'as pas fait ton anglais !", {
  body: PHRASES[new Date().getDate() % PHRASES.length], icon: "img/guides/kira.jpg", badge: "icones/icone-192.png", tag: "rappel", lang: "fr", vibrate: [60, 60, 60],
  actions: [{ action: "flemme", title: "Mode flemme · 1 min" }],
});
async function rappeler() {
  const c = await caches.open(ETAT), lire = async (k) => { const r = await c.match(k); return r ? r.text() : ""; };
  const jour = aujourdhui(), h = new Date().getHours();
  if (h < 20 || h >= 22 || await lire("dernier-jour") === jour || await lire("dernier-rappel") === jour) return false;
  await montrer();
  await c.put("dernier-rappel", new Response(jour));
  return true;
}
self.addEventListener("push", (e) => e.waitUntil(rappeler().then(async (vu) => {
  if (vu) return;
  // Chrome exige une notification à chaque envoi : quand il n'y a rien à rappeler, on l'affiche sans bruit et on la retire aussitôt.
  await self.registration.showNotification("English City", { tag: "rien", silent: true });
  (await self.registration.getNotifications({ tag: "rien" })).forEach((n) => n.close());
})));
self.addEventListener("periodicsync", (e) => { if (e.tag === "rappel") e.waitUntil(rappeler()); });
self.addEventListener("message", (e) => { if (e.data === "exemple-rappel") e.waitUntil(montrer()); });
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const lien = new URL("./#/flemme", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(async (fenetres) => {
    if (!fenetres.length) return self.clients.openWindow(lien);
    await fenetres[0].focus();
    return fenetres[0].navigate(lien).catch(() => self.clients.openWindow(lien));
  }));
});
