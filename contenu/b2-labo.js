// Vague 5, Brightwell (B2), quartier 6 : le labo tech. Kira y essaie tout ce qui clignote.
(function () {
  const { lecon, note, t, q, o, e, dial, lect, redac, dit, choix, libre } = window.EC;
  (window.QUARTIERS_B2 ||= []).push({
    id: "labo", nom: "Le Labo tech", situation: "Technologie, expliquer un problème", niveau: "B2",
    guide: "kira", dessin: "labo", couleur: "#2d9cdb",
    bonjour: ["Don't touch the red button. Which one? Any of them.", "Bienvenue dans mon labo ! Ici, tu es dans ton élément : réseaux, sécurité, robots. On va apprendre à expliquer la technique à ta grand-mère, à ton chef et à un client paniqué. En anglais."],
    lecons: [
      lecon("labo-1", "Comment ça marche ?", "It works by sending…", {
        n: [
          note("Expliquer un fonctionnement : <b>It's used to</b> + verbe (ça sert à), <b>It's used for</b> + -ing (même sens), <b>It works by</b> + -ing (ça marche en…). A router <b>is used to connect</b> devices. It <b>works by sending</b> packets.", "It works by sending small packets of data.", "Ça marche en envoyant de petits paquets de données.",
            t("It works by ___ heat. (detect)", "Ça marche en détectant la chaleur.", "detecting"),
            q("A firewall is used ___ block attacks.", "to | for | by")),
          note("Décrire un processus : le <b>passif présent</b>, avec des étapes. <b>First</b>, the data <b>is collected</b>. <b>Then</b>, it <b>is encrypted</b>. <b>Once</b> it <b>has been checked</b>, it <b>is stored</b>. On se fiche de qui le fait : la machine, bien sûr.", "Once the file has been checked, it is stored.", "Une fois le fichier vérifié, il est stocké.",
            q("« Les données sont chiffrées » :", "The data is encrypted. | The data encrypts itself them. | They encrypted is the data."),
            t("___ it has been tested, it is sold.", "Une fois testé, il est vendu.", "Once", "After", "When")),
        ],
        mots: `is used to | sert à | A router is used to connect devices. | Un routeur sert à connecter des appareils.
bandwidth | bande passante | We need more bandwidth. | Il nous faut plus de bande passante.
IP address | adresse IP | What's the IP address? | Quelle est l'adresse IP ?
from a distance | à distance | You can turn it off from a distance. | On peut l'éteindre à distance.
rack | baie (informatique) | The rack is full. | La baie est pleine.
data centre | centre de données | The data centre is under the hill. | Le centre de données est sous la colline.
processor | processeur | The processor is overheating. | Le processeur surchauffe.
hardware | matériel | The hardware is fine. | Le matériel va bien.
software | logiciel | It's a software problem. | C'est un problème de logiciel.
operating system | système d'exploitation | The operating system needs an update. | Le système d'exploitation a besoin d'une mise à jour.
database | base de données | The database is huge. | La base de données est énorme.
sensor | capteur | The sensor detects movement. | Le capteur détecte les mouvements.
detect | détecter | It can detect smoke. | Il peut détecter la fumée.
transmit | transmettre | They transmit data by radio. | Ils transmettent des données par radio.
frequency | fréquence | Change the frequency. | Change la fréquence.
convert | convertir | It can convert light into electricity. | Il peut convertir la lumière en électricité.
process | processus, traiter | It's a slow process. | C'est un processus lent.
component | composant | One component is missing. | Il manque un composant.
circuit | circuit | The circuit is too hot. | Le circuit est trop chaud.
chip | puce | The chip is smaller than a grain of rice. | La puce est plus petite qu'un grain de riz.
magnet | aimant | There's a magnet inside. | Il y a un aimant à l'intérieur.
once connected | une fois connecté | Once connected, the light turns green. | Une fois connecté, le voyant devient vert.
in layman's terms | en termes simples | Explain it in layman's terms. | Explique-le en termes simples.`,
        d: dial("Expliquer internet à Mrs Pike", 1.55, "A=kira,B=pike", `
A | So, Mrs Pike, your message is cut into small packets. | Alors, Mrs Pike, votre message est coupé en petits paquets.
B | Like a cake? | Comme un gâteau ?
A | Exactly. Each piece is sent by a different road. | Exactement. Chaque part est envoyée par une route différente.
B | That's not very sensible. | Ce n'est pas très raisonnable.
A | It's faster! Once they've all arrived, the cake is put back together. | C'est plus rapide ! Une fois toutes arrivées, le gâteau est recomposé.
B | And if a piece gets lost? | Et si une part se perd ?
A | The computer asks for it again. | L'ordinateur la redemande.
B | My post office has never done that. | Ma poste n'a jamais fait ça.
A | You've just understood the internet, Mrs Pike. | Vous venez de comprendre internet, Mrs Pike.`,
          `What does the cake represent? | A message | A computer | The post office
Que se passe-t-il quand un morceau se perd ? | Il est redemandé | Le message est effacé | On appelle la poste`),
        l: lect("Le câble au fond de la mer", "Most people think that the internet lives in the sky. In fact, about ninety-five percent of the data that crosses the oceans travels through cables lying on the bottom of the sea. There are more than five hundred of them, and most are no thicker than a garden hose. The data is converted into light, and the light is sent through glass fibres as thin as a hair. Every eighty kilometres or so, the signal is made stronger, because it gets tired, just like us. The cables are laid by special ships, which move at the speed of a walking man. When one is damaged, and it happens about twice a week, a ship goes out, the broken part is lifted with a kind of hook, and it is repaired by hand on the deck, in the wind. The cause is hardly ever a spy, and almost never a shark. It's usually a fisherman with an anchor and very bad luck.", "La plupart des gens pensent qu'internet vit dans le ciel. En fait, environ quatre-vingt-quinze pour cent des données qui traversent les océans passent par des câbles posés au fond de la mer. Il y en a plus de cinq cents, et la plupart ne sont pas plus épais qu'un tuyau d'arrosage. Les données sont converties en lumière, et la lumière est envoyée dans des fibres de verre fines comme un cheveu. Tous les quatre-vingts kilomètres environ, le signal est renforcé, parce qu'il se fatigue, comme nous. Les câbles sont posés par des bateaux spéciaux, qui avancent à la vitesse d'un homme qui marche. Quand l'un d'eux est endommagé, et ça arrive environ deux fois par semaine, un bateau part, la partie cassée est remontée avec une sorte de crochet, et elle est réparée à la main sur le pont, dans le vent. La cause n'est presque jamais un espion, et quasiment jamais un requin. C'est en général un pêcheur avec une ancre et beaucoup de malchance.",
          `How does most data cross the ocean? | Through cables under the sea | By satellite | By plane
Quelle est la cause la plus courante des pannes ? | Les ancres de pêcheurs | Les requins | Les espions`),
      }),
      lecon("labo-2", "Alerte au piratage", "It should have been updated", {
        n: [
          note("Modal + passif, au présent : it <b>must be changed</b> (doit être changé), it <b>can't be opened</b>. Au passé : it <b>should have been updated</b> (aurait dû être mis à jour), it <b>could have been avoided</b> (aurait pu être évité). C'est LA phrase des rapports d'incident.", "The attack could have been avoided.", "L'attaque aurait pu être évitée.",
            t("The server should have ___ updated.", "Le serveur aurait dû être mis à jour.", "been"),
            q("« Le mot de passe doit être changé » :", "The password must be changed. | The password must to change. | The password must changed.")),
          note("L'anglais technique empile les noms : <b>a password recovery email</b> = un mail de récupération de mot de passe. On lit <b>de droite à gauche</b> : email ← recovery ← password. Le dernier mot est la chose, les autres la décrivent, et restent au singulier.", "We need a data protection policy.", "Il nous faut une politique de protection des données.",
            q("« Une fuite de données clients » :", "a customer data leak | a leak data customer | a data leaks customers"),
            q("A « network security test » is…", "a test | a network | a security")),
        ],
        mots: `cyberattack | cyberattaque | The cyberattack started at 3 a.m. | La cyberattaque a commencé à 3 h du matin.
data breach | fuite de données | They discovered a data breach. | Ils ont découvert une fuite de données.
malware | logiciel malveillant | The malware hides in a photo. | Le logiciel malveillant se cache dans une photo.
ransomware | rançongiciel | Ransomware locked every file. | Un rançongiciel a verrouillé tous les fichiers.
phishing | hameçonnage | It's a phishing email. | C'est un mail d'hameçonnage.
suspicious link | lien suspect | Don't open a suspicious link. | N'ouvre pas un lien suspect.
antivirus | antivirus | The antivirus found nothing. | L'antivirus n'a rien trouvé.
encryption | chiffrement | Encryption protects your messages. | Le chiffrement protège tes messages.
two-factor authentication | double authentification | Turn on two-factor authentication. | Active la double authentification.
fingerprint reader | lecteur d'empreintes | The fingerprint reader hates wet hands. | Le lecteur d'empreintes déteste les mains mouillées.
facial recognition | reconnaissance faciale | Facial recognition opens the door. | La reconnaissance faciale ouvre la porte.
vulnerability | faille, vulnérabilité | They found a vulnerability. | Ils ont trouvé une faille.
patch | correctif | Install the patch tonight. | Installe le correctif ce soir.
outdated | dépassé, obsolète | The system is outdated. | Le système est obsolète.
expire | expirer | Your password will expire tomorrow. | Votre mot de passe va expirer demain.
unauthorised | non autorisé | It was an unauthorised access. | C'était un accès non autorisé.
intruder | intrus | There's an intruder on the network. | Il y a un intrus sur le réseau.
isolate | isoler | We must isolate the infected computer. | Il faut isoler l'ordinateur infecté.
infected | infecté | Three machines are infected. | Trois machines sont infectées.
compromised | compromis (sécurité) | Your account was compromised. | Votre compte a été compromis.
precise | précis | We need a precise list. | Il nous faut une liste précise.
incident report | rapport d'incident | I'm writing the incident report. | J'écris le rapport d'incident.
human error | erreur humaine | It was human error, as always. | C'était une erreur humaine, comme toujours.
go offline | se déconnecter, passer hors ligne | The site will go offline at midnight. | Le site passera hors ligne à minuit.`,
        d: dial("Le prince et le stagiaire", 1.6, "A=kira,B=owen", `
A | Who clicked on the link, Owen? | Qui a cliqué sur le lien, Owen ?
B | It should have been blocked by the filter. | Il aurait dû être bloqué par le filtre.
A | Owen. | Owen.
B | A prince was going to be arrested! He needed help! | Un prince allait être arrêté ! Il avait besoin d'aide !
A | Have you unplugged the computer? | Tu as débranché l'ordinateur ?
B | Yes. It's been isolated. It's in the garden. | Oui. Il a été isolé. Il est dans le jardin.
A | I meant from the network. | Je voulais dire du réseau.
B | That too. | Aussi.
A | Good. All the passwords must be changed today. | Bien. Tous les mots de passe doivent être changés aujourd'hui.
B | And the prince? | Et le prince ?`,
          `What did Owen do? | He clicked on a phishing link | He lost a computer | He called the police
Que veut dire Kira par « unplugged » ? | Déconnecté du réseau | Jeté dehors | Éteint la lumière`),
        r: redac("Rapport d'incident", 100, "Write a short incident report: someone clicked on a phishing email. Dis quand et comment ça a été découvert, ce qui a été fait tout de suite (passif passé), ce qui aurait dû être fait avant (should have been…), et ce qui doit être fait maintenant (must be…).", [
          ["Quand et comment", "\\b(at \\d|on \\w+day|yesterday|this morning|last night|discovered|reported|noticed)\\b", "The problem was reported at 9.20 on Monday."],
          ["Ce qui a été fait (passif)", "\\b(was|were) (\\w+ )?(\\w+ed|taken|sent|found|shut|told|reset|made)\\b", "The computer was isolated immediately."],
          ["Ce qui aurait dû être fait", "\\b(should|could) (not )?have been \\w+", "The software should have been updated."],
          ["Ce qui doit être fait", "\\b(must|should|need to|has to|have to|will) be \\w+", "All passwords must be changed."],
        ], "INCIDENT REPORT. On Monday at 9.20, an employee reported a strange message on his screen. He had clicked on a link in a phishing email, which looked like a message from our own support team. His computer was isolated from the network within four minutes, and two servers were checked. No data was lost. However, the email should have been blocked by our filter, which had not been updated since March. The employee should also have been trained when he arrived. All passwords must be changed before tomorrow evening, and two-factor authentication must be activated for everybody, including the director. Finally, a short training session will be organised next week. There will be cake, because otherwise nobody comes.", "RAPPORT D'INCIDENT. Lundi à 9 h 20, un employé a signalé un message étrange sur son écran. Il avait cliqué sur un lien dans un mail d'hameçonnage, qui ressemblait à un message de notre propre équipe support. Son ordinateur a été isolé du réseau en quatre minutes, et deux serveurs ont été vérifiés. Aucune donnée n'a été perdue. Cependant, le mail aurait dû être bloqué par notre filtre, qui n'avait pas été mis à jour depuis mars. L'employé aurait aussi dû être formé à son arrivée. Tous les mots de passe doivent être changés avant demain soir, et la double authentification doit être activée pour tout le monde, y compris le directeur. Enfin, une courte formation sera organisée la semaine prochaine. Il y aura du gâteau, sinon personne ne vient."),
      }),
      lecon("labo-3", "Les robots arrivent", "It may be replaced by…", {
        n: [
          note("Parler de l'avenir avec prudence : <b>is set to</b> (s'apprête à, devrait), <b>is expected to</b>, <b>is bound to</b>, <b>might end up + -ing</b>. Et pour les changements en cours : <b>more and more</b> (de plus en plus), <b>less and less</b>, ou le comparatif doublé : <b>cheaper and cheaper</b>.", "Robots are getting cheaper and cheaper.", "Les robots deviennent de moins en moins chers.",
            q("« De plus en plus rapide » :", "faster and faster | more and more fast | always more fast"),
            t("It's becoming more ___ more difficult.", "Ça devient de plus en plus difficile.", "and")),
          note("<b>So… that / such… that</b> pour l'ampleur, <b>too… to</b> (trop pour), <b>enough… to</b> (assez pour). The robot is <b>too heavy to climb</b> stairs. It isn't <b>clever enough to</b> lie. Enough se place <b>après</b> l'adjectif, <b>avant</b> le nom : enough time.", "It isn't clever enough to understand a joke.", "Il n'est pas assez malin pour comprendre une blague.",
            q("Which is correct?", "strong enough to lift a car | enough strong to lift a car | strong enough for lift a car"),
            t("It's ___ expensive to buy.", "C'est trop cher à acheter.", "too")),
        ],
        mots: `robot | robot | The robot makes terrible coffee. | Le robot fait un café affreux.
drone | drone | A drone delivered my pizza. | Un drone a livré ma pizza.
automation | automatisation | Automation changes our jobs. | L'automatisation change nos métiers.
self-driving car | voiture autonome | A self-driving car never gets angry. | Une voiture autonome ne s'énerve jamais.
machine learning | apprentissage automatique | Machine learning needs a lot of data. | L'apprentissage automatique a besoin de beaucoup de données.
algorithm | algorithme | The algorithm knows what I like. | L'algorithme sait ce que j'aime.
chatbot | robot de discussion | I argued with a chatbot. | Je me suis disputé avec un robot de discussion.
virtual assistant | assistant virtuel | My virtual assistant ignores me. | Mon assistant virtuel m'ignore.
prototype | prototype | The prototype exploded twice. | Le prototype a explosé deux fois.
breakthrough technology | technologie de rupture | It's called a breakthrough technology. | On appelle ça une technologie de rupture.
innovation | innovation | Innovation takes time. | L'innovation prend du temps.
cutting-edge | de pointe | It's a cutting-edge lab. | C'est un labo de pointe.
groundbreaking | révolutionnaire | Her work is groundbreaking. | Son travail est révolutionnaire.
obsolete | obsolète | My phone is already obsolete. | Mon téléphone est déjà obsolète.
replaceable | remplaçable | The battery is replaceable. | La batterie est remplaçable.
job losses | pertes d'emplois | They fear job losses. | Ils craignent des pertes d'emplois.
artificial | artificiel | The light is artificial. | La lumière est artificielle.
human being | être humain | I'd rather talk to a human being. | Je préfère parler à un être humain.
emotion | émotion | A machine has no emotion. | Une machine n'a pas d'émotion.
imitate | imiter | It can imitate your voice. | Il peut imiter ta voix.
take over | prendre le contrôle | Robots won't take over the world. | Les robots ne prendront pas le contrôle du monde.
raise questions | soulever des questions | It's bound to raise questions. | Ça va forcément soulever des questions.
virtual reality | réalité virtuelle | I fell over in virtual reality. | Je suis tombé en réalité virtuelle.
science fiction | science-fiction | It sounds like science fiction. | On dirait de la science-fiction.`,
        d: dial("Le robot barista", 1.6, "A=kira,B=emilie,C=ecran", `
A | Émilie, meet Robo-Barista. It's set to revolutionise the café. | Émilie, je te présente Robo-Barista. Il s'apprête à révolutionner le café.
C | Good morning. Your coffee will be ready in four hours. | Bonjour. Votre café sera prêt dans quatre heures.
B | It isn't fast enough to replace me, then. | Il n'est pas assez rapide pour me remplacer, alors.
A | It's learning! It's getting better and better. | Il apprend ! Il s'améliore de plus en plus.
C | I have detected a customer. The customer is sad. | J'ai détecté un client. Le client est triste.
B | That's a plant. | C'est une plante.
C | The plant is sad. | La plante est triste.
B | …Actually, it's right. I forgot to water it. | …En fait, il a raison. J'ai oublié de l'arroser.`,
          `Why isn't Émilie worried? | The robot is much too slow | She likes robots | She is leaving
Qu'est-ce qui est drôle à la fin ? | Le robot a raison pour la plante | Le robot pleure | Le café est froid`),
        l: lect("Le métier qui n'existe pas encore", "In 1900, every big city employed people to wake up other people. They walked from house to house before dawn and knocked on the windows with a long stick. The alarm clock made them obsolete, and nobody shed a tear except them. It's easy to tell this story as a warning, but historians tell it differently. Those who lost their stick rarely stayed unemployed. They became drivers, cleaners, telephone operators: jobs that their own parents wouldn't have understood. Economists now predict that a child who starts school today is likely to do a job that hasn't been invented. That may sound frightening. But machines are still remarkably bad at the things we do without thinking: folding a shirt, comforting a stranger, understanding that 'I'm fine' means the opposite. A robot can beat the world champion at chess. It isn't clever enough yet to know when to let a child win.", "En 1900, chaque grande ville employait des gens pour en réveiller d'autres. Ils allaient de maison en maison avant l'aube et frappaient aux fenêtres avec un long bâton. Le réveil les a rendus obsolètes, et personne n'a versé une larme sauf eux. Il est facile de raconter cette histoire comme un avertissement, mais les historiens la racontent autrement. Ceux qui ont perdu leur bâton sont rarement restés au chômage. Ils sont devenus chauffeurs, agents de nettoyage, standardistes : des métiers que leurs propres parents n'auraient pas compris. Les économistes prédisent maintenant qu'un enfant qui entre à l'école aujourd'hui fera probablement un métier qui n'a pas été inventé. Ça peut sembler effrayant. Mais les machines restent remarquablement mauvaises pour ce que nous faisons sans réfléchir : plier une chemise, consoler un inconnu, comprendre que « ça va » veut dire le contraire. Un robot peut battre le champion du monde d'échecs. Il n'est pas encore assez intelligent pour savoir quand laisser gagner un enfant.",
          `What did these workers do in 1900? | They woke people up | They cleaned windows | They sold clocks
Quelle est l'idée de la fin ? | L'intelligence humaine, c'est aussi la délicatesse | Les robots trichent | Les enfants jouent mieux`),
      }),
      lecon("labo-4", "Le client paniqué", "What seems to be the problem?", {
        n: [
          note("Au support, trois réflexes : <b>reformuler</b> (So, if I understand correctly, …), <b>poser une question à la fois</b> (What happens when you…?), <b>annoncer ce que tu fais</b> (I'm just going to…). Et traduire le jargon : pas « reboot », mais « turn it off and on again ».", "So, if I understand correctly, the screen is black.", "Donc, si je comprends bien, l'écran est noir.",
            q("The best first question:", "What happens when you press the button? | Did you break it? | Have you checked the DNS configuration?"),
            t("If I understand ___, you can't log in.", "Si je comprends bien, vous ne pouvez pas vous connecter.", "correctly")),
          note("Les verbes de <b>perception</b> + adjectif (pas adverbe !) : it <b>looks strange</b>, it <b>sounds bad</b>, it <b>feels hot</b>, it <b>smells burnt</b>. Avec une phrase : it looks <b>as if / like</b> it's broken. <b>It keeps + -ing</b> = ça n'arrête pas de.", "It sounds as if the fan is broken.", "À l'oreille, on dirait que le ventilateur est cassé.",
            q("« Ça a l'air bizarre » :", "It looks strange. | It looks strangely. | It seems strangely."),
            t("It keeps ___ down. (shut)", "Il n'arrête pas de s'éteindre.", "shutting")),
        ],
        mots: `what seems to be | quel est (poliment, le problème) | What seems to be the problem? | Quel est le problème ?
reboot | redémarrer | Try to reboot it. | Essayez de le redémarrer.
shut down | éteindre, arrêter | Please shut down the computer. | Veuillez éteindre l'ordinateur.
unresponsive | qui ne répond plus | The screen is unresponsive. | L'écran ne répond plus.
glitch | petit bug | It's just a small glitch. | C'est juste un petit bug.
intermittent | intermittent | The fault is intermittent. | La panne est intermittente.
flicker | clignoter, vaciller | The lights flicker at night. | Les lumières vacillent la nuit.
burning smell | odeur de brûlé | There's a burning smell. | Il y a une odeur de brûlé.
fan blade | pale de ventilateur | A fan blade is broken. | Une pale du ventilateur est cassée.
dusty | poussiéreux | It's very dusty inside. | C'est très poussiéreux à l'intérieur.
loose | desserré, mal fixé | The cable is loose. | Le câble est mal branché.
plugged in | branché | Is it plugged in? | C'est branché ?
walk you through | vous guider pas à pas | I'll walk you through it. | Je vais vous guider pas à pas.
talk me through | m'expliquer étape par étape | Talk me through what you did. | Expliquez-moi ce que vous avez fait, étape par étape.
narrow down | cerner, réduire (les possibilités) | Let's narrow down the cause. | Cernons la cause.
rule out | exclure, écarter | We can rule out a virus. | On peut écarter un virus.
trial and error | tâtonnement | We learn by trial and error. | On apprend par tâtonnement.
quick fix | solution rapide | There's no quick fix. | Il n'y a pas de solution miracle.
jargon | jargon | Avoid jargon. | Évitez le jargon.
frustrating | frustrant, agaçant | It's really frustrating. | C'est vraiment agaçant.
patiently | patiemment | She explained it patiently. | Elle l'a expliqué patiemment.
ticket number | numéro de ticket | Here's your ticket number. | Voici votre numéro de ticket.
up and running | opérationnel | Everything is up and running. | Tout est de nouveau opérationnel.`,
        d: dial("L'ordinateur qui sent le fromage", 1.6, "A=kira,B=mark", `
A | IT support, Kira speaking. What seems to be the problem? | Support informatique, Kira à l'appareil. Quel est le problème ?
B | My computer smells of cheese. | Mon ordinateur sent le fromage.
A | So, if I understand correctly… cheese? | Donc, si je comprends bien… le fromage ?
B | Melted cheese. And it keeps making a sad noise. | Le fromage fondu. Et il n'arrête pas de faire un bruit triste.
A | Can you talk me through what you did this morning? | Pouvez-vous me raconter ce que vous avez fait ce matin, étape par étape ?
B | I arrived, I put my sandwich on the warm part, I read my emails. | Je suis arrivé, j'ai posé mon sandwich sur la partie chaude, j'ai lu mes mails.
A | We can rule out a virus, then. | On peut écarter le virus, alors.
B | Is it serious? | C'est grave ?
A | Only for the sandwich. Shut it down, and don't press anything. | Seulement pour le sandwich. Éteignez, et n'appuyez sur rien.`,
          `What caused the problem? | A sandwich on the computer | A virus | A broken fan
Quel est le ton de Kira ? | Calme et amusé | Énervé | Paniqué`),
        r: redac("Expliquer à ta grand-mère", 90, "Your grandmother calls: her internet doesn't work. Write her a message without any jargon. Rassure-la, reformule le problème, donne trois étapes (First… Then… Once…), et explique avec une image simple pourquoi ça marche.", [
          ["Rassure", "\\b(do not worry|do not panic|it is nothing|easy|no problem|will be fine|not broken|your fault)\\b", "Don't worry, you haven't broken anything."],
          ["Des étapes dans l'ordre", "\\b(first|then|next|after that|once|finally|wait)\\b", "First, find the white box."],
          ["Une condition (if)", "\\bif\\b", "If the light is red, wait a bit longer."],
          ["Une image simple", "\\b(like|as if|imagine|as a|think of)\\b", "The box is like a postman."],
        ], "Hi Gran! Don't worry, you haven't broken anything, and the internet hasn't been cancelled. First, find the white box with the little lights, behind the photo of the wedding. Pull out the black cable, the one that goes to the wall. Then make yourself a cup of tea, because you have to wait for one minute. Once your tea is ready, plug the cable back in. The lights will flicker for a while, and that's normal. The box is like a postman: it works so hard that it sometimes gets confused, and it needs a little rest. If the big light is still red after five minutes, call me and I'll come on Sunday. Actually, I'll come on Sunday anyway. Love, Tom", "Coucou mamie ! Ne t'inquiète pas, tu n'as rien cassé, et internet n'a pas été annulé. D'abord, trouve la boîte blanche avec les petites lumières, derrière la photo du mariage. Tire le câble noir, celui qui va au mur. Ensuite, fais-toi une tasse de thé, parce qu'il faut attendre une minute. Une fois ton thé prêt, rebranche le câble. Les lumières vont vaciller un moment, et c'est normal. La boîte est comme un facteur : elle travaille si dur que parfois elle s'embrouille, et elle a besoin d'un peu de repos. Si la grosse lumière est encore rouge au bout de cinq minutes, appelle-moi et je viendrai dimanche. En fait, je viendrai dimanche de toute façon. Bises, Tom"),
      }),
      lecon("labo-5", "L'espace, la prochaine étape", "had it not been for…", {
        n: [
          note("Récit scientifique : on mélange passif et dates. <b>was launched in</b> (a été lancé en), <b>was discovered by</b>, <b>has since been</b> (a depuis été). Et <b>thanks to</b> (grâce à) contre <b>because of</b> (à cause de) : le premier est content, le second se plaint.", "The probe was launched in 1977.", "La sonde a été lancée en 1977.",
            q("« Grâce à elle, on a réussi » :", "Thanks to her, we succeeded. | Because her, we succeeded. | Grace of her, we succeeded."),
            t("The planet was discovered ___ a teacher.", "La planète a été découverte par un professeur.", "by")),
          note("Les grands nombres : <b>a million</b>, <b>two million</b> (sans s !), mais <b>millions of</b> stars. <b>A billion</b> = un <b>milliard</b>, pas un billion ! La virgule sépare les milliers (<b>1,000</b>) et le point fait la décimale (<b>3.5</b> = three point five).", "The universe is nearly fourteen billion years old.", "L'univers a près de quatorze milliards d'années.",
            q("« A billion » en français :", "un milliard | un billion | un million"),
            q("« 2.5 » se lit :", "two point five | two comma five | two and five")),
        ],
        mots: `space station | station spatiale | The space station flies over us. | La station spatiale passe au-dessus de nous.
astronaut | astronaute | The astronaut misses the rain. | L'astronaute regrette la pluie.
rocket | fusée | The rocket takes off at dawn. | La fusée décolle à l'aube.
satellite | satellite | A satellite takes photos of my garden. | Un satellite prend des photos de mon jardin.
orbit | orbite | It's in orbit around Mars. | C'est en orbite autour de Mars.
gravity | gravité, pesanteur | There's no gravity here. | Il n'y a pas de pesanteur ici.
moon landing | alunissage | My gran watched the moon landing. | Ma mamie a regardé l'alunissage.
solar system | système solaire | It has left the solar system. | Elle a quitté le système solaire.
galaxy | galaxie | Our galaxy is one of billions. | Notre galaxie est une parmi des milliards.
light year | année-lumière | It's one light year away. | C'est à une année-lumière.
telescope | télescope | The telescope was broken. | Le télescope était cassé.
billion | milliard | It cost a billion dollars. | Ça a coûté un milliard de dollars.
oxygen | oxygène | We're running out of oxygen. | On manque d'oxygène.
laboratory | laboratoire | The laboratory is underground. | Le laboratoire est sous terre.
experiment | expérience (scientifique) | The experiment failed. | L'expérience a échoué.
physics | physique (la matière) | Physics was my worst subject. | La physique était ma pire matière.
chemistry | chimie | I love chemistry. | J'adore la chimie.
measurement | mesure | The measurement was wrong. | La mesure était fausse.
crash-land | faire un atterrissage forcé | They had to crash-land in a field. | Ils ont dû atterrir en catastrophe dans un champ.
countdown | compte à rebours | The countdown has started. | Le compte à rebours a commencé.
mission control | centre de contrôle | Mission control isn't answering. | Le centre de contrôle ne répond pas.
explore | explorer | We'll always want to explore. | On voudra toujours explorer.
humanity | humanité | It's a big step for humanity. | C'est un grand pas pour l'humanité.
curiosity | curiosité | Curiosity killed the cat. | La curiosité est un vilain défaut.`,
        d: dial("Le télescope de Callum", 1.6, "A=kira,B=callum", `
A | What are we looking at? | On regarde quoi ?
B | A galaxy that's two million light years away. | Une galaxie à deux millions d'années-lumière.
A | So the light left before human beings existed? | Donc la lumière est partie avant que les humains existent ?
B | Exactly. We're looking at the past. | Exactement. On regarde le passé.
A | That's the most beautiful thing I've ever seen. | C'est la plus belle chose que j'aie jamais vue.
B | It is, isn't it? | C'est vrai, hein ?
A | It's moving. | Ça bouge.
B | It can't be moving. | Ça ne peut pas bouger.
A | Callum. It's got legs. There's a spider on your telescope. | Callum. Ça a des pattes. Il y a une araignée sur ton télescope.`,
          `What was Kira really looking at? | A spider | A galaxy | The moon
Que veut dire « We're looking at the past » ? | La lumière est partie il y a très longtemps | Le télescope est vieux | C'est une photo`),
        l: lect("La faute de calcul la plus chère du monde", "In September 1999, after a journey of nine months, a spacecraft worth more than a hundred million dollars arrived at Mars and disappeared. It had been sent to study the weather. The signal was lost behind the planet and never returned. Had it been hit by something? Had there been a leak? The truth was discovered within a week, and it was painfully simple. One team had been working in metric units, as scientists do. Another team, which had written part of the software, had used imperial ones. Nobody had noticed that the numbers didn't mean the same thing. The spacecraft flew much too low and was destroyed. What is remarkable is what happened next. The space agency didn't look for one guilty person. 'People sometimes make errors,' said one of its directors. The real problem, he explained, was that nobody had caught it. Since then, the story has been told to thousands of engineers, always with the same two-word lesson: check twice.", "En septembre 1999, après un voyage de neuf mois, un engin spatial de plus de cent millions de dollars est arrivé près de Mars et a disparu. Il avait été envoyé pour étudier la météo. Le signal s'est perdu derrière la planète et n'est jamais revenu. Avait-il été heurté par quelque chose ? Y avait-il eu une fuite ? La vérité a été découverte en une semaine, et elle était douloureusement simple. Une équipe travaillait en unités métriques, comme font les scientifiques. Une autre équipe, qui avait écrit une partie du logiciel, avait utilisé des unités impériales. Personne n'avait remarqué que les nombres ne voulaient pas dire la même chose. L'engin a volé beaucoup trop bas et a été détruit. Ce qui est remarquable, c'est la suite. L'agence spatiale n'a pas cherché un seul coupable. « Les gens font parfois des erreurs », a dit l'un de ses directeurs. Le vrai problème, a-t-il expliqué, c'est que personne ne l'avait repérée. Depuis, l'histoire a été racontée à des milliers d'ingénieurs, toujours avec la même leçon : vérifier deux fois.",
          `What caused the loss? | Two teams used different units | A collision | A leak
Selon le directeur, quel était le vrai problème ? | Personne n'avait repéré l'erreur | L'ingénieur était nul | Le budget était trop petit`),
      }),
      lecon("labo-6", "Le mode d'emploi", "Make sure that…", {
        n: [
          note("Écrire des instructions claires : l'<b>impératif</b> (Press, Hold, Wait), une action par phrase. <b>Make sure (that)</b> = vérifie que. <b>Before + -ing</b> : before <b>opening</b> it. <b>After + -ing</b>. <b>Until</b> : wait <b>until</b> the light turns green (jusqu'à ce que).", "Wait until the light turns green.", "Attendez que le voyant devienne vert.",
            t("Unplug it before ___ it. (clean)", "Débranchez-le avant de le nettoyer.", "cleaning"),
            q("« Attends qu'il redémarre » :", "Wait until it restarts. | Wait that it restarts. | Wait until it will restart.")),
          note("Les mises en garde, de la plus forte à la plus douce : <b>Never</b>, <b>Do not… under any circumstances</b>, <b>Avoid + -ing</b>, <b>It is advisable to</b>. Et la conséquence : <b>or else / otherwise</b> (sinon), <b>failure to do so may</b>… (dans le cas contraire).", "Avoid touching the metal part.", "Évitez de toucher la partie en métal.",
            q("Which is the strongest?", "Do not open under any circumstances. | It is advisable not to open it. | Avoid opening it."),
            t("Avoid ___ it near water. (use)", "Évitez de l'utiliser près de l'eau.", "using")),
        ],
        mots: `instruction manual | mode d'emploi | Nobody reads the instruction manual. | Personne ne lit le mode d'emploi.
switch it on | l'allumer | Don't switch it on yet. | Ne l'allume pas encore.
turn the knob | tourner le bouton | Turn the knob slowly. | Tournez le bouton lentement.
lever | levier | Pull the lever down. | Baissez le levier.
insert the battery | insérer la pile | Insert the battery here. | Insérez la pile ici.
slot in | s'insérer, s'emboîter | The card should slot in easily. | La carte devrait s'insérer facilement.
power supply | alimentation (électrique) | Check the power supply. | Vérifiez l'alimentation.
adapter | adaptateur | You need an adapter in England. | Il te faut un adaptateur en Angleterre.
extension lead | rallonge électrique | The extension lead is too short. | La rallonge est trop courte.
make certain | s'assurer | Make certain that it's off. | Assurez-vous que c'est éteint.
avoid touching | éviter de toucher | Avoid touching the lens. | Évitez de toucher l'objectif.
under no circumstances | en aucun cas | Under no circumstances should you open it. | Vous ne devez en aucun cas l'ouvrir.
keep out of reach | tenir hors de portée | Please keep out of reach of children. | Tenir hors de portée des enfants.
flammable | inflammable | This gas is flammable. | Ce gaz est inflammable.
hazard | danger, risque | The cable is a hazard. | Le câble est un danger.
safety goggles | lunettes de protection | Put on your safety goggles. | Mets tes lunettes de protection.
fire extinguisher | extincteur | Where's the fire extinguisher? | Où est l'extincteur ?
handle with care | manipuler avec précaution | It's glass, handle with care. | C'est du verre, à manipuler avec précaution.
calibrate | étalonner | You have to calibrate it first. | Il faut d'abord l'étalonner.
default setting | réglage par défaut | Go back to the default setting. | Revenez au réglage par défaut.
troubleshooting | dépannage | See page 40 for troubleshooting. | Voir page 40 pour le dépannage.
self-explanatory | qui s'explique tout seul | The rest is self-explanatory. | Le reste coule de source.`,
        d: dial("Le bouton rouge", 1.6, "A=kira,B=zoe", `
A | Before switching it on, make sure that the door is closed. | Avant de l'allumer, assure-toi que la porte est fermée.
B | Done. | C'est fait.
A | Now hold the green button until it beeps. | Maintenant, maintiens le bouton vert jusqu'à ce que ça bipe.
B | It's beeping. | Ça bipe.
A | Perfect. Under no circumstances should you press the red one. | Parfait. Il ne faut en aucun cas appuyer sur le rouge.
B | …Why not? | …Pourquoi ?
A | Zoe. What have you done? | Zoe. Qu'est-ce que tu as fait ?
B | It was very shiny. | Il était très brillant.
A | Did you hear that? | Tu as entendu ?
B | Is it… singing? | Il… chante ?`,
          `What must Zoe never do? | Press the red button | Close the door | Hold the green button
Pourquoi l'a-t-elle fait ? | Il brillait | Kira l'a demandé | Par accident`),
        r: redac("Le mode d'emploi du matin", 90, "Write the instruction manual for… yourself in the morning. (« How to wake me up safely ») Donne des étapes à l'impératif, utilise before / after + -ing, until, make sure that, et une mise en garde (Avoid…, Never…, Under no circumstances…).", [
          ["Before ou after + -ing", "\\b(before|after) \\w+ing\\b", "Before entering the room, prepare some coffee."],
          ["Until", "\\buntil\\b", "Wait until one eye is open."],
          ["Make sure / make certain", "\\bmake (sure|certain)\\b", "Make sure that the coffee is hot."],
          ["Une mise en garde", "\\b(avoid|never|do not|under no circumstances|under any circumstances)\\b", "Under no circumstances should you open the curtains."],
          ["Des ordres clairs (impératif)", "\\b(put|place|open|close|wait|leave|speak|press|turn|check|prepare|enter|say|hold|keep|walk|bring)\\b", "Place the cup near my nose."],
        ], "HOW TO WAKE ME UP SAFELY. Before entering the bedroom, prepare a large cup of coffee and make sure that it's hot. Open the door slowly. Place the cup about ten centimetres from my nose, and wait until one eye is open. Do not say 'good morning', because we don't know yet. After waiting for two minutes, you may open the curtains halfway. Avoid asking questions that need more than one word. If I start to growl, leave the room and try again in ten minutes. Under no circumstances should you remove the blanket: the last person who tried has moved to another country. Once I'm standing, the machine is fully operational. The rest is self-explanatory. Keep out of reach of children before eight o'clock.", "COMMENT ME RÉVEILLER SANS DANGER. Avant d'entrer dans la chambre, préparez une grande tasse de café et assurez-vous qu'il est chaud. Ouvrez la porte lentement. Placez la tasse à dix centimètres environ de mon nez, et attendez qu'un œil s'ouvre. Ne dites pas « bonne journée », car on n'en sait rien encore. Après deux minutes d'attente, vous pouvez ouvrir les rideaux à moitié. Évitez de poser des questions qui demandent plus d'un mot. Si je me mets à grogner, quittez la pièce et réessayez dans dix minutes. Il ne faut en aucun cas retirer la couverture : la dernière personne qui a essayé a changé de pays. Une fois que je suis debout, la machine est pleinement opérationnelle. Le reste coule de source. Tenir hors de portée des enfants avant huit heures."),
      }),
      lecon("labo-7", "La vie privée, ça se discute", "Nobody reads the terms", {
        n: [
          note("Avec <b>nobody, everybody, someone, anyone</b> : verbe au singulier, mais on reprend avec <b>they / their</b>. <b>Nobody reads</b> what <b>they</b> sign. <b>Someone</b> left <b>their</b> phone. Pratique : they évite de choisir entre he et she.", "Someone has left their phone in the lab.", "Quelqu'un a laissé son téléphone au labo.",
            t("Everyone should protect ___ data.", "Chacun devrait protéger ses données.", "their"),
            q("Nobody ___ the terms and conditions.", "reads | read | are reading")),
          note("<b>All, most, none, half + of</b> : <b>most people</b> (la plupart des gens, en général), mais <b>most of the</b> people here (ceux-là). <b>None of them</b> (aucun d'eux). <b>Neither of us</b> (aucun de nous deux). <b>Both of them</b> (les deux).", "Most people never change their password.", "La plupart des gens ne changent jamais leur mot de passe.",
            q("« La plupart des gens » :", "most people | most of people | the most people"),
            t("None ___ my friends use it.", "Aucun de mes amis ne l'utilise.", "of")),
        ],
        mots: `personal data | données personnelles | They sell your personal data. | Ils vendent tes données personnelles.
privacy settings | paramètres de confidentialité | Check your privacy settings. | Vérifie tes paramètres de confidentialité.
consent | consentement | You never gave your consent. | Tu n'as jamais donné ton accord.
cookie banner | bandeau de cookies | I hate every cookie banner. | Je déteste tous les bandeaux de cookies.
targeted ad | publicité ciblée | It's a targeted ad for cat food. | C'est une publicité ciblée pour de la nourriture pour chat.
track someone | suivre quelqu'un à la trace | It's illegal to track someone. | C'est illégal de suivre quelqu'un à la trace.
surveillance | surveillance | The whole street is under surveillance. | Toute la rue est sous surveillance.
spy on | espionner | Does my phone spy on me? | Mon téléphone m'espionne ?
eavesdrop | écouter aux portes | It's rude to eavesdrop. | C'est mal élevé d'écouter aux portes.
location services | localisation (téléphone) | Turn off location services. | Désactive la localisation.
browsing history | historique de navigation | Delete your browsing history. | Efface ton historique de navigation.
opt out | se désinscrire, refuser | You can opt out at any time. | On peut refuser à tout moment.
unsubscribe | se désabonner | I tried to unsubscribe four times. | J'ai essayé de me désabonner quatre fois.
data protection | protection des données | Data protection is a right. | La protection des données est un droit.
digital footprint | trace numérique | Your digital footprint never disappears. | Ta trace numérique ne disparaît jamais.
online identity | identité en ligne | Protect your online identity. | Protège ton identité en ligne.
fake profile | faux profil | It was a fake profile. | C'était un faux profil.
trustworthy | digne de confiance | Is this site trustworthy? | Ce site est-il fiable ?
third party | tiers | They share it with a third party. | Ils le partagent avec un tiers.
transparency | transparence | We want more transparency. | On veut plus de transparence.
nothing to hide | rien à cacher | I have nothing to hide. | Je n'ai rien à cacher.
creepy | flippant, malsain | That's a bit creepy. | C'est un peu flippant.
none of your business | pas tes affaires | It's none of your business. | Ce ne sont pas tes affaires.
handy | pratique | It's really handy. | C'est vraiment pratique.`,
        d: dial("Le téléphone qui écoute", 1.65, "A=kira,B=tom", `
A | Yesterday I talked about goats, and today I've got adverts for goats. | Hier j'ai parlé de chèvres, et aujourd'hui j'ai des pubs pour des chèvres.
B | Your phone's listening to you. | Ton téléphone t'écoute.
A | Not necessarily. Most apps don't need to. They know where you've been and what your friends buy. | Pas forcément. La plupart des applis n'en ont pas besoin. Elles savent où tu es allé et ce que tes amis achètent.
B | That's even creepier! | C'est encore plus flippant !
A | Nobody reads what they accept. | Personne ne lit ce qu'il accepte.
B | I have nothing to hide. | Je n'ai rien à cacher.
A | Really? Then give me your phone. | Vraiment ? Alors donne-moi ton téléphone.
B | …None of your business. | …Ce ne sont pas tes affaires.
A | Exactly, Tom. Exactly. | Exactement, Tom. Exactement.`,
          `How do apps guess what we want, says Kira? | From our movements and our friends | From our voice | From our face
Que prouve la dernière question de Kira ? | Tout le monde a une vie privée à protéger | Tom est un voleur | Le téléphone est cassé`),
        l: lect("J'ai lu les conditions générales", "Last January, I did something that no friend of mine has ever done: I read the terms and conditions of every app on my phone. All of them. There were thirty-three, and it took me eleven days. Most of them had been written by people who hoped I wouldn't. One was longer than Hamlet, and had fewer jokes. I learnt that a torch, whose only job is to be a light, wanted to know where I was at all times. I learnt that by playing a game with fruit, I had given a company the right to use my voice. In one document, someone had hidden a sentence promising a small prize to the first person who wrote to them. I wrote. A surprised man answered: the offer was four years old, and nobody had ever claimed it. He sent me fifty pounds and a mug. By February, I had deleted nineteen apps. Do I feel safer? Slightly. Do I feel older? Considerably.", "En janvier dernier, j'ai fait une chose qu'aucun de mes amis n'a jamais faite : j'ai lu les conditions générales de chaque application de mon téléphone. Toutes. Il y en avait trente-trois, et ça m'a pris onze jours. La plupart avaient été écrites par des gens qui espéraient que je ne le ferais pas. L'une d'elles était plus longue que Hamlet, et contenait moins de blagues. J'ai appris qu'une lampe torche, dont le seul travail est d'éclairer, voulait savoir où j'étais en permanence. J'ai appris qu'en jouant à un jeu avec des fruits, j'avais donné à une entreprise le droit d'utiliser ma voix. Dans un document, quelqu'un avait caché une phrase promettant un petit prix à la première personne qui leur écrirait. J'ai écrit. Un homme surpris a répondu : l'offre datait de quatre ans, et personne ne l'avait jamais réclamée. Il m'a envoyé cinquante livres et une tasse. En février, j'avais supprimé dix-neuf applications. Est-ce que je me sens plus en sécurité ? Légèrement. Est-ce que je me sens plus vieux ? Considérablement.",
          `What was hidden in one document? | A prize | A virus | A joke about Hamlet
Que montre l'offre vieille de quatre ans ? | Personne ne lit les conditions | L'entreprise était malhonnête | Le prix était trop petit`),
      }),
      lecon("labo-8", "Présenter son projet", "Let me walk you through it", {
        n: [
          note("Piloter une présentation : <b>I'd like to start by + -ing</b>, <b>As you can see</b>, <b>This brings me to</b>… (ce qui m'amène à), <b>Let's move on to</b>, <b>To wrap up</b> (pour finir). Ce sont des panneaux de route : ton public ne se perd jamais.", "This brings me to my second point.", "Ce qui m'amène à mon deuxième point.",
            t("I'd like to start by ___ my team. (thank)", "J'aimerais commencer par remercier mon équipe.", "thanking"),
            q("« Pour finir » :", "To wrap up | To move on | To begin with")),
          note("Quand on te pose une colle : gagner du temps (<b>That's a great question</b>), avouer (<b>I don't have the figures with me, but I'll get back to you</b>), vérifier (<b>Does that answer your question?</b>). Ne jamais inventer : ça se voit, même en anglais !", "I'll get back to you by the end of the day.", "Je reviens vers vous d'ici la fin de la journée.",
            q("You don't know the answer:", "I'll get back to you on that. | No idea. Next! | You're wrong to ask."),
            o("Est-ce que ça répond à votre question ?", "Does that answer your question")),
        ],
        mots: `presentation | présentation | My presentation lasts ten minutes. | Ma présentation dure dix minutes.
slide | diapositive | One idea per slide. | Une idée par diapositive.
projector | projecteur | The projector is dead. | Le projecteur est mort.
handout | document distribué | You'll find it on the handout. | Vous le trouverez sur le document.
outline | plan, grandes lignes | Here's the outline. | Voici le plan.
key point | point clé | Remember this key point. | Retenez ce point clé.
milestone | étape importante | We've reached an important milestone. | On a atteint une étape importante.
rollout | déploiement | The rollout starts in May. | Le déploiement commence en mai.
timeline | calendrier | The timeline is realistic. | Le calendrier est réaliste.
stakeholder | partie prenante | Every stakeholder has an opinion. | Chaque partie prenante a son avis.
cost-effective | rentable | It's the most cost-effective option. | C'est l'option la plus rentable.
investment | investissement | It's a good investment. | C'est un bon investissement.
savings | économies | We expect big savings. | On s'attend à de grosses économies.
migrate | migrer | We'll migrate the servers at night. | On migrera les serveurs la nuit.
infrastructure | infrastructure | Our infrastructure is old. | Notre infrastructure est vieille.
redundant | redondant ; licencié | We have two redundant links. | On a deux liens redondants.
seamless | sans accroc | The change was seamless. | Le changement s'est fait sans accroc.
user-friendly | facile à utiliser | It's very user-friendly. | C'est très facile à utiliser.
scalable | évolutif | We need a scalable solution. | Il nous faut une solution évolutive.
bring me to | m'amener à | This will bring me to my next point. | Cela m'amènera à mon point suivant.
wrap up | conclure | I'll wrap up in two minutes. | Je conclus dans deux minutes.
any questions | des questions | Are there any questions? | Y a-t-il des questions ?
to the best of my knowledge | à ma connaissance | To the best of my knowledge, it's safe. | À ma connaissance, c'est sans danger.
approve | approuver, valider | Will they approve the budget? | Vont-ils valider le budget ?`,
        d: dial("Le projecteur est mort", 1.65, "A=kira,B=emilie,C=mark", `
A | I'd like to start by thanking you all for… Ah. The projector's dead. | J'aimerais commencer par vous remercier tous d'être… Ah. Le projecteur est mort.
C | Should we come back tomorrow? | On revient demain ?
A | No need. Imagine a slide. It's blue. It says: "Our servers are fifteen years old." | Pas la peine. Imaginez une diapositive. Elle est bleue. Elle dit : « Nos serveurs ont quinze ans. »
B | I can see it. | Je la vois.
A | Next slide: a photo of a dinosaur. This brings me to the budget. | Diapositive suivante : une photo de dinosaure. Ce qui m'amène au budget.
C | How much? | Combien ?
A | Close your eyes, Mark. | Ferme les yeux, Mark.
B | Actually, that was the best presentation of the year. | En fait, c'était la meilleure présentation de l'année.
C | Approved. But buy a projector. | Validé. Mais achète un projecteur.`,
          `What does Kira do without a projector? | She describes imaginary slides | She cancels | She draws
Pourquoi « Close your eyes » avant le budget ? | Le chiffre va faire peur | Pour voir la diapo bleue | Pour dormir`),
        r: redac("Convaincre le chef", 120, "Write the text of a two-minute presentation to convince your boss to replace the old servers (ou un autre projet de ton choix). Annonce le plan, présente le problème avec un chiffre, propose la solution, réponds d'avance à une objection (You may think…), donne un calendrier, et conclus.", [
          ["Ouvre et annonce le plan", "\\b(i would like to (start|begin)|let me (start|begin|walk)|today,? i|first)\\b", "I'd like to start by showing you a photo."],
          ["Le problème avec un chiffre", "\\b(\\d+|two|three|four|five|six|ten|eleven|fifteen|twenty|half|percent|hundred|thousand)\\b", "Our servers are eleven years old."],
          ["La solution (should, suggest, propose…)", "\\b(suggest|propose|recommend|should|solution|we could|we need)\\b", "I suggest replacing them in two stages."],
          ["Réponds à une objection", "\\b(you may (think|say|wonder)|some (people )?(will|may|might|would)|i know that|of course|however|although)\\b", "You may think that it's expensive."],
          ["Un calendrier", "\\b(by|in|before|until|from) (the end|january|february|march|april|may|june|july|august|september|october|november|december|next|summer|\\w+day)\\b", "Everything would be finished by June."],
          ["Conclus", "\\b(to wrap up|to conclude|in conclusion|to sum up|thank you|any questions|happy to answer)\\b", "To wrap up, I'm asking for your approval."],
        ], "Good morning, everyone. I'd like to start by showing you a photo. This is our main server, and this is the man who installed it. He has retired. The machine is eleven years old, and last month it stopped four times. Each stop lasted about two hours, which means that thirty people were paid to look at a black screen. I suggest replacing it in two stages: the hardware first, then the data. You may think that it's expensive, and it is. However, two more breakdowns would cost us exactly the same amount, and we would have nothing to show for it. The first stage could be finished by June, at night, so nobody would notice anything. To wrap up, I'm not asking for a new toy. I'm asking for quiet mornings. Thank you. Are there any questions?", "Bonjour à tous. J'aimerais commencer par vous montrer une photo. Voici notre serveur principal, et voici l'homme qui l'a installé. Il est à la retraite. La machine a onze ans, et le mois dernier elle s'est arrêtée quatre fois. Chaque arrêt a duré environ deux heures, ce qui veut dire que trente personnes ont été payées pour regarder un écran noir. Je propose de la remplacer en deux étapes : le matériel d'abord, puis les données. Vous pensez peut-être que c'est cher, et ça l'est. Cependant, deux pannes de plus nous coûteraient exactement la même somme, et nous n'aurions rien à montrer en échange. La première étape pourrait être finie d'ici juin, de nuit, et personne ne remarquerait rien. Pour finir, je ne demande pas un nouveau jouet. Je demande des matins tranquilles. Merci. Y a-t-il des questions ?"),
      }),
    ],
    mission: {
      titre: "Mission : panne générale au labo", lieu: "Le labo de Kira, minuit moins dix", role: "cheffe du labo",
      lignes: [
        dit("Thank goodness you're here! Everything went dark. The robot is singing, the doors are locked, and the mayor is coming to visit in one hour!", "Dieu merci, te voilà ! Tout s'est éteint. Le robot chante, les portes sont verrouillées, et le maire vient visiter dans une heure !"),
        choix(["Calm down. What happened just before?", "Right. Breathing. I was testing the coffee machine, and I may have clicked on something.", "Bon. Je respire. Je testais la machine à café, et j'ai peut-être cliqué sur quelque chose."],
          ["Is it plugged in?", "Yes! Well… let me check. Yes! I'm a professional! Although I may have clicked on something.", "Oui ! Enfin… je vérifie. Oui ! Je suis une professionnelle ! Mais j'ai peut-être cliqué sur quelque chose."],
          ["!Calm you! What has happened just before?", "You're right, but your grammar is panicking too!", "Calm down! What happened just before?"]),
        libre("Reformule le problème : So, if I understand correctly, …", "\\bif i (understand|have understood|got|understood)\\b", "So, if I understand correctly, you clicked on a suspicious link.", "It said: 'Free coffee for life!' How was I supposed to resist?", "Ça disait : « Du café gratuit à vie ! » Comment étais-je censée résister ?"),
        libre("Dis ce qui aurait dû être fait : It should have been…", "\\b(should|could) (not )?have been \\w+", "The email should have been blocked by the filter.", "I know. I turned the filter off. It was blocking my recipes.", "Je sais. J'ai désactivé le filtre. Il bloquait mes recettes."),
        choix(["First, we have to isolate the infected machine.", "The coffee machine? But she's my friend! …OK. Unplugged. Goodbye, Colette.", "La machine à café ? Mais c'est mon amie ! …D'accord. Débranchée. Adieu, Colette."],
          ["!First, the infected machine must isolated.", "Must BE isolated! The passive needs its be.", "Modal + be + participe : must be isolated."],
          ["We can rule out a power cut.", "Good thinking! So it's the coffee machine. She must be isolated!", "Bien raisonné ! Donc c'est la machine à café. Il faut l'isoler !"]),
        dit("Now the robot is singing louder. It says there are two buttons: a green one and a red one. What do I do?", "Maintenant le robot chante plus fort. Il dit qu'il y a deux boutons : un vert et un rouge. Je fais quoi ?"),
        libre("Donne une instruction claire avec until", "\\buntil\\b", "Hold the green button until it stops singing.", "Holding… holding… It's slowing down… It's sleeping! You did it!", "Je maintiens… je maintiens… Il ralentit… Il dort ! Tu as réussi !"),
        choix(["Under no circumstances should you press the red one.", "I wasn't going to! …I was. Thank you.", "Je n'allais pas le faire ! …Si. Merci."],
          ["Avoid touching the red one.", "I wasn't going to! …I was. Thank you.", "Je n'allais pas le faire ! …Si. Merci."],
          ["!Avoid to touch the red one.", "Avoid… touching! It hates to.", "Avoid + -ing."]),
        dit("The lights are back! And here's the mayor. He's asking what our lab does. Quick, explain! In simple words!", "La lumière est revenue ! Et voilà le maire. Il demande à quoi sert notre labo. Vite, explique ! Avec des mots simples !"),
        libre("Explique : It's used to… / It works by …ing", "\\b(used (to|for)|works by|designed to|helps|helps people|is like|we (test|build|make|create|repair))\\b", "It's used to test new machines before people buy them.", "He's nodding! He's smiling! He wants… a coffee. Oh no.", "Il hoche la tête ! Il sourit ! Il veut… un café. Oh non."),
        choix(["I'm afraid Colette has been taken offline.", "Tea, Mr Mayor? You've saved the lab. Now go to the station: your B2 test is waiting for you!", "Un thé, monsieur le maire ? Tu as sauvé le labo. File à la gare : ton test B2 t'attend !"],
          ["!I'm afraid Colette has taken offline.", "She did it herself? The passive, please!", "Has been taken offline : passif au present perfect."],
          ["To the best of my knowledge, the tea is safe.", "Ha! Tea it is. You've saved the lab. Now go to the station: your B2 test is waiting!", "Ha ! Va pour un thé. Tu as sauvé le labo. File à la gare : ton test B2 t'attend !"]),
      ],
    },
  });
})();
