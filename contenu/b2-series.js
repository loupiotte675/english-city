// Vague 5, Brightwell (B2), quartier 2 : les séries. Méghane en regarde six en même temps.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_B2 ||= []).push({
    id: "series", nom: "Les Séries", situation: "Comprendre les vraies voix, sans texte", niveau: "B2",
    guide: "meghane", dessin: "series", couleur: "#9b51e0",
    bonjour: ["Just one more episode. I promise!", "Je dis ça depuis lundi. Installe-toi sur le canapé : ici, on apprend à comprendre les gens qui parlent vite, avec tous les mots qu'ils avalent. C'est LE quartier pour ton but."],
    lecons: [
      lecon("series-1", "Encore un épisode", "I'm used to staying up late", {
        n: [
          note("Deux faux jumeaux. <b>I used to</b> smoke = avant, je fumais (plus maintenant). <b>I'm used to</b> smok<b>ing</b>… = je suis habitué à. Et pour l'habitude qui s'installe : <b>I'm getting used to</b> it (je m'y fais). Le premier parle du passé, les deux autres d'une habitude, avec -ing.", "I'm used to watching films without subtitles.", "J'ai l'habitude de regarder des films sans sous-titres.",
            q("« J'ai l'habitude de me lever tôt » :", "I'm used to getting up early. | I used to get up early. | I use to get up early.", "Be used to + -ing."),
            t("I'm getting used to ___ alone. (live)", "Je m'habitue à vivre seul.", "living")),
          note("Pour les petites manies agaçantes : <b>always + -ing</b>. He's <b>always eating</b> my crisps! (il est toujours en train de…). Et <b>would</b> pour les souvenirs qui se répètent : every Sunday, we <b>would watch</b> cartoons (on regardait).", "You're always falling asleep before the end!", "Tu t'endors toujours avant la fin !",
            t("She's always ___ the remote. (lose)", "Elle perd tout le temps la télécommande.", "losing"),
            q("Every summer, we ___ sleep in the garden.", "would | will | are", "Souvenir répété : would.")),
        ],
        mots: `episode | épisode | The first episode is slow. | Le premier épisode est lent.
binge-watch | regarder d'une traite | We binge-watch it every winter. | On la regarde d'une traite chaque hiver.
stay up late | veiller tard | Don't stay up late tonight. | Ne veille pas tard ce soir.
addictive | addictif | This show is addictive. | Cette série est addictive.
hooked on | accro à | I'm hooked on a Danish series. | Je suis accro à une série danoise.
streaming service | plateforme de streaming | I pay for one streaming service. | Je paie une seule plateforme.
remote control | télécommande | The remote control is under the dog. | La télécommande est sous le chien.
couch potato | flemmard du canapé | I was a real couch potato this weekend. | J'ai été un vrai flemmard ce week-end.
cosy | douillet | It's so cosy in here. | C'est tellement douillet ici.
guilty pleasure | plaisir coupable | Reality TV is my guilty pleasure. | La téléréalité, c'est mon plaisir coupable.
reality TV | téléréalité | He hates reality TV. | Il déteste la téléréalité.
sitcom | comédie de situation | It's a sitcom about a bad hotel. | C'est une comédie sur un mauvais hôtel.
crime drama | série policière | British crime drama is the best. | Les séries policières britanniques sont les meilleures.
soap opera | feuilleton | My gran never misses her soap opera. | Ma mamie ne rate jamais son feuilleton.
pilot episode | épisode pilote | The pilot episode cost a fortune. | L'épisode pilote a coûté une fortune.
series finale | dernier épisode de la série | The series finale made me angry. | Le tout dernier épisode m'a mis en colère.
cancelled after | annulé après | It was cancelled after one season. | Elle a été annulée après une saison.
back-to-back | à la suite | I watched three back-to-back. | J'en ai regardé trois à la suite.
background noise | bruit de fond | I use it as background noise. | Je m'en sers comme bruit de fond.
willpower | volonté | I have no willpower at all. | Je n'ai aucune volonté.
pyjama day | journée en pyjama | Let's have a pyjama day. | Faisons une journée en pyjama.`,
        d: dial("Trois heures du matin", 1.45, "A=meghane,B=sam", `
A | One more? | Encore un ?
B | Meg, it's three in the morning. | Meg, il est trois heures du matin.
A | I'm used to it. I don't need much sleep. | J'ai l'habitude. Je n'ai pas besoin de beaucoup dormir.
B | You fell asleep during the last one. | Tu t'es endormie pendant le dernier.
A | I was resting my eyes. | Je reposais mes yeux.
B | You're always saying that! You missed the murder. | Tu dis toujours ça ! Tu as raté le meurtre.
A | What murder? Who died? | Quel meurtre ? Qui est mort ?
B | You'd know if you hadn't been snoring. | Tu le saurais si tu n'avais pas ronflé.
A | Right. Play it again. From the beginning. | Bon. Remets-le. Depuis le début.`,
          `What did Méghane miss? | The murder | The beginning | Nothing
Que va-t-il se passer ensuite ? | Ils vont revoir l'épisode | Ils vont dormir | Sam va partir`),
        l: lect("Pourquoi « encore un » ?", "Why is it so hard to stop at one episode? The answer is in the last ninety seconds. Writers have known for a century that people hate an unfinished story. In the 1930s, radio shows ended with the hero hanging from a cliff, and listeners came back the following week. Now there is no following week. The next episode starts by itself after five seconds, and our tired brain has to make an effort to say no, instead of making an effort to say yes. The trick is simple: stop in the middle. If you turn it off twenty minutes into an episode, nothing is hanging from anything. You'll sleep better, and the cliff will still be there tomorrow.", "Pourquoi est-ce si dur de s'arrêter à un épisode ? La réponse est dans les quatre-vingt-dix dernières secondes. Les scénaristes savent depuis un siècle que les gens détestent les histoires inachevées. Dans les années 1930, les feuilletons radio se terminaient avec le héros accroché à une falaise, et les auditeurs revenaient la semaine suivante. Aujourd'hui, il n'y a plus de semaine suivante. L'épisode d'après démarre tout seul au bout de cinq secondes, et notre cerveau fatigué doit faire un effort pour dire non, au lieu de faire un effort pour dire oui. L'astuce est simple : s'arrêter au milieu. Si vous éteignez au bout de vingt minutes d'épisode, personne n'est accroché à rien. Vous dormirez mieux, et la falaise sera encore là demain.",
          `What is the author's advice? | Stop in the middle of an episode | Watch only old shows | Turn off your phone
Qu'est-ce qui a changé depuis la radio ? | La suite arrive tout de suite | Les histoires sont plus longues | Les héros ne meurent plus`),
      }),
      lecon("series-2", "Gonna, wanna, gotta", "What are you gonna do?", {
        n: [
          note("Dans les séries, personne ne dit « going to ». On entend <b>gonna</b> (going to), <b>wanna</b> (want to), <b>gotta</b> (have got to = devoir), <b>lemme</b> (let me), <b>dunno</b> (don't know). Tu dois les <b>comprendre</b>, mais tu ne les écris pas dans un mail. Comme « chais pas » et « y a » en français.", "I'm gonna tell him everything.", "Je vais tout lui dire.",
            q("« I gotta go » veut dire :", "Il faut que j'y aille | J'ai eu un go | Je veux y aller", "Gotta = have got to."),
            e("Écris la version correcte : I dunno.", "I don't know | I do not know", "« Je ne sais pas »")),
          note("Les Anglais collent les mots. Une consonne finale saute sur la voyelle suivante : <b>pick it up</b> → « pi-ki-teup ». <b>Did you</b> → « didjou ». <b>What do you</b> → « ouatdjou ». <b>Could have</b> → « coudeuv ». Quand tu n'entends rien, répète le son dans ta tête : souvent, c'étaient trois mots connus.", "What do you want to do about it?", "Qu'est-ce que tu veux faire ?",
            q("Tu entends « didjou siit ». C'est :", "Did you see it? | Do you eat it? | Did he sit?"),
            q("Tu entends « tèlim ». C'est :", "Tell him | Tell me | Tally", "Le h de him disparaît très souvent.")),
        ],
        mots: `gonna | aller (going to, à l'oral) | It's gonna be fine. | Ça va bien se passer.
wanna | vouloir (want to, à l'oral) | Do you wanna come in? | Tu veux entrer ?
gotta | devoir (have got to, à l'oral) | I gotta go now. | Il faut que j'y aille.
dunno | sais pas (à l'oral) | I dunno, ask your mum. | Je sais pas, demande à ta mère.
kinda | un peu, genre (kind of) | I'm kinda busy. | Je suis un peu occupé.
gimme | donne-moi (à l'oral) | Gimme a second. | Donne-moi une seconde.
lemme | laisse-moi (à l'oral) | Lemme see that. | Laisse-moi voir ça.
come on | allez | Come on, open the door! | Allez, ouvre la porte !
hang on | attends | Hang on, what did you say? | Attends, tu as dit quoi ?
no big deal | pas grave | It's no big deal. | Ce n'est pas grave.
what's up | quoi de neuf, qu'est-ce qu'il y a | What's up with you today? | Qu'est-ce que tu as aujourd'hui ?
you're kidding | tu plaisantes | You're kidding, right? | Tu plaisantes, hein ?
seriously | sérieusement | Are you seriously leaving? | Tu pars, sérieusement ?
get out of here | va-t'en, arrête (tes bêtises) | Get out of here before he comes back. | Va-t'en avant qu'il revienne.
shut up | tais-toi (pas poli) | Shut up, I'm listening. | Tais-toi, j'écoute.
mess up | gâcher, se planter | I always mess up. | Je me plante toujours.
freak out | paniquer, péter un câble | Don't freak out, OK? | Ne panique pas, d'accord ?
screwed | fichu, foutu (familier) | If she finds out, we're screwed. | Si elle l'apprend, on est foutus.
mate | mon pote (UK) | All right, mate? | Ça va, mon pote ?
dude | mec (US) | Dude, that's my car. | Mec, c'est ma voiture.
buddy | mon vieux, pote (US) | Listen, buddy, I've had a bad day. | Écoute, mon vieux, j'ai eu une sale journée.
reckon | penser, croire (UK) | I reckon he's lying. | Je crois qu'il ment.
that's it | ça suffit, c'est tout | That's it, I'm calling the police. | Ça suffit, j'appelle la police.`,
        d: dial("La scène du garage", 1.5, "A=jack,B=ruby", `
A | We gotta tell him. | Faut qu'on lui dise.
B | Are you kidding? He's gonna freak out! | Tu plaisantes ? Il va péter un câble !
A | He's gonna find out anyway. It's his car! | Il va l'apprendre de toute façon. C'est sa voiture !
B | Hang on. Lemme think. | Attends. Laisse-moi réfléchir.
A | You wanna say it was a deer? | Tu veux dire que c'était un cerf ?
B | In a garage, Jack? | Dans un garage, Jack ?
A | I dunno! A small one! | Je sais pas, moi ! Un petit !
B | We're so screwed. | On est vraiment foutus.`,
          `What have they done? | Damaged someone's car | Killed a deer | Lost some keys
Que propose Jack ? | D'accuser un cerf | De réparer | De s'enfuir`),
        r: redac("Du parlé à l'écrit", 60, "Your friend left you this voicemail: « Hey, it's me, I'm gonna be late, I gotta fix the car, dunno how long it's gonna take, you wanna start without me? » Écris un mail poli à ton chef qui dit la même chose : annonce le retard, la raison, la durée inconnue, propose de commencer sans toi. Aucun gonna, wanna, gotta !", [
          ["Annonce le retard", "\\b(late|delayed|delay)\\b", "I'm afraid I'm going to be late."],
          ["Donne la raison avec have to / need to", "\\b(have to|need to|must|had to)\\b", "I have to repair my car."],
          ["Dis que tu ne connais pas la durée", "\\b(do not know|am not sure|not sure|can ?not say|no idea)\\b", "I don't know how long it will take."],
          ["Propose de commencer sans toi", "\\b(start|begin|carry on|go ahead)\\b.*\\bwithout me\\b|\\bwithout me\\b", "Please start the meeting without me."],
        ], "Dear Ms Lane, I'm afraid I'm going to be late this morning. My car broke down on the way, and I have to wait for a mechanic. I don't know exactly how long it will take, but I hope to be at the office before eleven. Would you like to start the meeting without me? I'll read the notes as soon as I arrive. I'm sorry for the inconvenience. Kind regards, Tom", "Chère madame Lane, je crains d'être en retard ce matin. Ma voiture est tombée en panne en route, et je dois attendre un mécanicien. Je ne sais pas exactement combien de temps ça va prendre, mais j'espère être au bureau avant onze heures. Voulez-vous commencer la réunion sans moi ? Je lirai les notes dès mon arrivée. Je suis désolé pour le dérangement. Cordialement, Tom"),
      }),
      lecon("series-3", "Elle a nié, il a promis", "He denied stealing it", {
        n: [
          note("Pour rapporter plus finement que « he said » : <b>promise / refuse / threaten / offer + to</b> : He <b>promised to call</b>. <b>Deny / admit / suggest + -ing</b> : She <b>denied taking</b> it. <b>Warn / advise / remind + personne + to</b> : He <b>warned me not to go</b>.", "She denied breaking the vase.", "Elle a nié avoir cassé le vase.",
            q("Complete: He admitted ___ the money.", "taking | to take | take", "Admit + -ing."),
            q("Complete: She promised ___ back.", "to come | coming | come", "Promise + to.")),
          note("Quand on rapporte, le décor bouge aussi : tomorrow → <b>the next day</b>, yesterday → <b>the day before</b>, here → <b>there</b>, now → <b>then</b>, this → <b>that</b>. Et les modaux : can → <b>could</b>, must → <b>had to</b>. Should et might ne bougent pas.", "He said he would leave the next day.", "Il a dit qu'il partirait le lendemain.",
            q("« I'll do it tomorrow. » → She said…", "she would do it the next day | she will do it tomorrow | she did it the next day"),
            t("\"I must go.\" → He said he ___ to go.", "Il a dit qu'il devait partir.", "had")),
        ],
        mots: `deny doing | nier avoir fait | He will deny doing it. | Il niera l'avoir fait.
admit doing | avouer avoir fait | I'd never admit doing that. | Je n'avouerais jamais avoir fait ça.
accuse me of | m'accuser de | They can't accuse me of lying. | Ils ne peuvent pas m'accuser de mentir.
beg | supplier | I beg you, don't tell her. | Je t'en supplie, ne lui dis pas.
swear to | jurer de | I swear to tell the truth. | Je jure de dire la vérité.
refuse to answer | refuser de répondre | I refuse to answer that. | Je refuse de répondre à ça.
urge | pousser, exhorter | I urge you to be careful. | Je vous supplie d'être prudent.
encourage | encourager | They encourage her to leave. | Ils l'encouragent à partir.
forbid | interdire | I forbid you to see him! | Je t'interdis de le voir !
command | ordonner, ordre | It wasn't a request, it was a command. | Ce n'était pas une demande, c'était un ordre.
lie to | mentir à | Don't lie to me! | Ne me mens pas !
liar | menteur | You're a terrible liar. | Tu mens très mal.
keep a secret | garder un secret | Can you keep a secret? | Tu sais garder un secret ?
affair | liaison, affaire | Everyone knows about the affair. | Tout le monde est au courant de la liaison.
cheat on | tromper (en couple) | Did he cheat on her? | Il l'a trompée ?
break up with | rompre avec | I'm going to break up with him. | Je vais rompre avec lui.
make up with | se réconcilier avec | She wants to make up with her sister. | Elle veut se réconcilier avec sa sœur.
forgive | pardonner | I'll never forgive you. | Je ne te pardonnerai jamais.
grudge | rancune | He's had a grudge for years. | Il a une rancune depuis des années.
blackmail | faire chanter, chantage | It's blackmail! | C'est du chantage !
inherit | hériter | She'll inherit the hotel. | Elle va hériter de l'hôtel.
half-brother | demi-frère | I have a half-brother in Texas. | J'ai un demi-frère au Texas.
long-lost | perdu de vue depuis longtemps | He's her long-lost cousin. | C'est son cousin perdu de vue depuis longtemps.`,
        d: dial("Previously on Silver Lake", 1.45, "A=meghane,B=liam", `
A | OK, quick summary. Vanessa accused Brad of stealing the will. | Bon, petit résumé. Vanessa a accusé Brad d'avoir volé le testament.
B | And did he? | Et il l'a fait ?
A | He denied it. But his half-brother admitted hiding it in a boat. | Il a nié. Mais son demi-frère a avoué l'avoir caché dans un bateau.
B | Why? | Pourquoi ?
A | Because the grandmother had threatened to give everything to the dog. | Parce que la grand-mère avait menacé de tout donner au chien.
B | Which dog? | Quel chien ?
A | The dog who's in love with the neighbour's cat. Keep up, Liam! | Le chien qui est amoureux de la chatte du voisin. Suis un peu, Liam !
B | You warned me not to start this series, didn't you? | Tu m'avais prévenu de ne pas commencer cette série, non ?
A | No. I begged you to. | Non. Je t'ai supplié de le faire.`,
          `Who hid the will? | Brad's half-brother | Vanessa | The dog
Pourquoi l'a-t-il caché ? | La grand-mère voulait tout donner au chien | Pour faire chanter Vanessa | Il voulait vendre le bateau`),
        l: lect("Résumé de la saison 1", "Silver Lake, season one. When rich hotel owner Dolores Crane falls into the lake on her eightieth birthday, everyone is sad, and nobody is surprised. Her son Brad swears that he was in the kitchen. Her daughter Vanessa admits arguing with her the day before, but denies being near the water. The gardener refuses to answer any questions at all. Then a young woman arrives with a suitcase and a birth certificate, and announces that she is Dolores's granddaughter. The family urge her to leave. She promises to stay. In the final episode, the police find a wet pair of shoes in the kitchen, and Dolores's favourite chair begins to move by itself. Season two starts in March, and so, apparently, does Dolores.", "Silver Lake, saison un. Quand la riche propriétaire d'hôtel Dolores Crane tombe dans le lac le jour de ses quatre-vingts ans, tout le monde est triste, et personne n'est surpris. Son fils Brad jure qu'il était dans la cuisine. Sa fille Vanessa avoue s'être disputée avec elle la veille, mais nie avoir été près de l'eau. Le jardinier refuse de répondre à la moindre question. Puis une jeune femme arrive avec une valise et un acte de naissance, et annonce qu'elle est la petite-fille de Dolores. La famille la pousse à partir. Elle promet de rester. Dans le dernier épisode, la police trouve une paire de chaussures mouillées dans la cuisine, et le fauteuil préféré de Dolores se met à bouger tout seul. La saison deux démarre en mars, et Dolores aussi, apparemment.",
          `Who becomes a suspect at the end? | Brad, because of the wet shoes | The gardener | The granddaughter
Que suggère la dernière phrase ? | Dolores n'est peut-être pas morte | La série s'arrête | Dolores a une sœur`),
      }),
      lecon("series-4", "Arrête de parler / arrête-toi pour parler", "stop doing, stop to do", {
        n: [
          note("Certains verbes changent de sens selon la suite. <b>Stop smoking</b> = arrêter de fumer ; <b>stop to smoke</b> = s'arrêter pour fumer. <b>Remember locking</b> = se souvenir d'avoir fermé ; <b>remember to lock</b> = penser à fermer. En gros : <b>-ing</b> regarde en arrière, <b>to</b> regarde devant.", "I remember meeting him in Dublin.", "Je me souviens de l'avoir rencontré à Dublin.",
            q("« N'oublie pas d'appeler Zoe » :", "Remember to call Zoe. | Remember calling Zoe. | Remember call Zoe.", "Devant nous → to."),
            t("Stop ___! I can't hear. (talk)", "Arrête de parler ! Je n'entends rien.", "talking")),
          note("<b>Try to open</b> it = essaie d'ouvrir (c'est dur). <b>Try opening</b> the window = essaie d'ouvrir la fenêtre (pour voir si ça aide). <b>Forget</b> marche comme remember. <b>Regret telling</b> = regretter d'avoir dit ; <b>I regret to tell you</b> = j'ai le regret de vous annoncer.", "Try turning it off and on again.", "Essaie de l'éteindre et de le rallumer.",
            q("Your friend can't sleep. You suggest:", "Try drinking warm milk. | Try to drinking warm milk. | Try drink warm milk.", "Une idée à tester : -ing."),
            q("« I'll never forget seeing her » veut dire :", "Je n'oublierai jamais le moment où je l'ai vue | Je n'oublierai pas de la voir | J'ai oublié de la voir")),
        ],
        mots: `give up doing | arrêter de faire | I can't give up doing this. | Je n'arrive pas à arrêter de faire ça.
can't help | ne pas pouvoir s'empêcher de | I can't help laughing. | Je ne peux pas m'empêcher de rire.
feel like | avoir envie de | I don't feel like talking. | Je n'ai pas envie de parler.
end up doing | finir par faire | We always end up doing nothing. | On finit toujours par ne rien faire.
it's no use | ça ne sert à rien de | It's no use crying. | Ça ne sert à rien de pleurer.
can't afford to | ne pas pouvoir se permettre de | We can't afford to lose. | On ne peut pas se permettre de perdre.
tend to | avoir tendance à | I tend to forget names. | J'ai tendance à oublier les noms.
bother to | prendre la peine de | He didn't bother to call. | Il n'a pas pris la peine d'appeler.
fail to | ne pas réussir à, omettre de | If you fail to pay, they'll come. | Si tu ne paies pas, ils viendront.
willing to | prêt à, disposé à | I'm willing to help. | Je suis prêt à aider.
eager to | impatient de | She's eager to start. | Elle est impatiente de commencer.
reluctant to | réticent à | He's reluctant to talk. | Il est réticent à parler.
tempted to | tenté de | I'm tempted to say yes. | Je suis tenté de dire oui.
bound to | sûr de, forcément | It's bound to happen. | Ça va forcément arriver.
fancy | avoir envie de (UK) | Do you fancy a pizza? | Tu as envie d'une pizza ?
risk losing | risquer de perdre | We can't risk losing her. | On ne peut pas risquer de la perdre.
practise | s'entraîner | Practise saying it out loud. | Entraîne-toi à le dire à voix haute.
out loud | à voix haute | Read it out loud. | Lis-le à voix haute.
put up with | supporter | I can't put up with that noise. | Je ne supporte pas ce bruit.
look forward | attendre avec impatience | We look forward to seeing you. | On a hâte de te voir.
procrastinate | remettre à plus tard | I procrastinate all day. | Je remets tout à plus tard toute la journée.
resist | résister | I can't resist chocolate. | Je ne résiste pas au chocolat.
temptation | tentation | The temptation was too strong. | La tentation était trop forte.`,
        d: dial("Le four de Kira", 1.45, "A=meghane,B=kira", `
A | Kira, do you remember locking the door? | Kira, tu te souviens d'avoir fermé la porte à clé ?
B | Yes. I even stopped to check. | Oui. Je me suis même arrêtée pour vérifier.
A | And did you remember to turn off the oven? | Et tu as pensé à éteindre le four ?
B | I remember thinking about it. | Je me souviens d'y avoir pensé.
A | Kira! | Kira !
B | Try calling the neighbour. | Essaie d'appeler le voisin.
A | I've tried to call him. He never answers. | J'ai essayé de l'appeler. Il ne répond jamais.
B | We're gonna miss the finale, aren't we? | On va rater le dernier épisode, hein ?
A | Run. I'll never forget missing it because of a lasagne. | Cours. Je n'oublierai jamais de l'avoir raté à cause de lasagnes.`,
          `What did Kira probably forget? | To turn off the oven | To lock the door | To call the neighbour
Où vont-elles aller ? | Elles rentrent vérifier le four | Au cinéma | Chez le voisin`),
        r: redac("Mes mauvaises habitudes", 70, "Write about your bad habits. Dis ce que tu n'arrives pas à t'empêcher de faire (can't help + -ing), ce que tu as arrêté de faire (stop / give up + -ing), ce que tu oublies souvent de faire (forget to), et une solution à tester (try + -ing).", [
          ["Can't help ou can't resist + -ing", "\\b(can ?not help|can ?not stop|can ?not resist|keep) \\w+ing\\b", "I can't help checking my phone."],
          ["Stop ou give up + -ing", "\\b(stop|stopped|give up|gave up|given up|quit) (\\w+ )?\\w+ing\\b", "I've stopped eating in bed."],
          ["Forget to ou remember to", "\\b(forget|forgot|remember|remembered) to \\w+", "I always forget to drink water."],
          ["Try + -ing", "\\b(try|trying|tried) (\\w+ )?\\w+ing\\b", "I'm going to try leaving my phone in the kitchen."],
        ], "I can't help checking my phone, even when nobody has written to me. I check it in the lift, in the bath and, I admit, at red lights. I've given up eating biscuits in bed, but only because of the mice. I also tend to procrastinate: I forget to pay my bills, and then I remember paying them twice! My sister suggested a solution. I'm going to try leaving my phone in the kitchen at night. If it works, I'll be a new man. If it doesn't, I'll end up sleeping in the kitchen.", "Je ne peux pas m'empêcher de regarder mon téléphone, même quand personne ne m'a écrit. Je le regarde dans l'ascenseur, dans le bain et, je l'avoue, aux feux rouges. J'ai arrêté de manger des biscuits au lit, mais seulement à cause des souris. J'ai aussi tendance à tout remettre à plus tard : j'oublie de payer mes factures, et ensuite je me souviens de les avoir payées deux fois ! Ma sœur a proposé une solution. Je vais essayer de laisser mon téléphone dans la cuisine la nuit. Si ça marche, je serai un homme nouveau. Sinon, je finirai par dormir dans la cuisine."),
      }),
      lecon("series-5", "Dans dix ans, tout aura changé", "By then, I'll have finished", {
        n: [
          note("Le futur « déjà fini » : <b>will have + participe</b>. By Friday, I <b>will have watched</b> it all = d'ici vendredi, j'<i>aurai tout regardé</i>. Exactement notre futur antérieur ! Le mot-clé : <b>by</b> (d'ici, avant).", "By midnight, they'll have left the country.", "D'ici minuit, ils auront quitté le pays.",
            t("By next week, she will ___ finished it.", "D'ici la semaine prochaine, elle l'aura fini.", "have"),
            q("« D'ici » se dit :", "by | until | since", "By Friday = avant vendredi.")),
          note("Le futur « en plein milieu » : <b>will be + -ing</b>. At nine, I <b>will be watching</b> the finale: don't call! (je serai en train de). C'est aussi une façon polie de demander les projets : <b>Will you be using</b> the car tonight?", "This time tomorrow, I'll be flying to Boston.", "Demain à cette heure-ci, je serai dans l'avion pour Boston.",
            t("Don't call at 8. I'll be ___ dinner. (have)", "N'appelle pas à 8 h. Je serai en train de dîner.", "having"),
            q("Which one is polite?", "Will you be using the car tonight? | Use you the car tonight? | You use the car tonight or what?")),
        ],
        mots: `by then | d'ici là | It'll be too late by then. | Il sera trop tard d'ici là.
by the end of | d'ici la fin de | I'll know by the end of the day. | Je saurai d'ici la fin de la journée.
this time tomorrow | demain à cette heure-ci | This time tomorrow, you'll be free. | Demain à cette heure-ci, tu seras libre.
in ten years' time | dans dix ans | Where will you be in ten years' time? | Où seras-tu dans dix ans ?
prediction | prédiction | Here's my prediction. | Voici ma prédiction.
theory | théorie | I have a theory about the cat. | J'ai une théorie sur le chat.
fan theory | théorie de fans | The fan theory was right! | La théorie des fans était juste !
speculate | faire des suppositions | We can only speculate. | On ne peut que faire des suppositions.
time travel | voyage dans le temps | I don't understand time travel. | Je ne comprends rien au voyage dans le temps.
spaceship | vaisseau spatial | Their spaceship is out of milk. | Leur vaisseau n'a plus de lait.
alien | extraterrestre | The alien speaks perfect English. | L'extraterrestre parle un anglais parfait.
planet | planète | They land on a purple planet. | Ils atterrissent sur une planète violette.
universe | univers | We're alone in the universe. | On est seuls dans l'univers.
extinct | disparu, éteint (espèce) | Bees will be extinct. | Les abeilles auront disparu.
invade | envahir | They plan to invade on Tuesday. | Ils prévoient d'envahir mardi.
wizard | magicien, sorcier | The wizard has lost his keys. | Le sorcier a perdu ses clés.
curse | malédiction, maudire | The curse lasts a hundred years. | La malédiction dure cent ans.
kingdom | royaume | He left his kingdom for a pizza. | Il a quitté son royaume pour une pizza.
throne | trône | Nobody wants the throne. | Personne ne veut du trône.
battle | bataille | The battle lasts two episodes. | La bataille dure deux épisodes.
sword | épée | That sword is older than you. | Cette épée est plus vieille que toi.
immortal | immortel | Being immortal is boring. | C'est ennuyeux d'être immortel.
post-apocalyptic | post-apocalyptique | It's a post-apocalyptic love story. | C'est une histoire d'amour post-apocalyptique.
spin-off | série dérivée | They're making a spin-off. | Ils préparent une série dérivée.`,
        d: dial("La théorie de Priya", 1.5, "A=priya,B=callum", `
A | By the end of the season, the king will have died. | D'ici la fin de la saison, le roi sera mort.
B | Impossible. He's immortal. | Impossible. Il est immortel.
A | That's what they want you to think. My theory is that he's a robot. | C'est ce qu'ils veulent te faire croire. Ma théorie, c'est que c'est un robot.
B | In the Middle Ages? | Au Moyen Âge ?
A | Time travel, Callum! In the finale, he'll be driving a spaceship. | Le voyage dans le temps, Callum ! Dans le dernier épisode, il conduira un vaisseau.
B | And the wizard? | Et le sorcier ?
A | The wizard's his grandson. Obviously. | Le sorcier, c'est son petit-fils. Évidemment.
B | You need to get out more. | Il faut que tu sortes plus.
A | This time next week, you'll be apologising. | La semaine prochaine à cette heure-ci, tu t'excuseras.`,
          `What does Priya think the king is? | A robot | A ghost | A wizard
Que veut dire « You need to get out more » ? | Tu regardes trop la télé | Tu dois quitter la pièce | Tu as raison`),
        l: lect("La télé en 2050", "What will we be watching in 2050? We asked three writers. According to the first, actors will have disappeared, or at least the expensive ones. Computers will be producing a different series for each person, with your favourite face in the leading role. The second disagrees. 'People don't watch stories alone,' she says. 'They watch them so that they can argue about them at work. If everyone has a different ending, there's nothing left to argue about.' The third, who has been writing soap operas for forty years, laughed for a long time. 'In 2050, the technology will have changed completely,' he said. 'And in the first scene, a woman will be standing in a kitchen, and a man will come in, and he'll be lying.'", "Que regarderons-nous en 2050 ? Nous avons interrogé trois scénaristes. Selon le premier, les acteurs auront disparu, du moins les plus chers. Des ordinateurs produiront une série différente pour chaque personne, avec votre visage préféré dans le rôle principal. La deuxième n'est pas d'accord. « Les gens ne regardent pas des histoires tout seuls », dit-elle. « Ils les regardent pour pouvoir se disputer à leur sujet au travail. Si chacun a une fin différente, il n'y a plus rien à se disputer. » Le troisième, qui écrit des feuilletons depuis quarante ans, a ri longtemps. « En 2050, la technologie aura complètement changé », a-t-il dit. « Et dans la première scène, une femme sera debout dans une cuisine, un homme entrera, et il mentira. »",
          `Why does the second writer disagree? | People want to share the same story | Computers are too slow | Actors are cheap
Que veut dire le troisième scénariste ? | Les histoires humaines ne changent pas | Les cuisines vont disparaître | La télé va mourir`),
      }),
      lecon("series-6", "Les verbes à rallonge", "She talked him out of it", {
        n: [
          note("Les séries sont pleines de <b>verbes à particule</b>. La particule donne souvent la couleur : <b>up</b> = jusqu'au bout (<b>eat up</b>), <b>out</b> = dehors, au grand jour (<b>find out</b>, <b>come out</b>), <b>off</b> = séparation (<b>break off</b>), <b>on</b> = on continue (<b>carry on</b>). Quand tu ne connais pas le verbe, devine avec la particule.", "The truth will come out.", "La vérité finira par éclater.",
            q("« Drink up! » veut dire :", "Finis ton verre ! | Bois debout ! | Commence à boire !", "Up = jusqu'au bout."),
            q("« Go on » veut dire :", "Continue | Pars | Monte", "On = on continue.")),
          note("Avec un pronom (it, him, them), il se met <b>au milieu</b> : turn <b>it</b> off, let <b>me</b> down. Avec un nom, tu choisis : turn off the light = turn the light off. Mais les verbes à deux particules ne se coupent jamais : put up with <b>it</b>, get away with <b>it</b>.", "I can't figure it out.", "Je n'arrive pas à comprendre.",
            q("Which is correct?", "Turn it off! | Turn off it! | Off turn it!", "Le pronom au milieu."),
            o("Je ne supporte plus ça.", "I can't put up with it anymore")),
        ],
        mots: `come out | être révélé ; sortir | The truth will come out. | La vérité finira par éclater.
cover up | étouffer, dissimuler | They tried to cover up the accident. | Ils ont essayé d'étouffer l'accident.
make up | inventer | Don't make up stories. | N'invente pas d'histoires.
back off | reculer, lâcher l'affaire | Back off, he's mine! | Recule, il est à moi !
hang out | traîner, passer du temps | They hang out at the pool. | Ils traînent à la piscine.
hook up with | sortir avec (familier) | Did she hook up with the doctor? | Elle est sortie avec le médecin ?
ask her out | l'inviter à sortir | Just ask her out! | Il suffit de l'inviter à sortir !
fall out with | se brouiller avec | I don't want to fall out with you. | Je ne veux pas me brouiller avec toi.
stand up to | tenir tête à | You must stand up to him. | Tu dois lui tenir tête.
stand someone up | poser un lapin | You can't stand someone up twice! | On ne pose pas un lapin deux fois !
back down | céder | She'll never back down. | Elle ne cédera jamais.
turn against | se retourner contre | His own men turn against him. | Ses propres hommes se retournent contre lui.
wind him up | le faire marcher | Don't wind him up. | Ne le fais pas marcher.
open up | se confier | He finally wants to open up. | Il veut enfin se confier.
bottle up | refouler | Don't bottle up your feelings. | Ne refoule pas tes sentiments.
split up | se séparer | We should split up and look for her. | On devrait se séparer et la chercher.
run away | s'enfuir | Let's run away together! | Enfuyons-nous ensemble !
sneak out | sortir en douce | They sneak out at midnight. | Ils sortent en douce à minuit.
hand over | remettre, donner | Hand over the money. | Donnez-moi l'argent.
set me up | me piéger | They set me up! | Ils m'ont piégé !
give in | céder, craquer | I won't give in. | Je ne céderai pas.
turn you in | vous dénoncer | I should turn you in. | Je devrais vous dénoncer.
blow it | tout gâcher | This is your last chance, don't blow it. | C'est ta dernière chance, ne gâche pas tout.
pull it off | y arriver (contre toute attente) | Can we pull it off? | On peut y arriver ?`,
        d: dial("Le casse du siècle", 1.5, "A=marcus,B=zoe,C=callum", `
A | OK, team. We sneak in at midnight, we take the painting, we split up. | OK, l'équipe. On entre en douce à minuit, on prend le tableau, on se sépare.
B | And if the guard turns up? | Et si le gardien débarque ?
A | Callum asks him out. | Callum l'invite à sortir.
C | Why me? | Pourquoi moi ?
B | You've got nice eyes. | Tu as de beaux yeux.
C | What if he stands me up? | Et s'il me pose un lapin ?
A | Then we call the whole thing off. | Alors on annule tout.
B | We'll never pull it off. | On n'y arrivera jamais.
C | I've bought flowers, just in case. | J'ai acheté des fleurs, au cas où.`,
          `What is Callum's job? | To distract the guard | To steal the painting | To drive the car
Que penser de Callum à la fin ? | Il prend son rôle très au sérieux | Il a peur | Il veut dénoncer l'équipe`),
        r: redac("Le résumé de la saison", 80, "Invent the summary of a TV series season. Présente deux personnages, un secret, une trahison ou une dispute, et une fin à suspense. Utilise au moins trois verbes à particule (find out, break up, run away…).", [
          ["Présente les personnages", "\\b(is|are) (a|an|the|two|his|her|best|\\w+)\\b", "Lena is a young lawyer."],
          ["Un secret découvert (find out, turn out, come out)", "\\b(find|finds|found|turns?|turned|comes?|came|figures?|figured) (it )?out\\b|\\bdiscovers?\\b", "She finds out that her boss is a thief."],
          ["Une dispute ou une séparation", "\\b(break|breaks|broke|splits?|falls?|fell|turns?|runs?|ran|backs?|stands?|walks?|gives?|gave) (up|out|against|away|down|in)\\b", "They break up in episode four."],
          ["Une fin à suspense", "\\b(suddenly|but then|in the (final|last)|at the end|the last|finale|someone|nobody knows)\\b", "In the last scene, someone knocks at the door."],
        ], "Lena is a young lawyer in Chicago, and Max is a cook who talks too much. They hang out every evening in his restaurant. In episode two, Lena finds out that the restaurant belongs to the man she is trying to send to prison. She doesn't tell Max, and of course the truth comes out at the worst moment, at their own wedding. They break up in front of a hundred guests and a very expensive cake. Max runs away to Alaska. In the final episode, Lena receives a box with no address. Inside, there is a recipe, a key, and a photo of someone who has been dead for ten years.", "Lena est une jeune avocate de Chicago, et Max est un cuisinier qui parle trop. Ils passent toutes leurs soirées dans son restaurant. Dans l'épisode deux, Lena découvre que le restaurant appartient à l'homme qu'elle essaie d'envoyer en prison. Elle ne le dit pas à Max, et bien sûr la vérité éclate au pire moment, à leur propre mariage. Ils se séparent devant cent invités et un gâteau très cher. Max s'enfuit en Alaska. Dans le dernier épisode, Lena reçoit une boîte sans adresse. À l'intérieur, il y a une recette, une clé, et la photo de quelqu'un qui est mort depuis dix ans."),
      }),
      lecon("series-7", "Si j'étais parti, je serais riche", "mixed conditionals", {
        n: [
          note("On peut mélanger hier et aujourd'hui. Cause passée, effet présent : If I <b>had taken</b> that job, I <b>would be</b> rich now. (« si j'<i>avais pris</i> ce poste, je <i>serais</i> riche »). Comme en français : chaque moitié garde son propre temps.", "If she hadn't left, we'd be married now.", "Si elle n'était pas partie, on serait mariés aujourd'hui.",
            q("If I had slept, I ___ tired now.", "wouldn't be | wouldn't have been | won't be", "Effet maintenant : would + verbe."),
            t("If you had listened, we wouldn't ___ lost now.", "Si tu avais écouté, on ne serait pas perdus.", "be")),
          note("À l'envers : un trait permanent, un effet passé. If I <b>were</b> braver, I <b>would have told</b> her (si j'<i>étais</i> plus courageux, je lui <i>aurais dit</i>). Remarque <b>were</b> partout, même avec I et he : c'est la forme soignée après if.", "If I weren't so shy, I would have asked her out.", "Si je n'étais pas si timide, je l'aurais invitée.",
            q("If he were honest, he ___ us yesterday.", "would have told | would tell | will tell", "Effet hier : would have."),
            q("Which one sounds more careful?", "If I were you | If I was being you | If I am you")),
        ],
        mots: `soulmate | âme sœur | You're my soulmate. | Tu es mon âme sœur.
crush on | béguin pour | I had a crush on my teacher. | J'avais le béguin pour mon prof.
heartbroken | le cœur brisé | He was heartbroken. | Il avait le cœur brisé.
get over | se remettre de | She can't get over him. | Elle ne se remet pas de lui.
propose to | demander en mariage | He's going to propose to her. | Il va la demander en mariage.
engagement ring | bague de fiançailles | The engagement ring is in the soup. | La bague de fiançailles est dans la soupe.
fiancé | fiancé | Her fiancé isn't who he says he is. | Son fiancé n'est pas celui qu'il prétend.
honeymoon | lune de miel | The honeymoon was a disaster. | La lune de miel a été un désastre.
divorce | divorce, divorcer | They're getting a divorce. | Ils divorcent.
ex-husband | ex-mari | My ex-husband lives upstairs. | Mon ex-mari habite au-dessus.
stepmother | belle-mère (nouvelle femme du père) | Her stepmother is younger than her. | Sa belle-mère est plus jeune qu'elle.
in-laws | beaux-parents | My in-laws are coming for a month. | Mes beaux-parents viennent pour un mois.
pregnant | enceinte | She's pregnant with twins. | Elle est enceinte de jumeaux.
adopt | adopter | They want to adopt a child. | Ils veulent adopter un enfant.
orphan | orphelin | The hero is always an orphan. | Le héros est toujours orphelin.
lonely | seul (triste) | I feel lonely at Christmas. | Je me sens seul à Noël.
fate decides | le destin décide | Sometimes fate decides for us. | Parfois, le destin décide pour nous.
missed opportunity | occasion manquée | It was a missed opportunity. | C'était une occasion manquée.
turning point | tournant | That night was a turning point. | Cette nuit-là a été un tournant.
start over | recommencer à zéro | I want to start over in Canada. | Je veux repartir de zéro au Canada.
second chance | deuxième chance | Everyone deserves a second chance. | Tout le monde mérite une deuxième chance.
parallel | parallèle | In a parallel world, I'm a chef. | Dans un monde parallèle, je suis chef.
meant to be | fait pour ça, écrit | It wasn't meant to be. | Ce n'était pas écrit.
move on | tourner la page | It's time to move on. | Il est temps de tourner la page.`,
        d: dial("Le train de 8 h 04", 1.5, "A=meghane,B=owen", `
A | If you had missed that train, where would you be now? | Si tu avais raté ce train, tu serais où maintenant ?
B | At home, asleep. Not here watching romantic comedies with you. | Chez moi, au lit. Pas ici à regarder des comédies romantiques avec toi.
A | But you wouldn't have met Clara! | Mais tu n'aurais pas rencontré Clara !
B | Clara left me in May. | Clara m'a quitté en mai.
A | OK, but if she hadn't left you, you wouldn't have a dog. | D'accord, mais si elle ne t'avait pas quitté, tu n'aurais pas de chien.
B | The dog bites me, Méghane. | Le chien me mord, Méghane.
A | If I were you, I'd stop taking trains. | À ta place, j'arrêterais de prendre le train.
B | Thank you. That's very helpful. | Merci. C'est très utile.`,
          `What happened with Clara? | She left Owen | She took the dog | She missed the train
Que veut dire « That's very helpful », ici ? | C'est ironique : ça n'aide pas | Il est vraiment reconnaissant | Il va suivre le conseil`),
        l: lect("Deux vies", "On a Tuesday in 2011, Hannah Cole ran down the steps of an underground station, and the doors closed in front of her nose. She swore, sat down, and shared a bench with a man who was eating an enormous sandwich. They have been married for nine years. 'If I'd got up two minutes earlier, my daughter wouldn't exist,' she says. 'That thought used to frighten me. If the lift had been working, or if my left shoe had been easier to find… Now I find it funny.' Her husband is less romantic. 'I was on that bench every day,' he says with his mouth full. 'If it hadn't been her, it would have been somebody else.' Hannah looks at him for a while. 'And you'd be divorced by now,' she says.", "Un mardi de 2011, Hannah Cole a dévalé les marches d'une station de métro, et les portes se sont fermées devant son nez. Elle a juré, s'est assise, et a partagé un banc avec un homme qui mangeait un énorme sandwich. Ils sont mariés depuis neuf ans. « Si je m'étais levée deux minutes plus tôt, ma fille n'existerait pas », dit-elle. « Avant, cette pensée me faisait peur. Si l'ascenseur avait marché, ou si ma chaussure gauche avait été plus facile à trouver… Maintenant, je trouve ça drôle. » Son mari est moins romantique. « J'étais sur ce banc tous les jours », dit-il la bouche pleine. « Si ça n'avait pas été elle, ç'aurait été quelqu'un d'autre. » Hannah le regarde un moment. « Et tu serais divorcé, à l'heure qu'il est », dit-elle.",
          `How did they meet? | She missed a train | He stole her seat | She was looking for a shoe
Que veut dire la dernière réplique ? | Personne d'autre ne te supporterait | Elle veut divorcer | Il a déjà divorcé`),
      }),
      lecon("series-8", "Sans les sous-titres", "Did you catch that?", {
        n: [
          note("Pour suivre sans sous-titres, on n'écoute pas chaque mot : on attrape les <b>mots forts</b>. En anglais, la voix appuie sur les noms, les verbes, les adjectifs, et avale le reste (to, of, a, have, him). « I should have <b>TOLD</b> you about the <b>MONEY</b> » : avec told et money, tu as compris.", "I should have told you about the letter.", "J'aurais dû te parler de la lettre.",
            q("In « She'd NEVER have LEFT without her PHONE », what matters?", "never, left, phone | she'd, have, her | without, have, she'd"),
            q("Quel petit mot est presque toujours avalé ?", "of (« a cup o' tea ») | door | never")),
          note("Le mot appuyé change le sens. <b>I</b> didn't steal it (c'est quelqu'un d'autre). I didn't <b>STEAL</b> it (je l'ai emprunté). I didn't steal <b>IT</b> (j'ai volé autre chose). Écoute la bosse dans la phrase : c'est là que se cache le message.", "I never said SHE did it.", "Je n'ai jamais dit que c'était ELLE.",
            q("« I didn't say you were FAT. » Sous-entendu :", "J'ai dit autre chose (gros ? ridicule ?) | C'est un autre qui l'a dit | Je l'ai écrit"),
            q("« I love YOUR cooking. » Sous-entendu :", "La tienne, pas celle d'un autre | J'aime manger | Tu cuisines trop")),
        ],
        mots: `catch what | saisir ce que (entendre) | I didn't catch what he said. | Je n'ai pas saisi ce qu'il a dit.
get the gist | comprendre l'essentiel | I get the gist, that's enough. | Je comprends l'essentiel, ça suffit.
stress a word | appuyer sur un mot | They stress a word to change the meaning. | Ils appuient sur un mot pour changer le sens.
mumble | marmonner | Don't mumble, speak clearly. | Ne marmonne pas, parle clairement.
accent | accent | I love a Scottish accent. | J'adore l'accent écossais.
native speaker | locuteur natif | Even a native speaker misses words. | Même un natif rate des mots.
fluent | qui parle couramment | She's fluent in Spanish. | Elle parle couramment espagnol.
rewind | rembobiner, revenir en arrière | Can you rewind ten seconds? | Tu peux revenir dix secondes en arrière ?
pause | pause, mettre en pause | Pause it, I need the toilet. | Mets pause, je dois aller aux toilettes.
volume | volume | Turn up the volume. | Monte le volume.
scriptwriter | scénariste | The scriptwriter hates happy endings. | Le scénariste déteste les fins heureuses.
sarcastic | sarcastique | Are you being sarcastic? | Tu es sarcastique, là ?
awkward silence | silence gênant | There was an awkward silence. | Il y a eu un silence gênant.
stare at | fixer du regard | Why do you stare at me? | Pourquoi tu me fixes ?
sigh | soupirer, soupir | I heard a deep sigh. | J'ai entendu un profond soupir.
glance at | jeter un coup d'œil à | She didn't even glance at him. | Elle ne lui a même pas jeté un regard.
nod | hocher la tête | Just nod and smile. | Hoche la tête et souris.
shrug | hausser les épaules | He answered with a shrug. | Il a répondu en haussant les épaules.
frown | froncer les sourcils | Why the frown? | Pourquoi ces sourcils froncés ?
grin | large sourire | He had a big grin on his face. | Il avait un grand sourire.
gasp | sursauter, avoir le souffle coupé | I heard someone gasp. | J'ai entendu quelqu'un avoir le souffle coupé.
chuckle | petit rire | It made me chuckle. | Ça m'a fait rire doucement.
overhear | entendre par hasard | I didn't mean to overhear you. | Je ne voulais pas vous écouter.`,
        d: dial("Le test sans sous-titres", 1.55, "A=meghane,B=leo", `
A | Subtitles off. Ready? What did he just say? | Sans sous-titres. Prêt ? Qu'est-ce qu'il vient de dire ?
B | Something about a horse. | Un truc sur un cheval.
A | A house, Leo. He's selling his house. | Une maison, Leo. Il vend sa maison.
B | That explains why he didn't ride it. | Ça explique pourquoi il n'est pas monté dessus.
A | You got the gist, though. What's he feeling? | Tu as compris l'essentiel, cela dit. Qu'est-ce qu'il ressent ?
B | He's sad. He sighed, and there was an awkward silence. | Il est triste. Il a soupiré, et il y a eu un silence gênant.
A | See? You don't need every word. | Tu vois ? Tu n'as pas besoin de chaque mot.
B | I still think there should be a horse. | Je pense quand même qu'il devrait y avoir un cheval.`,
          `What word did Leo misunderstand? | House | Ride | Sad
Comment a-t-il compris l'émotion ? | Avec le soupir et le silence | Avec les sous-titres | Méghane lui a dit`),
        r: redac("Ma série préférée", 90, "Recommend a series to someone who learns English (real or invented). Présente la série, dis pourquoi elle est bien pour apprendre, donne un conseil d'écoute, raconte un moment où tu as compris (ou pas) sans sous-titres, et dis ce que tu auras fait d'ici un an.", [
          ["Présente la série", "\\b(is about|set in|it is a|series|show|sitcom|drama|comedy|tells)\\b", "It's a sitcom about a bad hotel."],
          ["Dis pourquoi elle aide", "\\b(because|since|so that|which|helps?|useful|easy|clear)\\b", "It's useful because the actors speak clearly."],
          ["Donne un conseil", "\\b(try|should|if i were you|do not|you could|had better|make sure)\\b", "Try watching each episode twice."],
          ["Raconte un moment vécu", "\\b(understood|did not|caught|missed|laughed|realised|heard|thought|was)\\b", "I laughed before the subtitles appeared."],
          ["D'ici un an : will have + participe", "\\b(will have|by (next|then|the end|this time))\\b", "By next year, I will have watched all six seasons."],
        ], "If you're learning English, you should try The Grand Budget, a sitcom about the worst hotel in Wales. It's useful because the episodes are short and the same characters always say the same silly things. Try watching each episode twice: first without subtitles, then with English ones. At the beginning, I didn't understand anything, and I thought that the cook was the owner. Then, one evening, I laughed before my girlfriend did. She stared at me, and I realised that I hadn't been reading. By this time next year, I will have watched all six seasons. I might even understand the Welsh neighbour.", "Si tu apprends l'anglais, tu devrais essayer The Grand Budget, une comédie sur le pire hôtel du pays de Galles. C'est utile parce que les épisodes sont courts et que les mêmes personnages disent toujours les mêmes bêtises. Essaie de regarder chaque épisode deux fois : d'abord sans sous-titres, puis avec les sous-titres anglais. Au début, je ne comprenais rien, et je croyais que le cuisinier était le propriétaire. Et puis, un soir, j'ai ri avant ma copine. Elle m'a regardé fixement, et j'ai réalisé que je n'étais pas en train de lire. L'année prochaine à cette heure-ci, j'aurai regardé les six saisons. Je comprendrai peut-être même le voisin gallois."),
      }),
    ],
    mission: {
      titre: "Mission : la soirée du grand final", lieu: "Le canapé de Méghane, 20 h 55", role: "fan numéro un",
      lignes: [
        dit("You're late! The finale starts in five minutes. Sit down, take a blanket, and tell me your theory. Who pushed Dolores into the lake?", "Tu es en retard ! Le dernier épisode commence dans cinq minutes. Assieds-toi, prends un plaid, et donne-moi ta théorie. Qui a poussé Dolores dans le lac ?"),
        choix(["I reckon it was the gardener.", "The gardener! He refused to answer, remember? Good point.", "Le jardinier ! Il a refusé de répondre, tu te souviens ? Bien vu."],
          ["Hang on, who's Dolores?", "Who's… Right. The rich grandmother. The lake. The will. Focus!", "C'est qui… Bon. La grand-mère riche. Le lac. Le testament. Concentre-toi !"],
          ["!I'm agree with the gardener.", "In English, agree is already a verb. No am!", "I agree with… : agree est un verbe."]),
        libre("Fais une prédiction pour la fin : By the end, … will have…", "\\b(will|gonna|going to)\\b", "By the end, Brad will have confessed.", "Ooh, interesting. I'll bet you a pizza that you're wrong.", "Ooh, intéressant. Je te parie une pizza que tu te trompes."),
        dit("Shh, it's starting! Did you catch that? He said: 'I shoulda told ya about the boat.' What does it mean?", "Chut, ça commence ! Tu as saisi ? Il a dit : « I shoulda told ya about the boat. » Ça veut dire quoi ?"),
        choix(["He should have told her about the boat.", "Exactly! And you didn't even need subtitles!", "Exactement ! Et tu n'as même pas eu besoin des sous-titres !"],
          ["!He should of told her about the boat.", "Never write should of! It only sounds like it.", "Should have. On entend « of », on écrit have."],
          ["He regrets not telling her about the boat.", "Wow, even better than the original!", "Waouh, encore mieux que l'original !"]),
        dit("Oh no. The screen's frozen! NOT NOW! What do we do?", "Oh non. L'écran est figé ! PAS MAINTENANT ! On fait quoi ?"),
        libre("Propose une solution à tester : Try …ing", "\\btry (\\w+ )?\\w+ing\\b", "Try turning it off and on again.", "I tried shouting at it. OK, off… on… YES! You're a genius!", "J'ai essayé de lui crier dessus. Bon, j'éteins… je rallume… OUI ! Tu es un génie !"),
        dit("Wait. Vanessa is crying. What did she just admit?", "Attends. Vanessa pleure. Qu'est-ce qu'elle vient d'avouer ?"),
        choix(["She admitted pushing her mother.", "VANESSA?! I trusted her! For three seasons!", "VANESSA ?! Je lui faisais confiance ! Pendant trois saisons !"],
          ["!She admitted to push her mother.", "Admit looks backwards, so… -ing!", "Admit + -ing : she admitted pushing."],
          ["She said that she'd done it.", "VANESSA?! I trusted her! For three seasons!", "VANESSA ?! Je lui faisais confiance ! Pendant trois saisons !"]),
        libre("Refais l'histoire : If Vanessa had… / If Dolores hadn't…", "\\bif (\\w+ )?(\\w+) (had|had not|were|was)\\b", "If Dolores hadn't changed the will, she would still be alive.", "That's deep. And a bit sad. Pass me the crisps.", "C'est profond. Et un peu triste. Passe-moi les chips."),
        dit("Look! The last scene! There's a hand coming out of the lake. A HAND! And… it's over. No! NO! Why do they do this to us?", "Regarde ! La dernière scène ! Il y a une main qui sort du lac. UNE MAIN ! Et… c'est fini. Non ! NON ! Pourquoi ils nous font ça ?"),
        choix(["It's a cliffhanger. I can't wait for season four!", "Neither can I. You watched a whole finale without subtitles. I'm so proud. And you owe me a pizza!", "Moi non plus. Tu as regardé un final entier sans sous-titres. Je suis si fière. Et tu me dois une pizza !"],
          ["I need to lie down.", "Me too. You did it, though: a whole finale, no subtitles. You still owe me a pizza!", "Moi aussi. Mais tu l'as fait : un final entier, sans sous-titres. Tu me dois quand même une pizza !"],
          ["!I look forward to see season four!", "Look forward to… seeing! It's a trap, that one.", "Look forward to + -ing."]),
      ],
    },
  });
})();
