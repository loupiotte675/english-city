// Vague 3, Maplewood (A2), quartier 5 : la salle de sport de Kira. Format : voir a2-base.js.
(function () {
  const { trou, qcm, ordre, ecrire, lignes, dit, choix, libre } = window.A2;
  window.QUARTIERS_A2.push({
    id: "sport", nom: "La Salle de sport", situation: "Le corps, les habitudes, les conseils", niveau: "A2",
    guide: "kira", dessin: "sport", couleur: "#d8600f",
    bonjour: ["Ready to move?", "On a déjà marché dans toutes les rues de Rosebury, alors tu es échauffé ! Zéro pression : ici, même une minute, ça compte."],
    lecons: [
      {
        id: "sport-1", titre: "Quel sport pour toi ?", sousTitre: "I love swimming, I hate running",
        notions: [
          { texte: "Après <b>like</b>, <b>love</b>, <b>hate</b> (détester) et <b>don't mind</b> (ça ne me dérange pas), le verbe prend <b>-ing</b> : <b>I love swimming</b> (j'adore nager). Le -ing transforme l'action en « chose » qu'on aime, un peu comme « la natation » au lieu de « nager ».", exemple: { en: "I hate running, but I love dancing.", fr: "Je déteste courir, mais j'adore danser." },
            exos: [
              trou("She loves ___. (cook)", "Elle adore cuisiner.", "cooking"),
              qcm("« Ça ne me dérange pas d'attendre » se dit :", ["I don't mind waiting.", "I don't mind wait.", "I'm not mind waiting."], "Don't mind + -ing."),
            ] },
          { texte: "Trois verbes pour le sport. <b>Play</b> pour les jeux avec un ballon ou un adversaire : <b>play football</b>. <b>Go</b> pour ce qui finit en -ing : <b>go swimming</b>, <b>go running</b>. <b>Do</b> pour le reste : <b>do yoga</b>, <b>do judo</b>. En français on « fait » tout ; en anglais, il faut choisir !", exemple: { en: "I play tennis and my sister does yoga.", fr: "Je joue au tennis et ma sœur fait du yoga." },
            exos: [
              qcm("Complète : We ___ swimming every Sunday.", ["go", "play", "do"], "Ça finit en -ing : go."),
              qcm("Complète : Do you ___ football?", ["play", "go", "do"], "Un ballon : play."),
              ecrire("Je fais du yoga.", ["I do yoga"], "Ni ballon, ni -ing : do."),
            ] },
        ],
        mots: `sport | sport | What's your favourite sport? | Quel est ton sport préféré ?
football | football | We play football on Saturday. | On joue au football le samedi.
tennis | tennis | Do you play tennis? | Tu joues au tennis ?
basketball | basket | He plays basketball after school. | Il joue au basket après l'école.
running | course à pied | Running is good for the heart. | La course à pied est bonne pour le cœur.
cycling | vélo (le sport) | Cycling is my favourite sport. | Le vélo est mon sport préféré.
yoga | yoga | I do yoga every morning. | Je fais du yoga tous les matins.
team | équipe | Our team is the best! | Notre équipe est la meilleure !
member | membre | Are you a member? | Vous êtes membre ?
membership | abonnement, adhésion | The membership is monthly. | L'abonnement est mensuel.
join | rejoindre, s'inscrire à | I'd like to join the gym. | Je voudrais m'inscrire à la salle de sport.
hate | détester | I hate running in the rain. | Je déteste courir sous la pluie.
don't mind | ça ne me dérange pas de | I don't mind waiting. | Ça ne me dérange pas d'attendre.
class | cours | The class starts at six. | Le cours commence à six heures.
instructor | moniteur, monitrice | The instructor is very funny. | Le moniteur est très drôle.
beginner | débutant, débutante | This class is for beginners. | Ce cours est pour les débutants.
level | niveau | What's your level? | Quel est ton niveau ?
changing room | vestiaire | The changing rooms are downstairs. | Les vestiaires sont en bas.
locker | casier | Put your bag in a locker. | Mets ton sac dans un casier.
fun | amusant, amusement | This class is really fun! | Ce cours est vraiment amusant !`,
        dialogue: {
          titre: "Le premier jour", allure: 1.14, voix: { A: "kira", B: "tom" },
          lignes: lignes(`A | Hi Tom! Are you here to join the gym? | Salut Tom ! Tu viens t'inscrire à la salle ?
B | Maybe. But I hate running, and I'm not very strong. | Peut-être. Mais je déteste courir, et je ne suis pas très fort.
A | No problem! What do you like doing? | Pas de problème ! Qu'est-ce que tu aimes faire ?
B | I like swimming, and I don't mind cycling. | J'aime nager, et le vélo, ça ne me dérange pas.
A | We've got a cycling class for beginners on Tuesday. It's really fun, with loud music. | On a un cours de vélo pour débutants le mardi. C'est très amusant, avec de la musique à fond.
B | How much is the membership? | L'abonnement est à combien ?
A | Twenty-five pounds a month. The first class is free. | Vingt-cinq livres par mois. Le premier cours est gratuit.
B | Free? OK, see you on Tuesday! | Gratuit ? D'accord, à mardi !`),
          questions: [
            ["Que déteste Tom ?", ["Courir", "Nager", "Faire du vélo"]],
            ["Quand est le cours pour débutants ?", ["Le mardi", "Le jeudi", "Le samedi"]],
          ],
        },
        lecture: {
          titre: "Le tableau des cours",
          en: "Welcome to Maplewood Gym! Monday at six: yoga, all levels. Tuesday at seven: cycling for beginners. Wednesday at six: basketball, bring your friends and make a team! Thursday is quiet: no classes, but the gym is open. Friday at five: dancing with Kira, the most popular class of the week. Members can join every class for free. The lockers cost one pound, but you get your coin back.",
          fr: "Bienvenue à la salle de Maplewood ! Lundi à six heures : yoga, tous niveaux. Mardi à sept heures : vélo pour débutants. Mercredi à six heures : basket, viens avec tes amis et formez une équipe ! Le jeudi est calme : pas de cours, mais la salle est ouverte. Vendredi à cinq heures : danse avec Kira, le cours le plus apprécié de la semaine. Les membres peuvent suivre tous les cours gratuitement. Les casiers coûtent une livre, mais tu récupères ta pièce.",
          questions: [
            ["Quel est le cours le plus apprécié ?", ["La danse", "Le yoga", "Le basket"]],
            ["Que se passe-t-il le jeudi ?", ["Il n'y a pas de cours", "La salle est fermée", "C'est gratuit pour tous"]],
          ],
        },
      },
      {
        id: "sport-2", titre: "Suivre les consignes", sousTitre: "bend your knees slowly",
        notions: [
          { texte: "Pour dire <b>comment</b> on fait une action, on ajoute <b>-ly</b> à l'adjectif : <b>slow → slowly</b> (lentement), <b>quick → quickly</b> (rapidement). C'est notre « -ment » ! Si le mot finit par -y, il devient -ily : <b>easy → easily</b>. Ce mot se place souvent à la fin : <b>Breathe slowly</b>.", exemple: { en: "Bend your knees slowly.", fr: "Plie les genoux lentement." },
            exos: [
              trou("Lift the box ___. (careful)", "Soulève la boîte avec précaution.", "carefully"),
              qcm("« Elle parle calmement » se dit :", ["She speaks calmly.", "She speaks calm.", "She calmly is speak."], "Calm + -ly."),
            ] },
          { texte: "Attention aux exceptions : <b>good</b> devient <b>well</b> (bien) : <b>You swim well</b>, jamais « goodly ». Et <b>fast</b>, <b>hard</b> et <b>late</b> ne changent pas : <b>run fast</b> (courir vite), <b>work hard</b> (travailler dur). « Hardly » existe, mais veut dire « à peine » : gros piège !", exemple: { en: "She runs fast and she swims well.", fr: "Elle court vite et elle nage bien." },
            exos: [
              qcm("« Tu danses bien ! » se dit :", ["You dance well!", "You dance good!", "You dance goodly!"], "good → well."),
              ordre("Il s'entraîne dur tous les jours.", "He works hard every day.", "hardly"),
            ] },
        ],
        mots: `exercise | exercice, faire de l'exercice | This exercise is easy. | Cet exercice est facile.
warm up | s'échauffer | Always warm up first. | Échauffe-toi toujours d'abord.
stretch | s'étirer, étirer | Stretch your legs after running. | Étire tes jambes après la course.
bend | plier | Bend your knees. | Plie les genoux.
raise | lever | Raise your arms slowly. | Lève les bras lentement.
hold | tenir | Hold my hand. | Tiens-moi la main.
jump | sauter | Jump ten times! | Saute dix fois !
weights | haltères, poids | These weights are too heavy. | Ces haltères sont trop lourds.
learn | apprendre | I'm learning English. | J'apprends l'anglais.
treadmill | tapis de course | The treadmill is free now. | Le tapis de course est libre maintenant.
push-up | pompe (exercice) | I can do twelve push-ups. | Je sais faire douze pompes.
slowly | lentement | Can you speak more slowly? | Vous pouvez parler plus lentement ?
quickly | rapidement | He learns very quickly. | Il apprend très vite.
carefully | avec soin, prudemment | Read this carefully. | Lis ça attentivement.
muscle | muscle | My muscles hurt today. | J'ai mal aux muscles aujourd'hui.
repeat | répéter | Can you repeat, please? | Vous pouvez répéter, s'il vous plaît ?
sweat | transpirer, sueur | I sweat a lot in summer. | Je transpire beaucoup en été.
easily | facilement | You can do it easily. | Tu peux le faire facilement.
show | montrer | Show me your exercise. | Montre-moi ton exercice.
follow | suivre | Follow me, please. | Suivez-moi, s'il vous plaît.`,
        dialogue: {
          titre: "Dix de plus !", allure: 1.14, voix: { A: "kira", B: "ben" },
          lignes: lignes(`A | OK Ben, first we warm up. Jump slowly. Good! | OK Ben, d'abord on s'échauffe. Saute doucement. Bien !
B | I'm tired already. | Je suis déjà fatigué.
A | We started one minute ago! OK, one minute already counts. Now, take these weights and follow me. | On a commencé il y a une minute ! Bon, une minute, ça compte déjà. Maintenant, prends ces haltères et suis-moi.
B | Like this? | Comme ça ?
A | No, be careful with your back. Bend your knees, then lift slowly. | Non, fais attention à ton dos. Plie les genoux, puis soulève lentement.
B | OK… One… two… | OK… Un… deux…
A | You're doing really well! Now repeat ten times. | Tu te débrouilles super bien ! Maintenant, répète dix fois.
B | Ten? Can you show me again? Very, very slowly? | Dix ? Tu peux me remontrer ? Très, très lentement ?`),
          questions: [
            ["Quel conseil Kira donne-t-elle pour le dos ?", ["Plier les genoux", "Lever les bras", "Sauter"]],
            ["Combien de fois Ben doit-il répéter ?", ["Dix fois", "Deux fois", "Cent fois"]],
          ],
        },
        redaction: {
          titre: "Explique un exercice", mots: 20,
          consigne: "Explique à un ami débutant comment faire un exercice (ou une tâche simple : faire un thé, un lit…). Donne 3 étapes dans l'ordre, et un conseil.",
          points: [
            ["Commence par la première étape (first)", "\\bfirst\\b", "First, warm up for five minutes."],
            ["Donne la suite (then, after that, next)", "\\b(then|next|after that|second|finally)\\b", "Then bend your knees slowly."],
            ["Dis comment faire, avec un mot en -ly, well ou fast", "\\b\\w{3,}ly\\b|\\b(well|fast|hard)\\b", "Raise your arms slowly."],
            ["Donne un conseil (don't…, you should…, be careful)", "\\b(do not|should|must|always|never|careful)\\b", "Don't hurry!"],
          ],
          modele: "First, warm up for five minutes. Then stand up and bend your knees slowly. Hold for three seconds and go up again. Repeat ten times. Be careful with your back, and don't forget to breathe!",
          modeleFr: "D'abord, échauffe-toi cinq minutes. Ensuite, tiens-toi debout et plie les genoux lentement. Tiens trois secondes et remonte. Répète dix fois. Fais attention à ton dos, et n'oublie pas de respirer !",
        },
      },
      {
        id: "sport-3", titre: "Tu as déjà essayé ?", sousTitre: "Have you ever been…?",
        notions: [
          { texte: "Pour parler d'une <b>expérience de vie</b>, sans dire quand, l'anglais utilise <b>have + participe passé</b> : <b>I have climbed a mountain</b> (j'ai déjà escaladé une montagne). La question commence par <b>Have you ever…?</b> (as-tu déjà… ?), et « jamais » se dit <b>never</b> : <b>I've never tried</b>. C'est comme ouvrir ton album de souvenirs.", exemple: { en: "Have you ever tried yoga?", fr: "Tu as déjà essayé le yoga ?" },
            exos: [
              trou("Have you ___ played tennis?", "As-tu déjà joué au tennis ?", "ever"),
              qcm("« Je n'ai jamais surfé » se dit :", ["I've never surfed.", "I've ever surfed.", "I haven't never surfed."], "Never suffit : une seule négation."),
            ] },
          { texte: "Le participe passé, c'est -ed pour les verbes réguliers (played, tried). Les autres s'apprennent : be → <b>been</b>, do → <b>done</b>, see → <b>seen</b>. Mais dès que tu donnes une <b>date</b>, retour au passé simple : <b>I've been to London</b> (un jour, dans ma vie), <b>I went to London in May</b> (en mai).", exemple: { en: "I've been to Spain. I went there last year.", fr: "Je suis déjà allé en Espagne. J'y suis allé l'année dernière." },
            exos: [
              qcm("Hier, tu as nagé. Tu dis :", ["I swam yesterday.", "I have swum yesterday.", "I have swim yesterday."], "Il y a une date (yesterday) : passé simple."),
              ordre("Je n'ai jamais fait de yoga.", "I have never done yoga.", "ever"),
              ecrire("Tu es déjà allé à Londres ?", ["Have you ever been to London", "Have you been to London"], "Have you ever been…"),
            ] },
        ],
        mots: `ever | déjà (dans une question) | Have you ever tried it? | Tu as déjà essayé ?
been | été, allé (participe de be) | I've been to Scotland twice. | Je suis allé deux fois en Écosse.
done | fait (participe de do) | I've never done this before. | Je n'ai jamais fait ça avant.
marathon | marathon | She ran her first marathon. | Elle a couru son premier marathon.
climb | grimper, escalader | We climbed the mountain. | Nous avons escaladé la montagne.
surf | surfer | I want to learn to surf. | Je veux apprendre à surfer.
horse | cheval | The horse is very calm. | Le cheval est très calme.
ride | monter (à cheval), faire (du vélo) | Can you ride a bike? | Tu sais faire du vélo ?
sailing | voile (le sport) | We go sailing every summer. | On fait de la voile tous les étés.
dive | plonger | He dived into the pool. | Il a plongé dans la piscine.
experience | expérience | It was a great experience. | C'était une super expérience.
adventure | aventure | I love adventure! | J'adore l'aventure !
dangerous | dangereux | Is it dangerous? | C'est dangereux ?
exciting | passionnant, excitant | The race was so exciting! | La course était tellement passionnante !
boring | ennuyeux | This exercise is boring. | Cet exercice est ennuyeux.
scared | qui a peur, effrayé | I was scared on the bridge. | J'avais peur sur le pont.
several | plusieurs | I've tried several sports. | J'ai essayé plusieurs sports.
challenge | défi | It's a big challenge for me. | C'est un grand défi pour moi.
skateboard | skateboard | My son got a skateboard. | Mon fils a eu un skateboard.
hike | randonnée, faire une randonnée | We hiked for five hours. | On a fait cinq heures de randonnée.`,
        dialogue: {
          titre: "La peur du vide", allure: 1.14, voix: { A: "kira", B: "zoe" },
          lignes: lignes(`A | Zoe, have you ever been climbing? | Zoe, tu as déjà fait de l'escalade ?
B | No, never. I've done yoga and I've tried surfing, but never climbing. | Non, jamais. J'ai fait du yoga et j'ai essayé le surf, mais jamais l'escalade.
A | We're going on Saturday. Come with us! | On y va samedi. Viens avec nous !
B | Is it dangerous? | C'est dangereux ?
A | No, it's very safe. I've climbed in ten countries, and I've never had an accident. | Non, c'est très sûr. J'ai grimpé dans dix pays, et je n'ai jamais eu d'accident.
B | But I'm scared on a chair, Kira! | Mais j'ai peur sur une chaise, Kira !
A | Then it's a good challenge! | Alors c'est un bon défi !
B | OK. But I'll stay near the ground. | D'accord. Mais je resterai près du sol.`),
          questions: [
            ["Quel sport Zoe n'a-t-elle jamais essayé ?", ["L'escalade", "Le surf", "Le yoga"]],
            ["Combien d'accidents Kira a-t-elle eus ?", ["Aucun", "Un", "Dix"]],
          ],
        },
        lecture: {
          titre: "Soixante-dix ans et toujours en selle",
          en: "Mary is seventy-two, and she has never been bored in her life. She has climbed mountains in Scotland, she has sailed around Ireland and she has ridden a horse in Spain. Last year, she tried something new: she learned to skateboard with her grandson! She fell several times, but she laughed every time. Has she ever been scared? \"Only once,\" she says. \"I sang at a wedding. That was really dangerous!\"",
          fr: "Mary a soixante-douze ans, et elle ne s'est jamais ennuyée de sa vie. Elle a escaladé des montagnes en Écosse, elle a fait le tour de l'Irlande à la voile et elle est montée à cheval en Espagne. L'année dernière, elle a essayé quelque chose de nouveau : elle a appris le skateboard avec son petit-fils ! Elle est tombée plusieurs fois, mais elle a ri à chaque fois. A-t-elle déjà eu peur ? « Une seule fois », dit-elle. « J'ai chanté à un mariage. Ça, c'était vraiment dangereux ! »",
          questions: [
            ["Qu'a-t-elle appris l'année dernière ?", ["Le skateboard", "La voile", "L'équitation"]],
            ["Quand a-t-elle eu peur ?", ["En chantant à un mariage", "En montagne", "À cheval"]],
          ],
        },
      },
      {
        id: "sport-4", titre: "Le match", sousTitre: "I couldn't watch!",
        notions: [
          { texte: "Tu connais <b>can</b> (pouvoir, savoir faire). Au passé, il devient <b>could</b> : <b>I could swim when I was five</b> (je savais nager à cinq ans). Le négatif : <b>couldn't</b> : <b>I couldn't sleep</b> (je n'arrivais pas à dormir). Même forme pour tout le monde, et pas de to derrière.", exemple: { en: "I couldn't see the ball.", fr: "Je ne voyais pas le ballon." },
            exos: [
              trou("He ___ run because of his knee.", "Il ne pouvait pas courir à cause de son genou.", "couldn't", "could not"),
              qcm("« À dix ans, elle savait nager » se dit :", ["She could swim when she was ten.", "She can swim when she was ten.", "She could to swim when she was ten."], "Can au passé = could, sans to."),
            ] },
          { texte: "Le vocabulaire du match cache trois irréguliers : win → <b>won</b> (gagner), lose → <b>lost</b> (perdre), beat → <b>beat</b> (battre, il ne change pas !). On <b>gagne un match</b> (win a match) mais on <b>bat une équipe</b> (beat a team). Et le score se lit simplement : 2-0 se dit <b>two nil</b>.", exemple: { en: "We won the match two nil!", fr: "On a gagné le match deux à zéro !" },
            exos: [
              qcm("« Nous avons battu Leeds » se dit :", ["We beat Leeds.", "We won Leeds.", "We beated Leeds."], "On bat une équipe : beat."),
              ecrire("Nous avons perdu le match.", ["We lost the match", "We lost the game"], "lose → l…"),
            ] },
        ],
        mots: `match | match | The match starts at three. | Le match commence à trois heures.
score | score, marquer | What's the score? | Quel est le score ?
goal | but | What a beautiful goal! | Quel beau but !
win | gagner (un match) | I hope we win tonight. | J'espère qu'on va gagner ce soir.
player | joueur, joueuse | She's our best player. | C'est notre meilleure joueuse.
ball | ballon, balle | Give me the ball! | Donne-moi le ballon !
referee | arbitre | The referee stopped the match. | L'arbitre a arrêté le match.
pitch | terrain (de foot) | The pitch was very wet. | Le terrain était très mouillé.
stadium | stade | The stadium was full. | Le stade était plein.
fan | supporter, fan | I'm a big fan of this team. | Je suis un grand fan de cette équipe.
race | course | He came second in the race. | Il est arrivé deuxième de la course.
medal | médaille | She won a gold medal. | Elle a gagné une médaille d'or.
champion | champion, championne | They are the champions! | Ce sont les champions !
coach | entraîneur | Our coach is very calm. | Notre entraîneur est très calme.
against | contre | We play against Leeds on Sunday. | On joue contre Leeds dimanche.
couldn't | ne pouvait pas | I couldn't find my shoes. | Je ne trouvais pas mes chaussures.
beat | battre | They beat us last year. | Ils nous ont battus l'année dernière.
final | finale | We're in the final! | On est en finale !
cheer | encourager, acclamer | We cheered for our team. | On a encouragé notre équipe.
proud | fier | I'm so proud of you! | Je suis si fier de toi !`,
        dialogue: {
          titre: "La finale des moins de dix ans", allure: 1.16, voix: { A: "kira", B: "sam" },
          lignes: lignes(`A | How was your son's match? | Comment s'est passé le match de ton fils ?
B | Incredible! They were in the final, against Harbourton. | Incroyable ! Ils étaient en finale, contre Harbourton.
A | And? Did they win? | Et alors ? Ils ont gagné ?
B | Wait! After ten minutes, the score was three nil… for the other team. | Attends ! Au bout de dix minutes, le score était de trois à zéro… pour l'autre équipe.
A | Oh no! | Oh non !
B | I couldn't watch. But then my son scored twice! | Je ne pouvais pas regarder. Mais ensuite mon fils a marqué deux fois !
A | Amazing! So they won? | Génial ! Donc ils ont gagné ?
B | No, they lost three two. But he got a medal, and he slept with it! | Non, ils ont perdu trois à deux. Mais il a eu une médaille, et il a dormi avec !`),
          questions: [
            ["Quel a été le score final ?", ["3-2", "3-0", "2-2"]],
            ["Combien de buts le fils de Sam a-t-il marqués ?", ["Deux", "Trois", "Aucun"]],
          ],
        },
        redaction: {
          titre: "Raconte un match", mots: 25,
          consigne: "Raconte un match, une course ou un jeu (vrai ou inventé) : qui jouait, où, le score ou le résultat, et ce que tu as ressenti.",
          points: [
            ["Dis quand ou où", "\\b(yesterday|last \\w+|ago|on \\w+day|at the \\w+|in the \\w+|when i was)\\b", "Last Sunday, I was at the stadium."],
            ["Dis qui jouait contre qui", "\\b(against|played|play|team)\\b", "We played against Leeds."],
            ["Donne le résultat (won, lost, beat, the score was)", "\\b(won|lost|beat|score|scored|finished|came)\\b", "We won two one."],
            ["Dis ce que tu as ressenti", "\\b(i|we) (was|were|felt|could not|loved|hated)\\b|\\b(proud|happy|sad|disappointed|exciting|fun)\\b", "I was so proud!"],
          ],
          modele: "Last Sunday, I was at the stadium with my brother. Our team played against Leeds. The match was very exciting. We couldn't sit down! Our best player scored at the end and we won two one. I was so happy!",
          modeleFr: "Dimanche dernier, j'étais au stade avec mon frère. Notre équipe jouait contre Leeds. Le match était très passionnant. On ne tenait pas assis ! Notre meilleur joueur a marqué à la fin et on a gagné deux à un. J'étais tellement content !",
        },
      },
      {
        id: "sport-5", titre: "Bien manger", sousTitre: "if you eat better…",
        notions: [
          { texte: "Avec <b>if</b> (si), on relie une condition à son résultat : <b>If you eat well, you'll feel better</b> (si tu manges bien, tu te sentiras mieux). Côté <b>if</b> : présent. Côté résultat : <b>will</b>. Exactement comme en français : on ne dit pas « si tu mangeras » !", exemple: { en: "If you skip breakfast, you'll be hungry.", fr: "Si tu sautes le petit-déjeuner, tu auras faim." },
            exos: [
              qcm("Complète : If it rains, we ___ inside.", ["will stay", "stayed", "would stayed"], "Le résultat : will + verbe."),
              trou("___ you eat too fast, you'll be ill.", "Si tu manges trop vite, tu seras malade.", "if"),
            ] },
          { texte: "Quand c'est <b>toujours</b> vrai, comme une loi, on met le présent des deux côtés : <b>If I drink coffee at night, I don't sleep</b>. Tu peux aussi donner un ordre après if : <b>If you're thirsty, drink water</b>. Et tu peux retourner la phrase : <b>Drink water if you're thirsty</b> (sans virgule).", exemple: { en: "If you're hungry, eat an apple.", fr: "Si tu as faim, mange une pomme." },
            exos: [
              ordre("Si tu es fatigué, repose-toi.", "If you are tired, rest.", "will"),
              ecrire("Si tu as soif, bois de l'eau.", ["If you're thirsty, drink water", "If you're thirsty drink some water", "Drink water if you're thirsty"], "If you're thirsty,…"),
            ] },
        ],
        mots: `if | si | If you're cold, close the window. | Si tu as froid, ferme la fenêtre.
diet | alimentation, régime | A good diet is important. | Une bonne alimentation, c'est important.
protein | protéines | Eggs are full of protein. | Les œufs sont pleins de protéines.
snack | en-cas, goûter | I have a snack at four. | Je prends un goûter à quatre heures.
energy | énergie | I've got no energy today. | Je n'ai pas d'énergie aujourd'hui.
calorie | calorie | How many calories are in this cake? | Combien de calories y a-t-il dans ce gâteau ?
lose weight | perdre du poids | He wants to lose weight. | Il veut perdre du poids.
put on weight | prendre du poids | I put on weight in winter. | Je prends du poids en hiver.
skip | sauter (un repas) | Don't skip breakfast! | Ne saute pas le petit-déjeuner !
nuts | noix, fruits à coque | I'm allergic to nuts. | Je suis allergique aux fruits à coque.
beans | haricots | I love beans on toast. | J'adore les haricots sur du pain grillé.
fat | gras, graisse | There's a lot of fat in cheese. | Il y a beaucoup de gras dans le fromage.
become | devenir | It becomes easier every week. | Ça devient plus facile chaque semaine.
portion | portion | One small portion, please. | Une petite portion, s'il vous plaît.
junk food | malbouffe | I eat too much junk food. | Je mange trop de malbouffe.
recipe | recette | Can you send me the recipe? | Tu peux m'envoyer la recette ?
smoothie | smoothie | A banana smoothie, please. | Un smoothie à la banane, s'il vous plaît.
natural | naturel | This juice is natural. | Ce jus est naturel.
regularly | régulièrement | Drink water regularly. | Bois de l'eau régulièrement.
lentils | lentilles | Lentils are cheap and healthy. | Les lentilles sont bon marché et saines.`,
        dialogue: {
          titre: "Le smoothie vert", allure: 1.16, voix: { A: "kira", B: "liam" },
          lignes: lignes(`B | Kira, I've got no energy. Look at me! | Kira, je n'ai aucune énergie. Regarde-moi !
A | What did you have for breakfast? | Tu as pris quoi au petit-déjeuner ?
B | Nothing. I always skip breakfast. | Rien. Je saute toujours le petit-déjeuner.
A | If you skip breakfast, you'll be tired all morning. Here, try this smoothie. | Si tu sautes le petit-déjeuner, tu seras fatigué toute la matinée. Tiens, goûte ce smoothie.
B | It's green. Why is it green? | Il est vert. Pourquoi il est vert ?
A | It's cucumber, apple and beans. | C'est concombre, pomme et haricots.
B | Beans? In a smoothie? | Des haricots ? Dans un smoothie ?
A | If you finish it, I'll give you a biscuit. | Si tu le finis, je te donne un biscuit.
B | …Actually, it's not bad! | …En fait, c'est pas mauvais !`),
          questions: [
            ["Pourquoi Liam est-il fatigué ?", ["Il ne prend pas de petit-déjeuner", "Il court trop", "Il dort mal"]],
            ["Qu'y a-t-il de surprenant dans le smoothie ?", ["Des haricots", "Des œufs", "Du fromage"]],
          ],
        },
        lecture: {
          titre: "La recette de Kira",
          en: "Lentil soup for four people. You need two onions, three carrots, a tin of tomatoes and a cup of lentils. Cut the vegetables. Cook the onions slowly in a little oil. Add everything and a litre of water. Wait thirty minutes. If you like spicy food, add some pepper. If the soup is too thick, add water. It's cheap, it's full of protein, and if you make a lot, you'll have lunch for tomorrow!",
          fr: "Soupe de lentilles pour quatre personnes. Il te faut deux oignons, trois carottes, une boîte de tomates et une tasse de lentilles. Coupe les légumes. Fais cuire les oignons doucement dans un peu d'huile. Ajoute tout le reste et un litre d'eau. Attends trente minutes. Si tu aimes les plats épicés, ajoute du poivre. Si la soupe est trop épaisse, ajoute de l'eau. C'est pas cher, c'est plein de protéines, et si tu en fais beaucoup, tu auras ton déjeuner pour demain !",
          questions: [
            ["Que faire si la soupe est trop épaisse ?", ["Ajouter de l'eau", "Ajouter du poivre", "Attendre une heure"]],
            ["Combien de carottes faut-il ?", ["Trois", "Deux", "Quatre"]],
          ],
        },
      },
      {
        id: "sport-6", titre: "Se fixer un objectif", sousTitre: "I run to feel better",
        notions: [
          { texte: "Pour dire <b>dans quel but</b> tu fais quelque chose, <b>to</b> + verbe suffit : <b>I run to feel better</b> (je cours <b>pour</b> me sentir mieux). Pas besoin de for ! « For » va avec un nom (<b>for my health</b>), « to » avec un verbe. Deux serrures, deux clés.", exemple: { en: "I'm learning English to watch series.", fr: "J'apprends l'anglais pour regarder des séries." },
            exos: [
              qcm("« Je suis venu pour t'aider » se dit :", ["I came to help you.", "I came for help you.", "I came for to help you."], "Pour + verbe = to."),
              trou("I went to the shop ___ buy some milk.", "Je suis allé au magasin pour acheter du lait.", "to"),
            ] },
          { texte: "Faisons le tri du futur. <b>Going to</b> : c'est décidé, c'est dans ton agenda. <b>Will</b> : tu décides maintenant, tu promets ou tu imagines l'avenir : <b>I think I'll succeed</b> (je pense que je vais réussir). Au négatif : <b>I won't give up!</b> (je n'abandonnerai pas !).", exemple: { en: "I'm going to run every day. I won't stop!", fr: "Je vais courir tous les jours. Je n'arrêterai pas !" },
            exos: [
              qcm("Tu as déjà acheté ton billet pour Rome. Tu dis :", ["I'm going to visit Rome.", "Maybe I'll visit Rome.", "I visit Rome yesterday."], "C'est décidé : going to."),
              ordre("Je pense que tu vas réussir.", "I think you will succeed.", "going"),
              ecrire("Je n'abandonnerai pas ! (give up)", ["I won't give up", "I will not give up"], "I won't…"),
            ] },
        ],
        mots: `aim | but, objectif | My aim is to run ten kilometres. | Mon but, c'est de courir dix kilomètres.
progress | progrès | You're making great progress! | Tu fais de gros progrès !
improve | améliorer, s'améliorer | I want to improve my English. | Je veux améliorer mon anglais.
motivated | motivé | I'm very motivated today. | Je suis très motivé aujourd'hui.
reach | atteindre | She reached the top first. | Elle a atteint le sommet en premier.
achieve | réussir, accomplir | You can achieve a lot in a year. | On peut accomplir beaucoup en un an.
result | résultat | The results are very good. | Les résultats sont très bons.
step | étape, pas | One step at a time. | Une étape à la fois.
programme | programme | Follow this programme for a month. | Suis ce programme pendant un mois.
lazy | paresseux | I'm a bit lazy on Sundays. | Je suis un peu paresseux le dimanche.
effort | effort | It takes time and effort. | Ça demande du temps et des efforts.
possible | possible | Is it possible to start today? | C'est possible de commencer aujourd'hui ?
impossible | impossible | Nothing is impossible! | Rien n'est impossible !
succeed | réussir | If you practise, you'll succeed. | Si tu t'entraînes, tu réussiras.
fail | échouer | Don't be afraid to fail. | N'aie pas peur d'échouer.
believe | croire | I believe in you! | Je crois en toi !
record | record | It's a new world record! | C'est un nouveau record du monde !
measure | mesurer | Measure your progress every week. | Mesure tes progrès chaque semaine.
future | avenir | What are your plans for the future? | Quels sont tes projets pour l'avenir ?
personal | personnel | It's my personal record. | C'est mon record personnel.`,
        dialogue: {
          titre: "Un petit pas après l'autre", allure: 1.16, voix: { A: "kira", B: "priya" },
          lignes: lignes(`A | So, Priya, what's your aim this year? | Alors, Priya, quel est ton objectif cette année ?
B | I'm going to run a marathon! | Je vais courir un marathon !
A | Wow! How far can you run now? | Waouh ! Tu peux courir quelle distance, là ?
B | To the bus stop. | Jusqu'à l'arrêt de bus.
A | OK… Let's start with small steps. Run for five minutes, three times a week. | OK… Commençons par de petites étapes. Cours cinq minutes, trois fois par semaine.
B | Only five minutes? | Seulement cinq minutes ?
A | Yes. Next week, six. If you're patient, you'll succeed. | Oui. La semaine prochaine, six. Si tu es patiente, tu réussiras.
B | And when I'm lazy? | Et quand j'ai la flemme ?
A | Then do just one minute! Put your shoes on and walk to the door. That's already a good result! | Alors fais juste une minute ! Mets tes baskets et marche jusqu'à la porte. C'est déjà un bon résultat !`),
          questions: [
            ["Par quoi Priya doit-elle commencer ?", ["Courir cinq minutes", "Un marathon", "Courir tous les jours"]],
            ["Que faire les jours de flemme ?", ["Mettre ses baskets et aller à la porte", "Rester au lit", "Courir deux fois plus"]],
          ],
        },
        redaction: {
          titre: "Ton objectif", mots: 25,
          consigne: "Quel est ton objectif pour cette année (sport, anglais, travail…) ? Dis ce que tu vas faire, pour quoi, combien de fois par semaine, et ce que tu te promets.",
          points: [
            ["Annonce ton projet avec going to ou my aim is", "\\b(going to|my aim is|i want to|i would like to)\\b", "I'm going to improve my English."],
            ["Dis dans quel but (to + verbe, ou because)", "\\bto (watch|feel|be|understand|speak|have|lose|get|travel|find|work|help|run|read|talk|live|become|see|win|make|learn|improve)\\b|\\bbecause\\b", "I'm learning English to watch series."],
            ["Dis combien de fois", "\\b(every (day|week|morning|evening|\\w+day)|once|twice|times|minutes|hours?) ?\\b", "I'm going to practise every day."],
            ["Fais une promesse avec will ou won't", "\\bwill\\b|\\bwon't\\b|\\bpromise\\b", "I won't give up!"],
          ],
          modele: "This year, I'm going to improve my English. My aim is to watch a series without subtitles. I'm going to practise fifteen minutes every day. If I'm tired, I'll do only one minute. But I won't give up!",
          modeleFr: "Cette année, je vais améliorer mon anglais. Mon but, c'est de regarder une série sans sous-titres. Je vais m'entraîner quinze minutes tous les jours. Si je suis fatigué, je ferai seulement une minute. Mais je n'abandonnerai pas !",
        },
      },
    ],
    mission: {
      titre: "Mission : ta première séance", lieu: "Maplewood Gym", role: "ta coach, en baskets",
      lignes: [
        dit("Hey, it's me! In Rosebury, I was your English coach. Here, I'm your sports coach too! Is this your first time at the gym?", "Salut, c'est moi ! À Rosebury, j'étais ta coach d'anglais. Ici, je suis aussi ta coach de sport ! C'est ta première fois à la salle ?"),
        choix(["Yes, it is. I'd like to join the gym.", "Great! We walked a lot on Market Street. Have you ever done any other sport?", "Super ! On a beaucoup marché dans Market Street. Tu as déjà fait un autre sport ?"],
          ["!Yes, I am. I like join.", "Almost!", "Is this…? → Yes, it is. Et : I'd like to join the gym."]),
        choix(["Yes, I played football when I was a child.", "Great! And what do you like doing now?", "Super ! Et qu'est-ce que tu aimes faire maintenant ?"],
          ["No, never. I'm a complete beginner!", "Perfect! You were a beginner in English too, and look at you now! What do you like doing?", "Parfait ! En anglais aussi, tu étais débutant, et regarde-toi maintenant ! Qu'est-ce que tu aimes faire ?"],
          ["!Yes, I have played football yesterday when I am child.", "Yesterday… or as a child?", "Un moment précis du passé : I played football when I was a child."]),
        libre("Dis ce que tu aimes faire (I like / I love + -ing)", "\\b(like|love|enjoy|do not mind|prefer)\\b.*(ing\\b|yoga|football|tennis|basketball|sport|music|nothing)", "I love swimming.", "Nice! And why do you want to come to the gym?", "Sympa ! Et pourquoi tu veux venir à la salle ?"),
        libre("Dis dans quel but (to… ou because…)", "\\b(to \\w+|because|for)\\b", "To feel better and to have more energy.", "Good aim! OK, let's warm up. Raise your arms… slowly! Are you OK?", "Bon objectif ! Allez, on s'échauffe. Lève les bras… lentement ! Ça va ?"),
        choix(["Yes, but can you show me again, please?", "Of course! Like this. You're doing really well!", "Bien sûr ! Comme ça. Tu te débrouilles super bien !"],
          ["Yes! Is this correct?", "Perfect! Bend your knees a little… you're doing really well!", "Parfait ! Plie un peu les genoux… tu te débrouilles super bien !"],
          ["!Yes, I do it very good!", "You do it very WELL!", "Good devient well quand on parle de la façon de faire : I do it very well."]),
        dit("You learned six hundred words in Rosebury, so ten push-ups are easy! If you finish, I'll give you a free smoothie!", "Tu as appris six cents mots à Rosebury, alors dix pompes, c'est facile ! Si tu finis, je t'offre un smoothie !"),
        choix(["Ten? OK, I'll try!", "Seven… eight… nine… TEN! High five!", "Sept… huit… neuf… DIX ! Tape là !"],
          ["Is the smoothie green?", "Ha! Yes, with beans. Eight… nine… TEN! High five!", "Ha ! Oui, avec des haricots. Huit… neuf… DIX ! Tape là !"],
          ["!I couldn't to do ten!", "Yes, you can!", "Couldn't = passé, et jamais de to derrière. Maintenant : I can't do ten!"]),
        libre("Dis ce que tu vas faire la prochaine fois (going to / will)", "\\b(going to|will|see you|next)\\b", "I'm going to come twice a week.", "That's the spirit! Small steps, big results.", "Voilà le bon état d'esprit ! Petits pas, grands résultats."),
        choix(["Thanks, Kira! See you on Tuesday!", "See you! And if you're tired, just come for one minute!", "À mardi ! Et si tu es fatigué, viens juste une minute !"],
          ["!Thanks, Kira! See you Tuesday last!", "Last Tuesday? You have a time machine?", "Last = dernier (passé). Pour mardi qui vient : See you on Tuesday."]),
      ],
    },
  });
})();
