// L'entrée des quartiers et des missions : la guide debout, en entier, avec sa phrase.
//
// Ajouter une image détourée (fond transparent, 1000 px de haut) :
//   1. la mettre dans img/guides/entier/ ;
//   2. ajouter son nom dans ENTIERS_PRETES ci-dessous, et le fichier dans FICHIERS de sw.js.
// Les quartiers l'utilisent alors tout seuls. Tant qu'elle manque, c'est le rond avec le visage qui s'affiche.
window.ENTIERS_PRETES = ["kristen", "kristen-gare", "kristen-location", "kristen-medecin", "bell", "bell-hotesse", "bell-bureau", "emilie-banque", "emilie-cafe", "kira", "kira-fete", "kira-coach"];
// Toutes les images attendues sont là.

// quartier → image, phrase d'entrée [anglais, français], phrase de début de mission [anglais, français].
// Plusieurs guides (quartier.guides) : une image par guide, dans le même ordre. Il les faut toutes pour les montrer debout.
window.ENTREES = {
  // Rosebury (A1)
  cafe: { image: "emilie-cafe", entree: ["Hi! Welcome to my café. Come in!", "Salut ! Bienvenue dans mon café. Entre !"], mission: ["Are you ready? Let's order a real coffee!", "Tu es prêt ? On commande un vrai café !"] },
  gare: { image: "kristen-gare", entree: ["Good morning! The train is on time. You too!", "Bonjour ! Le train est à l'heure. Toi aussi !"], mission: ["A ticket to London? Let's go!", "Un billet pour Londres ? C'est parti !"] },
  boutique: { image: "bell", entree: ["Hey there! Come in, I love your style!", "Coucou ! Entre, j'adore ton style !"], mission: ["Let's find the perfect T-shirt!", "On va trouver le T-shirt parfait !"] },
  supermarche: { image: "bell", entree: ["Yes, I work here too! Are you hungry?", "Oui, je travaille ici aussi ! Tu as faim ?"], mission: ["Take a basket. Let's go shopping!", "Prends un panier. On fait les courses !"] },
  rue: { image: "kira", entree: ["Let's go for a walk! I know every street.", "Allons nous promener ! Je connais toutes les rues."], mission: ["Are you lost? Don't worry, just ask!", "Tu es perdu ? Pas de panique, demande !"] },
  hotel: { image: "kristen", entree: ["It's me again! No trains here, only beds.", "C'est encore moi ! Ici, pas de trains, seulement des lits."], mission: ["Your room is ready. Are you?", "Ta chambre est prête. Et toi ?"] },
  restaurant: { image: "emilie-cafe", entree: ["Me again! Coffee by day, dinner by night.", "Encore moi ! Café le jour, dîner le soir."], mission: ["Your table is ready. Are you hungry?", "Ta table est prête. Tu as faim ?"] },
  meteo: { image: "kira", entree: ["Sun or rain? In England, take both!", "Soleil ou pluie ? En Angleterre, prévois les deux !"], mission: ["Let's talk about the weather. It's very English!", "Parlons de la météo. C'est très anglais !"] },
  // Maplewood (A2)
  appart: { image: "kristen", entree: ["Hi! I'm your neighbour. Come in!", "Salut ! Je suis ta voisine. Entre !"], mission: ["There's a free flat opposite mine. Come and see!", "Il y a un appartement libre en face du mien. Viens voir !"] },
  medecin: { image: "kristen-medecin", entree: ["Yes, it's me again! Today, I'm your doctor.", "Oui, c'est encore moi ! Aujourd'hui, je suis ta médecin."], mission: ["Next, please! Oh, it's you. What's wrong?", "Au suivant ! Oh, c'est toi. Qu'est-ce qui ne va pas ?"] },
  banque: { image: "emilie-banque", entree: ["No coffee today. Let's open your account!", "Pas de café aujourd'hui. On ouvre ton compte !"], mission: ["Have you got your passport? Let's do this!", "Tu as ton passeport ? C'est parti !"] },
  poste: { image: "emilie-banque", entree: ["Me again! I never stop, you know.", "Encore moi ! Je n'arrête jamais, tu sais."], mission: ["A parcel for your grandmother? I can help!", "Un colis pour ta grand-mère ? Je peux t'aider !"] },
  sport: { image: "kira-coach", entree: ["New shoes, same coach! Are you ready?", "Nouvelles baskets, même coach ! Tu es prêt ?"], mission: ["It's your first session. Easy, I promise!", "C'est ta première séance. Facile, promis !"] },
  aeroport: { image: "bell-hotesse", entree: ["It's me! Today, I'm your flight attendant.", "C'est moi ! Aujourd'hui, je suis ton hôtesse de l'air."], mission: ["Hurry up! We've got a plane to catch!", "Dépêche-toi ! On a un avion à prendre !"] },
  fete: { image: ["kristen", "emilie-cafe", "bell", "kira-fete"], entree: ["We're all here! Come in, it's party time!", "On est toutes là ! Entre, c'est la fête !"], mission: ["The party starts now. Come and meet everyone!", "La fête commence. Viens rencontrer tout le monde !"] },
  // Harbourton (B1)
  bureau: { image: "bell-bureau", entree: ["Guess who's your team leader? Me!", "Devine qui est ta cheffe d'équipe ? Moi !"], mission: ["It's your first day. No pressure!", "C'est ton premier jour. Pas de pression !"] },
  appels: { image: "emilie-banque", entree: ["Hold the line, please! Oh, it's you!", "Ne quittez pas ! Oh, c'est toi !"], mission: ["The phone's ringing. It's for you!", "Le téléphone sonne. C'est pour toi !"] },
  garage: { image: "kira", entree: ["Hi! Is it broken? I love broken things!", "Salut ! C'est cassé ? J'adore ce qui est cassé !"], mission: ["Show me the patient. I've got my tools!", "Montre-moi le malade. J'ai mes outils !"] },
  vacances: { image: "bell", entree: ["Take off your shoes! We're on the beach!", "Enlève tes chaussures ! On est à la plage !"], mission: ["Tell me everything. I love stories!", "Raconte-moi tout. J'adore les histoires !"] },
  location: { image: "kristen-location", entree: ["Welcome! Trains or cars, I'm always on time.", "Bienvenue ! En train ou en voiture, je suis toujours à l'heure."], mission: ["Let's find you the right car.", "On va te trouver la bonne voiture."] },
  infos: { image: "bell-bureau", entree: ["Shh! We're live in ten seconds!", "Chut ! On est en direct dans dix secondes !"], mission: ["Don't panic. It's only live television.", "Pas de panique. Ce n'est que du direct."] },
  cinema: { image: "emilie-banque", entree: ["Popcorn? You can't watch a film without it!", "Du pop-corn ? On ne regarde pas un film sans ça !"], mission: ["Quick! The film starts in ten minutes!", "Vite ! Le film commence dans dix minutes !"] },
  series: { image: "bell", entree: ["One more episode? You can't say no!", "Encore un épisode ? Tu ne peux pas dire non !"], mission: ["Hurry up! The finale starts at nine!", "Dépêche-toi ! Le dernier épisode commence à neuf heures !"] },
  debat: { image: "kira", entree: ["Coffee first, arguments later!", "D'abord le café, ensuite les arguments !"], mission: ["The room is full. It's your turn!", "La salle est pleine. C'est ton tour !"] },
  actus: { image: "emilie-banque", entree: ["Welcome to the newsroom! Can you spell?", "Bienvenue à la rédaction ! Tu sais écrire sans fautes ?"], mission: ["Eighteen minutes left, and no front page!", "Plus que dix-huit minutes, et pas de une !"] },
  entretien: { image: "kristen", entree: ["Take a seat. I don't bite, I promise.", "Assieds-toi. Je ne mords pas, promis."], mission: ["Straighten your collar. It's your turn.", "Redresse ton col. C'est ton tour."] },
  labo: { image: "kira", entree: ["Welcome to my lab! Don't touch anything!", "Bienvenue dans mon labo ! Ne touche à rien !"], mission: ["Quick! The robot is singing again!", "Vite ! Le robot s'est remis à chanter !"] },
  humour: { image: "emilie-banque", entree: ["Two drinks minimum, and no crying!", "Deux boissons minimum, et on ne pleure pas !"], mission: ["The comedian is ill. It's you, tonight!", "L'humoriste est malade. Ce soir, c'est toi !"] },
  accents: { image: "kira", entree: ["All aboard! Mind your accent!", "En voiture ! Attention à ton accent !"], mission: ["I've lost my voice. You're the guide!", "J'ai perdu ma voix. C'est toi, le guide !"] },
  argot: { image: "bell", entree: ["Yo! Leave your textbook at the door!", "Yo ! Laisse ton manuel à l'entrée !"], mission: ["Half friends, half investors. Good luck!", "Moitié potes, moitié investisseurs. Bonne chance !"] },
  bar: { image: "emilie-cafe", entree: ["What'll it be? It's on the house!", "Qu'est-ce que je te sers ? C'est la maison qui offre !"], mission: ["Hold the fort, I'll be right back!", "Garde la boutique, je reviens !"] },
  podcast: { image: "kristen", entree: ["Quiet, please. We're live in ten seconds!", "Silence, s'il te plaît. Direct dans dix secondes !"], mission: ["I've lost my voice. You're the host tonight!", "Je n'ai plus de voix. C'est toi qui présentes ce soir !"] },
  studio: { image: ["emilie-cafe", "kristen", "bell", "kira"], entree: ["This is the Studio. Turn off the subtitles!", "C'est le Studio. Éteins les sous-titres !"], mission: ["Close your eyes. Just listen.", "Ferme les yeux. Écoute, c'est tout."] },
};
