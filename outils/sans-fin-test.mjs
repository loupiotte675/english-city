// Joue l'entraînement sans fin en élève parfait, puis en se trompant : séries variées, sons présents, erreurs qui reviennent.
//   node outils/sans-fin-test.mjs [dossier pour les captures]
import { createRequire } from "node:module";
import { serveur } from "./serveur.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const { url, fermer } = await serveur(), nav = await chromium.launch(), soucis = [], dossier = process.argv[2];
const ok = (nom, c) => { console.log(`${c ? "✓" : "✗"} ${nom}`); if (!c) process.exitCode = 1; };
for (const niveau of ["debut", "A2", "C1"]) {
  const c = await nav.newContext({ viewport: { width: 360, height: 640 }, reducedMotion: "reduce", serviceWorkers: "block" }), p = await c.newPage(); p.on("pageerror", (e) => soucis.push(`${niveau} : ${e.message}`));
  await p.addInitScript(() => { const v = window.setTimeout; window.setTimeout = (f, ms, ...a) => v(f, ms > 1500 ? ms : (ms || 0) / 20, ...a); });
  await p.goto(url); await p.waitForSelector(".ville");
  await p.evaluate((niveau) => { const D = { lecons: {}, missions: {}, passages: {}, jours: ["2026-12-20"], reglages: { muet: true, sons: false }, tests: {} };
    (niveau === "debut" ? [{ lecons: window.__contenu[0].lecons.slice(3, 5), id: "x" }] : window.__contenu.filter((q) => q.ville === niveau)).forEach((q) => { q.lecons.forEach((l) => { D.lecons[l.id] = { date: "2026-12-20", score: 90 }; if (niveau !== "debut") [2, 3].forEach((n) => { D.passages[`${l.id}/${n}`] = { date: "2026-12-20", premier: "2026-12-20", score: 90 }; }); }); });
    localStorage.setItem("anglais", JSON.stringify(D)); }, niveau);
  await p.reload(); await p.waitForSelector(".ville"); await p.evaluate(() => { location.hash = "#/sans-fin"; }); await p.waitForSelector(".lecteur");
  const jouer = (faux) => p.evaluate(async (faux) => {
    const $ = (s) => document.querySelector(s), dort = (ms) => new Promise((r) => setTimeout(r, ms)), att = async (s) => { for (let i = 0; i < 400; i++) { const e = $(s); if (e && !e.dataset.fait) return e; await dort(40); } throw new Error("rien trouvé : " + s); };
    await window.SONS.pret; const S = window.__serie, sans = [], large = []; let rates = 0;
    const une = async (e, rate) => {
      const k = await att(".lecteur-corps"); k.dataset.fait = 1; if (document.documentElement.scrollWidth > innerWidth + 1) large.push(e.type);
      const saisir = async (t) => { const s = await att("#saisie"); s.value = t; s.dispatchEvent(new Event("input", { bubbles: true })); (await att("#verifier")).click(); };
      const t = e.en || (e.mots && e.mots.join(" ")) || (e.reponses && e.reponses[0]); if (t && !window.SONS.connait(t)) sans.push(t);
      if (e.type === "ecoute") $(`.choix-b[data-i="${rate ? 1 : 0}"]`).click();
      else if (e.type === "ordre") { for (const m of rate ? e.mots.slice(0, 1) : e.mots) [...document.querySelectorAll(".reserve .tuile:not(.prise)")].find((x) => x.textContent === m).click(); $("#verifier").click(); }
      else if (e.type === "dictee" || e.type === "parler") { (await att("#cacher")).click(); await saisir(rate ? "zzz zzz" : e.en); }
      else await saisir(rate ? "zzz zzz" : e.modele || e.reponses[0]);
      (await att("#suite")).click();
    };
    const ratees = []; for (const e of S) { const r = faux && ["ecoute", "ordre", "trou"].includes(e.type); if (r) { ratees.push(e); rates++; } await une(e, r); }
    for (const e of ratees) await une(e, false);
    await att(".fin"); return { n: S.length, types: [...new Set(S.map((e) => e.type))].length, phrases: S.map((e) => e.en || (e.mots ? e.mots.join(" ") : e.phrase || e.reponses[0])), sans, large, rates, note: $(".fin-stats b").textContent, erreurs: Object.values(JSON.parse(localStorage.getItem("anglais")).erreurs || {}).filter((x) => x.reste > 0).length };
  }, faux);
  const a = await jouer(false); ok(`${niveau} : 12 exercices variés (${a.types} types), ${a.note}`, a.n === 12 && a.types >= 5 && a.note === "100 %"); ok(`${niveau} : chaque phrase a son enregistrement`, !a.sans.length); if (a.sans.length) console.log(a.sans);
  if (dossier) await p.screenshot({ path: `${dossier}/fin-${niveau}.png` });
  await p.click("#encore12"); await p.waitForSelector(".lecteur"); const b = await jouer(true); ok(`${niveau} : « Encore 12 » donne d'autres phrases`, niveau === "debut" || !b.phrases.some((x) => a.phrases.includes(x)));
  ok(`${niveau} : ${b.erreurs} erreurs notées`, b.erreurs > 0 && b.erreurs <= b.rates); ok(`${niveau} : rien ne dépasse`, !a.large.length && !b.large.length);
  await p.click("#encore12"); await p.waitForSelector(".lecteur"); const e2 = await jouer(false); ok(`${niveau} : les erreurs reviennent`, e2.erreurs <= b.erreurs); const e3 = (await p.click("#encore12"), await p.waitForSelector(".lecteur"), await jouer(false)); ok(`${niveau} : deux réussites et elles s'en vont (${b.erreurs} → ${e3.erreurs})`, e3.erreurs < b.erreurs);
  await p.evaluate(() => { location.hash = "#/revision"; }); await p.waitForSelector(".sans-fin"); if (dossier) await p.screenshot({ path: `${dossier}/revision-${niveau}.png` });
  await c.close();
}
ok("aucune erreur", !soucis.length); soucis.forEach((s) => console.log("  ", s)); await nav.close(); fermer();
