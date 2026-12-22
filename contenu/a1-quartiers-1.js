// Vague 2 : nouveaux quartiers A1 (1/2) — Le Supermarché, La Rue. Format compact : voir a1-base.js.
window.QUARTIERS_A1 = window.QUARTIERS_A1 || [];

// ───────────────────────────── 4. LE SUPERMARCHÉ ─────────────────────────────
window.QUARTIERS_A1.push({
  id: "supermarche", nom: "Le Supermarché Fresh & Co", situation: "Faire les courses, quantités, trouver un produit", niveau: "A1",
  guide: "meghane", dessin: "supermarche", couleur: "#2e9e5b",
  lecons: [
    {
      id: "super-1", titre: "Fruits et légumes", sousTitre: "tomatoes, I need",
      notions: [
        { texte: "Le pluriel, c'est souvent juste <b>-s</b>. Mais quelques mots qui finissent par <b>-o</b> prennent <b>-es</b> : tomato → <b>tomatoes</b>, potato → <b>potatoes</b>. Et quand un mot finit par consonne + <b>y</b>, le y devient <b>-ies</b> : strawberry → <b>strawberries</b>. C'est comme en français « un cheval, des chevaux » : il y a des petites règles à part.", exemple: { en: "two tomatoes and three strawberries", fr: "deux tomates et trois fraises" },
          exos: [
            { type: "trou", consigne: "Mets au pluriel", phrase: "a kilo of ___ (potato)", fr: "un kilo de pommes de terre", reponses: ["potatoes"] },
            { type: "qcm", consigne: "Le pluriel de cherry (cerise) :", choix: ["cherries", "cherrys", "cherryes"], bonne: 0, aide: "Consonne + y → ies." },
          ] },
        { texte: "<b>I need</b> = j'ai besoin de. Pas besoin de « de » en anglais : <b>I need apples</b> (j'ai besoin de pommes). Pour la liste de courses, c'est le verbe parfait !", exemple: { en: "I need two lemons.", fr: "J'ai besoin de deux citrons." },
          exos: [
            { type: "ecrire", consigne: "Écris en anglais", fr: "J'ai besoin de carottes.", reponses: ["I need carrots", "I need some carrots"], indice: "I need…" },
          ] },
      ],
      mots: `apple | pomme | An apple a day! | Une pomme par jour !
banana | banane | Bananas are cheap today. | Les bananes ne sont pas chères aujourd'hui.
lemon | citron | Tea with lemon, please. | Un thé au citron, s'il vous plaît.
strawberry | fraise | I love strawberries! | J'adore les fraises !
grapes | raisin | A bag of green grapes. | Un sachet de raisin blanc.
pear | poire | This pear is very sweet. | Cette poire est très sucrée.
tomato | tomate | Two tomatoes, please. | Deux tomates, s'il vous plaît.
potato | pomme de terre | A kilo of potatoes. | Un kilo de pommes de terre.
carrot | carotte | Carrots are good for you. | Les carottes, c'est bon pour la santé.
onion | oignon | I need an onion. | J'ai besoin d'un oignon.
lettuce | salade (laitue) | A lettuce for the salad. | Une laitue pour la salade.
mushroom | champignon | I don't like mushrooms. | Je n'aime pas les champignons.
pepper | poivron, poivre | A red pepper, please. | Un poivron rouge, s'il vous plaît.
cucumber | concombre | One cucumber, please. | Un concombre, s'il vous plaît.
fruit | fruit | Fruit is in aisle one. | Les fruits sont dans l'allée un.
vegetable | légume | I eat vegetables every day. | Je mange des légumes tous les jours.
fresh | frais | Are these strawberries fresh? | Ces fraises sont fraîches ?
need | avoir besoin de | I need potatoes. | J'ai besoin de pommes de terre.`,
      dialogue: {
        titre: "La liste de Tom", voix: { A: "meghane", B: "tom" },
        lignes: [
          ["B", "Hi! I need tomatoes and onions.", "Bonjour ! J'ai besoin de tomates et d'oignons."],
          ["A", "The vegetables are here. Anything else?", "Les légumes sont ici. Autre chose ?"],
          ["B", "Yes, fruit. Are the strawberries fresh?", "Oui, des fruits. Les fraises sont fraîches ?"],
          ["A", "Very fresh! But the pears are cheaper today.", "Très fraîches ! Mais les poires sont moins chères aujourd'hui."],
          ["B", "OK, pears then. And two lemons.", "D'accord, des poires alors. Et deux citrons."],
        ],
        questions: [
          ["Quels légumes Tom achète-t-il ?", ["Des tomates et des oignons", "Des carottes et des oignons", "Des pommes de terre"]],
          ["Pourquoi Tom prend des poires ?", ["Elles sont moins chères aujourd'hui", "Il n'aime pas les fraises", "Il n'y a plus de fraises"]],
        ],
      },
    },
    {
      id: "super-2", titre: "Au rayon frais", sousTitre: "some, any",
      notions: [
        { texte: "<b>Some</b> veut dire « du, de la, des, quelques ». On l'utilise dans les phrases normales : <b>I need some rice</b> (j'ai besoin de riz). Dans les questions et les phrases avec « pas », on utilise plutôt <b>any</b> : <b>Do you have any eggs?</b> — <b>We don't have any eggs.</b>", exemple: { en: "I'd like some cheese, but we don't have any bread.", fr: "Je voudrais du fromage, mais on n'a pas de pain." },
          exos: [
            { type: "qcm", consigne: "Complète : Do you have ___ milk?", choix: ["any", "some", "a"], bonne: 0, aide: "Question → any." },
            { type: "trou", consigne: "Complète avec some ou any", phrase: "I'd like ___ chicken, please.", fr: "Je voudrais du poulet, s'il vous plaît.", reponses: ["some"] },
            { type: "trou", consigne: "Complète avec some ou any", phrase: "There isn't ___ rice.", fr: "Il n'y a pas de riz.", reponses: ["any"] },
          ] },
        { texte: "Certains mots ne se comptent pas, comme en français « du riz » (on ne dit pas « un riz »). En anglais, pareil : <b>rice</b>, <b>pasta</b>, <b>flour</b>, <b>milk</b> n'ont jamais de -s et jamais de <b>a</b>. On dit <b>some rice</b>, jamais « a rice ».", exemple: { en: "some pasta, some flour", fr: "des pâtes, de la farine" },
          exos: [
            { type: "qcm", consigne: "Lequel est correct ?", choix: ["some pasta", "a pasta", "two pastas"], bonne: 0 },
          ] },
      ],
      mots: `meat | viande | I don't eat meat. | Je ne mange pas de viande.
chicken | poulet | Some chicken, please. | Du poulet, s'il vous plaît.
beef | bœuf | Is this beef from Scotland? | Ce bœuf vient d'Écosse ?
fish | poisson | The fish is very fresh. | Le poisson est très frais.
ham | jambon | A ham sandwich, please. | Un sandwich au jambon, s'il vous plaît.
sausage | saucisse | Sausages for the barbecue. | Des saucisses pour le barbecue.
yoghurt | yaourt | A strawberry yoghurt. | Un yaourt à la fraise.
cream | crème | Strawberries with cream! | Des fraises à la crème !
rice | riz | We don't have any rice. | On n'a pas de riz.
pasta | pâtes | I'd like some pasta. | Je voudrais des pâtes.
flour | farine | Flour for the cake. | De la farine pour le gâteau.
oil | huile | Olive oil, please. | De l'huile d'olive, s'il vous plaît.
salt | sel | Pass the salt, please. | Passe-moi le sel, s'il te plaît.
jam | confiture | Toast with jam. | Du pain grillé avec de la confiture.
honey | miel | I love honey in my tea. | J'adore le miel dans mon thé.
some | du, de la, des | I need some eggs. | J'ai besoin d'œufs.
any | du, des (questions, négations) | Do you have any ham? | Vous avez du jambon ?
eat | manger | I eat fish on Friday. | Je mange du poisson le vendredi.`,
      dialogue: {
        titre: "Au comptoir boucherie", voix: { A: "meghane", B: "priya" },
        lignes: [
          ["B", "Hello! Do you have any chicken today?", "Bonjour ! Vous avez du poulet aujourd'hui ?"],
          ["A", "Sorry, we don't have any chicken. But the fish is very fresh.", "Désolée, on n'a pas de poulet. Mais le poisson est très frais."],
          ["B", "OK, some fish then. And do you have any ham?", "D'accord, du poisson alors. Et vous avez du jambon ?"],
          ["A", "Yes! How much?", "Oui ! Combien ?"],
          ["B", "Four slices, please. Thank you!", "Quatre tranches, s'il vous plaît. Merci !"],
        ],
        questions: [
          ["Qu'est-ce qui manque aujourd'hui ?", ["Le poulet", "Le poisson", "Le jambon"]],
          ["Qu'est-ce que Priya achète ?", ["Du poisson et du jambon", "Du poulet et du jambon", "Seulement du jambon"]],
        ],
      },
    },
    {
      id: "super-3", titre: "Les quantités", sousTitre: "a bottle of, how many, how much",
      notions: [
        { texte: "Pour compter ce qui ne se compte pas, on utilise un « contenant » + <b>of</b> : <b>a bottle of water</b> (une bouteille d'eau), <b>a packet of rice</b> (un paquet de riz), <b>a slice of cake</b> (une part de gâteau). Le <b>of</b>, c'est notre « de ».", exemple: { en: "a bottle of milk and a jar of jam", fr: "une bouteille de lait et un pot de confiture" },
          exos: [
            { type: "trou", consigne: "Complète", phrase: "a packet ___ biscuits", fr: "un paquet de biscuits", reponses: ["of"] },
            { type: "ecrire", consigne: "Écris en anglais", fr: "une bouteille d'eau", reponses: ["a bottle of water"], indice: "a bottle of…" },
          ] },
        { texte: "<b>How many?</b> = combien, pour ce qu'on compte (des œufs, des pommes). <b>How much?</b> = combien, pour ce qu'on ne compte pas (du lait, du riz) — et aussi pour le prix ! Truc : si tu peux mettre un chiffre devant le mot, c'est many.", exemple: { en: "How many eggs? How much milk?", fr: "Combien d'œufs ? Combien de lait ?" },
          exos: [
            { type: "qcm", consigne: "Complète : How ___ apples do you need?", choix: ["many", "much"], bonne: 0, aide: "On peut compter les pommes : many." },
            { type: "qcm", consigne: "Complète : How ___ flour do you need?", choix: ["much", "many"], bonne: 0, aide: "On ne compte pas la farine : much." },
          ] },
      ],
      mots: `bottle | bouteille | A bottle of water, please. | Une bouteille d'eau, s'il vous plaît.
tin | boîte de conserve | A tin of tomatoes. | Une boîte de tomates.
packet | paquet | A packet of biscuits. | Un paquet de biscuits.
box | boîte | A box of eggs. | Une boîte d'œufs.
jar | pot, bocal | A jar of honey. | Un pot de miel.
kilo | kilo | Half a kilo of grapes. | Un demi-kilo de raisin.
piece | morceau | A piece of cheese. | Un morceau de fromage.
slice | tranche, part | Two slices of ham. | Deux tranches de jambon.
half | moitié, demi | Half a lemon. | Un demi-citron.
dozen | douzaine | A dozen eggs. | Une douzaine d'œufs.
a lot of | beaucoup de | I eat a lot of fruit. | Je mange beaucoup de fruits.
a little | un peu de | A little milk, please. | Un peu de lait, s'il vous plaît.
how many | combien (on compte) | How many apples? | Combien de pommes ?
enough | assez | Is that enough? | C'est assez ?
more | plus, encore | A little more, please. | Encore un peu, s'il vous plaît.
less | moins | Less sugar, please. | Moins de sucre, s'il vous plaît.
of | de | A cup of tea. | Une tasse de thé.`,
      dialogue: {
        titre: "Le gâteau de Lucy", voix: { A: "lucy", B: "ben" },
        lignes: [
          ["A", "OK, for the cake we need flour, eggs and milk.", "Bon, pour le gâteau, il faut de la farine, des œufs et du lait."],
          ["B", "How many eggs?", "Combien d'œufs ?"],
          ["A", "Six. Take a box of twelve.", "Six. Prends une boîte de douze."],
          ["B", "And how much flour?", "Et combien de farine ?"],
          ["A", "Half a kilo. And a bottle of milk. Is that enough? Oh, and a jar of jam!", "Un demi-kilo. Et une bouteille de lait. C'est assez ? Oh, et un pot de confiture !"],
        ],
        questions: [
          ["Combien d'œufs faut-il pour le gâteau ?", ["Six", "Douze", "Deux"]],
          ["Combien de farine ?", ["Un demi-kilo", "Un kilo", "Un paquet"]],
        ],
      },
      lecture: {
        titre: "La liste de courses",
        en: "Shopping list: a dozen eggs, two bottles of milk, a packet of rice, a kilo of potatoes, a jar of honey, a little cheese. No meat this week!",
        fr: "Liste de courses : une douzaine d'œufs, deux bouteilles de lait, un paquet de riz, un kilo de pommes de terre, un pot de miel, un peu de fromage. Pas de viande cette semaine !",
        questions: [
          ["Combien de bouteilles de lait ?", ["Deux", "Une", "Douze"]],
          ["Qu'est-ce qu'on n'achète pas cette semaine ?", ["De la viande", "Du fromage", "Du riz"]],
        ],
      },
    },
    {
      id: "super-4", titre: "Trouver un produit", sousTitre: "next to, between, Where can I find…?",
      notions: [
        { texte: "Pour dire où est quelque chose : <b>next to</b> (à côté de), <b>between</b> (entre), <b>behind</b> (derrière), <b>in front of</b> (devant), <b>opposite</b> (en face de), <b>near</b> (près de). Comme des petites flèches qui pointent l'endroit.", exemple: { en: "The bread is next to the milk.", fr: "Le pain est à côté du lait." },
          exos: [
            { type: "qcm", consigne: "« The rice is between the pasta and the flour. » Le riz est :", choix: ["entre les pâtes et la farine", "derrière les pâtes", "en face de la farine"], bonne: 0 },
            { type: "trou", consigne: "Complète (devant)", phrase: "The trolleys are in ___ of the shop.", fr: "Les chariots sont devant le magasin.", reponses: ["front"] },
          ] },
        { texte: "La question magique du supermarché : <b>Excuse me, where can I find…?</b> = « Excusez-moi, où est-ce que je peux trouver… ? ». <b>Excuse me</b> sert à attirer l'attention poliment, avant de demander quelque chose.", exemple: { en: "Excuse me, where can I find the rice?", fr: "Excusez-moi, où puis-je trouver le riz ?" },
          exos: [
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Où puis-je trouver le lait ?", mots: ["Where", "can", "I", "find", "the", "milk?"], intrus: ["is"] },
          ] },
      ],
      mots: `aisle | allée, rayon | It's in aisle five. | C'est dans l'allée cinq.
shelf | étagère | On the top shelf. | Sur l'étagère du haut.
trolley | chariot | Can I take a trolley? | Je peux prendre un chariot ?
basket | panier | A basket is enough. | Un panier, ça suffit.
checkout | caisse | The checkout is over there. | La caisse est là-bas.
queue | file d'attente | The queue is very long! | La file est très longue !
frozen | surgelé | Frozen food is in aisle eight. | Les surgelés sont dans l'allée huit.
next to | à côté de | The eggs are next to the milk. | Les œufs sont à côté du lait.
between | entre | Between the bread and the cake. | Entre le pain et le gâteau.
behind | derrière | The baskets are behind you. | Les paniers sont derrière toi.
in front of | devant | Wait in front of the checkout. | Attends devant la caisse.
opposite | en face de | Opposite the fruit. | En face des fruits.
near | près de | Is it near the bread? | C'est près du pain ?
top | haut | On the top shelf. | Sur l'étagère du haut.
bottom | bas | On the bottom shelf. | Sur l'étagère du bas.
find | trouver | I can't find the salt. | Je ne trouve pas le sel.
excuse me | excusez-moi | Excuse me, where is the rice? | Excusez-moi, où est le riz ?`,
      dialogue: {
        titre: "Où est le miel ?", voix: { A: "meghane", B: "jack" },
        lignes: [
          ["B", "Excuse me, where can I find the honey?", "Excusez-moi, où puis-je trouver le miel ?"],
          ["A", "It's in aisle four, next to the jam.", "C'est dans l'allée quatre, à côté de la confiture."],
          ["B", "Aisle four… And the frozen food?", "Allée quatre… Et les surgelés ?"],
          ["A", "Aisle nine, opposite the checkout.", "Allée neuf, en face de la caisse."],
          ["B", "Thanks a lot!", "Merci beaucoup !"],
        ],
        questions: [
          ["Où est le miel ?", ["Allée 4, à côté de la confiture", "Allée 9, en face de la caisse", "Allée 4, derrière le pain"]],
          ["Où sont les surgelés ?", ["En face de la caisse", "À côté du miel", "Derrière la caisse"]],
        ],
      },
    },
    {
      id: "super-5", titre: "À la caisse", sousTitre: "Do you need a bag?",
      notions: [
        { texte: "Pour poser une question avec un verbe normal (pas avec to be), on commence par <b>Do</b> : <b>Do you need a bag?</b> (Vous avez besoin d'un sac ?). Réponses courtes : <b>Yes, I do</b> / <b>No, I don't</b>. On ne répète pas le verbe, c'est plus naturel.", exemple: { en: "Do you have a loyalty card? No, I don't.", fr: "Vous avez une carte de fidélité ? Non." },
          exos: [
            { type: "trou", consigne: "Complète la question", phrase: "___ you need a receipt?", fr: "Vous avez besoin du ticket ?", reponses: ["do"] },
            { type: "qcm", consigne: "« Do you need a bag? » Tu en veux un. Tu réponds :", choix: ["Yes, I do.", "Yes, I am.", "Yes, I need."], bonne: 0 },
          ] },
        { texte: "Pour finir tes achats : <b>That's all, thanks.</b> (C'est tout, merci). Et quand on te tend la monnaie, la caissière dit souvent <b>Here's your change</b> : <b>change</b> veut aussi dire « la monnaie qu'on te rend ».", exemple: { en: "That's all, thanks.", fr: "C'est tout, merci." },
          exos: [
            { type: "ecrire", consigne: "Écris en anglais", fr: "C'est tout, merci.", reponses: ["That's all, thanks", "That's all, thank you", "That is all, thanks"], indice: "That's all…" },
          ] },
      ],
      mots: `coin | pièce (de monnaie) | I only have coins. | Je n'ai que des pièces.
note | billet (de banque) | A ten-pound note. | Un billet de dix livres.
money | argent | I don't have any money. | Je n'ai pas d'argent.
wallet | portefeuille | My wallet is in my bag. | Mon portefeuille est dans mon sac.
total | total | The total is twelve pounds. | Le total est de douze livres.
shopping bag | sac de courses | Do you need a shopping bag? | Vous avez besoin d'un sac de courses ?
offer | promotion, offre | Two for one: it's a special offer! | Deux pour le prix d'un : c'est une promo !
free | gratuit, libre | The bag is free. | Le sac est gratuit.
cheaper | moins cher | It's cheaper on Monday. | C'est moins cher le lundi.
loyalty card | carte de fidélité | Do you have a loyalty card? | Vous avez une carte de fidélité ?
machine | machine | Put your card in the machine. | Mettez votre carte dans la machine.
enter | taper, entrer | Enter your PIN, please. | Tapez votre code, s'il vous plaît.
PIN | code (de carte) | I forget my PIN! | J'oublie mon code !
cashier | caissier, caissière | The cashier is very nice. | La caissière est très gentille.
that's all | c'est tout | That's all, thank you. | C'est tout, merci.
here's | voici | Here's your change. | Voici votre monnaie.`,
      dialogue: {
        titre: "À la caisse", voix: { A: "meghane", B: "sam" },
        lignes: [
          ["A", "Hi! Do you have a loyalty card?", "Bonjour ! Vous avez une carte de fidélité ?"],
          ["B", "No, I don't.", "Non."],
          ["A", "OK. Do you need a bag?", "D'accord. Vous avez besoin d'un sac ?"],
          ["B", "Yes, I do. Is it free?", "Oui. Il est gratuit ?"],
          ["A", "It's ten pence. The total is fifteen pounds forty.", "C'est dix pence. Le total fait quinze livres quarante."],
          ["B", "Here's a twenty-pound note.", "Voici un billet de vingt livres."],
          ["A", "Thank you. Here's your change: four pounds sixty.", "Merci. Voici votre monnaie : quatre livres soixante."],
        ],
        questions: [
          ["Le sac est-il gratuit ?", ["Non, il coûte 10 pence", "Oui", "Il coûte 1 livre"]],
          ["Combien Sam paie-t-il en tout ?", ["15,40 £", "20 £", "4,60 £"]],
        ],
      },
    },
  ],
  mission: {
    titre: "Mission : les courses du week-end", lieu: "Supermarché Fresh & Co",
    lignes: [
      { qui: "guide", en: "Hello again! Can I help you?", fr: "Re-bonjour ! Je peux vous aider ?" },
      { qui: "moi", choix: [
        { en: "Yes, where can I find the eggs?", ok: true, reaction: "Aisle two, next to the milk." },
        { en: "Yes, I am eggs.", ok: false, reaction: "You are eggs?", explication: "I am = je suis. Pour demander : Where can I find the eggs?" },
        { en: "Eggs where?", ok: false, reaction: "Erm… aisle two.", explication: "Compris, mais un peu brut. Plus poli : Excuse me, where can I find the eggs?" } ] },
      { qui: "guide", en: "How many eggs do you need?", fr: "Combien d'œufs vous faut-il ?" },
      { qui: "moi", choix: [
        { en: "A dozen, please.", ok: true, reaction: "Twelve eggs, perfect." },
        { en: "A bottle of eggs.", ok: false, reaction: "A bottle?!", explication: "On ne met pas les œufs en bouteille ! Pour 12 œufs : a dozen, ou a box of eggs." },
        { en: "Much eggs.", ok: false, reaction: "How many?", explication: "Les œufs se comptent : how many. Réponds avec un nombre, ou a dozen (12)." } ] },
      { qui: "guide", en: "Do you need anything else?", fr: "Il vous faut autre chose ?" },
      { qui: "moi", libre: { consigne: "Dis ce dont tu as besoin (I need… + un aliment)", modele: "(i need|i'd like|i would like|some|a|an)\\s*\\S+", exemple: "I need some rice.", reaction: "No problem, it's in aisle six." } },
      { qui: "guide", en: "That's eleven pounds fifty. Do you need a bag?", fr: "Ça fait onze livres cinquante. Vous avez besoin d'un sac ?" },
      { qui: "moi", choix: [
        { en: "No, I don't. Thank you.", ok: true, reaction: "Great, good for the planet!" },
        { en: "Yes, I do, please.", ok: true, reaction: "Here you are." },
        { en: "Yes, I am.", ok: false, reaction: "Sorry?", explication: "La question commence par do : on répond Yes, I do ou No, I don't." } ] },
      { qui: "guide", en: "Here's your change. Have a nice weekend!", fr: "Voici votre monnaie. Bon week-end !" },
      { qui: "moi", choix: [
        { en: "Thanks, you too!", ok: true, reaction: "Bye!" },
        { en: "Good morning!", ok: false, reaction: "Good morning?", explication: "Pour partir, on dit : Thanks, you too! (Merci, vous aussi !)" } ] },
    ],
  },
});

// ───────────────────────────── 5. LA RUE ─────────────────────────────
window.QUARTIERS_A1.push({
  id: "rue", nom: "Market Street", situation: "La ville, demander son chemin, les transports", niveau: "A1",
  guide: "kira", dessin: "rue", couleur: "#e2557a",
  lecons: [
    {
      id: "rue-1", titre: "La ville", sousTitre: "there is, there are",
      notions: [
        { texte: "<b>There is</b> = il y a (pour une seule chose). <b>There are</b> = il y a (pour plusieurs). On le raccourcit souvent en <b>there's</b>. C'est comme décrire une photo : « Dans ma rue, il y a une banque et deux cafés » → <b>There's a bank and there are two cafés.</b>", exemple: { en: "There's a park near my house.", fr: "Il y a un parc près de chez moi." },
          exos: [
            { type: "qcm", consigne: "Complète : There ___ three museums in the town.", choix: ["are", "is"], bonne: 0, aide: "Trois musées, c'est plusieurs : there are." },
            { type: "trou", consigne: "Complète avec is ou are", phrase: "There ___ a bank in the square.", fr: "Il y a une banque sur la place.", reponses: ["is"] },
          ] },
        { texte: "Pour la question, on inverse : <b>Is there a…?</b> (Est-ce qu'il y a un… ?) et <b>Are there any…?</b> Réponse courte : <b>Yes, there is.</b> / <b>No, there isn't.</b>", exemple: { en: "Is there a bank near here? Yes, there is.", fr: "Il y a une banque près d'ici ? Oui." },
          exos: [
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Il y a un parc près d'ici ?", mots: ["Is", "there", "a", "park", "near", "here?"], intrus: ["are"] },
            { type: "ecrire", consigne: "Écris en anglais", fr: "Il y a deux écoles.", reponses: ["There are two schools"], indice: "There are…" },
          ] },
      ],
      mots: `town | ville (petite) | It's a small town. | C'est une petite ville.
street | rue | I live in Market Street. | J'habite dans Market Street.
road | route, rue | Cross the road here. | Traverse la rue ici.
square | place | There's a café in the square. | Il y a un café sur la place.
park | parc | The park is beautiful. | Le parc est magnifique.
bridge | pont | There's an old bridge. | Il y a un vieux pont.
bank | banque | Is there a bank near here? | Il y a une banque près d'ici ?
post office | bureau de poste | The post office is closed. | La poste est fermée.
church | église | The church is very old. | L'église est très vieille.
hospital | hôpital | The hospital is on the left. | L'hôpital est à gauche.
school | école | My school is near the park. | Mon école est près du parc.
library | bibliothèque | The library is free. | La bibliothèque est gratuite.
museum | musée | There are three museums here. | Il y a trois musées ici.
cinema | cinéma | Is there a cinema in town? | Il y a un cinéma en ville ?
bus stop | arrêt de bus | The bus stop is opposite the bank. | L'arrêt de bus est en face de la banque.
corner | coin | The café on the corner. | Le café du coin.
traffic lights | feux (de circulation) | Turn left at the traffic lights. | Tourne à gauche aux feux.
building | bâtiment, immeuble | That building is a hotel. | Ce bâtiment, c'est un hôtel.
there is | il y a (un seul) | There is a park. | Il y a un parc.`,
      dialogue: {
        titre: "Nouvelle en ville", voix: { A: "kira", B: "priya" },
        lignes: [
          ["B", "Hi! I'm new here. Is there a library in town?", "Salut ! Je suis nouvelle ici. Il y a une bibliothèque en ville ?"],
          ["A", "Yes, there is. It's in the square, next to the church.", "Oui. Elle est sur la place, à côté de l'église."],
          ["B", "Great! And is there a cinema?", "Super ! Et il y a un cinéma ?"],
          ["A", "No, there isn't. But there are two museums!", "Non. Mais il y a deux musées !"],
        ],
        questions: [
          ["Où est la bibliothèque ?", ["Sur la place, à côté de l'église", "En face du cinéma", "Près de l'hôpital"]],
          ["Y a-t-il un cinéma en ville ?", ["Non", "Oui, un", "Oui, deux"]],
        ],
      },
    },
    {
      id: "rue-2", titre: "Demander son chemin", sousTitre: "turn left, go straight on",
      notions: [
        { texte: "Pour donner une direction, on utilise le verbe tout seul, sans « tu » ni « vous » : <b>Turn left</b> (tourne à gauche / tournez à gauche), <b>Go straight on</b> (allez tout droit), <b>Cross the road</b> (traversez la rue). C'est l'impératif, le mode des recettes de cuisine et des GPS !", exemple: { en: "Go straight on, then turn right.", fr: "Allez tout droit, puis tournez à droite." },
          exos: [
            { type: "qcm", consigne: "Comment dit-on « Tournez à droite » ?", choix: ["Turn right.", "You turn right?", "Turning right."], bonne: 0 },
            { type: "ecrire", consigne: "Écris en anglais", fr: "Tournez à gauche.", reponses: ["Turn left"], indice: "Turn…" },
          ] },
        { texte: "<b>first</b> (premier), <b>second</b> (deuxième), <b>third</b> (troisième). Pour une rue : <b>Take the second street on the left</b> = prenez la deuxième rue à gauche. Pour demander le chemin : <b>How do I get to…?</b> (Comment je vais à… ?)", exemple: { en: "How do I get to the station?", fr: "Comment je vais à la gare ?" },
          exos: [
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Prenez la première rue à droite.", mots: ["Take", "the", "first", "street", "on", "the", "right."], intrus: ["one"] },
            { type: "trou", consigne: "Complète", phrase: "How do I get ___ the museum?", fr: "Comment je vais au musée ?", reponses: ["to"] },
          ] },
      ],
      mots: `left | gauche | Turn left here. | Tournez à gauche ici.
right | droite | It's on the right. | C'est sur la droite.
turn | tourner | Turn right at the church. | Tournez à droite à l'église.
straight on | tout droit | Go straight on. | Allez tout droit.
go | aller | Go to the end of the street. | Allez au bout de la rue.
cross | traverser | Cross the bridge. | Traversez le pont.
take | prendre | Take the first street. | Prenez la première rue.
first | premier | The first street on the left. | La première rue à gauche.
second | deuxième | It's the second building. | C'est le deuxième bâtiment.
third | troisième | The third house on the right. | La troisième maison à droite.
along | le long de | Walk along the river. | Marchez le long de la rivière.
past | après, devant (en passant) | Go past the bank. | Passez devant la banque.
map | plan, carte | Can you show me on the map? | Vous pouvez me montrer sur le plan ?
far | loin | Is it far? | C'est loin ?
lost | perdu | Sorry, I'm lost. | Pardon, je suis perdu.
then | puis, ensuite | Turn left, then go straight on. | Tournez à gauche, puis allez tout droit.
how do I get to | comment aller à | How do I get to the park? | Comment aller au parc ?
end | bout, fin | At the end of the road. | Au bout de la rue.`,
      dialogue: {
        titre: "Perdu dans la ville", voix: { A: "kira", B: "tom" },
        lignes: [
          ["B", "Excuse me, I'm lost. How do I get to the museum?", "Excusez-moi, je suis perdu. Comment je vais au musée ?"],
          ["A", "It's not far. Go straight on, then take the second street on the left.", "Ce n'est pas loin. Allez tout droit, puis prenez la deuxième rue à gauche."],
          ["B", "The second on the left…", "La deuxième à gauche…"],
          ["A", "Yes. Go past the bank, and the museum is at the end of the street.", "Oui. Passez devant la banque, et le musée est au bout de la rue."],
          ["B", "Thank you very much!", "Merci beaucoup !"],
        ],
        questions: [
          ["Quelle rue faut-il prendre ?", ["La deuxième à gauche", "La première à droite", "La deuxième à droite"]],
          ["Où est le musée ?", ["Au bout de la rue", "En face de la banque", "Derrière l'église"]],
        ],
      },
    },
    {
      id: "rue-3", titre: "Les transports", sousTitre: "by bus, How long does it take?",
      notions: [
        { texte: "Pour dire comment on se déplace : <b>by</b> + le transport, sans « the » : <b>by bus</b>, <b>by car</b>, <b>by train</b>, <b>by bike</b>. Une seule exception à retenir : à pied, c'est <b>on foot</b>.", exemple: { en: "I go to work by bike.", fr: "Je vais au travail à vélo." },
          exos: [
            { type: "qcm", consigne: "Comment dit-on « en taxi » ?", choix: ["by taxi", "with taxi", "by the taxi"], bonne: 0 },
            { type: "trou", consigne: "Complète (à pied)", phrase: "I go to school ___ foot.", fr: "Je vais à l'école à pied.", reponses: ["on"] },
          ] },
        { texte: "Pour la durée d'un trajet : <b>How long does it take?</b> (Ça prend combien de temps ?). Réponse : <b>It takes ten minutes</b> (ça prend dix minutes).", exemple: { en: "How long does it take by bus? It takes twenty minutes.", fr: "Ça prend combien de temps en bus ? Vingt minutes." },
          exos: [
            { type: "ecrire", consigne: "Écris en anglais", fr: "Ça prend cinq minutes.", reponses: ["It takes five minutes", "It takes 5 minutes"], indice: "It takes…" },
          ] },
      ],
      mots: `bus | bus | The bus is late again. | Le bus est encore en retard.
underground | métro | Take the underground, it's fast. | Prends le métro, c'est rapide.
taxi | taxi | Let's take a taxi. | Prenons un taxi.
bike | vélo | I go to work by bike. | Je vais au travail à vélo.
car | voiture | Do you have a car? | Tu as une voiture ?
on foot | à pied | It's ten minutes on foot. | C'est à dix minutes à pied.
walk | marcher | I walk to school. | Je vais à l'école à pied.
drive | conduire | I don't drive. | Je ne conduis pas.
stop | arrêt, s'arrêter | Get off at the next stop. | Descendez au prochain arrêt.
line | ligne | Take the red line. | Prenez la ligne rouge.
get on | monter (dans) | Get on the bus here. | Montez dans le bus ici.
get off | descendre (de) | Get off at Market Street. | Descendez à Market Street.
how long | combien de temps | How long is the journey? | Le trajet dure combien de temps ?
journey | trajet, voyage | The journey takes an hour. | Le trajet prend une heure.
fast | rapide, vite | The underground is fast. | Le métro est rapide.
slow | lent | The bus is very slow. | Le bus est très lent.
by | en, par (moyen de transport) | I go by bus. | J'y vais en bus.`,
      dialogue: {
        titre: "Bus ou métro ?", voix: { A: "kira", B: "sam" },
        lignes: [
          ["B", "How do I get to the hospital? By bus?", "Comment je vais à l'hôpital ? En bus ?"],
          ["A", "You can take the bus, but it's slow. It takes forty minutes.", "Tu peux prendre le bus, mais c'est lent. Ça prend quarante minutes."],
          ["B", "And by underground?", "Et en métro ?"],
          ["A", "It takes fifteen minutes. Take the blue line and get off at the third stop.", "Ça prend quinze minutes. Prends la ligne bleue et descends au troisième arrêt."],
        ],
        questions: [
          ["Combien de temps en bus ?", ["40 minutes", "15 minutes", "3 minutes"]],
          ["Où faut-il descendre du métro ?", ["Au troisième arrêt", "Au premier arrêt", "Au terminus"]],
        ],
      },
    },
    {
      id: "rue-4", titre: "Où tu habites ?", sousTitre: "I live, she lives",
      notions: [
        { texte: "Au présent, le verbe ne bouge presque pas : <b>I live</b>, <b>you live</b>, <b>we live</b>, <b>they live</b>. Une seule personne est spéciale : <b>he</b>, <b>she</b>, <b>it</b>. Là, on ajoute un <b>-s</b> : <b>she lives</b>, <b>he works</b>. Petit moyen de s'en souvenir : « il, elle, -s, ça siffle ! »", exemple: { en: "I live in Paris. My sister lives in London.", fr: "J'habite à Paris. Ma sœur habite à Londres." },
          exos: [
            { type: "qcm", consigne: "Complète : Tom ___ in a flat.", choix: ["lives", "live", "living"], bonne: 0, aide: "Tom = he : on ajoute -s." },
            { type: "trou", consigne: "Complète avec le verbe work (travailler)", phrase: "She ___ in a bank.", fr: "Elle travaille dans une banque.", reponses: ["works"] },
          ] },
        { texte: "Pour demander : <b>Where do you live?</b> (Où habites-tu ?). Et pour « il/elle », on utilise <b>does</b> : <b>Where does she live?</b> — attention, après does, le verbe perd son -s.", exemple: { en: "Where does he live? He lives near the park.", fr: "Où habite-t-il ? Il habite près du parc." },
          exos: [
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Où habites-tu ?", mots: ["Where", "do", "you", "live?"], intrus: ["does"] },
            { type: "ecrire", consigne: "Écris en anglais", fr: "J'habite dans un appartement.", reponses: ["I live in a flat", "I live in an apartment"], indice: "I live in a…" },
          ] },
      ],
      mots: `live | habiter, vivre | I live in a small town. | J'habite dans une petite ville.
work | travailler | She works in a hospital. | Elle travaille dans un hôpital.
address | adresse | What's your address? | Quelle est ton adresse ?
house | maison | They live in a big house. | Ils habitent dans une grande maison.
flat | appartement | My flat is on the third floor. | Mon appartement est au troisième étage.
number | numéro | I live at number ten. | J'habite au numéro dix.
city | grande ville | London is a big city. | Londres est une grande ville.
village | village | My parents live in a village. | Mes parents habitent dans un village.
country | pays, campagne | France is a beautiful country. | La France est un beau pays.
quiet | calme | My street is very quiet. | Ma rue est très calme.
noisy | bruyant | The city is noisy. | La ville est bruyante.
old | vieux | It's an old house. | C'est une vieille maison.
busy | animé, chargé | Market Street is very busy. | Market Street est très animée.
near here | près d'ici | Do you live near here? | Tu habites près d'ici ?
postcode | code postal | What's your postcode? | Quel est ton code postal ?
email | e-mail | What's your email address? | Quelle est ton adresse e-mail ?
where | où | Where do you live? | Où habites-tu ?`,
      dialogue: {
        titre: "Entre voisins", voix: { A: "kira", B: "jack" },
        lignes: [
          ["A", "Where do you live, Jack?", "Où tu habites, Jack ?"],
          ["B", "I live in a small flat in Market Street. It's a bit noisy.", "J'habite dans un petit appartement dans Market Street. C'est un peu bruyant."],
          ["A", "And your sister?", "Et ta sœur ?"],
          ["B", "She lives in a village. Her house is very quiet. She works in the library.", "Elle habite dans un village. Sa maison est très calme. Elle travaille à la bibliothèque."],
        ],
        questions: [
          ["Où habite Jack ?", ["Dans un petit appartement en ville", "Dans une maison au village", "Près de la bibliothèque"]],
          ["Où travaille sa sœur ?", ["À la bibliothèque", "À l'hôpital", "À la banque"]],
        ],
      },
      lecture: {
        titre: "Le message de Priya",
        en: "Hi! I'm Priya. I live at number 12, Park Road. It's a quiet street near the river. My flat is small but very nice. I work in the hospital. I go to work by bike: it takes ten minutes!",
        fr: "Salut ! Je suis Priya. J'habite au numéro 12, Park Road. C'est une rue calme près de la rivière. Mon appartement est petit mais très joli. Je travaille à l'hôpital. Je vais au travail à vélo : ça prend dix minutes !",
        questions: [
          ["Comment est la rue de Priya ?", ["Calme", "Bruyante", "Très longue"]],
          ["Comment Priya va-t-elle au travail ?", ["À vélo", "En bus", "À pied"]],
        ],
      },
    },
    {
      id: "rue-5", titre: "Panneaux et consignes", sousTitre: "can, can't, open, closed",
      notions: [
        { texte: "<b>Can</b> veut dire « pouvoir ». Le plus pratique : il ne change jamais ! <b>I can</b>, <b>she can</b>, <b>they can</b>. Pour dire qu'on ne peut pas : <b>can't</b> (= cannot). Et derrière, le verbe reste tout simple : <b>You can't park here</b> (vous ne pouvez pas vous garer ici).", exemple: { en: "You can't smoke here.", fr: "On ne peut pas fumer ici." },
          exos: [
            { type: "qcm", consigne: "Comment dit-on « Elle peut venir » ?", choix: ["She can come.", "She cans come.", "She can to come."], bonne: 0, aide: "Can ne prend jamais de -s, et pas de to après." },
            { type: "ecrire", consigne: "Écris en anglais", fr: "Je ne peux pas.", reponses: ["I can't", "I cannot", "I can not"], indice: "I can't" },
          ] },
        { texte: "Les panneaux sont souvent faits d'un ou deux mots : <b>OPEN</b> (ouvert), <b>CLOSED</b> (fermé), <b>PUSH</b> (poussez), <b>PULL</b> (tirez — attention, ce n'est pas un pull !), <b>EXIT</b> (sortie), <b>WAY OUT</b> (sortie aussi, très britannique).", exemple: { en: "Push the door. It's open.", fr: "Poussez la porte. C'est ouvert." },
          exos: [
            { type: "qcm", consigne: "Sur la porte, il y a écrit PULL. Tu dois :", choix: ["tirer la porte", "pousser la porte", "mettre un pull"], bonne: 0 },
          ] },
      ],
      mots: `open | ouvert, ouvrir | The bank is open until five. | La banque est ouverte jusqu'à cinq heures.
closed | fermé | Sorry, we're closed. | Désolé, nous sommes fermés.
entrance | entrée | The entrance is on the left. | L'entrée est à gauche.
exit | sortie | Where's the exit? | Où est la sortie ?
way out | sortie | Follow the way out signs. | Suivez les panneaux sortie.
push | pousser | Push the door. | Poussez la porte.
pull | tirer | Pull, don't push! | Tirez, ne poussez pas !
toilets | toilettes | Where are the toilets? | Où sont les toilettes ?
sign | panneau | What does that sign say? | Que dit ce panneau ?
careful | prudent, attention | Be careful! | Fais attention !
wait | attendre | Wait here, please. | Attendez ici, s'il vous plaît.
danger | danger | Danger! Do not enter. | Danger ! N'entrez pas.
smoke | fumer | You can't smoke here. | Vous ne pouvez pas fumer ici.
no parking | stationnement interdit | No parking in front of the door. | Stationnement interdit devant la porte.
can | pouvoir | Can I help you? | Je peux vous aider ?
can't | ne pas pouvoir | I can't find the exit. | Je ne trouve pas la sortie.
door | porte | Close the door, please. | Ferme la porte, s'il te plaît.`,
      dialogue: {
        titre: "Devant le musée", voix: { A: "kira", B: "ben" },
        lignes: [
          ["B", "Excuse me, can I park here?", "Excusez-moi, je peux me garer ici ?"],
          ["A", "No, sorry, you can't. Look at the sign.", "Non, désolée, vous ne pouvez pas. Regardez le panneau."],
          ["B", "Oh! And is the museum open?", "Oh ! Et le musée est ouvert ?"],
          ["A", "Yes, it's open until six. The entrance is on the right. Push the big door!", "Oui, il est ouvert jusqu'à six heures. L'entrée est à droite. Poussez la grande porte !"],
        ],
        questions: [
          ["Ben peut-il se garer là ?", ["Non", "Oui", "Seulement le dimanche"]],
          ["Jusqu'à quelle heure le musée est-il ouvert ?", ["Six heures", "Cinq heures", "Midi"]],
        ],
      },
    },
  ],
  mission: {
    titre: "Mission : retrouver le Café des Roses", lieu: "Au coin de Market Street",
    lignes: [
      { qui: "guide", en: "Hi! You look lost. Can I help you?", fr: "Salut ! Tu as l'air perdu. Je peux t'aider ?" },
      { qui: "moi", choix: [
        { en: "Yes, please. How do I get to the Café des Roses?", ok: true, reaction: "Easy! It's not far." },
        { en: "Yes, I'm a café.", ok: false, reaction: "You're a café?", explication: "I'm = je suis. Pour demander le chemin : How do I get to…?" },
        { en: "Café. Where?", ok: false, reaction: "Erm… the Café des Roses?", explication: "Compris, mais très brut. Essaie : How do I get to the Café des Roses?" } ] },
      { qui: "guide", en: "Go straight on, then turn left at the traffic lights.", fr: "Va tout droit, puis tourne à gauche aux feux." },
      { qui: "moi", choix: [
        { en: "Straight on, then left at the lights. OK!", ok: true, reaction: "Exactly!" },
        { en: "Right at the lights?", ok: false, reaction: "No, left!", explication: "Elle a dit left (gauche). Right, c'est droite." } ] },
      { qui: "guide", en: "Then it's the second building on the right, opposite the park.", fr: "Ensuite, c'est le deuxième bâtiment à droite, en face du parc." },
      { qui: "moi", libre: { consigne: "C'est quel bâtiment ? Écris le mot en anglais (premier, deuxième ou troisième)", modele: "^(the\\s+)?second(\\s+(one|building))?(\\s+on the right)?$", exemple: "second", reaction: "Yes, the second one!" } },
      { qui: "guide", en: "Is it far? No, it's five minutes on foot.", fr: "C'est loin ? Non, c'est à cinq minutes à pied." },
      { qui: "moi", choix: [
        { en: "Great! Can I walk?", ok: true, reaction: "Yes, of course you can!" },
        { en: "Can I take a bus? It's far.", ok: false, reaction: "It's not far!", explication: "Elle a dit five minutes on foot : cinq minutes à pied. Pas besoin de bus !" } ] },
      { qui: "guide", en: "Have a nice coffee!", fr: "Bon café !" },
      { qui: "moi", choix: [
        { en: "Thank you very much! Bye!", ok: true, reaction: "Bye! Say hi to Émilie!" },
        { en: "You're welcome!", ok: false, reaction: "Ha! Thank you?", explication: "You're welcome = de rien. C'est elle qui t'aide : c'est toi qui dis thank you." } ] },
    ],
  },
});
