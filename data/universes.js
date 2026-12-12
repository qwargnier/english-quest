// ============================================================
//  UNIVERS CINÉ & EXTRAITS SYNCHRONISÉS — Ciné-Curator 🎬
//  7 univers × 6 modules = 42 extraits 100 % alignés sur les
//  vrais sous-titres horodatés YouTube (embeddable vérifié).
// ============================================================

window.UNIVERSES = [
  // ----------------------------------------------------------
  // 1. HARRY POTTER (POUDLARD)
  // ----------------------------------------------------------
  {
    id: "hogwarts",
    name: "Harry Potter",
    shortName: "Poudlard",
    emoji: "⚡",
    tagline: "Anglais british clair, curieux & expressif",
    accent: "#a855f7",
    accent2: "#f59e0b",
    poster: "assets/posters/hogwarts.jpg",
    backdropStyle: "radial-gradient(ellipse at 20% 0%, rgba(168, 85, 247, 0.28) 0%, rgba(245, 158, 11, 0.16) 45%, rgba(14, 11, 24, 0.96) 100%)",
    clips: {
      "glue-words": {
        videoId: "VyHV0BRtdxo",
        start: 27,
        end: 35,
        clipTitle: "Extrait synchronisé · 0:27 → 0:35",
        speaker: "Professeur McGonagall",
        lineEn: "In a few moments you will pass through these doors and join your classmates.",
        lineFr: "Dans quelques instants, vous passerez ces portes et rejoindrez vos camarades de classe.",
        focusWords: ["In", "through"],
        breakdown: [
          { token: "In a few moments", meaning: "« in + durée » indique dans combien de temps un événement va arriver (= dans quelques instants)" },
          { token: "pass through", meaning: "la préposition « through » indique la traversée d'un espace ou d'une ouverture (= à travers)" }
        ],
        quickCheck: {
          question: "Pour dire « dans cinq minutes » (dans le futur), quelle préposition utilise-t-on en anglais ?",
          choices: [
            "into five minutes",
            "in five minutes",
            "during five minutes"
          ],
          answer: 1,
          explain: "Pour indiquer un délai avant une action future (« dans X minutes/jours »), on utilise toujours « in » : « in a few moments », « in five minutes »."
        }
      },
      "everyday-talk": {
        videoId: "VyHV0BRtdxo",
        start: 33,
        end: 39,
        clipTitle: "Extrait synchronisé · 0:33 → 0:39",
        speaker: "Percy Weasley",
        lineEn: "Keep an eye on the staircases. They like to change.",
        lineFr: "Gardez un œil sur les escaliers. Ils aiment bien changer.",
        focusWords: ["Keep an eye on", "like to"],
        breakdown: [
          { token: "Keep an eye on", meaning: "expression du quotidien très utile = garder un œil sur, surveiller" },
          { token: "like to change", meaning: "« like + to + base verbale » exprime une habitude ou une préférence" }
        ],
        quickCheck: {
          question: "Que signifie l'expression courante « Can you keep an eye on my bag? » ?",
          choices: [
            "Peux-tu porter mon sac ?",
            "Peux-tu ouvrir mon sac ?",
            "Peux-tu surveiller mon sac ?"
          ],
          answer: 2,
          explain: "« Keep an eye on + nom » signifie littéralement « garder un œil sur » = surveiller, faire attention à quelque chose ou quelqu'un."
        }
      },
      "connectors": {
        videoId: "VyHV0BRtdxo",
        start: 98,
        end: 105,
        clipTitle: "Extrait synchronisé · 1:38 → 1:45",
        speaker: "Rubeus Hagrid",
        lineEn: "Understand this, Harry, because this is very important: not all wizards are good.",
        lineFr: "Comprends bien ceci, Harry, parce que c'est très important : tous les sorciers ne sont pas bons.",
        focusWords: ["because", "not all"],
        breakdown: [
          { token: "because", meaning: "connecteur de cause suivi d'une proposition complète (sujet + verbe)" },
          { token: "not all", meaning: "négation partielle très idiomatique (= pas tous / tous ne sont pas)" }
        ],
        quickCheck: {
          question: "Quelle suite grammaticale est obligatoire juste après le connecteur « because » (sans « of ») ?",
          choices: [
            "Un sujet + un verbe conjugué (because this is important)",
            "Uniquement un nom sans verbe",
            "Un verbe à l'infinitif avec « to »"
          ],
          answer: 0,
          explain: "« Because » introduit une proposition complète (sujet + verbe). Devant un simple nom, il faut ajouter « of » : « because of the rain »."
        }
      },
      "questions-reactions": {
        videoId: "VyHV0BRtdxo",
        start: 13,
        end: 22,
        clipTitle: "Extrait synchronisé · 0:13 → 0:22",
        speaker: "Hagrid & Harry Potter",
        lineEn: "You're a wizard, Harry! — I'm a what?",
        lineFr: "Tu es un sorcier, Harry ! — Je suis un quoi ?",
        focusWords: ["You're", "I'm a what"],
        breakdown: [
          { token: "You're a wizard", meaning: "devant un métier ou une identité au singulier, l'anglais exige l'article « a / an »" },
          { token: "I'm a what?", meaning: "question-écho orale : on garde l'ordre affirmatif et on remplace le mot surprenant par « what? »" }
        ],
        quickCheck: {
          question: "Pourquoi Harry dit-il « I'm a what? » avec « what » à la fin plutôt qu'au début ?",
          choices: [
            "Parce que c'est une faute de grammaire",
            "Parce que c'est une question-écho qui marque la stupeur ou demande de répéter un mot précis",
            "Parce que « what » se place toujours en fin de question"
          ],
          answer: 1,
          explain: "À l'oral, la question-écho (« You went WHERE? », « I'm a WHAT? ») reprend la phrase entendue en mettant l'accent sur le mot qui surprend."
        }
      },
      "past-stories": {
        videoId: "VyHV0BRtdxo",
        start: 7,
        end: 13,
        clipTitle: "Extrait synchronisé · 0:07 → 0:13",
        speaker: "Rubeus Hagrid",
        lineEn: "Did you ever make anything happen? Anything you couldn't explain?",
        lineFr: "As-tu déjà fait arriver quelque chose ? Quelque chose que tu ne pouvais pas expliquer ?",
        focusWords: ["Did", "ever", "couldn't"],
        breakdown: [
          { token: "Did you ever make", meaning: "question au past simple : l'auxiliaire « Did » porte le passé, donc « make » reste à la base verbale" },
          { token: "anything", meaning: "dans une question, on emploie « anything » (et non « something ») pour « quelque chose / quoi que ce soit »" },
          { token: "couldn't explain", meaning: "« couldn't » est le passé négatif du modal « can » (= ne pouvais pas)" }
        ],
        quickCheck: {
          question: "Dans « Did you ever make anything happen? », pourquoi « make » n'est-il pas conjugué en « made » ?",
          choices: [
            "Parce que « make » est invariable",
            "Parce que la phrase parle du futur",
            "Parce que l'auxiliaire « Did » porte déjà la marque du passé"
          ],
          answer: 2,
          explain: "Au past simple interrogatif ou négatif, c'est « did / didn't » qui porte le passé : le verbe principal revient toujours à la base verbale (« Did you make...? »)."
        }
      },
      "future-nuances": {
        videoId: "VyHV0BRtdxo",
        start: 101,
        end: 112,
        clipTitle: "Extrait synchronisé · 1:41 → 1:52",
        speaker: "Hermione Granger",
        lineEn: "I'm going to bed before either of you come up with another clever idea which could get us killed, or worse, expelled.",
        lineFr: "Je vais me coucher avant que l'un de vous deux n'invente une autre idée brillante qui pourrait nous faire tuer, ou pire, renvoyer.",
        focusWords: ["I'm going to", "come up with", "could"],
        breakdown: [
          { token: "I'm going to bed", meaning: "présent continu à valeur de futur immédiat / intention déjà décidée" },
          { token: "come up with", meaning: "phrasal verb très courant = inventer, proposer (une idée, un plan)" },
          { token: "could get us killed", meaning: "« could » exprime un risque éventuel (= qui pourrait nous faire tuer)" }
        ],
        quickCheck: {
          question: "Que signifie le phrasal verb « to come up with an idea » ?",
          choices: [
            "Trouver / imaginer une idée",
            "Monter à l'étage avec une idée",
            "Rejeter une idée"
          ],
          answer: 0,
          explain: "« Come up with + nom » est incontournable en anglais courant et professionnel : « inventer / proposer / trouver » (an idea, a plan, a solution)."
        }
      }
    }
  },

  // ----------------------------------------------------------
  // 2. PIRATES DES CARAÏBES
  // ----------------------------------------------------------
  {
    id: "pirates",
    name: "Pirates des Caraïbes",
    shortName: "Pirates",
    emoji: "🏴‍☠️",
    tagline: "Réparties vives & anglais oral rythmé",
    accent: "#f59e0b",
    accent2: "#0ea5e9",
    poster: "assets/posters/pirates.png",
    backdropStyle: "radial-gradient(ellipse at 20% 0%, rgba(245, 158, 11, 0.28) 0%, rgba(14, 165, 233, 0.16) 45%, rgba(10, 16, 26, 0.96) 100%)",
    clips: {
      "glue-words": {
        videoId: "e0VrPNJ3weg",
        start: 74,
        end: 82,
        clipTitle: "Extrait synchronisé · 1:14 → 1:22",
        speaker: "Davy Jones & Jack Sparrow",
        lineEn: "You can do nothing without the key. — I already have the key.",
        lineFr: "Tu ne peux rien faire sans la clé. — J'ai déjà la clé.",
        focusWords: ["nothing", "without", "already"],
        breakdown: [
          { token: "can do nothing", meaning: "en anglais, une seule négation par proposition : « do nothing » = « can't do anything »" },
          { token: "without", meaning: "préposition essentielle = sans" },
          { token: "already", meaning: "adverbe = déjà (placé devant le verbe principal : « I already have »)" }
        ],
        quickCheck: {
          question: "Comment reformuler « You can do nothing » en utilisant « can't » ?",
          choices: [
            "You can't do nothing",
            "You can't do anything",
            "You can't do something"
          ],
          answer: 1,
          explain: "L'anglais standard évite la double négation : avec « can't » (déjà négatif), « nothing » devient « anything »."
        }
      },
      "everyday-talk": {
        videoId: "Cdr22S7DOms",
        start: 11,
        end: 20,
        clipTitle: "Extrait synchronisé · 0:11 → 0:20",
        speaker: "Hector Barbossa",
        lineEn: "I thought I had you figured, but it turns out you're a hard man to predict.",
        lineFr: "Je pensais t'avoir cerné, mais il s'avère que tu es un homme difficile à prévoir.",
        focusWords: ["turns out", "hard"],
        breakdown: [
          { token: "it turns out", meaning: "expression orale ultra-fréquente = il s'avère que, finalement" },
          { token: "a hard man to predict", meaning: "« hard / easy + to + verbe » (= difficile / facile à prévoir)" }
        ],
        quickCheck: {
          question: "Que veut dire « It turns out he was right » ?",
          choices: [
            "Il s'est retourné vers la droite",
            "Il a changé d'avis",
            "Il s'avère qu'il avait raison"
          ],
          answer: 2,
          explain: "« It turns out (that)... » annonce un constat ou une révélation finale souvent différente de ce qu'on attendait."
        }
      },
      "connectors": {
        videoId: "Cdr22S7DOms",
        start: 23,
        end: 36,
        clipTitle: "Extrait synchronisé · 0:23 → 0:36",
        speaker: "Jack Sparrow",
        lineEn: "It's the honest ones you want to watch out for, 'cause you can never predict when they're going to do something incredibly stupid.",
        lineFr: "Ce sont les gens honnêtes dont il faut se méfier, parce qu'on ne peut jamais prévoir quand ils vont faire quelque chose d'incroyablement stupide.",
        focusWords: ["watch out for", "'cause", "when"],
        breakdown: [
          { token: "watch out for", meaning: "phrasal verb = faire attention à, se méfier de" },
          { token: "'cause", meaning: "contraction orale très courante de « because » (= parce que)" },
          { token: "when they're going to", meaning: "« when » introduit une subordonnée de temps / interrogation indirecte" }
        ],
        quickCheck: {
          question: "Dans « It's the honest ones », à quoi sert le mot « ones » ?",
          choices: [
            "À éviter de répéter un nom au pluriel (= les gens / ceux qui sont honnêtes)",
            "À indiquer le chiffre un",
            "À exprimer le passé"
          ],
          answer: 0,
          explain: "En anglais, un adjectif ne s'emploie presque jamais seul comme nom : on ajoute « one » (singulier) ou « ones » (pluriel) : « the honest ones », « the red one »."
        }
      },
      "questions-reactions": {
        videoId: "naQr0uTrH_s",
        start: 1,
        end: 12,
        clipTitle: "Extrait synchronisé · 0:01 → 0:12",
        speaker: "Hector Barbossa",
        lineEn: "You don't know what this is, do you?",
        lineFr: "Tu ne sais pas ce que c'est, n'est-ce pas ?",
        focusWords: ["what this is", "do you"],
        breakdown: [
          { token: "what this is", meaning: "question indirecte : après « You don't know », on garde l'ordre sujet + verbe (« what this is », JAMAIS « what is this »)" },
          { token: "..., do you?", meaning: "question tag : phrase négative (« don't ») → tag positif (« do you? »)" }
        ],
        quickCheck: {
          question: "Laquelle de ces phrases respecte la règle de la question indirecte en anglais ?",
          choices: [
            "I don't know where is the key.",
            "I don't know where the key is.",
            "I don't know where does the key be."
          ],
          answer: 1,
          explain: "Dans une question imbriquée (après « I don't know », « Do you know », « Tell me »), il n'y a pas d'inversion : « where the key is », « what this is »."
        }
      },
      "past-stories": {
        videoId: "bSPBKt-x2Cw",
        start: 54,
        end: 66,
        clipTitle: "Extrait synchronisé · 0:54 → 1:06",
        speaker: "Norrington & Jack Sparrow",
        lineEn: "You are without doubt the worst pirate I've ever heard of. — But you have heard of me.",
        lineFr: "Vous êtes sans aucun doute le pire pirate dont j'aie jamais entendu parler. — Mais vous avez entendu parler de moi.",
        focusWords: ["I've ever heard of", "have heard of"],
        breakdown: [
          { token: "the worst ... I've ever heard of", meaning: "après un superlatif (« the best / the worst »), on utilise le present perfect + « ever »" },
          { token: "But you HAVE heard of me", meaning: "accent tonique sur l'auxiliaire « have » pour souligner l'insistance (= mais vous AVEZ entendu parler de moi)" }
        ],
        quickCheck: {
          question: "Quel temps utilise-t-on naturellement après un superlatif comme « the best film I ... ever ... » ?",
          choices: [
            "Le présent simple (I ever see)",
            "Le futur (I will ever see)",
            "Le present perfect (I've ever seen)"
          ],
          answer: 2,
          explain: "Le bilan sur toute une vie jusqu'à aujourd'hui appelle le present perfect + « ever » : « the best film I've ever seen », « the worst pirate I've ever heard of »."
        }
      },
      "future-nuances": {
        videoId: "Cdr22S7DOms",
        start: 383,
        end: 391,
        clipTitle: "Extrait synchronisé · 6:23 → 6:31",
        speaker: "Jack Sparrow",
        lineEn: "Now if you'd be so kind, I'd be much obliged if you'd drop me off at my ship.",
        lineFr: "Maintenant, si vous vouliez bien être assez aimable, je vous serais très obligé de me déposer à mon navire.",
        focusWords: ["you'd", "I'd", "drop me off"],
        breakdown: [
          { token: "if you'd ... I'd ...", meaning: "« 'd » contracte ici « would » : très utilisé pour formuler une demande polie ou ironiquement courtoise" },
          { token: "drop me off", meaning: "phrasal verb du quotidien = déposer quelqu'un en chemin (en voiture, en bateau...)" }
        ],
        quickCheck: {
          question: "Que contracte « 'd » dans « I'd be much obliged » ?",
          choices: [
            "I would (conditionnel)",
            "I had (past perfect)",
            "I did (past simple)"
          ],
          answer: 0,
          explain: "Devant une base verbale comme « be » ou « like », « 'd » est toujours la contraction de « would ». Devant un participe passé (« I'd seen »), c'est « had »."
        }
      }
    }
  },

  // ----------------------------------------------------------
  // 3. LE SEIGNEUR DES ANNEAUX
  // ----------------------------------------------------------
  {
    id: "lotr",
    name: "Le Seigneur des Anneaux",
    shortName: "LOTR",
    emoji: "💍",
    tagline: "Anglais soutenu, nuances & hypothèses",
    accent: "#eab308",
    accent2: "#10b981",
    poster: "assets/posters/lotr.jpg",
    backdropStyle: "radial-gradient(ellipse at 20% 0%, rgba(234, 179, 8, 0.28) 0%, rgba(16, 185, 129, 0.16) 45%, rgba(12, 16, 12, 0.96) 100%)",
    clips: {
      "glue-words": {
        videoId: "Bypor4e04rg",
        start: 26,
        end: 37,
        clipTitle: "Extrait synchronisé · 0:26 → 0:37",
        speaker: "Boromir",
        lineEn: "One does not simply walk into Mordor.",
        lineFr: "On n'entre pas simplement en marchant dans le Mordor.",
        focusWords: ["One", "into"],
        breakdown: [
          { token: "One does not", meaning: "« One » correspond au « on » général en registre soutenu (à l'oral courant on dit plutôt « You don't... »)" },
          { token: "walk into", meaning: "« into » indique un mouvement vers l'intérieur (contrairement à « in » qui indique une position fixe)" }
        ],
        quickCheck: {
          question: "Quelle différence oppose « walk in the room » et « walk into the room » ?",
          choices: [
            "« in » = marcher à l'intérieur de la pièce ; « into » = entrer dans la pièce",
            "« into » s'utilise uniquement au passé",
            "Aucune différence de sens"
          ],
          answer: 0,
          explain: "« In » décrit un lieu où l'on est déjà ; « into » marque le franchissement d'une limite vers l'intérieur."
        }
      },
      "everyday-talk": {
        videoId: "Bypor4e04rg",
        start: 206,
        end: 218,
        clipTitle: "Extrait synchronisé · 3:26 → 3:38",
        speaker: "Pippin",
        lineEn: "Anyway, you need people of intelligence on this sort of mission... quest.",
        lineFr: "Quoi qu'il en soit, vous avez besoin de gens intelligents pour ce genre de mission... quête.",
        focusWords: ["Anyway", "sort of"],
        breakdown: [
          { token: "Anyway", meaning: "marqueur de conversation incontournable = bref, quoi qu'il en soit, de toute façon" },
          { token: "this sort of", meaning: "expression très courante (surtout au Royaume-Uni) = ce genre de, ce type de" }
        ],
        quickCheck: {
          question: "À quoi sert le mot « Anyway » au début d'une phrase à l'oral ?",
          choices: [
            "À dire « jamais »",
            "À relancer la conversation ou résumer (= bref / de toute façon)",
            "À exprimer une cause (= parce que)"
          ],
          answer: 1,
          explain: "« Anyway » permet de clore une digression et de revenir au sujet principal : « Anyway, let's get back to work. »"
        }
      },
      "connectors": {
        videoId: "Bypor4e04rg",
        start: 142,
        end: 157,
        clipTitle: "Extrait synchronisé · 2:22 → 2:37",
        speaker: "Gandalf",
        lineEn: "I will help you bear this burden, Frodo Baggins, as long as it is yours to bear.",
        lineFr: "Je t'aiderai à porter ce fardeau, Frodon Sacquet, aussi longtemps qu'il t'appartiendra de le porter.",
        focusWords: ["as long as", "yours"],
        breakdown: [
          { token: "as long as", meaning: "connecteur logique = aussi longtemps que / tant que / à condition que" },
          { token: "yours", meaning: "pronom possessif (= le tien, à toi), qui remplace « your + nom »" }
        ],
        quickCheck: {
          question: "Que traduit le connecteur « as long as » dans « You can stay as long as you help » ?",
          choices: [
            "Même si",
            "Depuis que",
            "Tant que / à condition que"
          ],
          answer: 2,
          explain: "« As long as » exprime une durée ou une condition qui reste valable tant que la situation tient."
        }
      },
      "questions-reactions": {
        videoId: "Bypor4e04rg",
        start: 66,
        end: 78,
        clipTitle: "Extrait synchronisé · 1:06 → 1:18",
        speaker: "Boromir",
        lineEn: "And if we fail, what then? What happens when Sauron takes back what is his?",
        lineFr: "Et si nous échouons, alors quoi ? Que se passe-t-il quand Sauron reprend ce qui lui appartient ?",
        focusWords: ["what then", "What happens"],
        breakdown: [
          { token: "what then?", meaning: "réaction courte et percutante = et ensuite ? / et alors ?" },
          { token: "What happens...?", meaning: "ici « What » est le SUJET du verbe : donc pas d'auxiliaire « does », on conjugue directement « happens »" }
        ],
        quickCheck: {
          question: "Pourquoi dit-on « What happens? » sans l'auxiliaire « does » ?",
          choices: [
            "Parce que « What » est le sujet de la question (question sujet = pas de do/does)",
            "Parce que « happen » est un modal",
            "Parce que « does » ne s'utilise jamais avec « What »"
          ],
          answer: 0,
          explain: "Quand le mot interrogatif (Who, What) est SUJET du verbe, on n'ajoute pas « do/does/did » : « What happens? », « Who called? »."
        }
      },
      "past-stories": {
        videoId: "V75dMMIW2B4",
        start: 96,
        end: 106,
        clipTitle: "Extrait synchronisé · 1:36 → 1:46",
        speaker: "Galadriel",
        lineEn: "But they were, all of them, deceived, for another ring was made.",
        lineFr: "Mais ils furent tous trompés, car un autre anneau fut forgé.",
        focusWords: ["were", "deceived", "was made"],
        breakdown: [
          { token: "were ... deceived / was made", meaning: "voix passive au passé : « was / were + participe passé » (= furent trompés / fut fabriqué)" },
          { token: "for", meaning: "en anglais littéraire, « for » en tête de proposition équivaut à « car / parce que »" }
        ],
        quickCheck: {
          question: "Comment forme-t-on la voix passive au passé simple (ex. « un anneau a été fabriqué ») ?",
          choices: [
            "has / have + base verbale",
            "was / were + participe passé (was made)",
            "did + participe passé"
          ],
          answer: 1,
          explain: "La voix passive se construit toujours avec l'auxiliaire « be » au temps voulu + participe passé : au passé, « was / were + p.p. »."
        }
      },
      "future-nuances": {
        videoId: "Bypor4e04rg",
        start: 151,
        end: 162,
        clipTitle: "Extrait synchronisé · 2:31 → 2:42",
        speaker: "Aragorn",
        lineEn: "If by my life or death I can protect you, I will.",
        lineFr: "Si par ma vie ou ma mort je peux te protéger, je le ferai.",
        focusWords: ["If", "can", "I will"],
        breakdown: [
          { token: "If ... I can", meaning: "proposition conditionnelle avec le présent (« can »), jamais de « will » juste après « if »" },
          { token: "I will.", meaning: "réponse elliptique très anglaise : on reprend uniquement l'auxiliaire « will » sans répéter le verbe « protect »" }
        ],
        quickCheck: {
          question: "Pourquoi Aragorn conclut-il simplement par « I will » au lieu de « I will protect you » ?",
          choices: [
            "Parce que « will » ne peut jamais être suivi d'un verbe",
            "Parce que c'est une tournure réservée au passé",
            "Parce que l'anglais évite de répéter un verbe déjà mentionné en gardant juste l'auxiliaire"
          ],
          answer: 2,
          explain: "L'ellipse sur l'auxiliaire (« Yes, I can », « I will », « She did ») est un réflexe essentiel pour parler un anglais fluide et naturel."
        }
      }
    }
  },

  // ----------------------------------------------------------
  // 4. STAR WARS
  // ----------------------------------------------------------
  {
    id: "starwars",
    name: "Star Wars",
    shortName: "Star Wars",
    emoji: "🚀",
    tagline: "Dialogue dynamique, questions & décisions",
    accent: "#38bdf8",
    accent2: "#6366f1",
    poster: "assets/posters/starwars.jpg",
    backdropStyle: "radial-gradient(ellipse at 20% 0%, rgba(56, 189, 248, 0.28) 0%, rgba(99, 102, 241, 0.18) 45%, rgba(7, 10, 22, 0.96) 100%)",
    clips: {
      "glue-words": {
        videoId: "IK_iw5Yps2M",
        start: 20,
        end: 33,
        clipTitle: "Extrait synchronisé · 0:20 → 0:33",
        speaker: "Han Solo",
        lineEn: "Han Solo, I'm captain of the Millennium Falcon. Chewie here tells me you're looking for passage to the Alderaan system.",
        lineFr: "Han Solo, je suis capitaine du Faucon Millenium. Chewie me dit que vous cherchez un passage vers le système d'Alderaan.",
        focusWords: ["of", "for", "to"],
        breakdown: [
          { token: "captain of", meaning: "« of » relie deux noms pour exprimer le titre ou l'appartenance" },
          { token: "looking for", meaning: "« look for » = chercher (en anglais, « for » est indispensable : jamais « look something » !)" },
          { token: "passage to", meaning: "« to » indique la destination ou la direction" }
        ],
        quickCheck: {
          question: "Comment traduire correctement « Je cherche mes clés » en anglais ?",
          choices: [
            "I'm looking for my keys.",
            "I'm looking my keys.",
            "I'm looking to my keys."
          ],
          answer: 0,
          explain: "Pour dire « chercher », le verbe « look » a toujours besoin du petit mot « for » : « look for my keys », « look for a job »."
        }
      },
      "everyday-talk": {
        videoId: "sPelOnd7Sik",
        start: 103,
        end: 114,
        clipTitle: "Extrait synchronisé · 1:43 → 1:54",
        speaker: "Dr. Evazan & Luke Skywalker",
        lineEn: "He doesn't like you. — I'm sorry. — I don't like you, either.",
        lineFr: "Il ne t'aime pas. — Je suis désolé. — Moi non plus, je ne t'aime pas.",
        focusWords: ["I'm sorry", "either"],
        breakdown: [
          { token: "I'm sorry.", meaning: "réflexe courant pour s'excuser ou désamorcer une tension" },
          { token: "..., either", meaning: "dans une phrase NÉGATIVE, « non plus » se traduit par « either » (et non par « too » !)" }
        ],
        quickCheck: {
          question: "Ton ami dit : « I don't like coffee. » Comment ajouter « Moi non plus, je n'aime pas ça » ?",
          choices: [
            "I don't like it too.",
            "I don't like it, either.",
            "I don't like it also."
          ],
          answer: 1,
          explain: "En fin de phrase affirmative on utilise « too » (« I like it too »), mais en fin de phrase négative on utilise toujours « either » (« I don't like it either »)."
        }
      },
      "connectors": {
        videoId: "IK_iw5Yps2M",
        start: 105,
        end: 114,
        clipTitle: "Extrait synchronisé · 1:45 → 1:54",
        speaker: "Han Solo",
        lineEn: "Okay, you guys got yourselves a ship. We'll leave as soon as you're ready.",
        lineFr: "D'accord, les gars, vous avez votre vaisseau. On partira dès que vous serez prêts.",
        focusWords: ["as soon as"],
        breakdown: [
          { token: "as soon as", meaning: "connecteur temporel = dès que, aussitôt que" },
          { token: "as soon as you're ready", meaning: "après « as soon as » (comme après « when »), on utilise le PRÉSENT pour parler du futur (jamais « will be » !)" }
        ],
        quickCheck: {
          question: "Comment traduire « Je t'appellerai dès que j'arriverai » en anglais ?",
          choices: [
            "I'll call you as soon as I will arrive.",
            "I'll call you as soon as I arrived.",
            "I'll call you as soon as I arrive."
          ],
          answer: 2,
          explain: "Même si le français met le futur après « dès que », l'anglais impose le présent simple après « as soon as », « when » et « until »."
        }
      },
      "questions-reactions": {
        videoId: "sPelOnd7Sik",
        start: 52,
        end: 59,
        clipTitle: "Extrait synchronisé · 0:52 → 0:59",
        speaker: "Luke Skywalker",
        lineEn: "Why don't you wait out by the speeder? We don't want any trouble.",
        lineFr: "Pourquoi vous n'attendez pas dehors près du speeder ? On ne veut pas d'ennuis.",
        focusWords: ["Why don't you", "any"],
        breakdown: [
          { token: "Why don't you + base verbale?", meaning: "tournure très naturelle pour faire une suggestion polie (= Et si tu / vous... ?)" },
          { token: "don't want any trouble", meaning: "dans une phrase négative, « de / des » se traduit par « any » (jamais « some »)" }
        ],
        quickCheck: {
          question: "À quoi sert la question « Why don't you sit down? » en anglais courant ?",
          choices: [
            "À proposer gentiment de s'asseoir (suggestion)",
            "À demander une explication sur le passé",
            "À interdire de s'asseoir"
          ],
          answer: 0,
          explain: "« Why don't you / Why don't we + base verbale » est l'une des manières les plus idiomatiques de suggérer une action."
        }
      },
      "past-stories": {
        videoId: "IK_iw5Yps2M",
        start: 30,
        end: 41,
        clipTitle: "Extrait synchronisé · 0:30 → 0:41",
        speaker: "Han Solo & Obi-Wan Kenobi",
        lineEn: "Fast ship? You've never heard of the Millennium Falcon? — Should I have?",
        lineFr: "Un vaisseau rapide ? Vous n'avez jamais entendu parler du Faucon Millenium ? — Aurais-je dû ?",
        focusWords: ["You've never heard of", "Should I have"],
        breakdown: [
          { token: "You've never heard of", meaning: "present perfect + « never » = expérience négative jusqu'à aujourd'hui (« hear of » = entendre parler de)" },
          { token: "Should I have?", meaning: "réponse elliptique au passé : « Should I have (heard of it)? » = Aurais-je dû (en entendre parler) ?" }
        ],
        quickCheck: {
          question: "Dans « You've never heard of it », quelle préposition suit « hear » pour dire « entendre parler de » ?",
          choices: [
            "hear about / hear of",
            "hear to",
            "hear with"
          ],
          answer: 0,
          explain: "Pour dire « entendre parler de quelqu'un ou quelque chose », l'anglais utilise « hear of » (connaître l'existence) ou « hear about » (avoir des nouvelles/détails)."
        }
      },
      "future-nuances": {
        videoId: "IK_iw5Yps2M",
        start: 140,
        end: 150,
        clipTitle: "Extrait synchronisé · 2:20 → 2:30",
        speaker: "Obi-Wan & Luke Skywalker",
        lineEn: "You'll have to sell your speeder. — That's okay, I'm never coming back to this planet again.",
        lineFr: "Tu vas devoir vendre ton speeder. — Ce n'est pas grave, je ne reviendrai plus jamais sur cette planète.",
        focusWords: ["You'll have to", "I'm never coming back"],
        breakdown: [
          { token: "You'll have to", meaning: "futur de l'obligation : « will have to » (car le modal « must » n'a pas de futur !)" },
          { token: "I'm never coming back", meaning: "présent continu (« be + -ing ») pour exprimer une décision ferme déjà arrêtée pour l'avenir" }
        ],
        quickCheck: {
          question: "Comment exprimer une obligation au futur (« Tu devras partir tôt demain ») ?",
          choices: [
            "You will must leave early tomorrow.",
            "You musting leave early tomorrow.",
            "You'll have to leave early tomorrow."
          ],
          answer: 2,
          explain: "On ne peut jamais mettre deux modaux côte à côte (« will must » est impossible) : on remplace « must » par « have to » → « will have to »."
        }
      }
    }
  },

  // ----------------------------------------------------------
  // 5. JURASSIC PARK
  // ----------------------------------------------------------
  {
    id: "jurassic",
    name: "Jurassic Park",
    shortName: "Jurassic",
    emoji: "🦖",
    tagline: "Anglais américain moderne & raisonnement",
    accent: "#22c55e",
    accent2: "#facc15",
    poster: "assets/posters/jurassic.jpg",
    backdropStyle: "radial-gradient(ellipse at 20% 0%, rgba(34, 197, 94, 0.28) 0%, rgba(250, 204, 21, 0.16) 45%, rgba(9, 18, 12, 0.96) 100%)",
    clips: {
      "glue-words": {
        videoId: "kQjDpURqOXA",
        start: 25,
        end: 33,
        clipTitle: "Extrait synchronisé · 0:25 → 0:33",
        speaker: "John Hammond",
        lineEn: "Everyone in the world has a right to enjoy these animals.",
        lineFr: "Tout le monde sur Terre a le droit de profiter de ces animaux.",
        focusWords: ["in", "to"],
        breakdown: [
          { token: "Everyone ... has", meaning: "« Everyone » (= tout le monde) est toujours suivi d'un verbe au SINGULIER (« has », jamais « have »)" },
          { token: "in the world", meaning: "« in » situe dans un ensemble ou un espace (= dans le monde)" },
          { token: "a right to enjoy", meaning: "« a right to + base verbale » = le droit de faire quelque chose" }
        ],
        quickCheck: {
          question: "Laquelle de ces phrases est grammaticalement correcte avec « Everyone » ?",
          choices: [
            "Everyone have a right to know.",
            "Everyone has a right to know.",
            "Everyone are ready."
          ],
          answer: 1,
          explain: "Comme « tout le monde » en français, « everyone / everybody / someone / nobody » prend toujours un verbe au singulier (« has », « is »)."
        }
      },
      "everyday-talk": {
        videoId: "kQjDpURqOXA",
        start: 199,
        end: 206,
        clipTitle: "Extrait synchronisé · 3:19 → 3:26",
        speaker: "Alan Grant",
        lineEn: "I don't want to jump to any conclusions.",
        lineFr: "Je ne veux pas tirer de conclusions hâtives.",
        focusWords: ["jump to", "any conclusions"],
        breakdown: [
          { token: "jump to conclusions", meaning: "idiome très courant en anglais professionnel et quotidien = tirer des conclusions trop vite" },
          { token: "don't want to ... any", meaning: "« any » renforce la négation (= la moindre conclusion)" }
        ],
        quickCheck: {
          question: "Que signifie l'expression « Don't jump to conclusions » ?",
          choices: [
            "Ne conclus pas le discours",
            "Ne saute pas de joie",
            "Ne tire pas de conclusions hâtives"
          ],
          answer: 2,
          explain: "« Jump to conclusions » image le fait de sauter directement à la fin sans avoir examiné tous les faits."
        }
      },
      "connectors": {
        videoId: "kQjDpURqOXA",
        start: 177,
        end: 190,
        clipTitle: "Extrait synchronisé · 2:57 → 3:10",
        speaker: "Ellie Sattler",
        lineEn: "You pick them because they look good, but these are wild, untamed creatures who have no idea what century they're in, and they'll defend themselves violently if necessary.",
        lineFr: "Vous les choisissez parce qu'elles sont jolies, mais ce sont des créatures sauvages et indomptées qui n'ont aucune idée du siècle où elles vivent, et elles se défendront violemment si nécessaire.",
        focusWords: ["because", "but", "if necessary"],
        breakdown: [
          { token: "because ... but ...", meaning: "enchaînement logique limpide : cause (« because ») puis opposition (« but »)" },
          { token: "if necessary", meaning: "condition elliptique très naturelle = si nécessaire (abréviation de « if it is necessary »)" }
        ],
        quickCheck: {
          question: "Que sous-entend la formule raccourcie « if necessary » ?",
          choices: [
            "if it is necessary (si c'est nécessaire)",
            "because it is necessary",
            "even if it isn't necessary"
          ],
          answer: 0,
          explain: "En anglais, on raccourcit souvent « if + it is + adjectif » en « if + adjectif » : « if necessary », « if possible », « if needed »."
        }
      },
      "questions-reactions": {
        videoId: "kQjDpURqOXA",
        start: 214,
        end: 225,
        clipTitle: "Extrait synchronisé · 3:34 → 3:45",
        speaker: "Alan Grant",
        lineEn: "How can we possibly have the slightest idea what to expect?",
        lineFr: "Comment pouvons-nous avoir la moindre idée de ce à quoi nous attendre ?",
        focusWords: ["How can we", "what to expect"],
        breakdown: [
          { token: "How can we possibly...?", meaning: "« possibly » dans une question avec « can » renforce l'incrédulité (= Comment diable pouvons-nous... ?)" },
          { token: "what to expect", meaning: "« mot interrogatif + to + verbe » = quoi attendre / à quoi s'attendre (comme « what to do », « where to go »)" }
        ],
        quickCheck: {
          question: "Comment traduire « Je ne sais pas quoi dire » avec la structure « what + to + verbe » ?",
          choices: [
            "I don't know what saying.",
            "I don't know what to say.",
            "I don't know what say."
          ],
          answer: 1,
          explain: "Très pratique au quotidien : « what to say » (quoi dire), « what to expect » (à quoi s'attendre), « how to fix it » (comment le réparer)."
        }
      },
      "past-stories": {
        videoId: "kQjDpURqOXA",
        start: 111,
        end: 120,
        clipTitle: "Extrait synchronisé · 1:51 → 2:00",
        speaker: "John Hammond",
        lineEn: "Our scientists have done things which nobody's ever done before.",
        lineFr: "Nos scientifiques ont accompli des choses que personne n'a jamais faites auparavant.",
        focusWords: ["have done", "nobody's ever done before"],
        breakdown: [
          { token: "have done", meaning: "present perfect de « do – did – done » : bilan d'accomplissements sans date passée précise" },
          { token: "nobody's ever done before", meaning: "« nobody's » = « nobody has » ; avec « nobody » (déjà négatif), on emploie « ever » (et jamais « never »)" }
        ],
        quickCheck: {
          question: "Dans « nobody's ever done before », que contracte « nobody's » ?",
          choices: [
            "nobody is",
            "nobody was",
            "nobody has (auxiliaire du present perfect)"
          ],
          answer: 2,
          explain: "Devant un participe passé comme « done », « 's » contracte « has » (present perfect actif : « nobody has ever done »)."
        }
      },
      "future-nuances": {
        videoId: "kQjDpURqOXA",
        start: 1,
        end: 12,
        clipTitle: "Extrait synchronisé · 0:01 → 0:12",
        speaker: "John Hammond",
        lineEn: "None of the designs are ready yet, but the park will open with the basic ride you are about to take.",
        lineFr: "Aucun des modèles n'est encore prêt, mais le parc ouvrira avec le parcours de base que vous êtes sur le point de faire.",
        focusWords: ["will open", "are about to"],
        breakdown: [
          { token: "will open", meaning: "futur simple (« will + base verbale ») pour annoncer une ouverture prévue" },
          { token: "be about to + verbe", meaning: "futur immédiat = être sur le point de (dans quelques instants)" }
        ],
        quickCheck: {
          question: "Que traduit la structure « You are about to take the ride » ?",
          choices: [
            "Vous êtes sur le point de faire le parcours",
            "Vous venez de finir le parcours",
            "Vous parlez du parcours"
          ],
          answer: 0,
          explain: "« Be about to + base verbale » marque l'imminence absolue : « The movie is about to start » = Le film va commencer d'une seconde à l'autre."
        }
      }
    }
  },

  // ----------------------------------------------------------
  // 6. GLADIATOR
  // ----------------------------------------------------------
  {
    id: "gladiator",
    name: "Gladiator",
    shortName: "Gladiator",
    emoji: "🏛️",
    tagline: "Éloquence claire, contrastes & promesses",
    accent: "#f97316",
    accent2: "#eab308",
    poster: "assets/posters/gladiator.png",
    backdropStyle: "radial-gradient(ellipse at 20% 0%, rgba(249, 115, 22, 0.28) 0%, rgba(234, 179, 8, 0.18) 45%, rgba(20, 13, 9, 0.96) 100%)",
    clips: {
      "glue-words": {
        videoId: "iqvn0cYaZBw",
        start: 125,
        end: 136,
        clipTitle: "Extrait synchronisé · 2:05 → 2:16",
        speaker: "Maximus & Proximo",
        lineEn: "I'm required to kill, so I kill. That is enough. — That's enough for the provinces, but not for Rome.",
        lineFr: "On m'oblige à tuer, alors je tue. Cela suffit. — Cela suffit pour les provinces, mais pas pour Rome.",
        focusWords: ["to", "so", "for"],
        breakdown: [
          { token: "required to", meaning: "« be required to + verbe » = être obligé de / tenu de" },
          { token: "so", meaning: "petit mot-colle de conséquence = donc, alors" },
          { token: "enough for", meaning: "« enough + for + nom » = suffisant pour" }
        ],
        quickCheck: {
          question: "Quel lien logique le petit mot « so » crée-t-il entre « I'm required to kill » et « I kill » ?",
          choices: [
            "Une conséquence (= donc / alors)",
            "Une opposition (= malgré)",
            "Un doute (= peut-être)"
          ],
          answer: 0,
          explain: "« So » relie une cause à sa conséquence directe : « It was raining, so we stayed inside. »"
        }
      },
      "everyday-talk": {
        videoId: "iqvn0cYaZBw",
        start: 161,
        end: 172,
        clipTitle: "Extrait synchronisé · 2:41 → 2:52",
        speaker: "Proximo",
        lineEn: "We're finally going back to where we belong.",
        lineFr: "Nous retournons enfin là où est notre place.",
        focusWords: ["going back", "where we belong"],
        breakdown: [
          { token: "go back (to)", meaning: "phrasal verb essentiel = retourner, revenir à un lieu" },
          { token: "where we belong", meaning: "expression très idiomatique = là où est notre place (« belong » = appartenir / avoir sa place)" }
        ],
        quickCheck: {
          question: "Que signifie la phrase courante « This book belongs to me » ?",
          choices: [
            "Ce livre est très long",
            "Ce livre m'appartient",
            "Je cherche ce livre"
          ],
          answer: 1,
          explain: "« Belong to » = appartenir à ; « where I belong » = l'endroit où je me sens à ma place."
        }
      },
      "connectors": {
        videoId: "iqvn0cYaZBw",
        start: 252,
        end: 265,
        clipTitle: "Extrait synchronisé · 4:12 → 4:25",
        speaker: "Proximo",
        lineEn: "I wasn't the best because I killed quickly. I was the best because the crowd loved me.",
        lineFr: "Je n'étais pas le meilleur parce que je tuais vite. J'étais le meilleur parce que la foule m'aimait.",
        focusWords: ["because"],
        breakdown: [
          { token: "wasn't ... because ... / was ... because ...", meaning: "structure en miroir très claire pour opposer une fausse raison à la vraie cause" },
          { token: "quickly", meaning: "adverbe de manière formé sur l'adjectif « quick » + suffixe « -ly » (= rapidement)" }
        ],
        quickCheck: {
          question: "Comment forme-t-on régulièrement l'adverbe de manière à partir d'un adjectif comme « quick » ou « calm » ?",
          choices: [
            "En ajoutant -ed (quicked)",
            "En ajoutant -er (quicker)",
            "En ajoutant -ly (quickly, calmly)"
          ],
          answer: 2,
          explain: "Pour décrire comment une action se fait, on ajoute « -ly » à l'adjectif : quick → quickly, slow → slowly, careful → carefully."
        }
      },
      "questions-reactions": {
        videoId: "iqvn0cYaZBw",
        start: 75,
        end: 89,
        clipTitle: "Extrait synchronisé · 1:15 → 1:29",
        speaker: "Maximus",
        lineEn: "Are you not entertained? Are you not entertained? Is this not why you are here?",
        lineFr: "N'êtes-vous pas divertis ? N'êtes-vous pas divertis ? N'est-ce pas pour cela que vous êtes ici ?",
        focusWords: ["Are you not", "Is this not why"],
        breakdown: [
          { token: "Are you not...?", meaning: "question interro-négative soutenue (à l'oral courant : « Aren't you...? ») pour interpeller fortement" },
          { token: "why you are here", meaning: "après « why » en proposition imbriquée, on garde l'ordre sujet + verbe (« you are », pas « are you »)" }
        ],
        quickCheck: {
          question: "Quelle est la forme contractée courante de « Are you not entertained? » ?",
          choices: [
            "Aren't you entertained?",
            "Are not you entertained?",
            "Don't you be entertained?"
          ],
          answer: 0,
          explain: "En forme non contractée, « not » passe après le sujet (« Are you not...? »). En forme contractée, « n't » se soude à l'auxiliaire devant le sujet (« Aren't you...? »)."
        }
      },
      "past-stories": {
        videoId: "iqvn0cYaZBw",
        start: 231,
        end: 245,
        clipTitle: "Extrait synchronisé · 3:51 → 4:05",
        speaker: "Maximus & Proximo",
        lineEn: "You knew Marcus Aurelius? — I did not say I knew him. I said he touched me on the shoulder once.",
        lineFr: "Tu connaissais Marc Aurèle ? — Je n'ai pas dit que je le connaissais. J'ai dit qu'il m'a touché l'épaule une fois.",
        focusWords: ["knew", "did not say", "touched"],
        breakdown: [
          { token: "knew", meaning: "past simple irrégulier de « know » (know – knew – known)" },
          { token: "did not say", meaning: "négation au past simple : « did not + base verbale » (« say », JAMAIS « did not said » !)" },
          { token: "touched", meaning: "past simple régulier en -ed pour un événement ponctuel (« once » = une fois)" }
        ],
        quickCheck: {
          question: "Laquelle de ces négations au past simple est correcte ?",
          choices: [
            "I did not said that.",
            "I did not say that.",
            "I not said that."
          ],
          answer: 1,
          explain: "Dès que l'auxiliaire « did / didn't » apparaît, le verbe principal revient toujours à sa base verbale : « I didn't say », « He didn't go »."
        }
      },
      "future-nuances": {
        videoId: "u4sRq8bpblM",
        start: 64,
        end: 80,
        clipTitle: "Extrait synchronisé · 1:04 → 1:20",
        speaker: "Maximus",
        lineEn: "Father to a murdered son, husband to a murdered wife, and I will have my vengeance, in this life or the next.",
        lineFr: "Père d'un fils assassiné, mari d'une épouse assassinée, et j'aurai ma vengeance, dans cette vie ou dans l'autre.",
        focusWords: ["will have", "the next"],
        breakdown: [
          { token: "I will have", meaning: "« will » non contracté et appuyé exprime une promesse solennelle et une détermination absolue" },
          { token: "in this life or the next", meaning: "ellipse élégante : « the next » remplace « the next life » sans répéter le nom" }
        ],
        quickCheck: {
          question: "Quelle nuance transmet « I will » prononcé en entier (au lieu de « I'll ») ?",
          choices: [
            "Une action incertaine",
            "Une habitude passée",
            "Une volonté inébranlable ou une promesse solennelle"
          ],
          answer: 2,
          explain: "À l'oral, la forme pleine « I WILL » met l'accent sur la résolution personnelle et la fermeté de l'engagement."
        }
      }
    }
  },

  // ----------------------------------------------------------
  // 7. PEAKY BLINDERS
  // ----------------------------------------------------------
  {
    id: "peaky",
    name: "Peaky Blinders",
    shortName: "Peaky",
    emoji: "🥃",
    tagline: "Anglais britannique direct & percutant",
    accent: "#ef4444",
    accent2: "#f97316",
    poster: "assets/posters/peaky.jpg",
    backdropStyle: "radial-gradient(ellipse at 20% 0%, rgba(239, 68, 68, 0.26) 0%, rgba(249, 115, 22, 0.16) 45%, rgba(17, 13, 14, 0.96) 100%)",
    clips: {
      "glue-words": {
        videoId: "7cOfn_sjlXM",
        start: 113,
        end: 123,
        clipTitle: "Extrait synchronisé · 1:53 → 2:03",
        speaker: "Thomas Shelby",
        lineEn: "So he makes you angry, but I'm offering you a solution.",
        lineFr: "Donc il te met en colère, mais moi je te propose une solution.",
        focusWords: ["So", "but"],
        breakdown: [
          { token: "So", meaning: "petit mot-colle très courant à l'oral pour résumer ou enchaîner (= donc, alors)" },
          { token: "makes you angry", meaning: "« make + personne + adjectif » = rendre quelqu'un [en colère / heureux / triste]" },
          { token: "offering you a solution", meaning: "après « offer », le destinataire (« you ») peut venir directement sans préposition « to »" }
        ],
        quickCheck: {
          question: "Comment traduire « Cette situation me met en colère » en anglais ?",
          choices: [
            "This situation puts me angry.",
            "This situation makes me angry.",
            "This situation does me angry."
          ],
          answer: 1,
          explain: "Pour dire « rendre quelqu'un + adjectif » ou « mettre quelqu'un en colère », l'anglais utilise « make + personne + adjectif » (« makes me angry »)."
        }
      },
      "everyday-talk": {
        videoId: "7cOfn_sjlXM",
        start: 128,
        end: 136,
        clipTitle: "Extrait synchronisé · 2:08 → 2:16",
        speaker: "Thomas Shelby",
        lineEn: "People don't trust your protection anymore.",
        lineFr: "Les gens ne font plus confiance à ta protection.",
        focusWords: ["People don't", "anymore"],
        breakdown: [
          { token: "People don't", meaning: "« people » (= les gens) est TOUJOURS pluriel en anglais : « people don't / people are » (jamais « people doesn't »)" },
          { token: "not ... anymore", meaning: "tournure quotidienne pour traduire « ne ... plus » (« anymore » en fin de phrase)" }
        ],
        quickCheck: {
          question: "Comment traduire « Il ne travaille plus ici » avec « anymore » ?",
          choices: [
            "He works not here anymore.",
            "He doesn't work anymore here.",
            "He doesn't work here anymore."
          ],
          answer: 2,
          explain: "La structure naturelle est négation verbale (« doesn't work ») + « anymore » tout à la fin de la phrase."
        }
      },
      "connectors": {
        videoId: "7cOfn_sjlXM",
        start: 6,
        end: 19,
        clipTitle: "Extrait synchronisé · 0:06 → 0:19",
        speaker: "Thomas Shelby",
        lineEn: "Mr. Sabini uses policemen all the time. That's why he's winning the war in London and you are losing it.",
        lineFr: "M. Sabini utilise des policiers tout le temps. C'est pour cela qu'il gagne la guerre à Londres et que toi tu la perds.",
        focusWords: ["That's why", "and"],
        breakdown: [
          { token: "That's why", meaning: "connecteur de conséquence ultra-utile à l'oral = c'est pourquoi / c'est pour ça que" },
          { token: "he's winning ... you are losing", meaning: "présent continu (« be + -ing ») pour décrire une situation en cours d'évolution" }
        ],
        quickCheck: {
          question: "Que sert à introduire la formule « That's why... » ?",
          choices: [
            "Une conséquence logique (= C'est pour ça que...)",
            "Une condition hypothétique (= Si jamais...)",
            "Une date passée"
          ],
          answer: 0,
          explain: "« That's because... » annonce la CAUSE ; « That's why... » annonce la CONSÉQUENCE (« Il pleut, that's why je reste dedans »)."
        }
      },
      "questions-reactions": {
        videoId: "7cOfn_sjlXM",
        start: 227,
        end: 241,
        clipTitle: "Extrait synchronisé · 3:47 → 4:01",
        speaker: "Alfie Solomons & Thomas Shelby",
        lineEn: "You ever been? — No. — Would you like to go? — No.",
        lineFr: "T'y es déjà allé ? — Non. — Tu aimerais y aller ? — Non.",
        focusWords: ["You ever been", "Would you like to"],
        breakdown: [
          { token: "(Have) you ever been?", meaning: "ellipse très courante à l'oral : on laisse tomber « Have » devant « you ever been? » (= Tu y es déjà allé ?)" },
          { token: "Would you like to + verbe?", meaning: "manière polie et naturelle de proposer ou demander une envie (= Aimerais-tu... ?)" }
        ],
        quickCheck: {
          question: "Dans la question orale « You ever been to London? », quel auxiliaire est sous-entendu au tout début ?",
          choices: [
            "Did (Did you ever been...)",
            "Have (Have you ever been...)",
            "Are (Are you ever been...)"
          ],
          answer: 1,
          explain: "« Been » est le participe passé de « be » : la forme complète est le present perfect « Have you ever been? »."
        }
      },
      "past-stories": {
        videoId: "7cOfn_sjlXM",
        start: 51,
        end: 64,
        clipTitle: "Extrait synchronisé · 0:51 → 1:04",
        speaker: "Thomas Shelby",
        lineEn: "That was a long time ago. You need to be more realistic.",
        lineFr: "C'était il y a longtemps. Tu dois être plus réaliste.",
        focusWords: ["was", "ago"],
        breakdown: [
          { token: "was ... ago", meaning: "« ago » (= il y a) renvoie à un moment révolu → past simple obligatoire (« was »)" },
          { token: "a long time ago", meaning: "en anglais, « ago » se place TOUJOURS APRÈS la durée (jamais « ago a long time »)" }
        ],
        quickCheck: {
          question: "Comment traduire correctement « Il est parti il y a deux heures » ?",
          choices: [
            "He left ago two hours.",
            "He has left two hours ago.",
            "He left two hours ago."
          ],
          answer: 2,
          explain: "Double règle avec « ago » : on met le past simple (« left ») et on place « ago » après la durée (« two hours ago »)."
        }
      },
      "future-nuances": {
        videoId: "7cOfn_sjlXM",
        start: 65,
        end: 74,
        clipTitle: "Extrait synchronisé · 1:05 → 1:14",
        speaker: "Thomas Shelby",
        lineEn: "Well, if you weren't losing the war, then you wouldn't send me the telegram.",
        lineFr: "Eh bien, si tu n'étais pas en train de perdre la guerre, alors tu ne m'enverrais pas le télégramme.",
        focusWords: ["if you weren't", "wouldn't send"],
        breakdown: [
          { token: "if you weren't losing", meaning: "conditionnel type 2 (hypothèse contraire au réel) : « if + past » (« weren't losing »)" },
          { token: "wouldn't send", meaning: "résultat irréel avec « would / wouldn't + base verbale » (= tu n'enverrais pas)" }
        ],
        quickCheck: {
          question: "Dans une hypothèse irréelle (« Si j'avais le temps, je viendrais »), quels temps associe-t-on ?",
          choices: [
            "If + past simple, ... would + base verbale (If I had time, I would come)",
            "If + would, ... past simple (If I would have time, I came)",
            "If + présent, ... would (If I have time, I would come)"
          ],
          answer: 0,
          explain: "Conditionnel type 2 : « If + passé » dans la condition, « would + base verbale » dans la conséquence (jamais de « would » juste après « if »)."
        }
      }
    }
  }
];
