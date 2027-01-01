// Trouve tout seul l'anglais que l'appli dit à voix haute dans une ville, avec la voix qui le dit et le paquet de sons où le ranger.
// Il suit les mêmes chemins que l'appli : s'il y a un nouvel endroit où elle parle (dire, direSuite, data-dire), l'ajouter ici.
// outils/voix-test.mjs écoute l'appli pour de vrai et signale ce qui manquerait.
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
export const RACINE = path.resolve(import.meta.dirname, "..");

export const ORDRE = ["A1", "A2", "B1", "B2", "C1"];
// Ce qu'il faut enregistrer pour une ville : ce que la même voix a déjà dit dans une ville d'avant n'est pas refait.
export function textesDe(niveau) {
  const r = textesTous(niveau), deja = new Set(ORDRE.slice(0, ORDRE.indexOf(niveau)).flatMap((n) => textesTous(n).textes.map((t) => `${t.voix}|${t.cle}`)));
  return { ...r, textes: r.textes.filter((t) => !deja.has(`${t.voix}|${t.cle}`)) };
}
const faits = {};
const textesTous = (niveau) => (faits[niveau] ||= chercherTextes(niveau));
function chercherTextes(niveau) {
  const window = {}; window.window = window;
  const bac = vm.createContext({ window, console });
  const charger = (f) => vm.runInContext(fs.readFileSync(path.join(RACINE, f), "utf8"), bac, { filename: f });
  ["contenu/guides.js", "contenu/villes.js", "contenu/entrees.js", "decoupe.js", "lecons.js"].forEach(charger);
  const ville = window.VILLES.find((v) => v.id === niveau); ville.fichiers.forEach(charger);
  const nv = niveau.toLowerCase(), optionnel = (f) => { if (fs.existsSync(path.join(RACINE, f))) charger(f); };
  ["roman", "serie", "packs"].forEach((x) => optionnel(`contenu/${x}-${nv}.js`));
  const { cleVoix, enPhrases, couperChapitre, phrasesLecture, motsRoman, anglais } = window.TEXTES_VOIX, { GUIDES } = window;

  const sortie = new Map(); // « voix|clé » → { voix, cle, texte, paquet }
  const francais = new Set();
  const dit = (paquet, voix, texte) => {
    if (!texte || !texte.trim()) return;
    const cle = cleVoix(texte), k = `${voix}|${cle}`, deja = sortie.get(k); if (!cle) return;
    // Le même texte existe avec et sans majuscules ou point : on enregistre la forme la plus soignée.
    const soin = (t) => (/[.!?]$/.test(t) ? 2 : 0) + (/[a-z]/.test(t) ? 1 : 0);
    if (!deja) sortie.set(k, { voix, cle, texte: texte.trim(), paquet }); else if (soin(texte) > soin(deja.texte)) deja.texte = texte.trim();
  };
  const mots = (p, g, liste) => liste.forEach((m) => { dit(p, g, m.en); dit(p, g, m.ex); });
  function etape(p, g, e) {
    g = e.guide || g;
    if (e.exemple) dit(p, g, e.exemple.en);
    if (e.type === "decouverte") mots(p, g, e.mots);
    if (e.type === "qcm") { dit(p, g, e.audio); const b = e.choix[e.bonne]; if (anglais(b, e.choix)) dit(p, g, b); else francais.add(b); }
    if (["ecoute", "dictee", "parler"].includes(e.type)) dit(p, g, e.en);
    if (e.type === "parler") e.en.split(" ").forEach((m) => dit(p, g, m.replace(/[.,!?]/g, "")));
    if (e.type === "ecrire" || e.type === "trou") dit(p, g, e.reponses[0]);
    if (e.type === "ordre") dit(p, g, e.mots.join(" "));
    if (e.type === "paires") e.paires.forEach(([en]) => dit(p, g, en));
    if (e.type === "dialogue") e.lignes.forEach(([qui, en]) => dit(p, e.voix[qui], en));
    if (e.type === "lecture") phrasesLecture(e.en).forEach((x) => dit(p, g, x));
    if (e.type === "repondre") { dit(p, g, e.en); dit(p, g, e.modele); }
    if (e.type === "doublage") e.lignes.forEach(([qui, en]) => dit(p, e.voix[qui], en));
    if (e.type === "redaction") phrasesLecture(e.modele).forEach((x) => dit(p, g, x));
  }
  // Ce qui sert partout : accueils, bravo, oups, essai des réglages.
  if (niveau === "A1") {
    Object.entries(GUIDES).forEach(([k, g]) => [g.bonjour[0], ...g.bravo, ...g.oups, "Hello again!", "Sorry?"].forEach((t) => dit("commun", k, t)));
    dit("commun", "kira", "Hello! Nice to meet you. Welcome to the city.");
    ["hello", "please", "thank you"].forEach((t) => dit("commun", "kira", t)); // mot du jour quand le carnet est vide
  }
  const quartiers = [...(niveau === "A1" ? window.QUARTIERS : []), ...(window[`QUARTIERS_${niveau}`] || [])];
  ville.quartiers.map((id) => quartiers.find((q) => q.id === id)).forEach((q) => {
    const E = window.ENTREES[q.id], p = q.id;
    if (E) { dit(p, q.guide, E.entree[0]); dit(p, q.guide, E.mission[0]); }
    if (q.bonjour) dit(p, q.guide, q.bonjour[0]);
    const lecons = window.LECONS.preparer({ ...q, niveau }); lecons.forEach((l) => l.etapes.forEach((e) => etape(p, q.guide, e)));
    ((q.mission || {}).lignes || []).forEach((l) => {
      const g = l.par || q.guide;
      if (l.qui === "guide") dit(p, g, l.en);
      (l.choix || []).forEach((c) => { dit(p, "kira", c.en); dit(p, g, c.reaction); });
      if (l.libre) dit(p, g, l.libre.reaction);
    });
    // Les passages 2 et 3 et la mission difficile : dans un paquet à part, pour ne pas retélécharger le reste du quartier.
    lecons.forEach((l) => [2, 3].forEach((n) => ((l.passages || {})[n] || []).forEach((e) => etape(`${p}-plus`, q.guide, e))));
    lecons.forEach((l) => (l.neuves || []).forEach((x) => dit(`${p}-plus`, q.guide, x.en))); // l'entraînement sans fin peut demander n'importe laquelle
    lecons.forEach((l) => l.etapes.filter((e) => e.type === "decouverte").forEach((e) => e.mots.forEach((m) => dit(p, q.guide, m.ex))));
    (window.LECONS.missionPlus({ ...q, niveau }) || []).forEach((l) => { if (l.qui === "guide") dit(`${p}-plus`, q.guide, l.en); });
  });
  (window.TESTS[niveau] || []).forEach((e) => etape(`test-${nv}`, "kira", e));
  ((window.ROMAN || {})[niveau] || []).forEach((c, i) => {
    const p = `roman-${nv}-${i + 1}`, neufs = window.LECONS.lireMots(c.mots);
    couperChapitre(c.texte).forEach((b) => {
      (b.ecran ? b.en : enPhrases(b.en[0])).forEach((x) => dit(p, b.ecran ? "ecran" : "theo", b.ecran ? x.toLowerCase() : x));
      b.en.forEach((x) => motsRoman(x).forEach((m) => dit(p, "theo", m))); // chaque mot du roman se touche
      if (!b.ecran) neufs.forEach((m) => { if (b.en[0].toLowerCase().includes(m.en.toLowerCase())) dit(p, "theo", m.en); });
    });
    mots(p, "kira", neufs);
    c.questions.trim().split("\n").forEach((l) => { const [consigne, ...choix] = l.split("|").map((s) => s.trim()); etape(p, "kira", { type: "qcm", consigne, choix, bonne: 0 }); });
  });
  // La série : les lieux par le narrateur, chaque réplique par son personnage, et chaque mot du texte se touche (dit par Kira).
  const questions = (p, g, t) => t.trim().split("\n").forEach((l) => { const [consigne, ...choix] = l.split("|").map((s) => s.trim()); etape(p, g, { type: "qcm", consigne, choix, bonne: 0 }); });
  const episode = (p, e) => {
    const v = Object.fromEntries(e.voix.split(",").map((x) => x.trim().split("=")));
    e.scenes.forEach((s) => {
      dit(p, "narrateur", s.lieu.split("|")[0]);
      s.lignes.trim().split("\n").forEach((l) => { const [q, en] = l.split("|").map((x) => x.trim()); dit(p, v[q] || q, en); motsRoman(en).forEach((m) => dit(p, "kira", m)); });
    });
  };
  ((window.SERIE || {})[niveau] || []).forEach((e, i) => { const p = `serie-${nv}-${i + 1}`; episode(p, e); mots(p, "kira", window.LECONS.lireMots(e.mots)); questions(p, "kira", e.questions); });
  // Le boss final : l'épisode, les présentations des questions, et le générique.
  quartiers.filter((q) => q.boss && ville.quartiers.includes(q.id)).forEach((q) => {
    const e = q.mission.episode; episode(q.id, e);
    e.parties.forEach(([g, en, , qs]) => { dit(q.id, g, en); questions(q.id, "kira", qs); });
    e.generique.forEach(([g, en]) => dit(q.id, g, en));
  });
  ((window.PACKS || {})[niveau] || []).forEach((k, i) => window.LECONS.pack(k, niveau).forEach((e) => etape(`mots-${nv}-${1 + Math.floor(i / 10)}`, "kira", e)));
  return { textes: [...sortie.values()], francais: [...francais], VOIX: { ...window.GUIDES, ...window.VOIX } };
}
if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const { textes, francais } = textesDe(process.argv[2] || "A1"), par = {};
  textes.forEach((t) => { (par[t.paquet] ||= [0, 0]); par[t.paquet][0]++; par[t.paquet][1] += t.texte.length; });
  console.table(par); console.log(textes.length, "phrases,", textes.reduce((a, t) => a + t.texte.length, 0), "signes");
  if (process.argv.includes("--tout")) console.log(textes.map((t) => `${t.paquet}|${t.voix}|${t.texte}`).join("\n") + "\nFRANÇAIS\n" + francais.join("\n"));
}
