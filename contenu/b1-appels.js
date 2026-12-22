// Vague 4, Harbourton (B1), quartier 2 : le centre d'appels, où Émilie répond à tout le monde.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_B1 ||= []).push({
    id: "appels", nom: "Appels et mails pro", situation: "Téléphoner, écrire un mail clair", niveau: "B1",
    guide: "emilie", dessin: "appels", couleur: "#3d7be0",
    bonjour: ["Customer service, Émilie speaking!", "J'ai troqué ma machine à café contre un casque. Le téléphone en anglais, ça fait peur à tout le monde : on ne voit pas le visage. Mais il y a des phrases toutes prêtes, et je te les donne."],
    lecons: [
      lecon("appels-1", "Décrocher", "Who's calling, please?", {
        n: [
          note("Au téléphone, on ne dit pas « I am Alex » mais <b>This is Alex</b> ou <b>Alex speaking</b> (Alex à l'appareil). Et pour demander qui appelle : <b>Who's calling, please?</b> Surtout pas « Who are you? », qui sonne comme un interrogatoire !", "Hello, this is Alex from Harbour Tech.", "Bonjour, c'est Alex, de Harbour Tech.",
            q("Tu demandes qui est au bout du fil :", "Who's calling, please? | Who are you? | Who is it that?", "Le plus poli : Who's calling, please?"),
            t("Hello, ___ is Émilie from customer service.", "Bonjour, c'est Émilie du service clients.", "this")),
          note("Pour demander poliment, monte l'escalier de la politesse : <b>Can you…?</b> (tu peux), <b>Could you…?</b> (pourriez-vous), <b>Would you mind…?</b> (ça vous dérangerait de…). Après <b>would you mind</b>, le verbe prend <b>-ing</b> : Would you mind <b>waiting</b>? Et pour accepter, on répond… <b>No, not at all!</b> (non, ça ne me dérange pas).", "Would you mind repeating that, please?", "Ça vous dérangerait de répéter, s'il vous plaît ?",
            t("Would you mind ___ a moment? (wait)", "Ça vous dérangerait de patienter un instant ?", "waiting"),
            q("— Would you mind helping me? — Tu veux bien aider :", "Not at all! | Yes, I would. | Yes, I mind.", "Mind = être dérangé. « Pas du tout » veut dire que tu acceptes.")),
        ],
        mots: `customer service | service clients | Customer service is always busy. | Le service clients est toujours débordé.
speaking | à l'appareil | Good morning, Émilie speaking. | Bonjour, Émilie à l'appareil.
hold on | patienter, ne pas quitter | Hold on, I'm looking for a pen. | Ne quitte pas, je cherche un stylo.
hang up | raccrocher | Don't hang up, please! | Ne raccrochez pas, s'il vous plaît !
put through | passer (quelqu'un au téléphone) | We put through fifty calls a day. | On transfère cinquante appels par jour.
extension number | numéro de poste | Her extension number is 204. | Son numéro de poste est le 204.
engaged | occupé (ligne) | The line is engaged. | La ligne est occupée.
landline | téléphone fixe | Nobody uses a landline now. | Plus personne n'utilise de téléphone fixe.
dial | composer (un numéro) | Dial zero for reception. | Composez le zéro pour la réception.
wrong number | mauvais numéro | Sorry, wrong number! | Désolé, vous vous êtes trompé de numéro !
bad line | mauvaise ligne | It's a bad line, can you hear me? | La ligne est mauvaise, vous m'entendez ?
signal | réseau, signal (téléphone) | There's no signal in the lift. | Il n'y a pas de réseau dans l'ascenseur.
speak up | parler plus fort | Could you speak up, please? | Pourriez-vous parler plus fort, s'il vous plaît ?
catch your name | saisir votre nom | Sorry, I didn't catch your name. | Désolé, je n'ai pas saisi votre nom.
would you mind | ça vous dérangerait de | Would you mind closing the door? | Ça vous dérangerait de fermer la porte ?
not at all | pas du tout | Not at all, take your time. | Pas du tout, prenez votre temps.
bear with me | un petit instant, patientez | Bear with me, my computer is slow. | Un petit instant, mon ordinateur est lent.
transfer a call | transférer un appel | I don't know how to transfer a call. | Je ne sais pas transférer un appel.
ring back | rappeler | Can I ring back after lunch? | Je peux rappeler après le déjeuner ?
regarding | concernant, au sujet de | I'm calling regarding my bill. | J'appelle au sujet de ma facture.
headset | casque-micro | My headset is too tight. | Mon casque-micro est trop serré.
office hours | heures de bureau | Call us during office hours. | Appelez-nous pendant les heures de bureau.`,
        d: dial("La ligne est mauvaise", 1.2, "A=emilie,B=marcus", `
A | Customer service, Émilie speaking. How can I help? | Service clients, Émilie à l'appareil. Que puis-je faire pour vous ?
B | Hello, I'm calling regarding my order. It's Marcus Webb. | Bonjour, j'appelle au sujet de ma commande. C'est Marcus Webb.
A | I'm sorry, it's a bad line. I didn't catch your name. | Je suis désolée, la ligne est mauvaise. Je n'ai pas saisi votre nom.
B | Webb. W, E, double B. | Webb. W, E, deux B.
A | Would you mind speaking up a little? | Ça vous dérangerait de parler un peu plus fort ?
B | I can't. I'm in a library. | Je ne peux pas. Je suis dans une bibliothèque.
A | Oh! Then shall I ring back later? | Oh ! Alors je vous rappelle plus tard ?
B | Yes, please. Everybody's looking at me. | Oui, s'il vous plaît. Tout le monde me regarde.`,
          `Pourquoi Marcus ne parle-t-il pas plus fort ? | Il est dans une bibliothèque | Il est malade | Il est dans le train
Que va faire Émilie ? | Rappeler plus tard | Transférer l'appel | Raccrocher et attendre`),
        l: lect("La règle des trois sonneries", "In our team, we answer the phone before the third ring. Smile before you pick up: people can hear it, really. Say your name slowly. If you need to look for something, never leave a silence. Say 'bear with me' or 'I'm just checking'. If you have to put someone through, tell them who they're going to speak to. And if the customer is angry, let them finish. Most people only want someone to listen. The other ones want a refund.", "Dans notre équipe, on répond avant la troisième sonnerie. Souriez avant de décrocher : les gens l'entendent, vraiment. Dites votre nom lentement. Si vous devez chercher quelque chose, ne laissez jamais de silence. Dites « un petit instant » ou « je vérifie ». Si vous devez passer quelqu'un, dites au client à qui il va parler. Et si le client est en colère, laissez-le finir. La plupart des gens veulent seulement qu'on les écoute. Les autres veulent un remboursement.",
          `Que faut-il faire avant de décrocher ? | Sourire | Noter l'heure | Boire un café
Que faire avec un client en colère ? | Le laisser finir | Lui passer le chef | Raccrocher poliment`),
      }),
      lecon("appels-2", "Prendre un message", "He said he was busy", {
        n: [
          note("Pour répéter ce que quelqu'un a dit, en anglais on recule d'un pas dans le temps : « I <b>am</b> busy » → He said he <b>was</b> busy. « I <b>want</b> a refund » → She said she <b>wanted</b> a refund. C'est comme en français : « je suis occupé » → il a dit qu'il <b>était</b> occupé. Le « that » est facultatif.", "She said she wanted to speak to you.", "Elle a dit qu'elle voulait te parler.",
            t("« I'm late. » → He said he ___ late.", "Il a dit qu'il était en retard.", "was"),
            q("« I need help. » → She said…", "she needed help | she needs helped | I needed help", "I devient she, et need recule au passé.")),
          note("<b>Say</b> ou <b>tell</b> ? Avec <b>tell</b>, il faut dire à qui : <b>He told me</b>, he told Méghane. Avec <b>say</b>, pas de personne juste après : <b>He said</b> (that)… « He said me » est une faute très française !", "He told me he was at the airport.", "Il m'a dit qu'il était à l'aéroport.",
            q("Complète : She ___ me she was ill.", "told | said | spoke", "Il y a « me » juste derrière : told."),
            o("Il a dit que c'était urgent.", "He said it was urgent.", "told")),
        ],
        mots: `leave a message | laisser un message | Would you like to leave a message? | Voulez-vous laisser un message ?
take a message | prendre un message | Can I take a message? | Je peux prendre un message ?
pass on | transmettre | Please pass on the news. | Fais passer la nouvelle, s'il te plaît.
voicemail | messagerie vocale | I got your voicemail. | J'ai eu ton message vocal.
beep | bip | Speak after the beep. | Parlez après le bip.
missed call | appel manqué | I've got one missed call. | J'ai un appel manqué.
get back to | recontacter, revenir vers | I'll get back to you tomorrow. | Je reviendrai vers vous demain.
get hold of | réussir à joindre | I can't get hold of him. | Je n'arrive pas à le joindre.
unavailable | indisponible | Mr Hill is unavailable today. | M. Hill est indisponible aujourd'hui.
on the other line | sur l'autre ligne | She's on the other line. | Elle est sur l'autre ligne.
write down | noter par écrit | Let me write down your number. | Laissez-moi noter votre numéro.
note down | prendre en note | I'll note down the reference. | Je prends la référence en note.
read back | relire à voix haute | I'll read back the address. | Je relis l'adresse à voix haute.
mention | mentionner, parler de | Did he mention the price? | Il a parlé du prix ?
reference | référence | What's your reference, please? | Quelle est votre référence, s'il vous plaît ?
regards | salutations | Give him my regards. | Transmettez-lui mes salutations.
convenient | pratique, qui convient | Is ten o'clock convenient for you? | Dix heures, ça vous convient ?
in person | en personne | I'd rather talk in person. | Je préfère parler en personne.
private | privé, personnel | It's a private matter. | C'est une affaire personnelle.
discuss | parler de, discuter de | Let's discuss it tomorrow. | Parlons-en demain.
on behalf of | de la part de, au nom de | I'm calling on behalf of my father. | J'appelle de la part de mon père.
anything else | autre chose | Is there anything else? | Il y a autre chose ?`,
        d: dial("Un message pour Méghane", 1.2, "A=emilie,B=meghane", `
A | Méghane, someone called for you while you were out. | Méghane, quelqu'un a appelé pour toi pendant ton absence.
B | Who? | Qui ?
A | He said he was your brother. | Il a dit qu'il était ton frère.
B | I haven't got a brother. | Je n'ai pas de frère.
A | He told me it was urgent, and that he needed your bank details. | Il m'a dit que c'était urgent et qu'il avait besoin de tes coordonnées bancaires.
B | You didn't give them to him, did you? | Tu ne les lui as pas données, si ?
A | Of course not! I said I was your sister, and I asked for his. | Bien sûr que non ! J'ai dit que j'étais ta sœur, et je lui ai demandé les siennes.
B | And? | Et ?
A | He hung up. So rude! | Il a raccroché. Quel malpoli !`,
          `Qui a appelé ? | Un escroc | Le frère de Méghane | La banque
Comment Émilie s'en est-elle débarrassée ? | Elle a demandé ses coordonnées à lui | Elle a appelé la police | Elle a raccroché tout de suite`),
        r: redac("Le mot sur le bureau", 30, "Mrs Bell a appelé pour ton collègue Callum. Son ordinateur est cassé, elle est pressée, et elle veut qu'il rappelle avant cinq heures. Écris-lui le message : dis qui a appelé, rapporte ce qu'elle a dit (she said…), et dis quoi faire.", [
          ["Dis qui a appelé", "\\bmrs bell (has )?(called|phoned|rang)\\b|\\bcall from mrs bell\\b", "Mrs Bell called."],
          ["Rapporte ce qu'elle a dit avec said ou told", "\\b(said|told (me|you))\\b", "She said her computer was broken."],
          ["Mets le verbe rapporté au passé", "\\b(said|told me)( that)? (\\w+ ){1,3}(was|were|had|needed|wanted|did|could|would)\\b", "She said she was in a hurry."],
          ["Dis à Callum quoi faire, et avant quand", "\\b(call|ring|phone|get back)\\b.*\\b(before|by|until) (five|5)", "Please call her back before five."],
        ], "Hi Callum, Mrs Bell called at two o'clock. She said her computer was broken, and she told me she was in a hurry. She sounded nice, but worried. Can you call her back before five, please? Her number is on my desk. Thanks!", "Salut Callum, Mme Bell a appelé à deux heures. Elle a dit que son ordinateur était cassé, et elle m'a dit qu'elle était pressée. Elle avait l'air gentille, mais inquiète. Tu peux la rappeler avant cinq heures, s'il te plaît ? Son numéro est sur mon bureau. Merci !"),
      }),
      lecon("appels-3", "Épeler sans paniquer", "at, dot, underscore", {
        n: [
          note("Une adresse mail se lit avec des mots précis : <b>@</b> = at, <b>.</b> = dot, <b>-</b> = hyphen (ou dash), <b>_</b> = underscore, <b>/</b> = slash. Exemple : alex_21@mail.com = alex, underscore, twenty-one, <b>at</b> mail <b>dot</b> com. Et pour épeler : <b>B for Bravo</b>, <b>P for Papa</b>, comme les pilotes.", "It's P for Papa, not B for Bravo.", "C'est P comme papa, pas B comme bravo.",
            q("Comment lit-on « lee@port.uk » ?", "lee at port dot uk | lee arobase port point uk | lee in port full stop uk", "@ = at, . = dot."),
            e("tiret bas (dans une adresse mail)", "underscore", "under…")),
          note("Pour demander à quelqu'un de faire quelque chose : <b>ask</b> + la personne + <b>to</b> + verbe : She <b>asked me to call</b>. Pareil avec <b>tell</b> (dire de) et <b>want</b> : I <b>want you to check</b>. Pas de « que » comme en français (« je veux <i>que tu</i> vérifies ») !", "He asked me to spell my name.", "Il m'a demandé d'épeler mon nom.",
            q("« Je veux que tu m'appelles » se dit :", "I want you to call me. | I want that you call me. | I want you call me.", "Want + personne + to + verbe."),
            o("Elle m'a demandé d'attendre.", "She asked me to wait.", "that")),
        ],
        mots: `dot | point (dans une adresse) | It's mail dot com. | C'est mail point com.
underscore | tiret bas | There's an underscore after my name. | Il y a un tiret bas après mon nom.
hyphen | trait d'union, tiret | My name has a hyphen. | Mon nom a un trait d'union.
slash | barre oblique | Type a slash, then "help". | Tape une barre oblique, puis « help ».
capital letter | majuscule | It starts with a capital letter. | Ça commence par une majuscule.
lower case | minuscules | It's all in lower case. | Tout est en minuscules.
character | caractère | There's one character too many. | Il y a un caractère de trop.
digit | chiffre | The last digit is a seven. | Le dernier chiffre est un sept.
double | double, deux fois | It's double L, E. | C'est deux L, E.
silent | muet, silencieux | The K is silent in "knee". | Le K est muet dans « knee ».
pronounce | prononcer | How do you pronounce this word? | Comment prononce-t-on ce mot ?
mix up | confondre | I always mix up B and V. | Je confonds toujours B et V.
sound like | ressembler à (à l'oreille) | Fifteen and fifty sound like twins. | Quinze et cinquante se ressemblent à l'oreille.
typo | faute de frappe | There's a typo in the address. | Il y a une faute de frappe dans l'adresse.
username taken | identifiant déjà pris | It says "username taken". | Ça dit « identifiant déjà pris ».
attachment | pièce jointe | You forgot the attachment. | Tu as oublié la pièce jointe.
attach | joindre | I attach the bill to this email. | Je joins la facture à ce mail.
inbox | boîte de réception | My inbox is full. | Ma boîte de réception est pleine.
spam | courrier indésirable | Check your spam folder. | Regarde dans tes indésirables.
forward | transférer (un mail) | Can you forward me the email? | Tu peux me transférer le mail ?
subject line | objet (d'un mail) | Write a short subject line. | Écris un objet court.
go ahead | allez-y | Go ahead, I'm listening. | Allez-y, je vous écoute.`,
        d: dial("Une adresse compliquée", 1.2, "A=emilie,B=callum", `
A | Can I take your email address, please? | Je peux prendre votre adresse mail, s'il vous plaît ?
B | Sure. It's big underscore boy, at mail dot com. | Bien sûr. C'est big tiret bas boy, arobase mail point com.
A | Is that B for Bravo? | C'est B comme bravo ?
B | Yes. Two Bs. And boy with a Y. | Oui. Deux B. Et boy avec un Y.
A | All in lower case? | Tout en minuscules ?
B | Yes. I made it when I was fourteen. | Oui. Je l'ai créée quand j'avais quatorze ans.
A | It's… very nice. Let me read it back to you. | Elle est… très jolie. Je vous la relis.
B | Please don't. My boss is behind me. | Non, pitié. Mon chef est derrière moi.`,
          `Pourquoi Callum ne veut-il pas que son adresse soit relue ? | Elle est ridicule et son chef est là | Elle est fausse | Il est pressé
Quand l'a-t-il créée ? | À quatorze ans | La semaine dernière | En arrivant au bureau`),
        l: lect("Le mot de passe parfait", "Your password needs at least twelve characters. It must have a capital letter, a digit and a strange symbol. You can't use your name, your dog's name or the word 'password'. You can't use the last ten passwords, and you must change it every month. Last week, our boss asked us to be more careful. He told us that a stranger could guess our passwords in one minute. He was right. His own password was on a yellow sticky note, on his screen, next to a photo of his horse.", "Votre mot de passe doit avoir au moins douze caractères. Il doit contenir une majuscule, un chiffre et un symbole bizarre. Vous ne pouvez pas utiliser votre nom, le nom de votre chien ou le mot « password ». Vous ne pouvez pas utiliser les dix derniers mots de passe, et vous devez le changer tous les mois. La semaine dernière, notre patron nous a demandé de faire plus attention. Il nous a dit qu'un inconnu pouvait deviner nos mots de passe en une minute. Il avait raison. Son propre mot de passe était sur un petit papier jaune, sur son écran, à côté d'une photo de son cheval.",
          `Où était le mot de passe du patron ? | Sur un papier collé à l'écran | Dans un tiroir | Sur son téléphone
Que faut-il faire tous les mois ? | Changer de mot de passe | Changer de clavier | Appeler le patron`),
      }),
      lecon("appels-4", "Un mail clair", "Dear Mr…, Kind regards", {
        n: [
          note("Un mail pro anglais a quatre étages : bonjour, pourquoi j'écris, ce que je demande, au revoir. Tu connais la personne : <b>Dear Mrs Bell,</b> … <b>Kind regards</b>. Tu ne la connais pas : <b>Dear Sir or Madam,</b> … <b>Yours faithfully</b>. Un collègue : <b>Hi Sam,</b> … <b>Thanks</b>. Et on commence souvent par <b>I'm writing to…</b> (je vous écris pour…).", "I'm writing to ask for some information.", "Je vous écris pour demander des informations.",
            t("I'm ___ to confirm our meeting.", "Je vous écris pour confirmer notre réunion.", "writing"),
            q("Tu écris à une cliente que tu connais. Tu finis par :", "Kind regards, | Kisses, | Goodbye forever,", "Kind regards = cordialement.")),
          note("Le secret des mails polis : <b>I was wondering if you could…</b> (je me demandais si vous pourriez…) et <b>I would be grateful if…</b> (je vous serais reconnaissant si…). C'est long, mais ça ouvre toutes les portes. Entre collègues, <b>Could you…?</b> suffit largement.", "I was wondering if you could help me.", "Je me demandais si vous pourriez m'aider.",
            o("Je me demandais si vous pourriez m'appeler.", "I was wondering if you could call me.", "that"),
            q("Le plus formel, c'est :", "I would be grateful if you could reply. | Reply quickly! | Can you answer me?", "Grateful = reconnaissant.")),
        ],
        mots: `sir | monsieur | Can I help you, sir? | Je peux vous aider, monsieur ?
madam | madame | Good evening, madam. | Bonsoir, madame.
kind regards | cordialement | Kind regards, Émilie Rose. | Cordialement, Émilie Rose.
faithfully | (Yours faithfully) veuillez agréer | Yours faithfully, J. Hill. | Veuillez agréer mes salutations distinguées, J. Hill.
further | supplémentaire, plus loin | For further information, call us. | Pour plus d'informations, appelez-nous.
enquiry | demande de renseignements | Thank you for your enquiry. | Merci pour votre demande.
request | demande, demander | We've received your request. | Nous avons reçu votre demande.
wonder | se demander | I wonder why he left. | Je me demande pourquoi il est parti.
grateful | reconnaissant | I'm very grateful for your help. | Je suis très reconnaissant de votre aide.
hesitate | hésiter | Don't hesitate to call me. | N'hésitez pas à m'appeler.
inform | informer | Please inform your customers. | Merci d'informer vos clients.
provide | fournir | Can you provide a photo? | Pouvez-vous fournir une photo ?
require | exiger, nécessiter | The rules require a signature. | Le règlement exige une signature.
delay in | retard à | Sorry for the delay in replying. | Désolé d'avoir tardé à répondre.
inconvenience | désagrément | We're sorry for the inconvenience. | Nous sommes désolés pour le désagrément.
as requested | comme demandé | Here's the report, as requested. | Voici le rapport, comme demandé.
paragraph | paragraphe | One idea, one paragraph. | Une idée, un paragraphe.
sentence | phrase | This sentence is too long. | Cette phrase est trop longue.
formal | formel | This letter is too formal. | Cette lettre est trop formelle.
informal | informel | "Hi" is informal. | « Hi », c'est informel.
tone | ton | I don't like his tone. | Je n'aime pas son ton.
cc | mettre en copie | Please cc me on the email. | Mets-moi en copie du mail, s'il te plaît.`,
        d: dial("Un ton un peu sec", 1.2, "A=emilie,B=sam", `
A | Sam, did you really write "Send me the money now"? | Sam, tu as vraiment écrit « Envoyez-moi l'argent maintenant » ?
B | It's clear, isn't it? | C'est clair, non ?
A | It's very clear. It sounds like a kidnapping. | C'est très clair. On dirait un enlèvement.
B | OK. What should I say? | D'accord. Je devrais dire quoi ?
A | "I was wondering if you could pay the bill by Friday." | « Je me demandais si vous pourriez payer la facture d'ici vendredi. »
B | That's so long! | C'est tellement long !
A | And "Kind regards" at the end. | Et « Cordialement » à la fin.
B | He owes us six thousand pounds, Émilie. | Il nous doit six mille livres, Émilie.
A | Then write "Very kind regards". | Alors écris « Très cordialement ».`,
          `Que reproche Émilie au mail de Sam ? | Son ton est trop dur | Il est trop long | Il y a des fautes
Que veut obtenir Sam ? | Le paiement d'une facture | Un rendez-vous | Une réduction`),
        r: redac("Un mail à une cliente", 40, "Écris à une cliente, Mrs Bell : dis pourquoi tu écris, dis que son ordinateur est réparé, demande-lui poliment de venir le chercher, propose un jour, et termine par une formule correcte.", [
          ["Commence par Dear Mrs Bell", "^(dear|good morning|good afternoon|hello) mrs bell\\b", "Dear Mrs Bell,"],
          ["Dis pourquoi tu écris", "\\b(i am writing to|i am pleased to|i would like to|to inform you|to let you know|regarding)\\b", "I'm writing to let you know that…"],
          ["Dis que l'ordinateur est réparé", "\\b(fixed|repaired|ready|works? (again|now|perfectly))\\b", "your laptop is ready."],
          ["Demande poliment de venir", "\\b(could you|i was wondering if|would you mind|i would be grateful|would you like)\\b", "Could you please collect it?"],
          ["Termine par une formule", "\\b(kind regards|best regards|yours (sincerely|faithfully)|best wishes|regards)\\b", "Kind regards,"],
        ], "Dear Mrs Bell, I'm writing to let you know that your laptop is ready. We have changed the screen and backed up your photos. I was wondering if you could collect it on Thursday or Friday. We are open from nine to six. Please don't hesitate to call me if you have any questions. Kind regards, Alex", "Chère Mme Bell, je vous écris pour vous informer que votre ordinateur portable est prêt. Nous avons changé l'écran et sauvegardé vos photos. Je me demandais si vous pourriez venir le chercher jeudi ou vendredi. Nous sommes ouverts de neuf heures à dix-huit heures. N'hésitez pas à m'appeler si vous avez des questions. Cordialement, Alex"),
      }),
      lecon("appels-5", "Le client mécontent", "I do apologise", {
        n: [
          note("Pour calmer quelqu'un, trois marches : 1) <b>s'excuser</b> : I'm so sorry about that. 2) <b>comprendre</b> : I understand how you feel. 3) <b>agir</b> : I'll sort it out right away. Et pour insister sur un verbe, on glisse <b>do</b> devant : <b>I do apologise</b> (je m'excuse vraiment), <b>I do understand</b>.", "I do understand, and I'm going to help.", "Je comprends tout à fait, et je vais vous aider.",
            q("Pour insister : « Je comprends vraiment. »", "I do understand. | I am understand. | I really am understand.", "Do + verbe = on insiste."),
            t("I ___ apologise for the delay.", "Je m'excuse vraiment pour le retard.", "do")),
          note("Au milieu d'une conversation, tu décides sur le moment : c'est <b>will</b>. <b>I'll check</b>, <b>I'll call you back</b>. Le téléphone sonne, tu dis « je réponds ! » : I'll get it! Si c'était déjà prévu, c'est going to. Will = la décision naît maintenant.", "Don't worry, I'll send a new one today.", "Ne vous inquiétez pas, j'en envoie un nouveau aujourd'hui.",
            q("Le téléphone sonne. Tu te lèves :", "I'll get it! | I'm going to get it since yesterday. | I get it!", "Décision sur le moment : will."),
            e("Je vous rappellerai demain.", "I'll call you back tomorrow | I will call you back tomorrow | I'll ring you back tomorrow | tomorrow I'll call you back", "I'll…")),
        ],
        mots: `furious | furieux | The customer was furious. | Le client était furieux.
annoyed | agacé | She sounds a bit annoyed. | Elle a l'air un peu agacée.
unacceptable | inacceptable | Four hours is unacceptable. | Quatre heures, c'est inacceptable.
apology | excuses | I'd like an apology. | J'aimerais des excuses.
calm down | se calmer | Take a minute to calm down. | Prends une minute pour te calmer.
blame | accuser, en vouloir à | Don't blame me, I'm new here. | Ne m'accuse pas, je suis nouveau ici.
misunderstanding | malentendu | I'm sure it's a misunderstanding. | Je suis sûr que c'est un malentendu.
deserve | mériter | You deserve a better service. | Vous méritez un meilleur service.
discount | réduction | We can offer you a discount. | On peut vous offrir une réduction.
voucher | bon d'achat | They gave me a voucher. | Ils m'ont donné un bon d'achat.
free of charge | gratuit, sans frais | The repair is free of charge. | La réparation est gratuite.
charge twice | faire payer deux fois | They can't charge twice for this. | Ils ne peuvent pas faire payer ça deux fois.
faulty | défectueux | The cable was faulty. | Le câble était défectueux.
as promised | comme promis | Here's your cake, as promised. | Voici ton gâteau, comme promis.
let down | laisser tomber, décevoir | Never let down a friend. | Ne laisse jamais tomber un ami.
in fact | en fait, en réalité | In fact, I called twice. | En fait, j'ai appelé deux fois.
at least | au moins | You could at least say sorry. | Tu pourrais au moins dire pardon.
whatever | peu importe, n'importe quoi | Whatever happens, stay polite. | Quoi qu'il arrive, reste poli.
tell off | gronder, engueuler | My boss will tell off the driver. | Mon chef va engueuler le chauffeur.
swear | jurer, dire des gros mots | Please don't swear at me. | Ne m'insultez pas, s'il vous plaît.
patience | patience | Thank you for your patience. | Merci pour votre patience.
satisfied | satisfait | Are you satisfied with the answer? | Vous êtes satisfait de la réponse ?`,
        d: dial("Le troisième frigo", 1.25, "A=nadia,B=emilie", `
A | This is the third time I've called! | C'est la troisième fois que j'appelle !
B | I do apologise, madam. What's happened? | Je vous présente toutes mes excuses, madame. Que s'est-il passé ?
A | I ordered one fridge. I've received three. | J'ai commandé un frigo. J'en ai reçu trois.
B | Three? I'm so sorry. I'll sort it out right away. | Trois ? Je suis vraiment désolée. Je règle ça tout de suite.
A | That's what the last person said, and the next day, another fridge arrived. | C'est ce qu'a dit la dernière personne, et le lendemain, un autre frigo est arrivé.
B | I see. In fact, there's a fourth one on its way. | Je vois. En fait, il y en a un quatrième en route.
A | Are you serious? | Vous êtes sérieuse ?
B | I'll stop it. Please don't open the door to anyone. | Je l'arrête. Surtout, n'ouvrez la porte à personne.`,
          `Quel est le problème de la cliente ? | Elle reçoit trop de frigos | Son frigo est en panne | Elle a payé deux fois
Que découvre Émilie ? | Un quatrième frigo arrive | La cliente s'est trompée | Le camion est perdu`),
        l: lect("Une réponse à un avis", "Review: One star. I waited two hours for the technician. When he finally came, he fixed the computer in ten seconds. I'm not paying for that! Answer from Harbour Tech: Dear customer, we do apologise for the wait. Our technician was stuck in a traffic jam behind some sheep. You're right, it only took him ten seconds. He just needed fifteen years to learn how. The visit will be free of charge this time. Kind regards, Émilie, customer service.", "Avis : une étoile. J'ai attendu le technicien deux heures. Quand il est enfin arrivé, il a réparé l'ordinateur en dix secondes. Je ne paie pas pour ça ! Réponse de Harbour Tech : Cher client, nous vous présentons nos excuses pour l'attente. Notre technicien était coincé dans un embouteillage derrière des moutons. Vous avez raison, ça ne lui a pris que dix secondes. Il lui a juste fallu quinze ans pour apprendre. La visite sera gratuite pour cette fois. Cordialement, Émilie, service clients.",
          `Pourquoi le technicien était-il en retard ? | À cause de moutons sur la route | À cause d'une panne | Il s'était trompé d'adresse
Que veut dire Émilie avec « quinze ans » ? | L'expérience a de la valeur | Le technicien est lent | L'ordinateur est vieux`),
      }),
      lecon("appels-6", "Prendre rendez-vous", "I'm seeing him on Friday", {
        n: [
          note("Trois futurs, trois idées. <b>C'est noté dans l'agenda</b> : I<b>'m seeing</b> Mr Hill at ten (présent en -ing + un moment). <b>J'en ai l'intention</b> : I<b>'m going to</b> call him. <b>Je décide là, ou je prédis</b> : I<b>'ll</b> help you, it<b>'ll</b> be fine. Pense : agenda, projet, étincelle.", "I'm meeting a customer at three.", "J'ai rendez-vous avec un client à trois heures.",
            q("C'est noté dans ton agenda : dentiste, demain.", "I'm seeing the dentist tomorrow. | I see the dentist tomorrow maybe. | I'll have seen the dentist.", "Rendez-vous fixé : présent en -ing."),
            q("Ton amie porte un carton lourd. Tu lui dis :", "I'll help you! | I'm helping you tomorrow! | I'm going to help you since long.", "Décision sur le moment : will.")),
          note("Pour les horaires de trains, de films, d'avions, on garde le présent simple, même dans le futur : <b>The train leaves at six tomorrow</b>. C'est écrit sur l'affiche, ça ne bouge pas. Et pour dire « d'ici » : <b>by</b> Friday (vendredi au plus tard) ; « jusqu'à » : <b>until</b> Friday.", "The meeting starts at nine tomorrow.", "La réunion commence à neuf heures demain.",
            t("I need the report ___ Monday. (d'ici lundi)", "J'ai besoin du rapport d'ici lundi.", "by"),
            t("We're open ___ eight. (jusqu'à)", "Nous sommes ouverts jusqu'à huit heures.", "until", "till")),
        ],
        mots: `arrange | organiser, fixer | Let's arrange a meeting. | Fixons une réunion.
diary | agenda | Let me check my diary. | Je regarde mon agenda.
reschedule | changer la date | Can we reschedule for Tuesday? | On peut décaler à mardi ?
bring forward | avancer (une date) | We need to bring forward the meeting. | Il faut avancer la réunion.
suit | convenir à | Does Thursday suit you? | Jeudi vous convient ?
make it | pouvoir venir, y arriver | Sorry, I can't make it tonight. | Désolé, je ne peux pas venir ce soir.
slot | créneau | There's a free slot at eleven. | Il y a un créneau libre à onze heures.
fortnight | quinze jours, deux semaines | He's away for a fortnight. | Il est absent quinze jours.
the day after tomorrow | après-demain | See you the day after tomorrow. | À après-demain.
the other day | l'autre jour | I met him the other day. | Je l'ai rencontré l'autre jour.
in a row | de suite, d'affilée | Three meetings in a row! | Trois réunions de suite !
remind | rappeler (faire penser) | Remind me to call Sam. | Rappelle-moi d'appeler Sam.
reminder | rappel | I've set a reminder. | J'ai mis un rappel.
turn up | se pointer, arriver | He didn't turn up. | Il ne s'est pas pointé.
fully | complètement | She's fully awake now. | Elle est complètement réveillée maintenant.
flexible | flexible, souple | My hours are quite flexible. | Mes horaires sont assez flexibles.
whenever | quand tu veux, chaque fois que | Call me whenever you want. | Appelle-moi quand tu veux.
either | l'un ou l'autre | Either day is fine. | L'un ou l'autre jour me va.
shortly | sous peu | He'll be here shortly. | Il sera là sous peu.
eventually | finalement, au bout d'un moment | He called back eventually. | Il a fini par rappeler.
as usual | comme d'habitude | He's late, as usual. | Il est en retard, comme d'habitude.
video call | appel vidéo | Let's do a video call. | Faisons un appel vidéo.`,
        d: dial("Trouver une date", 1.25, "A=emilie,B=hill", `
A | Does Wednesday suit you, Mr Hill? | Mercredi vous convient, monsieur Hill ?
B | I'm seeing the dentist on Wednesday. | Je vois le dentiste mercredi.
A | How about Thursday morning? | Jeudi matin, alors ?
B | I'm playing golf. | Je joue au golf.
A | And in the afternoon? | Et l'après-midi ?
B | I'll be tired after golf. | Je serai fatigué après le golf.
A | I see. Friday at nine? The office opens at half past eight. | Je vois. Vendredi à neuf heures ? Le bureau ouvre à huit heures et demie.
B | Nine o'clock in the morning? On a Friday? | Neuf heures du matin ? Un vendredi ?
A | Mr Hill, you said it was urgent. | Monsieur Hill, vous avez dit que c'était urgent.
B | It is! I'll call you after my holiday. | Ça l'est ! Je vous appellerai après mes vacances.`,
          `Que fait M. Hill jeudi matin ? | Il joue au golf | Il voit le dentiste | Il part en vacances
Quand auront-ils rendez-vous ? | On ne sait pas encore | Vendredi à neuf heures | Mercredi`),
        r: redac("Décaler un rendez-vous", 30, "Tu avais rendez-vous demain avec Ms Reed, mais tu ne peux pas venir. Écris-lui : excuse-toi, dis pourquoi (avec quelque chose de déjà prévu), propose un autre jour, et demande si ça lui convient.", [
          ["Excuse-toi", "\\b(sorry|apologise|afraid)\\b", "I'm sorry, but I can't make it tomorrow."],
          ["Dis ce qui est prévu (I'm …ing ou I have to)", "\\b(i am (\\w+ )?\\w+ing|i have to|i have got to|i must)\\b", "I'm meeting a customer in London."],
          ["Propose un autre moment", "\\b(monday|tuesday|wednesday|thursday|friday|next week|the day after tomorrow)\\b", "Can we meet on Thursday?"],
          ["Demande si ça lui convient", "\\b(suit|convenient|ok for you|okay for you|is that ok|good for you|work for you|are you free|are you available)\\b", "Does that suit you?"],
        ], "Dear Ms Reed, I'm very sorry, but I can't make it tomorrow. I'm seeing a customer in Bristol at two o'clock, and I'll be back late. Could we meet on Thursday morning instead? I'm free until noon. Does that suit you? Kind regards, Alex", "Chère Mme Reed, je suis vraiment désolé, mais je ne peux pas venir demain. J'ai rendez-vous avec un client à Bristol à quatorze heures, et je rentrerai tard. Pourrions-nous nous voir jeudi matin à la place ? Je suis libre jusqu'à midi. Est-ce que ça vous convient ? Cordialement, Alex"),
      }),
      lecon("appels-7", "Appeler le support", "it won't start", {
        n: [
          note("Quand une machine refuse d'obéir, les Anglais disent <b>it won't</b> : <b>It won't start</b> (elle ne veut pas démarrer), <b>the page won't load</b>. Comme si la machine était têtue ! Au passé : it <b>wouldn't</b> start this morning.", "My laptop won't switch on.", "Mon ordinateur portable ne veut pas s'allumer.",
            t("The door ___ open.", "La porte ne veut pas s'ouvrir.", "won't", "will not"),
            q("« Ma voiture ne veut pas démarrer » se dit :", "My car won't start. | My car doesn't want start. | My car not will start.", "Won't = refuse de.")),
          note("Pour un problème qui se répète et t'agace : <b>keep + -ing</b>. <b>It keeps crashing</b> = ça n'arrête pas de planter. He keeps calling = il n'arrête pas d'appeler. Et pour demander si une solution marche : <b>Try + -ing</b> : Try <b>restarting</b> it (essaie de le redémarrer, pour voir).", "The screen keeps flashing.", "L'écran n'arrête pas de clignoter.",
            t("My phone keeps ___. (ring)", "Mon téléphone n'arrête pas de sonner.", "ringing"),
            o("Essayez de débrancher la box.", "Try unplugging the router.", "to")),
        ],
        mots: `router | box internet, routeur | The router is behind the sofa. | La box est derrière le canapé.
flash | clignoter | Why does the light flash? | Pourquoi est-ce que le voyant clignote ?
load | charger, se charger | The page won't load. | La page ne veut pas se charger.
keep crashing | ne pas arrêter de planter | These apps keep crashing. | Ces applis n'arrêtent pas de planter.
work properly | marcher correctement | It doesn't work properly. | Ça ne marche pas correctement.
battery | batterie, pile | The battery is flat. | La batterie est à plat.
socket | prise de courant | The socket is behind the bed. | La prise est derrière le lit.
device | appareil | Turn off every device. | Éteignez tous les appareils.
model | modèle | It's an old model. | C'est un vieux modèle.
serial number | numéro de série | The serial number is on the back. | Le numéro de série est à l'arrière.
warranty | garantie | It's still under warranty. | C'est encore sous garantie.
step by step | étape par étape | Let's do it step by step. | Faisons-le étape par étape.
click on | cliquer sur | Click on the blue button. | Clique sur le bouton bleu.
type in | saisir, taper | Type in your password. | Saisis ton mot de passe.
scroll down | faire défiler vers le bas | Scroll down to the end. | Descends jusqu'à la fin.
pop up | apparaître, surgir | A window will pop up. | Une fenêtre va apparaître.
broadband | internet haut débit | Our broadband is down. | Notre internet est coupé.
interruption | coupure, interruption | There's an interruption in your area. | Il y a une coupure dans votre secteur.
area | zone, quartier | It's a quiet area. | C'est un quartier calme.
back to normal | revenu à la normale | Everything is back to normal. | Tout est revenu à la normale.
in the meantime | en attendant | In the meantime, use your phone. | En attendant, utilisez votre téléphone.
do the trick | faire l'affaire, marcher | A new cable should do the trick. | Un nouveau câble devrait faire l'affaire.`,
        d: dial("Étape par étape", 1.25, "A=callum,B=marcus", `
A | OK, Mr Webb, let's do this step by step. What can you see? | Bon, monsieur Webb, on y va étape par étape. Que voyez-vous ?
B | Nothing. It won't start. | Rien. Il ne veut pas démarrer.
A | Is there a light on the front? | Il y a un voyant à l'avant ?
B | It keeps flashing. | Il n'arrête pas de clignoter.
A | Try pressing the button for ten seconds. | Essayez d'appuyer sur le bouton pendant dix secondes.
B | Nothing. Oh wait, the television has gone off. | Rien. Ah attendez, la télévision s'est éteinte.
A | The television? | La télévision ?
B | Yes. So the other black box must be the computer. | Oui. Donc l'autre boîte noire doit être l'ordinateur.`,
          `Quel était le problème ? | Il appuyait sur la mauvaise machine | L'ordinateur était en panne | Il n'y avait pas de courant
Que fait le voyant ? | Il clignote | Il est vert | Il est éteint`),
        l: lect("Message automatique", "Thank you for calling Portline Broadband. If you have a problem with your internet, visit our website. If you can't visit our website because you have a problem with your internet, press one. You pressed one. There is currently an interruption in your area. Our engineers are working on it, and everything should be back to normal by six o'clock. In the meantime, try reading a book. To hear this message again, press two. To speak to a human, keep pressing zero.", "Merci d'avoir appelé Portline Broadband. Si vous avez un problème d'internet, visitez notre site. Si vous ne pouvez pas visiter notre site parce que vous avez un problème d'internet, tapez un. Vous avez tapé un. Il y a actuellement une coupure dans votre secteur. Nos techniciens y travaillent, et tout devrait revenir à la normale d'ici dix-huit heures. En attendant, essayez de lire un livre. Pour réécouter ce message, tapez deux. Pour parler à un humain, continuez d'appuyer sur zéro.",
          `Quand le problème devrait-il être réglé ? | À six heures du soir au plus tard | Demain | Dans deux heures
Comment parler à quelqu'un ? | En appuyant sur zéro plusieurs fois | En tapant deux | Sur le site`),
      }),
      lecon("appels-8", "Le suivi", "as soon as I know", {
        n: [
          note("Avec <b>when, as soon as, before, after, until, unless</b>, l'anglais refuse le futur, même si on parle de demain : I'll call you <b>when I arrive</b> (pas « when I will arrive »). En français on dit « quand j'arriver<i>ai</i> », alors c'est une faute classique. Le futur reste dans l'autre moitié de la phrase.", "I'll call you as soon as I know.", "Je vous appelle dès que je sais.",
            q("Complète : I'll tell her when she ___ back.", "comes | will come | is coming to", "Après when, pas de will."),
            t("I'll wait until you ___ ready.", "J'attendrai jusqu'à ce que tu sois prêt.", "are", "'re")),
          note("<b>Unless</b> = « sauf si », ou « à moins que ». <b>I'll come unless it rains</b> = je viendrai sauf s'il pleut. C'est exactement « if… not », en plus court : unless you call = if you don't call.", "We'll close the ticket unless you reply.", "Nous fermerons le ticket, sauf si vous répondez.",
            t("I'll be there at six, ___ there's a problem.", "J'y serai à six heures, sauf s'il y a un problème.", "unless"),
            q("« Unless you hurry, you'll be late » veut dire :", "Si tu ne te dépêches pas, tu seras en retard. | Si tu te dépêches, tu seras en retard. | Dépêche-toi quand tu es en retard.", "Unless = if… not.")),
        ],
        mots: `unless | sauf si, à moins que | Don't call unless it's urgent. | N'appelle pas, sauf si c'est urgent.
follow up | assurer le suivi, relancer | I'll follow up next week. | Je relancerai la semaine prochaine.
hear from | avoir des nouvelles de | You'll hear from us soon. | Vous aurez bientôt de nos nouvelles.
find out | découvrir, se renseigner | I'll find out and call you. | Je me renseigne et je vous appelle.
let me know | tiens-moi au courant | Let me know if it works. | Dis-moi si ça marche.
keep me posted | tiens-moi informé | Keep me posted, please. | Tiens-moi informé, s'il te plaît.
up to date | à jour | Our list isn't up to date. | Notre liste n'est pas à jour.
progress report | point d'avancement | I need a progress report. | Il me faut un point d'avancement.
result in | aboutir à | It could result in a fine. | Ça pourrait se terminer par une amende.
as agreed | comme convenu | I'm sending the file, as agreed. | J'envoie le fichier, comme convenu.
attached | ci-joint | Please find the bill attached. | Veuillez trouver la facture ci-jointe.
invoice | facture (d'une entreprise) | We haven't received your invoice. | Nous n'avons pas reçu votre facture.
quote | devis | Could you send me a quote? | Vous pourriez m'envoyer un devis ?
settle | régler (un compte, un différend) | Let's settle this today. | Réglons ça aujourd'hui.
within | dans un délai de | We reply within two days. | Nous répondons sous deux jours.
from now on | à partir de maintenant | From now on, write to me directly. | À partir de maintenant, écrivez-moi directement.
once more | encore une fois | Thank you once more. | Merci encore une fois.
in case | au cas où | Take my number, in case. | Prends mon numéro, au cas où.
close a case | clore un dossier | We can't close a case like this. | On ne peut pas clore un dossier comme ça.
thanks to | grâce à | It works, thanks to you. | Ça marche, grâce à toi.
positive | positif | That's a very positive answer. | C'est une réponse très positive.
survey | sondage, enquête | It's a short survey. | C'est un court sondage.`,
        d: dial("Dès que je sais", 1.25, "A=nadia,B=emilie", `
A | Hello, it's me again. The lady with the fridges. | Bonjour, c'est encore moi. La dame aux frigos.
B | Hello! I was going to call you as soon as I had some news. | Bonjour ! J'allais vous appeler dès que j'avais des nouvelles.
A | And have you got any? | Et vous en avez ?
B | Yes. The driver is coming tomorrow morning, unless it snows. | Oui. Le chauffeur vient demain matin, sauf s'il neige.
A | It's the middle of July. | On est en plein mois de juillet.
B | Then he's definitely coming! He'll take back two fridges. | Alors il vient, c'est sûr ! Il reprendra deux frigos.
A | Actually, could I keep one? My sister loves it. | En fait, je pourrais en garder un ? Ma sœur l'adore.
B | Of course. I'll send you the invoice when we hang up. | Bien sûr. Je vous envoie la facture dès qu'on raccroche.`,
          `Que veut finalement la cliente ? | Garder un frigo de plus | Rendre tous les frigos | Un remboursement
Quand le chauffeur doit-il venir ? | Demain matin | Dans une semaine | En juillet prochain`),
        r: redac("Le mail de suivi", 40, "La semaine dernière, tu as demandé un devis à une entreprise, et tu n'as pas de réponse. Écris un mail de relance : rappelle ta demande, dis que tu n'as rien reçu, demande une réponse avant une date, et dis ce que tu feras quand tu l'auras.", [
          ["Rappelle ta demande, au passé", "\\b(i (asked|wrote|sent|called|contacted|requested))\\b", "Last week, I asked for a quote."],
          ["Dis que tu n'as rien reçu", "\\b(have not (received|had|heard|got)|did not (receive|get)|no answer|still waiting)\\b", "I haven't received it."],
          ["Donne une date limite", "\\b(by|before|within|at the latest)\\b", "Could you send it by Friday?"],
          ["Dis ce que tu feras quand / dès que tu l'auras (sans will après when)", "\\b(when|as soon as|once) (i|we|you) (get|receive|have|reply|answer|send|know|read|hear)\\b", "I'll confirm as soon as I receive it."],
        ], "Dear Sir or Madam, last week I asked for a quote for ten new screens, but I haven't received it. Could you please send it to me by Thursday? I will confirm the order as soon as I get your answer. Please let me know if you need further information. Kind regards, Alex", "Madame, Monsieur, la semaine dernière, j'ai demandé un devis pour dix nouveaux écrans, mais je ne l'ai pas reçu. Pourriez-vous me l'envoyer d'ici jeudi, s'il vous plaît ? Je confirmerai la commande dès que j'aurai votre réponse. Dites-moi si vous avez besoin de plus d'informations. Cordialement, Alex"),
      }),
    ],
    mission: {
      titre: "Mission : au bout du fil", lieu: "Centre d'appels de Harbourton", role: "du service clients",
      lignes: [
        dit("Customer service, Émilie speaking. How can I help you today?", "Service clients, Émilie à l'appareil. Que puis-je faire pour vous aujourd'hui ?"),
        choix(["Hello, this is Alex. I'm calling regarding my internet.", "Hello Alex! We're going to be very professional today. What's the problem exactly?", "Bonjour Alex ! On va être très professionnels aujourd'hui. Quel est le problème exactement ?"],
          ["!Hello, I am Alex at the phone.", "At the phone? I hope you're not stuck in it!", "On dit : This is Alex, ou Alex speaking."],
          ["!Who are you?", "Well, that's direct!", "Trop sec. Pour demander qui parle : Who's speaking, please?"]),
        libre("Décris la panne (it won't…, it keeps …ing)", "\\b(will not|would not|keeps? \\w+ing|does not work|is not working|broken|down)\\b", "My router won't start.", "Oh dear. It's always the router. Have you tried switching it off and on again?", "Oh là là. C'est toujours la box. Vous avez essayé de l'éteindre et de la rallumer ?"),
        choix(["Yes, I've already tried that. It keeps flashing.", "Hmm, a flashing light. It's either broken or it's a disco. Can I have your email address?", "Hmm, un voyant qui clignote. Soit elle est cassée, soit c'est une discothèque. Je peux avoir votre adresse mail ?"],
          ["!Yes, I have try it yesterday.", "Yesterday closes the door on have!", "Yesterday → prétérit : I tried it yesterday."],
          ["Yes, I tried it this morning, twice.", "Twice! You're a professional. Can I have your email address?", "Deux fois ! Vous êtes un pro. Je peux avoir votre adresse mail ?"]),
        libre("Épelle une adresse mail (avec at et dot)", "\\w+.* at .* dot \\w+", "alex underscore one at mail dot com", "Got it. Let me read it back… perfect. Oh, the line's getting bad.", "C'est noté. Je vous relis… parfait. Oh, la ligne devient mauvaise."),
        choix(["Sorry, would you mind repeating that?", "Not at all! I said: does Thursday suit you for a visit?", "Pas du tout ! Je disais : jeudi vous convient, pour une visite ?"],
          ["!Would you mind to repeat?", "Nearly! Mind likes -ing.", "Would you mind + -ing : repeating."],
          ["I didn't catch that. Could you speak up, please?", "OF COURSE! Sorry, too loud. Does Thursday suit you for a visit?", "BIEN SÛR ! Pardon, trop fort. Jeudi vous convient, pour une visite ?"]),
        choix(["I'm afraid I'm working on Thursday. How about Friday?", "Friday it is. Between eight and six. I know, I know…", "Va pour vendredi. Entre huit heures et dix-huit heures. Je sais, je sais…"],
          ["!Thursday I will working.", "Will and -ing are fighting!", "C'est prévu dans l'agenda : I'm working on Thursday."],
          ["Thursday is fine, but I have to leave by five.", "No problem. The technician will be there by noon. Probably.", "Pas de problème. Le technicien sera là d'ici midi. Sans doute."]),
        dit("By the way, your friend Méghane called. She said she had a surprise for you, and she told me not to tell you. Oops.", "Au fait, ton amie Méghane a appelé. Elle a dit qu'elle avait une surprise pour toi, et elle m'a dit de ne pas te le dire. Oups."),
        libre("Dis que tu la rappelleras quand tu auras fini (when / as soon as)", "\\b(when|as soon as|after|once) (i|you|we) (finish|have|get|am|hang|know|leave|arrive|can)\\b", "I'll call her as soon as I finish work.", "Good idea. But please act surprised!", "Bonne idée. Mais s'il te plaît, fais semblant d'être surpris !"),
        choix(["Thank you for your help. Have a nice day!", "You too! That was a perfect call. Five stars!", "Toi aussi ! C'était un appel parfait. Cinq étoiles !"],
          ["!Thank you, I hang you up.", "Hang me up? Like a coat?", "On dit : I'm going to hang up now. Bye!"]),
      ],
    },
  });
})();
