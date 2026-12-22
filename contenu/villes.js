// Les 5 villes : une par niveau, reliées par le train. Passer de niveau = prendre le train.
// Une ville sans quartiers jouables (pas encore de vague) s'affiche avec ses quartiers prévus, verrouillés.
window.VILLES = [
  { id: "A1", nom: "Rosebury", sousTitre: "La petite ville où tout commence", couleur: "#ff7a59", mots: 600,
    quartiers: ["cafe", "gare", "boutique", "supermarche", "rue", "hotel", "restaurant", "meteo"] },
  { id: "A2", nom: "Maplewood", sousTitre: "La vie de tous les jours", couleur: "#f2a93b", mots: 1500, vague: 3,
    prevus: [
      { nom: "L'Appartement", situation: "La maison, la famille, le quotidien", dessin: "appart", couleur: "#f2a93b" },
      { nom: "Le Cabinet médical", situation: "Le corps, dire ce qui ne va pas", dessin: "medecin", couleur: "#27ae8f" },
      { nom: "La Banque", situation: "Ouvrir un compte, retirer de l'argent", dessin: "banque", couleur: "#3d7be0" },
      { nom: "La Poste", situation: "Envoyer un colis, remplir un formulaire", dessin: "poste", couleur: "#e05d3d" },
      { nom: "La Salle de sport", situation: "Le corps, les habitudes, les conseils", dessin: "sport", couleur: "#1fa37e" },
      { nom: "L'Aéroport", situation: "Voyager, l'enregistrement, la douane", dessin: "aeroport", couleur: "#5b6ee1" },
      { nom: "La Fête", situation: "Inviter, raconter son week-end (passé)", dessin: "fete", couleur: "#e2557a" },
    ] },
  { id: "B1", nom: "Harbourton", sousTitre: "Le port, le travail, les histoires", couleur: "#5b6ee1", mots: 2500, vague: 4,
    prevus: [
      { nom: "Le Bureau", situation: "Le travail, les réunions", dessin: "bureau", couleur: "#5b6ee1" },
      { nom: "Appels et mails pro", situation: "Téléphoner, écrire un mail clair", dessin: "appels", couleur: "#3d7be0" },
      { nom: "Le Dépanneur", situation: "Expliquer une panne, faire réparer", dessin: "garage", couleur: "#f2994a" },
      { nom: "Raconter ses vacances", situation: "Le passé, les souvenirs", dessin: "plage", couleur: "#0097b2" },
      { nom: "La Location de voitures", situation: "Louer, le contrat, la route", dessin: "location", couleur: "#e05d3d" },
      { nom: "Les Infos", situation: "Comprendre un journal radio", dessin: "infos", couleur: "#2b2350" },
    ] },
  { id: "B2", nom: "Brightwell", sousTitre: "La ville des écrans et des débats", couleur: "#e2557a", mots: 4000, vague: 5,
    prevus: [
      { nom: "Le Cinéma", situation: "Raconter un film, donner son avis", dessin: "cinema", couleur: "#e2557a" },
      { nom: "Les Séries", situation: "Épisodes écrits pour l'appli, sans texte", dessin: "series", couleur: "#9b51e0" },
      { nom: "Le Café-débat", situation: "Opinions, être d'accord ou pas", dessin: "debat", couleur: "#d35400" },
      { nom: "Les Actualités", situation: "Articles, nuances, le conditionnel", dessin: "actus", couleur: "#3d7be0" },
      { nom: "L'Entretien d'embauche", situation: "Se vendre, parler de son parcours", dessin: "entretien", couleur: "#27ae8f" },
      { nom: "Le Labo tech", situation: "Technologie, expliquer un problème", dessin: "labo", couleur: "#2d9cdb" },
    ] },
  { id: "C1", nom: "Studio City", sousTitre: "Comprendre comme un natif", couleur: "#2b2350", mots: 8000, vague: 6,
    prevus: [
      { nom: "Le Club de l'humour", situation: "Blagues, ironie, sous-entendus", dessin: "humour", couleur: "#f2994a" },
      { nom: "Le Tour des accents", situation: "UK, US, Australie, Écosse, Irlande…", dessin: "accents", couleur: "#0097b2" },
      { nom: "La Rue de l'argot", situation: "Argot et langage familier", dessin: "argot", couleur: "#e2557a" },
      { nom: "Le Bar des expressions", situation: "Expressions idiomatiques", dessin: "bar", couleur: "#d35400" },
      { nom: "La Radio", situation: "Podcasts et débats rapides", dessin: "podcast", couleur: "#5b6ee1" },
      { nom: "Le Studio TV", situation: "Boss final : un épisode sans sous-titres", dessin: "studio", couleur: "#2b2350", boss: true },
    ] },
];

// Test de niveau de fin de ville : questions de grammaire écrites à la main (le reste est tiré des leçons).
window.TESTS = {
  A1: [
    { type: "qcm", consigne: "Complète : She ___ a teacher.", choix: ["is", "are", "am"], bonne: 0 },
    { type: "qcm", consigne: "Complète : There ___ two banks in my street.", choix: ["are", "is", "be"], bonne: 0 },
    { type: "qcm", consigne: "Complète : Do you have ___ eggs?", choix: ["any", "some", "a"], bonne: 0 },
    { type: "qcm", consigne: "Complète : How ___ apples do you need?", choix: ["many", "much", "lot"], bonne: 0 },
    { type: "qcm", consigne: "Complète : My brother ___ in London.", choix: ["lives", "live", "living"], bonne: 0 },
    { type: "qcm", consigne: "« Un sac rouge » se dit :", choix: ["a red bag", "a bag red", "a reds bag"], bonne: 0 },
    { type: "qcm", consigne: "Complète : I'd like ___ book a room.", choix: ["to", "for", "—"], bonne: 0 },
    { type: "qcm", consigne: "Complète : The light ___ work.", choix: ["doesn't", "don't", "isn't"], bonne: 0 },
    { type: "qcm", consigne: "Le sac de Lucy, c'est :", choix: ["her bag", "his bag", "she bag"], bonne: 0 },
    { type: "qcm", consigne: "Complète : The train leaves ___ six o'clock.", choix: ["at", "on", "in"], bonne: 0 },
    { type: "qcm", consigne: "« J'ai faim » se dit :", choix: ["I'm hungry.", "I have hungry.", "I have hunger."], bonne: 0 },
    { type: "qcm", consigne: "Regarde, il pleut ! →", choix: ["Look, it's raining!", "Look, it rains!", "Look, it rain!"], bonne: 0 },
    { type: "qcm", consigne: "Complète : It ___ be sunny tomorrow.", choix: ["will", "is", "does"], bonne: 0 },
    { type: "qcm", consigne: "Complète : ___ apple, please.", choix: ["An", "A", "Two"], bonne: 0 },
    { type: "qcm", consigne: "Complète : You ___ smoke here.", choix: ["can't", "don't can", "not can"], bonne: 0 },
    { type: "qcm", consigne: "« Tournez à gauche » se dit :", choix: ["Turn left.", "Turn right.", "You turn to left."], bonne: 0 },
  ],
};
