// Vague 5, Brightwell (B2), quartier 4 : la rédaction du Daily. Émilie est rédactrice en chef.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_B2 ||= []).push({
    id: "actus", nom: "Les Actualités", situation: "Lire et écrire de vrais articles", niveau: "B2",
    guide: "emilie", dessin: "actus", couleur: "#3d7be0",
    bonjour: ["Hold the front page! No, wait. Hold my coffee.", "Je suis rédactrice en chef, maintenant. Oui, moi ! Ici, on lit de vrais articles, on démêle les nuances, et on écrit le nôtre. Attention, je relis tout."],
    lecons: [
      lecon("actus-1", "On dit qu'il est mort", "He is said to be rich", {
        n: [
          note("Quand un journal ne veut pas s'engager : <b>He is said to be</b> rich (on le dit riche). <b>She is believed to have left</b> (on pense qu'elle est partie). La recette : personne + <b>is said / thought / believed / known + to + verbe</b>. Pour le passé : <b>to have + participe</b>.", "The painting is believed to be a fake.", "On pense que le tableau est un faux.",
            q("« On le dit très malade » :", "He is said to be very ill. | He says to be very ill. | It is said him very ill."),
            t("The thief is thought to ___ left the country.", "On pense que le voleur a quitté le pays.", "have")),
          note("Variante avec it : <b>It is said that</b> he's rich. <b>It has been reported that…</b> (on rapporte que). <b>It is expected to</b> rain (on s'attend à). C'est notre « on » de journaliste : quelqu'un le dit, mais qui ? Mystère.", "It is thought that the fire started in the kitchen.", "On pense que le feu est parti de la cuisine.",
            q("Which one is the most careful?", "It is alleged that he stole it. | He stole it. | He's a thief.", "Alleged = on l'accuse, sans preuve."),
            t("Prices ___ expected to rise.", "On s'attend à une hausse des prix.", "are")),
        ],
        mots: `is said to | on dit que… | The house is said to be haunted. | On dit que la maison est hantée.
allegedly | prétendument | He allegedly stole a train. | Il aurait volé un train.
haunted | hanté | We slept in a haunted hotel. | On a dormi dans un hôtel hanté.
editor | rédacteur en chef | The editor wants it by noon. | La rédactrice en chef le veut avant midi.
column | chronique, colonne | She writes a weekly column. | Elle écrit une chronique hebdomadaire.
columnist | chroniqueur | He's a famous columnist. | C'est un chroniqueur célèbre.
tabloid | tabloïd | A tabloid paid for the photo. | Un tabloïd a payé la photo.
coverage | couverture (médiatique) | The coverage was unfair. | La couverture médiatique était injuste.
breaking point | point de rupture | The hospital is at breaking point. | L'hôpital est au point de rupture.
ongoing | en cours | The investigation is ongoing. | L'enquête est en cours.
unconfirmed | non confirmé | It's an unconfirmed report. | C'est une information non confirmée.
witness statement | déposition de témoin | The witness statement is strange. | La déposition du témoin est étrange.
insider | source interne | An insider told us everything. | Une source interne nous a tout dit.
leaked | divulgué, fuité | The leaked email was real. | Le mail divulgué était vrai.
wealth | richesse | Nobody knows where his wealth comes from. | Personne ne sait d'où vient sa richesse.
mysterious | mystérieux | A mysterious woman bought it. | Une mystérieuse femme l'a acheté.
vanish | disparaître | How can a bus vanish? | Comment un bus peut-il disparaître ?
missing person | personne disparue | It's a missing person case. | C'est une affaire de personne disparue.
last seen | vu pour la dernière fois | He was last seen in a bakery. | Il a été vu pour la dernière fois dans une boulangerie.
search party | équipe de recherche | A search party left at dawn. | Une équipe de recherche est partie à l'aube.
dawn | aube | They arrived at dawn. | Ils sont arrivés à l'aube.
authorities | autorités | The authorities remain silent. | Les autorités restent silencieuses.
remain | rester | Many questions remain. | Beaucoup de questions restent.`,
        d: dial("Le bus disparu", 1.5, "A=emilie,B=owen", `
A | What have we got for tomorrow? | Qu'est-ce qu'on a pour demain ?
B | A missing bus. It was last seen on Mill Road at dawn. | Un bus disparu. Il a été vu pour la dernière fois sur Mill Road à l'aube.
A | How can a bus vanish? | Comment un bus peut-il disparaître ?
B | The driver is thought to have fallen in love. | On pense que le chauffeur est tombé amoureux.
A | Says who? | Qui dit ça ?
B | An insider. His mother. | Une source interne. Sa mère.
A | Is it confirmed? | C'est confirmé ?
B | The bus has been seen outside a church in Scotland. | Le bus a été vu devant une église en Écosse.
A | With flowers on it? | Avec des fleurs dessus ?
B | And forty-one passengers in the front row. | Et quarante et un passagers au premier rang.`,
          `Where is the bus? | At a wedding in Scotland | In a river | At the garage
Qui est la « source interne » ? | La mère du chauffeur | La police | Un passager`),
        l: lect("Le milliardaire du 14", "When Arthur Pell died last month at the age of 91, his neighbours collected money for his funeral. He was known to be poor. He wore the same coat for thirty years, and he was often seen looking for bread behind the supermarket. Yesterday, his lawyer opened the will. Mr Pell is now believed to have owned eleven buildings in the city, including the one he lived in. He is said to have raised the rent only once, by one pound, and to have apologised in writing. The entire street has been left to the people who live in it, provided that they feed the pigeons. It is not known where the money came from. 'He told me once that he'd been lucky with a horse,' says the woman from number 12. 'I thought he meant a real one.'", "Quand Arthur Pell est mort le mois dernier à l'âge de 91 ans, ses voisins ont réuni de l'argent pour ses obsèques. On le savait pauvre. Il a porté le même manteau pendant trente ans, et on le voyait souvent chercher du pain derrière le supermarché. Hier, son avocat a ouvert le testament. On pense maintenant que M. Pell possédait onze immeubles en ville, dont celui où il habitait. On dit qu'il n'a augmenté le loyer qu'une seule fois, d'une livre, et qu'il s'en est excusé par écrit. La rue entière a été léguée aux gens qui y habitent, à condition qu'ils nourrissent les pigeons. On ne sait pas d'où venait l'argent. « Il m'a dit un jour qu'il avait eu de la chance avec un cheval », dit la femme du numéro 12. « J'ai cru qu'il parlait d'un vrai cheval. »",
          `What was surprising about Mr Pell? | He was secretly rich | He hated his neighbours | He had a horse
À quelle condition les voisins héritent-ils ? | Nourrir les pigeons | Payer un loyer | Porter son manteau`),
      }),
      lecon("actus-2", "Il a dû se passer quelque chose", "must have, can't have, might have", {
        n: [
          note("Jouer au détective sur le passé : <b>must have + participe</b> = il a dû (presque sûr). <b>can't have</b> = il est impossible que. <b>might / may / could have</b> = il a peut-être. The road is wet: it <b>must have rained</b>.", "She must have forgotten her keys.", "Elle a dû oublier ses clés.",
            q("The lights are off. They ___ gone out.", "must have | can't have | should have"),
            t("He ___ have done it: he was in Spain! (impossible)", "Il ne peut pas l'avoir fait : il était en Espagne !", "can't", "couldn't", "cannot")),
          note("Ne confonds pas ces trois-là : he <b>must have paid</b> (il a dû payer, je suppose), he <b>had to pay</b> (il a été obligé), he <b>should have paid</b> (il aurait dû, il ne l'a pas fait). En français, « il a dû » mélange les deux premiers. L'anglais, non !", "He had to walk because the bus had left.", "Il a dû marcher parce que le bus était parti.",
            q("« Il a dû se tromper de porte » (je suppose) :", "He must have opened the wrong door. | He had to open the wrong door. | He should have opened the wrong door."),
            q("« J'ai dû attendre deux heures » :", "I had to wait two hours. | I must have wait two hours. | I should have waited two hours.")),
        ],
        mots: `must have | a dû (supposition) | You must have dreamt it. | Tu as dû le rêver.
theft | vol | The theft took four minutes. | Le vol a pris quatre minutes.
break-in | effraction | There was no sign of a break-in. | Il n'y avait aucun signe d'effraction.
security guard | agent de sécurité | The security guard was asleep. | L'agent de sécurité dormait.
CCTV | vidéosurveillance | The CCTV shows a tall man. | La vidéosurveillance montre un homme grand.
hostage | otage | Every hostage is safe. | Tous les otages sont sains et saufs.
ransom | rançon | They asked for a ransom. | Ils ont demandé une rançon.
smuggle | faire passer en contrebande | They smuggle cheese in guitars. | Ils passent du fromage en contrebande dans des guitares.
forgery | faux, contrefaçon | The letter is a forgery. | La lettre est un faux.
drug dealer | trafiquant de drogue | The drug dealer lived next door. | Le trafiquant habitait à côté.
gang | bande, gang | The gang wore clown masks. | La bande portait des masques de clown.
mask | masque | He took off his mask to sneeze. | Il a enlevé son masque pour éternuer.
weapon | arme | The weapon was a frozen fish. | L'arme était un poisson congelé.
gun | pistolet | It was only a toy gun. | Ce n'était qu'un pistolet en plastique.
gunshot | coup de feu | I thought I heard a gunshot. | J'ai cru entendre un coup de feu.
injury | blessure | It's only a minor injury. | Ce n'est qu'une blessure légère.
fatal | mortel | The mistake was almost fatal. | L'erreur a failli être mortelle.
unconscious | inconscient, évanoui | He was found unconscious. | On l'a retrouvé évanoui.
charge him with | l'inculper de | They may charge him with murder. | Ils vont peut-être l'inculper de meurtre.
plead guilty | plaider coupable | She decided to plead guilty. | Elle a décidé de plaider coupable.
jury | jury | The jury didn't believe him. | Le jury ne l'a pas cru.
verdict | verdict | The verdict is expected today. | On attend le verdict aujourd'hui.
on the run | en cavale | He's been on the run for a month. | Il est en cavale depuis un mois.`,
        d: dial("Le musée sans tableau", 1.55, "A=emilie,B=nadia", `
A | The alarm didn't ring? Then someone must have switched it off. | L'alarme n'a pas sonné ? Alors quelqu'un a dû l'éteindre.
B | The guard can't have done it. He was in hospital. | Le gardien ne peut pas l'avoir fait. Il était à l'hôpital.
A | The cleaner might have seen something. | L'agent d'entretien a peut-être vu quelque chose.
B | He says he heard someone singing. | Il dit qu'il a entendu quelqu'un chanter.
A | A thief who sings? | Un voleur qui chante ?
B | It could have been the radio. | Ça pouvait être la radio.
A | What was stolen? | Qu'est-ce qui a été volé ?
B | That's the strange part. Nothing was stolen. There's one more painting than before. | C'est ça qui est bizarre. Rien n'a été volé. Il y a un tableau de plus qu'avant.
A | Someone must have left it there! Oh, I love my job. | Quelqu'un a dû le laisser là ! Oh, j'adore mon métier.`,
          `What is strange about the case? | A painting was added | The guard sang | The alarm rang twice
Pourquoi le gardien est-il innocent ? | Il était à l'hôpital | Il était en vacances | Il l'a juré`),
        r: redac("L'enquête du frigo", 80, "Someone has eaten your lunch from the office fridge. Investigate! Décris la scène, fais une déduction presque sûre (must have), élimine un suspect (can't have), propose une possibilité (might have), et dis ce que tu aurais dû faire.", [
          ["Presque sûr : must have", "\\bmust have \\w+", "The thief must have been hungry."],
          ["Impossible : can't have", "\\b(can ?not|could not) have \\w+", "Iris can't have done it, because she's a vegetarian."],
          ["Possible : might / may / could have", "\\b(might|may|could) have \\w+", "Marcus might have seen something."],
          ["Ce que tu aurais dû faire", "\\bshould have \\w+", "I should have written my name on it."],
        ], "At 12.31, I opened the fridge and found an empty box with a note: 'Sorry.' My chicken curry had vanished. The thief must have been very hungry, because even the spoon was missing. Iris can't have done it, since she's been a vegetarian for ten years. Callum might have eaten it by mistake, as his box is the same colour, but he was in a meeting with the boss all morning. Then I noticed something on the boss's tie. It was yellow. The meeting must have been a long one! I should have written my name on the lid, or perhaps the word 'poison'. Tomorrow, I'll bring a very, very hot curry.", "À 12 h 31, j'ai ouvert le frigo et trouvé une boîte vide avec un mot : « Pardon. » Mon curry de poulet avait disparu. Le voleur devait avoir très faim, parce que même la cuillère manquait. Iris ne peut pas l'avoir fait, puisqu'elle est végétarienne depuis dix ans. Callum l'a peut-être mangé par erreur, vu que sa boîte est de la même couleur, mais il a été en réunion avec le chef toute la matinée. Puis j'ai remarqué quelque chose sur la cravate du chef. C'était jaune. La réunion a dû être longue ! J'aurais dû écrire mon nom sur le couvercle, ou peut-être le mot « poison ». Demain, j'apporterai un curry très, très épicé."),
      }),
      lecon("actus-3", "La Bourse a éternué", "a sharp rise, a slight fall", {
        n: [
          note("Décrire une courbe : verbe + adverbe, <b>prices rose sharply</b> (fortement), ou adjectif + nom, <b>a sharp rise in prices</b>. <b>Slightly / slight</b> (léger), <b>steadily / steady</b> (régulier), <b>suddenly / sudden</b>. Remarque : a rise <b>in</b> prices, <b>of</b> 5 %.", "There was a slight fall in sales.", "Il y a eu une légère baisse des ventes.",
            q("« Une forte hausse des prix » :", "a sharp rise in prices | a sharply rise of prices | a price sharp rising"),
            t("Prices have ___ steadily. (augmenter)", "Les prix ont augmenté régulièrement.", "risen", "increased", "gone up")),
          note("Les quantités qui piègent : <b>the number of</b> people <b>is</b> rising (le nombre… singulier), mais <b>a number of</b> people <b>are</b> angry (plusieurs… pluriel). <b>Few</b> = peu (triste), <b>a few</b> = quelques-uns (content). <b>Little</b> money / <b>a little</b> money : pareil.", "Few people read the whole article.", "Peu de gens lisent l'article en entier.",
            q("« J'ai quelques amis » (ça va) :", "I have a few friends. | I have few friends. | I have little friends."),
            q("The number of accidents ___ falling.", "is | are | have")),
        ],
        mots: `economy | économie | The economy is recovering. | L'économie se redresse.
stock market | la Bourse | The stock market fell on Monday. | La Bourse a chuté lundi.
invest in | investir dans | Never invest in a friend's bar. | N'investis jamais dans le bar d'un ami.
investor | investisseur | A foreign investor bought the club. | Un investisseur étranger a acheté le club.
interest rate | taux d'intérêt | The interest rate has doubled. | Le taux d'intérêt a doublé.
inflation | inflation | Inflation is slowing down. | L'inflation ralentit.
recession | récession | We're not in a recession yet. | On n'est pas encore en récession.
growth | croissance | Growth is slow this year. | La croissance est lente cette année.
sharply | fortement | Rents rose sharply. | Les loyers ont fortement augmenté.
steadily | régulièrement | Sales are growing steadily. | Les ventes augmentent régulièrement.
figure of | chiffre de | The figure of ten million is wrong. | Le chiffre de dix millions est faux.
bankrupt | en faillite | The airline went bankrupt. | La compagnie aérienne a fait faillite.
lay off | licencier (économique) | They'll lay off two hundred workers. | Ils vont licencier deux cents employés.
trade union | syndicat | The trade union called for a strike. | Le syndicat a appelé à la grève.
on strike | en grève | The bakers are on strike! | Les boulangers sont en grève !
minimum wage | salaire minimum | The minimum wage will go up. | Le salaire minimum va augmenter.
wage | salaire (horaire) | It's a fair wage. | C'est un salaire correct.
demand for | demande de | The demand for umbrellas is huge. | La demande de parapluies est énorme.
supply | offre, approvisionnement | The supply of milk is limited. | L'approvisionnement en lait est limité.
consumer | consommateur | The consumer always pays. | C'est toujours le consommateur qui paie.
afford to buy | avoir les moyens d'acheter | Who can afford to buy a house? | Qui a les moyens d'acheter une maison ?
property | biens immobiliers, propriété | Property is too expensive here. | L'immobilier est trop cher ici.
mortgage | crédit immobilier | We have a mortgage for twenty years. | On a un crédit immobilier sur vingt ans.`,
        d: dial("La crise du croissant", 1.55, "A=emilie,B=mark", `
A | Our economics expert is here. Mark, why are croissants so expensive? | Notre expert économie est là. Mark, pourquoi les croissants sont-ils si chers ?
B | There's been a sharp rise in the price of butter. | Il y a eu une forte hausse du prix du beurre.
A | How sharp? | Forte comment ?
B | Thirty percent in a year. And the demand is growing steadily. | Trente pour cent en un an. Et la demande augmente régulièrement.
A | So few people can afford breakfast? | Donc peu de gens peuvent s'offrir un petit déjeuner ?
B | A number of families have gone back to toast. | Un certain nombre de familles sont revenues aux tartines.
A | That's heartbreaking. What can we do? | C'est déchirant. Que peut-on faire ?
B | Invest in cows, Émilie. | Investir dans les vaches, Émilie.`,
          `Why are croissants expensive? | Butter costs more | Bakers are on strike | Nobody wants them
Que font certaines familles ? | Elles mangent des tartines | Elles achètent des vaches | Elles protestent`),
        l: lect("La semaine de quatre jours, un an après", "A year ago, sixty-one British companies gave their staff a strange present: every Friday off, for the same wage. The rule was simple: do the same work in four days. How? They cut the length of meetings, turned off their messages for two hours a day, and stopped copying everyone into every email. The results have just been published. Stress fell sharply. The number of days lost to illness dropped by about two thirds. Income stayed almost the same, and even rose slightly in some companies. Only a few firms have gone back to five days. Not everything was perfect, though. In some teams, Thursdays became exhausting, and customers complained about silent phones. 'It's not a holiday, it's a deal,' says one manager. 'Few people understand that at first. We don't work less. We waste less.'", "Il y a un an, soixante et une entreprises britanniques ont fait un drôle de cadeau à leur personnel : tous les vendredis libres, pour le même salaire. La règle était simple : faire le même travail en quatre jours. Comment ? Elles ont raccourci les réunions, coupé les messageries deux heures par jour, et arrêté de mettre tout le monde en copie de chaque mail. Les résultats viennent d'être publiés. Le stress a fortement baissé. Le nombre de jours perdus pour maladie a chuté d'environ deux tiers. Les revenus sont restés presque les mêmes, et ont même légèrement augmenté dans certaines entreprises. Seules quelques-unes sont revenues à cinq jours. Tout n'était pas parfait, cependant. Dans certaines équipes, les jeudis sont devenus épuisants, et des clients se sont plaints de téléphones muets. « Ce n'est pas un congé, c'est un contrat », dit un responsable. « Peu de gens le comprennent au début. On ne travaille pas moins. On gaspille moins. »",
          `How did companies save time? | Shorter meetings and fewer messages | Longer days | More employees
Quel a été un des inconvénients ? | Des jeudis épuisants | Des salaires plus bas | Plus de malades`),
      }),
      lecon("actus-4", "Santé : que dit vraiment l'étude ?", "Having slept badly, he…", {
        n: [
          note("Les articles raccourcissent avec <b>-ing</b> : <b>Feeling</b> tired, she went home (= parce qu'elle était fatiguée). Pour une action finie avant : <b>Having finished</b>, he left (ayant fini). Et au passif, le participe seul : <b>Built</b> in 1900, the hospital is too small (construit en 1900).", "Having read the study, I stopped worrying.", "Ayant lu l'étude, j'ai arrêté de m'inquiéter.",
            q("« Construit en 1920, le pont est fragile » :", "Built in 1920, the bridge is fragile. | Building in 1920, the bridge is fragile. | Having build in 1920, the bridge is fragile."),
            t("___ tired, he went to bed. (feel)", "Se sentant fatigué, il est allé se coucher.", "Feeling")),
          note("Attention à qui fait l'action : dans « <b>Walking home</b>, a dog bit me », c'est le chien qui rentre chez lui ! Le sujet doit être le même des deux côtés : Walking home, <b>I</b> was bitten by a dog. Les journalistes se font avoir aussi, et c'est souvent très drôle.", "Walking home, I saw a fox.", "En rentrant chez moi, j'ai vu un renard.",
            q("Which one is correct?", "Opening the door, I heard a noise. | Opening the door, a noise was heard. | Opening the door, the noise was loud."),
            t("___ lived there for years, she knows everyone. (have)", "Ayant vécu là des années, elle connaît tout le monde.", "Having")),
        ],
        mots: `scientist | scientifique | The scientist drinks six coffees a day. | La scientifique boit six cafés par jour.
findings | conclusions, résultats | The findings are surprising. | Les résultats sont surprenants.
sample | échantillon | The sample was too small. | L'échantillon était trop petit.
random | aléatoire, au hasard | They chose people at random. | Ils ont choisi des gens au hasard.
correlation | corrélation | A correlation isn't a cause. | Une corrélation n'est pas une cause.
link between | lien entre | There's a link between sleep and memory. | Il y a un lien entre sommeil et mémoire.
treatment | traitement | The treatment lasts six weeks. | Le traitement dure six semaines.
cure | guérir, remède | There's no cure for hiccups. | Il n'y a pas de remède contre le hoquet.
vaccine | vaccin | The vaccine is free. | Le vaccin est gratuit.
disease | maladie | It's a rare disease. | C'est une maladie rare.
infection | infection | The infection spread quickly. | L'infection s'est propagée vite.
epidemic | épidémie | The epidemic is almost over. | L'épidémie est presque terminée.
surgery | opération, chirurgie | He's recovering from surgery. | Il se remet d'une opération.
surgeon | chirurgien | The surgeon sings while she works. | La chirurgienne chante en travaillant.
mental health | santé mentale | Mental health matters. | La santé mentale, c'est important.
anxiety | anxiété | Music reduces anxiety. | La musique réduit l'anxiété.
insomnia | insomnie | I've had insomnia for a week. | J'ai des insomnies depuis une semaine.
lack of sleep | manque de sommeil | Lack of sleep makes you hungry. | Le manque de sommeil donne faim.
life expectancy | espérance de vie | Life expectancy is increasing. | L'espérance de vie augmente.
obesity | obésité | Obesity affects one adult in four. | L'obésité touche un adulte sur quatre.
heart attack | crise cardiaque | He survived a heart attack. | Il a survécu à une crise cardiaque.
stroke | AVC | She had a stroke last year. | Elle a fait un AVC l'an dernier.
prevent | empêcher, prévenir | It may prevent accidents. | Ça peut éviter des accidents.
brain | cerveau | My brain needs coffee. | Mon cerveau a besoin de café.`,
        d: dial("Le chocolat rend intelligent", 1.55, "A=emilie,B=priya", `
A | I've got tomorrow's headline: "Chocolate makes you clever!" | J'ai le titre de demain : « Le chocolat rend intelligent ! »
B | Having actually read the study, I'd be careful. | Ayant vraiment lu l'étude, je ferais attention.
A | Why? | Pourquoi ?
B | The sample was eleven people. | L'échantillon, c'était onze personnes.
A | Eleven is a lot. | Onze, c'est beaucoup.
B | And it was paid for by a chocolate company. | Et elle a été payée par une entreprise de chocolat.
A | Oh. But there's a link between chocolate and good marks! | Ah. Mais il y a un lien entre le chocolat et les bonnes notes !
B | A correlation isn't a cause. Rich countries eat more chocolate, and they also have more schools. | Une corrélation n'est pas une cause. Les pays riches mangent plus de chocolat, et ils ont aussi plus d'écoles.
A | So I ate this whole box for nothing? | Alors j'ai mangé toute cette boîte pour rien ?`,
          `What is wrong with the study? | Too few people, and paid by a company | It is too old | It was about sugar
Qu'explique Priya ? | Deux choses liées ne sont pas forcément cause et effet | Le chocolat est nocif | Les écoles vendent du chocolat`),
        r: redac("Lettre au journal", 90, "The Daily printed this headline: « People who own dogs live longer! » Write to the editor. Dis de quel article tu parles, commence une phrase avec Having… ou un -ing, explique pourquoi l'étude ne prouve rien (sample, correlation, cause…), donne une autre explication possible, et termine poliment.", [
          ["Dis de quoi tu parles", "\\b(article|headline|report|study|story)\\b", "I'm writing about your article on dogs."],
          ["Une phrase avec Having… ou -ing au début", "\\b(having|being|reading|living|walking|owning|feeling|working|knowing|looking) ", "Having read it twice, I have a question."],
          ["Critique l'étude", "\\b(sample|correlation|cause|link|prove|proves|proof|evidence|random)\\b", "A correlation isn't a cause."],
          ["Propose une autre explication", "\\b(might|may|could|perhaps|maybe|probably|because)\\b", "Dog owners might simply walk more."],
          ["Termine poliment", "\\b(regards|sincerely|faithfully|look forward|thank you)\\b", "Kind regards,"],
        ], "Dear Editor, I'm writing about yesterday's headline, 'People who own dogs live longer!' Having read the article twice, I still don't see any proof. There may be a link between dogs and a long life, but a correlation isn't a cause. Dog owners walk every day, even in the rain, so the walking might explain everything. It could also be the opposite: people who are already ill may decide not to get a dog. Living with a cat myself, I admit that I'm not completely neutral. Perhaps you could publish the size of the sample next time. Thank you for your excellent crossword. Kind regards, Tom Ashby", "Madame, Monsieur, je vous écris au sujet du titre d'hier, « Les gens qui ont un chien vivent plus longtemps ! » Ayant lu l'article deux fois, je ne vois toujours aucune preuve. Il y a peut-être un lien entre les chiens et une longue vie, mais une corrélation n'est pas une cause. Les propriétaires de chiens marchent tous les jours, même sous la pluie, donc la marche explique peut-être tout. Ça pourrait aussi être l'inverse : les gens déjà malades décident peut-être de ne pas prendre de chien. Vivant moi-même avec un chat, j'admets ne pas être complètement neutre. Vous pourriez peut-être publier la taille de l'échantillon la prochaine fois. Merci pour vos excellents mots croisés. Cordialement, Tom Ashby"),
      }),
      lecon("actus-5", "Le monde en bref", "the UK, the rich, the news is", {
        n: [
          note("<b>The</b> ou rien ? Pays : rien (France, Japan), sauf les pluriels et les « royaumes-républiques » : <b>the</b> UK, <b>the</b> US, <b>the</b> Netherlands. Groupes de gens : <b>the</b> rich, <b>the</b> unemployed (les riches, les chômeurs), sans s ! Idées générales : rien. <b>Peace</b> is fragile.", "The rich are getting richer.", "Les riches deviennent plus riches.",
            q("« Les chômeurs manifestent » :", "The unemployed are protesting. | The unemployeds are protesting. | Unemployed is protesting."),
            q("___ life is short.", "(rien) | The | A", "Idée générale : pas d'article.")),
          note("Les noms qui trichent : <b>news</b>, <b>politics</b>, <b>economics</b> finissent par s mais sont <b>singuliers</b> : the news <b>is</b> bad. <b>Police</b> et <b>people</b> sont <b>pluriels</b> : the police <b>are</b> here. <b>Information, advice, evidence</b> : jamais de s.", "The police are looking for a red van.", "La police recherche une camionnette rouge.",
            t("The news ___ terrible today.", "Les nouvelles sont terribles aujourd'hui.", "is"),
            q("The police ___ arrived.", "have | has | is")),
        ],
        mots: `war | guerre | The war lasted four years. | La guerre a duré quatre ans.
peace | paix | Everyone wants peace. | Tout le monde veut la paix.
peace treaty | traité de paix | The peace treaty was signed at dawn. | Le traité de paix a été signé à l'aube.
army | armée | The army helped after the flood. | L'armée a aidé après l'inondation.
soldier | soldat | The soldier wrote to his mother. | Le soldat a écrit à sa mère.
refugee | réfugié | She arrived here as a refugee. | Elle est arrivée ici comme réfugiée.
immigration | immigration | They voted on immigration. | Ils ont voté sur l'immigration.
asylum | asile | He asked for asylum. | Il a demandé l'asile.
human rights | droits de l'homme | She fights for human rights. | Elle se bat pour les droits de l'homme.
democracy | démocratie | Democracy takes time. | La démocratie prend du temps.
parliament | parlement | Parliament said no again. | Le Parlement a encore dit non.
president | président | The president cancelled his trip. | Le président a annulé son voyage.
leader | dirigeant, chef | Every leader made a promise. | Chaque dirigeant a fait une promesse.
summit | sommet (réunion) | The summit starts tomorrow. | Le sommet commence demain.
negotiations | négociations | The negotiations have failed. | Les négociations ont échoué.
sanction | sanction | A new sanction was announced. | Une nouvelle sanction a été annoncée.
trade | commerce | Trade between them has stopped. | Le commerce entre eux s'est arrêté.
threat | menace | It's a threat to peace. | C'est une menace pour la paix.
corruption | corruption | He was accused of corruption. | Il a été accusé de corruption.
the poor | les pauvres | The poor pay more for less. | Les pauvres paient plus pour moins.
homeless | sans-abri | We cook for homeless people. | On cuisine pour des sans-abri.
famine | famine | The drought led to a famine. | La sécheresse a entraîné une famine.
worldwide | dans le monde entier | The song was a hit worldwide. | La chanson a été un tube dans le monde entier.
ceasefire | cessez-le-feu | The ceasefire is holding. | Le cessez-le-feu tient bon.`,
        d: dial("La réunion de 9 heures", 1.6, "A=emilie,B=callum,C=hannah", `
A | Morning, everyone. What's the news? | Bonjour à tous. Quelles nouvelles ?
B | The news is terrible, as usual. The summit has failed. | Elles sont terribles, comme d'habitude. Le sommet a échoué.
C | And the police are on strike. | Et la police est en grève.
A | Do we have anything positive? | On a quelque chose de positif ?
C | A ceasefire has been signed between two neighbours in Kent. | Un cessez-le-feu a été signé entre deux voisins dans le Kent.
B | After eleven years. It was about a hedge. | Après onze ans. C'était à propos d'une haie.
A | Any evidence? Photos? | Des preuves ? Des photos ?
C | They're hugging. The hedge is crying. | Ils se prennent dans les bras. La haie pleure.
A | Front page. People need hope. | À la une. Les gens ont besoin d'espoir.`,
          `What positive story do they choose? | Two neighbours made peace | A summit succeeded | The police returned to work
Pourquoi Émilie la met-elle à la une ? | Les gens ont besoin d'espoir | C'est la plus grave | Il n'y a pas d'autre photo`),
        l: lect("La bibliothèque sous la ville", "During the war in Syria, in the town of Darayya, a group of young people started to collect books. They weren't librarians. They were students who had lost their universities. When a building was hit, they ran into it, not for gold or food, but for novels, dictionaries and poems. In a basement whose location they kept secret, they built shelves and wrote the name of the owner inside every book, so that it could be given back one day. By 2015, they had saved about fourteen thousand. People came down the steps to read about cooking, medicine and Shakespeare, while the town was falling apart above their heads. The library was destroyed in the end, and its readers were forced to leave. But when journalists asked one of them why he had risked his life for paper, he seemed surprised. 'The body needs food,' he said, 'and the soul needs books.'", "Pendant la guerre en Syrie, dans la ville de Daraya, un groupe de jeunes a commencé à ramasser des livres. Ce n'étaient pas des bibliothécaires. C'étaient des étudiants qui avaient perdu leur université. Quand un immeuble était touché, ils s'y précipitaient, non pour de l'or ou de la nourriture, mais pour des romans, des dictionnaires et des poèmes. Dans un sous-sol dont ils gardaient l'emplacement secret, ils ont construit des étagères et écrit le nom du propriétaire dans chaque livre, pour qu'on puisse le lui rendre un jour. En 2015, ils en avaient sauvé environ quatorze mille. Les gens descendaient les marches pour lire de la cuisine, de la médecine et Shakespeare, pendant que la ville s'écroulait au-dessus de leurs têtes. La bibliothèque a finalement été détruite, et ses lecteurs ont été forcés de partir. Mais quand des journalistes ont demandé à l'un d'eux pourquoi il avait risqué sa vie pour du papier, il a paru surpris. « Le corps a besoin de nourriture, a-t-il dit, et l'âme a besoin de livres. »",
          `Why did they write the owners' names? | To give the books back one day | To sell them | To remember the dead
Que ramassaient-ils dans les ruines ? | Des livres | De l'or | De la nourriture`),
      }),
      lecon("actus-6", "Ça craint ou ça chauffe ?", "phrases of nuance", {
        n: [
          note("Doser la certitude, du plus sûr au moins sûr : <b>It's certain to</b> → <b>It's bound to</b> → <b>It's likely to</b> (probable) → <b>It may well</b> (ça se pourrait bien) → <b>It's unlikely to</b> (peu probable). Likely est un adjectif : he <b>is likely to</b> win.", "The strike is likely to last a week.", "La grève va probablement durer une semaine.",
            q("« Il a peu de chances de venir » :", "He's unlikely to come. | He's impossible to come. | He unlikely comes."),
            t("It's ___ to rain. (probable)", "Il va probablement pleuvoir.", "likely")),
          note("<b>Not necessarily</b> = pas forcément. <b>Hardly</b> = à peine, presque pas : I <b>hardly</b> know him (rien à voir avec hard !). <b>Barely</b> pareil. Et <b>hardly ever</b> = presque jamais. Déjà négatif : pas de not avec.", "I hardly slept last night.", "J'ai à peine dormi cette nuit.",
            q("« Je le connais à peine » :", "I hardly know him. | I don't hardly know him. | I know him hard."),
            q("He works hard ≠ he hardly works. Le deuxième veut dire :", "Il ne travaille presque pas | Il travaille dur | Il travaille mal")),
        ],
        mots: `likely to | qui va probablement | She's likely to win. | Elle va probablement gagner.
unlikely event | cas improbable | In the unlikely event of a fire, run. | Dans le cas improbable d'un incendie, courez.
certain to | sûr de, à coup sûr | He's certain to lose. | Il va perdre à coup sûr.
may well | se pourrait bien que | It may well snow. | Il se pourrait bien qu'il neige.
not necessarily | pas forcément | Is it better? Not necessarily. | C'est mieux ? Pas forcément.
hardly | à peine | I can hardly hear you. | Je t'entends à peine.
hardly ever | presque jamais | I hardly ever cook. | Je ne cuisine presque jamais.
barely | à peine, tout juste | We barely caught the train. | On a eu le train tout juste.
significant | important, notable | It's a significant change. | C'est un changement important.
relatively | relativement | It's relatively cheap. | C'est relativement bon marché.
exaggerated | exagéré | The danger is exaggerated. | Le danger est exagéré.
alarming | alarmant | The figures are alarming. | Les chiffres sont alarmants.
encouraging | encourageant | It's an encouraging sign. | C'est un signe encourageant.
concern | inquiétude, préoccupation | There's no cause for concern. | Il n'y a pas lieu de s'inquiéter.
crisis | crise | The housing crisis continues. | La crise du logement continue.
outbreak | flambée, apparition (maladie) | There's an outbreak of flu. | Il y a une flambée de grippe.
aftermath | suites, lendemain (d'une catastrophe) | In the aftermath of the storm, people helped each other. | Au lendemain de la tempête, les gens se sont entraidés.
unprecedented | sans précédent | It's an unprecedented success. | C'est un succès sans précédent.
ordinary people | gens ordinaires | Ordinary people do great things. | Des gens ordinaires font de grandes choses.
public opinion | opinion publique | Public opinion has changed. | L'opinion publique a changé.
uncertain | incertain | The future is uncertain. | L'avenir est incertain.
so to speak | si je puis dire | He's the king of cheese, so to speak. | C'est le roi du fromage, si je puis dire.
take with a pinch of salt | prendre avec des pincettes | I take with a pinch of salt what he says. | Je prends ce qu'il dit avec des pincettes.`,
        d: dial("La météo du siècle", 1.6, "A=emilie,B=iris", `
A | How bad is this storm going to be? | Elle va être grave, cette tempête ?
B | It's likely to be windy. There may well be some rain. | Il y aura probablement du vent. Il se pourrait bien qu'il pleuve un peu.
A | "Killer storm to destroy the city"? | « Une tempête meurtrière va détruire la ville » ?
B | It's unlikely to destroy anything. A few garden chairs, perhaps. | Il est peu probable qu'elle détruise quoi que ce soit. Quelques chaises de jardin, peut-être.
A | "Chairs in danger"? | « Des chaises en danger » ?
B | Émilie, I hardly ever say this, but that's ridiculous. | Émilie, je dis ça presque jamais, mais c'est ridicule.
A | You're right. What about "Bring your chairs in"? | Tu as raison. Et « Rentrez vos chaises » ?
B | Accurate, useful, and terribly boring. | Exact, utile, et terriblement ennuyeux.
A | Welcome to journalism. | Bienvenue dans le journalisme.`,
          `How serious will the storm be? | Not very serious | Extremely dangerous | Nobody knows
Quel titre est finalement choisi ? | « Rentrez vos chaises » | « Tempête meurtrière » | « Chaises en danger »`),
        r: redac("Corriger un titre exagéré", 80, "A tabloid wrote: « COFFEE KILLS! » The real study says: people who drink more than eight cups a day sleep badly. Write a careful short article. Donne les faits, dose la certitude (likely, may well, unlikely, not necessarily), rassure le lecteur, et trouve un titre honnête.", [
          ["Donne les faits (according to, study…)", "\\b(according to|study|researchers|findings|scientists)\\b", "According to a new study…"],
          ["Dose la certitude", "\\b(likely|unlikely|may well|might|may|bound to|not necessarily)\\b", "They're likely to sleep badly."],
          ["Donne un chiffre", "\\b(eight|\\d+|percent|cups?|half|one in)\\b", "More than eight cups a day."],
          ["Rassure", "\\b(no (cause|need|reason|evidence)|do not (panic|worry)|harmless|safe|moderation)\\b", "There's no cause for concern."],
        ], "Eight cups may be too many. According to a new study, people who drink more than eight cups of coffee a day are likely to sleep badly. That's hardly surprising, but it isn't the same as dying. The researchers followed two thousand adults for three years, and they found no link between moderate coffee drinking and any serious disease. If you drink two or three cups a day, there's no cause for concern. Coffee isn't necessarily good for you, but it's unlikely to kill you either. If you can't sleep, try drinking the last one before three in the afternoon. And if you're on your ninth cup while you read this, put it down gently.", "Huit tasses, c'est peut-être trop. Selon une nouvelle étude, les gens qui boivent plus de huit tasses de café par jour dorment probablement mal. Ce n'est guère surprenant, mais ce n'est pas la même chose que mourir. Les chercheurs ont suivi deux mille adultes pendant trois ans, et n'ont trouvé aucun lien entre une consommation modérée de café et une maladie grave. Si vous buvez deux ou trois tasses par jour, pas d'inquiétude. Le café n'est pas forcément bon pour vous, mais il est peu probable qu'il vous tue. Si vous n'arrivez pas à dormir, essayez de boire la dernière avant quinze heures. Et si vous en êtes à votre neuvième tasse en lisant ceci, posez-la doucement."),
      }),
      lecon("actus-7", "Portrait du jour", "having been, while, upon", {
        n: [
          note("Écrire un portrait demande de varier les temps du récit. Le décor : <b>past continuous</b> (it was raining). Les faits : <b>past simple</b>. L'avant : <b>past perfect</b> (she had grown up). L'habitude : <b>would / used to</b>. Un bon paragraphe en mélange trois.", "She had grown up on a boat, and she hated the sea.", "Elle avait grandi sur un bateau, et elle détestait la mer.",
            q("Before 2010, she ___ never left her village.", "had | has | was"),
            t("When I arrived, he ___ sleeping.", "Quand je suis arrivé, il dormait.", "was")),
          note("Les charnières du temps : <b>by the time</b> (le temps que), <b>as soon as</b> (dès que), <b>no sooner… than</b> (à peine… que), <b>eventually</b> (finalement, après longtemps ; pas « éventuellement » !), <b>meanwhile</b> (pendant ce temps).", "He eventually found the right door.", "Il a fini par trouver la bonne porte.",
            q("« Eventually » veut dire :", "finalement | éventuellement | évidemment", "Le faux ami du siècle."),
            q("« Éventuellement » se dit :", "possibly | eventually | evidently")),
        ],
        mots: `biography | biographie | I'm reading her biography. | Je lis sa biographie.
ambitious | ambitieux | She was ambitious from the start. | Elle était ambitieuse dès le début.
determined | déterminé | He's determined to win. | Il est déterminé à gagner.
modest | modeste | He's too modest to say it. | Il est trop modeste pour le dire.
humble | humble | She stayed humble. | Elle est restée humble.
eccentric | excentrique | My eccentric uncle collects doors. | Mon oncle excentrique collectionne les portes.
stubbornness | entêtement | His stubbornness saved him. | C'est son entêtement qui l'a sauvé.
raised by | élevé par | He was raised by his grandmother. | Il a été élevé par sa grand-mère.
overcome | surmonter | She had to overcome her fear. | Elle a dû surmonter sa peur.
setback | contretemps, revers | It was only a small setback. | Ce n'était qu'un petit contretemps.
breakthrough | percée, avancée | It was a real breakthrough. | C'était une vraie avancée.
achievement | réussite, exploit | It's my greatest achievement. | C'est ma plus grande réussite.
pioneer | pionnier | She was a pioneer in computing. | C'était une pionnière de l'informatique.
inventor | inventeur | The inventor died poor. | L'inventeur est mort pauvre.
invention | invention | The invention changed everything. | L'invention a tout changé.
genius | génie | Everyone called him a genius. | Tout le monde l'appelait un génie.
recognition | reconnaissance | Recognition came too late. | La reconnaissance est arrivée trop tard.
win a prize | gagner un prix | She's the first woman to win a prize here. | C'est la première femme à gagner un prix ici.
memoir | mémoires | His memoir is very funny. | Ses mémoires sont très drôles.
early life | jeunesse, premières années | We know little about her early life. | On sait peu de choses de sa jeunesse.
throughout her life | toute sa vie | She wrote throughout her life. | Elle a écrit toute sa vie.
on the verge of | sur le point de | He was on the verge of tears. | Il était au bord des larmes.
eventual | final, qui en résulte | The eventual winner was a teacher. | Le gagnant final était un professeur.
inspire | inspirer | Her story will inspire you. | Son histoire va t'inspirer.`,
        d: dial("L'interview impossible", 1.6, "A=emilie,B=pike", `
A | Mrs Pike, you're a hundred and two. What's your secret? | Mrs Pike, vous avez cent deux ans. Quel est votre secret ?
B | I've never answered that question before. | Je n'ai encore jamais répondu à cette question.
A | You had already been retired for ten years when you learnt to fly. | Vous étiez déjà à la retraite depuis dix ans quand vous avez appris à piloter.
B | I'd got bored with knitting. | J'en avais assez du tricot.
A | Were you frightened, up there? | Vous aviez peur, là-haut ?
B | My instructor was. He'd stopped talking by the time we landed. | Mon instructeur, oui. Il ne parlait plus quand on a atterri.
A | What would you say to young people? | Que diriez-vous aux jeunes ?
B | Speak up. | Parlez plus fort.
A | You mean, defend your ideas? | Vous voulez dire, défendez vos idées ?
B | No. I mean I can't hear you, dear. | Non. Je veux dire que je n'entends rien, ma petite.`,
          `Why did Mrs Pike learn to fly? | She was bored | For her job | For a bet
Quel malentendu y a-t-il à la fin ? | « Speak up » est à prendre au sens propre | Elle n'aime pas les jeunes | Elle veut repartir voler`),
        l: lect("La femme qui a inventé le mot « bug »… ou presque", "In September 1947, a computer the size of a room stopped working at Harvard. The engineers opened it and found the reason: a moth, a small night butterfly, was stuck inside. Someone taped it into the notebook and wrote: 'First actual case of bug being found.' The joke only works because engineers had already been using the word 'bug' for decades. The woman who loved to tell this story was Grace Hopper. As a child, she had taken seven alarm clocks apart to see how they worked. In the 1950s, she was told that computers could only understand numbers. She didn't believe it. She created a program that translated English words into machine language, and for a while nobody would use it, because everyone knew that it was impossible. She retired from the navy at sixty, was called back a few months later, and eventually left for good at seventy-nine. She kept a clock in her office that ran backwards, to remind visitors that 'we've always done it this way' is not a reason.", "En septembre 1947, un ordinateur de la taille d'une pièce s'est arrêté de fonctionner à Harvard. Les ingénieurs l'ont ouvert et ont trouvé la raison : un papillon de nuit était coincé à l'intérieur. Quelqu'un l'a scotché dans le cahier et a écrit : « Premier cas réel de bug (insecte) trouvé. » La blague ne marche que parce que les ingénieurs utilisaient déjà le mot « bug » depuis des dizaines d'années. La femme qui adorait raconter cette histoire, c'était Grace Hopper. Enfant, elle avait démonté sept réveils pour voir comment ils marchaient. Dans les années 1950, on lui a dit que les ordinateurs ne pouvaient comprendre que des nombres. Elle ne l'a pas cru. Elle a créé un programme qui traduisait des mots anglais en langage machine, et pendant un moment personne n'a voulu l'utiliser, parce que tout le monde savait que c'était impossible. Elle a pris sa retraite de la marine à soixante ans, a été rappelée quelques mois plus tard, et est finalement partie pour de bon à soixante-dix-neuf ans. Elle gardait dans son bureau une horloge qui tournait à l'envers, pour rappeler aux visiteurs que « on a toujours fait comme ça » n'est pas une raison.",
          `Why did nobody use her program at first? | They thought it was impossible | It was too expensive | It had a bug
À quoi sert l'horloge à l'envers ? | À rappeler que l'habitude n'est pas une raison | À donner l'heure de New York | À faire rire les enfants`),
      }),
      lecon("actus-8", "Ton premier article", "who, what, when, where, why", {
        n: [
          note("La première phrase d'un article répond aux <b>cinq W</b> : <b>who, what, when, where, why</b>. « A baker (who) saved a dog (what) in Brightwell (where) on Sunday (when) after hearing it bark (why). » Le plus important d'abord, les détails ensuite. Si on coupe la fin, l'article doit tenir debout.", "A postman saved three cats on Sunday.", "Un facteur a sauvé trois chats dimanche.",
            q("Which opening is best?", "A fire destroyed a school in Kent last night. | Yesterday was a cold day in Kent. | Schools are important buildings."),
            q("The five Ws : who, what, when, where and…", "why | wow | with")),
          note("Citer proprement : la phrase entre guillemets, une <b>virgule</b>, puis said + la personne. 'I'm happy<b>,'</b> <b>said the baker</b>. Pour couper une citation : 'It was dark,' she said, 'and I was alone.' Varie : <b>explained, added, claimed</b> (affirme, sans preuve), <b>admitted</b>.", "'I just did my job,' said the postman.", "« J'ai juste fait mon travail », a dit le facteur.",
            q("Which verb shows doubt?", "claimed | said | added", "Claim = affirmer, sans preuve."),
            t("\"I was lucky,\" ___ the baker. (dire)", "« J'ai eu de la chance », a dit la boulangère.", "said")),
        ],
        mots: `opening line | première phrase | A good opening line catches you. | Une bonne première phrase t'attrape.
catchy | accrocheur | We need a catchy title. | Il nous faut un titre accrocheur.
proofread | relire (corriger) | Always proofread your work. | Relis toujours ton travail.
spelling mistake | faute d'orthographe | I found a spelling mistake. | J'ai trouvé une faute d'orthographe.
punctuation | ponctuation | Punctuation saves lives. | La ponctuation sauve des vies.
comma | virgule | You forgot a comma. | Tu as oublié une virgule.
full stop | point (final) | Put a full stop here. | Mets un point ici.
quotation marks | guillemets | Open the quotation marks. | Ouvre les guillemets.
draft copy | brouillon | This is only a draft copy. | Ce n'est qu'un brouillon.
rewrite | réécrire | I had to rewrite everything. | J'ai dû tout réécrire.
concise | concis | Be clear and concise. | Sois clair et concis.
wordy | verbeux | Your text is too wordy. | Ton texte est trop bavard.
fact-check | vérifier les faits | We fact-check everything. | On vérifie tous les faits.
accurate | exact, précis | The report is accurate. | Le rapport est exact.
inaccurate | inexact | That number is inaccurate. | Ce chiffre est inexact.
misquote | mal citer | They always misquote me. | Ils me citent toujours de travers.
neutral | neutre | Stay neutral. | Reste neutre.
publish | publier | We'll publish it tomorrow. | On le publiera demain.
publication | publication | It's a monthly publication. | C'est une publication mensuelle.
subscribe to | s'abonner à | I subscribe to two papers. | Je suis abonné à deux journaux.
readership | lectorat | Our readership is growing. | Notre lectorat augmente.
press release | communiqué de presse | It's just a press release. | Ce n'est qu'un communiqué de presse.
meet the deadline | tenir le délai | We'll never meet the deadline! | On ne tiendra jamais le délai !
newsworthy | digne d'intérêt (pour un journal) | Is a cat newsworthy? | Un chat, ça vaut un article ?`,
        d: dial("Dix minutes avant l'impression", 1.6, "A=emilie,B=sam", `
A | Sam! Ten minutes! Where's the article? | Sam ! Dix minutes ! Il est où, l'article ?
B | I'm rewriting the opening line. | Je réécris la première phrase.
A | Read it to me. | Lis-la-moi.
B | "It was a dark and stormy night, and the smell of old bread…" | « C'était une nuit sombre et orageuse, et l'odeur du vieux pain… »
A | Who? What? When? Where? | Qui ? Quoi ? Quand ? Où ?
B | "A baker has won a million pounds in Brightwell." | « Une boulangère a gagné un million de livres à Brightwell. »
A | Better! And the quote? | Mieux ! Et la citation ?
B | "I'm going to buy an oven," she said. | « Je vais m'acheter un four », a-t-elle dit.
A | It's accurate, it's concise, it's perfect. Send it! | C'est exact, c'est concis, c'est parfait. Envoie !
B | There's just one thing. How do you spell "million"? | Juste une chose. Ça s'écrit comment, « million » ?`,
          `What was wrong with Sam's first version? | It didn't give the facts | It was too short | It had no quotation
Que va faire la gagnante ? | S'acheter un four | Partir en voyage | Changer de métier`),
        r: redac("À la une du Daily", 110, "Write a real news article (true or invented) about something that happened in your street. Titre, première phrase avec who / what / when / where, le déroulement au passé, une citation avec said, un verbe prudent (is thought to, allegedly, according to), et une fin.", [
          ["Un moment et un lieu dès le début", "\\b(on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)|yesterday|last (night|week)|this morning)\\b", "A cow entered a library on Monday morning."],
          ["Raconte au passé", "\\b(was|were|had|\\w+ed|found|saw|went|came|ran|took|fell|broke)\\b", "The animal walked past the children's books."],
          ["Une citation avec said / explained / added", "\\b(said|explained|added|admitted|claimed)\\b", "'She was very quiet,' said the librarian."],
          ["Une formule prudente", "\\b(is|are|was) (thought|believed|said|known|expected) to\\b|\\b(allegedly|apparently|according to|reportedly)\\b", "She is thought to have escaped from a farm."],
          ["Une fin", "\\b(finally|eventually|in the end|will|is now|has been|since)\\b", "The library will reopen tomorrow."],
        ], "COW VISITS LIBRARY, BORROWS NOTHING. A cow walked into the public library in Mill Road on Monday morning, and stayed for almost two hours. The animal, which is thought to have escaped from a farm outside the town, walked past the children's books and stopped in front of the gardening section. 'She was very quiet,' said the librarian, Joan Webb. 'Quieter than most students, to be honest.' According to a witness, the cow ate half of a book about roses. The police were called, but nobody had been trained for this kind of situation. The farmer eventually arrived with a bucket of apples, and the visitor left without protesting. Nobody was hurt. The library will reopen tomorrow, and the fine for the book is expected to be four pounds fifty.", "UNE VACHE VISITE LA BIBLIOTHÈQUE ET N'EMPRUNTE RIEN. Une vache est entrée dans la bibliothèque municipale de Mill Road lundi matin, et y est restée presque deux heures. L'animal, qui se serait échappé d'une ferme à l'extérieur de la ville, est passé devant les livres pour enfants et s'est arrêté devant le rayon jardinage. « Elle était très calme », a dit la bibliothécaire, Joan Webb. « Plus calme que la plupart des étudiants, pour être honnête. » Selon un témoin, la vache a mangé la moitié d'un livre sur les roses. On a appelé la police, mais personne n'avait été formé à ce genre de situation. Le fermier a fini par arriver avec un seau de pommes, et la visiteuse est partie sans protester. Personne n'a été blessé. La bibliothèque rouvrira demain, et l'amende pour le livre devrait être de quatre livres cinquante."),
      }),
    ],
    mission: {
      titre: "Mission : bouclage à 18 heures", lieu: "La rédaction du Daily, 17 h 42", role: "rédactrice en chef",
      lignes: [
        dit("Eighteen minutes before we print, and the front page is empty! You've got a story, haven't you? Please say yes.", "Dix-huit minutes avant l'impression, et la une est vide ! Tu as une histoire, hein ? Dis oui, par pitié."),
        choix(["I do. A bus has vanished.", "A whole bus? I love it! Who, what, when, where?", "Un bus entier ? J'adore ! Qui, quoi, quand, où ?"],
          ["!Yes. A bus has been vanished.", "Nobody vanished it! It did it alone.", "Vanish n'a pas de passif : a bus has vanished."],
          ["Not exactly. But I've got a rumour.", "A rumour is better than an empty page. Go on: what happened?", "Une rumeur vaut mieux qu'une page vide. Vas-y : que s'est-il passé ?"]),
        libre("Donne les faits : qui, quoi, quand, où (au passé)", "\\b(yesterday|this morning|last night|on \\w+day|today|at (dawn|noon|midnight|\\w+))\\b", "A bus disappeared on Mill Road this morning with forty-one passengers.", "Forty-one people? Do we know what happened to them?", "Quarante et une personnes ? On sait ce qui leur est arrivé ?"),
        libre("Fais une déduction : They must have… / might have… / can't have…", "\\b(must|might|may|could|can ?not|could not) have \\w+", "The driver must have taken the wrong road.", "Hmm, or fallen in love. That happens to drivers. What does the company say?", "Hum, ou il est tombé amoureux. Ça arrive aux chauffeurs. Que dit la compagnie ?"),
        choix(["The driver is said to be very reliable.", "'Is said to be.' Perfect, very careful. Our lawyer will sleep tonight.", "« Est réputé. » Parfait, très prudent. Notre avocat dormira cette nuit."],
          ["!It says that the driver is very reliable.", "It? Who's it? The bus?", "On dit que… : The driver is said to be…"],
          ["They refused to comment.", "Ooh. When they refuse, there's a story!", "Ooh. Quand ils refusent, c'est qu'il y a une histoire !"]),
        dit("Now, the headline. I was thinking: 'KILLER BUS EATS FORTY-ONE PEOPLE!' What do you think? Honestly.", "Maintenant, le titre. Je pensais à : « UN BUS TUEUR DÉVORE QUARANTE ET UNE PERSONNES ! » Tu en penses quoi ? Honnêtement."),
        choix(["It's unlikely to be accurate.", "You're very polite. All right, all right. No killer bus.", "Tu es très poli. D'accord, d'accord. Pas de bus tueur."],
          ["No offence, but it's a bit exaggerated.", "A bit? My mother would have said worse. OK, no killer bus.", "Un peu ? Ma mère aurait dit pire. OK, pas de bus tueur."],
          ["!It's hardly not exaggerated.", "Hardly is already negative! Two negatives, one headache.", "Hardly suffit, sans not."]),
        libre("Propose un titre honnête (style journal, au présent)", "\\bbus\\b", "Mystery of the missing bus: 41 passengers still not found", "Oh, that's good. That's really good. Wait, my phone's ringing… WHAT? In Scotland? At a WEDDING?", "Oh, c'est bien. C'est vraiment bien. Attends, mon téléphone sonne… QUOI ? En Écosse ? À un MARIAGE ?"),
        dit("They've found the bus! The driver got married, and all the passengers were invited. We've got four minutes to rewrite everything!", "Ils ont retrouvé le bus ! Le chauffeur s'est marié, et tous les passagers étaient invités. On a quatre minutes pour tout réécrire !"),
        choix(["'I just wanted some witnesses,' said the driver.", "Print it! PRINT IT! That's the best quote of the year!", "Imprimez ! IMPRIMEZ ! C'est la meilleure citation de l'année !"],
          ["Having found love, he forgot the timetable.", "Oh, that's beautiful. Print it! PRINT IT!", "Oh, c'est magnifique. Imprimez ! IMPRIMEZ !"],
          ["!'I just wanted some witnesses' told the driver.", "Told whom? Told needs a person!", "Said the driver. Tell veut une personne."]),
        dit("18:00. We did it. Look: your name, on the front page. In English! I'm framing this one. Coffee?", "18 h 00. On l'a fait. Regarde : ton nom, à la une. En anglais ! Celle-là, je l'encadre. Un café ?"),
      ],
    },
  });
})();
