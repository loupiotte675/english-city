// Contenu de la ville : un quartier = une situation de la vie + un niveau.
// Types d'étapes : explication, decouverte, qcm, ecoute, ecrire, dictee, ordre, paires, trou.
// Le texte des explications accepte <b> et <i>. Tout ce qui est anglais peut être lu à voix haute.

window.GUIDES = {
  emilie: {
    nom: "Émilie", role: "barista au Café des Roses", roles: "barista et serveuse à Rosebury ; à la banque et à la poste à Maplewood", photo: "img/guides/emilie.jpg",
    yeux: { g: [48.2, 35.5], d: [65.5, 40.3], l: 11.5, a: 14 },
    couleur: "#ff7a59", voix: { lang: "en-GB", pitch: 1.15 },
    bonjour: ["Hi! I'm Émilie.", "Bienvenue au café ! Ici, on apprend à dire bonjour et à commander comme un vrai Londonien."],
    bravo: ["Lovely!", "Brilliant!", "Yes! Well done!", "Perfect!"],
    oups: ["Almost!", "Not quite…", "Nice try!"],
  },
  manon: {
    nom: "Manon", role: "agente à la gare de Kings Road", roles: "à la gare et à l'hôtel à Rosebury ; ta voisine et ta médecin à Maplewood", photo: "img/guides/manon.jpg",
    yeux: { g: [48, 34], d: [65.2, 35.5], l: 11, a: 5 },
    couleur: "#2d9cdb", voix: { lang: "en-GB", pitch: 0.95 },
    bonjour: ["Good morning! I'm Manon.", "À la gare, on apprend les nombres, l'heure et comment acheter un billet sans stresser."],
    bravo: ["Excellent!", "Spot on!", "Great job!", "Exactly!"],
    oups: ["Close!", "Not this time.", "Let's check that."],
  },
  meghane: {
    nom: "Méghane", role: "vendeuse à la boutique Colours", roles: "à la boutique et au supermarché à Rosebury ; hôtesse de l'air à Maplewood", photo: "img/guides/meghane.jpg",
    yeux: { g: [43.7, 36.6], d: [60.8, 38.2], l: 12, a: 6 },
    couleur: "#9b51e0", voix: { lang: "en-US", pitch: 1.1 },
    bonjour: ["Hey there! I'm Méghane.", "Dans ma boutique, on parle couleurs, prix et tailles. Tu vas voir, c'est plus facile qu'un essayage !"],
    bravo: ["Amazing!", "You got it!", "Super!", "Nailed it!"],
    oups: ["Oops!", "Hmm, not quite.", "Almost there!"],
  },
  kira: {
    nom: "Kira", role: "ta coach, elle connaît toute la ville", roles: "ta coach partout, et à la salle de sport à Maplewood", photo: "img/guides/kira.jpg",
    yeux: { g: [41.7, 40.1], d: [59.5, 40.2], l: 12, a: 0 },
    couleur: "#1fa37e", voix: { lang: "en-GB", pitch: 1.0 },
    bonjour: ["Hello again!", "Je t'accompagne partout : révisions, défis de la semaine et jours de flemme."],
    bravo: ["Fantastic!", "Great!", "Well done!", "Keep going!"],
    oups: ["No worries.", "That's how we learn.", "Try again!"],
  },
};

window.QUARTIERS = [
  // ───────────────────────────── 1. LE CAFÉ ─────────────────────────────
  {
    id: "cafe", nom: "Le Café des Roses", situation: "Dire bonjour, se présenter, commander", niveau: "A1",
    guide: "emilie", dessin: "cafe", couleur: "#ff7a59",
    lecons: [
      {
        id: "cafe-1", titre: "Dire bonjour", sousTitre: "Hello, please, thank you",
        etapes: [
          { type: "explication", texte: "Pour dire bonjour en anglais, on dit <b>Hello</b>. Entre copains, on dit plutôt <b>Hi</b>, comme « salut ». Et pour partir : <b>Goodbye</b>, ou juste <b>Bye</b>.", exemple: { en: "Hi, Émilie!", fr: "Salut Émilie !" } },
          { type: "decouverte", titre: "Les mots pour saluer", mots: [
            { en: "hello", fr: "bonjour" }, { en: "hi", fr: "salut" }, { en: "goodbye", fr: "au revoir" },
            { en: "bye", fr: "salut (pour partir)" }, { en: "good morning", fr: "bonjour (le matin)" }, { en: "good evening", fr: "bonsoir" } ] },
          { type: "ecoute", en: "Good morning!", consigne: "Écoute. Ça veut dire quoi ?", choix: ["Bonjour (le matin)", "Bonsoir", "Au revoir"], bonne: 0 },
          { type: "qcm", consigne: "Tu entres au café à 8 h du matin. Tu dis :", choix: ["Good morning!", "Good evening!", "Goodbye!"], bonne: 0, aide: "Morning = le matin. Evening = le soir." },
          { type: "explication", texte: "<b>Please</b> = s'il te plaît ou s'il vous plaît. <b>Thank you</b> = merci, et <b>thanks</b>, c'est plus court, entre amis. Les Anglais disent please et thank you tout le temps : sans please, une demande paraît vite impolie !", exemple: { en: "A tea, please.", fr: "Un thé, s'il vous plaît." } },
          { type: "decouverte", titre: "Les mots magiques", mots: [
            { en: "please", fr: "s'il vous plaît" }, { en: "thank you", fr: "merci" }, { en: "thanks", fr: "merci (plus court)" },
            { en: "yes", fr: "oui" }, { en: "no", fr: "non" }, { en: "sorry", fr: "pardon, désolé" } ] },
          { type: "paires", consigne: "Relie chaque mot à sa traduction", paires: [["hello", "bonjour"], ["goodbye", "au revoir"], ["please", "s'il vous plaît"], ["thank you", "merci"], ["sorry", "pardon"]] },
          { type: "ecrire", consigne: "Écris « merci » en anglais", fr: "merci", reponses: ["thank you", "thanks", "thank you very much"], indice: "Deux mots : thank…" },
          { type: "dictee", en: "Good evening", consigne: "Écoute et écris ce que tu entends" },
          { type: "ecrire", consigne: "Écris « oui » en anglais", fr: "oui", reponses: ["yes"], indice: "Trois lettres, commence par y" },
        ],
      },
      {
        id: "cafe-2", titre: "Je m'appelle…", sousTitre: "I am, my name is",
        etapes: [
          { type: "explication", texte: "<b>I am</b> veut dire « je suis ». À l'oral, les Anglais le raccourcissent presque toujours en <b>I'm</b> : on colle les deux mots et l'apostrophe remplace le « a ». Autre détail : <b>I</b> (je) s'écrit toujours en majuscule, même au milieu d'une phrase.", exemple: { en: "I'm Léa.", fr: "Je suis Léa." } },
          { type: "decouverte", titre: "Se présenter", mots: [
            { en: "I am", fr: "je suis" }, { en: "I'm", fr: "je suis (forme courte)" }, { en: "my name is", fr: "je m'appelle" },
            { en: "what's your name?", fr: "comment tu t'appelles ?" }, { en: "nice to meet you", fr: "enchanté(e)" }, { en: "I'm from France", fr: "je viens de France" } ] },
          { type: "trou", consigne: "Complète la phrase", phrase: "I ___ Tom.", fr: "Je suis Tom.", reponses: ["am"] },
          { type: "qcm", consigne: "Comment dit-on « Je m'appelle Léa » ?", choix: ["My name is Léa.", "I name Léa.", "Me name is Léa."], bonne: 0, aide: "Mot à mot : « Mon nom est Léa »." },
          { type: "explication", texte: "<b>What's your name?</b> mot à mot, c'est « Quel est ton nom ? ». <b>What</b> = quoi, quel. <b>What's</b> = what is raccourci. <b>Your</b> = ton, ta, votre. Même logique que I'm : on colle et on met une apostrophe.", exemple: { en: "What's your name?", fr: "Comment tu t'appelles ?" } },
          { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Comment tu t'appelles ?", mots: ["What's", "your", "name?"], intrus: ["my"] },
          { type: "ecoute", en: "Nice to meet you!", consigne: "Écoute. Ça veut dire quoi ?", choix: ["Enchanté !", "À bientôt !", "Bonne journée !"], bonne: 0 },
          { type: "ecrire", consigne: "Écris en anglais", fr: "Je viens de France.", reponses: ["I'm from France", "I am from France"], indice: "I'm from…" },
          { type: "dictee", en: "My name is Émilie.", consigne: "Écoute et écris la phrase" },
          { type: "ecrire", consigne: "Écris en anglais, avec la forme courte", fr: "Je suis Léa.", reponses: ["I'm Léa", "I'm Lea", "I am Léa", "I am Lea"], indice: "I'm + prénom" },
        ],
      },
      {
        id: "cafe-3", titre: "Commander", sousTitre: "a, an, Can I have…?",
        etapes: [
          { type: "explication", texte: "<b>a</b> veut dire « un » ou « une ». Mais devant un mot qui commence par un son de voyelle (a, e, i, o, u), on dit <b>an</b>, pour que ça glisse mieux. Essaie de dire « a orange » à voix haute : ça accroche ! Alors on dit <b>an orange</b>.", exemple: { en: "a coffee, an orange juice", fr: "un café, un jus d'orange" } },
          { type: "decouverte", titre: "Au comptoir", mots: [
            { en: "coffee", fr: "café" }, { en: "tea", fr: "thé" }, { en: "water", fr: "eau" },
            { en: "orange juice", fr: "jus d'orange" }, { en: "milk", fr: "lait" }, { en: "sugar", fr: "sucre" }, { en: "cake", fr: "gâteau" } ] },
          { type: "qcm", consigne: "Complète : ___ apple (une pomme)", choix: ["an", "a"], bonne: 0, aide: "Apple commence par le son « a » : on dit an." },
          { type: "qcm", consigne: "Complète : ___ tea", choix: ["a", "an"], bonne: 0, aide: "Tea commence par « t », une consonne : on dit a." },
          { type: "explication", texte: "La phrase magique du café : <b>Can I have…, please?</b> = « Est-ce que je peux avoir…, s'il vous plaît ? ». Avec ça, tu peux commander n'importe quoi, n'importe où.", exemple: { en: "Can I have a tea, please?", fr: "Je peux avoir un thé, s'il vous plaît ?" } },
          { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Je peux avoir un café, s'il vous plaît ?", mots: ["Can", "I", "have", "a", "coffee,", "please?"], intrus: ["an"] },
          { type: "ecoute", en: "Can I have a tea with milk, please?", consigne: "Écoute la commande. Qu'est-ce qu'on demande ?", choix: ["Un thé au lait", "Un café au lait", "Un thé sans sucre"], bonne: 0, aide: "With = avec. Un thé avec du lait !" },
          { type: "ecrire", consigne: "Commande poliment un jus d'orange", fr: "Je peux avoir un jus d'orange, s'il vous plaît ?", reponses: ["Can I have an orange juice, please", "An orange juice, please", "Can I have an orange juice please"], indice: "Can I have an… (attention : an !)" },
          { type: "dictee", en: "A coffee, please.", consigne: "Écoute et écris" },
          { type: "paires", consigne: "Relie chaque boisson", paires: [["coffee", "café"], ["tea", "thé"], ["water", "eau"], ["milk", "lait"], ["sugar", "sucre"]] },
        ],
      },
    ],
    mission: {
      titre: "Mission : ton premier café", lieu: "Comptoir du Café des Roses",
      lignes: [
        { qui: "guide", en: "Hi! What can I get you?", fr: "Salut ! Je te sers quoi ?" },
        { qui: "moi", choix: [
          { en: "Can I have a coffee, please?", ok: true, reaction: "Sure!" },
          { en: "I am a coffee.", ok: false, reaction: "Ha! You're a coffee?", explication: "« I am a coffee » = « Je suis un café ». Pour commander : Can I have a coffee, please?" },
          { en: "Coffee.", ok: false, reaction: "Erm… OK.", explication: "Compris, mais un peu sec. Ajoute please, ou dis : Can I have a coffee, please?" } ] },
        { qui: "guide", en: "Anything else?", fr: "Autre chose ?" },
        { qui: "moi", choix: [
          { en: "Yes, a cake, please.", ok: true, reaction: "Good choice!" },
          { en: "No, thank you.", ok: true, reaction: "No problem!" },
          { en: "Goodbye!", ok: false, reaction: "Wait, your coffee!", explication: "Goodbye, c'est pour partir. Ici, réponds yes ou no." } ] },
        { qui: "guide", en: "What's your name? For the cup.", fr: "Comment tu t'appelles ? C'est pour le gobelet." },
        { qui: "moi", libre: { consigne: "Écris ta réponse en anglais (avec ton prénom)", modele: "^(my name is|i'm|i am|it's|it is)\\s+\\S+", exemple: "My name is Léa.", reaction: "Nice to meet you!" } },
        { qui: "guide", en: "That's three pounds, please.", fr: "Ça fait trois livres, s'il te plaît." },
        { qui: "moi", choix: [
          { en: "Here you are. Thank you!", ok: true, reaction: "Thanks!" },
          { en: "Sorry, three what?", ok: true, reaction: "Three pounds!", explication: "Pounds = livres, la monnaie anglaise. Et sorry pour faire répéter : parfait !" },
          { en: "Thirteen?", ok: false, reaction: "No, three!", explication: "Three = 3. Thirteen = 13. Tu verras ça à la gare !" } ] },
        { qui: "guide", en: "Have a nice day!", fr: "Bonne journée !" },
        { qui: "moi", choix: [
          { en: "Thank you, bye!", ok: true, reaction: "Bye!" },
          { en: "Good morning!", ok: false, reaction: "Good morning?", explication: "Good morning, c'est pour arriver, pas pour partir. Dis plutôt : Thank you, bye!" } ] },
      ],
    },
  },

  // ───────────────────────────── 2. LA GARE ─────────────────────────────
  {
    id: "gare", nom: "La Gare de Kings Road", situation: "Nombres, heure, billets de train", niveau: "A1",
    guide: "manon", dessin: "gare", couleur: "#2d9cdb",
    lecons: [
      {
        id: "gare-1", titre: "Compter jusqu'à 10", sousTitre: "one, two, three…",
        etapes: [
          { type: "explication", texte: "Les nombres sont partout : les prix, l'heure, les quais de la gare. Bonne nouvelle : de 1 à 10, il n'y a que 10 mots à connaître. Écoute-les bien, la prononciation est un peu surprenante !", exemple: { en: "one, two, three", fr: "un, deux, trois" } },
          { type: "decouverte", titre: "De 1 à 5", mots: [
            { en: "one", fr: "1 (un)" }, { en: "two", fr: "2 (deux)" }, { en: "three", fr: "3 (trois)" }, { en: "four", fr: "4 (quatre)" }, { en: "five", fr: "5 (cinq)" } ] },
          { type: "decouverte", titre: "De 6 à 10", mots: [
            { en: "six", fr: "6 (six)" }, { en: "seven", fr: "7 (sept)" }, { en: "eight", fr: "8 (huit)" }, { en: "nine", fr: "9 (neuf)" }, { en: "ten", fr: "10 (dix)" } ] },
          { type: "ecoute", en: "seven", consigne: "Quel nombre entends-tu ?", choix: ["7", "6", "11"], bonne: 0 },
          { type: "ecoute", en: "three", consigne: "Quel nombre entends-tu ?", choix: ["3", "13", "8"], bonne: 0 },
          { type: "paires", consigne: "Relie les nombres", paires: [["one", "1"], ["four", "4"], ["six", "6"], ["eight", "8"], ["ten", "10"]] },
          { type: "ecrire", consigne: "Écris ce nombre en anglais", fr: "4", reponses: ["four"], indice: "Ça ressemble à « for »" },
          { type: "qcm", consigne: "Calcul express : two + three = ?", choix: ["five", "four", "nine"], bonne: 0 },
          { type: "dictee", en: "nine", consigne: "Écoute et écris le nombre en lettres" },
          { type: "ecrire", consigne: "Écris ce nombre en anglais", fr: "8", reponses: ["eight"], indice: "Ça se prononce « eït », mais ça s'écrit e-i-g-h-t" },
        ],
      },
      {
        id: "gare-2", titre: "De 11 à 20, et l'heure", sousTitre: "-teen, o'clock",
        etapes: [
          { type: "explication", texte: "De 13 à 19, c'est un jeu de Lego : on prend le petit nombre et on ajoute <b>-teen</b>. Six → <b>sixteen</b> (16). Seuls 11 et 12 ont leur propre nom : <b>eleven</b> et <b>twelve</b>. Et 20 se dit <b>twenty</b>.", exemple: { en: "fourteen", fr: "14 (four + teen)" } },
          { type: "decouverte", titre: "Les grands nombres", mots: [
            { en: "eleven", fr: "11" }, { en: "twelve", fr: "12" }, { en: "thirteen", fr: "13" },
            { en: "fifteen", fr: "15" }, { en: "eighteen", fr: "18" }, { en: "twenty", fr: "20" } ] },
          { type: "qcm", consigne: "Que veut dire seventeen ?", choix: ["17", "70", "7"], bonne: 0, aide: "Seven + teen = 7 + 10." },
          { type: "ecoute", en: "thirteen", consigne: "Quel nombre entends-tu ?", choix: ["13", "30", "3"], bonne: 0, aide: "thirTEEN : on appuie sur la fin." },
          { type: "explication", texte: "Pour demander l'heure : <b>What time is it?</b> (Quelle heure est-il ?). Pour répondre : <b>It's five o'clock</b> = il est 5 heures. <b>O'clock</b> veut dire « pile », et seulement pour les heures rondes.", exemple: { en: "It's ten o'clock.", fr: "Il est 10 heures." } },
          { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Il est 3 heures.", mots: ["It's", "three", "o'clock."], intrus: ["is"] },
          { type: "ecoute", en: "It's eleven o'clock.", consigne: "Quelle heure est-il ?", choix: ["Il est 11 h", "Il est 7 h", "Il est 12 h"], bonne: 0 },
          { type: "ecrire", consigne: "Écris en anglais", fr: "Il est 6 heures.", reponses: ["It's six o'clock", "It is six o'clock", "It's six"], indice: "It's … o'clock" },
          { type: "trou", consigne: "Complète la question", phrase: "What ___ is it?", fr: "Quelle heure est-il ?", reponses: ["time"] },
          { type: "dictee", en: "twelve", consigne: "Écoute et écris le nombre en lettres" },
        ],
      },
      {
        id: "gare-3", titre: "Acheter un billet", sousTitre: "ticket, single, return",
        etapes: [
          { type: "explication", texte: "<b>Ticket</b> = billet. <b>A ticket to London</b> = un billet pour Londres. <b>To</b> indique où tu vas. Un aller simple, c'est un <b>single</b>. Un aller-retour, un <b>return</b> (retour, parce que tu reviens).", exemple: { en: "A return ticket to London, please.", fr: "Un aller-retour pour Londres, s'il vous plaît." } },
          { type: "decouverte", titre: "À la gare", mots: [
            { en: "ticket", fr: "billet" }, { en: "train", fr: "train" }, { en: "platform", fr: "quai" },
            { en: "single", fr: "aller simple" }, { en: "return", fr: "aller-retour" }, { en: "where is…?", fr: "où est… ?" } ] },
          { type: "qcm", consigne: "Tu veux un aller-retour. Tu demandes :", choix: ["A return ticket, please.", "A single ticket, please.", "A ticket return, please."], bonne: 0 },
          { type: "explication", texte: "<b>Where is…?</b> = « Où est… ? ». On le raccourcit souvent en <b>Where's</b>. Remarque : en anglais, on ne met pas de « le » devant un numéro de quai.", exemple: { en: "Where's platform four?", fr: "Où est le quai 4 ?" } },
          { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Où est le quai 9 ?", mots: ["Where", "is", "platform", "nine?"], intrus: ["the"] },
          { type: "ecoute", en: "The train to Oxford is at platform two.", consigne: "Écoute l'annonce. Qu'est-ce qu'elle dit ?", choix: ["Le train pour Oxford est au quai 2", "Le train d'Oxford arrive à 2 h", "Le train pour Oxford part dans 2 min"], bonne: 0 },
          { type: "trou", consigne: "Complète", phrase: "A ticket ___ Oxford, please.", fr: "Un billet pour Oxford, s'il vous plaît.", reponses: ["to"] },
          { type: "ecrire", consigne: "Demande un billet pour Londres, poliment", fr: "Un billet pour Londres, s'il vous plaît.", reponses: ["A ticket to London, please", "A ticket to London please", "Can I have a ticket to London, please"], indice: "A ticket to…" },
          { type: "dictee", en: "Where is the train?", consigne: "Écoute et écris la question" },
        ],
      },
    ],
    mission: {
      titre: "Mission : le train pour Londres", lieu: "Guichet de la gare",
      lignes: [
        { qui: "guide", en: "Good morning! Can I help you?", fr: "Bonjour ! Je peux vous aider ?" },
        { qui: "moi", choix: [
          { en: "Yes, a ticket to London, please.", ok: true, reaction: "Of course!" },
          { en: "Yes, a ticket for go London.", ok: false, reaction: "To London?", explication: "On dit simplement : a ticket to London." },
          { en: "Good evening!", ok: false, reaction: "It's the morning!", explication: "Elle a dit good morning. Réponds à sa question : a ticket to London, please." } ] },
        { qui: "guide", en: "Single or return?", fr: "Aller simple ou aller-retour ?" },
        { qui: "moi", choix: [
          { en: "Return, please.", ok: true, reaction: "Return. Perfect." },
          { en: "Single, please.", ok: true, reaction: "Single. Perfect." },
          { en: "Yes, please.", ok: false, reaction: "Erm… which one?", explication: "Elle te demande de choisir : single (aller simple) ou return (aller-retour)." } ] },
        { qui: "guide", en: "That's twelve pounds.", fr: "Ça fait douze livres." },
        { qui: "moi", choix: [
          { en: "Here you are.", ok: true, reaction: "Thank you." },
          { en: "Twenty pounds?", ok: false, reaction: "No, twelve!", explication: "Twelve = 12. Twenty = 20. Ça coûte moins cher !" } ] },
        { qui: "guide", en: "Your train is at platform four, at ten o'clock.", fr: "Votre train est au quai 4, à 10 heures." },
        { qui: "moi", libre: { consigne: "Elle a dit quel quai ? Écris le numéro en lettres anglaises", modele: "^(platform\\s+)?(four|4)$", exemple: "four", reaction: "That's right, platform four!" } },
        { qui: "guide", en: "Have a good trip!", fr: "Bon voyage !" },
        { qui: "moi", choix: [
          { en: "Thanks, bye!", ok: true, reaction: "Bye!" },
          { en: "Nice to meet you!", ok: false, reaction: "Oh, thanks!", explication: "Nice to meet you, c'est quand on rencontre quelqu'un. Pour partir : thanks, bye!" } ] },
      ],
    },
  },

  // ───────────────────────────── 3. LA BOUTIQUE ─────────────────────────────
  {
    id: "boutique", nom: "La Boutique Colours", situation: "Couleurs, prix, tailles", niveau: "A1",
    guide: "meghane", dessin: "boutique", couleur: "#9b51e0",
    lecons: [
      {
        id: "boutique-1", titre: "Les couleurs", sousTitre: "red, blue, green…",
        etapes: [
          { type: "explication", texte: "Grosse différence avec le français : en anglais, la couleur se met <b>avant</b> l'objet. On ne dit pas « un sac rouge », mais « un rouge sac » : <b>a red bag</b>. Et la couleur ne prend jamais de -s, même au pluriel.", exemple: { en: "a red bag", fr: "un sac rouge" } },
          { type: "decouverte", titre: "Les couleurs", mots: [
            { en: "red", fr: "rouge" }, { en: "blue", fr: "bleu" }, { en: "green", fr: "vert" },
            { en: "yellow", fr: "jaune" }, { en: "black", fr: "noir" }, { en: "white", fr: "blanc" } ] },
          { type: "decouverte", titre: "Dans la boutique", mots: [
            { en: "bag", fr: "sac" }, { en: "T-shirt", fr: "T-shirt" }, { en: "shoes", fr: "chaussures" }, { en: "hat", fr: "chapeau" } ] },
          { type: "qcm", consigne: "Comment dit-on « un T-shirt bleu » ?", choix: ["a blue T-shirt", "a T-shirt blue", "a blues T-shirt"], bonne: 0, aide: "La couleur d'abord, l'objet ensuite." },
          { type: "ecoute", en: "a yellow hat", consigne: "Écoute. C'est quoi ?", choix: ["un chapeau jaune", "un sac jaune", "un chapeau vert"], bonne: 0 },
          { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "un sac noir", mots: ["a", "black", "bag"], intrus: ["blacks"] },
          { type: "paires", consigne: "Relie les couleurs", paires: [["red", "rouge"], ["green", "vert"], ["yellow", "jaune"], ["black", "noir"], ["white", "blanc"]] },
          { type: "ecrire", consigne: "Écris en anglais", fr: "des chaussures blanches", reponses: ["white shoes"], indice: "Couleur d'abord, sans -s : white…" },
          { type: "dictee", en: "a green bag", consigne: "Écoute et écris" },
        ],
      },
      {
        id: "boutique-2", titre: "Combien ça coûte ?", sousTitre: "How much is it?",
        etapes: [
          { type: "explication", texte: "Pour le pluriel, on ajoute souvent un <b>-s</b>, comme en français : one bag → two bags. Sauf qu'en anglais, ce -s <b>se prononce</b>. Écoute bien la différence !", exemple: { en: "one bag, two bags", fr: "un sac, deux sacs" } },
          { type: "explication", texte: "<b>How much is it?</b> = « C'est combien ? ». Réponse : <b>It's ten pounds</b> (10 livres). Au Royaume-Uni, on paie en <b>pounds</b>, avec le symbole £.", exemple: { en: "How much is it? It's five pounds.", fr: "C'est combien ? 5 livres." } },
          { type: "decouverte", titre: "Payer", mots: [
            { en: "how much is it?", fr: "c'est combien ?" }, { en: "pound", fr: "livre (£)" }, { en: "cheap", fr: "pas cher" },
            { en: "expensive", fr: "cher" }, { en: "this", fr: "ce, cet, cette (ici)" } ] },
          { type: "qcm", consigne: "Le vendeur dit « It's five pounds ». Ça coûte :", choix: ["5 £", "15 £", "50 £"], bonne: 0 },
          { type: "ecoute", en: "How much is this hat?", consigne: "Écoute. Qu'est-ce qu'on demande ?", choix: ["Combien coûte ce chapeau ?", "Où est ce chapeau ?", "Il est beau, ce chapeau ?"], bonne: 0 },
          { type: "trou", consigne: "Mets au pluriel", phrase: "two ___", fr: "deux sacs", reponses: ["bags"] },
          { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Ce T-shirt est cher.", mots: ["This", "T-shirt", "is", "expensive."], intrus: ["cheap"] },
          { type: "ecrire", consigne: "Demande le prix", fr: "C'est combien ?", reponses: ["How much is it", "How much is this", "How much"], indice: "How much…" },
          { type: "dictee", en: "It's twenty pounds.", consigne: "Écoute et écris le prix en lettres" },
        ],
      },
      {
        id: "boutique-3", titre: "À la boutique", sousTitre: "I'd like, sizes",
        etapes: [
          { type: "explication", texte: "<b>I'd like</b> = « je voudrais ». C'est la façon polie de dire <b>I want</b> (je veux), qui sonne un peu brut, comme un enfant qui réclame. I'd, c'est I would raccourci.", exemple: { en: "I'd like a black hat, please.", fr: "Je voudrais un chapeau noir, s'il vous plaît." } },
          { type: "decouverte", titre: "Faire ses achats", mots: [
            { en: "I'd like", fr: "je voudrais" }, { en: "do you have…?", fr: "avez-vous… ?" }, { en: "small", fr: "petit (taille S)" },
            { en: "medium", fr: "moyen (taille M)" }, { en: "large", fr: "grand (taille L)" }, { en: "here you are", fr: "voilà, tenez" } ] },
          { type: "qcm", consigne: "La façon la plus polie de demander un sac :", choix: ["I'd like a bag, please.", "I want bag.", "Give me a bag."], bonne: 0 },
          { type: "ecoute", en: "Do you have this in blue?", consigne: "Écoute. Qu'est-ce qu'on demande ?", choix: ["Vous l'avez en bleu ?", "Vous avez du bleu ?", "C'est bleu ?"], bonne: 0, aide: "In blue = en bleu." },
          { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Je voudrais un T-shirt rouge, s'il vous plaît.", mots: ["I'd", "like", "a", "red", "T-shirt,", "please."], intrus: ["want"] },
          { type: "qcm", consigne: "Tu portes du M. Tu demandes :", choix: ["Medium, please.", "Small, please.", "Large, please."], bonne: 0 },
          { type: "ecrire", consigne: "Écris en anglais", fr: "Vous avez des chaussures noires ?", reponses: ["Do you have black shoes"], indice: "Do you have… (couleur avant l'objet)" },
          { type: "dictee", en: "A large T-shirt, please.", consigne: "Écoute et écris" },
        ],
      },
    ],
    mission: {
      titre: "Mission : le T-shirt parfait", lieu: "Boutique Colours",
      lignes: [
        { qui: "guide", en: "Hello! Are you looking for something?", fr: "Bonjour ! Vous cherchez quelque chose ?" },
        { qui: "moi", choix: [
          { en: "Yes, I'd like a T-shirt, please.", ok: true, reaction: "Great!" },
          { en: "Yes, I want T-shirt.", ok: false, reaction: "OK…", explication: "Compris, mais un peu brut. Plus poli : I'd like a T-shirt, please." },
          { en: "No, I'm a T-shirt.", ok: false, reaction: "You're a T-shirt?!", explication: "I'm = je suis. Tu viens de dire « Je suis un T-shirt »." } ] },
        { qui: "guide", en: "What colour?", fr: "Quelle couleur ?" },
        { qui: "moi", libre: { consigne: "Choisis une couleur et réponds en anglais", modele: "(red|blue|green|yellow|black|white)", exemple: "Blue, please.", reaction: "Good choice!" } },
        { qui: "guide", en: "And what size? Small, medium or large?", fr: "Et quelle taille ? S, M ou L ?" },
        { qui: "moi", choix: [
          { en: "Medium, please.", ok: true, reaction: "Medium, here you go." },
          { en: "Large, please.", ok: true, reaction: "Large, here you go." },
          { en: "Blue.", ok: false, reaction: "Erm, the size?", explication: "Elle demande la taille (size), pas la couleur : small, medium ou large." } ] },
        { qui: "guide", en: "Here you are! It's fifteen pounds.", fr: "Voilà ! Ça fait quinze livres." },
        { qui: "moi", choix: [
          { en: "Fifteen? OK, here you are.", ok: true, reaction: "Thank you!" },
          { en: "How much is it?", ok: false, reaction: "Fifteen pounds!", explication: "Elle vient de le dire : fifteen pounds, 15 £." } ] },
        { qui: "guide", en: "Thank you! Have a lovely day!", fr: "Merci ! Bonne journée !" },
        { qui: "moi", choix: [
          { en: "Thank you, goodbye!", ok: true, reaction: "Bye!" },
          { en: "Sorry!", ok: false, reaction: "Why sorry?", explication: "Sorry = pardon. Pour partir : thank you, goodbye!" } ] },
      ],
    },
  },
];

// Un défi par semaine, choisi selon le numéro de la semaine (vraie date du téléphone).
window.DEFIS = [
  { id: "ecoute", titre: "Oreilles d'or", texte: "Écoute 25 phrases en anglais", cible: 25, stat: "ecoutes" },
  { id: "cartes", titre: "Mémoire d'éléphant", texte: "Révise 40 cartes", cible: 40, stat: "cartes" },
  { id: "jours", titre: "Petit à petit", texte: "Pratique 4 jours cette semaine", cible: 4, stat: "jours" },
  { id: "ecrit", titre: "Plume anglaise", texte: "Écris 20 bonnes réponses au clavier", cible: 20, stat: "ecrits" },
  { id: "lecons", titre: "Explorateur", texte: "Termine 3 leçons ou missions", cible: 3, stat: "lecons" },
];
