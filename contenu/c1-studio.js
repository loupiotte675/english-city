// Vague 6, Studio City (C1), dernier quartier : le Studio TV. Pas de leçons : le BOSS FINAL, « The Last Call », la fin de la série
// The Night Desk, à écouter sans aucun texte (en silencieux : à lire sans traduction). Suite de contenu/serie-c1.js, plan dans SERIE.md.
(function () {
  (window.QUARTIERS_C1 ||= []).push({
    id: "studio", nom: "Le Studio TV", situation: "Boss final : un épisode sans aucun texte", niveau: "C1", boss: true,
    guide: "kira", guides: ["emilie", "manon", "meghane", "kira"], dessin: "studio", couleur: "#4a3aa8",
    bonjour: ["This is it. No text, no help, no safety net. You're ready.", "Tu te souviens de ton premier « a coffee, please » ? Ce soir, on éteint les sous-titres pour de bon. Un épisode entier, la fin de The Night Desk, puis des questions sur l'histoire, sur ce que les gens veulent vraiment dire, et sur l'humour. Écoute d'abord les épisodes, dans Histoires : ici, c'est leur fin. On est toutes les quatre derrière la vitre."],
    lecons: [],
    mission: {
      titre: "Boss final : The Last Call", lieu: "Le Studio TV", role: "les quatre guides", boss: true, lignes: [],
      episode: {
        titre: "The Last Call", fr: "Le dernier appel", allure: 1.35, voix: "D=dani, F=frank, S=sol, G=grace, E=caller, V=vane, H=hale, P=pike",
        noms: { caller: "Eddie", vane: "Robert Vane", pike: "Edith Pike" }, // au générique et dans le texte
        resume: "Dernière nuit du Night Desk, et la même tempête qu'en 1998. Vane a disparu avec son bateau, et Eddie avec lui. Il est 2 h 17.",
        scenes: [
          { lieu: "The Night Desk. Seventeen minutes past two. The phone rings. | Le Night Desk. Deux heures dix-sept. Le téléphone sonne.", lignes: `
D | Frank. It's yours. | Frank. C'est pour toi.
F | Night Desk. Eddie, is that you? | Night Desk. Eddie, c'est toi ?
V | I'm afraid not, Mr Moss. | Je crains que non, monsieur Moss.
F | …Councillor. You've got a nerve. | …Monsieur le conseiller. Vous ne manquez pas de culot.
V | I wouldn't normally ring so late. | En temps normal, je n'appellerais pas si tard.
F | We close at six. If it's a complaint, there's a form. | On ferme à six heures. Si c'est une réclamation, il y a un formulaire.
V | It's rather dark out here. | Il fait plutôt noir, ici.
D | Where's "here", Mr Vane? | C'est où, « ici », monsieur Vane ?
V | About two miles off the point. The engine's stopped. The instruments have gone. I find I can't see the shore. I can't, in fact, see my own hands. | À environ trois kilomètres de la pointe. Le moteur s'est arrêté. Les instruments sont morts. Je constate que je ne vois pas la côte. Je ne vois pas, en fait, mes propres mains.
S | He's on the boat. In this. He's out of his mind. | Il est sur le bateau. Par ce temps. Il a perdu la tête.
F | Is my brother with you? | Mon frère est avec vous ?
V | He's trying to start the pump. He's been very decent about it, considering. | Il essaie de lancer la pompe. Il est très correct, vu les circonstances.
F | Considering. | Vu les circonstances.
V | I wonder if I might trouble you for a light. | Je me demandais si je pouvais vous demander un peu de lumière.` },
          { lieu: "The same call. The wind is getting louder. | Le même appel. Le vent forcit.", lignes: `
G | Hang on. He wants us to do what? | Attends. Il veut qu'on fasse quoi ?
S | He switched it off, and now he'd like it back on. You couldn't make it up. | C'est lui qui l'a éteint, et maintenant il voudrait qu'on le rallume. Ça ne s'invente pas.
D | Mr Vane, I'm Dani. I'm going to stay on the line. Have you called the coastguard? | Monsieur Vane, je suis Dani. Je vais rester en ligne. Vous avez appelé les garde-côtes ?
V | They were very polite. Forty minutes, they said. | Ils ont été très polis. Quarante minutes, ils ont dit.
F | And how long have you got before the rocks? | Et il vous reste combien de temps avant les rochers ?
V | Your brother says thirty. | Votre frère dit trente.
F | He'd know. | Il est bien placé pour le savoir.
V | Mr Moss, I'm aware that I'm not in a position to ask you for anything. | Monsieur Moss, je suis conscient de ne pas être en position de vous demander quoi que ce soit.
F | No. You're not. | Non. En effet.
V | When I was a boy, my father used to lock me in the coal cellar. I've slept with a light on for sixty years. I thought you should know that it's not an excuse. | Quand j'étais petit, mon père m'enfermait dans la cave à charbon. Je dors avec une lumière allumée depuis soixante ans. Je voulais que vous le sachiez : ce n'est pas une excuse.
F | It took you long enough to say it wasn't. | Vous avez mis le temps à dire que ce n'en était pas une.
D | Frank? What do you want to do? | Frank ? Qu'est-ce que tu veux faire ?
F | What I want is to put the kettle on and let him wait. | Ce que je veux, c'est faire chauffer la bouilloire et le laisser attendre.
F | …Where are my keys? | …Où sont mes clés ?` },
          { lieu: "The lighthouse. The bottom of the stairs. | Le phare. En bas de l'escalier.", lignes: `
G | A hundred and forty-two steps. At your age. | Cent quarante-deux marches. À ton âge.
F | I've been climbing them in my sleep since 1998. | Je les monte en dormant depuis 1998.
S | OK, the good news: there's power. The bad news: there's no fuse. Somebody took it out years ago. | Bon, la bonne nouvelle : il y a du courant. La mauvaise : il n'y a pas de fusible. Quelqu'un l'a retiré il y a des années.
G | What does it look like? | Il ressemble à quoi ?
S | Like a big glass sausage. You can't just buy one, they haven't made them since the seventies. | À une grosse saucisse en verre. On ne peut pas en acheter comme ça, on n'en fabrique plus depuis les années soixante-dix.
G | Hang on. I've seen a glass sausage. I've seen it with a label on. | Attends. J'ai déjà vu une saucisse en verre. Je l'ai vue avec une étiquette.
F | The museum. | Le musée.
S | It's half past two in the morning, who's going to be at the… | Il est deux heures et demie du matin, qui est-ce qui va être au…
P | "Please do not touch." I wrote that label myself. | « Prière de ne pas toucher. » C'est moi qui ai écrit cette étiquette.
F | Edith? You walked here? In that? | Edith ? Tu es venue à pied ? Par ce temps ?
P | I heard the wind, and I thought, he'll be needing this. I'd have come in 1998, if I'd had the courage. I've brought a torch, too, and some shortbread. | J'ai entendu le vent, et je me suis dit : il va en avoir besoin. Je serais venue en 1998, si j'avais eu du courage. J'ai apporté une lampe aussi, et des sablés.
G | Mrs Pike, you're soaking wet. | Madame Pike, vous êtes trempée.
P | I'm eighty-three, dear. I'll dry. Go on, Frank. Up. | J'ai quatre-vingt-trois ans, mon petit. Je sécherai. Allez, Frank. Monte.` },
          { lieu: "The boat. Complete darkness. | Le bateau. Le noir complet.", lignes: `
E | Hold the torch still, will you? | Vous voulez bien tenir la lampe droite ?
V | The torch died ten minutes ago, Mr Moss. | La lampe est morte il y a dix minutes, monsieur Moss.
E | So what have you been holding? | Alors qu'est-ce que vous tenez ?
V | …Your sleeve. | …Votre manche.
E | Right. Well. Carry on. | D'accord. Bon. Continuez.
V | Why did you come with me tonight? You could have stayed on the quay. | Pourquoi êtes-vous venu avec moi, ce soir ? Vous auriez pu rester sur le quai.
E | You can't sail. You've owned this boat for thirty years, and you still call the front of it "the front". | Vous ne savez pas naviguer. Vous avez ce bateau depuis trente ans, et vous appelez toujours l'avant « le devant ».
V | That's hardly a reason to risk your life. | Ce n'est pas vraiment une raison de risquer sa vie.
E | I've been dead before. You get used to it. | J'ai déjà été mort. On s'habitue.
V | You might have let me go. Nobody would have blamed you. | Vous auriez pu me laisser partir. Personne ne vous l'aurait reproché.
E | My brother would. He'd have been up that tower all night, looking for you. Of all people. | Mon frère, si. Il aurait passé la nuit en haut de cette tour à vous chercher. Vous, entre tous.
V | You sound very sure of him. | Vous avez l'air très sûr de lui.
E | I'm sure of nothing else, Mr Vane. Pass me the big spanner. | Je ne suis sûr de rien d'autre, monsieur Vane. Passez-moi la grosse clé.
V | Which one is the big one? | Laquelle est la grosse ?
E | …Give me strength. | …Donnez-moi la force.` },
          { lieu: "The Night Desk. Dani is alone with the phone. | Le Night Desk. Dani est seule avec le téléphone.", lignes: `
D | Mr Vane, are you still there? | Monsieur Vane, vous êtes toujours là ?
V | I don't seem to have anywhere else to be. | Il semble que je n'aie nulle part où aller.
D | Tell me what you can see. | Dites-moi ce que vous voyez.
V | Nothing. I told you. There is nothing. | Rien. Je vous l'ai dit. Il n'y a rien.
D | Then tell me what you can hear. | Alors dites-moi ce que vous entendez.
V | Water. A great deal of it. And a man I ruined, swearing at a pump. | De l'eau. Énormément d'eau. Et un homme que j'ai détruit, qui jure après une pompe.
D | What's he saying? | Qu'est-ce qu'il dit ?
V | I'd rather not repeat it. You're recording this, presumably. | Je préfère ne pas le répéter. Vous enregistrez, sans doute.
D | Every call. It's the law. Councillor Vane voted for it. | Chaque appel. C'est la loi. Le conseiller Vane l'a votée.
V | So he did. Well, then. My name is Robert James Vane. On the second of November 1998, at seventeen minutes past two, I paid a man to turn off the light at Saltmouth Point. It was meant to be twenty minutes. I didn't know that anybody would be out there. I've told myself that every night since. | C'est vrai. Eh bien, soit. Je m'appelle Robert James Vane. Le deux novembre 1998, à deux heures dix-sept, j'ai payé un homme pour éteindre la lumière de la pointe de Saltmouth. Ça ne devait durer que vingt minutes. Je ne savais pas qu'il y aurait quelqu'un en mer. Je me le répète toutes les nuits depuis.
D | Does it help? | Ça aide ?
V | Not once. | Pas une seule fois.
D | Mr Vane, you're doing very well. Stay with me. | Monsieur Vane, c'est très bien. Restez avec moi.
V | You're remarkably kind to a man who's closing your office. | Vous êtes remarquablement gentille avec un homme qui ferme votre bureau.
D | It isn't kindness. It's the job. You ring, we answer. That's what you never understood about it. | Ce n'est pas de la gentillesse. C'est le métier. Vous appelez, on répond. C'est ça que vous n'avez jamais compris.
E | Is that Dani? Tell my brother that he took his time last time, too! | C'est Dani ? Dites à mon frère que la dernière fois aussi, il a pris son temps !
D | …I'll pass it on, Eddie. | …Je transmettrai, Eddie.` },
          { lieu: "The lighthouse. Step ninety-four. | Le phare. La quatre-vingt-quatorzième marche.", lignes: `
G | Sit down for a second. | Assieds-toi une seconde.
F | I'm fine. | Je vais bien.
G | You're purple, Frank. I'm a nurse, I know my colours. | Tu es violet, Frank. Je suis infirmière, je connais mes couleurs.
F | He's out there with the man who took thirty years from us, and I'm about to save them both. Is that what I'm doing? | Il est là-bas avec l'homme qui nous a pris trente ans, et je suis sur le point de les sauver tous les deux. C'est bien ça que je suis en train de faire ?
G | It looks like it. | On dirait bien.
F | I had a speech ready for that man. I've been polishing it since the winter. | J'avais un discours tout prêt pour cet homme. Je le peaufine depuis l'hiver.
G | Was it good? | Il était bien ?
F | It was magnificent. There wasn't a clean word in it. | Il était magnifique. Il n'y avait pas un seul mot propre.
G | You can still give it to him. On dry land. | Tu pourras toujours le lui faire. Sur la terre ferme.
F | You know what's funny? I can't remember how it starts. | Tu sais ce qui est drôle ? Je ne me rappelle plus comment il commence.
G | That's not funny. That's the best news I've had all night. | Ce n'est pas drôle. C'est la meilleure nouvelle de ma nuit.
F | How many more steps? | Encore combien de marches ?
G | Forty-eight. | Quarante-huit.
F | You counted. | Tu as compté.
G | Somebody has to. Come on, old man. | Il faut bien que quelqu'un le fasse. Allez, vieil homme.` },
          { lieu: "The top of the lighthouse. Two forty-three. | En haut du phare. Deux heures quarante-trois.", lignes: `
S | The sausage is in. On three? | La saucisse est en place. À trois ?
F | Give me a minute. | Donne-moi une minute.
S | Frank, we haven't got a… | Frank, on n'a pas une…
F | I stood here. Right here. I looked out, and it was black, and I thought: I've slept. I've slept, and I've killed him. I haven't touched this switch since. | J'étais ici. Exactement ici. J'ai regardé dehors, et c'était noir, et je me suis dit : j'ai dormi. J'ai dormi, et je l'ai tué. Je n'ai pas retouché cet interrupteur depuis.
S | You hadn't slept. The tea was hot. | Tu n'avais pas dormi. Le thé était chaud.
F | I know. I've known for months. It's one thing to know it. | Je sais. Je le sais depuis des mois. Le savoir, c'est une chose.
S | You want me to do it? | Tu veux que je le fasse ?
F | Don't you dare. | Ne t'avise pas de faire ça.
S | …Is it on? Did it work? | …C'est allumé ? Ça a marché ?
F | Look at that. Oh, look at that. | Regarde-moi ça. Oh, regarde-moi ça.
S | Dude. It goes all the way to France. | Mec. Ça va jusqu'en France.
F | It does not go to France. It goes nineteen miles. It's exactly enough. | Ça ne va pas jusqu'en France. Ça va à trente kilomètres. C'est exactement ce qu'il faut.` },
          { lieu: "The boat. The same moment. | Le bateau. Le même instant.", lignes: `
V | What is it? Why have you stopped? | Qu'est-ce qu'il y a ? Pourquoi vous arrêtez-vous ?
E | Shh. Wait for it. It comes round every fifteen seconds. | Chut. Attendez. Elle passe toutes les quinze secondes.
V | What does? | Quoi donc ?
E | …There she is. | …La voilà.
V | Oh. | Oh.
E | You can let go of my sleeve now. | Vous pouvez lâcher ma manche, maintenant.
V | In a moment, if you don't mind. | Dans un instant, si ça ne vous dérange pas.
E | See the rocks? They were on the wrong side. We'd have hit them in about four minutes. | Vous voyez les rochers ? Ils étaient du mauvais côté. On les aurait touchés dans quatre minutes environ.
V | He needn't have done it. | Il n'était pas obligé de le faire.
E | No. | Non.
V | Why did he? | Pourquoi l'a-t-il fait ?
E | You'd have to ask him. He'll say that it was for the boat. | Il faudrait le lui demander. Il dira que c'était pour le bateau.
D | Mr Vane? Eddie? Are you there? I can see it from my window! I can see the light! | Monsieur Vane ? Eddie ? Vous êtes là ? Je la vois de ma fenêtre ! Je vois la lumière !
E | So can we, love. So can we. Tell him that we're coming in. | Nous aussi, mon petit. Nous aussi. Dites-lui qu'on rentre.` },
          { lieu: "The harbour. Almost four o'clock. | Le port. Presque quatre heures.", lignes: `
H | Robert Vane? Inspector Hale. I've been wanting to meet you since I was eight. | Robert Vane ? Inspectrice Hale. J'ai envie de vous rencontrer depuis que j'ai huit ans.
V | I imagine you'll want a statement. | J'imagine que vous voudrez une déposition.
H | We've got one, thank you. It was very clear. Mind the step, sir, it's dark. | On en a une, merci. Elle était très claire. Attention à la marche, monsieur, il fait sombre.
V | No. It isn't. Not any more. | Non. Plus maintenant.
G | Bed nine! Look at you! You're still not eating properly. | Le lit numéro neuf ! Regardez-vous ! Vous ne mangez toujours pas correctement.
E | You're the sandwich girl. | Vous êtes la fille au sandwich.
G | Cheese and pickle. I've carried that for nearly thirty years. Come here. | Fromage et cornichons. Je porte ça depuis presque trente ans. Venez là.
E | I only told you I liked it because you looked so tired. | Je vous ai seulement dit que j'aimais ça parce que vous aviez l'air si fatiguée.
S | Guys. Frank's coming down. Everybody pretend to be busy. | Les amis. Frank descend. Faites tous semblant d'être occupés.
F | You're late. | Tu es en retard.
E | There was traffic. | Il y avait des bouchons.
F | You've gone grey. | Tu as les cheveux gris.
E | You've gone deaf. I was shouting for hours. | Tu es devenu sourd. J'ai crié pendant des heures.
F | I buried your coat. | J'ai enterré ton manteau.
E | So I heard. I'll be needing it back. It's freezing. | C'est ce qu'on m'a dit. Je vais devoir le récupérer. On gèle.
F | …Take mine. Take mine, you idiot. | …Prends le mien. Prends le mien, imbécile.
E | Did I miss the soup? | J'ai raté la soupe ?
F | It's burnt. | Elle a brûlé.
E | Good. I like it burnt. | Tant mieux. Je l'aime brûlée.` },
          { lieu: "The Night Desk. Five fifty-eight in the morning. | Le Night Desk. Cinq heures cinquante-huit du matin.", lignes: `
S | Two minutes. Then I'm supposed to pull the plug. I've got an email about it and everything. | Deux minutes. Après, je suis censé tout débrancher. J'ai même reçu un e-mail là-dessus.
G | Signed by whom? | Signé par qui ?
S | By the chairman of the council. | Par le président du conseil.
G | Who's currently… | Qui est actuellement…
S | In a police car, eating Mrs Pike's shortbread. | Dans une voiture de police, en train de manger les sablés de madame Pike.
D | So, strictly speaking… | Donc, strictement parlant…
F | Strictly speaking, I'm sixty-six, I've been up all night, and I can't read an email without my glasses. | Strictement parlant, j'ai soixante-six ans, j'ai passé la nuit debout, et je ne peux pas lire un e-mail sans mes lunettes.
D | They're on your head, Frank. | Elles sont sur ta tête, Frank.
F | What a shame that nobody mentioned it. | Quel dommage que personne ne me l'ait signalé.
E | Is there any more tea? This one's terrible. | Il reste du thé ? Celui-ci est affreux.
F | It's always been terrible. That's how you know you're home. | Il a toujours été affreux. C'est à ça qu'on sait qu'on est rentré.
S | Six o'clock. | Six heures.
D | Nobody's moving. | Personne ne bouge.
G | Moving what? I'm on my break. | Bouger quoi ? Je suis en pause.
S | …Phone. | …Téléphone.
F | Dani. It's yours. | Dani. C'est pour toi.
D | …Night Desk. We're still here. | …Night Desk. On est toujours là.` },
        ],
        // Trois parties, posées par trois guides : [guide, phrase, traduction, questions].
        parties: [
          ["manon", "Part one: the story. What happened?", "Première partie : l'histoire. Que s'est-il passé ?", `Who is on the phone at 2:17? | Vane, on his boat in the dark | Eddie, from the harbour | The coastguard
Who is with him on the boat? | Eddie | Nobody | Inspector Hale
Why can't they switch the light on at first? | A fuse is missing | There's no power | Frank has lost his keys
Where does the missing part come from? | The museum | A shop | Vane's boat
How is Vane's confession kept? | The Night Desk records every call | He writes a letter | Hale hears it on the radio`],
          ["meghane", "Part two: what they really mean.", "Deuxième partie : ce qu'ils veulent vraiment dire.", `Vane says: « He's been very decent about it, considering. » Considering what? | That Vane destroyed Eddie's life | That the sea is rough | That Eddie is a bad sailor
Frank wants to « put the kettle on and let him wait ». Then he asks for his keys. Why? | He's angry, but he'll save him anyway | He wants to go home | He's making tea for Vane
« It's one thing to know it. » What does Frank leave unsaid? | Feeling it is another thing | He doesn't believe it | He's forgotten it
Vane says « No. It isn't. Not any more. » What isn't? | It isn't dark, thanks to Frank's light | It isn't his fault | It isn't late
« What a shame that nobody mentioned it. » What is Frank really doing? | Pretending he can't read the order to close | Complaining about his friends | Looking for new glasses`],
          ["emilie", "Part three: did you laugh?", "Troisième partie : est-ce que tu as ri ?", `« If it's a complaint, there's a form. » Why is it funny? | He answers a drama with bureaucracy | There really is a form | Vane loves forms
Dani says that recording calls is the law. What's the irony? | Vane himself voted for it | The law doesn't exist | She forgot to record
Eddie comes back after nearly thirty years. « You're late. — There was traffic. » What's the joke? | They talk as if it had been ten minutes | The roads were busy | Eddie drove too slowly
What do the coat jokes hide? | How much they missed each other | An argument about money | That Eddie hates coats
« It's always been terrible. That's how you know you're home. » The tea stands for… | belonging somewhere | bad cooking | English weather`],
        ],
        roles: ["Dani | stayed on the line", "Frank | climbed the stairs", "Sol | found the sausage", "Grace | counted the steps", "Edith Pike | brought the shortbread", "Inspector Hale | had waited long enough", "Robert Vane | held a sleeve", "Eddie | came home", "Biscuit the dog | slept through it all"],
        // Le générique : une phrase de chaque guide, après la victoire.
        generique: [
          ["emilie", "You ordered your first coffee with me. Look at you now.", "Tu as commandé ton premier café avec moi. Regarde-toi, maintenant."],
          ["manon", "This is the end of the line. All the trains leave from here.", "C'est le terminus. D'ici, tous les trains repartent."],
          ["meghane", "No subtitles! Not one! I'm not crying, it's the glitter.", "Pas de sous-titres ! Pas un seul ! Je ne pleure pas, ce sont les paillettes."],
          ["kira", "Now go and choose a series. A real one. We're still here.", "Maintenant, va choisir une série. Une vraie. Nous, on est toujours là."],
        ],
      },
    },
  });
})();
