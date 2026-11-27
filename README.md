# English Quest ⚓💍🪓🎩

Une app pour apprendre l'anglais (niveau lycée) à travers **Pirates des Caraïbes**, **Le Seigneur des Anneaux**, **Vikings** et **Peaky Blinders**.

## Contenu

8 univers, chacun avec son thème visuel (police, fond, emojis qui flottent), ses grades et son boss :

| Univers | Grammaire | Boss |
|---|---|---|
| 🏴‍☠️ Pirates des Caraïbes | Past simple / Present perfect, verbes irréguliers | Davy Jones |
| 💍 Seigneur des Anneaux | Modaux, conditionnels, I wish | Sauron |
| 🪓 Vikings | Past continuous, past perfect, comparatifs | King Ecbert |
| 🎩 Peaky Blinders | Discours indirect, British English | Inspector Campbell |
| 🦖 Jurassic Park | La voix passive | Indominus Rex |
| ⚡ Harry Potter | Le futur sous toutes ses formes | Voldemort |
| 🌌 Star Wars | Les propositions relatives | Darth Vader |
| ⚔️ Gladiator | Poser des questions | Commodus |

Chaque univers contient : 📖 un cours long · 🃏 des flashcards · 🎯 un quiz · ⚔️ des exercices · 🎬 « Qui a dit ça ? » (vraies répliques du film) · 👹 un combat de boss (chrono, 3 vies, combos) · ✍️ une rédaction que **tu** corriges.

Côté jeu : niveaux et XP, série de jours (🔥), 12 badges, grades propres à chaque univers, avatar, sons (on peut couper le son) et confettis.

**Comptes** : chaque élève crée son compte (prénom + code secret à 4 chiffres). Sa progression est sauvegardée dans le Google Sheet (onglet `Comptes`) : il la retrouve sur n'importe quel appareil. Code oublié ? Vide sa cellule `pin_hash` dans l'onglet `Comptes`, et il choisira un nouveau code à sa prochaine connexion, sans rien perdre.

**Films** : affiches (`media.js`), écran d'accueil animé, « bande-annonce du jour » et onglet 🎞️ Ciné-club (bandes-annonces YouTube et mission d'écoute) dans chaque univers.

## Fichiers

```
index.html               page principale
style.css                design
app.js                   logique de l'app (pas besoin d'y toucher)
content.js               ← univers Pirates, LOTR, Vikings, Peaky (vocab, exercices, boss, citations)
units/<id>.js            ← autres univers (jurassic, hogwarts, starwars, gladiator)
lessons/pirates.js       ← COURS détaillé de chaque unité (un fichier par unité)
lessons/lotr.js
lessons/vikings.js
lessons/peaky.js
config.js                ← URL du Google Sheet
media.js                 ← affiches et bandes-annonces YouTube de chaque univers
google-apps-script.gs    script à coller dans le Google Sheet
```

## 1. Tester en local

Double-clique sur `index.html`, ou lance :
```bash
cd "/Users/quentin.wargnier/Desktop/cours anglais" && python3 -m http.server 8000
```
puis ouvre http://localhost:8000

## 2. Brancher le Google Sheet (≈ 3 min)

1. Crée un nouveau Google Sheet (par exemple « English Quest – Frérot »).
2. Ouvre **Extensions → Apps Script**, efface le code présent et colle le contenu de `google-apps-script.gs`.
3. Choisis la fonction `setup` dans le menu, clique sur **Exécuter** et accepte les autorisations. Les onglets `Réponses` et `Devoirs` sont créés.
4. Clique sur **Déployer → Nouveau déploiement → type « Application Web »** :
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde**
5. Copie l'URL obtenue (elle finit par `/exec`) et colle-la dans `config.js` :
   ```js
   SHEET_URL: "https://script.google.com/macros/s/XXXX/exec",
   ```

> ⚠️ Si tu modifies le script plus tard, refais **Déployer → Gérer les déploiements → ✏️ → Nouvelle version**. Sinon, l'ancienne version reste en ligne.

### Utilisation au quotidien

- **Voir ses réponses** : onglet `Réponses` (date, exercice, réponse, ✅/❌, score).
- **Corriger une rédaction** : remplis les colonnes `correction` et `note` de la ligne. Il le voit dans l'onglet 📬 Corrections de l'app.
- **Donner un devoir** : ajoute une ligne dans l'onglet `Devoirs` (`id` unique, `title`, `instructions`, `due` facultatif, `active` = oui/non). Il apparaît tout de suite dans l'app, sans republier le site.

## 3. Mettre en ligne (pour avoir un lien)

Le plus simple, sans compte : **https://app.netlify.com/drop**. Glisse-dépose le dossier et tu obtiens un lien public.
Autre solution : GitHub Pages (crée un dépôt, pousse les fichiers, puis Settings → Pages).

Pour mettre à jour : modifie `content.js`, puis redéploie le dossier.

## Ajouter du contenu

Tout se passe dans `content.js`. Il suffit de copier un bloc d'unité ou d'exercice et de l'adapter. Les types d'exercices sont décrits en haut du fichier : `mcq`, `gap`, `translate`, `order` et `writing`.

### Modifier un cours

Chaque cours est dans `lessons/<unité>.js` et se présente comme une liste de parties `{ title, html }`. Blocs de mise en forme disponibles :
`<div class="tip">` (astuce), `<div class="warn">` (piège), `<div class="story">` (texte à lire), `<div class="try">… <details><summary>Voir la correction</summary>…</details></div>` (mini-exercice).
Pour ajouter un univers, copie `units/jurassic.js` et `lessons/jurassic.js`, adapte-les, puis ajoute les 2 lignes `<script>` correspondantes dans `index.html`.
