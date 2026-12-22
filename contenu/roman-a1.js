// Roman « Level One », partie 1 (A1). Plan complet dans ROMAN.md. Format décrit dans outils/suite.mjs.
//   Un paragraphe anglais, puis « = » et sa traduction. Une ligne qui commence par « > » : l'écran vert de Theo.
//   mots : les mots nouveaux du chapitre (anglais | français | phrase | traduction). questions : « question | bonne | mauvaise | mauvaise ».
(window.ROMAN ||= {}).A1 = [
{ titre: "Twelve Words", fr: "Douze mots", texte: `
My name is Theo Marchand. I am thirty-four. I am a computer technician. My life is very quiet.
= Je m'appelle Theo Marchand. J'ai trente-quatre ans. Je suis technicien informatique. Ma vie est très calme.

I live alone. I have one plant and one good chair. On Sundays, I eat soup with my aunt Rose. She is my only family.
= Je vis seul. J'ai une plante et une bonne chaise. Le dimanche, je mange de la soupe avec ma tante Rose. C'est ma seule famille.

Tonight, I am at work. It is late. The office is empty. There is a problem with a big computer in the basement. I am tired. I sit down on the floor, and I close my eyes for one minute.
= Ce soir, je suis au travail. Il est tard. Le bureau est vide. Il y a un problème avec un gros ordinateur au sous-sol. Je suis fatigué. Je m'assois par terre, et je ferme les yeux une minute.

Only one minute.
= Une minute seulement.

I open my eyes. I see the sky.
= J'ouvre les yeux. Je vois le ciel.

There is no sky in the basement.
= Il n'y a pas de ciel au sous-sol.

I am in a field. The grass is wet. It is morning. My phone is dead. My shoes are cold. And there is a small green screen in front of my eyes. I move my head to the left. The screen moves too.
= Je suis dans un champ. L'herbe est mouillée. C'est le matin. Mon téléphone est mort. Mes chaussures sont froides. Et il y a un petit écran vert devant mes yeux. Je tourne la tête à gauche. L'écran bouge aussi.

> HELLO, USER.
> LEVEL: 1
> WORDS: 12
= Bonjour, utilisateur. Niveau : 1. Mots : 12.

"Twelve words?" I say. "I know more than twelve words!"
= « Douze mots ? » je dis. « Je connais plus de douze mots ! »

The screen thinks. Then it writes again.
= L'écran réfléchit. Puis il écrit encore.

> NOT HERE.
= Pas ici.`,
mots: `alone | seul | I live alone. | Je vis seul.
field | champ | I am in a field. | Je suis dans un champ.
grass | herbe | The grass is wet. | L'herbe est mouillée.
dead | mort | My phone is dead. | Mon téléphone est mort.
plant | plante | I have one plant. | J'ai une plante.`,
questions: `Quel est le métier de Theo ? | Technicien informatique | Médecin | Cuisinier
Où se réveille-t-il ? | Dans un champ | Dans son lit | Au bureau
Que dit l'écran vert ? | Theo connaît 12 mots | Theo est en retard | Il va pleuvoir` },

{ titre: "The Lamp", fr: "La lampe", texte: `
I walk. There is a road, so I take it. I am hungry and I am cold. The green screen comes with me.
= Je marche. Il y a une route, alors je la prends. J'ai faim et j'ai froid. L'écran vert vient avec moi.

"Where am I?" I ask.
= « Où suis-je ? » je demande.

> VERBA.
= Verba.

"Where is that?"
= « C'est où, ça ? »

> HERE.
= Ici.

Great. A funny screen.
= Super. Un écran rigolo.

The sky is dark now. I see a small house near the road. It is old. The door is open. "Hello?" I say. "Is anybody home?" Nobody answers. I go in.
= Le ciel est sombre maintenant. Je vois une petite maison près de la route. Elle est vieille. La porte est ouverte. « Bonjour ? » je dis. « Il y a quelqu'un ? » Personne ne répond. J'entre.

It is very dark. I touch a table. I touch a chair. Then I touch something cold. It is a lamp. An old lamp. I look for the button. There is no button.
= Il fait très noir. Je touche une table. Je touche une chaise. Puis je touche quelque chose de froid. C'est une lampe. Une vieille lampe. Je cherche le bouton. Il n'y a pas de bouton.

"Come on," I say. "I need a… lamp."
= « Allez », je dis. « J'ai besoin d'une… lampe. »

And the lamp turns on.
= Et la lampe s'allume.

A warm yellow light is in my hand. I can see the room. I can see my face in the window. My mouth is open.
= Une lumière jaune et chaude est dans ma main. Je vois la pièce. Je vois mon visage dans la fenêtre. J'ai la bouche ouverte.

> WORD FOUND: LAMP.
> WORDS: 13
= Mot trouvé : lampe. Mots : 13.

I say it again. "Lamp." The light gets bigger. "Lamp, lamp, lamp!" I am laughing now. I am a wizard! A wizard with thirteen words!
= Je le répète. « Lampe. » La lumière grandit. « Lampe, lampe, lampe ! » Je ris maintenant. Je suis un magicien ! Un magicien avec treize mots !

Then I hear a small voice behind the table.
= Puis j'entends une petite voix derrière la table.

"Please," it says. "Don't shout. The Silence can hear you."
= « S'il te plaît », dit la voix. « Ne crie pas. Le Silence peut t'entendre. »`,
mots: `dark | sombre, noir | It is very dark. | Il fait très noir.
nobody answers | personne ne répond | I call, but nobody answers. | J'appelle, mais personne ne répond.
turn on | allumer, s'allumer | Can you turn on the lamp? | Tu peux allumer la lampe ?
wizard | magicien | I am a wizard! | Je suis un magicien !
voice | voix | I hear a small voice. | J'entends une petite voix.
silence | silence | The silence can hear you. | Le silence peut t'entendre.
come on | allez, viens | Come on, I need you! | Allez, j'ai besoin de toi !`,
questions: `Comment Theo allume-t-il la lampe ? | Il dit son nom | Il appuie sur un bouton | Il souffle dessus
Combien de mots a-t-il maintenant ? | 13 | 12 | 30
Que faut-il éviter, selon la petite voix ? | Crier | Dormir | Manger` },

{ titre: "Nell", fr: "Nell", texte: `
Behind the table, there is a girl. She is nine or ten. She has short red hair and a big blue coat. She is holding a spoon like a sword.
= Derrière la table, il y a une fille. Elle a neuf ou dix ans. Elle a les cheveux roux et courts, et un grand manteau bleu. Elle tient une cuillère comme une épée.

"Are you a bad man?" she asks.
= « Tu es un méchant ? » demande-t-elle.

"No. I'm a technician."
= « Non. Je suis technicien. »

"Is that worse?"
= « C'est pire ? »

"Sometimes," I say.
= « Parfois », je dis.

She smiles. Her name is Nell. She lives in the village, Little Hush. It is ten minutes from here.
= Elle sourit. Elle s'appelle Nell. Elle habite au village, Little Hush. C'est à dix minutes d'ici.

"What is the Silence?" I ask.
= « C'est quoi, le Silence ? » je demande.

Nell looks at the window. "It's white. It comes at night. It eats words."
= Nell regarde la fenêtre. « C'est blanc. Ça vient la nuit. Ça mange les mots. »

"You can't eat words."
= « On ne peut pas manger des mots. »

"What is this?" she asks. She shows me a grey thing on the wall. It is round. It has two hands and some numbers.
= « C'est quoi, ça ? » demande-t-elle. Elle me montre une chose grise sur le mur. C'est rond. Il y a deux aiguilles et des chiffres.

"That's easy. It's a…" I stop. I know this thing. I have one at home. I look at it every morning. But the word is not there. There is a hole in my head.
= « Facile. C'est une… » Je m'arrête. Je connais cette chose. J'en ai une chez moi. Je la regarde tous les matins. Mais le mot n'est pas là. Il y a un trou dans ma tête.

"You see?" says Nell. "First we lose the word. Then the thing goes grey. And then…"
= « Tu vois ? » dit Nell. « D'abord, on perd le mot. Ensuite, la chose devient grise. Et ensuite… »

The grey thing on the wall is not there now. There is only the wall.
= La chose grise n'est plus sur le mur. Il n'y a que le mur.

"And then we forget," says Nell. "What are we talking about?"
= « Et ensuite on oublie », dit Nell. « De quoi on parle ? »

I don't know. I really don't know.
= Je ne sais pas. Je ne sais vraiment pas.

Outside, something is moving in the grass.
= Dehors, quelque chose bouge dans l'herbe.`,
mots: `sword | épée | He has a long sword. | Il a une longue épée.
hole | trou | There is a hole in my shoe. | Il y a un trou dans ma chaussure.
round | rond | The table is round. | La table est ronde.
go grey | devenir gris | Things go grey here. | Les choses deviennent grises ici.
at night | la nuit | It comes at night. | Ça vient la nuit.`,
questions: `Que tient Nell dans la main ? | Une cuillère | Une épée | Une lampe
Que mange le Silence ? | Les mots | Les gens | Les horloges
Que se passe-t-il quand une chose perd son nom ? | Elle devient grise et disparaît | Elle devient rouge | Elle fait du bruit` },

{ titre: "Toner", fr: "Toner", texte: `
"Is it the Silence?" I ask.
= « C'est le Silence ? » je demande.

"No," says Nell. "The Silence doesn't make noise. That's why it's called the Silence."
= « Non », dit Nell. « Le Silence ne fait pas de bruit. C'est pour ça qu'il s'appelle le Silence. »

She is ten and she is smarter than me.
= Elle a dix ans et elle est plus maligne que moi.

We go outside with the lamp. There is an old machine in the grass. It is grey and dirty. It is a big metal box with a door and some paper.
= On sort avec la lampe. Il y a une vieille machine dans l'herbe. Elle est grise et sale. C'est une grosse boîte en métal avec une porte et du papier.

I know this machine. Every day, at work, people call me and they cry because of this machine.
= Je connais cette machine. Tous les jours, au travail, les gens m'appellent et pleurent à cause de cette machine.

"I know its name," I say. "It's a… prin… prunter… painter…"
= « Je connais son nom », je dis. « C'est une im… une imprumante… une imprimate… »

"Say it well!" says Nell. "Bad words are dangerous!"
= « Dis-le bien ! » dit Nell. « Les mots mal dits sont dangereux ! »

Too late. The machine shakes. It is hot. There is a lot of black smoke. I take Nell's hand, and we run behind a tree.
= Trop tard. La machine tremble. Elle est chaude. Il y a beaucoup de fumée noire. Je prends la main de Nell, et on court derrière un arbre.

Then it is quiet.
= Puis c'est le calme.

The machine is not there now. In the grass, there is a small black animal. It has four legs, two wings and yellow eyes. It is as big as a cat. It is very angry.
= La machine n'est plus là. Dans l'herbe, il y a un petit animal noir. Il a quatre pattes, deux ailes et des yeux jaunes. Il est gros comme un chat. Il est très fâché.

"A dragon!" says Nell.
= « Un dragon ! » dit Nell.

The dragon opens its mouth. I close my eyes. I am going to die in a field, with wet shoes.
= Le dragon ouvre la gueule. Je ferme les yeux. Je vais mourir dans un champ, avec les chaussures mouillées.

It coughs. A sheet of paper comes out. It is white and empty.
= Il tousse. Une feuille de papier sort. Elle est blanche et vide.

The dragon looks at the paper. It looks at me.
= Le dragon regarde la feuille. Il me regarde.

"Well," it says. "This is embarrassing."
= « Bon », dit-il. « C'est gênant. »`,
mots: `dragon | dragon | It's a small dragon. | C'est un petit dragon.
shake | trembler, secouer | Why does it shake? | Pourquoi ça tremble ?
sheet of paper | feuille de papier | I need a sheet of paper. | J'ai besoin d'une feuille de papier.
animal | animal | It's a strange animal. | C'est un animal étrange.
smarter | plus malin | You are smarter than me. | Tu es plus malin que moi.
die | mourir | I don't want to die. | Je ne veux pas mourir.
wings | ailes | It has two black wings. | Il a deux ailes noires.
too late | trop tard | Sorry, it's too late. | Désolé, c'est trop tard.`,
questions: `Quelle est la vieille machine ? | Une imprimante | Une voiture | Une télé
Pourquoi devient-elle un dragon ? | Theo dit mal son nom | Nell la touche | Il pleut dessus
Que sort-il de la gueule du dragon ? | Une feuille de papier | Du feu | De l'eau` },

{ titre: "Little Hush", fr: "Little Hush", texte: `
The dragon walks behind us. He doesn't want a name. Then he wants a name. Then he doesn't like my ideas.
= Le dragon marche derrière nous. Il ne veut pas de nom. Puis il veut un nom. Puis il n'aime pas mes idées.

"Blackie?" I ask.
= « Noiraud ? » je demande.

"I am not a dog."
= « Je ne suis pas un chien. »

"Toner?"
= « Toner ? »

He thinks. "What does it mean?"
= Il réfléchit. « Ça veut dire quoi ? »

"It's black. It's very expensive. And everybody needs it."
= « C'est noir. C'est très cher. Et tout le monde en a besoin. »

"Finally," says Toner. "Somebody understands me."
= « Enfin », dit Toner. « Quelqu'un me comprend. »

Little Hush is a small village. There are twenty houses, one street and one inn. But something is wrong. There are holes everywhere. A house has no roof. A man is sitting in the street on nothing. There is no chair, but he is sitting.
= Little Hush est un petit village. Il y a vingt maisons, une rue et une auberge. Mais quelque chose ne va pas. Il y a des trous partout. Une maison n'a pas de toit. Un homme est assis dans la rue sur rien. Il n'y a pas de chaise, mais il est assis.

"Good morning, Mr Bell," says Nell.
= « Bonjour, monsieur Bell », dit Nell.

"Good morning. Don't tell me about the chair," he says. "I don't want to fall."
= « Bonjour. Ne me parle pas de la chaise », dit-il. « Je ne veux pas tomber. »

Nell's mother is at the inn. She is tall and she looks tired. Her name is Marta. She gives me bread and cheese. She doesn't give me water.
= La mère de Nell est à l'auberge. Elle est grande et elle a l'air fatiguée. Elle s'appelle Marta. Elle me donne du pain et du fromage. Elle ne me donne pas d'eau.

"Can I have some water, please?" I ask.
= « Je peux avoir de l'eau, s'il vous plaît ? » je demande.

Everybody stops eating. Marta looks at the floor.
= Tout le monde arrête de manger. Marta regarde le sol.

"There is no water," she says. "There is a deep hole in the square, with stones around it. It is dry. We know that it is important. But we don't know its name."
= « Il n'y a pas d'eau », dit-elle. « Il y a un trou profond sur la place, avec des pierres autour. Il est sec. On sait que c'est important. Mais on ne connaît pas son nom. »

She puts her hand on Nell's head.
= Elle pose la main sur la tête de Nell.

"We have water for two days."
= « On a de l'eau pour deux jours. »`,
mots: `roof | toit | The house has no roof. | La maison n'a pas de toit.
everybody | tout le monde | Everybody needs it. | Tout le monde en a besoin.
important | important | Water is important. | L'eau est importante.
stones | pierres | There are stones on the road. | Il y a des pierres sur la route.
village square | place du village | The village square is empty. | La place du village est vide.`,
questions: `Pourquoi le dragon aime-t-il le nom Toner ? | C'est cher et tout le monde en a besoin | C'est un nom de chien | C'est le nom de son père
Sur quoi monsieur Bell est-il assis ? | Sur rien | Sur un chien | Sur une pierre
Quel est le grand problème du village ? | Il n'y a plus d'eau | Il n'y a plus de pain | Il fait trop chaud` },

{ titre: "The First Night", fr: "La première nuit", texte: `
Marta gives me a bed. It is small, but it is warm. Toner sleeps on my feet. He is heavy, and he snores.
= Marta me donne un lit. Il est petit, mais il est chaud. Toner dort sur mes pieds. Il est lourd, et il ronfle.

I can't sleep. I think about the hole in the square. I can see it in my head: the stones, the rope, the water. I know this thing! It is in every old village. But the word doesn't come.
= Je n'arrive pas à dormir. Je pense au trou de la place. Je le vois dans ma tête : les pierres, la corde, l'eau. Je connais cette chose ! Il y en a dans tous les vieux villages. Mais le mot ne vient pas.

At midnight, the birds stop. The wind stops. Toner stops snoring.
= À minuit, les oiseaux s'arrêtent. Le vent s'arrête. Toner arrête de ronfler.

"Theo," he says quietly. "Don't move."
= « Theo », dit-il doucement. « Ne bouge pas. »

Something white is coming under the door. It is like smoke, but it is cold. It goes across the floor. It goes up the wall. It touches a picture. The picture goes grey.
= Quelque chose de blanc passe sous la porte. C'est comme de la fumée, mais c'est froid. Ça traverse le sol. Ça monte sur le mur. Ça touche un tableau. Le tableau devient gris.

I want to shout. I put my hand on my mouth.
= Je veux crier. Je mets la main sur ma bouche.

The Silence comes near the bed. It stops in front of my face. It has no eyes, but it is looking at me. It is reading me, like a book.
= Le Silence s'approche du lit. Il s'arrête devant mon visage. Il n'a pas d'yeux, mais il me regarde. Il me lit, comme un livre.

I think of all my words. Bread. Bed. Lamp. Rain. My aunt Rose. Please, not my aunt Rose.
= Je pense à tous mes mots. Pain. Lit. Lampe. Pluie. Ma tante Rose. Pitié, pas ma tante Rose.

Then it goes. It goes through the window, and the birds sing again.
= Puis il s'en va. Il passe par la fenêtre, et les oiseaux chantent de nouveau.

I look at the green screen.
= Je regarde l'écran vert.

> WORDS: 41
> WAIT.
> WORDS: 40
= Mots : 41. Attendez. Mots : 40.

It has one of my words. But which one?
= Il a un de mes mots. Mais lequel ?

In the street, a woman is screaming.
= Dans la rue, une femme hurle.`,
mots: `rope | corde | I need a long rope. | J'ai besoin d'une longue corde.
bird | oiseau | I hear a bird. | J'entends un oiseau.
picture | tableau, image | It's a picture of my mother. | C'est un tableau de ma mère.
snore | ronfler | Do you snore? | Tu ronfles ?
under the door | sous la porte | There is light under the door. | Il y a de la lumière sous la porte.
think of | penser à | I think of my family. | Je pense à ma famille.
feet | pieds | My feet are cold. | J'ai froid aux pieds.
scream for help | hurler à l'aide | I hear a woman scream for help. | J'entends une femme hurler à l'aide.`,
questions: `Où dort Toner ? | Sur les pieds de Theo | Sous le lit | Dehors
À quoi ressemble le Silence ? | À de la fumée blanche et froide | À un grand homme | À un oiseau
Que perd Theo cette nuit-là ? | Un mot | Son téléphone | Ses chaussures` },

{ titre: "The Door", fr: "La porte", texte: `
We run into the street. The woman is Marta. She is standing in front of her house. She is hitting the wall with her hands.
= On court dans la rue. La femme, c'est Marta. Elle est debout devant sa maison. Elle tape sur le mur avec ses mains.

"Nell is inside!" she cries. "And there is no… there is no…"
= « Nell est à l'intérieur ! » crie-t-elle. « Et il n'y a plus de… plus de… »

I look at the house. There are walls. There is a roof. There are two small windows, very high. But how do you go in?
= Je regarde la maison. Il y a des murs. Il y a un toit. Il y a deux petites fenêtres, très hautes. Mais comment on entre ?

"What is missing?" asks Toner.
= « Qu'est-ce qui manque ? » demande Toner.

Nobody knows. Everybody looks at the wall. There is something that we need. A big thing. A thing with a key. We use it a hundred times a day. And the word is not in my head. It is my word. The Silence has it.
= Personne ne sait. Tout le monde regarde le mur. Il y a quelque chose qu'il nous faut. Une grande chose. Une chose avec une clé. On s'en sert cent fois par jour. Et le mot n'est pas dans ma tête. C'est mon mot. C'est le Silence qui l'a.

"Mum?" says a small voice inside. "It's dark in here."
= « Maman ? » dit une petite voix à l'intérieur. « Il fait noir ici. »

I sit on the ground. I am a technician. When something is broken, I don't cry. I ask questions.
= Je m'assois par terre. Je suis technicien. Quand quelque chose est cassé, je ne pleure pas. Je pose des questions.

"Nell," I say. "Can you hear me? I need your help. You are inside. You want to go out. What do you open?"
= « Nell », je dis. « Tu m'entends ? J'ai besoin de ton aide. Tu es à l'intérieur. Tu veux sortir. Qu'est-ce que tu ouvres ? »

"The window?"
= « La fenêtre ? »

"No. It's bigger. When a friend comes to your house, what do they do? Knock, knock…"
= « Non. C'est plus grand. Quand un ami vient chez toi, il fait quoi ? Toc, toc… »

Silence. One second. Two seconds.
= Le silence. Une seconde. Deux secondes.

"…on the DOOR!" shouts Nell.
= « …à la PORTE ! » crie Nell.

The wall opens like a mouth. Wood, a handle, a key. A door! Nell runs into her mother's arms.
= Le mur s'ouvre comme une bouche. Du bois, une poignée, une clé. Une porte ! Nell court dans les bras de sa mère.

> LEVEL 4.
> MESSAGE RECEIVED FROM: A.F.
= Niveau 4. Message reçu de : A.F.

"Who is A.F.?" asks Toner.
= « C'est qui, A.F. ? » demande Toner.`,
mots: `
ground | sol, terre | I sit on the ground. | Je m'assois par terre.
hit | frapper, taper | Don't hit the machine! | Ne tape pas la machine !
arms | bras | She has a baby in her arms. | Elle a un bébé dans les bras.
knock knock | toc toc | Knock knock! Who's there? | Toc toc ! Qui est là ?
mum | maman | Mum, where are you? | Maman, où es-tu ?`,
questions: `Pourquoi Nell ne peut-elle pas sortir ? | La porte a disparu | Elle a perdu sa clé | Elle dort
Comment Theo l'aide-t-il ? | Il lui pose des questions | Il casse le mur | Il appelle la police
Qui trouve le mot ? | Nell | Theo | Toner` },

{ titre: "The Blank", fr: "Le Blank", texte: `
In the morning, everybody says thank you. Mr Bell gives me his hat. He says it is a very good hat. There is no hat in his hand, but I say thank you.
= Le matin, tout le monde me dit merci. Monsieur Bell me donne son chapeau. Il dit que c'est un très bon chapeau. Il n'y a pas de chapeau dans sa main, mais je dis merci.

The message from A.F. is empty. There are only two letters. I don't know any A.F.
= Le message d'A.F. est vide. Il y a juste deux lettres. Je ne connais pas d'A.F.

Then the children start running. "A Blank! A Blank!"
= Puis les enfants se mettent à courir. « Un Blank ! Un Blank ! »

At the end of the street, there is a white thing. It is as big as a man. It has no face, no hands and no feet. It walks slowly. When it touches a flower, the flower goes grey.
= Au bout de la rue, il y a une chose blanche. Elle est grande comme un homme. Elle n'a pas de visage, pas de mains et pas de pieds. Elle marche lentement. Quand elle touche une fleur, la fleur devient grise.

"Burn it!" says a man. "Kill it!" says a woman.
= « Brûlez-le ! » dit un homme. « Tuez-le ! » dit une femme.

"Toner, you are a dragon," I say. "Do something!"
= « Toner, tu es un dragon », je dis. « Fais quelque chose ! »

Toner coughs. Three sheets of paper fall on the ground.
= Toner tousse. Trois feuilles de papier tombent par terre.

"I'm sorry," he says. "I do this when I'm scared."
= « Désolé », dit-il. « Je fais ça quand j'ai peur. »

The Blank is coming to me. I want to run, but I look at it. It isn't angry. It stops near a small house. It turns around, two times, three times. Then it sits down in front of the door. It waits.
= Le Blank vient vers moi. Je veux courir, mais je le regarde. Il n'est pas en colère. Il s'arrête près d'une petite maison. Il tourne sur lui-même, deux fois, trois fois. Puis il s'assoit devant la porte. Il attend.

I know someone who does that. My neighbour has one. It waits for him every evening.
= Je connais quelqu'un qui fait ça. Mon voisin en a un. Il l'attend tous les soirs.

"Who lives in this house?" I ask.
= « Qui habite dans cette maison ? » je demande.

"Old Tom," says Marta. "He lives alone. He says that he is waiting for somebody, but he doesn't know who."
= « Le vieux Tom », dit Marta. « Il vit seul. Il dit qu'il attend quelqu'un, mais il ne sait pas qui. »

I walk to the Blank. My legs are shaking. I put my hand on its cold white head.
= Je marche jusqu'au Blank. Mes jambes tremblent. Je pose la main sur sa tête blanche et froide.

"Good dog," I say.
= « Bon chien », je dis.`,
mots: `flower | fleur | It's a red flower. | C'est une fleur rouge.
kill | tuer | Don't kill it! | Ne le tue pas !
wait for | attendre | I wait for my friend. | J'attends mon ami.
blank | blanc, vide | The page is blank. | La page est vide.
letters | lettres | I see two letters. | Je vois deux lettres.`,
questions: `Que fait Toner quand il a peur ? | Il tousse du papier | Il crache du feu | Il s'envole
Pourquoi Theo comprend-il que c'est un chien ? | Il tourne puis attend devant la porte | Il aboie | Il a une queue
Chez qui le Blank s'assoit-il ? | Chez le vieux Tom | Chez Marta | Chez Theo` },

{ titre: "The Well", fr: "Le puits", texte: `
The Blank shakes. Brown hair comes on its legs. Two ears come up. A tail starts to move, left, right, left, right. It is a dog! A big, happy, dirty dog!
= Le Blank tremble. Des poils bruns poussent sur ses pattes. Deux oreilles se dressent. Une queue se met à bouger, gauche, droite, gauche, droite. C'est un chien ! Un gros chien content et sale !

The door opens. Old Tom looks at the dog. The dog looks at Old Tom.
= La porte s'ouvre. Le vieux Tom regarde le chien. Le chien regarde le vieux Tom.

"Biscuit," says the old man. And he sits on the ground, and he cries, and the dog washes his face.
= « Biscuit », dit le vieil homme. Et il s'assoit par terre, et il pleure, et le chien lui lave le visage.

Nobody says anything. Toner looks at the sky. "I have smoke in my eyes," he says.
= Personne ne dit rien. Toner regarde le ciel. « J'ai de la fumée dans les yeux », dit-il.

So Blanks are not monsters. They are lost things. They only want their name.
= Alors les Blanks ne sont pas des monstres. Ce sont des choses perdues. Elles veulent juste leur nom.

Then the dog runs to the square. He stops at the dry hole. He looks into it. "Woof!" he says. And the hole answers: "Woof… woof… woof…"
= Puis le chien court vers la place. Il s'arrête au trou sec. Il regarde dedans. « Ouaf ! » dit-il. Et le trou répond : « Ouaf… ouaf… ouaf… »

A deep hole. With water at the bottom. I close my eyes. I am eight. I am with my aunt Rose, in the country. She gives me a coin. "Throw it in, and make a wish," she says. "It's a wishing…"
= Un trou profond. Avec de l'eau au fond. Je ferme les yeux. J'ai huit ans. Je suis avec ma tante Rose, à la campagne. Elle me donne une pièce. « Jette-la dedans, et fais un vœu », dit-elle. « C'est un puits à… »

"WELL!" I shout. "It's a well!"
= « PUITS ! » je crie. « C'est un puits ! »

The ground moves. The stones turn white and clean. A rope falls from the sky, with a bucket. And then we hear it, far down in the dark: water.
= Le sol bouge. Les pierres deviennent blanches et propres. Une corde tombe du ciel, avec un seau. Et puis on l'entend, tout au fond, dans le noir : l'eau.

> LEVEL 9.
> WORDS: 204
> WELL DONE.
= Niveau 9. Mots : 204. Bien joué.

I look at the screen. "Is that a joke?" I ask. "Well done?"
= Je regarde l'écran. « C'est une blague ? » je demande. « Well done ? » (« well » veut dire « puits », mais aussi « bien ».)

> MAYBE.
= Peut-être.`,
mots: `tail | queue | The dog has a long tail. | Le chien a une longue queue.
monster | monstre | It's not a monster. | Ce n'est pas un monstre.
well | puits ; bien | There is water in the well. | Il y a de l'eau dans le puits.
wish | vœu, souhait | Close your eyes and make a wish. | Ferme les yeux et fais un vœu.
bucket | seau | The bucket is full of water. | Le seau est plein d'eau.
throw | jeter, lancer | Throw the ball! | Lance la balle !
well done | bien joué, bravo | Well done, Theo! | Bien joué, Theo !`,
questions: `Comment s'appelle le chien ? | Biscuit | Toner | Tom
Que sont vraiment les Blanks ? | Des choses perdues sans nom | Des monstres | Des soldats
Quel souvenir aide Theo ? | Une pièce jetée dans un puits avec sa tante | Un voyage en train | Un chien d'enfance` },

{ titre: "Room 0", fr: "La salle 0", texte: `
There is a party in Little Hush. There is water, there is music, and there is a very big cake. Biscuit eats half of it.
= C'est la fête à Little Hush. Il y a de l'eau, il y a de la musique, et il y a un très gros gâteau. Biscuit en mange la moitié.

"Stay with us," says Marta. "You can fix things here."
= « Reste avec nous », dit Marta. « Tu peux réparer des choses ici. »

It is a good idea. The bread is good. The people are kind. At home, nobody makes a cake for me.
= C'est une bonne idée. Le pain est bon. Les gens sont gentils. Chez moi, personne ne me fait de gâteau.

I go outside. The night is clear and there are a thousand stars. Then the screen turns red.
= Je sors. La nuit est claire et il y a mille étoiles. Puis l'écran devient rouge.

> MESSAGE FROM: A.F.
> IS ANYBODY THERE?
> THE SILENCE IS NOT A MONSTER. IT IS A MACHINE.
> I CAN'T STOP IT ALONE.
> COME TO LEXFORD. ROOM 0.
> PLEASE BRING A SCREWDRIVER.
= Message de : A.F. Il y a quelqu'un ? Le Silence n'est pas un monstre. C'est une machine. Je ne peux pas l'arrêter toute seule. Venez à Lexford. Salle 0. Apportez un tournevis, s'il vous plaît.

I read it three times. My hands are cold. A machine. Somewhere, there is a machine, and it is broken.
= Je le lis trois fois. J'ai les mains froides. Une machine. Quelque part, il y a une machine, et elle est cassée.

"Where is Lexford?" I ask.
= « C'est où, Lexford ? » je demande.

Nell is behind me. She is always behind me. "It's the big city. It's twelve days from here. There are bad people on the road. And bears. And taxes."
= Nell est derrière moi. Elle est toujours derrière moi. « C'est la grande ville. C'est à douze jours d'ici. Il y a des méchants sur la route. Et des ours. Et des impôts. »

"I'm not a hero, Nell. I'm the man who says 'turn it off and on again'."
= « Je ne suis pas un héros, Nell. Je suis le monsieur qui dit "éteignez et rallumez". »

"So go and turn it off," she says. And she gives me her spoon.
= « Alors va l'éteindre », dit-elle. Et elle me donne sa cuillère.

In the morning, I leave. I have a bag, some bread, a hat that I can't see, a spoon and an angry dragon. At the end of the road, I look back. Little Hush is small and warm in the sun.
= Le matin, je pars. J'ai un sac, du pain, un chapeau que je ne vois pas, une cuillère et un dragon en colère. Au bout de la route, je me retourne. Little Hush est petit et chaud sous le soleil.

I don't see the woman in the tree. She has a long knife and a very nice smile. She is counting my words.
= Je ne vois pas la femme dans l'arbre. Elle a un long couteau et un très joli sourire. Elle compte mes mots.`,
mots: `star | étoile | Look at that star! | Regarde cette étoile !
thousand | mille | There are a thousand stars. | Il y a mille étoiles.
bear | ours | There is a bear on the road! | Il y a un ours sur la route !
turn it off | l'éteindre | Please turn it off. | Éteins-le, s'il te plaît.
kind people | des gens gentils | They are kind people. | Ce sont des gens gentils.
count | compter | Can you count to ten? | Tu sais compter jusqu'à dix ?
look back | se retourner | Go, and don't look back. | Va, et ne te retourne pas.`,
questions: `Qu'est-ce que le Silence, selon A.F. ? | Une machine | Un monstre | Un roi
Où Theo doit-il aller ? | À Lexford, salle 0 | Chez sa tante | Dans la forêt
Que fait la femme dans l'arbre ? | Elle compte les mots de Theo | Elle dort | Elle chante` },
];
