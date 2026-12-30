// Vague 3, Maplewood (A2), quartier 6 : l'aéroport, où Kira est hôtesse de l'air. Format : voir a2-base.js.
(function () {
  const { trou, qcm, ordre, ecrire, lignes, dit, choix, libre } = window.A2;
  window.QUARTIERS_A2.push({
    id: "aeroport", nom: "L'Aéroport", situation: "Voyager, l'enregistrement, la douane", niveau: "A2",
    guide: "kira", dessin: "aeroport", couleur: "#5b6ee1",
    bonjour: ["Ready for take-off?", "Tu as déjà ta tenue, elle vient de ma boutique ! Il te manque juste les mots pour l'enregistrement, la sécurité et l'avion."],
    lecons: [
      {
        id: "aero-1", titre: "Préparer le voyage", sousTitre: "I'm flying on Monday",
        notions: [
          { texte: "Tu connais <b>I'm cooking</b> (là, maintenant). La même forme sert aussi pour un rendez-vous <b>déjà fixé</b> dans le futur, si tu donnes la date : <b>I'm flying on Monday</b> (je prends l'avion lundi). C'est comme en français : « je pars demain » parle du futur avec un présent.", exemple: { en: "We're leaving at six tomorrow.", fr: "On part à six heures demain." },
            exos: [
              trou("I'm ___ my sister on Friday. (meet)", "Je retrouve ma sœur vendredi.", "meeting"),
              qcm("Ton billet est acheté pour samedi. Tu dis :", ["I'm flying on Saturday.", "I fly now Saturday.", "I flying on Saturday."], "Am + -ing + la date."),
            ] },
          { texte: "Pour demander à quelqu'un ses projets : <b>What are you doing tonight?</b> (Tu fais quoi ce soir ?). Et pour les étapes d'un voyage, retiens les petits mots : <b>leave from</b> (partir de), <b>arrive in</b> une ville, <b>arrive at</b> un lieu précis (the airport). Jamais « arrive to » !", exemple: { en: "We arrive in Lisbon at noon.", fr: "Nous arrivons à Lisbonne à midi." },
            exos: [
              qcm("Complète : We arrived ___ the airport early.", ["at", "to", "in"], "Un lieu précis : at. Jamais to."),
              ordre("Que fais-tu ce week-end ?", "What are you doing this weekend?", "do"),
            ] },
        ],
        mots: `flight | vol | Our flight is at ten. | Notre vol est à dix heures.
fly | voler, prendre l'avion | I'm flying to Rome on Monday. | Je m'envole pour Rome lundi.
airport | aéroport | How do I get to the airport? | Comment je vais à l'aéroport ?
airline | compagnie aérienne | It's a cheap airline. | C'est une compagnie pas chère.
travel | voyager | I love travelling by train. | J'adore voyager en train.
destination | destination | What's your destination? | Quelle est votre destination ?
direct | direct | Is it a direct flight? | C'est un vol direct ?
seat | siège, place | I'd like a window seat. | Je voudrais une place côté fenêtre.
pack | faire sa valise, emballer | I always pack at the last minute. | Je fais toujours ma valise à la dernière minute.
guidebook | guide (le livre) | I bought a guidebook of Lisbon. | J'ai acheté un guide de Lisbonne.
visa | visa | Do I need a visa? | J'ai besoin d'un visa ?
departure | départ | Departure is at seven. | Le départ est à sept heures.
arrival | arrivée | What's the arrival time? | Quelle est l'heure d'arrivée ?
backpack | sac à dos | My backpack is too heavy. | Mon sac à dos est trop lourd.
charger | chargeur | Don't forget your phone charger! | N'oublie pas ton chargeur de téléphone !
toothbrush | brosse à dents | I forgot my toothbrush. | J'ai oublié ma brosse à dents.
cancel | annuler | They cancelled our flight. | Ils ont annulé notre vol.
confirm | confirmer | Please confirm your booking. | Confirmez votre réservation, s'il vous plaît.
sun cream | crème solaire | You need sun cream at the beach. | Il te faut de la crème solaire à la plage.
camera | appareil photo | This camera is very old. | Cet appareil photo est très vieux.`,
        dialogue: {
          titre: "La valise d'Émilie", allure: 1.16, voix: { A: "emilie", B: "kira" },
          lignes: lignes(`A | We're flying to Lisbon tomorrow! Have you packed? | On s'envole pour Lisbonne demain ! Tu as fait ta valise ?
B | Of course. One small backpack, and my uniform. And you? | Bien sûr. Un petit sac à dos, et mon uniforme. Et toi ?
A | Two suitcases. I need my books, my coffee machine… | Deux valises. J'ai besoin de mes livres, de ma machine à café…
B | Your coffee machine? Émilie, we're going for four days! | Ta machine à café ? Émilie, on part quatre jours !
A | OK, OK. No coffee machine. What time are we leaving? | OK, OK. Pas de machine à café. On part à quelle heure ?
B | At five in the morning. The flight is at eight. | À cinq heures du matin. Le vol est à huit heures.
A | Five? I'm sleeping at the airport tonight, then. | Cinq heures ? Alors ce soir, je dors à l'aéroport.
B | Just don't forget your passport! And one nice dress! | N'oublie pas ton passeport, c'est tout ! Et une jolie robe !`),
          questions: [
            ["Combien de temps partent-elles ?", ["Quatre jours", "Une semaine", "Deux jours"]],
            ["À quelle heure est le vol ?", ["À huit heures", "À cinq heures", "À midi"]],
          ],
        },
        lecture: {
          titre: "Confirmation de réservation",
          en: "Dear passenger, your booking is confirmed. Flight MW 214, from Maplewood to Lisbon. Departure: Monday, 8:10 am. Arrival: 10:50 am. This is a direct flight. Your seat is 14A, next to the window. You can bring one small bag for free. A big suitcase costs thirty pounds. You can cancel your ticket until Sunday noon. Please arrive at the airport two hours before departure. Have a good trip!",
          fr: "Cher passager, votre réservation est confirmée. Vol MW 214, de Maplewood à Lisbonne. Départ : lundi, 8 h 10. Arrivée : 10 h 50. C'est un vol direct. Votre place est la 14A, côté fenêtre. Vous pouvez apporter un petit sac gratuitement. Une grande valise coûte trente livres. Vous pouvez annuler votre billet jusqu'à dimanche midi. Arrivez à l'aéroport deux heures avant le départ, s'il vous plaît. Bon voyage !",
          questions: [
            ["Que coûte trente livres ?", ["Une grande valise", "Un petit sac", "La place côté fenêtre"]],
            ["Jusqu'à quand peut-on annuler ?", ["Dimanche midi", "Lundi matin", "Deux heures avant"]],
          ],
        },
      },
      {
        id: "aero-2", titre: "L'enregistrement", sousTitre: "May I see your passport?",
        notions: [
          { texte: "À l'aéroport, on te parle très poliment avec <b>may</b> : <b>May I see your passport?</b> (Puis-je voir votre passeport ?). May I, c'est Can I en costume-cravate : même sens, plus chic. Pour répondre : <b>Of course, here you are</b>.", exemple: { en: "May I see your boarding pass, please?", fr: "Puis-je voir votre carte d'embarquement, s'il vous plaît ?" },
            exos: [
              ordre("Puis-je voir votre passeport ?", "May I see your passport?", "to"),
              qcm("La question la plus polie :", ["May I sit here?", "I sit here?", "I want to sit here."], "May I… ? = puis-je… ?"),
            ] },
          { texte: "Quand <b>on ne dit pas qui</b> fait l'action, l'anglais utilise be + participe : <b>The gate is closed</b> (la porte est fermée), <b>The flight is delayed</b> (le vol est retardé), <b>Passengers are invited to board</b>. Tu l'entendras dans toutes les annonces : écoute d'abord le mot après is ou are !", exemple: { en: "Your flight is delayed by one hour.", fr: "Votre vol est retardé d'une heure." },
            exos: [
              trou("The gate ___ closed.", "La porte est fermée.", "is"),
              qcm("« Flight 214 is cancelled » : que se passe-t-il ?", ["Le vol n'aura pas lieu.", "Le vol est en retard.", "Le vol part maintenant."], "Cancelled = annulé. Delayed = retardé."),
              ecrire("Le vol est retardé.", ["The flight is delayed"], "The flight is…"),
            ] },
        ],
        mots: `check-in desk | comptoir d'enregistrement | The check-in desk is open. | Le comptoir d'enregistrement est ouvert.
boarding pass | carte d'embarquement | Here's my boarding pass. | Voici ma carte d'embarquement.
hand luggage | bagage à main | Is this your hand luggage? | C'est votre bagage à main ?
terminal | terminal | We leave from Terminal Two. | On part du terminal deux.
boarding gate | porte d'embarquement | The boarding gate is number nine. | La porte d'embarquement est la numéro neuf.
go through | passer (un contrôle) | Please go through this door. | Passez par cette porte, s'il vous plaît.
overweight | trop lourd (un bagage) | Your suitcase is overweight. | Votre valise est trop lourde.
board | embarquer, monter à bord | We board in ten minutes. | On embarque dans dix minutes.
print | imprimer | I printed our tickets. | J'ai imprimé nos billets.
departure lounge | salle d'embarquement | Wait in the departure lounge. | Attendez en salle d'embarquement.
duty-free | hors taxes | I bought chocolate in the duty-free shop. | J'ai acheté du chocolat à la boutique hors taxes.
escalator | escalier roulant | Take the escalator on the right. | Prenez l'escalier roulant à droite.
passenger | passager, passagère | All passengers must wait here. | Tous les passagers doivent attendre ici.
scan | scanner | Scan your ticket here. | Scannez votre billet ici.
priority | priorité | Families have priority. | Les familles ont la priorité.
wheelchair | fauteuil roulant | My father needs a wheelchair. | Mon père a besoin d'un fauteuil roulant.
group | groupe | Group one can board now. | Le groupe un peut embarquer maintenant.
announcement | annonce (au micro) | Did you hear the announcement? | Tu as entendu l'annonce ?
final call | dernier appel | This is the final call for Rome. | Dernier appel pour Rome.
sticker | autocollant, étiquette | Put this sticker on your bag. | Collez cette étiquette sur votre sac.`,
        dialogue: {
          titre: "Trois kilos de trop", allure: 1.18, voix: { A: "comptoir", B: "kira" },
          lignes: lignes(`A | Good morning. May I see your passport, please? | Bonjour. Puis-je voir votre passeport, s'il vous plaît ?
B | Here you are. I've got one suitcase and one small bag. | Voilà. J'ai une valise et un petit sac.
A | Hmm. I'm afraid your suitcase is overweight. It's twenty-six kilos. | Hmm. Je crains que votre valise soit trop lourde. Elle fait vingt-six kilos.
B | What's the limit? | Quelle est la limite ?
A | Twenty-three. You can pay forty pounds, or take something out. | Vingt-trois. Vous pouvez payer quarante livres, ou enlever quelque chose.
B | I'll take something out. One moment… | J'enlève quelque chose. Un instant…
A | Are those… weights? | Ce sont… des haltères ?
B | Yes. I'll carry them. It's good exercise! | Oui. Je les porterai. C'est un bon exercice !
A | You can't take them on the plane, madam! | Vous ne pouvez pas les prendre dans l'avion, madame !`),
          questions: [
            ["Quel est le poids maximum ?", ["23 kilos", "26 kilos", "40 kilos"]],
            ["Qu'est-ce qui est lourd dans la valise ?", ["Des haltères", "Des livres", "Des bouteilles"]],
          ],
        },
        redaction: {
          titre: "Prévenir ton ami", mots: 20,
          consigne: "Tu es à l'aéroport et ton vol est en retard. Écris à Leo, qui t'attend à l'arrivée : dis où tu es, ce qui se passe, à quelle heure tu arrives, et excuse-toi.",
          points: [
            ["Dis bonjour à Leo", "^(hi|hello|hey|dear)\\b", "Hi Leo,"],
            ["Dis où tu es", "\\bi am (still )?(at|in)\\b", "I'm at the airport."],
            ["Dis ce qui se passe", "\\b(delayed|cancelled|late|delay)\\b", "My flight is delayed."],
            ["Donne la nouvelle heure", "\\b(at|by|in|around) (about )?(\\d+|\\w+)\\b.*|\\bo'clock\\b", "I'm arriving at nine."],
            ["Excuse-toi", "\\b(sorry|apologise)\\b", "I'm sorry!"],
          ],
          modele: "Hi Leo, I'm still at the airport. My flight is delayed by two hours. I'm arriving at nine o'clock tonight. I'm so sorry! Can you wait for me, or should I take a taxi?",
          modeleFr: "Salut Leo, je suis encore à l'aéroport. Mon vol est retardé de deux heures. J'arrive à neuf heures ce soir. Je suis vraiment désolé ! Tu peux m'attendre, ou est-ce que je devrais prendre un taxi ?",
        },
      },
      {
        id: "aero-3", titre: "La sécurité et la douane", sousTitre: "you're not allowed to",
        notions: [
          { texte: "<b>Be allowed to</b> veut dire « avoir le droit de » : <b>You're allowed to take one bag</b>. Au négatif, c'est interdit : <b>You're not allowed to take water</b>. C'est la phrase des panneaux et des règlements, plus douce que mustn't : elle parle de la règle, pas de toi.", exemple: { en: "You're not allowed to use your phone here.", fr: "Vous n'avez pas le droit d'utiliser votre téléphone ici." },
            exos: [
              trou("Are we ___ to take photos?", "On a le droit de prendre des photos ?", "allowed"),
              qcm("« You're not allowed to smoke » veut dire :", ["C'est interdit de fumer.", "Tu n'es pas obligé de fumer.", "Tu devrais fumer dehors."]),
            ] },
          { texte: "Certains verbes viennent en deux morceaux : <b>take off</b> (enlever), <b>put on</b> (mettre). Le deuxième morceau change tout le sens. Tu peux les séparer : <b>Take off your shoes</b> ou <b>Take your shoes off</b>. Mais avec it ou them, c'est obligatoire au milieu : <b>Take them off!</b>", exemple: { en: "Your belt? Please take it off.", fr: "Votre ceinture ? Enlevez-la, s'il vous plaît." },
            exos: [
              qcm("« Enlève-les ! » (tes chaussures) se dit :", ["Take them off!", "Take off them!", "Take off they!"], "Them se glisse au milieu."),
              ordre("Mets ton manteau, il fait froid.", "Put on your coat, it's cold.", "off"),
            ] },
        ],
        mots: `security | sécurité, contrôle | We went through security quickly. | On a passé la sécurité rapidement.
officer | agent, officier | The officer checked my bag. | L'agent a vérifié mon sac.
take off | enlever, décoller (avion) | Take off your belt, please. | Enlevez votre ceinture, s'il vous plaît.
put on | mettre (un vêtement) | You can put on your shoes now. | Vous pouvez remettre vos chaussures.
tray | bac, plateau | Put your phone in the tray. | Mettez votre téléphone dans le bac.
liquid | liquide | Have you got any liquids? | Vous avez des liquides ?
plastic | plastique | Put it in a plastic bag. | Mettez-le dans un sac en plastique.
sharp | pointu, coupant | Be careful, it's sharp! | Attention, ça coupe !
scissors | ciseaux | These scissors are too big. | Ces ciseaux sont trop grands.
knife | couteau | There was a knife in his bag. | Il y avait un couteau dans son sac.
laptop | ordinateur portable | Take your laptop out of the bag. | Sortez votre ordinateur du sac.
metal | métal | The belt has some metal. | La ceinture contient du métal.
alarm | alarme, réveil | The alarm rang twice. | L'alarme a sonné deux fois.
search | fouiller, chercher | They searched my suitcase. | Ils ont fouillé ma valise.
customs | douane | Customs is after the exit. | La douane est après la sortie.
declare | déclarer | I've got nothing to declare. | Je n'ai rien à déclarer.
allowed | autorisé | Food isn't allowed here. | La nourriture n'est pas autorisée ici.
forbidden | interdit | It's forbidden to take photos. | Il est interdit de prendre des photos.
purpose | but, motif | What's the purpose of your visit? | Quel est le motif de votre visite ?
border | frontière | We crossed the border at night. | On a passé la frontière de nuit.`,
        dialogue: {
          titre: "Bip bip bip !", allure: 1.18, voix: { A: "agent", B: "ben" },
          lignes: lignes(`A | Laptops and liquids in the tray, please. | Les ordinateurs et les liquides dans le bac, s'il vous plaît.
B | Is this water allowed? | Cette eau est autorisée ?
A | No, sir. You have to drink it or throw it away. | Non, monsieur. Vous devez la boire ou la jeter.
B | OK. Do I have to take off my shoes? | D'accord. Je dois enlever mes chaussures ?
A | Yes, please. And your belt. | Oui, s'il vous plaît. Et votre ceinture.
B | OK… Oh no, the alarm! | OK… Oh non, l'alarme !
A | Have you got anything in your pockets? | Vous avez quelque chose dans les poches ?
B | No… Wait. A spoon! From breakfast. | Non… Attendez. Une cuillère ! Du petit-déjeuner.
A | A spoon isn't sharp, sir. You can keep it. | Une cuillère, ça ne coupe pas, monsieur. Vous pouvez la garder.`),
          questions: [
            ["Pourquoi l'alarme sonne-t-elle ?", ["À cause d'une cuillère", "À cause d'un couteau", "À cause de sa ceinture"]],
            ["Que doit faire Ben avec son eau ?", ["La boire ou la jeter", "La mettre dans le bac", "La déclarer"]],
          ],
        },
        lecture: {
          titre: "Dans le bac ou à la poubelle ?",
          en: "Before security, look in your bag. Small bottles are allowed, but only in a clear plastic bag. Big bottles of water are not allowed. Knives and big scissors are forbidden in hand luggage: put them in your suitcase. You can take food, like sandwiches or fruit. Put your laptop, your phone and your coat in the tray. If the alarm rings, stay calm. An officer will ask you a few questions. It's normal!",
          fr: "Avant la sécurité, regardez dans votre sac. Les petites bouteilles sont autorisées, mais seulement dans un sac en plastique transparent. Les grandes bouteilles d'eau ne sont pas autorisées. Les couteaux et les grands ciseaux sont interdits en bagage à main : mettez-les dans votre valise. Vous pouvez prendre de la nourriture, comme des sandwichs ou des fruits. Mettez votre ordinateur, votre téléphone et votre manteau dans le bac. Si l'alarme sonne, restez calme. Un agent vous posera quelques questions. C'est normal !",
          questions: [
            ["Où mettre un couteau ?", ["Dans la valise", "Dans le bac", "Dans un sac en plastique"]],
            ["Qu'est-ce qui est autorisé en bagage à main ?", ["Un sandwich", "Une grande bouteille d'eau", "De grands ciseaux"]],
          ],
        },
      },
      {
        id: "aero-4", titre: "Dans l'avion", sousTitre: "Would you mind…?",
        notions: [
          { texte: "Pour demander un service avec beaucoup de douceur : <b>Would you mind</b> + verbe en <b>-ing</b> : <b>Would you mind moving?</b> Mot à mot : « Est-ce que ça vous dérangerait de bouger ? ». Du coup, pour accepter, on répond <b>non</b> : <b>No, of course not!</b> (= ça ne me dérange pas).", exemple: { en: "Would you mind closing the window?", fr: "Ça vous dérangerait de fermer la fenêtre ?" },
            exos: [
              trou("Would you mind ___ your seat? (change)", "Ça vous dérangerait de changer de place ?", "changing"),
              qcm("« Would you mind waiting? » Tu acceptes. Tu dis :", ["No, of course not.", "Yes, I mind.", "Yes, of course not."], "Non, ça ne me dérange pas !"),
            ] },
          { texte: "Encore des verbes en deux morceaux : <b>switch on</b> (allumer) et <b>switch off</b> (éteindre). On et off, c'est comme l'interrupteur : ON = le courant passe, OFF = plus rien. Et avec it : <b>switch it off</b>, au milieu, comme take it off.", exemple: { en: "Please switch off your phone.", fr: "Éteignez votre téléphone, s'il vous plaît." },
            exos: [
              qcm("« Éteins-le ! » (ton téléphone) se dit :", ["Switch it off!", "Switch off it!", "Switch it on!"], "It se met au milieu, et off = éteindre."),
              ecrire("Attachez votre ceinture. (fasten)", ["Fasten your seat belt", "Please fasten your seat belt", "Fasten your seatbelt"], "Fasten your seat…"),
            ] },
        ],
        mots: `plane | avion | The plane is very small. | L'avion est très petit.
pilot | pilote | The pilot spoke to us. | Le pilote nous a parlé.
cabin crew | équipage (de cabine) | The cabin crew was very friendly. | L'équipage était très sympa.
seat belt | ceinture de sécurité | Where's my seat belt? | Où est ma ceinture de sécurité ?
fasten | attacher | Fasten your seat belt, please. | Attachez votre ceinture, s'il vous plaît.
land | atterrir | We land in twenty minutes. | On atterrit dans vingt minutes.
overhead locker | compartiment à bagages | My coat is in the overhead locker. | Mon manteau est dans le compartiment à bagages.
headphones | casque audio, écouteurs | Can I use my headphones? | Je peux utiliser mon casque ?
turbulence | turbulences | There was some turbulence. | Il y a eu des turbulences.
mind | déranger (gêner) | Do you mind if I sit here? | Ça vous dérange si je m'assois ici ?
switch off | éteindre | Switch off the light, please. | Éteins la lumière, s'il te plaît.
switch on | allumer | Can I switch on my phone now? | Je peux allumer mon téléphone maintenant ?
row | rangée | We're in row twelve. | On est à la rangée douze.
wing | aile | I can see the wing. | Je vois l'aile.
captain | commandant, capitaine | This is your captain speaking. | Ici votre commandant.
smooth | doux, sans secousses | It was a smooth flight. | C'était un vol tranquille.
sleepy | qui a sommeil | I feel sleepy after lunch. | J'ai sommeil après le déjeuner.
nap | sieste | I had a short nap. | J'ai fait une petite sieste.
life jacket | gilet de sauvetage | The life jacket is under your seat. | Le gilet de sauvetage est sous votre siège.
beside | à côté de | Can I sit beside you? | Je peux m'asseoir à côté de toi ?`,
        dialogue: {
          titre: "Place 14A", allure: 1.18, voix: { A: "emilie", B: "jack" },
          lignes: lignes(`A | Excuse me, I think you're in my seat. I'm in 14A. I checked twice. | Excusez-moi, je crois que vous êtes à ma place. Je suis en 14A. J'ai vérifié deux fois.
B | Oh, sorry! Is this row fourteen? I'm in row fifteen. | Oh, pardon ! C'est la rangée quatorze ? Je suis à la quinze.
A | No problem. Would you mind helping me with my bag? | Pas de problème. Ça vous dérangerait de m'aider avec mon sac ?
B | Of course not. Overhead locker? | Pas du tout. Dans le compartiment du haut ?
A | Yes, please. Do you fly often? | Oui, merci. Vous prenez souvent l'avion ?
B | Every week, but I hate it! When there's turbulence, I can't breathe. | Toutes les semaines, mais je déteste ça ! Quand il y a des turbulences, je n'arrive plus à respirer.
A | Oh dear. So what's your job? | Oh là là. Et vous faites quoi dans la vie ?
B | I'm your pilot. I'm joking! I sell headphones. | Je suis votre pilote. Je plaisante ! Je vends des casques audio.`),
          questions: [
            ["Dans quelle rangée est Jack ?", ["La quinze", "La quatorze", "La douze"]],
            ["Quel est le métier de Jack ?", ["Il vend des casques audio", "Il est pilote", "Il est moniteur de sport"]],
          ],
        },
        redaction: {
          titre: "Un mot à l'équipage", mots: 20,
          consigne: "Tu es dans l'avion et ta voisine dort. Écris un petit mot poli à l'équipage : demande quelque chose à boire ou à manger, demande un service avec « Would you mind » ou « Could you », et pose une question sur l'arrivée.",
          points: [
            ["Commence poliment", "^(hello|hi|excuse me|good (morning|afternoon|evening)|dear|sorry)\\b", "Excuse me,"],
            ["Demande à boire ou à manger", "\\b(can|could|may) i have\\b|\\bi would like\\b", "Could I have a glass of water, please?"],
            ["Demande un service avec would you mind ou could you", "\\bwould you mind \\w+ing\\b|\\b(could|can) you\\b", "Would you mind switching off the light?"],
            ["Pose une question sur l'arrivée", "\\b(what time|when|how long)\\b.*\\b(land|arrive|arriving|landing|flight)\\b", "What time do we land?"],
          ],
          modele: "Hello, my neighbour is asleep, so I'm writing. Could I have a glass of water and a snack, please? Would you mind switching off the light? And what time do we land? Thank you very much!",
          modeleFr: "Bonjour, ma voisine dort, alors j'écris. Pourrais-je avoir un verre d'eau et un en-cas, s'il vous plaît ? Ça vous dérangerait d'éteindre la lumière ? Et à quelle heure atterrit-on ? Merci beaucoup !",
        },
      },
      {
        id: "aero-5", titre: "Bagage perdu", sousTitre: "it hasn't arrived yet",
        notions: [
          { texte: "Trois petits mots vont avec <b>have + participe</b>. <b>Just</b> = venir de : <b>I've just arrived</b> (je viens d'arriver). <b>Already</b> = déjà : <b>I've already eaten</b>. <b>Yet</b> = encore / déjà, dans les négations et les questions, et toujours <b>à la fin</b> : <b>It hasn't arrived yet</b> (il n'est pas encore arrivé).", exemple: { en: "I've just landed, but my bag hasn't arrived yet.", fr: "Je viens d'atterrir, mais mon sac n'est pas encore arrivé." },
            exos: [
              qcm("« Je viens de finir » se dit :", ["I've just finished.", "I come to finish.", "I've yet finished."], "Venir de = just."),
              trou("My suitcase hasn't arrived ___.", "Ma valise n'est pas encore arrivée.", "yet"),
              ordre("J'ai déjà rempli le formulaire.", "I have already filled in the form.", "yet"),
            ] },
          { texte: "Pour décrire un objet, il y a un ordre : d'abord la <b>taille</b>, puis la <b>couleur</b>, puis la <b>matière</b>, puis l'objet : <b>a big black leather suitcase</b> (une grande valise noire en cuir). Et pour les détails : <b>with</b> : <b>with two wheels and a red tag</b>.", exemple: { en: "It's a small blue plastic suitcase.", fr: "C'est une petite valise bleue en plastique." },
            exos: [
              qcm("Le bon ordre :", ["a big red leather bag", "a leather red big bag", "a red big leather bag"], "Taille, couleur, matière."),
              ecrire("un petit sac noir", ["a small black bag", "a little black bag"], "La taille avant la couleur."),
            ] },
        ],
        mots: `already | déjà | I've already paid. | J'ai déjà payé.
yet | encore, déjà (question, négation) | It isn't ready yet. | Ce n'est pas encore prêt.
just | venir de, juste | I've just arrived. | Je viens d'arriver.
baggage reclaim | retrait des bagages | Baggage reclaim is downstairs. | Le retrait des bagages est en bas.
connection | correspondance | I missed my connection. | J'ai raté ma correspondance.
lost property | objets trouvés | Ask at lost property. | Demandez aux objets trouvés.
reason | raison | What's the reason for the delay? | Quelle est la raison du retard ?
strike | grève | There's a strike today. | Il y a une grève aujourd'hui.
technical | technique | It's a technical problem. | C'est un problème technique.
disappear | disparaître | My suitcase disappeared! | Ma valise a disparu !
describe | décrire | Can you describe your bag? | Vous pouvez décrire votre sac ?
brand | marque | What brand is it? | C'est quelle marque ?
colour | couleur | What colour is your suitcase? | De quelle couleur est votre valise ?
wheel | roue, roulette | One wheel is broken. | Une roulette est cassée.
handle | poignée | The handle is red. | La poignée est rouge.
zip | fermeture éclair | The zip doesn't close. | La fermeture éclair ne ferme pas.
tag | étiquette (à bagage) | My name is on the tag. | Mon nom est sur l'étiquette.
leather | cuir | It's a brown leather bag. | C'est un sac en cuir marron.
shape | forme | It has a strange shape. | Il a une forme bizarre.
overnight | pendant la nuit, pour la nuit | We stayed at the airport overnight. | On a passé la nuit à l'aéroport.`,
        dialogue: {
          titre: "La valise qui voyage seule", allure: 1.18, voix: { A: "bagages", B: "sam" },
          lignes: lignes(`B | Hello. I've just landed from New York, but my suitcase hasn't arrived. | Bonjour. Je viens d'atterrir de New York, mais ma valise n'est pas arrivée.
A | I'm sorry. Have you already filled in this form? | Je suis désolée. Vous avez déjà rempli ce formulaire ?
B | No, not yet. | Non, pas encore.
A | OK. Can you describe your suitcase? What colour is it? | D'accord. Vous pouvez décrire votre valise ? De quelle couleur est-elle ?
B | It's big and grey, with four wheels. | Elle est grande et grise, avec quatre roulettes.
A | Like two hundred others! Is there anything special about it? | Comme deux cents autres ! Elle a quelque chose de particulier ?
B | Yes, my son drew a pink dinosaur on it. | Oui, mon fils a dessiné un dinosaure rose dessus.
A | A pink dinosaur… I've found it! It's in Madrid. | Un dinosaure rose… Je l'ai trouvée ! Elle est à Madrid.
B | Lucky suitcase! | Elle en a, de la chance, cette valise !`),
          questions: [
            ["Comment reconnaît-on la valise ?", ["Il y a un dinosaure dessiné", "Elle est rose", "Elle n'a pas de roulettes"]],
            ["Où est la valise ?", ["À Madrid", "À New York", "À Maplewood"]],
          ],
        },
        lecture: {
          titre: "Une très longue journée",
          en: "Hi Mum! We've just arrived at the hotel, and it's midnight. What a day! First, our flight was three hours late because of a technical problem. Then we missed our connection in Paris, and we slept at the airport overnight. This morning there was a strike, so we took a train. My suitcase hasn't arrived yet. I've already called the airline twice. But the hotel is lovely, and I've already seen the sea from the window. I'll call you tomorrow!",
          fr: "Coucou maman ! On vient d'arriver à l'hôtel, et il est minuit. Quelle journée ! D'abord, notre vol a eu trois heures de retard à cause d'un problème technique. Ensuite, on a raté notre correspondance à Paris, et on a dormi à l'aéroport. Ce matin, il y avait une grève, alors on a pris un train. Ma valise n'est pas encore arrivée. J'ai déjà appelé la compagnie deux fois. Mais l'hôtel est très joli, et j'ai déjà vu la mer par la fenêtre. Je t'appelle demain !",
          questions: [
            ["Pourquoi ont-ils pris un train ?", ["Il y avait une grève", "C'était moins cher", "L'avion était complet"]],
            ["Qu'est-ce qui n'est pas encore arrivé ?", ["La valise", "La maman", "Le taxi"]],
          ],
        },
      },
      {
        id: "aero-6", titre: "Visiter", sousTitre: "the most beautiful I've ever seen",
        notions: [
          { texte: "Pour dire « le plus… que j'aie jamais vu », on assemble deux choses que tu connais : <b>the most beautiful</b> + <b>I've ever seen</b>. <b>It's the most beautiful castle I've ever seen!</b> Ça marche avec tout : <b>the best cake I've ever eaten</b>. La phrase parfaite pour faire plaisir à ton hôte.", exemple: { en: "It's the best trip I've ever had.", fr: "C'est le meilleur voyage que j'aie jamais fait." },
            exos: [
              trou("It's the oldest church I've ___ seen.", "C'est la plus vieille église que j'aie jamais vue.", "ever"),
              ordre("C'est le meilleur café que j'aie jamais bu.", "It's the best coffee I've ever had.", "never"),
            ] },
          { texte: "Pour relier deux phrases, trois mots malins : <b>who</b> pour une personne, <b>which</b> pour une chose, <b>where</b> pour un lieu. <b>The guide who helped us</b> (le guide qui nous a aidés), <b>a market where you can eat</b> (un marché où on peut manger). C'est la colle entre deux petites phrases.", exemple: { en: "This is the village where I was born.", fr: "C'est le village où je suis né." },
            exos: [
              qcm("Complète : The woman ___ lives here is ninety.", ["who", "which", "where"], "Une personne : who."),
              qcm("Complète : A café ___ you can see the sea.", ["where", "who", "which"], "Un lieu : where."),
              ecrire("le guide qui parle français", ["the guide who speaks French", "the guide that speaks French"], "Une personne : who."),
            ] },
        ],
        mots: `tourist | touriste | There are a lot of tourists in July. | Il y a beaucoup de touristes en juillet.
tour | visite guidée, circuit | The tour takes two hours. | La visite dure deux heures.
guide | guide | Our guide speaks French. | Notre guide parle français.
castle | château (fort) | The castle is on a hill. | Le château est sur une colline.
statue | statue | Meet me near the statue. | Retrouve-moi près de la statue.
palace | palais | The king lived in this palace. | Le roi vivait dans ce palais.
ancient | très ancien, antique | These walls are ancient. | Ces murs sont très anciens.
famous | célèbre | This bridge is very famous. | Ce pont est très célèbre.
local | local, du coin | Try the local bread. | Goûte le pain du coin.
souvenir | souvenir (l'objet) | I bought a few souvenirs. | J'ai acheté quelques souvenirs.
market | marché | The market opens at seven. | Le marché ouvre à sept heures.
culture | culture | I love the culture of this country. | J'aime la culture de ce pays.
tradition | tradition | It's an old local tradition. | C'est une vieille tradition du coin.
island | île | We took a boat to the island. | On a pris un bateau pour l'île.
lake | lac | Can we swim in the lake? | On peut nager dans le lac ?
river | rivière, fleuve | The river crosses the city. | Le fleuve traverse la ville.
forest | forêt | We got lost in the forest. | On s'est perdus dans la forêt.
countryside | campagne | I prefer the countryside. | Je préfère la campagne.
recommend | recommander | What do you recommend? | Qu'est-ce que vous recommandez ?
discover | découvrir | We discovered a tiny café. | On a découvert un tout petit café.`,
        dialogue: {
          titre: "Au bureau du tourisme", allure: 1.18, voix: { A: "tourisme", B: "kira" },
          lignes: lignes(`B | Hi! We've got one day in the city. What do you recommend? | Bonjour ! On a une journée en ville. Qu'est-ce que vous recommandez ?
A | You should start with the castle. It's the most famous place here. | Vous devriez commencer par le château. C'est l'endroit le plus célèbre d'ici.
B | Is it far? | C'est loin ?
A | Twenty minutes on foot, but there are three hundred steps. | Vingt minutes à pied, mais il y a trois cents marches.
B | Three hundred! That's the best news I've ever heard! | Trois cents ! C'est la meilleure nouvelle que j'aie jamais entendue !
A | Really? Most tourists take the bus. | Vraiment ? La plupart des touristes prennent le bus.
B | Not me! And where can we eat? | Pas moi ! Et où est-ce qu'on peut manger ?
A | There's a small market near the river, where local people have lunch. | Il y a un petit marché près du fleuve, où les gens du coin déjeunent.
B | Perfect. My friend Émilie is going to hate the steps, and love the market. | Parfait. Mon amie Émilie va détester les marches, et adorer le marché.`),
          questions: [
            ["Pourquoi Kira est-elle contente ?", ["Il y a trois cents marches", "Il y a un bus", "Le château est gratuit"]],
            ["Où mangent les gens du coin ?", ["Au marché près du fleuve", "Au château", "Dans le bus"]],
          ],
        },
        redaction: {
          titre: "Une carte postale", mots: 28,
          consigne: "Tu es en voyage (vrai ou inventé). Écris une carte postale à Émilie, qui est restée à Maplewood : dis où tu es, ce que tu as déjà vu ou fait, ce que tu préfères, et ce que tu vas faire demain.",
          points: [
            ["Commence par Dear ou Hi", "^(dear|hi|hello)\\b", "Dear Émilie,"],
            ["Dis où tu es", "\\b(i am|we are|i am here) (in|at|on)\\b|\\b(greetings|hello|hi) from\\b", "I'm in Lisbon!"],
            ["Dis ce que tu as déjà fait ou vu", "\\b(i|we) (have|visited|went|saw|ate|swam|walked|took|bought|climbed)\\b", "We've already visited the castle."],
            ["Dis ce que tu préfères, avec the best, the most… ou I love", "\\bthe (best|most|\\w+est)\\b|\\bfavourite\\b|\\bi love\\b|\\bi prefer\\b", "It's the most beautiful city I've ever seen."],
            ["Dis ce que tu vas faire demain", "\\b(tomorrow|going to|will)\\b", "Tomorrow, we're going to swim."],
          ],
          modele: "Dear Émilie, I'm in Lisbon with Kira! We've already visited the castle and the market. It's the most beautiful city I've ever seen, and the cakes are wonderful. Tomorrow, we're going to take a boat to an island. I miss you! Best wishes, Alex",
          modeleFr: "Chère Émilie, je suis à Lisbonne avec Kira ! On a déjà visité le château et le marché. C'est la plus belle ville que j'aie jamais vue, et les gâteaux sont merveilleux. Demain, on va prendre un bateau pour une île. Tu me manques ! Amitiés, Alex",
        },
      },
    ],
    mission: {
      titre: "Mission : attraper l'avion", lieu: "L'aéroport de Maplewood", role: "ton hôtesse de l'air",
      lignes: [
        dit("There you are! No clothes shop today: I'm your flight attendant! Our flight is in two hours. Have you got everything?", "Te voilà ! Pas de boutique aujourd'hui : je suis ton hôtesse de l'air ! Notre vol est dans deux heures. Tu as tout ?"),
        choix(["Yes, I've already checked twice.", "Good! And your passport? May I see it?", "Bien ! Et ton passeport ? Je peux le voir ?"],
          ["I think so. I've just packed my toothbrush.", "Good! And your passport? May I see it?", "Bien ! Et ton passeport ? Je peux le voir ?"],
          ["!Yes, I have yet everything.", "Yet?", "Yet va dans les questions et les négations. Ici : I've already got everything."]),
        choix(["Of course, here you are.", "Great photo! Is that the T-shirt from my shop? Look, the check-in desk is open. How many bags have you got?", "Super photo ! C'est le T-shirt de ma boutique ? Regarde, l'enregistrement est ouvert. Tu as combien de bagages ?"],
          ["!Yes, you may it.", "Ha! Just show me!", "Pour donner quelque chose : Here you are."]),
        libre("Dis combien de bagages tu as", "\\b(one|two|three|a|just|only|no|\\d)\\b", "One suitcase and one backpack.", "That's less than me! Now, security. Oh no, you've got a big bottle of water!", "C'est moins que moi ! Maintenant, la sécurité. Oh non, tu as une grande bouteille d'eau !"),
        choix(["Oh, it isn't allowed! I'll drink it now.", "Quick! Good. Now take off your shoes. Ooh, nice socks!", "Vite ! Bien. Maintenant, enlève tes chaussures. Oh, jolies chaussettes !"],
          ["!It's not allow. I take off the water.", "You take off… the water?", "Take off, c'est pour un vêtement. Dis : It isn't allowed. I'll drink it."],
          ["!You don't have to take water.", "Hmm, it's more serious than that!", "Don't have to = pas obligé. Ici c'est interdit : You're not allowed to take water."]),
        dit("Listen… \"Flight MW 214 to Lisbon is delayed by one hour.\"", "Écoute… « Le vol MW 214 pour Lisbonne est retardé d'une heure. »"),
        choix(["Oh no! What's the reason?", "A technical problem, I think. Shall we get a coffee?", "Un problème technique, je crois. On prend un café ?"],
          ["Never mind, we can have a coffee!", "I like your attitude! There's a café near gate nine. Don't tell Émilie!", "J'aime ton état d'esprit ! Il y a un café près de la porte neuf. Ne le dis pas à Émilie !"],
          ["!Oh no! It is cancelled!", "No, no! Don't scare me!", "Delayed = retardé. Cancelled = annulé."]),
        libre("Dans l'avion, quelqu'un est à ta place (14A). Dis-le poliment", "\\b(my seat|14a|fourteen a)\\b", "Excuse me, I think this is my seat.", "He's moving. Well done, very polite! Fasten your seat belt, we're leaving!", "Il se déplace. Bravo, très poli ! Attache ta ceinture, on part !"),
        libre("Dis à Kira ce que tu vas faire à Lisbonne (going to…)", "\\b(going to|want to|would like to|will)\\b", "I'm going to visit the castle.", "Me too! And then, I'm going to visit all the shops!", "Moi aussi ! Et après, je vais faire toutes les boutiques !"),
        choix(["You're the craziest guide I've ever met!", "Ha! Thank you! Now sleep, we land in two hours.", "Ha ! Merci ! Maintenant dors, on atterrit dans deux heures."],
          ["Would you mind waiting for me?", "Of course not! We'll go slowly. But not in the shops!", "Bien sûr que non ! On ira doucement. Mais pas dans les boutiques !"],
          ["!You are the more crazy guide!", "The craziest!", "« La plus » : the + -est : the craziest."]),
      ],
    },
  });
})();
