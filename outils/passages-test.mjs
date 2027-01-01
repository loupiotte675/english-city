// Vérifie les 3 passages : ancienne sauvegarde gardée, dates conseillées, étoile à 60 %, jamais plus de 2 par jour.
//   node outils/passages-test.mjs
import { createRequire } from "node:module";
import { serveur } from "./serveur.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const { url, fermer } = await serveur(), nav = await chromium.launch(), soucis = [];
const ok = (nom, c) => { console.log(`${c ? "✓" : "✗"} ${nom}`); if (!c) process.exitCode = 1; };
const c = await nav.newContext({ viewport: { width: 412, height: 915 }, reducedMotion: "reduce", serviceWorkers: "block" }), p = await c.newPage(); p.on("pageerror", (e) => soucis.push(e.message));
const lire = () => p.evaluate(() => JSON.parse(localStorage.getItem("anglais"))), pause = (ms) => p.waitForTimeout(ms);
const aller = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await pause(600); while (await p.$(".scene .gros-bouton")) { await p.click(".scene .gros-bouton"); await pause(500); } };
await p.goto(url); await p.waitForSelector(".ville");
// Une sauvegarde d'avant les passages : tout le café, et trois leçons de la gare.
await p.evaluate(() => { const D = { lecons: {}, missions: { cafe: { date: "2026-12-20", erreurs: 1 } }, cartes: { tea: { en: "tea", fr: "thé", ex: "", exfr: "", q: "cafe", boite: 4, prochaine: "2030-01-01", vues: 9, ok: 8 } }, jours: ["2026-12-20"], semaines: {}, tests: {}, textes: {}, vu: {}, reglages: { vitesse: 0.9, sons: false, voix: "", muet: true } };
  [...window.__contenu[0].lecons, ...window.__contenu[1].lecons.slice(0, 3)].forEach((l) => { D.lecons[l.id] = { date: "2026-12-20", score: 91 }; }); localStorage.setItem("anglais", JSON.stringify(D)); });
const avant = await lire(); await p.reload(); await p.waitForSelector(".ville"); await pause(1000);
const d = await lire(); ok("l'ancienne sauvegarde est intacte", ["lecons", "missions", "cartes", "jours"].every((k) => JSON.stringify(d[k]) === JSON.stringify(avant[k])));
ok("le programme du jour propose un passage", /S'entraîner/.test(await p.textContent(".programme")));
await aller("#/quartier/cafe"); ok("une étoile pour chaque leçon déjà faite", (await p.$$(".ll-etoiles .gagnee")).length === 5); ok("2 passages conseillés, pas plus", (await p.$$(".ll-passage.du")).length === 2); ok("la mission difficile est ouverte", !!(await p.$(".mission.dure")));
await aller("#/passage/cafe-1/3"); ok("le passage 3 attend le passage 2", /quartier\/cafe/.test(p.url()));
const finir = async (id, n, juste) => { // se place à la dernière étape, avec la note voulue, puis la passe
  await p.evaluate(([id, n, juste]) => { const e = window.__contenu.flatMap((q) => q.lecons).find((l) => l.id === id).passages[n], h = window.PROGRESSION; h.enCours.garder(`passage/${id}/${n}`, { marque: h.empreinte(e), pos: e.length - 1, premiers: juste, verifs: 10, faits: e.length - 1, ratees: [], duree: 1000, part: 0.9 }); }, [id, n, juste]);
  await aller("#/"); await aller(`#/passage/${id}/${n}`);
  for (let i = 0; i < 40 && !(await p.$(".fin")); i++) { const e = await p.evaluate(() => { const v = (x) => x && !x.disabled && x.offsetParent, b = ["#cacher", "#suite", "#ok"].map((s) => document.querySelector(s)).find(v); if (b) { b.click(); return; } const s = document.querySelector("#saisie"); if (s && !s.disabled) { s.value = window.__serie.at(-1).en || "hello"; s.dispatchEvent(new Event("input", { bubbles: true })); document.querySelector("#verifier").click(); } }); await pause(250); }
};
await finir("cafe-4", 2, 2); ok("sous 60 % : pas d'étoile, et pas de reproche", !(await lire()).passages["cafe-4/2"] && /Presque/.test(await p.textContent(".fin")));
await finir("cafe-4", 2, 9); const x = (await lire()).passages["cafe-4/2"]; ok("réussi : étoile gagnée", x && x.score >= 60); ok("leçon d'origine inchangée", (await lire()).lecons["cafe-4"].score === 91);
await aller("#/quartier/cafe"); ok("il ne reste qu'un passage conseillé aujourd'hui", (await p.$$(".ll-passage.du")).length === 1); ok("le passage 3 est conseillé dans 4 jours", /dans 4 jours/.test(await p.textContent(".liste-lecons")));
await aller("#/mission-plus/cafe"); await p.waitForSelector("#libre");
await p.fill("#libre", "tea"); await p.click("#envoyer"); await p.waitForSelector(".conseil"); ok("réponse incomplète : on réessaie, sans donner la réponse", !/Essaie :/.test(await p.textContent(".fil")));
ok("aucune erreur", !soucis.length); soucis.forEach((s) => console.log("  ", s));
await nav.close(); fermer();
