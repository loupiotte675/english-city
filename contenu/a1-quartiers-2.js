// Vague 2 : nouveaux quartiers A1 (2/2) — L'Hôtel, Le Restaurant, La Météo. Format compact : voir a1-base.js.
window.QUARTIERS_A1 = window.QUARTIERS_A1 || [];

// ───────────────────────────── 6. L'HÔTEL ─────────────────────────────
window.QUARTIERS_A1.push({
  id: "hotel", nom: "L'Hôtel Bellevue", situation: "Réserver, la chambre, régler un problème", niveau: "A1",
  guide: "manon", dessin: "hotel", couleur: "#5b6ee1",
  lecons: [
    {
      id: "hotel-1", titre: "Réserver une chambre", sousTitre: "I'd like to book",
      notions: [
        { texte: "Tu connais déjà <b>I'd like</b> + un objet (I'd like a tea). Avec une action, on ajoute <b>to</b> + le verbe : <b>I'd like to book a room</b> (je voudrais réserver une chambre). Le <b>to</b>, c'est comme le « -er » de « réserver » : il annonce un verbe.", exemple: { en: "I'd like to book a room for two nights.", fr: "Je voudrais réserver une chambre pour deux nuits." },
          exos: [
            { type: "qcm", consigne: "Comment dit-on « Je voudrais payer » ?", choix: ["I'd like to pay.", "I'd like pay.", "I'd like paying."], bonne: 0 },
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Je voudrais réserver une chambre double.", mots: ["I'd", "like", "to", "book", "a", "double", "room."], intrus: ["for"] },
          ] },
        { texte: "Pour les dates et durées : <b>for</b> + une durée (<b>for three nights</b> = pour trois nuits), <b>from… to…</b> (du… au…). Une <b>single room</b>, c'est une chambre pour une personne ; une <b>double room</b>, pour deux.", exemple: { en: "From Monday to Wednesday.", fr: "Du lundi au mercredi." },
          exos: [
            { type: "trou", consigne: "Complète", phrase: "A room ___ two nights, please.", fr: "Une chambre pour deux nuits, s'il vous plaît.", reponses: ["for"] },
            { type: "ecrire", consigne: "Écris en anglais", fr: "du vendredi au dimanche", reponses: ["from Friday to Sunday", "from Friday until Sunday"], indice: "from… to…" },
          ] },
      ],
      mots: `hotel | hôtel | The hotel is near the station. | L'hôtel est près de la gare.
book | réserver | I'd like to book a room. | Je voudrais réserver une chambre.
reservation | réservation | I have a reservation. | J'ai une réservation.
room | chambre, pièce | A room with a view, please. | Une chambre avec vue, s'il vous plaît.
single room | chambre simple | A single room for one night. | Une chambre simple pour une nuit.
double room | chambre double | A double room, please. | Une chambre double, s'il vous plaît.
available | disponible | Is there a room available? | Il y a une chambre disponible ?
vacancy | chambre libre | Sorry, no vacancies tonight. | Désolée, complet ce soir.
check in | s'enregistrer, arriver | You can check in at two. | Vous pouvez arriver à quatorze heures.
check out | libérer la chambre | Check out is at eleven. | Il faut libérer la chambre à onze heures.
key | clé | Here's your key. | Voici votre clé.
guest | client (d'hôtel), invité | Breakfast is free for guests. | Le petit-déjeuner est offert aux clients.
reception | réception, accueil | Ask at reception. | Demandez à la réception.
passport | passeport | Can I see your passport? | Je peux voir votre passeport ?
stay | séjour, rester | Enjoy your stay! | Bon séjour !
from | de, depuis | From Monday to Friday. | Du lundi au vendredi.
until | jusqu'à | We're here until Sunday. | Nous sommes là jusqu'à dimanche.
for | pour, pendant | For three nights. | Pour trois nuits.`,
      dialogue: {
        titre: "Au téléphone avec l'hôtel", voix: { A: "manon", B: "ben" },
        lignes: [
          ["A", "Hotel Bellevue, good afternoon. How can I help you?", "Hôtel Bellevue, bonjour. Que puis-je faire pour vous ?"],
          ["B", "Hello. I'd like to book a double room, please.", "Bonjour. Je voudrais réserver une chambre double, s'il vous plaît."],
          ["A", "Of course. For how many nights?", "Bien sûr. Pour combien de nuits ?"],
          ["B", "For three nights, from Friday to Monday.", "Pour trois nuits, du vendredi au lundi."],
          ["A", "Yes, we have a room available. Check in is from two o'clock.", "Oui, nous avons une chambre disponible. L'arrivée se fait à partir de deux heures."],
        ],
        questions: [
          ["Quel type de chambre Ben réserve-t-il ?", ["Une chambre double", "Une chambre simple", "Deux chambres"]],
          ["Pour combien de nuits ?", ["Trois", "Deux", "Quatre"]],
        ],
      },
    },
    {
      id: "hotel-2", titre: "Dans la chambre", sousTitre: "Is there…? the third floor",
      notions: [
        { texte: "Tu te souviens de <b>there is / there are</b> ? Au négatif : <b>there isn't</b> (il n'y a pas de…) et <b>there aren't any</b>. Très utile à l'hôtel : <b>There isn't a towel</b> (il n'y a pas de serviette).", exemple: { en: "There isn't any hot water.", fr: "Il n'y a pas d'eau chaude." },
          exos: [
            { type: "qcm", consigne: "Comment dit-on « Il n'y a pas de télé » ?", choix: ["There isn't a TV.", "There aren't a TV.", "There is not TV."], bonne: 0 },
            { type: "trou", consigne: "Complète la question", phrase: "___ there a hairdryer?", fr: "Il y a un sèche-cheveux ?", reponses: ["is"] },
          ] },
        { texte: "Les étages : attention, le rez-de-chaussée se dit <b>ground floor</b> au Royaume-Uni. Puis <b>first floor</b> (1er), <b>second floor</b>, <b>third floor</b>, <b>fourth floor</b>… On ajoute souvent <b>-th</b> à partir de 4 : fourth, fifth, sixth. Et on dit <b>on the</b> : <b>on the third floor</b>.", exemple: { en: "Your room is on the fourth floor.", fr: "Votre chambre est au quatrième étage." },
          exos: [
            { type: "ecrire", consigne: "Écris en anglais", fr: "au cinquième étage", reponses: ["on the fifth floor", "the fifth floor"], indice: "on the fifth…" },
          ] },
      ],
      mots: `bed | lit | The bed is very comfortable. | Le lit est très confortable.
pillow | oreiller | Can I have another pillow? | Je peux avoir un autre oreiller ?
blanket | couverture | An extra blanket, please. | Une couverture en plus, s'il vous plaît.
towel | serviette (de bain) | There isn't a towel. | Il n'y a pas de serviette.
shower | douche | The shower is hot. | La douche est chaude.
bath | baignoire, bain | A room with a bath. | Une chambre avec baignoire.
bathroom | salle de bains | The bathroom is small. | La salle de bains est petite.
window | fenêtre | Can I open the window? | Je peux ouvrir la fenêtre ?
light | lumière | The light doesn't work. | La lumière ne marche pas.
heating | chauffage | The heating is on. | Le chauffage est allumé.
air conditioning | climatisation | Is there air conditioning? | Il y a la climatisation ?
wifi | wifi | Is the wifi free? | Le wifi est gratuit ?
password | mot de passe | What's the wifi password? | Quel est le mot de passe du wifi ?
floor | étage, sol | It's on the second floor. | C'est au deuxième étage.
fourth | quatrième | The fourth floor. | Le quatrième étage.
fifth | cinquième | Room fifty, fifth floor. | Chambre cinquante, cinquième étage.
view | vue | What a beautiful view! | Quelle belle vue !
comfortable | confortable | The room is very comfortable. | La chambre est très confortable.`,
      dialogue: {
        titre: "La clé de la chambre 42", voix: { A: "manon", B: "lucy" },
        lignes: [
          ["A", "Here's your key. Room forty-two, on the fourth floor.", "Voici votre clé. Chambre quarante-deux, au quatrième étage."],
          ["B", "Thank you. Is there wifi in the room?", "Merci. Il y a le wifi dans la chambre ?"],
          ["A", "Yes, it's free. The password is on the key card.", "Oui, il est gratuit. Le mot de passe est sur la carte-clé."],
          ["B", "And is there a bath?", "Et il y a une baignoire ?"],
          ["A", "No, there isn't. But there's a big shower, and a beautiful view!", "Non. Mais il y a une grande douche, et une très belle vue !"],
        ],
        questions: [
          ["À quel étage est la chambre ?", ["Au quatrième", "Au deuxième", "Au rez-de-chaussée"]],
          ["Où est le mot de passe du wifi ?", ["Sur la carte-clé", "À la réception", "Dans la salle de bains"]],
        ],
      },
    },
    {
      id: "hotel-3", titre: "Les services de l'hôtel", sousTitre: "at, on, in (le temps)",
      notions: [
        { texte: "Trois petits mots pour le temps : <b>at</b> pour une heure précise (<b>at seven</b>), <b>on</b> pour un jour (<b>on Monday</b>), <b>in</b> pour un moment plus long : un mois, une saison, ou une partie de la journée (<b>in the morning</b>, <b>in May</b>). Imagine un zoom : at = tout petit point, on = un jour, in = une grande boîte.", exemple: { en: "Breakfast is at seven, in the restaurant.", fr: "Le petit-déjeuner est à sept heures, au restaurant." },
          exos: [
            { type: "qcm", consigne: "Complète : The gym opens ___ six o'clock.", choix: ["at", "on", "in"], bonne: 0, aide: "Une heure précise : at." },
            { type: "qcm", consigne: "Complète : The pool is closed ___ Sunday.", choix: ["on", "at", "in"], bonne: 0, aide: "Un jour : on." },
            { type: "trou", consigne: "Complète", phrase: "Dinner is served ___ the evening.", fr: "Le dîner est servi le soir.", reponses: ["in"] },
          ] },
      ],
      mots: `lunch | déjeuner | Lunch is at one o'clock. | Le déjeuner est à une heure.
dinner | dîner | Dinner is served at seven. | Le dîner est servi à sept heures.
served | servi | Breakfast is served until ten. | Le petit-déjeuner est servi jusqu'à dix heures.
gym | salle de sport | The gym is open all day. | La salle de sport est ouverte toute la journée.
swimming pool | piscine | Is there a swimming pool? | Il y a une piscine ?
car park | parking | The car park is behind the hotel. | Le parking est derrière l'hôtel.
bar | bar | Let's meet at the bar. | Retrouvons-nous au bar.
room service | service en chambre | I'd like room service, please. | Je voudrais le service en chambre, s'il vous plaît.
wake-up call | appel de réveil | A wake-up call at six, please. | Un réveil à six heures, s'il vous plaît.
ground floor | rez-de-chaussée | The restaurant is on the ground floor. | Le restaurant est au rez-de-chaussée.
lift | ascenseur | The lift is on the left. | L'ascenseur est à gauche.
stairs | escalier | Take the stairs, it's fast! | Prenez l'escalier, c'est rapide !
noon | midi | Check out is at noon. | Il faut libérer la chambre à midi.
midnight | minuit | The bar closes at midnight. | Le bar ferme à minuit.
evening | soir, soirée | In the evening, the bar is busy. | Le soir, le bar est animé.
at | à (une heure) | At eight o'clock. | À huit heures.
on | le (un jour), sur | On Saturday. | Samedi.
in | en, dans | In the morning. | Le matin.`,
      dialogue: {
        titre: "Les infos de Kristen", voix: { A: "manon", B: "jack" },
        lignes: [
          ["B", "What time is breakfast?", "Le petit-déjeuner est à quelle heure ?"],
          ["A", "Breakfast is served from seven until ten, on the ground floor.", "Le petit-déjeuner est servi de sept à dix heures, au rez-de-chaussée."],
          ["B", "And is there a swimming pool?", "Et il y a une piscine ?"],
          ["A", "Yes, on the fifth floor. It's open until nine in the evening. But it's closed on Monday.", "Oui, au cinquième étage. Elle est ouverte jusqu'à neuf heures du soir. Mais elle est fermée le lundi."],
          ["B", "Great. And can I have a wake-up call at six?", "Super. Et je peux avoir un réveil à six heures ?"],
          ["A", "Of course!", "Bien sûr !"],
        ],
        questions: [
          ["Jusqu'à quelle heure est servi le petit-déjeuner ?", ["Dix heures", "Sept heures", "Neuf heures"]],
          ["Quand la piscine est-elle fermée ?", ["Le lundi", "Le dimanche", "Le soir"]],
        ],
      },
      lecture: {
        titre: "L'affiche de l'ascenseur",
        en: "Welcome to Hotel Bellevue! Breakfast: 7–10 am, ground floor. Gym: open 24 hours, first floor. Swimming pool: 8 am–9 pm, fifth floor (closed on Monday). Bar: 5 pm–midnight. Check out: before noon.",
        fr: "Bienvenue à l'Hôtel Bellevue ! Petit-déjeuner : 7 h–10 h, rez-de-chaussée. Salle de sport : ouverte 24 h sur 24, premier étage. Piscine : 8 h–21 h, cinquième étage (fermée le lundi). Bar : 17 h–minuit. Départ : avant midi.",
        questions: [
          ["Quand la salle de sport est-elle ouverte ?", ["Tout le temps", "Le matin seulement", "Jusqu'à minuit"]],
          ["À quelle heure faut-il libérer la chambre ?", ["Avant midi", "Avant dix heures", "Avant minuit"]],
        ],
      },
    },
    {
      id: "hotel-4", titre: "Il y a un problème", sousTitre: "It doesn't work",
      notions: [
        { texte: "Pour dire que quelque chose ne marche pas : <b>It doesn't work</b>. <b>Doesn't</b>, c'est le « ne… pas » pour <b>he, she, it</b> (on a vu don't pour I, you, we, they). Après doesn't, le verbe perd son -s : <b>it doesn't work</b>, jamais « it doesn't works ».", exemple: { en: "The TV doesn't work.", fr: "La télé ne marche pas." },
          exos: [
            { type: "qcm", consigne: "Complète : The shower ___ work.", choix: ["doesn't", "don't", "isn't"], bonne: 0, aide: "The shower = it → doesn't." },
            { type: "ecrire", consigne: "Écris en anglais", fr: "La lumière ne marche pas.", reponses: ["The light doesn't work", "The light does not work"], indice: "The light doesn't…" },
          ] },
        { texte: "Pour signaler un souci poliment : <b>Excuse me, there's a problem with…</b> (il y a un problème avec…). Et pour demander de l'aide : <b>Can you help me, please?</b>", exemple: { en: "There's a problem with my room.", fr: "Il y a un problème avec ma chambre." },
          exos: [
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Il y a un problème avec la douche.", mots: ["There's", "a", "problem", "with", "the", "shower."], intrus: ["of"] },
          ] },
      ],
      mots: `problem | problème | There's a problem with the heating. | Il y a un problème avec le chauffage.
broken | cassé | The window is broken. | La fenêtre est cassée.
dirty | sale | The towels are dirty. | Les serviettes sont sales.
clean | propre, nettoyer | Can you clean the room, please? | Vous pouvez nettoyer la chambre ?
smell | odeur, sentir | There's a strange smell. | Il y a une drôle d'odeur.
help | aider, aide | Can you help me? | Vous pouvez m'aider ?
fix | réparer | Can you fix it today? | Vous pouvez le réparer aujourd'hui ?
right away | tout de suite | I'll send someone right away. | J'envoie quelqu'un tout de suite.
manager | directeur, responsable | Can I speak to the manager? | Je peux parler au responsable ?
wrong | faux, qui ne va pas | What's wrong? | Qu'est-ce qui ne va pas ?
doesn't | ne… pas (il, elle) | The lift doesn't work. | L'ascenseur ne marche pas.
hot water | eau chaude | There isn't any hot water. | Il n'y a pas d'eau chaude.
strange | bizarre, étrange | That's strange! | C'est bizarre !
someone | quelqu'un | Someone is in my room! | Il y a quelqu'un dans ma chambre !
upset | contrarié | I'm a bit upset. | Je suis un peu contrarié.
sorry about that | désolé pour ça | Sorry about that! | Désolée pour ça !`,
      dialogue: {
        titre: "La douche froide", voix: { A: "manon", B: "sam" },
        lignes: [
          ["B", "Excuse me, there's a problem with my room.", "Excusez-moi, il y a un problème avec ma chambre."],
          ["A", "Oh, I'm sorry. What's wrong?", "Oh, je suis désolée. Qu'est-ce qui ne va pas ?"],
          ["B", "There isn't any hot water, and the light in the bathroom doesn't work.", "Il n'y a pas d'eau chaude, et la lumière de la salle de bains ne marche pas."],
          ["A", "Sorry about that! I'll send someone right away to fix it.", "Désolée ! J'envoie quelqu'un tout de suite pour réparer."],
        ],
        questions: [
          ["Quels sont les problèmes ?", ["Pas d'eau chaude et la lumière ne marche pas", "La fenêtre est cassée", "La chambre est sale"]],
          ["Que fait Kristen ?", ["Elle envoie quelqu'un tout de suite", "Elle change de chambre", "Elle appelle le directeur"]],
        ],
      },
    },
    {
      id: "hotel-5", titre: "Mes affaires", sousTitre: "my, your, his, her",
      notions: [
        { texte: "Pour dire à qui est quelque chose : <b>my</b> (mon, ma, mes), <b>your</b> (ton, votre), <b>his</b> (son, à lui), <b>her</b> (son, à elle), <b>our</b> (notre), <b>their</b> (leur). Grosse différence avec le français : on choisit selon <b>la personne qui possède</b>. « Son sac » à Tom = <b>his bag</b> ; « son sac » à Lucy = <b>her bag</b>.", exemple: { en: "This is Lucy. That's her suitcase.", fr: "Voici Lucy. C'est sa valise." },
          exos: [
            { type: "qcm", consigne: "Le passeport de Tom, c'est :", choix: ["his passport", "her passport", "its passport"], bonne: 0, aide: "Tom est un garçon : his." },
            { type: "qcm", consigne: "Le téléphone de Priya, c'est :", choix: ["her phone", "his phone", "she phone"], bonne: 0 },
            { type: "trou", consigne: "Complète (notre)", phrase: "This is ___ room.", fr: "C'est notre chambre.", reponses: ["our"] },
          ] },
        { texte: "Autre façon de dire à qui c'est : le nom + <b>'s</b>. <b>Tom's bag</b> = le sac de Tom. Et pour demander : <b>Whose bag is this?</b> (À qui est ce sac ?)", exemple: { en: "Is this Ben's phone?", fr: "C'est le téléphone de Ben ?" },
          exos: [
            { type: "ecrire", consigne: "Écris en anglais", fr: "la clé de Kristen", reponses: ["Kristen's key"], indice: "Kristen's…" },
          ] },
      ],
      mots: `my | mon, ma, mes | Where's my key? | Où est ma clé ?
your | ton, ta, votre | Is this your bag? | C'est ton sac ?
his | son, sa (à lui) | His room is next to mine. | Sa chambre est à côté de la mienne.
her | son, sa (à elle) | Her suitcase is red. | Sa valise est rouge.
our | notre, nos | Our room is very nice. | Notre chambre est très jolie.
their | leur, leurs | Their children are here. | Leurs enfants sont là.
whose | à qui | Whose umbrella is this? | À qui est ce parapluie ?
luggage | bagages | Can I leave my luggage here? | Je peux laisser mes bagages ici ?
suitcase | valise | My suitcase is very heavy. | Ma valise est très lourde.
phone | téléphone | I can't find my phone! | Je ne trouve pas mon téléphone !
lose | perdre | I always lose my keys. | Je perds toujours mes clés.
pocket | poche | My phone is in my pocket. | Mon téléphone est dans ma poche.
forget | oublier | Don't forget your passport! | N'oublie pas ton passeport !
heavy | lourd | This bag is heavy. | Ce sac est lourd.
mine | le mien, la mienne | No, it's not mine. | Non, ce n'est pas le mien.
children | enfants | We have two children. | Nous avons deux enfants.`,
      dialogue: {
        titre: "Le téléphone oublié", voix: { A: "manon", B: "tom" },
        lignes: [
          ["A", "Excuse me, is this your phone? It's at reception.", "Excusez-moi, c'est votre téléphone ? Il est à la réception."],
          ["B", "No, it's not mine. My phone is in my pocket.", "Non, ce n'est pas le mien. Mon téléphone est dans ma poche."],
          ["A", "Whose phone is it, then?", "À qui est ce téléphone, alors ?"],
          ["B", "Maybe it's Lucy's. Her room is next to my room.", "C'est peut-être celui de Lucy. Sa chambre est à côté de la mienne."],
        ],
        questions: [
          ["Le téléphone est-il à Tom ?", ["Non", "Oui", "On ne sait pas"]],
          ["À qui est peut-être le téléphone ?", ["À Lucy", "À Kristen", "Au directeur"]],
        ],
      },
    },
  ],
  mission: {
    titre: "Mission : une nuit à l'hôtel", lieu: "Réception de l'Hôtel Bellevue",
    lignes: [
      { qui: "guide", en: "Good evening! Welcome to Hotel Bellevue.", fr: "Bonsoir ! Bienvenue à l'Hôtel Bellevue." },
      { qui: "moi", choix: [
        { en: "Good evening. I have a reservation.", ok: true, reaction: "Wonderful. What's your name, please?" },
        { en: "Good morning. I'd like a hotel.", ok: false, reaction: "Erm… this is a hotel!", explication: "Il fait soir : good evening. Et tu as déjà réservé : I have a reservation." },
        { en: "I am reservation.", ok: false, reaction: "Sorry?", explication: "I am = je suis. Dis : I have a reservation (j'ai une réservation)." } ] },
      { qui: "moi", libre: { consigne: "Donne ton nom en anglais", modele: "^(my name is|i'm|i am|it's|it is)\\s+\\S+", exemple: "My name is Léa Martin.", reaction: "Thank you. A single room for two nights, is that right?" } },
      { qui: "moi", choix: [
        { en: "Yes, that's right.", ok: true, reaction: "Perfect. Can I see your passport, please?" },
        { en: "Yes, for two nights. From today until Friday.", ok: true, reaction: "Perfect. Can I see your passport, please?" },
        { en: "No, I'm a single room.", ok: false, reaction: "You're a room?", explication: "Pour confirmer, dis simplement : Yes, that's right." } ] },
      { qui: "moi", choix: [
        { en: "Here you are.", ok: true, reaction: "Thank you. Your room is on the third floor. The lift is on the left." },
        { en: "Here you go to the passport.", ok: false, reaction: "Erm… thanks?", explication: "Pour donner quelque chose : Here you are. C'est tout !" } ] },
      { qui: "guide", en: "Breakfast is served from seven to ten. Do you have any questions?", fr: "Le petit-déjeuner est servi de sept à dix heures. Vous avez des questions ?" },
      { qui: "moi", choix: [
        { en: "Yes. What's the wifi password?", ok: true, reaction: "It's on your key card. Enjoy your stay!" },
        { en: "Yes. Is there a swimming pool?", ok: true, reaction: "Yes, on the fifth floor. Enjoy your stay!" },
        { en: "Yes, I'm a question.", ok: false, reaction: "Ha! You are?", explication: "Pose une vraie question : What's the wifi password? ou Is there a swimming pool?" } ] },
      { qui: "moi", choix: [
        { en: "Thank you. Good night!", ok: true, reaction: "Good night!" },
        { en: "Good afternoon!", ok: false, reaction: "It's the evening!", explication: "Le soir, avant d'aller dormir : Good night!" } ] },
    ],
  },
});

// ───────────────────────────── 7. LE RESTAURANT ─────────────────────────────
// La scène « Escapade — au restaurant » de la maquette, avec du vrai contenu.
window.QUARTIERS_A1.push({
  id: "restaurant", nom: "The Little Kettle", situation: "La carte, commander, l'addition", niveau: "A1",
  guide: "emilie", dessin: "restaurant", couleur: "#d35400",
  lecons: [
    {
      id: "resto-1", titre: "La carte", sousTitre: "Could I have…?",
      notions: [
        { texte: "Tu connais <b>Can I have…?</b> Au restaurant, on entend aussi <b>Could I have…?</b> : c'est encore un peu plus poli, comme passer de « je peux avoir » à « pourrais-je avoir ». Les deux sont parfaits, could est juste plus doux.", exemple: { en: "Could I have the menu, please?", fr: "Pourrais-je avoir la carte, s'il vous plaît ?" },
          exos: [
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Pourrais-je avoir la soupe, s'il vous plaît ?", mots: ["Could", "I", "have", "the", "soup,", "please?"], intrus: ["a"] },
            { type: "qcm", consigne: "La façon la plus polie de commander :", choix: ["Could I have the fish, please?", "I want the fish.", "Fish!"], bonne: 0 },
          ] },
        { texte: "Un repas anglais se passe en trois temps : <b>starter</b> (entrée — attention, « entrée » en anglais américain veut dire plat principal !), <b>main course</b> (plat principal), <b>dessert</b>. Et pour proposer un choix : <b>or</b> (ou) : <b>Fish or chicken?</b>", exemple: { en: "Soup or salad for your starter?", fr: "Soupe ou salade en entrée ?" },
          exos: [
            { type: "qcm", consigne: "« Main course », c'est :", choix: ["le plat principal", "l'entrée", "le dessert"], bonne: 0 },
          ] },
      ],
      mots: `menu | carte, menu | Could I see the menu? | Je peux voir la carte ?
starter | entrée | Soup for a starter. | Une soupe en entrée.
main course | plat principal | Fish for my main course. | Du poisson en plat principal.
dessert | dessert | What's for dessert? | Qu'est-ce qu'il y a comme dessert ?
soup | soupe | The soup of the day is tomato. | La soupe du jour est à la tomate.
salad | salade (plat) | A green salad, please. | Une salade verte, s'il vous plaît.
steak | steak | A steak with chips. | Un steak avec des frites.
chips | frites | Fish and chips, please. | Un fish and chips, s'il vous plaît.
burger | burger | A burger without onions. | Un burger sans oignons.
vegetarian | végétarien | Do you have a vegetarian dish? | Vous avez un plat végétarien ?
dish | plat | It's a typical English dish. | C'est un plat typiquement anglais.
sauce | sauce | Can I have the sauce on the side? | Je peux avoir la sauce à part ?
spicy | épicé | Is it spicy? | C'est épicé ?
sweet | sucré | I love sweet desserts. | J'adore les desserts sucrés.
ice cream | glace | Vanilla ice cream, please. | Une glace à la vanille, s'il vous plaît.
or | ou | Tea or coffee? | Thé ou café ?
could | pourrais (poli) | Could I have some water? | Pourrais-je avoir de l'eau ?`,
      dialogue: {
        titre: "Que choisir ?", voix: { A: "emilie", B: "jack" },
        lignes: [
          ["B", "Could I see the menu, please?", "Je pourrais voir la carte, s'il vous plaît ?"],
          ["A", "Here you are. The soup of the day is carrot soup.", "Voilà. La soupe du jour, c'est la soupe de carottes."],
          ["B", "Is the chicken curry spicy?", "Le curry de poulet est épicé ?"],
          ["A", "Yes, very spicy! The fish and chips is very popular.", "Oui, très épicé ! Le fish and chips a beaucoup de succès."],
          ["B", "OK, the carrot soup for a starter, and fish and chips for my main course.", "D'accord, la soupe de carottes en entrée, et un fish and chips en plat principal."],
        ],
        questions: [
          ["Quelle est la soupe du jour ?", ["Soupe de carottes", "Soupe de tomates", "Soupe d'oignons"]],
          ["Que prend Jack en plat principal ?", ["Fish and chips", "Le curry de poulet", "Un steak"]],
        ],
      },
      lecture: {
        titre: "La carte du Little Kettle",
        en: "THE LITTLE KETTLE. Starters: soup of the day £5, green salad £4. Main courses: fish and chips £12, steak and chips £16, vegetable curry (vegetarian, spicy) £11. Desserts: apple pie £6, ice cream £4.",
        fr: "THE LITTLE KETTLE. Entrées : soupe du jour 5 £, salade verte 4 £. Plats : fish and chips 12 £, steak frites 16 £, curry de légumes (végétarien, épicé) 11 £. Desserts : tarte aux pommes 6 £, glace 4 £.",
        questions: [
          ["Quel plat est végétarien ?", ["Le curry de légumes", "Le fish and chips", "Le steak frites"]],
          ["Combien coûte le steak frites ?", ["16 £", "12 £", "6 £"]],
        ],
      },
    },
    {
      id: "resto-2", titre: "Commander", sousTitre: "Would you like…? I'll have…",
      notions: [
        { texte: "Le serveur te demande : <b>Would you like…?</b> (Voulez-vous… ? / Désirez-vous… ?). C'est la façon polie de proposer. Et toi, pour commander au moment même, tu peux dire <b>I'll have…</b> (je vais prendre…). <b>I'll</b> = I will.", exemple: { en: "Would you like a drink? — Yes, I'll have a lemonade.", fr: "Vous voulez une boisson ? — Oui, je vais prendre une limonade." },
          exos: [
            { type: "qcm", consigne: "Le serveur dit « Would you like a dessert? ». Il te :", choix: ["propose un dessert", "demande si tu as aimé le dessert", "dit qu'il n'y a pas de dessert"], bonne: 0 },
            { type: "ecrire", consigne: "Écris en anglais", fr: "Je vais prendre le poulet.", reponses: ["I'll have the chicken", "I will have the chicken"], indice: "I'll have…" },
          ] },
        { texte: "L'eau, version anglaise : <b>still water</b> = eau plate (still = « immobile »), <b>sparkling water</b> = eau gazeuse (« qui pétille »). Et une carafe d'eau du robinet, gratuite : <b>a jug of tap water</b>.", exemple: { en: "A bottle of sparkling water, please.", fr: "Une bouteille d'eau gazeuse, s'il vous plaît." },
          exos: [
            { type: "qcm", consigne: "Tu veux de l'eau plate. Tu dis :", choix: ["Still water, please.", "Sparkling water, please.", "Stop water, please."], bonne: 0 },
          ] },
      ],
      mots: `order | commander, commande | Are you ready to order? | Vous êtes prêts à commander ?
waiter | serveur | The waiter is very nice. | Le serveur est très sympa.
waitress | serveuse | Excuse me, waitress! | Excusez-moi, mademoiselle !
table | table | A table for two, please. | Une table pour deux, s'il vous plaît.
ready | prêt | I'm not ready yet. | Je ne suis pas encore prêt.
would you like | voulez-vous, désirez-vous | Would you like some bread? | Voulez-vous du pain ?
I'll have | je vais prendre | I'll have the soup. | Je vais prendre la soupe.
drink | boisson, boire | What would you like to drink? | Que voulez-vous boire ?
still water | eau plate | A glass of still water. | Un verre d'eau plate.
sparkling water | eau gazeuse | Sparkling water, please. | De l'eau gazeuse, s'il vous plaît.
tap water | eau du robinet | A jug of tap water. | Une carafe d'eau du robinet.
jug | carafe, pichet | A jug of water, please. | Une carafe d'eau, s'il vous plaît.
wine | vin | A glass of red wine. | Un verre de vin rouge.
beer | bière | A beer, please. | Une bière, s'il vous plaît.
lemonade | limonade | A lemonade with ice. | Une limonade avec des glaçons.
ice | glace, glaçons | No ice, thanks. | Sans glaçons, merci.
the same | la même chose | The same for me, please. | La même chose pour moi, s'il vous plaît.
for me | pour moi | Chicken for me. | Du poulet pour moi.`,
      dialogue: {
        titre: "Une table pour deux", voix: { A: "emilie", B: "lucy", C: "tom" },
        lignes: [
          ["A", "Hi! Are you ready to order?", "Bonjour ! Vous êtes prêts à commander ?"],
          ["B", "Yes. I'll have the vegetable curry, please.", "Oui. Je vais prendre le curry de légumes, s'il vous plaît."],
          ["C", "The same for me.", "La même chose pour moi."],
          ["A", "Two curries. Would you like something to drink?", "Deux curries. Vous voulez quelque chose à boire ?"],
          ["B", "A jug of tap water, please.", "Une carafe d'eau du robinet, s'il vous plaît."],
          ["C", "And a lemonade for me. No ice, thanks.", "Et une limonade pour moi. Sans glaçons, merci."],
        ],
        questions: [
          ["Que commandent Lucy et Tom ?", ["Deux curries de légumes", "Un curry et un poisson", "Deux soupes"]],
          ["Que boit Tom ?", ["Une limonade sans glaçons", "De l'eau du robinet", "Une bière"]],
        ],
      },
    },
    {
      id: "resto-3", titre: "C'est délicieux !", sousTitre: "I'm hungry, really, a bit",
      notions: [
        { texte: "Piège classique ! En français on <b>a</b> faim, mais en anglais on <b>est</b> faim : <b>I'm hungry</b>. Pareil pour la soif : <b>I'm thirsty</b>. Et quand on n'a plus faim du tout : <b>I'm full</b> (je suis plein, rassasié).", exemple: { en: "I'm really hungry!", fr: "J'ai vraiment faim !" },
          exos: [
            { type: "qcm", consigne: "Comment dit-on « J'ai soif » ?", choix: ["I'm thirsty.", "I have thirsty.", "I have thirst."], bonne: 0, aide: "Avec la faim et la soif, on utilise to be." },
            { type: "ecrire", consigne: "Écris en anglais", fr: "J'ai faim.", reponses: ["I'm hungry", "I am hungry"], indice: "I'm…" },
          ] },
        { texte: "Pour nuancer un adjectif : <b>a bit</b> (un peu), <b>quite</b> (assez), <b>very</b> / <b>really</b> (très, vraiment). Ils se placent juste avant l'adjectif : <b>It's a bit salty</b> (c'est un peu salé). Un « thermomètre » du goût !", exemple: { en: "The soup is a bit cold, but the fish is really good.", fr: "La soupe est un peu froide, mais le poisson est vraiment bon." },
          exos: [
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "C'est un peu épicé.", mots: ["It's", "a", "bit", "spicy."], intrus: ["little"] },
          ] },
      ],
      mots: `delicious | délicieux | This cake is delicious! | Ce gâteau est délicieux !
tasty | savoureux, bon | The soup is very tasty. | La soupe est très bonne.
bad | mauvais | It's not bad! | Pas mal !
salty | salé | The chips are a bit salty. | Les frites sont un peu salées.
hungry | qui a faim | I'm so hungry! | J'ai tellement faim !
thirsty | qui a soif | Are you thirsty? | Tu as soif ?
full | rassasié, plein | No dessert, thanks, I'm full. | Pas de dessert, merci, je n'ai plus faim.
favourite | préféré | Fish and chips is my favourite dish. | Le fish and chips, c'est mon plat préféré.
prefer | préférer | I prefer tea. | Je préfère le thé.
enjoy | apprécier, savourer | Enjoy your meal! | Bon appétit !
meal | repas | It was a lovely meal. | C'était un très bon repas.
taste | goûter, goût | Do you want to taste it? | Tu veux goûter ?
really | vraiment | It's really good. | C'est vraiment bon.
quite | assez | The steak is quite big. | Le steak est assez gros.
a bit | un peu | It's a bit cold. | C'est un peu froid.
amazing | incroyable, génial | This dessert is amazing! | Ce dessert est génial !
terrible | horrible | The coffee is terrible! | Le café est horrible !
so | tellement, si | I'm so full! | Je n'en peux plus !`,
      dialogue: {
        titre: "Alors, c'est bon ?", voix: { A: "emilie", B: "priya" },
        lignes: [
          ["A", "Is everything OK? Do you like the fish?", "Tout va bien ? Le poisson vous plaît ?"],
          ["B", "Yes, it's really delicious! But the chips are a bit salty.", "Oui, il est vraiment délicieux ! Mais les frites sont un peu salées."],
          ["A", "Oh, sorry about that! Would you like a dessert?", "Oh, désolée ! Vous voulez un dessert ?"],
          ["B", "No, thank you. I'm full! But I'm thirsty. Could I have some water?", "Non merci. Je n'ai plus faim ! Mais j'ai soif. Je pourrais avoir de l'eau ?"],
        ],
        questions: [
          ["Qu'est-ce qui est un peu salé ?", ["Les frites", "Le poisson", "La soupe"]],
          ["Pourquoi Priya ne prend pas de dessert ?", ["Elle n'a plus faim", "C'est trop cher", "Elle n'aime pas les desserts"]],
        ],
      },
    },
    {
      id: "resto-4", titre: "L'addition", sousTitre: "Can we have the bill?",
      notions: [
        { texte: "Quand on est plusieurs, <b>I</b> devient <b>we</b> (nous) : <b>Can we have the bill, please?</b> (On peut avoir l'addition ?). Et après un verbe ou un petit mot comme for, with, <b>we</b> devient <b>us</b> : <b>a table for us</b>, <b>come with us</b>.", exemple: { en: "Can we have the bill, please?", fr: "On peut avoir l'addition, s'il vous plaît ?" },
          exos: [
            { type: "qcm", consigne: "Complète : Can you help ___?", choix: ["us", "we", "our"], bonne: 0, aide: "Après un verbe : us." },
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "On peut avoir l'addition, s'il vous plaît ?", mots: ["Can", "we", "have", "the", "bill,", "please?"], intrus: ["us"] },
          ] },
        { texte: "Anglais britannique ou américain ? Au restaurant, quelques mots changent : l'addition se dit <b>the bill</b> au Royaume-Uni et <b>the check</b> aux États-Unis. Les frites : <b>chips</b> (UK) et <b>fries</b> (US). Dans les séries américaines, tu entendras check et fries !", exemple: { en: "Can I get the check? (US)", fr: "Je peux avoir l'addition ? (américain)" },
          exos: [
            { type: "qcm", consigne: "Un Américain dit « fries ». Il parle de :", choix: ["frites", "fraises", "amis"], bonne: 0 },
          ] },
      ],
      mots: `bill | addition (UK), facture | The bill, please. | L'addition, s'il vous plaît.
check | addition (US) | Can I get the check? | Je peux avoir l'addition ?
fries | frites (US) | A burger and fries. | Un burger frites.
tip | pourboire | Is the tip included? | Le pourboire est compris ?
service | service | Service is not included. | Le service n'est pas compris.
included | compris, inclus | Is service included? | Le service est compris ?
together | ensemble | We'd like to pay together. | Nous voudrions payer ensemble.
separately | séparément | Can we pay separately? | On peut payer séparément ?
split | partager, diviser | Let's split the bill. | Partageons l'addition.
each | chacun | It's twenty pounds each. | Ça fait vingt livres chacun.
keep | garder | Keep the change! | Gardez la monnaie !
everything | tout | Everything was perfect. | Tout était parfait.
price | prix | What's the price? | Quel est le prix ?
extra | supplémentaire, en plus | The sauce is extra. | La sauce est en supplément.
mistake | erreur | I think there's a mistake. | Je crois qu'il y a une erreur.
us | nous (complément) | A table for us, please. | Une table pour nous, s'il vous plaît.
was | était | It was delicious. | C'était délicieux.`,
      dialogue: {
        titre: "On partage ?", voix: { A: "emilie", B: "ben", C: "lucy" },
        lignes: [
          ["B", "Excuse me, can we have the bill, please?", "Excusez-moi, on peut avoir l'addition, s'il vous plaît ?"],
          ["A", "Of course. Here you are. That's forty pounds.", "Bien sûr. Voilà. Ça fait quarante livres."],
          ["C", "Is service included?", "Le service est compris ?"],
          ["A", "Yes, it is.", "Oui."],
          ["B", "Let's split the bill. Twenty pounds each.", "Partageons l'addition. Vingt livres chacun."],
          ["C", "OK! Everything was delicious, thank you!", "D'accord ! Tout était délicieux, merci !"],
        ],
        questions: [
          ["Combien coûte le repas en tout ?", ["40 £", "20 £", "14 £"]],
          ["Comment paient-ils ?", ["Ils partagent : 20 £ chacun", "Ben paie tout", "Lucy paie tout"]],
        ],
      },
    },
    {
      id: "resto-5", titre: "Réserver une table", sousTitre: "l'alphabet, for four people",
      notions: [
        { texte: "Au téléphone, on te demande souvent d'épeler ton nom : <b>Can you spell that?</b> Les lettres anglaises piègent les Français : <b>A</b> se dit « éï », <b>E</b> se dit « i », <b>I</b> se dit « aï », <b>J</b> se dit « djéï », <b>G</b> se dit « dji », <b>R</b> se dit « ar », <b>Y</b> se dit « waï ». Écoute bien !", exemple: { en: "M-A-R-T-I-N", fr: "Martin, épelé en anglais" },
          exos: [
            { type: "ecoute", en: "E", muet: { consigne: "Quelle lettre se prononce comme ça ?", texte: "« i »" }, consigne: "Quelle lettre entends-tu ?", choix: ["E", "I", "A"], bonne: 0, aide: "En anglais, E se prononce « i »." },
            { type: "ecoute", en: "I", muet: { consigne: "Quelle lettre se prononce comme ça ?", texte: "« aï »" }, consigne: "Quelle lettre entends-tu ?", choix: ["I", "E", "Y"], bonne: 0, aide: "En anglais, I se prononce « aï »." },
            { type: "ecoute", en: "J", muet: { consigne: "Quelle lettre se prononce comme ça ?", texte: "« djéï »" }, consigne: "Quelle lettre entends-tu ?", choix: ["J", "G", "Y"], bonne: 0, aide: "J = « djéï », G = « dji »." },
          ] },
        { texte: "Pour réserver : <b>a table for four people</b> (pour quatre personnes), <b>at eight o'clock</b> (à huit heures), <b>this evening</b> (ce soir). Le restaurant peut répondre <b>Sorry, we're fully booked</b> (désolé, c'est complet).", exemple: { en: "A table for two at eight, please.", fr: "Une table pour deux à huit heures, s'il vous plaît." },
          exos: [
            { type: "ecrire", consigne: "Écris en anglais", fr: "une table pour trois personnes", reponses: ["a table for three people", "a table for three"], indice: "a table for…" },
          ] },
      ],
      mots: `spell | épeler | Can you spell your name? | Vous pouvez épeler votre nom ?
letter | lettre | The first letter is M. | La première lettre est M.
person | personne | A table for one person. | Une table pour une personne.
this evening | ce soir | Are you open this evening? | Vous êtes ouverts ce soir ?
call | appeler | I'll call the restaurant. | Je vais appeler le restaurant.
speak | parler | Can I speak to Émilie? | Je peux parler à Émilie ?
phone number | numéro de téléphone | What's your phone number? | Quel est votre numéro de téléphone ?
outside | dehors | Can we sit outside? | On peut s'asseoir dehors ?
inside | dedans, à l'intérieur | It's cold, let's eat inside. | Il fait froid, mangeons à l'intérieur.
terrace | terrasse | A table on the terrace. | Une table en terrasse.
birthday | anniversaire | It's my birthday today! | C'est mon anniversaire aujourd'hui !
special | spécial | A special cake for the birthday. | Un gâteau spécial pour l'anniversaire.
fully booked | complet | Sorry, we're fully booked. | Désolé, nous sommes complets.
see you | à plus tard | See you at eight! | À huit heures !
sit | s'asseoir | Please sit here. | Asseyez-vous ici, je vous prie.
name | nom | What name, please? | À quel nom ?
o'clock | heure(s) pile | At eight o'clock. | À huit heures.`,
      dialogue: {
        titre: "Allô, The Little Kettle ?", voix: { A: "emilie", B: "sam" },
        lignes: [
          ["A", "The Little Kettle, hello!", "The Little Kettle, bonjour !"],
          ["B", "Hi! I'd like to book a table for four people this evening.", "Bonjour ! Je voudrais réserver une table pour quatre personnes ce soir."],
          ["A", "At what time?", "À quelle heure ?"],
          ["B", "At eight o'clock. Can we sit outside, on the terrace?", "À huit heures. On peut s'asseoir dehors, en terrasse ?"],
          ["A", "Yes, no problem. What name, please?", "Oui, pas de problème. À quel nom ?"],
          ["B", "Reed. R-E-E-D.", "Reed. R-E-E-D."],
          ["A", "Thank you, Mr Reed. See you at eight!", "Merci, monsieur Reed. À huit heures !"],
        ],
        questions: [
          ["Pour combien de personnes ?", ["Quatre", "Deux", "Huit"]],
          ["Où vont-ils s'asseoir ?", ["En terrasse", "À l'intérieur", "Au bar"]],
        ],
      },
    },
  ],
  mission: {
    titre: "Mission : dîner au Little Kettle", lieu: "Soho · The Little Kettle", role: "fait le service du soir au Little Kettle",
    lignes: [
      { qui: "guide", en: "Hi there! Table for one?", fr: "Bonsoir ! Une table pour une personne ?" },
      { qui: "moi", choix: [
        { en: "Yes, please.", ok: true, reaction: "Lovely. Follow me!" },
        { en: "Yes, I'm one.", ok: false, reaction: "Erm… OK!", explication: "Pas besoin de « I'm » : réponds simplement Yes, please." } ] },
      { qui: "guide", en: "Lovely. So, what can I get you?", fr: "Parfait. Alors, je vous sers quoi ?" },
      { qui: "moi", choix: [
        { en: "Could I have the fish and chips, please?", ok: true, reaction: "Great choice! Anything to drink?", explication: "Parfait : « Could I have… please? » est la formule polie idéale." },
        { en: "I want fish.", ok: false, reaction: "Erm… the fish and chips, then?", explication: "Compris, mais un peu sec. Essaie « Could I have…, please? »" },
        { en: "I am a fish.", ok: false, reaction: "Ha! I hope not, love.", explication: "Oups : « I am » veut dire « je suis ». Émilie a bien ri !" } ] },
      { qui: "moi", choix: [
        { en: "A glass of sparkling water, please.", ok: true, reaction: "Coming right up!" },
        { en: "A jug of tap water, please.", ok: true, reaction: "Of course, it's free!" },
        { en: "I'm thirsty water.", ok: false, reaction: "Sorry?", explication: "Pour commander une boisson : A glass of water, please." } ] },
      { qui: "guide", en: "Here you are. Enjoy your meal! … Is everything OK?", fr: "Voilà. Bon appétit ! … Tout va bien ?" },
      { qui: "moi", libre: { consigne: "Dis ce que tu penses du plat (delicious, tasty, really good…)", modele: "(delicious|tasty|good|great|amazing|lovely|perfect|nice)", exemple: "It's really delicious!", reaction: "Oh, thank you! Would you like a dessert?" } },
      { qui: "moi", choix: [
        { en: "No, thank you. I'm full! Can I have the bill, please?", ok: true, reaction: "Of course! That's fourteen pounds." },
        { en: "Yes, an ice cream, please. And then the bill.", ok: true, reaction: "Lovely! That's eighteen pounds in total." },
        { en: "I have full.", ok: false, reaction: "You have… what?", explication: "Rassasié se dit avec to be : I'm full. Et pour payer : Can I have the bill, please?" } ] },
      { qui: "moi", choix: [
        { en: "Here you are. Keep the change!", ok: true, reaction: "Oh, thank you! See you soon!" },
        { en: "Is service included?", ok: true, reaction: "Yes, it is. Thank you, see you soon!" },
        { en: "Split the bill each.", ok: false, reaction: "Erm… you're alone!", explication: "Tu dînes seul : pas besoin de partager l'addition ! Dis simplement : Here you are." } ] },
    ],
  },
});

// ───────────────────────────── 8. LA MÉTÉO ─────────────────────────────
window.QUARTIERS_A1.push({
  id: "meteo", nom: "Le Kiosque du Parc", situation: "La météo, les saisons, papoter", niveau: "A1",
  guide: "kira", dessin: "meteo", couleur: "#0097b2",
  lecons: [
    {
      id: "meteo-1", titre: "Le temps qu'il fait", sousTitre: "It's sunny, It's raining",
      notions: [
        { texte: "Pour la météo, on commence par <b>It's</b> : <b>It's sunny</b> (il fait soleil), <b>It's cold</b> (il fait froid), <b>It's windy</b> (il y a du vent). Astuce : beaucoup d'adjectifs météo, c'est le nom + <b>-y</b> : sun → sunny, cloud → cloudy, wind → windy, rain → rainy.", exemple: { en: "It's cloudy and windy today.", fr: "Il fait nuageux et il y a du vent aujourd'hui." },
          exos: [
            { type: "qcm", consigne: "fog (brouillard) → il y a du brouillard :", choix: ["It's foggy.", "It's fog.", "It's fogs."], bonne: 0, aide: "Nom + y : fog → foggy (on double le g)." },
            { type: "ecrire", consigne: "Écris en anglais", fr: "Il fait chaud.", reponses: ["It's hot", "It is hot", "It's warm"], indice: "It's…" },
          ] },
        { texte: "Pour ce qui se passe <b>en ce moment</b>, l'anglais utilise <b>be + verbe-ing</b> : <b>It's raining</b> (il pleut, là, maintenant), <b>It's snowing</b> (il neige). La question passe-partout : <b>What's the weather like?</b> (Quel temps fait-il ?)", exemple: { en: "Take an umbrella, it's raining!", fr: "Prends un parapluie, il pleut !" },
          exos: [
            { type: "trou", consigne: "Complète (il neige en ce moment)", phrase: "Look! It's ___.", fr: "Regarde ! Il neige.", reponses: ["snowing"] },
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Quel temps fait-il ?", mots: ["What's", "the", "weather", "like?"], intrus: ["how"] },
          ] },
      ],
      mots: `weather | temps, météo | What's the weather like? | Quel temps fait-il ?
sun | soleil | The sun is hot today. | Le soleil tape aujourd'hui.
sunny | ensoleillé | It's sunny in London! | Il fait soleil à Londres !
rain | pluie, pleuvoir | It's raining again. | Il pleut encore.
rainy | pluvieux | A rainy day. | Une journée pluvieuse.
cloud | nuage | There isn't a cloud in the sky. | Il n'y a pas un nuage dans le ciel.
cloudy | nuageux | It's cloudy this morning. | C'est nuageux ce matin.
wind | vent | The wind is very strong. | Le vent est très fort.
windy | venteux | It's windy on the bridge. | Il y a du vent sur le pont.
snow | neige, neiger | Look, it's snowing! | Regarde, il neige !
fog | brouillard | There's fog on the river. | Il y a du brouillard sur la rivière.
storm | orage, tempête | A big storm tonight. | Un gros orage ce soir.
warm | doux, chaud | It's warm today. | Il fait doux aujourd'hui.
cool | frais | It's cool in the evening. | Il fait frais le soir.
grey | gris | A grey sky. | Un ciel gris.
sky | ciel | The sky is blue. | Le ciel est bleu.
strong | fort | The wind is very strong today. | Le vent est très fort aujourd'hui.`,
      dialogue: {
        titre: "Au téléphone avec Jack", voix: { A: "kira", B: "jack" },
        lignes: [
          ["A", "Hi Jack! What's the weather like in Sydney?", "Salut Jack ! Quel temps fait-il à Sydney ?"],
          ["B", "It's hot and sunny! Thirty degrees. And in London?", "Il fait chaud et il y a du soleil ! Trente degrés. Et à Londres ?"],
          ["A", "It's grey and cloudy. And now it's raining!", "C'est gris et nuageux. Et maintenant il pleut !"],
          ["B", "Typical London weather!", "Typique de la météo londonienne !"],
        ],
        questions: [
          ["Quel temps fait-il à Sydney ?", ["Chaud et ensoleillé", "Gris et pluvieux", "Froid et venteux"]],
          ["Et à Londres, en ce moment ?", ["Il pleut", "Il neige", "Il fait soleil"]],
        ],
      },
    },
    {
      id: "meteo-2", titre: "Saisons et mois", sousTitre: "in summer, in May",
      notions: [
        { texte: "Comme les jours, les mois prennent <b>toujours une majuscule</b> en anglais : January, February… Et devant un mois ou une saison, on met <b>in</b> : <b>in May</b> (en mai), <b>in winter</b> (en hiver). Rappel du zoom : in = la grande boîte.", exemple: { en: "My birthday is in July.", fr: "Mon anniversaire est en juillet." },
          exos: [
            { type: "trou", consigne: "Complète", phrase: "It snows ___ winter.", fr: "Il neige en hiver.", reponses: ["in"] },
            { type: "qcm", consigne: "Quel mois vient après June ?", choix: ["July", "August", "May"], bonne: 0 },
          ] },
        { texte: "L'automne a deux noms : <b>autumn</b> au Royaume-Uni et <b>fall</b> aux États-Unis (parce que les feuilles tombent : to fall = tomber). Malin, non ?", exemple: { en: "I love autumn. Americans say fall.", fr: "J'adore l'automne. Les Américains disent fall." },
          exos: [
            { type: "qcm", consigne: "Une Américaine parle de « fall ». C'est :", choix: ["l'automne", "l'hiver", "une chute de neige"], bonne: 0 },
          ] },
      ],
      mots: `spring | printemps | Flowers come in spring. | Les fleurs arrivent au printemps.
summer | été | It's hot in summer. | Il fait chaud en été.
autumn | automne (UK) | The trees are red in autumn. | Les arbres sont rouges en automne.
fall | automne (US) | I love New York in the fall. | J'adore New York en automne.
winter | hiver | It snows in winter. | Il neige en hiver.
season | saison | Summer is my favourite season. | L'été, c'est ma saison préférée.
month | mois | There are twelve months in a year. | Il y a douze mois dans une année.
year | année, an | Happy New Year! | Bonne année !
January | janvier | It's cold in January. | Il fait froid en janvier.
February | février | February is short. | Février est court.
March | mars | Spring starts in March. | Le printemps commence en mars.
April | avril | It rains a lot in April. | Il pleut beaucoup en avril.
May | mai | My birthday is in May. | Mon anniversaire est en mai.
June | juin | Summer starts in June. | L'été commence en juin.
July | juillet | We go to the beach in July. | Nous allons à la plage en juillet.
August | août | August is very hot. | Août est très chaud.
September | septembre | School starts in September. | L'école commence en septembre.
October | octobre | Halloween is in October. | Halloween est en octobre.
November | novembre | November is grey and rainy. | Novembre est gris et pluvieux.
December | décembre | Christmas is in December. | Noël est en décembre.`,
      dialogue: {
        titre: "Ta saison préférée ?", voix: { A: "kira", B: "priya" },
        lignes: [
          ["A", "What's your favourite season, Priya?", "Quelle est ta saison préférée, Priya ?"],
          ["B", "Summer! My birthday is in August. And you?", "L'été ! Mon anniversaire est en août. Et toi ?"],
          ["A", "I love autumn. The trees are red and orange in October.", "J'adore l'automne. Les arbres sont rouges et orange en octobre."],
          ["B", "But it's cold and rainy!", "Mais il fait froid et il pleut !"],
          ["A", "I don't mind. I love the rain!", "Ça m'est égal. J'adore la pluie !"],
        ],
        questions: [
          ["Quand est l'anniversaire de Priya ?", ["En août", "En octobre", "En avril"]],
          ["Quelle saison préfère Kira ?", ["L'automne", "L'été", "L'hiver"]],
        ],
      },
    },
    {
      id: "meteo-3", titre: "La météo de demain", sousTitre: "It will rain, degrees",
      notions: [
        { texte: "Pour parler du futur, le plus simple : <b>will</b> + verbe. <b>It will rain tomorrow</b> (il pleuvra demain). Comme can, <b>will</b> ne change jamais : I will, she will, it will. On le raccourcit souvent en <b>'ll</b> : <b>it'll be sunny</b>. Le contraire : <b>won't</b> (= will not).", exemple: { en: "It will be sunny tomorrow, but it won't be hot.", fr: "Il fera beau demain, mais il ne fera pas chaud." },
          exos: [
            { type: "qcm", consigne: "Comment dit-on « Il neigera demain » ?", choix: ["It will snow tomorrow.", "It wills snow tomorrow.", "It will snows tomorrow."], bonne: 0, aide: "Will + verbe tout simple, sans -s." },
            { type: "ecrire", consigne: "Écris en anglais", fr: "Il ne pleuvra pas.", reponses: ["It won't rain", "It will not rain"], indice: "It won't…" },
          ] },
        { texte: "Les températures : <b>degrees</b> (degrés). <b>It's ten degrees</b> = il fait dix degrés. En dessous de zéro : <b>minus five</b> (moins cinq). Attention, les Américains utilisent les degrés Fahrenheit : 70 °F, c'est environ 21 °C, pas la canicule !", exemple: { en: "It's minus two this morning!", fr: "Il fait moins deux ce matin !" },
          exos: [
            { type: "ecoute", en: "It will be twenty degrees tomorrow.", consigne: "Écoute la météo. Quelle température demain ?", choix: ["20 °C", "12 °C", "2 °C"], bonne: 0 },
          ] },
      ],
      mots: `forecast | prévisions météo | What's the forecast for tomorrow? | Quelles sont les prévisions pour demain ?
degree | degré | It's fifteen degrees. | Il fait quinze degrés.
temperature | température | The temperature is low. | La température est basse.
minus | moins | Minus three tonight! | Moins trois cette nuit !
tonight | ce soir, cette nuit | It will rain tonight. | Il pleuvra cette nuit.
later | plus tard | It will be sunny later. | Il fera beau plus tard.
will | (futur) | It will be cold. | Il fera froid.
won't | ne… pas (futur) | It won't snow. | Il ne neigera pas.
umbrella | parapluie | Don't forget your umbrella! | N'oublie pas ton parapluie !
sunglasses | lunettes de soleil | Take your sunglasses. | Prends tes lunettes de soleil.
shorts | short | It's hot: wear shorts! | Il fait chaud : mets un short !
wet | mouillé | My shoes are wet. | Mes chaussures sont mouillées.
dry | sec | It will be dry tomorrow. | Il fera sec demain.
freezing | glacial | It's freezing outside! | Il fait un froid glacial dehors !
high | haut, élevé | Highs of twenty-five degrees. | Jusqu'à vingt-cinq degrés.
low | bas | Lows of minus two. | Des minimales de moins deux.
wear | porter (un vêtement) | Wear a warm coat. | Porte un manteau chaud.`,
      dialogue: {
        titre: "Le bulletin météo", voix: { A: "kira", B: "tom" },
        lignes: [
          ["A", "And now, the weather. Tonight, it will be freezing: minus three degrees.", "Et maintenant, la météo. Cette nuit, il fera glacial : moins trois degrés."],
          ["A", "Tomorrow morning, it will be foggy. But later, it'll be sunny and dry.", "Demain matin, il y aura du brouillard. Mais plus tard, il fera beau et sec."],
          ["B", "Great! No umbrella tomorrow!", "Super ! Pas de parapluie demain !"],
          ["A", "Highs of eight degrees. Wear a warm coat!", "Jusqu'à huit degrés. Mettez un manteau chaud !"],
        ],
        questions: [
          ["Quelle température cette nuit ?", ["Moins trois", "Plus trois", "Huit degrés"]],
          ["Quel temps demain après-midi ?", ["Ensoleillé et sec", "Du brouillard", "De la pluie"]],
        ],
      },
      lecture: {
        titre: "La météo du week-end",
        en: "Weekend forecast for London. Saturday: rainy in the morning, cloudy in the afternoon, 12 degrees. Take an umbrella! Sunday: sunny and dry, but windy. Highs of 15 degrees. A perfect day for a walk in the park.",
        fr: "Prévisions du week-end pour Londres. Samedi : pluvieux le matin, nuageux l'après-midi, 12 degrés. Prenez un parapluie ! Dimanche : ensoleillé et sec, mais venteux. Jusqu'à 15 degrés. Une journée parfaite pour se promener au parc.",
        questions: [
          ["Quel jour faut-il un parapluie ?", ["Samedi", "Dimanche", "Les deux jours"]],
          ["Quel temps fera-t-il dimanche ?", ["Ensoleillé, sec et venteux", "Pluvieux et froid", "Nuageux et chaud"]],
        ],
      },
    },
    {
      id: "meteo-4", titre: "Qu'est-ce que tu fais ?", sousTitre: "I'm reading, I go swimming",
      notions: [
        { texte: "Deux présents en anglais ! <b>I read</b> = je lis (en général, souvent). <b>I'm reading</b> = je lis, là, en ce moment. Le présent en <b>-ing</b> se construit avec to be : <b>I'm cooking</b>, <b>she's sleeping</b>, <b>they're playing</b>. C'est comme dire « je suis en train de ».", exemple: { en: "I'm watching TV. I watch TV every evening.", fr: "Je regarde la télé (en ce moment). Je regarde la télé tous les soirs." },
          exos: [
            { type: "qcm", consigne: "Regarde ! Elle nage. →", choix: ["Look! She's swimming.", "Look! She swims.", "Look! She swim."], bonne: 0, aide: "En ce moment : be + -ing." },
            { type: "qcm", consigne: "Je cuisine tous les jours. →", choix: ["I cook every day.", "I'm cooking every day.", "I cooking every day."], bonne: 0, aide: "Habitude : présent simple." },
            { type: "trou", consigne: "Complète avec le verbe play (en ce moment)", phrase: "The children are ___ in the garden.", fr: "Les enfants jouent dans le jardin.", reponses: ["playing"] },
          ] },
      ],
      mots: `go for a walk | se promener | Let's go for a walk in the park. | Allons nous promener au parc.
swim | nager | I swim every Saturday. | Je nage tous les samedis.
stay at home | rester à la maison | It's raining: I'm staying at home. | Il pleut : je reste à la maison.
picnic | pique-nique | A picnic in the sun! | Un pique-nique au soleil !
beach | plage | We're going to the beach. | Nous allons à la plage.
sea | mer | The sea is cold. | La mer est froide.
mountain | montagne | We ski in the mountains. | Nous skions à la montagne.
ski | skier | Can you ski? | Tu sais skier ?
read | lire | I'm reading a book. | Je lis un livre.
magazine | magazine | I'm reading a magazine. | Je lis un magazine.
watch TV | regarder la télé | I watch TV in the evening. | Je regarde la télé le soir.
cook | cuisiner | My dad is cooking dinner. | Mon père prépare le dîner.
play | jouer | The children are playing outside. | Les enfants jouent dehors.
garden | jardin | Let's eat in the garden. | Mangeons dans le jardin.
sleep | dormir | Shh, the baby is sleeping. | Chut, le bébé dort.
holiday | vacances | We're on holiday! | Nous sommes en vacances !
now | maintenant | What are you doing now? | Qu'est-ce que tu fais maintenant ?
do | faire | What do you do at the weekend? | Qu'est-ce que tu fais le week-end ?`,
      dialogue: {
        titre: "Un dimanche pluvieux", voix: { A: "kira", B: "ben" },
        lignes: [
          ["A", "Hi Ben! What are you doing?", "Salut Ben ! Qu'est-ce que tu fais ?"],
          ["B", "I'm staying at home. It's raining, so I'm reading a book.", "Je reste à la maison. Il pleut, alors je lis un livre."],
          ["A", "On Sundays, I usually go for a walk, but not today!", "Le dimanche, d'habitude je me promène, mais pas aujourd'hui !"],
          ["B", "And what are you doing now?", "Et tu fais quoi, là ?"],
          ["A", "I'm cooking! Come for lunch!", "Je cuisine ! Viens déjeuner !"],
        ],
        questions: [
          ["Que fait Ben en ce moment ?", ["Il lit un livre", "Il se promène", "Il cuisine"]],
          ["Que fait Kira d'habitude le dimanche ?", ["Elle se promène", "Elle lit", "Elle nage"]],
        ],
      },
    },
    {
      id: "meteo-5", titre: "Papoter", sousTitre: "How are you? Lovely day, isn't it?",
      notions: [
        { texte: "La météo, c'est LE sujet préféré des Anglais pour lancer une conversation, même avec des inconnus. Une phrase typique : <b>Lovely day, isn't it?</b> (Belle journée, n'est-ce pas ?). Le <b>isn't it?</b> à la fin, c'est comme notre « hein ? » ou « non ? ». On répond simplement : <b>Yes, it is!</b>", exemple: { en: "Cold today, isn't it? — Yes, it's freezing!", fr: "Il fait froid aujourd'hui, hein ? — Oui, c'est glacial !" },
          exos: [
            { type: "qcm", consigne: "Ta voisine dit « Lovely weather, isn't it? ». Tu réponds :", choix: ["Yes, it is!", "Yes, I am!", "No, I don't."], bonne: 0 },
          ] },
        { texte: "<b>How are you?</b> (Comment ça va ?) : réponses courantes, de la meilleure à la moins bonne : <b>Great!</b> (super), <b>Fine, thanks</b> (bien, merci), <b>Not bad</b> (pas mal), <b>So-so</b> (bof). Et on renvoie toujours la question : <b>And you?</b>", exemple: { en: "How are you? — Fine, thanks. And you?", fr: "Comment ça va ? — Bien, merci. Et toi ?" },
          exos: [
            { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: "Bien, merci. Et toi ?", mots: ["Fine,", "thanks.", "And", "you?"], intrus: ["me"] },
            { type: "ecrire", consigne: "Écris en anglais", fr: "Comment ça va ?", reponses: ["How are you", "How are you doing"], indice: "How are…" },
          ] },
      ],
      mots: `how are you? | comment ça va ? | Hi Tom, how are you? | Salut Tom, comment ça va ?
fine | bien | I'm fine, thanks. | Je vais bien, merci.
not bad | pas mal | Not bad, and you? | Pas mal, et toi ?
great | super, génial | Great, thanks! | Super, merci !
lovely | très joli, adorable | What a lovely day! | Quelle belle journée !
awful | affreux | The weather is awful. | Le temps est affreux.
neighbour | voisin, voisine | My neighbour is very nice. | Mon voisin est très gentil.
maybe | peut-être | Maybe it will rain. | Il pleuvra peut-être.
really? | vraiment ? | Really? In June? | Vraiment ? En juin ?
I think | je pense | I think it's going to rain. | Je pense qu'il va pleuvoir.
isn't it? | n'est-ce pas ? | Nice day, isn't it? | Belle journée, n'est-ce pas ?
see you later | à plus tard | See you later! | À plus tard !
again | encore, de nouveau | It's raining again! | Il pleut encore !
anyway | bref, enfin | Anyway, see you tomorrow! | Bref, à demain !
well | eh bien | Well, I don't know. | Eh bien, je ne sais pas.
know | savoir | I don't know. | Je ne sais pas.`,
      dialogue: {
        titre: "À l'arrêt de bus", voix: { A: "kira", B: "tom" },
        lignes: [
          ["B", "Morning! Awful weather, isn't it?", "Bonjour ! Temps affreux, hein ?"],
          ["A", "Yes, it is! It's raining again.", "Oh oui ! Il pleut encore."],
          ["B", "I think it'll be sunny later.", "Je pense qu'il fera beau plus tard."],
          ["A", "Really? Well, maybe! Anyway, how are you?", "Vraiment ? Bon, peut-être ! Bref, comment ça va ?"],
          ["B", "Not bad, thanks. Oh, here's my bus. See you later!", "Pas mal, merci. Oh, voilà mon bus. À plus tard !"],
        ],
        questions: [
          ["Quel temps fait-il ?", ["Il pleut", "Il fait beau", "Il neige"]],
          ["Comment va Tom ?", ["Pas mal", "Super", "Mal"]],
        ],
      },
    },
  ],
  mission: {
    titre: "Mission : papoter avec la voisine", lieu: "Le kiosque du parc",
    lignes: [
      { qui: "guide", en: "Good morning! Lovely day, isn't it?", fr: "Bonjour ! Belle journée, n'est-ce pas ?" },
      { qui: "moi", choix: [
        { en: "Yes, it is! It's very sunny.", ok: true, reaction: "Finally! After a week of rain!" },
        { en: "Yes, I am!", ok: false, reaction: "You are… a lovely day?", explication: "Isn't it? → on répond avec it : Yes, it is!" },
        { en: "No, I don't.", ok: false, reaction: "Sorry?", explication: "Isn't it? → on répond Yes, it is! (ou No, it isn't)." } ] },
      { qui: "guide", en: "How are you today?", fr: "Comment ça va aujourd'hui ?" },
      { qui: "moi", choix: [
        { en: "Fine, thanks. And you?", ok: true, reaction: "Great, thank you!" },
        { en: "Not bad, thanks. And you?", ok: true, reaction: "Very well, thanks!" },
        { en: "I'm twenty-five.", ok: false, reaction: "Ha! That's your age!", explication: "How are you? = comment ça va. Réponds : Fine, thanks. And you?" } ] },
      { qui: "guide", en: "What are you doing today?", fr: "Qu'est-ce que tu fais aujourd'hui ?" },
      { qui: "moi", libre: { consigne: "Dis ce que tu fais (I'm going… / I'm reading… / I'm staying…)", modele: "^(i'm|i am)\\s+\\S+ing", exemple: "I'm going for a walk.", reaction: "Lovely! Enjoy the sun!" } },
      { qui: "guide", en: "But be careful: the forecast says it will rain tonight.", fr: "Mais attention : la météo dit qu'il pleuvra ce soir." },
      { qui: "moi", choix: [
        { en: "Really? I'll take my umbrella then.", ok: true, reaction: "Good idea!" },
        { en: "Really? I'll take my sunglasses then.", ok: false, reaction: "For the rain?", explication: "Il va pleuvoir : on prend un umbrella (parapluie), pas des lunettes de soleil !" } ] },
      { qui: "guide", en: "Anyway, have a nice day!", fr: "Bref, bonne journée !" },
      { qui: "moi", choix: [
        { en: "You too! See you later!", ok: true, reaction: "Bye!" },
        { en: "Good night!", ok: false, reaction: "It's the morning!", explication: "Good night, c'est pour aller dormir. Ici : You too! See you later!" } ] },
    ],
  },
});
