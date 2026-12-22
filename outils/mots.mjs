// Liste tous les mots déjà enseignés (pour ne pas en répéter) :   node outils/mots.mjs [ville]
// Ou dit lesquels d'une liste sont déjà pris :                     node outils/mots.mjs --pris "mot1,mot2"
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
const R = path.resolve(import.meta.dirname, ".."), window = {}; window.window = window; const b = vm.createContext({ window });
const ch = (f) => vm.runInContext(fs.readFileSync(path.join(R, f), "utf8"), b);
["contenu/guides.js", "contenu/villes.js", "lecons.js"].forEach(ch);
const mots = {};
window.VILLES.forEach((v) => { (v.fichiers || []).filter((f) => fs.existsSync(path.join(R, f))).forEach(ch); [...(v.id === "A1" ? window.QUARTIERS : []), ...(window[`QUARTIERS_${v.id}`] || [])].forEach((q) => window.LECONS.preparer(q).forEach((l) => l.etapes.filter((e) => e.type === "decouverte").forEach((e) => e.mots.forEach((m) => { mots[m.en.toLowerCase().replace(/[?!]/g, "")] = v.id; })))); });
const [a, x] = process.argv.slice(2);
if (a === "--pris") console.log(x.split(",").map((m) => m.trim()).filter((m) => mots[m.toLowerCase()]).join(", ") || "aucun");
else console.log(Object.keys(mots).filter((m) => !a || mots[m] === a).sort().join(", "));
