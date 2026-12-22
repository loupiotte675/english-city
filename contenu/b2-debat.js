// Vague 5, Brightwell (B2), quartier 3 : le café-débat. Kira tient le micro et le chronomètre.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_B2 ||= []).push({
    id: "debat", nom: "Le Café-débat", situation: "Donner son avis et le défendre", niveau: "B2",
    guide: "kira", dessin: "debat", couleur: "#d35400",
    bonjour: ["No shouting before the second coffee!", "Ici, on se dispute gentiment. Je tiens le micro et le chrono. Tu vas apprendre à dire ce que tu penses, à ne pas être d'accord sans vexer personne, et à avoir le dernier mot."],
    lecons: [
      lecon("debat-1", "D'accord, pas d'accord", "I see your point, but…", {
        n: [
          note("Un Anglais dit rarement « no, you're wrong ». Il enrobe : <b>I see your point, but…</b> (je comprends, mais), <b>I'm not sure I agree</b> (= je ne suis pas d'accord), <b>That's true, but…</b> Et pour dire oui à fond : <b>I couldn't agree more</b> (je ne pourrais pas être plus d'accord). Attention, ça ressemble à un non, mais c'est un énorme oui !", "I couldn't agree more!", "Je suis tout à fait d'accord !",
            q("« I couldn't agree more » veut dire :", "Je suis totalement d'accord | Je ne suis pas d'accord | Je ne sais pas"),
            q("Choose the polite one:", "I'm not sure I agree with that. | You are wrong. | It's false what you say.")),
          note("<b>So do I / Neither do I</b> : « moi aussi / moi non plus ». On reprend l'auxiliaire de la phrase : I love it. → <b>So do I.</b> I can't cook. → <b>Neither can I.</b> She's tired. → <b>So am I.</b> Pour se démarquer : I hate it. → <b>I don't.</b> (Moi, non.)", "I've never liked coffee. Neither have I.", "Je n'ai jamais aimé le café. Moi non plus.",
            q("« I'm hungry. » Moi aussi →", "So am I. | So do I. | Neither am I."),
            t("\"I can't swim.\" \"Neither ___ I.\"", "« Je ne sais pas nager. » « Moi non plus. »", "can")),
        ],
        mots: `see your point | comprendre ton point de vue | I see your point, but it's too late. | Je comprends ton point de vue, mais il est trop tard.
couldn't agree more | être tout à fait d'accord | I couldn't agree more with you. | Je suis tout à fait d'accord avec toi.
agree to disagree | rester chacun sur sa position | Let's agree to disagree. | Restons chacun sur notre position.
up to a point | jusqu'à un certain point | You're right, up to a point. | Tu as raison, jusqu'à un certain point.
have a point | ne pas avoir tort | You have a point there. | Là, tu n'as pas tort.
strongly believe | croire fermement | I strongly believe in second chances. | Je crois fermement aux deuxièmes chances.
to my mind | à mon sens | To my mind, tea is better. | À mon sens, le thé est meilleur.
opponent | adversaire | My opponent is only nine years old. | Mon adversaire n'a que neuf ans.
debate topic | sujet de débat | Today's debate topic is pineapple on pizza. | Le sujet de débat du jour : l'ananas sur la pizza.
viewpoint | point de vue | That's an unusual viewpoint. | C'est un point de vue original.
open-minded | ouvert d'esprit | My gran is very open-minded. | Ma mamie est très ouverte d'esprit.
narrow-minded | étroit d'esprit | Don't be so narrow-minded. | Ne sois pas si étroit d'esprit.
stick to | s'en tenir à | Let's stick to the topic. | Tenons-nous-en au sujet.
change my mind | me faire changer d'avis | You won't change my mind. | Tu ne me feras pas changer d'avis.
nonsense | n'importe quoi | That's complete nonsense! | C'est vraiment n'importe quoi !
exactly | exactement | That's exactly what I mean. | C'est exactement ce que je veux dire.
likewise | de même, pareillement | He smiled, and I did likewise. | Il a souri, et j'ai fait de même.
disagreement | désaccord | We had a small disagreement. | On a eu un petit désaccord.
moderator | animateur, modérateur | The moderator has the microphone. | C'est l'animateur qui a le micro.
interruptions | interruptions | No interruptions, please. | Pas d'interruptions, s'il vous plaît.
your turn | ton tour | It's your turn to speak. | C'est ton tour de parler.
time's up | c'est fini, temps écoulé | Sorry, time's up! | Désolé, temps écoulé !
pineapple | ananas | I love pineapple. | J'adore l'ananas.`,
        d: dial("L'ananas de la discorde", 1.45, "A=kira,B=tom,C=nadia", `
A | Tonight's topic: pineapple on pizza. Tom, you have one minute. | Le sujet de ce soir : l'ananas sur la pizza. Tom, tu as une minute.
B | I don't need a minute. It's a crime. | Je n'ai pas besoin d'une minute. C'est un crime.
C | I see your point, but have you ever tried it? | Je comprends ton point de vue, mais tu as déjà goûté ?
B | I've never tried jumping off a bridge either. | Je n'ai jamais essayé de sauter d'un pont non plus.
C | That's not the same thing at all. | Ce n'est pas du tout la même chose.
B | To my mind, fruit belongs in a bowl. | À mon sens, un fruit, ça va dans un saladier.
C | A tomato is a fruit, Tom. | La tomate est un fruit, Tom.
A | Oh! She has a point! | Oh ! Elle n'a pas tort !
B | I'd like to change the topic, please. | J'aimerais changer de sujet, s'il vous plaît.`,
          `How does Nadia win the argument? | A tomato is also a fruit | She has a pizza | Tom likes pineapple
Pourquoi Tom veut-il changer de sujet ? | Il a perdu et il le sait | Il a faim | Son temps est écoulé`),
        l: lect("L'art de dire non à l'anglaise", "A Dutch engineer moved to Manchester and showed her plan to her new boss. 'That's very interesting,' he said. 'I have one or two small comments.' She went home happy. Two weeks later, she discovered that nobody was using her plan, and that everyone thought she had been told. In British English, 'very interesting' often means 'I don't like it', and 'one or two small comments' means 'please start again'. 'With respect' is worse: something without respect is coming. If someone says 'I hear what you say', they do, and they don't agree. After three years, the engineer has learnt the code. When her boss tells her that her idea is 'quite brave', she picks up her coat and goes home to write another one.", "Une ingénieure néerlandaise s'est installée à Manchester et a montré son plan à son nouveau chef. « C'est très intéressant », a-t-il dit. « J'ai une ou deux petites remarques. » Elle est rentrée chez elle contente. Deux semaines plus tard, elle a découvert que personne n'utilisait son plan, et que tout le monde pensait qu'on le lui avait dit. En anglais britannique, « très intéressant » veut souvent dire « je n'aime pas », et « une ou deux petites remarques » veut dire « merci de tout recommencer ». « Avec tout le respect que je vous dois » est pire : quelque chose d'irrespectueux arrive. Si quelqu'un dit « j'entends ce que vous dites », il l'entend, et il n'est pas d'accord. Au bout de trois ans, l'ingénieure a appris le code. Quand son chef lui dit que son idée est « assez courageuse », elle prend son manteau et rentre en écrire une autre.",
          `What does "very interesting" often mean here? | I don't like it | It's a great idea | I need more time
Que veut dire « quite brave » pour son chef ? | L'idée est mauvaise | L'idée est géniale | Elle est courageuse`),
      }),
      lecon("debat-2", "Adoucir le coup", "It seems to me that…", {
        n: [
          note("Pour ne pas asséner, on met des coussins : <b>It seems to me that…</b> (il me semble que), <b>tend to</b> (avoir tendance à), <b>a bit</b>, <b>rather</b> (plutôt), <b>might</b>, <b>not exactly</b>. « He's lazy » → « He <b>can be a bit</b> relaxed. » C'est de la politesse, pas de l'hypocrisie !", "People tend to believe what they want.", "Les gens ont tendance à croire ce qui les arrange.",
            q("Soften: « This soup is bad. »", "This soup is a bit unusual. | This soup is very bad. | I hate this soup."),
            t("It ___ to me that we're lost.", "Il me semble qu'on est perdus.", "seems")),
          note("L'anglais préfère <b>nier le positif</b> : pas « it's bad », mais <b>it's not very good</b>. Pas « I think it isn't », mais <b>I don't think it is</b> : la négation remonte sur think. « Je pense que non » = <b>I don't think so</b>.", "I don't think it's a good idea.", "Je ne pense pas que ce soit une bonne idée.",
            q("The most natural:", "I don't think he's coming. | I think he isn't coming. | I think not he's coming."),
            q("« Je ne crois pas » :", "I don't think so. | I think not so. | I don't think it.")),
        ],
        mots: `seem to | sembler, avoir l'air de | You seem to know everybody. | Tu as l'air de connaître tout le monde.
as it were | pour ainsi dire | He's the boss, as it were. | C'est le chef, pour ainsi dire.
sort of | en quelque sorte, un peu | It's sort of blue. | C'est un peu bleu.
not exactly | pas exactement, pas vraiment | He's not exactly a hero. | Ce n'est pas vraiment un héros.
slightly | légèrement | I'm slightly worried. | Je suis légèrement inquiet.
somewhat | quelque peu | It's somewhat surprising. | C'est quelque peu surprenant.
presumably | sans doute, je suppose | Presumably, he has a key. | Je suppose qu'il a une clé.
arguably | on peut dire que | It's arguably the best pub in town. | On peut dire que c'est le meilleur pub de la ville.
in a way | d'une certaine manière | In a way, you're lucky. | D'une certaine manière, tu as de la chance.
offend | vexer, offenser | I didn't want to offend you. | Je ne voulais pas te vexer.
offensive | offensant | That word is offensive. | Ce mot est offensant.
tactful | plein de tact | Try to be tactful. | Essaie d'avoir du tact.
blunt | direct, brutal | Let me be blunt. | Laissez-moi être direct.
honest opinion | avis sincère | I want your honest opinion. | Je veux ton avis sincère.
criticise | critiquer | It's easy to criticise. | C'est facile de critiquer.
criticism | critique, reproche | He can't take criticism. | Il ne supporte pas la critique.
compliment | compliment | Was that a compliment? | C'était un compliment ?
white lie | pieux mensonge | It was only a white lie. | Ce n'était qu'un pieux mensonge.
sensitive | sensible | It's a sensitive subject. | C'est un sujet sensible.
oversensitive | susceptible | My boss is oversensitive. | Mon chef est susceptible.
no offence | sans vouloir te vexer | No offence, but you can't sing. | Sans vouloir te vexer, tu ne sais pas chanter.
none taken | il n'y a pas de mal | None taken, I know I'm awful. | Il n'y a pas de mal, je sais que je suis nul.
put it nicely | le dire gentiment | How can I put it nicely? | Comment le dire gentiment ?`,
        d: dial("Le gâteau de Ben", 1.5, "A=ben,B=kira,C=iris", `
A | I baked it myself. I want your honest opinion. | Je l'ai fait moi-même. Je veux votre avis sincère.
B | It's… not exactly dry. | Il n'est… pas exactement sec.
A | Is that a compliment? | C'est un compliment ?
B | In a way. It seems to be slightly liquid. | D'une certaine manière. Il a l'air légèrement liquide.
C | No offence, Ben, but I think I've lost a tooth. | Sans vouloir te vexer, Ben, je crois que j'ai perdu une dent.
A | That's the surprise! There's a key inside. | C'est la surprise ! Il y a une clé dedans.
B | On purpose? | Exprès ?
A | Not exactly. I've been looking for it since Tuesday. | Pas exactement. Je la cherche depuis mardi.`,
          `What was in the cake? | Ben's key | A tooth | Nothing
Que pense vraiment Kira du gâteau ? | Il est raté | Il est délicieux | Il est trop sec`),
        r: redac("Dire non sans fâcher", 70, "Your friend Ben wants to open a restaurant and asks for your honest opinion. You've tasted his food… Réponds avec tact : commence par un compliment, dis ton inquiétude en l'adoucissant (seem, tend to, a bit, might), nie le positif (I don't think…), et propose une solution.", [
          ["Un compliment d'abord", "\\b(love|great|admire|brave|good|lovely|impressed|talented|energy|like)\\b", "I love your energy."],
          ["Adoucis (seem, tend, a bit, slightly, might)", "\\b(seems?|tends?|a bit|slightly|might|rather|sort of|somewhat|perhaps)\\b", "Your sauces tend to be a bit salty."],
          ["Nie le positif (I don't think…)", "\\bdo not (think|feel|believe)\\b|\\bnot (exactly|very|quite)\\b", "I don't think you're ready yet."],
          ["Propose une solution", "\\b(why do not you|you could|how about|maybe you|have you thought|if i were you|what about)\\b", "Why don't you take a cooking class first?"],
        ], "Hi Ben, thank you for dinner, and thank you for asking me. I really admire your energy, and the table looked lovely. It seems to me that a restaurant is a big step, though. Your dishes tend to be slightly unusual, and some customers might not enjoy finding keys in their food. I don't think you're quite ready yet. Why don't you take a cooking class first? You could also start with a small food truck at the market. If it goes well, I'll be your first customer. I'll bring my own salt, or rather, I won't.", "Salut Ben, merci pour le dîner, et merci de me demander mon avis. J'admire vraiment ton énergie, et la table était très jolie. Il me semble quand même qu'un restaurant, c'est un grand pas. Tes plats ont tendance à être légèrement originaux, et certains clients pourraient ne pas aimer trouver des clés dans leur assiette. Je ne pense pas que tu sois tout à fait prêt. Pourquoi ne pas prendre d'abord un cours de cuisine ? Tu pourrais aussi commencer avec un petit camion au marché. Si ça marche, je serai ton premier client. J'apporterai mon sel, ou plutôt non."),
      }),
      lecon("debat-3", "Je préférerais que…", "I'd rather you didn't", {
        n: [
          note("<b>Would rather + verbe nu</b> : I'd rather <b>stay</b> (je préférerais rester). <b>Would rather… than…</b> : I'd rather walk <b>than</b> wait. Et si c'est quelqu'un d'autre qui agit, le verbe passe au prétérit : I'd rather you <b>didn't smoke</b> (je préférerais que tu ne fumes pas).", "I'd rather you told me the truth.", "Je préférerais que tu me dises la vérité.",
            t("I'd rather ___ at home. (stay)", "Je préférerais rester à la maison.", "stay"),
            q("« Je préférerais que tu ne viennes pas » :", "I'd rather you didn't come. | I'd rather you don't come. | I'd rather you not to come.")),
          note("<b>It's (high) time</b> + prétérit = il est grand temps que : It's time we <b>left</b>. <b>Had better</b> + verbe nu = tu ferais mieux de, avec une menace cachée : You'd better <b>apologise</b>. Le prétérit ne parle pas du passé : il dit « dans l'idéal ».", "It's high time we talked about money.", "Il est grand temps qu'on parle d'argent.",
            t("It's time you ___ to bed. (go)", "Il est temps que tu ailles au lit.", "went"),
            q("You'd better ___ now.", "leave | to leave | leaving", "Had better + verbe nu.")),
        ],
        mots: `would rather | préférer (conditionnel) | I would rather walk. | Je préférerais marcher.
high time | grand temps | It's high time you learnt to cook. | Il est grand temps que tu apprennes à cuisiner.
preference | préférence | I have no preference. | Je n'ai pas de préférence.
priorities | priorités | We need to talk about priorities. | Il faut qu'on parle de priorités.
city life | vie en ville | City life is too noisy. | La vie en ville est trop bruyante.
country life | vie à la campagne | Country life starts at five. | La vie à la campagne commence à cinq heures.
peace and quiet | calme et tranquillité | I need some peace and quiet. | J'ai besoin de calme.
fast-paced | trépidant | It's a fast-paced job. | C'est un métier trépidant.
quality of life | qualité de vie | The quality of life is better here. | La qualité de vie est meilleure ici.
cost of living | coût de la vie | The cost of living keeps rising. | Le coût de la vie n'arrête pas d'augmenter.
work-life balance | équilibre vie pro et vie perso | I have no work-life balance. | Je n'ai aucun équilibre entre vie pro et vie perso.
remote work | télétravail | Remote work saved my marriage. | Le télétravail a sauvé mon couple.
drawback | inconvénient | The only drawback is the smell. | Le seul inconvénient, c'est l'odeur.
upside | bon côté | The upside is that it's free. | Le bon côté, c'est que c'est gratuit.
downside | mauvais côté | Every choice has a downside. | Chaque choix a un mauvais côté.
trade-off | compromis (gagner ici, perdre là) | It's a trade-off between time and money. | C'est un compromis entre le temps et l'argent.
sacrifice | sacrifice, sacrifier | I won't sacrifice my weekends. | Je ne sacrifierai pas mes week-ends.
suburb | banlieue | We live in a quiet suburb. | On habite une banlieue tranquille.
commuter | personne qui fait la navette | Every commuter knows this bench. | Tous ceux qui font la navette connaissent ce banc.
isolated | isolé | The farm is isolated. | La ferme est isolée.
countryman | homme de la campagne ; compatriote | He's a true countryman. | C'est un vrai homme de la campagne.
mud | boue | There's mud in my car. | Il y a de la boue dans ma voiture.
cow | vache | A cow is looking at us. | Une vache nous regarde.`,
        d: dial("Ville ou campagne ?", 1.5, "A=kira,B=hannah,C=marcus", `
A | City or countryside? Hannah, you start. | Ville ou campagne ? Hannah, à toi.
B | It's high time we all moved to the country. The peace, the quiet… | Il est grand temps qu'on parte tous à la campagne. Le calme, le silence…
C | The mud, the cows, the nearest pizza forty minutes away. | La boue, les vaches, la première pizza à quarante minutes.
B | I'd rather listen to cows than to your neighbours. | Je préfère écouter des vaches que tes voisins.
C | My neighbours are musicians! | Mes voisins sont musiciens !
B | They play the drums, Marcus. At midnight. | Ils jouent de la batterie, Marcus. À minuit.
C | The upside is that I never oversleep. | Le bon côté, c'est que je ne me réveille jamais en retard.
A | I'd rather you both used the microphone. | Je préférerais que vous parliez tous les deux dans le micro.`,
          `What is Marcus's problem at home? | His neighbours are noisy | There is no pizza | It's too quiet
Que demande Kira ? | Qu'ils parlent dans le micro | Qu'ils se taisent | Qu'ils votent`),
        l: lect("J'ai tout quitté pour des chèvres", "Three years ago, Daniel Reed was a network engineer in Leeds. He had a good salary, a nice flat and a permanent headache. 'One morning, I realised that I'd rather clean a toilet than read another email,' he says. So he bought a farm in Wales, and eleven goats. The first winter was terrible. The roof leaked, the internet didn't work, and nobody could repair it, because the nearest network engineer had become a farmer. His income has dropped by two thirds. 'There's a trade-off,' he admits. 'I'm poorer, I'm always cold, and I smell. But I haven't had a headache since the day I arrived.' Would he go back? He looks at the hills, then at the goats. One of them is eating his phone. 'Ask me in February,' he says.", "Il y a trois ans, Daniel Reed était ingénieur réseau à Leeds. Il avait un bon salaire, un bel appartement et un mal de tête permanent. « Un matin, j'ai réalisé que je préférais nettoyer des toilettes plutôt que de lire un mail de plus », dit-il. Alors il a acheté une ferme au pays de Galles, et onze chèvres. Le premier hiver a été terrible. Le toit fuyait, internet ne marchait pas, et personne ne pouvait le réparer, puisque l'ingénieur réseau le plus proche était devenu fermier. Ses revenus ont baissé de deux tiers. « C'est un compromis », admet-il. « Je suis plus pauvre, j'ai toujours froid, et je sens mauvais. Mais je n'ai pas eu mal à la tête depuis le jour de mon arrivée. » Reviendrait-il en arrière ? Il regarde les collines, puis les chèvres. L'une d'elles mange son téléphone. « Reposez-moi la question en février », dit-il.",
          `Why did nobody repair his internet? | He was the nearest engineer | It was too expensive | The goats ate the cable
Quel est le compromis dont il parle ? | Moins d'argent, mais plus de mal de tête du tout | Plus d'argent, moins de temps | Moins de chèvres, plus de chaleur`),
      }),
      lecon("debat-4", "N'est-ce pas ?", "isn't it? don't you? shall we?", {
        n: [
          note("Le <b>tag</b> de fin = notre « hein ? » ou « non ? ». On reprend l'auxiliaire en l'inversant : positif → négatif, négatif → positif. You're tired, <b>aren't you</b>? He can't swim, <b>can he</b>? They left, <b>didn't they</b>? Pas d'auxiliaire visible ? C'est do, does ou did.", "You've been here before, haven't you?", "Tu es déjà venu ici, non ?",
            t("She lives here, ___ she?", "Elle habite ici, non ?", "doesn't"),
            q("You don't like it, ___?", "do you | don't you | is it")),
          note("La musique change tout. Si la voix <b>monte</b> : vraie question. Si elle <b>descend</b> : je cherche juste ton accord. Trois tags bizarres : I'm late, <b>aren't I</b>? Let's go, <b>shall we</b>? Close the door, <b>will you</b>?", "Let's have a break, shall we?", "On fait une pause, d'accord ?",
            q("I'm right, ___?", "aren't I | amn't I | am I"),
            q("Let's start, ___?", "shall we | will we | don't we")),
        ],
        mots: `small detail | petit détail | There's one small detail. | Il y a un petit détail.
rhetorical question | question rhétorique | It was a rhetorical question. | C'était une question rhétorique.
leading question | question orientée | That's a leading question! | C'est une question orientée !
imply | sous-entendre | What do you imply by that? | Que sous-entends-tu par là ?
assume | supposer, partir du principe | Don't assume that I'm rich. | Ne pars pas du principe que je suis riche.
assumption | supposition, présupposé | It's just an assumption. | Ce n'est qu'une supposition.
jump to conclusions | tirer des conclusions hâtives | Let's not jump to conclusions. | Ne tirons pas de conclusions hâtives.
generalise | généraliser | You can't generalise like that. | On ne peut pas généraliser comme ça.
stereotype | cliché, stéréotype | It's an old stereotype. | C'est un vieux cliché.
prejudice | préjugé | Prejudice starts with fear. | Le préjugé commence avec la peur.
double standard | deux poids, deux mesures | It's a double standard. | C'est deux poids, deux mesures.
hypocrite | hypocrite | I felt like a hypocrite. | Je me suis senti hypocrite.
put words in my mouth | me faire dire ce que je n'ai pas dit | Don't put words in my mouth! | Ne me fais pas dire ce que je n'ai pas dit !
beside the point | hors sujet | The price is beside the point. | Le prix, c'est hors sujet.
relevant | pertinent | Is that relevant? | C'est pertinent ?
irrelevant | sans rapport | Your age is irrelevant. | Ton âge n'a aucun rapport.
clarify | clarifier | Could you clarify that? | Pourriez-vous clarifier ?
rephrase | reformuler | Let me rephrase the question. | Je reformule la question.
get to the point | en venir au fait | Please get to the point. | Venez-en au fait, s'il vous plaît.
beat around the bush | tourner autour du pot | Don't beat around the bush. | Ne tourne pas autour du pot.
to put it simply | pour faire simple | To put it simply, we're broke. | Pour faire simple, on est fauchés.
what's your point | où veux-tu en venir | OK, but what's your point? | D'accord, mais où veux-tu en venir ?`,
        d: dial("Un interrogatoire", 1.5, "A=ruby,B=jack", `
A | You were at Ben's last night, weren't you? | Tu étais chez Ben hier soir, non ?
B | That's a leading question, isn't it? | C'est une question orientée, non ?
A | You didn't answer my message, did you? | Tu n'as pas répondu à mon message, hein ?
B | I was going to clarify that. | J'allais éclaircir ce point.
A | And you've eaten my chocolate, haven't you? | Et tu as mangé mon chocolat, n'est-ce pas ?
B | Now that's an assumption. | Alors ça, c'est une supposition.
A | It's on your shirt, Jack. | Il y en a sur ta chemise, Jack.
B | That's beside the point! | C'est hors sujet !
A | Let's go and buy another one, shall we? | On va en racheter une tablette, d'accord ?`,
          `What is Jack guilty of? | Eating Ruby's chocolate | Losing her phone | Lying to Ben
Comment se défend-il ? | Avec des mots de débat, sans répondre | En avouant | En pleurant`),
        r: redac("Le cliché à démonter", 70, "Choose a stereotype (the French, computer people, cats…) and take it apart. Présente le cliché, dis d'où il vient peut-être, prouve avec un exemple que c'est faux ou exagéré, et termine par une question avec tag (…, isn't it?).", [
          ["Présente le cliché", "\\b(people (say|think|believe|assume|tend)|stereotype|everyone (says|thinks|knows)|they say)\\b", "People think that IT technicians never go outside."],
          ["D'où il vient (may, might, probably)", "\\b(may|might|probably|perhaps|maybe|comes? from|because)\\b", "It probably comes from films."],
          ["Un contre-exemple", "\\b(but|however|for example|for instance|in fact|actually|whereas)\\b", "In fact, my colleague climbs mountains."],
          ["Termine par un tag", "\\b(is|are|was|were|do|does|did|can|could|will|would|have|has) (not )?(it|he|she|they|we|you|i)( not)?\\s*$", "It's a bit sad, isn't it?"],
        ], "People tend to assume that computer technicians never see the sun. According to the stereotype, we live in basements, we eat cold pizza, and we're afraid of human beings. It probably comes from films, where the clever boy with glasses always works in the dark. However, it's mostly nonsense. My colleague Nadia climbs mountains every weekend, and another one sings in a choir. Personally, I talk to about forty people a day, and most of them are angry. If I were afraid of humans, I would have chosen another job. You can't judge people by their screens, can you?", "Les gens partent souvent du principe que les techniciens informatiques ne voient jamais le soleil. Selon le cliché, on vit dans des sous-sols, on mange de la pizza froide, et on a peur des êtres humains. Ça vient sans doute des films, où le garçon intelligent à lunettes travaille toujours dans le noir. Pourtant, c'est surtout n'importe quoi. Ma collègue Nadia fait de l'escalade tous les week-ends, et un autre chante dans une chorale. Personnellement, je parle à une quarantaine de personnes par jour, et la plupart sont en colère. Si j'avais peur des humains, j'aurais choisi un autre métier. On ne peut pas juger les gens à leurs écrans, non ?"),
      }),
      lecon("debat-5", "Plus on parle, moins on écoute", "the more…, the less…", {
        n: [
          note("« Plus… plus… » : <b>The more… the more…</b>, avec <b>the</b> des deux côtés. The <b>more</b> I read, the <b>less</b> I know. The <b>sooner</b>, the <b>better</b> (le plus tôt sera le mieux). Avec un adjectif court : the <b>older</b> I get, the <b>happier</b> I am.", "The more you practise, the easier it gets.", "Plus on s'entraîne, plus ça devient facile.",
            t("The ___ I sleep, the more tired I am. (more)", "Plus je dors, plus je suis fatigué.", "more"),
            q("« Le plus tôt sera le mieux » :", "The sooner, the better. | More soon, more better. | Sooner is best.")),
          note("Cause et effet : <b>lead to</b> (mener à), <b>result from</b> (venir de), <b>due to</b> + nom (à cause de), <b>as a result</b> (du coup), <b>that's why</b>. Et pour le but : <b>so that</b> + phrase (pour que) : I whisper <b>so that</b> nobody hears.", "Bad sleep leads to bad decisions.", "Mal dormir mène à de mauvaises décisions.",
            q("Complete: The accident was ___ ice.", "due to | because | so that", "Devant un nom : due to."),
            t("Speak up ___ that everyone can hear.", "Parle plus fort pour que tout le monde entende.", "so")),
        ],
        mots: `lead to | mener à, entraîner | Stress can lead to accidents. | Le stress peut entraîner des accidents.
due to | dû à, à cause de | It's late due to snow. | Il est en retard à cause de la neige.
so that | pour que | Write it down so that you remember. | Écris-le pour t'en souvenir.
stem from | provenir de | Most fights stem from tiredness. | La plupart des disputes proviennent de la fatigue.
impact on | impact sur | Screens have an impact on sleep. | Les écrans ont un impact sur le sommeil.
harmful | nocif | Is coffee harmful? | Le café est-il nocif ?
harmless | inoffensif | The spider is harmless. | L'araignée est inoffensive.
beneficial | bénéfique | A short nap is beneficial. | Une petite sieste est bénéfique.
addiction | addiction | It's a real addiction. | C'est une vraie addiction.
screen time | temps d'écran | My screen time is shameful. | Mon temps d'écran fait honte.
attention span | capacité d'attention | I have the attention span of a fish. | J'ai la capacité d'attention d'un poisson.
scroll endlessly | faire défiler sans fin | We scroll endlessly before bed. | On fait défiler sans fin avant de dormir.
generation | génération | Every generation complains. | Chaque génération se plaint.
elderly | âgé, personnes âgées | An elderly man sat down. | Un homme âgé s'est assis.
upbringing | éducation (reçue) | I had a strict upbringing. | J'ai eu une éducation stricte.
values | valeurs | We share the same values. | On partage les mêmes valeurs.
society | société | Society is changing fast. | La société change vite.
the sooner the better | le plus tôt sera le mieux | Come and see me, the sooner the better. | Viens me voir, le plus tôt sera le mieux.
consequently | par conséquent | He lied and, consequently, he lost his job. | Il a menti et, par conséquent, il a perdu son emploi.
vicious circle | cercle vicieux | It's a vicious circle. | C'est un cercle vicieux.
root cause | cause profonde | What's the root cause? | Quelle est la cause profonde ?
discourage | décourager | Don't let them discourage you. | Ne les laisse pas te décourager.
face-to-face | en face à face | I prefer talking face-to-face. | Je préfère parler en face à face.
moderation | modération | Everything in moderation. | Tout avec modération.`,
        d: dial("Les téléphones à table", 1.55, "A=kira,B=iris,C=zoe", `
A | Should phones be banned at the table? Iris? | Faut-il interdire les téléphones à table ? Iris ?
B | Absolutely. The more we scroll, the less we talk. | Absolument. Plus on fait défiler, moins on se parle.
C | My family talks more thanks to phones. We argue about videos. | Ma famille se parle plus grâce aux téléphones. On se dispute à propos de vidéos.
B | That's not a conversation, Zoe. | Ce n'est pas une conversation, Zoe.
C | At my gran's, there were no phones. Everybody just looked at the soup. | Chez ma mamie, il n'y avait pas de téléphones. Tout le monde regardait la soupe.
B | Soup is harmless! | La soupe est inoffensive !
C | You never tasted hers. | Tu n'as jamais goûté la sienne.
A | Someone's phone is ringing. Iris… is that yours? | Il y a un téléphone qui sonne. Iris… c'est le tien ?`,
          `What does Zoe argue? | Phones make her family talk | Phones should be banned | Soup is dangerous
Pourquoi la fin est-elle drôle ? | C'est le téléphone d'Iris qui sonne | Kira a faim | Zoe s'en va`),
        l: lect("Une semaine sans téléphone", "I'm a journalist, and last month my editor asked me to live without a phone for a week. The first day, I checked my empty pocket ninety-four times. I counted, because there was nothing else to do. The second day, I got lost, and an elderly man walked with me for half an hour so that I wouldn't get lost again. He told me about his wife, his operation and his views on pigeons. By the fourth day, something strange was happening: the longer I lived without it, the longer the days became. I read two books. I was bored, really bored, for the first time since 2009, and it led to three good ideas. On the last evening, I switched the phone back on. It showed two hundred and twelve messages. Not one of them was important, due to the simple fact that the people who needed me had knocked on my door.", "Je suis journaliste, et le mois dernier, mon rédacteur en chef m'a demandé de vivre sans téléphone pendant une semaine. Le premier jour, j'ai vérifié ma poche vide quatre-vingt-quatorze fois. J'ai compté, parce qu'il n'y avait rien d'autre à faire. Le deuxième jour, je me suis perdu, et un homme âgé a marché avec moi une demi-heure pour que je ne me perde pas de nouveau. Il m'a parlé de sa femme, de son opération et de son avis sur les pigeons. Au quatrième jour, une chose étrange se produisait : plus je vivais sans, plus les journées devenaient longues. J'ai lu deux livres. Je me suis ennuyé, vraiment ennuyé, pour la première fois depuis 2009, et ça m'a donné trois bonnes idées. Le dernier soir, j'ai rallumé le téléphone. Il affichait deux cent douze messages. Pas un seul n'était important, pour la simple raison que les gens qui avaient besoin de moi avaient frappé à ma porte.",
          `What did boredom lead to? | Good ideas | A headache | A fight
Quelle est la morale de la fin ? | Ce qui compte vraiment trouve son chemin sans téléphone | Il faut répondre plus vite | Les voisins sont bruyants`),
      }),
      lecon("debat-6", "Même si tu as raison", "even if, unless, provided that", {
        n: [
          note("Quatre petites clés : <b>even if</b> (même si, hypothèse), <b>unless</b> (sauf si, à moins que), <b>provided that</b> / <b>as long as</b> (à condition que), <b>in case</b> (au cas où). Après toutes, le <b>présent</b>, jamais will : unless it <b>rains</b>.", "You can come, provided that you're quiet.", "Tu peux venir, à condition d'être silencieux.",
            q("« Même s'il s'excuse, je pars » :", "Even if he apologises, I'm leaving. | Even he apologises, I'm leaving. | Even if he will apologise, I'm leaving."),
            t("I won't go ___ you come with me.", "Je n'irai pas à moins que tu viennes.", "unless")),
          note("<b>Whoever, whatever, wherever, however</b> = qui que ce soit, quoi que, où que, quelle que soit la façon. <b>Whatever</b> you say, I'm staying. <b>However hard</b> I try, I fail (j'ai beau essayer). Tout seul, « Whatever. » = « Ouais, c'est ça. » (pas très poli !)", "Whatever happens, don't open the door.", "Quoi qu'il arrive, n'ouvre pas la porte.",
            q("« Où que tu ailles » :", "wherever you go | where ever you will go | anywhere go you"),
            t("___ hard I try, I can't whistle.", "J'ai beau essayer, je n'arrive pas à siffler.", "However")),
        ],
        mots: `even if | même si | I'll go even if it rains. | J'irai même s'il pleut.
provided that | à condition que | You can stay provided that you cook. | Tu peux rester à condition de cuisiner.
wherever | où que, partout où | I'll find you wherever you are. | Je te trouverai où que tu sois.
no matter what | quoi qu'il arrive | I'll be there, no matter what. | Je serai là, quoi qu'il arrive.
regardless of | sans tenir compte de | Everyone pays, regardless of age. | Tout le monde paie, quel que soit l'âge.
hypothetical | hypothétique | It's a hypothetical question. | C'est une question hypothétique.
dilemma | dilemme | It's a real dilemma. | C'est un vrai dilemme.
ethical | éthique | Is it ethical to eat meat? | Est-il éthique de manger de la viande ?
moral | moral, morale | The moral of the story is simple. | La morale de l'histoire est simple.
conscience | conscience (morale) | My conscience is clear. | J'ai la conscience tranquille.
principle | principe | It's a question of principle. | C'est une question de principe.
compromise | compromis | We finally reached a compromise. | On a enfin trouvé un compromis.
exception | exception | I'll make an exception for you. | Je ferai une exception pour toi.
freedom | liberté | Freedom has a price. | La liberté a un prix.
responsibility | responsabilité | It's a big responsibility. | C'est une grande responsabilité.
obey | obéir | My dog doesn't obey me. | Mon chien ne m'obéit pas.
punish | punir | They won't punish you for that. | Ils ne te puniront pas pour ça.
punishment | punition | What a strange punishment! | Quelle étrange punition !
justify | justifier | Nothing can justify that. | Rien ne peut justifier ça.
at any cost | à tout prix | He wants to win at any cost. | Il veut gagner à tout prix.
the end justifies the means | la fin justifie les moyens | Do you think the end justifies the means? | Tu penses que la fin justifie les moyens ?
turn a blind eye | fermer les yeux (sur) | I'll turn a blind eye this time. | Je fermerai les yeux cette fois-ci.`,
        d: dial("Le portefeuille", 1.55, "A=kira,B=leo,C=priya", `
A | You find a wallet with five hundred pounds. What do you do? | Tu trouves un portefeuille avec cinq cents livres. Tu fais quoi ?
C | I give it back, no matter what. | Je le rends, quoi qu'il arrive.
B | Even if nobody saw you? | Même si personne ne t'a vue ?
C | Especially if nobody saw me. | Surtout si personne ne m'a vue.
B | What if it belongs to a billionaire? | Et s'il appartient à un milliardaire ?
C | It's a question of principle, Leo. | C'est une question de principe, Leo.
B | I'd give it back too, provided that there was a reward. | Moi aussi je le rendrais, à condition qu'il y ait une récompense.
A | Interesting. By the way, Leo, is this yours? It fell out of your coat. | Intéressant. Au fait, Leo, c'est à toi, ça ? C'est tombé de ton manteau.
B | My wallet! Oh, Kira, thank you! | Mon portefeuille ! Oh, Kira, merci !
A | Provided that there's a reward. | À condition qu'il y ait une récompense.`,
          `When would Leo give the wallet back? | If he got a reward | Always | Never
Que fait Kira à la fin ? | Elle retourne l'argument de Leo contre lui | Elle garde l'argent | Elle appelle la police`),
        r: redac("Le dilemme", 80, "Your best friend asks you to lie to protect them: they've broken something expensive at work. What do you do? Explique le dilemme, dis ce que tu ferais, pose une condition (unless, provided that, as long as), et dis ce qui ne changera pas (even if, no matter what, whatever).", [
          ["Explique le dilemme", "\\b(dilemma|on the one hand|friend|difficult|choice|if i)\\b", "It's a real dilemma."],
          ["Dis ce que tu ferais", "\\b(would|will)\\b", "I would talk to my friend first."],
          ["Pose une condition", "\\b(unless|provided that|as long as|on condition|only if)\\b", "I would help, provided that he told the truth."],
          ["Ce qui ne change pas", "\\b(even if|no matter|whatever|whoever|regardless)\\b", "Whatever happens, he'll still be my friend."],
        ], "It's a real dilemma. On the one hand, a friend is a friend, and I know how scary his boss is. On the other hand, a lie is like a mouse: you start with one, and soon you have twenty. I would listen to him first, make some tea, and ask what really happened. I wouldn't lie, but I would go with him to see his boss, provided that he told the truth himself. Even if he lost his job, he would sleep better. Unless he had broken the coffee machine, of course. In that case, nobody could save him. Whatever happens, he'll still be my best friend.", "C'est un vrai dilemme. D'un côté, un ami est un ami, et je sais à quel point son chef fait peur. De l'autre, un mensonge, c'est comme une souris : on commence avec une, et bientôt on en a vingt. Je l'écouterais d'abord, je ferais du thé, et je lui demanderais ce qui s'est vraiment passé. Je ne mentirais pas, mais j'irais voir son chef avec lui, à condition qu'il dise la vérité lui-même. Même s'il perdait son travail, il dormirait mieux. Sauf s'il avait cassé la machine à café, bien sûr. Dans ce cas, personne ne pourrait le sauver. Quoi qu'il arrive, il restera mon meilleur ami."),
      }),
      lecon("debat-7", "La planète s'en mêle", "facts, figures and solutions", {
        n: [
          note("Pour donner du poids : <b>There's no doubt that…</b> (il ne fait aucun doute que), <b>It's worth + -ing</b> (ça vaut la peine de), <b>There's no point in + -ing</b> (ça ne sert à rien de), <b>What matters is…</b> (ce qui compte, c'est). Ces blocs te font gagner du temps pour réfléchir.", "There's no point in blaming each other.", "Ça ne sert à rien de se rejeter la faute.",
            t("It's worth ___ a try. (give)", "Ça vaut la peine d'essayer.", "giving"),
            q("« Ça ne sert à rien d'attendre » :", "There's no point in waiting. | It serves nothing to wait. | There's no point to wait in.")),
          note("Comparer finement : <b>far / much</b> + comparatif (bien plus) : <b>far cheaper</b>. <b>Slightly / a bit</b> (un peu plus). <b>By far the</b> + superlatif (de loin le plus). <b>As… as</b> avec multiplicateur : <b>three times as expensive as</b>.", "Trains are far cleaner than planes.", "Le train est bien plus propre que l'avion.",
            q("« De loin le plus cher » :", "by far the most expensive | far most expensive | the far more expensive"),
            t("It's three ___ as big as mine.", "C'est trois fois plus grand que le mien.", "times")),
        ],
        mots: `climate change | changement climatique | Climate change is real. | Le changement climatique est réel.
global warming | réchauffement climatique | Global warming affects us all. | Le réchauffement climatique nous touche tous.
greenhouse gas | gaz à effet de serre | It's a powerful greenhouse gas. | C'est un puissant gaz à effet de serre.
carbon footprint | empreinte carbone | My carbon footprint is huge. | Mon empreinte carbone est énorme.
renewable energy | énergie renouvelable | They invest in renewable energy. | Ils investissent dans l'énergie renouvelable.
wind farm | parc éolien | There's a wind farm near the coast. | Il y a un parc éolien près de la côte.
nuclear power | énergie nucléaire | Nuclear power divides people. | L'énergie nucléaire divise les gens.
fossil fuel | énergie fossile | Coal is a fossil fuel. | Le charbon est une énergie fossile.
coal | charbon | They still burn coal. | Ils brûlent encore du charbon.
packaging | emballage | There's too much packaging. | Il y a trop d'emballage.
single-use | à usage unique | Single-use cups are banned. | Les gobelets jetables sont interdits.
food waste | gaspillage alimentaire | Food waste makes me angry. | Le gaspillage alimentaire me met en colère.
endangered species | espèce menacée | It's an endangered species. | C'est une espèce menacée.
deforestation | déforestation | Deforestation kills thousands of species. | La déforestation tue des milliers d'espèces.
sea level | niveau de la mer | The sea level is rising. | Le niveau de la mer monte.
eco-friendly | écologique | This soap is eco-friendly. | Ce savon est écologique.
incentive | incitation, motivation | People need an incentive. | Les gens ont besoin d'une motivation.
by far | de loin | It's by far the best solution. | C'est de loin la meilleure solution.
no point in | aucun intérêt à | There's no point in waiting. | Il n'y a aucun intérêt à attendre.
do your bit | faire sa part | Everyone should do their bit, so do your bit too. | Chacun doit faire sa part, alors fais la tienne aussi.
tackle | s'attaquer à (un problème) | We must tackle this problem now. | Il faut s'attaquer à ce problème maintenant.
long-term | à long terme | We need a long-term plan. | Il nous faut un plan à long terme.
raise awareness | sensibiliser | The poster should raise awareness. | L'affiche doit sensibiliser les gens.`,
        d: dial("L'avion ou le train", 1.55, "A=kira,B=callum,C=hannah", `
A | Callum, you say we should all take the train. | Callum, tu dis qu'on devrait tous prendre le train.
B | It's by far the cleanest way to travel. | C'est de loin la façon la plus propre de voyager.
C | It's also three times as expensive as a plane. | C'est aussi trois fois plus cher que l'avion.
B | What matters is the long term! | Ce qui compte, c'est le long terme !
C | There's no point in lecturing people who can't afford it. | Ça ne sert à rien de faire la morale à des gens qui n'ont pas les moyens.
B | Then we should give them an incentive. | Alors il faut leur donner une motivation.
A | How did you get here today, Callum? | Tu es venu comment aujourd'hui, Callum ?
B | By car. But I felt guilty. | En voiture. Mais je culpabilisais.`,
          `What is Hannah's main argument? | Trains cost too much | Trains are slow | Planes are clean
Quelle est la faille de Callum ? | Il est venu en voiture | Il déteste le train | Il n'a pas de chiffres`),
        l: lect("Le village qui a débranché ses poubelles", "In 2003, the people of Kamikatsu, a village in the mountains of Japan, were told that burning their rubbish was no longer legal. They couldn't afford a new system, so they did something unusual: they decided to produce none. Today, there are forty-five different boxes at the recycling centre. Bottle tops go in one, and bottles in another. At first, there was a lot of anger. 'I had better things to do than wash plastic,' one resident remembers. But little by little, habits changed. A free shop opened, where people leave what they don't want and take what they need. The village now recycles about eighty percent of its waste, which is about four times as much as the rest of the country. Nobody pretends that it's easy. 'But the more you sort, the less you buy,' says the woman who runs the centre. 'That's the real secret.'", "En 2003, on a annoncé aux habitants de Kamikatsu, un village des montagnes du Japon, que brûler leurs déchets n'était plus légal. Ils n'avaient pas les moyens d'un nouveau système, alors ils ont fait quelque chose d'inhabituel : ils ont décidé de ne plus en produire. Aujourd'hui, il y a quarante-cinq bacs différents au centre de recyclage. Les bouchons vont dans l'un, et les bouteilles dans un autre. Au début, il y a eu beaucoup de colère. « J'avais mieux à faire que de laver du plastique », se souvient un habitant. Mais petit à petit, les habitudes ont changé. Une boutique gratuite a ouvert, où les gens laissent ce dont ils ne veulent plus et prennent ce dont ils ont besoin. Le village recycle maintenant environ quatre-vingts pour cent de ses déchets, soit à peu près quatre fois plus que le reste du pays. Personne ne prétend que c'est facile. « Mais plus on trie, moins on achète », dit la femme qui dirige le centre. « C'est ça, le vrai secret. »",
          `Why did they start? | Burning rubbish became illegal | A company paid them | The young people voted
Quel est « le vrai secret » ? | Trier fait acheter moins | Avoir 45 bacs | La boutique est gratuite`),
      }),
      lecon("debat-8", "Le grand discours", "Ladies and gentlemen…", {
        n: [
          note("Un bon discours suit un chemin : <b>First of all…</b> (tout d'abord), <b>Moreover / What's more…</b> (de plus), <b>Some would say that… but…</b> (certains diront…), <b>To conclude…</b> Annonce, prouve, réponds à l'adversaire, termine. Trois arguments, pas dix !", "Some would say that it's too expensive.", "Certains diront que c'est trop cher.",
            q("Which one adds an argument?", "What's more, it's free. | However, it's free. | To conclude, it's free."),
            q("Which one answers the opponent?", "Some would say it's slow, but… | First of all… | Moreover…")),
          note("Les orateurs insistent avec <b>do</b> : I <b>do</b> believe in change (je crois <i>vraiment</i>). Et avec <b>What…</b> devant : <b>What we need is</b> time (ce qu'il nous faut, c'est du temps). Et la règle de trois : « It's fast, it's free, and it's fun. »", "What we need is more courage.", "Ce qu'il nous faut, c'est plus de courage.",
            t("I ___ understand your fears. (vraiment)", "Je comprends vraiment vos craintes.", "do"),
            o("Ce que je veux, c'est la vérité.", "What I want is the truth")),
        ],
        mots: `ladies and gentlemen | mesdames et messieurs | Ladies and gentlemen, good evening. | Mesdames et messieurs, bonsoir.
first of all | tout d'abord | First of all, thank you for coming. | Tout d'abord, merci d'être venus.
moreover | de plus | Moreover, it's cheaper. | De plus, c'est moins cher.
what's more | qui plus est | What's more, it's local. | Qui plus est, c'est local.
to conclude | pour conclure | To conclude, I'd like to tell you a story. | Pour conclure, j'aimerais vous raconter une histoire.
summary | résumé | Give me a short summary. | Fais-moi un petit résumé.
persuade | persuader | She can persuade anyone. | Elle peut persuader n'importe qui.
persuasive | persuasif | He's very persuasive. | Il est très persuasif.
argue that | soutenir que | Some people argue that it's useless. | Certains soutiennent que ça ne sert à rien.
useless | inutile | The meeting was useless. | La réunion était inutile.
counterargument | contre-argument | Prepare a counterargument. | Prépare un contre-argument.
outweigh | l'emporter sur | The benefits outweigh the risks. | Les bénéfices l'emportent sur les risques.
applause | applaudissements | The applause lasted a minute. | Les applaudissements ont duré une minute.
clap your hands | taper dans ses mains | Clap your hands! | Tapez dans vos mains !
public speaking | prise de parole en public | I hate public speaking. | Je déteste parler en public.
nerve-racking | stressant, éprouvant | Speaking first is nerve-racking. | Parler en premier, c'est éprouvant.
tremble | trembler | My hands tremble when I speak. | Mes mains tremblent quand je parle.
confidence | assurance, confiance | You need more confidence. | Il te faut plus d'assurance.
eye contact | contact visuel | Keep eye contact. | Garde le contact visuel.
make a point | avancer un argument | I'd like to make a point. | J'aimerais avancer un argument.
have the last word | avoir le dernier mot | She must have the last word. | Il faut qu'elle ait le dernier mot.
undecided | indécis | One voter in ten is undecided. | Un électeur sur dix est indécis.
show of hands | vote à main levée | Let's have a show of hands. | Votons à main levée.
unanimous | unanime | The vote was unanimous. | Le vote a été unanime.`,
        d: dial("La sieste obligatoire", 1.55, "A=kira,B=sam,C=ruby", `
A | Sam, you have the floor. Ninety seconds. | Sam, tu as la parole. Quatre-vingt-dix secondes.
B | Ladies and gentlemen, what we need is a nap. Every day. By law. | Mesdames et messieurs, ce qu'il nous faut, c'est une sieste. Tous les jours. Par la loi.
C | Some of us have jobs, Sam! | Il y en a qui ont un travail, Sam !
B | First of all, tired people make mistakes. What's more, they're rude. | Tout d'abord, les gens fatigués font des erreurs. Qui plus est, ils sont impolis.
C | I'm not rude! | Je ne suis pas impolie !
B | I do understand your anger, Ruby. When did you last sleep? | Je comprends vraiment ta colère, Ruby. Tu as dormi quand pour la dernière fois ?
C | …Tuesday. | …Mardi.
B | I rest my case. | Je n'ai plus rien à ajouter.
A | Let's have a show of hands. Ruby? Ruby? She's asleep. | On vote à main levée. Ruby ? Ruby ? Elle dort.`,
          `What does Sam want? | A daily nap for everyone | A longer weekend | Less coffee
Comment Ruby prouve-t-elle qu'il a raison ? | Elle s'endort | Elle vote pour | Elle s'excuse`),
        r: redac("Mon discours de 90 secondes", 100, "Write a short speech to defend a crazy or serious idea (a nap at work, free ice cream, a four-day week…). Salue le public, annonce ton idée avec « What we need is… », donne deux arguments (First of all… What's more…), réponds à un adversaire (Some would say…), et conclus avec force.", [
          ["Annonce ton idée", "\\b(what we need is|what i want is|i believe|i am here to|we should|it is (high )?time)\\b", "What we need is a four-day week."],
          ["Deux arguments ordonnés", "\\b(first of all|firstly|to begin with|first)\\b", "First of all, tired people make mistakes."],
          ["Ajoute (Moreover, What's more…)", "\\b(moreover|what is more|furthermore|besides|in addition|secondly|also)\\b", "What's more, it costs nothing."],
          ["Réponds à l'adversaire", "\\b(some (people )?(would|will|may|might|say|argue)|you may think|critics)\\b", "Some would say that it's impossible."],
          ["Conclus", "\\b(to conclude|in conclusion|to sum up|so,? (let us|vote)|that is why|vote for|thank you)\\b", "To conclude, let's try it for a month."],
        ], "Ladies and gentlemen, good evening. What we need is a four-day week. First of all, tired people make mistakes, and I know what I'm talking about: last Friday, I sent a love letter to my bank. What's more, several companies have tried it, and people did the same work in less time, because nobody wanted to waste a minute in a useless meeting. Some would say that customers can't wait three days. I do understand this fear, but we could take turns, as nurses and bakers have always done. To conclude, I'm not asking you to work less. I'm asking you to live a little more. Let's try it for six months. If I'm wrong, I'll come back and apologise. On a Friday.", "Mesdames et messieurs, bonsoir. Ce qu'il nous faut, c'est une semaine de quatre jours. Tout d'abord, les gens fatigués font des erreurs, et je sais de quoi je parle : vendredi dernier, j'ai envoyé une lettre d'amour à ma banque. Qui plus est, plusieurs entreprises ont essayé, et les gens ont fait le même travail en moins de temps, parce que personne ne voulait perdre une minute dans une réunion inutile. Certains diront que les clients ne peuvent pas attendre trois jours. Je comprends vraiment cette crainte, mais on pourrait se relayer, comme les infirmiers et les boulangers l'ont toujours fait. Pour conclure, je ne vous demande pas de travailler moins. Je vous demande de vivre un peu plus. Essayons pendant six mois. Si je me trompe, je reviendrai m'excuser. Un vendredi."),
      }),
    ],
    mission: {
      titre: "Mission : le débat du vendredi", lieu: "Le Talk Café, 19 heures, salle comble", role: "arbitre du débat",
      lignes: [
        dit("Welcome! Tonight's guest is… you! The topic: 'Should we ban alarm clocks?' You're in favour. I'm against. Ready?", "Bienvenue ! L'invité de ce soir, c'est… toi ! Le sujet : « Faut-il interdire les réveils ? » Tu es pour. Je suis contre. Prêt ?"),
        choix(["I'd rather be against, actually.", "Too late! The audience has already paid. You're in favour!", "Trop tard ! Le public a déjà payé. Tu es pour !"],
          ["It's high time we banned them!", "Oh, straight into it! The audience loves you.", "Oh, direct dans le vif ! Le public t'adore."],
          ["!I would rather to be against.", "Would rather travels light: no to!", "I'd rather + verbe nu."]),
        libre("Donne ton premier argument (First of all…)", "\\b(first of all|firstly|first|to begin with)\\b", "First of all, alarm clocks are bad for our health.", "Hmm. But without alarm clocks, nobody would get to work on time, would they?", "Hum. Mais sans réveil, personne n'arriverait au travail à l'heure, non ?"),
        choix(["I see your point, but we could start later.", "Later? The trains, the schools, the bakeries… Do you want bread at noon?", "Plus tard ? Les trains, les écoles, les boulangeries… Tu veux du pain à midi ?"],
          ["!No. You have wrong.", "Ouch. In English, you're wrong. And in a debate, we wrap it up!", "You're wrong. Mieux : I see your point, but…"],
          ["I'm not sure I agree with that.", "How polite! So tell me: do you want bread at noon?", "Quelle politesse ! Alors dis-moi : tu veux du pain à midi ?"]),
        libre("Utilise « The more… the more / less… »", "\\bthe (more|less|\\w+er)\\b.*\\bthe (more|less|\\w+er|better|worse)\\b", "The more we sleep, the better we work.", "The audience is nodding. I don't like this.", "Le public hoche la tête. Ça ne me plaît pas."),
        dit("And you, my friend, you use an alarm clock every morning, don't you?", "Et toi, mon ami, tu utilises un réveil tous les matins, non ?"),
        choix(["That's beside the point!", "Ha! That's what people say when they've lost.", "Ha ! C'est ce qu'on dit quand on a perdu."],
          ["I do, and I hate every second of it.", "Honest! That's a very good strategy, actually.", "Honnête ! C'est une très bonne stratégie, en fait."],
          ["!Yes, I am.", "Don't you? answers with do!", "Don't you? → Yes, I do."]),
        libre("Réponds à l'adversaire : Some would say… but…", "\\b(some|people|you) (people )?(would|will|may|might|could|say|think|argue)\\b", "Some would say that it's impossible, but cats have never used one.", "Cats! You brought CATS into it! That's genius and it's unfair!", "Les chats ! Tu as sorti les CHATS ! C'est génial et c'est déloyal !"),
        dit("Last ten seconds. Conclude!", "Dix dernières secondes. Conclus !"),
        choix(["What we need is sleep, not noise!", "Listen to that applause! Show of hands… It's unanimous. You win!", "Écoute ces applaudissements ! Vote à main levée… C'est unanime. Tu as gagné !"],
          ["To conclude, let's wake up when we want!", "Listen to that applause! Show of hands… It's unanimous. You win!", "Écoute ces applaudissements ! Vote à main levée… C'est unanime. Tu as gagné !"],
          ["!For conclude, let we wake up when we want!", "So close! To conclude, let's…", "To conclude, let's wake up…"]),
        dit("I couldn't agree more, by the way. I only said the opposite because it's my job. See you tomorrow at seven. And set your alarm!", "Au fait, je suis entièrement d'accord. J'ai dit le contraire seulement parce que c'est mon boulot. À demain sept heures. Et mets ton réveil !"),
      ],
    },
  });
})();
