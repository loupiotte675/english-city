// Vague 4, Harbourton (B1), quartier 4 : la plage, où Méghane raconte ses vacances.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_B1 ||= []).push({
    id: "vacances", nom: "Raconter ses vacances", situation: "Le passé, les souvenirs", niveau: "B1",
    guide: "meghane", dessin: "plage", couleur: "#0a86a0",
    bonjour: ["I'm on holiday! Sit down, I've got stories!", "Lunettes de soleil, serviette, glace : je suis en congé ! Ici, on apprend à raconter. Une bonne histoire, c'est un décor, un problème et une chute. Avec les bons temps du passé, tout le monde t'écoute."],
    lecons: [
      lecon("vacances-1", "Tu y es déjà allé ?", "Have you ever…? When did you…?", {
        n: [
          note("Toute bonne conversation de vacances marche en deux temps. D'abord, on ouvre avec le <b>present perfect</b> : <b>Have you ever been to Italy?</b> (dans ta vie, peu importe quand). Puis, pour les détails, on passe au <b>prétérit</b> : <b>When did you go? Was it hot?</b> Une fois le moment fixé, plus de have.", "Have you ever been to Scotland? Yes, I went there in May.", "Tu es déjà allé en Écosse ? Oui, j'y suis allé en mai.",
            q("— Have you been to Rome? — Yes, I ___ there last year.", "went | have been | have gone", "Last year fixe le moment : prétérit."),
            t("Have you ever ___ a horse? (ride)", "Tu es déjà monté à cheval ?", "ridden")),
          note("<b>Been</b> ou <b>gone</b> ? <b>She's been to Spain</b> = elle y est allée… et elle est revenue (elle a des photos). <b>She's gone to Spain</b> = elle y est partie, elle n'est pas là ! Si quelqu'un te demande au bureau « Where's Tom? » : He's <b>gone</b> to lunch.", "Méghane isn't here. She's gone to the beach.", "Méghane n'est pas là. Elle est partie à la plage.",
            q("Où est Sam ? Il est parti chez le dentiste :", "He's gone to the dentist. | He's been to the dentist. | He goes at the dentist.", "Il n'est pas revenu : gone."),
            t("I've ___ to Dublin twice. I loved it.", "Je suis allé deux fois à Dublin. J'ai adoré.", "been")),
        ],
        mots: `ridden | monté (à cheval, à vélo) | I've never ridden a camel. | Je ne suis jamais monté sur un chameau.
seaside | bord de mer | We spent a week at the seaside. | On a passé une semaine au bord de la mer.
coast | côte | The coast is wild here. | La côte est sauvage ici.
cliff | falaise | Don't walk near the cliff. | Ne marche pas près de la falaise.
wave | vague | A big wave took my hat. | Une grosse vague a pris mon chapeau.
sand | sable | There's sand in my sandwich. | Il y a du sable dans mon sandwich.
shell | coquillage | This shell is pink. | Ce coquillage est rose.
seagull | mouette, goéland | A seagull stole my chips! | Un goéland m'a volé mes frites !
sunburnt | brûlé par le soleil | My shoulders are sunburnt. | J'ai un coup de soleil aux épaules.
tan | bronzage | Nice tan! Where did you go? | Joli bronzage ! Tu es allé où ?
deckchair | transat | I fell asleep in a deckchair. | Je me suis endormi dans un transat.
campsite | camping (le lieu) | The campsite was full of families. | Le camping était plein de familles.
tent | tente | Our tent flew away. | Notre tente s'est envolée.
sleeping bag | sac de couchage | I forgot my sleeping bag. | J'ai oublié mon sac de couchage.
abroad for | à l'étranger pendant | She lived abroad for two years. | Elle a vécu à l'étranger pendant deux ans.
destination of | destination de | What's the destination of your dreams? | Quelle est la destination de tes rêves ?
cruise | croisière | My parents went on a cruise. | Mes parents ont fait une croisière.
sightseeing | visites touristiques | We did a lot of sightseeing. | On a fait beaucoup de visites.
landscape | paysage | The landscape was incredible. | Le paysage était incroyable.
view of | vue sur | We had a view of the bins. | On avait vue sur les poubelles.
foreigner | étranger | I was the only foreigner. | J'étais le seul étranger.
get lost | se perdre | It's easy to get lost there. | C'est facile de se perdre là-bas.`,
        d: dial("Le voleur de frites", 1.2, "A=meghane,B=liam", `
A | Have you ever been to Brighton? | Tu es déjà allé à Brighton ?
B | Yes, I went there last summer. I was attacked. | Oui, j'y suis allé l'été dernier. J'ai été attaqué.
A | Attacked? By who? | Attaqué ? Par qui ?
B | By a seagull. It stole my chips. | Par un goéland. Il m'a volé mes frites.
A | Oh, that happens to everyone. | Oh, ça arrive à tout le monde.
B | Then it came back for the ketchup. | Ensuite il est revenu chercher le ketchup.
A | Did you call the police? | Tu as appelé la police ?
B | No, I bought it some more chips. I respect a professional. | Non, je lui ai racheté des frites. Je respecte les professionnels.`,
          `Quand Liam est-il allé à Brighton ? | L'été dernier | Cet hiver | Il n'y est jamais allé
Qu'a fait Liam à la fin ? | Il a acheté d'autres frites | Il a appelé la police | Il est rentré chez lui`),
        r: redac("Une carte postale", 35, "Tu es en vacances. Écris une carte postale à un ami : dis où tu es, décris l'endroit, raconte une chose que tu as faite hier, et une chose que tu n'as jamais faite avant (I've never…).", [
          ["Dis où tu es", "\\b(i am|we are|i am staying|we are staying|here) (\\w+ )?(in|at|on|near|by)\\b|\\b(greetings|hello|hi) from\\b", "I'm in Cornwall."],
          ["Décris l'endroit", "\\b(is|are) (\\w+ )?(beautiful|amazing|lovely|quiet|incredible|hot|sunny|blue|wild|huge|great|perfect|small|full|friendly|delicious|fantastic)\\b", "The beach is beautiful."],
          ["Raconte ce que tu as fait hier, au passé", "\\b(yesterday|last night)\\b", "Yesterday, we went on a boat."],
          ["Dis ce que tu n'avais jamais fait (I've never… before)", "\\b(have never|have not ever|first time|never \\w+ (such|a|an|so))\\b", "I've never seen so many shells!"],
        ], "Hi Liam! We're in Cornwall, near a small port. The beach is beautiful, and our tent is still standing. Yesterday, we went sailing and I lost my sunglasses in the sea. I've never been so sunburnt! A seagull is looking at my lunch. See you next week!", "Salut Liam ! On est en Cornouailles, près d'un petit port. La plage est magnifique, et notre tente tient encore debout. Hier, on a fait de la voile et j'ai perdu mes lunettes de soleil dans la mer. Je n'ai jamais eu un tel coup de soleil ! Un goéland regarde mon déjeuner. À la semaine prochaine !"),
      }),
      lecon("vacances-2", "Il était une fois", "I was swimming when…", {
        n: [
          note("Une histoire, c'est un film. Le <b>décor</b> qui dure, c'est <b>was / were + -ing</b> : the sun <b>was shining</b>, people <b>were swimming</b>. L'<b>action</b> qui surgit, c'est le prétérit : suddenly, a dog <b>jumped</b> in. En français : « le soleil <i>brillait</i>, un chien <i>a sauté</i> ». Imparfait = was -ing, passé composé = prétérit.", "I was reading when a ball hit me.", "Je lisais quand un ballon m'a frappé.",
            t("We ___ having lunch when it started to rain.", "On déjeunait quand il a commencé à pleuvoir.", "were"),
            q("Quelle phrase est juste ?", "She was sleeping when I arrived. | She slept when I was arriving. | She was sleep when I arrived.", "Le décor en -ing, l'événement au prétérit.")),
          note("Les petits mots qui tiennent le lecteur : <b>at first</b> (au début), <b>suddenly</b> (soudain), <b>meanwhile</b> (pendant ce temps), <b>luckily</b> (heureusement), <b>in the end</b> (à la fin). Et <b>while</b> devant une action qui dure : <b>while I was swimming</b> (pendant que je nageais).", "While I was swimming, someone took my towel.", "Pendant que je nageais, quelqu'un a pris ma serviette.",
            t("___ we were driving, the engine stopped.", "Pendant que nous roulions, le moteur s'est arrêté.", "While", "As", "When"),
            o("Au début, tout allait bien.", "At first, everything was fine.", "In")),
        ],
        mots: `at first | au début | At first, I was scared. | Au début, j'avais peur.
meanwhile | pendant ce temps | Meanwhile, the dog ate the cake. | Pendant ce temps, le chien a mangé le gâteau.
all of a sudden | tout à coup | All of a sudden, the lights went out. | Tout à coup, les lumières se sont éteintes.
shine | briller | The stars shine all night. | Les étoiles brillent toute la nuit.
thunder | tonnerre | The thunder woke us up. | Le tonnerre nous a réveillés.
lightning | éclairs, foudre | We saw lightning over the sea. | On a vu des éclairs au-dessus de la mer.
soaked | trempé | We were completely soaked. | On était complètement trempés.
shelter | abri | We found shelter in a cave. | On a trouvé un abri dans une grotte.
cave | grotte | The cave was dark and cold. | La grotte était sombre et froide.
path | sentier, chemin | The path goes down to the sea. | Le sentier descend vers la mer.
hill | colline | There's a castle on the hill. | Il y a un château sur la colline.
hitchhike | faire du stop | We had to hitchhike home. | On a dû rentrer en stop.
set off | se mettre en route | Let's set off before dawn. | Mettons-nous en route avant l'aube.
sunrise | lever du soleil | We watched the sunrise. | On a regardé le lever du soleil.
sunset | coucher du soleil | The sunset was pink. | Le coucher de soleil était rose.
notice that | remarquer que | Did you notice that she was crying? | Tu as remarqué qu'elle pleurait ?
scream | crier, hurler | Don't scream, it's a crab. | Ne crie pas, c'est un crabe.
crab | crabe | A crab walked over my foot. | Un crabe a marché sur mon pied.
bite | mordre, piquer | Do these fish bite? | Est-ce que ces poissons mordent ?
chase | poursuivre | Dogs love to chase birds. | Les chiens adorent poursuivre les oiseaux.
escape | s'échapper | The crab tried to escape. | Le crabe a essayé de s'échapper.
end up | finir par se retrouver | You'll end up in the sea! | Tu vas finir dans la mer !`,
        d: dial("Le bain de minuit", 1.2, "A=meghane,B=hannah", `
A | So, it was midnight. The moon was shining, and nobody was on the beach. | Alors, il était minuit. La lune brillait, et il n'y avait personne sur la plage.
B | I love it already. | J'adore déjà.
A | I was swimming quietly when something touched my leg. | Je nageais tranquillement quand quelque chose a touché ma jambe.
B | No! Was it a shark? | Non ! C'était un requin ?
A | I screamed so loud that all the lights in the hotel came on. | J'ai crié si fort que toutes les lumières de l'hôtel se sont allumées.
B | And what was it? | Et c'était quoi ?
A | My own towel. | Ma propre serviette.
B | You were swimming with your towel? | Tu nageais avec ta serviette ?
A | I was cold! | J'avais froid !`,
          `Qu'est-ce qui a touché la jambe de Méghane ? | Sa serviette | Un requin | Un crabe
Qu'a provoqué son cri ? | Tout l'hôtel s'est réveillé | La police est venue | Un homme a sauté à l'eau`),
        l: lect("L'orage", "We set off at eight. The sun was shining, the birds were singing, and Dad was telling us that he never needed a map. At noon, while we were having our sandwiches on the hill, the sky turned black. All of a sudden, there was lightning, then thunder. We ran down the path and found shelter in a small cave. We weren't alone. Twelve sheep were already waiting there. Nobody said anything. After an hour, the rain stopped, and the sheep left first. We followed them. In the end, they took us straight to the car park.", "On est partis à huit heures. Le soleil brillait, les oiseaux chantaient, et papa nous racontait qu'il n'avait jamais besoin de carte. À midi, pendant qu'on mangeait nos sandwichs sur la colline, le ciel est devenu noir. Tout à coup, il y a eu un éclair, puis le tonnerre. On a dévalé le sentier et on a trouvé un abri dans une petite grotte. On n'était pas seuls. Douze moutons y attendaient déjà. Personne n'a rien dit. Au bout d'une heure, la pluie s'est arrêtée, et les moutons sont partis les premiers. On les a suivis. Finalement, ils nous ont menés tout droit au parking.",
          `Que faisait la famille quand le ciel est devenu noir ? | Elle mangeait | Elle dormait | Elle conduisait
Comment ont-ils retrouvé le parking ? | En suivant les moutons | Avec une carte | Grâce au téléphone de papa`),
      }),
      lecon("vacances-3", "Avant, c'était différent", "we used to camp", {
        n: [
          note("<b>Used to + verbe</b> = avant oui, maintenant non. <b>We used to camp</b> = avant, on faisait du camping (plus maintenant). C'est l'imparfait nostalgique de ton grand-père ! À la question ou à la négation, le -d disparaît dans did : <b>Did you use to…?</b>, <b>I didn't use to…</b>", "I used to hate the sea. Now I love it.", "Avant, je détestais la mer. Maintenant, je l'adore.",
            t("We ___ to go to the same beach every summer.", "Avant, on allait à la même plage tous les étés.", "used"),
            q("« Tu avais les cheveux longs, avant ? »", "Did you use to have long hair? | Did you used to had long hair? | Do you use to have long hair?", "Did porte le passé : use to.")),
          note("Ne confonds pas avec <b>be used to + -ing</b> = être habitué à. <b>I'm used to waking up early</b> = j'ai l'habitude de me lever tôt. Le piège : <b>I used to drive</b> (avant, je conduisais) et <b>I'm used to driving</b> (j'ai l'habitude de conduire). Le petit « am » change tout.", "I'm used to cold water. I'm from Brittany!", "Je suis habitué à l'eau froide. Je suis breton !",
            q("« J'ai l'habitude de dormir sous une tente » :", "I'm used to sleeping in a tent. | I used to sleep in a tent. | I use to sleeping in a tent.", "Habitué maintenant : be used to + -ing."),
            t("She's used to ___ alone. (travel)", "Elle a l'habitude de voyager seule.", "travelling", "traveling")),
        ],
        mots: `memory | souvenir, mémoire | It's my best memory. | C'est mon meilleur souvenir.
remind me of | me rappeler (évoquer) | You remind me of my brother. | Tu me rappelles mon frère.
childhood friend | ami d'enfance | He's a childhood friend. | C'est un ami d'enfance.
back then | à cette époque | Back then, nobody had a phone. | À cette époque, personne n'avait de téléphone.
nowadays | de nos jours | Nowadays, everything is online. | De nos jours, tout est en ligne.
no longer | ne… plus | The hotel no longer exists. | L'hôtel n'existe plus.
anymore | plus (avec une négation) | I don't live there anymore. | Je n'habite plus là-bas.
simpler | plus simple | Life was simpler. | La vie était plus simple.
caravan | caravane | My uncle sold his caravan. | Mon oncle a vendu sa caravane.
cousins | cousins | My cousins slept in the garage. | Mes cousins dormaient dans le garage.
lullaby | berceuse | Grandma sang us a lullaby. | Mamie nous chantait une berceuse.
campfire | feu de camp | We sang around the campfire. | On chantait autour du feu de camp.
ghost story | histoire de fantômes | Tell us a ghost story! | Raconte-nous une histoire de fantômes !
play hide-and-seek | jouer à cache-cache | We used to play hide-and-seek. | On jouait à cache-cache.
naughty | vilain, pas sage | I was a naughty child. | J'étais un enfant pas sage.
strictly | strictement | It was strictly forbidden. | C'était strictement interdit.
allow | permettre | My parents didn't allow it. | Mes parents ne le permettaient pas.
pocket money | argent de poche | We spent our pocket money on sweets. | On dépensait notre argent de poche en bonbons.
postcards home | cartes postales à la maison | I still send postcards home. | J'envoie encore des cartes postales à la maison.
homesick | qui a le mal du pays | I felt homesick at first. | Au début, j'avais le mal du pays.
grandparents | grands-parents | My grandparents lived by the sea. | Mes grands-parents vivaient au bord de la mer.
grow out of | passer l'âge de | You never grow out of ice cream. | On n'est jamais trop vieux pour les glaces.`,
        d: dial("La vieille caravane", 1.2, "A=meghane,B=owen", `
A | Look at this photo. We used to come here every August. | Regarde cette photo. On venait ici tous les mois d'août.
B | Is that your caravan? It's tiny! | C'est votre caravane ? Elle est minuscule !
A | Eight people used to sleep in there. | On dormait à huit là-dedans.
B | Eight? How? | À huit ? Comment ?
A | Badly. My grandfather used to snore like a boat. | Mal. Mon grand-père ronflait comme un bateau.
B | Did you use to swim every day? | Vous vous baigniez tous les jours ?
A | Even in the rain. We were used to it. | Même sous la pluie. On était habitués.
B | I'm not used to cold water. I like a warm pool. | Moi, je n'ai pas l'habitude de l'eau froide. J'aime les piscines chauffées.
A | Owen, that's the saddest thing I've ever heard. | Owen, c'est la chose la plus triste que j'aie jamais entendue.`,
          `Combien de personnes dormaient dans la caravane ? | Huit | Quatre | Deux
Owen aime-t-il l'eau froide ? | Non, il n'a pas l'habitude | Oui, il en a l'habitude | Il ne sait pas nager`),
        r: redac("Un souvenir d'enfance", 40, "Raconte ce que tu faisais pendant les vacances quand tu étais enfant : où tu allais, deux choses que tu faisais souvent (used to), une chose que tu n'aimais pas, et ce qui a changé maintenant.", [
          ["Dis quand et où", "\\b(when i was|as a child|every (summer|year|august|july|winter))\\b", "When I was a child, we went to Brittany."],
          ["Dis ce que tu faisais avec used to", "\\bused to \\w+", "We used to build sandcastles."],
          ["Dis ce que tu n'aimais pas", "\\b(did not (like|use|enjoy|want)|hated|never liked|boring|was afraid)\\b", "I didn't like the cold water."],
          ["Dis ce qui a changé", "\\b(now|nowadays|today|no longer|anymore)\\b", "Now, I love it."],
        ], "When I was a child, we used to spend every summer at my grandparents' house, near the sea. My cousins and I used to play hide-and-seek in the garden, and we used to eat too much ice cream. I didn't like the long walks with my grandfather. Now I miss them, and I love walking. The house is no longer ours.", "Quand j'étais enfant, on passait tous les étés chez mes grands-parents, près de la mer. Mes cousins et moi, on jouait à cache-cache dans le jardin, et on mangeait trop de glaces. Je n'aimais pas les longues promenades avec mon grand-père. Maintenant elles me manquent, et j'adore marcher. La maison n'est plus à nous."),
      }),
      lecon("vacances-4", "La valise perdue", "I'd left it at home", {
        n: [
          note("Tu connais <b>had + participe</b> pour « avant l'avant ». Dans une histoire, il sert à expliquer <b>pourquoi</b> : I couldn't open the door, <b>because I'd left the key inside</b>. Après <b>because, after, when, by the time, already</b>, il arrive souvent. À l'oral, had se cache : <b>I'd, she'd, they'd</b>.", "I couldn't pay, because I'd left my wallet at home.", "Je ne pouvais pas payer, parce que j'avais laissé mon portefeuille à la maison.",
            q("Complète : When we got to the station, the train ___.", "had already left | has already left | already leaves", "Il était parti avant notre arrivée : had."),
            t("She was tired because she ___ slept. (négatif)", "Elle était fatiguée parce qu'elle n'avait pas dormi.", "hadn't", "had not")),
          note("Attention : <b>I'd</b> a deux visages. <b>I'd lost</b> = I <b>had</b> lost (participe derrière). <b>I'd like</b> = I <b>would</b> like (verbe tout simple derrière). Regarde le mot suivant, il te donne toujours la réponse.", "I'd forgotten the tickets, and I'd like to cry.", "J'avais oublié les billets, et j'ai envie de pleurer.",
            q("Dans « He'd eaten everything », 'd veut dire :", "had | would | did", "Eaten est un participe : had."),
            q("Dans « She'd love to come », 'd veut dire :", "would | had | did", "Love est tout simple : would.")),
        ],
        mots: `leave behind | laisser derrière soi, oublier | Don't leave behind your charger. | N'oublie pas ton chargeur.
pack a bag | faire un sac | I can pack a bag in five minutes. | Je peux faire un sac en cinq minutes.
unpack | défaire sa valise | I never unpack on the first day. | Je ne défais jamais ma valise le premier jour.
overbooked | surréservé, complet | The flight was overbooked. | Le vol était en surréservation.
belongings | affaires personnelles | Keep your belongings with you. | Gardez vos affaires avec vous.
misplace | égarer | I always misplace my glasses. | J'égare toujours mes lunettes.
turn out | s'avérer | It'll turn out fine. | Ça va bien se terminer.
nightmare | cauchemar | The journey was a nightmare. | Le voyage a été un cauchemar.
bad luck | malchance | What bad luck! | Quelle malchance !
to make matters worse | pour ne rien arranger | To make matters worse, it was snowing. | Pour ne rien arranger, il neigeait.
panic attack | crise de panique | I nearly had a panic attack. | J'ai failli faire une crise de panique.
embassy | ambassade | We had to call the embassy. | On a dû appeler l'ambassade.
pickpocket | pickpocket | A pickpocket took my phone. | Un pickpocket a pris mon téléphone.
exhausting | épuisant | It was an exhausting day. | C'était une journée épuisante.
by the time | le temps que, quand enfin | By the time we arrived, it was dark. | Le temps qu'on arrive, il faisait nuit.
in vain | en vain | We looked for it in vain. | On l'a cherché en vain.
thankfully | heureusement | Thankfully, nobody was hurt. | Heureusement, personne n'a été blessé.
lend a hand | donner un coup de main | A stranger offered to lend a hand. | Un inconnu a proposé de donner un coup de main.
belong to | appartenir à | Does this bag belong to you? | Ce sac vous appartient ?
claim form | formulaire de réclamation | Fill in this claim form. | Remplissez ce formulaire de réclamation.
swap | échanger | Shall we swap seats? | On échange nos places ?
identical | identique | The two bags were identical. | Les deux sacs étaient identiques.`,
        d: dial("La mauvaise valise", 1.25, "A=meghane,B=nadia", `
A | I got to the hotel, I opened my suitcase, and I'd taken the wrong one. | J'arrive à l'hôtel, j'ouvre ma valise, et j'avais pris la mauvaise.
B | No! Whose was it? | Non ! C'était celle de qui ?
A | I don't know, but he had packed fourteen pairs of orange socks. | Je ne sais pas, mais il avait emporté quatorze paires de chaussettes orange.
B | Orange? | Orange ?
A | And a trumpet. | Et une trompette.
B | What did you do? | Qu'est-ce que tu as fait ?
A | I called the airport. The man had already called them. He was crying. | J'ai appelé l'aéroport. L'homme les avait déjà appelés. Il pleurait.
B | Poor thing. He'd lost his trumpet! | Le pauvre. Il avait perdu sa trompette !
A | No, he'd opened my suitcase. He'd seen my shoes. | Non, il avait ouvert ma valise. Il avait vu mes chaussures.`,
          `Qu'y avait-il dans la valise ? | Des chaussettes orange et une trompette | Des chaussures | Rien
Pourquoi l'homme pleurait-il, selon Méghane ? | Il avait vu ses chaussures | Il avait perdu son passeport | Il avait raté son avion`),
        l: lect("Une journée parfaite", "It was supposed to be the perfect trip. By the time we got to the airport, we had already argued about the parking. The queue was endless, because three computers had stopped working. At the desk, I looked for my passport. It wasn't in my bag. I'd put it in a safe place, and I'd forgotten where. To make matters worse, my husband had sat on my glasses. We missed the flight. We went home, ordered a pizza and put our feet in a bowl of warm water. Then I opened the freezer to get some ice. My passport was in there. It's still the best holiday we've ever had.", "Ça devait être le voyage parfait. Le temps d'arriver à l'aéroport, on s'était déjà disputés pour le parking. La queue était interminable, parce que trois ordinateurs étaient tombés en panne. Au comptoir, j'ai cherché mon passeport. Il n'était pas dans mon sac. Je l'avais mis en lieu sûr, et j'avais oublié où. Pour ne rien arranger, mon mari s'était assis sur mes lunettes. On a raté l'avion. On est rentrés, on a commandé une pizza et on a mis les pieds dans une bassine d'eau tiède. Puis j'ai ouvert le congélateur pour prendre des glaçons. Mon passeport était dedans. Ça reste les meilleures vacances de notre vie.",
          `Où était le passeport ? | Dans le congélateur | Dans la voiture | Dans le sac
Pourquoi la queue était-elle si longue ? | Des ordinateurs étaient en panne | Il y avait une grève | C'était Noël`),
      }),
      lecon("vacances-5", "C'était tellement beau !", "such a view, so blue", {
        n: [
          note("Pour l'enthousiasme : <b>so + adjectif</b> (it was <b>so</b> beautiful) et <b>such (a) + nom</b> (it was <b>such a</b> beautiful beach). So s'accroche à l'adjectif seul, such s'accroche au nom. Et on peut enchaîner avec that : It was <b>so</b> hot <b>that</b> we slept outside.", "It was such a nice day that we stayed until midnight.", "C'était une si belle journée qu'on est restés jusqu'à minuit.",
            t("The water was ___ cold!", "L'eau était tellement froide !", "so"),
            t("We had ___ a good time!", "On s'est tellement amusés !", "such")),
          note("Les adjectifs forts ne prennent pas <b>very</b> : <b>huge</b> veut déjà dire « très grand », <b>freezing</b> « très froid ». Pour les renforcer : <b>absolutely</b>. Not « very huge » mais <b>absolutely huge</b>. Comme en français, on ne dit pas « très gigantesque ».", "The sea was absolutely freezing.", "La mer était absolument glaciale.",
            q("Quelle phrase sonne juste ?", "The view was absolutely gorgeous. | The view was very gorgeous. | The view was a lot gorgeous.", "Adjectif fort : absolutely."),
            q("« C'était un hôtel tellement petit » :", "It was such a small hotel. | It was so small hotel. | It was such small hotel.", "Such a + adjectif + nom.")),
        ],
        mots: `absolutely | absolument | It was absolutely perfect. | C'était absolument parfait.
gorgeous | splendide | What a gorgeous dress! | Quelle robe splendide !
huge | énorme | The waves were huge. | Les vagues étaient énormes.
tiny | minuscule | Our room was tiny. | Notre chambre était minuscule.
boiling | bouillant, très chaud | It's boiling in this tent. | On bout dans cette tente.
filthy | dégoûtant, très sale | The shower was filthy. | La douche était dégoûtante.
breathtaking | à couper le souffle | The view is breathtaking. | La vue est à couper le souffle.
peaceful | paisible | It's a peaceful village. | C'est un village paisible.
crowded | bondé | The beach was crowded. | La plage était bondée.
overrated | surfait | The restaurant is overrated. | Le restaurant est surfait.
charming | charmant | We stayed in a charming inn. | On a logé dans une auberge charmante.
inn | auberge | There's an old inn by the river. | Il y a une vieille auberge près de la rivière.
clear water | eau claire | You can see fish in the clear water. | On voit des poissons dans l'eau claire.
deep | profond | Is the water deep? | L'eau est profonde ?
shallow | peu profond | The children stay in shallow water. | Les enfants restent où c'est peu profond.
wild | sauvage | We saw wild horses. | On a vu des chevaux sauvages.
wildlife | la faune | The island is famous for its wildlife. | L'île est connue pour sa faune.
dolphin | dauphin | I've swum with a dolphin. | J'ai nagé avec un dauphin.
snorkelling | plongée avec masque et tuba | We went snorkelling every day. | On a fait du snorkeling tous les jours.
paradise | paradis | It was paradise. | C'était le paradis.
atmosphere | ambiance | The atmosphere was magical. | L'ambiance était magique.
off the beaten track | hors des sentiers battus | We like to go off the beaten track. | On aime sortir des sentiers battus.`,
        d: dial("Comme dans la brochure", 1.25, "A=meghane,B=callum", `
A | So, how was the hotel? | Alors, l'hôtel ?
B | It was such a lovely place… in the brochure. | C'était un endroit tellement charmant… dans la brochure.
A | Oh no. And in real life? | Oh non. Et en vrai ?
B | The "sea view" was so small that you had to stand on a chair. | La « vue mer » était tellement petite qu'il fallait monter sur une chaise.
A | And the famous private beach? | Et la fameuse plage privée ?
B | Tiny, filthy, and there was a cow on it. | Minuscule, dégoûtante, et il y avait une vache dessus.
A | A cow? | Une vache ?
B | She was absolutely gorgeous, to be fair. | Elle était absolument splendide, soyons honnêtes.`,
          `Que fallait-il faire pour voir la mer ? | Monter sur une chaise | Marcher une heure | Payer plus cher
Qu'est-ce que Callum a trouvé splendide ? | La vache | La plage | La chambre`),
        r: redac("Un avis en ligne", 40, "Écris un avis sur un hôtel ou un camping : dis où tu as dormi et quand, décris le lieu avec so et such, dis une chose que tu as aimée et une chose qui n'allait pas, et dis si tu le recommandes.", [
          ["Dis que tu y as séjourné", "\\b(stayed|spent|slept|booked)\\b", "We stayed here for three nights in July."],
          ["Utilise so ou such", "\\b(so \\w+|such an? \\w+|such \\w+)\\b", "It was such a peaceful place."],
          ["Dis ce qui n'allait pas", "\\b(but|however|unfortunately|although|the only problem)\\b", "However, the shower was cold."],
          ["Dis si tu le recommandes", "\\b(recommend|will (go|come) back|would (go|come) back|will never|avoid)\\b", "I'd recommend it."],
        ], "We stayed at this campsite for five nights in June. It was such a peaceful place, and the view was so beautiful that we took a hundred photos. The owners were charming. However, the showers were filthy and the water was freezing. I would recommend it to brave people. We will come back, with our own soap.", "On a séjourné cinq nuits dans ce camping en juin. C'était un endroit tellement paisible, et la vue était si belle qu'on a pris cent photos. Les propriétaires étaient charmants. En revanche, les douches étaient dégoûtantes et l'eau était glaciale. Je le recommanderais aux gens courageux. On reviendra, avec notre propre savon."),
      }),
      lecon("vacances-6", "Malgré la pluie", "despite, although, even though", {
        n: [
          note("Pour dire « malgré », deux familles. <b>Although / even though + phrase</b> : Although <b>it rained</b>, we had fun. <b>Despite / in spite of + nom ou -ing</b> : Despite <b>the rain</b>, we had fun. En français c'est pareil : « bien que <i>+ phrase</i> », « malgré <i>+ nom</i> ». Et jamais « despite of » !", "Despite the rain, it was a great week.", "Malgré la pluie, c'était une super semaine.",
            t("___ the bad weather, we went swimming.", "Malgré le mauvais temps, on est allés nager.", "Despite"),
            q("Complète : ___ it was late, we went out.", "Although | Despite | In spite", "Il y a une phrase derrière : although.")),
          note("<b>Because</b> + phrase, <b>because of</b> + nom : because it rained / because of the rain. Et pour la conséquence : <b>so</b> (alors), <b>that's why</b> (c'est pour ça que). Ces petits mots sont la colle de ton histoire : sans eux, tu empiles des briques.", "We stayed inside because of the storm.", "On est restés à l'intérieur à cause de l'orage.",
            q("Complète : The flight was late ___ the fog.", "because of | because | because the", "Un nom derrière : because of."),
            o("C'est pour ça que je suis en retard.", "That's why I'm late.", "because")),
        ],
        mots: `despite | malgré | Despite the noise, I slept well. | Malgré le bruit, j'ai bien dormi.
in spite of | en dépit de | She came in spite of the snow. | Elle est venue en dépit de la neige.
even though | même si, bien que | I went even though I was tired. | J'y suis allé même si j'étais fatigué.
because of | à cause de | We stopped because of the fog. | On s'est arrêtés à cause du brouillard.
that's why | c'est pour ça que | That's why I love this place. | C'est pour ça que j'aime cet endroit.
therefore | donc, par conséquent | It's closed, therefore we can't go in. | C'est fermé, donc on ne peut pas entrer.
as a result | résultat, par conséquent | As a result, we missed the boat. | Résultat, on a raté le bateau.
whereas | alors que | He likes heat, whereas I hate it. | Il aime la chaleur, alors que moi, je la déteste.
unexpected | inattendu | It was an unexpected gift. | C'était un cadeau inattendu.
typical | typique | It was typical English weather. | C'était un temps typiquement anglais.
pour with rain | pleuvoir à verse | It can pour with rain in July. | Il peut pleuvoir à verse en juillet.
shower of rain | averse | It's only a shower of rain. | Ce n'est qu'une averse.
mild | doux (temps) | Winters are mild here. | Les hivers sont doux ici.
heatwave | canicule | There was a heatwave in Paris. | Il y a eu une canicule à Paris.
drought | sécheresse | The drought lasted six months. | La sécheresse a duré six mois.
puddle | flaque | He jumped in every puddle. | Il a sauté dans toutes les flaques.
raincoat | imperméable (vêtement) | A yellow raincoat suits you. | Un imperméable jaune te va bien.
board game | jeu de société | We played a board game all day. | On a joué à un jeu de société toute la journée.
make the most of | profiter au maximum de | Let's make the most of the sun. | Profitons au maximum du soleil.
have fun | s'amuser | Have fun and be careful! | Amusez-vous bien et soyez prudents !
spoil | gâcher, gâter | Don't spoil the surprise. | Ne gâche pas la surprise.
nevertheless | néanmoins | Nevertheless, we were happy. | Néanmoins, nous étions heureux.`,
        d: dial("Sept jours de pluie", 1.25, "A=meghane,B=zoe", `
A | How was Wales? | C'était comment, le pays de Galles ?
B | It rained every single day. | Il a plu absolument tous les jours.
A | Oh no, I'm sorry! | Oh non, désolée !
B | Don't be! Even though we never saw the sun, we had a brilliant time. | Faut pas ! Même si on n'a jamais vu le soleil, on s'est éclatés.
A | Doing what? | À faire quoi ?
B | Because of the rain, we stayed in the pub and learned to sing in Welsh. | À cause de la pluie, on est restés au pub et on a appris à chanter en gallois.
A | In Welsh? Sing something! | En gallois ? Chante quelque chose !
B | No. Despite the lessons, I'm still terrible. That's why they asked us to leave. | Non. Malgré les leçons, je suis toujours nulle. C'est pour ça qu'ils nous ont demandé de partir.`,
          `Zoe a-t-elle aimé ses vacances ? | Oui, malgré la pluie | Non, à cause de la pluie | Elle n'est pas partie
Pourquoi ont-ils dû quitter le pub ? | Ils chantaient mal | Il fermait | Ils n'avaient plus d'argent`),
        l: lect("Pourquoi les Anglais parlent de la pluie", "Visitors often think that it rains in London every day. It doesn't. In fact, Paris gets about as much rain in a year. So why do the English talk about it so much? Because the weather changes all the time, whereas in many countries it stays the same for weeks. You can leave home in sunglasses and come back in a boat. As a result, everyone has something to say, and nobody can be wrong. It's the perfect subject to start a conversation with a stranger, even though you'll never see them again. So next time someone says 'lovely day, isn't it?', don't look at the sky. Just say yes.", "Les visiteurs pensent souvent qu'il pleut à Londres tous les jours. C'est faux. En fait, Paris reçoit à peu près autant de pluie en un an. Alors pourquoi les Anglais en parlent-ils autant ? Parce que le temps change sans arrêt, alors que dans beaucoup de pays il reste le même pendant des semaines. On peut partir de chez soi en lunettes de soleil et revenir en bateau. Résultat, tout le monde a quelque chose à dire, et personne ne peut avoir tort. C'est le sujet parfait pour engager la conversation avec un inconnu, même si on ne le reverra jamais. Alors la prochaine fois que quelqu'un dit « belle journée, n'est-ce pas ? », ne regarde pas le ciel. Dis simplement oui.",
          `Pourquoi les Anglais parlent-ils tant du temps ? | Il change tout le temps | Il pleut tous les jours | Ils détestent la pluie
Que faut-il répondre à « lovely day, isn't it? » ? | Oui | Qu'il va pleuvoir | Rien`),
      }),
      lecon("vacances-7", "Les plats du coin", "the place where we ate", {
        n: [
          note("Tu connais who et which. Voici deux cousins : <b>where</b> pour un lieu et <b>when</b> pour un moment. <b>The café where we met</b> = le café <b>où</b> on s'est rencontrés. <b>The day when I arrived</b> = le jour <b>où</b> je suis arrivé. En français c'est « où » dans les deux cas, l'anglais, lui, distingue.", "That's the restaurant where we had lunch.", "C'est le restaurant où on a déjeuné.",
            t("This is the village ___ my father was born.", "C'est le village où mon père est né.", "where"),
            q("« Le jour où il a neigé » :", "the day when it snowed | the day where it snowed | the day which it snowed", "Un moment : when.")),
          note("<b>Whose</b> = dont le, dont la : <b>the man whose dog ate my lunch</b> (l'homme dont le chien a mangé mon déjeuner). Comme mon, ma, mes, il colle au nom, sans « the ». C'est le mot parfait pour les ragots !", "I met a woman whose brother is a chef.", "J'ai rencontré une femme dont le frère est chef.",
            t("The man ___ car was stolen is my neighbour.", "L'homme dont on a volé la voiture est mon voisin.", "whose"),
            o("C'est la fille dont la mère est actrice.", "She's the girl whose mother is an actress.", "who")),
        ],
        mots: `local food | cuisine locale | Try the local food. | Goûte la cuisine locale.
speciality | spécialité | Fish soup is their speciality. | La soupe de poisson est leur spécialité.
seafood | fruits de mer | I'm allergic to seafood. | Je suis allergique aux fruits de mer.
prawn | crevette | One prawn costs two pounds! | Une crevette coûte deux livres !
mussels | moules | We ate mussels by the port. | On a mangé des moules près du port.
oyster | huître | I ate an oyster by mistake. | J'ai mangé une huître par erreur.
grilled | grillé | I'll have the grilled fish. | Je vais prendre le poisson grillé.
raw | cru | Is it raw? | C'est cru ?
flavour | goût, parfum | What flavour is it? | C'est à quel parfum ?
bitter | amer | This coffee is bitter. | Ce café est amer.
sour | acide, aigre | The sauce is a bit sour. | La sauce est un peu acide.
spoonful | cuillerée | Just one spoonful of sugar. | Juste une cuillerée de sucre.
market stall | étal de marché | She has a market stall. | Elle tient un étal au marché.
bakery | boulangerie | The bakery opens at five. | La boulangerie ouvre à cinq heures.
feast | festin | It was a real feast. | C'était un vrai festin.
starving | affamé | Hurry up, I'm starving! | Dépêche-toi, je meurs de faim !
leftovers | restes | We ate the leftovers for breakfast. | On a mangé les restes au petit-déjeuner.
chef | chef cuisinier | My compliments to the chef. | Mes compliments au chef.
homemade | fait maison | The bread is homemade. | Le pain est fait maison.
wine tasting | dégustation de vin | We went to a wine tasting. | On est allés à une dégustation de vin.
hangover | gueule de bois | He's got a hangover. | Il a la gueule de bois.
bring back | rapporter | What did you bring back? | Qu'est-ce que tu as rapporté ?`,
        d: dial("Le restaurant sans menu", 1.25, "A=meghane,B=jack", `
A | Do you remember the place where we had that amazing soup? | Tu te souviens de l'endroit où on a mangé cette soupe incroyable ?
B | The one with the chef whose moustache fell in it? | Celui avec le chef dont la moustache est tombée dedans ?
A | It wasn't a real moustache! | Ce n'était pas une vraie moustache !
B | That doesn't make it better, Méghane. | Ce n'est pas mieux pour autant, Méghane.
A | The seafood was so fresh! | Les fruits de mer étaient tellement frais !
B | Mine was still moving. | Le mien bougeait encore.
A | And the day when we left, he gave us a present. | Et le jour où on est partis, il nous a fait un cadeau.
B | The moustache. I've still got it. | La moustache. Je l'ai encore.`,
          `Qu'est-ce qui est tombé dans la soupe ? | Une fausse moustache | Une cuillère | Une crevette
Quel cadeau ont-ils reçu ? | La moustache | Une recette | Une bouteille`),
        l: lect("Le carnet d'un gourmand", "Day one: I found a bakery where the bread is still made by hand. The owner, whose name is Dolores, told me I was too thin. I like her. Day two: we visited the market. A man who sells oysters offered me one. I'd never eaten a raw oyster before. I won't do it again. Day three: Dolores invited us to dinner. There were eleven people, one tiny table and a mountain of grilled fish. That was the evening when I understood something. I don't remember the museums I've visited. But I remember every table where someone gave me more bread.", "Jour un : j'ai trouvé une boulangerie où le pain est encore fait à la main. La patronne, qui s'appelle Dolores, m'a dit que j'étais trop maigre. Je l'aime bien. Jour deux : on a visité le marché. Un homme qui vend des huîtres m'en a offert une. Je n'avais jamais mangé d'huître crue. Je ne recommencerai pas. Jour trois : Dolores nous a invités à dîner. Il y avait onze personnes, une table minuscule et une montagne de poisson grillé. C'est le soir où j'ai compris quelque chose. Je ne me souviens pas des musées que j'ai visités. Mais je me souviens de chaque table où quelqu'un m'a redonné du pain.",
          `Qu'a pensé l'auteur de l'huître ? | Il n'en mangera plus | C'était délicieux | Il en a acheté dix
De quoi se souvient-il le mieux ? | Des repas partagés | Des musées | Des paysages`),
      }),
      lecon("vacances-8", "Le retour", "I wish I was still there", {
        n: [
          note("<b>I wish + passé</b> = j'aimerais bien que ce soit vrai… mais ça ne l'est pas. <b>I wish I was on the beach</b> (je suis au bureau, hélas). Le verbe recule au passé pour montrer que c'est un rêve. Comme en français : « si seulement j'<i>étais</i> à la plage ».", "I wish I had more holidays.", "J'aimerais avoir plus de vacances.",
            t("I wish I ___ speak Italian. (pouvoir)", "J'aimerais savoir parler italien.", "could"),
            q("Il pleut. Tu rêves de soleil :", "I wish it was sunny. | I wish it is sunny. | I wish it will sunny.", "Le verbe recule au passé.")),
          note("Certains verbes veulent <b>-ing</b> derrière : <b>enjoy, miss, finish, avoid, can't stand, don't mind</b>. D'autres veulent <b>to</b> : <b>want, hope, decide, plan, promise</b>. <b>I miss swimming</b> in the sea. <b>I hope to go</b> back. Pas de règle magique : retiens le verbe avec son compagnon.", "I miss waking up without an alarm.", "Me réveiller sans réveil me manque.",
            t("I enjoy ___ in the sea. (swim)", "J'aime nager dans la mer.", "swimming"),
            t("We decided ___ a day longer. (stay)", "On a décidé de rester un jour de plus.", "to stay")),
        ],
        mots: `i wish | j'aimerais, si seulement | I wish you were here. | J'aimerais que tu sois là.
holiday blues | blues du retour de vacances | I've got the holiday blues. | J'ai le blues du retour de vacances.
back to work | retour au travail | It's back to work tomorrow. | Demain, retour au travail.
can't stand | ne pas supporter | I can't stand Monday mornings. | Je ne supporte pas les lundis matin.
hope to | espérer (faire) | I hope to go back one day. | J'espère y retourner un jour.
make plans | faire des projets | We love to make plans. | On adore faire des projets.
save up | économiser | I need to save up for Japan. | Il faut que j'économise pour le Japon.
recharge | se ressourcer, recharger | It was a chance to recharge. | C'était l'occasion de se ressourcer.
fly by | passer très vite (temps) | Holidays always fly by. | Les vacances passent toujours trop vite.
jet lag | décalage horaire | Jet lag makes me grumpy. | Le décalage horaire me rend grognon.
grumpy | grognon | Why are you so grumpy? | Pourquoi tu es si grognon ?
photo album | album photo | I'm making a photo album. | Je fais un album photo.
fridge magnet | aimant de frigo | She gave me a fridge magnet. | Elle m'a offert un aimant de frigo.
once in a lifetime | unique dans une vie | It was a once in a lifetime trip. | C'était un voyage unique dans une vie.
worth visiting | qui vaut la visite | The castle is worth visiting. | Le château vaut la visite.
highlight | le meilleur moment | The highlight was the boat trip. | Le meilleur moment, c'était le tour en bateau.
adventurous | aventureux | I'm not very adventurous. | Je ne suis pas très aventureux.
broaden | élargir | Travel can broaden your mind. | Voyager peut ouvrir l'esprit.
local people | les gens du coin | The local people were so kind. | Les gens du coin étaient si gentils.
unforgettable | inoubliable | It was an unforgettable night. | C'était une nuit inoubliable.
exaggerate | exagérer | You exaggerate, as always. | Tu exagères, comme toujours.
one day | un jour | One day, I'll live by the sea. | Un jour, je vivrai au bord de la mer.`,
        d: dial("Lundi matin", 1.25, "A=meghane,B=callum", `
A | I wish I was still on the beach. | J'aimerais être encore à la plage.
B | You've been back for eleven minutes. | Tu es rentrée depuis onze minutes.
A | I miss sleeping. I miss swimming. I even miss the seagull. | Dormir me manque. Nager me manque. Même le goéland me manque.
B | You've got four hundred emails. | Tu as quatre cents mails.
A | I can't stand reading emails. | Je ne supporte pas de lire des mails.
B | And Owen wants to see you. He enjoyed watching your holiday video. | Et Owen veut te voir. Il a bien aimé regarder ta vidéo de vacances.
A | Oh, did he? | Ah oui ?
B | He's decided to make one too. With the horse. | Il a décidé d'en faire une aussi. Avec le cheval.`,
          `Que ressent Méghane ? | Le blues du retour | La joie de rentrer | La peur de l'avion
Quelle idée a eue Owen ? | Faire une vidéo avec son cheval | Partir en vacances | Annuler les congés`),
        r: redac("Le récit de voyage", 50, "Raconte un voyage, vrai ou inventé, à quelqu'un qui n'y était pas : plante le décor (was/were …ing), raconte un problème (suddenly, had…), dis comment ça s'est terminé, et finis par ce qui te manque ou ce que tu espères.", [
          ["Plante le décor avec was / were + -ing", "\\b(was|were) \\w+ing\\b", "The sun was shining."],
          ["Fais arriver le problème", "\\b(suddenly|all of a sudden|when|but then|to make matters worse|unfortunately)\\b", "Suddenly, the engine stopped."],
          ["Explique avec had + participe", "\\bhad (not |already |never |just )?\\w+(ed|en|t|ne|n|d|k|p|e|m)\\b", "I had forgotten the map."],
          ["Dis comment ça s'est terminé", "\\b(in the end|finally|luckily|thankfully|eventually)\\b", "In the end, we laughed."],
          ["Dis ce qui te manque ou ce que tu espères", "\\b(i miss|i wish|i hope|one day|i would love|i want to go back)\\b", "I hope to go back one day."],
        ], "Last June, we were driving along the coast of Scotland. The sun was shining and we were singing very badly. Suddenly, the car stopped. I had forgotten to get petrol! We waited for an hour. Luckily, an old man stopped with his tractor and took us to his farm. We had tea with his whole family. In the end, it was the highlight of our trip. I miss that place, and I hope to go back one day.", "En juin dernier, on roulait le long de la côte écossaise. Le soleil brillait et on chantait très mal. Soudain, la voiture s'est arrêtée. J'avais oublié de prendre de l'essence ! On a attendu une heure. Heureusement, un vieux monsieur s'est arrêté avec son tracteur et nous a emmenés à sa ferme. On a pris le thé avec toute sa famille. Finalement, ça a été le meilleur moment de notre voyage. Cet endroit me manque, et j'espère y retourner un jour."),
      }),
    ],
    mission: {
      titre: "Mission : raconte-moi tout !", lieu: "Sur la plage de Harbourton", role: "en vacances (enfin)",
      lignes: [
        dit("Hey! Nice to see you without a computer! Have you ever been to this beach before?", "Coucou ! Ça fait plaisir de te voir sans ordinateur ! Tu étais déjà venu sur cette plage ?"),
        choix(["No, I haven't. It's absolutely gorgeous!", "Isn't it? I used to come here every summer. So, tell me about your last holiday!", "N'est-ce pas ? Je venais ici tous les étés. Alors, raconte-moi tes dernières vacances !"],
          ["Yes, I came here two years ago.", "So you know about the seagulls. Good. So, tell me about your last holiday!", "Donc tu es au courant pour les goélands. Bien. Alors, raconte-moi tes dernières vacances !"],
          ["!Yes, I have come here two years ago.", "Two years ago closes the door!", "Ago fixe le moment : prétérit → I came here two years ago."]),
        libre("Dis où tu es allé (I went…, We stayed…)", "\\b(went|stayed|spent|travelled|traveled|visited|drove|flew|was in|were in|camped)\\b", "I went to Ireland with my sister.", "Ooh, I love that! What was the weather like?", "Oh, j'adore ! Il faisait quel temps ?"),
        choix(["It rained every day, but we had fun despite the rain.", "That's the best kind of holiday! And did anything go wrong?", "Ce sont les meilleures vacances ! Et il y a eu un problème ?"],
          ["!It rained, but we had fun despite of the rain.", "So close! Despite travels alone.", "Despite, sans of : despite the rain."],
          ["It was so hot that we slept outside.", "Under the stars? So romantic! And did anything go wrong?", "Sous les étoiles ? Trop romantique ! Et il y a eu un problème ?"]),
        libre("Raconte un problème (I was …ing when…, ou I had lost…)", "\\b(was|were) \\w+ing\\b|\\bhad (\\w+ )?\\w+|\\b(lost|forgot|missed|stole|broke|fell|hurt)\\b", "We were driving when the car broke down.", "No way! What did you do?", "C'est pas vrai ! Vous avez fait quoi ?"),
        choix(["A man whose tractor was huge took us to his farm.", "This story gets better and better! Did you stay there?", "Cette histoire est de mieux en mieux ! Vous êtes restés là-bas ?"],
          ["!A man who his tractor was huge took us to his farm.", "I can see the tractor! But the grammar needs a push.", "Dont le tracteur = whose tractor."],
          ["We hitchhiked. It took five hours!", "Five hours! Did you walk or did you dance?", "Cinq heures ! Vous avez marché ou vous avez dansé ?"]),
        dit("When I was a child, my brothers and I used to sleep in a caravan right here. What did you use to do in the summer?", "Quand j'étais petite, mes frères et moi, on dormait dans une caravane juste ici. Et toi, tu faisais quoi l'été ?"),
        libre("Parle de ton enfance avec « used to »", "\\bused to \\w+", "I used to play football with my cousins.", "How sweet! I can imagine you, tiny and very serious.", "Trop mignon ! Je t'imagine, tout petit et très sérieux."),
        choix(["I wish I was seven again.", "Me too! But at seven, we couldn't buy three ice creams. Come on, my treat!", "Moi aussi ! Mais à sept ans, on ne pouvait pas acheter trois glaces. Allez, c'est moi qui offre !"],
          ["!I wish I am seven again.", "Dreams go back one step!", "Après I wish, le verbe recule : I wish I was."],
          ["Watch out! That seagull is looking at your ice cream.", "Nooo! Not again! RUN!", "Nooon ! Pas encore ! COURS !"]),
      ],
    },
  });
})();
