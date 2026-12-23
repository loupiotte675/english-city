// Test de niveau C1 : grammaire, une écoute et un texte tirés au hasard (voir ecranTest dans app.js).
(function () {
  const { q, dial, redac } = window.EC;
  const ecoute = (d) => ({ type: "dialogue", ...d }), texte = (r) => ({ type: "redaction", ...r });
  window.TESTS.C1 = [
    q("Complete: Never ___ such a mess.", "have I seen | I have seen | I saw"),
    q("Complete: Not only ___ late, but he forgot the cake.", "was he | he was | he did"),
    q("Complete: No sooner had we sat down ___ the phone rang.", "than | when | that"),
    q("Complete: Hardly had she left ___ it started to rain.", "when | than | that"),
    q("Complete: ___ I known, I would have called.", "Had | If | Have"),
    q("Complete: ___ you need anything, just ring.", "Should | Would | Had"),
    q("Complete: Only then ___ the truth.", "did I understand | I understood | I did understand"),
    q("Complete: Little ___ what was coming.", "did they know | they knew | they did know"),
    q("Complete: It was the silence ___ woke me.", "that | what | who"),
    q("Complete: ___ I love about her is her honesty.", "What | That | Which"),
    q("Complete: I suggest that he ___ a doctor.", "see | sees | saw"),
    q("Complete: They insisted that she ___ present.", "be | is being | was being"),
    q("Complete: ___ what to say, I smiled.", "Not knowing | Not know | Don't knowing"),
    q("Complete: ___ finished the book, he gave it to me.", "Having | Have | Has"),
    q("Complete: The thief is believed ___ through the window.", "to have left | to leaving | that he left"),
    q("Complete: If you'd slept last night, you ___ so tired now.", "wouldn't be | wouldn't have been | weren't"),
    q("Complete: If I ___ braver, I would have told him.", "were | am | will be"),
    q("Which one insists?", "I do like your hat. | I like your hat. | I'm liking your hat."),
    q("« I'm not saying he's lazy, but… » The speaker thinks he is:", "lazy | hard-working | ill"),
    q("« That's a brave choice » (in a meeting) often means:", "I think it's a mistake | I admire you | Let's do it"),
    q("« It's not my cup of tea » means:", "I don't really like it | This is your tea | I prefer coffee"),
    q("« We must have lunch sometime » (with no date) usually means:", "a polite goodbye | lunch tomorrow | I'm hungry"),
    q("Which is the most formal?", "I regret to inform you that we are unable to help. | Sorry, we can't help. | No can do, mate."),
    q("Which is the most informal?", "Fancy a bite? | Would you care for something to eat? | May I offer you some food?"),
    q("« He spilled the beans » means:", "he revealed the secret | he cooked badly | he made a mess"),
    q("« Things got a bit heated » is an understatement for:", "there was a big argument | it was warm | dinner was ready"),
    q("« Mistakes were made » avoids saying:", "who made them | what they were | when they happened"),
    q("Complete: You ___ have waited for me, but thank you!", "needn't | mustn't | can't"),
    q("Complete: The more you listen, ___ it gets.", "the easier | easier | the most easy"),
    ecoute(dial("Listen: the goodbye party", 1.8, "A=fiona,B=nate,C=bella", `
A | So, Nate. Your last day. We'll be sorry to see you go. | Alors, Nate. Ton dernier jour. On sera tristes de te voir partir.
B | That's kind. You spelt my name wrong on the cake. | C'est gentil. Vous avez mal écrit mon nom sur le gâteau.
A | Did we? "Good luck, Kate." Oh dear. | Ah bon ? « Bonne chance, Kate. » Oh là là.
C | It's the thought that counts. | C'est l'intention qui compte.
B | I've been here for nine years, Bella. | Je suis là depuis neuf ans, Bella.
C | And in all that time, never have I heard you complain. | Et pendant tout ce temps, je ne t'ai jamais entendu te plaindre.
B | I sent you an email every Friday. | Je t'envoyais un e-mail tous les vendredis.
C | Was that you? I thought it was some sort of newsletter. | C'était toi ? Je croyais que c'était une espèce de lettre d'information.
A | Anyway! We've all put in some money for a present. | Bref ! On a tous mis un peu d'argent pour un cadeau.
B | It's a mug. It's my own mug. | C'est une tasse. C'est ma propre tasse.
A | We had it washed. | On l'a fait laver.
B | …Do you know what? That's the nicest thing anyone's done here. | …Tu sais quoi ? C'est la chose la plus gentille qu'on ait faite ici.`,
      `How do we know the party was badly prepared? | The name on the cake is wrong | There's no cake | Nobody came
What does Bella's « newsletter » remark reveal? | She never read his complaints | She loves reading | She's leaving too
Why is the last line sad and funny at once? | A clean mug is the best they ever did for him | He collects mugs | He's lying about the date`)),
    ecoute(dial("Listen: the neighbour's advice", 1.8, "A=hamish,B=sheila", `
A | I don't want to interfere, but are you painting it that colour on purpose? | Je ne veux pas me mêler de tes affaires, mais tu la peins de cette couleur exprès ?
B | It's called Sunset Dream, Hamish. | Ça s'appelle Rêve de Crépuscule, Hamish.
A | It's certainly… noticeable. | On peut dire que ça… se remarque.
B | You hate it. | Tu détestes.
A | I wouldn't go that far. I'd only have to move house. | Je n'irais pas jusque-là. Il faudrait juste que je déménage.
B | Yours is grey, mate. Your door's grey, your car's grey. Your dog's grey! | La tienne est grise, mon vieux. Ta porte est grise, ta voiture est grise. Ton chien est gris !
A | He wasn't when I got him. | Il ne l'était pas quand je l'ai eu.
B | Here. Grab a brush. No sooner will you start than you'll feel ten years younger. | Tiens. Prends un pinceau. À peine tu auras commencé que tu te sentiras dix ans plus jeune.
A | I've got things to do. | J'ai des choses à faire.
B | Like what? | Comme quoi ?
A | …Is there a smaller brush? | …Il y a un pinceau plus petit ?`,
      `What does Hamish mean by « noticeable »? | It's awful | It's beautiful | It's too dark
« I'd only have to move house » is… | a joke that shows how much he hates it | a real plan | an invitation
What changes at the end? | Hamish decides to help | Hamish leaves | Sheila stops painting`)),
    texte(redac("Test: a letter to a beginner", 130, "Write a letter to someone who starts learning English today, as you once did. Tell them what it was like at the beginning, what you misunderstood, what you'd do differently, and give one piece of advice. Use at least one inversion or emphatic sentence.", [
      ["How it was at the beginning", "\\b(when i (started|began)|at first|in the beginning|at the beginning|i used to|i remember|the first)\\b", "When I started, I couldn't order a coffee."],
      ["A misunderstanding or a mistake", "\\b(misunderst\\w+|mistake\\w*|wrong|thought|embarrass\\w*|confus\\w*|did not understand|mixed up)\\b", "I thought that « eventually » meant « perhaps »."],
      ["What you would do differently", "\\b(if i had|had i|i should have|i would have|i wish|looking back|if i could|if i were)\\b", "Had I known, I would have spoken sooner."],
      ["An emphatic sentence", "\\b(never have i|not once|only then|what i .{2,40} (is|was)|it is .{2,30} that|it was .{2,30} that|little did i|not only|had i|no sooner|i do (\\w+ )?(believe|think|hope|promise|remember))\\b", "What I needed was patience."],
      ["Some advice", "\\b(my advice|do not|you should|try to|remember|never|always|keep|just)\\b", "Don't wait until you're ready."],
    ], "Dear beginner, I remember my first day very well. I couldn't order a coffee without looking at my shoes. At first, I understood one word in ten, and it was usually 'the'. I made some wonderful mistakes: I once told a whole room that I was excited about preservatives in jam, and I still don't know why they were so polite about it. Looking back, I should have spoken sooner. I kept waiting to be ready, and nobody is ever ready. What I needed was not more grammar, but less fear. Little did I know that one evening, months later, I would laugh at a joke before I had time to translate it. That's the moment you're working for. It comes without a sound, like the first warm day of the year. So here's my advice: listen every day, even badly, even half asleep. Write things down. Be ridiculous. And when somebody laughs, laugh first. With all my best wishes, somebody who was you.", "Cher débutant, je me souviens très bien de mon premier jour. Je n'arrivais pas à commander un café sans regarder mes chaussures. Au début, je comprenais un mot sur dix, et en général c'était « the ». J'ai fait de magnifiques erreurs : j'ai un jour annoncé à toute une salle que j'étais emballé par les conservateurs dans la confiture, et je ne sais toujours pas pourquoi ils ont été si polis. Avec le recul, j'aurais dû parler plus tôt. J'attendais d'être prêt, et personne n'est jamais prêt. Ce qu'il me fallait, ce n'était pas plus de grammaire, mais moins de peur. J'étais loin de me douter qu'un soir, des mois plus tard, je rirais d'une blague avant d'avoir eu le temps de la traduire. C'est pour ce moment-là que tu travailles. Il arrive sans bruit, comme le premier jour doux de l'année. Alors voici mon conseil : écoute tous les jours, même mal, même à moitié endormi. Note des choses. Sois ridicule. Et quand quelqu'un rit, ris le premier. Avec tous mes vœux, quelqu'un qui était toi.")),
    texte(redac("Test: against the tide", 130, "Choose an idea that everybody seems to agree with (« travel makes you open-minded », « you must follow your dreams »…) and argue against it, politely. Concede something, use nuance, finish with a memorable sentence.", [
      ["Introduce the common idea", "\\b(everybody|everyone|people|we are told|they say|it is (often|generally)|most of us)\\b", "Everybody says that travel opens the mind."],
      ["Disagree with nuance", "\\b(i am not (so )?(sure|convinced)|i would argue|arguably|beg to differ|not entirely|doubt|to put it mildly|i suspect|seems?|tend to)\\b", "I'm not entirely convinced."],
      ["Concede something", "\\b(granted|admittedly|of course|i concede|it is true|to be fair|true)\\b", "Admittedly, it can help."],
      ["Give a concrete example", "\\b(for (example|instance)|take|once|last|my \\w+|i know|i met|such as|when)\\b", "Take my uncle."],
      ["Link and conclude", "\\b(however|therefore|in the end|perhaps|so|after all|nevertheless|that said|yet)\\b", "Perhaps the door was open all along."],
    ], "We are told that travel opens the mind. Everybody repeats it, usually at an airport. I'm not entirely convinced. Admittedly, it can happen: a person leaves home, gets lost, is helped by a stranger, and comes back a little less certain about everything. But take my uncle. He has visited thirty-one countries, and in each of them, he has found the same thing, namely that the breakfast was wrong. Not once has he asked a question to which he didn't already know the answer. My neighbour, on the other hand, has hardly ever left our street. However, she talks to everybody: the postman, the new family at number nine, the man who shouts at buses. She knows how people cook in Lagos and what they sing in Kerala, because she asked. I would argue, therefore, that it isn't the distance that matters. It's the listening. You can cross the whole world with your windows closed. Or you can open the door, and let it come in for tea.", "On nous dit que les voyages ouvrent l'esprit. Tout le monde le répète, en général dans un aéroport. Je ne suis pas entièrement convaincu. Certes, ça peut arriver : quelqu'un quitte sa maison, se perd, est aidé par un inconnu, et revient un peu moins sûr de tout. Mais prenez mon oncle. Il a visité trente et un pays, et dans chacun d'eux il a trouvé la même chose, à savoir que le petit-déjeuner n'était pas comme il faut. Pas une seule fois il n'a posé une question dont il ne connaissait pas déjà la réponse. Ma voisine, au contraire, n'a presque jamais quitté notre rue. Pourtant, elle parle à tout le monde : le facteur, la nouvelle famille du numéro neuf, l'homme qui crie après les bus. Elle sait comment on cuisine à Lagos et ce qu'on chante au Kerala, parce qu'elle a demandé. Je dirais donc que ce n'est pas la distance qui compte. C'est l'écoute. On peut traverser le monde entier fenêtres fermées. Ou bien on peut ouvrir la porte, et le laisser entrer pour le thé.")),
  ];
})();
