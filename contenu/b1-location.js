// Vague 4, Harbourton (B1), quartier 5 : l'agence de location de voitures. Kristen tient le comptoir.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_B1 ||= []).push({
    id: "location", nom: "La Location de voitures", situation: "Louer, le contrat, la route", niveau: "B1",
    guide: "manon", dessin: "location", couleur: "#d2492a",
    bonjour: ["Good morning! From trains to cars: it's still me!", "J'ai quitté le quai pour le comptoir. Ici, on apprend à louer une voiture, à poser des questions poliment, à comprendre un contrat et à rouler à gauche sans pleurer."],
    lecons: [
      lecon("location-1", "Au comptoir", "I'd rather have a small one", {
        n: [
          note("Pour dire ta préférence du moment : <b>I'd rather + verbe</b> (sans to !). <b>I'd rather take the small car</b> = je préférerais prendre la petite. Pour comparer : <b>I'd rather walk than drive</b> (plutôt marcher que conduire). Et pour refuser poliment : <b>I'd rather not</b> (je préfère pas).", "I'd rather have an automatic car.", "Je préférerais une voiture automatique.",
            t("I'd ___ pay by card.", "Je préférerais payer par carte.", "rather"),
            q("« Je préférerais rester ici » :", "I'd rather stay here. | I'd rather to stay here. | I rather staying here.", "Would rather + verbe tout nu.")),
          note("<b>Prefer</b> marche autrement : <b>I prefer + -ing / nom + to</b>. <b>I prefer driving to flying</b> = je préfère conduire <b>à</b> prendre l'avion. Donc : rather… <b>than</b>, mais prefer… <b>to</b>. Deux équipes, deux maillots.", "I prefer small cars to big ones.", "Je préfère les petites voitures aux grosses.",
            t("I prefer trains ___ planes.", "Je préfère les trains aux avions.", "to"),
            q("Complète : I'd rather walk ___ take a taxi.", "than | to | that", "Rather va avec than.")),
        ],
        mots: `vehicle | véhicule | Which vehicle did you book? | Quel véhicule avez-vous réservé ?
driving licence | permis de conduire | Can I see your driving licence? | Je peux voir votre permis de conduire ?
rental | location (le fait de louer) | The rental includes insurance. | La location comprend l'assurance.
automatic | automatique | Do you have an automatic car? | Vous avez une voiture automatique ?
gearbox | boîte de vitesses | It has a manual gearbox. | Elle a une boîte manuelle.
unlimited mileage | kilométrage illimité | Is it with unlimited mileage? | C'est avec kilométrage illimité ?
additional driver | conducteur supplémentaire | Is there an additional driver? | Y a-t-il un conducteur supplémentaire ?
mandatory | obligatoire | Insurance is mandatory. | L'assurance est obligatoire.
valid | valable | Your card is no longer valid. | Votre carte n'est plus valable.
signature here | signature ici | I need your signature here. | Il me faut votre signature ici.
initial | parapher | Please initial every page. | Paraphez chaque page, s'il vous plaît.
terms and conditions | conditions générales | Nobody reads the terms and conditions. | Personne ne lit les conditions générales.
small print | petits caractères | Always read the small print. | Lis toujours les petits caractères.
excess | franchise (assurance) | The excess is five hundred pounds. | La franchise est de cinq cents livres.
cover | couvrir | Does it cover the tyres? | Est-ce que ça couvre les pneus ?
fuel | carburant | Fuel is not included. | Le carburant n'est pas compris.
petrol | essence | It takes petrol, not diesel. | Elle roule à l'essence, pas au diesel.
tank | réservoir | Bring it back with a full tank. | Ramenez-la avec le réservoir plein.
pick-up point | lieu de retrait | The pick-up point is outside. | Le lieu de retrait est dehors.
drop off | déposer, rendre | Where can I drop off the car? | Où puis-je rendre la voiture ?
hidden cost | frais caché | Is there any hidden cost? | Y a-t-il des frais cachés ?
estate car | break (voiture) | An estate car has more space. | Un break a plus de place.`,
        d: dial("Petite, moyenne ou énorme", 1.2, "A=manon,B=owen", `
A | Good morning. You booked a small car, is that right? | Bonjour. Vous avez réservé une petite voiture, c'est bien ça ?
B | Yes, but I'd rather have something bigger. | Oui, mais je préférerais quelque chose de plus grand.
A | How many people are travelling? | Combien de personnes voyagent ?
B | Just me. And Gerald. | Juste moi. Et Gérald.
A | Would you like to add Gerald as an additional driver? | Vous voulez ajouter Gérald comme conducteur supplémentaire ?
B | I'd rather not. He's a horse. | Je préfère pas. C'est un cheval.
A | I see. Does Gerald prefer petrol or diesel? | Je vois. Gérald préfère l'essence ou le diesel ?
B | He prefers carrots. | Il préfère les carottes.`,
          `Pourquoi Owen veut-il plus grand ? | Pour emmener son cheval | Pour sa famille | Pour ses valises
Gérald sera-t-il conducteur supplémentaire ? | Non | Oui | Kristen n'a pas demandé`),
        r: redac("Une demande de location", 35, "Écris un mail à une agence pour louer une voiture : dis quand et pour combien de temps, dis ce que tu préférerais (I'd rather…), pose une question sur le prix ou l'assurance, et termine poliment.", [
          ["Dis que tu veux louer une voiture", "\\b(rent|hire|book|reserve)\\b", "I'd like to rent a car."],
          ["Dis pour combien de temps", "\\b(for|from) (\\w+ )?(\\w+ )?(day|days|week|weeks|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december)\\b", "I need it for five days."],
          ["Dis ce que tu préférerais", "\\b(would rather|prefer)\\b", "I'd rather have an automatic."],
          ["Pose une question sur le prix ou l'assurance", "\\b(insurance|price|cost|deposit|included|excess|fuel|much)\\b", "Is the insurance included?"],
        ], "Dear Sir or Madam, I would like to rent a car for five days, from Monday to Friday. I'd rather have a small one, because I'm not used to driving on the left. Is the insurance included in the price? I would also like to add an additional driver. Kind regards, Alex", "Madame, Monsieur, je voudrais louer une voiture pour cinq jours, de lundi à vendredi. J'en préférerais une petite, parce que je n'ai pas l'habitude de conduire à gauche. L'assurance est-elle comprise dans le prix ? Je voudrais aussi ajouter un conducteur supplémentaire. Cordialement, Alex"),
      }),
      lecon("location-2", "Et si ça m'arrivait ?", "If I broke down, I would…", {
        n: [
          note("Pour <b>imaginer</b>, l'anglais fait comme nous : <b>If + prétérit, would + verbe</b>. If I <b>had</b> more money, I <b>would</b> take the big one = si j'<i>avais</i> plus d'argent, je <i>prendrais</i> la grosse. Jamais de would juste après if !", "If I won the lottery, I would buy a van.", "Si je gagnais au loto, j'achèterais un van.",
            t("If I ___ a car, I would drive you. (avoir)", "Si j'avais une voiture, je te conduirais.", "had"),
            q("Quelle phrase est juste ?", "If it rained, we would stay here. | If it would rain, we stay here. | If it rained, we will stay here.", "If + passé, puis would.")),
          note("La différence avec le vrai futur : <b>If it rains, I'll stay</b> (ça peut vraiment arriver demain) et <b>If I were a bird, I would fly</b> (c'est un rêve). Avec be, on dit souvent <b>were</b> pour tout le monde : if I <b>were</b> rich. Tu peux aussi demander : <b>What would you do if…?</b>", "What would you do if the car broke down?", "Tu ferais quoi si la voiture tombait en panne ?",
            q("Tu vas sûrement sortir demain. Que dis-tu ?", "If it's sunny, I'll go out. | If it was sunny, I would go out. | If it will be sunny, I go out.", "Possible et proche : présent + will."),
            t("What ___ you do if you lost your key?", "Tu ferais quoi si tu perdais ta clé ?", "would")),
        ],
        mots: `flat tyre | pneu crevé | We've got a flat tyre. | On a un pneu crevé.
spare wheel | roue de secours | There's no spare wheel! | Il n'y a pas de roue de secours !
tow truck | dépanneuse | The tow truck took two hours. | La dépanneuse a mis deux heures.
roadside | bord de la route | We waited by the roadside. | On a attendu au bord de la route.
breakdown cover | assistance dépannage | Does the price include breakdown cover? | Le prix comprend l'assistance dépannage ?
jump leads | câbles de démarrage | Have you got any jump leads? | Vous avez des câbles de démarrage ?
petrol station | station-service | The next petrol station is far. | La prochaine station-service est loin.
overheat | surchauffer | The engine started to overheat. | Le moteur a commencé à surchauffer.
rescue | secourir, secours | Someone came to rescue us. | Quelqu'un est venu nous secourir.
stranded | bloqué, en rade | We were stranded in the snow. | On était bloqués dans la neige.
imagine | imaginer | Imagine that you're alone. | Imagine que tu es seul.
lottery | loto | He won the lottery twice. | Il a gagné au loto deux fois.
react | réagir | How did she react? | Comment elle a réagi ?
in that case | dans ce cas | In that case, call us. | Dans ce cas, appelez-nous.
suppose | supposer | I suppose you're right. | Je suppose que tu as raison.
unlikely | peu probable | It's unlikely, but possible. | C'est peu probable, mais possible.
risk | risque | I don't want to take the risk. | Je ne veux pas prendre le risque.
replacement car | voiture de remplacement | You'll get a replacement car. | Vous aurez une voiture de remplacement.
hotline | numéro d'urgence | Call the hotline day or night. | Appelez le numéro d'urgence jour et nuit.
in the middle of nowhere | au milieu de nulle part | We stopped in the middle of nowhere. | On s'est arrêtés au milieu de nulle part.
hopefully | avec un peu de chance | Hopefully, it won't rain. | Avec un peu de chance, il ne pleuvra pas.
worst case | au pire | Worst case, we sleep in the car. | Au pire, on dort dans la voiture.`,
        d: dial("Les questions de Hannah", 1.2, "A=hannah,B=manon", `
A | What would happen if I had a flat tyre? | Il se passerait quoi si je crevais ?
B | You would call our hotline, and we would come. | Vous appelleriez notre numéro d'urgence, et on viendrait.
A | And if I had no signal? | Et si je n'avais pas de réseau ?
B | You would walk to the nearest house. | Vous marcheriez jusqu'à la maison la plus proche.
A | And if there was a wolf in the house? | Et s'il y avait un loup dans la maison ?
B | In that case, madam, I would come myself. | Dans ce cas, madame, je viendrais moi-même.
A | Really? What would you do? | Vraiment ? Vous feriez quoi ?
B | I would ask him to sign the contract. | Je lui demanderais de signer le contrat.`,
          `Que faire en cas de crevaison ? | Appeler le numéro d'urgence | Changer la roue soi-même | Rentrer à pied
Que ferait Kristen avec le loup ? | Elle lui ferait signer le contrat | Elle partirait en courant | Elle appellerait la police`),
        r: redac("Si j'étais libre", 40, "Imagine : on te prête un van pour un mois, et tu as de l'argent. Écris où tu irais, avec qui, ce que tu ferais là-bas, et ce que tu ferais si le van tombait en panne.", [
          ["Commence par une phrase avec If + passé", "\\bif (i|we|someone|somebody|the van|it|the car|my friend) (had|were|was|got|could|won|broke|lent)\\b", "If I had a van, I would go to Scotland."],
          ["Dis où tu irais, avec would", "\\bwould (\\w+ )?(go|drive|travel|visit|start|leave|take|cross|see)\\b", "I would drive to Norway."],
          ["Dis avec qui", "\\b(with|alone|my (best )?(friend|friends|wife|husband|brother|sister|dog|family|mum|dad|parents|son|daughter|cat|girlfriend|boyfriend|partner))\\b", "I'd go with my brother."],
          ["Dis ce que tu ferais en cas de panne", "\\b(broke down|break down|breaks down|flat tyre|stopped|problem)\\b", "If it broke down, I would sleep in a field."],
        ], "If I had a van for a month, I would drive to Norway with my best friend. We would sleep near the lakes, and we would cook on a campfire every evening. I would take a lot of photos, and I wouldn't look at my emails. If the van broke down, I would put on my walking boots and I would say hello to the sheep.", "Si j'avais un van pendant un mois, j'irais en Norvège avec mon meilleur ami. On dormirait près des lacs, et on cuisinerait au feu de camp tous les soirs. Je prendrais beaucoup de photos, et je ne regarderais pas mes mails. Si le van tombait en panne, je mettrais mes chaussures de marche et je dirais bonjour aux moutons."),
      }),
      lecon("location-3", "Le tour de la voiture", "the wheel, the boot, the bonnet", {
        n: [
          note("Avant de partir, on fait le tour et on signale les défauts avec <b>There's… / It looks… / It seems…</b>. <b>It looks + adjectif</b> (elle a l'air vieille), <b>It looks like + nom</b> (on dirait une rayure). <b>It seems to be</b> marche aussi, plus sérieux.", "It looks like a scratch on the door.", "On dirait une rayure sur la portière.",
            t("That looks ___ a dent.", "On dirait une bosse.", "like"),
            q("« Elle a l'air neuve » :", "It looks new. | It looks like new car. | It looks newly.", "Look + adjectif, tout simplement.")),
          note("<b>Too</b>, <b>enough</b> et leur place : <b>too small</b> (trop petit), <b>big enough</b> (assez grand : enough <b>après</b> l'adjectif), mais <b>enough space</b> (assez de place : enough <b>avant</b> le nom). Et la suite se met avec to : too small <b>to sleep</b> in.", "The boot isn't big enough for four suitcases.", "Le coffre n'est pas assez grand pour quatre valises.",
            q("« Assez grand » :", "big enough | enough big | too big", "Enough passe derrière l'adjectif."),
            o("Il n'y a pas assez de place.", "There isn't enough space.", "too")),
        ],
        mots: `steering wheel | volant | The steering wheel is on the right. | Le volant est à droite.
brake | frein, freiner | Your foot is on the brake. | Ton pied est sur le frein.
accelerator | accélérateur | Take your foot off the accelerator. | Lève le pied de l'accélérateur.
clutch | embrayage | An automatic has no clutch. | Une automatique n'a pas d'embrayage.
gear | vitesse (rapport) | Which gear are you in? | Tu es en quelle vitesse ?
windscreen | pare-brise | There's a bird on the windscreen. | Il y a un oiseau sur le pare-brise.
wipers | essuie-glaces | Turn on the wipers! | Mets les essuie-glaces !
headlights | phares | Your headlights are off. | Tes phares sont éteints.
indicator | clignotant | Use your indicator, please. | Mets ton clignotant, s'il te plaît.
horn | klaxon | Don't use the horn at night. | N'utilise pas le klaxon la nuit.
bonnet | capot | There's smoke under the bonnet. | Il y a de la fumée sous le capot.
number plate | plaque d'immatriculation | Write down the number plate. | Note la plaque d'immatriculation.
bumper | pare-chocs | The front bumper is broken. | Le pare-chocs avant est cassé.
tyre | pneu | This tyre looks flat. | Ce pneu a l'air à plat.
passenger side | côté passager | You're on the passenger side. | Tu es du côté passager.
rear | arrière | The rear window won't open. | La vitre arrière ne s'ouvre pas.
handbrake | frein à main | Is the handbrake on? | Le frein à main est mis ?
adjust | régler, ajuster | Adjust your mirrors first. | Règle d'abord tes rétroviseurs.
inspect | inspecter | We always inspect the car together. | On inspecte toujours la voiture ensemble.
spot | repérer | Did you spot the scratch? | Tu as repéré la rayure ?
roof rack | barres de toit | Can we have a roof rack? | On peut avoir des barres de toit ?
child seat | siège enfant | A child seat is free. | Le siège enfant est gratuit.`,
        d: dial("Trois rayures et un oiseau", 1.2, "A=manon,B=callum", `
A | Let's walk around the car together. Can you see any damage? | Faisons le tour de la voiture ensemble. Vous voyez des dégâts ?
B | There's something here. It looks like a scratch. | Il y a quelque chose ici. On dirait une rayure.
A | Well spotted. I'll write it down. | Bien vu. Je le note.
B | And this is a dent, on the rear bumper. | Et ça, c'est une bosse, sur le pare-chocs arrière.
A | Correct. Anything on the windscreen? | Exact. Quelque chose sur le pare-brise ?
B | A bird. A big one. It looks angry. | Un oiseau. Un gros. Il a l'air fâché.
A | That's not damage. That's Steven. He comes with the car. | Ce n'est pas un dégât. C'est Steven. Il est fourni avec la voiture.`,
          `Où se trouve la bosse ? | Sur le pare-chocs arrière | Sur le capot | Sur la portière
Qui est Steven ? | Un oiseau | Le mécanicien | Le patron`),
        l: lect("Le mail de Callum", "Hi Kristen, just a quick message about the car. You asked me to report any problem, so here is my list. One: the horn works, but only when I turn left. Two: the boot isn't big enough for my guitar, so it's travelling on the passenger seat, with its seat belt on. Three: the indicator makes a noise like a duck. My daughter loves it. Four: Steven followed us for eleven miles. He seems to be happy. He's sitting on the roof now, and he won't let me open the door. What should I do? Callum. PS: Is there an extra charge for birds?", "Salut Kristen, juste un petit message au sujet de la voiture. Vous m'aviez demandé de signaler tout problème, alors voici ma liste. Un : le klaxon marche, mais seulement quand je tourne à gauche. Deux : le coffre n'est pas assez grand pour ma guitare, donc elle voyage sur le siège passager, ceinture attachée. Trois : le clignotant fait un bruit de canard. Ma fille adore. Quatre : Steven nous a suivis pendant dix-huit kilomètres. Il a l'air content. Il est assis sur le toit maintenant, et il ne me laisse pas ouvrir la portière. Que dois-je faire ? Callum. PS : y a-t-il un supplément pour les oiseaux ?",
          `Où voyage la guitare ? | Sur le siège passager | Dans le coffre | Sur le toit
Pourquoi Callum ne peut-il pas entrer dans la voiture ? | L'oiseau l'en empêche | Il a perdu la clé | La portière est cassée`),
      }),
      lecon("location-4", "Rouler à gauche", "You must give way", {
        n: [
          note("Trois niveaux d'obligation. <b>Must / have to</b> = obligé. <b>Mustn't</b> = interdit ! <b>Don't have to</b> = pas obligé (tu peux, si tu veux). Le piège est là : You <b>mustn't</b> park here (interdit) mais You <b>don't have to</b> park here (rien ne t'y force). Tu risques l'amende dans un seul cas.", "You mustn't use your phone while driving.", "Il est interdit d'utiliser son téléphone en conduisant.",
            q("Le parking est gratuit le dimanche. Donc…", "you don't have to pay | you mustn't pay | you must pay", "Pas obligé, mais pas interdit."),
            t("You ___ drive on the right in England! (interdit)", "Il est interdit de rouler à droite en Angleterre !", "mustn't", "must not", "can't", "cannot")),
          note("Pour parler des règles : <b>be allowed to</b> (avoir le droit de). <b>Are we allowed to park here?</b> = on a le droit de se garer ici ? Et au passé, « il a fallu » devient <b>had to</b> : We <b>had to</b> pay a fine. Must n'a pas de passé, il envoie have to à sa place.", "We had to stop at every roundabout.", "On a dû s'arrêter à chaque rond-point.",
            t("Are we ___ to turn left here?", "On a le droit de tourner à gauche ici ?", "allowed"),
            t("Yesterday, I ___ to take the bus.", "Hier, j'ai dû prendre le bus.", "had")),
        ],
        mots: `roundabout | rond-point | Take the second exit at the roundabout. | Prends la deuxième sortie au rond-point.
give way | céder le passage | You must give way to the right. | Il faut céder le passage à droite.
speed limit | limitation de vitesse | What's the speed limit here? | Quelle est la limitation de vitesse ici ?
speeding | excès de vitesse | He got a fine for speeding. | Il a eu une amende pour excès de vitesse.
speed camera | radar | There's a speed camera after the bridge. | Il y a un radar après le pont.
motorway | autoroute | Learners can't use the motorway alone. | Les débutants ne peuvent pas prendre l'autoroute seuls.
lane | voie, petite route | You're in the wrong lane. | Tu es sur la mauvaise voie.
overtake | doubler, dépasser | Don't overtake on the left. | Ne double pas par la gauche.
pedestrian | piéton | A pedestrian crossed without looking. | Un piéton a traversé sans regarder.
zebra crossing | passage piéton | Stop at the zebra crossing. | Arrête-toi au passage piéton.
junction | intersection, sortie | Leave the motorway at junction nine. | Quitte l'autoroute à la sortie neuf.
one-way street | rue à sens unique | It's a one-way street! | C'est une rue à sens unique !
dead end | impasse | This road is a dead end. | Cette route est une impasse.
lorry | camion | We're stuck behind a lorry. | On est coincés derrière un camion.
cyclist | cycliste | Leave space for the cyclist. | Laisse de la place au cycliste.
double yellow lines | doubles lignes jaunes | You can't park on double yellow lines. | On ne peut pas se garer sur les doubles lignes jaunes.
parking meter | parcmètre | The parking meter only takes coins. | Le parcmètre ne prend que les pièces.
slow down | ralentir | Slow down, there's a school. | Ralentis, il y a une école.
speed up | accélérer | Don't speed up now! | N'accélère pas maintenant !
pull over | se ranger sur le côté | The police told me to pull over. | La police m'a dit de me ranger.
break the law | enfreindre la loi | I'd never break the law. | Je n'enfreindrais jamais la loi.
drink-driving | alcool au volant | Drink-driving can cost you your licence. | L'alcool au volant peut te coûter ton permis.`,
        d: dial("Le premier rond-point", 1.25, "A=manon,B=leo", `
A | Right. You're in the UK, so you have to stay on the left. | Bon. Vous êtes au Royaume-Uni, donc vous devez rester à gauche.
B | On the left. Easy. | À gauche. Facile.
A | At the roundabout, you must give way to the right. | Au rond-point, vous devez céder le passage à droite.
B | To the right. OK. Am I allowed to close my eyes? | À droite. D'accord. J'ai le droit de fermer les yeux ?
A | You mustn't close your eyes, Leo. | Il est interdit de fermer les yeux, Leo.
B | But I don't have to speak, do I? | Mais je ne suis pas obligé de parler, si ?
A | You don't have to. But please stop screaming. We're still in the car park. | Vous n'êtes pas obligé. Mais arrêtez de crier, s'il vous plaît. On est encore sur le parking.`,
          `À qui céder le passage dans un rond-point anglais ? | À ceux qui viennent de droite | À ceux qui viennent de gauche | À personne
Où se passe la scène ? | Sur le parking | Sur l'autoroute | Au rond-point`),
        l: lect("Conduire au Royaume-Uni", "Driving on the left is easier than you think. The driver sits on the right, so you're always near the middle of the road. That's the secret: if you are next to the grass, something is wrong. Distances and speed limits are in miles. A mile is about 1.6 kilometres, so 70 on the motorway means 112 kilometres per hour. You have to wear a seat belt, and you mustn't touch your phone, even at a red light. You don't have to pay on most motorways, but in central London there's a charge during the day. And one last thing: when a driver lets you pass, you're supposed to raise your hand to say thank you. If you don't, nobody will say anything. But everyone will remember.", "Conduire à gauche est plus facile que tu ne crois. Le conducteur est assis à droite, donc on est toujours près du milieu de la route. C'est ça, le secret : si tu es à côté de l'herbe, il y a un problème. Les distances et les limitations sont en miles. Un mile fait environ 1,6 kilomètre, donc 70 sur l'autoroute veut dire 112 kilomètres à l'heure. Il faut porter sa ceinture, et il est interdit de toucher à son téléphone, même au feu rouge. On n'a pas à payer sur la plupart des autoroutes, mais dans le centre de Londres il y a une taxe pendant la journée. Et une dernière chose : quand un conducteur te laisse passer, tu es censé lever la main pour dire merci. Si tu ne le fais pas, personne ne dira rien. Mais tout le monde s'en souviendra.",
          `Comment savoir qu'on roule du bon côté ? | Le conducteur est près du milieu de la route | Le conducteur est près de l'herbe | Il y a une flèche
Doit-on payer la plupart des autoroutes ? | Non | Oui | Seulement la nuit`),
      }),
      lecon("location-5", "Poser une question avec élégance", "Could you tell me where…?", {
        n: [
          note("Pour être poli, on emballe sa question : <b>Could you tell me…? Do you know…?</b> Et à l'intérieur, l'ordre redevient <b>normal</b>, sans do ni inversion : Where <b>is the station</b>? → Could you tell me where <b>the station is</b>? Comme en français : « où <i>est la gare</i> ? » → « savez-vous où <i>se trouve la gare</i> ? ».", "Do you know where the car park is?", "Vous savez où est le parking ?",
            o("Pouvez-vous me dire où sont les toilettes ?", "Could you tell me where the toilets are?", "do"),
            q("Quelle phrase est juste ?", "Do you know what time it closes? | Do you know what time does it close? | Do you know what time closes it?", "Dans l'emballage, pas de does.")),
          note("Quand la réponse est oui ou non, on emballe avec <b>if</b> (ou <b>whether</b>, plus élégant) : Is it far? → <b>Do you know if it's far?</b> Et I wonder marche pareil : <b>I was wondering if you could help me</b>, c'est la politesse en costume.", "I was wondering if you had a bigger car.", "Je me demandais si vous aviez une voiture plus grande.",
            t("Do you know ___ there's a petrol station near here?", "Vous savez s'il y a une station-service près d'ici ?", "if", "whether"),
            q("Is the museum open? → Could you tell me…", "if the museum is open? | is the museum open? | if is the museum open?", "If + ordre normal.")),
        ],
        mots: `whether | si (oui ou non) | I don't know whether it's true. | Je ne sais pas si c'est vrai.
sat nav | GPS (voiture) | The sat nav is wrong again. | Le GPS se trompe encore.
route | itinéraire | Which route is faster? | Quel itinéraire est le plus rapide ?
shortcut | raccourci | I know a shortcut. | Je connais un raccourci.
diversion | déviation | There's a diversion in the town centre. | Il y a une déviation dans le centre-ville.
road works | travaux | The road works never end. | Les travaux ne finissent jamais.
signpost | panneau indicateur | Follow the signpost to the lake. | Suis le panneau vers le lac.
roughly | à peu près | It takes roughly an hour. | Ça prend à peu près une heure.
exactly where | exactement où | Tell me exactly where you are. | Dis-moi exactement où tu es.
nearest | le plus proche | Where's the nearest garage? | Où est le garage le plus proche ?
mile | mile (1,6 km) | It's only a mile away. | C'est à un mile seulement.
in the distance | au loin | You can see the sea in the distance. | On voit la mer au loin.
past the church | après l'église | It's just past the church. | C'est juste après l'église.
turn around | faire demi-tour | We need to turn around. | Il faut faire demi-tour.
recalculate | recalculer | It has to recalculate the journey. | Il doit recalculer le trajet.
trust | faire confiance à | Don't trust your phone. | Ne fais pas confiance à ton téléphone.
ferry | ferry | Do you know when the ferry leaves? | Vous savez quand part le ferry ?
narrow | étroit | The road is very narrow. | La route est très étroite.
wide | large | The river is wide here. | La rivière est large ici.
steep | raide, en pente | The hill is really steep. | La colline est vraiment raide.
landmark | point de repère | The tower is a good landmark. | La tour est un bon point de repère.
passer-by | passant | A passer-by showed us the way. | Un passant nous a montré le chemin.`,
        d: dial("Le GPS de travers", 1.25, "A=callum,B=walter", `
A | Excuse me, I was wondering if you could help us. | Excusez-moi, je me demandais si vous pouviez nous aider.
B | That depends. Are you lost? | Ça dépend. Vous êtes perdus ?
A | A little. Do you know where the castle is? | Un peu. Vous savez où est le château ?
B | Yes. | Oui.
A | Could you tell me how to get there? | Pourriez-vous me dire comment y aller ?
B | I wouldn't start from here. | À votre place, je ne partirais pas d'ici.
A | But we are here. | Mais on est ici.
B | That's your first mistake. | C'est votre première erreur.`,
          `Que cherche Callum ? | Le château | La gare | Un garage
L'homme est-il très utile ? | Non, pas du tout | Oui, il explique tout | Il ne parle pas anglais`),
        r: redac("Le message au propriétaire", 35, "Tu as loué une maison à la campagne et tu arrives ce soir en voiture. Écris un message poli au propriétaire avec trois questions emballées (Could you tell me…, Do you know if…, I was wondering…) : le chemin, le parking, la clé.", [
          ["Demande le chemin poliment", "\\b(tell me|let me know|explain|do you know|wondering) (us )?(how|where|which|if|the way)\\b", "Could you tell me how to get there?"],
          ["Demande où se garer", "\\bpark(ing)?\\b", "Do you know if we can park near the house?"],
          ["Demande pour la clé", "\\bkeys?\\b", "I was wondering where the key is."],
          ["Dis à quelle heure tu arrives", "\\b(arrive|arriving|be there|get there|around|about|at) (\\w+ )*(\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|noon|midnight|pm|tonight|this evening)\\b", "We'll arrive around eight."],
        ], "Hello Mrs Reed, we're arriving tonight, around eight. Could you tell me how to get to the house after the village? Our sat nav doesn't know your road. Do you know if we can park in front of the gate? And I was wondering where the key is. Thank you so much, see you soon! Alex", "Bonjour Mme Reed, on arrive ce soir, vers huit heures. Pourriez-vous me dire comment aller jusqu'à la maison après le village ? Notre GPS ne connaît pas votre route. Savez-vous si on peut se garer devant le portail ? Et je me demandais où est la clé. Merci beaucoup, à bientôt ! Alex"),
      }),
      lecon("location-6", "L'accrochage", "I was hit by a van", {
        n: [
          note("Pour raconter un accident, tu mélanges tes deux outils : le <b>décor</b> en was -ing et le <b>choc</b> au prétérit. I <b>was waiting</b> at the lights when a van <b>hit</b> me. Et si on ne sait pas qui, ou si c'est toi la victime : le passif, <b>I was hit</b> (j'ai été percuté).", "I was turning left when a van hit me.", "Je tournais à gauche quand une camionnette m'a percuté.",
            t("My car ___ hit by a bus.", "Ma voiture a été percutée par un bus.", "was"),
            q("Complète : I ___ when the dog crossed.", "was driving slowly | drove slowly already | have driven slowly", "Le décor : was + -ing.")),
          note("Pour les objets que quelqu'un d'autre répare pour toi, tu connais have it repaired. Pour les ennuis, même recette : <b>I had my phone stolen</b> = on m'a volé mon téléphone. Et pour les gestes : <b>by myself</b>, <b>himself</b>, <b>herself</b>… (moi-même, lui-même). <b>He hurt himself</b> = il s'est blessé.", "Luckily, nobody hurt themselves.", "Heureusement, personne ne s'est blessé.",
            t("She hurt ___ when she fell.", "Elle s'est blessée en tombant.", "herself"),
            q("« On m'a volé mon vélo » :", "I had my bike stolen. | I had stolen my bike. | I stole my bike.", "Have + objet + participe. Sinon, c'est toi le voleur !")),
        ],
        mots: `myself | moi-même | I changed the wheel myself. | J'ai changé la roue moi-même.
yourself | toi-même, vous-même | Did you hurt yourself? | Tu t'es blessé ?
himself | lui-même, se | He looked at himself in the mirror. | Il s'est regardé dans le miroir.
herself | elle-même, se | She taught herself to drive. | Elle a appris à conduire toute seule.
themselves | eux-mêmes, se | They introduced themselves. | Ils se sont présentés.
bump into | rentrer dans, tomber sur | You never bump into a small one. | On ne rentre jamais dans un petit arbre.
witness | témoin | Is there a witness? | Y a-t-il un témoin ?
swerve | faire une embardée | I had to swerve to avoid a cat. | J'ai dû faire une embardée pour éviter un chat.
skid | déraper | Cars skid on ice. | Les voitures dérapent sur la glace.
reverse | reculer, marche arrière | I had to reverse down the lane. | J'ai dû reculer dans la ruelle.
collision | collision | It was a small collision. | C'était une petite collision.
at fault | en tort | I wasn't at fault. | Je n'étais pas en tort.
responsible for | responsable de | Who's responsible for this? | Qui est responsable de ça ?
exchange details | échanger ses coordonnées | We stopped to exchange details. | On s'est arrêtés pour échanger nos coordonnées.
unhurt | indemne | The driver was unhurt. | Le conducteur était indemne.
shaken | secoué, choqué | I'm fine, just a bit shaken. | Ça va, juste un peu secoué.
in shock | en état de choc | She was in shock. | Elle était en état de choc.
airbag | airbag | The airbag saved him. | L'airbag l'a sauvé.
police report | rapport de police | You need a police report. | Il vous faut un rapport de police.
minor | mineur, léger | It's only minor damage. | Ce ne sont que des dégâts légers.
sketch | croquis | Draw a sketch of the accident. | Faites un croquis de l'accident.
brake suddenly | freiner brusquement | The bus had to brake suddenly. | Le bus a dû freiner brusquement.`,
        d: dial("C'est l'arbre qui a commencé", 1.25, "A=manon,B=owen", `
A | Can you tell me what happened? | Vous pouvez me dire ce qui s'est passé ?
B | I was driving very slowly when a tree hit me. | Je roulais très lentement quand un arbre m'a percuté.
A | A tree hit you. Was the tree moving? | Un arbre vous a percuté. L'arbre bougeait ?
B | It was windy. | Il y avait du vent.
A | Was anyone hurt? | Quelqu'un a été blessé ?
B | Only my feelings. The tree was unhurt. | Seulement mes sentiments. L'arbre est indemne.
A | Is there a witness? | Il y a un témoin ?
B | Gerald. But he refuses to talk. | Gérald. Mais il refuse de parler.`,
          `Dans quoi Owen est-il rentré ? | Un arbre | Un bus | Un mur
Qui est le seul témoin ? | Son cheval | Un piéton | Un policier`),
        r: redac("Le constat", 45, "Tu as eu un petit accrochage, sans blessé, avec une voiture de location. Écris ce qui s'est passé pour l'assurance : quand et où, ce que tu faisais (was …ing), ce que l'autre a fait, les dégâts, et s'il y a un témoin.", [
          ["Dis quand et où", "\\b(yesterday|this morning|on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)|at (\\d+|\\w+ o clock|noon)|last)\\b", "On Monday, at four o'clock, in Bridge Street."],
          ["Dis ce que tu faisais (was …ing)", "\\b(was|were) (\\w+ )?\\w+ing\\b", "I was waiting at the traffic lights."],
          ["Raconte le choc au prétérit", "\\b(hit|crashed|bumped|scratched|skidded|swerved|reversed|braked)\\b", "A lorry hit my car."],
          ["Décris les dégâts", "\\b(damage|damaged|broken|scratch|dent|bumper|door|headlight|mirror)\\b", "The rear bumper is broken."],
          ["Parle du témoin ou des blessés", "\\b(witness|witnesses|hurt|injured|unhurt|saw|nobody|no one)\\b", "A pedestrian saw everything."],
        ], "On Monday, at four o'clock, I was waiting at the traffic lights in Bridge Street. It was raining. Suddenly, a lorry skidded and hit my car. Nobody was hurt. The rear bumper is broken and there is a dent on the boot. The other driver was very polite, and we exchanged details. A pedestrian saw everything. Here is her phone number.", "Lundi, à quatre heures, j'attendais au feu dans Bridge Street. Il pleuvait. Soudain, un camion a dérapé et a percuté ma voiture. Personne n'a été blessé. Le pare-chocs arrière est cassé et il y a une bosse sur le coffre. L'autre conducteur était très poli, et on a échangé nos coordonnées. Une piétonne a tout vu. Voici son numéro de téléphone."),
      }),
      lecon("location-7", "À ta place", "If I were you…", {
        n: [
          note("Pour donner un conseil avec tact : <b>If I were you, I would…</b> = si j'étais toi, je… C'est la même grammaire que le rêve (if + passé, would), parce que je ne suis pas toi ! Autres outils : <b>You'd better + verbe</b> (tu ferais mieux de…), plus pressant.", "If I were you, I'd take the insurance.", "À ta place, je prendrais l'assurance.",
            t("If I ___ you, I would leave now.", "À ta place, je partirais maintenant.", "were", "was"),
            q("« Tu ferais mieux de ralentir » :", "You'd better slow down. | You better to slow down. | You'd better slowing down.", "Had better + verbe tout nu.")),
          note("<b>As long as</b> = tant que, à condition que : You can come <b>as long as</b> you don't sing. <b>Unless</b>, tu connais : sauf si. Et <b>in case</b> = au cas où. Dans les trois, on parle du futur mais le verbe reste au <b>présent</b>, exactement comme après if.", "You can borrow it as long as you bring it back.", "Tu peux l'emprunter du moment que tu le ramènes.",
            t("Take an umbrella in case it ___. (rain)", "Prends un parapluie au cas où il pleuvrait.", "rains"),
            q("Complète : You can drive ___ you're careful.", "as long as | unless | in case", "À condition que : as long as.")),
        ],
        mots: `you'd better | tu ferais mieux de | You'd better check the tyres. | Tu ferais mieux de vérifier les pneus.
if i were you | à ta place | If I were you, I'd say no. | À ta place, je dirais non.
as long as | tant que, du moment que | As long as it works, I'm happy. | Tant que ça marche, je suis content.
convertible | décapotable | Bring a convertible and a raincoat. | Prends une décapotable et un imperméable.
rush hour | heure de pointe | Avoid the rush hour. | Évite l'heure de pointe.
rest area | aire de repos | We slept at a rest area. | On a dormi sur une aire de repos.
toll road | route à péage | Is it a toll road? | C'est une route à péage ?
fill up | faire le plein | Fill up before the mountains. | Fais le plein avant les montagnes.
keep left | rester à gauche | Remember to keep left. | N'oublie pas de rester à gauche.
black ice | verglas | Watch out for black ice. | Attention au verglas.
sheep | mouton | There's a sheep on the road. | Il y a un mouton sur la route.
deer | cerf, biche | A deer is heavy! | Un cerf, c'est lourd !
hedge | haie | He parked in a hedge. | Il s'est garé dans une haie.
emergency kit | kit d'urgence | Keep an emergency kit in the boot. | Garde un kit d'urgence dans le coffre.
torch | lampe de poche | I need a torch to see. | J'ai besoin d'une lampe de poche pour voir.
sensible | raisonnable | Be sensible, take a coat. | Sois raisonnable, prends un manteau.
reckless | imprudent | He's a reckless driver. | C'est un conducteur imprudent.
confident | sûr de soi | I'm not confident in the city. | Je ne suis pas sûr de moi en ville.
warn | prévenir, avertir | I did warn you! | Je t'avais prévenu !
take turns | se relayer | We take turns driving. | On se relaie pour conduire.
fall asleep at the wheel | s'endormir au volant | It's easy to fall asleep at the wheel. | C'est facile de s'endormir au volant.
better safe than sorry | mieux vaut prévenir que guérir | I took two maps. Better safe than sorry! | J'ai pris deux cartes. Mieux vaut prévenir que guérir !`,
        d: dial("La décapotable", 1.3, "A=meghane,B=manon", `
A | I want the red convertible! | Je veux la décapotable rouge !
B | If I were you, I'd take the grey one. | À ta place, je prendrais la grise.
A | Kristen, nobody looks at a grey car. | Kristen, personne ne regarde une voiture grise.
B | You're going to Scotland. In November. | Tu vas en Écosse. En novembre.
A | As long as I've got a scarf, I'm fine. | Du moment que j'ai une écharpe, ça va.
B | You'd better take a towel too. | Tu ferais mieux de prendre une serviette aussi.
A | You're so sensible. Do you ever have fun? | Tu es tellement raisonnable. Ça t'arrive de t'amuser ?
B | Yes. When people come back and say "you were right". | Oui. Quand les gens reviennent et disent « tu avais raison ».`,
          `Quelle voiture veut Bell ? | La décapotable rouge | La grise | Un van
Quand Kristen s'amuse-t-elle ? | Quand on lui donne raison | Quand elle conduit | Quand il pleut`),
        l: lect("Carte postale d'Écosse", "Dear Kristen, you were right. It started to rain eleven minutes after I left. The roof got stuck, so I drove forty miles with an umbrella. A policeman stopped me, not because of my speed, but because he wanted a photo. If I were you, I'd be laughing right now. I know you are. Last night there was black ice, so I slept at a farm. In the morning, there were nine sheep in the car. They were warm and quiet, and they smelled better than Owen's horse. I'll be back on Friday, unless they need the car. Love, Bell. PS: I'm keeping the towel.", "Chère Kristen, tu avais raison. Il a commencé à pleuvoir onze minutes après mon départ. Le toit s'est coincé, alors j'ai roulé soixante-cinq kilomètres avec un parapluie. Un policier m'a arrêtée, pas à cause de ma vitesse, mais parce qu'il voulait une photo. À ta place, je serais en train de rire. Je sais que tu ris. Hier soir il y avait du verglas, alors j'ai dormi dans une ferme. Le matin, il y avait neuf moutons dans la voiture. Ils étaient chauds et calmes, et ils sentaient meilleur que le cheval d'Owen. Je rentre vendredi, sauf s'ils ont besoin de la voiture. Bises, Bell. PS : je garde la serviette.",
          `Pourquoi le policier l'a-t-il arrêtée ? | Il voulait une photo | Elle roulait trop vite | Elle roulait à droite
Où a-t-elle dormi ? | Dans une ferme | Dans la voiture | À l'hôtel`),
      }),
      lecon("location-8", "La grande route", "By Friday, we'll have…", {
        n: [
          note("Le grand rangement des futurs. <b>Décidé là, tout de suite</b> : will (I'll drive!). <b>Déjà prévu dans la tête</b> : going to (I'm going to see the lake). <b>Déjà dans l'agenda, avec quelqu'un</b> : présent continu (We're leaving at six). <b>Horaire officiel</b> : présent simple (The ferry leaves at nine).", "We're leaving at six, and the ferry leaves at nine.", "On part à six heures, et le ferry part à neuf heures.",
            q("On sonne à la porte. Tu proposes :", "I'll go! | I'm going to go! | I go!", "Décidé à l'instant : will."),
            q("L'horaire du train :", "It leaves at 7:10. | It's going to leave at 7:10. | It will leaving at 7:10.", "Horaire officiel : présent simple.")),
          note("Can n'a pas de futur : on dit <b>will be able to</b> (pourra). <b>We'll be able to see the whales</b>. Must non plus : <b>will have to</b> (devra). Ce sont les doublures qui jouent quand la vedette est absente.", "You'll be able to park for free.", "Tu pourras te garer gratuitement.",
            t("We'll be ___ to swim there.", "On pourra se baigner là-bas.", "able"),
            t("You'll ___ to drive on Sunday.", "Il faudra que tu conduises dimanche.", "have")),
        ],
        mots: `be able to | être capable de, pouvoir | Will you be able to come? | Tu pourras venir ?
road trip | voyage en voiture | We're planning a road trip. | On prépare un voyage en voiture.
scenic | pittoresque, panoramique | Let's take the scenic road. | Prenons la route panoramique.
itinerary | programme de voyage | Our itinerary is on the fridge. | Notre programme est sur le frigo.
whale | baleine | We might see a whale. | On verra peut-être une baleine.
detour | détour | It's worth a detour. | Ça vaut un détour.
stopover | étape, escale | We'll make a stopover in York. | On fera une étape à York.
carsick | malade en voiture | My son gets carsick. | Mon fils est malade en voiture.
fresh air | air frais | I need some fresh air. | J'ai besoin d'air frais.
stretch your legs | se dégourdir les jambes | Stop here and stretch your legs. | Arrête-toi ici et dégourdis-toi les jambes.
sing along | chanter en même temps | Everyone knows the words, so sing along! | Tout le monde connaît les paroles, alors chante !
glove compartment | boîte à gants | The map is in the glove compartment. | La carte est dans la boîte à gants.
snacks for the road | de quoi grignoter en route | I bought snacks for the road. | J'ai acheté de quoi grignoter en route.
are we nearly there | on arrive bientôt | Dad, are we nearly there? | Papa, on arrive bientôt ?
bed and breakfast | chambre d'hôtes | We're staying in a bed and breakfast. | On loge dans une chambre d'hôtes.
countless | innombrable | There are countless lakes. | Il y a d'innombrables lacs.
straightforward | simple, direct | The journey is straightforward. | Le trajet est simple.
wander | flâner, se balader | I love to wander through old streets. | J'adore flâner dans les vieilles rues.
valley | vallée | The road crosses the valley. | La route traverse la vallée.
peak | sommet | There's snow on the peak. | Il y a de la neige au sommet.
sooner or later | tôt ou tard | We'll arrive sooner or later. | On arrivera tôt ou tard.
safe journey | bon voyage | Safe journey, and call me! | Bon voyage, et appelle-moi !`,
        d: dial("Le programme de Kristen", 1.3, "A=manon,B=emilie,C=kira", `
A | We're leaving at 6:05. The ferry leaves at 9:40. | On part à 6 h 05. Le ferry part à 9 h 40.
B | Will we be able to stop for coffee? | On pourra s'arrêter pour un café ?
A | You'll be able to stop at 7:30, for eleven minutes. | Vous pourrez vous arrêter à 7 h 30, pendant onze minutes.
C | I'm going to run while you drink. | Moi, je vais courir pendant que vous buvez.
B | And toilets? | Et les toilettes ?
A | Those are in the itinerary, page four. | C'est dans le programme, page quatre.
B | Kristen, it's a holiday, not a train! | Kristen, ce sont des vacances, pas un train !
A | Fine. I'll give you twelve minutes. | D'accord. Je vous donne douze minutes.`,
          `À quelle heure part le ferry ? | À 9 h 40 | À 6 h 05 | À 7 h 30
Que fera Kira pendant la pause ? | Elle courra | Elle dormira | Elle boira un café`),
        r: redac("Le programme du road trip", 50, "Tu organises un voyage en voiture de trois jours avec des amis. Écris-leur le programme : l'heure de départ, ce que vous allez faire chaque jour, ce que vous pourrez voir, ce qu'il faudra emporter, et un conseil (If I were you…).", [
          ["Donne l'heure de départ", "\\b(leave|leaving|meet|meeting|start|starting|set off)\\b", "We're leaving at seven."],
          ["Dis ce que vous allez faire (going to)", "\\bgoing to \\w+", "On Saturday, we're going to visit a castle."],
          ["Dis ce que vous pourrez faire (will be able to)", "\\bwill be able to\\b", "We'll be able to see dolphins."],
          ["Dis ce qu'il faudra faire ou prendre (will have to / need)", "\\b(will have to|will need|you need to|do not forget|bring|must)\\b", "You'll have to bring a warm coat."],
          ["Donne un conseil", "\\b(if i were you|you had better|had better|you should)\\b", "If I were you, I'd bring earplugs."],
        ], "Hi everyone! Here's the plan. We're leaving on Friday at seven. On the first day, we're going to drive along the coast, and we'll be able to swim if it's warm. On Saturday, we're going to visit an old castle. On Sunday, we'll wander around the market before we come back. You'll have to bring a warm coat and some music. If I were you, I'd bring earplugs too: Tom snores. I can't wait!", "Salut tout le monde ! Voici le programme. On part vendredi à sept heures. Le premier jour, on va rouler le long de la côte, et on pourra se baigner s'il fait bon. Samedi, on va visiter un vieux château. Dimanche, on flânera au marché avant de rentrer. Il faudra apporter un manteau chaud et de la musique. À votre place, j'apporterais aussi des bouchons d'oreilles : Tom ronfle. J'ai hâte !"),
      }),
    ],
    mission: {
      titre: "Mission : loue ta voiture", lieu: "Harbour Car Hire, comptoir 1", role: "au comptoir de location",
      lignes: [
        dit("Good morning, welcome to Harbour Car Hire. Yes, it's me. Trains were too easy. How can I help you?", "Bonjour, bienvenue chez Harbour Car Hire. Oui, c'est moi. Les trains, c'était trop facile. Que puis-je faire pour vous ?"),
        libre("Dis que tu voudrais louer une voiture, et pour combien de temps", "\\b(rent|hire|book|need|like|want|reserve)\\b.*\\b(car|van|vehicle|one|automatic|convertible)\\b|\\b(day|days|week|weekend)\\b", "I'd like to rent a car for three days, please.", "Certainly. Would you rather have a manual or an automatic?", "Bien sûr. Vous préférez une manuelle ou une automatique ?"),
        choix(["I'd rather have an automatic, please.", "Good choice. One less thing to think about on the left side!", "Bon choix. Une chose de moins à gérer quand on roule à gauche !"],
          ["!I'd rather to have an automatic, please.", "Rather travels light!", "Would rather + verbe sans to."],
          ["Manual is fine. I prefer driving to sleeping.", "Very funny. Please do both, but not together.", "Très drôle. Faites les deux, mais pas en même temps."]),
        dit("The insurance is included, but the excess is five hundred pounds. Any questions about the contract?", "L'assurance est comprise, mais la franchise est de cinq cents livres. Des questions sur le contrat ?"),
        libre("Pose une question emballée : Could you tell me… / Do you know if…", "\\b(tell me|do you know|wondering|let me know) (if|whether|what|where|when|how|who|which|is|why)\\b", "Could you tell me if the tyres are covered?", "What a beautiful question. Yes, everything is on page two.", "Quelle belle question. Oui, tout est en page deux."),
        choix(["What would happen if I broke down?", "You would call the hotline, and I would send someone.", "Vous appelleriez le numéro d'urgence, et j'enverrais quelqu'un."],
          ["!What would happen if I would break down?", "No would after if, please.", "If + passé : if I broke down."],
          ["What would happen if I met a sheep?", "You would wait. They always win.", "Vous attendriez. Ils gagnent toujours."]),
        dit("Let's check the car. Look at the door, please.", "Vérifions la voiture. Regardez la portière, s'il vous plaît."),
        libre("Signale un défaut (There's a… / It looks like…)", "\\b(there is|looks like|i can see|it looks|there are|it seems|i see)\\b", "It looks like a scratch.", "Well done. I'll write it down, so you won't have to pay for it.", "Bravo. Je le note, comme ça vous n'aurez pas à la payer."),
        dit("And at a roundabout in the UK?", "Et dans un rond-point au Royaume-Uni ?"),
        choix(["I have to give way to the right.", "Perfect. Here are your keys. If I were you, I'd leave before the rush hour.", "Parfait. Voici vos clés. À votre place, je partirais avant l'heure de pointe."],
          ["!I don't have to give way to anyone.", "Please give me back the keys.", "Don't have to = pas obligé. Or là, c'est obligatoire : I have to give way to the right."],
          ["I must slow down and give way to the right.", "Even better. Safe journey, and keep left!", "Encore mieux. Bon voyage, et restez à gauche !"]),
      ],
    },
  });
})();
