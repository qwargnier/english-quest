// ============================================================
//  CONTENU PÉDAGOGIQUE — modifie / ajoute librement ici.
//
//  Structure d'une unité :
//   id, title, emoji, theme (couleur), intro,
//   (le COURS est dans lessons/<id>.js — un fichier par unité)
//   vocab:  [{ en, fr, example }]            -> flashcards
//   exercises: [ ... ]                       -> exercices notés
//
//  Types d'exercices :
//   { type:"mcq", q, options:[...], answer: index, explain }
//   { type:"gap", q:"phrase avec ___", answers:["réponse", "variante"], hint, explain }
//   { type:"translate", fr, answers:["traduction 1","traduction 2"], explain }
//   { type:"order", words:["mots","dans","le","désordre"], answer:"phrase correcte" }
//   { type:"writing", prompt, minWords }      -> texte libre, corrigé par toi
// ============================================================

window.UNITS = [
  // ----------------------------------------------------------
  {
    id: "pirates",
    title: "Pirates of the Caribbean",
    subtitle: "Past simple vs Present perfect",
    emoji: "🏴‍☠️",
    theme: "#c0392b",
    skin: { font: "Pirata One", bg: "radial-gradient(ellipse at 50% -10%, #2b4a5e 0%, #0d1b24 55%, #05090c 100%)", particles: "🏴‍☠️ ⚓ 💰 🦜" },
    tagline: "Take what you can, give nothing back!",
    ranks: ["Deckhand", "Powder Monkey", "Bosun", "First Mate", "Pirate Lord"],
    boss: { name: "Davy Jones", emoji: "🐙", intro: "Davy Jones surgit des abysses ! Réponds vite et juste pour envoyer le Hollandais Volant par le fond." },
    quotes: [
      { quote: "Why is the rum gone?", who: "Jack Sparrow", options: ["Jack Sparrow", "Hector Barbossa", "Will Turner", "Joshamee Gibbs"], answer: 0 },
      { quote: "You best start believing in ghost stories, Miss Turner. You're in one!", who: "Hector Barbossa", options: ["Davy Jones", "Hector Barbossa", "Jack Sparrow", "James Norrington"], answer: 1 },
      { quote: "This is the day you will always remember as the day you almost caught Captain Jack Sparrow!", who: "Jack Sparrow", options: ["Will Turner", "Hector Barbossa", "Jack Sparrow", "Elizabeth Swann"], answer: 2 },
      { quote: "The code is more what you'd call 'guidelines' than actual rules.", who: "Hector Barbossa", options: ["Jack Sparrow", "Joshamee Gibbs", "Davy Jones", "Hector Barbossa"], answer: 3 },
      { quote: "Do you fear death?", who: "Davy Jones", options: ["Davy Jones", "Hector Barbossa", "Cutler Beckett", "Jack Sparrow"], answer: 0 },
      { quote: "Not all treasure is silver and gold, mate.", who: "Jack Sparrow", options: ["Will Turner", "Jack Sparrow", "Elizabeth Swann", "Tia Dalma"], answer: 1 },
    ],
    intro:
      "Ahoy, sailor! Sur le Black Pearl, tu vas apprendre le vocabulaire de la mer et la différence entre le prétérit et le present perfect.",
    vocab: [
      { en: "a ship", fr: "un navire", example: "The Black Pearl is the fastest ship in the Caribbean." },
      { en: "the captain", fr: "le capitaine", example: "It's Captain Jack Sparrow!" },
      { en: "the crew", fr: "l'équipage", example: "The crew refused to obey." },
      { en: "a treasure", fr: "un trésor", example: "They buried the treasure on an island." },
      { en: "a sword", fr: "une épée", example: "Will forged a beautiful sword." },
      { en: "a curse", fr: "une malédiction", example: "The Aztec gold carries a curse." },
      { en: "to sail", fr: "naviguer", example: "We sail at dawn." },
      { en: "a mutiny", fr: "une mutinerie", example: "The crew started a mutiny against Jack." },
      { en: "the deck", fr: "le pont (du bateau)", example: "Everybody on deck!" },
      { en: "a compass", fr: "une boussole", example: "His compass doesn't point north." },
      { en: "to plunder", fr: "piller", example: "Pirates plundered the town." },
      { en: "a blacksmith", fr: "un forgeron", example: "Will Turner was a blacksmith." },
    ],
    exercises: [
      { type: "mcq", q: "Barbossa ___ the Black Pearl ten years ago.", options: ["has stolen", "stole", "steals", "was stealing"], answer: 1, explain: "« ago » = moment précis du passé → past simple." },
      { type: "mcq", q: "___ you ever ___ a ghost ship?", options: ["Did / see", "Have / saw", "Have / seen", "Do / seen"], answer: 2, explain: "« ever » + expérience → present perfect (have + participe passé)." },
      { type: "mcq", q: "Will has been a blacksmith ___ 1720.", options: ["for", "since", "ago", "during"], answer: 1, explain: "since + point de départ ; for + durée." },
      { type: "gap", q: "The ship ___ (sink) in a storm last night.", answers: ["sank"], hint: "sink – sank – sunk", explain: "« last night » → past simple, sink → sank." },
      { type: "gap", q: "Jack has ___ (lose) his compass again!", answers: ["lost"], hint: "participe passé", explain: "has + participe passé : lose → lost." },
      { type: "gap", q: "They ___ (not / find) the treasure yesterday.", answers: ["didn't find", "did not find"], explain: "Négation au prétérit : didn't + base verbale." },
      { type: "translate", fr: "L'équipage a caché le trésor sur une île.", answers: ["the crew hid the treasure on an island", "the crew has hidden the treasure on an island"], explain: "hide → hid → hidden." },
      { type: "translate", fr: "Je n'ai jamais vu de pirate.", answers: ["i have never seen a pirate", "i've never seen a pirate"], explain: "never + present perfect." },
      { type: "order", words: ["the", "captain", "Where", "is", "?"], answer: "Where is the captain ?" },
      { type: "writing", prompt: "Tu es un pirate. Raconte en anglais ta dernière aventure (au moins 80 mots). Utilise au moins 3 verbes au past simple et 2 au present perfect.", minWords: 80 },
    ],
  },

  // ----------------------------------------------------------
  {
    id: "lotr",
    title: "The Lord of the Rings",
    subtitle: "Modaux & conditionnels",
    emoji: "💍",
    theme: "#b8860b",
    skin: { font: "Cinzel", bg: "radial-gradient(ellipse at 50% -10%, #3b3417 0%, #15170f 55%, #070806 100%)", particles: "💍 🍃 🗡️ 🔥" },
    tagline: "Even the smallest person can change the course of the future.",
    ranks: ["Hobbit", "Ranger", "Knight of Gondor", "Elf Lord", "Wizard"],
    boss: { name: "Sauron", emoji: "👁️", intro: "L'Œil de Sauron s'est posé sur toi ! Chaque bonne réponse l'affaiblit, chaque erreur te rapproche des ténèbres." },
    quotes: [
      { quote: "You shall not pass!", who: "Gandalf", options: ["Saruman", "Gandalf", "Elrond", "Aragorn"], answer: 1 },
      { quote: "My precious.", who: "Gollum", options: ["Bilbo", "Frodo", "Gollum", "Sauron"], answer: 2 },
      { quote: "I can't carry it for you, but I can carry you!", who: "Sam", options: ["Sam", "Merry", "Aragorn", "Pippin"], answer: 0 },
      { quote: "One does not simply walk into Mordor.", who: "Boromir", options: ["Gimli", "Faramir", "Legolas", "Boromir"], answer: 3 },
      { quote: "A wizard is never late, nor is he early. He arrives precisely when he means to.", who: "Gandalf", options: ["Gandalf", "Saruman", "Bilbo", "Galadriel"], answer: 0 },
      { quote: "They're taking the hobbits to Isengard!", who: "Legolas", options: ["Gimli", "Aragorn", "Legolas", "Éomer"], answer: 2 },
      { quote: "Fool of a Took!", who: "Gandalf", options: ["Gimli", "Gandalf", "Boromir", "Elrond"], answer: 1 },
    ],
    intro:
      "La Communauté de l'Anneau a besoin de toi ! Apprends les modaux (can, must, should...) et les phrases en « if ».",
    vocab: [
      { en: "a ring", fr: "un anneau", example: "One ring to rule them all." },
      { en: "a quest", fr: "une quête", example: "The quest is dangerous." },
      { en: "the fellowship", fr: "la communauté", example: "The fellowship has nine members." },
      { en: "a wizard", fr: "un magicien", example: "Gandalf is a wizard." },
      { en: "an elf / elves", fr: "un elfe / des elfes", example: "Elves live for thousands of years." },
      { en: "a dwarf / dwarves", fr: "un nain / des nains", example: "Gimli is a proud dwarf." },
      { en: "a king", fr: "un roi", example: "Aragorn will become king." },
      { en: "to rule", fr: "gouverner, régner", example: "Sauron wants to rule Middle-earth." },
      { en: "a burden", fr: "un fardeau", example: "The Ring is a heavy burden." },
      { en: "brave", fr: "courageux", example: "Sam is incredibly brave." },
      { en: "to betray", fr: "trahir", example: "Saruman betrayed Gandalf." },
      { en: "a shire", fr: "un comté", example: "The hobbits come from the Shire." },
    ],
    exercises: [
      { type: "mcq", q: "Frodo ___ destroy the Ring. There's no other choice.", options: ["should", "must", "might", "can"], answer: 1, explain: "Obligation forte → must." },
      { type: "mcq", q: "You ___ put on the Ring! Sauron will see you.", options: ["mustn't", "don't have to", "shouldn't to", "can"], answer: 0, explain: "Interdiction → mustn't." },
      { type: "mcq", q: "If I ___ you, I would leave the Shire.", options: ["am", "was be", "were", "would be"], answer: 2, explain: "Conditionnel type 2 : If I were you..." },
      { type: "gap", q: "If Sauron gets the Ring, he ___ (rule) the world.", answers: ["will rule"], explain: "Type 1 : if + présent, will + base." },
      { type: "gap", q: "If I had a sword, I ___ (fight) the orcs.", answers: ["would fight", "'d fight"], explain: "Type 2 : if + prétérit, would + base." },
      { type: "gap", q: "If Boromir had listened, he would have ___ (survive).", answers: ["survived"], explain: "Type 3 : would have + participe passé." },
      { type: "translate", fr: "Tu devrais faire confiance à Sam.", answers: ["you should trust sam"], explain: "Conseil → should." },
      { type: "translate", fr: "Gandalf est peut-être vivant.", answers: ["gandalf might be alive", "gandalf may be alive"], explain: "Probabilité → might / may." },
      { type: "order", words: ["can", "Legolas", "very", "see", "far"], answer: "Legolas can see very far" },
      { type: "writing", prompt: "« If I had the One Ring, I would... » Écris un paragraphe (au moins 80 mots) en utilisant au moins 3 conditionnels et 3 modaux différents.", minWords: 80 },
    ],
  },

  // ----------------------------------------------------------
  {
    id: "vikings",
    title: "Vikings",
    subtitle: "Past continuous & comparatifs",
    emoji: "🪓",
    theme: "#2c6e8f",
    skin: { font: "Uncial Antiqua", bg: "radial-gradient(ellipse at 50% -10%, #2d3e4f 0%, #121a22 55%, #06090c 100%)", particles: "🪓 🛡️ ❄️ ⚡" },
    tagline: "Fortune favours the brave. Skål!",
    ranks: ["Thrall", "Freeman", "Raider", "Jarl", "King of the North"],
    boss: { name: "King Ecbert", emoji: "👑", intro: "Le roi Ecbert de Wessex t'attend avec son armée. Prouve ta valeur et gagne ta place au Valhalla !" },
    quotes: [
      { quote: "Don't waste your time looking back. You're not going that way.", who: "Ragnar Lothbrok", options: ["Bjorn Ironside", "Ragnar Lothbrok", "Floki", "Rollo"], answer: 1 },
      { quote: "Power is always dangerous. It attracts the worst and corrupts the best.", who: "Ragnar Lothbrok", options: ["Ragnar Lothbrok", "King Ecbert", "Lagertha", "Athelstan"], answer: 0 },
    ],
    intro:
      "Embarque sur un drakkar avec Ragnar et ses fils. Au programme : raconter une bataille (past continuous) et comparer les guerriers (comparatifs, superlatifs).",
    vocab: [
      { en: "a raid", fr: "un raid, une attaque", example: "The raid on Lindisfarne shocked England." },
      { en: "a warrior", fr: "un guerrier", example: "Lagertha is a fearless warrior." },
      { en: "a shield", fr: "un bouclier", example: "Raise your shields!" },
      { en: "an axe", fr: "une hache", example: "Floki carved the ship with an axe." },
      { en: "a longship", fr: "un drakkar", example: "The longship can sail up rivers." },
      { en: "an earl", fr: "un jarl, un comte", example: "Ragnar challenged the Earl." },
      { en: "a settlement", fr: "une colonie, un village", example: "They built a settlement in Wessex." },
      { en: "to conquer", fr: "conquérir", example: "They wanted to conquer Paris." },
      { en: "a monk", fr: "un moine", example: "Athelstan was a monk." },
      { en: "fearless", fr: "intrépide", example: "Ivar was fearless and cruel." },
      { en: "Valhalla", fr: "le Valhalla (paradis des guerriers)", example: "Warriors hope to reach Valhalla." },
      { en: "to seize", fr: "s'emparer de", example: "They seized the gold." },
    ],
    exercises: [
      { type: "mcq", q: "The monks ___ when the Vikings arrived.", options: ["prayed", "were praying", "have prayed", "pray"], answer: 1, explain: "Action en cours interrompue → past continuous." },
      { type: "mcq", q: "Ivar is ___ of all Ragnar's sons.", options: ["the more cruel", "crueler", "the cruellest", "most cruel"], answer: 2, explain: "Superlatif : the + adj-est (cruel → the cruellest / the most cruel)." },
      { type: "mcq", q: "Paris was ___ than any English town.", options: ["more big", "bigger", "biggest", "more bigger"], answer: 1, explain: "Adjectif court : big → bigger (doublement du g)." },
      { type: "gap", q: "While Ragnar ___ (sail) to England, Lagertha ruled Kattegat.", answers: ["was sailing"], explain: "while + past continuous." },
      { type: "gap", q: "Bjorn is as ___ (strong) as his father.", answers: ["strong"], explain: "as + adjectif (forme simple) + as." },
      { type: "gap", q: "This is the ___ (bad) winter we have ever had.", answers: ["worst"], explain: "bad → worse → the worst." },
      { type: "translate", fr: "Nous dormions quand l'attaque a commencé.", answers: ["we were sleeping when the attack started", "we were sleeping when the attack began"], explain: "past continuous + when + past simple." },
      { type: "translate", fr: "Lagertha est plus courageuse que le jarl.", answers: ["lagertha is braver than the earl", "lagertha is more courageous than the earl"], explain: "brave → braver than." },
      { type: "order", words: ["were", "What", "you", "doing", "?"], answer: "What were you doing ?" },
      { type: "writing", prompt: "Raconte un raid viking du point de vue d'un moine anglais (au moins 80 mots). Utilise le past continuous + past simple, et au moins 2 comparatifs.", minWords: 80 },
    ],
  },

  // ----------------------------------------------------------
  {
    id: "peaky",
    title: "Peaky Blinders",
    subtitle: "Discours indirect & British English",
    emoji: "🎩",
    theme: "#3d3d3d",
    skin: { font: "Limelight", bg: "radial-gradient(ellipse at 50% -10%, #3a3a3a 0%, #181716 55%, #070707 100%)", particles: "🎩 🐎 🃏 💰" },
    tagline: "By order of the Peaky Blinders.",
    ranks: ["Errand Boy", "Bookie's Runner", "Peaky Blinder", "Lieutenant", "Head of the Family"],
    boss: { name: "Inspector Campbell", emoji: "🕵️", intro: "L'inspecteur Campbell t'a convoqué au commissariat. Réponds sans trembler, ou tu finiras derrière les barreaux." },
    quotes: [
      { quote: "I don't pay for suits. My suits are on the house or the house burns down.", who: "Tommy Shelby", options: ["Arthur Shelby", "Alfie Solomons", "Tommy Shelby", "John Shelby"], answer: 2 },
      { quote: "I'm not a traitor to my class. I am just an extreme example of what a working man can achieve.", who: "Tommy Shelby", options: ["Tommy Shelby", "Polly Gray", "Inspector Campbell", "Ada Shelby"], answer: 0 },
    ],
    intro:
      "Birmingham, 1919. Par ordre des Peaky Blinders, tu vas apprendre le discours indirect (« il a dit que... ») et l'anglais britannique.",
    vocab: [
      { en: "a gang", fr: "un gang", example: "The Peaky Blinders are a Birmingham gang." },
      { en: "a bet", fr: "un pari", example: "He placed a bet on the horse." },
      { en: "a bookmaker", fr: "un bookmaker", example: "Shelby Company Limited is a bookmaker." },
      { en: "a razor blade", fr: "une lame de rasoir", example: "They hide razor blades in their caps." },
      { en: "a cap", fr: "une casquette", example: "Tommy never takes off his cap." },
      { en: "a deal", fr: "un accord, une affaire", example: "Let's make a deal." },
      { en: "a threat", fr: "une menace", example: "Is that a threat?" },
      { en: "to smuggle", fr: "faire de la contrebande", example: "They smuggled whisky." },
      { en: "a rival", fr: "un rival", example: "Alfie Solomons is a dangerous rival." },
      { en: "ruthless", fr: "impitoyable", example: "Tommy can be ruthless." },
      { en: "a factory", fr: "une usine", example: "Smoke came out of the factories." },
      { en: "by order of", fr: "par ordre de", example: "By order of the Peaky Blinders!" },
    ],
    exercises: [
      { type: "mcq", q: '"I am the boss." → Tommy said he ___ the boss.', options: ["is", "was", "has been", "will be"], answer: 1, explain: "Présent → prétérit au discours indirect." },
      { type: "mcq", q: "Tommy ___ Arthur to stay calm.", options: ["said", "told", "says to", "spoke"], answer: 1, explain: "tell + personne + to + base verbale." },
      { type: "mcq", q: '"Where is the money?" → Grace asked where the money ___.', options: ["is", "was", "was it", "is it"], answer: 1, explain: "Pas d'inversion dans une question indirecte + recul du temps." },
      { type: "gap", q: '"I will win the race." → He said he ___ win the race.', answers: ["would"], explain: "will → would." },
      { type: "gap", q: '"Don\'t touch the gun!" → Polly told him ___ touch the gun.', answers: ["not to"], explain: "Ordre négatif → told + personne + not to." },
      { type: "gap", q: '"I stole the guns." → He admitted he ___ the guns.', answers: ["had stolen"], explain: "Prétérit → past perfect (had + participe)." },
      { type: "translate", fr: "Il m'a dit qu'il pouvait payer.", answers: ["he told me he could pay", "he told me that he could pay"], explain: "can → could, tell + personne." },
      { type: "translate", fr: "C'est une menace ?", answers: ["is that a threat", "is it a threat", "is this a threat"], explain: "threat = menace." },
      { type: "order", words: ["told", "He", "to", "me", "leave"], answer: "He told me to leave" },
      { type: "writing", prompt: "Tu es un journaliste de Birmingham en 1920. Rapporte une conversation entre Tommy Shelby et un policier en utilisant le discours indirect (au moins 80 mots).", minWords: 80 },
    ],
  },
];

// Mots irréguliers bonus à réviser (onglet Révision)
window.IRREGULAR_VERBS = [
  ["be", "was/were", "been", "être"], ["become", "became", "become", "devenir"],
  ["begin", "began", "begun", "commencer"], ["break", "broke", "broken", "casser"],
  ["bring", "brought", "brought", "apporter"], ["buy", "bought", "bought", "acheter"],
  ["catch", "caught", "caught", "attraper"], ["choose", "chose", "chosen", "choisir"],
  ["drink", "drank", "drunk", "boire"], ["drive", "drove", "driven", "conduire"],
  ["fall", "fell", "fallen", "tomber"], ["feel", "felt", "felt", "ressentir"],
  ["fight", "fought", "fought", "se battre"], ["find", "found", "found", "trouver"],
  ["fly", "flew", "flown", "voler (air)"], ["forget", "forgot", "forgotten", "oublier"],
  ["give", "gave", "given", "donner"], ["go", "went", "gone", "aller"],
  ["hide", "hid", "hidden", "cacher"], ["keep", "kept", "kept", "garder"],
  ["know", "knew", "known", "savoir"], ["lead", "led", "led", "mener"],
  ["lose", "lost", "lost", "perdre"], ["ride", "rode", "ridden", "chevaucher"],
  ["rise", "rose", "risen", "s'élever"], ["run", "ran", "run", "courir"],
  ["see", "saw", "seen", "voir"], ["seek", "sought", "sought", "chercher"],
  ["sink", "sank", "sunk", "couler"], ["speak", "spoke", "spoken", "parler"],
  ["steal", "stole", "stolen", "voler (dérober)"], ["swear", "swore", "sworn", "jurer"],
  ["take", "took", "taken", "prendre"], ["tell", "told", "told", "dire, raconter"],
  ["think", "thought", "thought", "penser"], ["throw", "threw", "thrown", "jeter"],
  ["win", "won", "won", "gagner"], ["write", "wrote", "written", "écrire"],
];
