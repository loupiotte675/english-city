// Vague 3 : ville A2, Maplewood. Même format de leçon que la ville A1 (voir a1-base.js), avec en plus :
//   redaction : un petit texte à écrire, corrigé avec des explications (voir ETAPES.redaction dans app.js et contenu/ecrit.js)
//     { titre, consigne, mots: longueur minimale, points: [[ce qu'il faut dire, ce qu'on cherche (sur le texte normalisé), exemple]], modele, modeleFr }
//   dialogue.allure : vitesse des voix par rapport au réglage (1.1 = un peu plus rapide qu'en A1)
//   quartier.bonjour : ce que dit la guide à la première visite ; quartier.guides : quand elles sont plusieurs (la fête)
// Les guides sont les mêmes que dans les autres villes : Émilie, Manon, Méghane et Kira (quartiers.js).
// Ce fichier : les nouvelles voix, et de petites fonctions pour écrire le contenu plus court.

// Nouveaux figurants des dialogues (accents variés).
Object.assign(window.VOIX, {
  liam: { nom: "Liam", voix: { lang: "en-IE", pitch: 0.9 } },
  zoe: { nom: "Zoe", voix: { lang: "en-AU", pitch: 1.2 } },
  mark: { nom: "Mark", voix: { lang: "en-GB", pitch: 0.7 } },
  ruby: { nom: "Ruby", voix: { lang: "en-US", pitch: 1.2 } },
  // Gens de passage, croisés une seule fois.
  hill: { nom: "Mr Hill", voix: { lang: "en-GB", pitch: 0.6 } },
  pharmacien: { nom: "Pharmacist", voix: { lang: "en-GB", pitch: 0.85 } },
  comptoir: { nom: "Check-in", voix: { lang: "en-GB", pitch: 0.75 } },
  agent: { nom: "Officer", voix: { lang: "en-US", pitch: 0.95 } },
  bagages: { nom: "Airport desk", voix: { lang: "en-AU", pitch: 1.05 } },
  tourisme: { nom: "Tourist office", voix: { lang: "en-IE", pitch: 1.0 } },
});

// Raccourcis d'écriture : ils fabriquent les mêmes exercices que ceux écrits en entier dans a1-*.js.
window.A2 = {
  trou: (phrase, fr, ...reponses) => ({ type: "trou", consigne: "Complète la phrase", phrase, fr, reponses }),
  qcm: (consigne, choix, aide) => ({ type: "qcm", consigne, choix, bonne: 0, ...(aide ? { aide } : {}) }), // la bonne réponse en premier
  ordre: (fr, phrase, ...intrus) => ({ type: "ordre", consigne: "Remets les mots dans l'ordre", fr, mots: phrase.split(" "), intrus }),
  ecrire: (fr, reponses, indice) => ({ type: "ecrire", consigne: "Écris en anglais", fr, reponses, indice }),
  // Une réplique par ligne : « A | anglais | français »
  lignes: (txt) => txt.trim().split("\n").map((l) => l.split("|").map((s) => s.trim())),
  // Missions. choix : [réplique, réaction, traduction] si elle convient ; ["!réplique", réaction, explication] sinon.
  dit: (en, fr) => ({ qui: "guide", en, fr }),
  choix: (...c) => ({ qui: "moi", choix: c.map(([en, reaction, x]) => (en[0] === "!" ? { en: en.slice(1), ok: false, reaction, explication: x } : { en, ok: true, reaction, fr: x })) }),
  libre: (consigne, modele, exemple, reaction, fr) => ({ qui: "moi", libre: { consigne, modele, exemple, reaction, fr } }),
  par: (guide, ligne) => ({ ...ligne, par: guide }), // cette réplique (ou cette réaction) est dite par une autre guide que celle du quartier
};
window.QUARTIERS_A2 = [];
