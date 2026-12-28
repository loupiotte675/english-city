// Vague 3, Maplewood (A2), quartier 7 : la grande fête chez Kristen, avec les quatre guides. Format : voir a2-base.js.
(function () {
  const { trou, qcm, ordre, ecrire, lignes, dit, choix, libre, par } = window.A2;
  window.QUARTIERS_A2.push({
    id: "fete", nom: "La Grande Fête", situation: "Inviter, raconter son week-end", niveau: "A2",
    guide: "manon", dessin: "fete", couleur: "#d63f6c",
    guides: ["manon", "emilie", "meghane", "kira"], bonjour: ["We're all here!", "Le café, la gare, la boutique, le parc… On a vécu tout ça ensemble, et ce soir on fête ça chez moi. Tu apprends à inviter, à décrire les gens et à raconter ton week-end."],
    lecons: [
      {
        id: "fete-1", titre: "Inviter des amis", sousTitre: "Let's have a party!",
        notions: [
          { texte: "Quatre façons de proposer quelque chose. <b>Let's</b> + verbe : <b>Let's dance!</b> (dansons !). <b>Shall we…?</b> (et si on… ?). <b>How about</b> + <b>-ing</b> : <b>How about going out?</b> (et si on sortait ?). <b>Would you like to…?</b> (ça te dirait de… ?), la plus polie, parfaite pour une invitation.", exemple: { en: "Shall we have a party on Saturday?", fr: "Et si on faisait une fête samedi ?" },
            exos: [
              qcm("Complète : How about ___ a film?", ["watching", "watch", "to watch"], "Après how about : -ing."),
              trou("___ go to the beach!", "Allons à la plage !", "let's", "let us"),
            ] },
          { texte: "Pour accepter : <b>I'd love to!</b> (avec grand plaisir !). Pour refuser gentiment, la recette anglaise en trois temps : un merci, une raison, un espoir : <b>I'd love to, but I'm working. Maybe next time!</b> Dire juste « No », c'est comme claquer la porte.", exemple: { en: "I'd love to, but I'm busy on Friday.", fr: "J'aimerais bien, mais je suis occupé vendredi." },
            exos: [
              qcm("Tu refuses poliment une invitation :", ["I'd love to, but I'm busy. Maybe next time!", "No.", "I don't want to come to your party."]),
              ordre("Ça te dirait de venir à ma fête ?", "Would you like to come to my party?", "do"),
              ecrire("Avec grand plaisir ! (J'adorerais !)", ["I'd love to"], "I'd love…"),
            ] },
        ],
        mots: `party | fête | I'm having a party on Friday. | Je fais une fête vendredi.
invite | inviter | I invited twenty people. | J'ai invité vingt personnes.
invitation | invitation | Thank you for the invitation. | Merci pour l'invitation.
let's | (proposition : faisons…) | Let's go home. | Rentrons à la maison.
shall | (proposition : on… ?) | Shall we dance? | On danse ?
how about | et si on…, que dirais-tu de | How about a pizza tonight? | Que dirais-tu d'une pizza ce soir ?
accept | accepter | She accepted my invitation. | Elle a accepté mon invitation.
refuse | refuser | He refused to dance. | Il a refusé de danser.
pity | dommage | What a pity! | Quel dommage !
host | hôte, hôtesse (qui reçoit) | Kristen is a great host. | Kristen est une super hôtesse.
theme | thème | What's the theme of the party? | Quel est le thème de la fête ?
costume | déguisement | I haven't got a costume. | Je n'ai pas de déguisement.
celebrate | fêter, célébrer | Let's celebrate! | Fêtons ça !
surprise | surprise | It's a surprise for Tom. | C'est une surprise pour Tom.
suggest | proposer, suggérer | I suggest a quiet evening. | Je propose une soirée tranquille.
anniversary | anniversaire (de mariage) | Today is our wedding anniversary. | Aujourd'hui, c'est notre anniversaire de mariage.
wedding | mariage (la fête) | The wedding is in June. | Le mariage est en juin.
couple | couple | They're a lovely couple. | C'est un très joli couple.
Christmas | Noël | We always spend Christmas together. | On passe toujours Noël ensemble.
New Year | Nouvel An | Happy New Year! | Bonne année !`,
        dialogue: {
          titre: "Une surprise pour Mark", allure: 1.2, voix: { A: "manon", B: "liam" },
          lignes: lignes(`A | It's Mark's birthday on Saturday. Let's have a surprise party! | C'est l'anniversaire de Mark samedi. Faisons une fête surprise !
B | Great idea! Shall we do it at your flat? | Super idée ! On la fait chez toi ?
A | Yes. But he lives downstairs, so we have to be very quiet. | Oui. Mais il habite en dessous, alors on doit être très discrets.
B | How about a theme? Everyone in a costume! | Et si on mettait un thème ? Tout le monde déguisé !
A | Mark hates costumes. How about music from the eighties? | Mark déteste les déguisements. Et de la musique des années quatre-vingt ?
B | Perfect. Would Émilie, Bell and Kira like to come? | Parfait. Émilie, Bell et Kira aimeraient venir ?
A | I've already invited them. They'd love to! | Je les ai déjà invitées. Avec grand plaisir !
B | And what do we tell Mark? | Et qu'est-ce qu'on dit à Mark ?
A | That my cat is lost. He'll come immediately! | Que mon chat est perdu. Il viendra tout de suite !`),
          questions: [
            ["Pour qui est la fête ?", ["Mark", "Liam", "Kira"]],
            ["Que vont-ils dire à Mark pour le faire monter ?", ["Que le chat est perdu", "Que c'est son anniversaire", "Que la musique est trop forte"]],
          ],
        },
        lecture: {
          titre: "L'invitation secrète",
          en: "Shh, it's a secret! You are invited to a surprise party for Mark. When? Saturday, at seven thirty. Please don't be late: Mark is coming at eight! Where? Kristen's flat, second floor. Theme: the eighties. Costumes aren't necessary, but big hair is welcome! Bring something to drink or something sweet. Please don't call Mark and don't talk about it on the stairs. Can you come? Answer before Thursday. Kristen",
          fr: "Chut, c'est un secret ! Tu es invité à une fête surprise pour Mark. Quand ? Samedi, à sept heures et demie. Ne sois pas en retard, s'il te plaît : Mark arrive à huit heures ! Où ? Chez Kristen, deuxième étage. Thème : les années quatre-vingt. Les déguisements ne sont pas obligatoires, mais les grosses coiffures sont les bienvenues ! Apporte quelque chose à boire ou quelque chose de sucré. N'appelle pas Mark et n'en parle pas dans l'escalier. Tu peux venir ? Réponds avant jeudi. Kristen",
          questions: [
            ["À quelle heure les invités doivent-ils arriver ?", ["À 19 h 30", "À 20 h", "À 7 h"]],
            ["Que faut-il apporter ?", ["Une boisson ou un dessert", "Un déguisement", "De la musique"]],
          ],
        },
      },
      {
        id: "fete-2", titre: "Décrire les gens", sousTitre: "What does she look like?",
        notions: [
          { texte: "Deux questions qui se ressemblent, deux réponses différentes. <b>What does she look like?</b> = à quoi ressemble-t-elle ? (le physique : tall, curly hair). <b>What is she like?</b> = comment est-elle ? (le caractère : funny, kind). Astuce : dans <b>look like</b>, il y a <b>look</b>, donc on regarde !", exemple: { en: "What does he look like? He's tall, with a beard.", fr: "À quoi il ressemble ? Il est grand, avec une barbe." },
            exos: [
              qcm("« What is she like? » Tu réponds :", ["She's funny and very kind.", "She likes tea.", "She's got long hair."], "On demande son caractère."),
              trou("What does your brother look ___?", "À quoi ressemble ton frère ?", "like"),
            ] },
          { texte: "Un piège célèbre : <b>-ing</b> ou <b>-ed</b> ? <b>-ing</b>, c'est la chose qui provoque : <b>a boring film</b> (un film ennuyeux). <b>-ed</b>, c'est la personne qui ressent : <b>I'm bored</b> (je m'ennuie). Si tu dis « I'm boring », tu annonces que <i>tu</i> es ennuyeux !", exemple: { en: "The film was boring, so I was bored.", fr: "Le film était ennuyeux, alors je m'ennuyais." },
            exos: [
              qcm("« Je suis intéressé » se dit :", ["I'm interested.", "I'm interesting.", "I interest."], "Ce que tu ressens : -ed. (I'm interesting = je suis quelqu'un d'intéressant.)"),
              qcm("Complète : This book is very ___.", ["interesting", "interested", "interest"], "La chose qui provoque : -ing."),
              ordre("Elle a les cheveux courts et bouclés.", "She has got short curly hair.", "hairs"),
            ] },
        ],
        mots: `tall | grand (une personne) | My brother is very tall. | Mon frère est très grand.
hair | cheveux | Her hair is long and dark. | Ses cheveux sont longs et foncés.
curly | bouclé | I love your curly hair! | J'adore tes cheveux bouclés !
beard | barbe | He has a grey beard. | Il a une barbe grise.
moustache | moustache | Grandad has a big moustache. | Papi a une grosse moustache.
glasses | lunettes | I can't read without my glasses. | Je ne peux pas lire sans mes lunettes.
slim | mince | She's slim and very strong. | Elle est mince et très forte.
handsome | beau (un homme) | Your uncle is so handsome! | Ton oncle est tellement beau !
pretty | joli | That's a pretty dress. | C'est une jolie robe.
young | jeune | They're too young to drive. | Ils sont trop jeunes pour conduire.
shy | timide | I was very shy at school. | J'étais très timide à l'école.
funny | drôle | Liam is really funny. | Liam est vraiment drôle.
friendly | sympathique | Your friends are very friendly. | Tes amis sont très sympas.
clever | intelligent, malin | What a clever idea! | Quelle idée intelligente !
generous | généreux | My aunt is very generous. | Ma tante est très généreuse.
talkative | bavard | He's talkative after two coffees. | Il est bavard après deux cafés.
look like | ressembler à | You look like your mother. | Tu ressembles à ta mère.
interesting | intéressant | She has an interesting job. | Elle a un travail intéressant.
smile | sourire | He has a lovely smile. | Il a un très beau sourire.
personality | personnalité, caractère | She has a strong personality. | Elle a une forte personnalité.`,
        dialogue: {
          titre: "C'est lequel, Leo ?", allure: 1.2, voix: { A: "manon", B: "zoe" },
          lignes: lignes(`B | There are so many people here! I don't know anybody. | Il y a tellement de monde ! Je ne connais personne.
A | You should talk to Leo. He's really interesting. | Tu devrais parler à Leo. Il est vraiment intéressant.
B | What does he look like? | À quoi il ressemble ?
A | He's tall and slim, with curly hair and glasses. | Il est grand et mince, avec des cheveux bouclés et des lunettes.
B | The man with the moustache? | L'homme à la moustache ?
A | No, that's his father! Leo is near the window. | Non, ça, c'est son père ! Leo est près de la fenêtre.
B | Oh, he has a nice smile. What's he like? | Oh, il a un beau sourire. Il est comment ?
A | A bit shy, but very funny. And he loves cats. | Un peu timide, mais très drôle. Et il adore les chats.
B | That's lucky. Your cat is on his head! | Ça tombe bien. Ton chat est sur sa tête !`),
          questions: [
            ["Qui a une moustache ?", ["Le père de Leo", "Leo", "Le voisin"]],
            ["Comment est le caractère de Leo ?", ["Timide mais drôle", "Bavard et généreux", "Sérieux et calme"]],
          ],
        },
        redaction: {
          titre: "Le portrait d'un ami", mots: 25,
          consigne: "Décris quelqu'un que tu aimes bien (ami, famille ou personnage) : qui c'est, son physique, son caractère, et pourquoi tu l'aimes.",
          points: [
            ["Dis qui c'est", "\\b(my (best )?(friend|brother|sister|mother|father|son|daughter|cousin|uncle|aunt|neighbour|wife|husband|grandmother|grandfather)|name is|this is)\\b", "My best friend is Leo."],
            ["Décris le physique", "\\b(tall|short|small|slim|hair|eyes|beard|moustache|glasses|young|old|pretty|handsome|beautiful|strong)\\b", "He's tall and he's got curly hair."],
            ["Décris le caractère", "\\b(funny|kind|shy|friendly|clever|generous|talkative|calm|nice|brave|polite|lazy|serious|interesting|happy)\\b", "He's shy but very funny."],
            ["Dis pourquoi tu l'aimes", "\\b(because|i (like|love)|makes me)\\b", "I like him because he always helps me."],
          ],
          modele: "My best friend is Sarah. She is small, with long dark hair and green glasses. She's very clever and talkative. She laughs all the time! I like her because she is generous and she always listens to me.",
          modeleFr: "Ma meilleure amie, c'est Sarah. Elle est petite, avec de longs cheveux foncés et des lunettes vertes. Elle est très intelligente et bavarde. Elle rit tout le temps ! Je l'aime bien parce qu'elle est généreuse et qu'elle m'écoute toujours.",
        },
      },
      {
        id: "fete-3", titre: "Raconter son week-end", sousTitre: "we ate, we met, we made",
        notions: [
          { texte: "Voici une nouvelle bande de verbes irréguliers, tous très utiles pour raconter : eat → <b>ate</b>, drink → <b>drank</b>, meet → <b>met</b>, make → <b>made</b>, buy → <b>bought</b>, tell → <b>told</b>, give → <b>gave</b>, sleep → <b>slept</b>, spend → <b>spent</b>. Remarque la famille en -ept / -ent : slept, spent, comme sent (envoyé).", exemple: { en: "We ate pizza and we slept until noon.", fr: "On a mangé une pizza et on a dormi jusqu'à midi." },
            exos: [
              trou("I ___ an old friend on Sunday. (meet)", "J'ai rencontré un vieil ami dimanche.", "met"),
              qcm("Quel est le passé de « buy » ?", ["bought", "buyed", "brought"], "Brought, c'est le passé de bring (apporter)."),
            ] },
          { texte: "Une bonne histoire a des marches, comme un escalier : <b>First</b> (d'abord), <b>then</b> (puis), <b>after that</b> (après ça), <b>in the end</b> (à la fin). Pose-les au début de tes phrases, et on te suivra sans se perdre. La question à poser à tes amis : <b>How was your weekend?</b>", exemple: { en: "First we had lunch. After that, we went to a concert.", fr: "D'abord on a déjeuné. Après ça, on est allés à un concert." },
            exos: [
              qcm("Le bon ordre d'une histoire :", ["First… then… in the end…", "In the end… first… then…", "Then… in the end… first…"]),
              ordre("À la fin, on est rentrés à pied.", "In the end, we walked home.", "first"),
              ecrire("Comment s'est passé ton week-end ?", ["How was your weekend", "How was your week-end"], "How was…"),
            ] },
        ],
        mots: `ate | ai mangé (passé de eat) | We ate too much cake! | On a mangé trop de gâteau !
drank | ai bu (passé de drink) | I drank two cups of tea. | J'ai bu deux tasses de thé.
met | ai rencontré (passé de meet) | I met my wife at a party. | J'ai rencontré ma femme à une fête.
made | ai fait, fabriqué (passé de make) | I made a chocolate cake. | J'ai fait un gâteau au chocolat.
bought | ai acheté (passé de buy) | She bought a new dress. | Elle a acheté une nouvelle robe.
told | ai dit, raconté (passé de tell) | He told us a funny story. | Il nous a raconté une histoire drôle.
gave | ai donné (passé de give) | They gave me a book. | Ils m'ont donné un livre.
slept | ai dormi (passé de sleep) | I slept until eleven. | J'ai dormi jusqu'à onze heures.
spent | ai passé, dépensé (passé de spend) | We spent the day at the beach. | On a passé la journée à la plage.
after that | après ça | After that, we went home. | Après ça, on est rentrés.
in the end | à la fin, finalement | In the end, I stayed at home. | Finalement, je suis resté à la maison.
barbecue | barbecue | Let's have a barbecue tonight. | Faisons un barbecue ce soir.
concert | concert | The concert was amazing. | Le concert était incroyable.
band | groupe (de musique) | My brother plays in a band. | Mon frère joue dans un groupe.
exhibition | exposition | We saw a photo exhibition. | On a vu une exposition de photos.
bowling | bowling | We went bowling on Friday. | On est allés au bowling vendredi.
whole | entier, tout | I read the whole book. | J'ai lu le livre en entier.
each other | l'un l'autre, se | We help each other. | On s'aide.
theatre | théâtre | I love going to the theatre. | J'adore aller au théâtre.
relaxing | relaxant, reposant | It was a relaxing weekend. | C'était un week-end reposant.`,
        dialogue: {
          titre: "Lundi matin", allure: 1.2, voix: { A: "tom", B: "lucy" },
          lignes: lignes(`A | Hi Lucy! How was your weekend? | Salut Lucy ! Comment s'est passé ton week-end ?
B | Really good! On Saturday, we went to a concert. My cousin's band played. | Super ! Samedi, on est allés à un concert. Le groupe de mon cousin jouait.
A | Were they good? | Ils étaient bons ?
B | No, they were terrible! But we danced the whole night. | Non, ils étaient nuls ! Mais on a dansé toute la nuit.
A | And on Sunday? | Et dimanche ?
B | I slept until noon. After that, I met Kristen and we ate a huge breakfast. | J'ai dormi jusqu'à midi. Après ça, j'ai retrouvé Kristen et on a mangé un énorme petit-déjeuner.
A | At two o'clock? | À deux heures ?
B | Of course! And you? | Évidemment ! Et toi ?
A | I bought a tent, and I slept in the garden. In the end, it rained. | J'ai acheté une tente, et j'ai dormi dans le jardin. Finalement, il a plu.`),
          questions: [
            ["Comment était le groupe ?", ["Très mauvais", "Génial", "Trop calme"]],
            ["Où Tom a-t-il dormi ?", ["Dans le jardin", "Chez Lucy", "Au concert"]],
          ],
        },
        lecture: {
          titre: "Le week-end raté (ou presque)",
          en: "Our weekend started badly. First, we wanted to have a barbecue, but it rained the whole day. Then we decided to go bowling, but everyone had the same idea, and we waited for an hour. After that, we went to the theatre. We bought the tickets, we sat down… and we saw that it was in Italian! In the end, we went home, made hot chocolate and told each other stories until two in the morning. It was the best part of the weekend.",
          fr: "Notre week-end a mal commencé. D'abord, on voulait faire un barbecue, mais il a plu toute la journée. Puis on a décidé d'aller au bowling, mais tout le monde a eu la même idée, et on a attendu une heure. Après ça, on est allés au théâtre. On a acheté les billets, on s'est assis… et on a vu que c'était en italien ! Finalement, on est rentrés, on a fait du chocolat chaud et on s'est raconté des histoires jusqu'à deux heures du matin. C'était le meilleur moment du week-end.",
          questions: [
            ["Pourquoi pas de barbecue ?", ["Il a plu", "C'était trop cher", "Ils étaient fatigués"]],
            ["Quel a été le meilleur moment ?", ["La soirée à la maison", "Le bowling", "Le théâtre"]],
          ],
        },
      },
      {
        id: "fete-4", titre: "Préparer la fête", sousTitre: "too many, not enough, for Mark",
        notions: [
          { texte: "Deux mots pour juger une quantité. <b>Too</b> (trop) se met <b>avant</b> l'adjectif : <b>too small</b>. <b>Enough</b> (assez) se met <b>après</b> l'adjectif, mais <b>avant</b> le nom : <b>big enough</b> (assez grand), <b>enough plates</b> (assez d'assiettes). Imagine un chapeau et des chaussures : too en haut, enough en bas.", exemple: { en: "The table isn't big enough, and we don't have enough chairs.", fr: "La table n'est pas assez grande, et on n'a pas assez de chaises." },
            exos: [
              qcm("« Assez chaud » se dit :", ["warm enough", "enough warm", "warm too"], "Après l'adjectif : warm enough."),
              ordre("On n'a pas assez de fourchettes.", "We don't have enough forks.", "too"),
            ] },
          { texte: "Pour <b>se répartir les tâches</b>, on utilise <b>make</b> et <b>do</b>. <b>Make</b> = fabriquer : make a cake, make coffee. <b>Do</b> = accomplir une tâche : do the shopping, do the washing-up. À la fin d'un « make », il y a quelque chose de nouveau sur la table !", exemple: { en: "I'll make the cake and you'll do the shopping.", fr: "Je ferai le gâteau et tu feras les courses." },
            exos: [
              qcm("Complète : I'm going to ___ a cake.", ["make", "do", "have"], "On fabrique : make."),
              qcm("Complète : Can you ___ the shopping?", ["do", "make", "give"], "Une tâche : do."),
              ecrire("Le sac n'est pas assez grand.", ["The bag isn't big enough", "The bag is not big enough", "The bag isn't large enough"], "The bag isn't…"),
            ] },
        ],
        mots: `present | cadeau | This present is for you. | Ce cadeau est pour toi.
candle | bougie | There are forty candles! | Il y a quarante bougies !
balloon | ballon (de baudruche) | The cat is afraid of balloons. | Le chat a peur des ballons.
decoration | décoration | The decorations are beautiful. | Les décorations sont belles.
plate | assiette | We need ten more plates. | Il nous faut dix assiettes de plus.
fork | fourchette | There's a fork on the floor. | Il y a une fourchette par terre.
spoon | cuillère | Can you pass me a spoon? | Tu peux me passer une cuillère ?
bowl | bol, saladier | Put the salad in a big bowl. | Mets la salade dans un grand saladier.
napkin | serviette (de table) | The napkins are in the drawer. | Les serviettes sont dans le tiroir.
bake | cuire au four, faire (un gâteau) | I baked a lemon cake. | J'ai fait un gâteau au citron.
mix | mélanger | Mix the eggs and the sugar. | Mélange les œufs et le sucre.
add | ajouter | Add some milk. | Ajoute un peu de lait.
champagne | champagne | The champagne is in the fridge. | Le champagne est au frigo.
crisps | chips (de paquet) | Who ate all the crisps? | Qui a mangé toutes les chips ?
speaker | enceinte (pour la musique) | The speaker is too loud. | L'enceinte est trop forte.
playlist | playlist | I love your playlist! | J'adore ta playlist !
set the table | mettre la table | Can you set the table? | Tu peux mettre la table ?
cheers | santé ! | Cheers, everyone! | Santé, tout le monde !
blow out | souffler, éteindre (une bougie) | Blow out the candles! | Souffle les bougies !
unwrap | déballer | Unwrap your present! | Déballe ton cadeau !`,
        dialogue: {
          titre: "Une heure avant la fête", allure: 1.2, voix: { A: "manon", B: "meghane" },
          lignes: lignes(`A | One hour left, and we're on time! Is the cake ready? | Plus qu'une heure, et on est dans les temps ! Le gâteau est prêt ?
B | I baked it, but… it isn't big enough for twenty people. | Je l'ai fait, mais… il n'est pas assez grand pour vingt personnes.
A | How big is it? | Il est grand comment ?
B | Like a biscuit. I didn't add enough flour. | Comme un biscuit. Je n'ai pas ajouté assez de farine.
A | Bell! OK, I'll make another one. You do the decorations. | Bell ! Bon, j'en fais un autre. Toi, tu fais les décorations.
B | I've already bought balloons! A hundred, in every colour! | J'ai déjà acheté des ballons ! Cent, de toutes les couleurs !
A | A hundred? That's too many! And have we got enough plates? | Cent ? C'est trop ! Et on a assez d'assiettes ?
B | Yes, but there are only six forks. | Oui, mais il n'y a que six fourchettes.
A | Then people can eat with spoons. Or with their fingers! | Alors les gens mangeront avec des cuillères. Ou avec les doigts !`),
          questions: [
            ["Quel est le problème du gâteau ?", ["Il est trop petit", "Il est brûlé", "Il est trop sucré"]],
            ["De quoi n'ont-elles pas assez ?", ["De fourchettes", "D'assiettes", "De ballons"]],
          ],
        },
        redaction: {
          titre: "Ta liste pour la fête", mots: 25,
          consigne: "Tu organises une fête avec Liam. Écris-lui un message : dis ce que tu as déjà fait, ce qui manque (not enough), ce que tu lui demandes de faire, et propose une idée.",
          points: [
            ["Dis ce que tu as déjà fait", "\\b(i|we) (have|have already|already|bought|made|baked|cleaned|invited|did|got|prepared)\\b", "I've already baked the cake."],
            ["Dis ce qui manque, avec enough, need ou too", "\\b(enough|need|too (many|much|small))\\b|\\bnot have\\b", "We don't have enough plates."],
            ["Demande à Liam de faire quelque chose", "\\b(can|could) you\\b|\\bplease\\b", "Can you buy some crisps?"],
            ["Propose une idée (let's, how about, shall we)", "\\b(let us|let's|how about|shall we|why do not we|we could)\\b", "How about karaoke?"],
          ],
          modele: "Hi Liam! I've already baked the cake and I bought twenty balloons. But we don't have enough plates, and there is no music. Can you bring your speaker and some crisps, please? How about karaoke after dinner?",
          modeleFr: "Salut Liam ! J'ai déjà fait le gâteau et j'ai acheté vingt ballons. Mais on n'a pas assez d'assiettes, et il n'y a pas de musique. Tu peux apporter ton enceinte et des chips, s'il te plaît ? Et si on faisait un karaoké après le dîner ?",
        },
      },
      {
        id: "fete-5", titre: "Une anecdote drôle", sousTitre: "I was dancing when…",
        notions: [
          { texte: "Pour planter le décor d'une histoire : <b>was / were + verbe -ing</b> : <b>I was dancing</b> (j'étais en train de danser). Puis l'événement surprise arrive au passé simple : <b>I was dancing when I fell</b> (je dansais quand je suis tombé). C'est notre imparfait (le décor) et notre passé composé (l'action) !", exemple: { en: "We were eating when the light went out.", fr: "On mangeait quand la lumière s'est éteinte." },
            exos: [
              trou("I was ___ when you called. (sleep)", "Je dormais quand tu as appelé.", "sleeping"),
              qcm("« Il pleuvait quand nous sommes arrivés » :", ["It was raining when we arrived.", "It rained when we were arriving.", "It was rain when we arrived."], "Le décor : was raining. L'événement : arrived."),
            ] },
          { texte: "<b>When</b> introduit l'action courte (l'événement) ; <b>while</b> (pendant que) introduit l'action longue (le décor) : <b>While I was cooking, the cat ate the fish</b>. Pense à un film : while, c'est la caméra qui tourne ; when, c'est le « boum » !", exemple: { en: "While I was talking, he fell asleep.", fr: "Pendant que je parlais, il s'est endormi." },
            exos: [
              qcm("Complète : ___ we were dancing, the cat ate the cake.", ["While", "Then", "Because"], "Une action longue : while."),
              ordre("Que faisais-tu quand j'ai appelé ?", "What were you doing when I called?", "did"),
              ecrire("Je dansais.", ["I was dancing"], "I was…"),
            ] },
        ],
        mots: `while | pendant que | He called while I was sleeping. | Il a appelé pendant que je dormais.
embarrassing | gênant | It was so embarrassing! | C'était tellement gênant !
joke | blague | He told a terrible joke. | Il a raconté une blague nulle.
kiss | embrasser, bisou | She kissed him at midnight. | Elle l'a embrassé à minuit.
hug | câlin, serrer dans ses bras | Give me a hug! | Fais-moi un câlin !
spill | renverser | Don't spill the wine! | Ne renverse pas le vin !
drop | laisser tomber | I dropped my phone. | J'ai laissé tomber mon téléphone.
broke | ai cassé (passé de break) | I broke a glass. | J'ai cassé un verre.
fell | suis tombé (passé de fall) | He fell off his chair. | Il est tombé de sa chaise.
power cut | coupure de courant | There was a power cut. | Il y a eu une coupure de courant.
shout | crier | Don't shout, I can hear you! | Ne crie pas, je t'entends !
whisper | chuchoter | They were whispering in the hall. | Ils chuchotaient dans l'entrée.
shocked | choqué | Everyone was shocked. | Tout le monde était choqué.
surprised | surpris | I was really surprised. | J'étais vraiment surpris.
confused | perdu, qui ne comprend pas | Sorry, I'm a bit confused. | Pardon, je suis un peu perdu.
hilarious | hilarant | Your story is hilarious! | Ton histoire est hilarante !
realise | se rendre compte | I realised it was Sunday. | Je me suis rendu compte que c'était dimanche.
pretend | faire semblant | He pretended to be asleep. | Il a fait semblant de dormir.
secret | secret | Can you keep a secret? | Tu sais garder un secret ?
guess | deviner | Guess who I saw yesterday! | Devine qui j'ai vu hier !`,
        dialogue: {
          titre: "La surprise de Mark", allure: 1.22, voix: { A: "manon", B: "priya" },
          lignes: lignes(`B | So, was Mark surprised? I missed everything! | Alors, Mark a été surpris ? J'ai tout raté !
A | Listen. We were all hiding in the dark, Kira was behind the sofa, and Liam was whispering jokes. | Écoute. On était tous cachés dans le noir, Kira était derrière le canapé, et Liam chuchotait des blagues.
B | Of course he was. | Évidemment.
A | Then somebody knocked. We all shouted: SURPRISE! | Puis quelqu'un a frappé. On a tous crié : SURPRISE !
B | And Mark? | Et Mark ?
A | It wasn't Mark. It was the pizza man! He dropped twelve pizzas. | Ce n'était pas Mark. C'était le livreur de pizzas ! Il a laissé tomber douze pizzas.
B | No! That's hilarious! | Non ! C'est hilarant !
A | And while we were cleaning the floor, Mark came in and said: "What's happening?" | Et pendant qu'on nettoyait le sol, Mark est entré et a dit : « Qu'est-ce qui se passe ? »
B | Poor pizza man! | Pauvre livreur !
A | He stayed until midnight. He's a great dancer! | Il est resté jusqu'à minuit. Il danse super bien !`),
          questions: [
            ["Qui a frappé à la porte en premier ?", ["Le livreur de pizzas", "Mark", "Priya"]],
            ["Que faisaient-ils quand Mark est entré ?", ["Ils nettoyaient le sol", "Ils dansaient", "Ils mangeaient"]],
          ],
        },
        lecture: {
          titre: "Le discours du mariage",
          en: "Two years ago, I was at my best friend's wedding. Everyone was sitting in the garden, and I was reading my speech. I was very nervous. While I was talking, I noticed that people were laughing. I thought: great, they love my jokes! Then I realised that a small dog was standing behind me. He was eating the wedding cake! I pretended that it was part of the show and I said: \"He's the first guest!\" The couple still laugh about it today.",
          fr: "Il y a deux ans, j'étais au mariage de mon meilleur ami. Tout le monde était assis dans le jardin, et je lisais mon discours. J'étais très stressé. Pendant que je parlais, j'ai remarqué que les gens riaient. J'ai pensé : super, ils adorent mes blagues ! Puis je me suis rendu compte qu'un petit chien se tenait derrière moi. Il mangeait le gâteau de mariage ! J'ai fait semblant que ça faisait partie du spectacle et j'ai dit : « C'est le premier invité ! » Le couple en rit encore aujourd'hui.",
          questions: [
            ["Pourquoi les gens riaient-ils ?", ["Un chien mangeait le gâteau", "Les blagues étaient drôles", "Il est tombé"]],
            ["Que faisait le narrateur ?", ["Il lisait son discours", "Il coupait le gâteau", "Il promenait un chien"]],
          ],
        },
      },
      {
        id: "fete-6", titre: "Se dire au revoir", sousTitre: "I used to be shy",
        notions: [
          { texte: "Pour parler d'une habitude <b>d'avant, qui est finie</b> : <b>used to</b> + verbe : <b>I used to be shy</b> (avant, j'étais timide… plus maintenant). Il n'y a pas de mot exact en français : c'est notre imparfait + « avant ». Toi aussi : <b>I used to speak no English!</b>", exemple: { en: "I used to live in Paris.", fr: "Avant, j'habitais à Paris." },
            exos: [
              trou("We ___ to play here when we were children.", "Avant, on jouait ici quand on était enfants.", "used"),
              qcm("« I used to smoke » veut dire :", ["Je fumais avant, mais plus maintenant.", "J'ai l'habitude de fumer.", "Je vais fumer."], "Used to = avant, et c'est fini."),
            ] },
          { texte: "Quand tu n'es <b>pas sûr</b> de l'avenir, remplace will par <b>might</b> (peut-être que) : <b>I might come</b> (je viendrai peut-être). Compare : <b>I'll come</b> = promis ! ; <b>I might come</b> = on verra. Might ne change jamais, et pas de to derrière.", exemple: { en: "I might move to London next year.", fr: "Je vais peut-être déménager à Londres l'année prochaine." },
            exos: [
              qcm("« Il pleuvra peut-être » se dit :", ["It might rain.", "It mights rain.", "It might to rain."], "Ni -s, ni to."),
              ordre("Je serai peut-être en retard.", "I might be late.", "will"),
              ecrire("Avant, je jouais au tennis.", ["I used to play tennis", "I used to play tennis before"], "I used to…"),
            ] },
        ],
        mots: `might | va peut-être | She might come later. | Elle viendra peut-être plus tard.
keep in touch | rester en contact | Let's keep in touch! | Restons en contact !
thank | remercier | I want to thank you all. | Je veux tous vous remercier.
appreciate | apprécier | I really appreciate your help. | J'apprécie vraiment ton aide.
exhausted | épuisé | I danced all night, I'm exhausted! | J'ai dansé toute la nuit, je suis épuisé !
friendship | amitié | Friendship is important to me. | L'amitié est importante pour moi.
text | SMS, envoyer un SMS | Text me when you get home. | Envoie-moi un SMS quand tu arrives.
social media | réseaux sociaux | I'm not on social media. | Je ne suis pas sur les réseaux sociaux.
agree | être d'accord | I agree with you. | Je suis d'accord avec toi.
disagree | ne pas être d'accord | We often disagree about music. | On n'est souvent pas d'accord sur la musique.
opinion | avis, opinion | What's your opinion? | Quel est ton avis ?
used to | (avant, je…) | I used to be very shy. | Avant, j'étais très timide.
forever | pour toujours | I'll remember this party forever. | Je me souviendrai de cette fête pour toujours.
teenager | adolescent, adolescente | He was a difficult teenager. | C'était un adolescent difficile.
childhood | enfance | I had a happy childhood. | J'ai eu une enfance heureuse.
grow up | grandir | Children grow up so fast! | Les enfants grandissent si vite !
easy | facile | This lesson was easy! | Cette leçon était facile !
difficult | difficile | It's difficult to say goodbye. | C'est difficile de dire au revoir.
matter | compter, avoir de l'importance | It doesn't matter! | Ça n'a pas d'importance !
seem | sembler, avoir l'air | You seem happy tonight. | Tu as l'air heureux ce soir.`,
        dialogue: {
          titre: "Deux heures du matin", allure: 1.22, voix: { A: "manon", B: "mark" },
          lignes: lignes(`B | What a party! I'm exhausted. I really appreciate it, Kristen. | Quelle fête ! Je suis épuisé. J'ai vraiment apprécié, Kristen.
A | It was fun! You seem happier now. | C'était amusant ! Tu as l'air plus heureux maintenant.
B | I am. You know, I used to hate parties. | Oui. Tu sais, avant, je détestais les fêtes.
A | Really? Why? | Vraiment ? Pourquoi ?
B | I was a shy teenager. I used to stay at home and listen to the noise next door. | J'étais un adolescent timide. Je restais à la maison et j'écoutais le bruit des voisins.
A | And now you ARE the noise! | Et maintenant, le bruit, c'est TOI !
B | True! Listen, I might have a dinner next month. Would you like to come? | C'est vrai ! Écoute, je ferai peut-être un dîner le mois prochain. Ça te dirait de venir ?
A | I'd love to. Can I bring my cat? | Avec grand plaisir. Je peux amener mon chat ?
B | …Text me. We'll see. | …Envoie-moi un message. On verra.`),
          questions: [
            ["Comment était Mark adolescent ?", ["Timide", "Bavard", "Sportif"]],
            ["Le dîner de Mark est-il sûr ?", ["Non, c'est peut-être", "Oui, samedi", "Non, il est annulé"]],
          ],
        },
        redaction: {
          titre: "Merci pour la fête !", mots: 35,
          consigne: "C'est le lendemain de la fête. Écris à Kristen : remercie-la, raconte ton meilleur moment au passé, dis ce qui a changé pour toi (I used to…), et propose de vous revoir.",
          points: [
            ["Commence par Dear ou Hi Kristen", "^(dear|hi|hello|hey)\\b", "Dear Kristen,"],
            ["Remercie-la", "\\b(thank you|thanks|appreciate)\\b", "Thank you for the party!"],
            ["Raconte un moment au passé", "\\b(i|we|you|liam|mark|kristen|emilie|bell|kira|everyone|it) (was|were|danced|laughed|ate|met|loved|had|sang|drank|talked|enjoyed|told|saw|made)\\b", "We danced until midnight."],
            ["Dis ce qui a changé, avec used to", "\\bused to\\b", "I used to be shy, but now I talk to everyone."],
            ["Propose de vous revoir", "\\b(let us|let's|shall we|how about|would you like|see you|come to|keep in touch|next (week|time|month|weekend))\\b", "Would you like to come to dinner next week?"],
          ],
          modele: "Dear Kristen, thank you for the party! I met so many nice people. We danced until midnight, and Liam's jokes were hilarious. I used to be shy, but last night I talked to everyone, in English! Would you like to come to dinner next week? Best wishes, Alex",
          modeleFr: "Chère Kristen, merci pour la fête ! J'ai rencontré tellement de gens sympas. On a dansé jusqu'à minuit, et les blagues de Liam étaient hilarantes. Avant, j'étais timide, mais hier soir j'ai parlé à tout le monde, en anglais ! Ça te dirait de venir dîner la semaine prochaine ? Amitiés, Alex",
        },
      },
    ],
    mission: {
      titre: "Mission : la fête de Maplewood", lieu: "Chez Kristen, samedi soir", role: "elles t'attendaient !",
      lignes: [
        dit("You came! We're all here: Émilie, Bell, Kira and me. Give me your coat. How are you?", "Tu es venu ! On est toutes là : Émilie, Bell, Kira et moi. Donne-moi ton manteau. Comment vas-tu ?"),
        choix(["I'm great, thank you for inviting me! This is for you.", "A present? You shouldn't have! Can I unwrap it now?", "Un cadeau ? Il ne fallait pas ! Je peux le déballer maintenant ?"],
          ["Really well! I brought some crisps and a cake.", "Perfect, we don't have enough food! Come and meet everyone.", "Parfait, on n'a pas assez à manger ! Viens, je te présente tout le monde."],
          ["!I'm great. I bringed a cake.", "Mmm, cake! And a small mistake!", "Bring est irrégulier : I brought a cake."]),
        par("meghane", dit("Look, that's Leo, near the window. The one with the great shirt! He used to live in France!", "Regarde, c'est Leo, près de la fenêtre. Celui avec la super chemise ! Avant, il habitait en France !")),
        par("meghane", choix(["The tall man with curly hair? What's he like?", "He's a bit shy, but really funny. Go and say hello!", "Il est un peu timide, mais vraiment drôle. Va lui dire bonjour !"],
          ["!How is he like?", "I think I know what you mean!", "Pour le caractère : What is he like? Pour le physique : What does he look like?"])),
        par("meghane", libre("Présente-toi à Leo et dis une chose sur toi", "\\b(my name is|i am|i live|i work|i like|i love|nice to meet)\\b", "Hi, I'm Alex. I live near Kristen.", "Leo likes you already! So, how was your week?", "Leo t'apprécie déjà ! Alors, comment s'est passée ta semaine ?")),
        par("kira", libre("Raconte une chose que tu as faite cette semaine (au passé)", "\\b(i|we) (\\w+ed|was|were|went|had|saw|ate|drank|met|made|bought|told|gave|slept|spent|took|came|got|did|read|ran|swam|wrote|found)\\b", "I went to the gym and I met Kira.", "Sounds good! Oh, I love this song! Shall we dance?", "Pas mal ! Oh, j'adore cette chanson ! On danse ?")),
        par("kira", choix(["I'd love to! But I'm a terrible dancer.", "Me too! While we were dancing last year, I broke a lamp!", "Moi aussi ! L'année dernière, pendant qu'on dansait, j'ai cassé une lampe !"],
          ["Maybe later. I'm still eating!", "Ha! Good idea. While we were dancing last year, I broke a lamp!", "Ha ! Bonne idée. L'année dernière, pendant qu'on dansait, j'ai cassé une lampe !"],
          ["!Yes, let's to dance!", "Yes! Almost!", "Après let's, le verbe tout simple : Let's dance!"])),
        par("kira", choix(["That's hilarious! Were you embarrassed?", "A little! But everyone laughed, so it didn't matter.", "Un peu ! Mais tout le monde a ri, alors ça n'avait pas d'importance."],
          ["!You are embarrassing?", "Me? Embarrassing? Probably!", "Ce qu'on ressent, c'est -ed : Were you embarrassed?"])),
        par("emilie", dit("It's almost midnight already! Do you remember your first coffee in Rosebury? I'm so happy that you live here now.", "Il est déjà presque minuit ! Tu te souviens de ton premier café à Rosebury ? Je suis tellement contente que tu habites ici maintenant.")),
        par("emilie", libre("Remercie tes guides et propose de vous revoir", "\\b(thank|thanks|appreciate|let us|let's|see you|would you like|how about|come|next|keep in touch)\\b", "Thank you for everything! Would you like to come to dinner next week?", "I'd love to! You know, in Rosebury, you were so quiet. Now listen to yourself: you speak English!", "Avec grand plaisir ! Tu sais, à Rosebury, tu ne disais presque rien. Et maintenant, écoute-toi : tu parles anglais !")),
        choix(["I used to be shy. Not any more! Cheers, neighbour!", "Cheers! To you, to Rosebury, and to Maplewood!", "Santé ! À toi, à Rosebury et à Maplewood !"],
          ["Thanks to you, and to the cat! Cheers!", "Cheers! To you, to Rosebury, and to Maplewood!", "Santé ! À toi, à Rosebury et à Maplewood !"]),
      ],
    },
  });
})();
