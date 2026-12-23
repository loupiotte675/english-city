// Enregistre l'anglais que l'appli dit à voix haute, avec les voix Kokoro. Seulement ce qui est nouveau ou modifié.
//   node outils/voix.mjs A1            enregistre ce qui manque, puis fabrique voix/*.bin et contenu/voix-a1.js
//   node outils/voix.mjs A1 --voir     dit seulement ce qui serait enregistré
//   node outils/voix.mjs A1 --ecouter dossier   sort chaque son dans son propre fichier (pour les contrôler)
// Installation (une fois) : un dossier ~/kokoro (ou la variable KOKORO) avec
//   modele/kokoro-v1.0.onnx et modele/voices-v1.0.bin : https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
//   venv/ : python3 -m venv venv && venv/bin/pip install kokoro-onnx      (il faut aussi ffmpeg)
// Le modèle ne va jamais dans le dépôt.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import crypto from "node:crypto"; import { spawn } from "node:child_process";
import { RACINE, textesDe } from "./voix-textes.mjs";

// Une voix Kokoro par personnage, toujours la même. b = britannique, a = américaine ; f = femme, m = homme.
const KOKORO = {
  emilie: "bf_emma", manon: "bf_isabella", meghane: "af_heart", kira: "bf_alice",
  tom: "bm_george", lucy: "bf_lily", sam: "am_puck", jack: "bm_daniel", priya: "af_bella", ben: "am_michael",
  theo: "bm_lewis", ecran: "am_onyx",
  // À partir d'A2 : trop de monde pour les voix britanniques de Kokoro, alors beaucoup sont un mélange de deux voix (« voix:part+voix:part »).
  // La première donne l'accent : b = britannique, a = américain, h = indien. Dans un même dialogue ou épisode, jamais deux voix proches.
  liam: "bm_fable", zoe: "bf_emma:0.4+af_sky:0.6", mark: "bm_george:0.5+bm_lewis:0.5", ruby: "af_nova", hill: "bm_lewis:0.7+bm_daniel:0.3",
  pharmacien: "bm_daniel:0.5+bm_fable:0.5", comptoir: "bm_george:0.5+bm_daniel:0.5", agent: "am_eric", bagages: "bf_lily:0.4+af_sarah:0.6",
  narrateur: "bm_daniel:0.6+bm_lewis:0.4", dani: "bf_isabella:0.4+af_bella:0.6", frank: "bm_lewis:0.5+am_onyx:0.5", sol: "am_fenrir", grace: "bf_isabella:0.4+af_kore:0.6",
  caller: "bm_fable:0.6+am_onyx:0.4", hale: "bf_alice:0.4+af_river:0.6", vane: "bm_george:0.7+bm_fable:0.3", pike: "bf_lily:0.7+af_alloy:0.3", maggie: "bf_lily:0.4+af_jessica:0.6",
  jamie: "bf_lily:0.3+af_sky:0.7", appel: "bm_daniel",
  owen: "bm_daniel:0.5+am_michael:0.5", leo: "am_liam", walter: "bm_lewis:0.6+am_adam:0.4", nadia: "bf_isabella:0.4+af_bella:0.6", callum: "bm_fable:0.7+am_echo:0.3",
  hannah: "af_sarah", marcus: "am_onyx:0.5+am_michael:0.5", iris: "bf_lily:0.4+af_nova:0.6", repondeur: "bm_daniel:0.7+bm_george:0.3", tourisme: "bf_alice:0.4+af_aoede:0.6",
  nate: "bm_daniel:0.5+am_puck:0.5", dex: "am_echo:0.5+am_puck:0.5", hank: "am_onyx:0.6+am_fenrir:0.4", bella: "af_jessica", hamish: "bm_fable:0.5+bm_lewis:0.5",
  fiona: "bf_emma:0.4+bf_lily:0.6", sinead: "bf_isabella:0.4+af_jessica:0.6", dev: "hm_omega", anjali: "hf_alpha", tunde: "bm_george:0.5+am_adam:0.5", sheila: "bf_lily:0.4+af_river:0.6",
};
const VITESSE = 0.95;
const RECETTE = 1; // à augmenter si voix.py change le son : tout est alors réenregistré

// Ce qui est envoyé à la voix. Le texte affiché, lui, ne change pas.
const aDire = (t) => t
  .replace(/Émilie/g, "Emily").replace(/Méghane/g, "Megan").replace(/Léa\b/g, "Leah")
  .replace(/[“”"«»]/g, "").replace(/[’‘]/g, "'").replace(/\s*\((US|UK)\)/g, "")
  .replace(/_{3,}/g, "...").replace(/\*+/g, "").replace(/«|»/g, "").replace(/(\d)[ ,](?=\d{3}\b)/g, "$1")
  .replace(/\bat (\d{1,2})\.(\d\d)\b/gi, "at $1 $2").replace(/\b(\d{1,2}):0([1-9])\b/g, "$1 oh $2")
  .replace(/\b(1[1-9]|20)0([1-9])\b(?<!200\d)/g, "$1 oh $2").replace(/\b(1[1-9])([1-9]\d)(?!\d|s\b)/g, "$1 $2").replace(/\b(1[1-9]|20)([2-9])0s\b/g, (_, a, b) => `${a} ${["", "", "twenties", "thirties", "forties", "fifties", "sixties", "seventies", "eighties", "nineties"][b]}`)
  .replace(/\b0?(\d{1,2}):00\b/g, "$1 o'clock").replace(/\b0?(\d{1,2}):(\d\d)\b/g, "$1 $2")
  .replace(/£(\d+)/g, (_, n) => `${n} ${n === "1" ? "pound" : "pounds"}`)
  .replace(/(\d|[ap]m)–(?=\w)/g, "$1 to ").replace(/([.!?])\s+—\s+/g, "$1 ").replace(/\s+—\s+/g, ", ")
  .replace(/\ba\.f\./gi, "A F.").replace(/\b(?!(?:PIN|CCTV|BBC|RIP)\b)[A-Z]{3,}\b/g, (m) => m.toLowerCase())
  .replace(/^…\s*/, "").replace(/([.!?])\s*…\s*/g, "$1 ").replace(/…/g, "...").trim();

// Des mots que la voix lirait mal. [si le texte contient, dans les sons, remplacer par, sauf si le texte contient]
const EN_DIRECT = /\blive in (ten|five)\b|\bonly live tel|\bmatch live\b|\blive on the radio\b|\bgo live\b|reporter, live\b|\bwire is live\b|\bsaves lives\b|\b(their|our) lives\b|\bwe're live!/i;
// « read » au passé (« red »). La voix ne peut pas le deviner : nouvelle phrase au passé, l'ajouter ici.
const LU = /\bi read (the whole|an article|it (from the beg|by|out loud)|them the|two books|the terms|my notebook)|\b(we|she) read (it|the line)|\bhe read (my palm|novels)|\bold man read it twice|\bon read\b/i;
const SONS = [
  [/\blives?\b/i, "lˈaɪv", "lˈɪv", EN_DIRECT],                          // I live in Paris (le verbe, jamais « en direct »)
  [/\bclose\b/i, "klˈ(əʊ|oʊ)s", "klˈ\\1z", /^close!|\b(so|stay) close\b|\bclose to (me|bankruptcy)/i],     // close the door ; « Close! » (presque !) garde le s
  [/\buse\b/i, "jˈuːs", "jˈuːz", /\b(in|no|illegal|single|of) ?-?use\b/i],
  [/\bexcuse\b/i, "ɛkskjˈuːs", "ɪkskjˈuːz", /\b(an|bad|lame|pathetic|feeble) excuse\b|^excuse$/i],
  [/\b(one|once|someone|everyone|anyone)\b/i, "(?<!s)w([ˈˌ]?)ɒn(?!t)", "w\\1ʌn"],
  [/\bmall\b/i, "mˈal", "mˈɔːl"],
  [/\bpriya\b/i, "pɹˈɪjə", "pɹˈiːjə"],
  [/\bshh+\b/i, "ˌɛsˌeɪtʃˈeɪtʃ", "ʃːː"],
  [EN_DIRECT, "lˈɪv", "lˈaɪv"],
  [/\bused to\b/i, "jˈuːzd t", "jˈuːst t"], [/\bdid you use to\b/i, "jˈuːz t", "jˈuːs t"],
  [LU, "ɹˈiːd", "ɹˈɛd"], [/\b(have|is) to read\b/i, "ɹˈɛd", "ɹˈiːd"],
  [/^wind him up$/i, "wˈɪnd", "wˈaɪnd"], [/^bow$/i, "bˈəʊ", "bˈaʊ"], [/^polish your/i, "pˈəʊlɪʃ", "pˈɒlɪʃ"], [/records every call/i, "ɹˈɛkɔːdz", "ɹɪkˈɔːdz"],
  [/\blyon\b/i, "lˈaɪɒn", "liːˈɒn"],
];
const enSons = (t) => SONS.filter(([si, , , sauf]) => si.test(t) && !(sauf && sauf.test(t))).map(([, de, vers]) => [de, vers]);

const niveau = (process.argv[2] || "").toUpperCase(); if (!/^[ABC][12]$/.test(niveau)) { console.error("Quelle ville ? Par exemple : node outils/voix.mjs A1"); process.exit(1); }
const nv = niveau.toLowerCase(), INDEX = path.join(RACINE, `contenu/voix-${nv}.js`), ETAT = path.join(RACINE, `outils/voix-etat-${nv}.json`), DOSSIER = path.join(RACINE, "voix");
const { textes } = textesDe(niveau);
const sansVoix = [...new Set(textes.map((t) => t.voix))].filter((v) => !KOKORO[v]);
if (sansVoix.length) { console.error(`Pas de voix Kokoro pour ${sansVoix.join(", ")} : les ajouter dans KOKORO (outils/voix.mjs).`); process.exit(1); }
textes.forEach((t) => {
  t.dit = aDire(t.texte); t.sons = enSons(t.dit); t.kokoro = KOKORO[t.voix];
  t.signature = crypto.createHash("sha1").update(JSON.stringify([RECETTE, t.kokoro, VITESSE, t.dit, t.sons])).digest("hex").slice(0, 10);
});

// Les sons déjà enregistrés, repris tels quels si rien n'a changé.
const anciens = new Map(), etat = fs.existsSync(ETAT) ? JSON.parse(fs.readFileSync(ETAT, "utf8")) : {};
if (fs.existsSync(INDEX)) {
  const window = {}; new Function("window", fs.readFileSync(INDEX, "utf8"))(window);
  Object.entries(window.VOIX_ENREGISTREES[niveau].paquets).forEach(([, p]) => {
    const f = path.join(DOSSIER, p.fichier); if (!fs.existsSync(f)) return;
    const octets = fs.readFileSync(f); let ou = 0;
    Object.entries(p.sons).forEach(([voix, liste]) => liste.split("\n").forEach((l) => { const [cle, n] = l.split("|"); anciens.set(`${voix}|${cle}`, octets.subarray(ou, ou += +n)); }));
  });
}
const id = (t) => `${t.voix}|${t.cle}`;
if (process.argv.includes("--ecouter")) {
  const d = process.argv[process.argv.indexOf("--ecouter") + 1]; fs.mkdirSync(d, { recursive: true });
  const liste = textes.filter((t) => anciens.has(id(t))).map((t, i) => { const f = `${String(i).padStart(5, "0")}.opus`; fs.writeFileSync(path.join(d, f), anciens.get(id(t))); return { fichier: f, voix: t.voix, texte: t.texte, dit: t.dit, paquet: t.paquet }; });
  fs.writeFileSync(path.join(d, "liste.json"), JSON.stringify(liste)); console.log(`${liste.length} sons dans ${d}`); process.exit(0);
}
const neufs = textes.filter((t) => !anciens.has(id(t)) || etat[id(t)] !== t.signature);
console.log(`${textes.length} phrases en ${niveau}, ${neufs.length} à enregistrer.`);
if (process.argv.includes("--voir")) { neufs.slice(0, 40).forEach((t) => console.log(`  ${t.voix} : ${t.dit}`)); process.exit(0); }

// Beaucoup de phrases d'un coup (une ville entière) : « --liste fichier » sort le travail pour le faire sur d'autres machines, « --reprendre dossier » reprend les sons, nommés <signature>.opus.
const option = (x) => (process.argv.includes(x) ? process.argv[process.argv.indexOf(x) + 1] : null), nomSon = (t) => `${t.signature}.opus`;
if (option("--liste")) { fs.writeFileSync(option("--liste"), JSON.stringify(neufs.map((t) => ({ voix: t.kokoro, texte: t.dit, vitesse: VITESSE, sons: t.sons, sortie: nomSon(t) })))); process.exit(0); }
if (option("--reprendre")) { neufs.forEach((t) => { const f = path.join(option("--reprendre"), nomSon(t)); if (fs.existsSync(f)) { const o = fs.readFileSync(f); if (o.length < 300) throw new Error(`Son vide : ${t.texte}`); anciens.set(id(t), o); } }); neufs.splice(0, neufs.length, ...neufs.filter((t) => !anciens.has(id(t)) || !fs.existsSync(path.join(option("--reprendre"), nomSon(t))))); console.log(`${neufs.length} encore à enregistrer ici.`); }
if (neufs.length) {
  const base = process.env.KOKORO || path.join(os.homedir(), "kokoro"), python = path.join(base, "venv/bin/python"), modele = path.join(base, "modele");
  if (!fs.existsSync(python) || !fs.existsSync(path.join(modele, "kokoro-v1.0.onnx"))) { console.error(`Kokoro n'est pas installé dans ${base}. Voir en tête de ce fichier.`); process.exit(1); }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "voix-")), n = Math.min(neufs.length, Math.max(1, os.cpus().length));
  neufs.forEach((t, i) => { t.sortie = path.join(tmp, `${i}.opus`); });
  let faits = 0;
  await Promise.all(Array.from({ length: n }, (_, k) => new Promise((oui, non) => {
    const f = path.join(tmp, `travail-${k}.json`);
    fs.writeFileSync(f, JSON.stringify(neufs.filter((_, i) => i % n === k).map((t) => ({ voix: t.kokoro, texte: t.dit, vitesse: VITESSE, sons: t.sons, sortie: t.sortie }))));
    const p = spawn(python, [path.join(RACINE, "outils/voix.py"), modele, f], { stdio: ["ignore", "pipe", "inherit"] });
    p.stdout.on("data", (d) => { const avant = faits; faits += String(d).split("\n").length - 1; if (Math.floor(faits / 250) > Math.floor(avant / 250)) console.log(`  ${faits} / ${neufs.length}`); });
    p.on("close", (c) => (c ? non(new Error(`voix.py s'est arrêté (${c})`)) : oui()));
  })));
  neufs.forEach((t) => { const o = fs.readFileSync(t.sortie); if (o.length < 300) throw new Error(`Son vide : ${t.texte}`); anciens.set(id(t), o); });
  fs.rmSync(tmp, { recursive: true });
}

// Un fichier par quartier (les sons bout à bout), et l'index : pour chaque voix, « phrase|nombre d'octets » dans l'ordre du fichier.
fs.mkdirSync(DOSSIER, { recursive: true });
const paquets = {}, gardes = new Set();
for (const nom of new Set(textes.map((t) => t.paquet))) {
  const sons = {}, morceaux = [], siens = textes.filter((t) => t.paquet === nom);
  for (const voix of new Set(siens.map((t) => t.voix))) sons[voix] = siens.filter((t) => t.voix === voix).map((t) => { const o = anciens.get(id(t)); morceaux.push(o); return `${t.cle}|${o.length}`; }).join("\n");
  const tout = Buffer.concat(morceaux), fichier = `${nom}-${crypto.createHash("sha1").update(tout).digest("hex").slice(0, 8)}.bin`; // le nom change avec le contenu : jamais un vieux son avec un nouvel index
  if (!fs.existsSync(path.join(DOSSIER, fichier))) fs.writeFileSync(path.join(DOSSIER, fichier), tout);
  gardes.add(fichier); paquets[nom] = { fichier, octets: tout.length, sons };
}
// Les fichiers de cette ville qui ne servent plus.
if (fs.existsSync(INDEX)) (fs.readFileSync(INDEX, "utf8").match(/"fichier":"([^"]+)"/g) || []).map((x) => x.slice(11, -1)).filter((f) => !gardes.has(f)).forEach((f) => fs.rmSync(path.join(DOSSIER, f), { force: true }));
const genres = Object.fromEntries(Object.entries(KOKORO).map(([k, v]) => [k, v[1]]));
fs.writeFileSync(INDEX, `// Fabriqué par outils/voix.mjs : ne pas modifier à la main.\n(window.VOIX_ENREGISTREES ||= {}).${niveau} = ${JSON.stringify({ genres, paquets })};\n`);
fs.writeFileSync(ETAT, JSON.stringify(Object.fromEntries(textes.map((t) => [id(t), t.signature])), null, 0).replace(/,"/g, ',\n"') + "\n");
const poids = Object.values(paquets).reduce((a, p) => a + p.octets, 0);
Object.entries(paquets).forEach(([k, p]) => console.log(`  ${k.padEnd(14)} ${(p.octets / 1e6).toFixed(2)} Mo`));
console.log(`${textes.length} phrases, ${(poids / 1e6).toFixed(1)} Mo en tout.`);
