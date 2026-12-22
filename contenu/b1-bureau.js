// Vague 4, Harbourton (B1), quartier 1 : le bureau de Harbour Tech, où Méghane dirige l'équipe. Format : voir outils-contenu.js.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_B1 ||= []).push({
    id: "bureau", nom: "Le Bureau", situation: "Le travail, l'équipe, les réunions", niveau: "B1",
    guide: "meghane", dessin: "bureau", couleur: "#5b6ee1",
    bonjour: ["New town, new job: I'm your team leader!", "Après les avions, je dirige l'équipe de Harbour Tech, une petite boîte informatique sur le port. Toi, tu es le nouveau technicien. Ici, on apprend à parler de son travail, à ouvrir un ticket et à survivre aux réunions."],
    lecons: [
      lecon("bureau-1", "Le premier jour", "I work in IT, I'm working on…", {
        n: [
          note("En anglais, il y a deux présents. <b>I work</b> = en général, c'est mon métier. <b>I'm working</b> = en ce moment, ces jours-ci. C'est la différence entre « je suis technicien » et « là, je suis sur un projet ». Pense à une photo (I'm working) et à une carte de visite (I work).", "I work in IT. This week, I'm working on a new network.", "Je travaille dans l'informatique. Cette semaine, je travaille sur un nouveau réseau.",
            q("Tu présentes ton métier en général. Tu dis :", "I fix computers. | I'm fixing computers. | I fixing computers.", "En général, tous les jours : le présent simple."),
            t("Sorry, I can't talk, I ___ on a problem. (work)", "Désolé, je ne peux pas parler, je travaille sur un problème.", "'m working", "am working")),
          note("Pour dire de quoi tu t'occupes, trois formules toutes prêtes : <b>I'm in charge of</b> (je suis responsable de), <b>I deal with</b> (je m'occupe de, je gère), <b>I look after</b> (je veille sur). Derrière, un nom ou un verbe en <b>-ing</b> : I'm in charge of <b>backing up</b> the servers.", "I'm in charge of the network.", "Je suis responsable du réseau.",
            o("Elle s'occupe des clients.", "She deals with the customers.", "of"),
            e("Je suis responsable du réseau.", "I'm in charge of the network | I am in charge of the network", "I'm in ch…")),
        ],
        mots: `colleague | collègue | My colleague sits next to me. | Mon collègue est assis à côté de moi.
company | entreprise | It's a small company of twenty people. | C'est une petite entreprise de vingt personnes.
technician | technicien, technicienne | We need a technician right now. | Il nous faut un technicien tout de suite.
network | réseau | The network is down again. | Le réseau est encore en panne.
in charge of | responsable de | Who's in charge of the keys? | Qui est responsable des clés ?
deal with | s'occuper de, gérer | I deal with twenty calls a day. | Je gère vingt appels par jour.
look after | s'occuper de, veiller sur | I look after the servers. | Je m'occupe des serveurs.
department | service (dans une entreprise) | The sales department is upstairs. | Le service des ventes est à l'étage.
headquarters | siège (d'une entreprise) | Our headquarters are in Bristol. | Notre siège est à Bristol.
badge | badge | You can't get in without your badge. | On ne peut pas entrer sans son badge.
office | bureau (la pièce, le lieu) | The office opens at eight. | Le bureau ouvre à huit heures.
full-time | à plein temps | I've got a full-time job now. | J'ai un travail à plein temps maintenant.
part-time | à temps partiel | He works part-time, three days a week. | Il travaille à temps partiel, trois jours par semaine.
hire | embaucher | They want to hire two people. | Ils veulent embaucher deux personnes.
trainee | stagiaire, apprenti | The trainee starts on Monday. | Le stagiaire commence lundi.
training | formation | The training takes two days. | La formation dure deux jours.
skill | compétence | Listening is a useful skill. | Savoir écouter est une compétence utile.
currently | en ce moment, actuellement | We're currently looking for a new office. | Nous cherchons actuellement un nouveau bureau.
settle in | prendre ses marques, s'installer | Take a week to settle in. | Prends une semaine pour prendre tes marques.
introduce | présenter (quelqu'un) | Let me introduce you to the team. | Je vais te présenter à l'équipe.
get on with | bien s'entendre avec | I get on with everyone here. | Je m'entends bien avec tout le monde ici.
workplace | lieu de travail | It's a friendly workplace. | C'est un lieu de travail sympathique.`,
        d: dial("Bienvenue chez Harbour Tech", 1.15, "A=meghane,B=callum", `
A | Morning! You must be the new technician. No, wait, that's Callum. Callum, you've worked here for six years! | Bonjour ! Tu dois être le nouveau technicien. Non, attends, c'est Callum. Callum, tu travailles ici depuis six ans !
B | It's the haircut, isn't it? | C'est la coupe de cheveux, c'est ça ?
A | Sorry! OK, so where's the new one? | Pardon ! Bon, alors il est où, le nouveau ?
B | At the front door. His badge isn't working. | À la porte d'entrée. Son badge ne marche pas.
A | Great start. Can you deal with it? | Ça commence bien. Tu peux t'en occuper ?
B | I'm in charge of printers, not doors. | Moi, je suis responsable des imprimantes, pas des portes.
A | Callum, it's raining. | Callum, il pleut.
B | Fine, I'm going. But I'm not carrying his bags. | D'accord, j'y vais. Mais je ne porte pas ses sacs.`,
          `Pourquoi le nouveau est-il dehors ? | Son badge ne marche pas | Il est en avance | Il a oublié son badge
De quoi Callum s'occupe-t-il ? | Des imprimantes | Des portes | Des clients`),
        r: redac("Me présenter à l'équipe", 30, "C'est ton premier jour. Écris un message à l'équipe : dis qui tu es, dis ce que tu fais au travail, dis sur quoi tu travailles cette semaine, et termine gentiment.", [
          ["Présente-toi", "\\b(i am|my name is)\\b", "Hi everyone, I'm Alex."],
          ["Dis ce que tu fais, en général", "\\b(i (work|fix|repair|deal|look|help|install)|in charge of)\\b", "I'm in charge of the network."],
          ["Dis ce que tu fais en ce moment (I'm …ing)", "\\bi am (currently )?\\w+ing\\b", "This week, I'm working on the printers."],
          ["Termine gentiment", "\\b(look forward|looking forward|see you|nice to|happy to|pleased to|thanks|thank you|coffee|lunch)\\b", "See you at lunch!"],
        ], "Hi everyone, I'm Alex, the new technician. I look after the network and I help people with their computers. This week, I'm working on the printers with Callum. I'm happy to be here. See you at lunch!", "Bonjour à tous, je suis Alex, le nouveau technicien. Je m'occupe du réseau et j'aide les gens avec leurs ordinateurs. Cette semaine, je travaille sur les imprimantes avec Callum. Je suis content d'être ici. À tout à l'heure au déjeuner !"),
      }),
      lecon("bureau-2", "L'équipe", "the woman who runs sales", {
        n: [
          note("Pour préciser de qui tu parles, colle un petit mot après la personne : <b>who</b> pour les gens, <b>which</b> pour les choses, et <b>that</b> qui marche pour les deux. C'est notre « qui » ou « que » : the man <b>who</b> sits by the window = l'homme <b>qui</b> est assis près de la fenêtre.", "The woman who runs sales is Hannah.", "La femme qui dirige les ventes, c'est Hannah.",
            t("The man ___ fixed my screen was very patient.", "L'homme qui a réparé mon écran était très patient.", "who", "that"),
            q("« La machine qui fait du bruit » se dit :", "the machine that makes a noise | the machine who makes a noise | the machine it makes a noise", "Une machine n'est pas une personne : which ou that.")),
          note("Quand le mot veut dire « <b>que</b> » (et pas « qui »), tu peux le supprimer, et les Anglais le font tout le temps : the guy <b>(that)</b> I met = le gars <b>que</b> j'ai rencontré. Le truc : s'il y a déjà I, you, she… juste après, tu peux l'enlever.", "The report you wrote is great.", "Le rapport que tu as écrit est super.",
            o("L'ordinateur que j'utilise est lent.", "The computer I use is slow.", "who"),
            q("Dans quelle phrase peut-on enlever « that » ?", "The coffee that you made is cold. | The man that called was angry. | The door that opens is blue.", "Après that, il y a déjà « you » : on peut l'enlever.")),
        ],
        mots: `run | diriger, gérer (une équipe, un café) | They run a small café. | Ils tiennent un petit café.
boss | patron, chef | My boss is on holiday this week. | Mon chef est en vacances cette semaine.
assistant | assistant, assistante | Ask my assistant for the file. | Demande le dossier à mon assistante.
accountant | comptable | The accountant checks every receipt. | Le comptable vérifie chaque reçu.
engineer | ingénieur | The engineer who built it has left. | L'ingénieur qui l'a construit est parti.
sales | les ventes | Sales are better this month. | Les ventes sont meilleures ce mois-ci.
marketing | marketing | Marketing wants a new logo. | Le marketing veut un nouveau logo.
human resources | ressources humaines | Send the form to human resources. | Envoie le formulaire aux ressources humaines.
reliable | fiable | He's the most reliable person here. | C'est la personne la plus fiable ici.
patient with | patient avec | Be patient with new people. | Sois patient avec les nouveaux.
hard-working | travailleur, bosseur | She's hard-working and always on time. | Elle est travailleuse et toujours à l'heure.
bossy | autoritaire, qui donne des ordres | My sister can be a bit bossy. | Ma sœur peut être un peu autoritaire.
easy-going | facile à vivre, décontracté | Our manager is quite easy-going. | Notre responsable est plutôt décontractée.
strict | strict | They're strict about passwords. | Ils sont stricts sur les mots de passe.
stubborn | têtu | He's too stubborn to ask for help. | Il est trop têtu pour demander de l'aide.
helpful | serviable, utile | The people at reception are very helpful. | Les gens à l'accueil sont très serviables.
share an office | partager un bureau | I share an office with Nadia. | Je partage un bureau avec Nadia.
used to noise | habitué au bruit | Are you used to noise? | Tu es habitué au bruit ?
sense of humour | sens de l'humour | You need a sense of humour here. | Il faut avoir le sens de l'humour ici.
both of them | tous les deux | Both of them work in sales. | Ils travaillent tous les deux aux ventes.
corridor | couloir | The toilets are down the corridor. | Les toilettes sont au bout du couloir.
staff | le personnel | The staff eat at one o'clock. | Le personnel mange à une heure.`,
        d: dial("Qui est qui ?", 1.15, "A=meghane,B=nadia", `
A | So, that's the whole team. Any questions? | Voilà, c'est toute l'équipe. Des questions ?
B | Yes. Who's the man that never says hello? | Oui. C'est qui, l'homme qui ne dit jamais bonjour ?
A | Owen. He runs the company. | Owen. C'est lui qui dirige l'entreprise.
B | Oh. And the woman who laughs at everything? | Ah. Et la femme qui rit de tout ?
A | Hannah, from sales. She's really hard-working, and really loud. | Hannah, des ventes. Elle est très travailleuse, et très bruyante.
B | I share an office with her. | Je partage un bureau avec elle.
A | Then I've got something you'll love. | Alors j'ai quelque chose qui va te plaire.
B | A new office? | Un nouveau bureau ?
A | Headphones. | Un casque.`,
          `Qui est Owen ? | Le directeur de l'entreprise | Un client | Le comptable
Pourquoi Méghane propose-t-elle un casque à Nadia ? | Sa collègue de bureau est bruyante | Nadia adore la musique | Le téléphone est cassé`),
        l: lect("Le mail d'accueil", "Welcome to Harbour Tech! Here are a few people you need to know. Hannah is the person who brings in the customers. Callum is the one who looks after the printers, and he's more helpful than he looks. If you need a pen, a key or a miracle, ask Priya: her desk is the one that faces the door. Owen, our boss, is strict about time, but he's fair. One last thing: the mug that says NUMBER ONE isn't yours. Nobody knows who it belongs to. Please don't touch it.", "Bienvenue chez Harbour Tech ! Voici quelques personnes à connaître. Hannah est la personne qui amène les clients. Callum est celui qui s'occupe des imprimantes, et il est plus serviable qu'il n'en a l'air. S'il te faut un stylo, une clé ou un miracle, demande à Priya : son bureau est celui qui fait face à la porte. Owen, notre patron, est strict sur les horaires, mais il est juste. Une dernière chose : la tasse où il est écrit NUMÉRO UN n'est pas à toi. Personne ne sait à qui elle est. Merci de ne pas y toucher.",
          `À qui demander une clé ? | À Priya | À Callum | À Owen
Que sait-on de la tasse ? | On ne sait pas à qui elle est | Elle est au patron | Elle est cassée`),
      }),
      lecon("bureau-3", "Ce que je dois faire", "supposed to, make or do", {
        n: [
          note("<b>I'm supposed to…</b> = je suis censé… C'est la phrase parfaite quand la règle existe, mais que la vraie vie est différente : <b>I'm supposed to finish at five</b> (en vrai, je finis à six heures). Derrière : <b>to</b> + verbe.", "You're supposed to wear a badge.", "Tu es censé porter un badge.",
            o("Nous sommes censés commencer à neuf heures.", "We're supposed to start at nine.", "for"),
            q("« Je suis censé l'appeler » se dit :", "I'm supposed to call him. | I suppose to call him. | I'm supposed call him.", "Be + supposed + to.")),
          note("<b>Make</b> ou <b>do</b> ? Les deux veulent dire « faire ». <b>Make</b> = on fabrique quelque chose qui n'existait pas : make a coffee, make a list, make a mistake. <b>Do</b> = une tâche, une activité : do my job, do some work, do the paperwork. Comme la différence entre fabriquer et accomplir.", "I made a list, and then I did nothing.", "J'ai fait une liste, et ensuite je n'ai rien fait.",
            t("Can you ___ me a favour?", "Tu peux me rendre un service ?", "do"),
            t("I ___ a lot of mistakes last week.", "J'ai fait beaucoup d'erreurs la semaine dernière.", "made")),
        ],
        mots: `supposed to | censé | We're supposed to back up every night. | On est censés sauvegarder tous les soirs.
task | tâche | This task takes ten minutes. | Cette tâche prend dix minutes.
to-do list | liste de choses à faire | My to-do list is too long. | Ma liste de choses à faire est trop longue.
paperwork | paperasse | I hate paperwork. | Je déteste la paperasse.
favour | service (rendu à quelqu'un) | Can you do me a favour? | Tu peux me rendre un service ?
make a decision | prendre une décision | We must make a decision today. | On doit prendre une décision aujourd'hui.
make sure | s'assurer, vérifier | Make sure the door is locked. | Vérifie que la porte est bien fermée à clé.
look into | se pencher sur (un problème) | I'll look into it this afternoon. | Je vais me pencher dessus cet après-midi.
sort out | régler, résoudre | Can you sort out this mess? | Tu peux régler ce bazar ?
urgent | urgent | Is it urgent or can it wait? | C'est urgent ou ça peut attendre ?
workload | charge de travail | My workload is lighter in August. | Ma charge de travail est plus légère en août.
overtime | heures supplémentaires | He does a lot of overtime. | Il fait beaucoup d'heures supplémentaires.
shift | service, poste (horaires) | I'm on the night shift. | Je suis dans l'équipe de nuit.
day off | jour de congé | Friday is my day off. | Vendredi, c'est mon jour de congé.
in advance | à l'avance | Tell me a week in advance. | Dis-le-moi une semaine à l'avance.
get used to | s'habituer à | You'll get used to the noise. | Tu t'habitueras au bruit.
keep an eye on | garder un œil sur | Keep an eye on the server. | Garde un œil sur le serveur.
instead of | au lieu de | Call me instead of writing. | Appelle-moi au lieu d'écrire.
otherwise | sinon | Save it, otherwise you'll lose it. | Enregistre-le, sinon tu vas le perdre.
figure out | comprendre, trouver (la solution) | I can't figure out this menu. | Je n'arrive pas à comprendre ce menu.
in a hurry | pressé | I'm in a hurry, sorry. | Je suis pressé, désolé.
about to | sur le point de | I was about to call you. | J'étais sur le point de t'appeler.`,
        d: dial("Cinq petites choses", 1.15, "A=meghane,B=callum", `
A | Callum, can you do me a favour? It'll take five minutes. | Callum, tu peux me rendre un service ? Ça prendra cinq minutes.
B | I'm supposed to leave in five minutes. | Je suis censé partir dans cinq minutes.
A | Perfect! Hannah's screen is black. | Parfait ! L'écran d'Hannah est noir.
B | Has she switched it on? | Elle l'a allumé ?
A | I'm not brave enough to ask. | Je n'ai pas le courage de demander.
B | OK, I'll look into it. Anything else? | OK, je vais regarder. Autre chose ?
A | Well, I made a little list. | Eh bien, j'ai fait une petite liste.
B | Méghane, this list has two pages. | Méghane, cette liste fait deux pages.`,
          `Qu'est-ce que Callum était censé faire ? | Partir dans cinq minutes | Réparer un écran | Faire une liste
Quel est le problème de la petite liste ? | Elle est très longue | Elle est illisible | Elle est perdue`),
        r: redac("Passer le relais", 30, "Demain, c'est ton jour de congé. Écris à ton collègue : dis que tu ne seras pas là, donne-lui deux choses à faire, dis ce qui est urgent, et remercie-le.", [
          ["Dis que tu n'es pas là demain", "\\b(day off|not be (here|there|in)|off tomorrow|on holiday|not (here|working) tomorrow)\\b", "Tomorrow is my day off."],
          ["Donne au moins deux choses à faire", "\\b(can you|could you|please|make sure|keep an eye|check|call|look into|sort out)\\b.*\\b(and|then|also|make sure|keep an eye|check|call|look into|sort out)\\b", "Can you check the server and call the customer?"],
          ["Dis ce qui est urgent ou ce qui peut attendre", "\\b(urgent|can wait|first|before|as soon as|important)\\b", "The printer isn't urgent."],
          ["Remercie-le", "\\b(thanks|thank you|appreciate|owe you)\\b", "Thanks a lot!"],
        ], "Hi Callum, tomorrow is my day off. Can you keep an eye on the server and call Mrs Bell about her laptop? The call is urgent, but the printer can wait. Make sure the door is locked in the evening. Thanks a lot, I owe you a coffee!", "Salut Callum, demain c'est mon jour de congé. Tu peux garder un œil sur le serveur et appeler Mme Bell pour son ordinateur portable ? L'appel est urgent, mais l'imprimante peut attendre. Vérifie que la porte est bien fermée le soir. Merci beaucoup, je te dois un café !"),
      }),
      lecon("bureau-4", "Le ticket", "have you tried…?", {
        n: [
          note("Le <b>present perfect</b> (have + participe) relie le passé à <b>maintenant</b>. On ne dit pas quand : ce qui compte, c'est le résultat. <b>I've lost my password</b> = je l'ai perdu, et je ne l'ai toujours pas. Tu as déjà vu just, already et yet : c'est exactement le langage des tickets de support.", "I've restarted it, but it still doesn't work.", "Je l'ai redémarré, mais ça ne marche toujours pas.",
            t("___ you tried another cable?", "Vous avez essayé un autre câble ?", "Have"),
            q("Le client n'a toujours pas accès à son compte :", "He has forgotten his password. | He is forgotten his password. | He forget his password.", "Le résultat compte maintenant : has + participe.")),
          note("Dès que tu dis <b>quand</b>, tu changes de temps : on passe au <b>prétérit</b>. <b>I've restarted it</b> (c'est fait) mais <b>I restarted it yesterday</b>. Le mot yesterday, ten minutes ago ou last week ferme la porte du passé à clé : plus de have.", "I've fixed it. I fixed it this morning at nine.", "Je l'ai réparé. Je l'ai réparé ce matin à neuf heures.",
            q("Complète : The screen ___ an hour ago.", "went black | has gone black | has went black", "An hour ago dit quand : prétérit."),
            t("I ___ the ticket yesterday. (open)", "J'ai ouvert le ticket hier.", "opened")),
        ],
        mots: `restart | redémarrer | Restart the computer and wait. | Redémarrez l'ordinateur et attendez.
support | assistance, support | Support is open until six. | L'assistance est ouverte jusqu'à six heures.
user | utilisateur | One user can't open the file. | Un utilisateur n'arrive pas à ouvrir le fichier.
issue | problème, souci | There's an issue with the printer. | Il y a un souci avec l'imprimante.
error message | message d'erreur | What does the error message say? | Que dit le message d'erreur ?
crash | planter | Old computers crash a lot. | Les vieux ordinateurs plantent souvent.
freeze | se figer, geler | The videos freeze all the time. | Les vidéos se figent tout le temps.
log in | se connecter (à un compte) | I can't log in this morning. | Je n'arrive pas à me connecter ce matin.
log out | se déconnecter | Log out before you leave. | Déconnecte-toi avant de partir.
username | nom d'utilisateur | Your username is your email. | Votre nom d'utilisateur est votre e-mail.
file | fichier, dossier | I've lost an important file. | J'ai perdu un fichier important.
folder | dossier (de fichiers) | It's in the shared folder. | C'est dans le dossier partagé.
back up | sauvegarder | Don't forget to back up your photos. | N'oublie pas de sauvegarder tes photos.
backup | sauvegarde | The last backup was on Friday. | La dernière sauvegarde date de vendredi.
delete | supprimer | Don't delete anything, please. | Ne supprimez rien, s'il vous plaît.
update | mise à jour, mettre à jour | The update takes an hour. | La mise à jour prend une heure.
settings | paramètres, réglages | Go to settings, then sound. | Va dans les paramètres, puis son.
cable | câble | It's just a loose cable. | C'est juste un câble mal branché.
plug in | brancher | Did you plug in the screen? | Tu as branché l'écran ?
unplug | débrancher | Unplug it and count to ten. | Débranche-le et compte jusqu'à dix.
keyboard | clavier | There's jam on this keyboard. | Il y a de la confiture sur ce clavier.
remotely | à distance | I can fix it remotely. | Je peux le réparer à distance.`,
        d: dial("Avez-vous essayé de l'éteindre ?", 1.15, "A=callum,B=nadia", `
A | IT support, Callum speaking. | Support informatique, Callum à l'appareil.
B | Hi, my screen has gone black again. | Bonjour, mon écran est encore devenu noir.
A | Have you restarted the computer? | Vous avez redémarré l'ordinateur ?
B | Yes, I've already done that. Twice. | Oui, je l'ai déjà fait. Deux fois.
A | OK. When did it start? | D'accord. Ça a commencé quand ?
B | About ten minutes ago. I was charging my phone. | Il y a dix minutes environ. Je chargeais mon téléphone.
A | And where did you plug in your phone? | Et où avez-vous branché votre téléphone ?
B | Under the desk. I unplugged something to… Oh. | Sous le bureau. J'ai débranché quelque chose pour… Oh.
A | I'll close the ticket. | Je ferme le ticket.`,
          `Qu'est-ce que Nadia avait déjà essayé ? | Redémarrer l'ordinateur | Changer de câble | Appeler le chef
D'où vient le problème ? | Elle a débranché l'écran | L'ordinateur est trop vieux | Il y a une mise à jour`),
        l: lect("Ticket n° 4 217", "User: Mr Pearce, second floor. Issue: the computer makes a strange noise. Monday, 9:10: I've called the user. He hasn't dropped it, and he hasn't installed anything new. Monday, 9:40: I've checked it remotely. Everything looks normal. Monday, 11:00: I went to the second floor and I heard the noise too. It wasn't the computer. It was a toy duck in the bin under his desk. His daughter visited the office last Friday. Status: solved. Duck: returned.", "Utilisateur : M. Pearce, deuxième étage. Problème : l'ordinateur fait un bruit étrange. Lundi, 9 h 10 : j'ai appelé l'utilisateur. Il ne l'a pas fait tomber et n'a rien installé de nouveau. Lundi, 9 h 40 : je l'ai contrôlé à distance. Tout a l'air normal. Lundi, 11 h : je suis allé au deuxième étage et j'ai entendu le bruit moi aussi. Ce n'était pas l'ordinateur. C'était un canard en jouet dans la poubelle sous son bureau. Sa fille a visité le bureau vendredi dernier. État : résolu. Canard : rendu.",
          `D'où venait le bruit ? | D'un canard en jouet | De l'ordinateur | De la clim
Comment le canard est-il arrivé là ? | La fille de M. Pearce est venue vendredi | C'était une blague de Callum | Il était dans un colis`),
      }),
      lecon("bureau-5", "L'imprimante maudite", "it must be, it can't be", {
        n: [
          note("Pour jouer au détective, trois mots : <b>must</b> = sûrement (j'en suis presque sûr), <b>might</b> = peut-être, <b>can't</b> = impossible. <b>It must be the cable</b> = ça doit être le câble. Attention, ici must ne veut pas dire « obligation » mais « c'est forcément ça ».", "The light is on, so it can't be the power.", "Le voyant est allumé, donc ça ne peut pas être le courant.",
            t("She isn't answering. She ___ be in a meeting. (peut-être)", "Elle ne répond pas. Elle est peut-être en réunion.", "might", "may", "could"),
            q("Tu viens de changer l'encre. Ce n'est sûrement pas l'encre :", "It can't be the ink. | It mustn't be the ink. | It must be the ink.", "« Impossible que ce soit » = can't be. Mustn't = interdit.")),
          note("Derrière must, might et can't, le verbe reste tout nu : <b>it might be</b>, <b>he must know</b>. Si ça se passe maintenant, on ajoute be + -ing : <b>They must be having lunch</b> = ils doivent être en train de déjeuner.", "It must be printing something huge.", "Elle doit être en train d'imprimer un truc énorme.",
            o("Il doit être fatigué.", "He must be tired.", "is"),
            e("C'est peut-être le câble. (might)", "It might be the cable | it might be a cable", "It might…")),
        ],
        mots: `printer | imprimante | The printer has stopped again. | L'imprimante s'est encore arrêtée.
ink | encre | We've run out of blue ink. | On n'a plus d'encre bleue.
run out of | ne plus avoir de, être à court de | We always run out of paper. | On est toujours à court de papier.
jammed | coincé, bloqué | The drawer is jammed. | Le tiroir est coincé.
get stuck | se coincer, rester bloqué | These doors often get stuck. | Ces portes se coincent souvent.
error | erreur | The same error again! | Encore la même erreur !
screwdriver | tournevis | Pass me the small screwdriver. | Passe-moi le petit tournevis.
noise like | un bruit comme | It makes a noise like a cow. | Ça fait un bruit de vache.
smell of | sentir (quelque chose) | Does it smell of smoke in here? | Ça sent la fumée ici, non ?
double-check | revérifier | Double-check the address. | Revérifie l'adresse.
obvious | évident | The answer is obvious. | La réponse est évidente.
weird | bizarre | That's weird, it was fine yesterday. | C'est bizarre, ça marchait hier.
cause | causer, cause | We don't know the cause. | On ne connaît pas la cause.
certain | certain, sûr | I'm not certain, but I think so. | Je ne suis pas certain, mais je crois.
clue | indice | The smell is a clue. | L'odeur est un indice.
guess what | devine quoi | Guess what? It works! | Devine quoi ? Ça marche !
no wonder | pas étonnant | No wonder it's slow, it's full. | Pas étonnant que ce soit lent, c'est plein.
kick | donner un coup de pied | Please don't kick the printer. | Ne donnez pas de coups de pied à l'imprimante, s'il vous plaît.
out of order | hors service | The lift is out of order. | L'ascenseur est hors service.
spare | de rechange | Have we got a spare cable? | On a un câble de rechange ?
leak | fuite, fuir | There's a leak under the sink. | Il y a une fuite sous l'évier.
give it a try | essayer, tenter le coup | It's old, but give it a try. | C'est vieux, mais tente le coup.`,
        d: dial("Enquête à l'étage", 1.15, "A=meghane,B=callum", `
A | It's printing on its own again! It must be a ghost. | Elle imprime encore toute seule ! Ça doit être un fantôme.
B | It can't be a ghost. Ghosts don't need colour copies. | Ça ne peut pas être un fantôme. Les fantômes n'ont pas besoin de copies couleur.
A | Then someone must be using it from another floor. | Alors quelqu'un doit l'utiliser depuis un autre étage.
B | It might be sales. What does the paper say? | C'est peut-être les ventes. Qu'est-ce qu'il y a sur la feuille ?
A | "Happy birthday Méghane, don't tell her." | « Joyeux anniversaire Méghane, ne lui dites rien. »
B | Ah. | Ah.
A | Forty copies, Callum. | Quarante exemplaires, Callum.
B | It must be a technical problem. | Ça doit être un problème technique.`,
          `Qu'est-ce qui sortait de l'imprimante ? | Des invitations à une fête surprise | Des factures | Un message d'erreur
Pourquoi Callum parle-t-il de problème technique ? | Pour cacher la surprise | Parce que l'imprimante est cassée | Parce qu'il croit aux fantômes`),
        l: lect("L'affiche sur l'imprimante", "PLEASE READ BEFORE YOU KICK ME. If I'm not printing, I'm probably not broken. The light is orange? I must be out of paper. The light is red? The paper might be stuck: open door B, gently. No light at all? Someone must have needed the socket for a phone. If I smell of burning, stop everything and call Callum. If I'm making a noise like a cow, don't worry. That's normal. Thank you for your patience. The printer.", "MERCI DE LIRE AVANT DE ME DONNER UN COUP DE PIED. Si je n'imprime pas, je ne suis sans doute pas cassée. Le voyant est orange ? Je dois être à court de papier. Le voyant est rouge ? Le papier est peut-être coincé : ouvrez la porte B, doucement. Aucun voyant ? Quelqu'un a dû avoir besoin de la prise pour un téléphone. Si je sens le brûlé, arrêtez tout et appelez Callum. Si je fais un bruit de vache, ne vous inquiétez pas. C'est normal. Merci de votre patience. L'imprimante.",
          `Que veut dire le voyant orange ? | Il n'y a plus de papier | Le papier est coincé | L'imprimante est éteinte
Quand faut-il appeler Callum ? | Quand ça sent le brûlé | Quand elle fait un bruit de vache | Quand le voyant est orange`),
      }),
      lecon("bureau-6", "La réunion", "shall we start?", {
        n: [
          note("Pour proposer sans imposer : <b>Shall we…?</b> (on… ?), <b>Why don't we…?</b> (pourquoi on ne… pas ?), <b>We could…</b> (on pourrait), tous suivis du verbe tout nu. Et <b>What about…?</b> veut un verbe en <b>-ing</b> : What about <b>meeting</b> on Monday? En réunion, ces phrases font de toi quelqu'un de très poli.", "Shall we start? Why don't we wait for Owen?", "On commence ? Et si on attendait Owen ?",
            q("Complète : Why don't we ___ a break?", "take | taking | to take", "Après why don't we : verbe tout simple."),
            t("What about ___ the customer now? (call)", "Et si on appelait le client maintenant ?", "calling")),
          note("Pour ne pas être d'accord sans fâcher, on commence par un coussin : <b>I see what you mean, but…</b> (je vois ce que tu veux dire, mais), <b>I'm not sure about that</b> (je n'en suis pas si sûr). Un « No, you're wrong » tout sec sonne comme une gifle.", "I see what you mean, but it's too expensive.", "Je vois ce que tu veux dire, mais c'est trop cher.",
            o("Je n'en suis pas si sûr.", "I'm not sure about that.", "of"),
            q("Ton chef propose une idée bizarre. Le plus poli :", "I'm not sure about that. | That's stupid. | You have wrong.", "Et « avoir tort » se dit : you're wrong, avec be.")),
        ],
        mots: `meeting | réunion | The meeting starts in five minutes. | La réunion commence dans cinq minutes.
agenda | ordre du jour | What's on the agenda today? | Qu'est-ce qu'il y a à l'ordre du jour ?
attend | assister à | Ten people will attend the meeting. | Dix personnes assisteront à la réunion.
point out | faire remarquer | Let me point out one thing. | Laissez-moi faire remarquer une chose.
interrupt | interrompre | Sorry to interrupt, but it's lunchtime. | Désolé d'interrompre, mais c'est l'heure du déjeuner.
carry on | continuer | Carry on, I'm listening. | Continue, je t'écoute.
put off | remettre à plus tard | Let's not put off the decision. | Ne remettons pas la décision à plus tard.
come up with | trouver (une idée) | We need to come up with a name. | Il faut qu'on trouve un nom.
go over | revoir, passer en revue | Let's go over the figures. | Passons les chiffres en revue.
figures | chiffres | These figures can't be right. | Ces chiffres ne peuvent pas être justes.
chart | graphique | Look at the blue line on the chart. | Regardez la ligne bleue sur le graphique.
increase | augmenter, augmentation | Prices will increase in May. | Les prix vont augmenter en mai.
decrease | baisser, baisse | We saw a decrease in calls. | On a vu une baisse des appels.
target | objectif | We've reached our target! | On a atteint notre objectif !
feedback | retour, avis | Thanks for your feedback. | Merci pour ton retour.
minutes | compte rendu (de réunion) | Who's taking the minutes? | Qui prend les notes pour le compte rendu ?
whiteboard | tableau blanc | Write it on the whiteboard. | Écris-le sur le tableau blanc.
brief | bref, court | I'll be brief, I promise. | Je serai bref, promis.
off topic | hors sujet | We're going off topic. | On s'éloigne du sujet.
in other words | autrement dit | In other words, it's too late. | Autrement dit, c'est trop tard.
to sum up | pour résumer | To sum up, we need more time. | Pour résumer, il nous faut plus de temps.
as far as i know | autant que je sache | As far as I know, he's coming. | Autant que je sache, il vient.`,
        d: dial("Une réunion très courte", 1.2, "A=owen,B=meghane,C=hannah", `
A | Right, shall we start? I'll be brief. | Bien, on commence ? Je serai bref.
B | You said that last time, Owen. We missed lunch. | Tu as dit ça la dernière fois, Owen. On a raté le déjeuner.
A | First point: the website is too slow. Any ideas? | Premier point : le site est trop lent. Des idées ?
C | Why don't we hire someone? | Et si on embauchait quelqu'un ?
A | I see what you mean, but there's no money for that. | Je vois ce que tu veux dire, mais il n'y a pas d'argent pour ça.
B | We could remove the video on the home page. The one with you on a horse. | On pourrait enlever la vidéo de la page d'accueil. Celle où tu es sur un cheval.
A | I'm not sure about that. | Je n'en suis pas si sûr.
C | Sorry to interrupt, but that video is four minutes long. | Désolée d'interrompre, mais cette vidéo dure quatre minutes.
A | OK. To sum up: the horse stays, the meeting's over. | D'accord. Pour résumer : le cheval reste, la réunion est finie.`,
          `Pourquoi le site est-il lent, selon Méghane ? | À cause d'une longue vidéo | À cause du réseau | Parce qu'il est vieux
Que décide Owen ? | De garder la vidéo | D'embaucher quelqu'un | De supprimer le site`),
        r: redac("Une idée pour l'équipe", 35, "Écris un message à ton équipe : parle d'un problème au bureau, propose une solution (why don't we, we could, shall we…), explique pourquoi c'est mieux, et demande leur avis.", [
          ["Dis quel est le problème", "\\b(problem|issue|too|slow|noisy|broken|not work|difficult|always|never)\\b", "Our meetings are too long."],
          ["Propose une solution", "\\b(why do not we|we could|shall we|what about|how about|let us|we should)\\b", "Why don't we meet standing up?"],
          ["Explique pourquoi", "\\b(because|so|it would|it will|that way|to save)\\b", "It would be faster."],
          ["Demande leur avis", "\\b(what do you think|do you agree|let me know|any ideas|your feedback|tell me)\\b", "What do you think?"],
        ], "Hi all, our meetings are too long, and we're always late for lunch. Why don't we meet standing up? We could also write the agenda in advance. It would be faster, because nobody likes standing for an hour. What do you think?", "Bonjour à tous, nos réunions sont trop longues, et on est toujours en retard au déjeuner. Et si on se réunissait debout ? On pourrait aussi écrire l'ordre du jour à l'avance. Ce serait plus rapide, parce que personne n'aime rester debout une heure. Qu'en pensez-vous ?"),
      }),
      lecon("bureau-7", "Les délais", "for two years, since Monday", {
        n: [
          note("En français, on dit « je travaille ici <i>depuis</i> deux ans », au présent. En anglais, c'est le <b>present perfect</b> : <b>I've worked here for two years</b>. Ça a commencé avant, et ça continue : have fait le pont entre les deux. « I work here since two years » est LA faute des Français !", "I've known her for ten years.", "Je la connais depuis dix ans.",
            q("« J'attends depuis une heure » se dit :", "I've been here for an hour. | I'm here since one hour. | I am here for an hour ago.", "Ça continue maintenant : have + participe."),
            t("How long ___ you had this problem?", "Depuis combien de temps avez-vous ce problème ?", "have")),
          note("<b>For</b> + une durée (for three days, for ages). <b>Since</b> + le point de départ (since Monday, since 2019, since I arrived). L'astuce : for compte, since pointe du doigt une date sur le calendrier.", "It's been slow since Monday.", "C'est lent depuis lundi.",
            t("I've been ill ___ Tuesday.", "Je suis malade depuis mardi.", "since"),
            t("We've waited ___ three weeks.", "On attend depuis trois semaines.", "for")),
        ],
        mots: `since | depuis (un moment précis) | I've been here since eight. | Je suis là depuis huit heures.
for ages | depuis très longtemps | I haven't seen you for ages! | Je ne t'ai pas vu depuis une éternité !
so far | jusqu'ici, pour l'instant | So far, everything is fine. | Jusqu'ici, tout va bien.
lately | ces derniers temps | I've been very tired lately. | Je suis très fatigué ces derniers temps.
project | projet | The project ends in June. | Le projet se termine en juin.
manage to | réussir à | Did you manage to sleep? | Tu as réussi à dormir ?
on schedule | dans les temps | We're on schedule for once. | Pour une fois, on est dans les temps.
behind schedule | en retard (sur le planning) | The work is two weeks behind schedule. | Les travaux ont deux semaines de retard.
meet a deadline | respecter un délai | We never meet a deadline. | On ne respecte jamais un délai.
extension | délai supplémentaire | Can we ask for an extension? | On peut demander un délai supplémentaire ?
estimate | estimer, estimation | I estimate three days of work. | J'estime ça à trois jours de travail.
lack of | manque de | It's a lack of time. | C'est un manque de temps.
pressure | pression | She's good under pressure. | Elle est efficace sous pression.
rush | se précipiter, urgence | Don't rush, there's no hurry. | Ne te précipite pas, rien ne presse.
stage | étape, phase | This is the last stage. | C'est la dernière étape.
halfway | à mi-chemin, à moitié | We're halfway there. | On est à mi-chemin.
draft | brouillon, première version | It's only a first draft. | Ce n'est qu'une première version.
due | attendu, à rendre (à une date) | The report is due on Friday. | Le rapport est à rendre vendredi.
postpone | reporter | We had to postpone the launch. | On a dû reporter le lancement.
launch | lancement, lancer | The launch is next week. | Le lancement est la semaine prochaine.
catch up | rattraper (son retard) | I need a day to catch up. | Il me faut une journée pour rattraper mon retard.
at the latest | au plus tard | By Thursday at the latest. | Jeudi au plus tard.`,
        d: dial("Où en est le projet ?", 1.2, "A=owen,B=meghane", `
A | How long have we worked on this website? | Depuis combien de temps on travaille sur ce site ?
B | Since March. | Depuis mars.
A | Which March? | Mars de quelle année ?
B | We've had a few problems, Owen. But we're nearly there. | On a eu quelques problèmes, Owen. Mais on y est presque.
A | You've said that for six months. | Tu dis ça depuis six mois.
B | Because it's been true for six months! | Parce que c'est vrai depuis six mois !
A | The customer wants it by Friday at the latest. | Le client le veut vendredi au plus tard.
B | No problem. We might just need an extension. | Pas de problème. Il nous faudra peut-être juste un petit délai.
A | How long? | Combien de temps ?
B | Until… March? | Jusqu'en… mars ?`,
          `Le projet est-il dans les temps ? | Non, il est très en retard | Oui, il finit vendredi | Oui, il est en avance
Que veut Méghane ? | Plus de temps | Plus d'argent | Un autre client`),
        l: lect("Mail à un client", "Dear Mr Ashford, thank you for your message. I'm sorry for the delay. We've worked on your network since the 3rd of May, and we've already installed the new cables on two floors. So far, we've had only one problem: your cat has been in the server room for three days, and we haven't managed to catch it. The third floor will be ready by Friday at the latest. Could you please come and collect the cat? Kind regards, Callum Reid, Harbour Tech.", "Cher M. Ashford, merci pour votre message. Je suis désolé pour le retard. Nous travaillons sur votre réseau depuis le 3 mai et nous avons déjà installé les nouveaux câbles sur deux étages. Jusqu'ici, nous n'avons eu qu'un seul problème : votre chat est dans la salle des serveurs depuis trois jours, et nous n'avons pas réussi à l'attraper. Le troisième étage sera prêt vendredi au plus tard. Pourriez-vous venir chercher le chat, s'il vous plaît ? Cordialement, Callum Reid, Harbour Tech.",
          `Depuis quand le chat est-il dans la salle ? | Depuis trois jours | Depuis le 3 mai | Depuis vendredi
Combien d'étages sont terminés ? | Deux | Trois | Un`),
      }),
      lecon("bureau-8", "La pause café", "so do I, isn't it?", {
        n: [
          note("Pour dire « moi aussi » sans répéter, on renvoie la balle avec le même petit verbe : I love coffee. <b>So do I.</b> / I'm tired. <b>So am I.</b> / I've finished. <b>So have I.</b> Et pour « moi non plus » : <b>Neither do I</b>, <b>Neither am I</b>. (Entre amis, « Me too » marche aussi.)", "I hate Mondays. So do I!", "Je déteste les lundis. Moi aussi !",
            q("— I'm hungry. — Moi aussi :", "So am I. | So do I. | So I am too.", "I'm → am : on reprend le même verbe."),
            q("— I don't like meetings. — Moi non plus :", "Neither do I. | So don't I. | Neither am I.", "Don't → do, avec neither.")),
          note("Les Anglais finissent leurs phrases par une mini-question, pour garder l'autre dans la conversation : <b>It's cold, isn't it?</b> (il fait froid, hein ?). Phrase positive → fin négative, et l'inverse : <b>You don't smoke, do you?</b> C'est notre « hein ? » ou « non ? », mais il change selon le verbe.", "You work in sales, don't you?", "Tu travailles aux ventes, non ?",
            t("It's a nice day, ___ it?", "Il fait beau, hein ?", "isn't"),
            t("You haven't met Owen, ___ you?", "Tu n'as pas rencontré Owen, si ?", "have")),
        ],
        mots: `neither | non plus | Neither do I, to be honest. | Moi non plus, pour être honnête.
break | pause | Let's have a break. | Faisons une pause.
kettle | bouilloire | Put the kettle on, please. | Mets la bouilloire en route, s'il te plaît.
mug | grande tasse | Someone has taken my mug. | Quelqu'un a pris ma tasse.
canteen | cantine | The canteen closes at two. | La cantine ferme à deux heures.
gossip | potins, ragots | I don't listen to gossip. | Je n'écoute pas les ragots.
rumour | rumeur | It's only a rumour. | Ce n'est qu'une rumeur.
chat | bavarder, conversation | We chat by the window. | On bavarde près de la fenêtre.
small talk | conversation légère, banalités | I'm terrible at small talk. | Je suis nul pour parler de tout et de rien.
to be honest | pour être honnête | To be honest, I forgot. | Pour être honnête, j'ai oublié.
by the way | au fait | By the way, it's Sam's birthday. | Au fait, c'est l'anniversaire de Sam.
actually | en fait | Actually, I don't drink coffee. | En fait, je ne bois pas de café.
retire | prendre sa retraite | He's going to retire next year. | Il va prendre sa retraite l'année prochaine.
promotion | promotion | She got a promotion! | Elle a eu une promotion !
quit | démissionner, arrêter | I want to quit my job. | Je veux quitter mon travail.
commute | faire le trajet domicile-travail | I commute by train. | Je fais le trajet en train.
traffic jam | embouteillage | There was a traffic jam again. | Il y avait encore un embouteillage.
look forward to | avoir hâte de | I look forward to the weekend. | J'ai hâte d'être au week-end.
fed up | qui en a marre | I'm fed up with this rain. | J'en ai marre de cette pluie.
cheer up | remonter le moral, se dérider | Cheer up, it's Friday! | Allez, souris, c'est vendredi !
treat | petit plaisir | This cake is a little treat. | Ce gâteau est un petit plaisir.
no way | pas question, c'est pas vrai | No way! Owen on a horse? | C'est pas vrai ! Owen sur un cheval ?`,
        d: dial("Devant la bouilloire", 1.2, "A=hannah,B=callum", `
A | It's freezing in here, isn't it? | On gèle ici, non ?
B | It's always freezing. They turned the heating down. | On gèle toujours. Ils ont baissé le chauffage.
A | I'm fed up with this office. | J'en ai marre de ce bureau.
B | So am I. By the way, have you heard about Owen? | Moi aussi. Au fait, tu as entendu parler d'Owen ?
A | He isn't leaving, is he? | Il ne part pas, si ?
B | No. He's bought another horse. | Non. Il a acheté un autre cheval.
A | No way! There won't be another video, will there? | C'est pas vrai ! Il n'y aura pas une autre vidéo, hein ?
B | I don't want to know. | Je ne veux pas le savoir.
A | Neither do I. Biscuit? | Moi non plus. Un biscuit ?`,
          `De quoi Hannah et Callum en ont-ils marre ? | Du bureau où il fait froid | Du café | Des chevaux
De quoi Hannah a-t-elle peur ? | D'une nouvelle vidéo d'Owen | De perdre son travail | De rater le train`),
        l: lect("Pourquoi la pause compte", "People often feel guilty when they take a break at work. They shouldn't. When you work for three hours without stopping, you get slower and you make more mistakes. A short break every hour helps you think. And the best breaks aren't in front of a phone. Get up, look out of the window, chat with someone. Many good ideas have started next to a kettle. So the next time your boss asks why you're not at your desk, smile and say: actually, I'm working.", "Les gens se sentent souvent coupables quand ils font une pause au travail. Ils ne devraient pas. Quand on travaille trois heures sans s'arrêter, on devient plus lent et on fait plus d'erreurs. Une courte pause toutes les heures aide à réfléchir. Et les meilleures pauses ne se passent pas devant un téléphone. Lève-toi, regarde par la fenêtre, discute avec quelqu'un. Beaucoup de bonnes idées sont nées à côté d'une bouilloire. Alors la prochaine fois que ton chef te demande pourquoi tu n'es pas à ton bureau, souris et dis : en fait, je travaille.",
          `Que se passe-t-il sans pause ? | On fait plus d'erreurs | On finit plus tôt | On a plus d'idées
Quelle est la meilleure pause ? | Se lever et discuter | Regarder son téléphone | Dormir au bureau`),
      }),
    ],
    mission: {
      titre: "Mission : ta première journée", lieu: "Bureaux de Harbour Tech", role: "ta cheffe d'équipe",
      lignes: [
        dit("There you are! Did you find the office easily?", "Te voilà ! Tu as trouvé le bureau facilement ?"),
        choix(["Yes, thanks. But my badge doesn't work.", "Nobody's badge works on day one. It's a tradition! So, tell me what you do.", "Le badge ne marche jamais le premier jour. C'est une tradition ! Alors, dis-moi ce que tu fais."],
          ["!Yes, I found. But my badge is not working since this morning.", "Hmm, let me check that sentence… and that badge.", "Depuis ce matin, et ça continue : It hasn't worked since this morning."],
          ["Not really. I got lost near the port.", "Everyone does! Even the boats. So, tell me what you do.", "Comme tout le monde ! Même les bateaux. Alors, dis-moi ce que tu fais."]),
        libre("Dis de quoi tu t'occupes (in charge of, deal with, look after…)", "\\b(in charge of|deal with|look after|i (fix|repair|install|work|help))\\b", "I look after the network and the printers.", "Printers? You're my new best friend! And how long have you worked in IT?", "Les imprimantes ? Tu es mon nouveau meilleur ami ! Et tu travailles dans l'informatique depuis combien de temps ?"),
        libre("Dis depuis combien de temps (for… ou since…)", "\\b(for|since) \\w+", "For five years.", "Nice! Oh no, listen. The printer is making that noise again…", "Super ! Oh non, écoute. L'imprimante refait ce bruit…"),
        choix(["It might be the paper. Have you opened it?", "I've opened it, I've closed it, I've even sung to it.", "Je l'ai ouverte, je l'ai fermée, je lui ai même chanté une chanson."],
          ["!It must to be the paper.", "Almost! The printer didn't like that.", "Après must, pas de to : It must be the paper."],
          ["It can't be the ink, I changed it this morning.", "You changed it before saying hello? I like you already.", "Tu l'as changée avant de dire bonjour ? Je t'aime bien, toi."]),
        dit("Quick, it's time for the meeting. Owen wants ideas to save money.", "Vite, c'est l'heure de la réunion. Owen veut des idées pour faire des économies."),
        libre("Propose une idée (Why don't we…, We could…, What about …ing)", "\\b(why do not we|we could|what about|how about|shall we|let us)\\b", "We could print less paper.", "That's a great idea! Owen, did you hear that? He heard it.", "Super idée ! Owen, tu as entendu ? Il a entendu."),
        choix(["I see what you mean, but it's a lot of work.", "You disagree so politely! You'll do well here.", "Tu n'es pas d'accord, mais avec tellement de politesse ! Tu vas te plaire ici."],
          ["!You have wrong, it's too much work.", "Ouch! Softer, please.", "Avoir tort = be wrong. Et plus doux : I see what you mean, but…"],
          ["So when is it due?", "By Friday at the latest. So… Monday.", "Vendredi au plus tard. Donc… lundi."]),
        dit("Phew, it's over. I'm so hungry!", "Ouf, c'est fini. J'ai tellement faim !"),
        choix(["So am I. Shall we have lunch?", "Finally, a really good idea! Welcome to the team.", "Enfin une très bonne idée ! Bienvenue dans l'équipe."],
          ["!So do I. We go to lunch?", "Close! I'm hungry, you…?", "I'm hungry → So am I. Et pour proposer : Shall we…?"]),
      ],
    },
  });
})();
