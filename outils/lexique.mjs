// Retrouve la traduction d'un mot rencontré dans le roman ou un épisode (« went » → go, aller).
// Sources, dans l'ordre : outils/lexique-manuel.txt, les mots des leçons et des packs, les mots des chapitres.
const cle = (s) => s.toLowerCase().replace(/[’‘]/g, "'").trim();
export const MOT = /[A-Za-zÀ-ÿ]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*/g;
export function fabriquer({ manuel, irreguliers, mots }) {
  const base = new Map(), formes = new Map(), main = new Set();
  // Manuel : « forme, autre forme = mot anglais | français » ou « mot = français ».
  manuel.split("\n").filter((l) => l.trim() && l[0] !== "#").forEach((l) => {
    const i = l.indexOf("="), gauche = l.slice(0, i).split(",").map(cle), droite = l.slice(i + 1).split("|").map((s) => s.trim());
    const [en, fr] = droite.length > 1 ? droite : [gauche[0], droite[0]];
    gauche.forEach((g) => { main.add(g); if (!base.has(g)) base.set(g, { en, fr }); });
  });
  mots.forEach((m) => { const k = cle(m.en); if (!k.includes(" ") && !base.has(k)) base.set(k, { en: m.en, fr: m.fr }); });
  irreguliers.split("\n").filter(Boolean).forEach((l) => { const [lemme, ...f] = l.trim().split(/\s+/); f.forEach((x) => { if (!formes.has(x)) formes.set(x, lemme); }); });
  const regles = [[/ies$/, "y"], [/s$/, ""], [/es$/, ""], [/ied$/, "y"], [/ed$/, ""], [/d$/, ""], [/ing$/, ""], [/ing$/, "e"], [/([b-df-hj-np-tv-z])\1ing$/, "$1"], [/([b-df-hj-np-tv-z])\1ed$/, "$1"], [/ily$/, "y"], [/ly$/, ""], [/ly$/, "le"], [/ier$/, "y"], [/iest$/, "y"], [/([b-df-hj-np-tv-z])\1er$/, "$1"], [/([b-df-hj-np-tv-z])\1est$/, "$1"], [/er$/, ""], [/er$/, "e"], [/est$/, ""], [/est$/, "e"], [/ness$/, ""], [/'s$/, ""]];
  function trouver(forme) {
    const f = cle(forme); if (main.has(f)) return base.get(f);
    if (formes.has(f)) { const x = base.get(formes.get(f)); if (x) return x; }
    if (base.has(f)) return base.get(f);
    for (const [re, x] of regles) if (f.length > 2 && re.test(f)) { const g = f.replace(re, x); if (g !== f && base.has(g)) return base.get(g); if (formes.has(g) && base.has(formes.get(g))) return base.get(formes.get(g)); }
    return null;
  }
  return { trouver, base };
}
