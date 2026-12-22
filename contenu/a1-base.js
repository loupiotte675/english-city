// Vague 2 : ville A1 complète. Leçons au format compact, transformées en exercices par app.js (construireLecon).
// Format d'une leçon :
//   mots : une ligne par mot → "anglais | français | phrase d'exemple | traduction de la phrase"
//   notions : la grammaire, expliquée simplement, avec ses exercices (mêmes types que dans quartiers.js)
//   dialogue : à écouter (plusieurs voix), texte caché qu'on peut afficher, puis questions (bonne réponse en premier)
//   lecture : petit texte à lire, puis questions
// Ce fichier : voix des figurants + leçons ajoutées au Café, à la Gare et à la Boutique.

// Voix des personnages secondaires des dialogues (accents variés).
window.VOIX = {
  tom: { nom: "Tom", voix: { lang: "en-GB", pitch: 0.8 } },
  lucy: { nom: "Lucy", voix: { lang: "en-GB", pitch: 1.2 } },
  sam: { nom: "Sam", voix: { lang: "en-US", pitch: 0.9 } },
  jack: { nom: "Jack", voix: { lang: "en-AU", pitch: 0.85 } },
  priya: { nom: "Priya", voix: { lang: "en-GB", pitch: 1.05 } },
  ben: { nom: "Ben", voix: { lang: "en-US", pitch: 0.75 } },
};

window.LECONS_PLUS = {
  // ───────────── Café : 2 leçons de plus ─────────────
  cafe: [
    {
      id: "cafe-4", titre: "Moi, toi, eux", sousTitre: "le verbe to be en entier",
      notions: [
        { texte: "Le verbe <b>to be</b> (être) change selon la personne, comme en français : <b>I am</b> (je suis), <b>you are</b> (tu es / vous êtes), <b>he is</b> (il est), <b>she is</b> (elle est), <b>it is</b> (c'est, pour une chose), <b>we are</b> (nous sommes), <b>they are</b> (ils/elles sont). Astuce : en anglais, <b>you</b> sert pour « tu » ET pour « vous ». Facile !", exemple: { en: "She is my friend. They are students.", fr: "C'est mon amie. Ils sont étudiants." },
          exos: [
            { type: "trou", consigne: "Complète avec am, is ou are", phrase: "She ___ a teacher.", fr: "Elle est professeure.", reponses: ["is"] },
            { type: "trou", consigne: "Complète avec am, is ou are", phrase: "We ___ friends.", fr: "Nous sommes amis.", reponses: ["are"] },
            { type: "qcm", consigne: "Comment dit-on « Ils sont fatigués » ?", choix: ["They are tired.", "They is tired.", "They am tired."], bonne: 0, aide: "They va toujours avec are." },
          ] },
        { texte: "Comme pour I'm, on raccourcit presque toujours à l'oral : <b>you're</b>, <b>he's</b>, <b>she's</b>, <b>it's</b>, <b>we're</b>, <b>they're</b>. Pour dire « ne… pas », on ajoute <b>not</b> après le verbe : <b>I'm not</b>, <b>she isn't</b>, <b>they aren't</b>.", exemple: { en: "I'm not tired. He isn't here.", fr: "Je ne suis pas fatigué. Il n'est pas là." },
          exos: [
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Elle n'est pas anglaise.", mots: ["She", "isn't", "English."], intrus: ["not"] },
            { type: "ecrire", consigne: "Écris en anglais (forme courte)", fr: "Nous sommes contents.", reponses: ["We're happy", "We are happy"], indice: "We're + happy" },
          ] },
      ],
      mots: `you | tu, vous | Are you French? | Tu es français ?
he | il | He is my brother. | C'est mon frère.
she | elle | She is from London. | Elle vient de Londres.
it | il, elle (une chose) | It is a nice café. | C'est un joli café.
we | nous | We are in the café. | Nous sommes au café.
they | ils, elles | They are my friends. | Ce sont mes amis.
friend | ami, amie | Émilie is my friend. | Émilie est mon amie.
man | homme | The man is a waiter. | L'homme est serveur.
woman | femme | The woman is a doctor. | La femme est médecin.
boy | garçon | The boy is ten. | Le garçon a dix ans.
girl | fille | The girl is happy. | La fille est contente.
people | les gens | People are nice here. | Les gens sont sympas ici.
student | étudiant, étudiante | I'm a student. | Je suis étudiant.
teacher | professeur | She's an English teacher. | Elle est professeure d'anglais.
happy | content, heureux | We're very happy. | Nous sommes très contents.
tired | fatigué | I'm tired today. | Je suis fatigué aujourd'hui.
here | ici | Émilie isn't here. | Émilie n'est pas là.
very | très | It's very good! | C'est très bon !`,
      dialogue: {
        titre: "Deux clients au comptoir", voix: { A: "emilie", B: "tom" },
        lignes: [
          ["A", "Hi! Are you new here?", "Salut ! Tu es nouveau ici ?"],
          ["B", "Yes, I am. I'm Tom. I'm a student.", "Oui. Je suis Tom. Je suis étudiant."],
          ["A", "Nice to meet you, Tom. I'm Émilie.", "Enchantée, Tom. Je suis Émilie."],
          ["B", "And who is she?", "Et c'est qui, elle ?"],
          ["A", "She's Lucy. She's my friend. She's a teacher.", "C'est Lucy. C'est mon amie. Elle est professeure."],
        ],
        questions: [
          ["Qui est Tom ?", ["Un étudiant", "Un professeur", "Un serveur"]],
          ["Qui est Lucy ?", ["L'amie d'Émilie, professeure", "La sœur de Tom", "Une étudiante"]],
        ],
      },
    },
    {
      id: "cafe-5", titre: "J'aime, je n'aime pas", sousTitre: "I like, I don't like",
      notions: [
        { texte: "Pour dire ce qu'on aime : <b>I like</b> (j'aime), <b>I love</b> (j'adore). Pour le contraire, on met <b>don't</b> (= do not) devant : <b>I don't like</b> (je n'aime pas). C'est comme un petit interrupteur : don't éteint la phrase.", exemple: { en: "I like tea, but I don't like coffee.", fr: "J'aime le thé, mais je n'aime pas le café." },
          exos: [
            { type: "qcm", consigne: "Comment dit-on « Je n'aime pas le lait » ?", choix: ["I don't like milk.", "I not like milk.", "I like not milk."], bonne: 0, aide: "Don't se met juste avant like." },
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "J'adore le chocolat chaud.", mots: ["I", "love", "hot", "chocolate."], intrus: ["chocolate", "the"] },
          ] },
        { texte: "Pour poser la question, on commence par <b>Do</b> : <b>Do you like tea?</b> (Tu aimes le thé ?). Réponse courte : <b>Yes, I do.</b> ou <b>No, I don't.</b> Remarque : en anglais, on ne met pas « le » devant ce qu'on aime en général. On dit <b>I like tea</b>, pas « I like the tea ».", exemple: { en: "Do you like cake? Yes, I do!", fr: "Tu aimes le gâteau ? Oui !" },
          exos: [
            { type: "trou", consigne: "Complète la question", phrase: "___ you like milk?", fr: "Tu aimes le lait ?", reponses: ["do"] },
            { type: "ecrire", consigne: "Réponds « Non » avec la réponse courte", fr: "Non (je n'aime pas).", reponses: ["No, I don't", "No I don't", "No, I do not"], indice: "No, I…" },
          ] },
      ],
      mots: `like | aimer | I like orange juice. | J'aime le jus d'orange.
love | adorer, aimer | I love chocolate cake. | J'adore le gâteau au chocolat.
don't | ne… pas (avec un verbe) | I don't like milk. | Je n'aime pas le lait.
breakfast | petit-déjeuner | Breakfast is at eight. | Le petit-déjeuner est à huit heures.
bread | pain | Can I have some bread? | Je peux avoir du pain ?
butter | beurre | Toast with butter, please. | Un toast avec du beurre, s'il vous plaît.
egg | œuf | I'd like two eggs. | Je voudrais deux œufs.
toast | pain grillé | I love toast for breakfast. | J'adore le pain grillé au petit-déjeuner.
sandwich | sandwich | A cheese sandwich, please. | Un sandwich au fromage, s'il vous plaît.
cheese | fromage | I don't like cheese. | Je n'aime pas le fromage.
chocolate | chocolat | A hot chocolate, please. | Un chocolat chaud, s'il vous plaît.
biscuit | biscuit | Tea and a biscuit? | Un thé et un biscuit ?
hot | chaud | The tea is very hot. | Le thé est très chaud.
cold | froid | A cold drink, please. | Une boisson fraîche, s'il vous plaît.
cup | tasse | A cup of tea, please. | Une tasse de thé, s'il vous plaît.
glass | verre | A glass of water, please. | Un verre d'eau, s'il vous plaît.
with | avec | Coffee with milk, please. | Un café au lait, s'il vous plaît.
without | sans | Tea without sugar, please. | Un thé sans sucre, s'il vous plaît.
but | mais | I like tea, but I love coffee. | J'aime le thé, mais j'adore le café.`,
      dialogue: {
        titre: "Le petit-déjeuner de Sam", voix: { A: "emilie", B: "sam" },
        lignes: [
          ["A", "Good morning! Breakfast?", "Bonjour ! Un petit-déjeuner ?"],
          ["B", "Yes, please. Do you have eggs?", "Oui, s'il vous plaît. Vous avez des œufs ?"],
          ["A", "Yes, eggs on toast. Do you like butter?", "Oui, des œufs sur du pain grillé. Vous aimez le beurre ?"],
          ["B", "No, I don't. Toast without butter, please. And a cup of tea.", "Non. Du pain grillé sans beurre, s'il vous plaît. Et une tasse de thé."],
          ["A", "With milk?", "Avec du lait ?"],
          ["B", "Yes, I love tea with milk!", "Oui, j'adore le thé au lait !"],
        ],
        questions: [
          ["Qu'est-ce que Sam n'aime pas ?", ["Le beurre", "Les œufs", "Le thé"]],
          ["Comment Sam prend son thé ?", ["Avec du lait", "Sans sucre", "Avec du citron"]],
        ],
      },
      lecture: {
        titre: "Le tableau du café",
        en: "Café des Roses — Breakfast menu. Eggs on toast: £4. Cheese sandwich: £3. Chocolate cake: £2. Tea or coffee: £2. Hot chocolate: £3. Milk is free!",
        fr: "Café des Roses — Menu du petit-déjeuner. Œufs sur pain grillé : 4 £. Sandwich au fromage : 3 £. Gâteau au chocolat : 2 £. Thé ou café : 2 £. Chocolat chaud : 3 £. Le lait est gratuit !",
        questions: [
          ["Combien coûte le chocolat chaud ?", ["3 £", "2 £", "4 £"]],
          ["Qu'est-ce qui est gratuit ?", ["Le lait", "Le thé", "Le pain grillé"]],
        ],
      },
    },
  ],

  // ───────────── Gare : 2 leçons de plus ─────────────
  gare: [
    {
      id: "gare-4", titre: "Les jours de la semaine", sousTitre: "Monday, today, tomorrow",
      notions: [
        { texte: "En anglais, les jours de la semaine prennent <b>toujours une majuscule</b> : Monday, Tuesday… Et pour dire « lundi » (ce lundi-là), on met <b>on</b> devant : <b>on Monday</b>. « Le lundi » (tous les lundis), c'est <b>on Mondays</b>, avec un -s.", exemple: { en: "The train is on Friday.", fr: "Le train est vendredi." },
          exos: [
            { type: "trou", consigne: "Complète avec le bon petit mot", phrase: "See you ___ Monday!", fr: "À lundi !", reponses: ["on"] },
            { type: "qcm", consigne: "Quel jour vient après Tuesday ?", choix: ["Wednesday", "Thursday", "Monday"], bonne: 0 },
          ] },
        { texte: "Trois mots pour se repérer : <b>yesterday</b> (hier), <b>today</b> (aujourd'hui), <b>tomorrow</b> (demain). Et <b>next</b> veut dire « prochain » : <b>next week</b> = la semaine prochaine. On ne met pas « the » : on dit <b>next Monday</b>, pas « the next Monday ».", exemple: { en: "Today is Monday. Tomorrow is Tuesday.", fr: "Aujourd'hui, c'est lundi. Demain, c'est mardi." },
          exos: [
            { type: "ecrire", consigne: "Écris en anglais", fr: "la semaine prochaine", reponses: ["next week"], indice: "next…" },
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Demain, c'est samedi.", mots: ["Tomorrow", "is", "Saturday."], intrus: ["the"] },
          ] },
      ],
      mots: `Monday | lundi | The office is closed on Monday. | Le bureau est fermé lundi.
Tuesday | mardi | My train is on Tuesday. | Mon train est mardi.
Wednesday | mercredi | See you on Wednesday! | À mercredi !
Thursday | jeudi | Thursday is a busy day. | Le jeudi est une journée chargée.
Friday | vendredi | I love Friday! | J'adore le vendredi !
Saturday | samedi | The shop is open on Saturday. | Le magasin est ouvert samedi.
Sunday | dimanche | There are no trains on Sunday. | Il n'y a pas de train dimanche.
day | jour, journée | Have a nice day! | Bonne journée !
week | semaine | Two days a week. | Deux jours par semaine.
weekend | week-end | Have a good weekend! | Bon week-end !
today | aujourd'hui | Today is Friday. | Aujourd'hui, c'est vendredi.
tomorrow | demain | See you tomorrow! | À demain !
yesterday | hier | Yesterday was Sunday. | Hier, c'était dimanche.
next | prochain | The next train is at ten. | Le prochain train est à dix heures.
every | chaque, tous les | There's a train every day. | Il y a un train tous les jours.
morning | matin | The train is in the morning. | Le train est le matin.
afternoon | après-midi | Good afternoon! | Bon après-midi !
night | nuit | Good night! | Bonne nuit !`,
      dialogue: {
        titre: "Au guichet", voix: { A: "manon", B: "jack" },
        lignes: [
          ["B", "Hello! Is there a train to Brighton today?", "Bonjour ! Il y a un train pour Brighton aujourd'hui ?"],
          ["A", "Sorry, not today. There are no trains on Sunday.", "Désolée, pas aujourd'hui. Il n'y a pas de train le dimanche."],
          ["B", "Oh no! And tomorrow?", "Oh non ! Et demain ?"],
          ["A", "Yes, tomorrow is Monday. There's a train every morning.", "Oui, demain c'est lundi. Il y a un train tous les matins."],
          ["B", "Great. One ticket for tomorrow morning, please.", "Super. Un billet pour demain matin, s'il vous plaît."],
        ],
        questions: [
          ["Quel jour sommes-nous ?", ["Dimanche", "Lundi", "Samedi"]],
          ["Quand Jack prend-il le train ?", ["Demain matin", "Ce soir", "La semaine prochaine"]],
        ],
      },
    },
    {
      id: "gare-5", titre: "L'heure précise", sousTitre: "half past, quarter to, 30 → 100",
      notions: [
        { texte: "Les dizaines finissent presque toutes par <b>-ty</b> : thirty (30), forty (40), fifty (50)… Attention à ne pas confondre avec -teen ! <b>thirTEEN</b> (13) et <b>THIRty</b> (30) : dans -teen, on appuie sur la fin, dans -ty, sur le début. Pour 21, 35… on colle avec un tiret : <b>twenty-one</b>, <b>thirty-five</b>.", exemple: { en: "forty-five minutes", fr: "quarante-cinq minutes" },
          exos: [
            { type: "ecoute", en: "fifty", consigne: "Quel nombre entends-tu ?", choix: ["50", "15", "5"], bonne: 0, aide: "FIFty : on appuie sur le début, c'est 50." },
            { type: "ecrire", consigne: "Écris ce nombre en anglais", fr: "34", reponses: ["thirty-four", "thirty four"], indice: "thirty-…" },
          ] },
        { texte: "Pour l'heure, les Anglais disent souvent : <b>half past</b> (et demie), <b>quarter past</b> (et quart), <b>quarter to</b> (moins le quart). Ça se lit comme une horloge : <b>half past ten</b> = « la moitié après dix » = 10 h 30. <b>Quarter to six</b> = « un quart avant six » = 5 h 45.", exemple: { en: "The train leaves at half past nine.", fr: "Le train part à 9 h 30." },
          exos: [
            { type: "qcm", consigne: "« Quarter past two », c'est :", choix: ["2 h 15", "1 h 45", "2 h 30"], bonne: 0, aide: "Past = après. Un quart après deux heures." },
            { type: "qcm", consigne: "Comment dit-on 7 h 30 ?", choix: ["half past seven", "half to seven", "seven half"], bonne: 0 },
          ] },
      ],
      mots: `thirty | trente | The train is thirty minutes late. | Le train a trente minutes de retard.
forty | quarante | It's forty pounds. | Ça fait quarante livres.
fifty | cinquante | Platform fifty? No, fifteen! | Quai cinquante ? Non, quinze !
sixty | soixante | An hour is sixty minutes. | Une heure, c'est soixante minutes.
seventy | soixante-dix | My grandmother is seventy. | Ma grand-mère a soixante-dix ans.
eighty | quatre-vingts | Eighty people are on the train. | Quatre-vingts personnes sont dans le train.
ninety | quatre-vingt-dix | Ninety minutes to London. | Quatre-vingt-dix minutes jusqu'à Londres.
a hundred | cent | A hundred pounds? That's expensive! | Cent livres ? C'est cher !
minute | minute | The train leaves in five minutes. | Le train part dans cinq minutes.
hour | heure (durée) | One hour to Oxford. | Une heure jusqu'à Oxford.
half past | et demie | It's half past ten. | Il est dix heures et demie.
quarter past | et quart | It's quarter past four. | Il est quatre heures et quart.
quarter to | moins le quart | It's quarter to nine. | Il est neuf heures moins le quart.
leave | partir | The train leaves at six. | Le train part à six heures.
arrive | arriver | We arrive at noon. | Nous arrivons à midi.
late | en retard | Sorry, I'm late! | Désolé, je suis en retard !
early | en avance, tôt | You're early! | Tu es en avance !
delayed | retardé | The train to Leeds is delayed. | Le train pour Leeds est retardé.
cancelled | annulé | Sorry, the train is cancelled. | Désolé, le train est annulé.`,
      dialogue: {
        titre: "Annonce en gare", voix: { A: "manon", B: "tom" },
        lignes: [
          ["A", "The quarter past ten train to Oxford is delayed. It now leaves at half past ten.", "Le train de 10 h 15 pour Oxford est retardé. Il part maintenant à 10 h 30."],
          ["B", "Excuse me, is the Oxford train late?", "Excusez-moi, le train pour Oxford est en retard ?"],
          ["A", "Yes, fifteen minutes. It leaves at half past ten.", "Oui, quinze minutes. Il part à 10 h 30."],
          ["B", "And when does it arrive?", "Et il arrive quand ?"],
          ["A", "At quarter to twelve.", "À midi moins le quart."],
        ],
        questions: [
          ["À quelle heure part le train maintenant ?", ["10 h 30", "10 h 15", "11 h 45"]],
          ["À quelle heure arrive-t-il ?", ["11 h 45", "12 h 15", "12 h 45"]],
        ],
      },
      lecture: {
        titre: "Le tableau des départs",
        en: "Departures. 09:15 Oxford — platform 2 — on time. 09:30 Brighton — platform 5 — delayed, 20 minutes. 09:45 Leeds — cancelled. 10:00 Cambridge — platform 1 — on time.",
        fr: "Départs. 9 h 15 Oxford — quai 2 — à l'heure. 9 h 30 Brighton — quai 5 — retardé de 20 minutes. 9 h 45 Leeds — annulé. 10 h Cambridge — quai 1 — à l'heure.",
        questions: [
          ["Quel train est annulé ?", ["Celui pour Leeds", "Celui pour Oxford", "Celui pour Brighton"]],
          ["Le train pour Brighton a combien de retard ?", ["20 minutes", "30 minutes", "5 minutes"]],
          ["« On time » veut dire :", ["À l'heure", "En retard", "Complet"]],
        ],
      },
    },
  ],

  // ───────────── Boutique : 2 leçons de plus ─────────────
  boutique: [
    {
      id: "boutique-4", titre: "Les vêtements", sousTitre: "this, that, these, those",
      notions: [
        { texte: "Pour montrer quelque chose : <b>this</b> (ce…-ci, tout près de toi) et <b>that</b> (ce…-là, plus loin). Au pluriel, ils changent : <b>these</b> (ces…-ci) et <b>those</b> (ces…-là). Imagine ton bras : court pour this/these, tendu pour that/those.", exemple: { en: "I like this jacket, but I love those boots!", fr: "J'aime cette veste, mais j'adore ces bottes-là !" },
          exos: [
            { type: "qcm", consigne: "Tu montres des chaussettes dans ta main. Tu dis :", choix: ["these socks", "this socks", "those sock"], bonne: 0, aide: "Pluriel + tout près = these." },
            { type: "trou", consigne: "Complète (une seule veste, loin de toi)", phrase: "How much is ___ jacket?", fr: "Combien coûte cette veste-là ?", reponses: ["that"] },
          ] },
        { texte: "Certains vêtements sont <b>toujours au pluriel</b> en anglais, parce qu'ils ont deux jambes : <b>trousers</b> (pantalon), <b>jeans</b>, <b>shorts</b>. On dit donc <b>these jeans are…</b>, et pour en compter un : <b>a pair of jeans</b> (une paire de jeans).", exemple: { en: "These trousers are too long.", fr: "Ce pantalon est trop long." },
          exos: [
            { type: "qcm", consigne: "Comment dit-on « Ce jean est bleu » ?", choix: ["These jeans are blue.", "This jean is blue.", "This jeans is blue."], bonne: 0 },
          ] },
      ],
      mots: `dress | robe | What a beautiful dress! | Quelle belle robe !
skirt | jupe | I'd like a black skirt. | Je voudrais une jupe noire.
trousers | pantalon | These trousers are too long. | Ce pantalon est trop long.
jeans | jean | I love these jeans. | J'adore ce jean.
shirt | chemise | A white shirt, please. | Une chemise blanche, s'il vous plaît.
jumper | pull | This jumper is very warm. | Ce pull est très chaud.
jacket | veste | That jacket is expensive. | Cette veste-là est chère.
coat | manteau | It's cold, take your coat. | Il fait froid, prends ton manteau.
socks | chaussettes | Three pairs of socks for five pounds. | Trois paires de chaussettes pour cinq livres.
boots | bottes | Do you have these boots in black? | Vous avez ces bottes en noir ?
scarf | écharpe | A red scarf for winter. | Une écharpe rouge pour l'hiver.
gloves | gants | My gloves are in my bag. | Mes gants sont dans mon sac.
belt | ceinture | This belt is cheap. | Cette ceinture n'est pas chère.
pair | paire | A pair of jeans, please. | Un jean, s'il vous plaît.
these | ces (ici) | These shoes are nice. | Ces chaussures sont jolies.
those | ces (là-bas) | How much are those boots? | Combien coûtent ces bottes-là ?
that | ce, cette (là-bas) | I like that dress. | J'aime cette robe-là.
beautiful | beau, belle | It's a beautiful coat. | C'est un beau manteau.
new | nouveau, neuf | My new shoes! | Mes nouvelles chaussures !`,
      dialogue: {
        titre: "Lucy fait du shopping", voix: { A: "meghane", B: "lucy" },
        lignes: [
          ["B", "Hi! How much is that dress?", "Bonjour ! Combien coûte cette robe-là ?"],
          ["A", "The green one? It's thirty pounds.", "La verte ? Elle fait trente livres."],
          ["B", "It's beautiful! And these boots?", "Elle est magnifique ! Et ces bottes ?"],
          ["A", "Those are new. Forty-five pounds.", "Celles-là sont nouvelles. Quarante-cinq livres."],
          ["B", "Hmm. Just the dress, please!", "Hmm. Juste la robe, s'il vous plaît !"],
        ],
        questions: [
          ["Combien coûte la robe ?", ["30 £", "45 £", "13 £"]],
          ["Qu'est-ce que Lucy achète ?", ["La robe seulement", "Les bottes seulement", "La robe et les bottes"]],
        ],
      },
    },
    {
      id: "boutique-5", titre: "Essayer et payer", sousTitre: "too big, Can I pay by card?",
      notions: [
        { texte: "<b>Too</b> devant un adjectif veut dire « trop » : <b>too big</b> (trop grand), <b>too small</b> (trop petit), <b>too expensive</b> (trop cher). Et pour dire que ça va parfaitement : <b>It fits!</b> (ça me va, c'est la bonne taille).", exemple: { en: "This jacket is too small. Do you have a large?", fr: "Cette veste est trop petite. Vous avez un L ?" },
          exos: [
            { type: "ecrire", consigne: "Écris en anglais", fr: "C'est trop cher.", reponses: ["It's too expensive", "It is too expensive", "That's too expensive"], indice: "It's too…" },
            { type: "qcm", consigne: "Le pull est parfait pour toi. Tu dis :", choix: ["It fits!", "It's too big!", "It's too long!"], bonne: 0 },
          ] },
        { texte: "Pour payer : <b>by card</b> (par carte) ou <b>in cash</b> (en espèces). La question polie : <b>Can I pay by card?</b> Et pour essayer : <b>Can I try it on?</b> (Je peux l'essayer ?). Le <b>it</b> se glisse au milieu, entre try et on.", exemple: { en: "Can I try it on, please?", fr: "Je peux l'essayer, s'il vous plaît ?" },
          exos: [
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Je peux payer par carte ?", mots: ["Can", "I", "pay", "by", "card?"], intrus: ["with"] },
            { type: "trou", consigne: "Complète", phrase: "Can I try it ___?", fr: "Je peux l'essayer ?", reponses: ["on"] },
          ] },
      ],
      mots: `try on | essayer (un vêtement) | Can I try on these jeans? | Je peux essayer ce jean ?
fitting room | cabine d'essayage | The fitting room is over there. | La cabine d'essayage est là-bas.
size | taille | What size are you? | Quelle taille faites-vous ?
fit | aller (bonne taille) | These shoes don't fit. | Ces chaussures ne me vont pas.
too | trop | It's too big. | C'est trop grand.
big | grand, gros | This coat is too big. | Ce manteau est trop grand.
long | long | The skirt is too long. | La jupe est trop longue.
short | court | These trousers are too short. | Ce pantalon est trop court.
pay | payer | Can I pay by card? | Je peux payer par carte ?
card | carte (bancaire) | By card, please. | Par carte, s'il vous plaît.
cash | espèces, liquide | I'm paying in cash. | Je paie en espèces.
receipt | ticket de caisse | Here's your receipt. | Voici votre ticket.
change | échanger | Can I change this shirt? | Je peux échanger cette chemise ?
another | un autre, une autre | Do you have another colour? | Vous avez une autre couleur ?
perfect | parfait | It's perfect! | C'est parfait !
nice | joli, sympa | That's a nice hat. | C'est un joli chapeau.
buy | acheter | I'd like to buy a coat. | Je voudrais acheter un manteau.
sale | soldes | Everything is on sale! | Tout est en soldes !`,
      dialogue: {
        titre: "Dans la cabine", voix: { A: "meghane", B: "ben" },
        lignes: [
          ["B", "Excuse me, can I try on this jacket?", "Excusez-moi, je peux essayer cette veste ?"],
          ["A", "Sure! The fitting room is over there.", "Bien sûr ! La cabine est là-bas."],
          ["B", "Hmm, it's too big. Do you have a medium?", "Hmm, elle est trop grande. Vous avez un M ?"],
          ["A", "Here you are. Is it OK?", "Voilà. Ça va ?"],
          ["B", "Yes, it fits! It's perfect. Can I pay by card?", "Oui, elle me va ! Parfait. Je peux payer par carte ?"],
          ["A", "Of course. And it's on sale: twenty pounds!", "Bien sûr. Et elle est en soldes : vingt livres !"],
        ],
        questions: [
          ["Quel est le problème avec la première veste ?", ["Elle est trop grande", "Elle est trop chère", "Elle est trop courte"]],
          ["Comment Ben paie-t-il ?", ["Par carte", "En espèces", "Il ne paie pas"]],
        ],
      },
    },
  ],
};
