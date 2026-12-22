// Vague 5, Brightwell (B2), quartier 1 : le cinéma. Émilie vend le pop-corn et a vu tous les films.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_B2 ||= []).push({
    id: "cinema", nom: "Le Cinéma", situation: "Raconter un film, donner son avis", niveau: "B2",
    guide: "emilie", dessin: "cinema", couleur: "#e2557a",
    bonjour: ["Sweet or salty? Choose carefully!", "Eh oui, je suis passée du café au pop-corn ! Ici, on apprend à raconter un film sans gâcher la fin, à le défendre ou à le démolir, et à regretter les 12 livres du billet."],
    lecons: [
      lecon("cinema-1", "Ça parle de quoi ?", "It's about a man who…", {
        n: [
          note("Pour raconter l'histoire d'un film, les Anglais parlent au <b>présent</b>, même si le film a cent ans : A man <b>wakes</b> up, he <b>finds</b> a letter. Comme quand tu racontes à un copain : « alors là, le mec <i>arrive</i>… ». L'avis, lui, reste au passé : I <b>loved</b> it.", "A nurse finds a map and decides to follow it.", "Une infirmière trouve une carte et décide de la suivre.",
            q("Tell the plot of a film:", "She falls in love with a thief. | She has fallen in love with a thief yesterday. | She was falling in love a thief.", "L'histoire d'un film : présent simple."),
            t("The film is ___ on a true story.", "Le film est tiré d'une histoire vraie.", "based")),
          note("Trois formules pour planter le décor : It's <b>set in</b> Paris (ça se passe à), it's <b>based on</b> a novel (c'est tiré de), it <b>stars</b> Ruby Lane (avec Ruby Lane). Attention, on dit bien <b>It's about</b> a dog, jamais « it talks about ».", "It's set in Scotland in the 1920s.", "Ça se passe en Écosse dans les années 1920.",
            q("« Ça parle d'un chien » :", "It's about a dog. | It talks of a dog. | It speaks about a dog."),
            t("The story is ___ in a small village.", "L'histoire se passe dans un petit village.", "set")),
        ],
        mots: `plot | intrigue | The plot is quite simple. | L'intrigue est assez simple.
set in | qui se passe à | It's set in a hotel in the mountains. | Ça se passe dans un hôtel à la montagne.
based on | tiré de, inspiré de | It's based on a real crime. | C'est tiré d'un vrai crime.
cast | distribution, acteurs | The cast is amazing. | Les acteurs sont géniaux.
starring | avec (comme vedette) | It's a comedy starring two dogs. | C'est une comédie avec deux chiens en vedette.
director | réalisateur | The director is only twenty-six. | Le réalisateur n'a que vingt-six ans.
leading role | rôle principal | She got the leading role. | Elle a eu le rôle principal.
genre | genre (film, livre) | Horror is my favourite genre. | L'horreur est mon genre préféré.
thriller | film à suspense | It's a clever thriller. | C'est un film à suspense malin.
comedy | comédie | We need a good comedy tonight. | Il nous faut une bonne comédie ce soir.
horror film | film d'horreur | I can't sleep after a horror film. | Je ne dors pas après un film d'horreur.
trailer | bande-annonce | The trailer shows everything! | La bande-annonce montre tout !
villain | méchant (d'une histoire) | The villain has a lovely cat. | Le méchant a un chat adorable.
main character | personnage principal | The main character never speaks. | Le personnage principal ne parle jamais.
sequel | suite (d'un film) | The sequel comes out in May. | La suite sort en mai.
subtitles | sous-titres | I turned off the subtitles. | J'ai enlevé les sous-titres.
dubbed | doublé (en VF) | I hate dubbed films. | Je déteste les films doublés.
premiere | avant-première | We were invited to the premiere. | On était invités à l'avant-première.
fall in love | tomber amoureux | They fall in love on a train. | Ils tombent amoureux dans un train.
struggle to | avoir du mal à | They struggle to tell the truth. | Ils ont du mal à dire la vérité.
turn out to be | s'avérer être | It could turn out to be true. | Ça pourrait s'avérer vrai.
spy | espion | Every spy needs a good coat. | Tout espion a besoin d'un bon manteau.
take revenge | se venger | He wants to take revenge on his boss. | Il veut se venger de son patron.
give away the ending | révéler la fin | Please don't give away the ending! | Ne révèle pas la fin, s'il te plaît !`,
        d: dial("Sucré ou salé ?", 1.35, "A=emilie,B=ben", `
A | So, what are you going to see? | Alors, tu vas voir quoi ?
B | The Last Spoon. It's about a chef who turns out to be a spy. | The Last Spoon. C'est l'histoire d'un chef qui s'avère être un espion.
A | Oh, I've seen it four times. It's set in Rome, isn't it? | Oh, je l'ai vu quatre fois. Ça se passe à Rome, non ?
B | Don't tell me anything! I haven't even watched the trailer. | Ne me dis rien ! Je n'ai même pas regardé la bande-annonce.
A | My lips are sealed. But keep an eye on the waiter. | Bouche cousue. Mais surveille bien le serveur.
B | Émilie! | Émilie !
A | What? I haven't given away the ending. | Quoi ? Je n'ai pas révélé la fin.
B | You've just told me who the villain is! | Tu viens de me dire qui est le méchant !
A | Sweet or salty? | Sucré ou salé ?`,
          `What is the film about? | A chef who is really a spy | A waiter who cooks | A holiday in Rome
Pourquoi Ben est-il fâché ? | Émilie lui a presque donné le coupable | Le pop-corn est froid | Le film est complet`),
        l: lect("Le résumé au dos du boîtier", "THE LAST SPOON. Rome, 1963. Pietro Bassi is the most famous chef in the city. Ministers, singers and generals all come to his restaurant, and they all talk too much. What nobody knows is that Pietro writes down every word. When a young waiter called Luca discovers the notebook, Pietro has a choice: silence the boy, or teach him everything. But Luca has a secret of his own, and it's hidden in the soup. Based on the best-selling novel, this elegant thriller stars Marco Vieri in the role of his life. It lasts two hours and eleven minutes, and you'll be hungry for all of them.", "THE LAST SPOON. Rome, 1963. Pietro Bassi est le chef le plus célèbre de la ville. Ministres, chanteurs et généraux viennent tous dans son restaurant, et tous parlent trop. Ce que personne ne sait, c'est que Pietro note chaque mot. Quand un jeune serveur appelé Luca découvre le carnet, Pietro a le choix : faire taire le garçon, ou tout lui apprendre. Mais Luca a son propre secret, et il est caché dans la soupe. Tiré du roman à succès, cet élégant thriller offre à Marco Vieri le rôle de sa vie. Il dure deux heures onze, et vous aurez faim du début à la fin.",
          `What does Pietro do in secret? | He writes down what his customers say | He poisons ministers | He sells recipes
Que comprend-on sur Luca ? | Il cache quelque chose lui aussi | Il est le fils de Pietro | Il ne sait pas cuisiner`),
      }),
      lecon("cinema-2", "Chef-d'œuvre ou navet ?", "It was absolutely gripping", {
        n: [
          note("Certains adjectifs sont déjà à fond : <b>hilarious</b> (= very funny), <b>terrible</b> (= very bad), <b>brilliant</b>. On ne peut pas les pousser avec very. On prend <b>absolutely</b> ou <b>completely</b> : absolutely hilarious. Comme en français : on ne dit pas « très hilarant », mais « carrément hilarant ».", "The ending was absolutely brilliant.", "La fin était carrément géniale.",
            q("Which one sounds right?", "absolutely terrible | very terrible | a lot terrible", "Terrible est déjà au maximum."),
            q("Et avec « funny », un adjectif normal ?", "very funny | absolutely funny | completely funny", "Funny a des degrés : very.")),
          note("<b>So</b> + adjectif : so boring <b>that</b> I fell asleep. <b>Such a</b> + adjectif + nom : <b>such a</b> boring film <b>that</b> I left. Même idée (« tellement… que »), mais such a besoin d'un nom.", "It was such a sad film that the whole row cried.", "C'était un film si triste que toute la rangée a pleuré.",
            t("It was ___ a good film that I saw it twice.", "C'était un si bon film que je l'ai vu deux fois.", "such"),
            t("The film was ___ long that my phone died.", "Le film était si long que mon téléphone s'est éteint.", "so")),
        ],
        mots: `masterpiece | chef-d'œuvre | Critics call it a masterpiece. | Les critiques parlent de chef-d'œuvre.
gripping | captivant, haletant | It's a gripping story. | C'est une histoire haletante.
moving | émouvant | The last scene is very moving. | La dernière scène est très émouvante.
predictable | prévisible | The ending was predictable. | La fin était prévisible.
disappointing | décevant | The sequel was disappointing. | La suite était décevante.
convincing | convaincant | He's not a convincing pirate. | Il n'est pas convaincant en pirate.
underrated | sous-estimé | She's an underrated actress. | C'est une actrice sous-estimée.
far-fetched | tiré par les cheveux | The story is a bit far-fetched. | L'histoire est un peu tirée par les cheveux.
slow-paced | au rythme lent | It's slow-paced but beautiful. | C'est lent, mais c'est beau.
thought-provoking | qui fait réfléchir | It's a thought-provoking documentary. | C'est un documentaire qui fait réfléchir.
waste of time | perte de temps | What a waste of time! | Quelle perte de temps !
worth seeing | qui vaut le coup d'être vu | It's worth seeing on a big screen. | Ça vaut le coup de le voir sur grand écran.
critic | critique (la personne) | My father is my worst critic. | Mon père est mon pire critique.
film review | critique (de film) | I never read a film review before I go. | Je ne lis jamais de critique avant d'y aller.
blockbuster | film à gros succès | It's the blockbuster of the summer. | C'est le gros succès de l'été.
flop | bide, échec | His last film was a flop. | Son dernier film a fait un bide.
special effects | effets spéciaux | The special effects look cheap. | Les effets spéciaux font bon marché.
soundtrack | bande originale | I listen to the soundtrack at work. | J'écoute la bande originale au travail.
scene | scène | My favourite scene is the kitchen fight. | Ma scène préférée, c'est la bagarre dans la cuisine.
dialogue | dialogues | The dialogue is so natural. | Les dialogues sont si naturels.
absolutely brilliant | carrément génial | The first hour is absolutely brilliant. | La première heure est carrément géniale.
utterly | totalement | I was utterly bored. | Je me suis totalement ennuyé.
burst into tears | fondre en larmes | I burst into tears at the end. | J'ai fondu en larmes à la fin.
walk out of | quitter (en plein milieu) | I never walk out of a film. | Je ne quitte jamais un film avant la fin.`,
        d: dial("À la sortie de la salle", 1.35, "A=hannah,B=leo", `
A | Well, that was absolutely brilliant! | Eh bien, c'était carrément génial !
B | Are we talking about the same film? | On parle bien du même film ?
A | Come on, the last scene! I burst into tears. | Allez, la dernière scène ! J'ai fondu en larmes.
B | So did I. It was half past eleven and I'd missed my bus. | Moi aussi. Il était onze heures et demie et j'avais raté mon bus.
A | It was such a moving story. | C'était une histoire si émouvante.
B | A man looks at the sea for two hours, Hannah. | Un homme regarde la mer pendant deux heures, Hannah.
A | It's slow-paced, I admit. | C'est lent, je l'admets.
B | The sea moved more than he did. | La mer bougeait plus que lui.`,
          `What did Hannah think of the film? | She loved it | It was too short | It was predictable
Pourquoi Leo a-t-il « pleuré » ? | Il avait raté son bus | Le film l'a ému | Il était malade`),
        r: redac("Ma critique en ligne", 70, "Write a short review of a film you've seen (or invented). Dis où et quand ça se passe, raconte le début au présent, donne ton avis avec un adjectif fort, trouve un défaut, et dis à qui tu le conseilles.", [
          ["Plante le décor (It's set in…, It's about…)", "\\b(set in|it is about|is about|based on|tells the story)\\b", "It's set in London in 1950."],
          ["Raconte le début au présent", "\\b(he|she|they|it|who|\\w+) (finds|meets|discovers|decides|wants|falls|goes|wakes|loses|gets|tries|has to|lives|works|moves|starts)\\b", "A young woman finds a letter."],
          ["Donne ton avis avec un mot fort", "\\b(absolutely|completely|utterly|so|such|brilliant|terrible|gripping|moving|hilarious|disappointing|masterpiece|amazing|awful)\\b", "It's absolutely gripping."],
          ["Trouve un défaut", "\\b(but|however|although|unfortunately|only problem|too|a bit)\\b", "However, it's a bit too long."],
          ["Dis à qui tu le conseilles", "\\b(recommend|worth|if you (like|love|enjoy)|do not miss|must see|should see|avoid)\\b", "If you like thrillers, it's worth seeing."],
        ], "The Quiet Hotel is set in Scotland in the 1970s. It's about a receptionist who finds a door that nobody else can see. She opens it, and she discovers a corridor full of old photos of herself. The first hour is absolutely gripping, and the soundtrack is so good that I bought it. However, the ending is a bit predictable, and the villain isn't very convincing. If you like clever stories more than special effects, it's worth seeing. Just don't watch it alone in a hotel!", "The Quiet Hotel se passe en Écosse dans les années 1970. C'est l'histoire d'une réceptionniste qui trouve une porte que personne d'autre ne peut voir. Elle l'ouvre, et découvre un couloir plein de vieilles photos d'elle-même. La première heure est carrément captivante, et la bande originale est si bonne que je l'ai achetée. Cependant, la fin est un peu prévisible, et le méchant n'est pas très convaincant. Si vous préférez les histoires intelligentes aux effets spéciaux, ça vaut le coup. Ne le regardez juste pas seul dans un hôtel !"),
      }),
      lecon("cinema-3", "Et si elle avait ouvert la porte ?", "If I had known…", {
        n: [
          note("Pour refaire le passé dans sa tête : <b>If + had + participe</b>, puis <b>would have + participe</b>. If she <b>had opened</b> the door, she <b>would have seen</b> him. « Si elle <i>avait ouvert</i>, elle <i>aurait vu</i>. » C'est trop tard, on imagine. Même logique qu'en français !", "If I had left earlier, I would have caught the train.", "Si j'étais parti plus tôt, j'aurais eu le train.",
            t("If he had listened, he ___ have survived.", "S'il avait écouté, il aurait survécu.", "would", "might", "could"),
            q("« Si j'avais su, je serais venu » :", "If I had known, I would have come. | If I would have known, I had come. | If I knew, I would come.", "Jamais would juste après if.")),
          note("À l'oral, tout se colle : if I'<b>d</b> known, I'<b>d have</b> come → « <i>ifaïd neaune, aïdev keume</i> ». Le premier 'd = <b>had</b> (devant un participe), le second 'd = <b>would</b> (devant have). Tu peux aussi mettre <b>might have</b> (peut-être) ou <b>could have</b> (aurait pu).", "If you'd told me, I could have helped.", "Si tu me l'avais dit, j'aurais pu t'aider.",
            q("Dans « If I'd known », 'd veut dire :", "had | would | did", "Suivi d'un participe : had."),
            o("Si tu m'avais appelé, je serais venu.", "If you had called me I would have come")),
        ],
        mots: `if only | si seulement | If only she had looked behind her! | Si seulement elle avait regardé derrière elle !
survive | survivre | Only two people survive in this film. | Seules deux personnes survivent dans ce film.
escape from | s'échapper de | They escape from an island. | Ils s'échappent d'une île.
disguise | déguisement, déguiser | The disguise fooled everyone. | Le déguisement a trompé tout le monde.
betray | trahir | I would never betray a friend. | Je ne trahirais jamais un ami.
kidnap | enlever, kidnapper | They kidnap the wrong man. | Ils enlèvent le mauvais homme.
hide from | se cacher de | You can't hide from the killer. | On ne peut pas se cacher du tueur.
killer | tueur | The killer is still in the house. | Le tueur est encore dans la maison.
murder | meurtre, assassiner | The murder happens in a library. | Le meurtre a lieu dans une bibliothèque.
stab | poignarder | They stab him at a dinner party. | On le poignarde pendant un dîner.
shoot | tirer ; tourner (un film) | Don't shoot, it's me! | Ne tirez pas, c'est moi !
trick someone | piéger quelqu'un | It's easy to trick someone in the dark. | C'est facile de piéger quelqu'un dans le noir.
fate | destin | You can't escape your fate. | On n'échappe pas à son destin.
coincidence | coïncidence | What a coincidence! | Quelle coïncidence !
consequence | conséquence | Every choice has a consequence. | Chaque choix a une conséquence.
trust no one | ne faire confiance à personne | In this town, trust no one. | Dans cette ville, ne fais confiance à personne.
beneath | sous, au-dessous de | There's a tunnel beneath the bank. | Il y a un tunnel sous la banque.
tunnel | tunnel | They dig a tunnel with a spoon. | Ils creusent un tunnel avec une cuillère.
dig | creuser | You can't dig in this ground. | On ne peut pas creuser dans ce sol.
bury | enterrer | They bury the money under a tree. | Ils enterrent l'argent sous un arbre.`,
        d: dial("La porte de la cave", 1.4, "A=emilie,B=jack", `
A | Why did she go down to the basement? Why do they always go down to the basement? | Pourquoi elle est descendue à la cave ? Pourquoi ils descendent toujours à la cave ?
B | She'd heard a noise. | Elle avait entendu un bruit.
A | If I'd heard a noise, I would have moved to Canada. | Si j'avais entendu un bruit, j'aurais déménagé au Canada.
B | There wouldn't have been a film. | Il n'y aurait pas eu de film.
A | And if he hadn't dropped the torch? | Et s'il n'avait pas fait tomber la lampe ?
B | They might have found the door. | Ils auraient peut-être trouvé la porte.
A | If only they'd stayed together! | Si seulement ils étaient restés ensemble !
B | Émilie, would you have stayed with me? | Émilie, tu serais restée avec moi ?
A | Of course. You run slower than me. | Évidemment. Tu cours moins vite que moi.`,
          `What would Émilie have done? | Moved to Canada | Called the police | Gone to the basement
Pourquoi serait-elle restée avec Jack ? | Il court moins vite qu'elle | Il est courageux | Il a une lampe`),
        l: lect("Le film qui a failli ne pas exister", "Some films only exist because something went wrong. In 1998, director Olive Hart was supposed to shoot a romantic comedy in Spain. Two days before the start, the leading actor broke his leg. If he had been more careful on his bicycle, the comedy would have been made, and probably forgotten. Instead, Hart had a hotel, a crew, three weeks and no hero. She wrote a new script in four nights: the story of a man in a wheelchair who believes that he has seen a murder. The actor kept the role, and his broken leg became the heart of the film. 'If we'd had more money, we would have waited for him to get better,' Hart said later. 'Being poor saved us.'", "Certains films n'existent que parce que quelque chose a mal tourné. En 1998, la réalisatrice Olive Hart devait tourner une comédie romantique en Espagne. Deux jours avant le début, l'acteur principal s'est cassé la jambe. S'il avait fait plus attention à vélo, la comédie aurait été tournée, et sans doute oubliée. Au lieu de ça, Hart avait un hôtel, une équipe, trois semaines et pas de héros. Elle a écrit un nouveau scénario en quatre nuits : l'histoire d'un homme en fauteuil roulant qui croit avoir vu un meurtre. L'acteur a gardé le rôle, et sa jambe cassée est devenue le cœur du film. « Si on avait eu plus d'argent, on aurait attendu qu'il guérisse », a dit Hart plus tard. « C'est la pauvreté qui nous a sauvés. »",
          `Why did the plan change? | The actor broke his leg | The hotel closed | The script was lost
Que se serait-il passé avec plus d'argent ? | Ils auraient attendu l'acteur | Ils auraient tourné à Rome | Ils auraient changé d'acteur`),
      }),
      lecon("cinema-4", "J'aurais dû lire les critiques", "You should have told me!", {
        n: [
          note("<b>Should have + participe</b> = j'aurais dû. I <b>should have booked</b> (j'aurais dû réserver). <b>Shouldn't have</b> = je n'aurais pas dû. I <b>shouldn't have eaten</b> it all. C'est la forme du regret et du reproche.", "You should have warned me!", "Tu aurais dû me prévenir !",
            t("I shouldn't ___ eaten all that popcorn.", "Je n'aurais pas dû manger tout ce pop-corn.", "have"),
            q("« Tu aurais dû appeler » :", "You should have called. | You should called. | You had to call.", "Should have + participe.")),
          note("<b>Could have</b> = aurait pu (c'était possible, ce n'est pas arrivé) : You <b>could have told</b> me! <b>Needn't have</b> = ce n'était pas la peine : You <b>needn't have come</b>. À l'oral, have devient un petit « <i>eu</i>v » : should've, could've. Ne l'écris jamais « should of » !", "We could have missed the beginning.", "On aurait pu rater le début.",
            q("« Ce n'était pas la peine d'attendre » :", "You needn't have waited. | You couldn't have waited. | You mustn't have waited."),
            t("She ___ have been a star. (aurait pu)", "Elle aurait pu être une star.", "could", "might")),
        ],
        mots: `should have | aurait dû | You should have seen his face! | Tu aurais dû voir sa tête !
could have | aurait pu | We could have died! | On aurait pu mourir !
regret buying | regretter d'avoir acheté | I regret buying the large size. | Je regrette d'avoir acheté la grande taille.
in hindsight | avec le recul | In hindsight, it was a bad idea. | Avec le recul, c'était une mauvaise idée.
screening | projection, séance | The next screening is at nine. | La prochaine séance est à neuf heures.
row of seats | rangée de sièges | One row of seats was empty. | Une rangée de sièges était vide.
front row | premier rang | The front row hurts your neck. | Le premier rang fait mal au cou.
noisy eater | personne qui mange bruyamment | I sat next to a noisy eater. | J'étais assis à côté de quelqu'un qui mangeait bruyamment.
crunch | croquer bruyamment, croustillement | I heard a loud crunch behind me. | J'ai entendu un gros croustillement derrière moi.
sticky floor | sol collant | Every cinema has a sticky floor. | Tous les cinémas ont le sol collant.
doze off | s'assoupir | I always doze off during the credits. | Je m'assoupis toujours pendant le générique.
snore | ronfler | A man began to snore. | Un homme s'est mis à ronfler.
end credits | générique de fin | Stay until the end credits. | Reste jusqu'au générique de fin.
own up | avouer (sa faute) | OK, I'll own up, it was me. | Bon, j'avoue, c'était moi.
make up for | rattraper, compenser | I'll buy ice cream to make up for it. | Je paie une glace pour me rattraper.
hold a grudge | être rancunier | She doesn't hold a grudge. | Elle n'est pas rancunière.
talk me into | me convaincre de | Don't talk me into it! | N'essaie pas de me convaincre !
my bad | c'est ma faute (familier) | Oops, my bad. | Oups, c'est ma faute.`,
        d: dial("Rang A, places 1 et 2", 1.4, "A=ruby,B=sam", `
A | The front row, Sam? Really? | Le premier rang, Sam ? Sérieusement ?
B | It was almost fully booked. I should have reserved in advance. | C'était presque complet. J'aurais dû réserver à l'avance.
A | You could have told me. I would have brought a pillow for my neck. | Tu aurais pu me le dire. J'aurais apporté un oreiller pour mon cou.
B | You needn't have come, you know. | Tu n'étais pas obligée de venir, tu sais.
A | You talked me into it! You said, and I quote, "a romantic evening". | C'est toi qui m'as convaincue ! Tu as dit, je cite, « une soirée romantique ».
B | The film IS romantic. | Le film EST romantique.
A | It's called Zombie Hospital 4, Sam. | Il s'appelle Zombie Hospital 4, Sam.
B | Two of them get married. | Il y en a deux qui se marient.`,
          `Why are they in the front row? | Sam didn't book early enough | Ruby loves it | It's cheaper
Quel film vont-ils voir ? | Un film de zombies | Une comédie romantique | Un documentaire`),
        r: redac("Une soirée ratée", 70, "Write to a friend about an evening that went wrong. Raconte ce qui s'est passé, dis deux choses que tu aurais dû ou n'aurais pas dû faire, dis ce qui se serait passé sinon (If I had…), et termine par une proposition.", [
          ["Raconte la soirée au passé", "\\b(went|was|were|had|arrived|started|forgot|missed|spilled|fell|bought|lost)\\b", "We arrived twenty minutes late."],
          ["Utilise should have ou shouldn't have", "\\bshould (not )?have \\w+", "I should have booked the tickets."],
          ["Utilise If I had…, would have", "\\bif (i|we|he|she|they|it|you) had (not )?\\w+", "If we had left earlier, we would have seen the beginning."],
          ["Utilise would / could / might have", "\\b(would|could|might) (not )?have \\w+", "We could have gone to a restaurant."],
          ["Propose autre chose", "\\b(next time|let us|how about|why do not we|shall we|i will|we could)\\b", "Next time, let's stay at home."],
        ], "Hi Hannah! You were right about last night. We arrived twenty minutes late, and the only free seats were in the front row. I spilled my drink on a stranger, and Sam fell asleep and snored during the saddest scene. I should have booked in advance, and I definitely shouldn't have bought the giant popcorn. If we had listened to you, we would have had a quiet evening at home. Next time, let's just make a pizza and watch something on your sofa. I'll bring the pillow!", "Salut Hannah ! Tu avais raison pour hier soir. On est arrivés avec vingt minutes de retard, et les seules places libres étaient au premier rang. J'ai renversé mon verre sur un inconnu, et Sam s'est endormi et a ronflé pendant la scène la plus triste. J'aurais dû réserver à l'avance, et je n'aurais vraiment pas dû acheter le pop-corn géant. Si on t'avait écoutée, on aurait passé une soirée tranquille à la maison. La prochaine fois, on fait juste une pizza et on regarde quelque chose sur ton canapé. J'apporterai l'oreiller !"),
      }),
      lecon("cinema-5", "Silence, on tourne !", "It's being filmed here", {
        n: [
          note("Le passif marche à tous les temps, il suffit de changer <b>be</b>. En ce moment : The film <b>is being shot</b> in our street. Au passé en cours : it <b>was being repaired</b>. Futur : it <b>will be released</b>. Avec un modal : it <b>can't be shown</b>. Le participe, lui, ne bouge jamais.", "The scene is being filmed right now.", "La scène est en train d'être filmée.",
            q("« Le film est en cours de tournage » :", "The film is being shot. | The film is shooting been. | The film be shot now."),
            t("The film will ___ released in June.", "Le film sortira en juin.", "be")),
          note("Dans la vie courante, on remplace souvent be par <b>get</b> quand il arrive quelque chose à quelqu'un : he <b>got fired</b> (il s'est fait virer), she <b>got chosen</b>, I <b>got invited</b>. C'est notre « se faire ». Plus familier, plus vivant.", "Two actors got fired on the first day.", "Deux acteurs se sont fait virer le premier jour.",
            t("My bike ___ stolen last night. (get)", "Mon vélo s'est fait voler hier soir.", "got"),
            q("« Il s'est fait prendre » :", "He got caught. | He made himself catch. | He was catch.", "Get + participe.")),
        ],
        mots: `film crew | équipe de tournage | The film crew arrived at five. | L'équipe de tournage est arrivée à cinq heures.
on location | en décor naturel | It was filmed on location in Iceland. | Ça a été tourné en décor naturel en Islande.
script | scénario | The script is being rewritten. | Le scénario est en cours de réécriture.
rehearse | répéter (un rôle) | They rehearse the kiss at noon. | Ils répètent le baiser à midi.
stunt | cascade | She does every stunt herself. | Elle fait chaque cascade elle-même.
stuntman | cascadeur | The stuntman fell off a sofa. | Le cascadeur est tombé d'un canapé.
make-up artist | maquilleur | The make-up artist needs three hours. | La maquilleuse a besoin de trois heures.
wig | perruque | His wig flew away. | Sa perruque s'est envolée.
props | accessoires (de scène) | The props are made of plastic. | Les accessoires sont en plastique.
get fired | se faire virer | You'll get fired if you're late again. | Tu vas te faire virer si tu es encore en retard.
get caught | se faire prendre | We mustn't get caught. | Il ne faut pas qu'on se fasse prendre.
edit | monter, retoucher | They edit the film in London. | Ils montent le film à Londres.
sound effect | bruitage | That sound effect is a carrot. | Ce bruitage, c'est une carotte.
studio | studio | The street was built in a studio. | La rue a été construite en studio.
backstage | en coulisses | We were allowed to go backstage. | On a eu le droit d'aller en coulisses.
behind the scenes | dans les coulisses | Behind the scenes, everyone was tired. | Dans les coulisses, tout le monde était fatigué.
ahead of schedule | en avance sur le planning | For once, we're ahead of schedule. | Pour une fois, on est en avance sur le planning.
over budget | au-dessus du budget | The film is already over budget. | Le film a déjà dépassé le budget.
box office | recettes, guichet | It was number one at the box office. | Il était numéro un au box-office.
nominate | nommer (pour un prix) | They might nominate her for an award. | Ils vont peut-être la nommer pour un prix.
fake blood | faux sang | The fake blood tastes of cherry. | Le faux sang a un goût de cerise.
cut a scene | couper une scène | They had to cut a scene with the horse. | Ils ont dû couper une scène avec le cheval.`,
        d: dial("Prise numéro 34", 1.4, "A=zoe,B=marcus,C=callum", `
A | Quiet, please! Scene twelve, take thirty-four. Action! | Silence, s'il vous plaît ! Scène douze, prise trente-quatre. Action !
B | My darling, I've been waiting for you all my… Sorry, there's a pigeon on my head. | Ma chérie, je t'ai attendue toute ma… Pardon, j'ai un pigeon sur la tête.
A | Cut! Can the pigeon be removed? | Coupez ! On peut enlever le pigeon ?
C | It's being removed now. Oh. It's taken the wig. | On est en train de l'enlever. Oh. Il a emporté la perruque.
A | We're three weeks over schedule, Callum! | On a trois semaines de retard, Callum !
C | A new wig is being made in London. | Une nouvelle perruque est en train d'être fabriquée à Londres.
B | Could I get paid for the pigeon scene? | Est-ce que je pourrais être payé pour la scène du pigeon ?
A | Actually… that was quite funny. Keep the pigeon. | En fait… c'était plutôt drôle. On garde le pigeon.`,
          `What happened to the wig? | A bird took it | It was too small | Marcus lost it
Que décide la réalisatrice ? | De garder le pigeon | De virer Marcus | D'arrêter le film`),
        l: lect("Des carottes et des os", "Have you ever wondered what a broken arm sounds like? In films, it's usually a carrot. The people who create these sounds are called foley artists, and their studios look like a mad grandmother's kitchen. Rain is made with frying bacon. A horse is two halves of a coconut, exactly as everyone thinks. Footsteps in snow are recorded with a bag of flour. The punches in most action films are hits on a cold chicken. Why not use real sounds? 'Because real sounds are disappointing,' says foley artist Nadia Pearce. 'A real punch goes puff. Nobody would believe it.' Next time you jump in your seat, remember: somewhere, a vegetable has given its life for you.", "Vous êtes-vous déjà demandé quel bruit fait un bras cassé ? Au cinéma, c'est en général une carotte. Les gens qui créent ces sons s'appellent des bruiteurs, et leurs studios ressemblent à la cuisine d'une grand-mère folle. La pluie, c'est du bacon qui frit. Un cheval, ce sont deux moitiés de noix de coco, exactement comme tout le monde le pense. Les pas dans la neige sont enregistrés avec un sac de farine. Les coups de poing de la plupart des films d'action sont donnés à un poulet froid. Pourquoi ne pas utiliser de vrais sons ? « Parce que les vrais sons sont décevants », dit la bruiteuse Nadia Pearce. « Un vrai coup de poing fait pouf. Personne n'y croirait. » La prochaine fois que vous sursautez dans votre fauteuil, souvenez-vous : quelque part, un légume a donné sa vie pour vous.",
          `How is the sound of rain made? | With frying bacon | With flour | With real water
Pourquoi ne pas utiliser les vrais bruits ? | Ils font moins vrai que les faux | Ils coûtent cher | C'est interdit`),
      }),
      lecon("cinema-6", "L'actrice dont j'ai oublié le nom", "whose, which, where", {
        n: [
          note("<b>Whose</b> = dont le, dont la : a man <b>whose</b> dog can drive (un homme <i>dont le</i> chien sait conduire). Juste derrière whose, le nom tout seul, sans the. Et on ne confond pas avec <b>who's</b> = who is.", "She's the actress whose brother is a clown.", "C'est l'actrice dont le frère est clown.",
            t("That's the man ___ car exploded.", "C'est l'homme dont la voiture a explosé.", "whose"),
            q("Choose: ___ playing the king?", "Who's | Whose | Whos", "Who is playing → who's.")),
          note("Une virgule change tout. My sister, <b>who lives in York</b>, is an actress = info en plus (je n'ai qu'une sœur). Dans ce cas : <b>who / which</b>, jamais that. Et <b>, which</b> peut reprendre toute la phrase : He was late, <b>which</b> annoyed me (= ce qui m'a énervé).", "They cut my scene, which really upset me.", "Ils ont coupé ma scène, ce qui m'a vraiment vexé.",
            t("She won, ___ surprised everybody.", "Elle a gagné, ce qui a surpris tout le monde.", "which"),
            q("Avec des virgules, on ne peut pas utiliser :", "that | who | which", "« , that » n'existe pas dans ce cas.")),
        ],
        mots: `actress | actrice | She's a famous Danish actress. | C'est une actrice danoise célèbre.
actor | acteur | The actor forgot his line. | L'acteur a oublié sa réplique.
what's his name | machin, comment il s'appelle | It's by what's his name, you know. | C'est de machin, tu sais bien.
tip of my tongue | (sur le) bout de la langue | It's on the tip of my tongue. | Je l'ai sur le bout de la langue.
ring a bell | dire quelque chose | Does that name ring a bell? | Ce nom te dit quelque chose ?
look-alike | sosie | He's a look-alike, not the real one. | C'est un sosie, pas le vrai.
play the part of | jouer le rôle de | I'd love to play the part of a queen. | J'adorerais jouer le rôle d'une reine.
black and white | noir et blanc | Old films in black and white are great. | Les vieux films en noir et blanc sont super.
silent film | film muet | A silent film is good for beginners! | Un film muet, c'est bien pour les débutants !
cartoon | dessin animé | I still watch that cartoon. | Je regarde encore ce dessin animé.
animated film | film d'animation | It's an animated film about bees. | C'est un film d'animation sur les abeilles.
voice-over | voix off | The voice-over explains too much. | La voix off explique trop de choses.
narrator | narrateur | The narrator is dead from the start. | Le narrateur est mort depuis le début.
flashback | retour en arrière | There's a flashback every five minutes. | Il y a un retour en arrière toutes les cinq minutes.
plot hole | incohérence du scénario | I found a huge plot hole. | J'ai trouvé une énorme incohérence.
cliffhanger | fin à suspense | It ends on a cliffhanger. | Ça se termine sur un suspense.
plot twist | retournement de situation | Nobody expected that plot twist. | Personne ne s'attendait à ce retournement.
remake | nouvelle version | The remake is awful. | La nouvelle version est affreuse.
cult film | film culte | It has become a cult film. | C'est devenu un film culte.
by heart | par cœur | I know every line by heart. | Je connais chaque réplique par cœur.`,
        d: dial("Sur le bout de la langue", 1.4, "A=emilie,B=tom", `
A | Who's that actress? The one whose husband is a chef? | C'est qui, cette actrice ? Celle dont le mari est chef ?
B | The one who played the nun? | Celle qui jouait la bonne sœur ?
A | No, that's the one whose name sounds like a cheese. | Non, ça c'est celle dont le nom ressemble à un fromage.
B | Oh! She was in that film where everyone dies on a boat. | Oh ! Elle était dans ce film où tout le monde meurt sur un bateau.
A | Yes! With what's his name, who always has a beard. | Oui ! Avec machin, qui a toujours une barbe.
B | It's on the tip of my tongue. | Je l'ai sur le bout de la langue.
A | We could look on our phones. | On pourrait regarder sur nos téléphones.
B | Never. We've been here for forty minutes. We don't give up now. | Jamais. Ça fait quarante minutes qu'on y est. On n'abandonne pas maintenant.`,
          `What is special about the actress's husband? | He is a chef | He has a beard | He makes cheese
Pourquoi ne regardent-ils pas sur leur téléphone ? | Par fierté : ils cherchent depuis 40 minutes | Ils n'ont plus de batterie | C'est interdit dans la salle`),
        l: lect("Le film de mon enfance", "My grandfather, whose English was terrible, loved American westerns. We used to watch them together on Sunday afternoons, which drove my grandmother mad. He had one favourite, whose title he always got wrong. He called it 'The Man With the Horse', which didn't help, because all of them had horses. When he died, I decided to find it. I watched forty-one westerns in one year. In the forty-second, an old cowboy sits down at a table where nobody speaks to him, takes off his hat, and says: 'It's a good day to be alive.' My grandfather used to say that every Sunday, in English, when he sat down on the sofa. I had always thought that it was his own sentence.", "Mon grand-père, dont l'anglais était affreux, adorait les westerns américains. On les regardait ensemble le dimanche après-midi, ce qui rendait ma grand-mère folle. Il avait un préféré, dont il se trompait toujours de titre. Il l'appelait « L'homme au cheval », ce qui n'aidait pas, parce qu'ils avaient tous des chevaux. Quand il est mort, j'ai décidé de le retrouver. J'ai regardé quarante et un westerns en un an. Dans le quarante-deuxième, un vieux cow-boy s'assoit à une table où personne ne lui parle, enlève son chapeau et dit : « C'est une belle journée pour être en vie. » Mon grand-père disait ça tous les dimanches, en anglais, en s'asseyant sur le canapé. J'avais toujours cru que la phrase était de lui.",
          `Why was the film hard to find? | Grandfather got the title wrong | It was very old | It was in black and white
Que découvre la personne à la fin ? | La phrase de son grand-père venait du film | Son grand-père était acteur | Le film était perdu`),
      }),
      lecon("cinema-7", "Si seulement j'étais une star", "I wish I could…", {
        n: [
          note("<b>I wish</b> sert à rêver ou à se plaindre. Pour le présent, le verbe recule au passé : I wish I <b>had</b> a car (j'aimerais avoir une voiture, mais je n'en ai pas). I wish I <b>could</b> sing. I wish it <b>wasn't</b> raining. C'est comme if : on quitte la réalité.", "I wish I knew how it ends.", "J'aimerais bien savoir comment ça finit.",
            t("I wish I ___ sing. (savoir)", "J'aimerais savoir chanter.", "could"),
            q("« J'aimerais être grand » :", "I wish I was taller. | I wish I am taller. | I wish to being taller.", "Un pas dans le passé.")),
          note("Pour regretter le passé, encore un cran : I wish I <b>had studied</b> (j'aurais aimé étudier, je regrette). Et pour râler contre quelqu'un : I wish you <b>would stop</b>! (j'aimerais bien que tu arrêtes). <b>If only</b> marche pareil, en plus dramatique.", "I wish I hadn't said that.", "Je regrette d'avoir dit ça.",
            q("Your neighbour is talking during the film:", "I wish he would be quiet! | I wish he had be quiet! | I wish he is quiet!", "Râler contre quelqu'un : would."),
            t("I wish I ___ brought a coat. (regret)", "J'aurais dû prendre un manteau.", "had")),
        ],
        mots: `daydream | rêvasser, rêverie | I daydream at work. | Je rêvasse au travail.
come true | se réaliser | Dreams sometimes come true. | Les rêves se réalisent parfois.
fame | célébrité | Fame changed him. | La célébrité l'a changé.
autograph | autographe | Can I have your autograph? | Je peux avoir un autographe ?
red carpet | tapis rouge | She slipped on the red carpet. | Elle a glissé sur le tapis rouge.
privacy | vie privée, intimité | Stars have no privacy. | Les stars n'ont pas de vie privée.
jealous | jaloux | I'm not jealous at all. | Je ne suis pas jaloux du tout.
envy | envier | I envy people who sleep well. | J'envie les gens qui dorment bien.
talented | doué, talentueux | She's so talented! | Elle est tellement douée !
audition | audition | I failed the audition. | J'ai raté l'audition.
stage fright | trac | Even stars get stage fright. | Même les stars ont le trac.
rejection | refus | You have to accept rejection. | Il faut accepter le refus.
make it big | percer, réussir | He wants to make it big in America. | Il veut percer en Amérique.
ordinary life | vie ordinaire | I love my ordinary life. | J'adore ma vie ordinaire.
in the spotlight | sous les projecteurs | He hates being in the spotlight. | Il déteste être sous les projecteurs.
bodyguard | garde du corps | Her bodyguard is her mother. | Son garde du corps, c'est sa mère.
speechless | sans voix | I was speechless. | J'étais sans voix.`,
        d: dial("L'autographe", 1.4, "A=emilie,B=walter", `
A | Excuse me… are you Walter Finch? THE Walter Finch? | Excusez-moi… vous êtes Walter Finch ? LE Walter Finch ?
B | I wish I wasn't. I just want some popcorn. | J'aimerais bien ne pas l'être. Je voudrais juste du pop-corn.
A | I'm speechless! I wish my mother was here! | Je suis sans voix ! J'aimerais tellement que ma mère soit là !
B | Everybody's mother wishes that. | Toutes les mères aimeraient ça.
A | What's it like, being famous? | C'est comment, d'être célèbre ?
B | I haven't bought bread alone since 1987. | Je n'ai pas acheté de pain tout seul depuis 1987.
A | Do you regret it? | Vous le regrettez ?
B | No. But I wish I'd worn better clothes in the eighties. | Non. Mais j'aurais aimé être mieux habillé dans les années quatre-vingt.
A | We all do, Mr Finch. | Comme nous tous, monsieur Finch.`,
          `What does Walter miss? | Going shopping alone | His mother | Acting
Que regrette-t-il vraiment ? | Ses vêtements des années 80 | D'être acteur | Son mariage`),
        r: redac("Trois vœux", 70, "Write about your wishes. Dis une chose que tu aimerais changer dans ta vie aujourd'hui (I wish I had / could…), une chose du passé que tu regrettes (I wish I had…), une habitude de quelqu'un qui t'énerve (I wish he would…), et ce que tu ferais si tes vœux se réalisaient.", [
          ["Un vœu pour le présent", "\\b(wish|if only) (i|we|my|it|there|the|\\w+) (\\w+ )?(had|was|were|could|knew|lived|did|spoke|earned)\\b", "I wish I could play the piano."],
          ["Un regret (I wish I had + participe)", "\\b(wish|if only) (i|we) had (not )?(\\w+ed|\\w+en|been|gone|learnt|said|done|kept|bought|told|known|met|left|studied|taken|listened)\\b", "I wish I had learnt English earlier."],
          ["Râle contre quelqu'un (would)", "\\b(wish|if only) (my \\w+|he|she|they|you|people|the \\w+|\\w+) would\\b", "I wish my neighbour would stop singing."],
          ["Dis ce que tu ferais", "\\b(i would|i could|i might)\\b", "I would travel all over the world."],
        ], "I wish I could play the piano. My grandmother had one, and she offered to teach me, but I preferred football. I wish I had listened to her, because the piano is still in her house and nobody touches it. I also wish my neighbour would stop singing at six in the morning. He thinks that he's in an opera! If my wishes came true, I would play every evening with the window open. My neighbour could sing, and I would finally enjoy it.", "J'aimerais savoir jouer du piano. Ma grand-mère en avait un, et elle m'avait proposé de m'apprendre, mais je préférais le foot. Je regrette de ne pas l'avoir écoutée, parce que le piano est toujours chez elle et que personne n'y touche. J'aimerais aussi que mon voisin arrête de chanter à six heures du matin. Il se croit à l'opéra ! Si mes vœux se réalisaient, je jouerais tous les soirs la fenêtre ouverte. Mon voisin pourrait chanter, et j'aimerais enfin ça."),
      }),
      lecon("cinema-8", "Le débat du ciné-club", "although, whereas, despite", {
        n: [
          note("Pour opposer deux idées : <b>Although</b> + phrase entière : <b>Although it was long</b>, I loved it. <b>Despite</b> + nom ou -ing : <b>despite its length</b>, <b>despite being</b> long. Jamais « despite of », jamais « although… but ». Un seul mot suffit à opposer.", "Although the plot is simple, it works.", "Bien que l'intrigue soit simple, ça marche.",
            q("Complete: ___ the rain, we queued for an hour.", "Despite | Although | Even", "Devant un nom : despite."),
            q("Complete: ___ it was raining, we queued.", "Although | Despite | In spite", "Devant une phrase : although.")),
          note("<b>Whereas</b> compare deux choses côte à côte : The book is funny, <b>whereas</b> the film is sad (alors que). <b>However</b> ouvre une nouvelle phrase, suivi d'une virgule : It's long. <b>However</b>, it's never boring. <b>Even though</b> = although, en plus fort.", "He liked it, whereas I hated it.", "Il a aimé, alors que moi j'ai détesté.",
            t("It was expensive. ___, it was worth it.", "C'était cher. Cependant, ça valait le coup.", "However"),
            t("Even ___ I knew the ending, I cried.", "Même si je connaissais la fin, j'ai pleuré.", "though")),
        ],
        mots: `in my view | à mon avis | In my view, the book is better. | À mon avis, le livre est meilleur.
symbol | symbole | The red door is a symbol. | La porte rouge est un symbole.
meaning | sens, signification | The meaning of the film isn't clear. | Le sens du film n'est pas clair.
interpretation | interprétation | That's an interesting interpretation. | C'est une interprétation intéressante.
stand for | représenter | What does the bird stand for? | Que représente l'oiseau ?
subtle | subtil | The humour is subtle. | L'humour est subtil.
pretentious | prétentieux | It's a bit pretentious. | C'est un peu prétentieux.
meaningless | vide de sens | The last ten minutes are meaningless. | Les dix dernières minutes n'ont aucun sens.
miss the point | passer à côté du sujet | I think you miss the point. | Je crois que tu passes à côté du sujet.
memorable | mémorable | It has one memorable scene. | Il y a une scène mémorable.
on the whole | dans l'ensemble | On the whole, I enjoyed it. | Dans l'ensemble, ça m'a plu.
to some extent | dans une certaine mesure | You're right, to some extent. | Tu as raison, dans une certaine mesure.
open-ended | à fin ouverte | I love open-ended stories. | J'adore les histoires à fin ouverte.
fair enough | d'accord, je comprends | Fair enough, everyone's different. | D'accord, chacun ses goûts.
heated discussion | discussion animée | We had a heated discussion. | On a eu une discussion animée.
stand up for | défendre, soutenir | I'll stand up for this film! | Je défendrai ce film !
taste in films | goûts en matière de films | We don't have the same taste in films. | On n'a pas les mêmes goûts en matière de films.`,
        d: dial("Le ciné-club du jeudi", 1.4, "A=emilie,B=marcus,C=iris", `
A | Welcome to the film club! Marcus, what did you think? | Bienvenue au ciné-club ! Marcus, qu'est-ce que tu en as pensé ?
B | In my view, the fridge stands for loneliness. | À mon avis, le frigo représente la solitude.
C | It's a fridge, Marcus. | C'est un frigo, Marcus.
B | Then why is it empty? | Alors pourquoi est-il vide ?
C | Because he hasn't been shopping! | Parce qu'il n'a pas fait les courses !
A | Fair enough. Iris, did you enjoy it? | Je comprends. Iris, ça t'a plu ?
C | Although it was in Hungarian, yes. Despite the fridge. | Bien que ce soit en hongrois, oui. Malgré le frigo.
B | You're missing the point. The light inside, it means hope. | Tu passes à côté du sujet. La lumière à l'intérieur, c'est l'espoir.
C | It means the door's open. | Ça veut dire que la porte est ouverte.`,
          `What does the fridge mean for Marcus? | Loneliness | Hunger | Hope for the family
Quel est le ton d'Iris ? | Terre à terre et ironique | Triste | Enthousiaste et rêveur`),
        r: redac("Le livre ou le film ?", 90, "Is the book always better than the film? Write a short opinion text. Donne ton avis, oppose livre et film avec whereas, reconnais un argument contraire avec although ou despite, donne un exemple, et conclus.", [
          ["Donne ton avis", "\\b(in my view|in my opinion|i think|i believe|i would say|personally)\\b", "In my view, the book is usually better."],
          ["Oppose avec whereas ou however", "\\b(whereas|however|while|on the other hand)\\b", "A book takes days, whereas a film takes two hours."],
          ["Nuance avec although, even though ou despite", "\\b(although|even though|despite|in spite of)\\b", "Although films are shorter, they can be powerful."],
          ["Donne un exemple", "\\b(for example|for instance|such as|like|when i)\\b", "For example, I hated the film of my favourite novel."],
          ["Conclus", "\\b(to sum up|in conclusion|on the whole|in the end|to conclude|all in all|that is why)\\b", "On the whole, I need both."],
        ], "In my view, the book is usually better than the film, but it isn't a rule. When you read, you create the faces, the voices and the houses yourself, whereas a film makes all these choices for you. For example, I hated the film of my favourite novel, because the hero didn't look like mine! However, some stories need music and silence. Although The Last Spoon was an average book, it became a brilliant film, despite its low budget. On the whole, I think that they're two different meals made with the same ingredients. The best solution is to read first, and to be curious afterwards.", "À mon avis, le livre est en général meilleur que le film, mais ce n'est pas une règle. Quand on lit, on crée soi-même les visages, les voix et les maisons, alors qu'un film fait tous ces choix à notre place. Par exemple, j'ai détesté le film tiré de mon roman préféré, parce que le héros ne ressemblait pas au mien ! Cependant, certaines histoires ont besoin de musique et de silence. Bien que The Last Spoon soit un livre moyen, c'est devenu un film génial, malgré son petit budget. Dans l'ensemble, je pense que ce sont deux plats différents faits avec les mêmes ingrédients. La meilleure solution, c'est de lire d'abord, et d'être curieux ensuite."),
      }),
    ],
    mission: {
      titre: "Mission : quel film ce soir ?", lieu: "Le hall du Palace, 20 h 40", role: "reine du pop-corn",
      lignes: [
        dit("There you are! The film starts in ten minutes and we still haven't chosen. We've got two options: a Hungarian film about a fridge, or Zombie Hospital 5.", "Te voilà ! Le film commence dans dix minutes et on n'a toujours pas choisi. On a deux options : un film hongrois sur un frigo, ou Zombie Hospital 5."),
        choix(["Have you read any reviews?", "The critics say the fridge is a masterpiece. They also say it's three hours long.", "Les critiques disent que le frigo est un chef-d'œuvre. Ils disent aussi que ça dure trois heures."],
          ["What's the fridge one about?", "It's about a man who opens his fridge. It's very moving, apparently.", "C'est l'histoire d'un homme qui ouvre son frigo. C'est très émouvant, paraît-il."],
          ["!What does it speak about, the fridge?", "The fridge doesn't speak! At least, I hope not.", "What's it about? Jamais speak about pour un film."]),
        dit("Tell me about the last film you saw. Was it any good?", "Parle-moi du dernier film que tu as vu. C'était bien ?"),
        libre("Raconte de quoi parle un film : It's about… who…", "\\b(it is|it was|film is|is) (about|set in|based on)\\b", "It's about a chef who turns out to be a spy.", "Ooh, I love that! And what did you think of it?", "Ooh, j'adore ! Et tu en as pensé quoi ?"),
        libre("Donne ton avis avec un adjectif fort (absolutely…, so…, such a…)", "\\b(absolutely|completely|utterly|really|so|such|quite|a bit|very|too)\\b", "It was absolutely gripping, although it was a bit long.", "You sound like a real critic. I'm impressed.", "On dirait un vrai critique. Je suis impressionnée."),
        dit("Oh no. Look at the board. Zombie Hospital is fully booked!", "Oh non. Regarde le panneau. Zombie Hospital est complet !"),
        choix(["We should have booked in advance.", "I know! I was going to do it, and then a customer spilled his cola on me.", "Je sais ! J'allais le faire, et là un client m'a renversé son cola dessus."],
          ["!We should booked in advance.", "Almost! There's a little word missing in the middle.", "Should have + participe : we should have booked."],
          ["If we'd booked, we would have had seats.", "Yes, all right, Sherlock. It's my fault.", "Oui, bon, d'accord, Sherlock. C'est ma faute."]),
        libre("Exprime un regret ou un souhait : I wish… / If only…", "\\b(i wish|if only)\\b", "I wish you had bought the tickets this morning.", "And I wish I had a fridge full of money. Wait, I've got an idea!", "Et moi j'aimerais avoir un frigo plein d'argent. Attends, j'ai une idée !"),
        dit("I work here! I can get us two seats for the Hungarian film. In the front row. For free!", "Je travaille ici ! Je peux nous avoir deux places pour le film hongrois. Au premier rang. Gratuites !"),
        choix(["Fair enough. Are there any subtitles?", "In Hungarian. But a fridge is the same in every language!", "En hongrois. Mais un frigo, c'est pareil dans toutes les langues !"],
          ["In spite of the fridge, I'm in.", "That's the spirit! I'll get the big popcorn.", "Voilà le bon état d'esprit ! Je prends le grand pop-corn."],
          ["!Despite of the fridge, I'm in.", "Despite walks alone, without of.", "Despite the fridge, ou in spite of the fridge."]),
        dit("Three hours later… I cried twice. That poor yoghurt. So, was it worth seeing?", "Trois heures plus tard… J'ai pleuré deux fois. Ce pauvre yaourt. Alors, ça valait le coup ?"),
        choix(["It was such a strange film that I loved it.", "I knew it! Next week: a Polish film about a lamp. You're coming.", "Je le savais ! La semaine prochaine : un film polonais sur une lampe. Tu viens."],
          ["!It was so strange film that I loved it.", "So likes adjectives alone. With a film, take such!", "Such a + adjectif + nom."],
          ["If I'd known, I would have brought a pillow.", "Ha! Next week: a Polish film about a lamp. Bring two pillows.", "Ha ! La semaine prochaine : un film polonais sur une lampe. Apporte deux oreillers."]),
      ],
    },
  });
})();
