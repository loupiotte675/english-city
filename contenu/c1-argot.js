// Vague 6, Studio City (C1), quartier 3 : la rue de l'argot. Méghane y connaît tout le monde.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre } = window.EC, redac = (...x) => ({ ...window.EC.redac(...x), familier: true }); // ici, « gonna » n'est pas une faute
  (window.QUARTIERS_C1 ||= []).push({
    id: "argot", nom: "La Rue de l'argot", situation: "Argot et langage familier", niveau: "C1",
    guide: "meghane", dessin: "argot", couleur: "#e2557a",
    bonjour: ["Yo! Forget what your teacher said. Just for eight lessons.", "Salut toi ! Ici, on parle comme dans les séries, les textos et les cours d'école. Tu vas tout comprendre. Et surtout, tu sauras quand NE PAS le dire. Le vrai niveau, c'est de savoir changer de veste."],
    lecons: [
      lecon("argot-1", "Réagir comme un vrai", "No way!", {
        n: [
          note("Les réactions courtes tiennent une conversation : <b>No way!</b> (pas possible), <b>For real?</b> (sérieux ?), <b>Fair enough</b> (ok, ça se défend), <b>Same</b> (pareil), <b>I'm in</b> (je suis partant), <b>Whatever</b> (si tu le dis, avec un soupir). Attention à <b>whatever</b> : c'est souvent vexant.", "Pizza tonight? I'm in!", "Pizza ce soir ? Je suis partant !",
            q("« Whatever. » with a sigh means…", "I don't care, and I'm annoyed | anything you like, with pleasure | what did you say?"),
            q("— I'm so tired. — Same. The second person is…", "tired too | bored | surprised")),
          note("L'argot adore <b>so</b> et <b>such a</b> partout : « That's <b>so</b> you » (c'est tellement toi), « I'm <b>so not</b> going » (hors de question que j'y aille), « That was <b>such a</b> vibe ». So devant un nom ou une négation, c'est incorrect à l'école, parfait dans la rue.", "I'm so not getting up at five.", "Hors de question que je me lève à cinq heures.",
            q("« That's so last year » means…", "it's out of fashion | it was a good year | it happened in winter"),
            t("I'm ___ not doing that!", "Hors de question que je fasse ça !", "so")),
        ],
        mots: `for real | sérieux, pour de vrai | Are you leaving for real? | Tu pars pour de vrai ?
legit | authentique, vraiment | Is this website legit? | Ce site est sérieux ?
dope | génial (US) | Your jacket is dope. | Ta veste est géniale.
lame | nul, pourri | What a lame excuse! | Quelle excuse pourrie !
vibe | ambiance, énergie | I like the vibe in here. | J'aime bien l'ambiance ici.
sketchy | louche (US) | This street is a bit sketchy. | Cette rue est un peu louche.
bummer | la poisse, dommage | You missed it? Bummer! | Tu l'as raté ? La poisse !
no-brainer | évidence, choix facile | Free pizza? It's a no-brainer. | Pizza gratuite ? Ça ne se discute pas.
chill | se détendre, tranquille | We're going to chill at home. | On va se détendre à la maison.
hyped | surexcité | I'm so hyped for the concert. | Je suis surexcité pour le concert.
pumped | gonflé à bloc | The team is pumped. | L'équipe est gonflée à bloc.
nailed it | gérer à fond (passé) | First try! You nailed it! | Du premier coup ! Tu as géré !
epic fail | échec monumental | My soufflé was an epic fail. | Mon soufflé a été un échec monumental.
oops | oups | Oops, wrong number. | Oups, mauvais numéro.
yikes | aïe, la vache | Yikes, that must have hurt! | Aïe, ça a dû faire mal !
duh | ben oui, évidemment | Is fire hot? Duh! | Le feu, c'est chaud ? Ben oui !
meh | bof | The food was meh. | La bouffe était bof.
hell yeah | carrément (familier) | Ready to go? Hell yeah! | Prêt à partir ? Carrément !
my jam | mon truc, ma chanson | Turn it up, this is my jam! | Monte le son, c'est ma chanson !
i'm down | je suis partant (US) | Karaoke? I'm down. | Karaoké ? Je suis partant.
mind-blowing | hallucinant | The ending is mind-blowing. | La fin est hallucinante.
piece of cake | un jeu d'enfant | The exam was a piece of cake. | L'examen était un jeu d'enfant.
you bet | et comment, tu parles que oui | Hungry? You bet! | Tu as faim ? Et comment !`,
        d: dial("Le dernier ticket", 1.85, "A=meghane,B=dex", `
A | Guess who's got two tickets for tonight. | Devine qui a deux places pour ce soir.
B | No way! | Pas possible !
A | Front row. | Premier rang.
B | Shut up! For real? | Arrête ! Sérieux ?
A | For real. You in? | Sérieux. T'en es ?
B | Hell yeah, I'm in! Wait. Tonight tonight? | Carrément que j'en suis ! Attends. Ce soir ce soir ?
A | Yeah. Why? | Ouais. Pourquoi ?
B | It's my mum's birthday. | C'est l'anniversaire de ma mère.
A | Bummer. | La poisse.
B | …Does she like heavy metal? | …Elle aime le heavy metal, tu crois ?`,
          `"Shut up!" here means… | I can't believe it! | Be quiet! | Go away!
What is Dex thinking at the end? | He could take his mum | He'll sell the ticket | He'll stay home`),
        l: lect("The life of a cool word", "Slang gets old faster than milk. In the 1920s, something wonderful was 'the bee's knees'. In the sixties it was 'groovy', in the eighties it was 'rad', and in the nineties, everything on earth was 'wicked'. Say any of those today, and a teenager will look at you as if you'd arrived on a horse. The pattern is always the same. A small group invents a word so that outsiders won't understand. The word spreads, because it's fun. Then an advert uses it, to sell yoghurt. Then a teacher says it, trying to be friendly. At that moment, silently, the word dies. Only one of them seems to be immortal. 'Cool' has been cool since the jazz clubs of the thirties, and nobody really knows why. Perhaps it's because it never tried too hard. So here's a safe rule for learners: understand all of them, use very few, and if in doubt, stay cool.", "L'argot vieillit plus vite que le lait. Dans les années vingt, une chose merveilleuse était « the bee's knees », les genoux de l'abeille. Dans les années soixante, c'était « groovy », dans les années quatre-vingt, « rad », et dans les années quatre-vingt-dix, tout sur terre était « wicked ». Dites l'un d'eux aujourd'hui, et un ado vous regardera comme si vous étiez arrivé à cheval. Le schéma est toujours le même. Un petit groupe invente un mot pour que les autres ne comprennent pas. Le mot se répand, parce qu'il est amusant. Puis une pub s'en sert pour vendre du yaourt. Puis un prof le dit, pour être sympa. À ce moment-là, en silence, le mot meurt. Un seul semble immortel. « Cool » est cool depuis les clubs de jazz des années trente, et personne ne sait vraiment pourquoi. C'est peut-être parce qu'il n'en a jamais fait trop. Voici donc une règle sûre pour les apprenants : comprends-les tous, utilises-en très peu, et dans le doute, reste cool.",
          `When does a slang word die? | When teachers and adverts use it | When it's written | When it's translated
What advice does the text give? | Understand much, use little | Use lots of slang | Avoid young people`),
      }),
      lecon("argot-2", "Les potes et les embrouilles", "She totally ghosted me", {
        n: [
          note("<b>Like</b> à tout faire : pour hésiter (« it was, <b>like</b>, huge »), et surtout pour <b>raconter ce qu'on a dit</b> : « <b>I was like</b>, 'What?', and <b>she was like</b>, 'Yeah!' » = j'ai fait « Quoi ? », et elle a fait « Ouais ! ». Dans une série, tu l'entendras toutes les dix secondes.", "He was like, \"Are you serious?\"", "Il a fait : « T'es sérieux ? »",
            q("« And I was like, \"No thanks.\" » means…", "I said/thought \"No thanks\" | I looked like someone | I like it"),
            t("She was ___, \"Whatever!\"", "Elle a fait : « Si tu le dis ! »", "like")),
          note("L'argot transforme les noms en verbes : <b>to ghost</b> someone (disparaître sans répondre), <b>to text</b>, <b>to friend</b>, <b>to google</b>, <b>to adult</b> (faire des trucs d'adulte). « I can't <b>adult</b> today » = aujourd'hui, les impôts, ce sera sans moi.", "I can't adult today.", "Aujourd'hui, je n'ai pas la force d'être un adulte.",
            q("« He ghosted me » means…", "he stopped answering completely | he scared me | he died"),
            q("Which one is a noun used as a verb?", "Just google it. | Just look it up. | Just read it.")),
        ],
        mots: `ghost someone | ne plus donner de nouvelles à quelqu'un | It's rude to ghost someone. | C'est malpoli de disparaître sans répondre.
bestie | meilleur ami, meilleure amie | She's been my bestie since school. | C'est ma meilleure amie depuis l'école.
bro | frérot, mec | What's going on, bro? | Qu'est-ce qui se passe, frérot ?
squad | bande de potes | The whole squad is coming. | Toute la bande vient.
buddy-buddy | copain comme cochon | They're all buddy-buddy now. | Ils sont copains comme cochons, maintenant.
diss | clasher, critiquer | Why did you diss her cooking? | Pourquoi tu as critiqué sa cuisine ?
snitch | balance, moucharder | Nobody likes a snitch. | Personne n'aime les balances.
rat out | balancer, dénoncer | He didn't rat out his friends. | Il n'a pas balancé ses amis.
bail on | planter, laisser tomber (quelqu'un) | Don't bail on me again! | Ne me plante pas encore !
flake | lâcheur (toujours annulé) | She's nice, but she's a flake. | Elle est sympa, mais c'est une lâcheuse.
hit me up | fais-moi signe | Hit me up when you're in town. | Fais-moi signe quand tu es dans le coin.
spill the tea | balancer les ragots | Come on, spill the tea! | Allez, balance les ragots !
two-faced | hypocrite, faux jeton | He's so two-faced. | Il est tellement hypocrite.
have your back | te soutenir, assurer tes arrières | Don't worry, I have your back. | T'inquiète, je te soutiens.
third wheel | cinquième roue du carrosse | I felt like a third wheel. | Je me sentais de trop.
awkward | gênant, mal à l'aise | Well, this is awkward. | Bon, là, c'est gênant.
clingy | collant (personne) | Her ex was too clingy. | Son ex était trop collant.
toxic | toxique | It's a toxic friendship. | C'est une amitié toxique.
tight | proches, serrés | We used to be really tight. | On était vraiment proches, avant.
shady | louche, pas net | What he did was shady. | Ce qu'il a fait n'était pas net.
squash it | enterrer la hache de guerre | Let's just squash it, OK? | On oublie tout, d'accord ?
no hard feelings | sans rancune | You won. No hard feelings. | Tu as gagné. Sans rancune.`,
        d: dial("Le texto resté sans réponse", 1.85, "A=bella,B=meghane", `
A | So I text him, right? And nothing. Three days! | Donc je lui écris, tu vois ? Et rien. Trois jours !
B | He ghosted you? | Il t'a ghostée ?
A | Totally. So I see him at the gym, and he's like, "Oh hey!" | Complètement. Et là je le croise à la salle, et il me fait : « Oh, salut ! »
B | No way. And what were you like? | Pas possible. Et toi, t'as fait quoi ?
A | I was like, "Do I know you?" | J'ai fait : « On se connaît ? »
B | Savage! I love it. | La violence ! J'adore.
A | And then he shows me his phone. | Et là il me montre son téléphone.
B | And? | Et ?
A | I'd been texting my dentist, Meg. For three days. | J'écrivais à mon dentiste, Meg. Depuis trois jours.
B | …Did the dentist answer, at least? | …Il a répondu, au moins, le dentiste ?`,
          `Why didn't the man answer? | Bella wrote to the wrong person | He was angry | His phone was broken
"He's like" means… | he says | he looks like | he likes`),
        r: redac("Tell your bestie", 110, "Write a voice-message-style story to your best friend. Something crazy happened today. Use the spoken style: so, like, I was like…, a short reaction, and a question at the end. Informal English is expected!", [
          ["Start informally", "\\b(hey|omg|oh my god|so|guess what|you will never|yo|listen|okay|ok)\\b", "OK, you'll never guess what happened."],
          ["Report speech with « like »", "\\b(i|he|she|they) (was|is|am|were|are) like\\b|\\bi am like\\b", "And I was like, 'What?'"],
          ["Two slang or informal words", "\\b(no way|for real|awkward|totally|literally|super|crazy|weird|dude|bro|gonna|wanna|kinda|chill|awesome|lame|sketchy|vibe|seriously|insane|freaked out|stuff|guy|guys)\\b.*\\b(no way|for real|awkward|totally|literally|super|crazy|weird|dude|bro|gonna|wanna|kinda|chill|awesome|lame|sketchy|vibe|seriously|insane|freaked out|stuff|guy|guys)\\b", "It was super awkward."],
          ["End by asking something", "\\b(what (do|would|should|are|did)|do you|are you|can you|call me|should i|right)\\b", "What would you do?"],
        ], "OK, so you will never guess what just happened. I'm at the supermarket, right, just buying milk, and this guy comes up to me and he's like, 'Is that you?' And I was like, 'Er, yes, it's me.' So he gives me this massive hug. In the middle of the cheese! And I'm thinking, who is this? He starts asking about my mum, and my job, and it's getting super awkward, because I literally have no idea what his name is. So I say, 'You haven't changed at all!' And he looks at me and he goes, 'We met this morning. I'm your new boss.' I nearly died. Seriously, I just stood there with my milk. Anyway, he laughed, so I think I still have a job. What would you have done? Call me!", "OK, alors tu ne devineras jamais ce qui vient de se passer. Je suis au supermarché, tu vois, juste pour acheter du lait, et là un type vient vers moi et me fait : « C'est toi ? » Et moi je fais : « Euh, oui, c'est moi. » Alors il me fait un énorme câlin. En plein milieu des fromages ! Et moi je me dis : c'est qui, ça ? Il commence à me demander des nouvelles de ma mère, de mon boulot, et ça devient super gênant, parce que je n'ai littéralement aucune idée de comment il s'appelle. Alors je dis : « Tu n'as pas changé du tout ! » Et il me regarde et il me fait : « On s'est rencontrés ce matin. Je suis ton nouveau chef. » J'ai failli mourir. Sérieux, je suis resté planté là avec mon lait. Bref, il a ri, donc je crois que j'ai encore un boulot. T'aurais fait quoi, toi ? Appelle-moi !"),
      }),
      lecon("argot-3", "La thune", "I'm broke till Friday", {
        n: [
          note("L'argent a mille noms. <b>Cash, dough, bread</b> : du fric. <b>Broke</b> : fauché. <b>Loaded</b> : plein aux as. <b>A grand</b> : mille (dollars ou livres), toujours au singulier : « five <b>grand</b> ». <b>It's on me</b> : c'est moi qui invite.", "Dinner's on me tonight.", "Ce soir, c'est moi qui invite.",
            q("« It cost me ten grand » =", "ten thousand | ten | a hundred"),
            q("« Drinks are on me! » means…", "I'm paying | I'm wet | I'm drinking alone")),
          note("<b>Get</b> remplace <b>be</b> au passif quand il arrive quelque chose, souvent en mal : I <b>got robbed</b> (je me suis fait voler), he <b>got fired</b>, we <b>got ripped off</b> (on s'est fait arnaquer). Plus vivant que « I was robbed ».", "I got ripped off at the market.", "Je me suis fait arnaquer au marché.",
            t("He ___ arrested last night.", "Il s'est fait arrêter hier soir.", "got", "was"),
            q("« We got ripped off » means…", "we paid far too much | we won money | we tore our clothes")),
        ],
        mots: `payday | jour de paie | Payday can't come soon enough. | Vivement le jour de paie.
loaded | plein aux as | Her parents are loaded. | Ses parents sont pleins aux as.
grand total | total général | The grand total is six pounds. | Le total général est de six livres.
rip-off | arnaque | Four pounds for water? What a rip-off! | Quatre livres pour de l'eau ? Quelle arnaque !
splash out | faire une folie (argent) | Let's splash out on a good hotel. | Faisons une folie : un bon hôtel.
skint | fauché (UK) | Can't come, I'm skint. | Je ne peux pas venir, je suis fauché.
penny-pincher | radin, grippe-sou | My uncle is a penny-pincher. | Mon oncle est un radin.
cheapskate | radin | Don't be such a cheapskate! | Ne sois pas si radin !
stingy | pingre | He's stingy with compliments. | Il est avare de compliments.
freebie | cadeau gratuit | I only came for the freebie. | Je ne suis venu que pour le cadeau gratuit.
chip in | participer (mettre au pot) | We can all chip in five pounds. | On peut tous mettre cinq livres.
go halves | faire moitié-moitié | Shall we go halves? | On fait moitié-moitié ?
scrape by | s'en sortir tout juste | We scrape by on one salary. | On s'en sort tout juste avec un seul salaire.
make ends meet | joindre les deux bouts | It's hard to make ends meet. | C'est dur de joindre les deux bouts.
rolling in it | rouler sur l'or | She must be rolling in it. | Elle doit rouler sur l'or.
side hustle | petit boulot en plus | Baking is her side hustle. | La pâtisserie, c'est son petit boulot en plus.
con artist | escroc | The prince was a con artist. | Le prince était un escroc.
gamble | parier, jouer (de l'argent) | I never gamble. | Je ne joue jamais d'argent.
jackpot | gros lot | My cousin hit the jackpot. | Ma cousine a touché le gros lot.
peanuts | des clopinettes | They pay me peanuts. | Ils me paient des clopinettes.
pricey | cher, salé | It's a bit pricey for a sandwich. | C'est un peu cher pour un sandwich.
bling | bijoux tape-à-l'œil | He wears too much bling. | Il porte trop de bijoux tape-à-l'œil.`,
        d: dial("Partager l'addition", 1.9, "A=meghane,B=dex,C=bella", `
A | OK, who had the lobster? | Bon, qui a pris le homard ?
B | Not me. I'm broke, I had a glass of water. | Pas moi. Je suis fauché, j'ai pris un verre d'eau.
C | You ate half my fries, Dex. | Tu as mangé la moitié de mes frites, Dex.
B | I was tasting them for you. | Je les goûtais pour toi.
A | It's ninety each. | Ça fait quatre-vingt-dix chacun.
B | Ninety? What a rip-off! | Quatre-vingt-dix ? Quelle arnaque !
C | Don't be a cheapskate. We'll go halves on yours. | Ne sois pas radin. On partage ta part en deux.
B | Really? You guys are the best. | C'est vrai ? Vous êtes les meilleures.
A | Dex, what's that shiny thing on your wrist? | Dex, c'est quoi, ce truc brillant à ton poignet ?
B | This? It was a steal. Two grand. | Ça ? C'était donné. Deux mille.`,
          `Why is Dex's last line funny? | He's not broke at all | He stole the watch | He's selling it
"It was a steal" here means… | it was cheap for what it is | he's a thief | it's fake`),
        l: lect("How to spot a scam", "The message arrives on a Friday at 4.55 p.m., because by then you're tired. It's from your boss. He's in a meeting, he can't talk, and he needs you to buy some gift cards. Quickly. Please keep it between us. You think: that's odd. And then you think: but it's the boss. That tiny space between the two thoughts is where the con artist lives. Every scam, from the oldest to the newest, is built with the same three bricks: urgency, authority and secrecy. Hurry up; I'm important; don't tell anyone. Take away one brick, and the whole thing falls down. So walk to the office next door, and ask. Call the number you already have, not the one in the message. And if you do get caught, tell people. Con artists count on your shame far more than on your stupidity. The cleverest woman I know once sent eight hundred pounds to a dog that didn't exist. She still has the photo. She says it was a lovely dog.", "Le message arrive un vendredi à 16 h 55, parce qu'à cette heure-là, tu es fatigué. C'est ton chef. Il est en réunion, il ne peut pas parler, et il a besoin que tu achètes des cartes cadeaux. Vite. Que ça reste entre nous, s'il te plaît. Tu te dis : c'est bizarre. Et puis tu te dis : mais c'est le chef. Ce minuscule espace entre les deux pensées, c'est là que vit l'escroc. Toutes les arnaques, de la plus vieille à la plus récente, sont construites avec les trois mêmes briques : l'urgence, l'autorité et le secret. Dépêche-toi ; je suis important ; ne le dis à personne. Enlève une brique, et tout s'écroule. Alors va dans le bureau d'à côté, et demande. Appelle le numéro que tu as déjà, pas celui du message. Et si tu te fais avoir quand même, dis-le. Les escrocs comptent bien plus sur ta honte que sur ta bêtise. La femme la plus intelligente que je connaisse a envoyé un jour huit cents livres à un chien qui n'existait pas. Elle a encore la photo. Elle dit que c'était un très beau chien.",
          `What are the three bricks of a scam? | Urgency, authority, secrecy | Money, love, fear | Emails, calls, cards
Why does the author mention the clever woman? | Anyone can be fooled | She's stupid | She sells dogs`),
      }),
      lecon("argot-4", "Faire la fête", "Last night was wild", {
        n: [
          note("Les <b>verbes à particule</b> de la nuit : <b>pre-game</b> (l'apéro avant), <b>show up</b> (débarquer), <b>throw up</b> (vomir), <b>pass out</b> (tomber dans les pommes, ou s'écrouler de sommeil), <b>crash</b> at someone's place (dormir chez quelqu'un), <b>sober up</b> (dessoûler).", "Can I crash at your place tonight?", "Je peux dormir chez toi ce soir ?",
            q("« He passed out on the sofa » means…", "he fell asleep / unconscious | he walked past | he left the exam"),
            q("« Can I crash at yours? » =", "Can I sleep at your place? | Can I break your car? | Can I park here?")),
          note("Le <b>flou volontaire</b> : <b>stuff, things, or something, and all that, -ish, or whatever</b>. « Come at <b>eightish</b> » (vers huit heures). « Bring crisps <b>or something</b>. » « It's sort of green<b>ish</b>. » Être précis entre amis, ça fait gendarme !", "Come over at eightish and bring crisps or something.", "Passe vers huit heures et apporte des chips ou un truc du genre.",
            q("« Tennish » is…", "around ten | a sport | exactly ten"),
            t("Bring some drinks or ___.", "Apporte à boire ou un truc du genre.", "something", "whatever")),
        ],
        mots: `pass out | s'écrouler, s'évanouir | Don't pass out on my sofa! | Ne t'écroule pas sur mon canapé !
throw up | vomir | I think I'm going to throw up. | Je crois que je vais vomir.
hungover | qui a la gueule de bois | Everyone was hungover on Sunday. | Tout le monde avait la gueule de bois dimanche.
sober | sobre | Somebody has to stay sober. | Il faut bien que quelqu'un reste sobre.
wasted | complètement bourré | He was wasted by nine o'clock. | À neuf heures, il était complètement bourré.
booze | alcool (familier) | There's no booze in the house. | Il n'y a pas d'alcool à la maison.
shot | petit verre d'alcool fort | One last shot, then home! | Un dernier petit verre, et au lit !
party animal | fêtard | Grandma is a party animal. | Mamie est une fêtarde.
bash | grosse fête | They're throwing a bash on Saturday. | Ils organisent une grosse fête samedi.
crash a party | s'incruster à une fête | We tried to crash a party. | On a essayé de s'incruster à une fête.
bouncer | videur | The bouncer didn't let us in. | Le videur ne nous a pas laissés entrer.
packed | plein à craquer | The club was packed. | La boîte était pleine à craquer.
dance floor | piste de danse | Get on the dance floor! | Va sur la piste de danse !
wallflower | qui fait tapisserie | I'm more of a wallflower. | Moi, je suis plutôt du genre à faire tapisserie.
buzzkill | rabat-joie | Don't be a buzzkill! | Ne sois pas rabat-joie !
all-nighter | nuit blanche | I pulled an all-nighter. | J'ai fait une nuit blanche.
munchies | fringale | I always get the munchies at two. | J'ai toujours la fringale à deux heures.
leftover pizza | reste de pizza | Leftover pizza is breakfast. | Un reste de pizza, c'est un petit-déjeuner.
blackout | trou noir ; panne de courant | I had a total blackout. | J'ai eu un trou noir total.
karaoke | karaoké | He ruins every karaoke night. | Il gâche toutes les soirées karaoké.
designated driver | capitaine de soirée | I'm the designated driver tonight. | Ce soir, c'est moi qui conduis.
fashionably late | en retard juste ce qu'il faut | We arrived fashionably late. | On est arrivés en retard, juste ce qu'il faut.
stay in | rester à la maison | I'd rather stay in and read. | Je préfère rester à la maison et lire.`,
        d: dial("Le lendemain matin", 1.9, "A=dex,B=meghane", `
A | Meg? Where am I? | Meg ? Je suis où ?
B | On my kitchen floor. Morning, sunshine. | Sur le sol de ma cuisine. Bonjour, rayon de soleil.
A | What time is it? | Il est quelle heure ?
B | Elevenish. | Vers les onze heures.
A | My head's killing me. Did I do anything stupid? | J'ai un mal de crâne. J'ai fait un truc idiot ?
B | Define stupid. | Définis « idiot ».
A | Oh no. Did I sing? | Oh non. J'ai chanté ?
B | For two hours. You got banned from the karaoke. | Pendant deux heures. Tu t'es fait interdire de karaoké.
A | Is that why there's a traffic cone in the sink? | C'est pour ça qu'il y a un cône de chantier dans l'évier ?
B | No. That's your new girlfriend. You introduced us. | Non. Ça, c'est ta nouvelle copine. Tu nous as présentés.`,
          `Who is "your new girlfriend"? | The traffic cone | A singer | Méghane
"You got banned" means… | he isn't allowed back | he won a prize | he got married`),
        l: lect("In praise of staying in", "I've been invited to a party that starts at eleven. Not eleven in the morning, which would be reasonable, but eleven at night, when all my organs have closed for the day. At twenty, I would have pre-gamed, partied, lost a shoe, eaten something from a van and gone straight to work. At thirty-nine, I need two days' notice and a chair with a back. There's a word for what I feel now. Not FOMO, the fear of missing out, but JOMO: the joy of missing out. It's the warm, slightly evil pleasure of hearing the rain, looking at your phone, and thinking of all the people who are queueing in it. 'You used to be fun,' said my friend. I still am. I'm just fun until ten. And if you'd seen me on the sofa last night, in odd socks, singing to a pie, you'd have to admit that it was the best party in town. The bouncer was a cat. He let me in immediately.", "Je suis invitée à une fête qui commence à onze heures. Pas onze heures du matin, ce qui serait raisonnable, mais onze heures du soir, quand tous mes organes ont fermé pour la journée. À vingt ans, j'aurais fait l'apéro, la fête, perdu une chaussure, mangé un truc acheté à une camionnette, et je serais allée directement au travail. À trente-neuf ans, il me faut deux jours de préavis et une chaise avec un dossier. Il y a un mot pour ce que je ressens maintenant. Pas « FOMO », la peur de rater quelque chose, mais « JOMO » : la joie de le rater. C'est le plaisir tiède et un peu méchant d'entendre la pluie, de regarder son téléphone, et de penser à tous ceux qui font la queue dessous. « Tu étais marrante, avant », m'a dit mon amie. Je le suis toujours. Je suis juste marrante jusqu'à dix heures. Et si vous m'aviez vue sur le canapé hier soir, en chaussettes dépareillées, en train de chanter à une tourte, vous seriez obligés d'admettre que c'était la meilleure fête de la ville. Le videur était un chat. Il m'a laissée entrer tout de suite.",
          `What is JOMO? | The joy of missing out | A nightclub | The fear of parties
The tone of the text is… | funny and self-mocking | angry | sad`),
      }),
      lecon("argot-5", "Les textos et internet", "brb, gtg, lol", {
        n: [
          note("Les abréviations : <b>brb</b> (be right back), <b>gtg</b> (got to go), <b>idk</b> (I don't know), <b>tbh</b> (to be honest), <b>imo</b> (in my opinion), <b>nvm</b> (never mind), <b>omw</b> (on my way), <b>ttyl</b> (talk to you later), <b>smh</b> (shaking my head : je suis consterné).", "omw, brb!", "J'arrive, je reviens tout de suite !",
            q("« idk tbh » =", "I don't know, to be honest | I do know, to be home | it doesn't kill the bear"),
            q("« nvm » =", "never mind | next very morning | no, very much")),
          note("La <b>ponctuation</b> parle. « OK » : normal. « ok. » avec un point : fâché ! « K » : très fâché. Les majuscules, c'est crier. Et <b>lol</b> ne veut presque plus dire rire : il adoucit (« I'm so late lol »). À la fin d'un texto anglais, un point fait froid dans le dos.", "Fine. Do what you want.", "Très bien. Fais ce que tu veux. (= surtout pas !)",
            q("Your friend answers « Fine. » with a full stop. She is…", "annoyed | happy | in a hurry to party"),
            q("WRITING LIKE THIS is…", "shouting | whispering | being polite")),
        ],
        mots: `brb | je reviens (be right back) | Phone's ringing, brb! | Le téléphone sonne, je reviens !
tbh | franchement (to be honest) | It wasn't great tbh. | C'était pas génial, pour être honnête.
idk | je sais pas (I don't know) | Who's coming? Idk. | Qui vient ? Je sais pas.
nvm | laisse tomber (never mind) | Nvm, I found it. | Laisse tomber, j'ai trouvé.
fomo | peur de rater quelque chose | I only went because of fomo. | J'y suis allé seulement par peur de rater quelque chose.
emoji | émoji | He answered with one emoji. | Il a répondu avec un seul émoji.
autocorrect | correcteur automatique | Autocorrect hates me. | Le correcteur automatique me déteste.
group chat | discussion de groupe | I muted the group chat. | J'ai mis la discussion de groupe en silencieux.
left on read | laissé en « vu » | She left me on read! I was left on read. | Elle m'a mis un « vu » ! On m'a laissé en « vu ».
selfie | selfie | One more selfie! | Encore un selfie !
hashtag | hashtag, mot-dièse | Nobody uses that hashtag. | Personne n'utilise ce hashtag.
troll | troll (provocateur du web) | Don't feed the troll. | Ne nourris pas le troll.
clickbait | piège à clics | The title is pure clickbait. | Le titre est un pur piège à clics.
influencer | influenceur | Her dog is an influencer. | Son chien est influenceur.
lurk | lire sans participer, rôder | I never post, I just lurk. | Je ne publie jamais, je ne fais que lire.
doomscrolling | défilement infini de mauvaises nouvelles | Stop doomscrolling and go to bed. | Arrête de faire défiler les mauvaises nouvelles et va au lit.
rabbit hole | engrenage (d'une vidéo à l'autre) | I fell down a rabbit hole about bees. | Je suis tombé dans un trou sans fond de vidéos d'abeilles.
swipe | balayer (l'écran) | Swipe left to delete. | Balaie vers la gauche pour supprimer.
slide into | se glisser dans (les messages privés) | He tried to slide into her messages. | Il a essayé de se glisser dans ses messages.
caption | légende (d'une photo) | I need a funny caption. | Il me faut une légende drôle.
oversharing | trop en dire sur sa vie | That was oversharing, Dad. | Là, tu en as trop dit, papa.`,
        d: dial("Maman découvre les textos", 1.9, "A=meghane,B=hank", `
A | My mum texted me last night. "Your aunt died lol." | Ma mère m'a écrit hier soir. « Ta tante est morte lol. »
B | What? That's cold! | Quoi ? C'est glacial !
A | She thought that lol meant "lots of love". | Elle croyait que lol voulait dire « plein d'amour ».
B | Oh no. | Oh non.
A | So I called her. I said, "Mum, it means laughing out loud." | Alors je l'ai appelée. J'ai dit : « Maman, ça veut dire "mort de rire". »
B | And? | Et ?
A | Silence. Then she goes, "I've sent it to the priest." | Silence. Puis elle me fait : « Je l'ai envoyé au prêtre. »
B | I shouldn't laugh. | Je ne devrais pas rire.
A | He answered, Hank. | Il a répondu, Hank.
B | What did he say? | Qu'est-ce qu'il a dit ?
A | "RIP lol." | « Repose en paix lol. »`,
          `What did the mother think "lol" meant? | Lots of love | Laughing out loud | Lord of Life
Why is the priest's answer funny? | He makes the same mistake | He's angry | He's laughing at her`),
        r: redac("From text to email", 100, "Your friend sent this text: « hey boss cant come tmrw, sick, soz lol, ttyl ». Turn it into a proper email to a manager: greeting, reason, apology, solution for the work, polite ending. Aucune abréviation !", [
          ["A proper greeting", "\\b(dear|hello|good (morning|evening|afternoon))\\b", "Dear Ms Harper,"],
          ["The reason", "\\b(ill|unwell|sick|fever|flu|cold|doctor|stomach)\\b", "I'm afraid I'm unwell."],
          ["An apology", "\\b(sorry|apologise|apologies|inconvenience|afraid)\\b", "I apologise for the short notice."],
          ["A solution", "\\b(will|can|could|has agreed|happy to|available|colleague|catch up|finish)\\b", "Hannah has agreed to take my calls."],
          ["A polite ending", "\\b(regards|sincerely|best wishes|thank you)\\b", "Kind regards,"],
        ], "Dear Ms Harper, I'm afraid I won't be able to come in tomorrow. I've been unwell since this afternoon, and I have a fever, so I'd rather not share it with the whole office. I'm sorry for the short notice, and for any inconvenience this may cause. The report that you asked for is almost ready, and it's saved in the shared folder. Hannah has kindly agreed to take my calls, and she knows about the meeting with the supplier at ten. I'm seeing the doctor first thing in the morning, and I will let you know as soon as I have more information. If anything is urgent, I can still answer emails from my bed. Thank you for your understanding. Kind regards, Alex", "Chère Mme Harper, je crains de ne pas pouvoir venir demain. Je ne me sens pas bien depuis cet après-midi et j'ai de la fièvre, donc je préfère ne pas en faire profiter tout le bureau. Je suis désolé de vous prévenir si tard, et pour la gêne occasionnée. Le rapport que vous avez demandé est presque prêt, il est enregistré dans le dossier partagé. Hannah a gentiment accepté de prendre mes appels, et elle est au courant de la réunion avec le fournisseur à dix heures. Je vois le médecin demain à la première heure, et je vous tiendrai au courant dès que j'en saurai plus. En cas d'urgence, je peux encore répondre aux mails depuis mon lit. Merci de votre compréhension. Cordialement, Alex"),
      }),
      lecon("argot-6", "S'énerver (sans se faire virer)", "I've had it up to here", {
        n: [
          note("Les gros mots, tu les <b>comprendras</b> dans les séries. Pour parler, il existe des versions douces : <b>damn → darn</b>, <b>hell → heck</b>, <b>Oh my God → Oh my gosh</b>, <b>what the f… → what the heck</b>. En anglais, un juron fait bien plus fort effet qu'en français : la version douce suffit.", "What the heck is going on here?", "Mais qu'est-ce que c'est que ce bazar ?",
            q("Which one could you say in front of your boss?", "Oh my gosh! | Damn it! | What the hell!"),
            q("« Heck » is the soft version of…", "hell | hat | help")),
          note("Le ras-le-bol en couches : <b>I'm fed up with…</b>, <b>I'm sick of + -ing</b>, <b>I've had it up to here</b> (geste au front), <b>That's the last straw</b> (la goutte d'eau). Et l'anglais insiste avec <b>always + -ing</b> : « You<b>'re always losing</b> your keys! » = tu perds TOUJOURS tes clés (et ça m'énerve).", "You're always leaving the light on!", "Tu laisses toujours la lumière allumée !",
            t("He's always ___ late! (arrive)", "Il arrive toujours en retard !", "arriving"),
            q("« That's the last straw! » means…", "I can't take any more | we have no more drinks | it's the last chance")),
        ],
        mots: `damn | zut, putain (juron léger) | Damn, I missed the bus! | Zut, j'ai raté le bus !
heck | diable (version polie de hell) | Who the heck are you? | Mais vous êtes qui, vous ?
darn | mince (version polie de damn) | Darn, it's closed. | Mince, c'est fermé.
oh my gosh | oh mon Dieu (version polie) | Oh my gosh, it's beautiful! | Oh mon Dieu, que c'est beau !
crap | merde (familier), camelote | This printer is crap. | Cette imprimante, c'est de la merde.
bloody | fichu, sacré (UK) | Where are my bloody keys? | Où sont mes fichues clés ?
pissed off | en rogne (vulgaire) | She's really pissed off. | Elle est vraiment en rogne.
sick of | en avoir marre de | I'm sick of waiting. | J'en ai marre d'attendre.
last straw | goutte d'eau (qui fait déborder) | The broken lift was the last straw. | L'ascenseur en panne, c'était la goutte d'eau.
lose it | péter un plomb | I'm about to lose it. | Je suis sur le point de péter un plomb.
flip out | péter les plombs (US) | Dad will flip out. | Papa va péter les plombs.
hissy fit | caprice, crise | The star had a hissy fit. | La star a fait sa crise.
jerk | sale type (US) | My ex was a jerk. | Mon ex était un sale type.
moron | crétin | He called me a moron. | Il m'a traité de crétin.
pain in the neck | casse-pieds | My brother is a pain in the neck. | Mon frère est un casse-pieds.
get on my nerves | me taper sur les nerfs | You're starting to get on my nerves. | Tu commences à me taper sur les nerfs.
give me a break | fiche-moi la paix, à d'autres | Give me a break, I just got home! | Fiche-moi la paix, je viens de rentrer !
knock it off | arrête ça | Knock it off, you two! | Arrêtez ça, vous deux !
mind your own business | mêle-toi de tes affaires | Mind your own business, please. | Mêle-toi de tes affaires, s'il te plaît.
vent | vider son sac | I just needed to vent. | J'avais juste besoin de vider mon sac.
rant | tirade énervée, pester | Sorry about the rant. | Désolé pour cette tirade.
simmer down | se calmer | Simmer down, everybody! | On se calme, tout le monde !
storm out | partir en claquant la porte | Don't storm out like that! | Ne pars pas en claquant la porte !
bite my tongue | me mordre la langue (me taire) | I had to bite my tongue. | J'ai dû me mordre la langue.
swear word | gros mot | Her first word was a swear word. | Son premier mot a été un gros mot.`,
        d: dial("Le voisin du dessus", 1.9, "A=bella,B=marcus", `
A | That's it. I've had it up to here! | C'est bon. J'en ai jusque-là !
B | What now? | Quoi encore ?
A | He's always moving furniture at midnight! Who does that? | Il déplace toujours ses meubles à minuit ! Qui fait ça ?
B | Maybe he's redecorating. | Il refait peut-être la déco.
A | For six months? What the heck is he building, an ark? | Depuis six mois ? Il construit quoi, bon sang, une arche ?
B | Have you talked to him? | Tu lui as parlé ?
A | I left a note. A very polite one. | J'ai laissé un mot. Très poli.
B | What did it say? | Il disait quoi ?
A | "Knock it off, you moron. Kind regards, 4B." | « Arrête ça, crétin. Cordialement, 4B. »
B | Bella. We're 4B. You wrote "4D". | Bella. On est au 4B. Tu as écrit « 4D ».`,
          `Why is there a problem at the end? | She signed with a neighbour's number | The note was too polite | The man moved away
"He's always moving furniture" shows… | annoyance | admiration | a future plan`),
        l: lect("A short history of swearing", "In the Middle Ages, nobody minded the words we now replace with stars. There were streets in English towns with names that you couldn't print in a newspaper today. What shocked people then was religion. To swear by God's bones or God's wounds was truly scandalous, so they softened it to 'zounds', which now sounds like something a cat would do. With time, God became safer and the body became dangerous. Today, the taboo has moved again: the words that really end careers are those that insult what people are. In other words, tell me what you can't say, and I'll tell you what you're afraid of. Scientists have also asked volunteers to keep one hand in ice-cold water. Those who were allowed to swear lasted almost half as long again as those who had to say 'table'. There was one condition, though. It worked much less well for the people who swore all day. So save them. You never know when you'll need one.", "Au Moyen Âge, personne n'était choqué par les mots que nous remplaçons aujourd'hui par des étoiles. Il y avait dans les villes anglaises des rues dont on ne pourrait pas imprimer le nom dans un journal actuel. Ce qui choquait les gens, c'était la religion. Jurer par les os ou les plaies de Dieu était vraiment scandaleux, alors on l'adoucissait en « zounds », qui ressemble maintenant à un bruit de chat. Avec le temps, Dieu est devenu moins risqué et le corps, dangereux. Aujourd'hui, le tabou s'est encore déplacé : les mots qui brisent vraiment les carrières sont ceux qui insultent ce que les gens sont. Autrement dit, dis-moi ce que tu ne peux pas dire, et je te dirai de quoi tu as peur. Des scientifiques ont aussi demandé à des volontaires de garder une main dans de l'eau glacée. Ceux qui avaient le droit de jurer ont tenu presque une fois et demie plus longtemps que ceux qui devaient dire « table ». À une condition, pourtant. Ça marchait beaucoup moins bien chez les gens qui juraient toute la journée. Alors gardez-les en réserve. On ne sait jamais quand on en aura besoin.",
          `What do taboo words tell us about a society? | What it fears | How rich it is | How old it is
Why should you "save" swear words? | They work better if you rarely use them | They're expensive | They're forgotten`),
      }),
      lecon("argot-7", "Drague et cœurs brisés", "They're kind of a thing", {
        n: [
          note("Les étapes, en américain : <b>talking</b> (on discute beaucoup), <b>seeing each other</b> (on se voit), <b>dating</b>, <b>exclusive</b> (rien que nous deux), <b>official</b>. Et la zone grise : a <b>situationship</b>. <b>« We're just friends »</b>, dit trop vite, n'est jamais vrai.", "Are they together or are they just talking?", "Ils sont ensemble ou ils font juste connaissance ?",
            q("« They're a thing » means…", "they're a couple | they own something | they're objects"),
            q("A « situationship » is…", "a romance with no clear name | a boat trip | a marriage")),
          note("<b>Wouldn't / would</b> dans les refus et les habitudes du passé : he <b>would</b> call me every night (il m'appelait), then he <b>wouldn't</b> answer (il refusait de répondre). <b>Won't / wouldn't</b> = refus, même pour une machine : « The car <b>won't</b> start. »", "He'd call me every night, and then he wouldn't answer.", "Il m'appelait tous les soirs, et puis il ne voulait plus répondre.",
            q("« The door won't open » =", "the door refuses to open | the door will open later | nobody has the key"),
            t("When we met, she ___ send me poems every day.", "Quand on s'est rencontrés, elle m'envoyait des poèmes tous les jours.", "would", "used to")),
        ],
        mots: `have a crush | craquer pour quelqu'un | I think you have a crush! | Je crois que tu craques !
flirt | flirter | He flirts with everyone. To flirt is his sport. | Il flirte avec tout le monde. Flirter, c'est son sport.
hit on | draguer | Did he try to hit on you? | Il a essayé de te draguer ?
pick-up line | phrase de drague | What a terrible pick-up line! | Quelle phrase de drague affreuse !
cutie | mignon, mignonne | Who's the cutie by the bar? | C'est qui, le mignon près du bar ?
blind date | rendez-vous à l'aveugle | I met him on a blind date. | Je l'ai rencontré à un rendez-vous à l'aveugle.
stood up | posé un lapin (à quelqu'un) | I got stood up again. | On m'a encore posé un lapin.
friend zone | zone « juste amis » | He's stuck in the friend zone. | Il est coincé dans la zone « juste amis ».
red flag | signal d'alarme | No books? Red flag! | Pas de livres ? Signal d'alarme !
deal-breaker | motif de rupture | Smoking is a deal-breaker for me. | Fumer, pour moi, c'est rédhibitoire.
play hard to get | se faire désirer | Don't play hard to get. | Ne te fais pas désirer.
head over heels | fou amoureux | She's head over heels for him. | Elle est folle amoureuse de lui.
lovey-dovey | tout gnangnan, en mode tourtereaux | They're so lovey-dovey! | Quels tourtereaux !
dump | larguer | Are you going to dump him? | Tu vas le larguer ?
rebound | relation pansement | I was just the rebound. | Je n'étais que la relation pansement.
on the rocks | qui bat de l'aile | Their marriage is on the rocks. | Leur mariage bat de l'aile.
baggage | passé lourd (casseroles) | Everybody has some baggage. | Tout le monde a ses casseroles.
soft spot | faible (pour quelqu'un) | I have a soft spot for redheads. | J'ai un faible pour les roux.
out of my league | trop bien pour moi | She's out of my league. | Elle est trop bien pour moi.
wingman | complice de drague | I need a wingman tonight. | Il me faut un complice ce soir.
butterflies | papillons (dans le ventre) | I still get butterflies. | J'ai encore des papillons dans le ventre.
swept off my feet | sous le charme, emporté | I was swept off my feet. | J'ai eu le coup de foudre.
plenty more fish | un de perdu, dix de retrouvés | There are plenty more fish in the sea. | Un de perdu, dix de retrouvés.`,
        d: dial("Le pire rendez-vous", 1.9, "A=meghane,B=nate", `
A | So? How was the date? | Alors ? C'était comment, ce rendez-vous ?
B | She was amazing. Way out of my league. | Elle était géniale. Bien trop bien pour moi.
A | And? Was there a spark? | Et ? Il y a eu une étincelle ?
B | There was a fire, actually. I knocked over the candle. | Il y a eu un incendie, en fait. J'ai renversé la bougie.
A | Oh, Nate. | Oh, Nate.
B | She put it out with her drink. So smooth. | Elle l'a éteint avec son verre. La classe.
A | She sounds perfect. When are you seeing her again? | Elle a l'air parfaite. Tu la revois quand ?
B | She said, "I'll call you." | Elle a dit : « Je t'appellerai. »
A | Did she ask for your number? | Elle t'a demandé ton numéro ?
B | No. Why? | Non. Pourquoi ?`,
          `Why is the ending bad news for Nate? | She can't call: she has no number | She lost her phone | She's married
"There was a spark" is a joke because… | Méghane means romance, Nate means a real fire | Nate is an electrician | they were cooking`),
        r: redac("Advice for a broken heart", 110, "A friend has just been dumped by text. Write to them: react, show empathy, tell them how it was before (would / used to), give advice, make them smile. Informal style.", [
          ["React with empathy", "\\b(sorry|poor|awful|terrible|i know how|i can not believe|what a|hug|heartbroken|hurts?)\\b", "I'm so sorry, that's awful."],
          ["The past with would / used to", "\\b(would|used to|was always|were always)\\b", "He would never remember your birthday."],
          ["Give advice", "\\b(should|do not|if i were|why do not|let us|need to|have to|try|delete|come)\\b", "You should delete his number."],
          ["Make them smile / look ahead", "\\b(fish|ice cream|pizza|dog|cat|dance|laugh|deserve|better|weekend|holiday|cake|wine|tonight|tomorrow)\\b", "You deserve better, and there's cake."],
        ], "Oh no. By text? What a coward! I'm so sorry. I know how much you liked him, and I won't say 'I told you so', although I'd like you to notice how strong I'm being. Look, it hurts now, and it's supposed to. But do you remember what it was like? He would cancel at the last minute, and then he would send you a photo of a sunset, as if the sunset had been his idea. He used to call your job 'cute'. You haven't lost a boyfriend, you've lost a weather report. So here's the plan. You should delete his number, or at least change his name to 'Do Not Answer'. Then come over tonight. I've got ice cream, a terrible film and a dog who thinks you're the best person on earth. He's right, by the way.", "Oh non. Par texto ? Quel lâche ! Je suis tellement désolée. Je sais combien tu l'aimais bien, et je ne dirai pas « je te l'avais dit », même si j'aimerais que tu remarques à quel point je suis forte. Écoute, ça fait mal maintenant, et c'est normal. Mais tu te rappelles comment c'était ? Il annulait à la dernière minute, et puis il t'envoyait une photo de coucher de soleil, comme si le coucher de soleil était son idée. Il disait que ton boulot était « mignon ». Tu n'as pas perdu un petit ami, tu as perdu un bulletin météo. Alors voilà le plan. Tu devrais effacer son numéro, ou au moins changer son nom en « Ne Pas Répondre ». Ensuite, viens ce soir. J'ai de la glace, un film nul et un chien qui pense que tu es la meilleure personne du monde. Il a raison, d'ailleurs."),
      }),
      lecon("argot-8", "Changer de registre", "From « wassup » to « Dear Sir »", {
        n: [
          note("Trois vestes pour une même idée. Familier : <b>get, kids, loads of, sort out</b>. Neutre : <b>receive, children, many, solve</b>. Soutenu : <b>obtain, offspring, numerous, resolve</b>. En général, les verbes à particule sont familiers, et les mots qui ressemblent au français sont <b>plus chics</b>.", "We need to sort it out. We must resolve the matter.", "Il faut qu'on règle ça. Nous devons résoudre l'affaire.",
            q("Which is the most formal?", "We regret to inform you… | Sorry, but… | Bad news, mate…"),
            q("« Put off » in formal English is…", "postpone | cancel | place")),
          note("Un seul mot du mauvais registre casse tout : « Dear Sir, I <b>wanna</b> complain » fait rire, et « I wish to <b>enquire</b> as to the location of the loo » aussi. Règle simple : <b>imite la personne en face</b>, et à l'écrit, monte d'un cran.", "Would you mind if I opened the window?", "Ça vous dérangerait si j'ouvrais la fenêtre ?",
            q("Your boss writes « Hi Alex, quick question ». You answer…", "Hi Sarah, sure! | Dear Madam, I am writing… | Yo Sarah!"),
            o("Pourriez-vous m'envoyer le formulaire ?", "Could you please send me the form?", "gimme")),
        ],
        mots: `register shift | changement de registre | A sudden register shift is funny. | Un changement de registre soudain, c'est drôle.
colloquial | familier (langage) | It's a colloquial expression. | C'est une expression familière.
vulgar | vulgaire | The word is vulgar. | Le mot est vulgaire.
old-fashioned | vieillot, démodé | "Splendid" sounds old-fashioned. | « Splendide » fait vieillot.
numerous | nombreux | He has numerous enemies. | Il a de nombreux ennemis.
loads of | des tas de | We've got loads of time. | On a des tas de temps.
require assistance | avoir besoin d'aide (soutenu) | Do you require assistance? | Avez-vous besoin d'assistance ?
commence | débuter (soutenu) | The ceremony will commence at noon. | La cérémonie débutera à midi.
purchase | acheter, achat (soutenu) | Thank you for your purchase. | Merci pour votre achat.
offspring | progéniture | Male lions rarely feed their offspring. | Les lions mâles nourrissent rarement leur progéniture.
enquire | se renseigner (soutenu) | I'm writing to enquire about the job. | J'écris pour me renseigner sur le poste.
endeavour | s'efforcer (soutenu) | We endeavour to answer within a day. | Nous nous efforçons de répondre sous un jour.
henceforth | dorénavant (très soutenu) | Henceforth, dogs are welcome. | Dorénavant, les chiens sont les bienvenus.
sir or madam | madame, monsieur (lettre) | Dear Sir or Madam, I am outraged. | Madame, Monsieur, je suis outré.
bring up | aborder, évoquer | Don't bring up politics. | N'aborde pas la politique.
dress up | bien s'habiller | Do we have to dress up? | Il faut bien s'habiller ?
dress down | s'habiller décontracté | We dress down on Fridays. | Le vendredi, on s'habille décontracté.
sophisticated | raffiné, sophistiqué | She has sophisticated tastes. | Elle a des goûts raffinés.
eloquent | éloquent | His silence was eloquent. | Son silence était éloquent.
appropriate | convenable, approprié | Jeans aren't appropriate here. | Le jean ne convient pas ici.
chameleon | caméléon | Be a chameleon with words. | Sois un caméléon avec les mots.`,
        d: dial("L'entretien au mauvais registre", 1.95, "A=manon,B=dex", `
A | Good morning, Mr Dexter. Do take a seat. | Bonjour, monsieur Dexter. Prenez place.
B | Sup? Nice crib. | Ça roule ? Sympa, la baraque.
A | I beg your pardon? | Je vous demande pardon ?
B | I mean… what a sophisticated office. | Je veux dire… quel bureau raffiné.
A | Thank you. What attracted you to this position? | Merci. Qu'est-ce qui vous a attiré vers ce poste ?
B | The dough. The… remuneration. | Le fric. La… rémunération.
A | I see. And how would your colleagues describe you? | Je vois. Et comment vos collègues vous décriraient-ils ?
B | They'd say I'm chill. That is to say… I remain composed in all circumstances. | Ils diraient que je suis cool. C'est-à-dire… que je garde mon sang-froid en toutes circonstances.
A | Mr Dexter, do you always translate yourself? | Monsieur Dexter, vous vous traduisez toujours vous-même ?
B | Only when I'm freaking out, ma'am. | Seulement quand je flippe, madame.
A | You're hired. We need an interpreter. | Vous êtes engagé. Il nous faut un interprète.`,
          `Why does Manon hire Dex? | He can switch between registers | He's elegant | He's cheap
"I remain composed" is the formal version of… | I'm chill | I'm freaking out | I'm loaded`),
        l: lect("The three voices", "Everybody has at least three voices, and you'd be surprised how early we learn them. Watch a six-year-old with a broken vase. To her brother: 'Shut up, it was already broken.' To her mother: 'Mummy, something a little bit sad has happened.' To her grandmother: 'Would you like me to make you some tea, Granny?' It's the same child, the same vase, and the same crime. Linguists call it register. It isn't about being fake; it's about knowing who's in the room. Learners often own only one voice, usually the one from the textbook, and they wear it everywhere, like a man in a suit on a beach. It's not wrong. It's just hot. Native speakers, on the other hand, sometimes forget that they have others: they write to a judge as they'd write to a cousin. So collect all three. And the day you can tell a joke with one, comfort a friend with another and complain to your bank with the third, don't let anyone tell you that you 'speak a foreign language'. It isn't foreign any more. It's just yours.", "Tout le monde a au moins trois voix, et vous seriez surpris de voir comme on les apprend tôt. Regardez une petite fille de six ans avec un vase cassé. À son frère : « Tais-toi, il était déjà cassé. » À sa mère : « Maman, il est arrivé quelque chose d'un petit peu triste. » À sa grand-mère : « Tu veux que je te fasse un thé, mamie ? » C'est la même enfant, le même vase et le même crime. Les linguistes appellent ça le registre. Il ne s'agit pas d'être faux, il s'agit de savoir qui est dans la pièce. Les apprenants n'ont souvent qu'une voix, en général celle du manuel, et ils la portent partout, comme un homme en costume à la plage. Ce n'est pas faux. C'est juste qu'il fait chaud. Les anglophones, eux, oublient parfois qu'ils en ont d'autres : ils écrivent à un juge comme à un cousin. Alors collectionne les trois. Et le jour où tu pourras raconter une blague avec l'une, consoler un ami avec l'autre et te plaindre à ta banque avec la troisième, ne laisse personne te dire que tu « parles une langue étrangère ». Elle n'est plus étrangère. Elle est à toi, tout simplement.",
          `What does the broken vase show? | We change our voice depending on the listener | Children lie | Vases are fragile
Why is the textbook voice like "a suit on a beach"? | It's correct but out of place | It's wrong | It's expensive`),
        r: redac("One story, two voices", 130, "You arrived two hours late to work because of something ridiculous. Write it twice: first a text to a friend (slang allowed), then an email to your boss (formal). Commence le deuxième par « Dear ».", [
          ["The informal version", "\\b(hey|dude|omg|mate|guess what|gonna|wanna|super|crazy|no way|literally|so i|stuff|totally|insane|lol|bro)\\b", "Dude, you won't believe it."],
          ["The formal greeting", "\\bdear\\b", "Dear Mr Hill,"],
          ["Formal vocabulary", "\\b(apologise|apologies|inconvenience|regret|unfortunately|due to|owing to|circumstances|assure|inform|resolved|incident|would like to|numerous|prevent|prevented)\\b", "I would like to apologise for my late arrival."],
          ["A formal ending", "\\b(sincerely|regards|faithfully)\\b", "Yours sincerely,"],
        ], "Dude. You won't believe my morning. I'm locking my bike, right, and this massive goose just walks up and sits on my bag. Like, on it. I go, 'Shoo!' and it hisses at me! I was literally stuck there for an hour, no way was I going to fight a goose. In the end some old lady gave it a biscuit and it left. I'm so dead, my boss is gonna kill me. Dear Mr Hill, I would like to apologise for my late arrival this morning. Owing to an unexpected incident involving a large bird, I was prevented from collecting my belongings for approximately an hour. The matter has now been resolved, thanks to the kindness of a passer-by. I regret any inconvenience that my absence may have caused, and I will of course stay later this evening. I can assure you that it will not happen again, provided that the goose agrees. Yours sincerely, Alex", "Mec. Tu ne vas pas croire ma matinée. Je suis en train d'attacher mon vélo, tu vois, et là une oie énorme arrive et s'assoit sur mon sac. Genre, dessus. Je fais « Ouste ! » et elle me siffle dessus ! Je suis resté littéralement coincé une heure, hors de question de me battre avec une oie. À la fin, une vieille dame lui a donné un biscuit et elle est partie. Je suis mort, mon chef va me tuer. Cher M. Hill, je tiens à m'excuser de mon retard de ce matin. En raison d'un incident imprévu impliquant un gros oiseau, je n'ai pas pu récupérer mes affaires pendant environ une heure. L'affaire est à présent réglée, grâce à la gentillesse d'une passante. Je regrette la gêne que mon absence a pu causer, et je resterai bien sûr plus tard ce soir. Je peux vous assurer que cela ne se reproduira pas, à condition que l'oie soit d'accord. Veuillez agréer mes salutations distinguées, Alex"),
      }),
    ],
    mission: {
      titre: "Mission : le grand mélange", lieu: "La soirée sur le toit, chez Méghane", role: "reine de la soirée",
      lignes: [
        dit("Yo, you made it! OK, listen. Half the people here are my mates, and the other half… are investors. Don't mix them up!", "Yo, t'as réussi à venir ! Bon, écoute. La moitié des gens ici sont mes potes, et l'autre moitié… des investisseurs. Ne les confonds pas !"),
        dit("First, Dex. He's like, « Yo, what's up? You good? »", "D'abord, Dex. Il te fait : « Yo, quoi de neuf ? Ça va ? »"),
        choix(["Not much, bro. You?", "He's giving you a fist bump. You're in!", "Il te tape dans le poing. T'es des nôtres !"],
          ["All good, man. Nice jacket!", "He's giving you a fist bump. You're in!", "Il te tape dans le poing. T'es des nôtres !"],
          ["!Good evening. I am very well, I thank you, and you?", "He thinks you're from the police.", "Trop chic ! À « What's up? », on répond « Not much »."]),
        dit("Careful, here comes Mrs Ashworth. Investor. Pearls. She says: « What a delightful view. Are you a friend of Méghane's? »", "Attention, voilà Mme Ashworth. Investisseuse. Collier de perles. Elle dit : « Quelle vue charmante. Vous êtes un ami de Méghane ? »"),
        choix(["I am indeed. It's a pleasure to meet you.", "Look at you! She's smiling. She has eleven million reasons to be smiling.", "Regarde-moi ça ! Elle sourit. Elle a onze millions de raisons de sourire."],
          ["Yes, we've known each other for years. And you?", "Lovely. Polite, and you asked a question back. She likes you.", "Parfait. Poli, et tu lui as retourné la question. Tu lui plais."],
          ["!Hell yeah! We're super tight, dude.", "Her pearls just moved. Try again, in a suit.", "Registre ! « I am indeed. It's a pleasure to meet you. »"]),
        libre("Bella te chuchote : « Spill the tea! » Raconte un ragot avec « was like »", "\\b(was|is|were) like\\b", "So Dex sees her, and he was like, 'Marry me.'", "NO WAY! And she was like…? Oh my gosh, tell me everything!", "PAS POSSIBLE ! Et elle a fait quoi… ? Oh là là, raconte-moi tout !"),
        dit("Uh-oh. Dex has knocked over the cake. On Mrs Ashworth. Somebody has to apologise. Formally!", "Oh oh. Dex a renversé le gâteau. Sur Mme Ashworth. Il faut que quelqu'un s'excuse. En langage soutenu !"),
        libre("Excuse-toi avec élégance", "\\b(apologise|apologies|terribly sorry|so sorry|regret|inconvenience|forgive)\\b", "I do apologise. It was an unfortunate accident.", "She says: 'Not at all. It's rather good cake.' She's eating it off her sleeve!", "Elle dit : « Je vous en prie. Il est plutôt bon, ce gâteau. » Elle le mange sur sa manche !"),
        dit("And now tell Dex what you think. As a friend.", "Et maintenant, dis à Dex ce que tu en penses. En ami."),
        choix(["Dude. Epic fail.", "He's laughing. He knows. He's got icing in his hair.", "Il rigole. Il sait. Il a du glaçage dans les cheveux."],
          ["Mate, you're a walking disaster.", "He's laughing. He knows. He's got icing in his hair.", "Il rigole. Il sait. Il a du glaçage dans les cheveux."],
          ["!I regret to inform you that you are clumsy.", "Funny, actually. But he's asking if you're his lawyer.", "Avec un pote : « Dude. Epic fail. »"]),
        libre("Dis à Méghane que tu dois partir (texto ou parlé)", "\\b(gotta|got to|have to|going to head|gonna|heading|bounce|off|leave|go)\\b", "I gotta go, I'm knackered.", "Already? It's only threeish! Fine. No hard feelings.", "Déjà ? Il n'est que trois heures et quelques ! Bon. Sans rancune."),
        choix(["That was wild. Catch you later!", "Later, chameleon! Mrs Ashworth's investing, by the way. In Dex. Next stop: Émilie's bar. It's raining cats and dogs over there!", "À plus, caméléon ! Au fait, Mme Ashworth investit. Dans Dex. Prochain arrêt : le bar d'Émilie. Il y pleut des chats et des chiens !"],
          ["Thanks for having me, it was a blast!", "Later, chameleon! Mrs Ashworth's investing, by the way. In Dex. Next stop: Émilie's bar. It's raining cats and dogs over there!", "À plus, caméléon ! Au fait, Mme Ashworth investit. Dans Dex. Prochain arrêt : le bar d'Émilie. Il y pleut des chats et des chiens !"],
          ["!I thank you for this pleasant reception.", "Mrs Ashworth, get out of that body!", "Avec une amie : « That was wild. Catch you later! »"]),
      ],
    },
  });
})();
