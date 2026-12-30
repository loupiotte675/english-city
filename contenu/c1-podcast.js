// Vague 6, Studio City (C1), quartier 5 : la radio. Émilie anime, tout le monde se coupe la parole, et il faut suivre.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_C1 ||= []).push({
    id: "podcast", nom: "La Radio", situation: "Suivre un podcast", niveau: "C1",
    guide: "emilie", dessin: "podcast", couleur: "#5b6ee1",
    bonjour: ["Good evening, and welcome back to the show. I'm Émilie, and tonight's guest is you.", "Bonsoir, et bienvenue dans l'émission. Oui, moi, derrière un micro ! Après des années d'annonces en gare, on m'a donné une radio. Ici, pas d'image, pas de sous-titres, et les gens se coupent la parole. C'est le dernier entraînement avant le Studio."],
    lecons: [
      lecon("podcast-1", "Bienvenue dans l'émission", "Wherever you get your podcasts", {
        n: [
          note("À l'oral, des petits mots servent de <b>panneaux de direction</b> : <b>So,</b> (on démarre), <b>anyway,</b> (on revient au sujet), <b>mind you,</b> (petite réserve), <b>as I was saying,</b> (je reprends), <b>speaking of which,</b> (à propos). Ils ne veulent presque rien dire, mais ils te disent <b>où va la phrase</b>.", "Anyway, as I was saying, the train was late.", "Bref, comme je disais, le train était en retard.",
            q("Someone tells a long detour, then says « Anyway… » They want to…", "return to the main subject | say goodbye forever | ask a question"),
            q("« It's a great restaurant. Mind you, it's expensive. » Mind you =", "cela dit | attention à toi | à mon avis")),
          note("On <b>avale</b> les petits mots en début de phrase : <b>(Have you) ever been</b> to Leeds? <b>(It) sounds</b> great. <b>(I) couldn't agree</b> more. <b>(Are) you</b> coming? Si une phrase commence par un verbe tout nu, rajoute le début dans ta tête.", "Ever wondered why we yawn?", "Tu t'es déjà demandé pourquoi on bâille ?",
            q("« Sounds good! » is short for…", "It sounds good! | The sounds are good! | You sound good!"),
            q("« Couldn't agree more » means…", "I totally agree | I don't agree | I can't decide")),
        ],
        mots: `podcast host | animateur de podcast | She's the best podcast host in town. | C'est la meilleure animatrice de podcast de la ville.
wherever you get your podcasts | sur toutes les plateformes de podcasts | Follow us wherever you get your podcasts. | Suis-nous sur ta plateforme de podcasts.
tune in | se brancher, écouter (une émission) | Tune in next week! | Retrouve-nous la semaine prochaine !
airtime | temps d'antenne | We've only got two minutes of airtime. | On n'a que deux minutes d'antenne.
jingle | jingle, indicatif | That jingle is stuck in my head. | Ce jingle me reste dans la tête.
soundproof | insonorisé | The studio is soundproof. | Le studio est insonorisé.
mind you | cela dit | It's cold. Mind you, it's January. | Il fait froid. Cela dit, on est en janvier.
as i was saying | comme je disais | As I was saying, it's complicated. | Comme je disais, c'est compliqué.
speaking of which | à propos | Speaking of which, have you eaten? | À propos, tu as mangé ?
without further ado | sans plus attendre | Without further ado, here's our guest. | Sans plus attendre, voici notre invité.
binge-listen | écouter d'une traite | I'm going to binge-listen to it on the train. | Je vais tout écouter d'une traite dans le train.
subscriber | abonné | We've got a new subscriber! | On a un nouvel abonné !
sponsor | parrain, commanditaire | Our sponsor sells mattresses. | Notre sponsor vend des matelas.
teaser | extrait pour donner envie | Did you hear the teaser? | Tu as entendu l'extrait ?
listener | auditeur | One listener sent us a cake. | Un auditeur nous a envoyé un gâteau.
yawn | bâiller | Don't yawn into the microphone. | Ne bâille pas dans le micro.
clear your throat | se racler la gorge | Clear your throat before you speak. | Racle-toi la gorge avant de parler.
throat | gorge | My throat hurts. | J'ai mal à la gorge.
dead air | blanc à l'antenne | Say something! We can't have dead air! | Dis quelque chose ! Pas de blanc à l'antenne !`,
        d: dial("Le premier épisode", 2.0, "A=emilie,B=dex", `
A | Welcome to Small Hours, the show for people who can't sleep. | Bienvenue dans Small Hours, l'émission pour ceux qui n'arrivent pas à dormir.
B | I sleep fine, actually. | Moi, je dors bien, en fait.
A | Then why are you here, Dex? | Alors pourquoi tu es là, Dex ?
B | You said there'd be biscuits. | Tu as dit qu'il y aurait des biscuits.
A | So. Ever wondered why we yawn? | Alors. Vous vous êtes déjà demandé pourquoi on bâille ?
B | Because of this jingle? | À cause de ce jingle ?
A | As I was saying, there are three theories. | Comme je disais, il y a trois théories.
B | Couldn't you start with the short one? | Tu ne pourrais pas commencer par la plus courte ?
A | Yawning cools the brain. Mind you, nobody's sure. | Bâiller refroidit le cerveau. Cela dit, personne n'en est sûr.
B | Mine must be freezing by now. | Le mien doit être gelé, à force.`,
          `What does Dex imply at the end? | He has been yawning a lot | He feels cold | He loves science
Why did Dex come? | For the biscuits | To sleep | To sing the jingle`),
        l: lect("How to listen to people who don't stop", "The first time you listen to a real podcast in English, you'll understand about half, and you'll assume that the other half was the important one. It usually wasn't. Real speech is full of packing material: 'you know', 'sort of', 'I mean', 'at the end of the day'. Throw it out and there's often one small sentence left in the box. So here's my advice, for what it's worth. Don't stop at every word you've missed; by the time you've wondered about it, three more have gone past. Listen for the voice instead. When it slows down, something matters. When it goes up and stays there, there's more to come. When two people laugh and you don't know why, laugh a second later, like everybody else. And listen twice. The first time, you're trying to understand. The second time, having stopped trying, you will.", "La première fois que tu écouteras un vrai podcast en anglais, tu comprendras environ la moitié, et tu supposeras que l'autre moitié était la plus importante. En général, non. La vraie parole est pleine d'emballage : « tu sais », « genre », « je veux dire », « au bout du compte ». Jette tout ça, et il reste souvent une seule petite phrase au fond de la boîte. Voici donc mon conseil, pour ce qu'il vaut. Ne t'arrête pas à chaque mot que tu as raté ; le temps d'y réfléchir, trois autres sont déjà passés. Écoute plutôt la voix. Quand elle ralentit, c'est important. Quand elle monte et reste en haut, ce n'est pas fini. Quand deux personnes rient et que tu ne sais pas pourquoi, ris une seconde plus tard, comme tout le monde. Et écoute deux fois. La première fois, tu essaies de comprendre. La deuxième, comme tu as arrêté d'essayer, tu comprendras.",
          `What is "packing material" here? | Words that carry little meaning | Cardboard | Adverts
What does the writer advise about missed words? | Let them go | Look each one up | Stop listening`),
      }),
      lecon("podcast-2", "On se coupe la parole", "If I could just finish", {
        n: [
          note("Couper la parole sans se fâcher : <b>Sorry to cut in, but…</b> · <b>Can I just say…</b> · <b>Hang on a second.</b> Et pour garder la parole : <b>If I could just finish…</b> · <b>Let me finish my point.</b> Plus la formule est longue et polie, plus la personne est agacée !", "If I could just finish my sentence…", "Si je pouvais juste finir ma phrase…",
            q("« If I could just finish… » really means:", "Stop interrupting me! | I'm finished. | May I leave?"),
            q("Which is the softest way to interrupt?", "Sorry to cut in, but… | Shut up. | You're wrong.")),
          note("<b>Conditions mélangées</b> : une cause passée, un effet maintenant. If they <b>had listened</b> (hier), we <b>wouldn't be</b> here (aujourd'hui). Et l'inverse, un trait permanent et son effet passé : If I <b>were</b> braver, I <b>would have said</b> something.", "If they'd listened to us, we wouldn't be in this mess.", "S'ils nous avaient écoutés, on n'en serait pas là.",
            q("If you'd slept last night, you ___ so tired now.", "wouldn't be | wouldn't have been | weren't"),
            t("If I ___ braver, I would have asked her.", "Si j'étais plus courageux, je lui aurais demandé.", "were", "was")),
        ],
        mots: `cut in | couper la parole | Sorry to cut in, but time's up. | Pardon de te couper, mais c'est l'heure.
hear me out | écoute-moi jusqu'au bout | It sounds crazy, but hear me out. | Ça a l'air fou, mais écoute-moi jusqu'au bout.
heated | animé, houleux | The debate got heated. | Le débat est devenu houleux.
outspoken | qui a son franc-parler | My aunt is very outspoken. | Ma tante a son franc-parler.
flawed | bancal, qui a des défauts | Your logic is flawed. | Ta logique est bancale.
one-sided | partial, à sens unique | The article was one-sided. | L'article était partial.
by all means | je t'en prie, bien sûr | By all means, go ahead. | Je t'en prie, vas-y.
be that as it may | quoi qu'il en soit | Be that as it may, you were late. | Quoi qu'il en soit, tu étais en retard.
concede | admettre (à contrecœur) | I concede that point. | Je te l'accorde.
rebuttal | réfutation | Her rebuttal was brilliant. | Sa réfutation était brillante.
contentious | controversé | Parking is a contentious issue. | Le stationnement est un sujet qui fâche.
adamant | catégorique | He's adamant that he's right. | Il soutient mordicus qu'il a raison.
devil's advocate | l'avocat du diable | Let me play devil's advocate. | Laisse-moi me faire l'avocat du diable.
dodge the question | esquiver la question | Don't dodge the question! | N'esquive pas la question !
sweeping statement | généralisation abusive | That's a sweeping statement. | C'est une généralisation abusive.
slippery slope | pente glissante | It's a slippery slope. | C'est une pente glissante.
slippery | glissant | The floor is slippery. | Le sol est glissant.
draw the line | fixer la limite | Where do you draw the line? | Où est-ce que tu fixes la limite ?
clear-cut | net, évident | It isn't a clear-cut case. | Ce n'est pas un cas évident.
backtrack | faire marche arrière | Too late to backtrack now! | Trop tard pour faire marche arrière !`,
        d: dial("Pour ou contre l'ananas", 2.1, "A=emilie,B=hamish,C=sinead", `
A | Tonight's question: should pineapple be allowed on pizza? | La question de ce soir : faut-il autoriser l'ananas sur la pizza ?
B | It's a crime, and I'll tell you why. | C'est un crime, et je vais vous dire pourquoi.
C | Sorry to cut in, but have you ever tried it? | Pardon de te couper, mais tu as déjà goûté ?
B | That's beside the point. | Là n'est pas la question.
C | You're dodging the question, Hamish. | Tu esquives la question, Hamish.
B | If I could just finish. If God had wanted fruit on a pizza… | Si je pouvais juste finir. Si Dieu avait voulu des fruits sur une pizza…
C | Tomatoes are a fruit. | La tomate est un fruit.
A | Hamish? We've got dead air. | Hamish ? On a un blanc à l'antenne.
B | Be that as it may! | Quoi qu'il en soit !
C | I'll take that as a yes. | Je prends ça pour un oui.
A | And if you'd eaten before the show, we wouldn't be having this conversation. | Et si vous aviez mangé avant l'émission, on n'aurait pas cette conversation.`,
          `What defeats Hamish's argument? | Tomatoes are fruit too | He likes pineapple | Émilie stops him
"That's beside the point" lets Hamish… | avoid admitting he hasn't tried it | explain his point | ask for pizza`),
        r: redac("The most useless debate", 120, "Write a short, passionate opinion on a very small subject (socks in bed, milk before tea…). Concede one point, reject another as « beside the point », and use one mixed conditional (If… had…, … would… now).", [
          ["A clear opinion", "\\b(should|must|believe|in my view|convinced|adamant|crime|never|nobody should|opinion|simply)\\b", "I am adamant that socks don't belong in bed."],
          ["Concede a point", "\\b(concede|admit|granted|fair enough|true|to be fair|of course|i know)\\b", "I concede that feet get cold."],
          ["Reject an argument", "\\b(beside the point|far fetched|far-fetched|flawed|be that as it may|irrelevant|sweeping|one sided|one-sided)\\b", "That's beside the point."],
          ["Mixed conditional", "\\bif\\b.*\\bhad\\b.*\\bwould\\b", "If someone had told me earlier, I would be happier now."],
        ], "Let's talk about people who put the milk in before the tea. I'm adamant that they must be stopped. I concede that it once made sense: a few centuries ago, boiling tea could break a cheap cup, and cold milk protected it. But that's beside the point, because nobody has broken a cup that way since my great-grandmother's time. Milk first means that you can't see how strong your tea is. You're driving with your eyes closed. My flatmate says that it tastes the same. Be that as it may, I have to watch it happen every morning. If someone had taught him properly when he was a child, we would be friends now, instead of two people who share a fridge in silence. Hear me out: I don't want to put anybody in prison. I just think that there should be a small fine, and that I should be the one who collects it.", "Parlons des gens qui mettent le lait avant le thé. Je suis catégorique : il faut les arrêter. J'admets que ça a eu un sens autrefois : il y a quelques siècles, le thé bouillant pouvait casser une tasse bon marché, et le lait froid la protégeait. Mais là n'est pas la question, car personne n'a cassé une tasse comme ça depuis l'époque de mon arrière-grand-mère. Le lait d'abord, ça veut dire que tu ne vois pas si ton thé est fort. Tu conduis les yeux fermés. Mon colocataire dit que ça a le même goût. Quoi qu'il en soit, je dois assister à ça tous les matins. Si quelqu'un lui avait bien appris quand il était petit, on serait amis aujourd'hui, au lieu d'être deux personnes qui partagent un frigo en silence. Écoutez-moi jusqu'au bout : je ne veux mettre personne en prison. Je pense juste qu'il devrait y avoir une petite amende, et que ce devrait être moi qui l'encaisse."),
      }),
      lecon("podcast-3", "L'invité se confie", "Looking back", {
        n: [
          note("Raconter avec un <b>-ing</b> devant : ça relie deux actions sans « and ». <b>Looking</b> back, I was happy (= quand j'y repense). <b>Having lost</b> everything, he started again (= ayant tout perdu). <b>Not knowing</b> what to say, she smiled. Attention : les deux actions ont <b>la même personne</b>.", "Not knowing what to say, I offered him a biscuit.", "Ne sachant pas quoi dire, je lui ai offert un biscuit.",
            q("___ finished the book, she cried.", "Having | Have | Had been"),
            t("Looking ___, I should have trusted her.", "Avec le recul, j'aurais dû lui faire confiance.", "back")),
          note("Les <b>silences polis</b> d'une interview. « <b>I'd rather not go into that.</b> » = question suivante. « <b>That's a good question.</b> » = laissez-moi trois secondes. « <b>It was a difficult time.</b> » = c'était horrible. « <b>We've drifted apart.</b> » = on ne se parle plus, et personne n'a crié.", "I'd rather not go into that.", "Je préfère ne pas en parler.",
            q("« We drifted apart » means…", "the friendship slowly ended | we had a big fight | we went sailing"),
            q("A guest says « That's a good question. » Usually he…", "needs time to think | is impressed | has an answer ready")),
        ],
        mots: `looking back | avec le recul | Looking back, it was a mistake. | Avec le recul, c'était une erreur.
drift apart | s'éloigner (peu à peu) | Old friends sometimes drift apart. | Les vieux amis s'éloignent parfois.
rock bottom | le fond du trou | That winter, I hit rock bottom. | Cet hiver-là, j'ai touché le fond.
second thoughts | doutes, hésitations | I'm having second thoughts. | J'hésite, finalement.
come to terms with | accepter, faire son deuil de | You have to come to terms with it. | Il faut que tu l'acceptes.
dwell on | ressasser | Don't dwell on the past. | Ne ressasse pas le passé.
hindsight | recul (après coup) | In hindsight, I was wrong. | Avec le recul, j'avais tort.
estranged | brouillé (avec sa famille) | He's estranged from his brother. | Il est brouillé avec son frère.
resilient | résilient | Children are very resilient. | Les enfants sont très résilients.
vulnerable | vulnérable | I felt vulnerable on stage. | Je me sentais vulnérable sur scène.
heartfelt | sincère, venu du cœur | She wrote a heartfelt letter. | Elle a écrit une lettre très sincère.
candid | franc, sans filtre | It was a candid interview. | C'était un entretien sans filtre.
haunt | hanter | Those words still haunt me. | Ces mots me hantent encore.
longing | désir, nostalgie | There's a longing in her voice. | Il y a de la nostalgie dans sa voix.
childlike | d'enfant, candide | He has a childlike joy. | Il a une joie d'enfant.
wholeheartedly | de tout cœur | I agree wholeheartedly. | Je suis d'accord de tout cœur.
make amends | se racheter | It's never too late to make amends. | Il n'est jamais trop tard pour se racheter.
unsung hero | héros de l'ombre | My mum is the unsung hero of this story. | Ma mère est l'héroïne de l'ombre de cette histoire.
pour your heart out | vider son cœur | You can pour your heart out to me. | Tu peux vider ton cœur avec moi.
take for granted | tenir pour acquis | We take for granted what we have. | On tient pour acquis ce qu'on a.`,
        d: dial("Une chaise pour deux", 2.0, "A=emilie,B=frank", `
A | You used to be a famous cook. Then you stopped. | Vous étiez un cuisinier célèbre. Puis vous avez arrêté.
B | That's a good question. | C'est une bonne question.
A | I haven't asked one yet. | Je n'en ai pas encore posé.
B | No. But I could hear it coming. | Non. Mais je la sentais venir.
A | Looking back, was there a turning point? | Avec le recul, y a-t-il eu un tournant ?
B | My brother and I ran the place together. We drifted apart. | Mon frère et moi, on tenait l'endroit ensemble. On s'est éloignés.
A | What happened? | Que s'est-il passé ?
B | I'd rather not go into that. | Je préfère ne pas en parler.
A | Of course. If he's listening tonight, what would you say to him? | Bien sûr. S'il écoute ce soir, qu'est-ce que vous lui diriez ?
B | …That the soup needs more salt. He'll know. | …Que la soupe manque de sel. Il comprendra.`,
          `What is Frank really saying to his brother? | I miss you | Your soup is bad | Buy some salt
"We drifted apart" probably hides… | a painful story | a boat trip | a business success`),
        l: lect("The question I didn't ask", "I've interviewed ministers, murderers and one man who could play the piano with his feet, and the best answer I ever got was to a question I forgot to ask. She was ninety-one. Having survived a war, two husbands and the whole of the nineteen-seventies, she'd agreed to talk about her garden. For an hour, we talked about her garden. I was having second thoughts about the whole thing. Then, not knowing what else to say, I put my notes down, and I said nothing. It lasted perhaps ten seconds, which on the radio is a small eternity. Outside, a bird was complaining. 'You see that rose?' she said at last. 'I planted it for the child I never told anybody about.' I've thought about those ten seconds ever since. We're taught to ask better questions. Nobody teaches us to leave the door open and look the other way.", "J'ai interviewé des ministres, des meurtriers et un homme qui jouait du piano avec les pieds, et la meilleure réponse que j'aie jamais eue, c'est à une question que j'ai oublié de poser. Elle avait quatre-vingt-onze ans. Ayant survécu à une guerre, à deux maris et à toutes les années soixante-dix, elle avait accepté de parler de son jardin. Pendant une heure, nous avons parlé de son jardin. Je commençais à avoir des doutes sur toute l'affaire. Puis, ne sachant pas quoi dire d'autre, j'ai posé mes notes, et je n'ai rien dit. Ça a duré peut-être dix secondes, ce qui à la radio est une petite éternité. Dehors, un oiseau se plaignait. « Vous voyez ce rosier ? » a-t-elle fini par dire. « Je l'ai planté pour l'enfant dont je n'ai jamais parlé à personne. » Depuis, je repense à ces dix secondes. On nous apprend à poser de meilleures questions. Personne ne nous apprend à laisser la porte ouverte et à regarder ailleurs.",
          `What made the woman speak? | The silence | A clever question | The rose fell
"Leave the door open and look the other way" means… | give people room to talk | be careless | leave the interview`),
      }),
      lecon("podcast-4", "Affaire non classée", "The case went cold", {
        n: [
          note("Le crime adore le <b>passif prudent</b> : on accuse sans accuser. He <b>is believed to have left</b> at nine (on pense qu'il est parti). She <b>is thought to be</b> abroad. <b>It is alleged that…</b> (il aurait…). Le passé se dit <b>to have + participe</b>. Tant qu'il n'y a pas de jugement, tout le monde est « <b>alleged</b> ».", "The thief is believed to have left through the window.", "On pense que le voleur est parti par la fenêtre.",
            q("He is thought ___ the country last night.", "to have left | to leaving | that he left"),
            q("« The alleged thief » is…", "accused, but not proven guilty | certainly guilty | innocent")),
          note("Le vocabulaire du <b>doute</b> du plus faible au plus fort : <b>conceivably</b> (à la rigueur) → <b>possibly</b> → <b>presumably</b> (sans doute) → <b>almost certainly</b> → <b>beyond reasonable doubt</b> (au-delà du doute raisonnable, ce qu'il faut pour condamner).", "Presumably, she had a key.", "Elle avait sans doute une clé.",
            q("Which one is the strongest?", "beyond reasonable doubt | presumably | conceivably"),
            e("Elle avait sans doute une clé. (Presumably…)", "Presumably, she had a key. | Presumably she had a key.", "Presumably…")),
        ],
        mots: `cold case | affaire non classée | It's a cold case from 1984. | C'est une affaire non classée de 1984.
alleged | présumé | The alleged thief is a baker. | Le voleur présumé est boulanger.
accomplice | complice | Did she have an accomplice? | Avait-elle un complice ?
forensic | médico-légal, scientifique (police) | The forensic team came at dawn. | La police scientifique est venue à l'aube.
autopsy | autopsie | The autopsy surprised everybody. | L'autopsie a surpris tout le monde.
corpse | cadavre | The corpse was wearing slippers. | Le cadavre portait des pantoufles.
slippers | pantoufles | Whose slippers are these? | À qui sont ces pantoufles ?
red herring | fausse piste | The glove was a red herring. | Le gant était une fausse piste.
culprit | coupable | The culprit was the cat. | Le coupable, c'était le chat.
confession | aveu | His confession was false. | Ses aveux étaient faux.
testimony | témoignage | Her testimony changed everything. | Son témoignage a tout changé.
conviction | condamnation | It led to his conviction. | Ça a mené à sa condamnation.
life sentence | perpétuité | She got a life sentence. | Elle a pris perpétuité.
loophole | faille (juridique) | His lawyer found a loophole. | Son avocat a trouvé une faille.
tip-off | tuyau, dénonciation | The police got a tip-off. | La police a reçu un tuyau.
stakeout | planque (surveillance) | It was a boring stakeout. | C'était une planque ennuyeuse.
foul play | acte criminel | The police suspect foul play. | La police soupçonne un acte criminel.
cover-up | affaire étouffée | It smells like a cover-up. | Ça sent l'affaire étouffée.`,
        d: dial("Le mystère de la statue", 2.1, "A=emilie,B=walter,C=dex", `
A | In May 1984, a two-ton statue vanished from the park. | En mai 1984, une statue de deux tonnes a disparu du parc.
C | How do you lose two tons? | Comment on perd deux tonnes ?
A | The thieves are believed to have used a crane. | On pense que les voleurs ont utilisé une grue.
B | It wasn't a crane. | Ce n'était pas une grue.
A | Presumably, a lorry, then? Walter, you worked there. | Un camion, sans doute, alors ? Walter, vous travailliez là-bas.
B | I'm just saying, nobody mentioned a crane. | Je dis juste que personne n'a parlé de grue.
C | Walter, what do you have in your garden? | Walter, il y a quoi dans votre jardin ?
B | Flowers. | Des fleurs.
C | And under the big green sheet? | Et sous la grande bâche verte ?
B | …More flowers. Tall ones. | …D'autres fleurs. Des grandes.`,
          `What do we understand? | Walter probably has the statue | Walter sells flowers | A crane fell
How does Walter give himself away? | He knows too much | He confesses | He runs`),
        r: redac("Local mystery", 130, "Write the introduction of a true crime podcast about a very small crime (a stolen bike, a missing cake…). Keep a serious tone. Use « is believed to have… » or « is thought to… », one word of doubt (presumably, allegedly…), a red herring, and end on a cliffhanger.", [
          ["is believed / thought / said to…", "\\b(is|are|was|were) (believed|thought|said|known|alleged|understood) to\\b", "The thief is believed to have come through the kitchen."],
          ["A word of doubt", "\\b(presumably|allegedly|alleged|conceivably|possibly|apparently|supposedly)\\b", "Presumably, he was hungry."],
          ["A false lead", "\\b(red herring|suspect|suspicious|alibi|innocent|turned out|suspected|clue)\\b", "The glove was a red herring."],
          ["A cliffhanger", "\\b(until|but then|next week|next time|nobody|stay tuned|one question|and then|after the break|who)\\b", "But then the phone rang."],
        ], "On the ninth of June, at four in the afternoon, a chocolate cake was left on a table in the staff kitchen. By five past four, it had vanished. There were eleven people in the building, and all of them had an alibi. The culprit is believed to have acted alone, in under three minutes, and without a plate. Presumably, the thief knew that Karen from accounts would be on the phone. At first, everyone suspected Dave, who had chocolate on his sleeve. But Dave turned out to be a red herring: it was gravy, and it had been there since Monday. For months, the case went cold. Colleagues stopped speaking to each other. Two people left the company. And then, last week, somebody moved the fridge. Behind it, they found a fork, a candle, and a note with six words on it. I've read that note. I'm Karen from accounts, and this is my story.", "Le neuf juin, à quatre heures de l'après-midi, un gâteau au chocolat a été laissé sur une table de la cuisine du personnel. À quatre heures cinq, il avait disparu. Il y avait onze personnes dans le bâtiment, et toutes avaient un alibi. On pense que le coupable a agi seul, en moins de trois minutes, et sans assiette. Celui ou celle qui a fait ça savait sans doute que Karen, de la compta, serait au téléphone. Au début, tout le monde a soupçonné Dave, qui avait du chocolat sur la manche. Mais Dave s'est révélé être une fausse piste : c'était de la sauce, et elle était là depuis lundi. Pendant des mois, l'affaire n'a pas avancé. Des collègues ont cessé de se parler. Deux personnes ont quitté l'entreprise. Et puis, la semaine dernière, quelqu'un a déplacé le frigo. Derrière, on a trouvé une fourchette, une bougie, et un mot de six mots. J'ai lu ce mot. Je suis Karen, de la compta, et voici mon histoire."),
      }),
      lecon("podcast-5", "La science expliquée", "It turns out that…", {
        n: [
          note("Un bon scientifique <b>n'affirme pas trop fort</b> : <b>may</b>, <b>tend to</b>, <b>seem to</b>, <b>appear to</b>, <b>suggest that</b>. « Coffee <b>may</b> help memory », « people <b>tend to</b> forget ». Si un titre dit « Coffee cures everything », ce n'est plus de la science.", "The results suggest that sleep helps memory.", "Les résultats laissent penser que le sommeil aide la mémoire.",
            q("Which sentence sounds the most scientific?", "Sleep appears to improve memory. | Sleep fixes your brain! | Sleep is always the answer."),
            t("People tend ___ forget their dreams.", "Les gens ont tendance à oublier leurs rêves.", "to")),
          note("Le <b>nom à la place du verbe</b> : les textes sérieux transforment l'action en chose. The ice <b>melts</b> quickly → <b>the rapid melting of</b> the ice. Prices <b>rose</b> → <b>a rise in</b> prices. Quand une phrase te semble lourde, fais l'inverse : retrouve le verbe caché, et elle devient facile.", "The discovery of the planet surprised everybody.", "La découverte de la planète a surpris tout le monde.",
            q("« There has been a sharp rise in prices » =", "Prices went up a lot | Prices are sharp | Prices will rise"),
            q("Find the hidden verb: « the failure of the experiment »", "The experiment failed | The experiment fell | They filled the experiment")),
        ],
        mots: `hypothesis | hypothèse | It's only a hypothesis. | Ce n'est qu'une hypothèse.
peer-reviewed | validé par des pairs | Is the study peer-reviewed? | L'étude est-elle validée par des pairs ?
sample size | taille de l'échantillon | The sample size is too small. | L'échantillon est trop petit.
placebo | placebo | Half of them took a placebo. | La moitié a pris un placebo.
debunk | démonter (une idée fausse) | They debunk a myth every week. | Ils démontent une idée reçue chaque semaine.
myth | mythe, idée reçue | That's a myth. | C'est une idée reçue.
molecule | molécule | Water is a simple molecule. | L'eau est une molécule simple.
particle | particule | A particle of dust fell on it. | Une particule de poussière est tombée dessus.
black hole | trou noir | My bag is a black hole. | Mon sac est un trou noir.
neuron | neurone | Each neuron talks to thousands of others. | Chaque neurone parle à des milliers d'autres.
gene | gène | One gene can change everything. | Un seul gène peut tout changer.
evolve | évoluer | Languages evolve too. | Les langues aussi évoluent.
microscope | microscope | Look through the microscope. | Regarde dans le microscope.
rule of nature | loi de la nature | It's a rule of nature: toast lands butter side down. | C'est une loi de la nature : la tartine tombe côté beurre.
inconclusive | peu concluant | The test was inconclusive. | Le test n'était pas concluant.
layman's terms | mots simples (non spécialiste) | Explain it in layman's terms. | Explique-le avec des mots simples.
mind-boggling | ahurissant | The numbers are mind-boggling. | Les chiffres sont ahurissants.`,
        d: dial("Le professeur et le toast", 2.1, "A=emilie,B=anjali,C=dex", `
A | Doctor, in layman's terms: why does toast land butter side down? | Docteur, avec des mots simples : pourquoi la tartine tombe-t-elle côté beurre ?
B | It turns out it's about the height of the table. | Il s'avère que c'est une question de hauteur de table.
C | Not my bad luck? | Pas ma malchance ?
B | The toast only has time for half a turn. | La tartine n'a le temps de faire qu'un demi-tour.
A | So a higher table would solve it? | Donc une table plus haute réglerait le problème ?
B | It would appear so. About three metres. | Il semblerait. Environ trois mètres.
C | I dropped sixty slices last night. The results were inconclusive. | J'ai fait tomber soixante tranches hier soir. Résultats peu concluants.
B | What was your sample size? | Quelle était la taille de votre échantillon ?
C | One loaf. And then the dog ate the evidence. | Un pain. Et ensuite le chien a mangé les preuves.
A | That's what I call peer-reviewed. | Voilà ce que j'appelle une validation par les pairs.`,
          `Why does toast land butter side down? | It only has time for half a turn | Butter is heavy | Bad luck
Émilie's joke compares the dog to… | a scientist checking the work | a thief | a cook`),
        l: lect("The man who drank it", "In the early 1980s, nearly every doctor on Earth knew what caused stomach ulcers: stress, coffee, and worrying about having an ulcer. Barry Marshall, a young Australian, had a different hypothesis. He and a colleague, Robin Warren, suspected a bacterium. It was thought to be ridiculous. Nothing could live in the acid of a human stomach; it was like suggesting that fish might be nesting in a volcano. His experiments on animals were inconclusive, and he wasn't allowed to infect a patient. So, one morning in 1984, having told nobody at home, he mixed the bacteria into a glass of warm soup, and drank it. Within days, he was tired, sick, and, by his own account, delighted. The tests showed it: he had made himself ill, and could then cure himself with cheap antibiotics. It took ten more years for the world to be convinced, and twenty-one for the Nobel Prize to arrive. When you next hear that everybody knows something, think of that glass.", "Au début des années 1980, presque tous les médecins de la Terre savaient ce qui causait les ulcères de l'estomac : le stress, le café, et la peur d'avoir un ulcère. Barry Marshall, un jeune Australien, avait une autre hypothèse. Lui et un collègue, Robin Warren, soupçonnaient une bactérie. On trouvait ça ridicule. Rien ne pouvait vivre dans l'acide d'un estomac humain ; autant dire que des poissons faisaient leur nid dans un volcan. Ses expériences sur les animaux n'étaient pas concluantes, et il n'avait pas le droit d'infecter un patient. Alors, un matin de 1984, sans rien dire à personne chez lui, il a mélangé la bactérie à un verre de bouillon tiède, et il l'a bu. En quelques jours, il était fatigué, malade et, de son propre aveu, ravi. Les tests l'ont montré : il s'était rendu malade, et pouvait ensuite se soigner avec des antibiotiques bon marché. Il a fallu dix ans de plus pour convaincre le monde, et vingt et un pour que le prix Nobel arrive. La prochaine fois que tu entendras que « tout le monde sait » quelque chose, pense à ce verre.",
          `Why was he "delighted" to be sick? | It supported his theory | He got a day off | He liked the soup
What is the lesson? | Common knowledge can be wrong | Never drink soup | Doctors are liars`),
      }),
      lecon("podcast-6", "Le match en direct", "And the crowd goes wild!", {
        n: [
          note("Le commentaire sportif <b>jette les petits mots</b> : « <b>Martins, on the left… looks up… crosses… and it's in!</b> » Pas de sujet, pas de « is ». Le <b>présent simple</b> pour ce qui se passe à la seconde même : he <b>shoots</b>, he <b>scores</b>! Et le présent continu pour le décor : it's <b>raining</b>, they're <b>warming</b> up.", "He shoots, he scores!", "Il tire, il marque !",
            q("The ball goes in right now. The commentator shouts:", "She scores! | She is scoring. | She has been scoring."),
            q("« Looks up… crosses… » Who?", "the player | the referee's watch | nobody")),
          note("<b>Emphase avec what</b> : <b>What a</b> goal! <b>What</b> I love about her <b>is</b> her calm. <b>What he did next was</b> incredible. On ouvre une boîte (« ce qui… »), puis on montre ce qu'il y a dedans. À l'oral, on l'entend toutes les deux minutes.", "What happened next was incredible.", "Ce qui s'est passé ensuite était incroyable.",
            t("___ I love about this team is their courage.", "Ce que j'aime dans cette équipe, c'est leur courage.", "What"),
            o("Ce qu'il a fait ensuite était incroyable.", "What he did next was incredible.", "that")),
        ],
        mots: `commentator | commentateur | The commentator lost his voice. | Le commentateur a perdu sa voix.
kick-off | coup d'envoi | Kick-off is at three. | Le coup d'envoi est à trois heures.
halftime | mi-temps | We were losing at halftime. | On perdait à la mi-temps.
extra time | prolongations | They scored in extra time. | Ils ont marqué pendant les prolongations.
penalty | penalty, pénalité | That's a penalty! | Il y a penalty !
goalkeeper | gardien de but | Our goalkeeper is fearless. | Notre gardien n'a peur de rien.
defender | défenseur | The defender slipped. | Le défenseur a glissé.
striker | attaquant | She's a brilliant striker. | C'est une attaquante brillante.
foul | faute (sport) | That was a foul! | Il y avait faute !
substitute | remplaçant | The substitute is ready. | Le remplaçant est prêt.
own goal | but contre son camp | He scored an own goal. | Il a marqué contre son camp.
underdog | celui qu'on donne perdant | I always support the underdog. | Je soutiens toujours le petit.
comeback kid | roi du retour | She's the comeback kid. | C'est la reine du retour.
winning streak | série de victoires | They're on a winning streak. | Ils enchaînent les victoires.
losing streak | série de défaites | Our losing streak is over! | Notre série noire est finie !
nail-biting | à s'en ronger les ongles, haletant | It was a nail-biting final. | C'était une finale haletante.
stamina | endurance | You need stamina to win. | Il faut de l'endurance pour gagner.
hat-trick | triplé (trois buts) | She scored a hat-trick. | Elle a fait un triplé.
spectator | spectateur | One spectator fainted. | Un spectateur s'est évanoui.
faint | s'évanouir | I nearly faint when I see blood. | Je manque de m'évanouir quand je vois du sang.
chant | scander, chanter (en chœur) | The fans chant his name. | Les supporters scandent son nom.
trounce | écraser, battre à plate couture | They'll trounce us. | Ils vont nous écraser.
unbeaten | invaincu | We're still unbeaten. | On est toujours invaincus.
overjoyed | fou de joie | The fans are overjoyed. | Les supporters sont fous de joie.`,
        d: dial("Le chien sur le terrain", 2.3, "A=hamish,B=emilie", `
A | Martins, on the left, looks up, crosses… oh, what a tackle! | Martins, à gauche, lève la tête, centre… oh, quel tacle !
B | Is that good? | C'est bien ?
A | Ninety minutes gone, still nil-nil. This is nail-biting! | Quatre-vingt-dix minutes de jeu, toujours zéro à zéro. C'est haletant !
B | There's a dog on the pitch, Hamish. | Il y a un chien sur le terrain, Hamish.
A | There IS a dog on the pitch! He's got the ball! | Il y a BIEN un chien sur le terrain ! Il a le ballon !
B | He's rather fast. | Il est plutôt rapide.
A | Past one, past two, the goalkeeper comes out… | Il en passe un, il en passe deux, le gardien sort…
B | What I love about him is his calm. | Ce que j'aime chez lui, c'est son calme.
A | He shoots! Well, he sneezes… and it's IN! | Il tire ! Enfin, il éternue… et c'est DEDANS !
B | Does it count? | Ça compte ?
A | It does in my heart, Émilie. It does in my heart. | Dans mon cœur, oui, Émilie. Dans mon cœur, oui.`,
          `Who "scores"? | A dog | Martins | The goalkeeper
What is the score before the dog? | Nil-nil | One-nil | Nobody knows`),
        r: redac("Live from the kitchen", 110, "Comment on an everyday scene (making breakfast, parking a car, a queue) as if it were a cup final. Use the present simple, short sentences without a subject, one « What a…! » and one « What he/she… is… ».", [
          ["Present simple, live", "\\b(he|she|they|it|\\w+) (shoots|scores|goes|takes|opens|drops|turns|misses|looks|picks|runs|stops|reaches|grabs|cuts|puts|slips)\\b", "He reaches for the milk!"],
          ["What a…!", "\\bwhat an? \\w+", "What a save!"],
          ["What he/she … is", "\\bwhat (i|he|she|we|they|you) .{2,60}\\b(is|was)\\b", "What I admire is her calm."],
          ["Sport words", "\\b(crowd|score|goal|match|final|referee|extra time|half ?time|tackle|penalty|fans|streak|unbeaten|comeback|champion|kick)\\b", "The crowd goes wild!"],
        ], "Good morning and welcome to the kitchen, where the final of the breakfast cup is about to begin. The crowd, one cat, is on its feet. And here he comes, in his lucky pyjamas! He opens the fridge. Looks left. Looks right. No milk! What a disaster so early in the match! But he doesn't panic. What I admire about this man is his complete lack of a plan. He takes the bread, puts it in the toaster, turns around, slips on the cat, and stays on his feet! What a recovery! We're into extra time now, the bus leaves in four minutes, and the toast is still down. Three. Two. It's up! It's in the air! He reaches out, misses, and it lands butter side down. The crowd is eating it. It's all over! He's unbeaten in one thing only, ladies and gentlemen: he has never once left this house on time.", "Bonjour et bienvenue dans la cuisine, où la finale de la coupe du petit-déjeuner est sur le point de commencer. Le public, un chat, est debout. Et le voilà, dans son pyjama porte-bonheur ! Il ouvre le frigo. Regarde à gauche. Regarde à droite. Pas de lait ! Quelle catastrophe, si tôt dans le match ! Mais il ne panique pas. Ce que j'admire chez cet homme, c'est son absence totale de plan. Il prend le pain, le met dans le grille-pain, se retourne, glisse sur le chat, et reste debout ! Quel rattrapage ! Nous voilà en prolongations, le bus part dans quatre minutes, et le toast est toujours en bas. Trois. Deux. Il est sorti ! Il est en l'air ! Il tend la main, le rate, et il tombe côté beurre. Le public est en train de le manger. C'est fini ! Il n'est invaincu que dans un domaine, mesdames et messieurs : il n'a jamais quitté cette maison à l'heure."),
      }),
      lecon("podcast-7", "Ce qu'on veut te vendre", "Terms and conditions apply", {
        n: [
          note("Les mots qui <b>ne promettent rien</b> : <b>up to</b> 50% off (peut-être 5 %), <b>from</b> £9 (le vrai prix est 80), <b>helps</b> to reduce (un peu), <b>as part of</b> a healthy lifestyle (c'est la salade qui marche). Et en politique : « <b>Mistakes were made</b> » : un passif, et plus personne n'est coupable !", "Mistakes were made.", "Des erreurs ont été commises.",
            q("Why do politicians say « mistakes were made »?", "It hides who made them | It's shorter | It's an apology to a friend"),
            q("« Up to 70% off » means the discount is…", "70% at the very most | always 70% | more than 70%")),
          note("La <b>règle de trois</b> : on retient ce qui vient par trois. « <b>Life, liberty and the pursuit of happiness.</b> » Et le <b>contraste</b> : <b>Not</b> because it's easy, <b>but</b> because it's hard. Dès que tu entends trois éléments et une voix qui monte, on essaie de te convaincre.", "We came, we saw, we bought a sofa.", "On est venus, on a vu, on a acheté un canapé.",
            q("« Faster. Lighter. Yours. » uses…", "the rule of three | a question | a proverb"),
            t("Not because it's easy, ___ because it's hard.", "Non pas parce que c'est facile, mais parce que c'est difficile.", "but")),
        ],
        mots: `buzzword | mot à la mode | « Synergy » is a buzzword. | « Synergie » est un mot à la mode.
gimmick | gadget, truc pour attirer | It's just a marketing gimmick. | C'est juste un truc de marketing.
brainwash | faire un lavage de cerveau | They want to brainwash us. | Ils veulent nous laver le cerveau.
propaganda | propagande | It's pure propaganda. | C'est de la pure propagande.
rhetoric | rhétorique, beaux discours | I'm tired of his rhetoric. | Ses beaux discours me fatiguent.
empty promise | promesse en l'air | It's another empty promise. | Encore une promesse en l'air.
spin doctor | conseiller en communication (qui enjolive) | His spin doctor wrote that. | C'est son conseiller en com' qui a écrit ça.
loaded question | question piège, orientée | That's a loaded question. | C'est une question orientée.
candidate for office | candidat à une élection | He's a candidate for office. | Il est candidat à une élection.
ballot | bulletin de vote | I lost my ballot. | J'ai perdu mon bulletin de vote.
landslide | victoire écrasante ; glissement de terrain | She won by a landslide. | Elle a gagné haut la main.
grassroots | de la base, citoyen | It's a grassroots movement. | C'est un mouvement citoyen.
manifesto | programme (politique) | I read the whole manifesto. | J'ai lu tout le programme.
dog whistle | message codé (pour initiés) | That phrase is a dog whistle. | Cette phrase est un message codé.
whistle | sifflet, siffler | The referee blew his whistle. | L'arbitre a donné un coup de sifflet.
hype | battage médiatique | Don't believe the hype. | Ne crois pas au battage.
limited edition | édition limitée | It's a limited edition. | C'est une édition limitée.
while stocks last | dans la limite des stocks disponibles | Free socks, while stocks last! | Chaussettes offertes, dans la limite des stocks !
money-back guarantee | satisfait ou remboursé | There's a money-back guarantee. | C'est satisfait ou remboursé.
con | arnaquer, arnaque | It's a con! | C'est une arnaque !`,
        d: dial("Le matelas du futur", 2.2, "A=dex,B=emilie", `
A | This episode is brought to you by CloudNap. Softer. Smarter. Sleepier. | Cet épisode vous est offert par CloudNap. Plus doux. Plus malin. Plus dormeur.
B | Do I have to read this? | Je dois vraiment lire ça ?
A | They're paying for the heating. | C'est eux qui paient le chauffage.
B | "Up to eight hours of sleep a night, as part of a healthy lifestyle." | « Jusqu'à huit heures de sommeil par nuit, dans le cadre d'une vie saine. »
A | With real warmth, please. | Avec de la chaleur, s'il te plaît.
B | "Clinically tested." On whom? | « Testé en clinique. » Sur qui ?
A | It doesn't say. Mistakes were made. | Ce n'est pas précisé. Des erreurs ont été commises.
B | "Money-back guarantee. Terms and conditions apply." | « Satisfait ou remboursé. Voir conditions. »
A | Now say you love it. | Maintenant, dis que tu l'adores.
B | I've never been so tired in all my life. | Je n'ai jamais été aussi fatiguée de toute ma vie.`,
          `"Mistakes were made" suggests that… | something went wrong in the test | Dex is sorry | Émilie misread
Émilie's last line is clever because… | it's true, and sounds like an advert | she bought one | she's asleep`),
        l: lect("A translation service", "I've listened to politicians for thirty years, and I'd like to offer a small translation service, free of charge, while stocks last. 'I'm glad you asked me that' means that the speaker isn't. 'Let me be clear' announces fog. 'What people really care about is…' means that your question was good, and that you'll never hear of it again. When someone says 'hard-working families', check your wallet. When someone says 'difficult decisions', check who they'll be difficult for. 'I take full responsibility' means that somebody else is leaving on Friday. None of these sentences is a lie. That's what makes them so well built. They're like hotel art: chosen with great care so that nobody will notice it. I don't blame them entirely. The one candidate I ever met who answered every question with 'yes', 'no' or 'I don't know' was charming, honest, and came fourth.", "J'écoute les politiques depuis trente ans, et j'aimerais proposer un petit service de traduction, gratuit, dans la limite des stocks disponibles. « Je suis content que vous me posiez la question » veut dire que la personne ne l'est pas. « Soyons clairs » annonce du brouillard. « Ce qui compte vraiment pour les gens, c'est… » veut dire que ta question était bonne, et que tu n'en entendras plus jamais parler. Quand quelqu'un dit « les familles qui travaillent dur », vérifie ton portefeuille. Quand quelqu'un dit « des décisions difficiles », vérifie pour qui elles le seront. « J'assume l'entière responsabilité » veut dire que quelqu'un d'autre s'en va vendredi. Aucune de ces phrases n'est un mensonge. C'est ce qui les rend si bien construites. Elles sont comme les tableaux d'hôtel : choisies avec grand soin pour que personne ne les remarque. Je ne leur en veux pas complètement. Le seul candidat que j'aie rencontré qui répondait à tout par « oui », « non » ou « je ne sais pas » était charmant, honnête, et il est arrivé quatrième.",
          `"'Let me be clear' announces fog" means… | the answer will be vague | the weather is bad | it will be clear
What does the last sentence suggest? | Voters don't reward honesty | Honest people win | He was unlucky with numbers`),
      }),
      lecon("podcast-8", "Une histoire avant de dormir", "And that's when I heard it", {
        n: [
          note("Les conteurs jouent avec les temps : au moment le plus fort, ils passent au <b>présent</b>. « So I open the door, and there's this man… » C'était hier, mais on y est ! Et <b>this</b> à la place de « a » : « there was <b>this</b> guy » = un type (que tu ne connais pas encore).", "So I open the door, and there's this enormous dog.", "Alors j'ouvre la porte, et il y a un chien énorme.",
            q("« There was this woman on the bus… » Do I already know her?", "No, « this » just introduces her | Yes, she's my friend | She's sitting here"),
            q("Why does the storyteller switch to the present?", "To make us feel we are there | By mistake | Because it's tomorrow")),
          note("Bilan des <b>trois manières d'insister</b> que tu maîtrises maintenant : <b>inversion</b> (<b>Never have I</b> seen…), <b>phrase clivée</b> (<b>It was</b> the silence <b>that</b> woke me), <b>do</b> d'insistance (I <b>do</b> believe you). Une seule par paragraphe : c'est du piment, pas de la farine.", "It was the silence that woke me.", "C'est le silence qui m'a réveillé.",
            t("It was the silence ___ woke me.", "C'est le silence qui m'a réveillé.", "that", "which"),
            q("Which one insists?", "I do believe you. | I believe you. | I'm believing you.")),
        ],
        mots: `bedtime | heure du coucher | It's past your bedtime. | Tu devrais déjà être couché.
once upon a time | il était une fois | Once upon a time, there was a lighthouse. | Il était une fois un phare.
eerie | étrange, qui donne la chair de poule | There was an eerie silence. | Il y avait un silence étrange.
goosebumps | chair de poule | Her voice gives me goosebumps. | Sa voix me donne la chair de poule.
creak | grincer | The stairs creak at night. | L'escalier grince la nuit.
rustle | bruissement, froissement | I heard a rustle in the leaves. | J'ai entendu un bruissement dans les feuilles.
tiptoe | marcher sur la pointe des pieds | Tiptoe past the baby's room. | Passe devant la chambre du bébé sur la pointe des pieds.
crawl | ramper, marcher à quatre pattes | I had to crawl under the bed. | J'ai dû ramper sous le lit.
shiver | frissonner | She began to shiver. | Elle s'est mise à frissonner.
stumble | trébucher | Careful, don't stumble! | Attention, ne trébuche pas !
glimpse | aperçu, entrevoir | I caught a glimpse of his face. | J'ai entrevu son visage.
stare | fixer du regard | It's rude to stare. | C'est malpoli de fixer les gens.
murmur | murmure, murmurer | I heard a murmur behind the wall. | J'ai entendu un murmure derrière le mur.
echo | écho, résonner | There's an echo in the cave. | Il y a de l'écho dans la grotte.
dusk | crépuscule | We arrived at dusk. | On est arrivés au crépuscule.
moonlit | éclairé par la lune | It was a moonlit night. | C'était une nuit de lune.
stillness | calme, immobilité | I love the stillness of the morning. | J'aime le calme du matin.
lull | bercer, accalmie | The waves will lull you to sleep. | Les vagues vont te bercer.
narrate | raconter (en voix off) | Who's going to narrate the story? | Qui va raconter l'histoire ?
spellbound | envoûté, captivé | The children were spellbound. | Les enfants étaient captivés.
unravel | se dénouer, démêler | The mystery began to unravel. | Le mystère a commencé à se dénouer.
sign off | rendre l'antenne | It's time to sign off. | Il est temps de rendre l'antenne.`,
        d: dial("La dernière demi-heure", 1.9, "A=emilie,B=grace,C=dex", `
A | Our last caller tonight. What's your story? | Notre dernier appel de la nuit. Quelle est votre histoire ?
B | So I'm alone in the hospital, it's three in the morning… | Alors je suis seule à l'hôpital, il est trois heures du matin…
C | I've already got goosebumps. | J'ai déjà la chair de poule.
B | …and the bell rings in room nine. And room nine is empty. | …et la sonnette retentit chambre neuf. Et la chambre neuf est vide.
A | What did you do? | Qu'avez-vous fait ?
B | I tiptoe down the corridor. The light's flickering. I open the door. | J'avance sur la pointe des pieds dans le couloir. La lumière vacille. J'ouvre la porte.
C | I don't want to know. | Je ne veux pas savoir.
B | And there's this old man, in his pyjamas, eating my sandwich. | Et il y a un vieux monsieur, en pyjama, en train de manger mon sandwich.
A | A ghost? | Un fantôme ?
B | Room ten. He said it was the silence that woke him. | Chambre dix. Il a dit que c'était le silence qui l'avait réveillé.
A | Goodnight, Grace. Goodnight, everybody. | Bonne nuit, Grace. Bonne nuit, tout le monde.`,
          `Who was in room nine? | A hungry patient from room ten | A ghost | Grace's boss
Why does Grace use the present? | To make the story more alive | It's happening now | She's making mistakes`),
        r: redac("The three o'clock story", 140, "Write a story to be told on the radio at three in the morning. Start calmly, build up the fear with sounds and light, switch to the present at the strongest moment, use one emphatic sentence (It was… that, Never had I…), and finish with a gentle surprise.", [
          ["Sounds and light", "\\b(creak\\w*|rustl\\w*|flicker\\w*|murmur\\w*|echo\\w*|whisper\\w*|silence|dark|shadow|knock\\w*|footsteps|candle\\w*|moonlit|dusk)\\b", "The stairs creaked."],
          ["Switch to the present", "\\bso i (\\w+ )?(open|go|walk|look|turn|get|take|tiptoe|hold|climb|stand)\\b", "So I open the door…"],
          ["An emphatic sentence", "\\b(it was .{2,40} that|never (had|have) i|not once did|only then did|what i .{2,30} was|i did (\\w+ )?(hear|see))\\b", "It was the silence that woke me."],
          ["A gentle ending", "\\b(turned out|only|just|laughed|smiled|goodnight|good night|cat|dog|since|ever since|still)\\b", "It was only the cat."],
        ], "When I was eleven, my grandmother left me alone in her house for one night. It was a moonlit night, and I wasn't afraid. I went to bed with a book and a biscuit. It was the silence that woke me. The clock in the hall, which had never stopped in forty years, had stopped. Then the stairs creaked. One. Two. Three. I told myself that old houses do that. Four. Five. There was a rustle outside my door, and the light in the corridor began to flicker. So I get out of bed. I take the only weapon I have, which is the biscuit. I open the door, very slowly, and there's this face, white, enormous, two centimetres from mine. It was a goose. My grandmother had forgotten to mention that she had a goose. We looked at each other for a while. I gave it half of the biscuit. It slept on my feet until morning, and I've never been afraid of the dark since.", "Quand j'avais onze ans, ma grand-mère m'a laissé seul dans sa maison pour une nuit. C'était une nuit de lune, et je n'avais pas peur. Je suis allé me coucher avec un livre et un biscuit. C'est le silence qui m'a réveillé. L'horloge de l'entrée, qui ne s'était jamais arrêtée en quarante ans, s'était arrêtée. Puis l'escalier a grincé. Un. Deux. Trois. Je me suis dit que les vieilles maisons font ça. Quatre. Cinq. Il y a eu un froissement derrière ma porte, et la lumière du couloir s'est mise à vaciller. Alors je sors du lit. Je prends la seule arme que j'ai, c'est-à-dire le biscuit. J'ouvre la porte, très lentement, et il y a ce visage, blanc, énorme, à deux centimètres du mien. C'était une oie. Ma grand-mère avait oublié de préciser qu'elle avait une oie. On s'est regardés un moment. Je lui ai donné la moitié du biscuit. Elle a dormi sur mes pieds jusqu'au matin, et depuis, je n'ai plus jamais eu peur du noir."),
      }),
    ],
    mission: {
      titre: "Mission : tu prends l'antenne", lieu: "Le studio, une minute avant minuit", role: "ta productrice",
      lignes: [
        dit("Headphones on. We're live in ten seconds, and I've lost my voice. You're hosting tonight. Don't faint.", "Mets ton casque. On est en direct dans dix secondes, et je n'ai plus de voix. C'est toi qui présentes ce soir. Ne t'évanouis pas."),
        libre("Accueille les auditeurs", "\\b(welcome|good evening|hello|good morning|hi)\\b", "Good evening, and welcome to Small Hours.", "Lovely and warm. Two hundred people have just stopped scrolling.", "Chaleureux à souhait. Deux cents personnes viennent de lâcher leur écran."),
        choix(["Tonight's guest needs no introduction. Without further ado, here's Hamish!", "He's blushing. You can't see it on the radio, but he is.", "Il rougit. À la radio, ça ne se voit pas, mais il rougit."],
          ["Stay tuned: in a moment, a man who fought a goose.", "What a teaser! Nobody's going to bed now.", "Quel teaser ! Plus personne n'ira se coucher."],
          ["!Now I present you a man. He is here.", "A bit dry! Try « Without further ado, here's… »", "Pour annoncer un invité : « Without further ado, here's Hamish! »"]),
        dit("Hamish has been talking about his boat for six minutes. Six. Do something.", "Hamish parle de son bateau depuis six minutes. Six. Fais quelque chose."),
        choix(["Sorry to cut in, Hamish, but speaking of water…", "Smooth. He didn't even notice.", "Tout en douceur. Il n'a rien remarqué."],
          ["Can I just stop you there for a second?", "Polite, firm, perfect.", "Poli, ferme, parfait."],
          ["!Stop. You are too long.", "Ouch! We're live! Try « Sorry to cut in, but… »", "Couper sans blesser : « Sorry to cut in, but… »"]),
        dit("Now ask him the difficult question. Why doesn't he speak to his brother any more?", "Maintenant, pose-lui la question difficile. Pourquoi il ne parle plus à son frère ?"),
        libre("Demande-le-lui avec délicatesse", "\\b(brother)\\b", "Looking back, what happened with your brother?", "« I'd rather not go into that, » he says. Listen to that silence.", "« Je préfère ne pas en parler », dit-il. Écoute ce silence."),
        choix(["(Say nothing. Wait.)", "…« I was wrong, » he says. « I never told him. » Oh, well done. That was the hardest thing in radio.", "…« J'avais tort, dit-il. Je ne le lui ai jamais dit. » Bravo. C'est le plus difficile, à la radio."],
          ["Of course. If he's listening, what would you tell him?", "« …That I kept his fishing rod, » says Hamish. I'm not crying. You're crying.", "« …Que j'ai gardé sa canne à pêche », dit Hamish. Je ne pleure pas. C'est toi qui pleures."],
          ["!But why? Tell me. Tell me why.", "Too hard. Leave the door open, and look the other way.", "Quand quelqu'un dit « I'd rather not… », on n'insiste pas : on attend."]),
        dit("The sponsor! Read this: « Up to eight hours of sleep. » And sound sincere.", "Le sponsor ! Lis ça : « Jusqu'à huit heures de sommeil. » Et aie l'air sincère."),
        choix(["CloudNap: up to eight hours of sleep. Terms and conditions apply.", "I almost believed you. Almost.", "Je t'ai presque cru. Presque."],
          ["CloudNap: it sounds too good to be true, and I've read the small print.", "Ha! They'll never pay us, but it was worth it.", "Ha ! Ils ne nous paieront jamais, mais ça valait le coup."],
          ["!This mattress is a con.", "True, perhaps, but they pay for the heating!", "Con = arnaque. Pas à l'antenne !"]),
        dit("One minute left. Bring us home. Tell them one thing you've learnt since you got off that train.", "Encore une minute. Conclus. Dis-leur une chose que tu as apprise depuis que tu es descendu de ce train."),
        libre("Ta conclusion, à ta façon", "\\b(i|we|you|it)\\b.*\\b(learnt|learned|learn|know|understand|realise|realised|never|listen|speak|words?|english)\\b", "What I've learnt is that you have to listen twice.", "And… we're off air. I've got goosebumps. Do you remember when you couldn't order a coffee?", "Et… on a rendu l'antenne. J'ai la chair de poule. Tu te souviens quand tu ne savais pas commander un café ?"),
        choix(["I do. You're the ones who taught me.", "Stop it, I've got something in my eye. Go. The Studio is at the end of the street, and the light is on.", "Arrête, j'ai une poussière dans l'œil. Vas-y. Le Studio est au bout de la rue, et la lumière est allumée."],
          ["Never have I been so nervous, or so happy.", "An inversion, at midnight, without thinking. You're ready. The Studio is at the end of the street, and the light is on.", "Une inversion, à minuit, sans réfléchir. Tu es prêt. Le Studio est au bout de la rue, et la lumière est allumée."],
          ["!Yes, I remember to not know.", "Nearly! « I do. » Two words are enough.", "« Do you remember…? — I do. » Tout simplement."]),
      ],
    },
  });
})();
