// Vague 6, Studio City (C1), quartier 2 : le tour des accents. Kira conduit le bus.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_C1 ||= []).push({
    id: "accents", nom: "Le Tour des accents", situation: "UK, US, Australie, Écosse, Irlande…", niveau: "C1",
    guide: "kira", dessin: "accents", couleur: "#0097b2",
    bonjour: ["Seat belts on! Next stop: everywhere.", "Bienvenue à bord ! Il n'y a pas UN anglais, il y en a cent. On va visiter Londres, Glasgow, Dublin, New York, Sydney, Delhi et Lagos sans quitter le quartier. Après ça, plus aucun accent ne te fera peur."],
    lecons: [
      lecon("accents-1", "Pourquoi ils parlent si vite", "Whaddaya want?", {
        n: [
          note("Ils ne parlent pas vite : ils <b>collent les mots</b>. What do you want → <b>« whaddaya want »</b>. Did you eat yet → <b>« jeet yet »</b>. Seuls les mots importants sont prononcés en entier ; les petits (<b>to, of, and, can, for</b>) deviennent un « euh » très court.", "What are you going to do about it?", "Qu'est-ce que tu vas y faire ? (on entend : « whatcha gonna do about it »)",
            q("You hear « wudja do? ». The full sentence is…", "What did you do? | Would you do? | What would you?"),
            q("Which words are almost swallowed?", "to, of, and, can | dog, house, run | never, always")),
          note("<b>Can / can't</b>, le piège : « I <b>can</b> do it » se dit « I <b>k'n DO</b> it » (can avalé, do fort). « I <b>CAN'T</b> do it » : can't est fort. Si tu entends bien le mot, c'est qu'il est <b>négatif</b> !", "I can do it, but I can't do it today.", "Je peux le faire, mais je ne peux pas le faire aujourd'hui.",
            q("You clearly hear the word before « swim ». It is probably…", "can't | can | could"),
            t("I ___ hear you! Speak up!", "Je ne t'entends pas ! Parle plus fort !", "can't", "can not", "cannot")),
        ],
        mots: `syllable | syllabe | Stress the second syllable. | Accentue la deuxième syllabe.
vowel | voyelle | The vowel is very short. | La voyelle est très courte.
consonant | consonne | The last consonant is silent. | La dernière consonne est muette.
intonation | intonation | The intonation goes up. | L'intonation monte.
rhythm | rythme | English has its own rhythm. | L'anglais a son propre rythme.
mispronounce | mal prononcer | Everyone will mispronounce my name. | Tout le monde va mal prononcer mon nom.
slur | articuler mal, avaler ses mots | He starts to slur after two beers. | Il avale ses mots après deux bières.
articulate | articuler ; éloquent | Teachers articulate every word. | Les profs articulent chaque mot.
mutter | marmonner | Don't mutter, speak up! | Ne marmonne pas, parle plus fort !
regional | régional | It's a regional accent. | C'est un accent régional.
thick accent | fort accent | The farmer has a thick accent. | Le fermier a un fort accent.
broad | très marqué ; large | He speaks with a broad accent. | Il parle avec un accent très marqué.
dialect | dialecte | It's a dialect, not a mistake. | C'est un dialecte, pas une faute.
ear for languages | oreille pour les langues | You have an ear for languages. | Tu as l'oreille pour les langues.
catch every word | saisir chaque mot | You don't need to catch every word. | Tu n'as pas besoin de saisir chaque mot.
context | contexte | The context will help you. | Le contexte t'aidera.
unintelligible | inintelligible | The announcement was unintelligible. | L'annonce était inintelligible.
come again | pardon, tu peux répéter | Come again? I didn't hear. | Pardon ? Je n'ai pas entendu.
rapid | rapide | Her speech is rapid but clear. | Son débit est rapide mais clair.
blend | fusionner, mélanger | The words blend together. | Les mots se mélangent.
exposure | exposition, bain (de langue) | You need daily exposure to English. | Il te faut un bain d'anglais quotidien.`,
        d: dial("Le chauffeur et le passager", 1.8, "A=kira,B=hank", `
A | Whatcha doin' tonight, Hank? | Tu fais quoi ce soir, Hank ?
B | Dunno. Whaddaya wanna do? | Chais pas. Tu veux faire quoi ?
A | I'm teaching. Would you say that again slowly, please? | Je donne un cours. Tu peux redire ça lentement, s'il te plaît ?
B | I do not know. What do you want to do? | Je ne sais pas. Que voulez-vous faire ?
A | You sound like a robot. | On dirait un robot.
B | You asked for it! | C'est toi qui l'as demandé !
A | And that's the secret, everyone. Slow English doesn't exist. | Et c'est ça, le secret, tout le monde. L'anglais lent n'existe pas.
B | So we're off? | Alors, on y va ?
A | We're off. Who's hungry? | On y va. Qui a faim ?
B | Me. Jeet yet? | Moi. T'as mangé ?`,
          `"Jeet yet?" is a fast way to say… | Did you eat yet? | Is it yet? | Just yet?
Why does Hank sound like a robot? | Because nobody separates every word | Because he's American | Because he's tired`),
        l: lect("The squashed sentence", "Take the sentence 'I should have gone to the shop'. A dictionary would give you eight words. Your ear will get about four. 'Should have' becomes 'shoulda'. 'To the' becomes a small cough. In real life, what comes out is something like 'I shoulda gone t'the shop', and the only words that shine are 'gone' and 'shop'. Everything else is there, but in the dark. It's tempting to think that native speakers are lazy. They aren't: they're efficient. English puts its weight on the words that carry the meaning, at more or less regular intervals, and squeezes the rest in between, like clothes in a suitcase. French gives every syllable a seat. That's why a French learner tends to listen for every word, panics at the first hole, and misses the end. So don't chase the small words. Wait for the loud ones, and let your brain do what it already does in noisy bars: guess.", "Prenez la phrase « I should have gone to the shop ». Un dictionnaire vous donnerait huit mots. Votre oreille en recevra environ quatre. « Should have » devient « shoulda ». « To the » devient une petite toux. Dans la vraie vie, ce qui sort ressemble à « I shoulda gone t'the shop », et les seuls mots qui brillent sont « gone » et « shop ». Tout le reste est là, mais dans le noir. On est tenté de croire que les anglophones sont paresseux. Non : ils sont efficaces. L'anglais met son poids sur les mots qui portent le sens, à intervalles à peu près réguliers, et tasse le reste entre les deux, comme des vêtements dans une valise. Le français donne un siège à chaque syllabe. C'est pour ça qu'un francophone a tendance à guetter chaque mot, panique au premier trou, et rate la fin. Alors ne courez pas après les petits mots. Attendez les forts, et laissez votre cerveau faire ce qu'il fait déjà dans les bars bruyants : deviner.",
          `What should you listen for? | The loud, important words | Every small word | The grammar
Why are the words compared to clothes in a suitcase? | They're squeezed together | They're expensive | They're colourful`),
      }),
      lecon("accents-2", "Londres et les Anglais", "You all right, mate?", {
        n: [
          note("À Londres, le <b>t</b> disparaît dans la gorge : <b>water → « wa'er »</b>, a bit of → « a bi' of ». Le <b>th</b> devient f ou v : think → « fink », brother → « bruvver ». Et le <b>h</b> tombe : 'ouse, 'ello. L'accent « de la BBC » est parlé par très peu de gens !", "Can I have a bottle of water?", "Je peux avoir une bouteille d'eau ? (à Londres : « a bo'le o' wa'er »)",
            q("« I fink it's be'er » means…", "I think it's better | I find a bear | I finished the beer"),
            q("« You all right? » in England is…", "just « hello » | a question about your health | an insult")),
          note("La petite question de fin : <b>isn't it? doesn't he? aren't you?</b> À Londres, beaucoup de gens mettent <b>innit</b> partout : « He lives here, <b>innit</b>. » Ce n'est pas une vraie question, c'est une virgule amicale. À comprendre, pas à écrire dans un mail !", "It's cold, innit?", "Il fait froid, hein ?",
            q("« Innit » comes from…", "isn't it | in it | inside"),
            t("You're from London, ___ you?", "Tu viens de Londres, non ?", "aren't")),
        ],
        mots: `innit | hein, n'est-ce pas (familier) | It's lovely, innit? | C'est joli, hein ?
cockney | cockney (de l'est de Londres) | My granddad speaks cockney. | Mon papi parle cockney.
posh | chic, bourgeois | She has a posh accent. | Elle a un accent bourgeois.
upper-class | de la haute société | It sounds very upper-class. | Ça fait très haute société.
working-class | ouvrier, populaire | He's proud of his working-class roots. | Il est fier de ses racines populaires.
bloke | mec, type (UK) | Who's that bloke? | C'est qui, ce type ?
knackered | crevé (UK) | I'm knackered after the match. | Je suis crevé après le match.
gutted | dégoûté, super déçu (UK) | We lost. I'm gutted. | On a perdu. Je suis dégoûté.
chuffed | super content (UK) | He's chuffed with his new bike. | Il est super content de son nouveau vélo.
dodgy | louche, douteux (UK) | That kebab looks dodgy. | Ce kebab a l'air douteux.
bonkers | cinglé (UK) | The idea is bonkers. | L'idée est cinglée.
loo | petit coin (UK) | Where's the loo? | Où est le petit coin ?
quid | livre sterling (familier) | It costs ten quid. | Ça coûte dix livres.
fiver | billet de cinq (livres) | Can you lend me a fiver? | Tu peux me prêter un billet de cinq ?
cuppa | tasse de thé (UK) | Fancy a cuppa? | Tu veux une tasse de thé ?
ta | merci (UK, familier) | Here's your tea. Ta! | Voilà ton thé. Merci !
nosy | curieux, indiscret | Our neighbour is so nosy. | Notre voisine est tellement curieuse.
peckish | qui a un petit creux (UK) | I'm feeling a bit peckish. | J'ai un petit creux.
faff about | perdre son temps à des bricoles (UK) | Stop faffing! We don't have time to faff about. | Arrête de traîner ! On n'a pas le temps de bricoler.
gobsmacked | stupéfait (UK) | I was gobsmacked. | J'étais stupéfait.
taking the mickey | se payer la tête de quelqu'un | Are you taking the mickey? | Tu te paies ma tête ?
ey up | salut (nord de l'Angleterre) | Ey up, love! | Salut, ma belle !`,
        d: dial("Au marché de l'est de Londres", 1.8, "A=mark,B=kira", `
A | You all right, darlin'? What can I get ya? | Ça va, ma jolie ? Je vous sers quoi ?
B | Two pounds of tomatoes, please. | Deux livres de tomates, s'il vous plaît.
A | That's a fiver, innit. | Ça fait un billet de cinq, hein.
B | A fiver? For tomatoes? Are you taking the mickey? | Cinq livres ? Pour des tomates ? Vous vous payez ma tête ?
A | They're organic! Go on, four quid. | Elles sont bio ! Allez, quatre livres.
B | They look a bit dodgy to me. | Elles me paraissent un peu douteuses.
A | Dodgy? I'm gutted. My nan grew them! | Douteuses ? Je suis dégoûté. C'est ma mamie qui les a fait pousser !
B | Three quid, and I'll say hello to your nan. | Trois livres, et je dirai bonjour à votre mamie.
A | Go on, then. Ta, love. | Allez, d'accord. Merci, ma belle.
B | Cheers. | Merci.`,
          `How much does Kira finally pay? | Three pounds | Five pounds | Four pounds
"I'm gutted" here is… | an exaggeration, for fun | real sadness | about cooking`),
        l: lect("The vowel that tells your address", "'It is impossible for an Englishman to open his mouth without making some other Englishman hate or despise him,' wrote George Bernard Shaw, over a hundred years ago. He was Irish, so he could enjoy it. Things have improved, but not entirely. Say the word 'bath' with a short a, and you're from the North. Say it with a long 'ah', as if a doctor were looking at your throat, and you're from the South, or you'd like people to think so. For decades, newsreaders were expected to sound as if they had been born in the same expensive school. Then, in the war, the BBC let a man from Yorkshire read the news, partly because no enemy could imitate him. Listeners complained that they could no longer believe a word of it. Today, advertisers do the exact opposite: when they want to sound honest, they hire a northern voice. The vowels haven't changed. The prejudice has simply changed sides.", "« Il est impossible à un Anglais d'ouvrir la bouche sans qu'un autre Anglais le haïsse ou le méprise », écrivait George Bernard Shaw il y a plus de cent ans. Il était irlandais, alors il pouvait s'en amuser. Les choses se sont améliorées, mais pas complètement. Dites le mot « bath » avec un a court, et vous venez du Nord. Dites-le avec un long « aah », comme si un médecin regardait votre gorge, et vous venez du Sud, ou vous aimeriez qu'on le croie. Pendant des décennies, les présentateurs devaient parler comme s'ils étaient nés dans la même école hors de prix. Puis, pendant la guerre, la BBC a laissé un homme du Yorkshire lire les nouvelles, en partie parce qu'aucun ennemi ne pouvait l'imiter. Des auditeurs se sont plaints de ne plus pouvoir en croire un mot. Aujourd'hui, les publicitaires font exactement l'inverse : quand ils veulent avoir l'air honnêtes, ils engagent une voix du Nord. Les voyelles n'ont pas changé. Le préjugé a simplement changé de camp.",
          `Why did the BBC let a Yorkshireman read the news? | It was hard to imitate | He was famous | Listeners asked for it
What does the last sentence mean? | People still judge accents, just differently | Nobody cares now | Northern accents are gone`),
      }),
      lecon("accents-3", "New York et le Texas", "How y'all doin'?", {
        n: [
          note("L'Américain roule <b>tous ses r</b> (car, water, bird), et son <b>t</b> entre deux voyelles devient un <b>d</b> rapide : water → « wadder », better → « bedder », city → « siddy ». Writer et rider se ressemblent beaucoup ! Au Sud, « vous tous » = <b>y'all</b>.", "I'd better get a bottle of water.", "Je ferais mieux de prendre une bouteille d'eau. (« bedder », « boddle », « wadder »)",
            q("An American says « a pretty liddle ciddy ». That's…", "a pretty little city | a pretty lid | a party in the city"),
            q("« Y'all » means…", "you (several people) | you will | all of us")),
          note("Petites différences de grammaire : US <b>I've gotten</b> used to it (UK : I've got), US <b>Did you eat yet?</b> (UK : Have you eaten yet?), US <b>on the weekend</b> (UK : at the weekend), US <b>Do you have…?</b> (UK : Have you got…?). Les deux sont justes : choisis un camp et garde-le.", "It's gotten really cold.", "Il s'est mis à faire vraiment froid.",
            q("Which one is American?", "Did you eat yet? | Have you eaten yet? | Have you had your tea yet?"),
            t("Things have ___ worse. (US)", "Les choses ont empiré.", "gotten")),
        ],
        mots: `y'all | vous (tous, sud des États-Unis) | Are y'all hungry? | Vous avez faim, vous tous ?
howdy | salut (Texas) | Howdy, partner! | Salut, l'ami !
sidewalk | trottoir (US) | Stay on the sidewalk. | Reste sur le trottoir.
subway | métro (US) | Let's take the subway. | Prenons le métro.
gas station | station-service (US) | Stop at the next gas station. | Arrête-toi à la prochaine station-service.
drugstore | pharmacie-épicerie (US) | The drugstore is open all night. | La pharmacie est ouverte toute la nuit.
trash can | poubelle (US) | Put it in the trash can. | Mets-le dans la poubelle.
faucet | robinet (US) | The faucet is leaking. | Le robinet fuit.
diaper | couche (US) | The baby needs a clean diaper. | Le bébé a besoin d'une couche propre.
eggplant | aubergine (US) | I hate eggplant. | Je déteste l'aubergine.
zucchini | courgette (US) | Grill the zucchini. | Fais griller la courgette.
downtown | centre-ville (US) | We live downtown. | On habite en centre-ville.
freeway | autoroute (US) | The freeway is packed. | L'autoroute est bondée.
fall colors | couleurs d'automne (US) | People come for the fall colors. | Les gens viennent pour les couleurs d'automne.
closet | placard (US) | There's a monster in the closet. | Il y a un monstre dans le placard.
stove | cuisinière (US) | Turn off the stove. | Éteins la cuisinière.
check, please | l'addition, s'il vous plaît (US) | Waiter! Check, please! | Garçon ! L'addition, s'il vous plaît !
buck | dollar (familier) | It costs a buck. | Ça coûte un dollar.
awesome | génial (US) | That's awesome! | C'est génial !
folks | les gens, la famille (US) | My folks live in Ohio. | Mes parents vivent dans l'Ohio.
ranch | ranch | They have a ranch in Texas. | Ils ont un ranch au Texas.
bless your heart | pauvre chou (souvent moqueur, sud US) | You tried to cook? Bless your heart. | Tu as essayé de cuisiner ? Pauvre chou.
fixin' to | sur le point de (sud US) | I'm fixin' to leave. | Je suis sur le point de partir.
melting pot | creuset, mélange de cultures | New York is a melting pot. | New York est un mélange de cultures.
pickup truck | pick-up | He sleeps in his pickup truck. | Il dort dans son pick-up.`,
        d: dial("Une station-service au Texas", 1.8, "A=hank,B=kira", `
A | Howdy, ma'am! Where are y'all headed? | Salut, m'dame ! Vous allez où, comme ça ?
B | Hello! I'm afraid we're rather lost. | Bonjour ! J'ai bien peur que nous soyons plutôt perdus.
A | Well, I love your accent! Are you from Australia? | Eh ben, j'adore votre accent ! Vous venez d'Australie ?
B | From England. We're looking for the motorway. | D'Angleterre. Nous cherchons la « motorway ».
A | The what now? | La quoi ?
B | The big road. The freeway! | La grande route. La « freeway » !
A | Oh! You passed it forty miles ago, bless your heart. | Ah ! Vous l'avez passée il y a soixante bornes, ma pauvre.
B | Oh dear. And could I use your toilet? | Oh là là. Et je pourrais utiliser vos toilettes ?
A | The restroom's out back, next to the trash cans. | Les toilettes sont derrière, à côté des poubelles.
B | Charming. | Charmant.`,
          `What does "bless your heart" really mean here? | Poor you, that's silly | God loves you | Thank you
Which word caused the confusion? | motorway | toilet | accent`),
        r: redac("Two Englishes", 110, "Explain to a friend the differences between British and American English. Compare the sounds, give at least two pairs of words, mention one difference in grammar, and say which one you prefer and why.", [
          ["Compare (whereas, while, unlike…)", "\\b(whereas|while|unlike|compared (to|with)|on the other hand|but in|however|instead of)\\b", "The British say 'flat', whereas Americans say 'apartment'."],
          ["Two pairs of words", "\\b(flat|apartment|lift|elevator|autumn|fall|tap|faucet|rubbish|trash|garbage|biscuit|cookie|pavement|sidewalk|trousers|pants|motorway|freeway|highway|petrol|gas|chips|fries|aubergine|eggplant|toilet|restroom|holiday|vacation|underground|tube|subway|queue|line|film|movie)\\b.*\\b(flat|apartment|lift|elevator|autumn|fall|tap|faucet|rubbish|trash|garbage|biscuit|cookie|pavement|sidewalk|trousers|pants|motorway|freeway|highway|petrol|gas|chips|fries|aubergine|eggplant|toilet|restroom|holiday|vacation|underground|tube|subway|queue|line|film|movie)\\b", "They say 'fall' and 'elevator'."],
          ["The sounds", "\\b(sound|sounds|pronounce|pronounced|accent|hear|say|swallow|letter)\\b", "Americans pronounce every r."],
          ["Your preference", "\\b(i (prefer|like|love|would rather|find)|my favourite|personally|to my ear)\\b", "Personally, I prefer the British accent."],
        ], "It's the same language, but it doesn't wear the same shoes. Let's start with the sounds. Americans pronounce every r, whereas most people in England quietly forget it at the end of a word. As for the t in 'water', the American turns it into a soft d, while the Londoner simply swallows it. Then there are the words. You live in a flat in Leeds, but in an apartment in Boston. You take the lift here and the elevator there, and if you ask for chips, you may get something quite different. The grammar hardly changes, although an American says 'it has gotten cold', which makes some British people shiver more than the weather. Personally, I find American easier to understand, but I prefer the British accent, because even bad news sounds polite.", "C'est la même langue, mais elle ne porte pas les mêmes chaussures. Commençons par les sons. Les Américains prononcent tous les r, alors que la plupart des gens en Angleterre l'oublient discrètement à la fin d'un mot. Quant au t de « water », l'Américain en fait un d tout doux, tandis que le Londonien l'avale purement et simplement. Ensuite, il y a les mots. On habite dans un « flat » à Leeds, mais dans un « apartment » à Boston. On prend le « lift » ici et l'« elevator » là-bas, et si on demande des « chips », on risque d'avoir une surprise. La grammaire change à peine, même si un Américain dit « it has gotten cold », ce qui fait frissonner certains Britanniques plus que la météo. Personnellement, je trouve l'américain plus facile à comprendre, mais je préfère l'accent britannique, parce que même les mauvaises nouvelles y ont l'air polies."),
      }),
      lecon("accents-4", "L'Écosse", "It's a wee bit chilly", {
        n: [
          note("En Écosse, on <b>roule les r</b>, et beaucoup de mots changent : <b>wee</b> (petit), <b>aye</b> (oui), <b>bonnie</b> (joli), <b>lass / lad</b> (fille / gars). « I don't know » → <b>« I dinnae ken »</b>. Et le <b>-nae</b> remplace n't : cannae = can't, didnae = didn't.", "I cannae find ma wee dog.", "Je ne trouve pas mon petit chien.",
            q("« Aye, it's a bonnie wee house » means…", "Yes, it's a pretty little house | No, it's an old house | I have a big house"),
            q("« I dinnae ken » =", "I don't know | I didn't can | I don't care")),
          note("Pour insister, on ajoute <b>do / does / did</b> devant le verbe : I like it → I <b>do</b> like it (si, j'aime ça !). She called → She <b>did</b> call. C'est le « si ! » et le « vraiment » des Anglais. La voix monte sur do.", "It does rain a lot here, but I do love it.", "C'est vrai qu'il pleut beaucoup ici, mais j'adore vraiment ça.",
            t("I ___ believe you, honestly!", "Si, je te crois, franchement !", "do"),
            q("« He did apologise » insists that…", "he really apologised | he will apologise | he never apologised")),
        ],
        mots: `wee | petit (Écosse) | Have a wee break. | Fais une petite pause.
aye | oui (Écosse) | Aye, I'll be there. | Oui, j'y serai.
bonnie | joli (Écosse) | What a bonnie baby! | Quel joli bébé !
lass | fille (Écosse, Nord) | She's a clever lass. | C'est une fille intelligente.
lad | gars (Écosse, Nord) | He's a good lad. | C'est un bon gars.
loch | lac (Écosse) | There's something in the loch. | Il y a quelque chose dans le lac.
kilt | kilt | He wore a kilt to the wedding. | Il a porté un kilt au mariage.
bagpipes | cornemuse | The bagpipes woke us at six. | La cornemuse nous a réveillés à six heures.
haggis | panse de brebis farcie | Try the haggis before you ask. | Goûte le haggis avant de demander.
highlands | hautes terres | We drove through the highlands. | On a traversé les hautes terres.
moor | lande | The moor is purple in August. | La lande est violette en août.
thistle | chardon | The thistle is a national symbol. | Le chardon est un symbole national.
distillery | distillerie | The distillery tour ends well. | La visite de la distillerie finit bien.
dreich | gris et humide (Écosse) | It's a dreich day. | C'est une journée grise et humide.
drizzle | crachin | It's only drizzle. | Ce n'est que du crachin.
chilly | frisquet | It's a bit chilly tonight. | Il fait un peu frisquet ce soir.
sturdy | solide, costaud | You need sturdy boots. | Il te faut des bottes solides.
clan | clan | Every clan has its tartan. | Chaque clan a son tartan.
stag | cerf | A stag crossed the road. | Un cerf a traversé la route.
ruins | ruines | We ate our sandwiches in the ruins. | On a mangé nos sandwichs dans les ruines.
folklore | folklore | The monster is part of the folklore. | Le monstre fait partie du folklore.
dram | petit verre de whisky | Will you have a dram? | Tu prends un petit whisky ?
hospitality | hospitalité | Thank you for your hospitality. | Merci pour votre hospitalité.
bleak | morne, désolé | The landscape is bleak but beautiful. | Le paysage est désolé mais magnifique.
independence | indépendance | They voted on independence. | Ils ont voté sur l'indépendance.`,
        d: dial("Le monstre du loch", 1.8, "A=hamish,B=kira", `
A | Aye, I've seen her. Three times. | Oui, je l'ai vue. Trois fois.
B | The monster? | Le monstre ?
A | Nessie, lass. Show some respect. | Nessie, ma fille. Un peu de respect.
B | And what does she look like? | Et elle ressemble à quoi ?
A | Big. But a wee bit shy. | Grande. Mais un peu timide.
B | Hamish, you do know that nobody has ever found her? | Hamish, tu sais bien que personne ne l'a jamais trouvée ?
A | They cannae find her because she doesnae want to be found! | Ils ne la trouvent pas parce qu'elle ne veut pas qu'on la trouve !
B | I do believe you. I just don't believe the whisky. | Je te crois, vraiment. C'est le whisky que je ne crois pas.
A | It was half past ten in the morning! | Il était dix heures et demie du matin !
B | That's not an answer, Hamish. | Ce n'est pas une réponse, Hamish.`,
          `What does Kira suspect? | Hamish had been drinking | The monster is dangerous | Hamish is lying for money
"Cannae" means… | can't | can | canoe`),
        l: lect("The lift that couldn't understand", "There's a famous Scottish sketch in which two men step into a lift. It has no buttons. It works by voice recognition. 'Eleven,' says one of them. 'I'm sorry,' answers a sweet American voice. 'Could you please repeat that?' He repeats it. He says it louder. He tries it in an English accent, then in an American one. 'Eleven! Eleven!' The lift suggests that they stay calm. They do not stay calm. By the end, the two men are shouting about freedom at a wall. It's been watched by millions of people, and engineers have been known to show it at meetings, because it's not really about a lift. Machines learn to listen from the voices that they're fed. If nobody from Glasgow was in the room, nobody from Glasgow gets to the eleventh floor. Things have got better since. But I did ask my phone to call my friend Hamish last week, and it played me a song about ham.", "Il existe un sketch écossais célèbre dans lequel deux hommes entrent dans un ascenseur. Il n'a pas de boutons. Il fonctionne à la reconnaissance vocale. « Onze », dit l'un d'eux. « Je suis désolée, répond une douce voix américaine. Pourriez-vous répéter ? » Il répète. Il le dit plus fort. Il essaie avec un accent anglais, puis avec un accent américain. « Onze ! Onze ! » L'ascenseur leur suggère de rester calmes. Ils ne restent pas calmes. À la fin, les deux hommes hurlent des histoires de liberté à un mur. Des millions de gens l'ont regardé, et il paraît que des ingénieurs le montrent en réunion, parce qu'il ne parle pas vraiment d'un ascenseur. Les machines apprennent à écouter à partir des voix dont on les nourrit. Si personne de Glasgow n'était dans la pièce, personne de Glasgow n'arrive au onzième étage. Les choses se sont améliorées depuis. Mais j'ai bel et bien demandé à mon téléphone d'appeler mon ami Hamish la semaine dernière, et il m'a passé une chanson sur le jambon.",
          `What is the sketch really about? | Machines that only know some voices | A broken lift | Scottish independence
"But I did ask my phone…" The word "did" here… | insists | asks a question | shows doubt`),
      }),
      lecon("accents-5", "L'Irlande", "What's the craic?", {
        n: [
          note("L'Irlandais chante. Le <b>th</b> devient un t : three → « tree », thanks → « tanks ». Et une construction à eux : <b>I'm after + -ing</b> = je viens de. « I'm <b>after eating</b> » = je viens de manger (pas « je cherche à manger » !).", "I'm after losing my keys.", "Je viens de perdre mes clés. (irlandais)",
            q("An Irish friend says « I'm after breaking the cup. » He…", "has just broken it | wants to break it | is looking for a cup"),
            q("« Tirty-tree » is…", "thirty-three | a tree | thirteen")),
          note("<b>Not only… but also</b> avec inversion : <b>Not only is he</b> late, <b>but</b> he's <b>also</b> singing. <b>Not only did she</b> win, but she smiled. Après Not only, on tourne la phrase comme une question.", "Not only does he sing, but he also dances.", "Non seulement il chante, mais en plus il danse.",
            q("Not only ___ late, but he forgot the wine.", "was he | he was | he is"),
            t("Not only ___ she sing, but she writes the songs.", "Non seulement elle chante, mais elle écrit les chansons.", "does", "can")),
        ],
        mots: `craic | ambiance, rigolade (Irlande) | The craic was great last night. | L'ambiance était super hier soir.
grand | très bien (Irlande) ; grandiose | How are you? I'm grand. | Ça va ? Très bien.
eejit | andouille (Irlande) | You eejit, that's my coat! | Andouille, c'est mon manteau !
yer man | ce type-là (Irlande) | Who's yer man with the hat? | C'est qui, ce type avec le chapeau ?
storyteller | conteur | Every village has a storyteller. | Chaque village a son conteur.
leprechaun | lutin irlandais | The leprechaun hides his gold. | Le lutin cache son or.
shamrock | trèfle | He wears a shamrock on his hat. | Il porte un trèfle à son chapeau.
fiddle | violon (folk) | She plays the fiddle in pubs. | Elle joue du violon dans les pubs.
session | bœuf, soirée musicale | There's a session every Thursday. | Il y a un bœuf tous les jeudis.
peat | tourbe | The house smells of peat. | La maison sent la tourbe.
hearth | âtre, foyer | We sat around the hearth. | On s'est assis autour de l'âtre.
stew | ragoût | The stew has been cooking since noon. | Le ragoût cuit depuis midi.
emigrate | émigrer | Half the family had to emigrate. | La moitié de la famille a dû émigrer.
ancestor | ancêtre | My ancestor came from Cork. | Mon ancêtre venait de Cork.
potato famine | grande famine (Irlande) | They left during the potato famine. | Ils sont partis pendant la grande famine.
gift of the gab | bagout | He has the gift of the gab. | Il a du bagout.
blarney | baratin charmeur | Don't believe his blarney. | Ne crois pas son baratin.
superstition | superstition | It's just a superstition. | Ce n'est qu'une superstition.
fairy | fée | Never cut down a fairy tree. | Ne coupe jamais un arbre à fées.
rainbow | arc-en-ciel | There's a rainbow over the bay. | Il y a un arc-en-ciel sur la baie.
lively | animé, vivant | It's a lively town. | C'est une ville animée.
sure look | bah, c'est comme ça (Irlande) | It's raining again. Sure look! | Il pleut encore. Bah, c'est comme ça !`,
        d: dial("Demander son chemin en Irlande", 1.85, "A=kira,B=sinead", `
A | Excuse me, is this the road to Galway? | Excusez-moi, c'est la route de Galway ?
B | Ah, now. If I were going to Galway, I wouldn't start from here. | Ah, ça. Moi, si j'allais à Galway, je ne partirais pas d'ici.
A | Right. But since we are here… | D'accord. Mais puisqu'on y est…
B | You'll go on past the pub that burnt down. | Vous continuez après le pub qui a brûlé.
A | How will I know it, if it burnt down? | Comment je le reconnaîtrai, s'il a brûlé ?
B | You won't see it. That's how. | Vous ne le verrez pas. C'est comme ça.
A | I see. And then? | Je vois. Et ensuite ?
B | Then there's a sheep. Not only is she always there, but she's called Mary. | Ensuite, il y a un mouton. Non seulement elle est toujours là, mais en plus elle s'appelle Mary.
A | And after Mary? | Et après Mary ?
B | After Mary, you're after passing it. | Après Mary, c'est que vous venez de le dépasser.`,
          `"You're after passing it" means… | you've just gone past it | you're looking for it | you will pass it
Why are the directions useless? | They use things you can't see or trust | They're too precise | They're in Irish`),
        r: redac("A story by the fire", 110, "Tell a legend or a strange story, as an Irish storyteller would. Set the mood, use « Not only… but… » once, add one line of direct speech, and end with a doubt: was it true?", [
          ["Set the scene in the past", "\\b(there was|there were|once|one (night|evening|winter)|long ago|years ago|it was)\\b", "There was once a fisherman."],
          ["Not only… but…", "\\bnot only (did|was|were|had|does|is|could)\\b.*\\bbut\\b", "Not only was he poor, but he was also proud."],
          ["A sentence that somebody says", "\\b(said|asked|answered|whispered|shouted|replied|cried|told)\\b", "'Who's there?' he whispered."],
          ["End with a doubt", "\\b(true|believe|perhaps|maybe|who knows|swear|swears|to this day|nobody (knows|ever)|some say|they say)\\b", "Some say that he's still there."],
        ], "There was once a fisherman in our village who had never told the truth in his life. Not only did he lie about the fish, but he lied about the weather as well, and people used to put on a coat whenever he said that it was sunny. One winter night, he came into the pub, soaked and shaking. 'I've met a woman in the sea,' he said. 'She asked me what time it was.' Everybody laughed until the glasses rang. 'And what did you tell her?' asked my grandfather. 'I told her the truth,' the man whispered, 'because she had no shadow.' He never went fishing again, and he never told another lie. When he died, they found a watch in his pocket. It was full of seawater, and it was still working. Is it true? My grandfather swears it is. But then, my grandfather says that it's sunny today.", "Il y avait une fois, dans notre village, un pêcheur qui n'avait jamais dit la vérité de sa vie. Non seulement il mentait sur les poissons, mais il mentait aussi sur la météo, et les gens mettaient un manteau chaque fois qu'il annonçait du soleil. Un soir d'hiver, il est entré au pub, trempé et tremblant. « J'ai rencontré une femme dans la mer, a-t-il dit. Elle m'a demandé l'heure. » Tout le monde a ri à en faire tinter les verres. « Et qu'est-ce que tu lui as répondu ? » a demandé mon grand-père. « Je lui ai dit la vérité, a chuchoté l'homme, parce qu'elle n'avait pas d'ombre. » Il n'est plus jamais retourné pêcher, et il n'a plus jamais menti. À sa mort, on a trouvé une montre dans sa poche. Elle était pleine d'eau de mer, et elle marchait encore. Est-ce vrai ? Mon grand-père le jure. Mais bon, mon grand-père dit aussi qu'il fait beau aujourd'hui."),
      }),
      lecon("accents-6", "L'Australie", "No worries, mate!", {
        n: [
          note("L'Australien <b>raccourcit tout</b> et ajoute -o ou -ie : afternoon → <b>arvo</b>, barbecue → <b>barbie</b>, breakfast → <b>brekkie</b>, service station → <b>servo</b>. Son <b>day</b> ressemble à « die » : « G'day » se dit « g'dai ». Et la voix monte à la fin, comme une question ?", "See you at the barbie this arvo.", "On se voit au barbecue cet après-midi.",
            q("« Brekkie at the servo » is…", "breakfast at the petrol station | a broken car | dinner at the restaurant"),
            q("« I'm going there to die » (Australian accent) probably means…", "I'm going there today | I'm going to be killed | I'm very ill")),
          note("On <b>avale le début</b> des phrases quand tout est clair : (Do you) <b>Want a drink?</b> (It) <b>Sounds good.</b> (I) <b>Can't complain.</b> (Have you) <b>Seen Nate?</b> Le sujet et l'auxiliaire sautent. C'est normal à l'oral partout dans le monde anglais, jamais dans une lettre.", "Seen my hat? Can't find it anywhere.", "T'as vu mon chapeau ? Je ne le trouve nulle part.",
            q("« Fancy a swim? » = the short form of…", "Do you fancy a swim? | I fancy a swim. | It's a fancy swim."),
            t("___ complain! (Ça va, je n'ai pas à me plaindre)", "Je n'ai pas à me plaindre !", "Can't", "Can not")),
        ],
        mots: `g'day | bonjour (Australie) | G'day, mate! | Bonjour, l'ami !
no worries | pas de souci | Thanks! No worries. | Merci ! Pas de souci.
arvo | après-midi (Australie) | See you this arvo! | À cet après-midi !
barbie | barbecue (Australie) | Bring your own meat to the barbie. | Apporte ta viande au barbecue.
brekkie | petit-déj' | What's for brekkie? | Y a quoi au petit-déj' ?
thongs | tongs (Australie !) | He wore thongs to the wedding. | Il a mis des tongs au mariage.
outback | arrière-pays désertique | They got lost in the outback. | Ils se sont perdus dans le désert.
bush | brousse, buisson | There's a noise in the bush. | Il y a un bruit dans la brousse.
kangaroo | kangourou | A kangaroo jumped over the car. | Un kangourou a sauté par-dessus la voiture.
crocodile | crocodile | That's not a log, it's a crocodile. | Ce n'est pas une bûche, c'est un crocodile.
jellyfish | méduse | A jellyfish stung me. | Une méduse m'a piqué.
sting | piquer, piqûre | It doesn't sting for long. | Ça ne pique pas longtemps.
venomous | venimeux | The spider is venomous. | L'araignée est venimeuse.
reef | récif | We dived on the reef. | On a plongé sur le récif.
surfboard | planche de surf | A shark bit my surfboard. | Un requin a mordu ma planche.
sunburn | coup de soleil | That's a nasty sunburn. | C'est un vilain coup de soleil.
sunscreen | crème solaire | Put on some sunscreen! | Mets de la crème solaire !
laid-back | décontracté | Everyone here is laid-back. | Ici, tout le monde est décontracté.
esky | glacière (Australie) | The beers are in the esky. | Les bières sont dans la glacière.
settler | colon | The first settler built this house. | Le premier colon a bâti cette maison.
indigenous | autochtone | She studies indigenous languages. | Elle étudie les langues autochtones.
hemisphere | hémisphère | It's winter in this hemisphere. | C'est l'hiver dans cet hémisphère.
crikey | mince alors (Australie) | Crikey, it's huge! | Mince alors, il est énorme !`,
        d: dial("Petite baignade à Sydney", 1.85, "A=nate,B=kira", `
A | G'day! Fancy a swim before brekkie? | Salut ! Une petite baignade avant le petit-déj' ?
B | Is it safe? | C'est sans danger ?
A | Yeah, no worries! Just watch out for the jellyfish. | Ouais, pas de souci ! Fais juste gaffe aux méduses.
B | The jellyfish? | Aux méduses ?
A | Only the small ones. The big ones are fine. | Seulement les petites. Les grosses, ça va.
B | Anything else? | Autre chose ?
A | Nah. Well, the sharks. But they don't get up till the arvo. | Nan. Enfin, les requins. Mais ils ne se lèvent pas avant l'après-midi.
B | Sounds lovely. I'll stay on the sand. | Charmant. Je vais rester sur le sable.
A | Good idea. Mind the snake. | Bonne idée. Attention au serpent.
B | …What snake, Nate? | …Quel serpent, Nate ?`,
          `What is the joke? | He's relaxed about terrible dangers | He's afraid of water | The beach is closed
"Sounds lovely" here is… | sarcastic | sincere | a question`),
        l: lect("Everything here wants to kill you", "Australians enjoy telling visitors about their animals. It's a national hobby. Of the most venomous snakes in the world, they'll say, nearly all of them live here. They'll mention the spider that hides in your shoe, the octopus that fits in your hand, and the shell that can stop your heart. They'll wait for you to go pale. Then they'll shrug. 'She'll be right, mate,' they'll say, which means that everything will be fine, although nobody can tell you who 'she' is. The truth is that far more Australians are killed each year by horses than by sharks, and hardly anyone has died of a spider bite since the seventies. But try telling that to a tourist who's just been told about drop bears. They look like koalas, they weigh a hundred kilos, and they fall out of trees onto foreigners. There's even a page about them on a museum's website. They don't exist, of course. Most people only find out at the airport, on the way home.", "Les Australiens adorent parler de leurs animaux aux visiteurs. C'est un passe-temps national. Parmi les serpents les plus venimeux du monde, diront-ils, presque tous vivent ici. Ils mentionneront l'araignée qui se cache dans la chaussure, la pieuvre qui tient dans la main, et le coquillage qui peut arrêter le cœur. Ils attendront que vous pâlissiez. Puis ils hausseront les épaules. « She'll be right, mate », diront-ils, ce qui veut dire que tout ira bien, même si personne ne sait vous dire qui est « elle ». La vérité, c'est que bien plus d'Australiens sont tués chaque année par des chevaux que par des requins, et que presque personne n'est mort d'une piqûre d'araignée depuis les années soixante-dix. Mais allez dire ça à un touriste à qui l'on vient de parler des « drop bears ». Ils ressemblent à des koalas, pèsent cent kilos, et tombent des arbres sur les étrangers. Il y a même une page sur eux sur le site d'un musée. Ils n'existent pas, bien sûr. La plupart des gens ne le découvrent qu'à l'aéroport, au moment de rentrer.",
          `What are drop bears? | A joke told to tourists | A dangerous animal | A kind of spider
"She'll be right" means… | It'll be OK | She is correct | Turn right`),
      }),
      lecon("accents-7", "De Delhi à Lagos", "Kindly do the needful", {
        n: [
          note("Il y a plus d'anglophones en <b>Inde</b> et au <b>Nigeria</b> qu'au Royaume-Uni. En Inde, le t claque contre le palais, et on dit <b>prepone</b> (avancer un rendez-vous, l'inverse de postpone, très logique !). Beaucoup de hotlines sont là-bas : dans ton métier, c'est l'accent à connaître.", "Can we prepone the meeting to Monday?", "On peut avancer la réunion à lundi ? (Inde)",
            q("« Prepone » is the opposite of…", "postpone | propose | prepare"),
            q("Most English speakers in the world…", "are not British | live in London | are American farmers")),
          note("<b>Whoever, whatever, wherever, however</b> : quiconque, quoi que, où que, quelle que soit la manière. <b>Wherever you go</b>, someone speaks English. <b>However hard it is</b>, keep going. Après however + adjectif, l'ordre reste normal.", "However strong the accent is, listen for the key words.", "Aussi fort que soit l'accent, écoute les mots clés.",
            t("___ you go, take water.", "Où que tu ailles, prends de l'eau.", "Wherever"),
            q("However hard ___, don't give up.", "it is | is it | does it")),
        ],
        mots: `prepone | avancer (un rendez-vous, Inde) | Let's prepone the call. | Avançons l'appel.
kindly | veuillez, gentiment | Kindly close the door. | Veuillez fermer la porte.
batchmate | camarade de promo (Inde) | He was my batchmate in Delhi. | C'était mon camarade de promo à Delhi.
crore | dix millions (Inde) | The film made ten crore. | Le film a rapporté cent millions.
tiffin | casse-croûte, boîte repas (Inde) | My tiffin is still warm. | Mon casse-croûte est encore chaud.
rickshaw | pousse-pousse | We took a rickshaw to the market. | On a pris un pousse-pousse jusqu'au marché.
monsoon | mousson | The monsoon starts in June. | La mousson commence en juin.
haggle | marchander | You have to haggle here. | Ici, il faut marchander.
outsource | externaliser | They outsource their hotline. | Ils externalisent leur hotline.
mother tongue | langue maternelle | English isn't my mother tongue. | L'anglais n'est pas ma langue maternelle.
bilingual | bilingue | Her children are bilingual. | Ses enfants sont bilingues.
lingua franca | langue commune | English is the lingua franca of the web. | L'anglais est la langue commune du web.
colony | colonie | It used to be a colony. | C'était une colonie.
empire | empire | The empire left its language behind. | L'empire a laissé sa langue derrière lui.
widespread | répandu | It's a widespread habit. | C'est une habitude répandue.
hustle | débrouille, agitation | Lagos is all noise and hustle. | Lagos, c'est du bruit et de la débrouille.
wahala | ennui, problème (Nigeria) | No wahala, my friend! | Pas de problème, mon ami !
pidgin | pidgin (anglais mélangé) | They were joking in pidgin. | Ils plaisantaient en pidgin.
vibrant | vibrant, plein de vie | The city is vibrant. | La ville est pleine de vie.
newcomer | nouveau venu | Every newcomer gets lost. | Tous les nouveaux venus se perdent.
adapt to | s'adapter à | You have to adapt to the heat. | Il faut s'adapter à la chaleur.
wherever you go | où que tu ailles | Wherever you go, send me a photo. | Où que tu ailles, envoie-moi une photo.`,
        d: dial("Appel au support, à Bangalore", 1.85, "A=dev,B=kira", `
A | Good morning, this is Dev. How may I help you today? | Bonjour, ici Dev. Comment puis-je vous aider aujourd'hui ?
B | My bus has a tablet, and it's frozen. | Mon bus a une tablette, et elle est bloquée.
A | Not a problem, ma'am. Kindly turn it off and on again. | Aucun problème, madame. Veuillez l'éteindre et la rallumer.
B | I've done that. Twice. | Je l'ai fait. Deux fois.
A | Then kindly tell me the number at the back. | Alors veuillez me donner le numéro au dos.
B | There's chewing gum on it. | Il y a du chewing-gum dessus.
A | Whatever you do, ma'am, please do not use a knife. | Quoi que vous fassiez, madame, n'utilisez surtout pas de couteau.
B | Too late. | Trop tard.
A | I will send a colleague at four. Shall we prepone it to two? | J'envoie un collègue à seize heures. On avance ça à quatorze heures ?
B | Dev, you're a star. | Dev, vous êtes un amour.`,
          `"Shall we prepone it to two?" means… | make it earlier | make it later | cancel it
Why does Dev say "Whatever you do…"? | To warn her | To let her choose | To end the call`),
        l: lect("Whose language is it?", "A woman in Lagos wakes up speaking Yoruba, bargains in Pidgin, works in English, and argues with her husband in all three. A programmer in Bangalore dreams in Kannada and debugs in English. Neither of them has ever been to London, and neither of them has the slightest intention of asking London for permission. For every native speaker of English, there are now roughly three people who learnt it later. They've been changing it, too, as you'd change a house you'd moved into. Indians 'prepone' meetings. Singaporeans end their sentences with a small, useful 'lah'. Nigerians have given it whole new greetings. Purists complain, as purists always have. But a language isn't a museum; it's a kitchen. Whoever cooks in it gets to add salt. So the next time you're ashamed of your accent, remember that you're not a guest who's broken a plate. You're the majority.", "À Lagos, une femme se réveille en yoruba, marchande en pidgin, travaille en anglais, et se dispute avec son mari dans les trois. À Bangalore, un programmeur rêve en kannada et corrige ses bugs en anglais. Ni l'un ni l'autre n'est jamais allé à Londres, et ni l'un ni l'autre n'a la moindre intention de demander la permission à Londres. Pour chaque anglophone de naissance, il y a maintenant environ trois personnes qui l'ont appris plus tard. Et ils l'ont transformé, comme on transforme une maison où l'on vient d'emménager. Les Indiens « préponent » des réunions. Les Singapouriens finissent leurs phrases par un petit « lah » bien utile. Les Nigérians lui ont donné des salutations toutes neuves. Les puristes se plaignent, comme les puristes l'ont toujours fait. Mais une langue n'est pas un musée, c'est une cuisine. Quiconque y cuisine a le droit d'ajouter du sel. Alors la prochaine fois que tu auras honte de ton accent, rappelle-toi que tu n'es pas un invité qui a cassé une assiette. Tu es la majorité.",
          `Who are "the majority"? | People who learnt English later | British people | Purists
Why is a language compared to a kitchen? | Everyone can change it | It's dirty | It's small`),
      }),
      lecon("accents-8", "Survivre à n'importe quel accent", "Sorry, I didn't quite catch that", {
        n: [
          note("Quatre phrases de survie, du plus vague au plus précis : <b>Sorry?</b> ; <b>I didn't quite catch that</b> ; <b>Did you say fifteen or fifty?</b> ; <b>So you mean that…?</b> La meilleure répète ce que tu as compris et <b>ne demande que le trou</b> : « You need the WHAT by Friday? »", "Sorry, you need the what by Friday?", "Pardon, il vous faut le quoi pour vendredi ?",
            q("Which question helps the speaker most?", "Did you say Tuesday or Thursday? | What? | Can you repeat everything?"),
            t("I didn't quite ___ that.", "Je n'ai pas bien saisi.", "catch", "get", "hear")),
          note("<b>It wasn't until… that…</b> = ce n'est qu'à… que… <b>It wasn't until</b> the third time <b>that</b> I understood. Version chic avec inversion : <b>Not until</b> the third time <b>did I</b> understand.", "It wasn't until later that I got the joke.", "Ce n'est que plus tard que j'ai compris la blague.",
            t("It wasn't ___ midnight that he called.", "Ce n'est qu'à minuit qu'il a appelé.", "until"),
            q("Not until I left ___ how kind they were.", "did I realise | I realised | I did realise")),
        ],
        mots: `break up | grésiller, couper (au téléphone) | You keep breaking up! I think we'll break up again. | Ça coupe sans arrêt ! Je crois que ça va encore couper.
bluff | bluffer | I didn't understand, so I had to bluff. | Je n'avais pas compris, alors j'ai dû bluffer.
nod along | hocher la tête sans comprendre | I just nod along and smile. | Je hoche la tête et je souris.
mishear | mal entendre | Did I mishear you? | J'ai mal entendu ?
language barrier | barrière de la langue | There's no language barrier in football. | Il n'y a pas de barrière de la langue au foot.
fluency | aisance (dans une langue) | Fluency comes with time. | L'aisance vient avec le temps.
gradually | petit à petit | Gradually, the fog disappeared. | Petit à petit, le brouillard a disparu.
improvement | progrès, amélioration | That's a huge improvement! | C'est un progrès énorme !
plateau | palier, stagnation | I've reached a plateau. | J'ai atteint un palier.
immerse yourself | s'immerger | Immerse yourself in the language. | Immerge-toi dans la langue.
shadowing | répéter en même temps (exercice) | Shadowing is tiring but useful. | Répéter en décalé, c'est fatigant mais utile.
rehearsal | répétition (théâtre) | See it as a rehearsal. | Vois ça comme une répétition.
impersonate | imiter quelqu'un | She can impersonate anyone. | Elle peut imiter n'importe qui.
put on an accent | prendre un accent | Actors put on an accent all day. | Les acteurs prennent un accent toute la journée.
give away | trahir, révéler | My accent will give away where I'm from. | Mon accent va trahir d'où je viens.
globetrotter | globe-trotteur | My aunt is a real globetrotter. | Ma tante est une vraie globe-trotteuse.`,
        d: dial("La réunion internationale", 1.9, "A=kira,B=hamish,C=anjali,D=hank", `
A | Can everybody hear me? | Tout le monde m'entend ?
B | Aye. | Oui.
C | You're breaking up a little, Kira. | Ça coupe un peu, Kira.
D | I can hear y'all just fine. | Moi, je vous entends très bien, tous.
A | Great. So, we need the report by the fifteenth. | Super. Donc, il nous faut le rapport pour le quinze.
C | Sorry, did you say the fifteenth or the fiftieth? | Pardon, vous avez dit le quinze ou le cinquante ?
D | There's no fiftieth, Anjali. | Il n'y a pas de cinquante, Anjali.
B | I cannae do it before the twentieth. | Je ne peux pas avant le vingt.
A | You can do it before the twentieth? Wonderful! | Tu peux le faire avant le vingt ? Merveilleux !
B | I said I CANNAE! | J'ai dit que je ne POUVAIS PAS !
A | It wasn't until now that I understood you, Hamish. | Ce n'est que maintenant que je te comprends, Hamish.`,
          `What is the misunderstanding with Hamish? | Kira hears "can" instead of "can't" | He's on holiday | He's on the wrong call
What does Anjali do well? | She offers two choices to check | She stays silent | She guesses`),
        r: redac("The day I understood", 120, "Tell about a time when you didn't understand somebody (true or invented): a call, a trip, a film. Describe what you heard, how you reacted, and use « It wasn't until… that… ». Finish with a piece of advice.", [
          ["Set the scene in the past", "\\b(was|were|had|\\w+ed|went|came|heard|said|told|spoke)\\b", "I was calling a hotel in Glasgow."],
          ["Your reaction", "\\b(nodded|smiled|panicked|bluffed|pretended|asked|repeated|laughed|said yes|froze|guessed)\\b", "I smiled and said yes."],
          ["It wasn't until… that…", "\\b(it was not until|not until)\\b", "It wasn't until the next day that I understood."],
          ["Advice", "\\b(should|ought to|never|always|do not|if i were|next time|the best thing|better|ask)\\b", "Never say yes if you don't know the question."],
        ], "Two years ago, I had to call a supplier in Glasgow about a broken server. The man was charming. I know this because his voice was smiling. As for the words, I caught 'server', 'Thursday' and possibly 'goat'. I should have asked him to repeat it. Instead, I panicked, laughed politely and said, 'Perfect, thank you.' There was a silence, and he asked, 'Are you sure?' I said that I was. It wasn't until Thursday that I understood what I had agreed to. A lorry arrived with forty servers. He had said, 'Do you want one, or the whole boat?' We kept two, and I spent a week writing apologies. So here's my advice: never say yes to a question that you haven't understood. Asking twice takes ten seconds. Sending back thirty-eight servers takes a little longer.", "Il y a deux ans, j'ai dû appeler un fournisseur à Glasgow à propos d'un serveur en panne. L'homme était charmant. Je le sais, parce que sa voix souriait. Quant aux mots, j'ai saisi « serveur », « jeudi », et peut-être « chèvre ». J'aurais dû lui demander de répéter. Au lieu de ça, j'ai paniqué, ri poliment et dit : « Parfait, merci. » Il y a eu un silence, et il a demandé : « Vous êtes sûr ? » J'ai dit que oui. Ce n'est que le jeudi que j'ai compris ce que j'avais accepté. Un camion est arrivé avec quarante serveurs. Il avait dit : « Vous en voulez un, ou tout le bateau ? » On en a gardé deux, et j'ai passé une semaine à écrire des excuses. Alors voici mon conseil : ne dites jamais oui à une question que vous n'avez pas comprise. Demander deux fois prend dix secondes. Renvoyer trente-huit serveurs prend un peu plus longtemps."),
      }),
    ],
    mission: {
      titre: "Mission : le bus des cent accents", lieu: "Le bus de Kira, complet", role: "chauffeuse et guide",
      lignes: [
        dit("I've lost my voice. You'll be the guide today. Don't argue, I can't answer. First passenger: a man from Glasgow.", "J'ai perdu ma voix. C'est toi le guide aujourd'hui. Ne discute pas, je ne peux pas répondre. Premier passager : un monsieur de Glasgow."),
        dit("He says: « Aye, is there a wee seat for ma bag? »", "Il dit : « Oui, il y a une petite place pour mon sac ? »"),
        choix(["Of course! There's a wee space behind you.", "He's delighted that you said 'wee'. He's offering you a biscuit.", "Il est ravi que tu aies dit « wee ». Il t'offre un biscuit."],
          ["Aye, just behind you.", "He's laughing! 'Aye!' You're practically Scottish.", "Il rit ! « Aye ! » Tu es pratiquement écossais."],
          ["!A we seat? You are how many?", "Wee, not we! It means small.", "Wee = petit. Il veut poser son sac."]),
        dit("Next, a lady from Texas. She says: « Are y'all fixin' to leave soon? »", "Ensuite, une dame du Texas. Elle dit : « Vous allez bientôt partir ? »"),
        libre("Réponds : on part dans cinq minutes", "\\b(we are|we will|yes|in (about )?five|five minutes|leaving|leave)\\b", "Yes, we're leaving in five minutes.", "'Awesome!' She's told everybody that you're adorable.", "« Génial ! » Elle a dit à tout le monde que tu es adorable."),
        dit("There's an Irish woman at the door. She looks upset. « I'm after losing me ticket! »", "Il y a une Irlandaise à la porte. Elle a l'air embêtée. « Je viens de perdre mon ticket ! »"),
        choix(["You've just lost it? Don't worry, get in.", "'You're a star!' She's singing now. The whole bus is singing.", "« T'es un amour ! » Elle chante, maintenant. Tout le bus chante."],
          ["No worries, have you checked your pockets?", "It was in her hat. She's singing now. The whole bus is singing.", "Il était dans son chapeau. Elle chante. Tout le bus chante."],
          ["!You want to lose your ticket? Why?", "No! 'I'm after losing' means she HAS just lost it.", "Irlandais : I'm after + -ing = je viens de."]),
        dit("Phone call! It's Dev, from the bus company. The line is terrible. He says something about… 'prepone', and then a number. Fifteen? Fifty?", "Un appel ! C'est Dev, de la compagnie de bus. La ligne est affreuse. Il parle d'… « avancer », puis d'un chiffre. Quinze ? Cinquante ?"),
        libre("Demande-lui de préciser, avec deux choix", "\\b(did you say|fifteen or fifty|do you mean|sorry|was that)\\b", "Sorry, did you say fifteen or fifty?", "Fifteen! We must leave fifteen minutes earlier. Which is now!", "Quinze ! On doit partir un quart d'heure plus tôt. C'est-à-dire maintenant !"),
        dit("Wait, there's Nate, the Australian, running with a surfboard. « Any room for a little one? »", "Attends, voilà Nate, l'Australien, qui court avec une planche de surf. « Il reste de la place pour un petit ? »"),
        libre("Raccourcis comme un Australien : pas de souci, monte !", "\\b(no worries|no problem|get in|hop in|jump in|come on)\\b", "No worries, mate. Hop in!", "The surfboard is in. So is part of the window.", "La planche est rentrée. Un bout de la vitre aussi."),
        libre("Fais une annonce chic : Not only… but…", "\\bnot only (are|is|do|does|did|will|have|has|can|was|were)\\b.*\\b(but|also)\\b", "Not only are we late, but we also have a surfboard.", "They're clapping in eleven accents! I've got my voice back, by the way. I had it all along.", "Ils applaudissent avec onze accents ! Au fait, j'ai retrouvé ma voix. Je ne l'avais jamais perdue."),
        choix(["You were taking the mickey!", "Aye, mate, I was. And you understood everyone! Next stop: the street. Méghane's going to teach you what they say when nobody's listening.", "Eh oui, mon vieux ! Et tu as compris tout le monde ! Prochain arrêt : la rue. Méghane va t'apprendre ce qu'on dit quand personne n'écoute."],
          ["You had me there.", "I did! And you understood everyone! Next stop: the street. Méghane's going to teach you what they say when nobody's listening.", "Eh oui ! Et tu as compris tout le monde ! Prochain arrêt : la rue. Méghane va t'apprendre ce qu'on dit quand personne n'écoute."],
          ["!You are a liar woman!", "Ouch! Say it with a smile: 'You were taking the mickey!'", "« You had me there » : tu m'as bien eu. Sans se fâcher."]),
      ],
    },
  });
})();
