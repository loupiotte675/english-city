// Correction des petits textes (exercice « redaction »). Tout se passe dans le téléphone, sans internet.
// Chaque règle repère une faute typique de francophone : { re, mieux, pourquoi, sauf }
//   re : ce qu'on cherche ; mieux : la version juste ($1, $2… = les morceaux trouvés) ou une fonction ;
//   sauf : si ce qui précède correspond, ce n'est pas une faute (ex. « Does he like » est juste).
// Principe : on préfère rater une faute plutôt que d'en inventer une.
(function () {
  const PASSES = { // forme inventée ou infinitif : passé correct
    go: "went", eat: "ate", drink: "drank", buy: "bought", see: "saw", have: "had", do: "did", make: "made", take: "took", come: "came", get: "got", give: "gave", tell: "told", say: "said",
    think: "thought", know: "knew", meet: "met", leave: "left", lose: "lost", find: "found", feel: "felt", sleep: "slept", spend: "spent", send: "sent", write: "wrote", run: "ran", swim: "swam",
    break: "broke", fall: "fell", forget: "forgot", speak: "spoke", bring: "brought", pay: "paid", fly: "flew", win: "won", wake: "woke", drive: "drove", begin: "began", choose: "chose", catch: "caught", teach: "taught", sing: "sang", wear: "wore", sit: "sat", stand: "stood", ring: "rang", keep: "kept", hear: "heard",
  };
  const BASE = Object.fromEntries(Object.entries(PASSES).map(([b, p]) => [p, b]));
  const enEd = (b) => (/e$/.test(b) ? b + "d" : b + "ed"); // goed, maked…
  const FAUX = Object.fromEntries(Object.entries(PASSES).flatMap(([b, p]) => [enEd(b), ...(/^(get|run|swim|forget|win|begin|sit)$/.test(b) ? [b + b.slice(-1) + "ed"] : [])].map((f) => [f, p])));
  const VERBES = "go|like|live|work|want|need|have|do|eat|play|love|help|make|take|get|know|think|speak|watch|sleep|wear|listen|arrive|start|finish|study|come|cook|call|look|feel|say|give|use|try|enjoy|prefer|hate|smile|laugh|learn|teach|travel|wash|buy|sell|pay|visit";
  const passe = (v) => PASSES[v] || (/[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ied" : v === "sell" ? "sold" : enEd(v));
  const DEJA_PASSE = new RegExp(`\\b(was|were|didn't|\\w+ed|${Object.values(PASSES).join("|")})\\b`, "i");
  const troisieme = (v) => (v === "have" ? "has" : v === "do" || v === "go" ? v + "es" : /(sh|ch|s)$/.test(v) ? v + "es" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ies" : v + "s");
  const sansS = (v) => (v === "has" ? "have" : v === "goes" || v === "does" ? v.slice(0, -2) : /(sh|ch|ss)es$/.test(v) ? v.slice(0, -2) : /ies$/.test(v) ? v.slice(0, -3) + "y" : v.slice(0, -1));
  const EN_S = VERBES.split("|").map(troisieme).join("|");
  const PROCHES = "my|your|his|her|our|their";
  const GENS = "brother|sister|mother|father|mum|dad|friend|boyfriend|girlfriend|husband|wife|son|daughter|cousin|uncle|aunt|neighbour|cat|dog|boss|teacher|doctor|coach";
  // Devant « he like », ces mots rendent la phrase juste : Does he like…, Can she help…, I'll let him…
  const AIDE = /\b(does|do|did|can|could|will|would|should|must|may|might|shall|let|make|makes|made|help|helps|helped|see|saw|hear|heard|watch|didn't|doesn't|don't|won't|can't|what's|what is|what was)( not)?\s*$/i;
  const maj = (s) => s[0].toUpperCase() + s.slice(1);

  window.REGLES_ECRIT = [
    // ───── Être / avoir ─────
    { re: /\bI have (\d+|twenty|thirty|forty|fifty|sixty)(-\w+)? years?( old)?\b(?! (of|ago|to))/gi, mieux: "I'm $1$2 years old", pourquoi: "L'âge se dit avec le verbe être : « je suis vieux de 30 ans »." },
    { re: /\b(he|she) (have|has) (\w+(?:-\w+)?) years?( old)?\b(?! of)/gi, mieux: "$1 is $3 years old", pourquoi: "L'âge se dit avec le verbe être : he is, she is." },
    { re: /\bI have (hungry|thirsty|cold|hot|afraid|sleepy)\b(?=\s*([.,!?]|$|and|but|because|when|now|of|so))/gi, mieux: "I'm $1", pourquoi: "Avoir faim, soif, froid, peur : en anglais, on « est ». I'm hungry." },
    { re: /\bI have (right|wrong|hurry)\b(?! (now|answer))/gi, mieux: (m) => (/hurry/i.test(m[1]) ? "I'm in a hurry" : `I'm ${m[1]}`), pourquoi: "Avoir raison, avoir tort : on dit I'm right, I'm wrong." },
    { re: /\bI(?:'m| am) agree\b/gi, mieux: "I agree", pourquoi: "Agree est déjà un verbe (être d'accord). Pas besoin de am." },
    { re: /\bI(?:'m| am) (go|like|live|work|want|need|have|eat|play|love|think|know|speak|watch|sleep)\b/gi, mieux: "I $1", pourquoi: "Am ne se met pas devant un verbe tout simple : I like, ou I'm + verbe en -ing." },
    { re: /\b(people|children|men|women) (is|was|has)\b/gi, mieux: (m) => `${m[1]} ${{ is: "are", was: "were", has: "have" }[m[2].toLowerCase()]}`, pourquoi: "Ce mot est déjà un pluriel : people are.", sauf: /\b(of|some|for|with) (the |my |our |other )?$/i },
    { re: /\b(we|they|you) (is|was)\b/gi, mieux: (m) => `${m[1]} ${m[2].toLowerCase() === "is" ? "are" : "were"}`, pourquoi: "Avec we, you et they : are au présent, were au passé." },
    { re: /\bI (is|are|were)\b/g, mieux: (m) => (m[1] === "were" ? "I was" : "I am"), pourquoi: "Avec I : am au présent, was au passé.", sauf: /\b(if|and) $/i },
    { re: /\b(he|she|it) (are|were)\b/gi, mieux: (m) => `${m[1]} ${m[2].toLowerCase() === "are" ? "is" : "was"}`, pourquoi: "Avec he, she et it : is au présent, was au passé.", sauf: /\b(if|and|or) $/i },

    // ───── Présent au lieu du passé : « It arrive yesterday » ─────
    { re: new RegExp(`\\b(I|you|we|they|he|she|it) (${VERBES})(?=[^.!?,;]*\\b(?:yesterday|ago|last (?:week|night|month|year|weekend|summer|saturday|sunday|friday|monday))\\b)`, "gi"), mieux: (m) => `${m[1]} ${passe(m[2].toLowerCase())}`, pourquoi: "C'est fini (yesterday, last week, ago) : le verbe se met au passé.", sauf: AIDE,
      garde: (m) => !/^(think|know|say)$/i.test(m[2]) && !DEJA_PASSE.test(m.input.slice(m.index).split(/[.!?,;]/)[0]) },

    // ───── Présent : le -s ─────
    { re: new RegExp(`\\b(he|she|it) (${VERBES})\\b`, "gi"), mieux: (m) => `${m[1]} ${troisieme(m[2].toLowerCase())}`, pourquoi: "Avec he, she, it, le verbe prend un -s au présent.", sauf: AIDE },
    { re: new RegExp(`\\b((?:${PROCHES}) (?:best )?(?:${GENS})) (${VERBES})\\b`, "gi"), mieux: (m) => `${m[1]} ${troisieme(m[2].toLowerCase())}`, pourquoi: "Une seule personne, c'est comme he ou she : le verbe prend un -s.", sauf: /\b(does|do|did|can|could|will|would|should|must|may|let|make|help|see|and|to|with|didn't|doesn't|can't|for|at|or)\s*$/i },
    { re: new RegExp(`\\b(I|we|they|you) (${EN_S})\\b`, "gi"), mieux: (m) => `${m[1]} ${sansS(m[2])}`, pourquoi: "Le -s, c'est seulement pour he, she et it." },
    { re: /\b(he|she|it) don't\b/gi, mieux: "$1 doesn't", pourquoi: "Avec he, she, it : doesn't (le -s est passé dans does)." },
    { re: new RegExp(`\\b(doesn't|does not) (${EN_S})\\b`, "gi"), mieux: (m) => `${m[1]} ${sansS(m[2].toLowerCase())}`, pourquoi: "Le -s est déjà dans doesn't : le verbe reste tout simple." },
    { re: /\b(I|you|we|they|he|she|it) not (go|like|live|work|want|need|have|eat|play|know|speak|sleep|come|can|think)\b/gi, mieux: (m) => (/can/i.test(m[2]) ? `${m[1]} can't` : `${m[1]} ${/^(he|she|it)$/i.test(m[1]) ? "doesn't" : "don't"} ${m[2]}`), pourquoi: "Pour dire non : don't (ou doesn't) devant le verbe." },

    // ───── Passé ─────
    { re: new RegExp(`\\b(didn't|did not) (${Object.keys(BASE).join("|")}|was|were)\\b`, "gi"), mieux: (m) => (/^was|^were/i.test(m[2]) ? (/^was/i.test(m[2]) ? "wasn't" : "weren't") : `${m[1]} ${BASE[m[2].toLowerCase()]}`), pourquoi: "Didn't porte déjà le passé : le verbe reste tout simple (didn't go)." },
    { re: /\b(didn't|did not) (\w{2,}(?:ed))\b/gi, mieux: (m) => `${m[1]} ${/(sto|sho|cho|dro)pped$|nned$|tted$/i.test(m[2]) ? m[2].slice(0, -3) : /(liv|lov|us|arriv|danc|invit|clos|chang|decid|mov|smil|hop|lik|bak|sav|not[ic]+|prepar|celebrat)ed$/i.test(m[2]) ? m[2].slice(0, -1) : /ied$/i.test(m[2]) ? m[2].slice(0, -3) + "y" : m[2].slice(0, -2)}`, pourquoi: "Didn't porte déjà le passé : le verbe reste sans -ed.", garde: (m) => !/^(need|feed|speed|bleed|embed)$/i.test(m[2]) },
    { re: new RegExp(`\\bdid (you|he|she|they|we|it|I) (${Object.keys(BASE).join("|")})\\b`, "gi"), mieux: (m) => `did ${m[1]} ${BASE[m[2].toLowerCase()]}`, pourquoi: "Did porte déjà le passé : le verbe reste tout simple (Did you go?)." },
    { re: new RegExp(`\\b(${Object.keys(FAUX).join("|")})\\b`, "gi"), mieux: (m) => FAUX[m[1].toLowerCase()], pourquoi: "Verbe irrégulier : son passé ne se fait pas avec -ed, il s'apprend par cœur." },
    { re: new RegExp(`\\b(yesterday|last (?:week|night|month|year|weekend|summer|saturday|sunday|friday|monday)),? (I|we|he|she|they) (${Object.keys(PASSES).join("|")})\\b`, "gi"), mieux: (m) => `${m[1]}, ${m[2]} ${PASSES[m[3].toLowerCase()]}`, pourquoi: "Yesterday, last week… c'est fini : le verbe se met au passé." },
    { re: /\bI am (born)\b/gi, mieux: "I was born", pourquoi: "Naître, c'est du passé : I was born in…" },
    { re: /\bsince (\d+|one|two|three|four|five|six|seven|eight|nine|ten|twenty) (years?|months?|weeks?|days?|hours?|minutes?)\b(?! ago)/gi, mieux: "for $1 $2", pourquoi: "Une durée (trois ans) : for. Un point de départ (2020, lundi) : since." },

    { re: /\b(have|has|I've|he's|she's|we've|they've|haven't|hasn't) (already |never |just |not )?(went|ate|drank|did|saw|gave|took|wrote|forgot|broke|fell|spoke|came|flew|drove|knew)\b/gi, mieux: (m) => `${m[1]} ${m[2] || ""}${{ went: "gone (ou been)", ate: "eaten", drank: "drunk", did: "done", saw: "seen", gave: "given", took: "taken", wrote: "written", forgot: "forgotten", broke: "broken", fell: "fallen", spoke: "spoken", came: "come", flew: "flown", drove: "driven", knew: "known" }[m[3].toLowerCase()]}`, pourquoi: "Après have, il faut la troisième forme du verbe : go, went, gone." },
    { re: /\b(I|we|you|they)(?:'ve| have) (\w+ed|been|done|gone|made|bought|seen|met|eaten|taken|had|found|lost|written|given|slept|spent)\b([^.!?]*)\b(yesterday|ago|last (?:week|night|month|year|weekend|summer|saturday|sunday|friday|monday))\b/gi, mieux: (m) => `${m[1]} ${{ been: /^I$/.test(m[1]) ? "was" : "were", done: "did", gone: "went", seen: "saw", eaten: "ate", taken: "took", written: "wrote", given: "gave" }[m[2].toLowerCase()] || m[2]}${m[3]}${m[4]}`, pourquoi: "Avec un moment fini (yesterday, last week, ago), on prend le passé simple, pas have." },
    { re: /\b(?:it|there) (?:is|are|'s|has) (a|one|two|three|four|five|six|ten|\d+) (years?|months?|weeks?|days?|hours?)\b(?! (in|of|left|off|old|until|before|and))/gi, mieux: "$1 $2 ago", pourquoi: "« Il y a trois ans » (dans le passé) : three years ago, avec ago à la fin." },
    { re: /\b(I|he|she|we|they) (working|going|living|looking|waiting|coming|eating|doing|having|writing|watching|playing|learning)\b/gi, mieux: (m) => `${m[1]}${/^I$/i.test(m[1]) ? "'m" : /^s?he$/i.test(m[1]) ? "'s" : "'re"} ${m[2]}`, pourquoi: "En train de faire : il faut be devant le -ing (I'm working).", sauf: /\b(am|is|are|was|were|be|been|see|saw|hear|heard|remember|watch|watched|of|about|with|mind|and)( not)? $/i },
    { re: /\b(don't|didn't|doesn't|can't|couldn't) ((?:\w+ )?)(nothing|nobody|never|no one)\b/gi, mieux: (m) => (/never/i.test(m[3]) ? "never (sans don't)" : `${m[1]} ${m[2]}${{ nothing: "anything", nobody: "anybody", "no one": "anyone" }[m[3].toLowerCase()]}`), pourquoi: "Une seule négation par phrase : I don't want anything." },

    // ───── Can, must, should, want… ─────
    { re: /\b(can|can't|could|couldn't|must|mustn't|should|shouldn't|will|won't|may|might) to (\w+)\b/gi, mieux: "$1 $2", pourquoi: "Après can, must, should, will : le verbe directement, sans to.", garde: (m) => !/^(the|a|my|your|me|you)$/i.test(m[2]) },
    { re: /\b(can|could|would|should|will|must) (I|you|he|she|we|they) to (\w+)\b/gi, mieux: "$1 $2 $3", pourquoi: "Après can, could, would, should : le verbe directement, sans to.", garde: (m) => !/^(the|a|my|your|me|you)$/i.test(m[3]) },
    { re: /\b(can|could|must|should|will) (goes|does|has|is|went|had|was)\b/gi, mieux: (m) => `${m[1]} ${{ goes: "go", does: "do", has: "have", is: "be", went: "go", had: "have", was: "be" }[m[2].toLowerCase()]}`, pourquoi: "Après can, must, should, will, le verbe reste tout simple." },
    { re: /\b(want|wants|need|needs|would like|'d like|decided|hope|going) (go|eat|buy|see|do|make|take|come|have|visit|play|learn|sleep|send|find|speak|know|work|stay|invite|meet|book|rent|open|pay|leave|dance|travel|watch)\b/gi, mieux: "$1 to $2", pourquoi: "Après ce verbe, il faut to devant le deuxième : I want to go.", garde: (m) => !/^(needs?|hope)$/i.test(m[1]) || !/^(work|sleep|visit|book|play|travel|watch|rent|stay|open)$/i.test(m[2]) },
    { re: /\blet's to (\w+)\b/gi, mieux: "let's $1", pourquoi: "Après let's, le verbe directement : let's go." },
    { re: /\bI want (you|he|she|they|him|her|them) (come|help|go|do|call)\b/gi, mieux: (m) => `I want ${{ he: "him", she: "her", they: "them" }[m[1].toLowerCase()] || m[1]} to ${m[2]}`, pourquoi: "« Je veux que tu viennes » : I want you to come." },
    { re: /\b(enjoy|enjoys|finish|finished|stop|stopped|hate|avoid|how about|what about|good at|interested in|instead of|without|before|after) to (\w+)\b/gi, mieux: (m) => `${m[1]} ${enIng(m[2])}`, pourquoi: "Après ce mot, le verbe se met en -ing, sans to.", garde: (m) => !/^(hate|stop|stopped)$/i.test(m[1]) && !/^(the|a|my|your|me|you)$/i.test(m[2]) },

    // ───── Noms, quantités, articles ─────
    { re: /\b(informations|advices|furnitures|homeworks|luggages|baggages|moneys|breads|musics|equipments)\b/gi, mieux: (m) => ({ informations: "information", advices: "advice", furnitures: "furniture", homeworks: "homework", luggages: "luggage", baggages: "baggage", moneys: "money", breads: "bread", musics: "music", equipments: "equipment" }[m[1].toLowerCase()]), pourquoi: "Ce mot n'a pas de pluriel en anglais : il ne se compte pas." },
    { re: /\b(?:an|a) (information|advice|furniture|luggage|homework|money)\b(?! (desk|office|centre|center|shop|store|machine|box))/gi, mieux: "some $1", pourquoi: "Ce mot ne se compte pas : some, ou a piece of." },
    { re: /\b(hairs)\b/gi, mieux: "hair", pourquoi: "Les cheveux : hair, toujours sans -s." },
    { re: /\b(peoples|childrens|mens|womens)\b(?!')/gi, mieux: (m) => m[1].slice(0, -1), pourquoi: "Ce mot est déjà au pluriel : pas de -s." },
    { re: /\b(much) (friends|people|things|books|days|hours|cars|children|questions|shops|times)\b/gi, mieux: "many $2", pourquoi: "On peut les compter : many. Much, c'est pour ce qui ne se compte pas (time, money)." },
    { re: /\b(many) (money|time|water|work|music|luggage|information|bread)\b/gi, mieux: "a lot of $2", pourquoi: "Ça ne se compte pas : much ou a lot of." },
    { re: /\b(two|three|four|five|six|seven|eight|nine|ten|\d\d?) (brother|sister|child|friend|cat|dog|day|week|month|hour|minute|room|bedroom|book|bag|ticket|car|bottle|person|stamp|parcel|plate|time|night|kilo|pound)\b(?!-)/gi, mieux: (m) => `${m[1]} ${{ child: "children", person: "people" }[m[2].toLowerCase()] || m[2] + "s"}`, pourquoi: "Il y en a plusieurs : le nom prend un -s (child → children, person → people).", garde: (m) => m[1] !== "1" && !/^0/.test(m[1]) },
    { re: /\ba ([aeio]\w+)\b/gi, mieux: "an $1", pourquoi: "Devant un son de voyelle : an.", garde: (m) => m[1] !== m[1].toUpperCase() && !/^(one|once|euro|eur|ok)/i.test(m[1]) && !/^(and|at|or|in|is|it|of|on|are|as|a)$/i.test(m[1]) },
    { re: /\ban ([bcdfgjklmnpqrstvwz]\w+)\b/gi, mieux: "a $1", pourquoi: "An, c'est seulement devant un son de voyelle. Ici : a.", garde: (m) => m[1] !== m[1].toUpperCase() },
    { re: /\b(?:an) (house|hotel|holiday|hospital|happy|hundred|huge|hot|hour?se|history|university|uniform|European)\b/gi, mieux: "a $1", pourquoi: "On entend un vrai son au début du mot (h soufflé, ou « you ») : a." },
    { re: /\b(I'm|I am|he's|he is|she's|she is|my \w+ is) (teacher|doctor|nurse|student|cook|driver|engineer|waiter|waitress|coach|mechanic|plumber|dentist|lawyer|baker)\b/gi, mieux: (m) => `${m[1]} ${/^[aeiou]/i.test(m[2]) ? "an" : "a"} ${m[2]}`, pourquoi: "Un métier prend toujours a / an : I'm a teacher." },
    { re: /\b(these|those) (is|was)\b/gi, mieux: (m) => `${m[1]} ${m[2].toLowerCase() === "is" ? "are" : "were"}`, pourquoi: "These et those sont au pluriel : are." },
    { re: /\bthis (people|children|things|shoes|books|days|two|three)\b/gi, mieux: "these $1", pourquoi: "Plusieurs choses : these." },
    { re: /\b(there is|there's) (two|three|four|five|six|seven|eight|nine|ten|many|some people|a lot of people)\b/gi, mieux: "there are $2", pourquoi: "Il y en a plusieurs : there are." },
    { re: /\b(it has|it have) (a|an|two|three|many|some) (\w+) (in|on|at|near)\b/gi, mieux: (m) => `there ${/^an?$/i.test(m[2]) ? "is" : "are"} ${m[2]} ${m[3]} ${m[4]}`, pourquoi: "« Il y a » : there is (un seul) ou there are (plusieurs)." },
    { re: /\bother (person|thing|day|one|time)\b/gi, mieux: "another $1", pourquoi: "« Un autre » : another, en un seul mot.", sauf: /\b(the|an|each|every|any|no|some|my|one) $/i },

    // ───── Comparer ─────
    { re: /\bmore (big|small|tall|short|cheap|old|young|fast|slow|nice|cold|hot|warm|high|low|long|clean|strong|loud|easy|happy|funny|heavy|busy|early|late|near)\b/gi, mieux: (m) => comparatif(m[1].toLowerCase()), pourquoi: "Adjectif court : on ajoute -er, sans more." },
    { re: /\bmore (better|worse|bigger|smaller|cheaper|taller|older|faster|easier|nicer|colder|warmer)\b/gi, mieux: "$1", pourquoi: "Ce mot veut déjà dire « plus… » : pas de more devant." },
    { re: /\bmore (good|bad)\b/gi, mieux: (m) => (/good/i.test(m[1]) ? "better" : "worse"), pourquoi: "Deux irréguliers : good → better, bad → worse." },
    { re: /\b(gooder|badder)\b/gi, mieux: (m) => (/^g/i.test(m[1]) ? "better" : "worse"), pourquoi: "Deux irréguliers : good → better, bad → worse." },
    { re: /\b(bigger|smaller|cheaper|better|older|taller|faster|easier|more \w+) (that|then) (me|you|my|your|the|him|her|us|them|mine|yours|in|before|a|an|last)\b/gi, mieux: "$1 than $3", pourquoi: "Pour comparer : than (que), avec un a.", garde: (m) => !/^then$/i.test(m[2]) || !/^(the|in|before|a|last|my)$/i.test(m[3]) },
    { re: /\bthe most (big|small|tall|cheap|old|young|nice|cold|hot|good|bad|easy|happy|long)\b/gi, mieux: (m) => ({ good: "the best", bad: "the worst" }[m[1].toLowerCase()] || `the ${comparatif(m[1].toLowerCase()).slice(0, -1)}st`), pourquoi: "Adjectif court : the + -est (good → the best, bad → the worst)." },

    // ───── Petits mots ─────
    { re: /\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi, mieux: (m) => `on ${maj(m[1])}`, pourquoi: "Avec un jour : on Monday." },
    { re: /\b(at|on) (january|february|march|april|june|july|august|september|october|november|december)\b/gi, mieux: (m) => `in ${maj(m[2])}`, pourquoi: "Avec un mois : in July. (Avec une date précise : on 5 July.)" },
    { re: /\b(in|on) (\d{1,2}(?::\d\d)?) ?(o'clock|am|pm)\b/gi, mieux: "at $2 $3", pourquoi: "Avec une heure : at.", garde: (m) => !/^in$/i.test(m[1]) || /o'clock|am|pm/i.test(m[3]) },
    { re: /\ball the (days|weeks|years|mornings|evenings)\b/gi, mieux: (m) => `every ${m[1].slice(0, -1)}`, pourquoi: "« Tous les jours » : every day, au singulier." },
    { re: /\bevery (days|weeks|months|years|mornings|evenings|nights|mondays|saturdays|sundays)\b/gi, mieux: (m) => `every ${m[1].slice(0, -1)}`, pourquoi: "Après every (chaque), toujours le singulier." },
    { re: /\b(listen|listens|listening|listened) (music|the|a|my|your|him|her|me|it|them|this)\b/gi, mieux: "$1 to $2", pourquoi: "On écoute « vers » quelque chose : listen to." },
    { re: /\b(wait|waits|waiting|waited) (the|my|your|him|her|me|you|them|us|it)\b/gi, mieux: "$1 for $2", pourquoi: "Attendre quelqu'un ou quelque chose : wait for." },
    { re: /\b(depend|depends) of\b/gi, mieux: "$1 on", pourquoi: "Dépendre de : depend on." },
    { re: /\bmarried with\b/gi, mieux: "married to", pourquoi: "Marié avec : married to." },
    { re: /\bdiscuss about\b/gi, mieux: "discuss", pourquoi: "Discuss se suffit à lui-même : discuss a problem. (Ou talk about.)" },
    { re: /\b(arrive|arrives|arrived) to\b/gi, mieux: "$1 at", pourquoi: "Arriver quelque part : at (un lieu) ou in (une ville, un pays)." },
    { re: /\b(go|goes|going|went|come|came) at (the|my|your|his|her|school|work)\b/gi, mieux: "$1 to $2", pourquoi: "On se déplace vers un endroit : to." },
    { re: /\b(go|goes|going|went|come|came|get|got) to home\b/gi, mieux: "$1 home", pourquoi: "Home se passe de to : go home." },
    { re: /\b(go|goes|went|going) in (paris|london|france|england|spain|italy|the (?:cinema|bank|post office|gym|supermarket|doctor|beach|airport))\b/gi, mieux: (m) => `${m[1]} to ${/^the/i.test(m[2]) ? m[2] : maj(m[2])}`, pourquoi: "Aller quelque part, c'est un déplacement : to." },
    { re: /\b(say|said|says) (me|you|him|her(?= (that|about|to|he|she|it|I)\b|[.,!?]|$)|us|them)\b/gi, mieux: (m) => `${{ say: "tell", said: "told", says: "tells" }[m[1].toLowerCase()]} ${m[2]}`, pourquoi: "Dire à quelqu'un : tell me, told him. Say ne prend pas la personne directement.", sauf: /\b(you|to) $/i, garde: (m) => !/^you$/i.test(m[2]) },
    { re: /\b(explain|explained|explains) (me|you|him|her|us|them)\b/gi, mieux: "$1 to $2", pourquoi: "Expliquer à quelqu'un : explain … to me." },
    { re: /\b(tell|told|ask|asked|call|called|phone|phoned) (to|at) (me|you|him|her|us|them|my)\b/gi, mieux: "$1 $3", pourquoi: "Ce verbe prend la personne directement, sans to : call me, ask him." },
    { re: /\bI(?: am|'m) (boring|interesting in|exciting)\b/gi, mieux: (m) => ({ boring: "I'm bored", "interesting in": "I'm interested in", exciting: "I'm excited" }[m[1].toLowerCase()]), pourquoi: "Ce que TU ressens : -ed. (I'm boring = je suis ennuyeux !)" },
    { re: /\b(make|makes|made|making) (sport|yoga|shopping|the shopping|the dishes|my homework|the washing-up)\b/gi, mieux: (m) => `${{ make: "do", makes: "does", made: "did", making: "doing" }[m[1].toLowerCase()]} ${/^shopping/i.test(m[2]) ? "the shopping" : m[2]}`, pourquoi: "Une activité ou une tâche : do. Make, c'est fabriquer." },
    { re: /\b(do|does|did|doing) (a (?:big |small |surprise |birthday )?party)\b/gi, mieux: (m) => `${{ do: "have", does: "has", did: "had", doing: "having" }[m[1].toLowerCase()]} ${m[2]}`, pourquoi: "Faire une fête : have a party." },
    { re: /\b(do|did) a (cake|mistake|phone call)\b/gi, mieux: (m) => `${/did/i.test(m[1]) ? "made" : "make"} a ${m[2]}`, pourquoi: "On fabrique quelque chose : make." },
    { re: /\btake a (coffee|tea|beer|drink|breakfast|lunch|dinner)\b/gi, mieux: (m) => (/^(breakfast|lunch|dinner)$/i.test(m[1]) ? `have ${m[1]}` : `have a ${m[1]}`), pourquoi: "Prendre un café, un repas : have." },
    { re: /\bpass (?:a |my |the )?(good |nice )?(day|holiday|holidays|weekend|week|evening)\b/gi, mieux: (m) => `spend a ${m[1] || ""}${m[2]}`.replace("holidays", "holiday"), pourquoi: "Passer du temps : spend." },
    { re: /\b(assist|assisted) (to|at)\b/gi, mieux: (m) => (/ed$/i.test(m[1]) ? "went to" : "go to"), pourquoi: "Assister à : go to. Assist veut dire aider." },
    { re: /\bI like (very much|a lot) (\w+)/gi, mieux: "I like $2 $1", pourquoi: "Beaucoup se met à la fin : I like tea very much." },
    { re: /\b(a|the|my) (house|car|dress|bag|room|flat|man|woman|dog|cat|coat|phone) (red|blue|green|black|white|big|small|new|old|beautiful|expensive)\b/gi, mieux: "$1 $3 $2", pourquoi: "L'adjectif se met toujours avant le nom : a red bag." },
    { re: /\bnews (?!(?:is|was|has|sounds|travels|comes|says|looks|makes|goes|websites|sites|channels|programmes|stories|reports|articles)\b)(\w+s)\b/gi, mieux: "new $1", pourquoi: "L'adjectif ne prend jamais de -s." },
    { re: /\b(big|small|old|red|blue|good|beautiful|nice|expensive|funny)s (\w+s)\b/gi, mieux: "$1 $2", pourquoi: "L'adjectif ne prend jamais de -s." },
    { re: /\bhow (?:does|do) (he|she|it) looks? like\b/gi, mieux: "what does $1 look like", pourquoi: "« À quoi ressemble… » : What does she look like?" },
    { re: /\b(go|goes|went) to the (bed|work|school)\b(?! (in|with|of))/gi, mieux: "$1 to $2", pourquoi: "Expression toute faite, sans the : go to bed, go to work." },
    { re: /\bof the (morning|afternoon|evening)\b/gi, mieux: "in the $1", pourquoi: "Le moment de la journée : in the morning.", sauf: /\b(end|rest|start|beginning|part|middle|most|all|news) $/i },

    // ───── Majuscules ─────
    { re: /(^|[\s("])i(?=('|\s|$))/g, mieux: "$1I", pourquoi: "« Je » s'écrit toujours avec une majuscule : I." },
    { re: /\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december|christmas|english|french|spanish|italian|german)\b/g, mieux: (m) => maj(m[1]), pourquoi: "Jours, mois, fêtes, langues et nationalités prennent une majuscule en anglais." },
  ];

  function enIng(v) { v = v.toLowerCase(); return /ie$/.test(v) ? v.slice(0, -2) + "ying" : /[^eoy]e$/.test(v) ? v.slice(0, -1) + "ing" : /^(run|swim|get|sit|put|stop|shop|cut|win|chat|jog)$/.test(v) ? v + v.slice(-1) + "ing" : v + "ing"; }
  function comparatif(a) { return /[^aeiou]y$/.test(a) ? a.slice(0, -1) + "ier" : /e$/.test(a) ? a + "r" : /^(big|hot)$/.test(a) ? a + a.slice(-1) + "er" : a + "er"; }

  // Mots français qui s'invitent souvent dans un texte anglais, et contractions sans apostrophe.
  window.MOTS_PIEGES = {
    dont: "don't", doesnt: "doesn't", didnt: "didn't", cant: "can't", wont: "won't", isnt: "isn't", wasnt: "wasn't", im: "I'm", ive: "I've", youre: "you're", thats: "that's", theres: "there's", havent: "haven't", shouldnt: "shouldn't", couldnt: "couldn't", arent: "aren't",
    appartement: "flat (ou apartment)", adress: "address", adresse: "address", futur: "future", exemple: "example", confortable: "comfortable", chocolat: "chocolate", restaurent: "restaurant", famille: "family", ami: "friend", amis: "friends", parceque: "because", beacause: "because", becose: "because", mais: "but", avec: "with", tres: "very", colis: "parcel", medecin: "doctor", banque: "bank", fete: "party", cadeau: "present", apres: "after", hier: "yesterday", demain: "tomorrow", vacances: "holiday", voisin: "neighbour", bonjour: "hello", merci: "thank you",
    wich: "which", tommorow: "tomorrow", tomorow: "tomorrow", yesturday: "yesterday", freind: "friend", recieve: "receive", alot: "a lot", realy: "really", untill: "until", gonna: "going to", wanna: "want to", thier: "their",
  };
})();

// Mots modernes absents de la liste SCOWL embarquée.
window.DICO_PLUS = "website websites webcam webcams wifi email emails emailed emailing app apps blog blogs blogger selfie selfies smartphone smartphones hashtag podcast podcasts podcaster online offline login logins username usernames password passwords laptop laptops tablet tablets chatbot chatbots cyberattack malware ransomware phishing firewall firewalls router routers server servers backup backups reboot reboots rebooted rebooting streaming streamed livestream spoiler spoilers binge emoji emojis barista baristas vegan vegans latte lattes cappuccino smoothie smoothies burnout onboarding teleworking coworking startup startups screenshot screenshots screenshotted google googled youtube netflix unfollow unfriend dm dms gif gifs meme memes drone drones scooter scooters upcycling sudoku karaoke ramen sushi burrito burritos hoodie hoodies";
