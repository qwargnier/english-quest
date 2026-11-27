// ============================================================
//  COURS — Star Wars (trilogies originale, prélogie, postlogie)
//  Les propositions relatives : who, which, that, whose, where, when,
//  omission du pronom, déterminatives / explicatives, what, prépositions
//  Chaque section = { title, html }. Blocs spéciaux utilisables :
//   <div class="tip">…</div>    astuce
//   <div class="warn">…</div>   piège / erreur fréquente
//   <div class="story">…</div>  texte à lire
//   <div class="try">…<details><summary>Voir la correction</summary>…</details></div>  mini-exercice
// ============================================================
window.LESSONS = window.LESSONS || {};
window.LESSONS["starwars"] = [
  {
    title: "1. Objectifs de la mission",
    html: `
<p><i>Il y a bien longtemps, dans une galaxie lointaine, très lointaine…</i> Bienvenue au Temple Jedi, jeune <b>Youngling</b> ! Le Conseil a une mission pour toi : les archives de l'Ordre ont été effacées et il faut tout réécrire. Pour cela, tu dois apprendre à <b>décrire</b> avec précision les Jedi, les Sith, les droïdes, les vaisseaux et les planètes. Et pour décrire en anglais, l'arme la plus puissante n'est pas le sabre laser : c'est la <b>proposition relative</b>.</p>
<p>Une proposition relative, c'est une petite phrase accrochée à un nom pour donner des informations sur lui :</p>
<blockquote>Yoda is the Jedi Master <b>who trained Luke</b>.<br>Tatooine is the planet <b>where Anakin was born</b>.</blockquote>
<p>À la fin de ce cours, tu sauras :</p>
<ul>
  <li>choisir entre <b>who</b>, <b>which</b> et <b>that</b> quand le pronom est sujet ;</li>
  <li>savoir quand on peut <b>supprimer le pronom relatif</b> (la relative « sans pronom », très fréquente en anglais) ;</li>
  <li>exprimer la possession avec <b>whose</b> (« dont le / dont la ») ;</li>
  <li>parler de lieux et de moments avec <b>where</b> et <b>when</b> ;</li>
  <li>placer la <b>préposition à la fin</b> de la relative, comme les vrais anglophones ;</li>
  <li>distinguer les relatives <b>déterminatives</b> (sans virgules) et <b>explicatives</b> (avec virgules) ;</li>
  <li>traduire « ce qui » et « ce que » par <b>what</b> ;</li>
  <li>éviter les pièges classiques des francophones ;</li>
  <li>utiliser le vocabulaire de la saga pour décrire personnages, droïdes et planètes.</li>
</ul>
<div class="tip">💡 <b>Pourquoi c'est important ?</b> Sans relatives, on écrit des phrases « robot » comme C-3PO dans un mauvais jour : <i>Han Solo is a smuggler. He has a ship. The ship is fast.</i> Avec les relatives, on obtient une phrase fluide de niveau B2 : <i>Han Solo is a smuggler <b>whose ship</b> is the fastest in the galaxy.</i> C'est exactement ce que les correcteurs du bac attendent dans une rédaction.</div>`,
  },
  {
    title: "2. Who, which, that : le pronom sujet",
    html: `
<p>Quand le pronom relatif est <b>sujet</b> du verbe de la relative (en français : « <b>qui</b> »), le choix dépend de l'antécédent, c'est-à-dire du nom qu'on décrit.</p>
<table class="irr">
<tr><th>Antécédent</th><th>Pronom</th><th>Exemple</th></tr>
<tr><td>une <b>personne</b> (humain, Jedi, Wookiee, Ewok…)</td><td><b>who</b> (ou that)</td><td>Obi-Wan is the Jedi <b>who</b> trained Anakin.</td></tr>
<tr><td>une <b>chose</b>, un <b>animal</b>, une <b>idée</b></td><td><b>which</b> (ou that)</td><td>The Death Star is a weapon <b>which</b> can destroy a planet.</td></tr>
<tr><td>personne <b>ou</b> chose (relative déterminative)</td><td><b>that</b></td><td>The droid <b>that</b> saved the Rebels is R2-D2.</td></tr>
</table>
<h4>Exemples de la saga</h4>
<ul>
  <li>Luke is the farm boy <b>who</b> destroyed the first Death Star.</li>
  <li>Rey is a scavenger <b>who</b> lives alone on Jakku.</li>
  <li>The Millennium Falcon is the ship <b>which</b> made the Kessel Run in less than twelve parsecs.</li>
  <li>The Force is an energy <b>that</b> surrounds all living things.</li>
  <li>Darth Vader wears a mask <b>that</b> helps him breathe.</li>
</ul>
<h4>Et les droïdes ? Et les créatures ?</h4>
<p>Grand débat galactique ! En principe, un droïde est une machine, donc <b>which</b>. Mais quand on le traite comme un personnage à part entière (R2-D2, BB-8, C-3PO), beaucoup d'anglophones utilisent <b>who</b>. Dans le doute, <b>that</b> fonctionne toujours dans une relative déterminative. Pour les animaux, c'est pareil : <i>the rancor which lives under Jabba's palace</i>, mais <i>Chewbacca, who is a Wookiee</i> (Chewie est un personnage, pas un animal !).</p>
<div class="warn">⚠️ <b>Le pronom sujet ne se supprime JAMAIS.</b><br>❌ Yoda is the Master lives on Dagobah.<br>✅ Yoda is the Master <b>who</b> lives on Dagobah.</div>
<div class="warn">⚠️ <b>Ne répète pas le sujet après le pronom.</b> Le pronom relatif remplace déjà le nom.<br>❌ Kylo Ren is the warrior who <b>he</b> destroyed the Jedi academy.<br>✅ Kylo Ren is the warrior who destroyed Luke's Jedi academy.</div>
<div class="tip">💡 <b>Accord du verbe</b> : le verbe de la relative s'accorde avec l'antécédent. <i>The droids which <b>are</b> in the cantina…</i> (droids = pluriel) / <i>The droid which <b>is</b> in the cantina…</i></div>
<div class="try"><h4>✏️ À toi : complète avec who ou which</h4>
<ol><li>Padmé is the queen ___ ruled Naboo.</li><li>The lightsaber is a weapon ___ every Jedi builds.</li><li>Palpatine is the senator ___ became Emperor.</li><li>The AT-AT is a walker ___ attacked the base on Hoth.</li><li>Finn is the stormtrooper ___ left the First Order.</li><li>Kamino is a planet ___ is covered by an ocean.</li></ol>
<details><summary>Voir la correction</summary><ol><li>who (that)</li><li>which (that) — ici le pronom est complément, voir section 3 !</li><li>who (that)</li><li>which (that)</li><li>who (that)</li><li>which (that)</li></ol></details></div>`,
  },
  {
    title: "3. Le pronom complément et la relative sans pronom",
    html: `
<p>Quand le pronom relatif est <b>complément d'objet</b> du verbe de la relative (en français : « <b>que</b> »), on a <b>trois</b> possibilités pour une relative déterminative :</p>
<table class="irr">
<tr><th>Avec who / which</th><th>Avec that</th><th>Sans pronom (Ø)</th></tr>
<tr><td>The Jedi <b>who</b> Anakin admired…</td><td>The Jedi <b>that</b> Anakin admired…</td><td>The Jedi Ø Anakin admired…</td></tr>
<tr><td>The plans <b>which</b> Leia stole…</td><td>The plans <b>that</b> Leia stole…</td><td>The plans Ø Leia stole…</td></tr>
</table>
<p>La troisième version, <b>sans pronom</b>, est la plus naturelle à l'oral et très fréquente à l'écrit. On l'appelle la <b>relative sans pronom</b> (ou « relative à pronom omis »).</p>
<h4>Comment savoir si on peut supprimer le pronom ?</h4>
<p>Regarde ce qui vient <b>juste après</b> le pronom :</p>
<ul>
  <li>Si c'est un <b>verbe</b> → le pronom est sujet → <b>obligatoire</b>.<br><i>The droid <b>which carries</b> the plans</i> (carries = verbe) → on garde <i>which</i>.</li>
  <li>Si c'est un <b>sujet</b> (nom ou pronom) → le pronom est complément → <b>on peut le supprimer</b>.<br><i>The droid (which) <b>Luke bought</b></i> (Luke = sujet) → <i>the droid Luke bought</i>.</li>
</ul>
<h4>Exemples de la saga</h4>
<ul>
  <li>The lightsaber <b>Rey found</b> at Maz Kanata's castle had belonged to Luke.</li>
  <li>The man <b>Leia loved</b> was a smuggler.</li>
  <li>The droids <b>the Jawas sold</b> to Owen Lars were R2-D2 and C-3PO.</li>
  <li>The mistake <b>Anakin made</b> changed the galaxy forever.</li>
</ul>
<div class="tip">💡 <b>Whom</b> : dans un anglais très soutenu, le pronom complément pour une personne est <i>whom</i> : <i>the Master <b>whom</b> Luke respected</i>. Tu le trouveras dans les textes écrits, mais à l'oral, on dit <i>who</i>, <i>that</i> ou rien du tout.</div>
<div class="warn">⚠️ <b>Ne rajoute pas de pronom personnel à la fin !</b> Le français parlé dit parfois « le vaisseau que je l'ai piloté », mais en anglais c'est une faute grave.<br>❌ The ship that Han flew <b>it</b> was fast.<br>✅ The ship (that) Han flew was fast.</div>
<div class="try"><h4>✏️ À toi : le pronom peut-il être supprimé ? Réécris la phrase sans pronom quand c'est possible.</h4>
<ol><li>The plans which Leia hid in R2-D2 were vital.</li><li>The Jedi who survived Order 66 went into hiding.</li><li>The planet that the Empire destroyed was Alderaan.</li><li>The droid that rolls behind Poe is BB-8.</li><li>The Master who Luke met on Dagobah was very small.</li></ol>
<details><summary>Voir la correction</summary><ol><li>The plans Leia hid in R2-D2 were vital. ✅</li><li>Impossible : <i>who</i> est sujet de <i>survived</i>.</li><li>The planet the Empire destroyed was Alderaan. ✅</li><li>Impossible : <i>that</i> est sujet de <i>rolls</i>.</li><li>The Master Luke met on Dagobah was very small. ✅</li></ol></details></div>`,
  },
  {
    title: "4. Whose : « dont le, dont la, dont les »",
    html: `
<p><b>Whose</b> exprime la <b>possession</b>. Il remplace un possessif (<i>his, her, its, their</i>) et se place <b>directement devant le nom possédé</b>, sans article.</p>
<blockquote>Han Solo is a smuggler. <b>His</b> ship is the Millennium Falcon.<br>→ Han Solo is a smuggler <b>whose ship</b> is the Millennium Falcon.</blockquote>
<h4>La construction</h4>
<p><code>antécédent + whose + nom (sans article) + suite</code></p>
<ul>
  <li>Luke is the Jedi <b>whose father</b> was Darth Vader. (Luke, dont le père était Dark Vador)</li>
  <li>Kylo Ren is the warrior <b>whose mother</b> is General Leia.</li>
  <li>Padmé is the senator <b>whose children</b> were hidden after their birth.</li>
  <li>Alderaan was the planet <b>whose destruction</b> shocked the galaxy.</li>
  <li>Maul is the Sith <b>whose face</b> is red and black.</li>
</ul>
<p>Comme tu le vois, <b>whose</b> s'emploie pour les personnes <b>et</b> pour les choses (<i>the planet whose destruction…</i>).</p>
<div class="warn">⚠️ <b>Whose ≠ who's</b>. Ils se prononcent pareil, mais <i>who's</i> = <i>who is</i> ou <i>who has</i>.<br>❌ Yoda is the Master <b>who's</b> wisdom is legendary.<br>✅ Yoda is the Master <b>whose</b> wisdom is legendary.</div>
<div class="warn">⚠️ <b>Pas d'article après whose</b>.<br>❌ the Jedi whose <b>the</b> lightsaber is green<br>✅ the Jedi whose lightsaber is green</div>
<div class="warn">⚠️ <b>« Dont » ne se traduit pas toujours par whose !</b> Seulement quand il y a possession. « Le droïde <b>dont</b> je t'ai parlé » = <i>the droid I told you <b>about</b></i> (to tell somebody about something), voir la section 6.</div>
<div class="try"><h4>✏️ À toi : relie les deux phrases avec whose</h4>
<ol><li>Rey is a young woman. Her parents left her on Jakku.</li><li>Chewbacca is a Wookiee. His best friend is Han Solo.</li><li>Grievous is a general. His four arms hold four lightsabers.</li><li>Naboo is a planet. Its lakes are magnificent.</li></ol>
<details><summary>Voir la correction</summary><ol><li>Rey is a young woman whose parents left her on Jakku.</li><li>Chewbacca is a Wookiee whose best friend is Han Solo.</li><li>Grievous is a general whose four arms hold four lightsabers.</li><li>Naboo is a planet whose lakes are magnificent.</li></ol></details></div>`,
  },
  {
    title: "5. Where et when : les lieux et les moments",
    html: `
<h4>Where : pour un lieu</h4>
<p>Après un nom de lieu (<i>planet, city, base, temple, cantina…</i>), on utilise <b>where</b> (« où ») quand la relative est une phrase complète.</p>
<ul>
  <li>Tatooine is the planet <b>where</b> Anakin and Luke grew up.</li>
  <li>Dagobah is the swamp <b>where</b> Yoda lived in exile.</li>
  <li>Mos Eisley is the spaceport <b>where</b> Luke and Obi-Wan met Han Solo.</li>
  <li>Hoth is the ice planet <b>where</b> the Rebels built Echo Base.</li>
</ul>
<h4>When : pour un moment</h4>
<p>Après un nom de temps (<i>the day, the moment, the year, the night, the time…</i>), on utilise <b>when</b>.</p>
<ul>
  <li>I will never forget the moment <b>when</b> Vader said « I am your father ».</li>
  <li>Order 66 was the night <b>when</b> the clones turned against the Jedi.</li>
  <li>1977 is the year <b>when</b> the first film came out.</li>
</ul>
<div class="warn">⚠️ <b>Le piège du « où » temporel !</b> En français, on dit « le jour <b>où</b> », mais en anglais, c'est un moment, donc <b>when</b> (ou <i>that</i>, ou rien).<br>❌ the day <b>where</b> Luke left Tatooine<br>✅ the day <b>when</b> Luke left Tatooine / the day Luke left Tatooine</div>
<h4>Where ou which ?</h4>
<p>Tout dépend de la structure de la relative :</p>
<ul>
  <li>Si le verbe a besoin d'un <b>complément d'objet direct</b>, ce n'est pas un « lieu où l'on fait quelque chose » mais une chose qu'on fait : <i>Hoth is a planet <b>which</b> the Rebels hated.</i> (to hate something)</li>
  <li>Si la relative est complète sans complément : <i>Hoth is a planet <b>where</b> the Rebels hid.</i></li>
</ul>
<div class="tip">💡 <b>Why</b> s'utilise de la même façon après <i>the reason</i> : <i>Fear is the reason <b>why</b> Anakin turned to the dark side.</i> (On peut aussi dire <i>the reason Anakin turned…</i>)</div>
<div class="try"><h4>✏️ À toi : where, when ou which ?</h4>
<ol><li>Naboo is the planet ___ Padmé was born.</li><li>Do you remember the day ___ Han was frozen in carbonite?</li><li>Coruscant is a city-planet ___ never sleeps.</li><li>Endor is the moon ___ the Ewoks live.</li><li>That was the moment ___ Luke threw away his lightsaber.</li><li>Starkiller Base was a weapon ___ the First Order built inside a planet.</li></ol>
<details><summary>Voir la correction</summary><ol><li>where</li><li>when</li><li>which (sujet de <i>never sleeps</i>)</li><li>where</li><li>when</li><li>which (that / Ø) : <i>to build something</i></li></ol></details></div>`,
  },
  {
    title: "6. La préposition en fin de relative",
    html: `
<p>Voici une particularité très anglaise qui surprend les francophones : quand le verbe est suivi d'une préposition (<i>talk <b>about</b>, live <b>on</b>, fight <b>against</b>, look <b>for</b>, travel <b>with</b>…</i>), cette préposition se place généralement <b>à la fin de la relative</b>.</p>
<table class="irr">
<tr><th>Français</th><th>Anglais courant (le plus naturel)</th><th>Anglais très soutenu</th></tr>
<tr><td>la planète <b>sur laquelle</b> Rey vivait</td><td>the planet Rey lived <b>on</b></td><td>the planet <b>on which</b> Rey lived</td></tr>
<tr><td>le Wookiee <b>avec qui</b> Han voyage</td><td>the Wookiee Han travels <b>with</b></td><td>the Wookiee <b>with whom</b> Han travels</td></tr>
<tr><td>les droïdes <b>que</b> tu <b>cherches</b></td><td>the droids you're looking <b>for</b></td><td>the droids <b>for which</b> you're looking</td></tr>
<tr><td>l'Empire <b>contre lequel</b> les Rebelles se battent</td><td>the Empire the Rebels fight <b>against</b></td><td>the Empire <b>against which</b> the Rebels fight</td></tr>
<tr><td>le Jedi <b>dont</b> je parle</td><td>the Jedi I'm talking <b>about</b></td><td>the Jedi <b>about whom</b> I'm talking</td></tr>
</table>
<p>Tu connais déjà une phrase célèbre construite comme ça ! Obi-Wan dit aux stormtroopers : <i>« These aren't the droids <b>you're looking for</b>. »</i> Pas de pronom, préposition à la fin : c'est l'anglais parfait.</p>
<div class="warn">⚠️ <b>Deux règles à retenir :</b><br>1) Après une préposition, on ne met <b>jamais that</b> ni <b>who</b> : on met <i>which</i> ou <i>whom</i>.<br>❌ the planet on that Rey lived → ✅ the planet on which Rey lived<br>2) N'oublie pas la préposition quand tu la rejettes à la fin !<br>❌ the Wookiee Han travels → ✅ the Wookiee Han travels <b>with</b></div>
<div class="tip">💡 <b>Méthode</b> : pense à la phrase simple d'origine. <i>Han travels <b>with</b> the Wookiee.</i> → tu enlèves le nom, tu gardes tout le reste dans l'ordre : <i>the Wookiee Han travels <b>with</b></i>. La préposition reste à sa place naturelle, collée au verbe.</div>
<div class="try"><h4>✏️ À toi : traduis en mettant la préposition à la fin (sans pronom)</h4>
<ol><li>la planète d'où vient Chewbacca (to come from)</li><li>le Maître dont Luke a entendu parler (to hear about)</li><li>la Force sur laquelle les Jedi comptent (to rely on)</li><li>le vaisseau dans lequel Rey s'est échappée (to escape in)</li><li>le Sith contre lequel Obi-Wan s'est battu (to fight against)</li></ol>
<details><summary>Voir la correction</summary><ol><li>the planet Chewbacca comes from</li><li>the Master Luke heard about</li><li>the Force the Jedi rely on</li><li>the ship Rey escaped in</li><li>the Sith Obi-Wan fought against</li></ol></details></div>`,
  },
  {
    title: "7. Déterminatives ou explicatives : la guerre des virgules",
    html: `
<p>Il existe deux grandes familles de relatives, et la différence se voit à l'écrit grâce aux <b>virgules</b>.</p>
<h4>La relative déterminative (sans virgules)</h4>
<p>Elle est <b>indispensable</b> : elle dit <b>de qui</b> ou <b>de quoi</b> on parle. Sans elle, la phrase n'a plus de sens précis.</p>
<blockquote>The Jedi <b>who survived Order 66</b> went into hiding.</blockquote>
<p>→ On ne parle pas de tous les Jedi, seulement de <b>ceux qui ont survécu</b>. Si on enlève la relative, l'information devient fausse (« Les Jedi se sont cachés » : non, la plupart sont morts !).</p>
<h4>La relative explicative (entre virgules)</h4>
<p>Elle ajoute une <b>information supplémentaire</b>, comme une parenthèse. On sait déjà de qui on parle ; si on l'enlève, la phrase reste vraie et complète.</p>
<blockquote>Yoda<b>, who lived for 900 years,</b> trained Jedi for centuries.</blockquote>
<p>→ Il n'y a qu'un seul Yoda : la relative ne sert pas à l'identifier, elle donne juste un détail.</p>
<table class="irr">
<tr><th></th><th>Déterminative</th><th>Explicative</th></tr>
<tr><td>Virgules</td><td>non</td><td><b>oui</b> (avant et après)</td></tr>
<tr><td>Rôle</td><td>identifie, sélectionne</td><td>ajoute un détail</td></tr>
<tr><td><b>that</b> possible ?</td><td>oui</td><td><b>non, jamais</b></td></tr>
<tr><td>Omission du pronom ?</td><td>oui (si complément)</td><td><b>non, jamais</b></td></tr>
<tr><td>Antécédent typique</td><td>nom commun (the droid, a planet…)</td><td>nom propre (Yoda, Naboo…), nom déjà identifié</td></tr>
</table>
<h4>La différence peut changer le sens !</h4>
<ul>
  <li>The clones <b>which</b> obeyed Order 66 killed the Jedi. → seulement certains clones (ceux qui ont obéi).</li>
  <li>The clones<b>, which</b> obeyed Order 66<b>,</b> killed the Jedi. → tous les clones ont obéi.</li>
</ul>
<h4>Which pour reprendre toute une phrase</h4>
<p>Une relative explicative avec <b>which</b> peut reprendre <b>toute l'idée précédente</b> : c'est le « <b>ce qui</b> » de « …, ce qui est surprenant ».</p>
<blockquote>Luke lost his hand on Bespin<b>, which</b> was a terrible shock.<br>Han was frozen in carbonite<b>, which</b> shocked Leia.</blockquote>
<div class="warn">⚠️ <b>That interdit après une virgule.</b><br>❌ Padmé, <b>that</b> was Queen of Naboo, married Anakin.<br>✅ Padmé, <b>who</b> was Queen of Naboo, married Anakin.<br>❌ Vader cut off Luke's hand, <b>that</b> was horrible. / ❌ …, <b>what</b> was horrible.<br>✅ Vader cut off Luke's hand, <b>which</b> was horrible.</div>
<div class="try"><h4>✏️ À toi : ajoute les virgules si nécessaire</h4>
<ol><li>Obi-Wan Kenobi who lived on Tatooine watched over Luke.</li><li>The stormtrooper who helped Poe escape was Finn.</li><li>R2-D2 which is an astromech droid can repair ships.</li><li>The planet which the Empire destroyed was Leia's home.</li><li>Rey defeated Palpatine which saved the galaxy.</li></ol>
<details><summary>Voir la correction</summary><ol><li>Obi-Wan Kenobi, who lived on Tatooine, watched over Luke. (explicative)</li><li>Pas de virgules : on identifie <b>quel</b> stormtrooper. (déterminative)</li><li>R2-D2, which is an astromech droid, can repair ships. (explicative ; <i>who</i> est aussi accepté)</li><li>Pas de virgules : on identifie <b>quelle</b> planète.</li><li>Rey defeated Palpatine, which saved the galaxy. (which reprend toute la phrase)</li></ol></details></div>`,
  },
  {
    title: "8. What : « ce qui » et « ce que »",
    html: `
<p>Quand il n'y a <b>pas d'antécédent</b> (pas de nom devant), « ce qui » et « ce que » se traduisent par <b>what</b>. On peut le comprendre comme <i>the thing(s) which</i>.</p>
<ul>
  <li><b>What</b> Anakin feared most was losing Padmé. (Ce qu'Anakin craignait le plus…)</li>
  <li>Luke didn't know <b>what</b> was waiting for him on Dagobah. (… ce qui l'attendait…)</li>
  <li>Tell me <b>what</b> you saw in the cave. (Dis-moi ce que tu as vu…)</li>
  <li><b>What</b> I love about Star Wars is the music. (Ce que j'aime dans Star Wars, c'est la musique.)</li>
</ul>
<h4>La phrase d'insistance : What… is…</h4>
<p>Très utile en rédaction pour mettre une idée en valeur (c'est la structure « ce que…, c'est… ») :</p>
<blockquote><b>What</b> makes Vader frightening <b>is</b> his voice.<br><b>What</b> the Rebels needed <b>was</b> hope.</blockquote>
<h4>Résumé : what, which ou that ?</h4>
<table class="irr">
<tr><th>Situation</th><th>Pronom</th><th>Exemple</th></tr>
<tr><td>pas d'antécédent</td><td><b>what</b></td><td>I understand <b>what</b> Yoda means.</td></tr>
<tr><td>après un nom</td><td><b>which / that / Ø</b></td><td>the lesson <b>(that)</b> Yoda taught</td></tr>
<tr><td>reprise d'une phrase entière</td><td><b>, which</b></td><td>Vader saved Luke<b>, which</b> nobody expected.</td></tr>
<tr><td>après all, everything, something, nothing</td><td><b>that / Ø</b></td><td>Everything <b>(that)</b> Luke learned came from Yoda.</td></tr>
</table>
<div class="warn">⚠️ <b>What ne suit jamais un nom !</b><br>❌ The ship <b>what</b> Han flies is fast. → ✅ The ship (that) Han flies is fast.<br>❌ All <b>what</b> I know about the Force… → ✅ All (that) I know about the Force…<br>❌ I don't understand <b>that</b> Yoda says. → ✅ I don't understand <b>what</b> Yoda says.</div>
<div class="try"><h4>✏️ À toi : what, which ou that ?</h4>
<ol><li>___ happened on Mustafar was tragic.</li><li>Vader threw the Emperor into the reactor shaft, ___ saved Luke.</li><li>Everything ___ the Emperor said was a lie.</li><li>Rey didn't know ___ she would find on Ahch-To.</li><li>The holocron ___ Ahsoka kept was very old.</li></ol>
<details><summary>Voir la correction</summary><ol><li>What</li><li>which (reprise de toute la phrase)</li><li>that (ou rien)</li><li>what</li><li>that / which (ou rien)</li></ol></details></div>`,
  },
  {
    title: "9. Les pièges du côté obscur (erreurs fréquentes)",
    html: `
<p>Même les meilleurs Padawans tombent dans ces pièges. Apprends à les reconnaître avant de passer l'épreuve !</p>
<div class="warn">⚠️ <b>1. Confondre who et which</b><br>❌ Leia is the princess <b>which</b> led the Rebellion.<br>✅ Leia is the princess <b>who</b> led the Rebellion.</div>
<div class="warn">⚠️ <b>2. Traduire « que » par « that » après une virgule, ou « ce que » par « that »</b><br>❌ Luke, <b>that</b> I admire, is my hero. → ✅ Luke, <b>who</b> I admire, is my hero.</div>
<div class="warn">⚠️ <b>3. Le « où » temporel</b><br>❌ the year <b>where</b> Episode I came out → ✅ the year <b>when</b> Episode I came out</div>
<div class="warn">⚠️ <b>4. Traduire « dont » par whose sans possession</b><br>❌ the droid <b>whose</b> I need → ✅ the droid I need (to need something)<br>❌ the Sith <b>whose</b> everyone is afraid → ✅ the Sith everyone is afraid <b>of</b></div>
<div class="warn">⚠️ <b>5. Oublier la préposition finale</b><br>❌ This is the blaster Han shot Greedo. → ✅ This is the blaster Han shot Greedo <b>with</b>.</div>
<div class="warn">⚠️ <b>6. Supprimer un pronom sujet</b><br>❌ The pilot destroyed the Death Star was Luke. → ✅ The pilot <b>who</b> destroyed the Death Star was Luke.</div>
<div class="warn">⚠️ <b>7. Doubler le complément</b><br>❌ The lightsaber that Rey found <b>it</b> was blue. → ✅ The lightsaber Rey found was blue.</div>
<div class="tip">💡 <b>Le test du Jedi en 3 questions</b> :<br>1) Y a-t-il un nom devant ? Non → <b>what</b>.<br>2) Personne ou chose ? Lieu ou moment ? Possession ? → <b>who / which / where / when / whose</b>.<br>3) Y a-t-il des virgules ? Oui → pas de <i>that</i>, pas d'omission.</div>
<div class="try"><h4>✏️ À toi : corrige les erreurs (une par phrase)</h4>
<ol><li>Jabba is the gangster which kept Han in carbonite.</li><li>I remember the night where I first saw The Phantom Menace.</li><li>Ahsoka, that was Anakin's apprentice, left the Jedi Order.</li><li>That is the planet Luke was talking.</li><li>All what Yoda taught Luke was useful.</li><li>The clone commander ordered the attack on Obi-Wan was Cody.</li></ol>
<details><summary>Voir la correction</summary><ol><li>Jabba is the gangster <b>who</b> kept Han in carbonite.</li><li>I remember the night <b>when</b> I first saw The Phantom Menace.</li><li>Ahsoka, <b>who</b> was Anakin's apprentice, left the Jedi Order.</li><li>That is the planet Luke was talking <b>about</b>.</li><li>All <b>(that)</b> Yoda taught Luke was useful.</li><li>The clone commander <b>who</b> ordered the attack on Obi-Wan was Cody.</li></ol></details></div>`,
  },
  {
    title: "10. Le vocabulaire de la galaxie",
    html: `
<p>Pour décrire les habitants de la galaxie, il te faut des mots précis. Observe comment chaque définition utilise une relative : c'est exactement ce que fait un dictionnaire anglais !</p>
<h4>Les personnages</h4>
<table class="irr">
<tr><th>Anglais</th><th>Français</th><th>Définition avec une relative</th></tr>
<tr><td>a Jedi Knight</td><td>un chevalier Jedi</td><td>a warrior who uses the Force to protect peace</td></tr>
<tr><td>a Sith Lord</td><td>un seigneur Sith</td><td>a warrior whose power comes from the dark side</td></tr>
<tr><td>an apprentice / a Padawan</td><td>un(e) apprenti(e)</td><td>a student who learns from a Master</td></tr>
<tr><td>a smuggler</td><td>un contrebandier</td><td>someone who transports illegal goods</td></tr>
<tr><td>a bounty hunter</td><td>un chasseur de primes</td><td>someone who captures people for money</td></tr>
<tr><td>a scavenger</td><td>un pillard d'épaves</td><td>someone who collects things that others have thrown away</td></tr>
<tr><td>a stormtrooper</td><td>un stormtrooper, soldat impérial</td><td>a soldier who serves the Empire or the First Order</td></tr>
<tr><td>a traitor</td><td>un traître</td><td>a person who betrays his friends</td></tr>
</table>
<h4>Les machines et les armes</h4>
<table class="irr">
<tr><th>Anglais</th><th>Français</th><th>Exemple</th></tr>
<tr><td>a droid</td><td>un droïde</td><td>C-3PO is a droid that knows over six million forms of communication.</td></tr>
<tr><td>a lightsaber</td><td>un sabre laser</td><td>a weapon whose blade is made of light</td></tr>
<tr><td>a blaster</td><td>un pistolet laser</td><td>the gun Han always carries</td></tr>
<tr><td>a starship / a starfighter</td><td>un vaisseau / un chasseur</td><td>the X-wing is the starfighter Luke flies</td></tr>
<tr><td>hyperspace</td><td>l'hyperespace</td><td>the dimension ships travel through to go faster than light</td></tr>
<tr><td>a walker</td><td>un quadripode / marcheur</td><td>a machine which walks on legs (AT-AT)</td></tr>
</table>
<h4>Les lieux</h4>
<table class="irr">
<tr><th>Anglais</th><th>Français</th><th>Exemple</th></tr>
<tr><td>a desert planet</td><td>une planète désertique</td><td>Tatooine, where two suns shine</td></tr>
<tr><td>an ice planet</td><td>une planète de glace</td><td>Hoth, where the Rebels hid</td></tr>
<tr><td>a swamp</td><td>un marécage</td><td>Dagobah, where Yoda lived in exile</td></tr>
<tr><td>a forest moon</td><td>une lune forestière</td><td>Endor, where the Ewoks live</td></tr>
<tr><td>a homeworld</td><td>une planète natale</td><td>Kashyyyk, the planet the Wookiees come from</td></tr>
<tr><td>a spaceport</td><td>un astroport</td><td>Mos Eisley, a place where smugglers meet</td></tr>
</table>
<h4>Verbes et adjectifs pour décrire</h4>
<p><b>to betray</b> (trahir) · <b>to rule</b> (gouverner) · <b>to train</b> (entraîner, former) · <b>to rebel</b> (se rebeller) · <b>to sense</b> (ressentir, percevoir) · <b>to redeem</b> (racheter, sauver) · <b>wise</b> (sage) · <b>fearless</b> (intrépide) · <b>ruthless</b> (impitoyable) · <b>loyal</b> (fidèle) · <b>reckless</b> (imprudent, téméraire) · <b>cunning</b> (rusé).</p>
<div class="try"><h4>✏️ À toi : écris une définition avec une relative</h4>
<ol><li>a Wookiee</li><li>an Ewok</li><li>a Master</li><li>the Death Star</li></ol>
<details><summary>Voir la correction</summary><ol><li>A Wookiee is a tall, hairy creature which comes from Kashyyyk.</li><li>An Ewok is a small furry creature that lives on the forest moon of Endor.</li><li>A Master is a Jedi who trains an apprentice.</li><li>The Death Star is a space station which can destroy an entire planet.</li></ol><p>(Toute réponse correcte avec who / which / that / where est acceptée.)</p></details></div>`,
  },
  {
    title: "11. Lecture : The Man Who Built a Galaxy",
    html: `
<p>Lis ce texte sur la naissance de la saga. Repère toutes les propositions relatives (elles sont en gras).</p>
<div class="story">
<p>In the early 1970s, George Lucas, <b>who had just made the hit film <i>American Graffiti</i></b>, had an idea <b>that most people found strange</b>: a space adventure inspired by old serials, samurai films and myths. Several studios <b>he showed his project to</b> said no. Finally, 20th Century Fox, <b>whose boss Alan Ladd Jr. believed in Lucas</b>, agreed to make the film.</p>
<p>The special effects <b>Lucas wanted</b> did not exist yet, so in 1975 he created his own company, Industrial Light &amp; Magic, <b>which</b> later worked on hundreds of famous films. Part of the film was shot in Tunisia, <b>where</b> the team found the desert landscapes <b>they needed</b> for Tatooine. The name of the planet even comes from Tataouine, a real town in the south of the country.</p>
<p>The shooting was difficult, and many people <b>who worked on the film</b> thought it would fail. But on 25 May 1977, the day <b>when <i>Star Wars</i> opened in cinemas</b>, queues formed around the blocks. The music, <b>which was composed by John Williams</b>, became one of the most famous film scores in history. Lucas had also kept the rights to the toys and merchandise, <b>which made him extremely rich</b>.</p>
<p>Two sequels followed, <i>The Empire Strikes Back</i> (1980) and <i>Return of the Jedi</i> (1983). Between 1999 and 2005, Lucas told the story of Anakin Skywalker, the boy <b>who became Darth Vader</b>, in three prequels. In 2012, Lucas sold his company, Lucasfilm, to Disney for about four billion dollars, and a new trilogy began in 2015 with <i>The Force Awakens</i>, <b>in which</b> Mark Hamill, Carrie Fisher and Harrison Ford returned.</p>
<p>Today, <i>Star Wars</i> is much more than a film. It is a universe <b>that</b> includes series, games and novels, and a story <b>whose</b> heroes are known all over the world.</p>
</div>
<p class="small">Glossaire : <i>serials</i> = films à épisodes · <i>to shoot (shot)</i> = tourner un film · <i>queues</i> = files d'attente · <i>film score</i> = bande originale · <i>merchandise</i> = produits dérivés · <i>billion</i> = milliard</p>
<div class="try"><h4>📖 Compréhension</h4>
<ol><li>Which studio finally accepted Lucas's project, and why?</li><li>Why did Lucas create Industrial Light &amp; Magic?</li><li>Where was Tatooine filmed, and where does its name come from?</li><li>What made Lucas extremely rich?</li><li>What happened in 2012?</li><li>Grammaire : dans « the special effects Lucas wanted », quel pronom a été omis et pourquoi est-ce possible ?</li><li>Grammaire : pourquoi y a-t-il des virgules autour de « which was composed by John Williams » ?</li><li>Grammaire : réécris « Several studios he showed his project to » dans un style très soutenu.</li></ol>
<details><summary>Voir la correction</summary><ol><li>20th Century Fox, because its boss, Alan Ladd Jr., believed in Lucas.</li><li>Because the special effects he wanted did not exist yet.</li><li>It was filmed in Tunisia; the name comes from Tataouine, a real town in the south of the country.</li><li>He had kept the rights to the toys and merchandise.</li><li>Lucas sold Lucasfilm to Disney for about four billion dollars.</li><li><i>which</i> ou <i>that</i> : il est complément (Lucas wanted the effects), car il est suivi d'un sujet (Lucas).</li><li>C'est une relative explicative : on sait déjà de quelle musique on parle, elle ajoute juste une information.</li><li>Several studios <b>to which</b> he showed his project.</li></ol></details></div>`,
  },
  {
    title: "12. Récapitulatif & méthode pour la rédaction",
    html: `
<table class="irr">
<tr><th>Pronom</th><th>Emploi</th><th>Exemple</th><th>Omissible ?</th></tr>
<tr><td><b>who</b></td><td>personne (sujet ou complément)</td><td>the Jedi <b>who</b> trained Luke</td><td>seulement si complément</td></tr>
<tr><td><b>which</b></td><td>chose, animal ; reprise d'une phrase (, which)</td><td>the droid <b>which</b> carries the plans</td><td>seulement si complément</td></tr>
<tr><td><b>that</b></td><td>personne ou chose, <b>jamais</b> après une virgule ou une préposition</td><td>the ship <b>that</b> Han flies</td><td>seulement si complément</td></tr>
<tr><td><b>whose</b></td><td>possession (dont le/la/les) + nom sans article</td><td>the Jedi <b>whose</b> father was Vader</td><td>jamais</td></tr>
<tr><td><b>where</b></td><td>lieu (où)</td><td>the planet <b>where</b> Rey lived</td><td>non (ou : the planet Rey lived <b>on</b>)</td></tr>
<tr><td><b>when</b></td><td>moment (où temporel)</td><td>the day <b>when</b> Luke left</td><td>oui : the day Luke left</td></tr>
<tr><td><b>what</b></td><td>ce qui / ce que, <b>sans antécédent</b></td><td><b>What</b> Vader wants is power.</td><td>jamais</td></tr>
</table>
<h4>Méthode pour la rédaction (fiche d'archives Jedi ou brochure galactique)</h4>
<ol>
<li><b>Choisis tes sujets</b> : 2 ou 3 personnages, droïdes ou planètes que tu connais bien. Note pour chacun 3 informations (origine, pouvoir, famille, lieu, événement).</li>
<li><b>Présente chaque sujet avec une relative déterminative</b> : <i>Kylo Ren is the warrior <b>who</b> destroyed Luke's academy.</i></li>
<li><b>Ajoute un détail avec une relative explicative entre virgules</b> : <i>Kylo Ren, <b>whose</b> real name is Ben Solo, is the son of Han and Leia.</i></li>
<li><b>Décris les lieux et les moments</b> avec <b>where</b> et <b>when</b> : <i>Jakku is the planet <b>where</b> Rey grew up. Nobody forgot the day <b>when</b> Starkiller Base was destroyed.</i></li>
<li><b>Varie le style</b> : une relative sans pronom (<i>the ship Rey stole</i>), une préposition à la fin (<i>the planet the Wookiees come from</i>), une reprise avec <b>, which</b> (<i>…, which shocked everyone</i>).</li>
<li><b>Conclus avec une phrase d'insistance en what</b> : <i><b>What</b> I admire most about Rey <b>is</b> her courage.</i></li>
<li><b>Relis-toi</b> avec la checklist ci-dessous.</li>
</ol>
<h4>Exemple de paragraphe modèle</h4>
<blockquote>Obi-Wan Kenobi, <b>who</b> was one of the wisest Jedi, trained Anakin Skywalker. Anakin was a talented boy <b>whose</b> fear slowly pushed him to the dark side, <b>which</b> broke Obi-Wan's heart. Their last duel took place on Mustafar, a volcanic planet <b>where</b> rivers of lava flow. Years later, Obi-Wan protected Luke, the son Anakin never knew he had. <b>What</b> makes Obi-Wan special is his patience.</blockquote>
<div class="tip">💡 <b>Checklist avant d'envoyer ta rédaction :</b> ☐ who pour les personnes, which pour les choses ☐ pas de <i>that</i> après une virgule ☐ des virgules autour des relatives explicatives ☐ <i>whose</i> + nom sans article ☐ <i>when</i> (et pas <i>where</i>) après the day / the year ☐ pas de pronom en double (<i>…that Rey found <s>it</s></i>) ☐ préposition finale bien présente ☐ <i>what</i> seulement sans nom devant ☐ au moins 6 relatives différentes.</div>
<p>Ta formation est terminée, Padawan. Passe à l'onglet <b>🃏 Vocabulaire</b>, puis aux <b>⚔️ Exercices</b>… et prépare-toi à affronter Dark Vador. <b>May the Force be with you!</b> ✨</p>`,
  },
];
