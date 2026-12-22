// Vague 4, Harbourton (B1), quartier 6 : le studio des infos. Méghane présente le journal.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_B1 ||= []).push({
    id: "infos", nom: "Les Infos", situation: "Comprendre un journal radio", niveau: "B1",
    guide: "meghane", dessin: "infos", couleur: "#4a3aa8",
    bonjour: ["We're live in five, four, three…", "Oui, c'est moi au micro ! La présentatrice a perdu sa voix, alors me voilà. Ici, on apprend à comprendre un journal, à rapporter ce que les gens disent, et à repérer les bobards."],
    lecons: [
      lecon("infos-1", "À la une", "Three people were rescued", {
        n: [
          note("Les journaux adorent le <b>passif</b>, parce que la victime compte plus que le coupable. <b>Was / were + participe</b> : A bank <b>was robbed</b> last night (une banque a été braquée). Pour dire par qui : <b>by</b>. Et si l'info est toute fraîche, sans date : <b>has been</b>. A lion <b>has been found</b>!", "Two people were rescued last night.", "Deux personnes ont été secourues hier soir.",
            t("The town hall ___ destroyed by fire in 1908.", "La mairie a été détruite par le feu en 1908.", "was"),
            q("Une info toute chaude, sans date :", "A dog has been elected mayor. | A dog was elect mayor. | A dog has elected mayor.", "Has been + participe.")),
          note("Les <b>titres</b> parlent une langue à part : on jette les petits mots et on met au présent. <b>« Man bites dog »</b> = un homme a mordu un chien. Et <b>to + verbe</b> = futur : <b>« Mayor to resign »</b> = le maire va démissionner. Le passif perd même son be : <b>« Cat found in piano »</b>.", "The headline says: 'Prime Minister to visit Harbourton'.", "Le titre dit : « Le Premier ministre va visiter Harbourton ».",
            q("« Queen to open new hospital » veut dire :", "La reine va inaugurer un hôpital | La reine a ouvert un hôpital | La reine est à l'hôpital", "To + verbe dans un titre : futur."),
            q("« Tiger found in garage » veut dire :", "On a trouvé un tigre dans un garage | Un tigre a trouvé un garage | Un tigre cherche un garage", "Passif sans was.")),
        ],
        mots: `headline | gros titre | The headline made me laugh. | Le titre m'a fait rire.
breaking news | info de dernière minute | We have some breaking news. | Nous avons une info de dernière minute.
news bulletin | bulletin d'informations | The news bulletin lasts five minutes. | Le bulletin d'informations dure cinq minutes.
on air | à l'antenne | Quiet, we're on air! | Silence, on est à l'antenne !
broadcast | diffuser, émission | They broadcast the match live. | Ils diffusent le match en direct.
journalist | journaliste | A journalist called me. | Un journaliste m'a appelé.
reporter | reporter | Our reporter is in Paris. | Notre reporter est à Paris.
presenter | présentateur | The presenter lost her voice. | La présentatrice a perdu sa voix.
article | article | I read an article about it. | J'ai lu un article là-dessus.
newspaper | journal | My dad still buys a newspaper. | Mon père achète encore un journal.
front page | la une | She's on the front page! | Elle est à la une !
event | évènement | It was the event of the year. | C'était l'évènement de l'année.
take place | avoir lieu | The race will take place in May. | La course aura lieu en mai.
rob | braquer, voler | Two men tried to rob a bakery. | Deux hommes ont essayé de braquer une boulangerie.
arrest | arrêter | They may arrest the driver. | Ils vont peut-être arrêter le conducteur.
destroy | détruire | Fire can destroy a house in minutes. | Le feu peut détruire une maison en quelques minutes.
discovery | découverte | It's an important discovery. | C'est une découverte importante.
investigate | enquêter | The police will investigate. | La police va enquêter.
victim | victime | The victim is recovering at home. | La victime se remet chez elle.
according to police | selon la police | According to police, he's still in town. | Selon la police, il est toujours en ville.
mayor | maire | The mayor kissed a baby. | Le maire a embrassé un bébé.
elect | élire | We elect a new team tomorrow. | On élit une nouvelle équipe demain.`,
        d: dial("Le premier direct", 1.25, "A=meghane,B=owen", `
A | Good evening, this is Harbour News. A bank was robbed this morning. | Bonsoir, ici Harbour News. Une banque a été braquée ce matin.
B | Méghane, it's a bakery. | Méghane, c'est une boulangerie.
A | A bakery was robbed this morning. Four hundred pounds were stolen. | Une boulangerie a été braquée ce matin. Quatre cents livres ont été volées.
B | Croissants. | Croissants.
A | Four hundred pounds of croissants? | Quatre cents livres de croissants ?
B | Four hundred croissants. | Quatre cents croissants.
A | The thief was arrested an hour later. | Le voleur a été arrêté une heure plus tard.
B | He couldn't run. | Il ne pouvait plus courir.`,
          `Qu'est-ce qui a été volé ? | Des croissants | De l'argent | Une voiture
Pourquoi le voleur a-t-il été arrêté ? | Il ne pouvait plus courir | Il s'est endormi | Il a avoué`),
        l: lect("Le titre du jour", "MAN RESCUED FROM OWN SOFA. A 34-year-old man was rescued by firefighters in Harbourton last night after he got stuck inside his sofa. According to police, he was looking for the TV remote control. His arm was trapped for six hours. During that time, he was forced to watch a programme about gardens. The sofa was cut into three pieces, and eleven pounds in coins were found inside. The man was not hurt, but he has asked for a few days off. 'I know a lot about roses now,' he told our reporter. The remote control has not been found.", "UN HOMME SECOURU DE SON PROPRE CANAPÉ. Un homme de 34 ans a été secouru par les pompiers à Harbourton hier soir après être resté coincé dans son canapé. Selon la police, il cherchait la télécommande. Son bras est resté bloqué pendant six heures. Pendant ce temps, il a été forcé de regarder une émission sur les jardins. Le canapé a été coupé en trois morceaux, et onze livres en pièces ont été trouvées à l'intérieur. L'homme n'a pas été blessé, mais il a demandé quelques jours de congé. « J'en sais long sur les roses, maintenant », a-t-il dit à notre reporter. La télécommande n'a pas été retrouvée.",
          `Que cherchait l'homme ? | La télécommande | De l'argent | Son téléphone
Qu'est-ce qui n'a toujours pas été retrouvé ? | La télécommande | L'argent | L'homme`),
      }),
      lecon("infos-2", "Il a dit que…", "She said she was tired", {
        n: [
          note("Pour répéter les paroles de quelqu'un, le verbe <b>recule d'un cran</b> dans le passé. « I <b>am</b> tired » → She said she <b>was</b> tired. « I <b>will</b> come » → He said he <b>would</b> come. « I <b>have lost</b> it » → He said he <b>had lost</b> it. En français aussi : « il a dit qu'il <i>était</i> fatigué ».", "The mayor said he was very happy.", "Le maire a dit qu'il était très heureux.",
            q("« I'm hungry. » → He said…", "he was hungry | he is been hungry | I was hungry", "Un cran en arrière, et I devient he."),
            t("\"I will call you.\" → She said she ___ call me.", "Elle a dit qu'elle m'appellerait.", "would")),
          note("<b>Say</b> ou <b>tell</b> ? <b>Tell</b> veut une personne juste derrière : He <b>told me</b> that… <b>Say</b> n'en veut pas : He <b>said</b> that… Jamais « he said me » ! Astuce : tell = raconter <b>à quelqu'un</b>.", "He told us that the road was closed.", "Il nous a dit que la route était fermée.",
            q("Quelle phrase est juste ?", "She told me she was busy. | She said me she was busy. | She told she was busy.", "Tell + personne."),
            t("He ___ that he didn't know.", "Il a dit qu'il ne savait pas.", "said")),
        ],
        mots: `spokesperson | porte-parole | A spokesperson gave no details. | Un porte-parole n'a donné aucun détail.
comment on | commenter | He refused to comment on the story. | Il a refusé de commenter l'histoire.
insist | insister | They insist that it's safe. | Ils insistent : c'est sans danger.
reveal | révéler | I can't reveal my source. | Je ne peux pas révéler ma source.
source | source | We have a good source. | Nous avons une bonne source.
quote someone | citer quelqu'un | You can quote someone, but don't change the words. | Tu peux citer quelqu'un, mais sans changer les mots.
resign | démissionner | The minister had to resign. | Le ministre a dû démissionner.
minister | ministre | The minister said nothing. | Le ministre n'a rien dit.
government | gouvernement | The government is looking for ideas. | Le gouvernement cherche des idées.
press conference | conférence de presse | The press conference starts at ten. | La conférence de presse commence à dix heures.
declaration | déclaration | His declaration was short. | Sa déclaration a été courte.
add that | ajouter que | She wants to add that she's sorry. | Elle veut ajouter qu'elle est désolée.
confess | avouer | He wants to confess. | Il veut avouer.
threaten | menacer | They threaten to leave. | Ils menacent de partir.
reassure | rassurer | The doctor tried to reassure us. | Le médecin a essayé de nous rassurer.
the following day | le lendemain | The following day, he changed his mind. | Le lendemain, il a changé d'avis.
the day before | la veille | She had called the day before. | Elle avait appelé la veille.
so-called | soi-disant | The so-called expert was wrong. | Le soi-disant expert avait tort.
microphone | micro | The microphone is on! | Le micro est allumé !
audience | public, audience | The audience laughed. | Le public a ri.
interview | interview, entretien | The interview was cut. | L'interview a été coupée.
speech | discours | His speech lasted two hours. | Son discours a duré deux heures.`,
        d: dial("L'interview du maire", 1.25, "A=meghane,B=mark", `
A | Mr Mayor, yesterday you said you would build a new swimming pool. | Monsieur le maire, hier vous avez dit que vous alliez construire une nouvelle piscine.
B | I said I would think about it. | J'ai dit que j'y réfléchirais.
A | You told us it would be ready in June. | Vous nous avez dit qu'elle serait prête en juin.
B | I didn't say which June. | Je n'ai pas dit quel mois de juin.
A | Your wife told me you couldn't swim. | Votre femme m'a dit que vous ne saviez pas nager.
B | No comment. | Sans commentaire.
A | She also said that you were afraid of ducks. | Elle a aussi dit que vous aviez peur des canards.
B | This interview is over. | Cette interview est terminée.`,
          `Qu'avait promis le maire ? | Une piscine | Une école | Un parc
De quoi le maire a-t-il peur ? | Des canards | De l'eau | Des journalistes`),
        r: redac("Ce que m'a dit mon voisin", 40, "Raconte une conversation que tu as eue avec quelqu'un (vraie ou inventée) sans guillemets : dis qui et quand, rapporte trois choses avec said et told, et dis ce que tu as répondu.", [
          ["Dis avec qui et quand", "\\b(yesterday|last|this morning|on \\w+day|ago|today)\\b", "Yesterday, I met my neighbour."],
          ["Utilise « said »", "\\b(he|she|they|\\w+) said (that )?(he|she|they|it|there|his|her|the|my|we|i)\\b", "He said he was moving."],
          ["Utilise « told » + une personne", "\\btold (me|us|him|her|them|my \\w+|\\w+) (that )?\\w+", "He told me he had won the lottery."],
          ["Dis ce que tu as répondu", "\\b(i|we) (said|told|answered|replied|asked)\\b", "I told him I was happy for him."],
        ], "Yesterday, I met my neighbour in the lift. He told me that he was moving to Australia. He said he had bought a farm there, and that he would have two hundred sheep. I told him that he was very brave. He said he was allergic to wool, but he hoped it would be OK. I said I would water his plants.", "Hier, j'ai croisé mon voisin dans l'ascenseur. Il m'a dit qu'il déménageait en Australie. Il a dit qu'il avait acheté une ferme là-bas, et qu'il aurait deux cents moutons. Je lui ai dit qu'il était très courageux. Il a dit qu'il était allergique à la laine, mais qu'il espérait que ça irait. J'ai dit que j'arroserais ses plantes."),
      }),
      lecon("infos-3", "Alerte météo", "one in four, twice as many", {
        n: [
          note("Les chiffres font tourner les infos. <b>One in four</b> = un sur quatre. <b>Two thirds</b> = deux tiers. <b>Twice as many</b> = deux fois plus. <b>More than half</b> = plus de la moitié. Et attention à l'oral : <b>thir<u>teen</u></b> traîne sur la fin, <b><u>thir</u>ty</b> tape au début.", "One in four homes has no electricity.", "Un foyer sur quatre n'a pas d'électricité.",
            q("« Deux fois plus de gens » :", "twice as many people | two times more of people | double as people", "Twice as many + nom."),
            t("One ___ three people sleeps badly.", "Une personne sur trois dort mal.", "in", "out of")),
          note("Pour décrire une évolution : <b>go up, rise</b> (monter) et <b>go down, fall</b> (baisser). Rise, <b>rose</b>, risen ; fall, <b>fell</b>, fallen. Et <b>by</b> donne l'écart, <b>to</b> donne l'arrivée : prices rose <b>by</b> 5 % (de 5 %) <b>to</b> £10 (jusqu'à 10 livres).", "The river rose by two metres in one night.", "La rivière est montée de deux mètres en une nuit.",
            t("Prices rose ___ 10%. (de 10 %)", "Les prix ont augmenté de 10 %.", "by"),
            q("Le passé de fall :", "fell | falled | felt", "Fall, fell, fallen.")),
        ],
        mots: `earthquake | tremblement de terre | The earthquake lasted ten seconds. | Le tremblement de terre a duré dix secondes.
hurricane | ouragan | The hurricane is moving north. | L'ouragan remonte vers le nord.
wildfire | feu de forêt | The wildfire is under control. | Le feu de forêt est maîtrisé.
evacuate | évacuer | They had to evacuate the village. | Ils ont dû évacuer le village.
survivor | survivant | They found a survivor. | Ils ont trouvé un survivant.
volunteer | bénévole | Every volunteer brought blankets. | Chaque bénévole a apporté des couvertures.
death toll | bilan (des morts) | The death toll is still unknown. | Le bilan est encore inconnu.
severe | sévère, grave | Severe weather is expected. | On attend du mauvais temps violent.
collapse | s'effondrer | The roof could collapse. | Le toit pourrait s'effondrer.
rise | monter, augmenter | Temperatures will rise tomorrow. | Les températures vont monter demain.
twice as many | deux fois plus | We have twice as many calls. | On a deux fois plus d'appels.
third of | tiers de | A third of the town is under water. | Un tiers de la ville est sous l'eau.
million | million | A million people have no water. | Un million de personnes n'ont pas d'eau.
average of | moyenne de | An average of ten people call every day. | En moyenne, dix personnes appellent chaque jour.
approximately | environ | It's approximately five miles long. | Ça fait environ huit kilomètres de long.
on average | en moyenne | On average, it rains 150 days a year. | En moyenne, il pleut 150 jours par an.
affected | touché, concerné | The affected area is closed. | La zone touchée est fermée.
humanitarian aid | aide humanitaire | Humanitarian aid arrived by plane. | L'aide humanitaire est arrivée par avion.
shortage | pénurie | There's a shortage of bread. | Il y a une pénurie de pain.
precaution | précaution | It's just a precaution. | C'est juste une précaution.
strong winds | vents forts | Strong winds closed the bridge. | Des vents forts ont fermé le pont.
stay indoors | rester à l'intérieur | Please stay indoors tonight. | Restez à l'intérieur ce soir, s'il vous plaît.`,
        d: dial("La tempête Brenda", 1.3, "A=meghane,B=nadia", `
A | Storm Brenda arrived last night. Nadia, you're on the coast. What can you see? | La tempête Brenda est arrivée cette nuit. Nadia, vous êtes sur la côte. Que voyez-vous ?
B | Nothing, Méghane. My hood is over my eyes. | Rien, Méghane. J'ai ma capuche sur les yeux.
A | How strong is the wind? | Quelle est la force du vent ?
B | Approximately eighty miles an hour. One in five trees has fallen. | Environ cent trente kilomètres à l'heure. Un arbre sur cinq est tombé.
A | Are people staying indoors? | Les gens restent à l'intérieur ?
B | Most of them, yes. But I saw a man walking his dog. | La plupart, oui. Mais j'ai vu un homme promener son chien.
A | In this wind? | Par ce vent ?
B | The dog was flying, Méghane. Like a kite. | Le chien volait, Méghane. Comme un cerf-volant.`,
          `Combien d'arbres sont tombés ? | Un sur cinq | Cinq | La moitié
Pourquoi Nadia ne voit-elle rien ? | Sa capuche est sur ses yeux | Il fait nuit | Il y a du brouillard`),
        l: lect("Une nuit sous l'eau", "The river Marl rose by almost three metres on Sunday night, and a third of the village of Lower Hatch is now under water. More than two hundred people had to leave their homes. Fortunately, nobody was injured. 'We expected some rain, but this was twice as much as usual,' said a spokesperson. Volunteers worked through the night with boats and torches. One of them, a 71-year-old retired nurse, rescued eleven neighbours, four cats and a wedding cake. 'The wedding is on Saturday,' she explained. 'You can't replace a cake like that.' Schools will stay closed until Wednesday. More rain is expected, but the worst seems to be over.", "La rivière Marl est montée de presque trois mètres dimanche soir, et un tiers du village de Lower Hatch est maintenant sous l'eau. Plus de deux cents personnes ont dû quitter leur maison. Heureusement, personne n'a été blessé. « On s'attendait à de la pluie, mais là c'était deux fois plus que d'habitude », a dit un porte-parole. Des bénévoles ont travaillé toute la nuit avec des bateaux et des lampes. L'une d'eux, une infirmière retraitée de 71 ans, a secouru onze voisins, quatre chats et un gâteau de mariage. « Le mariage est samedi », a-t-elle expliqué. « Un gâteau pareil, ça ne se remplace pas. » Les écoles resteront fermées jusqu'à mercredi. On attend encore de la pluie, mais le pire semble passé.",
          `De combien la rivière est-elle montée ? | De presque trois mètres | D'un tiers | De deux cents mètres
Pourquoi l'infirmière a-t-elle sauvé le gâteau ? | Le mariage est samedi | Elle avait faim | C'était le sien`),
      }),
      lecon("infos-4", "Elle m'a demandé si…", "He asked me if I was ready", {
        n: [
          note("Rapporter une question : on garde l'ordre normal, et le verbe recule. « Where <b>do you live</b>? » → He asked me where <b>I lived</b>. Pour une question à oui/non : <b>if</b>. « Are you ready? » → She asked <b>if I was ready</b>. Plus de do, plus de point d'interrogation.", "She asked me where I had found it.", "Elle m'a demandé où je l'avais trouvé.",
            q("« Do you like tea? » → He asked me…", "if I liked tea | do I like tea | if did I like tea", "Oui/non → if, et ordre normal."),
            t("\"Where is he?\" → She asked where he ___.", "Elle a demandé où il était.", "was")),
          note("Rapporter un ordre ou une demande : <b>tell / ask + personne + to + verbe</b>. « Sit down! » → He <b>told me to sit</b> down. « Don't touch! » → She told me <b>not to touch</b>. En français : « il m'a dit <i>de</i> m'asseoir », « de <i>ne pas</i> toucher ».", "They asked us to wait outside.", "Ils nous ont demandé d'attendre dehors.",
            t("He told me ___ to worry.", "Il m'a dit de ne pas m'inquiéter.", "not"),
            q("« Close the door! » → She told me…", "to close the door | that close the door | close the door", "Tell + personne + to.")),
        ],
        mots: `suspect | suspect | The suspect has a red beard. | Le suspect a une barbe rousse.
crime | crime, délit | Is it a crime to sing badly? | Est-ce un crime de chanter mal ?
burglar | cambrioleur | The burglar left his shoes. | Le cambrioleur a laissé ses chaussures.
burglary | cambriolage | There was a burglary next door. | Il y a eu un cambriolage à côté.
detective | inspecteur | The detective looked at the cake. | L'inspecteur a regardé le gâteau.
evidence | preuves | There's no evidence against her. | Il n'y a pas de preuves contre elle.
fingerprint | empreinte digitale | They found one fingerprint. | Ils ont trouvé une empreinte digitale.
court | tribunal | He'll be in court on Monday. | Il sera au tribunal lundi.
judge | juge | The judge fell asleep. | Le juge s'est endormi.
lawyer | avocat | I want to call my lawyer. | Je veux appeler mon avocat.
trial | procès | The trial lasted a week. | Le procès a duré une semaine.
guilty | coupable | I feel guilty about the cake. | Je me sens coupable pour le gâteau.
innocent | innocent | She says she's innocent. | Elle dit qu'elle est innocente.
prison | prison | He spent a night in prison. | Il a passé une nuit en prison.
sentence of | peine de | He got a sentence of two years. | Il a eu une peine de deux ans.
question someone | interroger quelqu'un | It isn't easy to question someone who cries. | Ce n'est pas facile d'interroger quelqu'un qui pleure.
alibi | alibi | Do you have an alibi? | Vous avez un alibi ?
motive | mobile (du crime) | What was the motive? | Quel était le mobile ?
break into | entrer par effraction dans | Someone tried to break into my car. | Quelqu'un a essayé d'entrer dans ma voiture.
get away with | s'en tirer | You won't get away with it! | Tu ne t'en tireras pas comme ça !
footprint | empreinte de pas | There's a footprint in the flour. | Il y a une empreinte de pas dans la farine.
handcuffs | menottes | The handcuffs were too big. | Les menottes étaient trop grandes.`,
        d: dial("L'affaire du gâteau", 1.3, "A=meghane,B=ben", `
A | The police questioned you about the cake. What did they ask? | La police vous a interrogé au sujet du gâteau. Qu'ont-ils demandé ?
B | They asked me where I was at midnight. | Ils m'ont demandé où j'étais à minuit.
A | And what did you tell them? | Et vous leur avez dit quoi ?
B | That I was in the kitchen. | Que j'étais dans la cuisine.
A | That's not a very good alibi. | Ce n'est pas un très bon alibi.
B | Then they asked if I liked chocolate. | Ensuite ils m'ont demandé si j'aimais le chocolat.
A | And? | Et ?
B | My lawyer told me not to answer. | Mon avocat m'a dit de ne pas répondre.
A | You've got chocolate on your nose, Ben. | Vous avez du chocolat sur le nez, Ben.`,
          `Où était Ben à minuit ? | Dans la cuisine | Au lit | Au restaurant
Que lui a conseillé son avocat ? | De ne pas répondre | De tout avouer | De se laver`),
        r: redac("Le témoin", 45, "Tu as vu quelque chose de bizarre et un inspecteur t'a posé des questions. Raconte à un ami : ce qu'il t'a demandé (He asked me if / where…), ce que tu as répondu, et ce qu'il t'a dit de faire (He told me to…).", [
          ["Rapporte une question", "\\basked (me|us)? ?(if|whether|where|what|when|why|who|how)\\b", "He asked me what I had seen."],
          ["Rapporte ta réponse", "\\b(i|we) (told|said|answered|replied)\\b", "I told him I had seen a man."],
          ["Rapporte une demande (told me to / asked me to)", "\\b(told|asked) (me|us) (not )?to \\w+", "He told me to stay at home."],
          ["Donne un détail bizarre", "\\b(strange|weird|wearing|carrying|running|dancing|singing|holding|dressed|looked)\\b", "The man was wearing one shoe."],
        ], "You won't believe it! A detective came to my flat last night. He asked me if I had heard a noise, and he asked me where I was at eleven. I told him I had seen a man in the garden. He was wearing a dressing gown and carrying a duck. The detective asked me to describe the duck. He told me not to talk to anyone, so please don't tell your sister.", "Tu ne vas pas le croire ! Un inspecteur est venu chez moi hier soir. Il m'a demandé si j'avais entendu un bruit, et où j'étais à onze heures. Je lui ai dit que j'avais vu un homme dans le jardin. Il portait une robe de chambre et tenait un canard. L'inspecteur m'a demandé de décrire le canard. Il m'a dit de ne parler à personne, alors ne le dis pas à ta sœur."),
      }),
      lecon("infos-5", "Le conseil municipal", "vote, tax, protest", {
        n: [
          note("Pour présenter deux camps : <b>some people… others…</b> (certains… d'autres…), <b>on the one hand… on the other hand…</b> (d'un côté… de l'autre…), <b>be in favour of</b> (être pour), <b>be against</b> (être contre). Après of et against, le verbe prend <b>-ing</b> : I'm against <b>closing</b> the library.", "Some people are in favour, others are against it.", "Certains sont pour, d'autres sont contre.",
            t("I'm against ___ the park. (close)", "Je suis contre la fermeture du parc.", "closing"),
            q("Complète : Some people like it, ___ hate it.", "others | other | the others people", "Others = d'autres, sans nom derrière.")),
          note("Les verbes de changement avec l'argent et les lois : <b>raise</b> taxes (quelqu'un augmente les impôts) mais taxes <b>rise</b> (ils augmentent, tout seuls). <b>Raise</b> a toujours un objet : on lève quelque chose. <b>Rise</b> monte sans personne, comme le soleil.", "They want to raise the price of parking.", "Ils veulent augmenter le prix du stationnement.",
            q("Complète : The council will ___ taxes.", "raise | rise | rose", "Quelqu'un augmente quelque chose : raise."),
            q("Complète : The sun ___ at six.", "rises | raises | is raised", "Tout seul : rise.")),
        ],
        mots: `council | conseil municipal | The council said no. | Le conseil municipal a dit non.
citizen | citoyen | Every citizen can speak. | Chaque citoyen peut prendre la parole.
election | élection | The election is on Thursday. | L'élection est jeudi.
vote for | voter pour | Who did you vote for? | Tu as voté pour qui ?
candidate | candidat | This candidate promises free ice cream. | Ce candidat promet des glaces gratuites.
politician | politicien | I met a politician on the bus. | J'ai croisé un politicien dans le bus.
law | loi | The new law starts in April. | La nouvelle loi démarre en avril.
ban | interdire, interdiction | They want to ban cars. | Ils veulent interdire les voitures.
protest | manifester, manifestation | Hundreds came to protest. | Des centaines de gens sont venus manifester.
in favour of | favorable à | I'm in favour of the idea. | Je suis favorable à l'idée.
on the one hand | d'un côté | On the one hand, it's cheap. | D'un côté, c'est pas cher.
on the other hand | de l'autre côté | On the other hand, it's ugly. | De l'autre côté, c'est moche.
unemployed | au chômage | My brother is unemployed. | Mon frère est au chômage.
poverty | pauvreté | They're fighting poverty. | Ils luttent contre la pauvreté.
wealthy | riche, fortuné | It's a wealthy area. | C'est un quartier riche.
equal | égal | Everyone should have equal rights. | Tout le monde devrait avoir des droits égaux.
right to | droit de | You have the right to be silent. | Vous avez le droit de garder le silence.
petition | pétition | Will you sign the petition? | Tu veux bien signer la pétition ?
public transport | transports en commun | Public transport is free on Sundays. | Les transports en commun sont gratuits le dimanche.
majority | majorité | The majority voted yes. | La majorité a voté oui.
policy | politique, règlement | It's our new parking policy. | C'est notre nouveau règlement de stationnement.
prime minister | Premier ministre | The prime minister is on holiday. | Le Premier ministre est en vacances.`,
        d: dial("Le débat des canards", 1.3, "A=meghane,B=hannah,C=mark", `
A | Tonight: should we ban ducks from the town centre? | Ce soir : faut-il interdire les canards dans le centre-ville ?
B | I'm against it! Ducks are citizens too. | Je suis contre ! Les canards sont aussi des citoyens.
C | On the one hand, they're pretty. On the other hand, one of them attacked my hat. | D'un côté, ils sont jolis. De l'autre, l'un d'eux a attaqué mon chapeau.
B | You were sitting on her eggs, Mr Mayor. | Vous étiez assis sur ses œufs, monsieur le maire.
C | It was a public bench! | C'était un banc public !
A | Some people say you're afraid of ducks. | Certains disent que vous avez peur des canards.
C | The majority of people are in favour of this law. | La majorité des gens sont favorables à cette loi.
B | You asked three people. | Vous avez interrogé trois personnes.`,
          `Quelle est la position de Hannah ? | Elle est contre l'interdiction | Elle est pour | Elle n'a pas d'avis
Pourquoi le canard a-t-il attaqué ? | Le maire était assis sur ses œufs | Il avait faim | Le chapeau était rouge`),
        r: redac("Ma ville sans voitures ?", 50, "Le conseil veut interdire les voitures dans le centre-ville. Donne ton avis : dis si tu es pour ou contre, donne un argument de chaque côté (On the one hand… On the other hand…), et propose une solution.", [
          ["Dis si tu es pour ou contre", "\\b(in favour of|against|i agree|i disagree|i think|i believe)\\b", "I'm in favour of this idea."],
          ["Donne un argument d'un côté", "\\bon the one hand\\b|\\bsome people\\b", "On the one hand, the air would be cleaner."],
          ["Donne l'argument de l'autre côté", "\\bon the other hand\\b|\\bothers\\b|\\bhowever\\b", "On the other hand, some shops would lose customers."],
          ["Propose une solution", "\\b(should|could|we need|let us|instead|why not)\\b", "The council should offer free buses."],
        ], "I'm in favour of this idea. On the one hand, the air would be cleaner and children could play outside. On the other hand, some people can't walk very far, and shops might lose customers. The council should offer free buses and build a big car park outside the town. If the buses were free, I would sell my car tomorrow.", "Je suis favorable à cette idée. D'un côté, l'air serait plus propre et les enfants pourraient jouer dehors. De l'autre, certaines personnes ne peuvent pas marcher très loin, et les magasins pourraient perdre des clients. Le conseil devrait proposer des bus gratuits et construire un grand parking à l'extérieur de la ville. Si les bus étaient gratuits, je vendrais ma voiture demain."),
      }),
      lecon("infos-6", "Fait ou opinion ?", "it is said that…", {
        n: [
          note("Un journaliste prudent ne dit pas « c'est vrai », il dit <b>qui</b> le dit : <b>according to</b> experts (selon), <b>apparently</b> (apparemment), <b>it is said that…</b> (on dit que…), <b>supposedly</b> (soi-disant). Repère ces mots : ils veulent dire « ce n'est pas moi qui l'affirme ».", "According to a study, coffee makes us happier.", "Selon une étude, le café nous rend plus heureux.",
            q("Quelle phrase est un <b>fait</b> ?", "The bridge was built in 1932. | The bridge is horrible. | We should close the bridge.", "Une date se vérifie. Une opinion se discute."),
            t("___ to experts, it will rain.", "Selon les experts, il va pleuvoir.", "According")),
          note("Le conditionnel des journalistes français (« il <i>aurait</i> menti ») n'existe pas en anglais ! On passe par <b>may have / might have + participe</b> ou <b>reportedly</b> : The minister <b>may have lied</b> = le ministre aurait menti. Jamais « would have » pour une rumeur.", "The thief may have left the country.", "Le voleur aurait quitté le pays.",
            q("« Il aurait acheté un tigre » (rumeur) :", "He may have bought a tiger. | He would have bought a tiger. | He would buy a tiger.", "Rumeur : may have + participe."),
            t("She might ___ lost it.", "Elle l'aurait perdu, peut-être.", "have")),
        ],
        mots: `apparently | apparemment | Apparently, he has a twin. | Apparemment, il a un jumeau.
reportedly | selon certaines sources | The film reportedly cost fifty million. | Le film aurait coûté cinquante millions.
study | étude | A new study says the opposite. | Une nouvelle étude dit le contraire.
expert | expert | I'm not an expert, but it's burning. | Je ne suis pas expert, mais ça brûle.
fact | fait | Is it a fact or an opinion? | C'est un fait ou une opinion ?
prove | prouver | Can you prove it? | Tu peux le prouver ?
biased | partial, orienté | This article is biased. | Cet article est orienté.
point of view | point de vue | I understand your point of view. | Je comprends ton point de vue.
personally | personnellement | Personally, I like it. | Personnellement, j'aime bien.
in my opinion | à mon avis | In my opinion, it's a bad idea. | À mon avis, c'est une mauvaise idée.
as for me | quant à moi | As for me, I'm staying. | Quant à moi, je reste.
convince | convaincre | You can't convince everyone. | On ne peut pas convaincre tout le monde.
argument | argument, dispute | That's a good argument. | C'est un bon argument.
debate | débat | The debate was live on the radio. | Le débat était en direct à la radio.
controversial | controversé | It's a controversial subject. | C'est un sujet controversé.
poll | sondage | The poll shows a big change. | Le sondage montre un grand changement.
trend | tendance | It's the latest trend. | C'est la dernière tendance.
researcher | chercheur | The researcher drank nine coffees. | Le chercheur a bu neuf cafés.
conclude | conclure | They conclude that cats are smarter. | Ils concluent que les chats sont plus malins.
contradict | contredire | You always contradict me! | Tu me contredis toujours !
objective | objectif | A journalist should be objective. | Un journaliste devrait être objectif.
generally | en général | People generally prefer good news. | En général, les gens préfèrent les bonnes nouvelles.`,
        d: dial("L'étude qui dérange", 1.3, "A=meghane,B=callum", `
A | According to a new study, people who sing at work are happier. | Selon une nouvelle étude, les gens qui chantent au travail sont plus heureux.
B | And the people next to them? | Et les gens à côté d'eux ?
A | The study doesn't say. | L'étude ne le dit pas.
B | Who paid for this study? | Qui a payé cette étude ?
A | Apparently, a karaoke company. | Apparemment, une société de karaoké.
B | So it's biased. | Donc elle est orientée.
A | In my opinion, facts are facts. | À mon avis, les faits sont les faits.
B | How many people did they ask? | Ils ont interrogé combien de personnes ?
A | Four. In a karaoke bar. | Quatre. Dans un bar karaoké.`,
          `Qui a payé l'étude ? | Une société de karaoké | L'État | Une université
Combien de personnes ont été interrogées ? | Quatre | Quarante | Quatre cents`),
        l: lect("Les chats sont-ils plus malins ?", "It is said that cats don't care about us. A group of researchers wanted to find out. They put forty cats in a room, one by one, with their owner and a stranger. Both people called the cat's name. According to the study, most of the cats knew their owner's voice: their ears moved, or their head turned. But almost none of them came. The researchers concluded that cats can recognise us perfectly well. They simply choose not to answer. Personally, I think forty cats isn't enough to prove anything. But last night I called mine. He looked at me, he closed his eyes, and I must admit that I believed every word.", "On dit que les chats se fichent de nous. Un groupe de chercheurs a voulu savoir. Ils ont mis quarante chats dans une pièce, un par un, avec leur maître et un inconnu. Les deux personnes appelaient le chat par son nom. Selon l'étude, la plupart des chats connaissaient la voix de leur maître : leurs oreilles bougeaient, ou leur tête tournait. Mais presque aucun n'est venu. Les chercheurs ont conclu que les chats nous reconnaissent parfaitement. Ils choisissent simplement de ne pas répondre. Personnellement, je pense que quarante chats, ce n'est pas assez pour prouver quoi que ce soit. Mais hier soir, j'ai appelé le mien. Il m'a regardé, il a fermé les yeux, et je dois avouer que j'ai cru chaque mot.",
          `Qu'ont fait la plupart des chats ? | Ils ont reconnu la voix sans venir | Ils sont venus | Ils n'ont rien entendu
Quelle phrase est une opinion de l'auteur ? | Quarante chats, ce n'est pas assez | Les oreilles bougeaient | Il y avait un inconnu`),
      }),
      lecon("infos-7", "Vrai ou bobard ?", "It can't be true!", {
        n: [
          note("Jouons au détective avec le passé. <b>Must have + participe</b> = c'est sûrement ça qui s'est passé. <b>Can't have + participe</b> = impossible que ce soit arrivé. <b>He must have forgotten</b> (il a dû oublier). <b>She can't have written that</b> (elle n'a pas pu écrire ça).", "Someone must have changed the photo.", "Quelqu'un a dû modifier la photo.",
            t("It's not here. I ___ have left it at home. (sûrement)", "Ce n'est pas ici. J'ai dû le laisser à la maison.", "must"),
            q("« Il n'a pas pu dire ça ! »", "He can't have said that! | He mustn't have said that! | He can't has said that!", "Impossible : can't have + participe.")),
          note("Pour douter avec élégance : <b>It sounds too good to be true</b> (trop beau pour être vrai), <b>I doubt it</b> (j'en doute), <b>It doesn't make sense</b>. Et les trois questions magiques face à une info : <b>Who</b> wrote it? <b>When</b>? <b>How do they know</b>?", "If it sounds too good to be true, it probably is.", "Si ça a l'air trop beau pour être vrai, ça l'est sûrement.",
            o("C'est trop beau pour être vrai.", "It's too good to be true.", "very"),
            q("Un inconnu t'offre un million par mail. Tu penses :", "It can't be true. | It must be true. | It has to be true.", "Impossible : can't.")),
        ],
        mots: `fake news | fausse information | It's fake news, don't share it. | C'est une fausse information, ne la partage pas.
hoax | canular | The whole story was a hoax. | Toute l'histoire était un canular.
doubt | douter, doute | I doubt he's a prince. | Je doute qu'il soit prince.
suspicious | louche, méfiant | This email looks suspicious. | Ce mail a l'air louche.
mislead | induire en erreur | The title is made to mislead you. | Le titre est fait pour te tromper.
verify | vérifier | Verify before you share. | Vérifie avant de partager.
reliable source | source fiable | Is it a reliable source? | C'est une source fiable ?
go viral | devenir viral | The video will go viral. | La vidéo va devenir virale.
follower | abonné | A follower wrote to me. | Un abonné m'a écrit.
anonymous | anonyme | The letter was anonymous. | La lettre était anonyme.
website address | adresse du site | Look closely at the website address. | Regarde bien l'adresse du site.
click on the link | cliquer sur le lien | Never click on the link. | Ne clique jamais sur le lien.
scam | arnaque | It's a scam, delete it. | C'est une arnaque, supprime-le.
fall for | tomber dans le panneau | Don't fall for it! | Ne tombe pas dans le panneau !
gullible | crédule | I'm so gullible! | Je suis tellement crédule !
edited | retouché, modifié | The photo is clearly edited. | La photo est clairement retouchée.
realistic | réaliste | The fake is very realistic. | Le faux est très réaliste.
artificial intelligence | intelligence artificielle | It was made by artificial intelligence. | Ça a été fait par une intelligence artificielle.
spread | se propager, répandre | Rumours spread fast. | Les rumeurs se propagent vite.
common sense | bon sens | Use your common sense. | Sers-toi de ton bon sens.
too good to be true | trop beau pour être vrai | The price is too good to be true. | Le prix est trop beau pour être vrai.
believe it or not | crois-le ou non | Believe it or not, it's true. | Crois-le ou non, c'est vrai.`,
        d: dial("Le requin de l'autoroute", 1.35, "A=meghane,B=emilie", `
A | Émilie, look! There's a shark on the motorway! | Émilie, regarde ! Il y a un requin sur l'autoroute !
B | That can't be real. | Ça ne peut pas être vrai.
A | There's a photo! | Il y a une photo !
B | It must have been edited. Look at the water. The cars are dry. | Elle a dû être retouchée. Regarde l'eau. Les voitures sont sèches.
A | Maybe they have good wipers. | Peut-être qu'elles ont de bons essuie-glaces.
B | Who posted it? | Qui l'a publiée ?
A | "Shark Lover 88". Eleven followers. | « Shark Lover 88 ». Onze abonnés.
B | And you want to read it on air tonight? | Et tu veux la lire à l'antenne ce soir ?
A | I may have already done it. | Il se pourrait que je l'aie déjà fait.`,
          `Quel détail trahit la photo ? | Les voitures sont sèches | Le requin sourit | Il fait nuit
Qu'a peut-être déjà fait Méghane ? | Elle a annoncé la fausse info | Elle a appelé la police | Elle a supprimé la photo`),
        l: lect("Comment repérer un bobard", "You see an incredible story on your phone. Before you share it, ask yourself four questions. First: who wrote it? If there's no name, be suspicious. Second: when? Old photos often come back with new stories. Third: can you find it somewhere else? If a giant spider had really eaten a bus in Leeds, every newspaper would talk about it. Fourth: how do you feel? Fake news is made to make you angry or scared, because angry people click faster. If your heart is beating, put the phone down and make a cup of tea. The story will still be there in five minutes. And if it isn't, it can't have been true.", "Tu vois une histoire incroyable sur ton téléphone. Avant de la partager, pose-toi quatre questions. Un : qui l'a écrite ? S'il n'y a pas de nom, méfie-toi. Deux : quand ? De vieilles photos reviennent souvent avec de nouvelles histoires. Trois : la trouves-tu ailleurs ? Si une araignée géante avait vraiment mangé un bus à Leeds, tous les journaux en parleraient. Quatre : qu'est-ce que tu ressens ? Les fausses infos sont faites pour te mettre en colère ou te faire peur, parce que les gens en colère cliquent plus vite. Si ton cœur bat fort, pose le téléphone et fais-toi un thé. L'histoire sera encore là dans cinq minutes. Et si elle n'y est plus, c'est qu'elle ne pouvait pas être vraie.",
          `Pourquoi les bobards nous mettent-ils en colère ? | Pour qu'on clique plus vite | Par accident | Pour nous informer
Que conseille l'auteur quand le cœur s'emballe ? | Se faire un thé | Partager vite | Appeler un ami`),
      }),
      lecon("infos-8", "Le journal de 20 heures", "And finally…", {
        n: [
          note("Un journal a sa musique. On ouvre : <b>Good evening, here are the headlines.</b> On passe : <b>Moving on to…, Meanwhile, in…, In other news…</b> On rend la main : <b>Over to you, Nadia</b>. Et on finit par l'histoire légère : <b>And finally…</b> Ces mots sont tes panneaux : à l'oreille, ils annoncent un nouveau sujet.", "In other news, a cow has been found on a roof.", "Dans le reste de l'actualité, une vache a été trouvée sur un toit.",
            q("Tu entends « And finally… » :", "C'est la dernière info, souvent amusante | Ça commence | C'est la météo", "And finally ferme le journal."),
            o("À vous, Nadia.", "Over to you, Nadia.", "for")),
          note("Le grand bilan des temps du passé dans un reportage : l'info fraîche au <b>present perfect</b> (A man <b>has been</b> arrested), puis les détails au <b>prétérit</b> (It <b>happened</b> at noon), le décor en <b>was -ing</b> (He <b>was carrying</b> a fish), et l'avant au <b>had</b> (He <b>had stolen</b> it). Les quatre dans une seule histoire !", "A man has been arrested. He was carrying a fish that he had stolen.", "Un homme a été arrêté. Il portait un poisson qu'il avait volé.",
            t("It ___ at midnight. (happen)", "Ça s'est passé à minuit.", "happened"),
            t("He was running because he ___ stolen a bike.", "Il courait parce qu'il avait volé un vélo.", "had")),
        ],
        mots: `in other news | dans le reste de l'actualité | In other news, the zoo is open again. | Dans le reste de l'actualité, le zoo a rouvert.
moving on to | passons à | Moving on to sport, we lost. | Passons au sport : on a perdu.
over to you | à vous | Over to you, Nadia. | À vous, Nadia.
stay tuned | restez à l'écoute | Stay tuned for the weather. | Restez à l'écoute pour la météo.
join us | nous rejoindre | Join us again tomorrow. | Retrouvez-nous demain.
on the scene | sur place | Our reporter is on the scene. | Notre reporter est sur place.
eyewitness | témoin oculaire | An eyewitness saw it all. | Un témoin oculaire a tout vu.
footage | images filmées | The footage is amazing. | Les images sont incroyables.
celebrity | célébrité | A celebrity bought the castle. | Une célébrité a acheté le château.
scandal | scandale | It's the scandal of the week. | C'est le scandale de la semaine.
retirement | retraite | He's enjoying his retirement. | Il profite de sa retraite.
charity | association caritative | The money goes to charity. | L'argent va à une association.
hero | héros | Everyone calls him a hero. | Tout le monde l'appelle un héros.
award | prix, récompense | She won an award for her courage. | Elle a gagné un prix pour son courage.
courage | courage | It takes courage to say sorry. | Il faut du courage pour s'excuser.
global | mondial | It's a global problem. | C'est un problème mondial.
climate | climat | The climate is changing fast. | Le climat change vite.
pollution | pollution | Pollution is falling in the city. | La pollution baisse en ville.
solar panel | panneau solaire | Our school has a solar panel. | Notre école a un panneau solaire.
good cause | bonne cause | It's for a good cause. | C'est pour une bonne cause.
viewer | téléspectateur | A viewer sent us this video. | Un téléspectateur nous a envoyé cette vidéo.
that's all for tonight | c'est tout pour ce soir | That's all for tonight. | C'est tout pour ce soir.`,
        d: dial("Et pour finir…", 1.35, "A=meghane,B=nadia,C=owen", `
A | Good evening, here are the headlines. The mayor has resigned after what he called "a duck incident". | Bonsoir, voici les titres. Le maire a démissionné après ce qu'il a appelé « un incident avec un canard ».
A | In other news, a solar panel has been stolen from the police station. Nadia is on the scene. | Dans le reste de l'actualité, un panneau solaire a été volé au commissariat. Nadia est sur place.
B | Thank you, Méghane. Police say they had just switched it on. They're now working in the dark. | Merci, Méghane. La police dit qu'elle venait de l'allumer. Elle travaille maintenant dans le noir.
A | And finally, a horse has won the city's courage award. | Et pour finir, un cheval a gagné le prix du courage de la ville.
C | That's my horse! | C'est mon cheval !
A | Gerald was walking home when he saw a child in the river. | Gérald rentrait à pied quand il a vu un enfant dans la rivière.
C | He had never swum before! | Il n'avait jamais nagé avant !
A | Owen, you're not on air. And please stop crying on my papers. That's all for tonight. | Owen, tu n'es pas à l'antenne. Et arrête de pleurer sur mes papiers. C'est tout pour ce soir.`,
          `Pourquoi la police travaille-t-elle dans le noir ? | On lui a volé son panneau solaire | Il y a une tempête | C'est la nuit du climat
Qui a reçu le prix du courage ? | Gérald, le cheval | Owen | Le maire`),
        r: redac("Ton journal à toi", 60, "Écris ton propre bulletin de trois infos, vraies ou inventées : une ouverture, une info fraîche (has been…), une info avec ce que quelqu'un a dit (said that…), une histoire drôle avec And finally…, et la fin.", [
          ["Ouvre le journal", "\\b(good (evening|morning|afternoon)|here are the headlines|welcome|this is)\\b", "Good evening, here are the headlines."],
          ["Donne une info fraîche (has been / has …)", "\\b(has|have) (just |been )?\\w+(ed|en|n|t|d|e|g|m)\\b", "A bank has been robbed."],
          ["Rapporte ce que quelqu'un a dit", "\\b(said|told|according to|added|insisted)\\b", "The mayor said he was happy."],
          ["Termine par l'histoire drôle", "\\bfinally\\b", "And finally, a dog has won the lottery."],
          ["Ferme le journal", "\\b(that is all|good night|goodbye|see you|join us|stay tuned|thank you for)\\b", "That's all for tonight."],
        ], "Good evening, here are the headlines. The library has been saved. More than two thousand people had signed a petition. The mayor said that he loved books, but that he had never been there. In other news, a storm is expected tomorrow, so stay indoors. And finally, a parrot has been arrested in Leeds. It was ordering pizzas by phone. That's all for tonight. Join us again tomorrow.", "Bonsoir, voici les titres. La bibliothèque a été sauvée. Plus de deux mille personnes avaient signé une pétition. Le maire a dit qu'il adorait les livres, mais qu'il n'y était jamais allé. Dans le reste de l'actualité, une tempête est attendue demain, alors restez à l'intérieur. Et pour finir, un perroquet a été arrêté à Leeds. Il commandait des pizzas par téléphone. C'est tout pour ce soir. Retrouvez-nous demain."),
      }),
    ],
    mission: {
      titre: "Mission : à l'antenne !", lieu: "Studio 1, Harbour News", role: "présentatrice (remplaçante)",
      lignes: [
        dit("You're here! Thank goodness. We're on air in three minutes, and my reporter is stuck in a lift. You're the new reporter!", "Te voilà ! Dieu merci. On est à l'antenne dans trois minutes, et mon reporter est coincé dans un ascenseur. Le nouveau reporter, c'est toi !"),
        choix(["Me? I've never been on air before!", "Perfect, neither had I last week! Listen: a painting has disappeared from the museum.", "Parfait, moi non plus la semaine dernière ! Écoute : un tableau a disparu du musée."],
          ["!Me? I never was on air before!", "Never… before? You need have!", "Expérience de vie : I've never been."],
          ["OK. What happened?", "Straight to the point, I like it! A painting has disappeared from the museum.", "Droit au but, j'adore ! Un tableau a disparu du musée."]),
        dit("Good evening, this is Harbour News. Let's go live to our reporter. What do we know?", "Bonsoir, ici Harbour News. Tout de suite, notre reporter en direct. Que sait-on ?"),
        libre("Annonce le vol, au passif : A painting was / has been…", "\\b(was|has been|were|have been) (stolen|taken|robbed|removed|found)\\b", "A painting was stolen from the museum last night.", "Stolen! And what did the director say?", "Volé ! Et qu'a dit le directeur ?"),
        choix(["He said that he was shocked.", "I understand. And did anyone see the thief?", "Je comprends. Et quelqu'un a vu le voleur ?"],
          ["!He said me that he was shocked.", "Say doesn't like people!", "He told me, ou he said that."],
          ["He told me that he hadn't slept.", "Poor man. And did anyone see the thief?", "Le pauvre. Et quelqu'un a vu le voleur ?"]),
        libre("Raconte ce qu'un témoin a vu (The thief was …ing)", "\\b(was|were) (\\w+ )?\\w+ing\\b", "According to an eyewitness, a man was running with a big bag.", "A big bag! Very suspicious.", "Un grand sac ! Très louche."),
        dit("I've just received a message: 'The thief is a ghost.' What do you think?", "Je viens de recevoir un message : « Le voleur est un fantôme. » Qu'en penses-tu ?"),
        choix(["It can't be true. Who's the source?", "Ghost Lover 88. You're right, let's not read that on air. Oh. I just did.", "Ghost Lover 88. Tu as raison, ne lisons pas ça à l'antenne. Oh. Je viens de le faire."],
          ["!It mustn't be true. Who's the source?", "Mustn't forbids. You want impossible!", "Impossible = can't be true."],
          ["It must be a hoax. Have you verified it?", "Verified? I'm a presenter, not a… OK, you're right.", "Vérifié ? Je suis présentatrice, pas… bon, tu as raison."]),
        libre("Rapporte la question que la police t'a posée : They asked me if / where…", "\\b(asked|wanted to know) (me |us )?(if|whether|where|what|when|why|who|how)\\b", "The police asked me where I was last night.", "Wait. YOU? Where were you last night?", "Attends. TOI ? Tu étais où hier soir ?"),
        choix(["I was at home. I had already gone to bed!", "A solid alibi. This was… our reporter, live. That's all for tonight!", "Un alibi solide. C'était… notre reporter, en direct. C'est tout pour ce soir !"],
          ["!I was at home. I have already gone to bed!", "In the past, have puts on its old coat: had.", "L'avant dans le passé : I had already gone."],
          ["My lawyer told me not to answer.", "Ha! You're a natural. That's all for tonight, everyone!", "Ha ! Tu es né pour ça. C'est tout pour ce soir, tout le monde !"]),
        dit("We did it! You know what? You've just understood a whole news bulletin. In English. Go to the station: your level test is waiting!", "On l'a fait ! Tu sais quoi ? Tu viens de comprendre un journal entier. En anglais. File à la gare : ton test de niveau t'attend !"),
      ],
    },
  });
})();
