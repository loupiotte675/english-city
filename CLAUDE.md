# English City : règles du projet

À lire et appliquer à chaque session.

## Qui j'apprends
- Vrai débutant, je repars de zéro. Objectif : B2, puis C1 (regarder une série sans sous-titres).
- Cap : l'appli d'anglais la plus complète possible, meilleure que Duolingo et les autres.
- Surtout sur téléphone Android, 15 à 30 minutes par jour.
- Priorités : 1) lire et écrire, 2) écouter (but final : regarder une série sans sous-titres), 3) parler en dernier.

## Le concept (validé)
- **5 villes, une par niveau, reliées par le train** (passer de niveau = prendre le train), environ 45 quartiers en tout. Définies dans `contenu/villes.js`.
  - A1 Rosebury : café, gare, boutique, supermarché, la rue (chemin, transports), hôtel, restaurant, météo et saisons.
  - A2 Maplewood : appartement, médecin, banque, poste, salle de sport, voyage et aéroport, fête entre amis.
  - B1 Harbourton : bureau, appels et mails pro, dépannage, raconter ses vacances, location de voiture, les infos.
  - B2 Brightwell : cinéma, séries, débats et opinions, actualités, entretien d'embauche, technologie.
  - C1 Studio City : humour et sous-entendus, accents (UK, US, Australie…), argot, expressions, podcasts, puis BOSS FINAL au Studio TV.
- Chaque quartier = une situation de la vie. **5 à 8 leçons de 5 min**, puis une mission (vraie conversation avec la guide). La mission ouvre le quartier suivant.
- **Fin de chaque ville : test de niveau** (gare centrale), avec un niveau estimé affiché clairement (« tu es A1 »). À 70 % on valide, et le train mène à la ville suivante.
- Boss final : un épisode de série regardé sans sous-titres (le Studio TV, C1).
- Guides : seulement Émilie et Kira, dans les 5 villes, de A1 à C1. Elles jouent plusieurs rôles en gardant leur caractère, leur visage et leur voix (voir « Les 2 guides »).

## Le contenu
- Du vrai contenu, pas une coquille vide. On avance par vagues ; on finit une vague avant d'en lancer une autre.
- Vague 1 (faite) : 3 quartiers A1 (Café, Gare, Boutique), dans `contenu/quartiers.js`.
- Vague 2 (faite) : toute la ville A1 : 8 quartiers, 40 leçons, 8 missions, 614 mots, test de niveau A1. Contenu compact dans `contenu/a1-*.js`.
- Vague 3 (faite) : toute la ville A2 : 7 quartiers, 42 leçons, 7 missions, 840 mots (1 454 en tout), 21 petits textes à écrire, test de niveau A2. Contenu dans `contenu/a2-*.js` (voix des figurants dans `a2-base.js`).
- Vague 4 (faite) : B1 Harbourton, 6 quartiers, 48 leçons, 1 056 mots. Vague 5 (faite) : B2 Brightwell, 6 quartiers, 48 leçons, 1 095 mots. Vague 6 (faite) : C1 Studio City, 5 quartiers, 40 leçons, 900 mots, puis le boss final et le test C1.
- En tout : 33 quartiers, 218 leçons, 5 tests, 65 chapitres, 22 épisodes, le boss, 154 packs. **8 040 mots** : 4 505 dans les leçons, 455 dans les histoires, 3 080 dans les packs (compte donné par `outils/construire.mjs`, additionner les trois lignes).
- **Les 3 passages** (faits, 1er janvier 2027, A1 à C1) : chaque leçon se fait trois fois, plus dure à chaque fois. 1 « Découvrir » (la leçon), 2 « S'entraîner » (conseillé 2 jours après : mêmes mots, autres phrases), 3 « Se débrouiller » (4 jours après : répondre, traduire, doubler un personnage du dialogue). Une étoile par passage, à partir de 60 %. Rien n'est bloqué, et jamais plus de 2 passages conseillés par jour. En tout : 218 leçons + 436 passages = 654, et 32 **missions difficiles** (une par quartier, sauf le Studio : autre conversation, texte flou, aucune réponse proposée).
  - Contenu : `contenu/passages-*.js`, 6 phrases neuves et 3 questions par leçon (`? question | traduction | ce que je dois répondre | modèle | mots à trouver`, avec + = et, / = ou). Exercices fabriqués par `passage2` et `passage3` (`lecons.js`), toujours dans le même ordre. Nouvelle leçon ou nouveau quartier : écrire aussi ses passages, `construire.mjs` refuse sinon.
  - Réponses libres : elles sont jugées sur les mots à trouver (`contient`), puis le modèle s'affiche. Si ma phrase est juste mais différente, bouton « J'ai dit la même chose autrement ». Ne jamais traiter une bonne réponse comme une faute sans recours.
  - Progression : `D.passages` (« cafe-1/2 », « cafe-1/3 », « mission/cafe »). Sons : paquets « <quartier>-plus ».
  - **Entraînement sans fin** (`#/sans-fin`, Révision) : séries de 12 exercices tirés au hasard des leçons finies (`serieSansFin`, `exercice` dans `lecons.js`), aucune phrase nouvelle, donc aucun son à enregistrer. Les phrases ratées partout dans l'appli (`D.erreurs`) y reviennent en premier, jusqu'à deux réussites.
  - **Programme du jour** (accueil) : réviser, un passage à faire, avancer. Je n'ai qu'à suivre.
- **Histoires** (onglet, `histoires.js`) : « Level One », le roman (plan complet dans `ROMAN.md`, textes dans `contenu/roman-*.js`, un chapitre par jour), et « The Night Desk », la série à écouter (`contenu/serie-*.js`). Mots à toucher : traductions dans `contenu/lexique.js` (fabriqué ; compléter `outils/lexique-manuel.txt`). Boss final : `contenu/c1-studio.js`, épisode long sans texte, 70 % pour gagner.
- **Packs de mots** (Révision, `packs.js`, `contenu/packs-*.js`) : 20 mots par thème, ouverts avec la ville du même niveau. Aucun mot déjà pris ailleurs, pas de variantes (work, works = 1).
- **Mes séries** (`videos.js`) : une vidéo du téléphone avec ses sous-titres .srt ou .vtt. Rien n'est envoyé. Traductions : lexique + `contenu/dico-fr.js` (fabriqué).
- **Vocabulaire : objectif 8 000 mots** (familles de mots). Repères : A1 ≈ 600, A2 ≈ 1 500, B1 ≈ 2 500, B2 ≈ 4 000, C1 ≈ 8 000. Ordre de fréquence : les 2 000 mots les plus courants d'abord.
- **15 à 20 nouveaux mots par leçon, toujours dans une phrase** (jamais un mot isolé) : chaque mot a sa phrase d'exemple et sa traduction. Pas de doublon d'un mot entre deux leçons (le carnet est indexé par le mot anglais).
- Grammaire expliquée simplement en français, avec une progression qui suit le CECRL, pas seulement « devine ».
- Vrai écrit : réponses tapées, dictées, phrases à remettre dans l'ordre, et petits textes à écrire dès A2 (corrigés avec des explications).
- Vraie écoute : dialogues naturels de plus en plus rapides, plusieurs voix et accents (`window.VOIX`), bouton lent, transcription cachée qu'on peut afficher après.
- Lectures : petits textes, puis articles, puis scripts de scènes de série écrits pour l'appli (jamais de contenu copié).
- À partir de B1 : des « épisodes » écrits pour l'appli, avec des personnages récurrents, à écouter sans texte, puis questions de compréhension (entraînement pour le boss).
- Parler (dès A1) : 2 phrases à dire au micro par leçon (étape `parler`, placée toute seule par `ajouterOral`), et « Parler : 5 phrases » dans Révision. Mots reconnus en vert, les autres en orange, on réessaie sans pénalité : l'oral ne compte jamais dans le score. Reconnaissance vocale de Chrome (`Reco`), donc internet ; en silencieux, hors ligne ou sur « Je ne peux pas parler », la phrase se fait à l'écrit.
- Simulateur de situations : vraies conversations à choix et à écrire (commander, réserver, se plaindre, appeler un support…) : ce sont les missions.
- Chaque notion est expliquée simplement en français, comme à un enfant de 11 ans, avec un exemple de la vie courante.
- Je trouve les réponses moi-même (écrire, dictée, remettre dans l'ordre, compléter) au lieu de recopier.
- Audio : de vraies voix enregistrées, de A1 à C1 (voir « Les voix »), la synthèse du téléphone (speechSynthesis) en secours. Toujours réécoutable, avec un bouton « lent ».
- **Mode silencieux** (haut-parleur à l'accueil, dans les leçons et missions, et Réglages) : je ne peux pas toujours parler ni écouter. Tout doit rester faisable sans son ni micro : tout nouvel exercice d'écoute ou de parole a sa version à lire ou à écrire (`muet()` dans app.js ; `muet: { consigne, texte }` sur une étape si le texte seul donnerait la réponse).
- Révision du vocabulaire façon Anki, mais en jeu (répétition espacée, boîtes 0 à 7, intervalles 0-1-2-4-8-16-32-64 jours). Les mots d'une leçon entrent dans le carnet quand on la termine. Plus un mot est connu, plus l'exercice demande de le produire soi-même.
- Les exercices ratés reviennent une fois à la fin de la leçon.

## Les 2 guides
Elles me parlent dans des bulles qui s'écrivent, apparaissent en rebondissant, respirent doucement, clignent des yeux et réagissent (saut + étincelles si je réussis, petit hochement si je me trompe). Elles ne doivent jamais avoir l'air figées.
- **Émilie** : barista au Café des Roses (quartier 1). Blonde, joyeuse, chaleureuse. Couleur corail #ff7a59. Voix en-GB, un peu aiguë.
- **Kira** : la coach, longs cheveux bruns, elle connaît toute la ville : accueil, révisions, défis de la semaine, mode flemme. Couleur verte #1fa37e. Voix en-GB.

Depuis le 30 décembre 2026, il n'y a plus que deux guides : Émilie a repris tous les rôles de Kristen (avant : Manon), Kira ceux de Bell (avant : Méghane). Ne jamais les faire revenir, ni dans les images, ni dans les textes, ni dans les voix.

Photos : `img/guides/emilie.jpg`, `kira.jpg` (photos libres de droits, carrées, visage centré, 600 px). Avec une photo, la guide respire, rebondit, réagit et cligne des yeux (paupières posées sur ses yeux ; position réglable par guide avec `yeux: { g: [x%, y%], d: [x%, y%], l: largeur %, a: inclinaison }` dans `GUIDES`). Crédits obligatoires dans `credits.js`.

### Leurs rôles
- Émilie : café, gare, hôtel, restaurant (A1) ; appartement, médecin, banque, poste (A2) ; appels, location (B1) ; cinéma, actualités, entretien (B2) ; humour, bar, radio (C1).
- Kira : boutique, supermarché, rue, météo (A1) ; sport, aéroport (A2) ; bureau, atelier, plage, infos (B1) ; séries, débat, labo (B2) ; accents, argot (C1).
- Toutes les deux ensemble à la fête (A2) et au Studio (C1) : `guides: [...]` sur le quartier, `par("kira", …)` pour faire parler l'une d'elles dans la mission.
- Dans un même dialogue, jamais deux fois la même guide : la deuxième voix est l'autre guide ou un figurant.
- Elles ont pris le train avec moi : elles parlent de ce qu'on a vécu dans les villes d'avant. Quand l'une change de rôle, elle le dit avec humour, en anglais simple (« Yes, it's me again! Today, I'm your doctor. »).
- L'anglais reste celui de tous les jours : ce qu'on dit vraiment, pas des phrases de manuel.

### Aucun visage dessiné
- À l'écran, uniquement les vraies photos des guides. Aucun portrait illustré, aucun avatar. Si une photo ne charge pas : le prénom sur un rond de couleur.
- Les autres personnes des dialogues ont un prénom et une voix, sans image. Garder aussi des voix d'hommes.
- S'il faut une nouvelle tête un jour : me demander la photo, ne pas en inventer.

### Les guides en entier
- Images détourées (fond transparent, 1000 px de haut) dans `img/guides/entier/`. Liste « quartier → image », phrases et mode d'emploi dans `contenu/entrees.js`. Nouvelle image : le fichier, son nom dans `ENTIERS_PRETES`, et `FICHIERS` de `sw.js`. Tant qu'une image manque : le rond avec le visage, sans trou ni image cassée.
- Où : à l'entrée d'un quartier (bulle en anglais avec la traduction, bouton « Entrer », une seule fois par quartier et par jour, un appui pour passer), au début et à la fin d'une mission. Jamais dans les exercices : là, le rond avec le visage.
- La bulle ne touche jamais ses cheveux, ses pieds sont sur le sol, rien derrière ses jambes (`SOLS` dans `dessins.js` : objets sur les côtés seulement). Ombre douce, légère respiration, petit rebond à l'arrivée, rien de plus : pas de clignement sur ces images. Beau en 360 × 640 comme en 412 × 915.
- Crédit : « images créées par IA, ne représentent personne » ; pour Kira : « images fournies par le propriétaire de l'appli » (`credits.js`). Toutes les images sont là.

## Les voix
- Enregistrées avec **Kokoro** (kokoro-onnx, vitesse 0,95), une voix par personnage, **toujours la même** : Émilie bf_emma, Kira bf_alice, Tom bm_george. Les figurants ont une voix différente des guides, homme ou femme selon le personnage ; accents irlandais et australien : une voix britannique. Liste complète : `KOKORO` dans `outils/voix.mjs`.
- **Nouveau texte ou texte modifié dans une ville enregistrée : lancer `node outils/voix.mjs A1`** (n'enregistre que ce qui a changé), puis `construire.mjs`, qui refuse s'il manque un son. Installation de Kokoro : en tête de `outils/voix.mjs`. Le modèle ne va jamais dans le dépôt.
- Le texte affiché ne change jamais pour la voix : les corrections de prononciation (« Emily » pour Émilie, live, close, £…) sont dans `aDire` et `SONS` de `outils/voix.mjs`.
- `outils/voix-textes.mjs` trouve tout ce qui se dit à voix haute. Nouvel endroit où l'appli parle : l'ajouter là, et passer par `prononcer`, `dire` ou `direSuite` (app.js), jamais par speechSynthesis en direct.
- Sons : Opus mono 24 kbit/s, même volume, un fichier par quartier, par chapitre et par groupe de packs dans `voix/`, index dans `contenu/voix-a1.js` (fabriqués, ne pas modifier à la main). `voix.js` les choisit et les joue : la bonne voix, sinon la même phrase par une autre, sinon le téléphone. Un dialogue ou un chapitre pas enregistré en entier reste tout entier à la voix du téléphone. Une réplique « … » est un silence.
- Cache à part, `anglais-voix`, gardé d'une version à l'autre : le quartier en cours d'abord, puis le reste des villes ouvertes en arrière-plan. Tout fait 150 Mo : jamais les villes pas encore ouvertes.
- Fait : A1 à C1, roman, série, boss et packs (29 800 phrases). Une phrase déjà dite par la même voix dans une ville d'avant n'est pas refaite.
- Beaucoup de figurants sont un mélange de deux voix (« bf_lily:0.4+af_nova:0.6 ») : nouveau personnage, l'ajouter dans `KOKORO`, avec une voix bien différente des autres du même dialogue.
- Mots à double prononciation (read au passé, live, close, used to…) : règles `SONS`, `LU` et `EN_DIRECT` dans `outils/voix.mjs`. À compléter pour chaque nouveau texte.
- Toute une ville à refaire : c'est long (plusieurs heures sur un PC). `--liste` et `--reprendre` permettent de fabriquer les sons ailleurs.
- Contrôles : `node outils/jouer.mjs A1 --son` (aucun texte sans son) et `node outils/voix-test.mjs` (écoute réelle, avec et sans internet).

## La motivation
- Mode flemme : 1 minute (4 cartes, ou 3 mots si le carnet est vide), et la journée compte.
- Pas de culpabilité : la chaîne pardonne jusqu'à 2 jours de repos d'affilée ; au retour après une pause, message gentil (« Content de te revoir »). Jamais de reproche.
- De la nouveauté chaque semaine : un défi qui change selon le numéro de la semaine, et un nouveau quartier à chaque vague.
- Zéro pub, pas de coffres, pas de vies, pas de gemmes, pas de mécaniques agaçantes à la Duolingo.
- Toujours la vraie date et l'heure du téléphone (salutation, ciel de la ville selon l'heure, défi de la semaine, mot du jour, révisions).

## Le design (aussi important que le contenu)
- Coloré et joueur, mais soigné, comme un vrai jeu. Rien de plat ou basique.
- Carte de la ville vivante : ciel qui change avec l'heure (aube, jour, soir, nuit étoilée), nuages qui passent, ville en 3D isométrique (`dessins.js` : mini moteur `vol`, `toit`, `store`…), voitures, route animée. Les quartiers verrouillés gardent leurs couleurs (cadenas, un peu moins saturés).
- La carte se voit dès l'ouverture ; la prochaine leçon et le mode flemme restent accessibles en bas de l'écran.
- Écrans de leçon : décor du lieu aux couleurs du quartier (`DECORS` dans `dessins.js`), grandes cartes, jamais de grand vide blanc.
- **Décors réalistes** (31 décembre 2026) : les 33 lieux des 5 villes, et le salon de Kira (révisions, mode flemme, tests), sont des images en 3D réaliste (`img/lieux/`, fabriquées par `outils/decors/`, mode d'emploi dans son README) : nettes derrière la guide debout, un peu floues derrière les exercices. Un nouveau quartier a besoin de son image ; en attendant, son dessin s'affiche.
- Tout réagit tout de suite au toucher (enfoncement des boutons, petits sons, vibration courte).
- Gros boutons (58 px), bon contraste, textes lisibles (18 px minimum pour le corps), pensé pour Android en portrait.
- Polices : Fredoka (titres) et Nunito (texte), embarquées dans `polices/` pour le hors ligne.
- Avant de rendre la main : tester chaque écran modifié en taille téléphone (412 × 915) avec Playwright, regarder les captures et corriger ce qui n'est pas beau ou pas fluide.

## Format du contenu
- Leçon compacte (`contenu/a1-*.js`) : `mots` (une ligne par mot : `anglais | français | phrase | traduction`), `notions` (1 ou 2, avec leurs exercices), `dialogue` (voix, répliques, questions avec la bonne réponse en premier), `lecture` optionnelle. `construireLecon` (app.js) en fait les exercices : mots par groupes de 6 → écoute + trou/écrire, puis la notion, paires, ordre, dictée, dialogue, lecture.
- Petit texte à écrire (`redaction` d'une leçon, ou étape `redaction` d'un test) : consigne, nombre de mots minimum, points à traiter (`[ce qu'il faut dire, expression régulière, exemple]`), texte modèle et traduction. La correction se fait dans le téléphone : règles de fautes typiques dans `contenu/ecrit.js` (chaque règle explique pourquoi), orthographe avec `contenu/dico.js` (liste SCOWL, licence dans `dico-licence.txt`). Principe : rater une faute plutôt que d'en inventer une. Aucun modèle ni aucune phrase de l'appli ne doit déclencher de fausse alerte.
- Les leçons écrites à la main (`etapes`) restent possibles (vague 1).
- Vérifier après chaque vague : pas de doublon de mots, toutes les leçons jouables jusqu'au bout (tests Playwright).

## La technique
- PWA en JavaScript sans framework, même base que les autres applis (Cuisine) : `index.html`, `style.css`, `app.js`, données en fichiers `.js`, routage par `#/…`, `sw.js`, `manifest.webmanifest`, `icones/`.
- Hors ligne et en ligne : `sw.js` met tout en cache. **Changer `VERSION` dans `sw.js` à chaque mise à jour.**
- **Caches partagés** : toutes mes applis sont sur la même adresse (`loupiotte675.github.io`) et partagent leurs caches. `sw.js` ne supprime que les anciens caches de cette appli, ceux dont le nom commence par `anglais-`. Ne jamais toucher aux autres, sinon les autres applis ne marchent plus hors ligne.
- **Ne jamais perdre la progression** (`progression.js`, contrôle : `outils/progression-test.mjs`, à relancer dès qu'on touche à l'enregistrement) : une leçon, une mission, un pack, un test, un chapitre, un épisode ou le boss quitté au milieu reprend au même endroit (clé `anglais-encours`, `cle` dans `jouerSerie`), avec un bouton « Recommencer ». Rejouer ne fait jamais baisser un score. Copie de secours dans IndexedDB, et deux fenêtres ouvertes se complètent au lieu de s'écraser. Nouvelle donnée dans `D` : l'ajouter dans `reunir`.
- Tout reste dans le téléphone (localStorage, clé `anglais`). Changement d'appareil : Réglages › Sauvegarde (fichier JSON).
- Rappel du soir (20 h à 22 h, seulement si rien n'a été fait) : Réglages › Rappel du soir donne un code à mettre dans le secret GitHub `RAPPEL` ; `.github/workflows/rappel.yml` réveille le téléphone, `sw.js` décide d'afficher ou non.
- Hébergé sur GitHub Pages (`.nojekyll` à la racine).
- Contenu chargé ville par ville (`fichiers` dans `contenu/villes.js`). `contenu/sommaire.js`, `sommaire-histoires.js`, `lexique.js`, `dico-fr.js` et la liste de `sw.js` sont fabriqués par `node outils/construire.mjs --version` : ne pas les modifier à la main. Cette commande contrôle aussi tout le contenu.
- Contrôles : `outils/jouer.mjs` (joue tout), `voix-test.mjs`, `hors-ligne.mjs`, `rappel-test.mjs`, `videos-test.mjs`, `captures.mjs`. Mode d'emploi en tête de chaque fichier et dans `SUITE.md`.
- Ajouter un quartier : une entrée dans `window.QUARTIERS_A1` (ou le fichier de sa ville), son id dans `quartiers` de la ville (`contenu/villes.js`) et le retirer de `prevus`, un bâtiment (`BATIMENTS`), un décor (`DECORS`) et un sol dégagé (`SOLS`) dans `dessins.js`, sa ligne dans `contenu/entrees.js`. Nouveau fichier de contenu : l'ajouter dans `index.html` ET dans `FICHIERS` de `sw.js`.

## Façon de travailler
- Réponses courtes et concrètes, en français.
- Pas de suppositions : une remarque en passant ne devient pas une règle ; si une info manque, demander.
- Une fois le plan validé, travailler d'une traite, sans s'arrêter toutes les deux minutes, et montrer le résultat à la fin.
- Avant de rendre la main : tester chaque écran en 412 × 915 avec Playwright, regarder les captures, corriger. Changer VERSION dans `sw.js` et pousser sur main.
- À la fin d'une vague : dire ce qui est fait, le nombre total de mots et de leçons, et ce qui est prévu pour la vague suivante.
