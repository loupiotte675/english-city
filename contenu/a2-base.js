// Vague 3 : ville A2, Maplewood. Même format de leçon que la ville A1 (voir a1-base.js), avec en plus :
//   redaction : un petit texte à écrire, corrigé avec des explications (voir ETAPES.redaction dans app.js et contenu/ecrit.js)
//     { titre, consigne, mots: longueur minimale, points: [[ce qu'il faut dire, ce qu'on cherche (sur le texte normalisé), exemple]], modele, modeleFr }
//   dialogue.allure : vitesse des voix par rapport au réglage (1.1 = un peu plus rapide qu'en A1)
// Ce fichier : les guides de Maplewood, les nouvelles voix, et de petites fonctions pour écrire le contenu plus court.

Object.assign(window.GUIDES, {
  nora: {
    nom: "Nora", role: "ta voisine à Maplewood", couleur: "#d9861a", voix: { lang: "en-GB", pitch: 1.1 },
    bonjour: ["Hi, neighbour! I'm Nora.", "Bienvenue dans mon appartement ! Fais comme chez toi : ici, on parle de la famille, de la maison et de tous les petits gestes du quotidien."],
    bravo: ["Brilliant!", "You're a star!", "Lovely work!", "That's it!"],
    oups: ["So close!", "Not quite.", "Don't worry!"],
  },
  kim: {
    nom: "Dr Kim", role: "médecin au cabinet de Maplewood", couleur: "#1c8f73", voix: { lang: "en-US", pitch: 1.0 },
    bonjour: ["Hello, I'm Dr Kim. Come in!", "Ici, on apprend à dire où on a mal, à comprendre un conseil et à lire une ordonnance. Détends-toi, je ne pique pas."],
    bravo: ["Excellent!", "Very good!", "You're in great shape!", "Perfect!"],
    oups: ["Almost.", "Let's look at that again.", "It's nothing serious!"],
  },
  amara: {
    nom: "Amara", role: "conseillère à la banque", couleur: "#3568cf", voix: { lang: "en-GB", pitch: 0.95 },
    bonjour: ["Good morning! I'm Amara.", "Comptes, cartes, colis, formulaires : tout ce qui a l'air compliqué, on le fait ensemble, un mot après l'autre."],
    bravo: ["Exactly!", "Well done!", "That's right!", "Very impressive!"],
    oups: ["Not exactly.", "Let's check.", "Nearly!"],
  },
  jade: {
    nom: "Jade", role: "coach à la salle de sport", couleur: "#d8600f", voix: { lang: "en-AU", pitch: 1.1 },
    bonjour: ["Hey! I'm Jade. Ready?", "On échauffe les muscles et l'anglais en même temps. Zéro pression : ici, tout le monde a commencé débutant."],
    bravo: ["Awesome!", "Yes! High five!", "You smashed it!", "Great effort!"],
    oups: ["One more try!", "Nearly there!", "Shake it off!"],
  },
});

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
};
window.QUARTIERS_A2 = [];
