// Test de niveau B2 : grammaire, une écoute et un texte tirés au hasard (voir ecranTest dans app.js).
(function () {
  const { q, dial, redac } = window.EC;
  const ecoute = (d) => ({ type: "dialogue", ...d }), texte = (r) => ({ type: "redaction", ...r });
  window.TESTS.B2 = [
    q("Complete: If I had known, I ___ you.", "would have told | would tell | had told"),
    q("Complete: If she hadn't left, we ___ married now.", "would be | would have been | will be"),
    q("Complete: You ___ have told me! I waited for hours.", "should | must | had"),
    q("Complete: I wish I ___ speak Italian.", "could | can | would can"),
    q("Complete: I wish I ___ that. It was stupid.", "hadn't said | didn't say | wouldn't say"),
    q("Complete: He ___ have done it: he was in Spain.", "can't | mustn't | shouldn't"),
    q("Complete: The road is wet. It ___ last night.", "must have rained | should have rained | had to rain"),
    q("Complete: The film ___ in our street at the moment.", "is being shot | is shooting | has shot"),
    q("Complete: The server ___ last week.", "should have been updated | should have updated | should be update"),
    q("Complete: He is said ___ very rich.", "to be | being | that he is"),
    q("Complete: She denied ___ the letter.", "writing | to write | write"),
    q("Complete: He promised ___ back.", "to come | coming | come"),
    q("« Remember to lock the door » means:", "Pense à fermer la porte | Tu te souviens d'avoir fermé la porte | Arrête de fermer la porte"),
    q("Complete: I'm used to ___ up early.", "getting | get | got"),
    q("Complete: By Friday, I ___ the whole season.", "will have watched | will watching | have watched"),
    q("Complete: She won, ___ surprised everybody.", "which | that | what"),
    q("Complete: ___ the rain, we had fun.", "Despite | Although | Even though"),
    q("Complete: The more I practise, the ___ I get.", "better | best | more good"),
    q("Complete: I'd rather you ___ that.", "didn't do | don't do | not to do"),
    q("Complete: It's high time we ___.", "left | leave | leaving"),
    q("Complete: She lives here, ___?", "doesn't she | isn't she | don't she"),
    q("Complete: You can stay, ___ you're quiet.", "provided that | unless | despite"),
    q("Complete: I ___ here for six years.", "have been working | am working | work"),
    q("Complete: My boss made me ___ until eight.", "stay | to stay | staying"),
    q("Which is correct?", "Could you tell me what time it is? | Could you tell me what time is it? | Could you tell me what is it time?"),
    q("Complete: I hardly ___ him.", "know | don't know | knowing"),
    q("Complete: The police ___ arrived.", "have | has | is"),
    q("« Eventually » means:", "finalement | éventuellement | évidemment"),
    ecoute(dial("Listen: the wrong interview", 1.5, "A=emilie,B=callum", `
A | Thanks for coming in, Callum. I've been looking forward to meeting you. | Merci d'être venu, Callum. J'avais hâte de vous rencontrer.
B | Thank you. I must admit, I'm slightly nervous. | Merci. J'avoue que je suis légèrement nerveux.
A | There's no need. So, how long have you been working with lions? | Il n'y a pas de quoi. Alors, depuis combien de temps travaillez-vous avec des lions ?
B | With… I'm sorry, did you say lions? | Avec… pardon, vous avez dit des lions ?
A | Yes. It says on your CV that you've managed difficult personalities for ten years. | Oui. Votre CV dit que vous gérez des personnalités difficiles depuis dix ans.
B | I meant my colleagues. I'm an accountant. | Je parlais de mes collègues. Je suis comptable.
A | Oh dear. Then you must have taken the wrong lift. The bank is on the fourth floor. This is the zoo's office. | Oh là là. Alors vous avez dû prendre le mauvais ascenseur. La banque est au quatrième. Ici, c'est le bureau du zoo.
B | I should have known. The receptionist was holding a snake. | J'aurais dû m'en douter. La réceptionniste tenait un serpent.
A | Out of curiosity, how much would the bank have paid you? | Par curiosité, combien la banque vous aurait-elle payé ?
B | Thirty-six thousand. Why? | Trente-six mille. Pourquoi ?
A | We'd go up to forty. And the lions hardly ever complain. | Nous irions jusqu'à quarante. Et les lions ne se plaignent presque jamais.
B | …Could you tell me when I'd start? | …Pourriez-vous me dire quand je commencerais ?`,
      `Why is Callum in the wrong place? | He took the wrong lift | He lied on his CV | The bank has moved
What did "difficult personalities" really mean? | His colleagues | Lions | His children
Comment réagit-il à la fin ? | Il est tenté par le poste | Il s'enfuit | Il se fâche`)),
    ecoute(dial("Listen: the flat next door", 1.5, "A=ruby,B=tom", `
A | Tom, have you heard anything from next door lately? | Tom, tu as entendu quelque chose chez le voisin, ces temps-ci ?
B | Nothing at all. It's been wonderful. | Rien du tout. C'est merveilleux.
A | That's just it. He used to play the trumpet every single night. | Justement. Avant, il jouait de la trompette tous les soirs.
B | Maybe he's finally got some lessons. Or some manners. | Il a peut-être enfin pris des cours. Ou appris la politesse.
A | His letterbox is full, and I haven't seen his cat since Tuesday. | Sa boîte aux lettres est pleine, et je n'ai pas vu son chat depuis mardi.
B | He might have gone on holiday. | Il est peut-être parti en vacances.
A | Without telling anyone? He would have asked us to water his plants. | Sans prévenir personne ? Il nous aurait demandé d'arroser ses plantes.
B | After what happened to the last ones? I doubt it. | Après ce qui est arrivé aux dernières ? J'en doute.
A | Should we call somebody? | On devrait appeler quelqu'un ?
B | Hang on. Do you hear that? | Attends. Tu entends ?
A | Is that… a trumpet? | C'est… une trompette ?
B | Oh no. It's two trumpets. | Oh non. C'est deux trompettes.`,
      `Why is Ruby worried? | The neighbour has been silent for days | The neighbour is too noisy | The cat is ill
What probably happened to the plants last time? | Tom and Ruby let them die | The cat ate them | They were stolen
Que comprend-on à la fin ? | Le voisin est revenu, avec un autre trompettiste | Le voisin a déménagé | Tom joue de la trompette`)),
    texte(redac("Test: a formal complaint", 90, "You spent a weekend in a hotel and everything went wrong. Write a formal letter: explain the context, describe two problems, say what should have been done, say what you expect, and close politely.", [
      ["Say why you are writing", "\\b(i am writing|i would like to|complain|complaint|express)\\b", "I am writing to complain about my stay."],
      ["Describe the problems in the past", "\\b(was|were|had|did not|could not|\\w+ed)\\b", "The heating did not work."],
      ["Say what should have been done", "\\b(should|could) (not )?have (been )?\\w+", "The room should have been cleaned."],
      ["Say what you expect", "\\b(refund|compensation|apology|expect|would appreciate|grateful|request)\\b", "I would appreciate a partial refund."],
      ["Close politely", "\\b(look forward to|yours (sincerely|faithfully)|regards)\\b", "I look forward to hearing from you."],
    ], "Dear Sir or Madam, I am writing to complain about my stay at the Seaview Hotel last weekend. First of all, the room had no view of the sea, but a very detailed view of a car park. Moreover, the heating did not work, and when I called reception, I was told to wear a second pullover. The problem should have been repaired immediately, or we should have been offered another room. To make matters worse, breakfast was served at five in the morning, which was not mentioned on your website. I would therefore appreciate a refund of at least half of the price. If I had wanted to be cold, tired and hungry, I would have gone camping. I look forward to hearing from you. Yours faithfully, Tom", "Madame, Monsieur, je vous écris pour me plaindre de mon séjour au Seaview Hotel le week-end dernier. Tout d'abord, la chambre n'avait pas vue sur la mer, mais une vue très détaillée sur un parking. De plus, le chauffage ne marchait pas, et quand j'ai appelé la réception, on m'a dit de mettre un deuxième pull. Le problème aurait dû être réparé immédiatement, ou on aurait dû nous proposer une autre chambre. Pour ne rien arranger, le petit déjeuner était servi à cinq heures du matin, ce qui n'était pas indiqué sur votre site. J'apprécierais donc un remboursement d'au moins la moitié du prix. Si j'avais voulu avoir froid, sommeil et faim, je serais allé camper. Dans l'attente de votre réponse. Cordialement, Tom")),
    texte(redac("Test: should everyone learn to code?", 100, "Write an opinion essay: « Should everyone learn to code at school? » Give your opinion, two arguments, answer the other side, use an example, and conclude.", [
      ["Give your opinion", "\\b(in my (opinion|view)|i (strongly )?(believe|think)|to my mind|it seems to me)\\b", "In my view, everyone should try it."],
      ["Organise two arguments", "\\b(first of all|firstly|to begin with|moreover|what is more|furthermore|in addition|secondly|besides)\\b", "First of all, it teaches patience."],
      ["Answer the other side", "\\b(some (people )?(would|will|say|may|might|think|argue)|although|however|even though|on the other hand|whereas|despite)\\b", "Some would say that it's useless."],
      ["Give an example", "\\b(for example|for instance|such as|when i|my \\w+)\\b", "For example, my sister repaired her own website."],
      ["Conclude", "\\b(to conclude|in conclusion|to sum up|on the whole|all in all|that is why)\\b", "To conclude, one hour a week would be enough."],
    ], "In my view, everyone should learn to code a little, just as everyone should learn to cook an egg. First of all, it teaches patience. A computer never gets angry, but it never forgives a missing comma either. Moreover, we use programs all day long without knowing who made the decisions inside them. For example, my sister was refused a loan by a machine, and nobody at the bank could explain why. Some would say that most children will never become programmers, and they are right. However, most of them will never become poets, and we still teach them poems. To conclude, one hour a week would be enough. The aim isn't to create engineers, but citizens who dare to ask how it works.", "À mon avis, tout le monde devrait apprendre à coder un peu, comme tout le monde devrait apprendre à cuire un œuf. Tout d'abord, ça enseigne la patience. Un ordinateur ne s'énerve jamais, mais il ne pardonne jamais non plus une virgule manquante. De plus, on utilise des programmes toute la journée sans savoir qui a pris les décisions à l'intérieur. Par exemple, une machine a refusé un prêt à ma sœur, et personne à la banque n'a pu expliquer pourquoi. Certains diront que la plupart des enfants ne deviendront jamais programmeurs, et ils ont raison. Cependant, la plupart ne deviendront jamais poètes, et on leur apprend quand même des poèmes. Pour conclure, une heure par semaine suffirait. Le but n'est pas de créer des ingénieurs, mais des citoyens qui osent demander comment ça marche.")),
  ];
})();
