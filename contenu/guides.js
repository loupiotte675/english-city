// Chargé au démarrage : les 4 guides, les voix des figurants, les défis de la semaine.
// Le contenu des leçons, lui, se charge ville par ville (VILLES[].fichiers dans villes.js).

window.GUIDES = {
  emilie: {
    nom: "Émilie", role: "barista au Café des Roses", roles: "barista et serveuse à Rosebury ; à la banque et à la poste à Maplewood ; au standard à Harbourton ; au cinéma et à la rédaction du journal à Brightwell ; au Comedy Club et au bar à Studio City", photo: "img/guides/emilie.jpg",
    yeux: { g: [48.2, 35.5], d: [65.5, 40.3], l: 11.5, a: 14 },
    couleur: "#ff7a59", voix: { lang: "en-GB", pitch: 1.15 },
    bonjour: ["Hi! I'm Émilie.", "Bienvenue au café ! Ici, on apprend à dire bonjour et à commander comme un vrai Londonien."],
    bravo: ["Lovely!", "Brilliant!", "Yes! Well done!", "Perfect!"],
    oups: ["Almost!", "Not quite…", "Nice try!"],
  },
  manon: { // identifiant interne gardé (progression et voix) : à l'écran, c'est Kristen
    nom: "Kristen", role: "agente à la gare de Kings Road", roles: "à la gare et à l'hôtel à Rosebury ; ta voisine et ta médecin à Maplewood ; à la location de voitures à Harbourton ; recruteuse à Brightwell ; à la radio à Studio City", photo: "img/guides/kristen.jpg",
    yeux: { g: [42.8, 33.8], d: [57.3, 33.3], l: 11, a: -2 },
    couleur: "#2d9cdb", voix: { lang: "en-GB", pitch: 0.95 },
    bonjour: ["Good morning! I'm Kristen.", "À la gare, on apprend les nombres, l'heure et comment acheter un billet sans stresser."],
    bravo: ["Excellent!", "Spot on!", "Great job!", "Exactly!"],
    oups: ["Close!", "Not this time.", "Let's check that."],
  },
  meghane: { // identifiant interne gardé : à l'écran, c'est Bell
    nom: "Bell", role: "vendeuse à la boutique Colours", roles: "à la boutique et au supermarché à Rosebury ; hôtesse de l'air à Maplewood ; au bureau, en vacances et aux infos à Harbourton ; sur le canapé des séries à Brightwell ; dans la rue de l'argot à Studio City", photo: "img/guides/bell.jpg",
    yeux: { g: [39.8, 32.8], d: [53.2, 30.2], l: 10.5, a: -11 },
    couleur: "#9b51e0", voix: { lang: "en-US", pitch: 1.1 },
    bonjour: ["Hey there! I'm Bell.", "Dans ma boutique, on parle couleurs, prix et tailles. Tu vas voir, c'est plus facile qu'un essayage !"],
    bravo: ["Amazing!", "You got it!", "Super!", "Nailed it!"],
    oups: ["Oops!", "Hmm, not quite.", "Almost there!"],
  },
  kira: {
    nom: "Kira", role: "ta coach, elle connaît toute la ville", roles: "ta coach partout, et à la salle de sport à Maplewood ; à l'atelier de dépannage à Harbourton ; au café-débat et au labo à Brightwell ; guide du tour des accents à Studio City", photo: "img/guides/kira.jpg",
    yeux: { g: [41.7, 40.1], d: [59.5, 40.2], l: 12, a: 0 },
    couleur: "#1fa37e", voix: { lang: "en-GB", pitch: 1.0 },
    bonjour: ["Hello again!", "Je t'accompagne partout : révisions, défis de la semaine et jours de flemme."],
    bravo: ["Fantastic!", "Great!", "Well done!", "Keep going!"],
    oups: ["No worries.", "That's how we learn.", "Try again!"],
  },
};

// Les figurants des dialogues : un prénom et une voix, jamais de visage (accents variés).
window.VOIX = {
  tom: { nom: "Tom", voix: { lang: "en-GB", pitch: 0.8 } },
  lucy: { nom: "Lucy", voix: { lang: "en-GB", pitch: 1.2 } },
  sam: { nom: "Sam", voix: { lang: "en-US", pitch: 0.9 } },
  jack: { nom: "Jack", voix: { lang: "en-AU", pitch: 0.85 } },
  priya: { nom: "Priya", voix: { lang: "en-GB", pitch: 1.05 } },
  ben: { nom: "Ben", voix: { lang: "en-US", pitch: 0.75 } },
  // Maplewood (A2)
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
  // Le roman et la série : celui qui raconte, l'écran vert, la voix qui annonce les lieux.
  theo: { nom: "Theo", voix: { lang: "en-GB", pitch: 0.9 } },
  ecran: { nom: "Écran", voix: { lang: "en-US", pitch: 0.6 } },
  narrateur: { nom: "Narrateur", voix: { lang: "en-GB", pitch: 0.65 } },
  dani: { nom: "Dani", voix: { lang: "en-GB", pitch: 1.12 } },
  frank: { nom: "Frank", voix: { lang: "en-GB", pitch: 0.58 } },
  sol: { nom: "Sol", voix: { lang: "en-US", pitch: 0.88 } },
  grace: { nom: "Grace", voix: { lang: "en-AU", pitch: 1.0 } },
  caller: { nom: "The caller", voix: { lang: "en-IE", pitch: 0.68 } },
  hale: { nom: "Inspector Hale", voix: { lang: "en-GB", pitch: 0.9 } },
  vane: { nom: "Councillor Vane", voix: { lang: "en-GB", pitch: 0.76 } },
  pike: { nom: "Mrs Pike", voix: { lang: "en-GB", pitch: 1.25 } },
  maggie: { nom: "Maggie", voix: { lang: "en-IE", pitch: 1.12 } },
  jamie: { nom: "Jamie", voix: { lang: "en-GB", pitch: 1.6 } },
  appel: { nom: "Someone on the phone", voix: { lang: "en-GB", pitch: 0.95 } },
  // Harbourton (B1) et la suite
  owen: { nom: "Owen", voix: { lang: "en-GB", pitch: 0.72 } },
  leo: { nom: "Leo", voix: { lang: "en-US", pitch: 0.95 } },
  walter: { nom: "Walter", voix: { lang: "en-GB", pitch: 0.62 } },
  nadia: { nom: "Nadia", voix: { lang: "en-GB", pitch: 1.12 } },
  callum: { nom: "Callum", voix: { lang: "en-IE", pitch: 0.78 } },
  hannah: { nom: "Hannah", voix: { lang: "en-US", pitch: 1.15 } },
  marcus: { nom: "Marcus", voix: { lang: "en-US", pitch: 0.7 } },
  iris: { nom: "Iris", voix: { lang: "en-AU", pitch: 1.05 } },
  repondeur: { nom: "Voicemail", voix: { lang: "en-GB", pitch: 0.9 } },
  tourisme: { nom: "Tourist office", voix: { lang: "en-IE", pitch: 1.0 } },
  // Studio City (C1) : le tour du monde des accents
  nate: { nom: "Nate", voix: { lang: "en-AU", pitch: 0.75 } },
  dex: { nom: "Dex", voix: { lang: "en-US", pitch: 0.82 } },
  hank: { nom: "Hank", voix: { lang: "en-US", pitch: 0.66 } },
  bella: { nom: "Chloe", voix: { lang: "en-US", pitch: 1.18 } },
  hamish: { nom: "Hamish", voix: { lang: "en-GB", pitch: 0.66 } },
  fiona: { nom: "Fiona", voix: { lang: "en-GB", pitch: 1.08 } },
  sinead: { nom: "Sinéad", voix: { lang: "en-IE", pitch: 1.12 } },
  dev: { nom: "Dev", voix: { lang: "en-IN", pitch: 0.85 } },
  anjali: { nom: "Anjali", voix: { lang: "en-IN", pitch: 1.1 } },
  tunde: { nom: "Tunde", voix: { lang: "en-NG", pitch: 0.8 } },
  sheila: { nom: "Sheila", voix: { lang: "en-AU", pitch: 1.15 } },
};

window.DEFIS = [
  { id: "ecoute", titre: "Oreilles d'or", texte: "Écoute 25 phrases en anglais", cible: 25, stat: "ecoutes" },
  { id: "cartes", titre: "Mémoire d'éléphant", texte: "Révise 40 cartes", cible: 40, stat: "cartes" },
  { id: "jours", titre: "Petit à petit", texte: "Pratique 4 jours cette semaine", cible: 4, stat: "jours" },
  { id: "ecrit", titre: "Plume anglaise", texte: "Écris 20 bonnes réponses au clavier", cible: 20, stat: "ecrits" },
  { id: "lecons", titre: "Explorateur", texte: "Termine 3 leçons ou missions", cible: 3, stat: "lecons" },
];
