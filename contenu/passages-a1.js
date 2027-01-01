// Les passages 2 et 3 des leçons A1, et les missions difficiles. Format expliqué dans CLAUDE.md (« Les 3 passages »).
// « phrase | traduction » : une phrase nouvelle avec les mots de la leçon.
// « ? question | traduction | ce que je dois répondre | un modèle | mots à trouver (+ = et, / = ou) »
(window.PASSAGES ||= {}).A1 = {
  "cafe-1": `Good morning, a coffee please. | Bonjour, un café s'il vous plaît.
Hello Tom, good evening! | Salut Tom, bonsoir !
No, thank you. Goodbye! | Non, merci. Au revoir !
Yes please, a coffee. | Oui s'il vous plaît, un café.
Sorry, no coffee. | Désolé, pas de café.
Thanks Émilie, bye! | Merci Émilie, salut !
? Good morning! | Bonjour ! | Dis bonjour (le matin), poliment. | Good morning! | good morning/hello
? A coffee? | Un café ? | Dis oui, poliment. | Yes, please. | yes+please
? Here you are. Goodbye! | Voilà. Au revoir ! | Remercie et dis au revoir. | Thank you, goodbye! | thank/thanks+bye/goodbye`,
  "cafe-2": `Hello, I am Tom. | Bonjour, je suis Tom.
My name is Sam, nice to meet you. | Je m'appelle Sam, enchanté.
I'm from France. And you? | Je viens de France. Et toi ?
Hi, what's your name? | Salut, comment tu t'appelles ?
Sorry, what's your name, please? | Pardon, comment vous appelez-vous, s'il vous plaît ?
No, I'm from Paris. | Non, je viens de Paris.
? What's your name? | Comment tu t'appelles ? | Donne ton prénom. | My name is Tom. | my name is/i am
? I'm from London. And you? | Je viens de Londres. Et toi ? | Dis que tu viens de France. | I'm from France. | from france
? Nice to meet you! | Enchantée ! | Dis que toi aussi, tu es enchanté. | Nice to meet you too! | nice to meet you/you too`,
  "cafe-3": `Can I have a tea, please? | Je peux avoir un thé, s'il vous plaît ?
A coffee with milk, please. | Un café au lait, s'il vous plaît.
Can I have an orange juice? | Je peux avoir un jus d'orange ?
No sugar, thank you. | Pas de sucre, merci.
A water and a cake, please. | Une eau et un gâteau, s'il vous plaît.
Can I have a coffee and a cake? | Je peux avoir un café et un gâteau ?
? Hi! What can I get you? | Salut ! Qu'est-ce que je te sers ? | Commande un thé. | Can I have a tea, please? | tea
? Milk or sugar? | Du lait ou du sucre ? | Demande du lait, mais pas de sucre. | Milk, please. No sugar. | milk+no sugar/without sugar
? Anything else? | Autre chose ? | Demande un gâteau. | Yes, a cake, please. | cake`,
  "cafe-4": `She is a very happy teacher. | C'est une prof très heureuse.
They are my friends from France. | Ce sont mes amis de France.
We are here, and we are tired. | On est là, et on est fatigués.
The boy is a student. | Le garçon est étudiant.
Is he your friend? | C'est ton ami ?
You are very nice, thank you. | Tu es très gentil, merci.
? Are you a student? | Tu es étudiant ? | Dis que non, et que tu es fatigué. | No, I'm not. I'm tired. | no+tired
? Who is that man? | Qui est cet homme ? | Dis que c'est ton ami. | He is my friend. | friend
? Are they happy? | Ils sont contents ? | Dis que oui, ils sont très contents. | Yes, they are very happy. | yes+happy`,
  "cafe-5": `I like hot chocolate, but I don't like coffee. | J'aime le chocolat chaud, mais je n'aime pas le café.
I love toast with butter for breakfast. | J'adore le pain grillé beurré au petit-déjeuner.
Can I have a glass of cold milk? | Je peux avoir un verre de lait froid ?
A cheese sandwich without butter, please. | Un sandwich au fromage sans beurre, s'il vous plaît.
I like eggs, but I don't like cheese. | J'aime les œufs, mais je n'aime pas le fromage.
A cup of tea and a biscuit, please. | Une tasse de thé et un biscuit, s'il vous plaît.
? Do you like tea? | Tu aimes le thé ? | Dis que non, et que tu adores le café. | No, I don't. I love coffee. | no+coffee
? What do you have for breakfast? | Qu'est-ce que tu prends au petit-déjeuner ? | Réponds : du pain avec du beurre. | Bread with butter. | bread/toast+butter
? Cheese sandwich, with or without egg? | Sandwich au fromage, avec ou sans œuf ? | Réponds : sans œuf, s'il te plaît. | Without egg, please. | without/no egg`,
  "gare-1": `Two coffees and three teas, please. | Deux cafés et trois thés, s'il vous plaît.
I have four friends here. | J'ai quatre amis ici.
One water and five cakes, please. | Une eau et cinq gâteaux, s'il vous plaît.
We are seven today. | On est sept aujourd'hui.
Six boys and eight girls. | Six garçons et huit filles.
Nine or ten eggs, please. | Neuf ou dix œufs, s'il vous plaît.
? How many coffees? | Combien de cafés ? | Réponds : trois, s'il te plaît. | Three, please. | three/3
? How many friends are here? | Combien d'amis sont là ? | Réponds : quatre amis. | Four friends. | four/4
? One sugar? | Un sucre ? | Dis non, deux sucres. | No, two sugars, please. | two/2`,
  "gare-2": `It's twelve o'clock. | Il est douze heures.
The train is at eleven o'clock. | Le train est à onze heures.
I have thirteen pounds. | J'ai treize livres.
She is fifteen and he is eighteen. | Elle a quinze ans et il en a dix-huit.
Twenty pounds, please. | Vingt livres, s'il vous plaît.
Is it eleven o'clock in Paris? | Il est onze heures à Paris ?
? What time is it, please? | Quelle heure est-il, s'il te plaît ? | Réponds : il est douze heures. | It's twelve o'clock. | twelve/12
? What time is the train? | Le train est à quelle heure ? | Réponds : à onze heures. | At eleven o'clock. | eleven/11
? Is it fifteen pounds? | C'est quinze livres ? | Dis non, vingt livres. | No, twenty pounds. | no+twenty/20`,
  "gare-3": `A return ticket to London, please. | Un aller-retour pour Londres, s'il vous plaît.
Where is platform six? | Où est le quai six ?
Your train is at platform two. | Votre train est au quai deux.
Two single tickets to Oxford, please. | Deux allers simples pour Oxford, s'il vous plaît.
Where is my ticket? | Où est mon billet ?
The train to Paris is here. | Le train pour Paris est là.
? Hello! Where are you going? | Bonjour ! Où allez-vous ? | Demande un billet pour Londres. | A ticket to London, please. | ticket+london
? Single or return? | Aller simple ou aller-retour ? | Réponds : un aller-retour. | Return, please. | return
? Can I help you? | Je peux vous aider ? | Demande où est le quai trois. | Yes, where is platform three? | where+platform+three/3`,
  "gare-4": `Today is Friday, tomorrow is Saturday. | Aujourd'hui c'est vendredi, demain c'est samedi.
I have a coffee every morning. | Je prends un café tous les matins.
The next train is on Monday morning. | Le prochain train est lundi matin.
Yesterday was a cold day. | Hier, c'était une journée froide.
See you on Wednesday afternoon! | À mercredi après-midi !
Have a nice weekend, Émilie. | Bon week-end, Émilie.
? What day is it today? | Quel jour on est aujourd'hui ? | Réponds : on est jeudi. | It's Thursday. | thursday
? When is your train? | C'est quand, ton train ? | Réponds : demain matin. | Tomorrow morning. | tomorrow+morning
? See you tomorrow? | On se voit demain ? | Dis non, et propose dimanche. | No, sorry. On Sunday? | no+sunday`,
  "gare-5": `The train leaves at half past eight. | Le train part à huit heures et demie.
Sorry, I'm ten minutes late. | Désolé, j'ai dix minutes de retard.
We arrive at quarter to six. | On arrive à six heures moins le quart.
The seven o'clock train is cancelled. | Le train de sept heures est annulé.
It's a hundred pounds for two tickets. | C'est cent livres pour deux billets.
Our train is delayed by forty minutes. | Notre train a quarante minutes de retard.
? What time does the train leave? | À quelle heure part le train ? | Réponds : à neuf heures et demie. | At half past nine. | half past nine/nine thirty/9 30
? Are we late? | On est en retard ? | Dis non, on est en avance. | No, we're early. | no+early
? Is the train on time? | Le train est à l'heure ? | Dis non : il a vingt minutes de retard. | No, it's delayed by twenty minutes. | twenty/20+late/delayed/delay`,
  "boutique-1": `I like the red shoes. | J'aime les chaussures rouges.
She has a green hat. | Elle a un chapeau vert.
Two white T-shirts, please. | Deux T-shirts blancs, s'il vous plaît.
My bag is black and yellow. | Mon sac est noir et jaune.
Where is my blue hat? | Où est mon chapeau bleu ?
The black shoes are very nice. | Les chaussures noires sont très jolies.
? What colour is your bag? | De quelle couleur est ton sac ? | Réponds : il est bleu. | It's blue. | blue
? Do you like this red hat? | Tu aimes ce chapeau rouge ? | Dis non, et que tu aimes le noir. | No, I like black. | no+black
? Black or white shoes? | Chaussures noires ou blanches ? | Réponds : les blanches, s'il te plaît. | White, please. | white`,
  "boutique-2": `How much is this green bag? | Combien coûte ce sac vert ?
It's nine pounds, it's very cheap! | C'est neuf livres, c'est très bon marché !
This hat is too expensive. | Ce chapeau est trop cher.
How much is it with the shoes? | C'est combien avec les chaussures ?
This T-shirt is ten pounds. | Ce T-shirt coûte dix livres.
Coffee is expensive in London. | Le café est cher à Londres.
? Do you like this bag? | Ce sac te plaît ? | Dis oui, et demande combien il coûte. | Yes! How much is it? | yes+how much
? It's ninety pounds. | C'est quatre-vingt-dix livres. | Dis que c'est très cher. | That's very expensive! | expensive
? And this T-shirt? Five pounds. | Et ce T-shirt ? Cinq livres. | Dis que c'est pas cher. | It's cheap! | cheap`,
  "boutique-3": `I'd like this T-shirt in medium. | Je voudrais ce T-shirt en taille M.
Do you have a small hat? | Vous avez un petit chapeau ?
I'd like a large coffee, please. | Je voudrais un grand café, s'il vous plaît.
Do you have this in black? | Vous l'avez en noir ?
Here you are, a medium. | Voilà, une taille M.
Do you have large shoes? | Vous avez de grandes chaussures ?
? Can I help you? | Je peux t'aider ? | Dis que tu voudrais un T-shirt noir. | Yes, I'd like a black T-shirt. | like/want+black
? What size? | Quelle taille ? | Réponds : en L, s'il te plaît. | Large, please. | large
? Here's a red hat. | Voilà un chapeau rouge. | Demande s'ils ont du bleu. | Do you have it in blue? | have+blue`,
  "boutique-4": `These jeans are old, but that jacket is new. | Ce jean est vieux, mais cette veste est neuve.
I'd like a pair of black socks. | Je voudrais une paire de chaussettes noires.
Those boots are beautiful! | Ces bottes là-bas sont magnifiques !
Is that your coat or my coat? | C'est ton manteau ou le mien ?
Her red dress is very nice. | Sa robe rouge est très jolie.
How much are these gloves? | Combien coûtent ces gants ?
? What are you looking for? | Qu'est-ce que tu cherches ? | Dis que tu voudrais un nouveau manteau. | I'd like a new coat. | new+coat
? Do you like these trousers? | Tu aimes ce pantalon ? | Dis oui, et qu'il est magnifique. | Yes, they're beautiful. | yes+beautiful/lovely/great/nice
? Anything else? | Autre chose ? | Demande une paire de gants. | Yes, a pair of gloves, please. | pair+gloves`,
  "boutique-5": `This shirt is too small, can I try another size? | Cette chemise est trop petite, je peux essayer une autre taille ?
Where is the fitting room? | Où est la cabine d'essayage ?
Can I pay in cash? | Je peux payer en espèces ?
These trousers are too long for me. | Ce pantalon est trop long pour moi.
Here's your receipt and your change. | Voici votre ticket et votre monnaie.
It's a perfect fit, I'll buy it. | Ça me va parfaitement, je l'achète.
? How is the jacket? | Comment va la veste ? | Dis qu'elle est trop grande. | It's too big. | too+big/large
? Cash or card? | Espèces ou carte ? | Demande si tu peux payer par carte. | Can I pay by card? | card
? Would you like to try it on? | Tu veux l'essayer ? | Dis oui, et demande où est la cabine. | Yes, where's the fitting room? | where+fitting room`,
  "super-1": `I need four potatoes and two carrots. | J'ai besoin de quatre pommes de terre et de deux carottes.
Are these bananas fresh? | Ces bananes sont fraîches ?
I love apples, but I don't like pears. | J'adore les pommes, mais je n'aime pas les poires.
A cucumber and a green pepper, please. | Un concombre et un poivron vert, s'il vous plaît.
We need fruit for the cake. | On a besoin de fruits pour le gâteau.
Strawberries are expensive in winter. | Les fraises sont chères en hiver.
? What do you need? | De quoi tu as besoin ? | Réponds : de trois tomates et d'un oignon. | I need three tomatoes and an onion. | three/3+tomatoes+onion
? Do you like mushrooms? | Tu aimes les champignons ? | Dis non, mais que tu aimes les carottes. | No, but I like carrots. | no+carrots
? The grapes are very good today. | Le raisin est très bon aujourd'hui. | Demande s'il est frais. | Are they fresh? | fresh`,
  "super-2": `I'd like some fish and some rice. | Je voudrais du poisson et du riz.
Do you have any strawberry jam? | Vous avez de la confiture de fraises ?
We don't have any milk or cream. | On n'a ni lait ni crème.
I eat chicken, but I don't eat beef. | Je mange du poulet, mais pas de bœuf.
Pasta with some oil and salt, please. | Des pâtes avec un peu d'huile et de sel, s'il te plaît.
I need some flour and some eggs. | J'ai besoin de farine et d'œufs.
? Do you eat meat? | Tu manges de la viande ? | Dis oui, mais pas de jambon. | Yes, but I don't eat ham. | yes+ham
? What would you like? | Qu'est-ce que tu voudrais ? | Demande du poulet et du riz. | I'd like some chicken and some rice. | chicken+rice
? Sorry, we don't have any honey. | Désolée, on n'a plus de miel. | Demande s'il y a de la confiture. | Do you have any jam? | jam`,
  "super-3": `How many bottles of water do we need? | On a besoin de combien de bouteilles d'eau ?
I'd like half a kilo of tomatoes. | Je voudrais une livre de tomates.
Two slices of ham are enough. | Deux tranches de jambon, ça suffit.
There is a little milk in the glass. | Il y a un peu de lait dans le verre.
A box of chocolates and a jar of honey. | Une boîte de chocolats et un pot de miel.
I need more rice and less salt. | Il me faut plus de riz et moins de sel.
? How many eggs do you need? | Il te faut combien d'œufs ? | Réponds : une douzaine. | A dozen, please. | dozen/twelve/12
? How much cheese would you like? | Tu veux combien de fromage ? | Demande deux tranches. | Two slices, please. | two/2+slices/slice
? Is that enough water? | Ça suffit, l'eau ? | Dis non, et demande une autre bouteille. | No, one more bottle, please. | bottle`,
  "super-4": `Excuse me, where can I find the frozen vegetables? | Excusez-moi, où sont les légumes surgelés ?
The bread is opposite the checkout. | Le pain est en face de la caisse.
My trolley is behind you. | Mon chariot est derrière toi.
The jam is on the top shelf. | La confiture est sur l'étagère du haut.
There is a long queue in front of me. | Il y a une longue file devant moi.
The rice is between the pasta and the flour. | Le riz est entre les pâtes et la farine.
? Hello, are you looking for something? | Bonjour, tu cherches quelque chose ? | Demande où trouver les œufs. | Yes, where can I find the eggs? | where+eggs
? Do you need a trolley? | Tu as besoin d'un chariot ? | Dis non, juste un panier. | No, just a basket. | no+basket
? I can't find the milk. Where is it? | Je ne trouve pas le lait. Il est où ? | Réponds : à côté du fromage. | It's next to the cheese. | next to/near+cheese`,
  "super-5": `The total is twelve pounds, please. | Le total est de douze livres, s'il vous plaît.
I don't have any coins, only a note. | Je n'ai pas de pièces, juste un billet.
This one is cheaper with your loyalty card. | Celui-ci est moins cher avec votre carte de fidélité.
Where is my wallet? I can't pay! | Où est mon portefeuille ? Je ne peux pas payer !
Buy two and get one free. | Deux achetés, un offert.
Please enter your PIN here. | Tapez votre code ici, s'il vous plaît.
? Do you need a bag? | Tu as besoin d'un sac ? | Dis non merci, et que c'est tout. | No, thank you. That's all. | no+that is all
? Have you got a loyalty card? | Tu as une carte de fidélité ? | Dis non, désolé. | No, sorry. | no
? That's nineteen pounds. | Ça fait dix-neuf livres. | Donne un billet de vingt livres. | Here's a twenty pound note. | here+twenty/20`,
  "rue-1": `There is a park behind my hospital. | Il y a un parc derrière mon hôpital.
There are two banks in this street. | Il y a deux banques dans cette rue.
The museum is near the bridge. | Le musée est près du pont.
Is there a post office in this town? | Il y a un bureau de poste dans cette ville ?
The bus stop is at the corner. | L'arrêt de bus est au coin de la rue.
The school is between the church and the library. | L'école est entre l'église et la bibliothèque.
? Is there a cinema here? | Il y a un cinéma ici ? | Dis oui, et qu'il est à côté de la banque. | Yes, there is. It's next to the bank. | yes+next to/near+bank
? Where is the bus stop? | Où est l'arrêt de bus ? | Réponds : en face du parc. | It's opposite the park. | opposite/in front of+park
? What is there in your town? | Qu'est-ce qu'il y a dans ta ville ? | Réponds : il y a un musée et deux écoles. | There is a museum and there are two schools. | museum+two/2+schools`,
  "rue-2": `Go past the church, then turn right. | Passe devant l'église, puis tourne à droite.
Take the third street on the left. | Prends la troisième rue à gauche.
Cross the road at the traffic lights. | Traverse la route au feu.
How do I get to the station, please? | Comment aller à la gare, s'il vous plaît ?
Is it far? I don't have a map. | C'est loin ? Je n'ai pas de plan.
Go along this street to the end. | Suis cette rue jusqu'au bout.
? Can I help you? You look lost. | Je peux t'aider ? Tu as l'air perdu. | Demande comment aller au musée. | Yes, how do I get to the museum? | how/where+museum
? Excuse me, where is the bank? | Excuse-moi, où est la banque ? | Explique : tout droit, puis à gauche. | Go straight on, then turn left. | straight+left
? Is the park far? | Le parc est loin ? | Dis non, c'est la deuxième rue à droite. | No, it's the second street on the right. | no+second+right`,
  "rue-3": `I go to work by bus every day. | Je vais au travail en bus tous les jours.
How long is the journey by car? | Le trajet dure combien de temps en voiture ?
Get off at the next stop. | Descendez au prochain arrêt.
A taxi is fast, but it's expensive. | Un taxi, c'est rapide, mais c'est cher.
I don't drive, I go by bike. | Je ne conduis pas, j'y vais à vélo.
Take the blue line on the underground. | Prenez la ligne bleue du métro.
? How do you go to work? | Comment tu vas au travail ? | Réponds : en voiture. | I go by car. | car/drive
? How long does it take? | Ça prend combien de temps ? | Réponds : vingt minutes à pied. | Twenty minutes on foot. | twenty/20+foot/walk
? Is the bus fast? | Le bus est rapide ? | Dis non, et que le métro est rapide. | No, but the underground is fast. | no+underground/tube`,
  "rue-4": `She lives in a small village in the country. | Elle habite un petit village à la campagne.
My flat is old, but it's quiet. | Mon appartement est vieux, mais il est calme.
What's your phone number and your email? | Quel est ton numéro de téléphone et ton mail ?
He works near here, in a busy street. | Il travaille près d'ici, dans une rue animée.
We live in a house with a red door. | On habite une maison avec une porte rouge.
This city is too noisy for me. | Cette ville est trop bruyante pour moi.
? Where do you live? | Tu habites où ? | Dis que tu habites dans une maison en France. | I live in a house in France. | live+house+france
? Is your street quiet? | Ta rue est calme ? | Dis non, elle est très bruyante. | No, it's very noisy. | no+noisy/loud
? Where does your friend work? | Ton ami travaille où ? | Réponds : il travaille près d'ici. | He works near here. | works+near`,
  "rue-5": `You can't smoke in the library. | On ne peut pas fumer dans la bibliothèque.
The bank is closed on Sunday. | La banque est fermée le dimanche.
Be careful, the door is open! | Attention, la porte est ouverte !
Wait here, the toilets are closed. | Attends ici, les toilettes sont fermées.
Push the door, don't pull! | Pousse la porte, ne tire pas !
Where is the way out, please? | Où est la sortie, s'il vous plaît ?
? Can I park here? | Je peux me garer ici ? | Dis non, tu ne peux pas. | No, you can't. | no/can not
? Is the museum open today? | Le musée est ouvert aujourd'hui ? | Dis non, il est fermé. | No, it's closed. | no+closed
? I can't open this door! | Je n'arrive pas à ouvrir cette porte ! | Dis-lui de tirer. | Pull the door! | pull`,
  "hotel-1": `I'd like to book a double room for three nights. | Je voudrais réserver une chambre double pour trois nuits.
Do you have a single room from Monday until Friday? | Vous avez une chambre simple de lundi à vendredi ?
Here's my passport and my reservation. | Voici mon passeport et ma réservation.
What time can I check in? | À quelle heure je peux arriver ?
Sorry, the key is at reception. | Désolé, la clé est à la réception.
We don't have any rooms available tonight. | On n'a plus de chambre libre ce soir.
? Good evening. Can I help you? | Bonsoir. Je peux vous aider ? | Dis que tu as une réservation. | Yes, I have a reservation. | have/got+reservation/booking
? How long would you like to stay? | Vous voulez rester combien de temps ? | Réponds : deux nuits, jusqu'à dimanche. | Two nights, until Sunday. | two/2+sunday
? Single or double room? | Chambre simple ou double ? | Demande une double. | A double room, please. | double`,
  "hotel-2": `My room is on the fifth floor. | Ma chambre est au cinquième étage.
Can I have another pillow and a towel? | Je peux avoir un autre oreiller et une serviette ?
What's the wifi password, please? | Quel est le mot de passe du wifi, s'il vous plaît ?
The bed is very comfortable. | Le lit est très confortable.
Is there a bath in the bathroom? | Il y a une baignoire dans la salle de bain ?
There is a nice view from the window. | Il y a une belle vue depuis la fenêtre.
? How is your room? | Comment est ta chambre ? | Dis que le lit est confortable. | The bed is comfortable. | bed+comfortable
? Do you need anything? | Tu as besoin de quelque chose ? | Demande une autre couverture. | Yes, another blanket, please. | blanket
? Which floor are you on? | Tu es à quel étage ? | Réponds : au quatrième étage. | On the fourth floor. | fourth+floor`,
  "hotel-3": `Dinner is served from six until nine in the evening. | Le dîner est servi de six à neuf heures du soir.
The gym is on the ground floor. | La salle de sport est au rez-de-chaussée.
Can I have a wake-up call at seven? | Vous pouvez me réveiller à sept heures ?
The swimming pool is open until midnight. | La piscine est ouverte jusqu'à minuit.
Take the lift, the stairs are closed. | Prenez l'ascenseur, l'escalier est fermé.
Is the car park free for guests? | Le parking est gratuit pour les clients ?
? What time is lunch? | Le déjeuner est à quelle heure ? | Réponds : à midi. | At noon. | noon/twelve/12
? Where is the bar? | Où est le bar ? | Réponds : au rez-de-chaussée, à côté de l'ascenseur. | On the ground floor, next to the lift. | ground floor+lift
? When is the gym open? | La salle est ouverte quand ? | Réponds : le matin, de six à dix heures. | In the morning, from six to ten. | morning+six/6+ten/10`,
  "hotel-4": `There's a problem with the shower in my room. | Il y a un problème avec la douche de ma chambre.
The heating doesn't work, and it's very cold. | Le chauffage ne marche pas, et il fait très froid.
These towels are dirty, not clean. | Ces serviettes sont sales, pas propres.
Someone can fix it right away. | Quelqu'un peut le réparer tout de suite.
There is a strange smell in the bathroom. | Il y a une odeur bizarre dans la salle de bain.
Can I speak to the manager, please? | Je peux parler au responsable, s'il vous plaît ?
? Hello, reception. What's the problem? | Allô, la réception. Quel est le problème ? | Dis que la lumière ne marche pas. | The light doesn't work. | light+does not work/is not working/broken
? Is everything OK with your room? | Tout va bien avec la chambre ? | Dis non : il n'y a pas d'eau chaude. | No, there's no hot water. | no+hot water
? Sorry about that. Can I help? | Désolée. Je peux aider ? | Demande s'ils peuvent la réparer tout de suite. | Can you fix it right away? | fix/repair+right away/now`,
  "hotel-5": `Whose suitcase is this? It's very heavy. | À qui est cette valise ? Elle est très lourde.
Don't forget your phone and your key. | N'oublie pas ton téléphone et ta clé.
Their children are in our room. | Leurs enfants sont dans notre chambre.
His wallet is in her bag. | Son portefeuille (à lui) est dans son sac (à elle).
I always lose my phone at the hotel. | Je perds toujours mon téléphone à l'hôtel.
This luggage isn't mine. | Ces bagages ne sont pas à moi.
? Is this your suitcase? | C'est ta valise ? | Dis oui, elle est à toi. | Yes, it's mine. | yes+mine/my
? Whose phone is this? | C'est à qui, ce téléphone ? | Réponds : c'est son téléphone à elle. | It's her phone. | her
? Where is your key? | Où est ta clé ? | Réponds : dans ma poche. | It's in my pocket. | pocket`,
  "resto-1": `Could I have the soup as a starter? | Je pourrais avoir la soupe en entrée ?
Is this dish spicy or sweet? | Ce plat est épicé ou sucré ?
I'd like a vegetarian burger and a salad. | Je voudrais un burger végétarien et une salade.
The steak comes with chips and sauce. | Le steak est servi avec des frites et de la sauce.
Could we see the dessert menu, please? | On pourrait voir la carte des desserts, s'il vous plaît ?
What's your main course today? | Quel est votre plat du jour ?
? What would you like as a starter? | Qu'est-ce que tu veux en entrée ? | Demande la soupe. | Could I have the soup, please? | soup
? Steak or burger? | Steak ou burger ? | Demande le steak, avec des frites. | The steak with chips, please. | steak+chips/fries
? And for dessert? | Et en dessert ? | Demande une glace. | Could I have an ice cream, please? | ice cream`,
  "resto-2": `Are you ready to order? | Vous êtes prêts à commander ?
I'll have the fish and a glass of white wine. | Je vais prendre le poisson et un verre de vin blanc.
Could we have a jug of tap water? | On pourrait avoir une carafe d'eau ?
The same for me, please. | La même chose pour moi, s'il vous plaît.
Would you like ice in your lemonade? | Vous voulez des glaçons dans votre limonade ?
A beer for him and a coffee for me. | Une bière pour lui et un café pour moi.
? Are you ready to order? | Tu es prêt à commander ? | Dis oui, et prends le poulet. | Yes, I'll have the chicken, please. | chicken
? Would you like something to drink? | Tu veux boire quelque chose ? | Demande de l'eau pétillante. | Sparkling water, please. | sparkling
? I'll have the salad. And you? | Je prends la salade. Et toi ? | Dis : la même chose pour moi. | The same for me, please. | same`,
  "resto-3": `I'm really hungry, but I'm not thirsty. | J'ai vraiment faim, mais je n'ai pas soif.
This soup is a bit salty. | Cette soupe est un peu salée.
My favourite meal is breakfast. | Mon repas préféré, c'est le petit-déjeuner.
The dessert is so good, it's amazing! | Le dessert est tellement bon, c'est incroyable !
I prefer fish, meat is quite expensive. | Je préfère le poisson, la viande est assez chère.
It tastes terrible, sorry! | C'est vraiment mauvais, désolé !
? How is your meal? | Comment est ton plat ? | Dis que c'est délicieux. | It's delicious! | delicious/tasty/amazing
? Would you like a dessert? | Tu veux un dessert ? | Dis non merci, tu n'as plus faim. | No, thank you. I'm full. | no+full/not hungry
? What's your favourite dish? | C'est quoi, ton plat préféré ? | Réponds : les pâtes au fromage. | Pasta with cheese. | pasta+cheese`,
  "resto-4": `Is service included in the price? | Le service est compris dans le prix ?
We'd like to pay separately, please. | On voudrait payer séparément, s'il vous plaît.
There's a mistake on the bill. | Il y a une erreur sur l'addition.
Everything was perfect, thank you. | Tout était parfait, merci.
Let's split the bill, ten pounds each. | On partage l'addition, dix livres chacun.
Keep the change, it's a tip for you. | Gardez la monnaie, c'est un pourboire pour vous.
? Was everything OK? | Tout s'est bien passé ? | Dis oui, et demande l'addition. | Yes, thank you. Can I have the bill, please? | bill/check
? Together or separately? | Ensemble ou séparément ? | Réponds : ensemble, s'il te plaît. | Together, please. | together
? That's forty pounds. | Ça fait quarante livres. | Demande si le service est compris. | Is service included? | service+included`,
  "resto-5": `I'd like a table for two this evening. | Je voudrais une table pour deux ce soir.
Could you spell your name, please? | Vous pourriez épeler votre nom, s'il vous plaît ?
Can we sit outside on the terrace? | On peut s'asseoir dehors, en terrasse ?
Sorry, we're fully booked on Saturday. | Désolé, on est complet samedi.
It's a special day, it's her birthday. | C'est un jour spécial, c'est son anniversaire.
I'll call you at eight o'clock. | Je t'appelle à huit heures.
? Hello, Little Kettle, how can I help? | Allô, le Little Kettle, je vous écoute ? | Demande une table pour quatre personnes. | I'd like a table for four people, please. | table+four/4
? For what time? | Pour quelle heure ? | Réponds : sept heures et demie ce soir. | Half past seven this evening. | half past seven/seven thirty/7 30
? Inside or outside? | À l'intérieur ou dehors ? | Réponds : dehors, s'il te plaît. | Outside, please. | outside`,
  "meteo-1": `It's cold and windy this morning. | Il fait froid et il y a du vent ce matin.
I don't like the rain, I love the sun. | Je n'aime pas la pluie, j'adore le soleil.
The sky is grey and cloudy today. | Le ciel est gris et nuageux aujourd'hui.
There is snow on my car! | Il y a de la neige sur ma voiture !
The wind is very strong near the sea. | Le vent est très fort près de la mer.
It's warm and sunny in the park. | Il fait bon et ensoleillé dans le parc.
? What's the weather like today? | Quel temps fait-il aujourd'hui ? | Réponds : il fait froid et gris. | It's cold and grey. | cold+grey/gray/cloudy
? Is it raining? | Il pleut ? | Dis non, il y a du soleil. | No, it's sunny. | no+sunny/sun
? Do you like snow? | Tu aimes la neige ? | Dis oui, mais que tu n'aimes pas le vent. | Yes, but I don't like the wind. | yes+wind`,
  "meteo-2": `My birthday is in September. | Mon anniversaire est en septembre.
It's very hot here in July and August. | Il fait très chaud ici en juillet et en août.
Spring is my favourite season. | Le printemps est ma saison préférée.
It snows in January and February. | Il neige en janvier et en février.
There are twelve months in a year. | Il y a douze mois dans une année.
We go to London every autumn. | On va à Londres chaque automne.
? When is your birthday? | C'est quand, ton anniversaire ? | Réponds : en octobre. | It's in October. | october
? What's your favourite season? | Quelle est ta saison préférée ? | Réponds : l'été. | I love summer. | summer
? Is it cold in December? | Il fait froid en décembre ? | Dis oui, il neige en hiver. | Yes, it snows in winter. | yes+snow/snows+winter`,
  "meteo-3": `It won't rain tomorrow, it will be dry. | Il ne pleuvra pas demain, il fera sec.
Take your umbrella, it will rain later. | Prends ton parapluie, il pleuvra plus tard.
It's minus five degrees tonight. | Il fait moins cinq ce soir.
The temperature is high for March. | La température est élevée pour mars.
I wear shorts and sunglasses in summer. | Je porte un short et des lunettes de soleil en été.
My shoes are wet and my feet are freezing. | Mes chaussures sont mouillées et mes pieds sont gelés.
? What's the forecast for tomorrow? | C'est quoi, la météo de demain ? | Réponds : il pleuvra. | It will rain. | will+rain/rainy/wet
? Do I need an umbrella? | J'ai besoin d'un parapluie ? | Dis non, il fera beau et sec. | No, it will be dry. | no+dry/sunny
? How cold is it? | Il fait froid comment ? | Réponds : il fait deux degrés. | It's two degrees. | two/2+degrees`,
  "meteo-4": `I'm cooking and she's reading a magazine. | Je cuisine et elle lit un magazine.
We go swimming in the sea every summer. | On va nager dans la mer tous les étés.
Let's have a picnic on the beach. | Faisons un pique-nique sur la plage.
The children are playing in the garden now. | Les enfants jouent dans le jardin en ce moment.
I stay at home and watch TV on Sunday. | Je reste à la maison et je regarde la télé le dimanche.
What are you doing on holiday? | Qu'est-ce que tu fais en vacances ?
? What are you doing now? | Qu'est-ce que tu fais là ? | Réponds : je cuisine. | I'm cooking. | cooking
? What do you do at the weekend? | Qu'est-ce que tu fais le week-end ? | Réponds : je fais une balade dans le parc. | I go for a walk in the park. | walk+park
? Is Tom sleeping? | Tom dort ? | Dis non, il regarde la télé. | No, he's watching TV. | no+watching`,
  "meteo-5": `Lovely weather today, isn't it? | Beau temps aujourd'hui, non ?
I think it will snow again. | Je pense qu'il va encore neiger.
My neighbour is great, I know him well. | Mon voisin est super, je le connais bien.
Maybe tomorrow. Anyway, see you later! | Peut-être demain. Bref, à plus tard !
How are you? You look tired again. | Comment ça va ? Tu as encore l'air fatigué.
The weather is awful, but I'm fine. | Il fait un temps affreux, mais je vais bien.
? Hi! How are you? | Salut ! Comment ça va ? | Dis que ça va bien, et retourne la question. | I'm fine, thanks. And you? | fine/well/good/great/not bad+you
? Awful weather, isn't it? | Quel temps affreux, hein ? | Dis oui, et qu'il fait très froid. | Yes, it's very cold. | yes+cold
? Anyway, I have to go. | Bon, il faut que j'y aille. | Dis : à plus tard. | OK, see you later! | see you/bye/later`,
};
// Les missions difficiles : la même personne, une autre situation, et aucune réponse proposée.
// « ce qu'elle dit | traduction | ce que je dois répondre | un modèle | mots à trouver ». La dernière ligne termine la conversation.
(window.MISSIONS_PLUS ||= {}).A1 = {
  cafe: `Good evening! What can I get you? | Bonsoir ! Qu'est-ce que je te sers ? | Dis bonsoir, et commande un chocolat chaud. | Good evening! Can I have a hot chocolate, please? | hot chocolate
With sugar? | Avec du sucre ? | Réponds : non merci, sans sucre. | No, thank you. Without sugar. | no/without
Are you hungry? I have toast and cake. | Tu as faim ? J'ai du pain grillé et du gâteau. | Dis que tu n'aimes pas les gâteaux, et demande du pain grillé. | I don't like cake. Can I have toast, please? | do not like/no cake+toast
Is that man your friend? | Cet homme, c'est ton ami ? | Dis oui, il s'appelle Sam. | Yes, his name is Sam. | sam
Nice! And where are you from? | Super ! Et tu viens d'où ? | Dis que tu viens de France, et que tu es content d'être ici. | I'm from France. I'm happy to be here! | france+happy
Me too! Here's your hot chocolate. Good night! | Moi aussi ! Voilà ton chocolat chaud. Bonne nuit !`,
  gare: `Good morning! Oh, you look worried. | Bonjour ! Oh, tu as l'air inquiet. | Dis que ton train est annulé. | Yes, my train is cancelled. | train+cancelled/canceled
Oh no! Where are you going? | Oh non ! Tu vas où ? | Réponds : à Oxford, aujourd'hui. | To Oxford, today. | oxford+today
The next train leaves at quarter past eleven. | Le prochain part à onze heures et quart. | Demande de quel quai il part. | What platform is it? | platform
Platform nine. Single or return? | Quai neuf. Aller simple ou aller-retour ? | Demande deux allers simples. | Two single tickets, please. | two/2+single
That's thirty pounds. When do you come back? | Ça fait trente livres. Tu reviens quand ? | Donne l'argent, et dis : samedi matin. | Here you are. On Saturday morning. | saturday+morning
Perfect. Be early, platform nine is far! | Parfait. Sois en avance, le quai neuf est loin !`,
  boutique: `Hi again! How are the new shoes? | Re-bonjour ! Comment vont les nouvelles chaussures ? | Dis qu'elles sont trop petites. | They're too small. | too small
Oh, sorry! What size do you need? | Oh, pardon ! Il te faut quelle taille ? | Demande une paire plus grande, en noir. | Do you have a bigger pair in black? | large/big/bigger+black
Here you are. Would you like to try them on? | Voilà. Tu veux les essayer ? | Dis oui, et demande où est la cabine. | Yes, please. Where is the fitting room? | where+fitting room
Behind the coats. So, do they fit? | Derrière les manteaux. Alors, elles te vont ? | Dis que c'est parfait, et demande le prix. | They're perfect! How much are they? | perfect+how much
Fifty pounds. | Cinquante livres. | Dis que c'est un peu cher, et demande si tu peux payer par carte. | It's a bit expensive. Can I pay by card? | expensive+card
Of course! And for you, the socks are free. | Bien sûr ! Et pour toi, les chaussettes sont offertes.`,
  supermarche: `Hello! Your basket is empty. Can I help? | Bonjour ! Ton panier est vide. Je peux t'aider ? | Dis que tu as besoin de légumes pour une soupe. | Yes, I need some vegetables for a soup. | need+vegetables
Good idea! How many carrots? | Bonne idée ! Combien de carottes ? | Demande un kilo de carottes et deux oignons. | A kilo of carrots and two onions, please. | kilo+carrots+two/2+onions
Here. Do you need any cream? | Voilà. Tu as besoin de crème ? | Dis oui, et demande où elle est. | Yes, where is it? | where
It's next to the yoghurt, on the bottom shelf. | À côté des yaourts, sur l'étagère du bas. | Remercie, et demande s'il y a du pain frais. | Thank you. Do you have any fresh bread? | bread+fresh
Yes, near the checkout. Have you got a loyalty card? | Oui, près de la caisse. Tu as une carte de fidélité ? | Dis non, et que c'est tout. | No, I don't. That's all, thank you. | no+that is all
Then it's six pounds. Enjoy your soup! | Alors ça fait six livres. Bonne soupe !`,
  rue: `Hey! This time, I'm lost! Where is the library? | Hé ! Cette fois, c'est moi qui suis perdue ! Où est la bibliothèque ? | Explique : va tout droit, puis tourne à droite. | Go straight on, then turn right. | straight+right
Is it far? | C'est loin ? | Dis non : dix minutes à pied. | No, it's ten minutes on foot. | ten/10+foot/walk
My feet are tired. Is there a bus? | J'ai mal aux pieds. Il y a un bus ? | Dis oui, et que l'arrêt est en face de la banque. | Yes, the bus stop is opposite the bank. | stop+opposite+bank
Great. Where do I get off? | Super. Je descends où ? | Réponds : au deuxième arrêt, près de l'église. | At the second stop, near the church. | second+church
Thank you! Is the library open today? | Merci ! La bibliothèque est ouverte aujourd'hui ? | Dis oui, mais qu'elle est fermée le dimanche. | Yes, but it's closed on Sunday. | yes+closed+sunday
You know this town better than me now! | Tu connais la ville mieux que moi maintenant !`,
  hotel: `Reception, good evening. How can I help? | La réception, bonsoir. Je peux vous aider ? | Dis que la douche ne marche pas. | Hello, the shower doesn't work. | shower+does not work/is not working/broken
I'm sorry about that. What's your room number? | Je suis désolée. Quel est le numéro de votre chambre ? | Réponds : chambre douze, au troisième étage. | Room twelve, on the third floor. | twelve/12+third
Someone can come in an hour. | Quelqu'un peut venir dans une heure. | Dis que tu es fatigué, et demande une autre chambre. | I'm very tired. Can I have another room, please? | tired+another room/other room
Of course. Room twenty is free, with a nice view. | Bien sûr. La vingt est libre, avec une belle vue. | Remercie, et demande un autre oreiller. | Thank you! Can I have another pillow, please? | pillow
No problem. Would you like a wake-up call? | Pas de problème. Vous voulez qu'on vous réveille ? | Dis oui, à sept heures et quart. | Yes, at quarter past seven, please. | quarter past seven/seven fifteen/7 15
Perfect. Sleep well! | Parfait. Dormez bien !`,
  restaurant: `Good evening! Do you have a reservation? | Bonsoir ! Vous avez une réservation ? | Dis oui, une table pour deux à huit heures. | Yes, a table for two at eight o'clock. | two/2+eight/8
Lovely. Are you ready to order? | Parfait. Vous êtes prêt à commander ? | Demande s'il y a un plat végétarien. | Do you have a vegetarian dish? | vegetarian
Yes, pasta with mushrooms. It's a bit spicy. | Oui, des pâtes aux champignons. C'est un peu épicé. | Dis que tu vas le prendre, avec une salade. | I'll have that, with a salad, please. | have+salad
And to drink? | Et à boire ? | Demande une carafe d'eau et deux verres. | A jug of tap water and two glasses, please. | water+two/2+glasses
Here's your bill. It's forty pounds. | Voici l'addition. Quarante livres. | Dis qu'il y a une erreur : le vin n'est pas à toi. | There's a mistake. The wine isn't mine. | mistake+wine
Oh, you're right! Sorry, the dessert is free. | Oh, c'est vrai ! Pardon, le dessert est offert.`,
  meteo: `Brr! It's freezing this morning, isn't it? | Brr ! On gèle ce matin, hein ? | Dis oui, et qu'il y a de la neige sur ta voiture. | Yes, it is! There's snow on my car. | yes+snow+car
What are you doing this weekend? | Tu fais quoi ce week-end ? | Dis que tu restes à la maison et que tu lis. | I'm staying at home and reading. | home+read/reading
I'm going to the mountains. Do you like skiing? | Je vais à la montagne. Tu aimes le ski ? | Dis non, tu préfères la plage en été. | No, I prefer the beach in summer. | no+beach+summer
Me too! When is your holiday? | Moi aussi ! C'est quand, tes vacances ? | Réponds : en août, pour deux semaines. | In August, for two weeks. | august+two/2+weeks
Lucky you! The forecast says it will be sunny tomorrow. | Quelle chance ! La météo annonce du soleil demain. | Dis que c'est super, et à plus tard. | That's great! See you later! | great/lovely/good/nice+see you/later/bye
See you later, neighbour! | À plus tard, voisin !`,
};
