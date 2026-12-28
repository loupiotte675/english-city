// Vague 6, Studio City (C1), quartier 4 : le bar des expressions. Émilie est passée derrière un autre comptoir.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_C1 ||= []).push({
    id: "bar", nom: "Le Bar des expressions", situation: "Expressions idiomatiques", niveau: "C1",
    guide: "emilie", dessin: "bar", couleur: "#d35400",
    bonjour: ["What'll it be? The usual, or something with a cat in it?", "Rebonjour ! Oui, j'ai changé de comptoir. Ici, on sert des expressions. Aucune ne veut dire ce qu'elle dit. Il pleut des chats, on tue des oiseaux et on casse des jambes. Installe-toi, je t'explique."],
    lecons: [
      lecon("bar-1", "Ça se mange", "That takes the biscuit", {
        n: [
          note("Une expression, ça ne se traduit pas : ça se <b>devine par la situation</b>. « <b>It's not my cup of tea</b> » parle rarement de thé. Le bon réflexe : si la phrase n'a aucun sens dans la scène (pourquoi parle-t-il de haricots ?), c'est une image. Regarde qui est content et qui ne l'est pas.", "Don't spill the beans before the party!", "Ne vends pas la mèche avant la fête !",
            q("— He told her about the surprise party! — He spilled the beans? What happened?", "He revealed the secret | He made a mess | He cooked dinner"),
            q("If an expression makes no sense in the scene, it's probably…", "an image | a mistake | a joke about food")),
          note("Les expressions changent peu : le <b>verbe se conjugue</b>, le reste est <b>figé</b>. She <b>spilled</b> the beans, but jamais « she spilled <s>some</s> beans ». On ne peut pas changer « a piece of cake » en « a piece of pie » sans faire rire.", "She always has a bun in the oven, that one: five children!", "Elle a toujours une brioche au four, celle-là : cinq enfants !",
            q("Which one is correct?", "It was a piece of cake. | It was a slice of cake. (= easy) | It was a cake's piece."),
            t("Yesterday, he ___ the beans.", "Hier, il a vendu la mèche.", "spilled", "spilt")),
        ],
        mots: `spill the beans | vendre la mèche | Please don't spill the beans! | S'il te plaît, ne vends pas la mèche !
bun in the oven | polichinelle dans le tiroir (enceinte) | She's got a bun in the oven. | Elle a un polichinelle dans le tiroir.
bread and butter | gagne-pain | Repairs are our bread and butter. | Les réparations, c'est notre gagne-pain.
cry over spilt milk | pleurer sur ce qui est fait | Don't cry over spilt milk. | Ce qui est fait est fait.
icing on the cake | cerise sur le gâteau | The view is the icing on the cake. | La vue, c'est la cerise sur le gâteau.
take the biscuit | être le comble (UK) | You take the biscuit, you really do! | Toi, tu es vraiment le comble !
full plate | emploi du temps chargé (avoir du pain sur la planche) | Sorry, I've got a full plate. | Désolé, j'ai déjà beaucoup à faire.
food for thought | matière à réflexion | Your article is food for thought. | Ton article donne matière à réflexion.
bite off more than you can chew | avoir les yeux plus gros que le ventre | Don't bite off more than you can chew. | N'aie pas les yeux plus gros que le ventre.
chew | mâcher | Chew slowly. | Mâche lentement.
bad apple | brebis galeuse | One bad apple spoils the team. | Une brebis galeuse gâche toute l'équipe.
apple of my eye | prunelle de mes yeux | My niece is the apple of my eye. | Ma nièce est la prunelle de mes yeux.
hot potato | sujet brûlant | Immigration is a hot potato. | L'immigration est un sujet brûlant.
small potatoes | de la petite bière, trois fois rien | A thousand pounds? Small potatoes! | Mille livres ? Trois fois rien !
egg on your face | l'air ridicule | You'll end up with egg on your face. | Tu vas te couvrir de ridicule.
walk on eggshells | marcher sur des œufs | We all walk on eggshells around him. | Avec lui, on marche tous sur des œufs.
sour grapes | dépit de mauvais perdant | It's just sour grapes. | C'est juste du dépit.
cream of the crop | le dessus du panier | These students are the cream of the crop. | Ces étudiants sont le dessus du panier.
sell like hot cakes | se vendre comme des petits pains | These hats sell like hot cakes. | Ces chapeaux se vendent comme des petits pains.
have a sweet tooth | être bec sucré | I have a sweet tooth. | Je suis bec sucré.
eat my words | ravaler mes paroles | I had to eat my words. | J'ai dû ravaler mes paroles.
butter him up | lui passer de la pommade | You should butter him up first. | Tu devrais d'abord lui passer de la pommade.
in a pickle | dans le pétrin | We're in a pickle! | On est dans le pétrin !
sugarcoat | enjoliver, dorer la pilule | Don't sugarcoat it. | Ne me dore pas la pilule.
half-baked | bancal, mal ficelé | It's a half-baked plan. | C'est un plan bancal.`,
        d: dial("La fête surprise ratée", 1.9, "A=emilie,B=nate", `
A | Who spilled the beans? | Qui a vendu la mèche ?
B | Not me! I didn't say a word. | Pas moi ! Je n'ai rien dit.
A | She knew about the cake, Nate. | Elle était au courant pour le gâteau, Nate.
B | I only asked her what flavour she'd like. | Je lui ai juste demandé quel parfum elle voulait.
A | For her own surprise party? That takes the biscuit! | Pour sa propre fête surprise ? Alors ça, c'est le bouquet !
B | There's no point crying over spilt milk. | Ça ne sert à rien de pleurer sur le lait renversé.
A | Now I've got egg on my face in front of forty guests. | Maintenant, j'ai l'air ridicule devant quarante invités.
B | At least you've got cake. | Au moins, tu as du gâteau.
A | You're walking on eggshells, Nate. | Tu marches sur des œufs, Nate.
B | Are they part of the recipe? | Ça fait partie de la recette ?`,
          `How did Nate reveal the secret? | He asked her about the flavour | He sent a card | He sang too early
Nate's last question is funny because… | he takes the expression literally | he's hungry | he's a cook`),
        l: lect("Why beans?", "Nobody is sure why spilling beans means telling a secret. One charming story takes us back to ancient Greece, where people are said to have voted by dropping beans into a jar: white for yes, black for no. If some clumsy citizen knocked the jar over, the result was out before its time. It's a lovely explanation. It's also, in all likelihood, nonsense: the phrase only appeared in America at the start of the twentieth century, a mere two thousand years late. That's how it goes with idioms. We're so keen for them to make sense that we invent their childhood. The French don't sell a secret any better than we do: they 'sell the fuse'. The Germans let a cat out of a bag, and so do we, now that I think of it. So don't ask why. Ask when. An idiom isn't a puzzle to be solved. It's a tool somebody left on the table, and you only need to know what it opens.", "Personne ne sait vraiment pourquoi renverser des haricots veut dire révéler un secret. Une histoire charmante nous ramène à la Grèce antique, où l'on aurait voté en laissant tomber des haricots dans un pot : blanc pour oui, noir pour non. Si un citoyen maladroit renversait le pot, le résultat sortait avant l'heure. C'est une jolie explication. C'est aussi, selon toute vraisemblance, n'importe quoi : l'expression n'est apparue qu'en Amérique au début du vingtième siècle, avec à peine deux mille ans de retard. C'est toujours comme ça avec les expressions. Nous avons tellement envie qu'elles aient un sens que nous leur inventons une enfance. Les Français ne vendent pas mieux un secret que nous : ils « vendent la mèche ». Les Allemands laissent sortir un chat d'un sac, et nous aussi, maintenant que j'y pense. Alors ne demandez pas pourquoi. Demandez quand. Une expression n'est pas une énigme à résoudre. C'est un outil que quelqu'un a laissé sur la table, et vous avez seulement besoin de savoir ce qu'il ouvre.",
          `What does the writer think of the Greek story? | It's nice but false | It's proven | It's boring
"Don't ask why. Ask when." means… | learn when to use idioms | check the date | idioms are old`),
      }),
      lecon("bar-2", "La ménagerie", "The elephant in the room", {
        n: [
          note("Fin de phrase à surprise avec <b>Hardly… when…</b> et <b>No sooner… than…</b> (à peine… que…). Avec inversion et <b>had</b> : <b>No sooner had I</b> sat down <b>than</b> the phone rang. <b>Hardly had we</b> left <b>when</b> it started to rain.", "No sooner had I sat down than the dog wanted to go out.", "À peine m'étais-je assis que le chien a voulu sortir.",
            q("No sooner ___ the door than the cat escaped.", "had I opened | I had opened | did I opened"),
            t("Hardly had she arrived ___ the lights went out.", "À peine était-elle arrivée que les lumières se sont éteintes.", "when")),
          note("Les animaux ont des caractères : le <b>chat</b> est curieux et secret, le <b>cheval</b> est franc (<b>straight from the horse's mouth</b> = de source sûre), l'<b>éléphant</b> prend de la place, le <b>mouton noir</b> déçoit la famille. Et le poisson est louche : <b>something's fishy</b>.", "Let's talk about the elephant in the room.", "Parlons du sujet que tout le monde évite.",
            q("« I heard it straight from the horse's mouth » means…", "from the person concerned | from an animal | from a friend of a friend"),
            q("« The elephant in the room » is…", "a big problem nobody mentions | a very large guest | an old memory")),
        ],
        mots: `elephant in the room | sujet que tout le monde évite | He ignored the elephant in the room. | Il a ignoré le sujet que tout le monde évitait.
let the cat out of the bag | révéler un secret | Who let the cat out of the bag? | Qui a révélé le secret ?
rain cats and dogs | pleuvoir des cordes | It's going to rain cats and dogs. | Il va pleuvoir des cordes.
black sheep | mouton noir | I'm the black sheep of the family. | Je suis le mouton noir de la famille.
kill two birds with one stone | faire d'une pierre deux coups | We can kill two birds with one stone. | On peut faire d'une pierre deux coups.
early bird | lève-tôt | The early bird catches the worm. | L'avenir appartient à ceux qui se lèvent tôt.
worm | ver (de terre) | There's a worm in my apple. | Il y a un ver dans ma pomme.
night owl | couche-tard, oiseau de nuit | My husband is a night owl. | Mon mari est un couche-tard.
hold your horses | minute papillon | Hold your horses! We're not ready. | Minute papillon ! On n'est pas prêts.
straight from the horse's mouth | de source sûre | It's true, straight from the horse's mouth. | C'est vrai, de source sûre.
beat a dead horse | s'acharner pour rien | Stop, you're trying to beat a dead horse. | Arrête, tu t'acharnes pour rien.
dark horse | outsider, personne pleine de surprises | You can sing? You're a dark horse! | Tu sais chanter ? Tu caches bien ton jeu !
wild goose chase | course pour rien | He sent us on a wild goose chase. | Il nous a fait courir pour rien.
bull in a china shop | éléphant dans un magasin de porcelaine | He's like a bull in a china shop. | C'est un éléphant dans un magasin de porcelaine.
take the bull by the horns | prendre le taureau par les cornes | It's time to take the bull by the horns. | Il est temps de prendre le taureau par les cornes.
crocodile tears | larmes de crocodile | Those are crocodile tears. | Ce sont des larmes de crocodile.
fishy | louche, pas net | There's something fishy going on. | Il se passe quelque chose de louche.
smell a rat | flairer un piège | I smell a rat. | Je flaire un piège.
guinea pig | cobaye, cochon d'Inde | I'm not your guinea pig! | Je ne suis pas ton cobaye !
in the doghouse | en disgrâce (avec son conjoint) | I'm in the doghouse again. | Je suis encore en disgrâce.
ants in your pants | des fourmis dans les jambes | Have you got ants in your pants? | Tu as des fourmis dans les jambes ?
butterfly effect | effet papillon | It's the butterfly effect. | C'est l'effet papillon.
puppy love | amour de jeunesse | It was only puppy love. | Ce n'était qu'un amour de jeunesse.
cash cow | vache à lait | The app is their cash cow. | L'appli est leur vache à lait.
when pigs fly | quand les poules auront des dents | He'll apologise when pigs fly. | Il s'excusera quand les poules auront des dents.`,
        d: dial("Quelque chose de louche", 1.9, "A=emilie,B=hamish", `
A | Something's fishy here, Hamish. | Il y a quelque chose de louche ici, Hamish.
B | It's a fish restaurant next door. | C'est le restaurant de poisson, à côté.
A | I mean the till. There's fifty pounds missing. | Je parle de la caisse. Il manque cinquante livres.
B | Ah. | Ah.
A | No sooner had I counted it than it was gone. | À peine l'avais-je comptée qu'il n'y avait plus rien.
B | I smell a rat. | Je flaire un piège.
A | Let's address the elephant in the room. You were the only one here. | Parlons franchement. Tu étais le seul ici.
B | Hold your horses! I bought your birthday present with it! | Minute papillon ! J'ai acheté ton cadeau d'anniversaire avec !
A | With my own money? | Avec mon propre argent ?
B | Oh no. I've let the cat out of the bag. | Oh non. J'ai vendu la mèche.`,
          `Who took the money? | Hamish, for a present | A thief | A customer
How many animals appear in expressions? | Several: fish, rat, elephant, horses, cat | None | Only one`),
        r: redac("An idiom-filled story", 110, "Tell the story of a small disaster (at home, at work, on holiday). Use at least three animal or food idioms, one « No sooner… than » or « Hardly… when », and finish with a moral.", [
          ["Three idioms", "\\b(beans|elephant|cat out|cats and dogs|two birds|horse|horses|bull|rat|fishy|goose chase|biscuit|spilt milk|icing|eggshells|pickle|piece of cake|egg on|dead horse|black sheep|pigs fly|guinea pig|chew|doghouse|worm)\\b.*\\b(beans|elephant|cat out|cats and dogs|two birds|horse|horses|bull|rat|fishy|goose chase|biscuit|spilt milk|icing|eggshells|pickle|piece of cake|egg on|dead horse|black sheep|pigs fly|guinea pig|chew|doghouse|worm)\\b.*\\b(beans|elephant|cat out|cats and dogs|two birds|horse|horses|bull|rat|fishy|goose chase|biscuit|spilt milk|icing|eggshells|pickle|piece of cake|egg on|dead horse|black sheep|pigs fly|guinea pig|chew|doghouse|worm)\\b", "We were in a pickle, and it was raining cats and dogs."],
          ["No sooner… than / Hardly… when", "\\b(no sooner (had|did)|hardly had|scarcely had)\\b", "No sooner had we arrived than it started."],
          ["The past", "\\b(was|were|had|did|\\w+ed|went|came|took|said)\\b", "I took the bull by the horns."],
          ["A moral", "\\b(moral|lesson|learnt|learned|never|next time|always|from now on)\\b", "The moral is: read the label."],
        ], "Last summer, I decided to kill two birds with one stone: I would visit my aunt and sell her my old sofa. It should have been a piece of cake. No sooner had I tied the sofa to the roof of the car than it started to rain cats and dogs. By the time I arrived, it weighed as much as an elephant and smelt like one. My aunt opened the door and looked at it for a long time. 'Hold your horses,' she said. 'I don't need a sofa. I told your mother that I needed a sofa bed for the dog.' I smelt a rat. I called my mother, and she laughed so much that she had to sit down, on her own very comfortable sofa. I drove home in the rain, and the thing is still in my garden. The moral of the story? Never trust your mother, and always ask which end of the dog it's for.", "L'été dernier, j'ai décidé de faire d'une pierre deux coups : rendre visite à ma tante et lui vendre mon vieux canapé. Ça aurait dû être un jeu d'enfant. À peine avais-je attaché le canapé sur le toit de la voiture qu'il s'est mis à pleuvoir des cordes. Quand je suis arrivé, il pesait autant qu'un éléphant et en avait l'odeur. Ma tante a ouvert la porte et l'a regardé longuement. « Minute papillon, a-t-elle dit. Je n'ai pas besoin d'un canapé. J'ai dit à ta mère qu'il me fallait un canapé-lit pour le chien. » J'ai flairé un piège. J'ai appelé ma mère, et elle a tellement ri qu'elle a dû s'asseoir, sur son propre canapé, très confortable. Je suis rentré sous la pluie, et l'engin est toujours dans mon jardin. La morale de l'histoire ? Ne fais jamais confiance à ta mère, et demande toujours pour quel bout du chien c'est."),
      }),
      lecon("bar-3", "De la tête aux pieds", "Break a leg!", {
        n: [
          note("<b>Si</b> sans « if » : l'inversion chic. If I had known → <b>Had I known</b>. If you should need help → <b>Should you need</b> help. If I were you → <b>Were I</b> you. Tu la liras dans tous les mails pro : « <b>Should you have</b> any questions, … »", "Had I known, I would have kept my mouth shut.", "Si j'avais su, je me serais tu.",
            t("___ I known, I'd have stayed at home.", "Si j'avais su, je serais resté chez moi.", "Had"),
            q("« Should you need anything, call me. » =", "If you need anything… | You should need something… | You must call me")),
          note("Le corps parle : <b>cold feet</b> (se dégonfler), <b>a cold shoulder</b> (froideur), <b>by the skin of my teeth</b> (d'extrême justesse), <b>an eye for</b> (le coup d'œil), <b>a gut feeling</b> (une intuition, dans le ventre). Et « <b>Break a leg!</b> » souhaite bonne chance avant de monter sur scène.", "Break a leg tonight!", "Merde pour ce soir ! (bonne chance)",
            q("The groom has cold feet. He…", "is afraid of getting married | needs warm socks | is ill"),
            q("« I made it by the skin of my teeth » =", "I only just managed | I lost a tooth | I was early")),
        ],
        mots: `break a leg | bonne chance (avant la scène) | You're on! Break a leg! | C'est à toi ! Bonne chance !
get cold feet | se dégonfler | Don't get cold feet now! | Ne te dégonfle pas maintenant !
cold shoulder | froideur, accueil glacial | She gave me the cold shoulder. | Elle m'a battu froid.
skin of my teeth | extrême justesse | I passed by the skin of my teeth. | J'ai réussi d'extrême justesse.
gut feeling | intuition | I had a gut feeling about him. | J'avais une intuition à son sujet.
head in the clouds | tête dans les nuages | He's got his head in the clouds. | Il a la tête dans les nuages.
heart of gold | cœur d'or | She has a heart of gold. | Elle a un cœur d'or.
heart of stone | cœur de pierre | You need a heart of stone to say no. | Il faut un cœur de pierre pour dire non.
wear your heart on your sleeve | montrer ses sentiments | You wear your heart on your sleeve. | Tu montres tes sentiments.
keep an open mind | rester ouvert d'esprit | Try to keep an open mind. | Essaie de rester ouvert d'esprit.
see eye to eye | être sur la même longueur d'onde | They don't see eye to eye. | Ils ne sont pas d'accord.
all ears | tout ouïe | Go on, I'm all ears. | Vas-y, je suis tout ouïe.
in one ear and out the other | par une oreille et ça ressort par l'autre | It goes in one ear and out the other. | Ça entre par une oreille et ça ressort par l'autre.
play it by ear | improviser | We'll play it by ear. | On improvisera.
long in the tooth | plus tout jeune | He's a bit long in the tooth. | Il n'est plus tout jeune.
fight tooth and nail | se battre bec et ongles | We'll fight tooth and nail. | On se battra bec et ongles.
rule with an iron fist | gouverner d'une main de fer | She'd rule with an iron fist. | Elle gouvernerait d'une main de fer.
fist | poing | He hit the table with his fist. | Il a tapé du poing sur la table.
give me a hand | donne-moi un coup de main | Could you give me a hand? | Tu peux me donner un coup de main ?
know it like the back of my hand | connaître comme ma poche | I know it like the back of my hand. | Je le connais comme ma poche.
foot the bill | payer l'addition | Who's going to foot the bill? | Qui va payer l'addition ?
shoulder to cry on | épaule pour pleurer | You need a shoulder to cry on. | Tu as besoin d'une épaule pour pleurer.
get it off my chest | vider mon sac | I have to get it off my chest. | Il faut que je vide mon sac.`,
        d: dial("Dix minutes avant le mariage", 1.95, "A=nate,B=emilie", `
A | I can't do it. I've got cold feet. | Je ne peux pas. Je me dégonfle.
B | Nate, you're the best man. You just have to read a speech. | Nate, tu es le témoin. Tu dois juste lire un discours.
A | Had I known there would be two hundred people… | Si j'avais su qu'il y aurait deux cents personnes…
B | Get it off your chest. What's really wrong? | Vide ton sac. Qu'est-ce qui ne va pas, en vrai ?
A | I've lost the speech. | J'ai perdu le discours.
B | Then play it by ear. | Alors improvise.
A | And the rings. | Et les alliances.
B | …You've lost the RINGS? | …Tu as perdu les ALLIANCES ?
A | I had a gut feeling this would happen. | J'avais une intuition que ça arriverait.
B | Check the dog, Nate. The dog looks guilty. | Regarde le chien, Nate. Le chien a l'air coupable.`,
          `What is Nate's role? | Best man | Groom | Priest
Where might the rings be? | Inside the dog | In the church | At home`),
        l: lect("Break a leg", "In the theatre, wishing somebody good luck is a terrible thing to do. Actors, who will happily play murderers and ghosts, are terrified of it. You should say 'break a leg' instead, and nobody can agree on why. Perhaps the spirits do the opposite of what they hear. Perhaps the 'leg' is the side curtain, which you only cross if you're called on stage and therefore paid. Whatever the reason, it works like all good superstitions: it gives nervous people something to do. My first night was a disaster. I'd forgotten my lines before the curtain had even gone up. An old actress with a heart of gold saw me shaking in the dark, took my face in her hands and whispered: 'Break a leg, darling.' I walked out, tripped over a cable, and broke my wrist. She came to the hospital with flowers. 'Well,' she said, 'you were never very good at following directions.'", "Au théâtre, souhaiter bonne chance à quelqu'un est une chose affreuse. Les acteurs, qui jouent volontiers des assassins et des fantômes, en ont une peur bleue. Il faut dire « casse-toi une jambe », et personne ne s'accorde sur la raison. Peut-être que les esprits font le contraire de ce qu'ils entendent. Peut-être que la « jambe » est le rideau de côté, qu'on ne franchit que si on est appelé sur scène, et donc payé. Quelle que soit la raison, ça marche comme toutes les bonnes superstitions : ça occupe les gens nerveux. Ma première a été un désastre. J'avais oublié mon texte avant même le lever du rideau. Une vieille actrice au cœur d'or m'a vu trembler dans le noir, a pris mon visage dans ses mains et a chuchoté : « Casse-toi une jambe, mon chéri. » Je suis entré, j'ai trébuché sur un câble, et je me suis cassé le poignet. Elle est venue à l'hôpital avec des fleurs. « Eh bien, a-t-elle dit, tu n'as jamais été très doué pour suivre les indications. »",
          `Why is the actress's last line funny? | He broke the wrong part of his body | He was a bad driver | She wasn't there
Why do superstitions "work"? | They keep nervous people busy | They're magic | They're old`),
      }),
      lecon("bar-4", "Par tous les temps", "Every cloud has a silver lining", {
        n: [
          note("Mettre le lieu <b>devant</b>, façon conteur : le verbe passe avant le sujet. An old man stood at the door → <b>At the door stood</b> an old man. <b>Down came</b> the rain. <b>In walked</b> Hamish. C'est très courant dans les récits, et très visuel : la caméra tourne, puis on voit.", "Down came the rain, and out went the candles.", "La pluie est tombée, et les bougies se sont éteintes.",
            q("On the roof ___ a cat.", "sat | it sat | did sat"),
            o("Et voilà Hamish qui entre.", "In walked Hamish.", "did")),
          note("La mer a laissé ses mots partout : <b>all in the same boat</b>, <b>rock the boat</b> (faire des vagues), <b>plain sailing</b> (comme sur des roulettes), <b>in deep water</b> (en mauvaise posture), <b>any port in a storm</b> (faute de mieux). Un peuple d'îliens parle comme des marins.", "We're all in the same boat.", "On est tous dans le même bateau.",
            q("« Don't rock the boat » means…", "don't cause trouble | sit down | learn to swim"),
            q("« It was plain sailing » =", "it was easy | it was boring | it was on a ship")),
        ],
        mots: `silver lining | bon côté (d'un malheur) | Every cloud has a silver lining. | À quelque chose malheur est bon.
under the weather | patraque | I'm feeling under the weather. | Je me sens patraque.
break the ice | briser la glace | A joke can break the ice. | Une blague peut briser la glace.
tip of the iceberg | partie visible de l'iceberg | That's only the tip of the iceberg. | Ce n'est que la partie visible de l'iceberg.
storm in a teacup | tempête dans un verre d'eau | It's a storm in a teacup. | C'est une tempête dans un verre d'eau.
calm before the storm | calme avant la tempête | Enjoy the calm before the storm. | Profite du calme avant la tempête.
take the world by storm | conquérir le monde entier | This song will take the world by storm. | Cette chanson va conquérir le monde entier.
snowed under | débordé | I'm completely snowed under. | Je suis complètement débordé.
steal my thunder | me voler la vedette | You always steal my thunder. | Tu me voles toujours la vedette.
come rain or shine | quoi qu'il arrive | He runs come rain or shine. | Il court qu'il pleuve ou qu'il vente.
save it for a rainy day | mettre de côté pour les mauvais jours | Save it for a rainy day. | Garde-le pour les mauvais jours.
take a rain check | remettre ça à une autre fois | Can I take a rain check? | On peut remettre ça ?
get wind of | avoir vent de | If they get wind of it, we're lost. | S'ils en ont vent, on est perdus.
throw caution to the wind | oublier toute prudence | Let's throw caution to the wind! | Oublions toute prudence !
rock the boat | faire des vagues | I don't want to rock the boat. | Je ne veux pas faire de vagues.
in the same boat | dans le même bateau | We're all in the same boat. | On est tous dans le même bateau.
plain sailing | comme sur des roulettes | After that, it was plain sailing. | Après ça, tout a roulé.
in deep water | en mauvaise posture | He's in deep water with the bank. | Il est en mauvaise posture avec la banque.
all at sea | complètement perdu | I was all at sea on my first day. | J'étais complètement perdu le premier jour.
learn the ropes | apprendre les ficelles | It takes a month to learn the ropes. | Il faut un mois pour apprendre les ficelles.
rope | corde | Hold the rope! | Tiens la corde !
drop in the ocean | goutte d'eau dans l'océan | It's a drop in the ocean. | C'est une goutte d'eau dans l'océan.
any port in a storm | faute de mieux | The hotel is awful, but any port in a storm. | L'hôtel est affreux, mais faute de mieux…
hazy | brumeux, flou | My memories are hazy. | Mes souvenirs sont flous.`,
        d: dial("La sortie en mer", 1.95, "A=sinead,B=emilie,C=hamish", `
A | It'll be plain sailing, they said. | Ce sera du gâteau, qu'ils disaient.
B | Where did the motor go? | Où est passé le moteur ?
A | Down it went, about ten minutes ago. | Il a coulé il y a dix minutes environ.
C | Every cloud has a silver lining. It's much quieter. | À quelque chose malheur est bon. C'est bien plus calme.
B | Hamish, we're drifting towards Norway. | Hamish, on dérive vers la Norvège.
C | Don't rock the boat, lass. | Ne fais pas de vagues, ma fille.
A | We're all in the same boat, literally. | On est tous dans le même bateau, littéralement.
B | Has anyone told the coastguard? | Quelqu'un a prévenu les garde-côtes ?
C | I did. They said, "Can we take a rain check?" | Moi. Ils ont dit : « On peut remettre ça ? »
A | Here comes the thunder. | Et voilà le tonnerre.`,
          `Which idiom is also literally true here? | We're all in the same boat | Every cloud has a silver lining | Take a rain check
What is the main problem? | The motor sank | They have no food | Hamish is seasick`),
        r: redac("The day everything went wrong", 120, "Write the opening of a story in the storyteller's style: start with the place (On the hill stood…), use « Down came… » or « In walked… », at least two weather or sea idioms, and end on suspense.", [
          ["Place first, then the verb", "\\b(on|in|at|under|behind|beside|over|near|down|out|up) (the |a |an |my |our )?(\\w+ ){0,4}(stood|sat|lay|hung|lived|came|went|walked|was|were|ran|waited)\\b", "On the hill stood a house."],
          ["Down came… / In walked…", "\\b(down|in|out|up|off|away) (came|walked|went|ran|flew|jumped|stepped|fell)\\b", "In walked a man with no shoes."],
          ["Weather or sea idioms", "\\b(silver lining|storm|ice|iceberg|thunder|rain|wind|boat|sailing|deep water|at sea|ropes?|ocean|port|weather|cloud|snowed)\\b", "It was the calm before the storm."],
          ["End on suspense", "\\b(until|suddenly|but|then|nobody|no one|knock|door|voice|eyes|silence|dark|behind)\\b", "Then somebody knocked."],
        ], "At the end of the pier stood a small wooden café, painted blue, where nobody ever went before noon. That morning, the sea was flat and the sky was the colour of milk. 'The calm before the storm,' said Maggie, wiping the counter for the third time. She had learnt the ropes from her mother, who had learnt them from hers, and in sixty years they had seen everything, except this. Down came the rain, all at once. In walked a man in a dinner jacket, perfectly dry. He sat at the table by the window, put a silver key next to the sugar, and ordered two teas. 'Are you waiting for someone?' asked Maggie. 'In a way,' said the man. 'We're in the same boat, you and I.' She laughed, because there was no boat. And then, behind him, through the glass, she saw it.", "Au bout de la jetée se dressait un petit café en bois, peint en bleu, où personne n'allait jamais avant midi. Ce matin-là, la mer était plate et le ciel couleur de lait. « Le calme avant la tempête », a dit Maggie en essuyant le comptoir pour la troisième fois. Elle avait appris les ficelles de sa mère, qui les avait apprises de la sienne, et en soixante ans elles avaient tout vu, sauf ça. La pluie est tombée d'un seul coup. Et voilà qu'est entré un homme en smoking, parfaitement sec. Il s'est assis à la table près de la fenêtre, a posé une clé en argent à côté du sucre, et a commandé deux thés. « Vous attendez quelqu'un ? » a demandé Maggie. « D'une certaine façon, a dit l'homme. Nous sommes dans le même bateau, vous et moi. » Elle a ri, parce qu'il n'y avait pas de bateau. Et puis, derrière lui, à travers la vitre, elle l'a vu."),
      }),
      lecon("bar-5", "Toutes les couleurs", "Once in a blue moon", {
        n: [
          note("Les <b>couples de mots</b> (jamais dans l'autre ordre !) : <b>black and blue</b> (couvert de bleus), <b>sick and tired</b>, <b>safe and sound</b> (sain et sauf), <b>odds and ends</b> (des bricoles), <b>now and then</b>, <b>by and large</b> (dans l'ensemble), <b>back and forth</b> (des allers-retours).", "They came home safe and sound.", "Ils sont rentrés sains et saufs.",
            q("Which order is correct?", "safe and sound | sound and safe | sounds and safe"),
            t("I'm sick and ___ of this noise!", "J'en ai ras le bol de ce bruit !", "tired")),
          note("Couleurs et humeurs : <b>blue</b> = triste, <b>green</b> = débutant ou jaloux, <b>red</b> = colère ou dettes, <b>white</b> = petit mensonge, <b>grey</b> area = zone floue, <b>black</b> and white = clair et net. Et <b>once in a blue moon</b> = tous les trente-six du mois.", "He only calls once in a blue moon.", "Il n'appelle que tous les trente-six du mois.",
            q("« The company is in the red » means…", "it owes money | it's angry | it's successful"),
            q("« Out of the blue » =", "suddenly, with no warning | from the sea | in the sky")),
        ],
        mots: `once in a blue moon | tous les trente-six du mois | We go out once in a blue moon. | On sort tous les trente-six du mois.
out of the blue | sans prévenir | She called me out of the blue. | Elle m'a appelé sans prévenir.
feel blue | avoir le cafard | Sundays make me feel blue. | Le dimanche me donne le cafard.
see red | voir rouge | Injustice makes me see red. | L'injustice me fait voir rouge.
in the red | dans le rouge (à découvert) | My account is in the red. | Mon compte est dans le rouge.
red tape | paperasse | There's too much red tape. | Il y a trop de paperasse.
red-handed | la main dans le sac | We caught him red-handed. | On l'a pris la main dans le sac.
roll out the red carpet | dérouler le tapis rouge | They'll roll out the red carpet for you. | Ils vont te dérouler le tapis rouge.
green with envy | vert de jalousie | My sister was green with envy. | Ma sœur était verte de jalousie.
green light | feu vert | We got the green light. | On a eu le feu vert.
green fingers | main verte | Grandpa has green fingers. | Papi a la main verte.
golden opportunity | occasion en or | It's a golden opportunity. | C'est une occasion en or.
grey area | zone floue | It's a legal grey area. | C'est une zone floue de la loi.
black market | marché noir | He bought it on the black market. | Il l'a acheté au marché noir.
black and blue | couvert de bleus | I was black and blue after the match. | J'étais couvert de bleus après le match.
white elephant | gouffre inutile, cadeau encombrant | The stadium is a white elephant. | Le stade est un gouffre inutile.
true colours | vrai visage | He showed his true colours. | Il a montré son vrai visage.
with flying colours | haut la main | She passed with flying colours. | Elle a réussi haut la main.
colourful language | langage fleuri | Sailors have a colourful language. | Les marins ont un langage fleuri.
safe and sound | sain et sauf | The cat is safe and sound. | Le chat est sain et sauf.
odds and ends | bricoles, petites affaires | The drawer is full of odds and ends. | Le tiroir est plein de bricoles.
by and large | dans l'ensemble | By and large, people are kind. | Dans l'ensemble, les gens sont gentils.
back and forth | aller-retour, de-ci de-là | He walked back and forth all night. | Il a fait les cent pas toute la nuit.
now and then | de temps en temps | We meet now and then. | On se voit de temps en temps.
sick and tired | qui en a plus que marre | I'm sick and tired of your lies. | J'en ai plus que marre de tes mensonges.
pitch black | noir complet | It was pitch black in the cellar. | Il faisait noir comme dans un four à la cave.`,
        d: dial("Le cadeau de tante Edith", 1.95, "A=emilie,B=pike", `
A | Mrs Pike! You called out of the blue. | Mrs Pike ! Vous avez appelé sans prévenir.
B | I've got something for you, dear. It's outside. | J'ai quelque chose pour vous, mon petit. C'est dehors.
A | Is that… a statue of an elephant? | C'est… une statue d'éléphant ?
B | A white one. You said you had a big empty corner. | Un blanc. Vous disiez que vous aviez un grand coin vide.
A | I'm… speechless. | Je suis… sans voix.
B | My sister was green with envy. | Ma sœur était verte de jalousie.
A | I bet she was. How did it get through customs? | Je veux bien le croire. Comment il est passé à la douane ?
B | Oh, there was a little red tape. | Oh, il y a eu un peu de paperasse.
A | Mrs Pike, is this elephant from the black market? | Mrs Pike, cet éléphant vient du marché noir ?
B | Let's call it a grey area. | Disons que c'est une zone grise.`,
          `"A white elephant" works twice here because… | it's a real statue and a useless gift | elephants are white | it's a ghost
What does "a grey area" suggest? | It's not quite legal | It's a colour mistake | It's from the zoo`),
        l: lect("The blue moon", "How often is once in a blue moon? As it happens, there's an answer. The moon goes round in about twenty-nine and a half days, so most months get one full moon each. Every two or three years, however, a month is lucky enough to get two. The second one is called a blue moon. It isn't blue. It has never been blue, except now and then after a volcano or a huge fire, when the dust in the air plays tricks on our eyes. In 1883, after Krakatoa exploded, people all over the world saw blue moons for years, and must have wondered what else would finally happen. Because that's what the phrase was for, originally: not 'rarely', but 'never'. 'He'll pay you back when the moon is blue.' Then the sky did what it had been told was impossible, and language, always polite, moved from 'never' to 'hardly ever'. I find that rather comforting. It means that there's a word in English for things which can't happen, and then do.", "À quelle fréquence arrive « une fois par lune bleue » ? Il se trouve qu'il y a une réponse. La lune fait son tour en vingt-neuf jours et demi environ, donc la plupart des mois ont chacun leur pleine lune. Mais tous les deux ou trois ans, un mois a la chance d'en avoir deux. La seconde s'appelle une lune bleue. Elle n'est pas bleue. Elle n'a jamais été bleue, sauf de temps en temps après un volcan ou un immense incendie, quand la poussière dans l'air joue des tours à nos yeux. En 1883, après l'explosion du Krakatoa, des gens du monde entier ont vu des lunes bleues pendant des années, et ont dû se demander ce qui allait encore finir par arriver. Car c'est à ça que servait l'expression, à l'origine : pas « rarement », mais « jamais ». « Il te remboursera quand la lune sera bleue. » Puis le ciel a fait ce qu'on lui avait dit impossible, et la langue, toujours polie, est passée de « jamais » à « presque jamais ». Je trouve ça plutôt réconfortant. Ça veut dire qu'il existe en anglais un mot pour les choses qui ne peuvent pas arriver, et qui arrivent.",
          `Why did the meaning change from "never" to "hardly ever"? | People really saw a blue moon | A dictionary decided it | The moon changed colour forever
Why does the author find it comforting? | Impossible things sometimes happen | The moon is beautiful | It's about money`),
      }),
      lecon("bar-6", "Règles du jeu", "The ball is in your court", {
        n: [
          note("Le sport est partout au bureau : <b>the ball is in your court</b> (à toi de jouer), <b>a level playing field</b> (à armes égales), <b>move the goalposts</b> (changer les règles en cours de route), <b>below par</b> (pas à la hauteur). Aux États-Unis, c'est le baseball : <b>a ballpark figure</b> (un chiffre approximatif), <b>touch base</b> (faire le point).", "Can you give me a ballpark figure?", "Tu peux me donner un ordre d'idée ?",
            q("Your boss says « Let's touch base on Monday. » He wants…", "a quick talk | a baseball match | a new office"),
            q("« They moved the goalposts » means…", "they changed the rules unfairly | they scored | they tidied up")),
          note("Le <b>subjonctif</b> anglais existe ! Après <b>suggest, insist, recommend, demand that…</b>, le verbe reste à la <b>base</b>, sans -s : I suggest that <b>he go</b> now. They insisted that <b>she be</b> present. En anglais courant, on dit aussi « that he <b>should</b> go ».", "I suggest that he take a break.", "Je suggère qu'il fasse une pause.",
            q("I insist that she ___ here at nine.", "be | is being | was being"),
            t("They recommended that he ___ a lawyer. (see)", "Ils lui ont recommandé de voir un avocat.", "see", "should see")),
        ],
        mots: `ball is in your court | balle dans ton camp | The ball is in your court now. | La balle est dans ton camp.
level playing field | égalité des chances | We want a level playing field. | On veut jouer à armes égales.
move the goalposts | changer les règles en cours de route | You can't move the goalposts now! | Tu ne peux pas changer les règles maintenant !
ballpark figure | ordre d'idée (chiffre) | I just need a ballpark figure. | Il me faut juste un ordre d'idée.
touch base | faire le point | Let's touch base next week. | Faisons le point la semaine prochaine.
throw in the towel | jeter l'éponge | I won't throw in the towel. | Je ne jetterai pas l'éponge.
saved by the bell | sauvé par le gong | Saved by the bell! | Sauvé par le gong !
on the ropes | dans les cordes, en difficulté | The company is on the ropes. | L'entreprise est en difficulté.
jump the gun | aller trop vite, partir avant le signal | Let's not jump the gun. | N'allons pas trop vite.
raise the bar | placer la barre plus haut | You always raise the bar. | Tu places toujours la barre plus haut.
hit the target | atteindre l'objectif | Did we hit the target? | On a atteint l'objectif ?
long shot | pari risqué, peu probable | It's a long shot, but let's try. | C'est peu probable, mais essayons.
play your cards right | bien jouer ses cartes | Play your cards right and you'll win. | Joue bien tes cartes et tu gagneras.
poker face | visage impassible | Nobody can read her poker face. | Personne ne lit sur son visage.
ace up your sleeve | atout caché, as dans la manche | You always have an ace up your sleeve. | Tu as toujours un atout dans ta manche.
wild card | inconnue, carte joker | The new player is a wild card. | Le nouveau joueur est une inconnue.
follow suit | faire de même | If you leave, I'll follow suit. | Si tu pars, je ferai de même.
house of cards | château de cartes | His lies fell like a house of cards. | Ses mensonges se sont effondrés comme un château de cartes.
pawn | pion | I'm just a pawn in his game. | Je ne suis qu'un pion dans son jeu.
stalemate | impasse | The talks ended in a stalemate. | Les discussions ont fini dans une impasse.
neck and neck | au coude à coude | They're neck and neck. | Ils sont au coude à coude.
odds | chances, cote | The odds are against us. | Les chances sont contre nous.
fair play | franc-jeu | I believe in fair play. | Je crois au franc-jeu.
sore loser | mauvais perdant | My brother is a sore loser. | Mon frère est mauvais perdant.`,
        d: dial("La réunion pleine de sport", 1.95, "A=hank,B=manon,C=emilie", `
A | OK team, let's touch base. We need to hit a homerun this quarter. | Bon, l'équipe, faisons le point. Il faut un coup d'éclat ce trimestre.
B | Could you give us a ballpark figure? | Tu peux nous donner un ordre d'idée ?
A | A million. | Un million.
C | Last week it was half a million. You've moved the goalposts! | La semaine dernière, c'était un demi-million. Tu as changé les règles !
A | I'm raising the bar. | Je place la barre plus haut.
B | I suggest that he see a doctor. | Je suggère qu'il voie un médecin.
A | It's a long shot, but I've got an ace up my sleeve. | C'est un pari risqué, mais j'ai un atout dans ma manche.
C | What is it? | C'est quoi ?
A | You two. The ball's in your court. | Vous deux. La balle est dans votre camp.
C | I'm throwing in the towel. | Je jette l'éponge.`,
          `Why is Émilie annoyed? | The target suddenly doubled | She hates sport | She lost a match
What is Hank's "ace"? | He'll make the others do it | A secret client | A card trick`),
        l: lect("The accidental champion", "At the 2002 Winter Olympics, an Australian skater named Steven Bradbury stood at the start of the thousand metres with one plan: stay out of trouble. He was the oldest man on the ice. He'd broken his neck two years earlier. He had already reached the final by finishing behind people who then fell over, and he saw no reason to change a winning strategy. 'I was the slowest,' he admitted later, cheerfully. So he skated at the back, on his own, while four younger and faster men fought tooth and nail for gold in front of him. On the very last corner, one of them slipped. He took down a second, who took down a third, who took down the fourth. And through the middle of this pile of champions, upright, arms in the air, looking as if he'd walked into the wrong room, came Bradbury. In Australia, 'doing a Bradbury' is now an expression. It's often used as an insult. It shouldn't be. He'd fallen for twelve years to be standing on that day.", "Aux Jeux olympiques d'hiver de 2002, un patineur australien nommé Steven Bradbury se tenait au départ du mille mètres avec un seul plan : éviter les ennuis. C'était le plus vieux sur la glace. Il s'était brisé le cou deux ans plus tôt. Il avait déjà atteint la finale en finissant derrière des gens qui étaient ensuite tombés, et il ne voyait aucune raison de changer une stratégie gagnante. « J'étais le plus lent », a-t-il avoué plus tard, joyeusement. Il a donc patiné derrière, tout seul, pendant que quatre hommes plus jeunes et plus rapides se battaient bec et ongles pour l'or devant lui. Dans le tout dernier virage, l'un d'eux a glissé. Il en a fauché un deuxième, qui en a fauché un troisième, qui a fauché le quatrième. Et au milieu de ce tas de champions, debout, les bras en l'air, avec l'air de s'être trompé de pièce, est arrivé Bradbury. En Australie, « faire un Bradbury » est maintenant une expression. On s'en sert souvent comme d'une insulte. On ne devrait pas. Il était tombé pendant douze ans pour être debout ce jour-là.",
          `How did Bradbury win? | All the others fell | He was the fastest | He cheated
What does the last sentence mean? | His luck was earned by years of effort | He fell twelve times that day | He was twelve years late`),
      }),
      lecon("bar-7", "Le temps, c'est de l'argent", "Better late than never", {
        n: [
          note("Les <b>proverbes</b> se disent à moitié ! « Well, <b>when in Rome…</b> » (à Rome, fais comme les Romains). « <b>Speak of the devil!</b> » (quand on parle du loup). « <b>The grass is always greener…</b> » L'autre finit dans sa tête. Dans une série, si une phrase s'arrête en l'air, cherche le proverbe.", "Speak of the devil! We were just talking about you.", "Quand on parle du loup ! On parlait justement de toi.",
            q("« When in Rome… » The rest is:", "do as the Romans do | eat pizza | see the Pope"),
            q("Someone you were discussing walks in. You say:", "Speak of the devil! | Break a leg! | Hold your horses!")),
          note("<b>Le conseil au passé</b>, pour refaire le match : <b>might as well have</b> (autant), <b>needn't have</b> (tu n'avais pas besoin de), <b>was bound to</b> (ça devait arriver). « You <b>needn't have cooked</b> » : tu as cuisiné, mais ce n'était pas la peine.", "You needn't have waited for me.", "Ce n'était pas la peine de m'attendre.",
            q("« You needn't have paid » means…", "you paid, but it wasn't necessary | you didn't pay | you must pay"),
            t("It was ___ to happen!", "Ça devait arriver !", "bound")),
        ],
        mots: `speak of the devil | quand on parle du loup | Speak of the devil, here he is! | Quand on parle du loup, le voilà !
better late than never | mieux vaut tard que jamais | You came! Better late than never. | Tu es venu ! Mieux vaut tard que jamais.
when in rome | à Rome, fais comme les Romains | Snails? Well, when in Rome… | Des escargots ? Bon, à Rome…
grass is always greener | l'herbe est toujours plus verte (ailleurs) | The grass is always greener next door. | L'herbe est toujours plus verte chez le voisin.
practice makes perfect | c'est en forgeant qu'on devient forgeron | Again! Practice makes perfect. | Encore ! C'est en forgeant qu'on devient forgeron.
no pain, no gain | on n'a rien sans rien | One more lap! No pain, no gain! | Encore un tour ! On n'a rien sans rien !
actions speak louder than words | les actes valent mieux que les mots | Actions speak louder than words, darling. | Les actes valent mieux que les mots, chéri.
don't judge a book by its cover | l'habit ne fait pas le moine | He's a lawyer? Don't judge a book by its cover! | Il est avocat ? L'habit ne fait pas le moine !
birds of a feather | qui se ressemblent (s'assemblent) | They're birds of a feather. | Qui se ressemble s'assemble.
two wrongs don't make a right | on ne répare pas une injustice par une autre | He hit you? Two wrongs don't make a right. | Il t'a frappé ? Ce n'est pas une raison pour faire pareil.
honesty is the best policy | la franchise paie toujours | Tell her. Honesty is the best policy. | Dis-le-lui. La franchise paie toujours.
curiosity killed the cat | la curiosité est un vilain défaut | Don't look! Curiosity killed the cat. | Ne regarde pas ! La curiosité est un vilain défaut.
all that glitters is not gold | tout ce qui brille n'est pas or | Nice car, but all that glitters is not gold. | Belle voiture, mais tout ce qui brille n'est pas or.
glitter | briller, paillettes | There's glitter in my soup. | Il y a des paillettes dans ma soupe.
strike while the iron is hot | battre le fer tant qu'il est chaud | Call her now! Strike while the iron is hot. | Appelle-la maintenant ! Il faut battre le fer tant qu'il est chaud.
in the nick of time | juste à temps | The doctor arrived in the nick of time. | Le médecin est arrivé juste à temps.
at the eleventh hour | à la dernière minute | They signed at the eleventh hour. | Ils ont signé à la dernière minute.
kill time | tuer le temps | We played cards to kill time. | On a joué aux cartes pour tuer le temps.
in no time | en un rien de temps | You'll be fluent in no time. | Tu seras à l'aise en un rien de temps.
around the clock | vingt-quatre heures sur vingt-quatre | They work around the clock. | Ils travaillent jour et nuit.
time after time | encore et toujours | I've told you time after time. | Je te l'ai dit et répété.
call it a day | arrêter là pour aujourd'hui | It's six. Let's call it a day. | Il est six heures. On s'arrête là pour aujourd'hui.
once bitten, twice shy | chat échaudé craint l'eau froide | No more online dates. Once bitten, twice shy. | Fini les rendez-vous en ligne. Chat échaudé craint l'eau froide.
rome wasn't built in a day | Rome ne s'est pas faite en un jour | Be patient. Rome wasn't built in a day. | Sois patient. Rome ne s'est pas faite en un jour.
proverb | proverbe | My gran has a proverb for everything. | Ma mamie a un proverbe pour tout.`,
        d: dial("Grand-mère et ses proverbes", 1.95, "A=nate,B=pike", `
A | I've quit my job, Mrs Pike. | J'ai démissionné, Mrs Pike.
B | Well, the grass is always greener… | Eh bien, l'herbe est toujours plus verte…
A | I'm going to open a surf school. | Je vais ouvrir une école de surf.
B | In Rosebury? There's no sea, dear. | À Rosebury ? Il n'y a pas la mer, mon petit.
A | Rome wasn't built in a day! | Rome ne s'est pas faite en un jour !
B | No, but they did check that there was a river. | Non, mais ils avaient vérifié qu'il y avait un fleuve.
A | Actions speak louder than words. I've bought forty surfboards. | Les actes valent mieux que les mots. J'ai acheté quarante planches.
B | You needn't have rushed. | Ce n'était pas la peine de te précipiter.
A | You should strike while the iron is hot. | Il faut battre le fer tant qu'il est chaud.
B | Then sell them as ironing boards. | Alors vends-les comme planches à repasser.`,
          `What's wrong with Nate's plan? | There's no sea | He can't surf | He has no boards
Mrs Pike's last line plays with the word… | iron | board games | sea`),
        r: redac("Old proverb, new story", 120, "Choose one proverb and prove that it's true (or false!) with a story from real life. Explain the proverb, tell the story, use « needn't have » or « was bound to », and give your own version of the proverb at the end.", [
          ["Quote and explain the proverb", "\\b(say|says|saying|proverb|people (say|tell)|means|they say|as the)\\b", "They say that practice makes perfect."],
          ["A story in the past", "\\b(when|last|once|years ago|one (day|night|year)|my \\w+)\\b.*\\b(was|were|had|\\w+ed|went|bought|told|said|came)\\b", "Last year, my neighbour bought a drum kit."],
          ["needn't have / was bound to / might as well", "\\b(need ?n[o' ]?t have|was bound to|were bound to|might as well|should have|could have)\\b", "I needn't have worried."],
          ["Your conclusion or new version", "\\b(so|in the end|my version|i would say|the moral|perhaps|maybe|that is why|if you ask me|i prefer)\\b", "My version would be: practice makes noise."],
        ], "They say that practice makes perfect. In other words, do something every day and you're bound to become good at it. My neighbour believed it. Last year, he bought a trumpet, and every evening at seven, he practised. At first, it sounded like a cow with a cold. I was patient. I told him, through the wall, that Rome wasn't built in a day. After three months, it sounded like two cows. He needn't have told me that he had no teacher: it was obvious. After a year, something strange happened. He hadn't improved at all, but I had. I could sleep through anything: storms, parties, fire alarms. Last week, he went on holiday, and I lay awake all night in the terrible silence. So perhaps the proverb is right, but it doesn't say who gets perfect. My version would be: practice makes perfect neighbours.", "On dit que c'est en s'entraînant qu'on devient parfait. Autrement dit, fais une chose tous les jours et tu finiras forcément par être bon. Mon voisin y croyait. L'année dernière, il a acheté une trompette, et tous les soirs à sept heures, il s'entraînait. Au début, on aurait dit une vache enrhumée. J'ai été patient. Je lui ai dit, à travers le mur, que Rome ne s'était pas faite en un jour. Au bout de trois mois, on aurait dit deux vaches. Ce n'était pas la peine de me dire qu'il n'avait pas de professeur : ça s'entendait. Au bout d'un an, il s'est passé quelque chose d'étrange. Lui n'avait fait aucun progrès, mais moi, si. J'arrivais à dormir malgré tout : les orages, les fêtes, les alarmes incendie. La semaine dernière, il est parti en vacances, et je suis resté éveillé toute la nuit dans ce silence affreux. Alors le proverbe a peut-être raison, mais il ne dit pas qui devient parfait. Ma version serait : l'entraînement fait des voisins parfaits."),
      }),
      lecon("bar-8", "La dernière tournée", "Last orders, please!", {
        n: [
          note("Trois projecteurs pour finir en beauté. <b>Only</b> devant + inversion : <b>Only then did I</b> understand. <b>So + adjectif</b> + inversion : <b>So tired was he</b> that he slept standing up. <b>Little did I know</b>… = j'étais loin de me douter… Cette dernière lance la moitié des bandes-annonces !", "Little did I know that my life was about to change.", "J'étais loin de me douter que ma vie allait changer.",
            q("Only then ___ who he was.", "did I realise | I realised | I did realise"),
            t("Little ___ she know!", "Elle était loin de se douter !", "did")),
          note("Expressions pour <b>finir une histoire</b> : <b>at the end of the day</b> (au bout du compte), <b>all's well that ends well</b> (tout est bien…), <b>that's another story</b>, <b>the rest is history</b> (la suite, tu la connais). Au pub, la cloche sonne : <b>Last orders!</b> C'est la dernière tournée.", "At the end of the day, it's your decision.", "Au bout du compte, c'est ta décision.",
            q("« At the end of the day » usually means…", "all things considered | at midnight | in the evening"),
            o("La suite, tu la connais.", "The rest is history.", "story")),
        ],
        mots: `little did i know | j'étais loin de me douter | Little did I know what was coming. | J'étais loin de me douter de la suite.
at the end of the day | au bout du compte | At the end of the day, it's only a game. | Au bout du compte, ce n'est qu'un jeu.
rest is history | la suite, tu la connais | We danced, and the rest is history. | On a dansé, et la suite, tu la connais.
all's well that ends well | tout est bien qui finit bien | We found the ring. All's well that ends well! | On a retrouvé la bague. Tout est bien qui finit bien !
last orders | dernière tournée (pub) | Last orders, please! | Dernière tournée, s'il vous plaît !
pint | pinte | A pint of lager, please. | Une pinte de blonde, s'il vous plaît.
lager | bière blonde | The lager is warm. | La blonde est tiède.
ale | bière (traditionnelle anglaise) | They brew their own ale. | Ils brassent leur propre bière.
on the house | offert par la maison | This one's on the house. | Celle-ci, c'est la maison qui l'offre.
round | tournée | It's my round! | C'est ma tournée !
barstool | tabouret de bar | He fell off his barstool. | Il est tombé de son tabouret.
regular customer | habitué | He's our oldest regular customer. | C'est notre plus vieil habitué.
pub quiz | quiz de pub | We came last in the pub quiz. | On a fini derniers au quiz du pub.
darts | fléchettes | Never play darts with Hamish. | Ne joue jamais aux fléchettes avec Hamish.
drown your sorrows | noyer son chagrin | Come and drown your sorrows. | Viens noyer ton chagrin.
raise a glass | lever son verre | Let's raise a glass to Kristen. | Levons nos verres à Kristen.
face the music | assumer les conséquences | It's time to face the music. | Il est temps d'assumer.
hit the nail on the head | mettre le doigt dessus | You hit the nail on the head. | Tu as mis le doigt dessus.
hit the road | prendre la route | We should hit the road. | On devrait prendre la route.
hit the sack | aller se pieuter | I'm going to hit the sack. | Je vais me pieuter.
hit the roof | sortir de ses gonds | Dad will hit the roof. | Papa va sortir de ses gonds.
ring true | sonner juste | His story doesn't ring true. | Son histoire sonne faux.
between the lines | entre les lignes | You must read between the lines. | Il faut lire entre les lignes.
turn over a new leaf | repartir de zéro, tourner la page | I'm going to turn over a new leaf. | Je vais repartir d'un bon pied.
leaf | feuille (d'arbre) | A leaf fell into my tea. | Une feuille est tombée dans mon thé.
bury the hatchet | enterrer la hache de guerre | Let's bury the hatchet. | Enterrons la hache de guerre.`,
        d: dial("Fermeture", 2.0, "A=emilie,B=walter,C=hamish", `
A | Last orders, gentlemen! | Dernière tournée, messieurs !
B | Did I ever tell you how I met my wife? | Je t'ai déjà raconté comment j'ai rencontré ma femme ?
C | Every night, Walter. | Tous les soirs, Walter.
A | Tell us again. | Raconte encore.
B | I walked in here to hide from the rain. Little did I know… | Je suis entré ici pour me cacher de la pluie. J'étais loin de me douter…
C | …that she was hiding from you. | …qu'elle se cachait de toi.
B | She was playing darts. She missed the board and hit my hat. | Elle jouait aux fléchettes. Elle a raté la cible et touché mon chapeau.
A | And the rest is history. | Et la suite, on la connaît.
B | Only then did I notice that she had no glasses on. | C'est seulement là que j'ai remarqué qu'elle n'avait pas ses lunettes.
C | And when she put them on? | Et quand elle les a mises ?
B | She stayed. Fifty-one years. | Elle est restée. Cinquante et un ans.
A | This one's on the house, Walter. | Celle-ci est offerte par la maison, Walter.`,
          `What happens after the jokes? | Something sincere and touching | A fight | They play darts
Why does Émilie offer the drink? | She's moved by the story | Walter has no money | It's his birthday`),
        l: lect("Last orders", "A little before eleven, in every pub in the country, somebody rings a bell. It means that you have time for one more. For a century or so, that bell has decided more marriages, fights and friendships than any judge. The law was brought in during the First World War, to make sure that the people who were building bombs could see straight in the morning. The war ended. The bell stayed. It could have been abolished, and in part it has been, but by then it had become useful for something else. It gives an ending to things that wouldn't otherwise have one. 'One for the road?' says the shy man, who has been trying to say something since eight. It's now or never. So don't be fooled by what people order at last orders. Nobody is thirsty. What they're really asking for is ten more minutes, and the courage to use them.", "Un peu avant onze heures, dans tous les pubs du pays, quelqu'un sonne une cloche. Ça veut dire qu'il te reste le temps d'en prendre un dernier. Depuis un siècle environ, cette cloche a décidé de plus de mariages, de bagarres et d'amitiés que n'importe quel juge. La loi a été introduite pendant la Première Guerre mondiale, pour être sûr que ceux qui fabriquaient des bombes voient clair le lendemain matin. La guerre a fini. La cloche est restée. On aurait pu l'abolir, et on l'a fait en partie, mais à ce moment-là elle servait déjà à autre chose. Elle donne une fin à des choses qui, sinon, n'en auraient pas. « Un dernier pour la route ? » dit l'homme timide, qui essaie de dire quelque chose depuis huit heures. C'est maintenant ou jamais. Alors ne vous laissez pas tromper par ce que les gens commandent à la dernière tournée. Personne n'a soif. Ce qu'ils demandent vraiment, c'est dix minutes de plus, et le courage de s'en servir.",
          `What do people really want at last orders? | A little more time and courage | A stronger drink | A taxi
Why was the law created? | To keep war workers sober | To help marriages | To save beer`),
      }),
    ],
    mission: {
      titre: "Mission : une nuit derrière le comptoir", lieu: "The Idiom, vingt-deux heures trente", role: "patronne du bar",
      lignes: [
        dit("I've got to change a barrel. Can you hold the fort for ten minutes? No, there's no fort. Just the bar. Watch the customers!", "Je dois changer un fût. Tu peux « tenir le fort » dix minutes ? Non, il n'y a pas de fort. Juste le bar. Surveille les clients !"),
        dit("Walter's here. He looks a bit under the weather.", "Walter est là. Il a l'air un peu patraque."),
        choix(["What's up, Walter? You look down. This one's on the house.", "He's smiling! He says you've got a heart of gold.", "Il sourit ! Il dit que tu as un cœur d'or."],
          ["Get it off your chest, Walter. I'm all ears.", "He's smiling! He says you've got a heart of gold.", "Il sourit ! Il dit que tu as un cœur d'or."],
          ["!Under the weather? Then take your umbrella.", "He's not wet, he's unwell!", "Under the weather = patraque."]),
        dit("Next: Nate. He says, « I'm in a pickle. My sister found out about the surprise party. »", "Ensuite : Nate. Il dit : « Je suis dans le pétrin. Ma sœur a découvert la fête surprise. »"),
        libre("Demande qui a vendu la mèche", "\\b(who|did you|did he|did she)\\b.*\\b(beans|cat out|secret|told|tell)\\b", "Who spilled the beans?", "Long silence. He's looking at his shoes. It was him.", "Long silence. Il regarde ses chaussures. C'était lui."),
        choix(["Well, there's no use crying over spilt milk.", "Wise words! He's ordered some milk, though. He took you literally.", "Sages paroles ! Il a commandé du lait, par contre. Il t'a pris au mot."],
          ["You'll have to face the music, mate.", "Tough, but fair. He's asking for a brave pint.", "Dur, mais juste. Il demande une pinte courageuse."],
          ["!There's no use crying on milk that fell.", "Nearly! Idioms are frozen: spilt milk.", "Figé : « cry over spilt milk »."]),
        dit("Look! Hamish and Dex are arguing about the pub quiz. It's a storm in a teacup, but it's getting loud. Do something!", "Regarde ! Hamish et Dex se disputent à propos du quiz. C'est une tempête dans un verre d'eau, mais ça chauffe. Fais quelque chose !"),
        libre("Propose-leur de faire la paix, avec une image", "\\b(bury the hatchet|hatchet|no hard feelings|shake hands|same boat|calm down|raise a glass|only a game|hold your horses|end of the day)\\b", "Come on, bury the hatchet, it's only a game.", "They're hugging! Now they're singing. That may be worse.", "Ils se serrent dans les bras ! Maintenant ils chantent. C'est peut-être pire."),
        dit("The bell! It's nearly eleven. Say the words!", "La cloche ! Il est presque onze heures. Dis la phrase !"),
        choix(["Last orders, please!", "Perfect. Your voice filled the room. Even the dog ordered.", "Parfait. Ta voix a rempli la salle. Même le chien a commandé."],
          ["!Final commands, please!", "They're not in the army!", "La formule consacrée : « Last orders, please! »"]),
        libre("Raconte ta soirée à Émilie : Little did I know…", "\\b(little did i|only then did|no sooner had|hardly had|never have i|not only did)\\b", "Little did I know that it would be so busy!", "Ha! You talk like a film trailer. You were born for this bar.", "Ha ! Tu parles comme une bande-annonce. Tu es né pour ce bar."),
        choix(["All's well that ends well!", "It certainly is. Off you go now, Kristen's waiting at the radio. And break a leg!", "C'est bien vrai. File, maintenant, Kristen t'attend à la radio. Et merde !"],
          ["Shall we call it a day?", "Let's. Off you go now, Kristen's waiting at the radio. And break a leg!", "Allons-y. File, maintenant, Kristen t'attend à la radio. Et merde !"],
          ["!We finish the day, it is good, everything is good.", "I understood! But there's a ready-made one: « All's well that ends well! »", "Le proverbe : « All's well that ends well! »"]),
      ],
    },
  });
})();
