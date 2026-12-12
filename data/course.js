window.COURSE = {
  modules: [
    // =========================================================================
    // MODULE 1 — GLUE WORDS
    // =========================================================================
    {
      id: "glue-words",
      number: 1,
      level: "Niveau 1 · Les bases",
      icon: "🧩",
      color: "#10b981",
      title: "Les petits mots qui changent tout",
      subtitle: "to, of, so, also, for, because, too, with — les mots courts qui soudent tes phrases",
      goal: "Ne plus hésiter sur les petits mots de 2 à 4 lettres qui reviennent dans 80 % des phrases en anglais.",
      duration: "8 min",
      cards: [
        {
          word: "to",
          phonetic: "/tuː/ ou /tə/",
          meaning: "vers, à (direction, destination ou infinitif d'un verbe)",
          trick: "Imagine une FLÈCHE (→) : « to » pointe toujours vers une destination (go to Paris), une personne (talk to me) ou une action à faire (want to eat).",
          examples: [
            {
              en: "I'm going to the bakery to buy some bread.",
              fr: "Je vais à la boulangerie pour acheter du pain.",
              highlight: "to"
            },
            {
              en: "Can you send this email to Mark?",
              fr: "Tu peux envoyer cet e-mail à Marc ?",
              highlight: "to"
            }
          ],
          pitfall: "Ne dis pas « for buy » pour « pour acheter » ! Devant un verbe à l'infinitif, le « pour » français se traduit presque toujours par « to » (to buy, to see)."
        },
        {
          word: "of",
          phonetic: "/ɒv/ ou /əv/",
          meaning: "de (appartenance, contenu, quantité, matière)",
          trick: "Pense au « F » comme « Fait de / Fraction de » : a cup of tea (une tasse DE thé), a lot of people (beaucoup DE monde), the end of the day.",
          examples: [
            {
              en: "I'd love a glass of cold water, please.",
              fr: "Je prendrais bien un verre d'eau fraîche, s'il te plaît.",
              highlight: "of"
            },
            {
              en: "Most of my friends live near the station.",
              fr: "La plupart de mes amis habitent près de la gare.",
              highlight: "of"
            }
          ],
          pitfall: "Ne confonds pas « of » (contenu/appartenance) et « from » (provenance) : on dit « a cup of coffee » mais « I come from Lyon »."
        },
        {
          word: "so",
          phonetic: "/səʊ/",
          meaning: "donc / alors (conséquence) — ou « tellement » devant un adjectif",
          trick: "« So » = la SUITE logique (Cause → SO → Résultat). C'est l'exact opposé de « because » (Résultat ← BECAUSE ← Cause).",
          examples: [
            {
              en: "It was raining, so we took the bus.",
              fr: "Il pleuvait, donc on a pris le bus.",
              highlight: "so"
            },
            {
              en: "Thank you, that's so kind of you!",
              fr: "Merci, c'est tellement gentil de ta part !",
              highlight: "so"
            }
          ],
          pitfall: "Ne mets jamais « so » pour traduire « parce que » ! « I stayed home so I was tired » veut dire l'inverse : il faut dire « I stayed home because I was tired »."
        },
        {
          word: "also",
          phonetic: "/ˈɔːlsəʊ/",
          meaning: "aussi, également (au milieu de la phrase)",
          trick: "Règle des places : « also » aime le MILIEU de la phrase (juste avant le verbe, ou après « be »), alors que « too » préfère la TOUTE FIN.",
          examples: [
            {
              en: "She speaks French and she also speaks Spanish.",
              fr: "Elle parle français et elle parle aussi espagnol.",
              highlight: "also"
            },
            {
              en: "I'm tired, and I'm also a bit hungry.",
              fr: "Je suis fatigué, et j'ai aussi un peu faim.",
              highlight: "also"
            }
          ],
          pitfall: "Évite de placer « also » à la toute fin d'une phrase orale (« I like it also » sonne rigide). À la fin, utilise « too » : « I like it too! »."
        },
        {
          word: "for",
          phonetic: "/fɔː/ ou /fə/",
          meaning: "pour (destinataire, raison) ou pendant (durée)",
          trick: "Deux usages cadeaux : un CADEAU pour quelqu'un (this is for you) ou un CHRONO pour une durée (for ten minutes, for two years).",
          examples: [
            {
              en: "I waited for the train for twenty minutes.",
              fr: "J'ai attendu le train pendant vingt minutes.",
              highlight: "for"
            },
            {
              en: "Thanks for your help today!",
              fr: "Merci pour ton aide aujourd'hui !",
              highlight: "for"
            }
          ],
          pitfall: "Ne traduis pas « pendant 3 jours » par « during 3 days » ! Devant une durée chiffrée, c'est toujours « for » (for three days). Et n'oublie pas « wait for » (attendre quelqu'un/quelque chose)."
        }
      ],
      expressions: [
        {
          en: "I'm coming with you.",
          fr: "Je viens avec toi.",
          usage: "Pour accompagner quelqu'un. « With » indique toujours la compagnie ou l'outil utilisé.",
          dialogue: {
            a: "I'm heading to the supermarket. Need anything?",
            b: "Wait a second, I'm coming with you!"
          }
        },
        {
          en: "Me too!",
          fr: "Moi aussi !",
          usage: "Réaction réflexe pour dire qu'on partage le même avis ou la même situation (positif uniquement).",
          dialogue: {
            a: "I really need a coffee right now.",
            b: "Me too! Let's grab one downstairs."
          }
        },
        {
          en: "Because of the traffic",
          fr: "À cause des bouchons / de la circulation",
          usage: "Devant un nom (sans verbe), on ajoute « of » après « because ».",
          dialogue: {
            a: "Sorry I'm late! I missed my bus because of the traffic.",
            b: "Don't worry, we just sat down."
          }
        },
        {
          en: "Thanks for letting me know.",
          fr: "Merci de m'avoir prévenu.",
          usage: "Ultra-fréquent par message ou au travail. Après « for », un verbe prend toujours -ing.",
          dialogue: {
            a: "Hey, the meeting moved to 3 PM.",
            b: "Got it, thanks for letting me know!"
          }
        }
      ],
      exercises: [
        {
          type: "mcq",
          prompt: "Complète : « I went to the shop ___ buy some milk. »",
          choices: ["for", "to", "of", "with"],
          answer: 1,
          explain: "Devant un verbe à l'infinitif pour exprimer un but (« pour acheter »), on utilise toujours « to » : to buy."
        },
        {
          type: "fill",
          prompt: "It was cold outside, ___ I put on my jacket. (donc)",
          accepted: ["so"],
          hint: "Petit mot de 2 lettres qui introduit la conséquence.",
          explain: "« So » introduit le résultat ou la conséquence : il faisait froid, DONC j'ai mis ma veste."
        },
        {
          type: "order",
          prompt: "Remets la phrase dans le bon ordre :",
          fr: "Je voudrais une tasse de café avec du lait.",
          words: ["I", "want", "a", "cup", "of", "coffee", "with", "milk."],
          explain: "« a cup of coffee » (contenu → of) et « with milk » (accompagnement → with)."
        },
        {
          type: "mcq",
          prompt: "Quelle phrase est la plus naturelle en anglais ?",
          choices: [
            "We waited during two hours.",
            "We waited of two hours.",
            "We waited for two hours.",
            "We waited to two hours."
          ],
          answer: 2,
          explain: "Pour une durée chiffrée (« pendant deux heures »), l'anglais utilise toujours « for », jamais « during »."
        },
        {
          type: "fill",
          prompt: "I'm staying home tonight ___ I'm really tired. (parce que)",
          accepted: ["because"],
          hint: "Mot qui introduit la cause (7 lettres).",
          explain: "« Because » introduit la raison : je reste chez moi PARCE QUE je suis vraiment fatigué."
        },
        {
          type: "order",
          prompt: "Remets la phrase dans le bon ordre :",
          fr: "Elle travaille ici et elle étudie aussi le soir.",
          words: ["She", "works", "here", "and", "she", "also", "studies", "at", "night."],
          explain: "« Also » se place juste avant le verbe principal (« she also studies »)."
        }
      ]
    },

    // =========================================================================
    // MODULE 2 — EVERYDAY TALK
    // =========================================================================
    {
      id: "everyday-talk",
      number: 2,
      level: "Niveau 2 · Conversation",
      icon: "💬",
      color: "#3b82f6",
      title: "Discuter au quotidien",
      subtitle: "by the way, actually, sounds good, it depends, no worries, I mean, what do you mean, fair enough",
      goal: "Parler comme dans une vraie discussion de tous les jours, sans traduction mot-à-mot scolaire.",
      duration: "8 min",
      cards: [
        {
          word: "actually",
          phonetic: "/ˈæktʃuəli/",
          meaning: "en fait, à vrai dire (pour corriger en douceur ou préciser)",
          trick: "Gros faux ami ! « Actually » ne veut JAMAIS dire « actuellement » (qui se dit « currently »). Remplace-le toujours dans ta tête par « EN FAIT ».",
          examples: [
            {
              en: "I thought he was British, but actually he's from Canada.",
              fr: "Je pensais qu'il était britannique, mais en fait il vient du Canada.",
              highlight: "actually"
            },
            {
              en: "Actually, I'm free tomorrow afternoon if you want.",
              fr: "En fait, je suis libre demain après-midi si tu veux.",
              highlight: "Actually"
            }
          ],
          pitfall: "Ne dis jamais « Actually I live in Paris » pour dire « Actuellement j'habite à Paris » ! Dis « Currently, I live in Paris » ou « Right now, I live in Paris »."
        },
        {
          word: "by the way",
          phonetic: "/baɪ ðə weɪ/",
          meaning: "au fait, à propos, au passage",
          trick: "Littéralement « sur le chemin » : tu es en train de parler d'un sujet et une autre idée te traverse l'esprit au passage. En SMS, on écrit souvent « BTW ».",
          examples: [
            {
              en: "By the way, did you remember to lock the door?",
              fr: "Au fait, tu as pensé à fermer la porte à clé ?",
              highlight: "By the way"
            },
            {
              en: "I saw Claire yesterday — she says hi, by the way.",
              fr: "J'ai vu Claire hier — elle te passe le bonjour, au fait.",
              highlight: "by the way"
            }
          ],
          pitfall: "Ne traduis pas « au fait » par « at the fact » ou « in fact ». « In fact » renforce une affirmation, alors que « by the way » change de sujet."
        },
        {
          word: "it depends",
          phonetic: "/ɪt dɪˈpendz/",
          meaning: "ça dépend",
          trick: "Trois mini-règles soudées : toujours « IT » devant, toujours un « S » à la fin, et toujours « ON » si tu ajoutes la suite (It depends on the weather).",
          examples: [
            {
              en: "Are we eating outside? — It depends on the weather.",
              fr: "On mange dehors ? — Ça dépend de la météo.",
              highlight: "It depends"
            },
            {
              en: "How long does the drive take? — It depends.",
              fr: "Le trajet prend combien de temps ? — Ça dépend.",
              highlight: "It depends"
            }
          ],
          pitfall: "Ne dis jamais « It depends of » ! En français c'est « dépendre DE », mais en anglais c'est TOUJOURS « depend ON »."
        },
        {
          word: "I mean",
          phonetic: "/aɪ miːn/",
          meaning: "je veux dire, enfin, en même temps...",
          trick: "C'est le joker de reformulation des natifs : tu gagnes une seconde pour préciser ta pensée ou adoucir une critique.",
          examples: [
            {
              en: "It's expensive. I mean, it's good quality, but still.",
              fr: "C'est cher. Enfin, c'est de la bonne qualité, mais quand même.",
              highlight: "I mean"
            },
            {
              en: "Let's leave early — I mean, around 7 AM.",
              fr: "Partons tôt — je veux dire, vers 7 heures du matin.",
              highlight: "I mean"
            }
          ],
          pitfall: "Ne traduis pas « je veux dire » par « I want to say » ! En anglais naturel, « vouloir dire » = le verbe « mean » (I mean / What do you mean?)."
        },
        {
          word: "fair enough",
          phonetic: "/feər ɪˈnʌf/",
          meaning: "c'est logique, ça se tient, d'accord je comprends",
          trick: "« Fair » = juste/honnête, « enough » = assez. Parfait quand quelqu'un te donne une bonne raison ou refuse une invitation poliment.",
          examples: [
            {
              en: "I'm too tired to go out tonight. — Fair enough, get some rest!",
              fr: "Je suis trop fatigué pour sortir ce soir. — C'est logique, repose-toi bien !",
              highlight: "Fair enough"
            },
            {
              en: "She wants to check the prices first. — Fair enough.",
              fr: "Elle veut vérifier les prix d'abord. — Ça se tient.",
              highlight: "Fair enough"
            }
          ],
          pitfall: "Ne le confonds pas avec « it's fair » tout seul (qui parle surtout de justice morale). « Fair enough » est une formule d'accord décontractée."
        }
      ],
      expressions: [
        {
          en: "Sounds good!",
          fr: "Ça marche ! / Ça me va !",
          usage: "La façon n°1 d'accepter un plan, une heure de rendez-vous ou une idée.",
          dialogue: {
            a: "Want to grab lunch around 12:30?",
            b: "Sounds good! See you at the café."
          }
        },
        {
          en: "No worries!",
          fr: "Pas de souci ! / T'inquiète !",
          usage: "Pour rassurer quelqu'un qui s'excuse ou répondre chaleureusement à un « thank you ».",
          dialogue: {
            a: "Sorry I forgot to bring your book back today.",
            b: "No worries! Just bring it next week."
          }
        },
        {
          en: "What do you mean?",
          fr: "Qu'est-ce que tu veux dire ?",
          usage: "Quand tu n'as pas compris le sens d'une remarque et que tu veux que la personne précise.",
          dialogue: {
            a: "The project is kind of on hold right now.",
            b: "What do you mean? Are we waiting for the client?"
          }
        },
        {
          en: "To be honest, ...",
          fr: "Pour être honnête / Franchement, ...",
          usage: "Pour donner ton vrai avis sans brusquer ton interlocuteur (en SMS : TBH).",
          dialogue: {
            a: "Did you enjoy the new restaurant?",
            b: "To be honest, the food was okay, but it was way too noisy."
          }
        }
      ],
      exercises: [
        {
          type: "mcq",
          prompt: "Ton ami te propose : « Let's meet at 6 PM near the park. » Quelle est la réponse la plus naturelle pour dire « Ça marche ! » ?",
          choices: [
            "It walks!",
            "It depends of!",
            "Actually yes!",
            "Sounds good!"
          ],
          answer: 3,
          explain: "« Sounds good! » (litt. « ça sonne bien ») est l'équivalent exact de « Ça marche / Ça me va »."
        },
        {
          type: "fill",
          prompt: "Are you coming on Saturday? — It depends ___ my schedule. (préposition)",
          accepted: ["on"],
          hint: "Ce n'est PAS « of » ! Deux lettres.",
          explain: "On dit toujours « depend on » (dépendre de) en anglais, jamais « depend of »."
        },
        {
          type: "order",
          prompt: "Remets la question dans le bon ordre :",
          fr: "Qu'est-ce que tu veux dire par là ?",
          words: ["What", "do", "you", "mean", "by", "that?"],
          explain: "« Vouloir dire » se traduit par « mean » : What do you mean by that?"
        },
        {
          type: "mcq",
          prompt: "Que signifie vraiment « Actually, I don't drink coffee » ?",
          choices: [
            "En fait, je ne bois pas de café.",
            "Actuellement, je ne bois pas de café.",
            "Au fait, j'aime le café.",
            "Peut-être que je ne bois pas de café."
          ],
          answer: 0,
          explain: "« Actually » est un faux ami : il signifie « en fait / à vrai dire », jamais « actuellement »."
        },
        {
          type: "fill",
          prompt: "___ the way, did you call your sister back? (Au fait)",
          accepted: ["by"],
          hint: "Expression en 3 mots : ___ the way.",
          explain: "« By the way » signifie « au fait / au passage » et sert à introduire une nouvelle idée dans la conversation."
        },
        {
          type: "order",
          prompt: "Remets la réponse dans le bon ordre :",
          fr: "Pas de souci, tu peux me l'envoyer demain.",
          words: ["No", "worries,", "you", "can", "send", "it", "to", "me", "tomorrow."],
          explain: "« No worries » rassure immédiatement ton interlocuteur : pas de souci / t'inquiète."
        }
      ]
    },

    // =========================================================================
    // MODULE 3 — CONNECTORS
    // =========================================================================
    {
      id: "connectors",
      number: 3,
      level: "Niveau 3 · Fluidité",
      icon: "🔗",
      color: "#8b5cf6",
      title: "Relier ses idées comme un natif",
      subtitle: "however, although, instead, anyway, therefore, while, as soon as, even though",
      goal: "Sortir des phrases hachées en enchaînant opposition, contraste, alternative et conclusion avec naturel.",
      duration: "9 min",
      cards: [
        {
          word: "however",
          phonetic: "/haʊˈevə/",
          meaning: "cependant, toutefois, pourtant",
          trick: "C'est le cousin plus élégant de « but ». Il commence une nouvelle phrase (ou suit un point-virgule) et porte TOUJOURS une virgule juste après : « However, ... ».",
          examples: [
            {
              en: "The hotel was small. However, it was very clean.",
              fr: "L'hôtel était petit. Cependant, il était très propre.",
              highlight: "However"
            },
            {
              en: "I wanted to go for a run; however, it started pouring.",
              fr: "Je voulais aller courir ; pourtant, il s'est mis à pleuvoir des cordes.",
              highlight: "however"
            }
          ],
          pitfall: "Ne relie pas deux phrases avec une simple virgule avant « however » (« It was cold, however we went out » est incorrect à l'écrit). Mets un point ou un point-virgule avant."
        },
        {
          word: "although",
          phonetic: "/ɔːlˈðəʊ/",
          meaning: "bien que, même si",
          trick: "En français, « bien que » demande le subjonctif ; en anglais, ZÉRO subjonctif ! Tu mets juste un sujet + un verbe normal après « although ».",
          examples: [
            {
              en: "Although I was tired, I finished the report.",
              fr: "Bien que j'aie été fatigué, j'ai terminé le rapport.",
              highlight: "Although"
            },
            {
              en: "We had a great time, although the weather wasn't ideal.",
              fr: "On a passé un super moment, même si la météo n'était pas idéale.",
              highlight: "although"
            }
          ],
          pitfall: "Ne mets JAMAIS « but » dans la même phrase que « although » ! On dit « Although it's late, I'm not sleepy » (et surtout pas « Although it's late, but I'm not sleepy »)."
        },
        {
          word: "instead",
          phonetic: "/ɪnˈsted/",
          meaning: "à la place, plutôt",
          trick: "Deux formules faciles : « instead » tout seul en FIN de phrase (Let's walk instead), ou « instead of » + nom/verbe en -ing (instead of driving).",
          examples: [
            {
              en: "The café was full, so we went to a bakery instead.",
              fr: "Le café était plein, donc on est allés dans une boulangerie à la place.",
              highlight: "instead"
            },
            {
              en: "Let's cook at home instead of ordering pizza.",
              fr: "Cuisinons à la maison au lieu de commander une pizza.",
              highlight: "instead"
            }
          ],
          pitfall: "Ne mets jamais un infinitif après « instead of » ! On dit « instead of going » (verbe en -ing), jamais « instead of to go »."
        },
        {
          word: "anyway",
          phonetic: "/ˈeniweɪ/",
          meaning: "de toute façon — ou « bref » pour revenir au sujet",
          trick: "Deux supers pouvoirs à l'oral : en FIN de phrase = « de toute façon » (I wasn't hungry anyway) ; en DÉBUT de phrase = « bref, revenons à nos moutons ».",
          examples: [
            {
              en: "It's too late to go now, and I'm tired anyway.",
              fr: "Il est trop tard pour y aller maintenant, et je suis fatigué de toute façon.",
              highlight: "anyway"
            },
            {
              en: "Anyway, let's talk about our plans for next week.",
              fr: "Bref, parlons de nos projets pour la semaine prochaine.",
              highlight: "Anyway"
            }
          ],
          pitfall: "Ne rajoute pas de « s » à la fin : « anyway » s'écrit sans « s » en anglais standard (pas « anyways » dans un contexte pro)."
        },
        {
          word: "therefore",
          phonetic: "/ˈðeəfɔː/",
          meaning: "par conséquent, donc, c'est pourquoi",
          trick: "C'est le « so » en costume-cravate ! Parfait dans un e-mail, une présentation ou pour tirer une conclusion claire et logique.",
          examples: [
            {
              en: "The train was cancelled; therefore, we arrived an hour late.",
              fr: "Le train a été annulé ; par conséquent, nous sommes arrivés avec une heure de retard.",
              highlight: "therefore"
            },
            {
              en: "We have less time than expected. Therefore, we need to focus.",
              fr: "Nous avons moins de temps que prévu. Par conséquent, nous devons nous concentrer.",
              highlight: "Therefore"
            }
          ],
          pitfall: "Dans une conversation détendue entre amis, « therefore » peut paraître trop formel : préfère simplement « so » à l'oral quotidien."
        }
      ],
      expressions: [
        {
          en: "As soon as I get home, I'll call you.",
          fr: "Dès que j'arrive à la maison, je t'appelle.",
          usage: "« As soon as » = dès que. Attention : on utilise le PRÉSENT juste après (pas de « will » dans la partie « as soon as »).",
          dialogue: {
            a: "Let me know when you get back safely.",
            b: "Sure, as soon as I get home, I'll send you a text."
          }
        },
        {
          en: "Even though it was raining...",
          fr: "Même s'il pleuvait...",
          usage: "Version plus appuyée et très orale de « although » pour insister sur un contraste surprenant.",
          dialogue: {
            a: "Did you still go to the market?",
            b: "Yes! Even though it was raining, we had a great walk."
          }
        },
        {
          en: "While we're waiting...",
          fr: "Pendant qu'on attend...",
          usage: "« While » relie deux actions qui se passent en même temps, ou oppose deux faits (« alors que »).",
          dialogue: {
            a: "Our table will be ready in ten minutes.",
            b: "Okay, while we're waiting, let's look at the menu."
          }
        },
        {
          en: "Instead of taking the car...",
          fr: "Au lieu de prendre la voiture...",
          usage: "Indispensable pour proposer une meilleure alternative. Toujours suivi d'un nom ou d'un verbe en -ing.",
          dialogue: {
            a: "Parking downtown is impossible on Saturdays.",
            b: "True — instead of taking the car, let's take the metro."
          }
        }
      ],
      exercises: [
        {
          type: "mcq",
          prompt: "Complète : « ___ I don't love spicy food, I really enjoyed that dish. »",
          choices: ["However", "Therefore", "Although", "Instead"],
          answer: 2,
          explain: "« Although » (bien que / même si) introduit une concession en début de phrase directement suivie d'un sujet + verbe."
        },
        {
          type: "fill",
          prompt: "Let's drink tea ___ of coffee this afternoon. (au lieu de)",
          accepted: ["instead"],
          hint: "Mot de 7 lettres qui exprime une alternative.",
          explain: "« Instead of » signifie « au lieu de » : Let's drink tea instead of coffee."
        },
        {
          type: "order",
          prompt: "Remets la phrase dans le bon ordre :",
          fr: "Dès que je finis le travail, je te rejoins.",
          words: ["As", "soon", "as", "I", "finish", "work,", "I'll", "join", "you."],
          explain: "Après « as soon as », on utilise le présent simple (« I finish »), et le futur (« I'll join ») dans l'autre partie."
        },
        {
          type: "mcq",
          prompt: "Quelle phrase est grammaticalement CORRECTE ?",
          choices: [
            "Although it was cold, but we went to the beach.",
            "Instead of to go out, we stayed home.",
            "As soon as I will arrive, I call you.",
            "Even though it was cold, we went to the beach."
          ],
          answer: 3,
          explain: "« Even though it was cold, we went to the beach » est impeccable : pas de « but » en double, et une opposition naturelle."
        },
        {
          type: "fill",
          prompt: "I listen to podcasts ___ I'm cooking dinner. (pendant que)",
          accepted: ["while"],
          hint: "Connecteur de simultanéité (5 lettres).",
          explain: "« While » (pendant que) relie deux actions qui se déroulent en même temps."
        },
        {
          type: "order",
          prompt: "Remets la phrase dans le bon ordre :",
          fr: "Je ne voulais pas y aller de toute façon.",
          words: ["I", "didn't", "want", "to", "go", "anyway."],
          explain: "En fin de phrase, « anyway » traduit naturellement « de toute façon »."
        }
      ]
    },

    // =========================================================================
    // MODULE 4 — QUESTIONS & REACTIONS
    // =========================================================================
    {
      id: "questions-reactions",
      number: 4,
      level: "Niveau 4 · Interaction",
      icon: "⚡",
      color: "#f59e0b",
      title: "Poser des questions & réagir vite",
      subtitle: "do/did/have, how long/how much/how come + Really?, No way!, Makes sense!, Are you sure?",
      goal: "Construire des questions justes du premier coup et rebondir avec spontanéité dans une conversation.",
      duration: "9 min",
      cards: [
        {
          word: "Do you",
          phonetic: "/duː juː/ ou /dʒə/",
          meaning: "Est-ce que tu... ? (au présent : habitudes, goûts, faits)",
          trick: "En anglais, on ne pose presque jamais une question juste en montant la voix ! « Do » est le feu vert qui annonce tout de suite : ATTENTION, QUESTION AU PRÉSENT.",
          examples: [
            {
              en: "Do you live near here?",
              fr: "Tu habites près d'ici ?",
              highlight: "Do you"
            },
            {
              en: "What time do you usually wake up?",
              fr: "À quelle heure tu te réveilles d'habitude ?",
              highlight: "do you"
            }
          ],
          pitfall: "N'oublie pas « does » avec he/she/it, et enlève le « -s » du verbe principal : on dit « Does she work here? » (et jamais « Does she works here? »)."
        },
        {
          word: "Did you",
          phonetic: "/dɪd juː/ ou /dɪdʒə/",
          meaning: "Est-ce que tu as... ? (au passé : action terminée)",
          trick: "« Did » absorbe TOUT le passé comme une éponge ! Résultat : le verbe derrière reste à sa forme de base (Did you GO? Did you SEE?), jamais au passé.",
          examples: [
            {
              en: "Did you sleep well last night?",
              fr: "Tu as bien dormi la nuit dernière ?",
              highlight: "Did you"
            },
            {
              en: "Where did you buy those shoes?",
              fr: "Où est-ce que tu as acheté ces chaussures ?",
              highlight: "did you"
            }
          ],
          pitfall: "Piège classique : ne dis jamais « Did you went? » ou « Did you saw? ». Comme « did » porte déjà le passé, le verbe revient à l'infinitif : « Did you go? »."
        },
        {
          word: "Have you",
          phonetic: "/hæv juː/",
          meaning: "Est-ce que tu as déjà... ? (bilan, expérience de vie ou résultat présent)",
          trick: "« Have you ever...? » = l'expérience de toute ta vie jusqu'à aujourd'hui. « Have you + participe passé » regarde le résultat MAINTENANT (Have you eaten yet?).",
          examples: [
            {
              en: "Have you ever visited Lisbon?",
              fr: "Tu as déjà visité Lisbonne ?",
              highlight: "Have you"
            },
            {
              en: "Have you seen my keys anywhere?",
              fr: "Tu as vu mes clés quelque part ?",
              highlight: "Have you"
            }
          ],
          pitfall: "Si tu précises un moment passé fini (yesterday, last week, in 2022), laisse tomber « Have you » et utilise « Did you » : « Did you see him yesterday? »."
        },
        {
          word: "How long",
          phonetic: "/haʊ lɒŋ/",
          meaning: "Combien de temps ?",
          trick: "Pense à la LONGUEUR d'une ligne du temps : durée = « How long ». Prix ou quantité indénombrable = « How much ». Nombre qu'on peut compter = « How many ».",
          examples: [
            {
              en: "How long does the flight take?",
              fr: "Combien de temps dure le vol ?",
              highlight: "How long"
            },
            {
              en: "How long have you lived in this city?",
              fr: "Depuis combien de temps habites-tu dans cette ville ?",
              highlight: "How long"
            }
          ],
          pitfall: "Ne traduis pas « combien de temps » par « How much time » pour demander une durée ! Dis « How long does it take? » (et garde « How much » pour l'argent : « How much is it? »)."
        },
        {
          word: "How come",
          phonetic: "/haʊ kʌm/",
          meaning: "Comment ça se fait que... ? (pourquoi, à l'oral)",
          trick: "Bonus génial de « How come » : PAS d'inversion et PAS de « do/did » ! Tu gardes l'ordre d'une phrase normale juste après : « How come you're late? ».",
          examples: [
            {
              en: "How come you didn't tell me earlier?",
              fr: "Comment ça se fait que tu ne me l'aies pas dit plus tôt ?",
              highlight: "How come"
            },
            {
              en: "How come the store is closed today?",
              fr: "Comment ça se fait que le magasin soit fermé aujourd'hui ?",
              highlight: "How come"
            }
          ],
          pitfall: "Ne mélange pas « Why » et « How come » : on dit « Why are you leaving? » (avec inversion), mais « How come you're leaving? » (sans inversion)."
        }
      ],
      expressions: [
        {
          en: "Really?",
          fr: "Vraiment ? / Ah bon ?",
          usage: "Montre de l'intérêt ou une légère surprise et invite l'autre à continuer son histoire.",
          dialogue: {
            a: "I ran into our old neighbor at the airport this morning.",
            b: "Really? What a coincidence! How is she doing?"
          }
        },
        {
          en: "No way!",
          fr: "Pas possible ! / Sans blague !",
          usage: "Réaction vive face à une grosse surprise, une super nouvelle ou quelque chose d'incroyable.",
          dialogue: {
            a: "Guess what — I got the apartment!",
            b: "No way! Congratulations, that's awesome!"
          }
        },
        {
          en: "Makes sense!",
          fr: "C'est logique ! / Ça se comprend !",
          usage: "Pour valider une explication que tu viens de comprendre (forme courte de « That makes sense »).",
          dialogue: {
            a: "I left early because the metro line was closed for repairs.",
            b: "Ah, makes sense! Good thing you checked first."
          }
        },
        {
          en: "Are you sure?",
          fr: "Tu es sûr(e) ?",
          usage: "Pour vérifier une info ou accepter poliment une offre généreuse avant de dire oui.",
          dialogue: {
            a: "Don't take the bus, I can drive you to the station.",
            b: "Are you sure? I don't want to bother you."
          }
        }
      ],
      exercises: [
        {
          type: "mcq",
          prompt: "Comment demander « Est-ce que tu as aimé le concert hier soir ? »",
          choices: [
            "Did you like the concert last night?",
            "Did you liked the concert last night?",
            "Do you like the concert last night?",
            "Have you liked the concert last night?"
          ],
          answer: 0,
          explain: "« Last night » = passé terminé → « Did you », et le verbe reste à sa forme de base sans -d : « Did you like...? »."
        },
        {
          type: "fill",
          prompt: "___ long does it take to walk to the station? (Combien de temps)",
          accepted: ["how"],
          hint: "Mot interrogatif en 3 lettres : ___ long.",
          explain: "Pour demander une durée, on utilise toujours « How long »."
        },
        {
          type: "order",
          prompt: "Remets la question dans le bon ordre :",
          fr: "Tu as déjà essayé la cuisine japonaise ?",
          words: ["Have", "you", "ever", "tried", "Japanese", "food?"],
          explain: "Pour demander une expérience de vie (« déjà »), on utilise « Have you ever + participe passé »."
        },
        {
          type: "mcq",
          prompt: "Un collègue t'explique pourquoi il a décalé la réunion à demain, et son raisonnement est clair. Que réponds-tu ?",
          choices: [
            "How much is it?",
            "Did you went?",
            "Makes sense!",
            "How come?"
          ],
          answer: 2,
          explain: "« Makes sense! » signifie « C'est logique / Je comprends tout à fait »."
        },
        {
          type: "fill",
          prompt: "How ___ you're not coming with us tonight? (Comment ça se fait que)",
          accepted: ["come"],
          hint: "Expression orale en 2 mots : How ___.",
          explain: "« How come » signifie « comment ça se fait que » et ne demande pas d'inversion sujet-verbe."
        },
        {
          type: "order",
          prompt: "Remets la question dans le bon ordre :",
          fr: "Combien coûte ce billet de train ?",
          words: ["How", "much", "does", "this", "train", "ticket", "cost?"],
          explain: "Pour un prix, on utilise « How much », suivi de l'auxiliaire « does » pour « this train ticket »."
        }
      ]
    },

    // =========================================================================
    // MODULE 5 — PAST STORIES
    // =========================================================================
    {
      id: "past-stories",
      number: 5,
      level: "Niveau 5 · Récits",
      icon: "🕰️",
      color: "#ef4444",
      title: "Raconter au passé",
      subtitle: "Past simple vs Present perfect + les 8 irréguliers rois du quotidien : went, got, took, said, thought, found, knew, made",
      goal: "Raconter sa journée, un week-end ou une anecdote sans bloquer sur les verbes irréguliers ni confondre les deux passés.",
      duration: "10 min",
      cards: [
        {
          word: "went",
          phonetic: "/went/",
          meaning: "suis allé(e), est allé(e)... (passé de « go »)",
          trick: "« Go » change complètement de costume au passé : GO → WENT. N'essaie jamais de le deviner avec -ed, retiens le duo « go / went » comme un réflexe.",
          examples: [
            {
              en: "We went to a nice little café near the river.",
              fr: "Nous sommes allés dans un chouette petit café près de la rivière.",
              highlight: "went"
            },
            {
              en: "She went home early because she had a headache.",
              fr: "Elle est rentrée tôt parce qu'elle avait mal à la tête.",
              highlight: "went"
            }
          ],
          pitfall: "Attention à « go home » : pas de « to » devant « home » ! On dit « went to work », « went to Paris », mais « went home »."
        },
        {
          word: "got",
          phonetic: "/ɡɒt/",
          meaning: "ai reçu, ai acheté, suis arrivé(e), suis devenu(e) (passé de « get »)",
          trick: "« Got » est le couteau suisse de l'anglais parlé : « got a message » (reçu), « got home » (arrivé), « got tired » (devenu fatigué), « got a coffee » (pris).",
          examples: [
            {
              en: "I got your message ten minutes ago.",
              fr: "J'ai reçu ton message il y a dix minutes.",
              highlight: "got"
            },
            {
              en: "We got stuck in traffic on the way back.",
              fr: "On s'est retrouvés coincés dans les bouchons sur le retour.",
              highlight: "got"
            }
          ],
          pitfall: "Ne sois pas surpris d'entendre « got » partout : là où le français change de verbe (recevoir, arriver, devenir, attraper), l'anglais utilise très souvent « got »."
        },
        {
          word: "took",
          phonetic: "/tʊk/",
          meaning: "ai pris, a duré, ai emmené (passé de « take »)",
          trick: "Pense au son court /ʊ/ comme dans « book » : TAKE → TOOK. Utile pour les transports (took the train), les photos (took a picture) et la durée (it took an hour).",
          examples: [
            {
              en: "It took me forty minutes to find a parking spot.",
              fr: "Ça m'a pris quarante minutes pour trouver une place de parking.",
              highlight: "took"
            },
            {
              en: "I took the early train to avoid the rush hour.",
              fr: "J'ai pris le train tôt pour éviter l'heure de pointe.",
              highlight: "took"
            }
          ],
          pitfall: "Ne dis pas « I took a coffee » pour « J'ai pris un café » ! Pour boire ou manger, les natifs disent « I had a coffee » (ou « I got a coffee »)."
        },
        {
          word: "thought",
          phonetic: "/θɔːt/",
          meaning: "ai pensé, ai cru (passé de « think »)",
          trick: "Les lettres « gh » sont 100 % MUETTES : prononce simplement /θɔːt/. Parfait pour dire « Je pensais que... » (I thought you were coming!).",
          examples: [
            {
              en: "I thought the meeting was at 10, not at 9!",
              fr: "Je pensais que la réunion était à 10h, pas à 9h !",
              highlight: "thought"
            },
            {
              en: "She thought about it and changed her mind.",
              fr: "Elle y a réfléchi et a changé d'avis.",
              highlight: "thought"
            }
          ],
          pitfall: "Ne confonds pas « thought » (/θɔːt/, passé de think) avec « though » (/ðəʊ/, même si / pourtant) ni « through » (/θruː/, à travers)."
        },
        {
          word: "I've been",
          phonetic: "/aɪv biːn/",
          meaning: "J'ai (déjà) été / Je suis... depuis... (Present perfect vs Past simple)",
          trick: "Règle d'or des deux passés : MOMENT TERMINÉ et DATÉ (yesterday, in 2021) = Past simple (« I went »). EXPÉRIENCE sans date ou LIEN AVEC MAINTENANT = Present perfect (« I've been »).",
          examples: [
            {
              en: "I've been to London twice, and I went there last May.",
              fr: "Je suis déjà allé à Londres deux fois, et j'y suis allé en mai dernier.",
              highlight: "I've been"
            },
            {
              en: "I've lost my badge, so I can't open the door.",
              fr: "J'ai perdu mon badge, donc je ne peux pas ouvrir la porte.",
              highlight: "I've"
            }
          ],
          pitfall: "Ne calque pas le passé composé français avec une date ! On ne dit JAMAIS « I have seen him yesterday » — dès qu'il y a « yesterday », c'est « I saw him yesterday »."
        }
      ],
      expressions: [
        {
          en: "He said he'd call back.",
          fr: "Il a dit qu'il rappellerait.",
          usage: "« Said » (/sed/, passé de say) est le verbe de base pour rapporter des paroles. Attention à la prononciation : /sed/, pas /seɪd/.",
          dialogue: {
            a: "Did you reach the landlord?",
            b: "Yes, he said he'd call back before 5 PM."
          }
        },
        {
          en: "I finally found it!",
          fr: "Je l'ai enfin trouvé !",
          usage: "« Found » (/faʊnd/, passé de find) — indispensable pour raconter qu'on a retrouvé un objet ou une bonne adresse.",
          dialogue: {
            a: "Did you get your charger back?",
            b: "Yeah, I finally found it under the sofa!"
          }
        },
        {
          en: "I knew it!",
          fr: "Je le savais !",
          usage: "« Knew » (/njuː/, le « k » est muet ! Passé de know). Réaction classique quand ton intuition se confirme.",
          dialogue: {
            a: "It's starting to rain again.",
            b: "I knew it! I'm so glad I brought my umbrella."
          }
        },
        {
          en: "I made a quick mistake.",
          fr: "J'ai fait une petite erreur.",
          usage: "« Made » (/meɪd/, passé de make). On utilise « make » pour créer, préparer un repas ou faire une erreur (make a mistake / make dinner / make a decision).",
          dialogue: {
            a: "Wait, the total on the bill looks a bit high.",
            b: "Oh sorry, I made a mistake — let me fix that."
          }
        }
      ],
      exercises: [
        {
          type: "mcq",
          prompt: "Quelle phrase est CORRECTE pour dire « Je suis allé à Rome l'été dernier » ?",
          choices: [
            "I have been to Rome last summer.",
            "I went to Rome last summer.",
            "I goed to Rome last summer.",
            "I have went to Rome last summer."
          ],
          answer: 1,
          explain: "« Last summer » indique un moment précis et terminé dans le passé : on utilise obligatoirement le Past simple (« I went »)."
        },
        {
          type: "fill",
          prompt: "I ___ the bus this morning because my bike had a flat tire. (passé de take)",
          accepted: ["took"],
          hint: "Verbe irrégulier de 4 lettres qui rime avec « book ».",
          explain: "Le passé simple de « take » est « took » : I took the bus."
        },
        {
          type: "order",
          prompt: "Remets la phrase dans le bon ordre :",
          fr: "Je pensais que tu avais trouvé tes clés.",
          words: ["I", "thought", "you", "found", "your", "keys."],
          explain: "« thought » (passé de think) + « found » (passé de find) : deux irréguliers incontournables du quotidien."
        },
        {
          type: "mcq",
          prompt: "Choisis le bon temps : « Oh no, I ___ my wallet! I can't pay for lunch right now. »",
          choices: [
            "forgot",
            "did forgot",
            "forget",
            "have forgotten"
          ],
          answer: 3,
          explain: "Le lien avec le présent est direct (« je ne peux pas payer maintenant ») et aucune date passée n'est donnée : le Present perfect (« have forgotten ») est idéal."
        },
        {
          type: "fill",
          prompt: "He ___ that he would arrive around 7 PM. (passé de say)",
          accepted: ["said"],
          hint: "Passé irrégulier de « say » (4 lettres, se prononce /sed/).",
          explain: "Le passé de « say » est « said » (/sed/) : He said that he would arrive around 7 PM."
        },
        {
          type: "order",
          prompt: "Remets la phrase dans le bon ordre :",
          fr: "Nous avons préparé le dîner et nous sommes rentrés tard.",
          words: ["We", "made", "dinner", "and", "got", "home", "late."],
          explain: "« made dinner » (préparer le dîner) et « got home » (rentrer / arriver chez soi, sans « to »)."
        }
      ]
    },

    // =========================================================================
    // MODULE 6 — FUTURE & NUANCES
    // =========================================================================
    {
      id: "future-nuances",
      number: 6,
      level: "Niveau 6 · Nuances",
      icon: "🧭",
      color: "#06b6d4",
      title: "Projets, choix & nuances",
      subtitle: "going to / will, would like, might / could / should — proposer, conseiller, hésiter avec tact",
      goal: "Parler de tes projets futurs et exprimer des nuances de politesse, de doute ou de conseil comme un vrai anglophone.",
      duration: "10 min",
      cards: [
        {
          word: "going to",
          phonetic: "/ˈɡəʊɪŋ tuː/ (oral : /ˈɡɒnə/)",
          meaning: "aller + infinitif (projet déjà décidé ou signe évident)",
          trick: "Règle du CALENDRIER : si c'est déjà prévu dans ta tête ou ton agenda avant de parler, c'est « be going to » (I'm going to visit my parents this weekend).",
          examples: [
            {
              en: "I'm going to start a new course next month.",
              fr: "Je vais commencer un nouveau cours le mois prochain.",
              highlight: "going to"
            },
            {
              en: "Look at those dark clouds — it's going to rain!",
              fr: "Regarde ces nuages noirs — il va pleuvoir !",
              highlight: "going to"
            }
          ],
          pitfall: "N'oublie jamais le verbe « be » devant « going to » ! On dit « I'm going to call him », jamais « I going to call him »."
        },
        {
          word: "will",
          phonetic: "/wɪl/ (contracté : 'll)",
          meaning: "futur spontané (décision sur le moment, offre d'aide, promesse)",
          trick: "Règle de l'ÉTINCELLE ⚡ : tu viens d'avoir l'idée à l'instant même (le téléphone sonne → « I'll get it! »). À l'oral, on contracte presque toujours en « 'll ».",
          examples: [
            {
              en: "Your bag looks heavy — I'll help you carry it.",
              fr: "Ton sac a l'air lourd — je vais t'aider à le porter.",
              highlight: "I'll"
            },
            {
              en: "Don't worry, I'll send you the file tonight.",
              fr: "Ne t'inquiète pas, je t'enverrai le fichier ce soir.",
              highlight: "I'll"
            }
          ],
          pitfall: "À la forme négative, « will not » devient « won't » (/wəʊnt/), qui ne ressemble pas à « want » (/wɒnt/) : « I won't be late » = Je ne serai pas en retard."
        },
        {
          word: "would like",
          phonetic: "/wʊd laɪk/ (contracté : 'd like)",
          meaning: "voudrais, aimerais (demande polie ou souhait)",
          trick: "Le filtre POLITESSE : remplace « I want » (un peu brusque au café ou au resto) par « I'd like » (I'd like a table for two, please).",
          examples: [
            {
              en: "I'd like a large cappuccino, please.",
              fr: "Je voudrais un grand cappuccino, s'il vous plaît.",
              highlight: "I'd like"
            },
            {
              en: "Would you like to sit by the window?",
              fr: "Aimeriez-vous vous asseoir près de la fenêtre ?",
              highlight: "Would you like"
            }
          ],
          pitfall: "Devant un verbe, ajoute toujours « to » après « would like » : « I'd like to book a room » (et jamais « I'd like book »)."
        },
        {
          word: "might",
          phonetic: "/maɪt/",
          meaning: "il se peut que, peut-être que (hésitation / possibilité incertaine)",
          trick: "Thermomètre de certitude : « will » = 100 % sûr, « might » = environ 40-50 % (tu hésites, rien n'est garanti). Suivi directement de la base verbale, sans « to » !",
          examples: [
            {
              en: "I might stay home tonight, I'm not sure yet.",
              fr: "Il se peut que je reste chez moi ce soir, je ne suis pas encore sûr.",
              highlight: "might"
            },
            {
              en: "Bring a sweater — it might get chilly later.",
              fr: "Prends un pull — il risque de faire frais plus tard.",
              highlight: "might"
            }
          ],
          pitfall: "Ne mets JAMAIS « to » après « might » (ni de « -s » à la 3e personne) : on dit « She might come », jamais « She might to come » ni « She mights come »."
        },
        {
          word: "should",
          phonetic: "/ʃʊd/",
          meaning: "devrais, devrait (conseil, bonne idée, recommandation)",
          trick: "Le « l » est MUET (/ʃʊd/). C'est le mot du bon conseil entre amis : doux et bienveillant (beaucoup moins autoritaire que « must »).",
          examples: [
            {
              en: "You should try the new bakery on the corner.",
              fr: "Tu devrais essayer la nouvelle boulangerie au coin de la rue.",
              highlight: "should"
            },
            {
              en: "We should leave soon if we want to catch the 6:15 train.",
              fr: "On devrait partir bientôt si on veut attraper le train de 18h15.",
              highlight: "should"
            }
          ],
          pitfall: "Comme tous les modaux (will, would, might, could, should), jamais de « to » derrière ! On dit « You should rest », jamais « You should to rest »."
        }
      ],
      expressions: [
        {
          en: "We could try that new Thai place.",
          fr: "On pourrait essayer ce nouveau resto thaï.",
          usage: "« Could » sert à proposer une option ouverte sans l'imposer. Super fluide pour décider à plusieurs.",
          dialogue: {
            a: "Any idea where to eat tonight?",
            b: "We could try that new Thai place near the square."
          }
        },
        {
          en: "I'd like to book a table for two.",
          fr: "Je voudrais réserver une table pour deux.",
          usage: "Formule polie et naturelle au téléphone, au restaurant, à l'hôtel ou dans un magasin.",
          dialogue: {
            a: "Good evening, how can I help you?",
            b: "Hi! I'd like to book a table for two at 8 PM, please."
          }
        },
        {
          en: "I might be a few minutes late.",
          fr: "Il se peut que j'aie quelques minutes de retard.",
          usage: "Parfait par SMS pour prévenir en douceur quand tu n'es pas certain de ton heure d'arrivée.",
          dialogue: {
            a: "Hey, my bus is stuck — I might be five minutes late.",
            b: "No worries! I'll grab us a table inside."
          }
        },
        {
          en: "You should definitely check it out!",
          fr: "Tu devrais vraiment y jeter un œil !",
          usage: "Pour recommander chaudement un lieu, une expo, un livre ou une appli à un ami.",
          dialogue: {
            a: "I heard there's a great street market on Sundays.",
            b: "Yes! You should definitely check it out this weekend."
          }
        }
      ],
      exercises: [
        {
          type: "mcq",
          prompt: "Le téléphone de ton ami sonne pendant qu'il a les mains prises. Tu te proposes spontanément : que dis-tu ?",
          choices: [
            "I'm going to answer it.",
            "I'll answer it!",
            "I might to answer it.",
            "I should answered it."
          ],
          answer: 1,
          explain: "Décision spontanée / offre d'aide prise à l'instant même = « will » (contracté en « I'll »)."
        },
        {
          type: "fill",
          prompt: "You ___ get some rest — you look exhausted. (devrais)",
          accepted: ["should"],
          hint: "Modal du conseil (6 lettres, le « l » est muet).",
          explain: "« Should » exprime un conseil bienveillant : « You should get some rest »."
        },
        {
          type: "order",
          prompt: "Remets la phrase dans le bon ordre :",
          fr: "Je voudrais commander un thé vert, s'il vous plaît.",
          words: ["I'd", "like", "to", "order", "a", "green", "tea,", "please."],
          explain: "« I'd like to + verbe » est la formule polie de référence pour commander ou demander quelque chose."
        },
        {
          type: "mcq",
          prompt: "Tu hésites encore sur ton programme de dimanche. Quelle phrase exprime le mieux le doute ?",
          choices: [
            "I might visit my sister on Sunday.",
            "I will definitely visit my sister on Sunday.",
            "I might to visit my sister on Sunday.",
            "I should to visit my sister on Sunday."
          ],
          answer: 0,
          explain: "« Might » suivi directement du verbe sans « to » exprime une possibilité incertaine (« il se peut que »)."
        },
        {
          type: "fill",
          prompt: "We ___ take the train instead of driving, if you prefer. (pourrions — proposition)",
          accepted: ["could"],
          hint: "Modal de la suggestion (5 lettres).",
          explain: "« Could » permet de proposer une idée en douceur : « We could take the train »."
        },
        {
          type: "order",
          prompt: "Remets la phrase dans le bon ordre :",
          fr: "Nous allons déménager dans un nouvel appartement le mois prochain.",
          words: ["We", "are", "going", "to", "move", "to", "a", "new", "flat", "next", "month."],
          explain: "Un projet déjà décidé à l'avance s'exprime avec « be going to » : We are going to move."
        }
      ]
    }
  ]
};
