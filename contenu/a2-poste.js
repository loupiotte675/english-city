// Vague 3, Maplewood (A2), quartier 4 : la poste. Émilie y tient le guichet l'après-midi. Format : voir a2-base.js.
(function () {
  const { trou, qcm, ordre, ecrire, lignes, dit, choix, libre } = window.A2;
  window.QUARTIERS_A2.push({
    id: "poste", nom: "La Poste", situation: "Envoyer un colis, remplir un formulaire", niveau: "A2",
    guide: "emilie", dessin: "poste", couleur: "#cf3f2c",
    bonjour: ["Next, please!", "Colis, lettres, formulaires : c'est comme une commande au café, il suffit de bien demander. Et je suis toujours là pour t'aider."],
    lecons: [
      {
        id: "poste-1", titre: "Envoyer un colis", sousTitre: "send it to her, give me",
        notions: [
          { texte: "Avec <b>send</b> (envoyer) et <b>give</b> (donner), tu as deux façons de parler. La courte : <b>I send my sister a parcel</b> (la personne d'abord, sans to). Ou l'autre : <b>I send a parcel to my sister</b> (la chose d'abord, puis <b>to</b>). Le <b>to</b>, c'est la flèche qui montre où va le colis.", exemple: { en: "Can you give me a stamp, please?", fr: "Vous pouvez me donner un timbre, s'il vous plaît ?" },
            exos: [
              trou("I'd like to send this parcel ___ my brother.", "Je voudrais envoyer ce colis à mon frère.", "to"),
              qcm("« Donne-moi le stylo » se dit :", ["Give me the pen.", "Give to me the pen.", "Me give the pen."], "Forme courte : la personne juste après le verbe, sans to."),
            ] },
          { texte: "Pour demander le poids, la taille ou la durée, on part de <b>How</b> : <b>How heavy is it?</b> (Quel poids ça fait ?), <b>How big…?</b> (quelle taille), <b>How long does it take?</b> (combien de temps ça prend). How + un adjectif : une seule recette pour toutes les mesures.", exemple: { en: "How long does it take? It takes three days.", fr: "Ça prend combien de temps ? Ça prend trois jours." },
            exos: [
              ordre("Combien de temps ça prend ?", "How long does it take?", "is"),
              qcm("Pour demander le poids d'un colis :", ["How heavy is it?", "How much heavy is it?", "What heavy is it?"], "How + adjectif."),
            ] },
        ],
        mots: `parcel | colis | This parcel is for my sister. | Ce colis est pour ma sœur.
envelope | enveloppe | I need a big envelope. | J'ai besoin d'une grande enveloppe.
stamp | timbre | Two stamps for France, please. | Deux timbres pour la France, s'il vous plaît.
send | envoyer | I'd like to send this letter. | Je voudrais envoyer cette lettre.
give | donner | Give me your address, please. | Donnez-moi votre adresse, s'il vous plaît.
postcard | carte postale | I got a postcard from Spain. | J'ai reçu une carte postale d'Espagne.
weigh | peser | Can you weigh this parcel? | Vous pouvez peser ce colis ?
weight | poids | What's the weight limit? | Quel est le poids maximum ?
abroad | à l'étranger | My son lives abroad. | Mon fils vit à l'étranger.
first class | tarif rapide, première classe | First class arrives tomorrow. | Le tarif rapide arrive demain.
delivery | livraison | Delivery takes three days. | La livraison prend trois jours.
fragile | fragile | Be careful, it's fragile! | Attention, c'est fragile !
wrap | emballer | I wrapped the glasses in paper. | J'ai emballé les verres dans du papier.
sticky tape | ruban adhésif, scotch | Do you sell sticky tape? | Vous vendez du ruban adhésif ?
counter | guichet, comptoir | Please go to counter four. | Allez au guichet quatre, s'il vous plaît.
post | poster, courrier | I posted your letter this morning. | J'ai posté ta lettre ce matin.
postman | facteur | The postman comes at nine. | Le facteur passe à neuf heures.
cardboard | carton (matière) | A cardboard box is perfect. | Une boîte en carton, c'est parfait.
contain | contenir | The parcel contains books. | Le colis contient des livres.
bring | apporter | Bring your ID with you. | Apportez votre pièce d'identité.`,
        dialogue: {
          titre: "Une théière pour Sydney", allure: 1.12, voix: { A: "emilie", B: "jack" },
          lignes: lignes(`B | Hi! I'd like to send this parcel to my mum in Australia. | Bonjour ! Je voudrais envoyer ce colis à ma mère en Australie.
A | Let's weigh it. Two kilos. That's a lot of coffee! What does it contain? | Pesons-le. Deux kilos. Ça en fait, du café ! Que contient-il ?
B | A teapot. It's very old. | Une théière. Elle est très vieille.
A | So it's fragile! Did you wrap it? | Donc c'est fragile ! Vous l'avez emballée ?
B | Yes, in three of my jumpers. She can wash them, too! | Oui, dans trois de mes pulls. Elle pourra aussi les laver !
A | Clever! First class costs thirty pounds and takes six days. | Malin ! Le tarif rapide coûte trente livres et prend six jours.
B | And second class? | Et le tarif normal ?
A | Eighteen pounds, but it takes five weeks. | Dix-huit livres, mais ça prend cinq semaines.
B | Five weeks? Her birthday is on Sunday! First class, please. | Cinq semaines ? Son anniversaire est dimanche ! Tarif rapide, s'il vous plaît.`),
          questions: [
            ["Dans quoi la théière est-elle emballée ?", ["Dans des pulls", "Dans du papier", "Dans une serviette"]],
            ["Pourquoi Jack choisit-il le tarif rapide ?", ["L'anniversaire de sa mère est dimanche", "C'est moins cher", "Le colis est léger"]],
          ],
        },
        lecture: {
          titre: "Bien préparer un colis",
          en: "Choose a strong cardboard box. Wrap every fragile thing in paper. Put heavy things at the bottom and light things on top. The box should be full: nothing should move inside. Close it with sticky tape. Write the address in big letters, and don't forget the postcode. Then bring your parcel to counter two. We weigh it and give you a receipt. Keep it!",
          fr: "Choisissez une boîte en carton solide. Emballez chaque objet fragile dans du papier. Mettez les choses lourdes au fond et les choses légères au-dessus. La boîte doit être pleine : rien ne doit bouger à l'intérieur. Fermez-la avec du ruban adhésif. Écrivez l'adresse en grandes lettres, et n'oubliez pas le code postal. Puis apportez votre colis au guichet deux. Nous le pesons et nous vous donnons un reçu. Gardez-le !",
          questions: [
            ["Où mettre les choses lourdes ?", ["Au fond", "Au-dessus", "Dans une autre boîte"]],
            ["Que faut-il garder ?", ["Le reçu", "Le carton", "Le ruban adhésif"]],
          ],
        },
      },
      {
        id: "poste-2", titre: "Remplir un formulaire", sousTitre: "which one? what does it mean?",
        notions: [
          { texte: "Pour choisir dans un petit groupe, on demande <b>Which…?</b> (lequel, quel) : <b>Which box?</b> (quelle case ?). <b>What</b> sert quand le choix est ouvert, sans liste devant toi. Au restaurant avec la carte en main : which dessert? Dans la vie en général : what do you like?", exemple: { en: "Which form do I need, the blue one or the white one?", fr: "De quel formulaire ai-je besoin, le bleu ou le blanc ?" },
            exos: [
              trou("___ box do I tick, A or B?", "Quelle case je coche, A ou B ?", "which"),
              qcm("« Lequel préfères-tu, le rouge ou le noir ? »", ["Which one do you prefer, the red one or the black one?", "Who do you prefer, the red one or the black one?", "How do you prefer, the red one or the black one?"], "Deux choix devant toi : which one."),
            ] },
          { texte: "Un mot inconnu ? La phrase qui sauve : <b>What does it mean?</b> (Qu'est-ce que ça veut dire ?). Et pour ne pas répéter un nom, on dit <b>one</b> : « a blue form and a white <b>one</b> » (un formulaire bleu et un blanc). One, c'est le joker qui remplace le mot déjà dit.", exemple: { en: "What does this word mean?", fr: "Que veut dire ce mot ?" },
            exos: [
              ordre("Que veut dire « surname » ?", "What does \"surname\" mean?", "is"),
              qcm("Tu veux un stylo noir, pas le bleu. Tu dis :", ["Can I have the black one?", "Can I have the black?", "Can I have the one black?"], "La couleur, puis one."),
              ecrire("Je ne comprends pas.", ["I don't understand"], "I don't…"),
            ] },
        ],
        mots: `surname | nom de famille | My surname is Martin. | Mon nom de famille est Martin.
first name | prénom | What's your first name? | Quel est votre prénom ?
nationality | nationalité | What's your nationality? | Quelle est votre nationalité ?
date of birth | date de naissance | Write your date of birth here. | Écrivez votre date de naissance ici.
block capitals | majuscules | Write in block capitals, please. | Écrivez en majuscules, s'il vous plaît.
tick | cocher | Tick the correct box. | Cochez la bonne case.
sender | expéditeur | The sender lives in Paris. | L'expéditeur habite à Paris.
recipient | destinataire | Who is the recipient? | Qui est le destinataire ?
which | quel, lequel | Which one is yours? | Lequel est à toi ?
type | type, sorte | What type of parcel is it? | C'est quel type de colis ?
mobile | téléphone portable | What's your mobile number? | Quel est ton numéro de portable ?
contact | contacter | You can contact me by email. | Vous pouvez me contacter par email.
correct | correct, juste | Is this address correct? | Cette adresse est correcte ?
complete | compléter, complet | Please complete both pages. | Complétez les deux pages, s'il vous plaît.
copy | copie, copier | Keep a copy of the form. | Gardez une copie du formulaire.
pen | stylo | Can I borrow your pen? | Je peux emprunter ton stylo ?
mean | vouloir dire | What does this word mean? | Que veut dire ce mot ?
language | langue (parlée) | How many languages do you speak? | Combien de langues parles-tu ?
understand | comprendre | I don't understand this line. | Je ne comprends pas cette ligne.
necessary | nécessaire | Is the signature necessary? | La signature est nécessaire ?`,
        dialogue: {
          titre: "Quelle case ?", allure: 1.12, voix: { A: "emilie", B: "liam" },
          lignes: lignes(`B | Excuse me, I don't understand this form. What does "recipient" mean? | Excusez-moi, je ne comprends pas ce formulaire. Que veut dire « recipient » ?
A | It's the person who gets the parcel. | C'est la personne qui reçoit le colis.
B | Ah, so that's my grandmother. And I'm the sender? | Ah, donc c'est ma grand-mère. Et moi, je suis l'expéditeur ?
A | That's right. Write your surname in block capitals, please. | C'est ça. Écrivez votre nom de famille en majuscules, s'il vous plaît.
B | And which box do I tick? "Present" or "documents"? | Et quelle case je coche ? « Cadeau » ou « documents » ?
A | Good question! What's in the parcel? | Bonne question ! Qu'y a-t-il dans le colis ?
B | Socks. A hundred pairs. My grandmother is always cold. | Des chaussettes. Cent paires. Ma grand-mère a toujours froid.
A | Then it's definitely a present! | Alors c'est vraiment un cadeau !`),
          questions: [
            ["Qui est le destinataire ?", ["La grand-mère de Liam", "Liam", "Émilie"]],
            ["Quelle case Liam doit-il cocher ?", ["« Cadeau »", "« Documents »", "Les deux"]],
          ],
        },
        redaction: {
          titre: "Présente-toi par écrit", mots: 22,
          consigne: "Un club de Maplewood demande une petite présentation. Écris ton prénom, ton âge ou ta date de naissance, ta nationalité, les langues que tu parles et comment te contacter.",
          points: [
            ["Donne ton prénom", "\\b(my (first )?name is|i am)\\b", "My first name is Alex."],
            ["Donne ton âge ou ta date de naissance", "\\bi am \\w+|\\bborn\\b|\\byears old\\b|\\bdate of birth\\b", "I'm thirty years old."],
            ["Donne ta nationalité ou ton pays", "\\b(french|english|spanish|italian|german|belgian|swiss|canadian|moroccan|algerian|tunisian|portuguese|from \\w+|nationality)\\b", "I'm French."],
            ["Dis quelles langues tu parles", "\\bspeak\\b|\\blanguages?\\b", "I speak French and a little English."],
            ["Dis comment te contacter", "\\b(contact|call|email|phone|mobile|number|text)\\b", "You can contact me by email."],
          ],
          modele: "Hello! My first name is Alex and my surname is Martin. I'm thirty years old and I'm French. I speak French and a little English. You can contact me by email or on my mobile.",
          modeleFr: "Bonjour ! Mon prénom est Alex et mon nom de famille est Martin. J'ai trente ans et je suis français. Je parle français et un peu anglais. Vous pouvez me contacter par email ou sur mon portable.",
        },
      },
      {
        id: "poste-3", titre: "Le colis arrive quand ?", sousTitre: "it's going to arrive",
        notions: [
          { texte: "Pour un projet déjà décidé, on dit <b>be going to</b> + verbe : <b>I'm going to send a parcel</b> (je vais envoyer un colis). C'est exactement notre « je vais + verbe » ! N'oublie pas <b>am / is / are</b> devant going : sans lui, la phrase n'a pas de moteur.", exemple: { en: "I'm going to send it tomorrow.", fr: "Je vais l'envoyer demain." },
            exos: [
              trou("She's ___ to call the courier.", "Elle va appeler le livreur.", "going"),
              qcm("« Nous allons déménager » se dit :", ["We're going to move.", "We going to move.", "We're going move."], "Il faut are, going et to."),
            ] },
          { texte: "La question s'inverse, comme toujours avec be : <b>Are you going to wait?</b> (Tu vas attendre ?). Le négatif : <b>I'm not going to wait</b>. On l'utilise aussi quand on voit arriver quelque chose : le ciel est noir → <b>It's going to rain!</b>", exemple: { en: "Look at the sky! It's going to rain.", fr: "Regarde le ciel ! Il va pleuvoir." },
            exos: [
              ordre("Est-ce que le colis va arriver demain ?", "Is the parcel going to arrive tomorrow?", "does"),
              ecrire("Je ne vais pas attendre.", ["I'm not going to wait"], "I'm not going…"),
            ] },
        ],
        mots: `going to | aller (projet) | I'm going to buy stamps. | Je vais acheter des timbres.
plan | projet, prévoir | What are your plans for tomorrow? | Quels sont tes projets pour demain ?
soon | bientôt | The parcel is coming soon. | Le colis arrive bientôt.
collect | aller chercher, retirer | I need to collect a parcel. | Je dois aller chercher un colis.
pick up | ramasser, passer prendre | I can pick up your letters. | Je peux passer prendre ton courrier.
deliver | livrer | They deliver on Saturday too. | Ils livrent aussi le samedi.
expect | attendre, s'attendre à | I'm expecting a parcel. | J'attends un colis.
track | suivre (un colis) | You can track it online. | Vous pouvez le suivre en ligne.
tracking number | numéro de suivi | The tracking number is on the receipt. | Le numéro de suivi est sur le reçu.
courier | livreur, coursier | The courier was very quick. | Le livreur a été très rapide.
van | camionnette | The red van is the post van. | La camionnette rouge, c'est celle de la poste.
working day | jour ouvré | It takes two working days. | Ça prend deux jours ouvrés.
probably | probablement | It's probably in the van. | Il est probablement dans la camionnette.
hope | espérer | I hope it isn't broken. | J'espère que ce n'est pas cassé.
letterbox | boîte aux lettres | The keys are in the letterbox. | Les clés sont dans la boîte aux lettres.
message | message | You've got three new messages. | Tu as trois nouveaux messages.
deadline | date limite | The deadline is on Friday. | La date limite est vendredi.
schedule | planning, programme | The driver has a busy schedule. | Le chauffeur a un planning chargé.
on time | à l'heure | The post is always on time. | Le courrier est toujours à l'heure.
hurry | se dépêcher | Hurry, the post office closes soon! | Dépêche-toi, la poste ferme bientôt !`,
        dialogue: {
          titre: "Suivre un colis", allure: 1.12, voix: { A: "emilie", B: "ruby" },
          lignes: lignes(`B | Hi. I'm expecting a parcel, but it isn't here. | Bonjour. J'attends un colis, mais il n'est pas arrivé.
A | Do you have the tracking number? | Vous avez le numéro de suivi ?
B | Yes, it's in this message. | Oui, il est dans ce message.
A | Let me see… It's in the van. The courier is going to deliver it this afternoon. | Voyons… Il est dans la camionnette. Le livreur va le livrer cet après-midi.
B | This afternoon? But I'm not going to be at home! | Cet après-midi ? Mais je ne vais pas être chez moi !
A | No problem. You can collect it here tomorrow. | Pas de problème. Vous pouvez venir le chercher ici demain.
B | Great. I hope it's my wedding dress. I'm getting married on Saturday! | Super. J'espère que c'est ma robe de mariée. Je me marie samedi !
A | Don't worry, it's going to arrive on time! And I want to see the photos! | Ne vous inquiétez pas, elle va arriver à l'heure ! Et je veux voir les photos !`),
          questions: [
            ["Où est le colis en ce moment ?", ["Dans la camionnette", "À la poste", "Chez Ruby"]],
            ["Pourquoi est-ce urgent ?", ["C'est une robe de mariée", "Ruby part en voyage", "C'est un médicament"]],
          ],
        },
        lecture: {
          titre: "Un SMS du livreur",
          en: "Hello! Your parcel is going to arrive today between two and four o'clock. The driver's name is Paul and his van is white. Are you going to be at home? If not, you have two options. One: we leave the parcel with a neighbour. Two: you collect it at the post office from tomorrow morning. Please answer 1 or 2 before noon. Thank you!",
          fr: "Bonjour ! Votre colis va arriver aujourd'hui entre deux et quatre heures. Le chauffeur s'appelle Paul et sa camionnette est blanche. Allez-vous être chez vous ? Sinon, vous avez deux options. Un : nous laissons le colis chez un voisin. Deux : vous le retirez à la poste à partir de demain matin. Répondez 1 ou 2 avant midi, s'il vous plaît. Merci !",
          questions: [
            ["Quand le colis va-t-il arriver ?", ["Entre 14 h et 16 h", "Avant midi", "Demain matin"]],
            ["Tu veux que ton voisin le prenne. Tu réponds :", ["1", "2", "Rien du tout"]],
          ],
        },
      },
      {
        id: "poste-4", titre: "Faire une réclamation", sousTitre: "I'll call you back",
        notions: [
          { texte: "Quand tu décides <b>sur le moment</b>, ou que tu promets quelque chose, utilise <b>will</b>, raccourci en <b>'ll</b> : <b>I'll help you</b> (je t'aide), <b>I'll call you back</b> (je vous rappelle). Projet déjà prévu = going to. Décision qui vient de tomber = 'll. Le téléphone sonne ? <b>I'll answer!</b>", exemple: { en: "Don't worry, I'll find your parcel.", fr: "Ne vous inquiétez pas, je vais trouver votre colis." },
            exos: [
              qcm("On sonne à la porte. Tu décides d'y aller :", ["I'll go!", "I'm going to go tomorrow.", "I go every day."], "Décision immédiate : I'll."),
              trou("I ___ call you tomorrow, I promise.", "Je t'appelle demain, promis.", "will", "'ll"),
            ] },
          { texte: "Pour te plaindre sans te fâcher, trois étapes. 1. Le problème : <b>I'm afraid there's a problem</b> (je crains qu'il y ait un problème). 2. Les faits, au passé : <b>It arrived late</b>. 3. Ta demande : <b>Could you…, please?</b> En Angleterre, plus on est poli, plus on obtient !", exemple: { en: "I'm afraid my parcel is damaged. Could you help me?", fr: "Je crains que mon colis soit abîmé. Pourriez-vous m'aider ?" },
            exos: [
              qcm("La meilleure façon de se plaindre :", ["I'm afraid there's a problem with my parcel.", "You are bad! I'm angry!", "My parcel. Now."], "« I'm afraid » annonce un souci avec douceur."),
              ordre("Pourriez-vous me rappeler, s'il vous plaît ?", "Could you call me back, please?", "do"),
            ] },
        ],
        mots: `complain | se plaindre | I'd like to complain. | Je voudrais me plaindre.
complaint | réclamation, plainte | This form is for complaints. | Ce formulaire est pour les réclamations.
apologise | s'excuser | We apologise for the delay. | Nous nous excusons pour le retard.
damaged | abîmé | The box is damaged. | La boîte est abîmée.
delay | retard | There's a delay of two days. | Il y a un retard de deux jours.
call back | rappeler | I'll call back tomorrow. | Je rappellerai demain.
promise | promettre, promesse | I promise to be careful. | Je promets de faire attention.
solve | résoudre | We can solve this problem. | On peut résoudre ce problème.
compensation | indemnisation | Can I get compensation? | Je peux être indemnisé ?
claim | demande (d'indemnisation), réclamer | Send your claim before Friday. | Envoyez votre demande avant vendredi.
photo | photo | I took photos of the box. | J'ai pris des photos de la boîte.
angry | en colère | The customer was very angry. | Le client était très en colère.
polite | poli | Always be polite. | Sois toujours poli.
rude | impoli | That man is so rude! | Cet homme est tellement impoli !
calm | calme | Stay calm and explain. | Restez calme et expliquez.
disappointed | déçu | I'm very disappointed. | Je suis très déçu.
replace | remplacer | Can you replace it? | Vous pouvez le remplacer ?
of course | bien sûr | Of course I can help you. | Bien sûr que je peux vous aider.
as soon as possible | dès que possible | Call me as soon as possible. | Appelle-moi dès que possible.
fault | faute | It's not your fault. | Ce n'est pas ta faute.`,
        dialogue: {
          titre: "Le vase en six morceaux", allure: 1.14, voix: { A: "emilie", B: "mark" },
          lignes: lignes(`B | Good morning. I'd like to make a complaint. | Bonjour. Je voudrais faire une réclamation.
A | Oh, I'm so sorry. What happened? | Oh, je suis vraiment désolée. Que s'est-il passé ?
B | My parcel arrived five days late, and the vase inside is broken. | Mon colis est arrivé avec cinq jours de retard, et le vase à l'intérieur est cassé.
A | Oh no. I do apologise. Did you take any photos? | Oh non. Toutes mes excuses. Vous avez pris des photos ?
B | Yes, here. It was one vase. Now it's six pieces. | Oui, les voici. C'était un vase. Maintenant, c'est six morceaux.
A | I'll send your claim this afternoon, and I'll call you back tomorrow. | J'envoie votre demande cet après-midi, et je vous rappelle demain.
B | Thank you. You're very kind. I was angry, but now I feel better. | Merci. Vous êtes très gentille. J'étais en colère, mais maintenant ça va mieux.
A | And between us… was it a nice vase? | Et entre nous… c'était un beau vase ?
B | No, it was awful. It was from my aunt! | Non, il était affreux. Il venait de ma tante !`),
          questions: [
            ["Quels sont les deux problèmes ?", ["Le retard et le vase cassé", "Le prix et le retard", "L'adresse et le poids"]],
            ["Que va faire Émilie demain ?", ["Rappeler Mark", "Envoyer un nouveau vase", "Appeler sa tante"]],
          ],
        },
        redaction: {
          titre: "Une réclamation polie", mots: 28,
          consigne: "Ton colis est arrivé en retard et abîmé. Écris à la poste : reste poli, raconte ce qui s'est passé, dis ce que tu ressens et demande un remboursement ou un remplacement.",
          points: [
            ["Commence poliment", "^(dear|hello|good (morning|afternoon))\\b", "Dear Sir or Madam,"],
            ["Annonce le problème", "\\b(problem|complain|complaint|i am afraid|i am sorry)\\b", "I'm afraid there's a problem with my parcel."],
            ["Raconte les faits au passé", "\\b(arrived|came|was|received|opened|found|got)\\b", "It arrived a week late and the box was damaged."],
            ["Dis ce que tu ressens", "\\b(disappointed|angry|upset|not happy|unhappy|sad)\\b", "I'm very disappointed."],
            ["Demande une solution poliment", "\\b(could|can) (you|i)\\b|\\bi would like\\b", "Could you send me a refund, please?"],
          ],
          modele: "Dear Sir or Madam, I'm afraid there is a problem with my parcel. It arrived a week late and the box was damaged. My lamp was broken. I'm very disappointed. Could you send me a refund, please? Thank you.",
          modeleFr: "Madame, Monsieur, Je crains qu'il y ait un problème avec mon colis. Il est arrivé avec une semaine de retard et la boîte était abîmée. Ma lampe était cassée. Je suis très déçu. Pourriez-vous m'envoyer un remboursement, s'il vous plaît ? Merci.",
        },
      },
      {
        id: "poste-5", titre: "Écrire à une amie", sousTitre: "so, because, although",
        notions: [
          { texte: "Des phrases toutes seules, c'est comme des perles sans fil. Voici le fil : <b>so</b> (alors, donc) pour la conséquence, <b>because</b> (parce que) pour la raison, <b>although</b> (bien que, même si) pour la surprise : <b>Although it rained, we had fun</b> (même s'il a plu, on s'est amusés).", exemple: { en: "It was cold, so we stayed at home.", fr: "Il faisait froid, alors on est restés à la maison." },
            exos: [
              trou("I was tired, ___ I went to bed.", "J'étais fatigué, alors je suis allé me coucher.", "so"),
              qcm("« Même s'il est vieux, il court vite » :", ["Although he is old, he runs fast.", "Because he is old, he runs fast.", "So he is old, he runs fast."], "La surprise : although."),
            ] },
          { texte: "Une lettre amicale a un squelette tout simple : <b>Dear Lucy,</b> pour commencer, des nouvelles (<b>How are you?</b>), ton histoire, puis une fin : <b>Best wishes</b> (amitiés) ou <b>Love</b> pour les proches. Et <b>also</b> (aussi) se glisse avant le verbe : <b>We also visited a museum</b>.", exemple: { en: "I also bought you a present.", fr: "Je t'ai aussi acheté un cadeau." },
            exos: [
              qcm("Où va « also » ?", ["I also like tea.", "Also I tea like.", "I like tea also it."], "Avant le verbe, comme always."),
              ordre("Tu me manques beaucoup.", "I miss you very much.", "me"),
            ] },
        ],
        mots: `dear | cher, chère | Dear Lucy, how are you? | Chère Lucy, comment vas-tu ?
best wishes | amitiés, meilleurs vœux | Best wishes to your family! | Meilleurs vœux à ta famille !
miss | manquer à, rater | I miss you! | Tu me manques !
news | nouvelles | I've got some good news. | J'ai de bonnes nouvelles.
hear | entendre | I can't hear you very well. | Je ne t'entends pas très bien.
reply | répondre (à un message) | Please reply soon! | Réponds vite, s'il te plaît !
although | bien que, même si | Although it's old, it works. | Même s'il est vieux, il marche.
everyone | tout le monde | Say hello to everyone! | Dis bonjour à tout le monde !
world | monde | It's the best cake in the world. | C'est le meilleur gâteau du monde.
trip | voyage, excursion | How was your trip? | Comment s'est passé ton voyage ?
life | vie | I love my new life here. | J'adore ma nouvelle vie ici.
page | page | I read ten pages every night. | Je lis dix pages tous les soirs.
paper | papier | Have you got some paper? | Tu as du papier ?
story | histoire | Tell me the whole story! | Raconte-moi toute l'histoire !
wonderful | merveilleux | We had a wonderful day. | On a passé une journée merveilleuse.
finally | enfin, finalement | I finally got your letter. | J'ai enfin reçu ta lettre.
also | aussi | I also like writing. | J'aime aussi écrire.
however | cependant, pourtant | It's small. However, it's cheap. | C'est petit. Cependant, ce n'est pas cher.
penfriend | correspondant, correspondante | My penfriend lives in Dublin. | Ma correspondante habite à Dublin.
own | propre, à soi | I've got my own room now. | J'ai ma propre chambre maintenant.`,
        dialogue: {
          titre: "Une lettre, une vraie", allure: 1.14, voix: { A: "emilie", B: "lucy" },
          lignes: lignes(`A | You look happy, Lucy! Good news? | Tu as l'air contente, Lucy ! De bonnes nouvelles ?
B | Yes! I finally got a letter from my penfriend in Japan. | Oui ! J'ai enfin reçu une lettre de ma correspondante au Japon.
A | A real letter? On paper? | Une vraie lettre ? Sur papier ?
B | Yes! Although we can send emails, we prefer paper. | Oui ! Même si on peut s'envoyer des mails, on préfère le papier.
A | That's lovely. And what does she say? | C'est adorable. Et que dit-elle ?
B | She moved to a small island, so her life is very different now. | Elle a déménagé sur une petite île, alors sa vie est très différente maintenant.
A | Does she miss the city? | La ville lui manque ?
B | No. However, she misses good coffee! So I'm going to send her some. | Non. En revanche, le bon café lui manque ! Alors je vais lui en envoyer.`),
          questions: [
            ["Où vit la correspondante de Lucy maintenant ?", ["Sur une île", "En ville", "À Maplewood"]],
            ["Que va lui envoyer Lucy ?", ["Du café", "Du papier", "Un livre"]],
          ],
        },
        lecture: {
          titre: "La lettre d'Emi",
          en: "Dear Lucy, how are you? I miss you! I've got big news: I have my own house now, near the sea. It's small, but it's wonderful. Every morning, I hear the birds. The people are very kind, although they talk very fast! There is only one shop, so I plan my meals carefully. I also have a new friend: a black cat. He came one night and he never left. Please write soon and tell me about your life. Best wishes, Emi",
          fr: "Chère Lucy, comment vas-tu ? Tu me manques ! J'ai une grande nouvelle : j'ai ma propre maison maintenant, près de la mer. Elle est petite, mais elle est merveilleuse. Tous les matins, j'entends les oiseaux. Les gens sont très gentils, même s'ils parlent très vite ! Il n'y a qu'un magasin, alors je prévois mes repas avec soin. J'ai aussi un nouvel ami : un chat noir. Il est venu un soir et il n'est jamais reparti. Écris-moi vite et raconte-moi ta vie. Amitiés, Emi",
          questions: [
            ["Pourquoi Emi prévoit-elle ses repas ?", ["Il n'y a qu'un magasin", "Elle n'a pas de cuisine", "Elle est malade"]],
            ["Qui est son nouvel ami ?", ["Un chat", "Un voisin", "Un oiseau"]],
          ],
        },
      },
      {
        id: "poste-6", titre: "Personne à la maison", sousTitre: "somebody, anything, nowhere",
        notions: [
          { texte: "Ces mots sont des Lego. Première pièce : <b>some-</b> (un, quelque), <b>any-</b> (n'importe / dans les questions et négations), <b>no-</b> (aucun). Deuxième pièce : <b>-body</b> (une personne), <b>-thing</b> (une chose), <b>-where</b> (un lieu). Some + body = <b>somebody</b> (quelqu'un), no + thing = <b>nothing</b> (rien) !", exemple: { en: "Somebody left something for you.", fr: "Quelqu'un a laissé quelque chose pour toi." },
            exos: [
              qcm("« Quelque part » se dit :", ["somewhere", "something", "somebody"], "-where = un lieu."),
              trou("___ is at the door!", "Quelqu'un est à la porte !", "somebody", "someone"),
            ] },
          { texte: "Règle d'or : une seule négation par phrase. Soit <b>I didn't see anybody</b>, soit <b>I saw nobody</b> : les deux veulent dire « je n'ai vu personne ». Mais jamais les deux négations ensemble ! Et ces mots sont au singulier : <b>Everybody is here</b>, <b>nobody is home</b>.", exemple: { en: "There isn't anything in the letterbox.", fr: "Il n'y a rien dans la boîte aux lettres." },
            exos: [
              qcm("« Je n'ai rien entendu » se dit :", ["I didn't hear anything.", "I didn't hear nothing.", "I heard not something."], "Une seule négation : didn't + anything."),
              ordre("Il n'y a personne à la maison.", "There isn't anybody at home.", "nobody"),
            ] },
        ],
        mots: `somebody | quelqu'un | Somebody called you today. | Quelqu'un t'a appelé aujourd'hui.
something | quelque chose | I've got something for you. | J'ai quelque chose pour toi.
anybody | quelqu'un (question), personne (négation) | Is anybody at home? | Il y a quelqu'un ?
anything | quelque chose (question), rien (négation) | I didn't hear anything. | Je n'ai rien entendu.
nobody | personne | Nobody answered the phone. | Personne n'a répondu au téléphone.
nothing | rien | There's nothing in the box. | Il n'y a rien dans la boîte.
somewhere | quelque part | Put it somewhere safe. | Mets-le quelque part en lieu sûr.
nowhere | nulle part | My keys are nowhere! | Mes clés ne sont nulle part !
doorbell | sonnette | The doorbell doesn't work. | La sonnette ne marche pas.
ring | sonner | Ring twice, please. | Sonnez deux fois, s'il vous plaît.
knock | frapper (à la porte) | Knock loudly, please. | Frappez fort, s'il vous plaît.
gate | portail | Please close the gate. | Fermez le portail, s'il vous plaît.
hide | cacher | Where did you hide the key? | Où as-tu caché la clé ?
hall | entrée, couloir | Leave your shoes in the hall. | Laisse tes chaussures dans l'entrée.
empty | vide | The letterbox is empty. | La boîte aux lettres est vide.
notice | remarquer | I didn't notice the parcel. | Je n'ai pas remarqué le colis.
lock | fermer à clé, serrure | Don't forget to lock the door. | N'oublie pas de fermer la porte à clé.
shed | cabane de jardin | The bikes are in the shed. | Les vélos sont dans la cabane.
fence | clôture | There's a hole in the fence. | Il y a un trou dans la clôture.
ground | sol, terre (dehors) | The ground is very wet. | Le sol est très mouillé.`,
        dialogue: {
          titre: "Le mystère du colis", allure: 1.14, voix: { A: "manon", B: "mark" },
          lignes: lignes(`A | Mark, did anybody ring my doorbell today? | Mark, est-ce que quelqu'un a sonné chez moi aujourd'hui ?
B | I didn't hear anything. Why? | Je n'ai rien entendu. Pourquoi ?
A | The app says my parcel is here, but there's nothing in the hall. | L'appli dit que mon colis est là, mais il n'y a rien dans l'entrée.
B | Did you look behind the gate? | Tu as regardé derrière le portail ?
A | Yes. It's nowhere! | Oui. Il n'est nulle part !
B | Sometimes the courier hides things in the shed. | Parfois, le livreur cache des choses dans la cabane.
A | Wait… There's something in there. Something is moving! | Attends… Il y a quelque chose là-dedans. Quelque chose bouge !
B | Is it your parcel? | C'est ton colis ?
A | Yes. And my cat is asleep on it. | Oui. Et mon chat dort dessus.`),
          questions: [
            ["Où est le colis ?", ["Dans la cabane", "Dans l'entrée", "Derrière le portail"]],
            ["Qu'est-ce qui bouge ?", ["Le chat", "Le livreur", "Le portail"]],
          ],
        },
        redaction: {
          titre: "Un mot pour le livreur", mots: 20,
          consigne: "Tu ne seras pas chez toi demain. Laisse un mot sur la porte pour le livreur : dis qu'il n'y a personne, où laisser le colis, et comment te contacter.",
          points: [
            ["Dis bonjour", "^(hi|hello|dear|good morning)\\b", "Hello,"],
            ["Dis qu'il n'y a personne", "\\b(nobody|not (at )?home|no one|not here|not anybody|not going to be|i am at work)\\b", "Nobody is at home today."],
            ["Dis où laisser le colis", "\\b(put|leave|hide)\\b.*\\b(in|behind|under|next to|with|near|on|somewhere|to)\\b", "Please leave the parcel in the shed."],
            ["Dis comment te contacter", "\\b(call|text|ring|phone|number|contact|email)\\b", "You can call me."],
            ["Remercie-le", "\\b(thank you|thanks)\\b", "Thank you!"],
          ],
          modele: "Hello, I'm at work and nobody is at home today. Please leave the parcel in the shed, behind the house. Don't put it on the ground, it's wet! Call me if there is a problem. Thank you!",
          modeleFr: "Bonjour, je suis au travail et il n'y a personne à la maison aujourd'hui. Laissez le colis dans la cabane, derrière la maison, s'il vous plaît. Ne le posez pas par terre, c'est mouillé ! Appelez-moi s'il y a un problème. Merci !",
        },
      },
    ],
    mission: {
      titre: "Mission : le colis de la grand-mère", lieu: "La Poste de Maplewood", role: "au guichet quatre",
      lignes: [
        dit("Next, please! Oh, it's you! Yes, me again: the bank in the morning, the post office in the afternoon. What can I do for you?", "Au suivant ! Oh, c'est toi ! Oui, encore moi : la banque le matin, la poste l'après-midi. Qu'est-ce que je peux faire pour toi ?"),
        choix(["Hello, Émilie! I'd like to send this parcel to my grandmother.", "How nice! Where does she live?", "Comme c'est gentil ! Où habite-t-elle ?"],
          ["!I'd like to send this parcel at my grandmother.", "Close!", "La destination, c'est to : send a parcel to my grandmother."],
          ["!Send my grandmother.", "In a box? Poor grandmother!", "Tu envoies un colis à ta grand-mère : I'd like to send a parcel to my grandmother."]),
        libre("Dis où elle habite", "\\b(she|in|lives|my grandmother)\\b", "She lives in France.", "Lovely. Put it here, please… Three kilos! That's heavier than ten coffees. What does it contain?", "Super. Pose-le ici… Trois kilos ! C'est plus lourd que dix cafés. Que contient-il ?"),
        choix(["Some tea, some biscuits and an old photo.", "She's going to love it! Is anything fragile?", "Elle va adorer ! Il y a quelque chose de fragile ?"],
          ["It contains a teapot and two cups.", "She's going to love it! Is it fragile?", "Elle va adorer ! C'est fragile ?"],
          ["!It contains nothing something.", "A magic parcel?", "Choisis : nothing (rien) ou something (quelque chose), pas les deux."]),
        choix(["Yes, but I wrapped everything carefully.", "Good job. It's like Kristen's trains: first class or second class?", "Bien joué. C'est comme les trains de Kristen : première ou deuxième classe ? Ici, ça veut dire tarif rapide ou normal."],
          ["No, there isn't anything fragile.", "Good. First class or second class?", "Bien. Tarif rapide ou tarif normal ?"],
          ["!No, there isn't nothing fragile.", "Two negatives? Now I'm lost!", "Une seule négation : there isn't anything, ou there's nothing."]),
        libre("Demande combien de temps ça prend", "how long|when (will|does|is)|how many days", "How long does it take?", "First class takes three working days. Second class takes ten.", "Le tarif rapide prend trois jours ouvrés. Le normal, dix."),
        choix(["First class, please. Her birthday is on Friday.", "Then we have to hurry! Please fill in this form.", "Alors il faut se dépêcher ! Remplis ce formulaire, s'il te plaît."],
          ["!First class, please. She has ninety years.", "Ninety years… of what?", "Pour l'âge : She's ninety. Et ici, dis quand est son anniversaire."]),
        choix(["Sorry, what does \"sender\" mean?", "The sender is you! And your grandmother is the recipient.", "L'expéditeur, c'est toi ! Et ta grand-mère est la destinataire."],
          ["Which box do I tick?", "Tick \"present\". And you're the sender, so sign here.", "Coche « cadeau ». Et tu es l'expéditeur, alors signe ici."],
          ["!What means sender?", "I understand, but…", "La question complète : What does sender mean?"]),
        dit("Here's your receipt with the tracking number. I'll send it this afternoon.", "Voici ton reçu avec le numéro de suivi. Je l'envoie cet après-midi."),
        choix(["Thank you, Émilie. I'm going to call her tonight!", "Say hello from me! Next time, the coffee is on me.", "Dis-lui bonjour de ma part ! La prochaine fois, c'est moi qui t'offre le café."],
          ["!Thank you. I going call her tonight.", "Nearly!", "Il manque am et to : I'm going to call her."]),
      ],
    },
  });
})();
