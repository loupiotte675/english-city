// Série « The Night Desk », saison 1 (B1). Plan complet dans SERIE.md. Format décrit dans outils/suite.mjs.
//   scenes : { lieu: "anglais | français", lignes: une réplique par ligne « voix | anglais | français » }.
(window.SERIE ||= {}).B1 = [
{ titre: "The New Girl", fr: "La nouvelle", allure: 1.12, voix: "D=dani, F=frank, S=sol, G=grace, P=appel",
  resume: "Première nuit de travail pour Dani, au standard de nuit d'un petit port. On l'a prévenue pour le thé. Pas pour l'appel de 2 h 17.",
  scenes: [
{ lieu: "Saltmouth, a basement near the harbour. Ten to midnight. | Saltmouth, un sous-sol près du port. Minuit moins dix.", lignes: `
D | Hello? Is this the Night Desk? | Bonsoir ? C'est bien le Night Desk ?
F | That depends. Are you selling something? | Ça dépend. Vous vendez quelque chose ?
D | No. I'm Dani. I'm starting tonight. | Non. Je suis Dani. Je commence ce soir.
F | Ah. The new girl. I'm Frank. You're early. I don't trust people who are early. | Ah. La nouvelle. Moi, c'est Frank. Vous êtes en avance. Je me méfie des gens en avance.
S | Don't listen to him! He's been here since ten. Hi, I'm Sol. I look after the phones and the computers. And that's my sandwich. | Ne l'écoute pas ! Il est là depuis dix heures. Salut, moi c'est Sol. Je m'occupe des téléphones et des ordinateurs. Et ça, c'est mon sandwich.
G | That's my sandwich, Sol. I'm Grace. I'm a nurse, so if anybody calls about a fever, give them to me. | C'est mon sandwich, Sol. Moi, c'est Grace. Je suis infirmière, alors si quelqu'un appelle pour de la fièvre, passe-le-moi.
D | And what do I do? | Et moi, je fais quoi ?
F | You answer. People call us when everything else is closed. You say "Night Desk", and then you listen. That's the whole job. | Vous répondez. Les gens nous appellent quand tout le reste est fermé. Vous dites « Night Desk », et ensuite vous écoutez. C'est tout le métier.` },
{ lieu: "Half past midnight. The phone rings. | Minuit et demi. Le téléphone sonne.", lignes: `
D | Night Desk, good evening. | Night Desk, bonsoir.
P | Hello. I'm locked out. I'm standing in my garden in my pyjamas. | Bonsoir. Je suis enfermé dehors. Je suis dans mon jardin, en pyjama.
D | Oh dear. Is there anybody inside? | Oh là là. Il y a quelqu'un à l'intérieur ?
P | My wife. But we've had an argument. | Ma femme. Mais on s'est disputés.
D | What was it about? | À propos de quoi ?
P | She said that I never close the door properly. | Elle dit que je ne ferme jamais bien la porte.
D | And did you? | Et vous l'avez bien fermée ?
P | Well, yes. For once. | Eh bien, oui. Pour une fois.` },
{ lieu: "Ten past two in the morning. Everyone is drinking tea. | Deux heures dix du matin. Tout le monde boit du thé.", lignes: `
G | You're good at this, Dani. You don't talk too much. | Tu es douée, Dani. Tu ne parles pas trop.
S | What did you do before? | Tu faisais quoi avant ?
D | I was in London. I answered phones there too. | J'étais à Londres. Je répondais déjà au téléphone.
S | And why did you leave? | Et pourquoi tu es partie ?
D | It's very strong, this tea. | Il est très fort, ce thé.
F | It's seventeen minutes past two. I'm going to check the back door. | Il est deux heures dix-sept. Je vais vérifier la porte de derrière.
D | Frank, the phone's ringing! | Frank, le téléphone sonne !
F | Then answer it. | Alors réponds.
D | Night Desk, good evening. Hello? Is anybody there? | Night Desk, bonsoir. Allô ? Il y a quelqu'un ?
D | Hello? I can hear you breathing. It's OK. You don't have to talk. | Allô ? Je vous entends respirer. Tout va bien. Vous n'êtes pas obligé de parler.
D | They've hung up. | On a raccroché.
S | Yeah. That happens. | Ouais. Ça arrive.
D | Does it happen a lot? | Ça arrive souvent ?
G | Every night, love. At seventeen minutes past two. For six years. | Toutes les nuits, ma belle. À deux heures dix-sept. Depuis six ans.` },
  ],
  questions: `Quel est le travail du Night Desk ? | Répondre au téléphone la nuit | Vendre des téléphones | Surveiller le port
Pourquoi l'homme est-il dans son jardin ? | Il est enfermé dehors | Il cherche son chien | Il jardine
Comment Dani réagit-elle quand Sol parle de Londres ? | Elle change de sujet | Elle raconte tout | Elle pleure
Que fait Frank à 2 h 17 ? | Il s'en va | Il répond | Il dort
Qu'a de spécial cet appel ? | Il arrive chaque nuit à la même heure | C'est la police | C'est la femme de Frank`,
  mots: `harbour | port | The harbour is quiet at night. | Le port est calme la nuit.
locked out | enfermé dehors | I'm locked out again! | Je suis encore enfermé dehors !
pyjamas | pyjama | He went out in his pyjamas. | Il est sorti en pyjama.
for once | pour une fois | For once, you're right. | Pour une fois, tu as raison.
oh dear | oh là là, mince | Oh dear, it's broken. | Oh là là, c'est cassé.` },

{ titre: "The Foghorn", fr: "La corne de brume", allure: 1.14, voix: "D=dani, F=frank, S=sol, G=grace, P=pike",
  resume: "Dani n'arrête pas de penser à l'appel silencieux. Cette nuit, elle tend l'oreille, et elle entend quelque chose derrière la respiration.",
  scenes: [
{ lieu: "The Night Desk, one o'clock. | Le Night Desk, une heure du matin.", lignes: `
P | Is that the Night Desk? It's Mrs Pike. My cat is on the roof again. | C'est le Night Desk ? C'est Mrs Pike. Mon chat est encore sur le toit.
D | Good evening, Mrs Pike. Is he in danger? | Bonsoir, Mrs Pike. Il est en danger ?
P | No, he's in a bad mood. Could you talk to him? | Non, il est de mauvaise humeur. Vous pourriez lui parler ?
D | To the cat? | Au chat ?
P | Frank always does it. I'll hold the phone out of the window. | Frank le fait toujours. Je vais tenir le téléphone par la fenêtre.
D | Er… good evening. It's late. Please come down. | Euh… bonsoir. Il est tard. Descends, s'il te plaît.
P | He's coming! Oh, you're wonderful. Better than Frank. He shouts. | Il arrive ! Oh, vous êtes formidable. Mieux que Frank. Lui, il crie.` },
{ lieu: "The kitchen. Quarter past two. | La cuisine. Deux heures et quart.", lignes: `
D | Grace, doesn't it bother you? Somebody calls every night, and nobody asks why. | Grace, ça ne te dérange pas ? Quelqu'un appelle toutes les nuits, et personne ne demande pourquoi.
G | Of course I asked. In the first year, I talked to them. I read them the newspaper. I sang once. | Bien sûr que j'ai demandé. La première année, je leur parlais. Je leur lisais le journal. J'ai chanté, une fois.
D | And? | Et alors ?
G | They hung up faster. | On a raccroché plus vite.
D | What does Frank say? | Et Frank, il dit quoi ?
G | Frank doesn't say anything. Haven't you noticed? He always checks the back door. | Frank ne dit rien. Tu n'as pas remarqué ? Il va toujours vérifier la porte de derrière.
D | We don't have a back door, Grace. | On n'a pas de porte de derrière, Grace.
G | No. We don't. | Non. En effet.` },
{ lieu: "Seventeen minutes past two. | Deux heures dix-sept.", lignes: `
D | Night Desk. It's Dani. I'm not going to ask you anything tonight. I'm just going to stay here with you. | Night Desk. C'est Dani. Je ne vais rien vous demander ce soir. Je vais juste rester là avec vous.
S | Dani, what are you doing? | Dani, qu'est-ce que tu fais ?
D | Shh. Listen. Behind the breathing. Can you hear it? | Chut. Écoute. Derrière la respiration. Tu l'entends ?
S | It's like a cow. A very big, very sad cow. | On dirait une vache. Une très grosse vache très triste.
D | It's not a cow, Sol. It's a foghorn. | Ce n'est pas une vache, Sol. C'est une corne de brume.
S | They hung up. How long was that? | On a raccroché. Ça a duré combien ?
D | Forty seconds. Is there a foghorn in Saltmouth? | Quarante secondes. Il y a une corne de brume à Saltmouth ?
S | There was one at the old lighthouse. | Il y en avait une au vieux phare.
D | What do you mean, there was? | Comment ça, il y en avait une ?
F | It hasn't made a sound since 1998. | Elle n'a pas fait un bruit depuis 1998.
D | Frank! I didn't see you there. | Frank ! Je ne t'avais pas vu.
F | They closed the lighthouse and took the horn away. I know, because I was the man who turned it off. Drink your tea, Dani. It's getting cold. | Ils ont fermé le phare et enlevé la corne. Je le sais, parce que c'est moi qui l'ai éteinte. Bois ton thé, Dani. Il refroidit.` },
  ],
  questions: `Que demande Mrs Pike à Dani ? | De parler à son chat | De venir réparer le toit | De chanter
Qu'a fait Grace la première année ? | Elle parlait à la personne qui appelle | Elle raccrochait | Elle appelait la police
Pourquoi l'excuse de Frank est-elle bizarre ? | Il n'y a pas de porte de derrière | Il fait trop froid | La porte est neuve
Qu'entend Dani derrière la respiration ? | Une corne de brume | Une vache | Un train
Pourquoi est-ce impossible ? | La corne ne marche plus depuis 1998 | Il n'y a pas de mer | C'est l'été`,
  mots: `foghorn | corne de brume | I can hear a foghorn. | J'entends une corne de brume.
lighthouse | phare | The lighthouse is closed. | Le phare est fermé.
take away | enlever, emporter | They came to take away the piano. | Ils sont venus emporter le piano.` },

{ titre: "The Phone Box", fr: "La cabine téléphonique", allure: 1.15, voix: "D=dani, F=frank, S=sol, G=grace, H=hale",
  resume: "Sol trouve d'où vient l'appel. C'est une adresse précise, au bord de la mer. Il y a juste un petit problème avec cette adresse.",
  scenes: [
{ lieu: "The Night Desk. Sol is typing. | Le Night Desk. Sol tape sur son clavier.", lignes: `
S | OK, this is not completely legal, so nobody say anything. | Bon, ce n'est pas complètement légal, alors personne ne dit rien.
D | What have you done? | Qu'est-ce que tu as fait ?
S | I've put a small program on the line. If the caller stays for thirty seconds, I'll get the number and the address. | J'ai mis un petit programme sur la ligne. Si la personne reste trente secondes, j'aurai le numéro et l'adresse.
G | And why have you never done that before? You've had six years. | Et pourquoi tu ne l'as jamais fait avant ? Tu as eu six ans.
S | Nobody asked me. | Personne ne m'a demandé.
G | I asked you, Sol. Twice. | Je te l'ai demandé, Sol. Deux fois.
S | Did you? Huh. I must have been eating. | Ah bon ? Hum. Je devais être en train de manger.` },
{ lieu: "Seventeen minutes past two. | Deux heures dix-sept.", lignes: `
D | Night Desk, it's Dani. It's raining here. Is it raining where you are? | Night Desk, c'est Dani. Il pleut, ici. Il pleut chez vous ?
S | Ten seconds. | Dix secondes.
D | I like the rain. When I was little, my dad used to say that the sky was washing its car. | J'aime bien la pluie. Quand j'étais petite, mon père disait que le ciel lavait sa voiture.
S | Twenty. Keep going. | Vingt. Continue.
D | He was a taxi driver. He thought about cars a lot. Do you have children? | Il était chauffeur de taxi. Il pensait beaucoup aux voitures. Vous avez des enfants ?
S | Thirty! Got it! | Trente ! Je l'ai !
D | They've gone. But Sol, they laughed. A little. When I talked about the car. It was a man. | Il a raccroché. Mais Sol, il a ri. Un peu. Quand j'ai parlé de la voiture. C'était un homme.
S | Dani, come and look at this. | Dani, viens voir ça.
D | "Public telephone, Cliff Road." It's a phone box? | « Téléphone public, Cliff Road. » C'est une cabine téléphonique ?
S | It's a phone box. It's next to the old lighthouse. | C'est une cabine. Elle est à côté du vieux phare.` },
{ lieu: "Cliff Road, seven in the morning. Wind and seagulls. | Cliff Road, sept heures du matin. Du vent et des mouettes.", lignes: `
D | It should be here. Number twelve, number fourteen… | Elle devrait être ici. Numéro douze, numéro quatorze…
H | Are you looking for something? | Vous cherchez quelque chose ?
D | Oh! Good morning. Are you the police? | Oh ! Bonjour. Vous êtes de la police ?
H | Inspector Hale. I'm walking my dog, so officially, no. | Inspectrice Hale. Je promène mon chien, donc officiellement, non.
D | We're looking for a phone box. | On cherche une cabine téléphonique.
H | You're a bit late. That's it, there. | Vous arrivez un peu tard. C'est là.
D | Where? I can only see some grass. | Où ça ? Je ne vois que de l'herbe.
H | Exactly. They took it away eleven years ago. Look, there's still a square on the ground. | Justement. Ils l'ont enlevée il y a onze ans. Regardez, il y a encore un carré par terre.
D | That's impossible. Somebody called us from here five hours ago. | C'est impossible. Quelqu'un nous a appelés d'ici il y a cinq heures.
H | Then somebody wants you to look at this place. If I were you, I'd ask myself why. Come on, Biscuit. | Alors quelqu'un veut que vous regardiez cet endroit. À votre place, je me demanderais pourquoi. Allez, viens, Biscuit.` },
  ],
  questions: `Pourquoi Sol n'a-t-il rien fait pendant six ans, selon lui ? | On ne lui a pas demandé | Il était en vacances | C'était trop cher
Qu'apprend Dani sur la personne qui appelle ? | C'est un homme, et il a ri | C'est un enfant | Il est chauffeur de taxi
D'où vient l'appel, d'après l'ordinateur ? | D'une cabine près du phare | De Londres | De l'hôpital
Quel est le problème avec cette cabine ? | Elle n'existe plus depuis onze ans | Elle est en panne | Elle est fermée la nuit
Que faut-il comprendre de la réponse de Grace à Sol ? | Sol ne dit pas toute la vérité | Elle a faim | Elle est en retard`,
  mots: `phone box | cabine téléphonique | There's an old phone box there. | Il y a une vieille cabine téléphonique là-bas.
legal | légal | Is it legal? | C'est légal ?
walk the dog | promener le chien | Who will walk the dog? | Qui va promener le chien ?
taxi driver | chauffeur de taxi | My dad was a taxi driver. | Mon père était chauffeur de taxi.
keep going | continuer | Keep going, you're nearly there. | Continue, tu y es presque.` },

{ titre: "Warm Tea", fr: "Le thé encore chaud", allure: 1.16, voix: "D=dani, F=frank, S=sol, G=grace",
  resume: "Dani et Sol entrent dans le phare abandonné. Il devrait être vide depuis presque trente ans.",
  scenes: [
{ lieu: "Outside the old lighthouse, at night. | Devant le vieux phare, la nuit.", lignes: `
S | For the record, I think this is a terrible idea. | Pour que ce soit noté : je trouve que c'est une idée horrible.
D | You brought a torch, a rope and three sandwiches. | Tu as apporté une lampe, une corde et trois sandwichs.
S | It's a terrible idea, but I'm a professional. | C'est une idée horrible, mais je suis un professionnel.
D | The door's locked. | La porte est fermée à clé.
S | Then we can go home. What a pity! | Alors on peut rentrer. Quel dommage !
D | Wait. Look at the lock. It's new. Everything here is old and rusty, and the lock is new. | Attends. Regarde la serrure. Elle est neuve. Tout est vieux et rouillé ici, et la serrure est neuve.
S | OK. That's strange. | D'accord. C'est bizarre.
D | And there's a window up there. Give me the rope. | Et il y a une fenêtre là-haut. Donne-moi la corde.
S | You know what? Next time, I'm not bringing the rope. | Tu sais quoi ? La prochaine fois, je n'apporte pas la corde.` },
{ lieu: "Inside. Footsteps on a metal staircase. | À l'intérieur. Des pas sur un escalier en métal.", lignes: `
S | How many steps are there? | Il y a combien de marches ?
D | A hundred and forty. Frank told me. He used to climb them four times a night. | Cent quarante. Frank me l'a dit. Il les montait quatre fois par nuit.
S | That explains his knees. | Ça explique ses genoux.
D | Shh! Did you hear that? | Chut ! Tu as entendu ?
S | That was my stomach. | C'était mon ventre.
D | There's a room here. Shine the torch. Sol, look. There's a bed. There are books. There's a radio. | Il y a une pièce ici. Éclaire. Sol, regarde. Il y a un lit. Il y a des livres. Il y a une radio.
S | Somebody has been living here. | Quelqu'un vit ici.
D | And there's a cup. It's tea. Sol… it's still warm. | Et il y a une tasse. C'est du thé. Sol… il est encore chaud.
S | I'd like to leave now, please. | J'aimerais partir maintenant, s'il te plaît.
D | Wait, there's something on the wall. It's a list of names. Dani. Grace. Sol. It's us! And there are dates next to them. | Attends, il y a quelque chose sur le mur. C'est une liste de noms. Dani. Grace. Sol. C'est nous ! Et il y a des dates à côté.
S | That's when we started working at the Night Desk. | C'est le jour où on a commencé au Night Desk.
D | There's one more name, at the top. It's been crossed out so hard that there's a hole in the paper. | Il y a un autre nom, tout en haut. Il a été barré si fort que le papier est troué.
S | Can you read it? | Tu arrives à le lire ?
D | Frank. | Frank.` },
{ lieu: "The Night Desk. The phone is ringing. | Le Night Desk. Le téléphone sonne.", lignes: `
G | Night Desk, good evening. Dani? Where are you? You sound as if you've been running. | Night Desk, bonsoir. Dani ? Où êtes-vous ? On dirait que vous avez couru.
D | Is Frank there? | Frank est là ?
G | No. He went out ten minutes after you. He took his coat and he didn't say a word. | Non. Il est sorti dix minutes après vous. Il a pris son manteau et il n'a pas dit un mot.
D | Grace, somebody has just switched on the light. | Grace, quelqu'un vient d'allumer la lumière.
G | What light? | Quelle lumière ?
D | The lighthouse. After nearly thirty years. The light is on. | Le phare. Après presque trente ans. La lumière est allumée.` },
  ],
  questions: `Quel détail prouve que quelqu'un vient au phare ? | La serrure est neuve | La porte est ouverte | Il y a une voiture
Que trouvent-ils dans la pièce ? | Un lit et un thé encore chaud | Un corps | De l'argent
Qu'y a-t-il sur le mur ? | Les noms de l'équipe et des dates | Une carte de la mer | Des photos de famille
Quel nom a été barré avec rage ? | Frank | Sol | Dani
Que se passe-t-il à la toute fin ? | Le phare s'allume | Le téléphone est coupé | Frank arrive`,
  mots: `torchlight | lumière d'une lampe | I read it by torchlight. | Je l'ai lu à la lumière d'une lampe.
cross out | barrer, rayer | You can cross out my name. | Tu peux barrer mon nom.
footsteps | bruits de pas | I heard footsteps upstairs. | J'ai entendu des pas à l'étage.
as if | comme si | You talk as if you knew him. | Tu parles comme si tu le connaissais.
professional | professionnel | She's a real professional. | C'est une vraie professionnelle.` },

{ titre: "Two Brothers", fr: "Deux frères", allure: 1.17, voix: "D=dani, F=frank, S=sol, G=grace",
  resume: "Frank est rentré à l'aube, trempé, sans explication. Dani a trouvé une photo. Il va bien falloir parler.",
  scenes: [
{ lieu: "The Night Desk, the next evening. | Le Night Desk, le lendemain soir.", lignes: `
F | Who's moved my cup? | Qui a déplacé ma tasse ?
G | Good evening to you too, Frank. | Bonsoir à toi aussi, Frank.
F | It was on the left. I always leave it on the left. | Elle était à gauche. Je la laisse toujours à gauche.
D | Where did you go last night? | Où es-tu allé hier soir ?
F | Home. I had a headache. | Chez moi. J'avais mal à la tête.
D | Your shoes are full of sand. | Tes chaussures sont pleines de sable.
F | I live by the sea, Dani. Everything is full of sand. | J'habite au bord de la mer, Dani. Tout est plein de sable.
S | We saw the light, Frank. We were there. | On a vu la lumière, Frank. On y était.
F | You were where? | Vous étiez où ?
D | In the lighthouse. In the little room. | Dans le phare. Dans la petite pièce.
F | You had no right to go up there. No right at all! | Vous n'aviez pas le droit de monter là-haut. Pas le droit du tout !` },
{ lieu: "The street outside. Dani and Frank. Rain. | La rue, devant. Dani et Frank. Il pleut.", lignes: `
D | Frank, wait. I'm sorry. I should have asked you first. | Frank, attends. Je suis désolée. J'aurais dû te demander d'abord.
F | Yes, you should. | Oui, tu aurais dû.
D | I found this in one of the books. | J'ai trouvé ça dans un des livres.
F | Give me that. | Donne-moi ça.
D | It's you, isn't it? You had a lot of hair. Who's the other man? | C'est toi, non ? Tu avais beaucoup de cheveux. Qui est l'autre homme ?
F | That's Eddie. My little brother. That's his boat behind us. The Marigold. | C'est Eddie. Mon petit frère. C'est son bateau, derrière nous. Le Marigold.
D | You look happy. | Vous avez l'air heureux.
F | It was the summer of ninety-eight. He'd just painted her yellow. Everybody laughed at him. Who paints a fishing boat yellow? He said, "Then you'll always see me coming home." | C'était l'été quatre-vingt-dix-huit. Il venait de la peindre en jaune. Tout le monde se moquait de lui. Qui peint un bateau de pêche en jaune ? Il a dit : « Comme ça, vous me verrez toujours rentrer. »
D | What happened to him? | Qu'est-ce qui lui est arrivé ?
F | November happened. | Novembre est arrivé.
D | Frank, I think that he's the one who… | Frank, je crois que c'est lui qui…
F | My brother is dead, Dani. He's been dead for nearly thirty years. So whoever is in that lighthouse, whoever calls every night, it's somebody who wants to hurt me. And they're very good at it. | Mon frère est mort, Dani. Il est mort depuis presque trente ans. Alors la personne qui est dans ce phare, celle qui appelle toutes les nuits, c'est quelqu'un qui veut me faire du mal. Et elle est très douée.` },
{ lieu: "Back inside. Ten past two. | De retour à l'intérieur. Deux heures dix.", lignes: `
S | Is he OK? | Il va bien ?
D | No. Sol, what time did the Marigold sink? | Non. Sol, à quelle heure le Marigold a-t-il coulé ?
S | Let me look. There's an old newspaper article. "The Marigold hit the rocks on the second of November, at about…" Oh. | Attends, je regarde. Il y a un vieil article de journal. « Le Marigold a heurté les rochers le 2 novembre, vers… » Oh.
D | Seventeen minutes past two. | Deux heures dix-sept.
S | How did you know? | Comment tu le savais ?` },
  ],
  questions: `Que répond Frank quand on lui demande où il est allé ? | Il ment | Il raconte tout | Il rit
Qui est l'autre homme sur la photo ? | Son petit frère | Son fils | Le maire
Pourquoi Eddie avait-il peint son bateau en jaune ? | Pour qu'on le voie rentrer | Parce que c'était moins cher | C'était un pari
Que croit Frank ? | Quelqu'un veut lui faire du mal | Son frère est vivant | Dani a tout inventé
Quel est le sens de 2 h 17 ? | L'heure où le bateau a heurté les rochers | L'heure du thé | L'heure de naissance d'Eddie`,
  mots: `sink | couler ; évier | The boat began to sink. | Le bateau a commencé à couler.
rocks | rochers | The boat hit the rocks. | Le bateau a heurté les rochers.
fishing boat | bateau de pêche | It's an old fishing boat. | C'est un vieux bateau de pêche.
whoever | quiconque, celui qui | Whoever did this is clever. | Celui qui a fait ça est malin.
laugh at | se moquer de | Don't laugh at me! | Ne te moque pas de moi !` },

{ titre: "Tell Frank", fr: "Dites à Frank", allure: 1.18, voix: "D=dani, F=frank, S=sol, G=grace, C=caller",
  resume: "Dernier épisode de la saison. Cette fois, Frank ne va pas vérifier la porte de derrière.",
  scenes: [
{ lieu: "The Night Desk. Two in the morning. | Le Night Desk. Deux heures du matin.", lignes: `
G | He isn't coming, Dani. He's never missed a night, and he isn't coming. | Il ne viendra pas, Dani. Il n'a jamais manqué une nuit, et il ne viendra pas.
D | He'll come. | Il viendra.
S | Shall I make some tea? | Je fais du thé ?
G | You can't make tea, Sol. You make hot water with a colour. | Tu ne sais pas faire le thé, Sol. Tu fais de l'eau chaude avec une couleur.
F | She's right. Give me that. | Elle a raison. Donne-moi ça.
D | Frank! | Frank !
F | I'm not staying. I just came for my cup. | Je ne reste pas. Je suis juste venu chercher ma tasse.
D | It's on the left. | Elle est à gauche.
F | Yes. I can see that. Thank you. | Oui. Je vois ça. Merci.
D | It's fifteen minutes past, Frank. In two minutes, that phone is going to ring. I'll answer it, as usual. But I think that he isn't calling me. | Il est deux heures et quart, Frank. Dans deux minutes, ce téléphone va sonner. Je répondrai, comme d'habitude. Mais je crois que ce n'est pas moi qu'il appelle.` },
{ lieu: "Seventeen minutes past two. The phone rings. | Deux heures dix-sept. Le téléphone sonne.", lignes: `
D | Night Desk, it's Dani. I went to the lighthouse. I saw your room. I'm sorry about the window. | Night Desk, c'est Dani. Je suis allée au phare. J'ai vu votre chambre. Désolée pour la fenêtre.
D | I found the photo as well. The yellow boat. She was beautiful. | J'ai trouvé la photo, aussi. Le bateau jaune. Il était magnifique.
D | You don't have to say your name. But you've called two thousand times. I think there's something that you want to say. | Vous n'êtes pas obligé de dire votre nom. Mais vous avez appelé deux mille fois. Je crois que vous avez quelque chose à dire.
S | A minute. It's never been a minute. | Une minute. Ça n'a jamais duré une minute.
C | Is he there? | Il est là ?
G | Oh my God. | Oh mon Dieu.
D | Yes. He's here. He's standing next to me. | Oui. Il est là. Il est juste à côté de moi.
C | Don't give him the phone. I can't… If I hear his voice, I won't be able to say it. | Ne lui passez pas le téléphone. Je ne peux pas… Si j'entends sa voix, je n'arriverai pas à le dire.
D | OK. Tell me, then. Take your time. | D'accord. Dites-le-moi à moi, alors. Prenez votre temps.
C | Tell Frank that he didn't fall asleep. | Dites à Frank qu'il ne s'est pas endormi.
D | What do you mean? | Que voulez-vous dire ?
C | That night. All these years, he's thought that he fell asleep and the light went out. He didn't fall asleep. Tell him it wasn't his fault. | Cette nuit-là. Toutes ces années, il a cru qu'il s'était endormi et que la lumière s'était éteinte. Il ne s'est pas endormi. Dites-lui que ce n'était pas sa faute.
D | Then whose fault was it? | Alors c'était la faute de qui ?
C | Somebody turned it off. | Quelqu'un l'a éteinte.` },
{ lieu: "The line is dead. Nobody moves. | La ligne est coupée. Personne ne bouge.", lignes: `
D | Frank? Frank, sit down. | Frank ? Frank, assieds-toi.
F | He always said "somebody" like that. As if he had a cold. | Il disait toujours « somebody » comme ça. Comme s'il était enrhumé.
G | Who, love? | Qui ça, mon grand ?
F | Put the kettle on, Sol. A real one, this time. | Mets la bouilloire en route, Sol. Du vrai thé, cette fois.
F | I'm going to tell you about the second of November. | Je vais vous raconter le 2 novembre.` },
  ],
  questions: `Pourquoi Frank dit-il qu'il est venu ? | Pour reprendre sa tasse | Pour répondre au téléphone | Pour s'excuser
Que demande l'homme au téléphone ? | De ne pas lui passer Frank | De parler à Frank | D'appeler la police
Quel est son message ? | Frank ne s'est pas endormi, ce n'est pas sa faute | Il veut de l'argent | Le phare va tomber
Qu'est-il arrivé à la lumière en 1998 ? | Quelqu'un l'a éteinte | Une panne | Frank l'a cassée
Que comprend Frank à la voix ? | C'est son frère | C'est un inconnu | C'est Sol`,
  mots: `take your time | prends ton temps | There's no hurry, so take your time. | Rien ne presse, alors prends ton temps.
have a cold | être enrhumé | I have a cold. | Je suis enrhumé.
the line is dead | la ligne est coupée | Hello? The line is dead. | Allô ? La ligne est coupée.
fall asleep | s'endormir | I always fall asleep on trains. | Je m'endors toujours dans le train.` },
];
