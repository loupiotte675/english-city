// Vague 4, Harbourton (B1), quartier 3 : l'atelier de Kira, qui répare tout.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_B1 ||= []).push({
    id: "garage", nom: "Le Dépanneur", situation: "Expliquer une panne, faire réparer", niveau: "B1",
    guide: "kira", dessin: "garage", couleur: "#f2994a",
    bonjour: ["If it's broken, I can fix it!", "Bienvenue dans mon atelier. Ordinateurs, téléphones, grille-pain, vélos : ici, on répare tout. Tu vas apprendre à décrire une panne, à comprendre un technicien, et à faire réparer sans te faire avoir. Avec ton métier, tu es déjà chez toi !"],
    lecons: [
      lecon("garage-1", "C'est en panne", "turn it off, take it apart", {
        n: [
          note("Les verbes à particule sont comme des Lego : un petit verbe + un petit mot = un sens nouveau. <b>Take</b> = prendre, <b>take apart</b> = démonter. Avec un nom, deux ordres possibles : take apart <b>the phone</b> ou take <b>the phone</b> apart. Mais avec <b>it</b>, <b>them</b>, <b>me</b>, un seul : le petit mot va <b>au milieu</b> : take <b>it</b> apart.", "Turn it off, then take it apart.", "Éteins-le, puis démonte-le.",
            q("« Éteins-le » se dit :", "Turn it off. | Turn off it. | Off turn it.", "It va toujours au milieu."),
            o("Je l'ai démonté hier.", "I took it apart yesterday.", "of")),
          note("Pour les pannes, retiens trois phrases : <b>It's broken</b> (c'est cassé), <b>It has broken down</b> (c'est tombé en panne, pour une voiture ou une machine), <b>It doesn't work</b> (ça ne marche pas). Une vitre est broken ; une voiture breaks down ; une télécommande sans piles doesn't work.", "My car broke down on the bridge.", "Ma voiture est tombée en panne sur le pont.",
            q("Ta voiture s'arrête au milieu de la route :", "My car has broken down. | My car is break. | My car has fallen in panne.", "Un véhicule qui s'arrête : break down."),
            t("The washing machine ___ down last night.", "La machine à laver est tombée en panne hier soir.", "broke")),
        ],
        mots: `repair | réparer, réparation | It's too old to repair. | C'est trop vieux pour être réparé.
break down | tomber en panne | Old cars often break down. | Les vieilles voitures tombent souvent en panne.
take apart | démonter | I like to take apart old radios. | J'aime démonter les vieilles radios.
put back together | remonter | We must put back together all the pieces. | On doit remonter toutes les pièces.
put together | assembler, monter | It's easy to put together. | C'est facile à monter.
turn down | baisser (le son, le chauffage) | Can you turn down the radio? | Tu peux baisser la radio ?
turn up the heating | monter le chauffage | It's cold, turn up the heating. | Il fait froid, monte le chauffage.
go off | se déclencher, s'éteindre | Did the alarm go off? | L'alarme s'est déclenchée ?
wear out | s'user | Cheap shoes wear out quickly. | Les chaussures pas chères s'usent vite.
toaster | grille-pain | The toaster burns everything. | Le grille-pain brûle tout.
drill | perceuse | Can I borrow your drill? | Je peux emprunter ta perceuse ?
hammer | marteau | A hammer won't help. | Un marteau n'aidera pas.
screw | vis | I've got one screw left. | Il me reste une vis.
nail | clou, ongle | There's a nail in the tyre. | Il y a un clou dans le pneu.
glue | colle | Don't use glue on plastic. | N'utilise pas de colle sur du plastique.
tape measure | mètre (ruban) | Where's my tape measure? | Où est mon mètre ?
workshop | atelier | The workshop smells of oil. | L'atelier sent l'huile.
toolbox | boîte à outils | My toolbox weighs ten kilos. | Ma boîte à outils pèse dix kilos.
tool | outil | It's the right tool for the job. | C'est l'outil qu'il faut.
part | pièce, partie | We're waiting for a part. | On attend une pièce.
switch | interrupteur | The switch is behind you. | L'interrupteur est derrière toi.
beyond repair | irréparable | This phone is beyond repair. | Ce téléphone est irréparable.`,
        d: dial("Une vis en trop", 1.2, "A=kira,B=ben", `
A | So, what's wrong with this toaster? | Alors, qu'est-ce qu'il a, ce grille-pain ?
B | It broke down, so I took it apart to have a look. | Il est tombé en panne, alors je l'ai démonté pour regarder.
A | Good. And then you put it back together? | Bien. Et ensuite tu l'as remonté ?
B | Yes. It works again now! | Oui. Il remarche maintenant !
A | So why are you here? | Alors pourquoi tu es là ?
B | Because I've got eleven screws left. | Parce qu'il me reste onze vis.
A | Eleven? Ben, turn it off. Slowly. | Onze ? Ben, éteins-le. Doucement.
B | I can't. It hasn't got a switch any more. | Je ne peux pas. Il n'a plus d'interrupteur.`,
          `Pourquoi Ben vient-il voir Kira ? | Il lui reste des vis | Le grille-pain ne marche pas | Il veut acheter un grille-pain
Qu'est-ce qui manque au grille-pain ? | L'interrupteur | Le câble | La garantie`),
        r: redac("Décrire une panne", 35, "Quelque chose est en panne chez toi. Écris un message à Kira : dis ce qui est en panne, quand ça a commencé, ce que tu as déjà essayé, et demande si elle peut réparer.", [
          ["Dis ce qui est en panne", "\\b(broken|broke down|does not work|not working|stopped|will not|would not)\\b", "My washing machine has stopped."],
          ["Dis quand ça a commencé", "\\b(yesterday|ago|last (night|week|month)|this morning|since|on (monday|tuesday|wednesday|thursday|friday|saturday|sunday))\\b", "It started two days ago."],
          ["Dis ce que tu as essayé", "\\bi (have |have already |already )?(tried|turned|changed|checked|took|opened|cleaned|restarted|switched|unplugged)\\b", "I've tried another socket."],
          ["Demande si elle peut le réparer", "\\b(can you|could you|would you|is it possible|do you think)\\b", "Can you repair it?"],
        ], "Hi Kira, my washing machine broke down two days ago. It makes a loud noise, and the door won't open. I have tried turning it off and on again, but it didn't help. My favourite jeans are inside! Do you think you can repair it? Thanks!", "Salut Kira, ma machine à laver est tombée en panne il y a deux jours. Elle fait beaucoup de bruit, et la porte ne veut pas s'ouvrir. J'ai essayé de l'éteindre et de la rallumer, mais ça n'a rien changé. Mon jean préféré est à l'intérieur ! Tu penses pouvoir la réparer ? Merci !"),
      }),
      lecon("garage-2", "Comment c'est fait", "It's made of metal", {
        n: [
          note("Quand on ne s'intéresse pas à <b>qui</b> fait l'action, on retourne la phrase : c'est le <b>passif</b>. Be + participe : <b>It's made in Japan</b> (c'est fabriqué au Japon). Comme sur une étiquette : personne ne demande le nom de l'ouvrier. The door <b>is locked</b> at night.", "These phones are made in Korea.", "Ces téléphones sont fabriqués en Corée.",
            t("This bag is ___ of leather.", "Ce sac est en cuir.", "made"),
            q("« Le café est servi à huit heures » se dit :", "Coffee is served at eight. | Coffee serves at eight. | Coffee is serving at eight.", "Be + participe : is served.")),
          note("Pour dire à quoi sert un objet : <b>It's used for + -ing</b> (ça sert à) ou <b>You use it to + verbe</b>. Le mot qui te sauve quand tu as oublié un nom : <b>It's a thing for…-ing</b>. Exemple : le tire-bouchon ? <b>It's a thing for opening wine!</b>", "It's used for cutting metal.", "Ça sert à couper le métal.",
            t("It's used for ___ screens. (clean)", "Ça sert à nettoyer les écrans.", "cleaning"),
            q("Tu as oublié le mot « lampe ». Tu dis :", "It's a thing for reading at night. | It's a thing to for read. | It's a thing who read.", "A thing for + -ing.")),
        ],
        mots: `made of | fait en, composé de | The bridge is made of stone. | Le pont est en pierre.
made in | fabriqué en | These knives are made in France. | Ces couteaux sont fabriqués en France.
used for | qui sert à | What's this button used for? | À quoi sert ce bouton ?
steel | acier | The door is made of steel. | La porte est en acier.
wood | bois | It isn't real wood. | Ce n'est pas du vrai bois.
rubber | caoutchouc | Tyres are made of rubber. | Les pneus sont en caoutchouc.
fabric | tissu | The fabric is very soft. | Le tissu est très doux.
stone | pierre | The house is made of white stone. | La maison est en pierre blanche.
waterproof | étanche, imperméable | Is your watch waterproof? | Ta montre est étanche ?
solid | solide | This table is solid. | Cette table est solide.
flexible cable | câble souple | You need a longer, flexible cable. | Il te faut un câble souple, plus long.
handmade | fait main | It's a handmade guitar. | C'est une guitare faite main.
factory | usine | The factory closed last year. | L'usine a fermé l'année dernière.
manufacture | fabriquer | They manufacture engines here. | Ils fabriquent des moteurs ici.
engine | moteur | The engine is too hot. | Le moteur est trop chaud.
handle of | manche de, poignée de | The handle of the pan is broken. | Le manche de la poêle est cassé.
lid | couvercle | Put the lid on the box. | Mets le couvercle sur la boîte.
upside down | à l'envers | You're holding it upside down. | Tu le tiens à l'envers.
inside out | à l'envers (vêtement) | Your jumper is inside out. | Ton pull est à l'envers.
thick | épais | The wall is very thick. | Le mur est très épais.
thin | fin, mince | This phone is thin and light. | Ce téléphone est fin et léger.
whatsit | machin, truc | Pass me the whatsit. | Passe-moi le machin.`,
        d: dial("Le truc pour le machin", 1.2, "A=kira,B=tom", `
A | Hi Tom, what are you looking for? | Salut Tom, qu'est-ce que tu cherches ?
B | I've forgotten the word. It's a thing for hitting nails. | J'ai oublié le mot. C'est un truc pour taper sur des clous.
A | A hammer. | Un marteau.
B | No, I've got one of those. It's made of metal, and it's used for finding the hole. | Non, ça j'en ai un. C'est en métal, et ça sert à trouver le trou.
A | Finding the hole? | Trouver le trou ?
B | Well, making the hole. | Enfin, faire le trou.
A | A drill! | Une perceuse !
B | That's it! And something for repairing walls when the hole is too big. | C'est ça ! Et quelque chose pour réparer les murs quand le trou est trop gros.
A | Tom, how big is the hole? | Tom, il est gros comment, le trou ?
B | I can see my neighbour. | Je vois mon voisin.`,
          `Que cherche Tom ? | Une perceuse | Un marteau | Des clous
Quel est le vrai problème ? | Il y a un énorme trou dans le mur | Son voisin est bruyant | Il a cassé la perceuse`),
        l: lect("Ne jetez plus !", "In Britain, millions of small machines are thrown away every year. Most of them are not really broken. A kettle is changed because the lid doesn't close. A lamp is left in the street because of a two-pound switch. In Harbourton, a repair café is organised on the first Saturday of the month. People bring their broken things, tea is served, and tools are shared. Last year, more than four hundred objects were saved, from a doll's house to a coffee machine from 1962. It still makes terrible coffee.", "En Grande-Bretagne, des millions de petites machines sont jetées chaque année. La plupart ne sont pas vraiment cassées. On change une bouilloire parce que le couvercle ne ferme pas. On abandonne une lampe dans la rue à cause d'un interrupteur à deux livres. À Harbourton, un café-réparation est organisé le premier samedi du mois. Les gens apportent leurs objets cassés, on sert du thé et on partage les outils. L'an dernier, plus de quatre cents objets ont été sauvés, d'une maison de poupée à une machine à café de 1962. Elle fait toujours un café horrible.",
          `Que se passe-t-il le premier samedi du mois ? | On répare des objets ensemble | On vend de vieux objets | On jette les vieilles machines
La plupart des machines jetées sont… | presque en bon état | trop vieilles | dangereuses`),
      }),
      lecon("garage-3", "Que s'est-il passé ?", "It was dropped", {
        n: [
          note("Le passif marche aussi au passé : <b>was / were + participe</b>. <b>My bike was stolen</b> (on m'a volé mon vélo). C'est la façon anglaise de dire notre « on » quand on ne sait pas qui : the window <b>was broken</b> = on a cassé la fenêtre. Très pratique quand le coupable, c'est toi : « The phone was dropped »… sans dire par qui !", "The screen was broken in the move.", "L'écran a été cassé pendant le déménagement.",
            t("My bike ___ stolen last night.", "On m'a volé mon vélo hier soir.", "was"),
            q("« On a réparé les portes hier » se dit :", "The doors were repaired yesterday. | The doors was repaired yesterday. | The doors repaired yesterday.", "Plusieurs portes : were.")),
          note("Pour dire quand même qui l'a fait, on ajoute <b>by</b> : It was built <b>by my grandfather</b>. Et pour poser la question : <b>When was it built?</b> <b>Who was it made by?</b> Attention aux participes irréguliers : break → broken, steal → stolen, build → built.", "This table was built by my grandfather.", "Cette table a été construite par mon grand-père.",
            o("Il a été réparé par Kira.", "It was repaired by Kira.", "from"),
            e("Quand est-ce que ça a été fabriqué ?", "When was it made | when was it built", "When was…")),
        ],
        mots: `crack | fissure, fêler | There's a crack in the screen. | Il y a une fissure sur l'écran.
scratch | rayure, rayer | It's only a small scratch. | Ce n'est qu'une petite rayure.
dent | bosse, creux (sur du métal) | There's a dent in the door. | Il y a une bosse sur la portière.
damage | dégâts, abîmer | The water did a lot of damage. | L'eau a fait beaucoup de dégâts.
burn out | griller | The motor will burn out. | Le moteur va griller.
built | construit | The port was built in 1820. | Le port a été construit en 1820.
stolen | volé | My laptop was stolen on the train. | On m'a volé mon ordinateur dans le train.
drop by | passer (chez quelqu'un) | Drop by after work. | Passe après le travail.
by accident | sans faire exprès | I deleted it by accident. | Je l'ai supprimé sans faire exprès.
on purpose | exprès | You did it on purpose! | Tu l'as fait exprès !
admit | avouer, admettre | I admit it, I dropped it. | Je l'avoue, je l'ai fait tomber.
deny | nier | Why deny it? | Pourquoi le nier ?
trip over | trébucher sur | Don't trip over the cable. | Ne trébuche pas sur le câble.
knock over | renverser | Cats love to knock over glasses. | Les chats adorent renverser les verres.
flood | inondation, inonder | There was a flood in the kitchen. | Il y a eu une inondation dans la cuisine.
rust | rouille | There's rust on the bike. | Il y a de la rouille sur le vélo.
rot | pourrir | Wood can rot in the rain. | Le bois peut pourrir sous la pluie.
melt | fondre | Plastic can melt in the sun. | Le plastique peut fondre au soleil.
explode | exploser | Will it explode? | Ça va exploser ?
smash | fracasser | Don't smash the window! | Ne fracasse pas la vitre !
fall apart | tomber en morceaux | These boots fall apart in the snow. | Ces bottes tombent en morceaux dans la neige.
somehow | on ne sait comment | Somehow, it still works. | On ne sait comment, ça marche encore.`,
        d: dial("Personne n'a rien fait", 1.2, "A=kira,B=lucy", `
A | So, this tablet was dropped. | Donc, cette tablette est tombée.
B | I didn't say that. I said it was found on the floor. | Je n'ai pas dit ça. J'ai dit qu'elle a été trouvée par terre.
A | Found by who? | Trouvée par qui ?
B | By me. After the noise. | Par moi. Après le bruit.
A | I see. And there's jam inside. | Je vois. Et il y a de la confiture à l'intérieur.
B | It was put there by my son. | C'est mon fils qui l'y a mise.
A | On purpose? | Exprès ?
B | He told me it was hungry. | Il m'a dit qu'elle avait faim.`,
          `Qui a trouvé la tablette par terre ? | Lucy | Son fils | Kira
Pourquoi y a-t-il de la confiture dedans ? | L'enfant pensait qu'elle avait faim | Lucy a renversé son petit-déjeuner | On l'a posée sur une tartine`),
        l: lect("Le phare de Harbourton", "The Harbourton lighthouse was built in 1794. The stones were carried by boat, and three of them are still at the bottom of the sea. In 1901, the lamp was broken by a bird. For two nights, the light was replaced by forty candles, and no ship was lost. In 1968, the lighthouse keeper was replaced by a machine. The machine broke down on its first evening. The keeper was called back, and he stayed for eleven more years. The machine was given to a museum, where it is cleaned every Monday.", "Le phare de Harbourton a été construit en 1794. Les pierres ont été transportées par bateau, et trois d'entre elles sont toujours au fond de la mer. En 1901, la lampe a été cassée par un oiseau. Pendant deux nuits, la lumière a été remplacée par quarante bougies, et aucun navire n'a été perdu. En 1968, le gardien du phare a été remplacé par une machine. La machine est tombée en panne dès le premier soir. On a rappelé le gardien, et il est resté onze ans de plus. La machine a été donnée à un musée, où on la nettoie tous les lundis.",
          `Qu'est-ce qui a cassé la lampe en 1901 ? | Un oiseau | Une tempête | Un bateau
Pourquoi le gardien est-il revenu ? | La machine est tombée en panne | Il s'ennuyait | Le musée l'a appelé`),
      }),
      lecon("garage-4", "Faire réparer", "get it fixed", {
        n: [
          note("Quand tu ne fais pas toi-même le travail, mais que tu le <b>fais faire</b> : <b>have / get + objet + participe</b>. <b>I had my car repaired</b> = j'ai fait réparer ma voiture. <b>I repaired my car</b> = je l'ai réparée moi-même. L'ordre compte : la chose vient <b>avant</b> le participe. Exemple de tous les jours : I <b>get my hair cut</b> (je me fais couper les cheveux).", "I need to get my phone fixed.", "Il faut que je fasse réparer mon téléphone.",
            q("« Je fais nettoyer mon costume » se dit :", "I'm having my suit cleaned. | I'm cleaning my suit. | I make clean my suit.", "Have + la chose + participe."),
            t("I had my hair ___ yesterday. (cut)", "Je me suis fait couper les cheveux hier.", "cut")),
          note("Pour demander le prix et la durée : <b>How much will it cost?</b> et <b>How long will it take?</b> La réponse avec <b>take</b> : <b>It takes two days</b> (ça prend deux jours), <b>It took me an hour</b> (ça m'a pris une heure).", "How long will it take to repair?", "Combien de temps faudra-t-il pour réparer ?",
            o("Combien de temps ça va prendre ?", "How long will it take?", "does"),
            t("It ___ me three hours. (take, passé)", "Ça m'a pris trois heures.", "took")),
        ],
        mots: `get fixed | faire réparer, être réparé | When will the lift get fixed? | Quand est-ce que l'ascenseur sera réparé ?
have it repaired | le faire réparer | You should have it repaired. | Tu devrais le faire réparer.
haircut | coupe de cheveux | I need a haircut. | J'ai besoin d'une coupe de cheveux.
hairdresser | coiffeur, coiffeuse | The hairdresser talks a lot. | La coiffeuse parle beaucoup.
mechanic | mécanicien | My mechanic is honest. | Mon mécanicien est honnête.
plumber | plombier | The plumber can't come today. | Le plombier ne peut pas venir aujourd'hui.
electrician | électricien | Call an electrician, don't touch it. | Appelle un électricien, n'y touche pas.
dry cleaner's | pressing | My suit is at the dry cleaner's. | Mon costume est au pressing.
suit yourself | comme tu veux | Suit yourself, but it's a mistake. | Comme tu veux, mais c'est une erreur.
worth it | qui vaut le coup | It isn't worth it, buy a new one. | Ça ne vaut pas le coup, achètes-en un neuf.
brand new | tout neuf | It looks brand new! | On dirait qu'il est tout neuf !
second-hand | d'occasion | I bought it second-hand. | Je l'ai acheté d'occasion.
as good as new | comme neuf | Your bike is as good as new. | Ton vélo est comme neuf.
rip off | arnaquer | They rip off the tourists. | Ils arnaquent les touristes.
fair | juste, honnête | It's a fair price. | C'est un prix honnête.
negotiate | négocier | You can negotiate the price. | On peut négocier le prix.
bargain | bonne affaire | Ten pounds? What a bargain! | Dix livres ? Quelle affaire !
labour | main-d'œuvre | The part is cheap, the labour isn't. | La pièce n'est pas chère, la main-d'œuvre si.
hourly rate | tarif horaire | What's your hourly rate? | Quel est votre tarif horaire ?
in total | au total | It's ninety pounds in total. | Ça fait quatre-vingt-dix livres au total.
temporary | provisoire | It's only a temporary repair. | C'est juste une réparation provisoire.
last long | durer longtemps | It won't last long. | Ça ne durera pas longtemps.`,
        d: dial("Est-ce que ça vaut le coup ?", 1.25, "A=kira,B=jack", `
A | Your van needs new brakes, Jack. | Il faut de nouveaux freins à ta camionnette, Jack.
B | How much will it cost to have them changed? | Combien ça va coûter de les faire changer ?
A | About three hundred pounds, parts and labour. | Environ trois cents livres, pièces et main-d'œuvre.
B | Three hundred? The van only cost two hundred! | Trois cents ? La camionnette n'en a coûté que deux cents !
A | Was it second-hand? | Elle était d'occasion ?
B | More like tenth-hand. Is it worth it? | Plutôt de dixième main. Ça vaut le coup ?
A | Do you like stopping? | Tu aimes t'arrêter ?
B | Fair point. How long will it take? | Bien vu. Combien de temps ça va prendre ?
A | Two days. And while it's here, shall I get the bees removed? | Deux jours. Et pendant qu'elle est là, je fais enlever les abeilles ?`,
          `Pourquoi Jack hésite-t-il ? | La réparation coûte plus que la camionnette | Il est pressé | Il veut la réparer lui-même
Qu'y a-t-il d'autre dans la camionnette ? | Des abeilles | De la rouille | Des outils`),
        l: lect("Trois avis sur l'atelier", "Five stars: I had my laptop repaired here in one afternoon. The price was fair, and Kira explained everything. She even found a photo I'd lost! Four stars: I came to get my bike fixed. It's as good as new. I took one star off because the dog in the workshop ate my sandwich. One star: I wanted to have my watch repaired. Kira told me it wasn't broken. I just needed to turn the little wheel. She didn't charge me, but I felt very stupid.", "Cinq étoiles : j'ai fait réparer mon ordinateur portable ici en un après-midi. Le prix était honnête, et Kira a tout expliqué. Elle a même retrouvé une photo que j'avais perdue ! Quatre étoiles : je suis venu faire réparer mon vélo. Il est comme neuf. J'ai retiré une étoile parce que le chien de l'atelier a mangé mon sandwich. Une étoile : je voulais faire réparer ma montre. Kira m'a dit qu'elle n'était pas cassée. Il fallait juste tourner la petite molette. Elle ne m'a rien fait payer, mais je me suis senti très bête.",
          `Pourquoi le deuxième client enlève-t-il une étoile ? | Le chien a mangé son sandwich | Le vélo n'est pas bien réparé | C'était trop cher
Quel était le problème de la montre ? | Elle n'avait aucun problème | La pile était morte | Le verre était cassé`),
      }),
      lecon("garage-5", "Le réseau est tombé", "the Wi-Fi must be down", {
        n: [
          note("Pour comparer à égalité : <b>as … as</b> (aussi… que) : My phone is <b>as slow as</b> yours. En négatif, <b>not as … as</b> = « moins… que », et c'est la forme préférée des Anglais : The cable is<b>n't as fast as</b> the fibre. Plus doux que « slower », et plus facile à dire.", "Wi-Fi isn't as fast as a cable.", "Le wifi n'est pas aussi rapide qu'un câble.",
            t("This router isn't as good ___ the old one.", "Cette box n'est pas aussi bonne que l'ancienne.", "as"),
            q("« Il est aussi grand que moi » se dit :", "He's as tall as me. | He's so tall than me. | He's as taller as me.", "As + adjectif tout simple + as.")),
          note("Pour renforcer une comparaison, on ajoute <b>much</b> ou <b>a lot</b> devant : <b>much faster</b> (beaucoup plus rapide). Jamais « very faster » ! Et pour « de plus en plus » : on répète, <b>slower and slower</b>, <b>more and more expensive</b>.", "It's getting slower and slower.", "Ça devient de plus en plus lent.",
            q("« Beaucoup plus rapide » se dit :", "much faster | very faster | more faster", "Much ou a lot + comparatif."),
            t("The files are getting bigger and ___.", "Les fichiers deviennent de plus en plus gros.", "bigger")),
        ],
        mots: `internet connection | connexion internet | My internet connection is terrible. | Ma connexion internet est horrible.
connect to | se connecter à | I can't connect to the network. | Je n'arrive pas à me connecter au réseau.
disconnected | déconnecté | You've been disconnected. | Vous avez été déconnecté.
server | serveur | The server is in the basement. | Le serveur est au sous-sol.
basement | sous-sol | It's dark in the basement. | Il fait sombre au sous-sol.
speed test | test de débit | Run a speed test first. | Fais d'abord un test de débit.
download | télécharger | It takes hours to download. | Ça prend des heures à télécharger.
upload | mettre en ligne | Did you upload the photos? | Tu as mis les photos en ligne ?
fibre | fibre | We don't have fibre in the village. | On n'a pas la fibre au village.
wireless | sans fil | I prefer a wireless mouse. | Je préfère une souris sans fil.
range | portée, gamme | The garden is out of range. | Le jardin est hors de portée.
weaker | plus faible | The signal is weaker upstairs. | Le signal est plus faible à l'étage.
strength | force | Check the strength of the signal. | Vérifie la force du signal.
interfere | interférer, se mêler de | Microwaves can interfere with the Wi-Fi. | Les micro-ondes peuvent perturber le wifi.
microwave | micro-ondes | The microwave is on. | Le micro-ondes est allumé.
smart tv | télé connectée | The smart TV needs an update. | La télé connectée a besoin d'une mise à jour.
firewall | pare-feu | The firewall blocks this website. | Le pare-feu bloque ce site.
virus | virus | It isn't a virus, relax. | Ce n'est pas un virus, détends-toi.
hacker | pirate informatique | A hacker wouldn't want your recipes. | Un pirate ne voudrait pas de tes recettes.
reset | réinitialiser | Reset the router with a pin. | Réinitialise la box avec une épingle.
configure | configurer | It's hard to configure. | C'est difficile à configurer.
once and for all | une bonne fois pour toutes | Let's fix it once and for all. | Réparons ça une bonne fois pour toutes.`,
        d: dial("Seulement à midi", 1.25, "A=kira,B=priya", `
A | When does the connection drop? | La connexion saute à quel moment ?
B | Every day at noon. It gets slower and slower, and then nothing. | Tous les jours à midi. Elle devient de plus en plus lente, et puis plus rien.
A | Every day at the same time? That's not as strange as it sounds. | Tous les jours à la même heure ? Ce n'est pas aussi étrange que ça en a l'air.
B | Is it a hacker? | C'est un pirate ?
A | It must be something in the building. Where's your router? | Ça doit être quelque chose dans le bâtiment. Où est ta box ?
B | In the kitchen, on the microwave. | Dans la cuisine, sur le micro-ondes.
A | And what happens in the kitchen at noon? | Et que se passe-t-il dans la cuisine à midi ?
B | Oh no. It's my soup. | Oh non. C'est ma soupe.`,
          `Qu'est-ce qui coupe la connexion ? | Le micro-ondes | Un pirate | Le voisin
Où est la box de Priya ? | Sur le micro-ondes | Au sous-sol | Dans le salon`),
        r: redac("Expliquer à un débutant", 40, "Ton oncle n'a plus de wifi. Écris-lui un message simple : rassure-le, explique la cause probable (must, might), donne-lui trois étapes dans l'ordre, et compare avec avant (faster, better, as good as).", [
          ["Rassure-le", "\\b(do not worry|do not panic|it is easy|no problem|relax|not serious|it is ok)\\b", "Don't worry, it's easy."],
          ["Explique la cause probable", "\\b(must|might|may|could|probably) (be|have)?\\b", "It must be the router."],
          ["Donne des étapes dans l'ordre", "\\bfirst\\b.*\\b(then|next|after that|finally)\\b", "First, unplug the router. Then…"],
          ["Fais une comparaison", "\\b(\\w+er than|faster|better|stronger|slower|quicker|as \\w+ as|more \\w+ than)\\b", "It will be faster than before."],
        ], "Hi Uncle Pete, don't worry, it isn't serious. It must be your router. First, unplug it and count to twenty. Then plug it in again and wait for the green light. Finally, move it away from the television. The signal will be much stronger than before. Call me if it doesn't work!", "Salut tonton Pete, ne t'inquiète pas, ce n'est pas grave. Ça doit être ta box. D'abord, débranche-la et compte jusqu'à vingt. Ensuite, rebranche-la et attends le voyant vert. Enfin, éloigne-la de la télévision. Le signal sera beaucoup plus fort qu'avant. Appelle-moi si ça ne marche pas !"),
      }),
      lecon("garage-6", "Les données perdues", "had I saved it?", {
        n: [
          note("Quand tu racontes au passé et que tu recules encore d'un pas : <b>had + participe</b>. The computer crashed. I <b>hadn't saved</b> my work. = l'ordi a planté. Je <b>n'avais pas</b> enregistré. C'est exactement notre « avais / avait + participe ». Had pour tout le monde !", "When I arrived, the shop had closed.", "Quand je suis arrivé, le magasin avait fermé.",
            t("She was sad because she ___ lost her photos.", "Elle était triste parce qu'elle avait perdu ses photos.", "had"),
            q("Le train était déjà parti quand je suis arrivé :", "The train had left when I arrived. | The train has left when I arrived. | The train left when I had arrive.", "L'action la plus ancienne prend had.")),
          note("<b>Too</b> = trop, <b>enough</b> = assez. Too se met devant : <b>too late</b>. Enough se met derrière l'adjectif, mais devant le nom : <b>big enough</b>, <b>enough space</b>. Puis <b>to</b> + verbe : It's <b>too small to</b> hold everything.", "The disk isn't big enough to hold everything.", "Le disque n'est pas assez grand pour tout contenir.",
            q("« Pas assez rapide » se dit :", "not fast enough | not enough fast | too not fast", "Enough va derrière l'adjectif."),
            o("Il est trop tard pour l'appeler.", "It's too late to call him.", "enough")),
        ],
        mots: `data | données | All my data is on this disk. | Toutes mes données sont sur ce disque.
hard drive | disque dur | The hard drive makes a clicking noise. | Le disque dur fait un bruit de clic.
memory stick | clé USB | I've found a memory stick. | J'ai trouvé une clé USB.
cloud storage | stockage en ligne | Cloud storage isn't free. | Le stockage en ligne n'est pas gratuit.
space | espace, place | There isn't enough space left. | Il ne reste pas assez de place.
retrieve | récupérer | Can you retrieve my photos? | Vous pouvez récupérer mes photos ?
restore | restaurer | We can restore everything. | On peut tout restaurer.
erase | effacer | Don't erase that disk! | N'efface pas ce disque !
by mistake | par erreur | I sent it to my boss by mistake. | Je l'ai envoyé à mon chef par erreur.
regret | regretter | I regret that decision. | Je regrette cette décision.
panic | paniquer | First rule: don't panic. | Première règle : ne pas paniquer.
relief | soulagement | What a relief! | Quel soulagement !
wedding photos | photos de mariage | Our wedding photos were on it. | Nos photos de mariage étaient dessus.
folder name | nom du dossier | What was the folder name? | Quel était le nom du dossier ?
duplicate | doublon, copie | It's just a duplicate. | C'est juste un doublon.
encrypted | chiffré, crypté | The disk is encrypted. | Le disque est chiffré.
access | accès, accéder à | You don't have access to it. | Tu n'y as pas accès.
previous | précédent | Go back to the previous version. | Reviens à la version précédente.
version | version | This is the latest version. | C'est la dernière version.
gone | disparu, parti | All my music is gone! | Toute ma musique a disparu !
at once | tout de suite, d'un coup | Switch it off at once. | Éteins-le tout de suite.
lesson learned | ça servira de leçon | Lesson learned: always make two copies. | Ça servira de leçon : toujours faire deux copies.`,
        d: dial("Le roman de Tom", 1.25, "A=tom,B=kira", `
A | It's gone. All of it. Three years of work. | Tout a disparu. Tout. Trois ans de travail.
B | Calm down. What had you done before it crashed? | Calme-toi. Qu'est-ce que tu avais fait avant que ça plante ?
A | I'd just finished my novel. I'd written the last sentence! | Je venais de finir mon roman. J'avais écrit la dernière phrase !
B | And you hadn't made a backup? | Et tu n'avais pas fait de sauvegarde ?
A | I'd thought about it. | J'y avais pensé.
B | Give me the hard drive. It might not be too late. | Donne-moi le disque dur. Il n'est peut-être pas trop tard.
A | Really? | Vraiment ?
B | Yes, look. Here it is. "Novel, final, final two, really final." | Oui, regarde. Le voilà. « Roman, final, final deux, vraiment final. »
A | Kira, I'll name the hero after you! | Kira, je donnerai ton nom à l'héroïne !`,
          `Qu'avait écrit Tom ? | Un roman | Un rapport | Une chanson
Kira peut-elle récupérer le fichier ? | Oui, elle l'a retrouvé | Non, c'est trop tard | Il faut attendre demain`),
        l: lect("La règle 3-2-1", "Every technician knows the same sad story. Someone arrives, very pale, with a dead computer. Their photos were on it. All of them. They had always wanted to make a copy, but they hadn't had enough time. That's why we repeat the three-two-one rule. Keep three copies of your files. Put them on two different kinds of storage. And keep one of them in another place, because a flood or a thief doesn't choose. It takes ten minutes a month. That's not too much to save ten years of memories.", "Tous les techniciens connaissent la même histoire triste. Quelqu'un arrive, très pâle, avec un ordinateur mort. Ses photos étaient dessus. Toutes. Il avait toujours voulu faire une copie, mais il n'avait pas eu assez de temps. C'est pour ça que nous répétons la règle trois-deux-un. Gardez trois copies de vos fichiers. Mettez-les sur deux sortes de supports différents. Et gardez-en une dans un autre endroit, parce qu'une inondation ou un voleur ne choisit pas. Ça prend dix minutes par mois. Ce n'est pas trop pour sauver dix ans de souvenirs.",
          `Que veut dire le « 2 » de la règle ? | Deux sortes de supports | Deux copies | Deux fois par mois
Pourquoi garder une copie ailleurs ? | En cas d'inondation ou de vol | Pour la montrer à un ami | Parce que c'est moins cher`),
      }),
      lecon("garage-7", "Le mode d'emploi", "make sure it's switched off", {
        n: [
          note("Un mode d'emploi donne des ordres simples : le verbe tout nu, <b>Press</b>, <b>Remove</b>, et <b>Don't</b> / <b>Never</b> pour interdire. Pour vérifier un état : <b>Make sure (that) + phrase</b> : Make sure it<b>'s</b> unplugged. Pas de futur ni de subjonctif compliqué comme « assurez-vous qu'il <i>soit</i> débranché » : le présent, c'est tout.", "Make sure the power is off before you start.", "Vérifiez que le courant est coupé avant de commencer.",
            q("« Vérifie que la porte est fermée » se dit :", "Make sure the door is closed. | Make sure the door to be closed. | Do sure the door is closed.", "Make sure + phrase au présent."),
            t("___ touch the red wire.", "Ne touchez jamais le fil rouge.", "Never")),
          note("Pour dire « comment faire » : <b>how to + verbe</b>. <b>I don't know how to open it</b> (je ne sais pas comment l'ouvrir). Pareil avec <b>what to do</b>, <b>where to go</b>, <b>when to stop</b>. Un petit mot + to, et tu évites une phrase entière.", "Can you show me how to use it?", "Tu peux me montrer comment l'utiliser ?",
            o("Je ne sais pas quoi faire.", "I don't know what to do.", "how"),
            t("Show me ___ to open it.", "Montre-moi comment l'ouvrir.", "how")),
        ],
        mots: `instructions | mode d'emploi, instructions | Nobody reads the instructions. | Personne ne lit le mode d'emploi.
manual | manuel | The manual is in twelve languages. | Le manuel est en douze langues.
remove | enlever, retirer | Remove the battery first. | Retirez d'abord la batterie.
insert | insérer | Insert the card here. | Insérez la carte ici.
press and hold | maintenir appuyé | Press and hold the button. | Maintenez le bouton appuyé.
release | relâcher | Release it after five seconds. | Relâchez-le après cinq secondes.
tighten | serrer | Don't tighten the screws yet. | Ne serrez pas encore les vis.
loosen | desserrer | Loosen this one a little. | Desserre un peu celle-ci.
clockwise | dans le sens des aiguilles d'une montre | Turn it clockwise. | Tournez-le dans le sens des aiguilles d'une montre.
wire | fil électrique | Which wire is live? | Quel fil est sous tension ?
warning | avertissement | Read the warning on the box. | Lis l'avertissement sur la boîte.
electric shock | décharge électrique | You could get an electric shock. | Tu pourrais prendre une décharge électrique.
gently | doucement | Push it gently. | Poussez-le doucement.
firmly | fermement | Hold it firmly. | Tenez-le fermement.
properly | correctement, comme il faut | Close it properly. | Ferme-le correctement.
facing up | tourné vers le haut | Put the card in, facing up. | Mets la carte, face vers le haut.
diagram | schéma | Look at the diagram on page two. | Regardez le schéma page deux.
assemble | assembler | It takes an hour to assemble. | Il faut une heure pour l'assembler.
layer | couche | Remove the first layer. | Retirez la première couche.
edge | bord | Lift the edge of the screen. | Soulevez le bord de l'écran.
damp | humide | Use a damp cloth. | Utilisez un chiffon humide.
cloth | chiffon | Clean it with a soft cloth. | Nettoyez-le avec un chiffon doux.`,
        d: dial("Une étagère en kit", 1.25, "A=meghane,B=kira", `
A | Kira, do you know how to read this diagram? | Kira, tu sais lire ce schéma ?
B | Easy. Make sure the long part is facing up. | Facile. Vérifie que la longue pièce est tournée vers le haut.
A | Which one's the long part? | C'est laquelle, la longue pièce ?
B | The one you're standing on. | Celle sur laquelle tu marches.
A | Oh. And what do I do with this? | Oh. Et je fais quoi avec ça ?
B | Insert it gently, then turn it clockwise. Gently! | Insère-la doucement, puis tourne dans le sens des aiguilles d'une montre. Doucement !
A | It's finished! It's a beautiful shelf. | C'est fini ! C'est une belle étagère.
B | Méghane, the picture on the box is a chair. | Méghane, sur la boîte, c'est une chaise.`,
          `Qu'est-ce que Méghane devait monter ? | Une chaise | Une étagère | Un lit
Sur quoi marche-t-elle ? | Sur une des pièces | Sur la boîte | Sur le schéma`),
        r: redac("Écrire un mode d'emploi", 40, "Explique à quelqu'un comment utiliser un appareil de ton choix (une machine à café, une imprimante, une box…). Donne au moins trois étapes dans l'ordre, un avertissement, et une chose à vérifier avec « make sure ».", [
          ["Commence par la première étape", "\\bfirst\\b", "First, open the lid."],
          ["Continue avec au moins deux étapes", "\\b(then|next|after that|secondly|now)\\b.*\\b(then|next|after that|finally|when|wait|press|turn|close)\\b", "Then press the button. Finally, wait."],
          ["Mets une chose à vérifier", "\\bmake sure\\b", "Make sure there's enough water."],
          ["Donne un avertissement", "\\b(do not|never|be careful|must not)\\b", "Never open it when it's hot."],
        ], "How to use the coffee machine. First, make sure there is enough water in it. Then put the coffee in the top part and close the lid properly. Next, press and hold the green button for two seconds. Finally, wait for one minute. Be careful: the cup is very hot. Never ask for a coffee before Méghane.", "Comment utiliser la machine à café. D'abord, vérifiez qu'il y a assez d'eau dedans. Puis mettez le café dans la partie du haut et fermez bien le couvercle. Ensuite, maintenez le bouton vert appuyé pendant deux secondes. Enfin, attendez une minute. Attention : la tasse est très chaude. Ne demandez jamais un café avant Méghane."),
      }),
      lecon("garage-8", "Réparer ou racheter ?", "It should last for years", {
        n: [
          note("<b>Should</b> ne sert pas qu'aux conseils. Il veut aussi dire « <b>normalement, ça devrait</b> » : <b>It should work now</b> (ça devrait marcher maintenant). C'est le mot préféré des techniciens : ça promet… sans vraiment promettre.", "It should last for another five years.", "Ça devrait tenir encore cinq ans.",
            t("The part ___ arrive tomorrow.", "La pièce devrait arriver demain.", "should"),
            q("« It should be ready » veut dire :", "Ça devrait être prêt. | Il faut que ce soit prêt. | C'était prêt.", "Ici, should = probablement.")),
          note("Pour donner deux options : <b>either … or</b> (soit… soit). Pour en refuser deux : <b>neither … nor</b> (ni… ni). Et pour en vouloir deux : <b>both … and</b>. Exemple au café : <b>either tea or coffee</b>, mais pas les deux.", "You can either repair it or buy a new one.", "Tu peux soit le réparer, soit en acheter un neuf.",
            t("We can ___ repair it or replace it.", "On peut soit le réparer, soit le remplacer.", "either"),
            q("« Ni cher ni compliqué » :", "neither expensive nor complicated | either expensive or complicated | both expensive and complicated", "Ni… ni = neither… nor.")),
        ],
        mots: `last for | durer (un certain temps) | This battery should last for ten hours. | Cette batterie devrait durer dix heures.
environment | environnement | It's better for the environment. | C'est mieux pour l'environnement.
recycle | recycler | We recycle glass and paper. | On recycle le verre et le papier.
throw away | jeter | Don't throw away that lamp. | Ne jette pas cette lampe.
get rid of | se débarrasser de | I want to get rid of this sofa. | Je veux me débarrasser de ce canapé.
latest | tout dernier, le plus récent | She has the latest model. | Elle a le tout dernier modèle.
out of date | dépassé, périmé | My computer is out of date. | Mon ordinateur est dépassé.
feature | fonction, caractéristique | It has one useful feature. | Il a une fonction utile.
performance | performance | The performance is excellent. | Les performances sont excellentes.
storage | stockage, rangement | It hasn't got enough storage. | Il n'a pas assez de stockage.
energy bill | facture d'énergie | My energy bill is huge. | Ma facture d'énergie est énorme.
efficient | efficace, économe | It's a very efficient machine. | C'est une machine très efficace.
powerful | puissant | It's small but powerful. | C'est petit mais puissant.
upgrade | améliorer, passer à mieux | You could upgrade the memory. | Tu pourrais améliorer la mémoire.
compatible | compatible | They aren't compatible. | Ils ne sont pas compatibles.
nor | ni | He's neither rich nor famous. | Il n'est ni riche ni célèbre.
depend on | dépendre de | Prices depend on the size. | Les prix dépendent de la taille.
in the long run | à long terme | It's cheaper in the long run. | C'est moins cher à long terme.
make sense | être logique, avoir du sens | That doesn't make sense. | Ça n'a pas de sens.
make up your mind | te décider | Make up your mind, please! | Décide-toi, s'il te plaît !
rather | plutôt | I'd rather repair it. | Je préférerais le réparer.
sustainable | durable, écologique | It's a more sustainable choice. | C'est un choix plus durable.`,
        d: dial("Le vieil ordinateur", 1.25, "A=kira,B=emilie", `
A | OK, your laptop is eleven years old. You can either upgrade it or buy a new one. | Bon, ton portable a onze ans. Tu peux soit l'améliorer, soit en acheter un neuf.
B | What would you do? | Tu ferais quoi, toi ?
A | It depends. What do you use it for? | Ça dépend. Tu t'en sers pour quoi ?
B | Recipes and films. Neither work nor games. | Des recettes et des films. Ni travail ni jeux.
A | Then don't throw it away. With more memory, it should last for another three years. | Alors ne le jette pas. Avec plus de mémoire, il devrait tenir encore trois ans.
B | And it's better for the environment! | Et c'est mieux pour l'environnement !
A | Exactly. But the keyboard's sticky. What happened? | Exactement. Mais le clavier colle. Que s'est-il passé ?
B | Caramel. It was a very good recipe. | Du caramel. C'était une très bonne recette.`,
          `Que conseille Kira ? | Garder l'ordinateur et l'améliorer | En acheter un neuf | Le jeter
Pourquoi le clavier colle-t-il ? | À cause du caramel | À cause du café | Il est trop vieux`),
        l: lect("Le droit à la réparation", "Twenty years ago, you could change the battery of your phone in ten seconds. Today, you need special tools, a lot of patience and maybe a prayer. Many people think that companies do it on purpose: if a phone is hard to repair, you'll buy the latest one. But things are changing. In several countries, new laws say that spare parts must be available for years. Some brands now sell phones that you can take apart with one screwdriver. They're neither the thinnest nor the cheapest. But when something breaks, you fix it on your kitchen table, and that feels great.", "Il y a vingt ans, on pouvait changer la batterie de son téléphone en dix secondes. Aujourd'hui, il faut des outils spéciaux, beaucoup de patience et peut-être une prière. Beaucoup de gens pensent que les entreprises le font exprès : si un téléphone est difficile à réparer, vous achèterez le dernier modèle. Mais les choses changent. Dans plusieurs pays, de nouvelles lois disent que les pièces de rechange doivent être disponibles pendant des années. Certaines marques vendent maintenant des téléphones qu'on peut démonter avec un seul tournevis. Ils ne sont ni les plus fins ni les moins chers. Mais quand quelque chose casse, on le répare sur la table de la cuisine, et ça fait un bien fou.",
          `Que disent les nouvelles lois ? | Les pièces doivent rester disponibles | Les téléphones doivent être moins chers | Il est interdit de réparer soi-même
Quel est l'avantage des téléphones démontables ? | On peut les réparer chez soi | Ils sont plus fins | Ils sont moins chers`),
      }),
    ],
    mission: {
      titre: "Mission : à l'atelier", lieu: "L'atelier de Kira, sur le port", role: "la réparatrice",
      lignes: [
        dit("Come in, come in! Don't trip over the cables. What have you brought me?", "Entre, entre ! Ne trébuche pas sur les câbles. Qu'est-ce que tu m'apportes ?"),
        choix(["My laptop. It broke down this morning.", "Poor thing. The laptop, I mean. What happened to it?", "Le pauvre. L'ordinateur, je veux dire. Qu'est-ce qui lui est arrivé ?"],
          ["!My laptop. It is in panne.", "In what?", "Tomber en panne : break down. It has broken down."],
          ["My laptop. It won't switch on.", "Stubborn, like its owner! What happened to it?", "Têtu, comme son propriétaire ! Qu'est-ce qui lui est arrivé ?"]),
        libre("Raconte l'accident, sans dire qui (It was dropped, It was knocked over…)", "\\b(was|were|has been|have been|got) (\\w+ )?(dropped|knocked|broken|stolen|left|damaged|thrown|kicked|hit|found|put|scratched|cracked|burnt|burned|melted|flooded|smashed)\\b", "It was knocked over by my cat.", "By the cat. Of course. It's always the cat, isn't it? Had you saved your work?", "Par le chat. Bien sûr. C'est toujours le chat, hein ? Tu avais enregistré ton travail ?"),
        choix(["No, I hadn't. All my photos are on it!", "Don't panic. Let me take it apart… Oh. There's a sock in here.", "Pas de panique. Je le démonte… Oh. Il y a une chaussette là-dedans."],
          ["!No, I haven't save it.", "Close! We're one step further back.", "Avant l'accident : had + participe → I hadn't saved it."],
          ["Yes, I'd made a backup last week.", "I'm so proud of you! Let me take it apart… Oh. There's a sock in here.", "Je suis tellement fière de toi ! Je le démonte… Oh. Il y a une chaussette là-dedans."]),
        dit("Well, the good news: your data is safe. The bad news: the screen is cracked.", "Bon, la bonne nouvelle : tes données sont sauvées. La mauvaise : l'écran est fissuré."),
        libre("Demande combien ça va coûter, ou combien de temps ça va prendre", "\\bhow (much|long)\\b.*\\b(cost|take|be|is)\\b|\\bhow (much|long) (will|would|does|is)", "How much will it cost to have it repaired?", "Eighty pounds, parts and labour. You can either repair it or buy a new one.", "Quatre-vingts livres, pièces et main-d'œuvre. Tu peux soit le réparer, soit en acheter un neuf."),
        choix(["Is it worth it? It's six years old.", "Honestly, yes. It should last for another five years.", "Franchement, oui. Il devrait tenir encore cinq ans."],
          ["!Is it the pain?", "I hope it doesn't hurt!", "Valoir le coup : Is it worth it?"],
          ["I'd rather repair it. It's better for the environment.", "That's the spirit! And it should last for another five years.", "Voilà l'esprit ! Et il devrait tenir encore cinq ans."]),
        choix(["Great. How long will it take?", "Two days. Unless the cat comes back.", "Deux jours. Sauf si le chat revient."],
          ["!How long time it takes?", "I understand, but let's fix that too.", "La question complète : How long will it take?"]),
        dit("Here's my card. And please keep the sock. I don't want to know.", "Voici ma carte. Et reprends la chaussette, s'il te plaît. Je ne veux pas savoir."),
        choix(["Thanks, Kira. I'll make a backup this time.", "Three copies! Say it with me: three, two, one!", "Trois copies ! Répète avec moi : trois, deux, un !"],
          ["!Thanks, I will to be careful.", "Nearly perfect!", "Après will, pas de to : I'll be careful."]),
      ],
    },
  });
})();
