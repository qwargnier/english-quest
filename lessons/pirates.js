// ============================================================
//  COURS — Pirates of the Caribbean
//  Past simple / Present perfect / verbes irréguliers
//  Chaque section = { title, html }. Blocs spéciaux utilisables :
//   <div class="tip">…</div>    astuce
//   <div class="warn">…</div>   piège / erreur fréquente
//   <div class="story">…</div>  texte à lire
//   <div class="try">…<details><summary>Voir la correction</summary>…</details></div>  mini-exercice
// ============================================================
window.LESSONS = window.LESSONS || {};
window.LESSONS.pirates = [
  {
    title: "1. Objectifs de la mission",
    html: `
<p>Bienvenue à bord du <b>Black Pearl</b>, moussaillon ! Dans ce chapitre, tu vas apprendre à <b>raconter des histoires au passé</b> en anglais, comme un vieux pirate qui raconte ses aventures dans une taverne de Tortuga.</p>
<p>À la fin de ce cours, tu sauras :</p>
<ul>
  <li>former et utiliser le <b>past simple</b> (prétérit) à la forme affirmative, négative et interrogative ;</li>
  <li>prononcer correctement la terminaison <b>-ed</b> (il y a 3 façons !) ;</li>
  <li>maîtriser une trentaine de <b>verbes irréguliers</b> indispensables ;</li>
  <li>former et utiliser le <b>present perfect</b> (have + participe passé) ;</li>
  <li>choisir entre past simple et present perfect, <b>la grande difficulté des Français</b> ;</li>
  <li>utiliser <i>for, since, ago, ever, never, already, yet, just</i> ;</li>
  <li>parler de la mer, des navires et de la vie de pirate.</li>
</ul>
<div class="tip">💡 <b>Pourquoi c'est difficile pour un francophone ?</b> En français, on dit « j'ai vu » aussi bien pour « hier » que pour « dans ma vie ». En anglais, ce sont <b>deux temps différents</b> : <i>I saw</i> (past simple) et <i>I have seen</i> (present perfect). Le choix dépend de la façon dont on regarde l'action, et non de sa traduction.</div>`,
  },
  {
    title: "2. Le Past Simple : la forme affirmative",
    html: `
<p>Le past simple sert à parler d'une action <b>terminée</b>, située à un <b>moment précis ou connu</b> du passé. C'est le temps du récit : celui des contes, des romans et des histoires de pirates.</p>
<h4>Verbes réguliers : on ajoute <code>-ed</code></h4>
<table class="irr">
<tr><th>Règle</th><th>Base verbale</th><th>Past simple</th></tr>
<tr><td>Cas général : + <b>ed</b></td><td>sail, attack, open</td><td>sail<b>ed</b>, attack<b>ed</b>, open<b>ed</b></td></tr>
<tr><td>Verbe en <b>-e</b> : + <b>d</b></td><td>escape, arrive, save</td><td>escape<b>d</b>, arrive<b>d</b>, save<b>d</b></td></tr>
<tr><td>Consonne + <b>y</b> → <b>ied</b></td><td>bury, carry, try</td><td>bur<b>ied</b>, carr<b>ied</b>, tr<b>ied</b></td></tr>
<tr><td>Voyelle + <b>y</b> : + ed</td><td>play, obey, stay</td><td>play<b>ed</b>, obey<b>ed</b>, stay<b>ed</b></td></tr>
<tr><td>1 syllabe, consonne-voyelle-consonne : on <b>double</b></td><td>stop, rob, plan</td><td>sto<b>pped</b>, ro<b>bbed</b>, pla<b>nned</b></td></tr>
</table>
<p>Bonne nouvelle : au past simple, <b>la forme est la même pour toutes les personnes</b>. Il n'y a pas de -s à la 3e personne !</p>
<blockquote>I sailed / you sailed / he sailed / we sailed / they sailed</blockquote>
<h4>Exemples</h4>
<ul>
  <li>Jack Sparrow <b>escaped</b> from the prison of Port Royal.</li>
  <li>The pirates <b>buried</b> the treasure on Isla de Muerta.</li>
  <li>Elizabeth <b>dropped</b> her medallion into the sea.</li>
  <li>The crew <b>robbed</b> a Spanish galleon in 1715.</li>
</ul>
<h4>La prononciation de <code>-ed</code></h4>
<table class="irr">
<tr><th>Son</th><th>Quand ?</th><th>Exemples</th></tr>
<tr><td><b>/ɪd/</b> (on entend une syllabe en plus : « id »)</td><td>après les sons <b>t</b> et <b>d</b></td><td>want<b>ed</b>, land<b>ed</b>, need<b>ed</b>, start<b>ed</b></td></tr>
<tr><td><b>/t/</b></td><td>après un son sourd : p, k, s, f, sh, ch</td><td>stopp<b>ed</b>, attack<b>ed</b>, kiss<b>ed</b>, laugh<b>ed</b>, wash<b>ed</b></td></tr>
<tr><td><b>/d/</b></td><td>tous les autres cas</td><td>sail<b>ed</b>, play<b>ed</b>, call<b>ed</b>, sav<b>ed</b></td></tr>
</table>
<div class="warn">⚠️ <b>Erreur classique</b> : prononcer « attack-ide » ou « sail-ède ». On dit « attackt » et « saild ». La syllabe en plus ne s'entend <b>que</b> après t ou d.</div>
<div class="try"><h4>✏️ À toi : mets au past simple</h4>
<ol><li>The ship (arrive) at Tortuga.</li><li>They (carry) the chests to the beach.</li><li>Jack (stop) the fight.</li><li>Will (try) to save Elizabeth.</li><li>The cannons (fire) all night.</li></ol>
<details><summary>Voir la correction</summary><ol><li>arrived</li><li>carried</li><li>stopped</li><li>tried</li><li>fired</li></ol></details></div>`,
  },
  {
    title: "3. Les verbes irréguliers",
    html: `
<p>Environ 150 verbes anglais ne suivent pas la règle du <code>-ed</code>. Malheureusement, ce sont souvent <b>les plus utilisés</b>. Il faut les apprendre par cœur, mais il existe des <b>familles</b> qui aident.</p>
<h4>Famille 1 : les 3 formes sont identiques</h4>
<table class="irr"><tr><th>Base</th><th>Prétérit</th><th>Participe</th><th>Sens</th></tr>
<tr><td>cut</td><td>cut</td><td>cut</td><td>couper</td></tr>
<tr><td>hit</td><td>hit</td><td>hit</td><td>frapper</td></tr>
<tr><td>let</td><td>let</td><td>let</td><td>laisser</td></tr>
<tr><td>put</td><td>put</td><td>put</td><td>poser, mettre</td></tr>
<tr><td>shut</td><td>shut</td><td>shut</td><td>fermer</td></tr></table>
<h4>Famille 2 : prétérit = participe</h4>
<table class="irr"><tr><th>Base</th><th>Prétérit</th><th>Participe</th><th>Sens</th></tr>
<tr><td>fight</td><td>fought</td><td>fought</td><td>se battre</td></tr>
<tr><td>bring</td><td>brought</td><td>brought</td><td>apporter</td></tr>
<tr><td>buy</td><td>bought</td><td>bought</td><td>acheter</td></tr>
<tr><td>catch</td><td>caught</td><td>caught</td><td>attraper</td></tr>
<tr><td>find</td><td>found</td><td>found</td><td>trouver</td></tr>
<tr><td>keep</td><td>kept</td><td>kept</td><td>garder</td></tr>
<tr><td>leave</td><td>left</td><td>left</td><td>quitter, partir</td></tr>
<tr><td>lose</td><td>lost</td><td>lost</td><td>perdre</td></tr>
<tr><td>make</td><td>made</td><td>made</td><td>faire, fabriquer</td></tr>
<tr><td>pay</td><td>paid</td><td>paid</td><td>payer</td></tr>
<tr><td>sell</td><td>sold</td><td>sold</td><td>vendre</td></tr>
<tr><td>tell</td><td>told</td><td>told</td><td>raconter, dire</td></tr></table>
<div class="tip">💡 Repère le son <b>« -ought / -aught »</b> (fought, brought, bought, caught, thought, taught) : ils se prononcent tous « ôt ».</div>
<h4>Famille 3 : le changement de voyelle i → a → u</h4>
<table class="irr"><tr><th>Base</th><th>Prétérit</th><th>Participe</th><th>Sens</th></tr>
<tr><td>sink</td><td>sank</td><td>sunk</td><td>couler</td></tr>
<tr><td>drink</td><td>drank</td><td>drunk</td><td>boire</td></tr>
<tr><td>swim</td><td>swam</td><td>swum</td><td>nager</td></tr>
<tr><td>begin</td><td>began</td><td>begun</td><td>commencer</td></tr>
<tr><td>ring</td><td>rang</td><td>rung</td><td>sonner</td></tr>
<tr><td>sing</td><td>sang</td><td>sung</td><td>chanter</td></tr></table>
<h4>Famille 4 : participe en <code>-en</code> ou <code>-n</code></h4>
<table class="irr"><tr><th>Base</th><th>Prétérit</th><th>Participe</th><th>Sens</th></tr>
<tr><td>steal</td><td>stole</td><td>stolen</td><td>voler, dérober</td></tr>
<tr><td>break</td><td>broke</td><td>broken</td><td>casser</td></tr>
<tr><td>speak</td><td>spoke</td><td>spoken</td><td>parler</td></tr>
<tr><td>choose</td><td>chose</td><td>chosen</td><td>choisir</td></tr>
<tr><td>hide</td><td>hid</td><td>hidden</td><td>cacher</td></tr>
<tr><td>take</td><td>took</td><td>taken</td><td>prendre</td></tr>
<tr><td>give</td><td>gave</td><td>given</td><td>donner</td></tr>
<tr><td>see</td><td>saw</td><td>seen</td><td>voir</td></tr>
<tr><td>swear</td><td>swore</td><td>sworn</td><td>jurer</td></tr>
<tr><td>know</td><td>knew</td><td>known</td><td>savoir, connaître</td></tr>
<tr><td>throw</td><td>threw</td><td>thrown</td><td>jeter, lancer</td></tr></table>
<h4>Les incontournables (à savoir absolument)</h4>
<table class="irr"><tr><th>Base</th><th>Prétérit</th><th>Participe</th><th>Sens</th></tr>
<tr><td>be</td><td>was / were</td><td>been</td><td>être</td></tr>
<tr><td>have</td><td>had</td><td>had</td><td>avoir</td></tr>
<tr><td>do</td><td>did</td><td>done</td><td>faire</td></tr>
<tr><td>go</td><td>went</td><td>gone</td><td>aller</td></tr>
<tr><td>come</td><td>came</td><td>come</td><td>venir</td></tr>
<tr><td>get</td><td>got</td><td>got (US : gotten)</td><td>obtenir, devenir</td></tr></table>
<div class="tip">💡 <b>Méthode</b> : apprends 5 verbes par jour à voix haute (« steal, stole, stolen ») et utilise l'onglet <b>Révisions</b> de l'app. En une semaine, tu en connais 35.</div>
<div class="try"><h4>✏️ À toi : donne le prétérit</h4>
<ol><li>The Kraken (sink) the ship.</li><li>Barbossa (steal) the Black Pearl.</li><li>They (drink) all the rum!</li><li>Jack (lose) his hat in the storm.</li><li>Elizabeth (throw) the medallion.</li><li>The crew (swear) loyalty to the captain.</li></ol>
<details><summary>Voir la correction</summary><ol><li>sank</li><li>stole</li><li>drank</li><li>lost</li><li>threw</li><li>swore</li></ol></details></div>`,
  },
  {
    title: "4. Past Simple : négation et questions",
    html: `
<p>Pour la négation et la question, on utilise l'auxiliaire <b>DID</b>, qui porte la marque du passé. Le verbe principal revient donc à la <b>base verbale</b>.</p>
<h4>Négation : <code>sujet + didn't (did not) + base verbale</code></h4>
<ul>
  <li>Jack <b>didn't find</b> the treasure. (et non : <s>didn't found</s>)</li>
  <li>The navy <b>didn't catch</b> the pirates.</li>
  <li>Elizabeth <b>didn't want</b> to marry Norrington.</li>
</ul>
<h4>Question : <code>(mot interrogatif) + did + sujet + base verbale ?</code></h4>
<ul>
  <li><b>Did</b> Barbossa <b>steal</b> the ship? (réponse courte : <i>Yes, he did. / No, he didn't.</i>)</li>
  <li><b>Where did</b> they <b>hide</b> the gold?</li>
  <li><b>Why did</b> Jack <b>betray</b> his friends?</li>
  <li><b>When did</b> the ship <b>sink</b>?</li>
</ul>
<h4>Le cas particulier du verbe BE (was / were)</h4>
<p>BE n'utilise <b>jamais</b> did. On inverse directement, et on ajoute <i>not</i> pour la négation :</p>
<table class="irr"><tr><th>Affirmation</th><th>Négation</th><th>Question</th></tr>
<tr><td>He <b>was</b> a pirate.</td><td>He <b>wasn't</b> a pirate.</td><td><b>Was</b> he a pirate?</td></tr>
<tr><td>They <b>were</b> afraid.</td><td>They <b>weren't</b> afraid.</td><td><b>Were</b> they afraid?</td></tr></table>
<p><b>Was</b> s'emploie avec I / he / she / it et <b>were</b> avec you / we / they.</p>
<h4>Question sur le sujet : pas de did !</h4>
<p>Quand <i>Who</i> ou <i>What</i> est le <b>sujet</b> de la phrase, on n'utilise pas did :</p>
<ul>
  <li><b>Who stole</b> the Black Pearl? → <i>Barbossa stole it.</i> (Who = le voleur, sujet)</li>
  <li><b>Who did</b> Barbossa <b>betray</b>? → <i>He betrayed Jack.</i> (Who = la victime, complément)</li>
</ul>
<div class="warn">⚠️ <b>Les 3 erreurs les plus fréquentes au lycée :</b><br>
❌ <i>Did you saw the ship?</i> → ✅ <i>Did you <b>see</b> the ship?</i><br>
❌ <i>He didn't went.</i> → ✅ <i>He didn't <b>go</b>.</i><br>
❌ <i>Where you hid the map?</i> → ✅ <i>Where <b>did</b> you <b>hide</b> the map?</i></div>
<div class="try"><h4>✏️ À toi : transforme</h4>
<ol><li>Négation : <i>Will found the compass.</i></li><li>Question : <i>The crew obeyed the captain.</i></li><li>Question avec Where : <i>They buried the chest <u>on the island</u>.</i></li><li>Négation : <i>We were ready.</i></li><li>Question sur le sujet : <i><u>Davy Jones</u> took his heart out.</i></li></ol>
<details><summary>Voir la correction</summary><ol><li>Will didn't find the compass.</li><li>Did the crew obey the captain?</li><li>Where did they bury the chest?</li><li>We weren't ready.</li><li>Who took his heart out?</li></ol></details></div>`,
  },
  {
    title: "5. Les marqueurs du Past Simple",
    html: `
<p>Certains mots « déclenchent » presque toujours le past simple, parce qu'ils <b>situent l'action à un moment précis et terminé</b> :</p>
<table class="irr"><tr><th>Marqueur</th><th>Sens</th><th>Exemple</th></tr>
<tr><td>yesterday</td><td>hier</td><td>The ship left <b>yesterday</b>.</td></tr>
<tr><td>last night / week / year</td><td>hier soir / la semaine dernière / l'an dernier</td><td>We attacked Port Royal <b>last week</b>.</td></tr>
<tr><td>… ago</td><td>il y a …</td><td>Barbossa took the Pearl <b>ten years ago</b>.</td></tr>
<tr><td>in + date</td><td>en …</td><td>Blackbeard died <b>in 1718</b>.</td></tr>
<tr><td>when + passé</td><td>quand</td><td><b>When</b> I was young, I wanted to be a pirate.</td></tr>
<tr><td>then, after that, finally</td><td>puis, ensuite, finalement</td><td>We sailed north, <b>then</b> we turned east.</td></tr>
<tr><td>the other day</td><td>l'autre jour</td><td>I saw a ghost ship <b>the other day</b>.</td></tr></table>
<div class="warn">⚠️ <b>« ago » se place APRÈS la durée</b>, contrairement au français :<br>❌ <i>ago three days</i> → ✅ <i>three days <b>ago</b></i> (il y a trois jours)</div>
<h4>« used to » : les habitudes du passé</h4>
<p>Pour une habitude passée qui n'existe plus, on utilise <b>used to + base verbale</b> (≈ l'imparfait français) :</p>
<ul>
  <li>Will <b>used to work</b> as a blacksmith. (Will était forgeron, ce n'est plus le cas.)</li>
  <li>Pirates <b>used to drink</b> a lot of rum.</li>
  <li>Négation : <i>Jack <b>didn't use to</b> trust anyone.</i> Question : <i><b>Did</b> you <b>use to</b> sail?</i></li>
</ul>`,
  },
  {
    title: "6. Le Present Perfect : la forme",
    html: `
<p>Le present perfect se construit avec <b>HAVE / HAS + participe passé</b>.</p>
<table class="irr"><tr><th>Affirmation</th><th>Négation</th><th>Question</th></tr>
<tr><td>I <b>have</b> (I've) seen</td><td>I <b>haven't</b> seen</td><td><b>Have</b> I seen?</td></tr>
<tr><td>You <b>have</b> (you've) seen</td><td>You <b>haven't</b> seen</td><td><b>Have</b> you seen?</td></tr>
<tr><td>He / She / It <b>has</b> (he's) seen</td><td>He <b>hasn't</b> seen</td><td><b>Has</b> he seen?</td></tr>
<tr><td>We / They <b>have</b> (we've) seen</td><td>They <b>haven't</b> seen</td><td><b>Have</b> they seen?</td></tr></table>
<p>Pour un verbe régulier, le participe passé = la forme en <code>-ed</code> (<i>sailed, escaped</i>). Pour un irrégulier, c'est la <b>3e colonne</b> de la liste (<i>stolen, sunk, seen</i>).</p>
<div class="warn">⚠️ <b>He's</b> peut vouloir dire <i>he is</i> OU <i>he has</i>. Regarde ce qui suit :<br>
<i>He's <b>angry</b></i> (adjectif) = he is. <i>He's <b>stolen</b> my ship</i> (participe) = he has.</div>
<div class="tip">💡 Le present perfect se traduit souvent par un <b>passé composé</b> (« il a volé »), mais parfois aussi par un <b>présent</b> ! Exemple : <i>I have known Jack for ten years</i> = « Je <b>connais</b> Jack depuis dix ans ».</div>`,
  },
  {
    title: "7. Le Present Perfect : quand l'utiliser ?",
    html: `
<p>Le present perfect est un temps du <b>PRÉSENT</b> : il parle du passé <b>en lien avec maintenant</b>. On l'utilise dans 4 grands cas.</p>
<h4>① Un résultat visible maintenant</h4>
<blockquote>Oh no! Jack <b>has lost</b> his compass! (Il ne l'a pas, là, maintenant.)<br>Someone <b>has drunk</b> all the rum! (La bouteille est vide.)</blockquote>
<h4>② Une expérience, « dans ma vie », sans dire quand</h4>
<blockquote><b>Have</b> you <b>ever seen</b> a mermaid? (Est-ce que tu as déjà vu… ?)<br>I <b>have never been</b> to Jamaica. (Je ne suis jamais allé…)<br>It's the best ship I <b>have ever sailed</b>.</blockquote>
<h4>③ Une action qui a commencé dans le passé et continue encore (avec for / since)</h4>
<blockquote>Will <b>has been</b> in love with Elizabeth <b>for</b> years. (et c'est toujours vrai)<br>The Flying Dutchman <b>has sailed</b> the seas <b>since</b> the 17th century.</blockquote>
<h4>④ Une action récente, avec just / already / yet</h4>
<blockquote>The ship <b>has just arrived</b>. (vient d'arriver)<br>We <b>have already found</b> the map. (déjà)<br>They <b>haven't found</b> the treasure <b>yet</b>. (pas encore)<br><b>Have</b> you <b>finished yet</b>? (déjà ? dans une question)</blockquote>
<h4>Place des petits mots</h4>
<table class="irr"><tr><th>Mot</th><th>Sens</th><th>Place</th></tr>
<tr><td>ever</td><td>déjà (dans la vie, en question)</td><td>entre have et le participe</td></tr>
<tr><td>never</td><td>jamais</td><td>entre have et le participe</td></tr>
<tr><td>just</td><td>venir de</td><td>entre have et le participe</td></tr>
<tr><td>already</td><td>déjà</td><td>entre have et le participe</td></tr>
<tr><td>yet</td><td>pas encore (nég.) / déjà (question)</td><td><b>en fin de phrase</b></td></tr></table>`,
  },
  {
    title: "8. For, Since et Ago",
    html: `
<p>Ces trois mots se traduisent tous un peu par « depuis » ou « il y a », d'où beaucoup de confusions.</p>
<table class="irr"><tr><th>Mot</th><th>Suivi de</th><th>Temps</th><th>Exemple</th></tr>
<tr><td><b>for</b></td><td>une <b>durée</b> (combien de temps)</td><td>present perfect (ou autre)</td><td>I have lived here <b>for ten years</b>.</td></tr>
<tr><td><b>since</b></td><td>un <b>point de départ</b> (date, moment)</td><td>present perfect</td><td>I have lived here <b>since 2015</b>.</td></tr>
<tr><td><b>ago</b></td><td>une durée, placée <b>après</b></td><td><b>past simple</b></td><td>I moved here <b>ten years ago</b>.</td></tr></table>
<p><b>Durées (for)</b> : for two hours, for a week, for three months, for ages, for a long time.<br>
<b>Points de départ (since)</b> : since Monday, since 1720, since last year, since I was a child, since the storm.</p>
<div class="warn">⚠️ <b>« Depuis » ≠ présent en anglais !</b><br>
❌ <i>I <b>am</b> a pirate since five years.</i><br>
✅ <i>I <b>have been</b> a pirate <b>for</b> five years.</i><br>
Le français dit « je suis… depuis », mais l'anglais dit littéralement « j'ai été… depuis » : l'action dure du passé jusqu'à maintenant.</div>
<h4>Poser la question « depuis combien de temps ? »</h4>
<blockquote><b>How long have</b> you <b>been</b> a captain? → For six years. / Since 1714.</blockquote>
<div class="try"><h4>✏️ À toi : for, since ou ago ?</h4>
<ol><li>Davy Jones has been cursed ___ ten years.</li><li>Will left Port Royal two weeks ___.</li><li>Jack has wanted the Pearl back ___ the mutiny.</li><li>They have been at sea ___ Monday.</li><li>We haven't eaten ___ three days!</li></ol>
<details><summary>Voir la correction</summary><ol><li>for (durée)</li><li>ago (past simple, après la durée)</li><li>since (point de départ)</li><li>since (point de départ)</li><li>for (durée)</li></ol></details></div>`,
  },
  {
    title: "9. Past Simple ou Present Perfect ? Le duel",
    html: `
<p>Pose-toi toujours cette question : <b>« Est-ce que l'action est coupée du présent, dans un moment terminé ? »</b></p>
<table class="irr"><tr><th>Past simple ⚓</th><th>Present perfect 🔗</th></tr>
<tr><td>Moment <b>précis et terminé</b> : yesterday, in 1720, ago, last…</td><td>Moment <b>non précisé</b> ou période <b>pas terminée</b> : ever, never, today, this week…</td></tr>
<tr><td>On <b>raconte</b> une histoire, une suite d'événements.</td><td>On fait un <b>bilan</b> au présent.</td></tr>
<tr><td>La personne est morte, ou la période est finie.</td><td>La situation dure encore.</td></tr>
<tr><td><i>I <b>saw</b> a ghost ship last night.</i></td><td><i>I <b>have seen</b> a ghost ship.</i> (dans ma vie)</td></tr>
<tr><td><i>Blackbeard <b>attacked</b> forty ships.</i> (il est mort)</td><td><i>Jack <b>has attacked</b> forty ships.</i> (il est vivant, ça peut continuer)</td></tr>
<tr><td><i>I <b>lived</b> in Tortuga for 5 years.</i> (je n'y vis plus)</td><td><i>I <b>have lived</b> in Tortuga for 5 years.</i> (j'y vis encore)</td></tr></table>
<h4>Le schéma typique d'une conversation</h4>
<p>On <b>ouvre</b> souvent au present perfect (le bilan), puis on <b>passe au past simple</b> dès qu'on donne des détails (quand, où, comment) :</p>
<blockquote>— <b>Have</b> you ever <b>met</b> Jack Sparrow?<br>— Yes, I <b>have</b>! I <b>met</b> him in Tortuga two years ago. He <b>stole</b> my boat and <b>disappeared</b>.</blockquote>
<div class="warn">⚠️ <b>Règle d'or :</b> une date ou un moment précis passé (<i>yesterday, ago, in 1720, last week, when I was…</i>) = <b>INTERDIT</b> avec le present perfect.<br>❌ <i>I have seen him yesterday.</i> → ✅ <i>I saw him yesterday.</i></div>
<div class="try"><h4>✏️ À toi : past simple ou present perfect ?</h4>
<ol><li>I (never / see) such a big ship!</li><li>The Black Pearl (arrive) last night.</li><li>(you / ever / fight) a sea monster?</li><li>Jack (be) a captain since he was young.</li><li>In 1720, the navy (hang) many pirates.</li><li>Look! The Kraken (destroy) the ship!</li><li>Yesterday, Jack (escape) and (steal) a boat.</li></ol>
<details><summary>Voir la correction</summary><ol><li>have never seen (expérience)</li><li>arrived (last night)</li><li>Have you ever fought (expérience)</li><li>has been (since, toujours vrai)</li><li>hanged (in 1720) — <i>hang/hanged</i> pour une exécution</li><li>has destroyed (résultat visible)</li><li>escaped / stole (yesterday, récit)</li></ol></details></div>`,
  },
  {
    title: "10. Le vocabulaire du pirate",
    html: `
<h4>Le navire (the ship)</h4>
<table class="irr"><tr><th>English</th><th>Français</th><th>English</th><th>Français</th></tr>
<tr><td>the deck</td><td>le pont</td><td>the mast</td><td>le mât</td></tr>
<tr><td>the sail</td><td>la voile</td><td>the hull</td><td>la coque</td></tr>
<tr><td>the bow</td><td>la proue (avant)</td><td>the stern</td><td>la poupe (arrière)</td></tr>
<tr><td>the helm / the wheel</td><td>la barre</td><td>the anchor</td><td>l'ancre</td></tr>
<tr><td>a cannon</td><td>un canon</td><td>the hold</td><td>la cale</td></tr>
<tr><td>a flag</td><td>un drapeau</td><td>port / starboard</td><td>bâbord / tribord</td></tr></table>
<h4>Les gens</h4>
<p><b>the captain</b> (le capitaine), <b>the first mate</b> (le second), <b>the crew</b> (l'équipage), <b>a sailor</b> (un marin), <b>a cabin boy</b> (un mousse), <b>the navy</b> (la marine), <b>a governor</b> (un gouverneur), <b>a blacksmith</b> (un forgeron), <b>a traitor</b> (un traître).</p>
<h4>Les actions</h4>
<p><b>to sail</b> (naviguer), <b>to board</b> (aborder, monter à bord), <b>to drop anchor</b> (jeter l'ancre), <b>to plunder / to loot</b> (piller), <b>to bury</b> (enterrer), <b>to sink</b> (couler), <b>to betray</b> (trahir), <b>to rescue</b> (secourir), <b>to escape</b> (s'échapper), <b>to hang</b> (pendre), <b>to wreck</b> (faire naufrage).</p>
<h4>Expressions de pirate 🏴‍☠️</h4>
<table class="irr"><tr><th>Expression</th><th>Sens</th></tr>
<tr><td>Ahoy!</td><td>Ohé !</td></tr>
<tr><td>Aye, aye, captain!</td><td>À vos ordres, capitaine !</td></tr>
<tr><td>Weigh anchor!</td><td>Levez l'ancre !</td></tr>
<tr><td>All hands on deck!</td><td>Tout le monde sur le pont !</td></tr>
<tr><td>Walk the plank!</td><td>Marche sur la planche !</td></tr>
<tr><td>Dead men tell no tales.</td><td>Les morts ne racontent pas d'histoires.</td></tr>
<tr><td>Savvy?</td><td>Pigé ? (le tic de Jack Sparrow)</td></tr></table>
<h4>Expressions courantes venues de la mer</h4>
<ul>
<li><b>to be in the same boat</b> : être dans le même bateau (même situation)</li>
<li><b>to rock the boat</b> : faire des vagues, créer des problèmes</li>
<li><b>to know the ropes</b> : connaître les ficelles</li>
<li><b>plain sailing</b> : un jeu d'enfant, sans difficulté</li>
</ul>`,
  },
  {
    title: "11. Lecture : The Real Pirates of the Caribbean",
    html: `
<div class="story">
<p>The Golden Age of Piracy <b>lasted</b> from about 1650 to 1730. During this period, thousands of pirates <b>sailed</b> the Caribbean Sea, attacking merchant ships full of gold, silver, sugar and rum.</p>
<p>The most famous of them all <b>was</b> Edward Teach, better known as <b>Blackbeard</b>. He <b>put</b> burning fuses in his long black beard to frighten his enemies. In 1718, he <b>blocked</b> the port of Charleston for almost a week. A few months later, the Royal Navy <b>caught</b> him and he <b>died</b> in a violent fight.</p>
<p>Not all pirates <b>were</b> men. Anne Bonny and Mary Read <b>fought</b> alongside "Calico Jack" Rackham. When the navy <b>captured</b> their ship in 1720, the two women <b>were</b> the last to surrender.</p>
<p>Historians <b>have studied</b> these pirates for centuries, and many myths <b>have survived</b>. For example, there is very little evidence that pirates <b>buried</b> their treasure or <b>made</b> prisoners walk the plank! Most of these images come from novels like <i>Treasure Island</i> (1883) and, more recently, from films. Since 2003, the <i>Pirates of the Caribbean</i> films <b>have made</b> billions of dollars and <b>have given</b> a new life to the legend.</p>
</div>
<p class="small">Glossaire : <i>merchant ship</i> = navire marchand · <i>to frighten</i> = effrayer · <i>burning fuses</i> = mèches allumées · <i>to surrender</i> = se rendre · <i>evidence</i> = preuves · <i>billions</i> = milliards</p>
<div class="try"><h4>📖 Compréhension</h4>
<ol><li>When was the Golden Age of Piracy?</li><li>What did Blackbeard put in his beard, and why?</li><li>What happened in 1720?</li><li>Did pirates really bury their treasure?</li><li>Repère les verbes du texte : pourquoi « <i>have studied</i> » et « <i>have made</i> » sont-ils au present perfect ?</li></ol>
<details><summary>Voir la correction</summary><ol><li>From about 1650 to 1730.</li><li>He put burning fuses in his beard to frighten his enemies.</li><li>The navy captured Calico Jack's ship; Anne Bonny and Mary Read were the last to surrender.</li><li>There is very little evidence that they did; it's mostly a myth from novels and films.</li><li>Parce que ces actions durent jusqu'à aujourd'hui (<i>for centuries</i>, <i>since 2003</i>) : on fait un bilan au présent. Les autres verbes racontent des faits terminés, avec des dates (1718, 1720) → past simple.</li></ol></details></div>`,
  },
  {
    title: "12. Récapitulatif & méthode pour la rédaction",
    html: `
<table class="irr"><tr><th></th><th>Past Simple</th><th>Present Perfect</th></tr>
<tr><td>Forme</td><td>V-ed / 2e colonne</td><td>have/has + V-ed / 3e colonne</td></tr>
<tr><td>Négation</td><td>didn't + base</td><td>haven't / hasn't + participe</td></tr>
<tr><td>Question</td><td>Did + sujet + base ?</td><td>Have/Has + sujet + participe ?</td></tr>
<tr><td>Idée</td><td>passé coupé du présent, moment précis</td><td>passé relié au présent, bilan, expérience</td></tr>
<tr><td>Marqueurs</td><td>yesterday, ago, last, in 1720, when</td><td>ever, never, just, already, yet, for, since</td></tr></table>
<h4>Méthode pour raconter une aventure (rédaction)</h4>
<ol>
<li><b>Accroche au present perfect</b> : <i>I have sailed the seven seas for twenty years, but I have never lived a day like this one…</i></li>
<li><b>Pose le décor</b> avec un marqueur de temps : <i>Three years ago, on a stormy night…</i></li>
<li><b>Enchaîne les actions au past simple</b> avec des connecteurs : <i>first, then, suddenly, after that, finally</i>.</li>
<li><b>Termine par un bilan au présent</b> : <i>Since that day, I have never trusted a man with a compass.</i></li>
</ol>
<h4>Connecteurs de récit utiles</h4>
<p><b>First</b> (d'abord) · <b>Then / Next</b> (puis) · <b>Suddenly</b> (soudain) · <b>Meanwhile</b> (pendant ce temps) · <b>After that</b> (après cela) · <b>As soon as</b> (dès que) · <b>Unfortunately</b> (malheureusement) · <b>Luckily</b> (heureusement) · <b>In the end / Finally</b> (finalement).</p>
<div class="tip">💡 <b>Checklist avant d'envoyer ta rédaction :</b> ☐ pas de « did + verbe au passé » ☐ pas de present perfect avec une date ☐ « ago » après la durée ☐ les verbes irréguliers vérifiés ☐ au moins 3 connecteurs.</div>
<p>Tu es prêt ! Passe à l'onglet <b>🃏 Vocabulaire</b>, puis aux <b>⚔️ Exercices</b>. Fair winds, sailor! ⛵</p>`,
  },
];
