// Vague 6, Studio City (C1), quartier 1 : le club de l'humour. Émilie y sert les boissons, et monte sur scène.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_C1 ||= []).push({
    id: "humour", nom: "Le Club de l'humour", situation: "Blagues, ironie, sous-entendus", niveau: "C1",
    guide: "emilie", dessin: "humour", couleur: "#f2994a",
    bonjour: ["Two drinks minimum, and no crying. Unless it's from laughing.", "Bienvenue au club ! Comprendre une blague en anglais, c'est le vrai examen. Ici, les gens disent le contraire de ce qu'ils pensent, et tout le monde rit sauf le débutant. Plus pour longtemps."],
    lecons: [
      lecon("humour-1", "L'art d'en dire moins", "Not exactly a success", {
        n: [
          note("<b>L'understatement</b> : dire beaucoup moins que la vérité. La maison brûle ? « It's <b>a bit</b> warm in here. » C'est le sport national britannique. Signaux : <b>a bit, slightly, not exactly, not my best idea, I've had better days</b>. Plus c'est grave, plus c'est petit.", "I've had better days.", "J'ai connu des jours meilleurs.",
            q("The car is upside down in a river. A British driver says:", "That wasn't ideal. | This is the worst day of my life! | Everything is destroyed!"),
            q("« He's not the sharpest knife in the drawer » means…", "he isn't very clever | he's bad at cooking | he's dangerous")),
          note("<b>Not un-</b> : deux négations font un petit oui prudent. <b>It's not uncommon</b> = c'est assez courant. <b>I'm not unhappy</b> = ça va, sans plus. <b>It's not impossible</b> = c'est possible, mais n'y crois pas trop.", "It's not uncommon in this country.", "Ce n'est pas rare dans ce pays.",
            q("« I'm not unhappy with it » means…", "it's fairly good | I hate it | I'm extremely sad"),
            t("It's not ___. (possible, but unlikely)", "Ce n'est pas impossible.", "impossible")),
        ],
        mots: `understatement | euphémisme, litote | "It's a bit wet" is an understatement. | « C'est un peu mouillé » est un euphémisme.
comedian | humoriste | The comedian forgot his joke. | L'humoriste a oublié sa blague.
stand-up | one-man-show, humour sur scène | She does stand-up on Fridays. | Elle fait du stand-up le vendredi.
punchline | chute (d'une blague) | I never remember the punchline. | Je ne me souviens jamais de la chute.
heckler | perturbateur (dans le public) | A heckler shouted something rude. | Un perturbateur a crié une grossièreté.
irony | ironie | He doesn't understand irony. | Il ne comprend pas l'ironie.
ironic | ironique | Isn't it ironic? | C'est ironique, non ?
wit | esprit, humour fin | She's famous for her wit. | Elle est célèbre pour son esprit.
witty | spirituel, drôle | That was a witty answer. | C'était une réponse spirituelle.
amusing | amusant | He told an amusing story. | Il a raconté une histoire amusante.
giggle | glousser | The children couldn't help but giggle. | Les enfants ne pouvaient pas s'empêcher de glousser.
burst out laughing | éclater de rire | We burst out laughing at the funeral. | On a éclaté de rire à l'enterrement.
crack a joke | sortir une blague | He has to crack a joke every minute. | Il faut qu'il sorte une blague à chaque minute.
fall flat | tomber à plat | My jokes always fall flat. | Mes blagues tombent toujours à plat.
crickets | silence de mort (dans la salle) | I told my best joke. Crickets. | J'ai raconté ma meilleure blague. Silence de mort.
not my cup of tea | pas ma tasse de thé | Opera is not my cup of tea. | L'opéra, ce n'est pas ma tasse de thé.
less than ideal | loin d'être idéal | The timing was less than ideal. | Le moment était loin d'être idéal.
underwhelming | décevant, pas terrible | The volcano was underwhelming. | Le volcan était décevant.
mishap | petit accident | There was a small mishap with the cake. | Il y a eu un petit accident avec le gâteau.
to put it mildly | c'est le moins qu'on puisse dire | He was angry, to put it mildly. | Il était en colère, c'est le moins qu'on puisse dire.
so-so | comme ci comme ça | The food was so-so. | La nourriture était moyenne.
tipsy | pompette | Two beers and I'm tipsy. | Deux bières et je suis pompette.`,
        d: dial("Une première sur scène", 1.65, "A=emilie,B=nate", `
A | So? How did your first show go? | Alors ? Comment s'est passé ton premier spectacle ?
B | It had its moments. | Il y a eu des moments.
A | Good moments? | De bons moments ?
B | One. When I left. | Un. Quand je suis parti.
A | Did anybody laugh? | Quelqu'un a ri ?
B | A man at the back. But he was on the phone. | Un homme au fond. Mais il était au téléphone.
A | I heard that you fell off the stage. | J'ai entendu dire que tu étais tombé de scène.
B | I left it slightly faster than planned. | Je l'ai quittée légèrement plus vite que prévu.
A | And the ambulance? | Et l'ambulance ?
B | A touch dramatic, I thought. | Un peu théâtral, je trouve.`,
          `"I left it slightly faster than planned" really means… | he fell off | he finished early | he ran to catch a bus
What was the best moment, according to Nate? | When it ended | The first joke | The applause`),
        l: lect("The pilot who stayed calm", "In 1982, a British plane was flying over Indonesia at night when it passed through a cloud of volcanic ash. One after the other, all four engines stopped. The captain, Eric Moody, picked up the microphone and spoke to his passengers. 'Ladies and gentlemen, this is your captain speaking. We have a small problem. All four engines have stopped. We are doing our damnedest to get them going again. I trust you are not in too much distress.' It has since been called one of the greatest understatements in history. The engines did restart, one by one, and he landed the plane with a windscreen that he could barely see through. Asked later what it had been like, he compared it to finding your way up a badger's behind. The passengers started a club. They named it after the thing that had almost killed them, because of course they did.", "En 1982, un avion britannique survolait l'Indonésie de nuit quand il a traversé un nuage de cendres volcaniques. L'un après l'autre, les quatre moteurs se sont arrêtés. Le commandant, Eric Moody, a pris le micro et s'est adressé à ses passagers. « Mesdames et messieurs, ici votre commandant. Nous avons un petit problème. Les quatre moteurs se sont arrêtés. Nous nous donnons un mal de chien pour les relancer. J'espère que cela ne vous inquiète pas trop. » On en parle depuis comme de l'un des plus grands euphémismes de l'histoire. Les moteurs sont bien repartis, un par un, et il a posé l'avion avec un pare-brise au travers duquel il voyait à peine. Quand on lui a demandé plus tard comment c'était, il a comparé ça à chercher son chemin dans le derrière d'un blaireau. Les passagers ont fondé un club. Ils lui ont donné le nom de la chose qui avait failli les tuer, évidemment.",
          `Why is "a small problem" funny? | Because the problem was enormous | Because there was no problem | Because he was lying to be mean
What does the last sentence suggest about the passengers? | They share the captain's humour | They're still angry | They want money`),
      }),
      lecon("humour-2", "Les jeux de mots", "It has two meanings", {
        n: [
          note("Un <b>pun</b> joue sur un mot à deux sens, ou deux mots qui sonnent pareil. « I used to be a banker, but I lost <b>interest</b>. » (intérêt pour le métier / intérêts de la banque). Quand une phrase te paraît bizarre, cherche le mot qui a <b>deux sens</b>.", "I used to be a banker, but I lost interest.", "J'étais banquier, mais ça ne m'intéressait plus. (jeu de mots : « interest »)",
            q("« Time flies like an arrow. Fruit flies like a banana. » What is a fruit fly?", "an insect | a fast fruit | a plane"),
            q("Why did the bicycle fall over? It was two-tired! What does it sound like?", "too tired | two tyres only | to tie red")),
          note("Beaucoup de blagues cachent un <b>phrasal verb</b> pris au pied de la lettre. « The thief <b>took off</b>… his shoes. » On croit : il a filé. En fait : il a enlevé ses chaussures. L'oreille part dans un sens, la fin la ramène dans l'autre.", "The baker quit because he couldn't make enough dough.", "Le boulanger a démissionné parce qu'il ne gagnait pas assez. (« dough » : pâte, et fric)",
            q("« I'm reading a book about anti-gravity. I can't put it down. » What does it normally mean?", "It's so good that I can't stop | It's too heavy | It's glued to my hand"),
            t("I ___ to be a banker, but I lost interest.", "J'étais banquier, mais ça ne m'intéressait plus.", "used")),
        ],
        mots: `pun | jeu de mots | Every pun makes him groan. | Chaque jeu de mots le fait râler.
groan | gémir, râler | Dad's jokes make us groan. | Les blagues de papa nous font râler.
wordplay | jeux de mots (en général) | British newspapers love wordplay. | Les journaux britanniques adorent les jeux de mots.
double meaning | double sens | The title has a double meaning. | Le titre a un double sens.
ambiguous | ambigu | The sign is ambiguous. | Le panneau est ambigu.
literally | littéralement | He took it literally. | Il l'a pris au pied de la lettre.
riddle | devinette | Here's a riddle for you. | Voici une devinette pour toi.
cheesy | ringard, lourd | It's a cheesy joke. | C'est une blague ringarde.
corny | nunuche, éculé | The song is a bit corny. | La chanson est un peu nunuche.
dough | pâte ; fric | The dough must rest for an hour. | La pâte doit reposer une heure.
arrow | flèche | Follow the arrow. | Suis la flèche.
tongue twister | phrase difficile à prononcer | Say this tongue twister fast! | Dis cette phrase imprononçable à toute vitesse !
rhyme | rimer, rime | Does "love" rhyme with "move"? | Est-ce que « love » rime avec « move » ?
nickname | surnom | His nickname was "Lefty". | Son surnom était « Lefty ».
clever clogs | petit malin | All right, clever clogs, you try! | Très bien, petit malin, essaie, toi !
get it | piger, comprendre (une blague) | I don't get it. | Je ne pige pas.
go over my head | me passer au-dessus de la tête | Most of the jokes go over my head. | La plupart des blagues me passent au-dessus.
pull my leg | me faire marcher | Are you trying to pull my leg? | Tu essaies de me faire marcher ?
wink | clin d'œil, faire un clin d'œil | He said it with a wink. | Il l'a dit avec un clin d'œil.
smirk | petit sourire narquois | Wipe that smirk off your face! | Efface ce petit sourire narquois !
prank | farce | It was only a prank. | Ce n'était qu'une farce.
whoopee cushion | coussin péteur | He put a whoopee cushion on my chair. | Il a mis un coussin péteur sur ma chaise.
one-liner | blague en une phrase | He's the king of the one-liner. | C'est le roi de la blague en une phrase.
knock-knock joke | blague « toc toc toc » | My son told me a knock-knock joke. | Mon fils m'a raconté une blague « toc toc ».
graveyard | cimetière | The graveyard is dead quiet. | Le cimetière est mortellement calme.`,
        d: dial("Toc, toc", 1.65, "A=emilie,B=walter", `
A | Knock, knock. | Toc, toc.
B | It's open. | C'est ouvert.
A | No, Walter. You have to say: "Who's there?" | Non, Walter. Tu dois dire : « Qui est là ? »
B | I can see who's there. It's you. | Je vois bien qui est là. C'est toi.
A | Pretend that you can't. Knock, knock. | Fais semblant que non. Toc, toc.
B | Who's there? | Qui est là ?
A | Lettuce. | Laitue.
B | Lettuce who? | Laitue qui ?
A | Lettuce in, it's cold outside! "Let us in"! Get it? | « Laitue » entrer, il fait froid dehors ! « Let us in » ! Tu piges ?
B | I told you. It was open. | Je te l'ai dit. C'était ouvert.`,
          `The word "lettuce" sounds like… | let us | letters | lettuce soup
Why is Walter funny? | He takes everything literally | He tells better jokes | He is angry`),
        l: lect("Dad jokes", "Every country has them, but only English has given them a name: dad jokes. A dad joke is short, harmless and awful. 'I'm hungry,' says the child. 'Hi, Hungry, I'm Dad,' says the father. The child groans, and the father glows with happiness. The point isn't to make people laugh. The point is to watch them suffer. A Danish researcher has even argued that they're good for children: by embarrassing them a little every day, fathers teach them that you can be embarrassed without dying of it. That may be true. It may also be an excuse invented by a father. My own dad has told the same joke every time we've driven past the graveyard for thirty years. 'Do you know how many people are dead in there?' Pause. 'All of them.' Last month, I was driving alone, and I heard myself say it out loud. Nobody groaned. I rather missed it.", "Tous les pays en ont, mais seul l'anglais leur a donné un nom : les « dad jokes », les blagues de papa. Une blague de papa est courte, inoffensive et nulle. « J'ai faim », dit l'enfant (« I'm hungry »). « Salut, Faim, moi c'est Papa », répond le père. L'enfant râle, et le père rayonne de bonheur. Le but n'est pas de faire rire. Le but est de les regarder souffrir. Un chercheur danois a même soutenu que c'était bon pour les enfants : en leur faisant un peu honte chaque jour, les pères leur apprennent qu'on peut avoir honte sans en mourir. C'est peut-être vrai. C'est peut-être aussi une excuse inventée par un père. Le mien raconte la même blague chaque fois qu'on passe devant le cimetière, depuis trente ans. « Vous savez combien il y a de morts là-dedans ? » Pause. « Tous. » Le mois dernier, je conduisais seul, et je me suis entendu la dire à voix haute. Personne n'a râlé. Ça m'a plutôt manqué.",
          `What is the real aim of a dad joke? | To make people groan | To teach a word | To win a prize
What feeling hides behind the last sentence? | Tenderness for the father | Boredom | Anger`),
      }),
      lecon("humour-3", "Raconter une blague", "So this guy walks into a bar", {
        n: [
          note("Une blague se raconte <b>au présent</b>, même si elle est finie : « A man <b>walks</b> into a bar. He <b>orders</b> a glass of water… ». À l'oral, on dit souvent <b>this guy</b>, <b>this woman</b> (= un type, une femme), même si personne ne les connaît.", "So this guy walks into a bar.", "Alors c'est un type qui entre dans un bar.",
            q("How do English jokes usually start?", "A man walks into a bar… | A man has walked into a bar… | A man had walked into a bar…"),
            q("In a joke, « this guy » means…", "some man, nobody in particular | the man next to us | the hero of a film")),
          note("La <b>règle de trois</b> : deux choses normales, puis une troisième qui casse tout. « I love three things: my wife, my children, and <b>silence</b>. » Et la surprise va toujours <b>à la fin de la phrase</b>. Dis le mot drôle en dernier, puis tais-toi.", "I need three things in life: love, coffee, and a decent Wi-Fi.", "J'ai besoin de trois choses dans la vie : l'amour, le café et un Wi-Fi correct.",
            q("Which ending is funnier? « I speak three languages: English, French, and…", "nonsense.» | Spanish.» | a bit of German.»"),
            o("Le plus drôle vient toujours en dernier.", "The funny word always comes last.", "first")),
        ],
        mots: `deadpan | pince-sans-rire | She said it with a deadpan face. | Elle l'a dit avec un visage impassible.
comic timing | sens du rythme comique | Comic timing can't be taught. | Le sens du rythme comique ne s'apprend pas.
buildup | montée, préparation | The buildup was too long. | La préparation était trop longue.
ruin | gâcher | Don't ruin the joke! | Ne gâche pas la blague !
rabbi | rabbin | A priest and a rabbi walk into a bar. | Un prêtre et un rabbin entrent dans un bar.
priest | prêtre | The priest started to laugh. | Le prêtre s'est mis à rire.
bartender | barman, barmaid | The bartender looks at the horse. | Le barman regarde le cheval.
long face | mine triste, tête d'enterrement | Why the long face? | Pourquoi cette tête d'enterrement ?
parrot | perroquet | The parrot repeats everything. | Le perroquet répète tout.
genie | génie (de la lampe) | The genie gives him three wishes. | Le génie lui accorde trois vœux.
desert island | île déserte | Three men are on a desert island. | Trois hommes sont sur une île déserte.
lightbulb joke | blague sur l'ampoule | Do you know the lightbulb joke? | Tu connais la blague de l'ampoule ?
anecdote | anecdote | He has an anecdote for everything. | Il a une anecdote pour tout.
embellish | enjoliver | You're allowed to embellish the story. | Tu as le droit d'enjoliver l'histoire.
digress | s'écarter du sujet | But I digress. | Mais je m'égare.
where was I | où en étais-je | Sorry, where was I? | Pardon, où en étais-je ?
long story short | bref, pour faire court | Long story short, we lost the dog. | Bref, on a perdu le chien.
funny you should say that | c'est drôle que tu dises ça | Funny you should say that, I'm a doctor. | C'est drôle que tu dises ça, je suis médecin.
rule of thumb | règle empirique | As a rule of thumb, keep it short. | En règle générale, fais court.
in stitches | plié de rire | She had us in stitches. | On était pliés de rire à cause d'elle.
crack up | éclater de rire | You always crack up before the end. | Tu éclates toujours de rire avant la fin.
tear-jerker | mélo qui fait pleurer | The second act is a real tear-jerker. | Le deuxième acte est un vrai tire-larmes.
encore | rappel, bis | The crowd wanted an encore. | Le public voulait un rappel.`,
        d: dial("Le cheval et le barman", 1.65, "A=emilie,B=dex", `
A | OK, so this horse walks into a bar… | Alors, c'est un cheval qui entre dans un bar…
B | What colour is it? | Il est de quelle couleur ?
A | It doesn't matter. So this horse walks into a bar, and the bartender says… | On s'en fiche. Donc, un cheval entre dans un bar, et le barman dit…
B | Can it talk? | Il sait parler ?
A | Everyone can talk in a joke, Dex! The bartender says, "Why the long face?" | Tout le monde parle dans une blague, Dex ! Le barman dit : « Pourquoi cette longue figure ? »
B | And what does the horse say? | Et qu'est-ce que le cheval répond ?
A | Nothing. That's the end. | Rien. C'est la fin.
B | Poor horse. Something must have happened to it. | Pauvre cheval. Il a dû lui arriver quelque chose.
A | You're the worst audience I've ever had. | Tu es le pire public que j'aie jamais eu.
B | Funny you should say that. I'm a critic. | C'est drôle que tu dises ça. Je suis critique.`,
          `Why does "long face" work as a joke? | A horse has a long face, and the phrase means "sad" | The horse is tired | The bar is long
How does Dex spoil the joke? | He asks for useless details | He laughs too early | He tells the ending`),
        r: redac("Tell a funny story", 110, "Tell a funny story that happened to you (or to « this guy »). Set the scene, use the present tense, add a small digression, use a rule of three, and keep the surprise for the very last words.", [
          ["Start the story (so this guy…, the other day…)", "\\b(so (this|there|i|my|we)|the other day|last \\w+|a (man|woman|friend)|this (guy|man|woman)|picture this|one (day|night|morning))\\b", "So this guy walks into a bakery."],
          ["Tell it in the present (walks, says, looks…)", "\\b(walks?|says?|looks?|goes|asks?|opens?|comes?|starts?|tells?|sits?|puts?|takes?|smiles?|turns?)\\b", "He looks at me and says nothing."],
          ["A digression or a storyteller's phrase", "\\b(anyway|long story short|by the way|where was i|i digress|believe it or not|to be fair|mind you|of course)\\b", "Anyway, long story short, he comes back."],
          ["Two links in time", "\\b(then|suddenly|after|finally|at last|meanwhile|so)\\b", "Suddenly, the lights go out."],
        ], "So this guy walks into the library where my sister works. He's soaking wet, he's got a fishing rod, and he's whispering. To be fair, everybody whispers in a library. He comes up to the desk and says, very politely, 'Good morning. A cod, a kilo of prawns, and a lemon, please.' My sister smiles. 'Sir,' she says, 'this is a library.' He goes red. He looks around, he sees the books, the students and the old man asleep in the corner. Then he leans over the desk, and in an even smaller voice he says: 'I'm terribly sorry. A cod, a kilo of prawns, and a lemon, please.' Long story short, she now has a boyfriend, a freezer, and more fish than anyone could possibly eat.", "Alors, c'est un type qui entre dans la bibliothèque où travaille ma sœur. Il est trempé, il a une canne à pêche, et il chuchote. À sa décharge, tout le monde chuchote dans une bibliothèque. Il s'approche du comptoir et dit, très poliment : « Bonjour. Un cabillaud, un kilo de crevettes et un citron, s'il vous plaît. » Ma sœur sourit. « Monsieur, dit-elle, c'est une bibliothèque, ici. » Il devient rouge. Il regarde autour de lui, il voit les livres, les étudiants et le vieux monsieur qui dort dans le coin. Alors il se penche par-dessus le comptoir et, d'une voix encore plus basse, il dit : « Je suis vraiment désolé. Un cabillaud, un kilo de crevettes et un citron, s'il vous plaît. » Bref, elle a maintenant un petit ami, un congélateur, et plus de poisson qu'on ne pourrait jamais en manger."),
      }),
      lecon("humour-4", "Ce que les Anglais disent vraiment", "With all due respect…", {
        n: [
          note("Le code de politesse britannique. <b>With all due respect</b> = tu as tort. <b>I'll bear it in mind</b> = j'ai déjà oublié. <b>You must come for dinner</b> = ce n'est pas une invitation. <b>That's a brave decision</b> = tu es fou. On traduit l'intention, jamais les mots.", "With all due respect, I'm not sure that's wise.", "Sauf votre respect, je ne suis pas sûr que ce soit sage.",
            q("« That's a very brave proposal » usually means…", "it's crazy | it's courageous | it's excellent"),
            q("« I'll bear it in mind » usually means…", "I'll forget it immediately | I'll do it tonight | I'm writing it down")),
          note("Pour adoucir, on met la phrase <b>au passé</b> et on ajoute des coussins : I <b>was</b> just <b>wondering</b>…, I <b>was hoping</b>…, <b>I don't suppose</b> you could…, <b>if it's not too much trouble</b>. Plus il y a de coussins, plus la demande est grosse.", "I don't suppose you could lend me your car?", "Tu ne pourrais pas me prêter ta voiture, par hasard ?",
            q("Which request is the biggest?", "I was just sort of wondering if, by any chance, you might possibly… | Can you…? | Pass me the salt, please."),
            t("I don't ___ you could help me?", "Tu ne pourrais pas m'aider, par hasard ?", "suppose")),
        ],
        mots: `with all due respect | sauf votre respect | With all due respect, you're wrong. | Sauf votre respect, vous avez tort.
bear in mind | garder à l'esprit | Bear in mind that he's shy. | Garde à l'esprit qu'il est timide.
euphemism | euphémisme | "Passed away" is a euphemism. | « S'éteindre » est un euphémisme.
unspoken | non dit, tacite | There's an unspoken rule. | Il y a une règle tacite.
etiquette | bonnes manières, code | Queue etiquette is sacred. | Le code de la file d'attente est sacré.
sacred | sacré | Tea time is sacred. | L'heure du thé est sacrée.
queue-jumper | resquilleur (dans une file) | Everyone hates a queue-jumper. | Tout le monde déteste les resquilleurs.
tut | faire « tss », désapprouver | The British don't shout, they tut. | Les Britanniques ne crient pas, ils font « tss ».
passive-aggressive | passif-agressif | It was a passive-aggressive note. | C'était un mot passif-agressif.
polite refusal | refus poli | "Maybe later" is a polite refusal. | « Plus tard, peut-être » est un refus poli.
by any chance | par hasard | Are you free tonight, by any chance? | Tu es libre ce soir, par hasard ?
don't mind if I do | ce n'est pas de refus | More cake? Don't mind if I do! | Encore du gâteau ? Ce n'est pas de refus !
at a push | à la rigueur | I could come at a push. | Je pourrais venir, à la rigueur.
interesting choice | choix intéressant (= bizarre) | Pink shoes? Interesting choice. | Des chaussures roses ? Choix intéressant.
could do better | peut mieux faire | My school report said "could do better". | Mon bulletin disait « peut mieux faire ».
stiff upper lip | flegme britannique | He kept a stiff upper lip. | Il a gardé son flegme.
decode | décoder | It takes years to decode. | Il faut des années pour décoder.
beg to differ | se permettre de ne pas être d'accord | I beg to differ. | Permettez-moi de ne pas être d'accord.
hint | allusion, indice | She didn't take the hint. | Elle n'a pas compris l'allusion.
overstay your welcome | s'incruster | Don't overstay your welcome. | Ne t'incruste pas.
right then | bon, allez (= je veux partir) | Right then, I suppose I should go. | Bon, allez, il faudrait que j'y aille.`,
        d: dial("Le dîner qui n'en finit pas", 1.7, "A=nate,B=emilie", `
A | What a lovely evening! Is there any more wine? | Quelle belle soirée ! Il reste du vin ?
B | I could open another bottle… | Je pourrais ouvrir une autre bouteille…
A | Great! | Super !
B | …if you're not too tired. It's gone midnight. | …si tu n'es pas trop fatigué. Il est minuit passé.
A | I'm never tired! | Je ne suis jamais fatigué !
B | Lucky you. I'm up at five tomorrow. | Quelle chance. Moi, je me lève à cinq heures demain.
A | Five! You poor thing. So, where was I? | Cinq heures ! Ma pauvre. Alors, où en étais-je ?
B | Right then. | Bon, allez.
A | Right then what? | Bon, allez quoi ?
B | Shall I get your coat? | Je vais chercher ton manteau ?`,
          `How many hints does Émilie give before mentioning the coat? | Several | None | Only one
What does "Right then" mean here? | It's time for you to go | Turn right | You're right`),
        l: lect("Lost in translation", "There is a table that has been going around offices for years. On the left, it lists what British people say. In the middle, what they mean. On the right, what foreigners understand. 'Quite good' is a compliment for the American, and a disappointment for the Englishman. 'I only have a few minor comments' means: please rewrite it completely. 'I'm sure it's my fault' means: it's your fault. A Dutch company is said to have printed the table and stuck it above the coffee machine, to save time. The truth is less simple. The British don't always decode one another either. A wife may say 'I'm fine' for a week. A manager may say 'no rush' and be furious by noon. The code isn't a secret language that everybody speaks. It's more like fog: we have all lived in it for so long that we've stopped saying we can't see.", "Il y a un tableau qui circule dans les bureaux depuis des années. À gauche, il liste ce que disent les Britanniques. Au milieu, ce qu'ils veulent dire. À droite, ce que comprennent les étrangers. « Quite good » est un compliment pour l'Américain, et une déception pour l'Anglais. « Je n'ai que quelques petites remarques » veut dire : réécris-moi tout ça. « C'est sûrement ma faute » veut dire : c'est ta faute. Une entreprise néerlandaise aurait imprimé le tableau et l'aurait collé au-dessus de la machine à café, pour gagner du temps. La vérité est moins simple. Les Britanniques ne se décodent pas toujours entre eux non plus. Une épouse peut dire « ça va » pendant une semaine. Un chef peut dire « rien ne presse » et être furieux à midi. Le code n'est pas une langue secrète que tout le monde parle. C'est plutôt comme du brouillard : on y vit tous depuis si longtemps qu'on a arrêté de dire qu'on n'y voyait rien.",
          `"I only have a few minor comments" means… | start again | well done | I haven't read it
What does the fog represent? | A code that nobody fully understands | British weather | A secret language`),
      }),
      lecon("humour-5", "Le sarcasme", "Oh, brilliant. Just brilliant.", {
        n: [
          note("Le <b>sarcasme</b> dit l'inverse, avec un ton plat ou trop joyeux. Indices : un mot positif après une catastrophe (<b>Great. Just great.</b>), une répétition, <b>Oh</b> au début, ou <b>Thanks a lot</b> pour un mauvais service. Il pleut sur ton barbecue ? « <b>Lovely</b> weather. »", "Oh, great. Just what I needed.", "Oh, super. Exactement ce qu'il me fallait.",
            q("The printer catches fire. « Oh, wonderful. » The speaker is…", "annoyed | happy | surprised and glad"),
            q("« Thanks a bunch! » is often…", "sarcastic | very polite | a question")),
          note("Les fausses questions et les phrases coupées : <b>As if!</b> (tu parles !), <b>Like I care</b> (comme si ça m'intéressait), <b>Tell me about it</b> (à qui le dis-tu, pas « raconte »), <b>You don't say</b> (sans blague), <b>Big deal</b> (la belle affaire).", "Tell me about it! I've been waiting since noon.", "À qui le dis-tu ! J'attends depuis midi.",
            q("— I hate Mondays. — Tell me about it! The second person…", "agrees completely | wants a story | disagrees"),
            t("As ___ I had the time!", "Comme si j'avais le temps !", "if")),
        ],
        mots: `sarcasm | sarcasme | Sarcasm doesn't work by email. | Le sarcasme ne marche pas par mail.
tell me about it | à qui le dis-tu | It's expensive! Tell me about it! | C'est cher ! À qui le dis-tu !
you don't say | sans blague (ironique) | Water is wet? You don't say! | L'eau, ça mouille ? Sans blague !
as if | tu parles, comme si | He says he'll pay. As if! | Il dit qu'il va payer. Tu parles !
thanks a bunch | merci bien (ironique) | You ate it all? Thanks a bunch! | Tu as tout mangé ? Merci bien !
big deal | la belle affaire | So he's got a car. Big deal! | Il a une voiture, et alors ? La belle affaire !
just my luck | bien ma chance | It's raining. Just my luck! | Il pleut. C'est bien ma chance !
eye roll | yeux levés au ciel | Her only answer was an eye roll. | Pour seule réponse, elle a levé les yeux au ciel.
tone of voice | ton de la voix | It's all in the tone of voice. | Tout est dans le ton de la voix.
snide | narquois, méprisant | He made a snide remark. | Il a fait une remarque narquoise.
mock | se moquer de | Don't mock his accent. | Ne te moque pas de son accent.
tease | taquiner | I tease my sister all the time. | Je taquine ma sœur tout le temps.
banter | plaisanteries entre amis | It's just banter between friends. | Ce ne sont que des plaisanteries entre amis.
go too far | aller trop loin | Sometimes you go too far. | Parfois, tu vas trop loin.
below the belt | en dessous de la ceinture | That was below the belt. | C'était un coup bas.
touchy | susceptible | He's touchy about his hair. | Il est susceptible, question cheveux.
lighten up | se détendre, ne pas tout prendre au sérieux | Lighten up, it's a joke! | Détends-toi, c'est une blague !
humourless | sans humour | The guard was completely humourless. | Le garde n'avait aucun humour.
retort | rétorquer, réplique | She had a quick retort. | Elle avait la réplique facile.
comeback | répartie | I thought of a comeback at 3 a.m. | J'ai trouvé la répartie à trois heures du matin.
genuine | sincère, authentique | Was that a genuine compliment? | C'était un compliment sincère ?
bright spark | petit génie (ironique) | Which bright spark locked the door? | Quel petit génie a fermé la porte à clé ?
state the obvious | enfoncer des portes ouvertes | You do like to state the obvious. | Tu aimes vraiment enfoncer des portes ouvertes.
no kidding | sans rire, non sans blague | It's hot. No kidding! | Il fait chaud. Non, sans blague !
well done you | bravo à toi (souvent ironique) | You woke the baby. Well done you! | Tu as réveillé le bébé. Bravo à toi !`,
        d: dial("Le barbecue sous la pluie", 1.7, "A=emilie,B=callum", `
A | Lovely weather for a barbecue. | Un temps idéal pour un barbecue.
B | The forecast said sunny spells. | La météo annonçait des éclaircies.
A | I can see that. My shoes are full of them. | Je vois ça. J'en ai plein les chaussures.
B | At least the sausages are keeping warm. | Au moins, les saucisses restent au chaud.
A | They're on fire, Callum. | Elles sont en feu, Callum.
B | Oh, brilliant. Did you bring the fire extinguisher? | Oh, génial. Tu as apporté l'extincteur ?
A | Yes, I never go anywhere without one. | Oui, je ne sors jamais sans.
B | Really? | C'est vrai ?
A | No, Callum. Not really. | Non, Callum. Pas vraiment.
B | Well, it's raining. That's something. | Bon, il pleut. C'est déjà ça.`,
          `When Émilie says "Lovely weather", the weather is… | terrible | sunny | unknown
Who misses the sarcasm? | Callum | Émilie | The neighbours`),
        r: redac("A sarcastic review", 100, "Write a sarcastic review of a terrible restaurant (or hotel). Say positive words about awful things. Use at least one understatement, one fake compliment, and end with a fake recommendation.", [
          ["Fake praise (lovely, wonderful, delightful…)", "\\b(lovely|wonderful|delightful|charming|brilliant|perfect|fantastic|generous|impressive|fabulous|marvellous|congratulations|kind enough)\\b", "The charming waiter forgot us for only two hours."],
          ["An understatement (slightly, a bit, not exactly…)", "\\b(slightly|a (little )?bit|not exactly|not entirely|less than|rather|somewhat|a touch|a little|not quite)\\b", "The soup was slightly frozen."],
          ["Describe in the past", "\\b(was|were|had|did|\\w+ed)\\b", "We waited patiently."],
          ["A fake recommendation", "\\b(recommend|perfect for|ideal for|if you (like|love|enjoy|want|hate|have)|come back|five stars|book now)\\b", "I'd recommend it to anyone who isn't hungry."],
        ], "What a delightful evening! We had booked a table for eight, and by half past nine it was almost ready. The waiter was charming. He was kind enough to explain that there was no fish, no chicken and, if we thought about it, no real reason to eat at all. We ordered the soup, which was slightly frozen in the middle: a bold idea. My steak was not exactly tender, but it will be very useful when I need to repair my shoes. The music was so loud that we couldn't hear each other complain, which was thoughtful. Then came the bill, and it was the only generous thing we were served all night. I'd warmly recommend this restaurant if you hate your husband, or if you have already eaten.", "Quelle délicieuse soirée ! Nous avions réservé une table pour huit heures, et à neuf heures et demie elle était presque prête. Le serveur était charmant. Il a eu la gentillesse de nous expliquer qu'il n'y avait ni poisson, ni poulet ni, tout bien réfléchi, aucune vraie raison de manger. Nous avons commandé la soupe, légèrement gelée au milieu : une idée audacieuse. Mon steak n'était pas précisément tendre, mais il me sera très utile quand je devrai réparer mes chaussures. La musique était si forte que nous ne pouvions pas nous entendre râler, ce qui était délicat de leur part. Puis l'addition est arrivée, et c'est la seule chose généreuse qu'on nous ait servie de la soirée. Je recommande chaudement ce restaurant à ceux qui détestent leur mari, ou qui ont déjà mangé."),
      }),
      lecon("humour-6", "Exagérer avec style", "I've told you a million times", {
        n: [
          note("L'<b>hyperbole</b> : l'inverse de l'understatement, et le sport national américain. <b>I've told you a million times. I'm starving. It weighs a ton. This is the best sandwich in human history.</b> Personne n'y croit, et c'est le but.", "I've told you a million times!", "Je te l'ai dit un million de fois !",
            q("« I could eat a horse » means…", "I'm very hungry | I like horse meat | I'm at a farm"),
            q("Which one is an exaggeration?", "It took forever. | It took forty minutes. | It took quite a while.")),
          note("Les comparaisons toutes faites : <b>as light as a feather, as blind as a bat, as good as gold</b>. L'humoriste en casse la fin : « He's <b>as useful as a chocolate teapot</b>. » (aussi utile qu'une théière en chocolat). À toi d'inventer !", "He's as useful as a chocolate teapot.", "Il est aussi utile qu'une théière en chocolat.",
            q("« About as much fun as a tax return » means…", "really boring | really funny | useful"),
            t("She's as blind ___ a bat.", "Elle est myope comme une taupe.", "as")),
        ],
        mots: `hyperbole | hyperbole, exagération | It's hyperbole, not a lie. | C'est une hyperbole, pas un mensonge.
gigantic | gigantesque | He ate a gigantic pizza. | Il a mangé une pizza gigantesque.
weigh a ton | peser une tonne | Your bag must weigh a ton! | Ton sac doit peser une tonne !
bored to death | mort d'ennui | I was bored to death. | J'étais mort d'ennui.
scared stiff | mort de peur | I was scared stiff. | J'étais mort de peur.
drop-dead gorgeous | beau à tomber | The waiter was drop-dead gorgeous. | Le serveur était beau à tomber.
feather | plume | It's as light as a feather. | C'est léger comme une plume.
bat | chauve-souris | Without glasses, I'm blind as a bat. | Sans lunettes, je suis une vraie taupe.
teapot | théière | The teapot is empty. | La théière est vide.
good as gold | sage comme une image | The baby was good as gold. | Le bébé a été sage comme une image.
stubborn as a mule | têtu comme une mule | My father is stubborn as a mule. | Mon père est têtu comme une mule.
cool as a cucumber | d'un calme olympien | She stayed cool as a cucumber. | Elle est restée d'un calme olympien.
fit as a fiddle | en pleine forme | At ninety, he's fit as a fiddle. | À quatre-vingt-dix ans, il est en pleine forme.
quiet as a mouse | silencieux comme une souris | He came in quiet as a mouse. | Il est entré sans faire un bruit.
sick to death of | qui en a ras le bol de | I'm sick to death of this song. | J'en ai ras le bol de cette chanson.
over-the-top | excessif, démesuré | The wedding was completely over-the-top. | Le mariage était complètement démesuré.
drama queen | personne qui en fait des tonnes | Don't be such a drama queen! | Arrête d'en faire des tonnes !
end of the world | fin du monde | It's not the end of the world. | Ce n'est pas la fin du monde.
in a nutshell | en un mot | In a nutshell, we're lost. | En un mot, on est perdus.
cost an arm and a leg | coûter les yeux de la tête | Tickets cost an arm and a leg. | Les billets coûtent les yeux de la tête.
melodramatic | mélodramatique | He's always so melodramatic. | Il est toujours si mélodramatique.
metaphor | métaphore | It's a metaphor, Walter. | C'est une métaphore, Walter.
simile | comparaison (avec like / as) | A good simile surprises you. | Une bonne comparaison te surprend.
ridiculous | ridicule | The price is ridiculous. | Le prix est ridicule.`,
        d: dial("Un rhume mortel", 1.7, "A=emilie,B=marcus", `
A | You sound awful. Are you all right? | Tu as une voix affreuse. Ça va ?
B | I'm dying, Émilie. Tell my mother I love her. | Je meurs, Émilie. Dis à ma mère que je l'aime.
A | It's a cold. | C'est un rhume.
B | My head weighs a ton. I haven't slept for a hundred years. | Ma tête pèse une tonne. Je n'ai pas dormi depuis cent ans.
A | You were snoring on my sofa ten minutes ago. | Tu ronflais sur mon canapé il y a dix minutes.
B | That was a coma. | C'était un coma.
A | I had the same thing last week. | J'ai eu la même chose la semaine dernière.
B | And? | Et alors ?
A | I was a little under the weather. | J'étais un peu patraque.
B | You people terrify me. | Vous me terrifiez, vous autres.`,
          `What is the cultural joke here? | He exaggerates, she plays everything down | They're both very ill | He's allergic to her
"That was a coma" is… | an exaggeration | a medical fact | an apology`),
        l: lect("Two ways to lose a game", "Put an American and an Englishman in front of the same football match, and wait. The American team loses. 'That was the single worst thing that has ever happened to anyone,' says the American. 'I'm never watching sport again. I'm going to burn my shirt. I'm going to move to the desert.' He's fine by dinner. The English team loses. 'Well,' says the Englishman, 'that was a shame,' and he goes to put the kettle on. He will think about it every night until he dies. We tend to believe that big words hide small feelings, and small words hide big ones. It isn't always true, of course. Some people exaggerate because they really do feel everything at the top of their voice. But next time someone tells you that they're 'a bit fed up', do me a favour. Sit down, and ask twice.", "Mettez un Américain et un Anglais devant le même match de football, et attendez. L'équipe américaine perd. « C'est littéralement la pire chose qui soit jamais arrivée à quelqu'un, dit l'Américain. Je ne regarderai plus jamais de sport. Je vais brûler mon maillot. Je vais m'installer dans le désert. » Au dîner, il va très bien. L'équipe anglaise perd. « Eh bien, dit l'Anglais, c'est dommage », et il va mettre la bouilloire en route. Il y repensera chaque nuit jusqu'à sa mort. On a tendance à croire que les grands mots cachent de petits sentiments, et que les petits mots en cachent de grands. Ce n'est pas toujours vrai, bien sûr. Certaines personnes exagèrent parce qu'elles ressentent vraiment tout à pleine voix. Mais la prochaine fois que quelqu'un vous dit qu'il en a « un peu marre », faites-moi plaisir. Asseyez-vous, et demandez deux fois.",
          `Who is really suffering, according to the text? | The Englishman | The American | Neither
What does the writer advise? | To take small words seriously | To avoid football | To exaggerate more`),
      }),
      lecon("humour-7", "Rire de soi", "What I'm really bad at is…", {
        n: [
          note("<b>Se moquer de soi</b> rend sympathique. Et pour mettre un mot en lumière, on coupe la phrase en deux avec <b>What… is…</b> : I'm bad at dancing → <b>What I'm really bad at is</b> dancing. <b>What I love about</b> my job <b>is</b> the holidays.", "What I love about my job is the holidays.", "Ce que j'aime dans mon travail, ce sont les vacances.",
            t("___ I really need is a nap.", "Ce dont j'ai vraiment besoin, c'est d'une sieste.", "What"),
            o("Ce que je déteste, c'est attendre.", "What I hate is waiting.", "which")),
          note("Autre projecteur : <b>It was… who / that…</b> Tom broke it → <b>It was Tom who</b> broke it (c'est Tom, pas moi !). <b>It's the silence that</b> scares me. Et <b>All I did was</b> + verbe : All I did was <b>open</b> the door (je n'ai fait qu'ouvrir la porte).", "All I did was press the button.", "Je n'ai fait qu'appuyer sur le bouton.",
            q("« C'est moi qui ai cuisiné, et c'est le chien qui a mangé. »", "It was the dog that ate it. | It was the dog who's ate it. | It was ate the dog."),
            t("All I ___ was ask a question.", "Je n'ai fait que poser une question.", "did")),
        ],
        mots: `self-deprecating | qui se moque de soi | He has a self-deprecating charm. | Il a le charme de ceux qui se moquent d'eux-mêmes.
laugh at yourself | rire de soi | You should learn to laugh at yourself. | Tu devrais apprendre à rire de toi.
clumsy | maladroit | I'm so clumsy that I trip over my shadow. | Je suis si maladroit que je trébuche sur mon ombre.
clueless | qui n'y connaît rien | I'm clueless about wine. | Je n'y connais rien en vin.
hopeless | nul, sans espoir | I'm hopeless at drawing. | Je suis nul en dessin.
two left feet | deux pieds gauches | I dance as if I had two left feet. | Je danse comme si j'avais deux pieds gauches.
blush | rougir | You made him blush. | Tu l'as fait rougir.
cringe | grimacer de gêne | Old photos make me cringe. | Les vieilles photos me font honte.
mortified | mort de honte | I was absolutely mortified. | J'étais morte de honte.
put my foot in it | mettre les pieds dans le plat | I put my foot in it again. | J'ai encore mis les pieds dans le plat.
faux pas | faux pas, gaffe | It was a social faux pas. | C'était une gaffe.
slip of the tongue | lapsus | It was a slip of the tongue. | C'était un lapsus.
forgetful | étourdi, qui oublie | Grandpa is getting forgetful. | Papi devient étourdi.
scatterbrained | tête en l'air | My scatterbrained aunt lost her car. | Ma tante tête en l'air a perdu sa voiture.
butterfingers | maladroit (qui lâche tout) | Butterfingers! That was my phone! | Quelles mains ! C'était mon téléphone !
beginner's luck | chance du débutant | It was beginner's luck. | C'était la chance du débutant.
brag | se vanter | I don't want to brag, but I won. | Je ne veux pas me vanter, mais j'ai gagné.
show-off | frimeur | My cousin is a show-off. | Mon cousin est un frimeur.
down-to-earth | terre à terre, simple | She's famous but down-to-earth. | Elle est célèbre, mais simple.
likeable | sympathique | He's a likeable idiot. | C'est un idiot sympathique.
relatable | dans lequel on se reconnaît | Her stories are so relatable. | On se reconnaît tellement dans ses histoires.
flaw | défaut | My only flaw is that I'm perfect. | Mon seul défaut, c'est d'être parfait.
insecurity | complexe, manque d'assurance | He hides his insecurity with jokes. | Il cache ses complexes derrière des blagues.
have it both ways | avoir le beurre et l'argent du beurre | You can't have it both ways. | On ne peut pas tout avoir.`,
        d: dial("Le discours de mariage", 1.7, "A=nate,B=emilie", `
A | What I need is a joke for my sister's wedding. | Ce qu'il me faut, c'est une blague pour le mariage de ma sœur.
B | Start with yourself. People love that. | Commence par toi. Les gens adorent ça.
A | "I'm Nate, and I'm divorced." | « Je suis Nate, et je suis divorcé. »
B | Good. Now make it hurt a bit less. | Bien. Maintenant, fais que ça pique un peu moins.
A | "I'm Nate. I've been asked to talk about love, which is like asking a fish to talk about cycling." | « Je suis Nate. On m'a demandé de parler d'amour, ce qui revient à demander à un poisson de parler de vélo. »
B | That's it! And who introduced them? | Voilà ! Et qui les a présentés ?
A | It was me who introduced them. All I did was forget to pick her up from the airport. | C'est moi qui les ai présentés. Je n'ai fait qu'oublier d'aller la chercher à l'aéroport.
B | And he was the taxi driver? | Et lui, c'était le chauffeur de taxi ?
A | He was the pilot. | C'était le pilote.
B | That's not a joke, Nate. That's your opening line. | Ce n'est pas une blague, Nate. C'est ta première phrase.`,
          `Why does the fish joke work? | He knows nothing about love | He likes fishing | He rides a bike
How did the couple meet? | Because Nate forgot his sister at the airport | At a wedding | In a taxi`),
        r: redac("A funny speech", 120, "Write a short speech for a party (birthday, wedding, farewell). Laugh at yourself first, use « What I love about… is… », tell one tiny story, tease someone kindly, and finish with something sincere.", [
          ["Laugh at yourself", "\\b(i am (not|hopeless|terrible|clueless|clumsy|the worst|bad|awful)|i (can not|could not|have never|always forget|never)|i was asked)\\b", "I'm hopeless at speeches."],
          ["What I love… is…", "\\bwhat (i|we|you|he|she|they|everyone)\\b.*\\b(is|was)\\b", "What I love about Sam is his honesty."],
          ["A tiny story in the past", "\\b(once|one (day|night|evening|morning)|the first time|when (i|we|he|she)|last \\w+|years ago)\\b", "Once, he drove two hours to bring me soup."],
          ["A sincere ending", "\\b(thank|cheers|raise|toast|lucky|love|proud|happy|wish)\\b", "So please raise your glasses."],
        ], "Good evening, everyone. For those who don't know me, I'm the brother. I was asked to keep this short, and I'm hopeless at speeches, so we all want the same thing. What I love about Lucy is that she has never once pretended to be somebody else. When she was seven, she told the headmaster that his tie was sad. She was right. He came back the next day with a yellow one. Once, when I had lost my job and stopped answering the phone, she drove two hours in the snow to bring me soup. She didn't give me any advice. She just said, 'It's leek. You hate leek. Eat it.' All I did was cry into the bowl. Sam, you're a lucky man, and you will never win an argument again. Please raise your glasses. To Lucy!", "Bonsoir à tous. Pour ceux qui ne me connaissent pas, je suis le frère. On m'a demandé de faire court, et je suis nul en discours, donc nous voulons tous la même chose. Ce que j'aime chez Lucy, c'est qu'elle n'a jamais fait semblant d'être quelqu'un d'autre. À sept ans, elle a dit au directeur que sa cravate était triste. Elle avait raison. Il est revenu le lendemain avec une jaune. Un jour, alors que j'avais perdu mon travail et que je ne répondais plus au téléphone, elle a conduit deux heures dans la neige pour m'apporter de la soupe. Elle ne m'a donné aucun conseil. Elle a juste dit : « C'est du poireau. Tu détestes le poireau. Mange. » Je n'ai fait que pleurer dans le bol. Sam, tu es un homme chanceux, et tu ne gagneras plus jamais une dispute. Levez vos verres, s'il vous plaît. À Lucy !"),
      }),
      lecon("humour-8", "L'absurde et la satire", "Never have I seen such a duck", {
        n: [
          note("<b>L'inversion</b> : on met un mot négatif devant, et la phrase se retourne comme une question. I have never seen that → <b>Never have I seen</b> that. <b>Rarely do we</b> laugh. <b>Not once did he</b> smile. Solennel dans un discours, très drôle pour parler d'un canard.", "Never have I seen such a rude duck.", "Jamais je n'ai vu un canard aussi grossier.",
            q("Rarely ___ such nonsense.", "have I heard | I have heard | I heard"),
            t("Not once ___ he smile.", "Pas une seule fois il n'a souri.", "did")),
          note("<b>Le décalage</b> : parler d'une bêtise avec des mots sérieux (« The Ministry of Lost Socks regrets… »), ou d'une chose grave comme d'un détail. C'est le moteur de la <b>satire</b>. Le registre choisi ne va pas avec le sujet, et le rire est dans le trou entre les deux.", "The Ministry of Lost Socks regrets to inform you…", "Le ministère des Chaussettes perdues a le regret de vous informer…",
            q("Why is « The Ministry of Lost Socks » funny?", "Serious words for a silly subject | Socks are ugly | Ministries lose things"),
            o("Pas une seule fois il ne s'est excusé.", "Not once did he apologise.", "has")),
        ],
        mots: `satire | satire | It's satire, not news. | C'est de la satire, pas de l'info.
absurd | absurde | The situation was absurd. | La situation était absurde.
surreal | surréaliste | The interview was surreal. | L'entretien était surréaliste.
parody | parodie | It's a parody of a cooking show. | C'est une parodie d'émission de cuisine.
spoof | pastiche, parodie | The film is a spy spoof. | Le film est une parodie d'espionnage.
sketch show | émission à sketchs | We grew up with that sketch show. | On a grandi avec cette émission à sketchs.
slapstick | burlesque (chutes, tartes à la crème) | Children adore slapstick. | Les enfants adorent le burlesque.
dark humour | humour noir | Nurses have a dark humour. | Les infirmières ont un humour noir.
taboo | tabou | Money is still a taboo. | L'argent est encore un tabou.
censorship | censure | Comedians fear censorship. | Les humoristes craignent la censure.
bureaucracy | bureaucratie | Bureaucracy is full of good jokes. | La bureaucratie est pleine de bonnes blagues.
form in triplicate | formulaire en trois exemplaires | Fill in the form in triplicate. | Remplissez le formulaire en trois exemplaires.
pompous | pompeux | What a pompous speech! | Quel discours pompeux !
poke fun at | se moquer gentiment de | We love to poke fun at tourists. | On adore se moquer des touristes.
penguin | pingouin, manchot | There's a penguin on the television. | Il y a un manchot sur la télévision.
duck | canard | The duck wants a refund. | Le canard veut être remboursé.
goose | oie | The goose bit the judge. | L'oie a mordu le juge.
nonsensical | absurde, sans queue ni tête | The rules are nonsensical. | Les règles n'ont ni queue ni tête.
straight face | visage sérieux | How do you keep a straight face? | Comment fais-tu pour garder ton sérieux ?
running gag | gag récurrent | The lost key is a running gag. | La clé perdue est un gag récurrent.
rarely | rarement | He rarely laughs. | Il rit rarement.
never before | jamais auparavant | Never before had I been so confused. | Jamais je n'avais été aussi perdu.`,
        d: dial("Réclamation d'un canard", 1.75, "A=emilie,B=vane", `
A | Good morning. Welcome to the Department of Complaints. | Bonjour. Bienvenue au service des réclamations.
B | I'd like to complain about a duck. | Je voudrais me plaindre d'un canard.
A | Is the duck present? | Le canard est-il présent ?
B | It's behind you. | Il est derrière vous.
A | I see. And what has the duck done? | Je vois. Et qu'a fait le canard ?
B | Not once has it apologised. | Pas une seule fois il ne s'est excusé.
A | For what, sir? | De quoi, monsieur ?
B | It knows. | Il le sait très bien.
A | Rarely have I heard a stronger case. Please fill in this form in triplicate. | J'ai rarement entendu un dossier aussi solide. Veuillez remplir ce formulaire en trois exemplaires.
B | I would, but the duck has eaten my pen. | Je veux bien, mais le canard a mangé mon stylo.`,
          `What makes this funny? | They treat a silly problem very seriously | The duck can speak | The form is short
"Not once has it apologised" is… | formal and dramatic | everyday English | a question`),
        l: lect("The Council regrets", "Dear Resident, following last Tuesday's incident, the Council wishes to remind you that geese are not employees. They do not work for us. They have never worked for us. At no point did we give the geese yellow jackets. We are looking into how they got them. Until further notice, please do not follow any instructions given by a goose, even if it seems sure of itself. In particular, do not hand over your bread. Under no circumstances should you let a goose into your car. Mr Hargreaves of Mill Lane did, and we now regret to inform you that the car is in Norway. The Council takes your safety seriously. We have set up a telephone line, which is open from nine to five. If the person who answers does not say hello, but breathes loudly and then hisses, please hang up. Not only have they learnt to use the phone, but they are also, we're told, rather good at it. Yours faithfully, The Council.", "Cher habitant, à la suite de l'incident de mardi dernier, la mairie tient à vous rappeler que les oies ne sont pas des employées. Elles ne travaillent pas pour nous. Elles n'ont jamais travaillé pour nous. À aucun moment nous n'avons donné de gilets jaunes aux oies. Nous cherchons à savoir comment elles les ont obtenus. Jusqu'à nouvel ordre, veuillez ne suivre aucune instruction donnée par une oie, même si elle a l'air sûre d'elle. En particulier, ne remettez pas votre pain. En aucun cas vous ne devez laisser une oie monter dans votre voiture. M. Hargreaves, de Mill Lane, l'a fait, et nous avons maintenant le regret de vous informer que la voiture est en Norvège. La mairie prend votre sécurité au sérieux. Nous avons mis en place une ligne téléphonique, ouverte de neuf heures à dix-sept heures. Si la personne qui répond ne dit pas bonjour, mais respire bruyamment puis siffle, veuillez raccrocher. Non seulement elles ont appris à se servir du téléphone, mais elles sont aussi, nous dit-on, plutôt douées. Veuillez agréer nos salutations distinguées, la mairie.",
          `Why is this letter comic? | It uses serious language for an absurd situation | It has spelling mistakes | It's about a real event
What happened to Mr Hargreaves? | A goose took his car | He moved to Norway | He was arrested`),
      }),
    ],
    mission: {
      titre: "Mission : ta première scène", lieu: "Les coulisses du club, vingt et une heures", role: "patronne du club",
      lignes: [
        dit("There you are! The comedian has just cancelled. He says he's 'a bit unwell'. He's in hospital. You're on in ten minutes.", "Te voilà ! L'humoriste vient d'annuler. Il dit qu'il est « un peu souffrant ». Il est à l'hôpital. Tu passes dans dix minutes."),
        choix(["That's less than ideal.", "Ha! See? You're already doing it. That's the driest thing I've heard all week.", "Ha ! Tu vois ? Tu le fais déjà. C'est la chose la plus pince-sans-rire que j'aie entendue de la semaine."],
          ["Oh, wonderful. Just what I needed.", "Sarcasm! Perfect. Keep that tone, they'll love you.", "Du sarcasme ! Parfait. Garde ce ton, ils vont t'adorer."],
          ["!This is the most terrible catastrophe of all my life!", "Smaller! The bigger the disaster, the smaller the words.", "En Angleterre, on minimise : « That's less than ideal. »"]),
        dit("Right. The crowd is a bit quiet tonight. There's a stag party, a rabbi and a duck. Don't ask. Start by laughing at yourself.", "Bien. Le public est un peu calme ce soir. Il y a un enterrement de vie de garçon, un rabbin et un canard. Ne demande pas. Commence par te moquer de toi."),
        libre("Moque-toi de toi : What I'm really bad at is…", "\\b(what i|i am (hopeless|terrible|so|clueless|bad|not)|i can not|i have never|two left feet)\\b", "What I'm really bad at is speaking in public. So, hello.", "They laughed! One of them did. It counts!", "Ils ont ri ! L'un d'eux, en tout cas. Ça compte !"),
        dit("Uh-oh. A heckler. He's shouting: « My grandmother is funnier than you! » Quick, a comeback!", "Oh oh. Un perturbateur. Il crie : « Ma grand-mère est plus drôle que toi ! » Vite, une répartie !"),
        choix(["I know. She writes my jokes.", "The room exploded! Even the grandmother is clapping. She's here!", "La salle a explosé ! Même la grand-mère applaudit. Elle est là !"],
          ["Then she must have had a lot to laugh about, with you.", "Ooooh! Below the belt, but beautiful!", "Ouuuh ! Un peu en dessous de la ceinture, mais magnifique !"],
          ["!It is not true. I am more funny.", "Never defend yourself! And it's 'funnier'.", "On ne se défend pas, on rebondit : « I know. She writes my jokes. »"]),
        libre("Commence une blague au présent : So this guy…", "\\b(walks|goes|comes|enters|sits|says|orders|asks|opens)\\b", "So this guy walks into a bar with a duck on his head.", "The duck in the front row has just stood up. You've got him!", "Le canard du premier rang vient de se lever. Tu le tiens !"),
        choix(["And the duck says: \"Can you get this man off my feet?\"", "They're in stitches! The rabbi is crying!", "Ils sont pliés de rire ! Le rabbin en pleure !"],
          ["!And then the duck, who was green and quite large, said something funny about feet.", "Oh no. The funny word goes last!", "La surprise vient toujours en dernier, et on coupe les détails."]),
        libre("Fais une sortie solennelle avec Never have I… / Rarely have I…", "\\b(never|rarely|not once|seldom)( before)? (have|had|did|do|has) (i|we|you|a|he|she)\\b", "Never have I met such a lovely crowd.", "Never have I been so proud! They want an encore!", "Jamais je n'ai été aussi fière ! Ils veulent un rappel !"),
        dit("Listen to that! So, how do you feel? Be honest. But be English about it.", "Écoute-moi ça ! Alors, comment tu te sens ? Sois honnête. Mais à l'anglaise."),
        choix(["Not bad, I suppose.", "Ha! 'Not bad'. You've just had the night of your life. You're one of us now. Next stop: the accents. Kira's bus is leaving!", "Ha ! « Pas mal ». Tu viens de vivre la soirée de ta vie. Tu es des nôtres. Prochain arrêt : les accents. Le bus de Kira s'en va !"],
          ["I've had worse evenings.", "Beautifully understated! You're one of us now. Next stop: the accents. Kira's bus is leaving!", "Quelle litote ! Tu es des nôtres. Prochain arrêt : les accents. Le bus de Kira s'en va !"],
          ["!I am the best comedian of the world!", "Very American! Try it again, smaller.", "À l'anglaise : « Not bad, I suppose. »"]),
      ],
    },
  });
})();
