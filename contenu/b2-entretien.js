// Vague 5, Brightwell (B2), quartier 5 : l'entretien d'embauche. Kristen recrute un administrateur systèmes et réseaux.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_B2 ||= []).push({
    id: "entretien", nom: "L'Entretien d'embauche", situation: "Se vendre, parler de son parcours", niveau: "B2",
    guide: "manon", dessin: "entretien", couleur: "#27ae8f",
    bonjour: ["Take a seat. Breathe. You're going to be fine.", "Je recrute, maintenant. Rassure-toi, je ne mords pas. On va préparer un vrai entretien d'administrateur systèmes et réseaux : ton CV, ta lettre, les questions pièges, et même le salaire."],
    lecons: [
      lecon("entretien-1", "Ça fait cinq ans que…", "I've been working…", {
        n: [
          note("Pour une action commencée dans le passé et <b>encore en cours</b> : <b>have been + -ing</b>. I'<b>ve been working</b> in IT <b>for</b> five years (ça fait cinq ans que je travaille). <b>For</b> + durée, <b>since</b> + point de départ. En français on met le présent, en anglais jamais !", "I've been managing servers since 2019.", "Je gère des serveurs depuis 2019.",
            q("« Je travaille ici depuis 2020 » :", "I've been working here since 2020. | I work here since 2020. | I'm working here for 2020."),
            t("She's been living here ___ six years.", "Elle vit ici depuis six ans.", "for")),
          note("<b>-ing</b> ou pas ? <b>I've been writing</b> emails all morning : l'activité (d'où ma fatigue). <b>I've written</b> forty emails : le résultat, compté. Avec <b>know, be, have, like</b>, jamais de -ing : I've <b>known</b> him for years.", "I've repaired twelve printers this week.", "J'ai réparé douze imprimantes cette semaine.",
            q("How many? → Which form?", "I've installed ten servers. | I've been installing ten servers. | I install ten servers since."),
            q("« Je le connais depuis longtemps » :", "I've known him for a long time. | I've been knowing him for a long time. | I know him since a long time.")),
        ],
        mots: `job interview | entretien d'embauche | My job interview is at ten. | Mon entretien d'embauche est à dix heures.
position | poste | The position is still open. | Le poste est encore à pourvoir.
apply for | postuler à | I'd like to apply for this job. | J'aimerais postuler à ce poste.
applicant | candidat (à un emploi) | The last applicant was late. | Le dernier candidat était en retard.
application | candidature | I sent my application last week. | J'ai envoyé ma candidature la semaine dernière.
CV | CV | Keep your CV to two pages. | Limite ton CV à deux pages.
cover letter | lettre de motivation | Nobody reads the cover letter, they say. | Personne ne lit la lettre de motivation, paraît-il.
recruiter | recruteur | The recruiter has cold hands. | La recruteuse a les mains froides.
hire someone | embaucher quelqu'un | We need to hire someone fast. | On doit embaucher quelqu'un vite.
background | parcours | Tell me about your background. | Parlez-moi de votre parcours.
qualification | diplôme, qualification | What qualification do you have? | Quel diplôme avez-vous ?
work experience | expérience professionnelle | I have six years' work experience. | J'ai six ans d'expérience professionnelle.
system administrator | administrateur systèmes | They're looking for a system administrator. | Ils cherchent un administrateur systèmes.
permanent contract | CDI | It's a permanent contract. | C'est un CDI.
internship | stage | I did an internship in a hospital. | J'ai fait un stage dans un hôpital.
apprenticeship | apprentissage, alternance | My apprenticeship lasted two years. | Mon alternance a duré deux ans.
career | carrière | I want to change career. | Je veux changer de carrière.
shortlist | présélection | You're on the shortlist! | Tu es dans la présélection !
firm handshake | poignée de main ferme | He has a firm handshake. | Il a une poignée de main ferme.
smartly dressed | bien habillé | Come smartly dressed. | Viens bien habillé.
make a good impression | faire bonne impression | I want to make a good impression. | Je veux faire bonne impression.`,
        d: dial("Parlez-moi de vous", 1.5, "A=manon,B=leo", `
A | Good morning, Leo. Tell me about yourself. | Bonjour, Leo. Parlez-moi de vous.
B | I've been working in IT for six years. I started with an apprenticeship in a hospital. | Je travaille dans l'informatique depuis six ans. J'ai commencé par une alternance dans un hôpital.
A | And what have you been doing recently? | Et qu'avez-vous fait récemment ?
B | I've been managing a network of two hundred computers. | Je gère un réseau de deux cents ordinateurs.
A | Impressive. How many have you repaired? | Impressionnant. Combien en avez-vous réparé ?
B | All of them. Twice. | Tous. Deux fois.
A | And why are you wearing two different shoes? | Et pourquoi portez-vous deux chaussures différentes ?
B | I've been awake since four. I was nervous. | Je suis réveillé depuis quatre heures. J'étais nerveux.
A | I like honest people. Sit down. | J'aime les gens honnêtes. Asseyez-vous.`,
          `Where did Leo start his career? | In a hospital | In a school | In a bank
Pourquoi a-t-il deux chaussures différentes ? | Il était stressé et mal réveillé | C'est la mode | Il est pauvre`),
        l: lect("L'annonce", "SYSTEMS AND NETWORK ADMINISTRATOR, Brightwell. Alder Health runs nine small clinics and is looking for somebody calm. You will look after forty servers, three hundred users and one very old printer that nobody is allowed to throw away. You have been working in IT for at least three years, you know Windows and Linux, and you can explain a problem to a doctor who is in a hurry. A degree is useful, but experience counts more. You will be on call one week in five. We offer a permanent contract, between £38,000 and £44,000 a year depending on experience, twenty-eight days' holiday and two days a week from home. To apply, send your CV and a short letter before 30 June. Please don't tell us that you're passionate. Tell us about the worst day you've had with a server, and what you did next.", "ADMINISTRATEUR SYSTÈMES ET RÉSEAUX, Brightwell. Alder Health gère neuf petites cliniques et cherche quelqu'un de calme. Vous vous occuperez de quarante serveurs, de trois cents utilisateurs et d'une très vieille imprimante que personne n'a le droit de jeter. Vous travaillez dans l'informatique depuis au moins trois ans, vous connaissez Windows et Linux, et vous savez expliquer un problème à un médecin pressé. Un diplôme est utile, mais l'expérience compte davantage. Vous serez d'astreinte une semaine sur cinq. Nous proposons un CDI, entre 38 000 et 44 000 livres par an selon l'expérience, vingt-huit jours de congé et deux jours de télétravail par semaine. Pour postuler, envoyez votre CV et une courte lettre avant le 30 juin. Merci de ne pas nous dire que vous êtes passionné. Racontez-nous plutôt votre pire journée avec un serveur, et ce que vous avez fait ensuite.",
          `What matters most for this employer? | Experience and calm | A degree | Being passionate
Que faut-il raconter dans la lettre ? | Sa pire journée avec un serveur | Ses loisirs | Sa scolarité`),
      }),
      lecon("entretien-2", "Mes qualités, mes défauts", "I'm good at solving…", {
        n: [
          note("Après une préposition, le verbe prend toujours <b>-ing</b> : good <b>at solving</b> problems, interested <b>in learning</b>, responsible <b>for managing</b>, used <b>to working</b>. La préposition s'apprend <b>avec</b> l'adjectif, comme un couple.", "I'm good at staying calm under pressure.", "Je sais rester calme sous pression.",
            t("I'm interested in ___ more. (learn)", "J'ai envie d'en apprendre plus.", "learning"),
            q("I'm good ___ explaining things.", "at | in | for")),
          note("La question piège : « What's your biggest weakness? » La recette : un vrai défaut + ce que tu fais contre. <b>I tend to</b> say yes to everything, <b>so I've learnt to</b> write down my priorities. Jamais « I'm a perfectionist » : tout le monde le dit !", "I used to be disorganised, so now I use a list.", "J'étais désorganisé, alors maintenant j'utilise une liste.",
            q("The best answer to « your weakness? »:", "I tend to talk fast, so I've learnt to pause. | I have no weakness. | I'm too perfect."),
            t("I'm responsible ___ three sites.", "Je suis responsable de trois sites.", "for")),
        ],
        mots: `good at | bon en, doué pour | I'm good at listening. | Je sais écouter.
weakness | point faible | My weakness is maths. | Mon point faible, ce sont les maths.
strong point | point fort | Patience is my strong point. | La patience est mon point fort.
skilled | compétent, qualifié | We need skilled people. | Il nous faut des gens qualifiés.
self-taught | autodidacte | I'm completely self-taught. | Je suis entièrement autodidacte.
organised | organisé | She's very organised. | Elle est très organisée.
disorganised | désorganisé | My desk looks disorganised. | Mon bureau a l'air désorganisé.
punctual | ponctuel | He's never been punctual. | Il n'a jamais été ponctuel.
rigorous | rigoureux | You have to be rigorous. | Il faut être rigoureux.
curious | curieux | Stay curious. | Reste curieux.
resourceful | débrouillard | A resourceful person always finds a way. | Quelqu'un de débrouillard trouve toujours un moyen.
team player | qui a l'esprit d'équipe | I'm a team player. | J'ai l'esprit d'équipe.
independent | autonome | You need to be independent. | Il faut être autonome.
problem-solving | résolution de problèmes | I enjoy problem-solving. | J'aime résoudre des problèmes.
multitask | faire plusieurs choses à la fois | Nobody can really multitask. | Personne ne peut vraiment tout faire à la fois.
under pressure | sous pression | I work well under pressure. | Je travaille bien sous pression.
perfectionist | perfectionniste | Everybody says they're a perfectionist. | Tout le monde se dit perfectionniste.
stress-free | sans stress | No job is stress-free. | Aucun métier n'est sans stress.
keen on | qui aime, motivé par | I'm keen on learning. | J'aime apprendre.
interested in | intéressé par | I'm interested in security. | Je m'intéresse à la sécurité.
capable of | capable de | She's capable of anything. | Elle est capable de tout.
proud of | fier de | I'm proud of this project. | Je suis fier de ce projet.
aware of | conscient de | I'm aware of the risks. | Je suis conscient des risques.
fast learner | qui apprend vite | He's a fast learner. | Il apprend vite.`,
        d: dial("La question piège", 1.55, "A=manon,B=callum", `
A | What would you say is your biggest weakness? | Quel est votre plus gros défaut, selon vous ?
B | I'm a perfectionist. | Je suis perfectionniste.
A | You've spelt your own name wrong on your CV. | Vous avez mal écrit votre propre nom sur votre CV.
B | Ah. | Ah.
A | Shall we try again? | On recommence ?
B | I tend to work too fast. So I've learnt to ask a colleague to check. | J'ai tendance à travailler trop vite. Alors j'ai appris à demander à un collègue de vérifier.
A | And did you, this time? | Et vous l'avez fait, cette fois ?
B | He's worse than me. | Il est pire que moi.
A | That's the best answer I've heard today. | C'est la meilleure réponse que j'aie entendue aujourd'hui.`,
          `What is Callum's real weakness? | He works too fast | He is always late | He is shy
Pourquoi « perfectionist » ne marche-t-il pas ? | Son CV contient une faute sur son nom | Kristen déteste le mot | Il l'a mal prononcé`),
        r: redac("Trois forces, une faiblesse", 80, "Prepare your answer for a real interview. Présente deux ou trois points forts (good at / responsible for + -ing), prouve-en un avec un exemple au passé, avoue un vrai défaut (I tend to…), et dis ce que tu fais contre.", [
          ["Un point fort avec préposition + -ing", "\\b(good at|interested in|used to|keen on|capable of|proud of|responsible for|enjoy|experienced in) (\\w+ )?\\w+ing\\b", "I'm good at explaining things simply."],
          ["Un exemple au passé", "\\b(last (year|month|week)|when|once|in \\d{4}|ago)\\b", "Last year, I repaired a server at three in the morning."],
          ["Un vrai défaut", "\\b(tend to|weakness|sometimes|not very|find it (hard|difficult)|bad at|struggle)\\b", "I tend to say yes to everyone."],
          ["Ce que tu fais contre", "\\b(so (now )?i|that is why|have learnt to|have learned to|now i|am working on|am trying)\\b", "So I've learnt to write a list."],
        ], "I'm good at staying calm, and I enjoy explaining technical things to people who hate computers. Last year, a server died on a Friday evening, just before an important weekend for our client. I stayed until midnight, found the faulty disk, and brought cakes on Monday. I'm also used to working alone when it's necessary. As for my weakness, I tend to say yes to everyone, and then I have ten urgent things to do at the same time. So I've learnt to write everything down and to ask one simple question: what happens if I do this tomorrow? Surprisingly often, the answer is 'nothing'.", "Je sais rester calme, et j'aime expliquer des choses techniques à des gens qui détestent les ordinateurs. L'an dernier, un serveur est mort un vendredi soir, juste avant un week-end important pour notre client. Je suis resté jusqu'à minuit, j'ai trouvé le disque défectueux, et j'ai apporté des gâteaux le lundi. J'ai aussi l'habitude de travailler seul quand il le faut. Quant à mon défaut, j'ai tendance à dire oui à tout le monde, et je me retrouve avec dix urgences en même temps. Alors j'ai appris à tout noter et à poser une question simple : que se passe-t-il si je le fais demain ? Étonnamment souvent, la réponse est « rien »."),
      }),
      lecon("entretien-3", "La lettre de motivation", "I am writing to apply…", {
        n: [
          note("L'anglais formel évite les contractions et les phrasal verbs : I'm → <b>I am</b>, ask for → <b>request</b>, get → <b>receive / obtain</b>, help → <b>assist</b>, about → <b>regarding</b>. Ouverture : <b>I am writing to apply for…</b> Fin : <b>I look forward to hearing from you</b> (hear<b>ing</b> !).", "I am writing to apply for the position of technician.", "Je vous écris pour postuler au poste de technicien.",
            q("The most formal:", "I would like to request further information. | I wanna ask some stuff. | Can you tell me more?"),
            t("I look forward to ___ from you. (hear)", "Dans l'attente de votre réponse.", "hearing")),
          note("<b>Dear Sir or Madam</b> (nom inconnu) → <b>Yours faithfully</b>. <b>Dear Ms Alder</b> (nom connu) → <b>Yours sincerely</b>. Et dans la lettre, chaque phrase doit <b>prouver</b> : pas « I am motivated », mais « I reduced the number of tickets by a third ».", "I reduced our costs by ten percent.", "J'ai réduit nos coûts de dix pour cent.",
            q("Dear Ms Alder → you finish with:", "Yours sincerely | Yours faithfully | Kisses"),
            q("Which one proves something?", "I trained forty users. | I am very dynamic. | I love challenges.")),
        ],
        mots: `yours sincerely | cordialement (nom connu) | She finished with "Yours sincerely". | Elle a terminé par « Cordialement ».
further information | plus d'informations | Please contact me for further information. | Contactez-moi pour plus d'informations.
obtain | obtenir | I hope to obtain my diploma in June. | J'espère obtenir mon diplôme en juin.
assist | assister, aider | I assist the network team. | J'assiste l'équipe réseau.
possess | posséder | I possess a driving licence. | Je possède le permis de conduire.
suitable | approprié, qui convient | I'm a suitable candidate. | Je suis un candidat qui convient.
relevant experience | expérience utile (au poste) | I have relevant experience. | J'ai une expérience utile au poste.
in addition | de plus | In addition, I speak Spanish. | De plus, je parle espagnol.
furthermore | en outre | Furthermore, I live nearby. | En outre, j'habite à côté.
contribute to | contribuer à | I hope to contribute to your success. | J'espère contribuer à votre réussite.
join your team | rejoindre votre équipe | I would love to join your team. | J'adorerais rejoindre votre équipe.
oversee | superviser | I oversee two sites. | Je supervise deux sites.
implement | mettre en place | We had to implement a new system. | On a dû mettre en place un nouveau système.
carry out | effectuer, réaliser | I carry out the backups. | J'effectue les sauvegardes.
reduce | réduire | We must reduce costs. | Il faut réduire les coûts.
exceed | dépasser | The results exceed our hopes. | Les résultats dépassent nos espoirs.
enclosed | ci-joint | Please find my CV enclosed. | Veuillez trouver mon CV ci-joint.
enthusiasm | enthousiasme | Your enthusiasm is contagious. | Ton enthousiasme est contagieux.
passionate about | passionné de | I'm passionate about bread. | Je suis passionné de pain.
challenging | stimulant, exigeant | It's a challenging job. | C'est un poste exigeant.
at your convenience | quand cela vous conviendra | Call me at your convenience. | Appelez-moi quand cela vous conviendra.
prior to | avant (formel) | Prior to this, I worked in a school. | Avant cela, je travaillais dans une école.
currently employed | actuellement en poste | I'm currently employed in Leeds. | Je suis actuellement en poste à Leeds.
to whom it may concern | à qui de droit | The letter began: "To whom it may concern". | La lettre commençait par : « À qui de droit ».`,
        d: dial("Relecture chez Kristen", 1.55, "A=manon,B=sam", `
A | "Hi guys, I'm your man." Sam, you can't start like that. | « Salut les gars, je suis votre homme. » Sam, tu ne peux pas commencer comme ça.
B | It's catchy! | C'est accrocheur !
A | "I am writing to apply for the position of…" | « Je vous écris pour postuler au poste de… »
B | Boring. | Ennuyeux.
A | Boring gets interviews. What did you do in your last job? | Ennuyeux, ça décroche des entretiens. Qu'as-tu fait dans ton dernier poste ?
B | I was very motivated. | J'étais très motivé.
A | That's not a result. Did you reduce something? Train someone? | Ce n'est pas un résultat. Tu as réduit quelque chose ? Formé quelqu'un ?
B | I trained the boss to use his own printer. | J'ai appris au chef à utiliser sa propre imprimante.
A | Now THAT goes in the letter. | Alors ÇA, ça va dans la lettre.`,
          `What does Kristen want in the letter? | Real results | Jokes | More enthusiasm
Qu'a fait Sam de concret ? | Il a formé son chef à l'imprimante | Il a réduit les coûts | Il a réparé un serveur`),
        r: redac("Ma lettre pour Alder Health", 120, "Write the letter for the job at Alder Health (administrateur systèmes et réseaux). Formule d'ouverture, présentation avec have been + -ing, un résultat chiffré, ta pire journée avec un serveur, pourquoi eux, et formule de fin. Pas de contractions !", [
          ["Ouverture formelle", "\\b(i am writing to apply|i would like to apply|i wish to apply)\\b", "I am writing to apply for the position."],
          ["Ton parcours (have been + -ing, for / since)", "\\bhave been (\\w+ing|a |an |responsible|in )", "I have been working in IT for five years."],
          ["Un résultat chiffré", "\\b(\\d+|two|three|four|five|six|ten|twelve|twenty|thirty|forty|fifty|half|third|hundred|percent)\\b", "I reduced the number of tickets by a third."],
          ["Raconte ta pire journée", "\\b(worst|failed|crashed|stopped|lost|died|broke|flooded)\\b", "My worst day was the day the backup failed."],
          ["Formule de fin", "\\blook forward to (hearing|meeting|speaking|discussing)\\b", "I look forward to hearing from you."],
          ["Signe avec Yours sincerely / faithfully", "\\byours (sincerely|faithfully)\\b", "Yours sincerely, Tom"],
        ], "Dear Ms Alder, I am writing to apply for the position of systems and network administrator. I have been working in IT for five years, and I currently look after twelve servers and one hundred and fifty users. Last year, I reduced the number of tickets by a third, simply by writing a two-page guide that people actually read. You asked about my worst day. A server died on a Monday morning, and we discovered that the backup had been failing for a month. I told my manager immediately, rebuilt everything with the team in two days, and since then I have tested every backup on Fridays. I would like to join Alder Health because your clinics need systems that people can trust, and because I am curious about your printer. I look forward to hearing from you. Yours sincerely, Tom", "Madame Alder, je vous écris pour postuler au poste d'administrateur systèmes et réseaux. Je travaille dans l'informatique depuis cinq ans, et je m'occupe actuellement de douze serveurs et de cent cinquante utilisateurs. L'an dernier, j'ai réduit d'un tiers le nombre de tickets, simplement en écrivant un guide de deux pages que les gens lisent vraiment. Vous demandez ma pire journée. Un serveur est mort un lundi matin, et nous avons découvert que la sauvegarde échouait depuis un mois. Je l'ai dit tout de suite à mon responsable, j'ai tout reconstruit avec l'équipe en deux jours, et depuis je teste chaque sauvegarde le vendredi. J'aimerais rejoindre Alder Health parce que vos cliniques ont besoin de systèmes fiables, et parce que votre imprimante m'intrigue. Dans l'attente de votre réponse. Cordialement, Tom"),
      }),
      lecon("entretien-4", "Racontez-moi une fois où…", "Tell me about a time when…", {
        n: [
          note("La méthode <b>STAR</b> pour raconter une expérience : <b>Situation</b> (le décor), <b>Task</b> (ta mission), <b>Action</b> (ce que TU as fait), <b>Result</b> (le résultat). Une minute, pas plus. Et dis <b>I</b>, pas we : le recruteur t'embauche toi, pas tes collègues !", "The network was down, so I replaced the switch.", "Le réseau était en panne, alors j'ai remplacé le switch.",
            q("In STAR, what does the R mean?", "Result | Reason | Relax"),
            q("Which one is better in an interview?", "I found the problem. | We found the problem. | The problem was found.")),
          note("Relier l'histoire : <b>so</b> (donc), <b>in order to</b> (afin de), <b>which meant that</b> (ce qui voulait dire que), <b>as a result</b> (résultat). « The disk was full, <b>which meant that</b> nobody could work. <b>In order to</b> save time, I… <b>As a result</b>, … »", "I worked at night in order to avoid interruptions.", "J'ai travaillé de nuit afin d'éviter les interruptions.",
            t("I called them in ___ to check.", "Je les ai appelés afin de vérifier.", "order"),
            q("The server crashed, ___ meant nobody could work.", "which | that | what")),
        ],
        mots: `in order to | afin de | I left early in order to avoid traffic. | Je suis parti tôt afin d'éviter les bouchons.
situation | situation | Describe the situation. | Décrivez la situation.
initiative | initiative | She shows initiative. | Elle prend des initiatives.
outcome | résultat, issue | What was the outcome? | Quelle a été l'issue ?
outage | panne (de service) | The outage lasted six hours. | La panne a duré six heures.
downtime | temps d'arrêt | Downtime costs money. | L'arrêt des systèmes coûte cher.
troubleshoot | diagnostiquer, dépanner | I troubleshoot networks. | Je dépanne des réseaux.
diagnose | diagnostiquer | It took an hour to diagnose the fault. | Il a fallu une heure pour diagnostiquer la panne.
escalate | faire remonter (au niveau supérieur) | I had to escalate the ticket. | J'ai dû faire remonter le ticket.
prioritise | établir des priorités | You have to prioritise. | Il faut établir des priorités.
workaround | solution de contournement | We found a workaround. | On a trouvé une solution de contournement.
rollback | retour en arrière (version) | We decided on a rollback. | On a décidé de revenir en arrière.
root password | mot de passe root | Nobody knew the root password. | Personne ne connaissait le mot de passe root.
handle a crisis | gérer une crise | I can handle a crisis. | Je sais gérer une crise.
difficult customer | client difficile | Tell me about a difficult customer. | Parlez-moi d'un client difficile.
keep calm | garder son calme | I always keep calm. | Je garde toujours mon calme.
conflict | conflit | How do you handle conflict? | Comment gérez-vous les conflits ?
mediate | faire la médiation | I had to mediate between two teams. | J'ai dû faire le médiateur entre deux équipes.
take responsibility | assumer | You must take responsibility. | Il faut assumer.
lesson | leçon | It was a hard lesson. | La leçon a été rude.
learn from | apprendre de | I learn from my mistakes. | J'apprends de mes erreurs.
night shift | service de nuit | I was on the night shift. | J'étais de service de nuit.
on call | d'astreinte | I'm on call this weekend. | Je suis d'astreinte ce week-end.
go the extra mile | se surpasser, en faire plus | She'll always go the extra mile. | Elle en fera toujours plus que demandé.`,
        d: dial("Le vendredi noir", 1.55, "A=manon,B=nadia", `
A | Tell me about a time when everything went wrong. | Racontez-moi une fois où tout est allé de travers.
B | It was a Friday, at five to six. The whole network went down. | C'était un vendredi, à six heures moins cinq. Tout le réseau est tombé.
A | What was your role? | Quel était votre rôle ?
B | I was on call, so I had to find the cause. | J'étais d'astreinte, donc je devais trouver la cause.
A | And what did you do? | Et qu'avez-vous fait ?
B | I checked the cables one by one. A cleaner had unplugged the main switch in order to plug in her radio. | J'ai vérifié les câbles un par un. Une femme de ménage avait débranché le switch principal afin de brancher sa radio.
A | What was the outcome? | Et l'issue ?
B | I plugged it back in, and I bought her a radio with batteries. | Je l'ai rebranché, et je lui ai acheté une radio à piles.
A | You're hired. I mean… we'll call you. | Vous êtes embauchée. Enfin… on vous rappellera.`,
          `Why did the network stop? | Someone unplugged the switch | A virus | A storm
Qu'est-ce qui impressionne Kristen ? | Nadia a réglé la cause, avec gentillesse | Elle a travaillé vite | Elle connaît la musique`),
        l: lect("L'erreur qui m'a fait embaucher", "I had prepared stories about my successes. Then the interviewer closed my CV and said: 'Tell me about the worst mistake you've ever made at work.' I could have invented a small one. Instead, I told the truth. In my second month as a technician, I had deleted the wrong folder. It contained eleven years of plans belonging to an architect. For about a minute, I sat there and thought about running away to Portugal. Then I called my manager. I said, 'I've done something terrible, I know exactly what it is, and I've stopped touching things.' We recovered almost everything from an old backup by midnight. The following week, I wrote a procedure that is, as far as I know, still used today. The interviewer didn't say anything for a while. 'Do you know what the last four candidates told me?' she asked. 'That they work too hard.' I started on the first of the month.", "J'avais préparé des histoires sur mes réussites. Puis la recruteuse a fermé mon CV et a dit : « Parlez-moi de la pire erreur que vous ayez jamais faite au travail. » J'aurais pu en inventer une petite. Au lieu de ça, j'ai dit la vérité. Pendant mon deuxième mois comme technicien, j'avais supprimé le mauvais dossier. Il contenait onze ans de plans appartenant à un architecte. Pendant une minute environ, je suis resté assis là à penser à m'enfuir au Portugal. Puis j'ai appelé mon responsable. J'ai dit : « J'ai fait quelque chose de terrible, je sais exactement quoi, et j'ai arrêté de toucher à quoi que ce soit. » À minuit, on avait presque tout récupéré depuis une vieille sauvegarde. La semaine suivante, j'ai écrit une procédure qui est, pour autant que je sache, encore utilisée aujourd'hui. La recruteuse n'a rien dit pendant un moment. « Vous savez ce que m'ont dit les quatre derniers candidats ? » a-t-elle demandé. « Qu'ils travaillent trop. » J'ai commencé le premier du mois.",
          `What was the mistake? | Deleting the wrong folder | Losing a client | Arriving late
Pourquoi a-t-il été embauché ? | Pour son honnêteté | Pour son diplôme | Parce qu'il travaille trop`),
      }),
      lecon("entretien-5", "Pourriez-vous me dire si…", "Could you tell me what…", {
        n: [
          note("La question indirecte, plus polie : <b>Could you tell me what the team is like?</b> Après « could you tell me / do you know / I was wondering », on revient à l'<b>ordre normal</b> : sujet puis verbe. Plus de do, does, did ! « Where <b>is it</b>? » → « Do you know where <b>it is</b>? »", "Could you tell me how big the team is?", "Pourriez-vous me dire combien vous êtes dans l'équipe ?",
            q("Which is correct?", "Do you know where the office is? | Do you know where is the office? | Do you know where does the office is?"),
            q("Oui/non → « Do you work on Fridays? »", "Could you tell me if you work on Fridays? | Could you tell me do you work on Fridays? | Could you tell me that you work on Fridays?")),
          note("À la fin, on te dira : « Do you have any questions? » Toujours dire oui ! Trois bonnes : <b>What does a typical day look like?</b> / <b>I was wondering how you measure success.</b> / <b>What are the next steps?</b> Le passé « I was wondering » n'est pas du passé, c'est de la délicatesse.", "I was wondering when I would hear from you.", "Je me demandais quand j'aurais de vos nouvelles.",
            q("« I was wondering if… » is:", "very polite | about yesterday | rude"),
            t("Could you tell me what the next steps ___?", "Pourriez-vous me dire quelles sont les prochaines étapes ?", "are")),
        ],
        mots: `I was wondering if | je me demandais si | I was wondering if you could help me. | Je me demandais si vous pouviez m'aider.
typical day | journée type | Describe a typical day. | Décrivez une journée type.
next step | prochaine étape | What's the next step? | Quelle est la prochaine étape ?
line manager | supérieur direct | Who would be my line manager? | Qui serait mon supérieur direct ?
trial period | période d'essai | The trial period is three months. | La période d'essai est de trois mois.
notice period | préavis | My notice period is one month. | Mon préavis est d'un mois.
opportunity | occasion, opportunité | It's a great opportunity. | C'est une belle opportunité.
career path | évolution de carrière | Is there a clear career path? | Y a-t-il une évolution de carrière claire ?
company culture | culture d'entreprise | How would you describe the company culture? | Comment décririez-vous la culture d'entreprise ?
turnover | rotation du personnel ; chiffre d'affaires | The turnover is high here. | Il y a beaucoup de départs ici.
workforce | effectif, main-d'œuvre | Half the workforce is part-time. | La moitié de l'effectif est à temps partiel.
flexible hours | horaires flexibles | Do you offer flexible hours? | Proposez-vous des horaires flexibles ?
dress code | code vestimentaire | There's no dress code. | Il n'y a pas de code vestimentaire.
work from home | travailler de chez soi | I'd like to work from home on Mondays. | J'aimerais travailler de chez moi le lundi.
expectations | attentes | What are your expectations? | Quelles sont vos attentes ?
role model | modèle | My role model is my aunt. | Mon modèle, c'est ma tante.
tricky question | question piège | That's a tricky question. | C'est une question piège.
mind going blank | trou de mémoire | I'm afraid of my mind going blank. | J'ai peur du trou de mémoire.
take a moment | prendre un instant | May I take a moment to think? | Puis-je prendre un instant pour réfléchir ?
good question | bonne question | That's a good question. | C'est une bonne question.
let me think | laissez-moi réfléchir | Let me think about it. | Laissez-moi y réfléchir.
panel | jury, comité | There were four people on the panel. | Il y avait quatre personnes dans le jury.
on the spot | sur-le-champ | They hired her on the spot. | Ils l'ont embauchée sur-le-champ.`,
        d: dial("Vous avez des questions ?", 1.6, "A=manon,B=marcus", `
A | Do you have any questions for me? | Avez-vous des questions pour moi ?
B | Yes. Could you tell me what a typical day looks like? | Oui. Pourriez-vous me dire à quoi ressemble une journée type ?
A | Tea, tickets, tea, a crisis, and home at half past five. | Thé, tickets, thé, une crise, et à la maison à cinq heures et demie.
B | I was wondering why the last person left. | Je me demandais pourquoi la personne précédente est partie.
A | He won the lottery. | Il a gagné au loto.
B | Oh! And the one before him? | Oh ! Et celle d'avant ?
A | She married him. | Elle l'a épousé.
B | And do you know whether they need a driver? | Et vous savez s'ils ont besoin d'un chauffeur ?`,
          `Why did the last employee leave? | He won the lottery | He was fired | He was bored
Que révèle la dernière question de Marcus ? | Il préférerait travailler pour les gagnants | Il a son permis | Il est en retard`),
        r: redac("Mes questions au recruteur", 80, "After your interview, you forgot to ask some questions. Write a polite email to Ms Alder. Remercie-la, pose trois questions indirectes (Could you tell me…, I was wondering…, Do you know if…) et termine bien.", [
          ["Remercie", "\\b(thank you|thanks|grateful|pleasure)\\b", "Thank you for seeing me yesterday."],
          ["Could you tell me / let me know…", "\\bcould you (please )?(tell me|let me know|explain|confirm)\\b", "Could you tell me when I would start?"],
          ["I was wondering…", "\\bwas (also )?wondering (if|whether|what|how|when|who|where|why)\\b", "I was wondering if there is a dress code."],
          ["Une question avec if ou whether", "\\b(if|whether)\\b", "Do you know whether the office is open on Saturdays?"],
          ["Termine bien", "\\b(regards|sincerely|look forward)\\b", "Kind regards,"],
        ], "Dear Ms Alder, Thank you for seeing me yesterday. It was a pleasure to meet the team, and I'm still thinking about your printer. I forgot to ask a few questions, because my mind went blank when I saw the clock. Could you tell me how often I would be on call during the trial period? I was also wondering whether new employees receive any training on your medical software. Finally, do you know when you will make your decision? My notice period is one month, so I would like to be fair to my current team. I look forward to hearing from you. Kind regards, Tom", "Chère madame Alder, merci de m'avoir reçu hier. Ce fut un plaisir de rencontrer l'équipe, et je pense encore à votre imprimante. J'ai oublié de poser quelques questions, parce que j'ai eu un trou de mémoire en voyant l'heure. Pourriez-vous me dire à quelle fréquence je serais d'astreinte pendant la période d'essai ? Je me demandais aussi si les nouveaux employés reçoivent une formation sur votre logiciel médical. Enfin, savez-vous quand vous prendrez votre décision ? Mon préavis est d'un mois, et j'aimerais être correct envers mon équipe actuelle. Dans l'attente de votre réponse. Cordialement, Tom"),
      }),
      lecon("entretien-6", "Parlons argent", "If you could go up to…", {
        n: [
          note("Négocier au conditionnel, c'est plus doux et plus fort : <b>I was hoping for</b> something closer to… (j'espérais), <b>If you could go up to</b> 42, I <b>would</b> sign today. <b>Would there be any flexibility on</b> the salary? Jamais « I want ».", "I was hoping for something closer to forty thousand.", "J'espérais quelque chose de plus proche de quarante mille.",
            q("The best way to ask for more:", "Would there be any flexibility on the salary? | I want more money. | Give me more or I leave."),
            t("If you ___ offer me 42, I would accept.", "Si vous pouviez me proposer 42, j'accepterais.", "could")),
          note("Les nombres à l'oral : <b>42k</b> = « forty-two thousand » ou « forty-two K ». Un salaire anglais se donne <b>par an et brut</b> : <b>a year, before tax</b> (gross). <b>Take-home pay</b> = ce qui arrive sur ton compte (net). Quand on te propose un chiffre : tais-toi trois secondes. Vraiment.", "It's forty thousand a year before tax.", "C'est quarante mille par an, brut.",
            q("« Take-home pay » :", "le salaire net | le salaire brut | la prime"),
            q("In the UK, a salary is usually given…", "per year | per month | per day")),
        ],
        mots: `starting salary | salaire de départ | The starting salary is too low. | Le salaire de départ est trop bas.
gross | brut | That's the gross figure. | C'est le chiffre brut.
take-home pay | salaire net | What's my take-home pay? | Quel est mon salaire net ?
pay rise | augmentation | I asked for a pay rise. | J'ai demandé une augmentation.
bonus | prime | We get a bonus in December. | On a une prime en décembre.
perk | avantage (en nature) | Free coffee is a nice perk. | Le café gratuit est un avantage sympa.
benefits | avantages sociaux | The benefits are excellent. | Les avantages sociaux sont excellents.
pension | retraite (pension) | The company pays into my pension. | L'entreprise cotise pour ma retraite.
paid leave | congés payés | You get five weeks' paid leave. | Tu as cinq semaines de congés payés.
sick leave | arrêt maladie | He's on sick leave. | Il est en arrêt maladie.
maternity leave | congé maternité | She's on maternity leave. | Elle est en congé maternité.
company car | voiture de fonction | There's no company car. | Il n'y a pas de voiture de fonction.
job offer | offre d'emploi (ferme) | I've had another job offer. | J'ai eu une autre offre d'emploi.
turn down an offer | refuser une offre | I had to turn down an offer. | J'ai dû refuser une offre.
flexibility | souplesse, marge | There's some flexibility. | Il y a une petite marge.
negotiable | négociable | Is the salary negotiable? | Le salaire est-il négociable ?
expect to earn | compter gagner | How much do you expect to earn? | Combien comptez-vous gagner ?
in return | en échange | What do I get in return? | J'ai quoi en échange ?
meet halfway | couper la poire en deux | Let's meet halfway. | Coupons la poire en deux.
bottom line | l'essentiel ; dernier prix | The bottom line is that I need more. | L'essentiel, c'est qu'il me faut plus.
underpaid | sous-payé | Nurses are underpaid. | Les infirmiers sont sous-payés.
well-paid | bien payé | It's a well-paid job. | C'est un travail bien payé.
in writing | par écrit | I'd like that in writing. | J'aimerais ça par écrit.
sign the contract | signer le contrat | When can I sign the contract? | Quand puis-je signer le contrat ?`,
        d: dial("Le silence en or", 1.6, "A=manon,B=ruby", `
A | We'd like to offer you the job, at thirty-eight thousand a year. | Nous aimerions vous proposer le poste, à trente-huit mille par an.
B | Thank you. I'm delighted. | Merci. Je suis ravie.
A | … | …
B | … | …
A | Of course, there's some flexibility. | Bien sûr, il y a une petite marge.
B | I was hoping for something closer to forty-four. | J'espérais quelque chose de plus proche de quarante-quatre.
A | That's the top of our range. If we said forty-two, would you sign today? | C'est le maximum de notre fourchette. Si nous disions quarante-deux, vous signeriez aujourd'hui ?
B | If you could add two days from home, I'd sign right now. | Si vous pouviez ajouter deux jours de télétravail, je signerais tout de suite.
A | You're very good at this. | Vous êtes très douée.
B | I've been practising on my cat. | Je me suis entraînée sur mon chat.`,
          `What made Kristen mention flexibility? | Ruby's silence | Ruby's anger | Another offer
Qu'obtient Ruby en plus du salaire ? | Deux jours de télétravail | Une voiture | Une prime`),
        l: lect("Pourquoi nous détestons parler d'argent", "Ask a British person about their health, their divorce or their feet, and they'll answer. Ask them how much they earn, and they'll look for the door. According to a survey, almost half of employees have never asked for a pay rise. The main reason isn't fear of hearing no. It's embarrassment. And yet the people who do ask get something about seventy percent of the time. Experts recommend three things. First, know the number: find out what the job is worth elsewhere. Second, talk about results rather than needs. Your boss doesn't care about your new kitchen, but she may care about the eleven clients you've kept. Third, say the figure and stop talking. 'Silence is uncomfortable,' says negotiation coach Iris Lamb. 'That's why it works. The first person who fills it usually pays for it.'", "Interrogez un Britannique sur sa santé, son divorce ou ses pieds, et il vous répondra. Demandez-lui combien il gagne, et il cherchera la porte. Selon un sondage, presque la moitié des employés n'ont jamais demandé d'augmentation. La raison principale n'est pas la peur d'entendre non. C'est la gêne. Et pourtant, ceux qui demandent obtiennent quelque chose environ sept fois sur dix. Les experts recommandent trois choses. D'abord, connaître le chiffre : renseignez-vous sur ce que vaut le poste ailleurs. Ensuite, parler de résultats plutôt que de besoins. Votre cheffe se moque de votre nouvelle cuisine, mais elle s'intéressera peut-être aux onze clients que vous avez gardés. Enfin, dites le chiffre et taisez-vous. « Le silence est inconfortable », dit la coach en négociation Iris Lamb. « C'est pour ça que ça marche. La première personne qui le remplit, c'est en général elle qui paie. »",
          `Why don't people ask for more money? | They feel embarrassed | They earn enough | It is forbidden
De quoi faut-il parler pour obtenir une augmentation ? | De ses résultats | De ses besoins | De son divorce`),
      }),
      lecon("entretien-7", "Faire faire", "get it done, let, make, help", {
        n: [
          note("Quatre verbes sans <b>to</b> derrière : <b>make</b> someone <b>do</b> (forcer), <b>let</b> someone <b>do</b> (laisser), <b>have</b> someone <b>do</b> (demander à, confier), <b>help</b> someone <b>do</b> (aider). My boss <b>made me stay</b> ; she <b>let me leave</b>. Mais <b>get</b> someone <b>to do</b> (convaincre) garde to.", "My boss let me go home early.", "Mon chef m'a laissé partir plus tôt.",
            t("They made me ___ for an hour. (wait)", "Ils m'ont fait attendre une heure.", "wait"),
            q("« Je l'ai convaincu de rester » :", "I got him to stay. | I made him to stay. | I let him to stay.")),
          note("Au passif, <b>make</b> récupère son to : I <b>was made to</b> wait (on m'a fait attendre). Et <b>let</b> devient <b>be allowed to</b> : I <b>was allowed to</b> leave (on m'a laissé partir).", "We were made to wear a tie.", "On nous a obligés à porter une cravate.",
            q("Passive of « They let us talk »:", "We were allowed to talk. | We were let talk. | We were made talk."),
            t("I was made ___ apologise.", "On m'a obligé à m'excuser.", "to")),
        ],
        mots: `let someone do | laisser quelqu'un faire | You should let someone do it. | Tu devrais laisser quelqu'un le faire.
make someone laugh | faire rire quelqu'un | I love to make someone laugh. | J'adore faire rire quelqu'un.
delegate | déléguer | A good boss knows how to delegate. | Un bon chef sait déléguer.
manage people | encadrer des gens | Would you like to manage people? | Aimeriez-vous encadrer des gens ?
micromanage | tout contrôler (chef) | My boss tends to micromanage. | Mon chef a tendance à tout contrôler.
supervise | surveiller, encadrer | I supervise two trainees. | J'encadre deux stagiaires.
mentor | mentor, parrain | My mentor taught me patience. | Mon mentor m'a appris la patience.
appraisal | entretien annuel | My appraisal is on Monday. | Mon entretien annuel est lundi.
get promoted | être promu | I might get promoted. | Je vais peut-être être promu.
dismiss | licencier, renvoyer | They can't dismiss you for that. | Ils ne peuvent pas te renvoyer pour ça.
redundancy | licenciement économique | He accepted voluntary redundancy. | Il a accepté un départ volontaire.
hand in my notice | donner ma démission | I'm going to hand in my notice. | Je vais donner ma démission.
harassment | harcèlement | Harassment is a crime. | Le harcèlement est un délit.
bully | tyranniser, brute | He used to bully everyone. | Il tyrannisait tout le monde.
respectful | respectueux | Be firm but respectful. | Sois ferme mais respectueux.
supportive | qui soutient, à l'écoute | My team is very supportive. | Mon équipe me soutient beaucoup.
appreciated | apprécié | I don't feel appreciated. | Je ne me sens pas apprécié.
burnout | épuisement professionnel | She took a month off after a burnout. | Elle a pris un mois après un burn-out.
take on | accepter (une charge), embaucher | I can't take on more work. | Je ne peux pas accepter plus de travail.
fill in for | remplacer (un collègue) | Could you fill in for me? | Tu pourrais me remplacer ?
back me up | me soutenir | Will you back me up? | Tu me soutiendras ?
chain of command | hiérarchie | Respect the chain of command. | Respecte la hiérarchie.
team spirit | esprit d'équipe | There's a real team spirit here. | Il y a un vrai esprit d'équipe ici.
brainstorm | chercher des idées ensemble | Let's brainstorm for ten minutes. | Cherchons des idées ensemble dix minutes.`,
        d: dial("Deux chefs", 1.6, "A=leo,B=hannah", `
A | My new boss lets us work from the park. | Ma nouvelle cheffe nous laisse travailler depuis le parc.
B | Mine makes us stand up during meetings. | Le mien nous oblige à rester debout pendant les réunions.
A | Why? | Pourquoi ?
B | So that they're short. We were made to stand for three hours yesterday. | Pour qu'elles soient courtes. On nous a fait rester debout trois heures hier.
A | Can't you get him to change his mind? | Tu ne peux pas le convaincre de changer d'avis ?
B | Marcus tried. Now Marcus counts the chairs. | Marcus a essayé. Maintenant, Marcus compte les chaises.
A | You should hand in your notice. | Tu devrais donner ta démission.
B | I would, but he makes excellent biscuits. | Je le ferais bien, mais il fait d'excellents biscuits.`,
          `Why do they stand in meetings? | To keep them short | There are no chairs | For their health
Pourquoi Hannah reste-t-elle ? | Pour les biscuits | Pour le salaire | Pour Marcus`),
        r: redac("Le meilleur chef, le pire chef", 90, "Compare the best and the worst boss you've had (or imagine them). Utilise make / let / help + verbe sans to, une comparaison (whereas, far better…), un exemple au passé, et dis quel chef tu serais (I would…).", [
          ["Make + personne + verbe nu", "\\b(made|makes|make) (me|us|him|her|them|everyone|everybody|people|\\w+) \\w+", "He made us work on Sundays."],
          ["Let ou help + personne + verbe nu", "\\b(let|lets|help|helps|helped) (me|us|him|her|them|everyone|people) \\w+", "She let me make decisions."],
          ["Compare", "\\b(whereas|however|better|worse|on the other hand|unlike|more|less)\\b", "She was calm, whereas he shouted."],
          ["Quel chef serais-tu ?", "\\bi would\\b|\\bif i (were|was|became)\\b", "I would trust people."],
        ], "My worst boss made us write a report every hour. It took ten minutes, so we spent more than an hour a day explaining what we would have done with that hour. He never let anyone leave before him, and he read novels in his office until eight. My best boss was the opposite. When I made my first big mistake, she didn't shout. She helped me fix it, and then she let me explain it to the client myself, whereas she could have done it in two minutes. I was terrified, but I grew up that day. If I were a manager, I would ask one question every morning: what's stopping you? And then I would go and move it out of the way.", "Mon pire chef nous faisait écrire un rapport toutes les heures. Ça prenait dix minutes, donc on passait plus d'une heure par jour à expliquer ce qu'on aurait fait de cette heure. Il ne laissait jamais personne partir avant lui, et il lisait des romans dans son bureau jusqu'à huit heures. Ma meilleure cheffe était l'inverse. Quand j'ai fait ma première grosse erreur, elle n'a pas crié. Elle m'a aidé à la réparer, puis elle m'a laissé l'expliquer moi-même au client, alors qu'elle aurait pu le faire en deux minutes. J'étais terrifié, mais j'ai grandi ce jour-là. Si j'étais responsable d'équipe, je poserais une question chaque matin : qu'est-ce qui te bloque ? Et ensuite j'irais l'enlever du chemin."),
      }),
      lecon("entretien-8", "La réponse", "We are pleased to inform you…", {
        n: [
          note("Les lettres de réponse sont codées. <b>We are pleased to inform you…</b> = oui ! <b>Unfortunately / We regret to inform you…</b> = non. <b>We will keep your details on file</b> = un non poli. Le premier adverbe te dit tout : cherche-le avant de lire le reste.", "We are pleased to offer you the position.", "Nous avons le plaisir de vous proposer le poste.",
            q("« We will keep your CV on file » usually means:", "No | Yes | Maybe tomorrow"),
            q("Good news starts with:", "We are pleased to | We regret to | Unfortunately")),
          note("Accepter : <b>I am delighted to accept</b>. Refuser avec élégance : <b>After careful consideration, I have decided to…</b> Et pour demander un retour après un non : <b>I would be grateful if you could…</b> Garde la porte ouverte : le monde est petit.", "I am delighted to accept your offer.", "Je suis ravi d'accepter votre proposition.",
            t("I would be ___ if you could send me some feedback.", "Je vous serais reconnaissant de m'envoyer un retour.", "grateful"),
            o("Nous avons le plaisir de vous proposer le poste.", "We are pleased to offer you the position")),
        ],
        mots: `pleased to inform | heureux d'informer | We're pleased to inform you that you passed. | Nous sommes heureux de vous informer que vous avez réussi.
delighted | ravi | I'm delighted to hear that. | Je suis ravi de l'apprendre.
unsuccessful | non retenu, sans succès | Your application was unsuccessful. | Votre candidature n'a pas été retenue.
on this occasion | cette fois-ci (formel) | You were not selected on this occasion. | Vous n'avez pas été retenu cette fois-ci.
on file | dans nos dossiers | We'll keep your details on file. | Nous garderons vos coordonnées dans nos dossiers.
careful consideration | mûre réflexion | After careful consideration, I said no. | Après mûre réflexion, j'ai dit non.
start date | date de début | My start date is 2 May. | Je commence le 2 mai.
first day | premier jour | I was late on my first day. | J'étais en retard le premier jour.
onboarding | intégration (nouvel employé) | The onboarding lasts a week. | L'intégration dure une semaine.
background check | vérification des antécédents | They do a background check. | Ils vérifient les antécédents.
referee letter | lettre de recommandation | I need a referee letter. | J'ai besoin d'une lettre de recommandation.
strong candidate | bon candidat | You were a strong candidate. | Vous étiez un bon candidat.
stand out | se démarquer | Your letter really helped you stand out. | Votre lettre vous a vraiment démarqué.
overqualified | trop qualifié | They said I was overqualified. | Ils ont dit que j'étais trop qualifié.
keep trying | continuer d'essayer | Keep trying, it will come. | Continue d'essayer, ça viendra.
persevere | persévérer | You have to persevere. | Il faut persévérer.
fingers crossed | les doigts croisés | Fingers crossed for tomorrow! | Je croise les doigts pour demain !
good luck | bonne chance | Good luck with your interview! | Bonne chance pour ton entretien !
congratulations | félicitations | Congratulations on your new job! | Félicitations pour ton nouveau poste !
well deserved | bien mérité | It's well deserved. | C'est bien mérité.
over the moon | aux anges | I'm over the moon! | Je suis aux anges !
celebrate with | fêter avec | Who will you celebrate with? | Avec qui vas-tu fêter ça ?
hand over my keys | rendre mes clés | I had to hand over my keys. | J'ai dû rendre mes clés.
farewell | adieu, pot de départ | We organised a farewell party. | On a organisé un pot de départ.`,
        d: dial("Le coup de fil", 1.6, "A=manon,B=leo", `
A | Leo? It's Kristen, from Alder Health. Is this a good time? | Leo ? C'est Kristen, d'Alder Health. Je ne vous dérange pas ?
B | Yes! No! I mean, yes, it's a good time. | Oui ! Non ! Enfin, si, c'est le bon moment.
A | We had some very strong candidates. | Nous avons eu de très bons candidats.
B | Oh. I see. You'll keep my details on file. | Ah. Je vois. Vous allez garder mon dossier.
A | After careful consideration… | Après mûre réflexion…
B | It's all right. I understand. | Ce n'est rien. Je comprends.
A | …we'd be delighted to offer you the position. | …nous serions ravis de vous proposer le poste.
B | … | …
A | Leo? Are you negotiating? | Leo ? Vous négociez ?
B | No. I've dropped my phone in the soup. | Non. J'ai fait tomber mon téléphone dans la soupe.`,
          `What does Leo first believe? | He didn't get the job | He got the job | It's a wrong number
Pourquoi se tait-il à la fin ? | Son téléphone est tombé dans la soupe | Il négocie | Il pleure`),
        r: redac("Rebondir après un non", 90, "You didn't get the job. Answer the company with elegance. Remercie, dis ta déception avec mesure, demande un retour utile (I would be grateful if you could…), dis ce que tu as appris, et laisse la porte ouverte.", [
          ["Remercie", "\\bthank you|thanks\\b", "Thank you for letting me know."],
          ["Dis ta déception", "\\b(disappointed|sorry|sad|hoped|hoping|shame)\\b", "I'm naturally a little disappointed."],
          ["Demande un retour", "\\b(grateful if you could|could you|would it be possible|feedback)\\b", "I would be grateful if you could give me some feedback."],
          ["Dis ce que tu as appris", "\\b(learnt|learned|learn|helped me|realised|taught me|now know|practice)\\b", "The interview taught me a lot."],
          ["Laisse la porte ouverte", "\\b(in the future|future|again|another|other position|still interested|if (a|another|anything))\\b", "I would be happy to apply again."],
        ], "Dear Ms Alder, Thank you for letting me know so quickly. I am naturally a little disappointed, as I really enjoyed our conversation, but I understand your decision. I would be grateful if you could give me some feedback, particularly on the technical part, because I would like to do better next time. The interview has already taught me one thing: I need to learn more about security, and I have just signed up for an evening course. If another position becomes available in the future, I would be very happy to apply again. In the meantime, please say hello to your printer for me. Yours sincerely, Tom", "Chère madame Alder, merci de m'avoir prévenu si vite. Je suis naturellement un peu déçu, car j'ai vraiment apprécié notre conversation, mais je comprends votre décision. Je vous serais reconnaissant de me faire un retour, en particulier sur la partie technique, parce que j'aimerais faire mieux la prochaine fois. L'entretien m'a déjà appris une chose : je dois en savoir plus sur la sécurité, et je viens de m'inscrire à un cours du soir. Si un autre poste se libère à l'avenir, je serais très heureux de postuler à nouveau. En attendant, saluez votre imprimante de ma part. Cordialement, Tom"),
      }),
    ],
    mission: {
      titre: "Mission : le vrai entretien", lieu: "Alder Health, 7e étage, 9 h 58", role: "recruteuse",
      lignes: [
        dit("Good morning. I'm Kristen Alder. Well, today I am. Please, take a seat. Did you find us easily?", "Bonjour. Je suis Kristen Alder. Enfin, aujourd'hui. Je vous en prie, asseyez-vous. Vous nous avez trouvés facilement ?"),
        choix(["Yes, thank you. It's a pleasure to meet you.", "The pleasure is mine. And you're two minutes early. I like that very much.", "Tout le plaisir est pour moi. Et vous avez deux minutes d'avance. J'aime beaucoup."],
          ["!Yeah, no big deal. What's up?", "Oh dear. We're in an interview, not on a sofa.", "Trop familier : Yes, thank you. It's a pleasure to meet you."],
          ["Yes, although the lift was full of doctors.", "Welcome to Alder Health! Humour is useful here.", "Bienvenue chez Alder Health ! L'humour est utile, ici."]),
        dit("So, tell me about yourself. What have you been doing for the last few years?", "Alors, parlez-moi de vous. Que faites-vous depuis quelques années ?"),
        libre("Présente ton parcours : I've been …ing for / since…", "\\bhave been (\\w+ing|a |an |responsible|in )", "I've been working in IT for five years, mostly with networks.", "Interesting. And what are you particularly good at?", "Intéressant. Et en quoi êtes-vous particulièrement bon ?"),
        libre("Un point fort : I'm good at …ing", "\\b(good at|capable of|proud of|used to|keen on|enjoy|interested in|experienced in) (\\w+ )?\\w+ing\\b", "I'm good at explaining technical problems in simple words.", "Our doctors will love you. Now, the tricky one: what's your biggest weakness?", "Nos médecins vont vous adorer. Maintenant, la question piège : votre plus gros défaut ?"),
        choix(["I tend to say yes to everything, so I've learnt to prioritise.", "A real weakness, and a real solution. Refreshing.", "Un vrai défaut, et une vraie solution. Rafraîchissant."],
          ["I'm a perfectionist.", "You're the fifth one today. Let's say I didn't hear that.", "Vous êtes le cinquième aujourd'hui. Disons que je n'ai rien entendu."],
          ["!I'm used to be late.", "Used to be, or used to being? Both worry me!", "I used to be late (avant), ou I'm used to being late (j'ai l'habitude)."]),
        dit("Tell me about a time when something went very wrong.", "Racontez-moi une fois où quelque chose a très mal tourné."),
        libre("Raconte (situation, action, résultat) au passé, avec « I »", "\\bi (\\w+ )?(found|repaired|called|checked|replaced|fixed|told|discovered|restarted|asked|decided|stayed|had|was|restored|rebuilt|worked|made|went|spent)\\b", "The network went down on a Friday evening, so I checked every cable and found the faulty switch.", "And you stayed calm. I can hear it in your voice. Do you have any questions for me?", "Et vous êtes resté calme. Je l'entends à votre voix. Avez-vous des questions pour moi ?"),
        choix(["Could you tell me what a typical day looks like?", "Tea, tickets, a crisis, more tea. And the printer. Always the printer.", "Du thé, des tickets, une crise, encore du thé. Et l'imprimante. Toujours l'imprimante."],
          ["!Could you tell me what does a typical day look like?", "Almost! After 'could you tell me', no more does.", "Question indirecte : what a typical day looks like."],
          ["I was wondering why the printer is so famous.", "She's thirty-one years old, and she's outlived four managers.", "Elle a trente et un ans, et elle a survécu à quatre directeurs."]),
        dit("Well, I don't need to think for long. We'd like to offer you the job, at thirty-nine thousand a year.", "Eh bien, je n'ai pas besoin de réfléchir longtemps. Nous aimerions vous proposer le poste, à trente-neuf mille par an."),
        libre("Négocie poliment (I was hoping for…, If you could…, Would there be…)", "\\b(hoping for|if you could|would there be|flexibility|closer to|would it be possible|negotiable)\\b", "I was hoping for something closer to forty-two.", "Hmm. Forty-one, and two days a week from home. That's my best offer.", "Hum. Quarante et un, et deux jours de télétravail par semaine. C'est ma meilleure offre."),
        choix(["I'd be delighted to accept.", "Congratulations! Well deserved. Now, come with me. She's waiting for you. The printer.", "Félicitations ! Bien mérité. Maintenant, venez avec moi. Elle vous attend. L'imprimante."],
          ["!I'm delighted for accept.", "Delighted… to accept!", "Delighted to + verbe."],
          ["Could I have that in writing?", "Of course. You really are good. Now, come and meet the printer.", "Bien sûr. Vous êtes vraiment bon. Maintenant, venez rencontrer l'imprimante."]),
      ],
    },
  });
})();
