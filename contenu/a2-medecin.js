// Vague 3, Maplewood (A2), quartier 2 : le cabinet médical, où Émilie est médecin. Format : voir a2-base.js.
(function () {
  const { trou, qcm, ordre, ecrire, lignes, dit, choix, libre } = window.A2;
  window.QUARTIERS_A2.push({
    id: "medecin", nom: "Le Cabinet médical", situation: "Le corps, dire ce qui ne va pas", niveau: "A2",
    guide: "emilie", dessin: "medecin", couleur: "#1c8f73",
    bonjour: ["Don't worry, I'm a good doctor!", "Ma blouse est neuve, mais j'ai toujours autant de patience. Ici, on apprend à dire où on a mal, à comprendre un conseil et à lire une ordonnance."],
    lecons: [
      {
        id: "medecin-1", titre: "Le corps", sousTitre: "my head hurts",
        notions: [
          { texte: "Pour dire où tu as mal, le plus simple : la partie du corps + <b>hurts</b> (fait mal) : <b>My head hurts</b>. S'il y en a plusieurs, pas de -s : <b>My feet hurt</b>. Et en anglais, on dit toujours à qui est le corps : <b>my</b> head, <b>your</b> hand… Jamais « the head » comme en français « j'ai mal à <i>la</i> tête ».", exemple: { en: "My back hurts today.", fr: "J'ai mal au dos aujourd'hui." },
            exos: [
              trou("My knee ___.", "J'ai mal au genou.", "hurts"),
              qcm("« J'ai mal aux yeux » se dit :", ["My eyes hurt.", "The eyes hurts me.", "I have bad to eyes."], "Plusieurs yeux : hurt, sans -s. Et on dit my."),
            ] },
          { texte: "Quelques mots changent complètement au pluriel, sans prendre de -s : <b>foot → feet</b> (pieds), <b>tooth → teeth</b> (dents). Tu en connais déjà : man → men, child → children. C'est comme « œil → yeux » en français : il faut juste les retenir.", exemple: { en: "Brush your teeth, please.", fr: "Brosse-toi les dents, s'il te plaît." },
            exos: [
              ecrire("deux pieds", ["two feet"], "Le double o devient double e."),
              qcm("Quel est le pluriel de « tooth » ?", ["teeth", "tooths", "teeths"]),
            ] },
        ],
        mots: `body | corps | Sport is good for the body. | Le sport est bon pour le corps.
head | tête | My head hurts. | J'ai mal à la tête.
face | visage | Wash your face. | Lave-toi le visage.
eye | œil | She's got blue eyes. | Elle a les yeux bleus.
ear | oreille | My left ear hurts. | J'ai mal à l'oreille gauche.
nose | nez | Your nose is red! | Ton nez est rouge !
mouth | bouche | Open your mouth, please. | Ouvrez la bouche, s'il vous plaît.
tooth | dent | I've got a bad tooth. | J'ai une mauvaise dent.
neck | cou | I wear a scarf around my neck. | Je porte une écharpe autour du cou.
shoulder | épaule | My bag hurts my shoulder. | Mon sac me fait mal à l'épaule.
arm | bras | I can't move my arm. | Je ne peux pas bouger le bras.
hand | main | Give me your hand. | Donne-moi la main.
finger | doigt | I've got ten fingers. | J'ai dix doigts.
back | dos | My back hurts in the morning. | J'ai mal au dos le matin.
chest | poitrine, torse | He's got a pain in his chest. | Il a une douleur à la poitrine.
stomach | ventre, estomac | My stomach is full. | J'ai le ventre plein.
leg | jambe | My legs are tired. | Mes jambes sont fatiguées.
knee | genou | This knee is bigger. | Ce genou est plus gros.
foot | pied | My left foot hurts. | J'ai mal au pied gauche.
hurt | faire mal | Does it hurt here? | Ça fait mal ici ?`,
        dialogue: {
          titre: "Où est-ce que ça fait mal ?", allure: 1.1, voix: { A: "emilie", B: "jack" },
          lignes: lignes(`A | Good morning, Jack. Yes, it's me: no trains today! What's the problem? | Bonjour, Jack. Oui, c'est moi : pas de trains aujourd'hui ! Quel est le problème ?
B | My back hurts, and my neck hurts too. | J'ai mal au dos, et au cou aussi.
A | Does it hurt here, between the shoulders? | Ça fait mal ici, entre les épaules ?
B | Ow! Yes, it does! | Aïe ! Oui !
A | Do you work at a desk all day? | Vous travaillez à un bureau toute la journée ?
B | No, I'm a waiter. But I sleep on my friend's sofa at the moment. | Non, je suis serveur. Mais je dors sur le canapé d'un ami en ce moment.
A | Jack, you don't need a doctor. You need a bed! I know a good hotel… | Jack, vous n'avez pas besoin d'un médecin. Vous avez besoin d'un lit ! Je connais un bon hôtel…`),
          questions: [
            ["Où Jack a-t-il mal ?", ["Au dos et au cou", "À la tête", "Aux pieds"]],
            ["D'où vient le problème ?", ["Il dort sur un canapé", "Il travaille à un bureau", "Il porte des sacs lourds"]],
          ],
        },
        lecture: {
          titre: "Bien s'asseoir au bureau",
          en: "Do you sit at a desk all day? Look at your body now. Your feet are on the floor. Your back is straight. Your shoulders are down. Your eyes are in front of the screen. Every hour, stand up and walk for two minutes. Your neck and your legs will say thank you!",
          fr: "Tu es assis à un bureau toute la journée ? Regarde ton corps maintenant. Tes pieds sont au sol. Ton dos est droit. Tes épaules sont basses. Tes yeux sont en face de l'écran. Toutes les heures, lève-toi et marche deux minutes. Ton cou et tes jambes te diront merci !",
          questions: [
            ["Que faut-il faire toutes les heures ?", ["Marcher deux minutes", "Boire un verre d'eau", "Fermer les yeux"]],
            ["Où doivent être les pieds ?", ["Au sol", "Sur la chaise", "Sous les jambes"]],
          ],
        },
      },
      {
        id: "medecin-2", titre: "Ça ne va pas", sousTitre: "I've got a headache",
        notions: [
          { texte: "Pour nommer ce que tu as, on dit <b>I've got a…</b> : <b>I've got a headache</b> (j'ai mal à la tête), <b>I've got a cough</b> (je tousse). Tu vois le mot <b>-ache</b> à la fin ? Il veut dire « mal » et se prononce « éïk » : head + ache, stomach + ache. Mais on dit <b>I've got flu</b>, sans « a ».", exemple: { en: "I've got a headache and a sore throat.", fr: "J'ai mal à la tête et à la gorge." },
            exos: [
              trou("I've got ___ cough.", "Je tousse.", "a"),
              ecrire("J'ai mal au ventre. (avec -ache)", ["I've got a stomach ache", "I have got a stomach ache", "I have a stomach ache", "I've got a stomachache"], "I've got a stomach…"),
            ] },
          { texte: "Pour l'état général, on utilise <b>feel</b> (se sentir) + un adjectif : <b>I feel tired</b>, <b>I feel sick</b>. Pas de « me » comme dans « je <i>me</i> sens » : I feel, c'est tout. Avec he ou she : <b>she feels</b>. Et la question qu'on te posera : <b>How do you feel?</b>", exemple: { en: "How do you feel? I feel weak.", fr: "Comment vous sentez-vous ? Je me sens faible." },
            exos: [
              qcm("« Je me sens mieux » se dit :", ["I feel better.", "I feel me better.", "I'm feel better."], "Feel n'a pas besoin de « me »."),
              ordre("Comment vous sentez-vous aujourd'hui ?", "How do you feel today?", "are"),
            ] },
        ],
        mots: `ill | malade | She's ill, so she's in bed. | Elle est malade, alors elle est au lit.
sick | malade, qui a envie de vomir | I feel sick on boats. | J'ai mal au cœur en bateau.
headache | mal de tête | I've got a terrible headache. | J'ai un terrible mal de tête.
stomach ache | mal de ventre | He's got a stomach ache. | Il a mal au ventre.
sore throat | mal de gorge | Tea is good for a sore throat. | Le thé, c'est bon pour le mal de gorge.
cough | toux, tousser | I cough all night. | Je tousse toute la nuit.
fever | fièvre | The baby has a fever. | Le bébé a de la fièvre.
flu | grippe | My flatmate has got flu. | Mon colocataire a la grippe.
pain | douleur | I've got a pain in my leg. | J'ai une douleur à la jambe.
dizzy | qui a la tête qui tourne | I feel dizzy when I get up. | J'ai la tête qui tourne quand je me lève.
weak | faible | I feel very weak today. | Je me sens très faible aujourd'hui.
feel | se sentir | How do you feel now? | Comment te sens-tu maintenant ?
runny nose | nez qui coule | The child has a runny nose. | L'enfant a le nez qui coule.
sneeze | éternuer | I sneeze near cats. | J'éternue près des chats.
allergy | allergie | I have a nut allergy. | J'ai une allergie aux fruits à coque.
allergic | allergique | I'm allergic to eggs. | Je suis allergique aux œufs.
symptom | symptôme | What are your symptoms? | Quels sont vos symptômes ?
tissue | mouchoir en papier | Do you need a tissue? | Tu as besoin d'un mouchoir ?
worried | inquiet | I'm worried about my son. | Je suis inquiet pour mon fils.
catch | attraper | Children often catch colds. | Les enfants attrapent souvent des rhumes.`,
        dialogue: {
          titre: "Au téléphone avec le cabinet", allure: 1.1, voix: { A: "emilie", B: "priya" },
          lignes: lignes(`B | Hello, doctor. I'm worried about my daughter. She's ill. | Bonjour, docteur. Je suis inquiète pour ma fille. Elle est malade.
A | I'm sorry to hear that. What are her symptoms? | Je suis désolée. Quels sont ses symptômes ?
B | She's got a sore throat and a runny nose. And she sneezes all the time. | Elle a mal à la gorge et le nez qui coule. Et elle éternue tout le temps.
A | Has she got a fever? | Elle a de la fièvre ?
B | No, she hasn't. | Non.
A | Is she allergic to anything? | Elle est allergique à quelque chose ?
B | Hmm… We've got a new cat. She sleeps with him every night! | Hmm… On a un nouveau chat. Elle dort avec lui toutes les nuits !
A | Ah! I love cats, but maybe this isn't a cold. Come and see me this afternoon. | Ah ! J'adore les chats, mais ce n'est peut-être pas un rhume. Venez me voir cet après-midi.`),
          questions: [
            ["Quel symptôme la fille n'a-t-elle PAS ?", ["De la fièvre", "Mal à la gorge", "Le nez qui coule"]],
            ["Qu'est-ce qui la rend peut-être malade ?", ["Le chat", "L'école", "Un gâteau aux œufs"]],
          ],
        },
        redaction: {
          titre: "Prévenir ton chef", mots: 18,
          consigne: "Tu es malade et tu ne peux pas aller travailler. Écris un message à ton chef, Sam : dis que tu es malade, donne 2 symptômes, et dis que tu restes à la maison.",
          points: [
            ["Dis bonjour à Sam", "^(hi|hello|dear|good morning)\\b", "Hi Sam,"],
            ["Dis que tu es malade", "\\b(ill|sick|not well)\\b", "I'm sorry, I'm ill today."],
            ["Donne au moins un symptôme avec I've got ou I feel", "\\bi (have|have got|feel) (a |an |very |really |so |the )?\\w+|\\bhurts?\\b", "I've got a headache and I feel weak."],
            ["Dis que tu restes à la maison ou que tu ne viens pas", "\\b(stay|staying|at home|in bed|can not (come|work|go))\\b", "I can't come to work today."],
          ],
          modele: "Hi Sam, I'm sorry, I'm ill today. I've got a fever and a sore throat, and I feel very weak. I can't come to work. I'm staying in bed. See you soon!",
          modeleFr: "Salut Sam, je suis désolé, je suis malade aujourd'hui. J'ai de la fièvre et mal à la gorge, et je me sens très faible. Je ne peux pas venir travailler. Je reste au lit. À bientôt !",
        },
      },
      {
        id: "medecin-3", titre: "Les bons conseils", sousTitre: "you should rest",
        notions: [
          { texte: "Pour donner un conseil, il y a un mot magique : <b>should</b> (tu devrais). <b>You should rest</b> = tu devrais te reposer. Pour déconseiller : <b>shouldn't</b>. Should ne change jamais, même avec he ou she, et le verbe derrière reste tout nu : pas de -s, pas de to.", exemple: { en: "You should drink more water.", fr: "Tu devrais boire plus d'eau." },
            exos: [
              qcm("« Elle devrait dormir plus » se dit :", ["She should sleep more.", "She shoulds sleep more.", "She should to sleep more."], "Should ne prend pas de -s, et pas de to derrière."),
              trou("You ___ smoke.", "Tu ne devrais pas fumer.", "shouldn't", "should not"),
            ] },
          { texte: "Pour demander un conseil, on inverse : <b>Should I…?</b> ou <b>What should I do?</b> (Qu'est-ce que je devrais faire ?). Et attention à <b>advice</b> (des conseils) : comme furniture, il ne se compte pas. On dit <b>some advice</b>, jamais « an advice » ni « advices ».", exemple: { en: "What should I do, doctor?", fr: "Qu'est-ce que je devrais faire, docteur ?" },
            exos: [
              ordre("Est-ce que je devrais rester au lit ?", "Should I stay in bed?", "do"),
              qcm("« Un bon conseil » se dit :", ["good advice", "a good advice", "good advices"], "Advice ne se compte pas : ni a, ni -s."),
            ] },
        ],
        mots: `should | devrais, devrait | You should go home. | Tu devrais rentrer chez toi.
shouldn't | ne devrais pas | You shouldn't work so late. | Tu ne devrais pas travailler si tard.
advice | conseils | Thank you for your advice. | Merci pour tes conseils.
rest | se reposer, repos | You need to rest. | Tu as besoin de te reposer.
stress | stress | There's a lot of stress at work. | Il y a beaucoup de stress au travail.
healthy | sain, en bonne santé | Fruit is healthy. | Les fruits, c'est sain.
unhealthy | mauvais pour la santé | Chips every day is unhealthy. | Des frites tous les jours, c'est mauvais pour la santé.
alcohol | alcool | I don't drink alcohol. | Je ne bois pas d'alcool.
cigarette | cigarette | No cigarettes in here, please. | Pas de cigarettes ici, s'il vous plaît.
give up | arrêter (une habitude) | I want to give up sugar. | Je veux arrêter le sucre.
avoid | éviter | Avoid coffee in the evening. | Évitez le café le soir.
breathe | respirer | Breathe slowly. | Respirez lentement.
air | air | I need some fresh air. | J'ai besoin d'air frais.
habit | habitude | It's a bad habit. | C'est une mauvaise habitude.
health | santé | Walking is good for your health. | La marche est bonne pour la santé.
idea | idée | That's a good idea! | C'est une bonne idée !
important | important | Sleep is very important. | Le sommeil est très important.
try | essayer | Try this tea, it helps. | Essaie ce thé, ça aide.
instead | à la place | Drink water instead. | Bois de l'eau à la place.
asleep | endormi | The children are asleep. | Les enfants sont endormis.`,
        dialogue: {
          titre: "Ben ne dort plus", allure: 1.1, voix: { A: "emilie", B: "ben" },
          lignes: lignes(`B | Doctor, I can't sleep. I'm awake until three every night. | Docteur, je n'arrive pas à dormir. Je suis réveillé jusqu'à trois heures toutes les nuits.
A | Do you drink a lot of coffee? | Vous buvez beaucoup de café ?
B | Yes, six or seven cups a day. | Oui, six ou sept tasses par jour.
A | Seven? I love coffee too, but you should drink less, and you shouldn't have any after lunch. | Sept ? Moi aussi, j'adore le café, mais vous devriez en boire moins, et ne pas en prendre après le déjeuner.
B | OK. What should I do in the evening? I usually look at my phone. | D'accord. Qu'est-ce que je devrais faire le soir ? D'habitude, je regarde mon téléphone.
A | Try a book instead. Train timetables work well too! And open the window: fresh air helps. | Essayez un livre à la place. Les horaires de train, ça marche bien aussi ! Et ouvrez la fenêtre : l'air frais, ça aide.
B | Thank you for the advice. Can I have a coffee now? | Merci pour les conseils. Je peux avoir un café maintenant ?
A | Ben! | Ben !`),
          questions: [
            ["Quel est le problème de Ben ?", ["Il n'arrive pas à dormir", "Il a mal au ventre", "Il est allergique au café"]],
            ["Que devrait-il faire le soir ?", ["Lire un livre", "Regarder son téléphone", "Boire un café"]],
          ],
        },
        lecture: {
          titre: "L'affiche de la salle d'attente",
          en: "Five easy ideas for your health. One: walk for thirty minutes every day. Two: drink water instead of lemonade. Three: eat five fruits or vegetables a day. Four: go to bed before eleven. Five: laugh with your friends! You shouldn't try everything today. Start with one good habit, then add another one next month.",
          fr: "Cinq idées faciles pour votre santé. Un : marchez trente minutes tous les jours. Deux : buvez de l'eau à la place de la limonade. Trois : mangez cinq fruits ou légumes par jour. Quatre : couchez-vous avant onze heures. Cinq : riez avec vos amis ! Vous ne devriez pas tout essayer aujourd'hui. Commencez par une bonne habitude, puis ajoutez-en une autre le mois prochain.",
          questions: [
            ["Par combien d'habitudes faut-il commencer ?", ["Une", "Cinq", "Trois"]],
            ["Que faut-il boire ?", ["De l'eau", "De la limonade", "Du café"]],
          ],
        },
      },
      {
        id: "medecin-4", titre: "À la pharmacie", sousTitre: "twice a day, you must",
        notions: [
          { texte: "<b>Must</b> est plus fort que should. Should, c'est un conseil d'ami ; <b>must</b>, c'est une règle : <b>You must take this medicine</b> (vous devez prendre ce médicament). <b>Mustn't</b> = interdit : <b>You mustn't drive</b>. Attention, ne confonds pas : mustn't = interdit ; don't have to = pas obligé.", exemple: { en: "You mustn't drink alcohol with these pills.", fr: "Vous ne devez pas boire d'alcool avec ces comprimés." },
            exos: [
              qcm("« Vous ne devez pas conduire » (c'est interdit) :", ["You mustn't drive.", "You don't have to drive.", "You must not to drive."], "Interdit = mustn't. Don't have to = pas obligé."),
              trou("You ___ take this before breakfast.", "Vous devez prendre ceci avant le petit-déjeuner.", "must"),
            ] },
          { texte: "Pour dire combien de fois : <b>once</b> (une fois), <b>twice</b> (deux fois), puis c'est tout simple : <b>three times</b>, <b>four times</b>… Ensuite, « par jour » se dit <b>a day</b> : <b>twice a day</b> (deux fois par jour), <b>once a week</b> (une fois par semaine). La question : <b>How often?</b>", exemple: { en: "Take one pill three times a day.", fr: "Prenez un comprimé trois fois par jour." },
            exos: [
              ecrire("deux fois par jour", ["twice a day", "two times a day"], "twice…"),
              qcm("« How often? » veut dire :", ["Combien de fois ? Tous les combien ?", "Combien ça coûte ?", "Depuis quand ?"]),
            ] },
        ],
        mots: `pharmacy | pharmacie | The pharmacy closes at seven. | La pharmacie ferme à sept heures.
pharmacist | pharmacien, pharmacienne | Ask the pharmacist for help. | Demandez de l'aide au pharmacien.
medicine | médicament | Take your medicine, please. | Prends ton médicament, s'il te plaît.
pill | comprimé, pilule | Take one pill after lunch. | Prenez un comprimé après le déjeuner.
syrup | sirop | This syrup is for your cough. | Ce sirop est pour votre toux.
plaster | pansement | I need a plaster for my finger. | J'ai besoin d'un pansement pour mon doigt.
bandage | bandage | The bandage is too tight. | Le bandage est trop serré.
prescription | ordonnance | Have you got a prescription? | Vous avez une ordonnance ?
dose | dose | Don't take a double dose. | Ne prenez pas une double dose.
once | une fois | Once a week is enough. | Une fois par semaine, ça suffit.
twice | deux fois | I brush my teeth twice a day. | Je me brosse les dents deux fois par jour.
must | devoir (obligation forte) | You must finish the box. | Vous devez finir la boîte.
mustn't | ne pas devoir (interdit) | You mustn't drive today. | Vous ne devez pas conduire aujourd'hui.
swallow | avaler | I can't swallow big pills. | Je n'arrive pas à avaler les gros comprimés.
side effect | effet secondaire | Are there any side effects? | Il y a des effets secondaires ?
painkiller | antidouleur | I need a painkiller for my back. | J'ai besoin d'un antidouleur pour mon dos.
thermometer | thermomètre | The thermometer says thirty-nine. | Le thermomètre indique trente-neuf.
vitamin | vitamine | Oranges have a lot of vitamin C. | Les oranges ont beaucoup de vitamine C.
drops | gouttes | Two drops in each eye. | Deux gouttes dans chaque œil.
label | étiquette | Read the label on the bottle. | Lisez l'étiquette sur le flacon.`,
        dialogue: {
          titre: "Deux fois par jour", allure: 1.1, voix: { A: "pharmacien", B: "lucy" },
          lignes: lignes(`B | Hello. Here's my prescription. | Bonjour. Voici mon ordonnance.
A | Thank you. So, this is the syrup for your cough. Take it twice a day. | Merci. Alors, voici le sirop pour votre toux. Prenez-le deux fois par jour.
B | Before or after meals? | Avant ou après les repas ?
A | After meals. And these pills are for the fever. One pill, three times a day. | Après les repas. Et ces comprimés sont pour la fièvre. Un comprimé, trois fois par jour.
B | Are there any side effects? | Il y a des effets secondaires ?
A | They can make you sleepy, so you mustn't drive. | Ils peuvent donner envie de dormir, alors vous ne devez pas conduire.
B | OK. And how long should I take them for? | D'accord. Et je devrais les prendre pendant combien de temps ?
A | Five days. You must finish the box, even if you feel better. | Cinq jours. Vous devez finir la boîte, même si vous vous sentez mieux.`),
          questions: [
            ["Combien de fois par jour faut-il prendre le sirop ?", ["Deux fois", "Trois fois", "Une fois"]],
            ["Pourquoi Lucy ne doit-elle pas conduire ?", ["Les comprimés donnent sommeil", "Elle a mal au bras", "Elle tousse trop"]],
          ],
        },
        redaction: {
          titre: "Des conseils pour Liam", mots: 20,
          consigne: "Liam a la grippe. Écris-lui un message : souhaite-lui bon courage ou demande comment il va, donne-lui deux conseils (should, shouldn't, must) et propose ton aide.",
          points: [
            ["Dis bonjour ou demande comment il va", "^(hi|hello|hey|dear)\\b|\\bhow (are you|do you feel)\\b", "Hi Liam, how do you feel?"],
            ["Donne un conseil avec should ou must", "\\b(should|must)\\b", "You should stay in bed."],
            ["Donne un deuxième conseil", "\\b(should|must|try|do not|drink|take|avoid|sleep|rest)\\b.*\\b(should|must|try|do not|drink|take|avoid|sleep|rest|and)\\b", "You must drink a lot of water."],
            ["Propose ton aide", "\\b(i can|can i|do you need|would you like|call me|help)\\b", "I can go to the pharmacy for you."],
          ],
          modele: "Hi Liam, how do you feel today? You should stay in bed and drink a lot of tea. You shouldn't go to work! I can go to the pharmacy for you. Call me!",
          modeleFr: "Salut Liam, comment te sens-tu aujourd'hui ? Tu devrais rester au lit et boire beaucoup de thé. Tu ne devrais pas aller travailler ! Je peux aller à la pharmacie pour toi. Appelle-moi !",
        },
      },
      {
        id: "medecin-5", titre: "Hier, à l'hôpital", sousTitre: "I was, they were",
        notions: [
          { texte: "Voici ton premier temps du passé ! Le passé de <b>be</b> n'a que deux formes : <b>was</b> pour I, he, she, it et <b>were</b> pour you, we, they. <b>I was ill</b> = j'étais malade (ou « j'ai été malade »). Une seule forme en anglais pour deux temps français : c'est plus simple que chez nous !", exemple: { en: "I was at home yesterday. You were at work.", fr: "J'étais à la maison hier. Tu étais au travail." },
            exos: [
              trou("They ___ very tired last night.", "Ils étaient très fatigués hier soir.", "were"),
              qcm("« Elle était à l'hôpital » se dit :", ["She was in hospital.", "She were in hospital.", "She is in hospital."], "She → was."),
            ] },
          { texte: "Pour dire « pas » : <b>wasn't</b>, <b>weren't</b>. Pour poser la question, on inverse : <b>Were you ill?</b> Et pour situer dans le passé : <b>last night</b> (hier soir), <b>last week</b> (la semaine dernière), et <b>ago</b> (il y a), qui se met <b>après</b> la durée : <b>two days ago</b> = il y a deux jours.", exemple: { en: "Were you ill last week? Yes, I was.", fr: "Tu étais malade la semaine dernière ? Oui." },
            exos: [
              ecrire("il y a trois jours", ["three days ago"], "La durée d'abord, puis ago."),
              ordre("Où étais-tu hier soir ?", "Where were you last night?", "was"),
              qcm("« Je n'étais pas seul » se dit :", ["I wasn't alone.", "I didn't was alone.", "I weren't alone."], "Avec be, pas besoin de didn't."),
            ] },
        ],
        mots: `were | étais, étiez, étaient | We were at the hospital. | Nous étions à l'hôpital.
last | dernier | I was ill last week. | J'étais malade la semaine dernière.
ago | il y a (une durée) | It was two days ago. | C'était il y a deux jours.
born | né | I was born in Lyon. | Je suis né à Lyon.
ambulance | ambulance | The ambulance was very fast. | L'ambulance était très rapide.
emergency | urgence | Call this number in an emergency. | Appelez ce numéro en cas d'urgence.
patient | patient, patiente | The patient is in room six. | Le patient est dans la chambre six.
nurse | infirmier, infirmière | The nurse was very nice. | L'infirmière était très gentille.
operation | opération | The operation was this morning. | L'opération était ce matin.
serious | grave, sérieux | Don't worry, it isn't serious. | Ne vous inquiétez pas, ce n'est pas grave.
lucky | chanceux | You were very lucky! | Tu as eu beaucoup de chance !
afraid | qui a peur | I'm afraid of needles. | J'ai peur des aiguilles.
nervous | nerveux, stressé | He was nervous before the exam. | Il était stressé avant l'examen.
brave | courageux | Your son was very brave. | Votre fils a été très courageux.
kind | gentil | The doctors were kind to me. | Les médecins étaient gentils avec moi.
blood | sang | There was blood on my shirt. | Il y avait du sang sur ma chemise.
injection | piqûre | The injection doesn't hurt. | La piqûre ne fait pas mal.
see | voir | Can I see the doctor today? | Je peux voir le médecin aujourd'hui ?
waiting room | salle d'attente | The waiting room was full. | La salle d'attente était pleine.
appointment | rendez-vous (médecin, banque) | I've got an appointment at ten. | J'ai rendez-vous à dix heures.`,
        dialogue: {
          titre: "Où étais-tu ?", allure: 1.1, voix: { A: "kira", B: "sam" },
          lignes: lignes(`A | Sam! Where were you yesterday? You weren't at the gym. | Sam ! Tu étais où hier ? Tu n'étais pas à la salle de sport.
B | I was at the hospital with my son. | J'étais à l'hôpital avec mon fils.
A | Oh no! Was it serious? | Oh non ! C'était grave ?
B | No, it was his ear. But the waiting room was full. We were there for five hours! | Non, c'était son oreille. Mais la salle d'attente était pleine. On y est restés cinq heures !
A | Five hours! Was he afraid? | Cinq heures ! Il a eu peur ?
B | No, he was very brave. The nurse was funny and kind. | Non, il a été très courageux. L'infirmière était drôle et gentille.
A | Good for him! And you? | Bravo à lui ! Et toi ?
B | Me? There was an injection… I was on the floor. | Moi ? Il y a eu une piqûre… J'étais par terre.`),
          questions: [
            ["Pourquoi Sam était-il à l'hôpital ?", ["Pour l'oreille de son fils", "Pour une opération", "Pour voir une amie infirmière"]],
            ["Qui a eu un problème avec la piqûre ?", ["Sam", "Son fils", "L'infirmière"]],
          ],
        },
        lecture: {
          titre: "La carte de l'hôpital",
          en: "My name is Rose and I am eighty-one. I was born in Maplewood in a small house next to the river. Two weeks ago, I was in hospital for an operation on my eyes. I was nervous, but the doctors were kind, and the food wasn't bad! My children were with me every day. Now I can read my books again. I'm a very lucky woman.",
          fr: "Je m'appelle Rose et j'ai quatre-vingt-un ans. Je suis née à Maplewood, dans une petite maison à côté de la rivière. Il y a deux semaines, j'étais à l'hôpital pour une opération des yeux. J'étais stressée, mais les médecins étaient gentils, et la nourriture n'était pas mauvaise ! Mes enfants étaient avec moi tous les jours. Maintenant, je peux de nouveau lire mes livres. J'ai beaucoup de chance.",
          questions: [
            ["Pourquoi Rose était-elle à l'hôpital ?", ["Pour ses yeux", "Pour ses jambes", "Pour son cœur"]],
            ["Quand était-ce ?", ["Il y a deux semaines", "Hier", "Il y a deux ans"]],
          ],
        },
      },
      {
        id: "medecin-6", titre: "Que s'est-il passé ?", sousTitre: "I slipped, I called",
        notions: [
          { texte: "Pour raconter une action finie, on ajoute <b>-ed</b> au verbe : <b>call → called</b>, <b>help → helped</b>. Et c'est pareil pour tout le monde : I called, she called, they called. Une seule terminaison, zéro conjugaison ! Si le verbe finit déjà par -e, on ajoute juste -d : <b>move → moved</b>.", exemple: { en: "I called the doctor yesterday.", fr: "J'ai appelé le médecin hier." },
            exos: [
              ecrire("J'ai travaillé hier.", ["I worked yesterday", "Yesterday I worked"], "work + ed"),
              qcm("« Elle a aidé ma mère » se dit :", ["She helped my mother.", "She has help my mother.", "She helpeds my mother."], "-ed pour tout le monde, sans -s."),
            ] },
          { texte: "Deux petites règles d'orthographe : si le verbe finit par consonne + y, le y devient i : <b>carry → carried</b>. S'il est court avec une seule voyelle, on double la fin : <b>slip → slipped</b>, <b>stop → stopped</b>. À l'oral, -ed se dit souvent juste « t » ou « d » : stopped se prononce « stopt ».", exemple: { en: "He slipped on the stairs.", fr: "Il a glissé dans l'escalier." },
            exos: [
              qcm("Quel est le passé de « carry » ?", ["carried", "carryed", "carryd"], "Consonne + y : le y devient i."),
              trou("The bus ___ in front of the hospital. (stop)", "Le bus s'est arrêté devant l'hôpital.", "stopped"),
            ] },
        ],
        mots: `happen | se passer, arriver | What happened to your hand? | Qu'est-il arrivé à ta main ?
accident | accident | There was an accident on the road. | Il y a eu un accident sur la route.
slip | glisser | I slipped on the wet floor. | J'ai glissé sur le sol mouillé.
ankle | cheville | My ankle is very big! | Ma cheville est énorme !
wrist | poignet | She can't move her wrist. | Elle ne peut pas bouger le poignet.
bone | os | The bone isn't broken. | L'os n'est pas cassé.
burn | brûler, brûlure | I burned my hand on the oven. | Je me suis brûlé la main avec le four.
cut | couper, coupure | It's only a small cut. | C'est juste une petite coupure.
swollen | enflé | His knee is swollen. | Son genou est enflé.
injured | blessé | Two people were injured. | Deux personnes ont été blessées.
bruise | un bleu | I've got a big bruise on my leg. | J'ai un gros bleu à la jambe.
carry | porter | Don't carry that heavy box! | Ne porte pas cette boîte lourde !
touch | toucher | Don't touch it! | N'y touche pas !
move | bouger, déménager | Can you move your fingers? | Vous pouvez bouger les doigts ?
suddenly | soudain | Suddenly, the light stopped working. | Soudain, la lumière a arrêté de marcher.
X-ray | radio (du corps) | You need an X-ray. | Il vous faut une radio.
crutches | béquilles | I walked with crutches for a month. | J'ai marché avec des béquilles pendant un mois.
recover | se remettre, guérir | She recovered in two weeks. | Elle s'est remise en deux semaines.
ladder | échelle | The ladder moved. | L'échelle a bougé.
helmet | casque | Always wear a helmet on your bike. | Porte toujours un casque à vélo.`,
        dialogue: {
          titre: "Une échelle et un chat", allure: 1.1, voix: { A: "emilie", B: "mark" },
          lignes: lignes(`A | Hello, Mark. What happened? | Salut, Mark. Qu'est-ce qui s'est passé ?
B | I had an accident in the garden. I was on a ladder. | J'ai eu un accident dans le jardin. J'étais sur une échelle.
A | And you slipped? | Et tu as glissé ?
B | No! Your cat jumped on my head! | Non ! Ton chat m'a sauté sur la tête !
A | My cat? Oh dear. Your ankle is very swollen. Can you move your foot? | Mon chat ? Oh là là. Ta cheville est très enflée. Tu peux bouger le pied ?
B | A little. Ow! Don't touch it! | Un peu. Aïe ! N'y touche pas !
A | Sorry. You need an X-ray. Who helped you? | Pardon. Il te faut une radio. Qui t'a aidé ?
B | Nobody helped me. But the cat watched me for an hour. | Personne ne m'a aidé. Mais le chat m'a regardé pendant une heure.`),
          questions: [
            ["Pourquoi Mark est-il tombé ?", ["À cause d'un chat", "Il a glissé sur l'herbe", "L'échelle était cassée"]],
            ["Qu'est-ce qui est enflé ?", ["Sa cheville", "Son poignet", "Sa tête"]],
          ],
        },
        redaction: {
          titre: "Raconte un petit accident", mots: 22,
          consigne: "Raconte un petit accident (vrai ou inventé) : quand et où tu étais, ce qui s'est passé, et comment tu vas maintenant. Mets les verbes au passé !",
          points: [
            ["Dis quand", "\\b(yesterday|last \\w+|ago|this morning|on \\w+day)\\b", "Last week, I was in the kitchen."],
            ["Dis où tu étais, avec was", "\\bwas\\b", "I was in the garden."],
            ["Raconte une action au passé, avec -ed", "\\b\\w{2,}ed\\b|\\b(cut|hurt|broke|fell|burnt|went|had)\\b", "I slipped on the wet floor."],
            ["Dis comment ça va maintenant", "\\b(now|today|better|ok|fine|still|recovered)\\b", "I feel better now."],
          ],
          modele: "Last Saturday, I was in the kitchen. The floor was wet and I slipped. I hurt my knee and I called my sister. She helped me. I've got a big bruise, but I feel better now.",
          modeleFr: "Samedi dernier, j'étais dans la cuisine. Le sol était mouillé et j'ai glissé. Je me suis fait mal au genou et j'ai appelé ma sœur. Elle m'a aidé. J'ai un gros bleu, mais je me sens mieux maintenant.",
        },
      },
    ],
    mission: {
      titre: "Mission : chez le médecin", lieu: "Cabinet médical de Maplewood", role: "ta médecin",
      lignes: [
        dit("Hello again! Here, people call me Doctor Émilie. Please sit down. How do you feel today?", "Re-bonjour ! Ici, on m'appelle docteur Émilie. Assieds-toi, je t'en prie. Comment te sens-tu aujourd'hui ?"),
        choix(["Not very well. I feel weak and I've got a headache.", "I'm sorry to hear that. In Rosebury, you were never ill! Have you got a fever?", "Désolée de l'apprendre. À Rosebury, tu n'étais jamais malade ! Tu as de la fièvre ?"],
          ["!I am headache.", "You are… a headache?", "I am = je suis. Pour une douleur : I've got a headache."],
          ["!I feel me bad.", "Hmm, I think I understand.", "Feel n'a pas besoin de « me » : I feel ill, ou I don't feel well."]),
        choix(["Yes, I have. It was thirty-nine last night.", "Thirty-nine? That's a bus, not a temperature! When did it start?", "Trente-neuf ? C'est un numéro de bus, pas une température ! Quand est-ce que ça a commencé ?"],
          ["No, but I cough a lot.", "I see. When did it start?", "Je vois. Quand est-ce que ça a commencé ?"],
          ["!Yes, I am fever.", "Sorry?", "La fièvre, on l'a : I've got a fever."]),
        libre("Dis quand ça a commencé (hier, il y a deux jours…)", "\\b(ago|yesterday|last \\w+|on \\w+day|this morning)\\b", "Two days ago.", "OK. Open your mouth, please… Your throat is as red as a London bus. Does it hurt here?", "D'accord. Ouvre la bouche… Ta gorge est aussi rouge qu'un bus de Londres. Ça fait mal ici ?"),
        choix(["Yes, it hurts a lot!", "Sorry! It isn't serious. It's flu.", "Pardon ! Ce n'est pas grave. C'est la grippe."],
          ["!Yes, it hurt me the throat.", "I think that's a yes!", "On dit : My throat hurts, ou simplement : Yes, it hurts."]),
        dit("Here's your prescription. It's like a train ticket: don't lose it! Take one pill three times a day, after meals.", "Voici ton ordonnance. C'est comme un billet de train : ne la perds pas ! Prends un comprimé trois fois par jour, après les repas."),
        libre("Demande un conseil avec « should » (travailler, rester au lit…)", "\\bshould i\\b|what should", "Should I stay in bed?", "Yes, you should rest for three days. And you mustn't go to work.", "Oui, tu devrais te reposer trois jours. Et tu ne dois pas aller travailler."),
        choix(["OK. Are there any side effects?", "You can feel sleepy, so don't drive.", "Tu peux avoir sommeil, alors ne conduis pas."],
          ["Can I drink alcohol with the pills?", "No, you mustn't! Drink water or tea instead.", "Non, surtout pas ! Bois plutôt de l'eau ou du thé."],
          ["!I must to not drive?", "Nearly!", "Après must, pas de to : I mustn't drive."]),
        choix(["Thank you for your advice, doctor.", "You're welcome, neighbour. Get well soon!", "De rien, voisin. Remets-toi vite !"],
          ["!Thank you for your advices.", "One piece of advice, or ten: it's always advice!", "Advice ne prend jamais de -s."]),
      ],
    },
  });
})();
