// Vague 3, Maplewood (A2), quartier 3 : la banque, où Émilie est conseillère. Format : voir a2-base.js.
(function () {
  const { trou, qcm, ordre, ecrire, lignes, dit, choix, libre } = window.A2;
  window.QUARTIERS_A2.push({
    id: "banque", nom: "La Banque de Maplewood", situation: "Ouvrir un compte, retirer de l'argent", niveau: "A2",
    guide: "emilie", dessin: "banque", couleur: "#3568cf",
    bonjour: ["From coffee to money!", "À Rosebury, je te rendais la monnaie. Ici, je t'aide à ouvrir un compte : tout ce qui a l'air compliqué, on le fait ensemble, un mot après l'autre."],
    lecons: [
      {
        id: "banque-1", titre: "Ouvrir un compte", sousTitre: "I want to, I need to",
        notions: [
          { texte: "Quand deux verbes se suivent, on met souvent <b>to</b> entre les deux : <b>I want to open an account</b> (je veux ouvrir un compte), <b>I need to sign</b> (j'ai besoin de signer). Le <b>to</b>, c'est comme un petit crochet qui attache le deuxième wagon au premier.", exemple: { en: "I want to open an account.", fr: "Je veux ouvrir un compte." },
            exos: [
              trou("I need ___ see your passport.", "J'ai besoin de voir votre passeport.", "to"),
              qcm("« Elle veut parler au conseiller » se dit :", ["She wants to talk to the adviser.", "She wants talk to the adviser.", "She want to talk to the adviser."], "She wants, puis to + verbe."),
            ] },
          { texte: "Pour poser la question, on utilise <b>do</b> ou <b>does</b> : <b>Do I need to…?</b> (Est-ce que j'ai besoin de… ?). Mais à la banque, <b>I want</b> tout seul peut sembler sec. Pour demander, préfère <b>I'd like to…</b> : c'est la version polie de I want to.", exemple: { en: "Do I need to bring a document?", fr: "Est-ce que je dois apporter un document ?" },
            exos: [
              ordre("Est-ce que j'ai besoin de signer ici ?", "Do I need to sign here?", "am"),
              qcm("La phrase la plus polie au guichet :", ["I'd like to open an account, please.", "I want an account.", "Give me an account."]),
            ] },
        ],
        mots: `account | compte (bancaire) | I've got two accounts. | J'ai deux comptes.
want | vouloir | I want to pay by card. | Je veux payer par carte.
customer | client, cliente | The customer is waiting. | Le client attend.
adviser | conseiller, conseillère | My adviser is very kind. | Ma conseillère est très gentille.
ID | pièce d'identité | Can I see your ID, please? | Je peux voir votre pièce d'identité ?
proof | preuve, justificatif | I need proof of your address. | J'ai besoin d'un justificatif de domicile.
signature | signature | Your signature goes here. | Votre signature va ici.
form | formulaire | This form is very long. | Ce formulaire est très long.
fill in | remplir (un formulaire) | Please fill in this form. | Remplissez ce formulaire, s'il vous plaît.
current account | compte courant | My salary goes into my current account. | Mon salaire arrive sur mon compte courant.
savings account | compte épargne | I'd like to open a savings account. | Je voudrais ouvrir un compte épargne.
branch | agence (d'une banque) | Our branch is closed on Sunday. | Notre agence est fermée le dimanche.
job | travail, emploi | I've got a new job. | J'ai un nouveau travail.
salary | salaire | My salary arrives on the first. | Mon salaire arrive le premier du mois.
employer | employeur | Who is your employer? | Qui est votre employeur ?
monthly | mensuel, par mois | The monthly price is two pounds. | Le prix mensuel est de deux livres.
explain | expliquer | Can you explain this word? | Vous pouvez expliquer ce mot ?
choose | choisir | You can choose your PIN. | Vous pouvez choisir votre code.
document | document | I need two documents. | J'ai besoin de deux documents.
information | informations | I need some information. | J'ai besoin d'informations.`,
        dialogue: {
          titre: "Le premier compte de Zoe", allure: 1.1, voix: { A: "emilie", B: "zoe" },
          lignes: lignes(`A | Good morning! No coffee here, only money. How can I help you? | Bonjour ! Ici, pas de café, seulement de l'argent. Que puis-je faire pour vous ?
B | Hello. I'm new in Maplewood, and I'd like to open an account. | Bonjour. Je viens d'arriver à Maplewood, et je voudrais ouvrir un compte.
A | Of course. A current account or a savings account? | Bien sûr. Un compte courant ou un compte épargne ?
B | A current account, for my salary. | Un compte courant, pour mon salaire.
A | Lovely. I need to see your ID and proof of your address. | Très bien. J'ai besoin de voir votre pièce d'identité et un justificatif de domicile.
B | Here's my passport. Is this contract OK for my address? | Voici mon passeport. Ce contrat, ça va pour mon adresse ?
A | Perfect. Now you need to fill in this form. It's longer than my old menu! | Parfait. Maintenant, vous devez remplir ce formulaire. Il est plus long que mon ancienne carte de café !
B | Six pages? I need a coffee first! | Six pages ? Il me faut d'abord un café !`),
          questions: [
            ["Quel compte Zoe veut-elle ouvrir ?", ["Un compte courant", "Un compte épargne", "Les deux"]],
            ["Qu'est-ce qui prouve son adresse ?", ["Un contrat", "Son passeport", "Une lettre de sa mère"]],
          ],
        },
        lecture: {
          titre: "La page web de la banque",
          en: "Do you want to open an account? It is free and it takes twenty minutes. Come to our branch with your ID and proof of your address. You don't need to bring money. Fill in the form with one of our advisers and choose your card: blue, green or gold. Your new card arrives at your home in five days.",
          fr: "Vous voulez ouvrir un compte ? C'est gratuit et cela prend vingt minutes. Venez dans notre agence avec votre pièce d'identité et un justificatif de domicile. Vous n'avez pas besoin d'apporter d'argent. Remplissez le formulaire avec un de nos conseillers et choisissez votre carte : bleue, verte ou dorée. Votre nouvelle carte arrive chez vous en cinq jours.",
          questions: [
            ["Que n'a-t-on pas besoin d'apporter ?", ["De l'argent", "Une pièce d'identité", "Un justificatif de domicile"]],
            ["Quand arrive la carte ?", ["En cinq jours", "En vingt minutes", "Le jour même"]],
          ],
        },
      },
      {
        id: "banque-2", titre: "Retirer de l'argent", sousTitre: "it didn't work",
        notions: [
          { texte: "Tu sais dire « j'ai appelé » (I called). Pour dire « je n'ai <b>pas</b> appelé », on ajoute <b>didn't</b> et le verbe <b>redevient normal</b> : <b>I didn't call</b>. C'est didn't qui porte le passé, alors le verbe peut enlever son -ed, comme on enlève son manteau une fois entré.", exemple: { en: "The machine didn't work.", fr: "La machine n'a pas marché." },
            exos: [
              qcm("« Il n'a pas appelé » se dit :", ["He didn't call.", "He didn't called.", "He doesn't called."], "Après didn't : verbe tout simple."),
              trou("I ___ receive my card.", "Je n'ai pas reçu ma carte.", "didn't", "did not"),
            ] },
          { texte: "Au distributeur, la machine te parle avec des <b>ordres</b>, sans sujet : <b>Insert your card</b> (insérez votre carte), <b>Press the button</b> (appuyez sur le bouton), <b>Take your money</b>. Pour interdire : <b>Don't</b> devant : <b>Don't forget your card!</b> C'est comme une recette de cuisine.", exemple: { en: "Don't forget your card!", fr: "N'oubliez pas votre carte !" },
            exos: [
              ordre("N'utilisez pas cette machine.", "Don't use this machine.", "not"),
              ecrire("Appuyez sur le bouton vert.", ["Press the green button"], "Press the…"),
            ] },
        ],
        mots: `withdraw | retirer (de l'argent) | I'd like to withdraw fifty pounds. | Je voudrais retirer cinquante livres.
cash machine | distributeur de billets | Is there a cash machine near here? | Il y a un distributeur près d'ici ?
use | utiliser | I use my card every day. | J'utilise ma carte tous les jours.
button | bouton | Press the green button. | Appuyez sur le bouton vert.
screen | écran | Look at the screen. | Regardez l'écran.
press | appuyer sur | Press number one. | Appuyez sur le numéro un.
amount | montant | Choose the amount. | Choisissez le montant.
balance | solde (d'un compte) | What's my balance? | Quel est mon solde ?
pay in | déposer (de l'argent) | I want to pay in some cash. | Je veux déposer de l'argent liquide.
cheque | chèque | My grandmother still uses cheques. | Ma grand-mère utilise encore des chèques.
transfer | virement, virer | The transfer takes one day. | Le virement prend un jour.
online | en ligne | I pay my rent online. | Je paie mon loyer en ligne.
app | appli | The app is very easy to use. | L'appli est très facile à utiliser.
didn't | ne… pas (au passé) | I didn't like the film. | Je n'ai pas aimé le film.
receive | recevoir | I received your message. | J'ai reçu ton message.
foreign | étranger | It's a foreign bank. | C'est une banque étrangère.
currency | monnaie (d'un pays) | The pound is a strong currency. | La livre est une monnaie forte.
exchange rate | taux de change | The exchange rate is good today. | Le taux de change est bon aujourd'hui.
fee | frais, commission | There's a small fee. | Il y a de petits frais.
secure | sécurisé | Is this website secure? | Ce site est sécurisé ?`,
        dialogue: {
          titre: "La machine a mangé ma carte", allure: 1.12, voix: { A: "emilie", B: "ben" },
          lignes: lignes(`B | Excuse me, there's a problem with your cash machine. | Excusez-moi, il y a un problème avec votre distributeur.
A | Oh no, not again! What happened? | Oh non, encore ! Que s'est-il passé ?
B | I wanted to withdraw forty pounds, but I didn't receive any money. | Je voulais retirer quarante livres, mais je n'ai pas reçu d'argent.
A | Did the machine keep your card? | La machine a gardé votre carte ?
B | Yes! And I didn't press the wrong button, I promise. | Oui ! Et je n'ai pas appuyé sur le mauvais bouton, promis.
A | Don't worry. Can you see your balance on the app? | Ne vous inquiétez pas. Vous pouvez voir votre solde sur l'appli ?
B | Yes. The money is still in my account. | Oui. L'argent est toujours sur mon compte.
A | Good. Wait here, and I'll open the machine. It's easier than a coffee machine! | Bien. Attendez ici, je vais ouvrir la machine. C'est plus facile qu'une machine à café !`),
          questions: [
            ["Combien Ben voulait-il retirer ?", ["Quarante livres", "Quatorze livres", "Quatre cents livres"]],
            ["Où est l'argent ?", ["Toujours sur son compte", "Dans sa poche", "Perdu"]],
          ],
        },
        redaction: {
          titre: "Une machine en panne", mots: 20,
          consigne: "Le distributeur n'a pas marché hier. Écris à la banque : dis quand et où, dis ce qui n'a pas marché (avec didn't) et demande de l'aide.",
          points: [
            ["Commence poliment", "^(dear|hello|good (morning|afternoon|evening)|hi)\\b", "Hello,"],
            ["Dis quand c'est arrivé", "\\b(yesterday|last \\w+|ago|this (morning|afternoon|evening)|on \\w+day)\\b", "Yesterday, I used your cash machine."],
            ["Dis ce qui n'a pas marché, avec didn't", "\\bdid not \\w+", "It didn't work."],
            ["Demande de l'aide", "\\b(can|could) you\\b|\\bhelp\\b|\\bi need\\b", "Can you help me, please?"],
          ],
          modele: "Hello, Yesterday evening, I used your cash machine in Market Street. I wanted to withdraw fifty pounds, but I didn't receive the money. Can you help me, please? Thank you.",
          modeleFr: "Bonjour, Hier soir, j'ai utilisé votre distributeur de Market Street. Je voulais retirer cinquante livres, mais je n'ai pas reçu l'argent. Pouvez-vous m'aider, s'il vous plaît ? Merci.",
        },
      },
      {
        id: "banque-3", titre: "Dépenser ou économiser", sousTitre: "too much, only a few",
        notions: [
          { texte: "« Trop de » se dit de deux façons. Avec ce qui se compte (pounds, bags) : <b>too many</b>. Avec ce qui ne se compte pas (money, time, water) : <b>too much</b>. Attention au piège : <b>money</b> ne se compte pas en anglais ! On compte les pièces, pas « l'argent » : <b>too much money</b>.", exemple: { en: "I spend too much money on clothes.", fr: "Je dépense trop d'argent en vêtements." },
            exos: [
              qcm("Complète : She has too ___ bags.", ["many", "much", "lot"], "Les sacs se comptent : many."),
              trou("How ___ money do you need?", "De combien d'argent as-tu besoin ?", "much"),
            ] },
          { texte: "Pour les petites quantités : <b>a few</b> (quelques) avec ce qui se compte : <b>a few pounds</b>. <b>A little</b> (un peu de) avec ce qui ne se compte pas : <b>a little money</b>. Et <b>enough</b> (assez de) marche avec les deux : <b>enough money</b>, <b>enough coins</b>.", exemple: { en: "I only have a few coins.", fr: "Je n'ai que quelques pièces." },
            exos: [
              qcm("« Quelques livres (£) » se dit :", ["a few pounds", "a little pounds", "a much pounds"], "Les livres se comptent : a few."),
              ordre("Je n'ai pas assez d'argent.", "I don't have enough money.", "many"),
            ] },
        ],
        mots: `spend | dépenser, passer (du temps) | I spend a lot on food. | Je dépense beaucoup en nourriture.
save | économiser | I save fifty pounds a month. | J'économise cinquante livres par mois.
budget | budget | We have a small budget. | Nous avons un petit budget.
cost | coûter, coût | How much does it cost? | Combien ça coûte ?
earn | gagner (de l'argent) | She earns more than me. | Elle gagne plus que moi.
waste | gaspiller | Don't waste your money! | Ne gaspille pas ton argent !
borrow | emprunter | Can I borrow ten pounds? | Je peux t'emprunter dix livres ?
lend | prêter | I can lend you my car. | Je peux te prêter ma voiture.
owe | devoir (de l'argent) | You owe me five pounds. | Tu me dois cinq livres.
debt | dette | I don't like debts. | Je n'aime pas les dettes.
loan | prêt | They need a loan for the house. | Ils ont besoin d'un prêt pour la maison.
tax | impôt, taxe | The tax is included in the price. | La taxe est comprise dans le prix.
insurance | assurance | Car insurance is expensive. | L'assurance auto est chère.
much | beaucoup de (ça ne se compte pas) | I don't have much time. | Je n'ai pas beaucoup de temps.
a few | quelques | I've got a few questions. | J'ai quelques questions.
only | seulement | It's only three pounds. | C'est seulement trois livres.
almost | presque | My account is almost empty. | Mon compte est presque vide.
afford | avoir les moyens de | I can't afford a new car. | Je n'ai pas les moyens d'acheter une nouvelle voiture.
rich | riche | I'm not rich, but I'm happy. | Je ne suis pas riche, mais je suis heureux.
poor | pauvre | He was very poor as a child. | Il était très pauvre quand il était enfant.`,
        dialogue: {
          titre: "Le budget de Liam", allure: 1.12, voix: { A: "emilie", B: "liam" },
          lignes: lignes(`A | Let's look at your budget, Liam. How much do you earn a month? | Regardons votre budget, Liam. Vous gagnez combien par mois ?
B | One thousand six hundred pounds. | Mille six cents livres.
A | And how much do you spend on rent? | Et combien dépensez-vous pour le loyer ?
B | Only five hundred. I share a flat. | Seulement cinq cents. Je suis en colocation.
A | So where does all the money go? Not on coffee, I hope! | Alors, où part tout l'argent ? Pas dans le café, j'espère !
B | Well, I buy a few coffees, a few pizzas… and I bought too many trainers. | Eh bien, j'achète quelques cafés, quelques pizzas… et j'ai acheté trop de baskets.
A | How many is too many? | Trop, c'est combien ?
B | Eleven pairs. But I've only got two feet, I know! | Onze paires. Mais je n'ai que deux pieds, je sais !`),
          questions: [
            ["Combien Liam paie-t-il de loyer ?", ["500 livres", "1 600 livres", "50 livres"]],
            ["Qu'achète-t-il trop ?", ["Des baskets", "Des livres", "Des téléphones"]],
          ],
        },
        lecture: {
          titre: "Économiser sans souffrir",
          en: "Do you want to save money? Try this. Write down everything you buy for one month. You will see a few surprises! Make your lunch at home: a sandwich costs one pound at home, but four pounds in a shop. Wait two days before you buy something expensive. Often, you don't want it any more. And save a little money every month, even ten pounds. After one year, it's a lot!",
          fr: "Tu veux économiser de l'argent ? Essaie ça. Note tout ce que tu achètes pendant un mois. Tu auras quelques surprises ! Prépare ton déjeuner à la maison : un sandwich coûte une livre à la maison, mais quatre livres en magasin. Attends deux jours avant d'acheter quelque chose de cher. Souvent, tu n'en as plus envie. Et économise un peu d'argent chaque mois, même dix livres. Au bout d'un an, ça fait beaucoup !",
          questions: [
            ["Que faut-il faire avant un achat cher ?", ["Attendre deux jours", "Demander à un ami", "Comparer trois magasins"]],
            ["Combien coûte un sandwich fait maison ?", ["Une livre", "Quatre livres", "Dix livres"]],
          ],
        },
      },
      {
        id: "banque-4", titre: "On m'a volé mon sac !", sousTitre: "went, had, saw, took",
        notions: [
          { texte: "Beaucoup de verbes très courants n'aiment pas -ed : ils changent de forme au passé. On les appelle les <b>verbes irréguliers</b> : go → <b>went</b>, have → <b>had</b>, see → <b>saw</b>, take → <b>took</b>, come → <b>came</b>. Pas de règle : on les apprend comme les paroles d'une chanson. Bonne nouvelle : la forme est la même pour tout le monde.", exemple: { en: "I went to the bank and I saw Émilie.", fr: "Je suis allé à la banque et j'ai vu Émilie." },
            exos: [
              trou("Yesterday I ___ to the police station. (go)", "Hier, je suis allé au commissariat.", "went"),
              qcm("Quel est le passé de « take » ?", ["took", "taked", "taken"]),
            ] },
          { texte: "Avec didn't, le verbe irrégulier retrouve sa forme normale : <b>I didn't see</b> (pas « I didn't saw »), <b>he didn't go</b>. Encore l'histoire du manteau : didn't porte le passé, donc le verbe n'en a plus besoin.", exemple: { en: "I didn't see the thief.", fr: "Je n'ai pas vu le voleur." },
            exos: [
              qcm("« Elle n'est pas venue » se dit :", ["She didn't come.", "She didn't came.", "She not came."], "Après didn't : forme normale."),
              ecrire("J'ai vu la police.", ["I saw the police"], "see → s…"),
            ] },
        ],
        mots: `went | suis allé (passé de go) | We went to London by train. | Nous sommes allés à Londres en train.
got | ai eu, ai reçu (passé de get) | I got your email. | J'ai reçu ton email.
had | avais, ai eu (passé de have) | I had a red bag. | J'avais un sac rouge.
saw | ai vu (passé de see) | I saw a man near the door. | J'ai vu un homme près de la porte.
took | ai pris (passé de take) | He took my phone. | Il a pris mon téléphone.
came | suis venu (passé de come) | The police came quickly. | La police est venue vite.
found | ai trouvé (passé de find) | I found your keys! | J'ai trouvé tes clés !
thought | ai pensé, croyais (passé de think) | I thought it was free. | Je croyais que c'était gratuit.
steal | voler, dérober | They steal phones on the bus. | Ils volent des téléphones dans le bus.
thief | voleur | The thief had a black hat. | Le voleur avait un chapeau noir.
police | police | Call the police! | Appelez la police !
block | bloquer | Please block my card. | Bloquez ma carte, s'il vous plaît.
report | signaler | I want to report a problem. | Je veux signaler un problème.
handbag | sac à main | My handbag was on the chair. | Mon sac à main était sur la chaise.
crowd | foule | There was a big crowd. | Il y avait une grande foule.
immediately | immédiatement | Call us immediately. | Appelez-nous immédiatement.
missing | qui a disparu, manquant | Two cards are missing. | Il manque deux cartes.
stranger | inconnu, inconnue | Don't give your PIN to a stranger. | Ne donne pas ton code à un inconnu.
unfortunately | malheureusement | Unfortunately, it's closed. | Malheureusement, c'est fermé.
luckily | heureusement | Luckily, I had some cash. | Heureusement, j'avais du liquide.`,
        dialogue: {
          titre: "Bloquez ma carte !", allure: 1.12, voix: { A: "emilie", B: "lucy" },
          lignes: lignes(`B | Hello? I need to block my card, please. Somebody took my handbag! | Allô ? Je dois bloquer ma carte, s'il vous plaît. Quelqu'un a pris mon sac à main !
A | Lucy? It's me, Émilie! Oh no, I'm so sorry. When did it happen? | Lucy ? C'est moi, Émilie ! Oh non, je suis désolée. C'est arrivé quand ?
B | An hour ago. I went to the market, and there was a big crowd. | Il y a une heure. Je suis allée au marché, et il y avait une grande foule.
A | Did you see the thief? | Tu as vu le voleur ?
B | No, I didn't see anything. I thought my bag was on my shoulder. | Non, je n'ai rien vu. Je croyais que mon sac était sur mon épaule.
A | OK, your card is blocked now. You should go to the police too. | D'accord, ta carte est bloquée. Tu devrais aussi aller à la police.
B | Wait… My husband is calling. He found my bag. It was in the car! | Attendez… Mon mari m'appelle. Il a trouvé mon sac. Il était dans la voiture !
A | That's good news! Your new card arrives on Friday. Now, breathe! | Bonne nouvelle ! Ta nouvelle carte arrive vendredi. Maintenant, respire !`),
          questions: [
            ["Où était le sac ?", ["Dans la voiture", "Au marché", "Au commissariat"]],
            ["Qu'est-ce qu'Émilie a fait ?", ["Elle a bloqué la carte", "Elle a appelé la police", "Elle a trouvé le sac"]],
          ],
        },
        redaction: {
          titre: "Signaler un vol", mots: 25,
          consigne: "Quelqu'un a volé ton téléphone ou ton sac (c'est inventé !). Raconte à la police : où tu étais, ce que tu as vu, ce que le voleur a pris. Au passé !",
          points: [
            ["Dis quand", "\\b(yesterday|last \\w+|ago|this (morning|afternoon|evening)|today|on \\w+day)\\b", "Yesterday afternoon,"],
            ["Dis où tu étais ou où tu es allé", "\\bi (was|went)\\b", "I went to the market."],
            ["Dis ce que le voleur a pris", "\\b(took|stole)\\b", "He took my phone."],
            ["Décris le voleur, ou dis que tu ne l'as pas vu", "\\b(he|she) (was|had|wore)\\b|\\b(saw|did not see)\\b", "I didn't see his face."],
          ],
          modele: "Yesterday afternoon, I went to the market. There was a big crowd. A man took my phone from my pocket. I saw him, but I didn't see his face. He had a black hat and a green jacket.",
          modeleFr: "Hier après-midi, je suis allé au marché. Il y avait une grande foule. Un homme a pris mon téléphone dans ma poche. Je l'ai vu, mais je n'ai pas vu son visage. Il avait un chapeau noir et une veste verte.",
        },
      },
      {
        id: "banque-5", titre: "Poser des questions", sousTitre: "Did you pay? When? Why?",
        notions: [
          { texte: "Pour poser une question au passé, on met <b>Did</b> devant, et le verbe reste simple : <b>Did you pay?</b> (Tu as payé ?), <b>Did he call?</b>. Did, c'est un petit drapeau qui dit : « attention, question au passé ! ». Réponses courtes : <b>Yes, I did.</b> / <b>No, I didn't.</b>", exemple: { en: "Did you see the date? No, I didn't.", fr: "Tu as vu la date ? Non." },
            exos: [
              ordre("Est-ce que tu as reçu ma lettre ?", "Did you receive my letter?", "received"),
              qcm("« Est-ce qu'elle est partie ? » se dit :", ["Did she leave?", "Did she left?", "Does she left?"], "Did + verbe simple."),
            ] },
          { texte: "Pour avoir un détail, mets le mot-question tout devant : <b>When did you…?</b> (quand), <b>Where did you…?</b> (où), <b>Why did you…?</b> (pourquoi). Et pour répondre à why, on utilise <b>because</b> (parce que).", exemple: { en: "Why did you call? Because I had a question.", fr: "Pourquoi as-tu appelé ? Parce que j'avais une question." },
            exos: [
              trou("___ did you pay? On Monday.", "Quand as-tu payé ? Lundi.", "when"),
              ecrire("Pourquoi as-tu appelé ?", ["Why did you call", "Why did you phone"], "Why did you…"),
            ] },
        ],
        mots: `did | (question au passé) | Did you sleep well? | Tu as bien dormi ?
when | quand | When did you arrive? | Quand es-tu arrivé ?
why | pourquoi | Why are you late? | Pourquoi es-tu en retard ?
who | qui | Who is this man? | Qui est cet homme ?
because | parce que | I'm tired because I worked late. | Je suis fatigué parce que j'ai travaillé tard.
remember | se souvenir de | I don't remember my PIN. | Je ne me souviens pas de mon code.
answer | répondre, réponse | Please answer this question. | Répondez à cette question, s'il vous plaît.
question | question | Can I ask a question? | Je peux poser une question ?
ask | demander | Ask your adviser. | Demandez à votre conseiller.
tell | dire (à quelqu'un), raconter | Tell me your name, please. | Dites-moi votre nom, s'il vous plaît.
say | dire | How do you say this in English? | Comment dit-on ça en anglais ?
true | vrai | Is it true? | C'est vrai ?
false | faux | The information was false. | L'information était fausse.
sure | sûr | Are you sure? | Tu es sûr ?
date | date | What's the date today? | On est le combien aujourd'hui ?
detail | détail | I need more details. | J'ai besoin de plus de détails.
statement | relevé (de compte) | Look at your bank statement. | Regardez votre relevé de compte.
payment | paiement | The payment was on Monday. | Le paiement était lundi.
recent | récent | Is this photo recent? | Cette photo est récente ?
refund | remboursement | I'd like a refund, please. | Je voudrais un remboursement, s'il vous plaît.`,
        dialogue: {
          titre: "Un paiement bizarre", allure: 1.12, voix: { A: "emilie", B: "tom" },
          lignes: lignes(`B | Hello, I've got a question about my statement. | Bonjour, j'ai une question sur mon relevé.
A | Of course, Tom. Sit down. What's the problem? | Bien sûr, Tom. Assieds-toi. C'est quoi, le problème ?
B | There's a payment of ninety pounds, and I don't remember it. | Il y a un paiement de quatre-vingt-dix livres, et je ne m'en souviens pas.
A | When was it? | C'était quand ?
B | On Saturday night. | Samedi soir.
A | Did you go out on Saturday? | Tu es sorti samedi ?
B | Yes, I went to a karaoke bar with Sam. | Oui, je suis allé dans un bar karaoké avec Sam.
A | And did you pay for everybody's drinks? | Et tu as payé les boissons de tout le monde ?
B | Oh. Yes. I think I did. And I sang… | Oh. Oui. Je crois bien. Et j'ai chanté…`),
          questions: [
            ["De combien est le paiement ?", ["90 livres", "19 livres", "900 livres"]],
            ["Finalement, qui a payé ?", ["Tom lui-même", "Sam", "Un voleur"]],
          ],
        },
        lecture: {
          titre: "Attention aux faux messages",
          en: "Did you receive a strange message from your bank? Be careful! A real bank never asks for your PIN or your password. Did the message say \"answer immediately\"? That is a bad sign. Don't press the link. Call your bank with the number on your card and ask: did you write to me? If the answer is no, tell the police.",
          fr: "Vous avez reçu un message étrange de votre banque ? Faites attention ! Une vraie banque ne demande jamais votre code ou votre mot de passe. Le message disait « répondez immédiatement » ? C'est mauvais signe. N'appuyez pas sur le lien. Appelez votre banque avec le numéro qui est sur votre carte et demandez : est-ce que vous m'avez écrit ? Si la réponse est non, prévenez la police.",
          questions: [
            ["Que ne demande jamais une vraie banque ?", ["Ton code", "Ton nom", "Ta date de naissance"]],
            ["Que faut-il faire ?", ["Appeler le numéro sur sa carte", "Répondre vite", "Toucher le lien"]],
          ],
        },
      },
      {
        id: "banque-6", titre: "Choisir la meilleure offre", sousTitre: "the cheapest, the best",
        notions: [
          { texte: "Pour dire « le plus… », on met <b>the</b> devant et <b>-est</b> à la fin des mots courts : <b>the cheapest</b> (le moins cher), <b>the oldest</b> (le plus vieux). Avec les mots longs : <b>the most</b> : <b>the most expensive</b>. Comme un podium : big, bigger, the biggest !", exemple: { en: "This is the cheapest card.", fr: "C'est la carte la moins chère." },
            exos: [
              trou("It's the ___ bank in town. (old)", "C'est la plus vieille banque de la ville.", "oldest"),
              qcm("« Le plus cher » se dit :", ["the most expensive", "the expensivest", "the more expensive"], "Mot long : the most."),
            ] },
          { texte: "Les deux rebelles reviennent : good → better → <b>the best</b> (le meilleur), bad → worse → <b>the worst</b> (le pire). Et pour dire « aussi… que » : <b>as… as</b> : <b>as cheap as</b>. Avec not, c'est « pas aussi… que » : <b>It isn't as good as my old card</b>.", exemple: { en: "Online banks are as safe as this bank.", fr: "Les banques en ligne sont aussi sûres que cette banque." },
            exos: [
              ecrire("la meilleure option", ["the best option"], "good → better → the…"),
              ordre("Ma carte est aussi simple que ta carte.", "My card is as simple as your card.", "than"),
            ] },
        ],
        mots: `the best | le meilleur, le mieux | It's the best bank in town. | C'est la meilleure banque de la ville.
the most | le plus | This is the most expensive card. | C'est la carte la plus chère.
the worst | le pire | It was the worst day of the year. | C'était le pire jour de l'année.
compare | comparer | Compare the prices first. | Comparez d'abord les prix.
difference | différence | What's the difference? | Quelle est la différence ?
similar | semblable, similaire | The two cards are similar. | Les deux cartes sont semblables.
different | différent | Every bank is different. | Chaque banque est différente.
useful | utile | This app is very useful. | Cette appli est très utile.
simple | simple | The form is short and simple. | Le formulaire est court et simple.
complicated | compliqué | This contract is too complicated. | Ce contrat est trop compliqué.
safe | sûr, en sécurité | Your money is safe here. | Votre argent est en sécurité ici.
percent | pour cent | It's twenty percent cheaper. | C'est vingt pour cent moins cher.
advantage | avantage | The big advantage is the price. | Le grand avantage, c'est le prix.
condition | condition | Read the conditions first. | Lisez d'abord les conditions.
option | option, choix | You've got three options. | Vous avez trois options.
popular | populaire, apprécié | It's our most popular account. | C'est notre compte le plus apprécié.
reasonable | raisonnable | The price is reasonable. | Le prix est raisonnable.
decide | décider | You can decide tomorrow. | Vous pouvez décider demain.
both | les deux | I like both cards. | J'aime les deux cartes.
limit | limite, plafond | What's the limit on this card? | Quel est le plafond de cette carte ?`,
        dialogue: {
          titre: "Bleue, verte ou dorée ?", allure: 1.12, voix: { A: "emilie", B: "priya" },
          lignes: lignes(`B | I need a new card. What's the difference between these three? | J'ai besoin d'une nouvelle carte. Quelle est la différence entre ces trois-là ?
A | The blue card is the cheapest. It's free. | La carte bleue est la moins chère. Elle est gratuite.
B | And the green one? | Et la verte ?
A | It's two pounds a month, but it's better for travel. It works in every country. | Elle est à deux livres par mois, mais elle est mieux pour voyager. Elle marche dans tous les pays.
B | Is the gold card the best? | La dorée est la meilleure ?
A | It's the most expensive! But it isn't as useful as the green card. | C'est la plus chère ! Mais elle n'est pas aussi utile que la verte.
B | So why do people choose it? | Alors pourquoi les gens la choisissent ?
A | Honestly? Because it's gold. | Honnêtement ? Parce qu'elle est dorée.
B | Ha! The green one, please. | Ha ! La verte, s'il vous plaît.`),
          questions: [
            ["Quelle carte est gratuite ?", ["La bleue", "La verte", "La dorée"]],
            ["Quelle carte Priya choisit-elle ?", ["La verte", "La bleue", "La dorée"]],
          ],
        },
        redaction: {
          titre: "Aide un ami à choisir", mots: 22,
          consigne: "Ton ami Jack cherche un téléphone (ou un vélo, une banque…). Compare deux modèles et donne ton avis : lequel est moins cher, lequel est le meilleur, et pourquoi.",
          points: [
            ["Compare avec -er than ou more… than", "\\b(\\w+er|more \\w+|less \\w+|worse) than\\b|\\bas \\w+ as\\b", "The red bike is cheaper than the blue bike."],
            ["Utilise un « le plus… » (the best, the cheapest…)", "\\bthe (best|worst|\\w+est|most \\w+)\\b", "The blue bike is the best."],
            ["Explique pourquoi, avec because", "\\bbecause\\b", "I like it because it is faster."],
            ["Donne un conseil à Jack", "\\b(you should|should|choose|buy|take|i think)\\b", "You should buy the blue one."],
          ],
          modele: "Hi Jack, the red bike is cheaper than the blue bike, but the blue one is more comfortable. I think the blue bike is the best because it is new and fast. You should buy it!",
          modeleFr: "Salut Jack, le vélo rouge est moins cher que le vélo bleu, mais le bleu est plus confortable. Je pense que le vélo bleu est le meilleur parce qu'il est neuf et rapide. Tu devrais l'acheter !",
        },
      },
    ],
    mission: {
      titre: "Mission : ouvrir ton compte", lieu: "La Banque de Maplewood", role: "ta conseillère",
      lignes: [
        dit("Good afternoon, and welcome! In Rosebury, I made your coffee. Now I work at the bank! How can I help you?", "Bonjour et bienvenue ! À Rosebury, je te préparais ton café. Maintenant, je travaille à la banque ! Qu'est-ce que je peux faire pour toi ?"),
        choix(["Good afternoon. I'd like to open an account, please.", "Lovely! Did you bring your ID?", "Super ! Tu as apporté ta pièce d'identité ?"],
          ["!I want open account.", "Hmm, one moment…", "Entre deux verbes, il faut to : I want to open an account. Et I'd like to… est plus poli."],
          ["!Open me an account.", "Good afternoon to you too!", "C'est un ordre, donc un peu sec. Essaie : I'd like to open an account, please."]),
        choix(["Yes, I did. Here's my passport.", "Thank you. Oh, nice photo! And do you have proof of your address?", "Merci. Oh, jolie photo ! Et tu as un justificatif de domicile ?"],
          ["!Yes, I brought… I bringed it.", "Ha, irregular verbs!", "Réponse courte et sûre : Yes, I did. Here's my passport."]),
        choix(["Yes, I've got my flat contract.", "Perfect. Oh, you live opposite Kristen! What do you do? Do you have a job?", "Parfait. Oh, tu habites en face de chez Kristen ! Tu fais quoi dans la vie ? Tu as un travail ?"],
          ["Sorry, I forgot it. Can I send it by email?", "Yes, that's fine. What do you do? Do you have a job?", "Oui, pas de problème. Tu fais quoi dans la vie ? Tu as un travail ?"]),
        libre("Dis ce que tu fais (métier ou études)", "\\b(i am|i work|i study|i have|my job)\\b", "I'm a waiter.", "Great! And why did you choose our bank? For my coffee?", "Super ! Et pourquoi tu as choisi notre banque ? Pour mon café ?"),
        libre("Réponds avec « because »", "\\bbecause\\b|\\bit is\\b", "Because it's near my flat.", "That's a good reason! So, the blue card is free, and the green card is two pounds a month.", "C'est une bonne raison ! Alors, la carte bleue est gratuite, et la verte coûte deux livres par mois."),
        choix(["What's the difference between the two?", "The green card is better for travel. There are no fees in foreign countries.", "La verte est mieux pour voyager. Il n'y a pas de frais à l'étranger."],
          ["The blue one, please. It's the cheapest!", "A good choice. It's also our most popular card.", "Bon choix. C'est aussi notre carte la plus demandée."],
          ["!The blue one is more cheap than.", "Cheaper, yes!", "Cheap est un mot court : cheaper, et the cheapest pour « la moins chère »."]),
        dit("Now, please fill in this form and sign here. One sugar or two? Oh, sorry, wrong job!", "Maintenant, remplis ce formulaire et signe ici, s'il te plaît. Un sucre ou deux ? Oh, pardon, je me trompe de métier !"),
        libre("Pose une question sur la carte (quand arrive-t-elle ? combien puis-je retirer ?)", "\\b(when|how much|how many|how long|what|where|can i|do i|does|is there)\\b", "When does my card arrive?", "In five days, at your home. And you can use the app today!", "Dans cinq jours, chez toi. Et tu peux utiliser l'appli dès aujourd'hui !"),
        choix(["Great, thank you for your help!", "My pleasure. And remember: never tell anyone your PIN! Not even me!", "Avec plaisir. Et souviens-toi : ne dis jamais ton code à personne ! Même pas à moi !"],
          ["!Great! My PIN is 1234.", "No, no, no! Don't tell me!", "Ton code est secret, même pour ta banque. Dis simplement : Thank you for your help!"]),
      ],
    },
  });
})();
