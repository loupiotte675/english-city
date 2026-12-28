// Vague 3, Maplewood (A2), quartier 1 : l'appartement de Kristen. Format : voir a2-base.js.
(function () {
  const { trou, qcm, ordre, ecrire, lignes, dit, choix, libre } = window.A2;
  window.QUARTIERS_A2.push({
    id: "appart", nom: "L'Appartement de Kristen", situation: "La maison, la famille, le quotidien", niveau: "A2",
    guide: "manon", dessin: "appart", couleur: "#d9861a",
    bonjour: ["Come in, neighbour!", "On a pris le train ensemble, et nous voilà voisins ! Ici, on parle de la famille, de la maison et de tous les petits gestes du quotidien."],
    lecons: [
      {
        id: "appart-1", titre: "La famille", sousTitre: "have got, Tom's brother",
        notions: [
          { texte: "Pour dire « j'ai », les Anglais disent souvent <b>I have got</b>, raccourci en <b>I've got</b>. Avec he, she et it, ça devient <b>has got</b> : <b>she's got</b>. C'est exactement le même sens que <b>I have</b>, juste plus parlé.", exemple: { en: "I've got two brothers. She's got a son.", fr: "J'ai deux frères. Elle a un fils." },
            exos: [
              trou("He ___ got a sister.", "Il a une sœur.", "has", "'s"),
              qcm("Comment dit-on « Je n'ai pas d'enfants » ?", ["I haven't got any children.", "I don't have got children.", "I not have got children."], "Au négatif : haven't got, ou hasn't got avec he et she."),
            ] },
          { texte: "En français, on dit « le frère <b>de</b> Tom ». En anglais, on retourne la phrase : d'abord le propriétaire, puis <b>'s</b>, puis la chose : <b>Tom's brother</b>. Imagine une étiquette collée sur un cahier : le nom du propriétaire vient toujours en premier.", exemple: { en: "This is my sister's room.", fr: "C'est la chambre de ma sœur." },
            exos: [
              ordre("Le mari de Lucy est médecin.", "Lucy's husband is a doctor.", "of"),
              ecrire("la mère de Tom", ["Tom's mother", "Tom's mum"], "D'abord Tom, puis 's…"),
            ] },
        ],
        mots: `family | famille | My family is very big. | Ma famille est très grande.
mother | mère | My mother lives in Leeds. | Ma mère habite à Leeds.
father | père | Her father is a teacher. | Son père est professeur.
parents | parents (père et mère) | My parents live near the sea. | Mes parents habitent près de la mer.
sister | sœur | My sister is twenty. | Ma sœur a vingt ans.
brother | frère | I've got one brother. | J'ai un frère.
son | fils | Their son is five. | Leur fils a cinq ans.
daughter | fille (son enfant) | Her daughter is at school. | Sa fille est à l'école.
husband | mari | My husband works in a bank. | Mon mari travaille dans une banque.
wife | femme (épouse) | His wife is from Spain. | Sa femme vient d'Espagne.
grandmother | grand-mère | My grandmother makes great cakes. | Ma grand-mère fait de super gâteaux.
grandfather | grand-père | My grandfather is eighty. | Mon grand-père a quatre-vingts ans.
uncle | oncle | Our uncle has a big garden. | Notre oncle a un grand jardin.
aunt | tante | My aunt is very nice. | Ma tante est très gentille.
cousin | cousin, cousine | My cousin lives in Canada. | Mon cousin habite au Canada.
baby | bébé | The baby is asleep. | Le bébé dort.
child | enfant | She's got one child. | Elle a un enfant.
married | marié | Are you married? | Tu es marié ?
have got | avoir (à l'oral) | I have got a big family. | J'ai une grande famille.
twins | jumeaux, jumelles | The twins are ten today. | Les jumeaux ont dix ans aujourd'hui.`,
        dialogue: {
          titre: "La photo sur le mur", allure: 1.1, voix: { A: "manon", B: "tom" },
          lignes: lignes(`B | Who are all these people? | C'est qui, tous ces gens ?
A | That's my family, at my old station. The tall woman is my mother. | C'est ma famille, dans mon ancienne gare. La grande femme, c'est ma mère.
B | And the man with the hat? | Et l'homme au chapeau ?
A | He's my uncle Jim. He's got six children. That's a full train! | C'est mon oncle Jim. Il a six enfants. Ça fait un train complet !
B | Six? Wow. Have you got any brothers or sisters? | Six ? Waouh. Tu as des frères et sœurs ?
A | I've got one sister, Ruby. Those two girls are Ruby's twins. They love trains! | J'ai une sœur, Ruby. Ces deux filles, ce sont les jumelles de Ruby. Elles adorent les trains !
B | They're lovely! I haven't got any children, but I've got a very funny dog. | Elles sont adorables ! Moi, je n'ai pas d'enfants, mais j'ai un chien très drôle.`),
          questions: [
            ["Combien d'enfants a l'oncle Jim ?", ["Six", "Deux", "Un"]],
            ["Qui sont les deux filles ?", ["Les jumelles de Ruby", "Les sœurs de Tom", "Les cousines de Jim"]],
          ],
        },
        lecture: {
          titre: "La famille de Kristen",
          en: "Hi, it's Kristen, from the station! Now I live in Maplewood with my cat. My parents live in Leeds. My father is a bus driver and my mother works in a school. I've got one sister, Ruby. She is married and she's got twins. My grandfather is ninety, and he walks two miles every day!",
          fr: "Salut, c'est Kristen, de la gare ! Maintenant, j'habite à Maplewood avec mon chat. Mes parents habitent à Leeds. Mon père est chauffeur de bus et ma mère travaille dans une école. J'ai une sœur, Ruby. Elle est mariée et elle a des jumelles. Mon grand-père a quatre-vingt-dix ans, et il marche trois kilomètres tous les jours !",
          questions: [
            ["Où travaille la mère de Kristen ?", ["Dans une école", "Dans un bus", "Dans une banque"]],
            ["Qui marche tous les jours ?", ["Son grand-père", "Son père", "Sa sœur"]],
          ],
        },
      },
      {
        id: "appart-2", titre: "Les pièces et les meubles", sousTitre: "under, above, on the wall",
        notions: [
          { texte: "Pour dire où est un objet : <b>on</b> (sur, posé dessus), <b>under</b> (sous), <b>above</b> (au-dessus, sans toucher), <b>next to</b> (à côté de). Pense à un chat dans une chambre : il peut être on the bed, under the bed… mais above the bed, il faudrait qu'il vole !", exemple: { en: "The cat is under the bed.", fr: "Le chat est sous le lit." },
            exos: [
              qcm("La lampe est au plafond, plus haut que la table. Elle est :", ["above the table", "under the table", "on the table"], "Above = au-dessus, sans toucher."),
              trou("My shoes are ___ the sofa.", "Mes chaussures sont sous le canapé.", "under"),
            ] },
          { texte: "Attention au mot <b>furniture</b> (les meubles) : il ne se compte pas en anglais. Pas de « a furniture », pas de -s. On dit <b>some furniture</b> (des meubles) ou <b>a piece of furniture</b> (un meuble). C'est comme « du mobilier » en français.", exemple: { en: "I need some furniture for my flat.", fr: "J'ai besoin de meubles pour mon appartement." },
            exos: [
              qcm("Comment dit-on « Les meubles sont neufs » ?", ["The furniture is new.", "The furnitures are new.", "The furniture are new."], "Furniture est toujours au singulier : is."),
              ordre("Il y a un miroir au mur.", "There is a mirror on the wall.", "under"),
            ] },
        ],
        mots: `furniture | meubles | The furniture is old but beautiful. | Les meubles sont vieux mais beaux.
kitchen | cuisine (la pièce) | We eat in the kitchen. | Nous mangeons dans la cuisine.
living room | salon | The TV is in the living room. | La télé est dans le salon.
bedroom | chambre (à coucher) | My bedroom is very small. | Ma chambre est très petite.
sofa | canapé | The sofa is so comfortable! | Le canapé est tellement confortable !
armchair | fauteuil | Grandad sleeps in his armchair. | Papi dort dans son fauteuil.
chair | chaise | We need two more chairs. | Il nous faut deux chaises de plus.
desk | bureau (le meuble) | My phone is on the desk. | Mon téléphone est sur le bureau.
lamp | lampe | There's a lamp next to the bed. | Il y a une lampe à côté du lit.
mirror | miroir | The mirror is in the bathroom. | Le miroir est dans la salle de bains.
wardrobe | armoire | My coat is in the wardrobe. | Mon manteau est dans l'armoire.
drawer | tiroir | The keys are in the drawer. | Les clés sont dans le tiroir.
carpet | tapis, moquette | The carpet is dirty. | Le tapis est sale.
curtains | rideaux | Can you open the curtains? | Tu peux ouvrir les rideaux ?
fridge | frigo | There's milk in the fridge. | Il y a du lait dans le frigo.
oven | four | The chicken is in the oven. | Le poulet est dans le four.
wall | mur | The photo is on the wall. | La photo est au mur.
under | sous | The bag is under the table. | Le sac est sous la table.
above | au-dessus de | The clock is above the door. | L'horloge est au-dessus de la porte.
everywhere | partout | There are books everywhere! | Il y a des livres partout !`,
        dialogue: {
          titre: "Où sont mes clés ?", allure: 1.1, voix: { A: "manon", B: "ruby" },
          lignes: lignes(`A | I'm late, and I can't find my keys! Me, late! | Je suis en retard, et je ne trouve pas mes clés ! Moi, en retard !
B | Are they in the kitchen, above the fridge? | Elles sont dans la cuisine, au-dessus du frigo ?
A | No, they aren't there. And my train is in ten minutes! | Non, elles n'y sont pas. Et mon train est dans dix minutes !
B | Look in the drawer of your desk. | Regarde dans le tiroir de ton bureau.
A | There's only an old phone in the drawer. | Il y a juste un vieux téléphone dans le tiroir.
B | Wait. What's that under the sofa, next to the cat? | Attends. C'est quoi, ça, sous le canapé, à côté du chat ?
A | My keys! Thank you, Ruby. Bad cat! | Mes clés ! Merci, Ruby. Vilain chat !`),
          questions: [
            ["Où sont les clés ?", ["Sous le canapé", "Dans le tiroir", "Sur le frigo"]],
            ["Qu'y a-t-il dans le tiroir ?", ["Un vieux téléphone", "Le chat", "Rien"]],
          ],
        },
        redaction: {
          titre: "Décris ta chambre", mots: 15,
          consigne: "Kristen ne connaît pas ta chambre. Décris-la en 3 phrases : comment elle est, ce qu'il y a dedans, et où est un objet.",
          points: [
            ["Dis comment est ta chambre (petite, grande, jolie…)", "\\b(my |the )?(bed)?room is\\b|\\bit is\\b", "My bedroom is small but nice."],
            ["Dis ce qu'il y a, avec there is ou there are", "\\bthere (is|are)\\b|\\bi have\\b", "There is a bed and a desk."],
            ["Dis où est un objet (on, under, next to…)", "\\b(on|under|above|next to|near|behind|in front of|between|opposite|in) (the|my|a)\\b", "The lamp is on the desk."],
          ],
          modele: "My bedroom is small but nice. There is a bed, a desk and a wardrobe. The lamp is on the desk, next to my phone.",
          modeleFr: "Ma chambre est petite mais jolie. Il y a un lit, un bureau et une armoire. La lampe est sur le bureau, à côté de mon téléphone.",
        },
      },
      {
        id: "appart-3", titre: "Ma journée", sousTitre: "I usually get up at seven",
        notions: [
          { texte: "Pour dire si on fait quelque chose souvent ou pas, il y a une échelle : <b>always</b> (toujours), <b>usually</b> (d'habitude), <b>often</b> (souvent), <b>sometimes</b> (parfois), <b>never</b> (jamais). Ces mots se glissent <b>juste avant le verbe</b> : <b>I always drink coffee</b>. En français on dit « je bois toujours », en anglais « je toujours bois » !", exemple: { en: "I never get up before eight on Sunday.", fr: "Je ne me lève jamais avant huit heures le dimanche." },
            exos: [
              ordre("Je prends souvent le bus.", "I often take the bus.", "am"),
              qcm("Où va « always » ?", ["She always walks to work.", "She walks always to work.", "Always she walks to work."], "Juste avant le verbe."),
            ] },
          { texte: "Avec le verbe <b>be</b>, c'est l'inverse : le petit mot vient <b>après</b>. <b>I am always late</b>, <b>he is never tired</b>. Et avec <b>never</b>, pas besoin de don't : never contient déjà le « ne… pas ».", exemple: { en: "He is always happy in the morning.", fr: "Il est toujours content le matin." },
            exos: [
              qcm("Comment dit-on « Elle n'est jamais en retard » ?", ["She is never late.", "She never is not late.", "She isn't never late."], "Never suffit : pas de deuxième « ne pas »."),
              ecrire("Je suis toujours fatigué le lundi.", ["I'm always tired on Monday", "I'm always tired on Mondays"], "I'm always…"),
            ] },
        ],
        mots: `wake up | se réveiller | I wake up at half past six. | Je me réveille à six heures et demie.
get up | se lever | What time do you get up? | Tu te lèves à quelle heure ?
get dressed | s'habiller | I get dressed after breakfast. | Je m'habille après le petit-déjeuner.
brush | brosser | I brush my hair every morning. | Je me brosse les cheveux tous les matins.
wash | laver, se laver | Wash your hands, please. | Lave-toi les mains, s'il te plaît.
go to bed | aller se coucher | The children go to bed at eight. | Les enfants vont se coucher à huit heures.
come home | rentrer à la maison | I come home at six. | Je rentre à la maison à six heures.
start | commencer | We start work at nine. | On commence le travail à neuf heures.
finish | finir | I finish at five o'clock. | Je finis à cinq heures.
always | toujours | I always have tea for breakfast. | Je prends toujours du thé au petit-déjeuner.
usually | d'habitude | I usually walk to work. | D'habitude, je vais au travail à pied.
often | souvent | We often eat in the garden. | On mange souvent dans le jardin.
sometimes | parfois | Sometimes I work at home. | Parfois, je travaille à la maison.
never | jamais | He never drinks coffee. | Il ne boit jamais de café.
before | avant | I have a shower before breakfast. | Je prends une douche avant le petit-déjeuner.
after | après | We watch TV after dinner. | On regarde la télé après le dîner.
during | pendant | I read during my lunch break. | Je lis pendant ma pause déjeuner.
routine | routine, habitudes | I like my morning routine. | J'aime ma routine du matin.
relax | se détendre | I relax on the sofa. | Je me détends sur le canapé.
alone | seul | She lives alone. | Elle vit seule.`,
        dialogue: {
          titre: "Le matin de Liam", allure: 1.1, voix: { A: "manon", B: "liam" },
          lignes: lignes(`A | You look tired, Liam. What time do you get up? | Tu as l'air fatigué, Liam. Tu te lèves à quelle heure ?
B | I usually wake up at five. I start work at six. | D'habitude, je me réveille à cinq heures. Je commence le travail à six heures.
A | Five? That's before the first train! I never get up before seven. | Cinq heures ? C'est avant le premier train ! Moi, je ne me lève jamais avant sept heures.
B | It's not so bad. I finish at two, and I'm always home for lunch. | C'est pas si mal. Je finis à deux heures, et je suis toujours à la maison pour déjeuner.
A | And what do you do after lunch? | Et tu fais quoi après le déjeuner ?
B | I sometimes go for a walk, but I often sleep on the sofa. | Parfois je vais me promener, mais souvent je dors sur le canapé.
A | That's my favourite routine! My cat has got the same. | C'est ma routine préférée ! Mon chat a la même.`),
          questions: [
            ["À quelle heure Liam commence-t-il le travail ?", ["À six heures", "À cinq heures", "À sept heures"]],
            ["Que fait-il souvent après le déjeuner ?", ["Il dort sur le canapé", "Il va courir", "Il retourne au travail"]],
          ],
        },
        lecture: {
          titre: "Le dimanche de Zoe",
          en: "On weekdays, Zoe gets up at six and she is always in a hurry. But Sunday is different. She never uses her alarm clock. She usually wakes up at ten. She has a long breakfast in bed and she reads all morning. In the afternoon, she often visits her parents. She goes to bed early, because Monday is never easy!",
          fr: "En semaine, Zoe se lève à six heures et elle est toujours pressée. Mais le dimanche, c'est différent. Elle n'utilise jamais son réveil. D'habitude, elle se réveille à dix heures. Elle prend un long petit-déjeuner au lit et elle lit toute la matinée. L'après-midi, elle rend souvent visite à ses parents. Elle se couche tôt, parce que le lundi n'est jamais facile !",
          questions: [
            ["Que fait Zoe le dimanche matin ?", ["Elle lit", "Elle travaille", "Elle fait le ménage"]],
            ["Pourquoi se couche-t-elle tôt ?", ["Parce que le lendemain, c'est lundi", "Parce qu'elle est malade", "Parce qu'elle s'ennuie"]],
          ],
        },
      },
      {
        id: "appart-4", titre: "Le ménage", sousTitre: "I have to, help me",
        notions: [
          { texte: "<b>Have to</b> + verbe veut dire « devoir, être obligé de » : <b>I have to work</b> (je dois travailler). Avec he et she : <b>has to</b>. Au négatif, <b>I don't have to</b> veut dire « je ne suis pas obligé », pas « je n'ai pas le droit ». C'est la belle surprise du dimanche : <b>I don't have to get up!</b>", exemple: { en: "I have to clean the kitchen, but I don't have to cook.", fr: "Je dois nettoyer la cuisine, mais je ne suis pas obligé de cuisiner." },
            exos: [
              trou("She ___ to work on Saturday.", "Elle doit travailler samedi.", "has"),
              qcm("« You don't have to come » veut dire :", ["Tu n'es pas obligé de venir.", "Tu ne dois surtout pas venir.", "Tu ne viens pas."], "Don't have to = pas obligé."),
            ] },
          { texte: "Après un verbe, <b>I</b> devient <b>me</b>, <b>he</b> devient <b>him</b>, <b>they</b> devient <b>them</b> : <b>help me</b>, <b>I know him</b>, <b>call them</b>. Et aussi <b>her</b> pour she, <b>us</b> pour we. You et it ne changent pas. En anglais, ce mot vient toujours <b>après</b> le verbe : « je les lave » = <b>I wash them</b>.", exemple: { en: "The plates are dirty. Can you wash them?", fr: "Les assiettes sont sales. Tu peux les laver ?" },
            exos: [
              qcm("« Je l'aide » (lui, mon frère) se dit :", ["I help him.", "I him help.", "I help he."], "Le verbe d'abord, puis him."),
              ecrire("Aide-moi !", ["Help me", "Help me please"], "Help…"),
            ] },
        ],
        mots: `housework | ménage | I do the housework on Saturday. | Je fais le ménage le samedi.
do the washing-up | faire la vaisselle | I do the washing-up after dinner. | Je fais la vaisselle après le dîner.
vacuum | passer l'aspirateur | I vacuum the living room every week. | Je passe l'aspirateur dans le salon chaque semaine.
tidy up | ranger | Please tidy up your room. | Range ta chambre, s'il te plaît.
laundry | lessive, linge | The laundry is still wet. | Le linge est encore mouillé.
iron | repasser, fer à repasser | I never iron my T-shirts. | Je ne repasse jamais mes T-shirts.
put | mettre, poser | Put the milk in the fridge. | Mets le lait dans le frigo.
rubbish | ordures, déchets | Can you take the rubbish out? | Tu peux sortir les poubelles ?
bin | poubelle | The bin is full. | La poubelle est pleine.
sweep | balayer | I sweep the kitchen floor. | Je balaie le sol de la cuisine.
washing machine | lave-linge | The washing machine is broken. | Le lave-linge est cassé.
dishwasher | lave-vaisselle | We haven't got a dishwasher. | On n'a pas de lave-vaisselle.
make the bed | faire le lit | I make the bed every morning. | Je fais le lit tous les matins.
soap | savon | There isn't any soap. | Il n'y a pas de savon.
dust | poussière | There's dust under the bed. | Il y a de la poussière sous le lit.
have to | devoir, être obligé de | I have to go now. | Je dois y aller maintenant.
me | me, moi | Can you help me? | Tu peux m'aider ?
him | le, lui (un homme) | I know him very well. | Je le connais très bien.
them | les, eux, elles | I see them every day. | Je les vois tous les jours.
messy | en désordre | My brother's room is messy. | La chambre de mon frère est en désordre.`,
        dialogue: {
          titre: "Les parents arrivent !", allure: 1.1, voix: { A: "manon", B: "ruby" },
          lignes: lignes(`A | Mum and Dad's train arrives at six, and the flat is so messy! | Le train de papa et maman arrive à six heures, et l'appartement est dans un tel désordre !
B | Don't worry, I can help you. What do we have to do? | T'inquiète pas, je peux t'aider. Qu'est-ce qu'on doit faire ?
A | I have to vacuum the living room. Can you do the washing-up? | Je dois passer l'aspirateur dans le salon. Tu peux faire la vaisselle ?
B | OK. And these clothes? Do I put them in the washing machine? | D'accord. Et ces vêtements ? Je les mets dans le lave-linge ?
A | No, they're clean. Put them in my bedroom, please. Second door on the left. | Non, ils sont propres. Mets-les dans ma chambre, s'il te plaît. Deuxième porte à gauche.
B | And do we have to cook? | Et on doit cuisiner ?
A | No, we don't have to. Dad has got a big pizza for us! | Non, pas besoin. Papa a une grande pizza pour nous !`),
          questions: [
            ["Que fait Ruby ?", ["La vaisselle", "La cuisine", "Le lit"]],
            ["Pourquoi n'ont-elles pas besoin de cuisiner ?", ["Leur père apporte une pizza", "Elles n'ont pas faim", "Le four est cassé"]],
          ],
        },
        redaction: {
          titre: "Un mot sur le frigo", mots: 15,
          consigne: "Tu pars travailler et tu laisses un mot à ton colocataire Liam. Dis bonjour, dis ce que toi tu dois faire, et demande-lui de l'aide pour le ménage.",
          points: [
            ["Dis bonjour à Liam", "^(hi|hello|hey|dear|good morning)\\b", "Hi Liam,"],
            ["Dis ce que tu dois faire, avec have to", "\\b(i|we) have to \\w+", "I have to work today."],
            ["Demande de l'aide poliment, avec can you ou please", "\\b(can|could) you\\b|\\bplease\\b", "Can you do the washing-up, please?"],
          ],
          modele: "Hi Liam, I have to work late today. The kitchen is messy. Can you do the washing-up and take the rubbish out, please? Thank you!",
          modeleFr: "Salut Liam, je dois travailler tard aujourd'hui. La cuisine est en désordre. Tu peux faire la vaisselle et sortir les poubelles, s'il te plaît ? Merci !",
        },
      },
      {
        id: "appart-5", titre: "En ce moment", sousTitre: "I'm cooking, she's singing",
        notions: [
          { texte: "En anglais, il y a deux présents. Pour une habitude : <b>I cook every day</b>. Pour ce qui se passe <b>maintenant, sous tes yeux</b> : <b>be + verbe + -ing</b> : <b>I'm cooking</b> (je suis en train de cuisiner). C'est la différence entre un album photo (l'habitude) et une vidéo en direct (maintenant).", exemple: { en: "Listen! The baby is crying.", fr: "Écoute ! Le bébé pleure." },
            exos: [
              qcm("Kristen est au téléphone, là, tout de suite. On dit :", ["Kristen is talking on the phone.", "Kristen talks on the phone.", "Kristen talking on the phone."], "Maintenant : is + talking."),
              trou("Shh! The children are ___.", "Chut ! Les enfants dorment.", "sleeping"),
              qcm("« Je bois du thé tous les matins » :", ["I drink tea every morning.", "I'm drinking tea every morning.", "I drinking tea every morning."], "Tous les matins : une habitude, donc le présent simple."),
            ] },
          { texte: "Pour la question, on inverse, comme avec be : <b>Are you working?</b> (Tu travailles, là ?), <b>What are you doing?</b> (Qu'est-ce que tu fais ?). Pour le négatif, on ajoute not : <b>I'm not working</b>. Attention à l'orthographe : write donne <b>writing</b> (le -e s'en va), sit donne <b>sitting</b> (le t double).", exemple: { en: "What are you doing? I'm writing a letter.", fr: "Qu'est-ce que tu fais ? J'écris une lettre." },
            exos: [
              ordre("Qu'est-ce qu'elle fait ?", "What is she doing?", "does"),
              ecrire("Je ne dors pas. (maintenant)", ["I'm not sleeping"], "I'm not…"),
            ] },
        ],
        mots: `at the moment | en ce moment | I'm busy at the moment. | Je suis occupé en ce moment.
still | encore, toujours | Are you still in bed? | Tu es encore au lit ?
listen to | écouter | I listen to the radio in the car. | J'écoute la radio dans la voiture.
look at | regarder | Look at this photo! | Regarde cette photo !
talk | parler, discuter | We often talk on the phone. | On discute souvent au téléphone.
sing | chanter | She sings in the shower. | Elle chante sous la douche.
dance | danser | We dance in the kitchen! | On danse dans la cuisine !
write | écrire | Write your name here, please. | Écrivez votre nom ici, s'il vous plaît.
draw | dessiner | My daughter is drawing a horse. | Ma fille dessine un cheval.
laugh | rire | Why are you laughing? | Pourquoi tu ris ?
cry | pleurer | Babies cry a lot. | Les bébés pleurent beaucoup.
music | musique | This music is too loud. | Cette musique est trop forte.
song | chanson | I love this song! | J'adore cette chanson !
noise | bruit | What's that noise? | C'est quoi, ce bruit ?
loud | fort (un son) | The TV is very loud. | La télé est très forte.
upstairs | en haut, à l'étage | My neighbour upstairs is noisy. | Mon voisin du dessus est bruyant.
downstairs | en bas | The kitchen is downstairs. | La cuisine est en bas.
pet | animal de compagnie | Have you got a pet? | Tu as un animal ?
cat | chat | My cat sleeps all day. | Mon chat dort toute la journée.
dog | chien | I walk the dog every evening. | Je promène le chien tous les soirs.`,
        dialogue: {
          titre: "Du bruit à l'étage", allure: 1.1, voix: { A: "manon", B: "mark" },
          lignes: lignes(`B | Hello, Kristen? It's Mark, from downstairs. | Allô, Kristen ? C'est Mark, du dessous.
A | Hi Mark! What are you doing up so late? | Salut Mark ! Qu'est-ce que tu fais debout si tard ?
B | I'm trying to sleep! What's that noise? | J'essaie de dormir ! C'est quoi, ce bruit ?
A | Oh, sorry! My nieces are here for the weekend. They're singing and dancing. | Oh, pardon ! Mes nièces sont là pour le week-end. Elles chantent et elles dansent.
B | At eleven o'clock? And is somebody crying? | À onze heures ? Et il y a quelqu'un qui pleure ?
A | No, that's the cat. He doesn't like their songs. | Non, ça, c'est le chat. Il n'aime pas leurs chansons.
B | I'm with the cat! | Je suis d'accord avec le chat !
A | OK, OK, I'm turning the music off. Last stop! Good night, Mark! | D'accord, d'accord, j'éteins la musique. Terminus ! Bonne nuit, Mark !`),
          questions: [
            ["Que font les nièces de Kristen ?", ["Elles chantent et dansent", "Elles dorment", "Elles pleurent"]],
            ["Pourquoi Mark appelle-t-il ?", ["Il n'arrive pas à dormir", "Il cherche son chat", "Il veut danser"]],
          ],
        },
        lecture: {
          titre: "Dans l'immeuble, à 19 heures",
          en: "It is seven o'clock in the evening. On the ground floor, Mr Hill is cooking fish. He cooks fish every Friday. On the first floor, Priya is talking to her mother on the phone. She is laughing a lot. On the second floor, Kristen is drawing at her desk. Her cat is sitting on her drawing. And upstairs? Nobody is home. It is very quiet!",
          fr: "Il est sept heures du soir. Au rez-de-chaussée, M. Hill cuisine du poisson. Il cuisine du poisson tous les vendredis. Au premier étage, Priya parle à sa mère au téléphone. Elle rit beaucoup. Au deuxième étage, Kristen dessine à son bureau. Son chat est assis sur son dessin. Et en haut ? Il n'y a personne. C'est très calme !",
          questions: [
            ["Que fait Priya ?", ["Elle téléphone à sa mère", "Elle cuisine", "Elle dessine"]],
            ["Quel jour sommes-nous sûrement ?", ["Vendredi", "Lundi", "Dimanche"]],
          ],
        },
      },
      {
        id: "appart-6", titre: "Chercher un logement", sousTitre: "bigger than, better than",
        notions: [
          { texte: "Pour comparer deux choses, on ajoute <b>-er</b> aux adjectifs courts, puis <b>than</b> (que) : <b>small → smaller than</b>, <b>cheap → cheaper than</b>. Si le mot finit par -y, le y devient i : <b>noisy → noisier</b>. Et big double son g : <b>bigger</b>.", exemple: { en: "This flat is bigger than my flat.", fr: "Cet appartement est plus grand que le mien." },
            exos: [
              trou("My street is ___ than your street. (quiet)", "Ma rue est plus calme que ta rue.", "quieter", "more quiet"),
              qcm("« Plus vieux que » se dit :", ["older than", "more old than", "older that"], "Mot court : -er. Et « que » = than."),
            ] },
          { texte: "Quand l'adjectif est long (deux syllabes ou plus, sauf ceux en -y comme noisy → noisier), on met <b>more</b> devant : <b>more modern</b>, <b>more expensive than</b>. Deux rebelles à apprendre par cœur : good devient <b>better</b> (meilleur, mieux) et bad devient <b>worse</b> (pire).", exemple: { en: "The new kitchen is better, but it's more expensive.", fr: "La nouvelle cuisine est mieux, mais elle est plus chère." },
            exos: [
              qcm("« Plus confortable » se dit :", ["more comfortable", "comfortabler", "most comfortable"], "Mot long : more devant."),
              ordre("Cette chambre est mieux que l'autre.", "This room is better than the other one.", "more"),
              ecrire("plus cher que", ["more expensive than"], "Mot long : more…"),
            ] },
        ],
        mots: `rent | loyer, louer | The rent is six hundred pounds. | Le loyer est de six cents livres.
landlord | propriétaire (qui loue) | Our landlord lives next door. | Notre propriétaire habite à côté.
tenant | locataire | The new tenant is a student. | Le nouveau locataire est étudiant.
move in | emménager | When can I move in? | Quand est-ce que je peux emménager ?
contract | contrat | Read the contract first. | Lisez d'abord le contrat.
deposit | caution, dépôt | The deposit is one month's rent. | La caution, c'est un mois de loyer.
modern | moderne | The kitchen is very modern. | La cuisine est très moderne.
bright | lumineux | The living room is big and bright. | Le salon est grand et lumineux.
dark | sombre, foncé | The bathroom is a bit dark. | La salle de bains est un peu sombre.
than | que (pour comparer) | My flat is smaller than your flat. | Mon appartement est plus petit que le tien.
better | meilleur, mieux | This sofa is better. | Ce canapé est mieux.
worse | pire | The noise is worse at night. | Le bruit est pire la nuit.
furnished | meublé | Is the flat furnished? | L'appartement est meublé ?
balcony | balcon | We have breakfast on the balcony. | On prend le petit-déjeuner sur le balcon.
neighbourhood | quartier | It's a quiet neighbourhood. | C'est un quartier calme.
electricity | électricité | Is the electricity included? | L'électricité est comprise ?
share | partager | I share a flat with two friends. | Je partage un appartement avec deux amis.
flatmate | colocataire | My flatmate is never at home. | Mon colocataire n'est jamais à la maison.
visit | visite, visiter | Can I visit the flat tomorrow? | Je peux visiter l'appartement demain ?
advert | annonce | I saw your advert online. | J'ai vu votre annonce en ligne.`,
        dialogue: {
          titre: "La visite", allure: 1.1, voix: { A: "hill", B: "zoe" },
          lignes: lignes(`A | So, this is the flat. It's bigger than it looks in the advert. | Voilà l'appartement. Il est plus grand qu'il n'en a l'air sur l'annonce.
B | It's nice and bright! Is it furnished? | Il est bien lumineux ! Il est meublé ?
A | Yes, and the kitchen is new. | Oui, et la cuisine est neuve.
B | How much is the rent? | Le loyer est de combien ?
A | Seven hundred pounds a month. The deposit is the same. | Sept cents livres par mois. La caution, c'est pareil.
B | Hmm, that's more expensive than my flat now. Is electricity included? | Hmm, c'est plus cher que mon appartement actuel. L'électricité est comprise ?
A | Yes, it is. And the neighbourhood is very quiet. | Oui. Et le quartier est très calme.
B | That's better! When can I move in? | Voilà qui est mieux ! Quand est-ce que je peux emménager ?`),
          questions: [
            ["Qu'est-ce qui est compris dans le loyer ?", ["L'électricité", "La caution", "Le parking"]],
            ["Comment est cet appartement par rapport à celui de Zoe ?", ["Plus cher", "Plus petit", "Plus bruyant"]],
          ],
        },
        redaction: {
          titre: "Répondre à une annonce", mots: 25,
          consigne: "Tu as vu une annonce pour un appartement. Écris au propriétaire, M. Hill : présente-toi, dis que l'appartement t'intéresse, pose une question et demande une visite.",
          points: [
            ["Commence poliment", "^(dear|hello|good (morning|afternoon|evening)|hi)\\b", "Dear Mr Hill,"],
            ["Présente-toi", "\\b(my name is|i am)\\b", "My name is Alex and I am a student."],
            ["Pose une question sur l'appartement", "\\b(is|are|does|do|has|how much|how many|when|where|what)\\b[^.]*", "Is the flat furnished?", "?"],
            ["Demande à visiter", "\\b(visit|see)\\b", "Can I visit the flat on Saturday?"],
            ["Termine poliment", "\\b(thank you|thanks|best wishes|regards|see you)\\b", "Thank you."],
          ],
          modele: "Dear Mr Hill, My name is Alex and I am a student. I saw your advert and I like the flat very much. Is it furnished? Can I visit it on Saturday morning? Thank you, Alex",
          modeleFr: "Cher M. Hill, Je m'appelle Alex et je suis étudiant. J'ai vu votre annonce et l'appartement me plaît beaucoup. Est-il meublé ? Est-ce que je peux le visiter samedi matin ? Merci, Alex",
        },
      },
    ],
    mission: {
      titre: "Mission : devenir le voisin de Kristen", lieu: "L'appartement du deuxième étage", role: "ta voisine de palier",
      lignes: [
        dit("Hello again! No train tickets today: I live here! You're here for the flat, right? The landlord is late, so I can show you.", "Re-bonjour ! Pas de billets de train aujourd'hui : j'habite ici ! Tu viens pour l'appartement, c'est ça ? Le propriétaire est en retard, alors je peux te le montrer."),
        choix(["Yes, I am. Thank you, that's very nice.", "No problem! We took the train together, so we're friends. This is the living room.", "Pas de problème ! On a pris le train ensemble, alors on est amis. Voici le salon."],
          ["!Yes, I have. I'm the flat.", "You're the flat? Nice to meet you, flat!", "I'm the flat = je suis l'appartement. Réponds simplement : Yes, I am."]),
        choix(["It's really bright! Is it furnished?", "Yes, the sofa and the beds stay here. It's smaller than Hotel Bellevue, but it's cosy!", "Oui, le canapé et les lits restent ici. C'est plus petit que l'Hôtel Bellevue, mais on y est bien !"],
          ["It's bigger than my flat now!", "Lucky you! And the sofa stays here. The kitchen is upstairs.", "Quelle chance ! Et le canapé reste ici. La cuisine est en haut."],
          ["!It's more big than my flat!", "More… big?", "Big est un mot court : bigger than."]),
        libre("Demande combien coûte le loyer", "how much|what is the rent|what is the price", "How much is the rent?", "It's six hundred pounds a month. That's cheaper than the hotel! Do you live alone?", "C'est six cents livres par mois. C'est moins cher que l'hôtel ! Tu vis seul ?"),
        choix(["No, I've got a cat. Is that OK?", "Of course! I've got one too. He never sleeps at night…", "Bien sûr ! J'en ai un aussi. Il ne dort jamais la nuit…"],
          ["Yes, I live alone, and I'm very quiet.", "Perfect! The people downstairs are always tired.", "Parfait ! Les gens d'en bas sont toujours fatigués."],
          ["!No, I have 30 years.", "Thirty years… in a flat?", "Elle demande si tu vis seul. Et pour l'âge, on dit I'm thirty, pas I have."]),
        dit("Listen… Can you hear that? Liam is singing in the shower. He sings every day at seven. He's never late, like a good train!", "Écoute… Tu entends ? Liam chante sous la douche. Il chante tous les jours à sept heures. Jamais en retard, comme un bon train !"),
        choix(["Ha! Is he always so loud?", "Only in the morning. You don't have to listen!", "Seulement le matin. Tu n'es pas obligé d'écouter !"],
          ["!He sings now? He is singing every day?", "Hmm, you've got it the wrong way round!", "Maintenant : he is singing. Tous les jours : he sings."]),
        libre("Dis quand tu veux emménager (un jour, un mois…)", "\\b(move in|on \\w+day|in \\w+|next (week|month|\\w+day)|tomorrow|today|now)\\b", "I'd like to move in next week.", "Great! The landlord is coming now. In Rosebury, you were a visitor. Here, you're at home. Welcome, neighbour!", "Super ! Le propriétaire arrive. À Rosebury, tu étais de passage. Ici, tu es chez toi. Bienvenue, voisin !"),
        choix(["Thank you for your help, Kristen!", "Any time! My door is opposite. Come and have a cup of tea.", "Quand tu veux ! Ma porte est en face. Viens prendre une tasse de thé."],
          ["!Thank you for help me!", "Almost! But I understand.", "On dit : thank you for your help, ou thank you for helping me."]),
      ],
    },
  });
})();
