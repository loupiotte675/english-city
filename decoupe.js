// Découper et reconnaître les textes de la même façon partout : à l'écran, à voix haute (voix.js) et à l'enregistrement (outils/voix-textes.mjs).
window.TEXTES_VOIX = (() => {
  "use strict";
  // Deux écritures de la même phrase ont la même clé : « Tea », « tea » et « tea. » se disent pareil.
  const cleVoix = (t) => t.toLowerCase().replace(/[“”"«»]/g, "").replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/[\s.…,;:]+$/, "").trim();
  const enPhrases = (t) => t.split(/(?<=[.!?…](?:["”]|\s?»)?)\s+(?!»)/);
  const phrasesLecture = (t) => (t.match(/(?:[^.!?]|\.(?=\d|m\.))+(?:[.!?]+[’'”"»]*|$)/g) || [t]).map((p) => p.trim()).filter(Boolean);
  // Un chapitre du roman : paragraphes séparés par une ligne vide, « = » pour la traduction, « > » pour l'écran vert.
  const couperChapitre = (t) => t.trim().replace(/"([^"\n]*)"/g, "“$1”").split(/\n\s*\n/).map((bloc) => {
    const l = bloc.split("\n").map((x) => x.trim()).filter(Boolean), en = l.filter((x) => x[0] !== "="), fr = l.filter((x) => x[0] === "=").map((x) => x.slice(1).trim()).join(" ");
    const ecran = en.every((x) => x[0] === ">"); return { ecran, en: ecran ? en.map((x) => x.slice(1).trim()) : [en.join(" ")], fr };
  });
  const motsRoman = (t) => t.match(/[A-Za-zÀ-ÿ]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*/g) || [];
  // Une réponse en français (« La robe seulement ») ne se lit pas avec une voix anglaise. choix : toutes les réponses de la question.
  const FRANCAIS = /[À-ÿœ]|(^|[^a-z])(l|d|n|s|qu|c|j)['’][a-z]|(^|[^a-z'])(le|la|les|un|une|des|du|de|et|est|sont|il|elle|ils|elles|je|tu|on ne|au|aux|avec|sans|dans|sur|chez|pas|non|oui|mais|qui|que|son|sa|ses|leur|deux|trois|quatre|cinq|sept|huit|neuf|onze|douze|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain|hier|crier|frites|en (face|terrasse)|celui|celle|cher|timide|timides|par (carte|la|le)|heures|minutes et)(?![a-z'])/i;
  const anglais = (reponse, choix = []) => /^[a-z0-9 ,.!?'’-]+$/i.test(reponse) && !/^\d/.test(reponse) && ![reponse, ...choix].some((c) => FRANCAIS.test(c));
  return { cleVoix, enPhrases, phrasesLecture, couperChapitre, motsRoman, anglais };
})();
