// Test de niveau B1 : grammaire, une écoute et un texte tirés au hasard (voir ecranTest dans app.js).
(function () {
  const { q, dial, redac } = window.EC;
  const ecoute = (d) => ({ type: "dialogue", ...d }), texte = (r) => ({ type: "redaction", ...r });
  window.TESTS.B1 = [
    q("Complète : I ___ here since 2019.", "have worked | work | worked"),
    q("Complète : We ___ the client yesterday.", "called | have called | had call"),
    q("Complète : I ___ to smoke, but I stopped.", "used | use | am used"),
    q("Complète : The car ___ repaired at the moment.", "is being | is been | has being"),
    q("Complète : The computer ___ last week.", "was stolen | stole | has stolen"),
    q("Complète : That's the man ___ dog bit me.", "whose | who | which"),
    q("Complète : This is the hotel ___ we stayed.", "where | which | who"),
    q("« Il doit être chez lui, il y a de la lumière » :", "He must be at home. | He can't be at home. | He has at home."),
    q("« Impossible que ce soit lui ! »", "It can't be him! | It mustn't be him! | It might be him!"),
    q("Complète : If I ___ more time, I would learn Japanese.", "had | would have | have"),
    q("Complète : If I were you, I ___ call her.", "would | will | had"),
    q("« I'm tired. » → She said…", "she was tired | I was tired | she is been tired"),
    q("Complète : He ___ me that he was ill.", "told | said | told to"),
    q("« Where do you live? » → He asked me…", "where I lived | where did I live | where do I live"),
    q("« Don't move! » → She told me…", "not to move | to not moving | don't move"),
    q("Complète : ___ the rain, we went out.", "Despite | Although | Despite of"),
    q("Complète : It was ___ a good film!", "such | so | very"),
    q("Complète : I'd rather ___ at home.", "stay | to stay | staying"),
    q("Complète : I'm looking forward to ___ you.", "seeing | see | saw"),
    q("Complète : When we arrived, the film ___.", "had already started | has already started | already starts"),
    q("Complète : I was cooking when the phone ___.", "rang | was ringing | has rung"),
    q("Le parking est gratuit. Donc…", "You don't have to pay. | You mustn't pay. | You must to pay."),
    q("Quelle phrase est juste ?", "Could you tell me where the station is? | Could you tell me where is the station? | Could you tell me where does the station is?"),
    q("Complète : You'll be ___ to see the sea.", "able | can | possible"),
    q("Complète : The printer isn't working. I need to have it ___.", "repaired | repair | repairing"),
    q("« C'est tombé en panne » se dit :", "It broke down. | It broke up. | It broke in."),
    ecoute(dial("Écoute : la panne du lundi", 1.25, "A=nadia,B=marcus", `
A | IT support, Nadia speaking. | Support informatique, Nadia à l'appareil.
B | Hi, it's Marcus from the third floor. I can't get into my account. | Bonjour, c'est Marcus, du troisième étage. Je n'arrive pas à entrer dans mon compte.
A | OK. Have you changed your password recently? | D'accord. Vous avez changé votre mot de passe récemment ?
B | Yes, on Friday. But I wrote it on a piece of paper and my dog ate it. | Oui, vendredi. Mais je l'ai écrit sur un bout de papier et mon chien l'a mangé.
A | I see. I can send you a new one, but I'll need your badge number. | Je vois. Je peux vous en envoyer un nouveau, mais il me faut votre numéro de badge.
B | It was on the same piece of paper. | Il était sur le même bout de papier.
A | In that case, you'd better come down to the basement. Bring some form of ID. | Dans ce cas, vous feriez mieux de descendre au sous-sol. Apportez une pièce d'identité.
B | Can I come after lunch? I've got a meeting until one. | Je peux venir après déjeuner ? J'ai une réunion jusqu'à une heure.
A | Come at half past one. And Marcus, don't bring the dog. | Venez à une heure et demie. Et Marcus, n'amenez pas le chien.`,
      `Pourquoi Marcus n'a-t-il plus son mot de passe ? | Son chien a mangé le papier | Il l'a changé ce matin | Nadia l'a effacé
Que doit-il apporter ? | Une pièce d'identité | Son ordinateur | Un nouveau badge
À quelle heure doit-il venir ? | 13 h 30 | 13 h | 12 h 30`)),
    ecoute(dial("Écoute : le voyage raté", 1.25, "A=hannah,B=leo", `
A | You're back already? I thought you were in Portugal until Sunday. | Tu es déjà rentré ? Je croyais que tu étais au Portugal jusqu'à dimanche.
B | I was supposed to be. But I never got there. | C'était prévu. Mais je n'y suis jamais arrivé.
A | Why? What happened? | Pourquoi ? Qu'est-ce qui s'est passé ?
B | I fell asleep at the airport. When I woke up, the plane had left. | Je me suis endormi à l'aéroport. Quand je me suis réveillé, l'avion était parti.
A | Didn't they call your name? | Ils n'ont pas appelé ton nom ?
B | Four times, apparently. I was wearing headphones. | Quatre fois, apparemment. Je portais un casque.
A | You could have taken the next flight. | Tu aurais pu prendre le vol suivant.
B | It was twice as expensive. So I spent three days at my sister's instead. | Il coûtait deux fois plus cher. Alors j'ai passé trois jours chez ma sœur à la place.
A | And how was it? | Et c'était comment ?
B | Honestly? The food was better, and nobody got sunburnt. | Franchement ? On mangeait mieux, et personne n'a pris de coup de soleil.`,
      `Pourquoi Leo a-t-il raté son avion ? | Il dormait | Il y avait des bouchons | Il avait perdu son passeport
Pourquoi n'a-t-il pas pris le vol suivant ? | Il était trop cher | Il était complet | Il n'y en avait pas
Où a-t-il passé ses vacances ? | Chez sa sœur | Au Portugal | À l'aéroport`)),
    texte(redac("Test : un mail au support", 50, "Ton ordinateur du travail a un problème. Écris au support : dis ce qui se passe et depuis quand, dis ce que tu as déjà essayé, explique pourquoi c'est urgent, et demande poliment quand ce sera réparé.", [
      ["Décris le problème", "\\b(does not|is not|will not|can ?not|stopped|broke|crash|crashes|crashed|frozen|freezes|slow|broken|problem|issue|error)\\b", "My laptop doesn't start."],
      ["Dis depuis quand", "\\b(since|for (two|three|four|five|a|an|several|\\d+)|yesterday|this morning)\\b", "It has been like this since Monday."],
      ["Dis ce que tu as déjà essayé", "\\b(have|has) (already |also |just )?(tried|restarted|checked|unplugged|changed|turned|done|reset|updated|called)\\b|\\b(tried|restarted|checked)\\b", "I've already restarted it."],
      ["Explique pourquoi c'est urgent", "\\b(because|urgent|deadline|as soon as|meeting|need it)\\b", "It's urgent because I have a meeting."],
      ["Pose une question polie", "\\b(could|would|do you know|let me know|can) (you|me|it|when|if)?\\b", "Could you tell me when it will be repaired?"],
    ], "Hello, I'm writing because my laptop doesn't start properly. It has been very slow since Monday, and this morning the screen stayed black. I've already restarted it three times and I've checked the cable. It's quite urgent, because I have an important meeting tomorrow at nine. Could you tell me when it will be repaired? If it takes more than a day, would it be possible to borrow another one? Thank you for your help. Kind regards, Alex", "Bonjour, je vous écris parce que mon portable ne démarre pas correctement. Il est très lent depuis lundi, et ce matin l'écran est resté noir. Je l'ai déjà redémarré trois fois et j'ai vérifié le câble. C'est assez urgent, parce que j'ai une réunion importante demain à neuf heures. Pourriez-vous me dire quand il sera réparé ? Si ça prend plus d'une journée, serait-il possible d'en emprunter un autre ? Merci pour votre aide. Cordialement, Alex")),
    texte(redac("Test : une journée inoubliable", 60, "Raconte une journée que tu n'oublieras jamais, vraie ou inventée : plante le décor, raconte ce qui est arrivé, rapporte ce que quelqu'un a dit, et explique ce que tu ferais aujourd'hui si ça recommençait.", [
      ["Plante le décor (was / were …ing)", "\\b(was|were) (\\w+ )?\\w+ing\\b", "It was raining and I was walking home."],
      ["Raconte l'événement", "\\b(suddenly|when|all of a sudden|then|that day|at first)\\b", "Suddenly, a horse stopped in front of me."],
      ["Rapporte des paroles", "\\b(said|told|asked)\\b", "A man told me that it was his horse."],
      ["Dis ce que tu ferais si ça recommençait", "\\bif (it|i|that|this|someone|we)\\b", "If it happened again, I would take a photo."],
      ["Utilise would", "\\bwould\\b", "I would stay calm."],
    ], "Three years ago, I was walking home after work. It was raining, and nobody was in the street. Suddenly, a white horse stopped in front of me. It looked at me as if it knew me. A few minutes later, a man arrived. He told me that the horse had escaped from a wedding, and he asked me if I could hold it while he called someone. I had never touched a horse before! In the end, they invited me to the party. If it happened again, I would wear better shoes.", "Il y a trois ans, je rentrais à pied après le travail. Il pleuvait, et il n'y avait personne dans la rue. Soudain, un cheval blanc s'est arrêté devant moi. Il me regardait comme s'il me connaissait. Quelques minutes plus tard, un homme est arrivé. Il m'a dit que le cheval s'était échappé d'un mariage, et il m'a demandé si je pouvais le tenir pendant qu'il appelait quelqu'un. Je n'avais jamais touché un cheval ! Finalement, ils m'ont invité à la fête. Si ça recommençait, je mettrais de meilleures chaussures.")),
  ];
})();
