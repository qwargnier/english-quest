// ============================================================
//  COURS — Jurassic Park (and Jurassic World)
//  La voix passive : be + participe passé à tous les temps, by + agent,
//  passif avec modaux, get passive, it is said that / he is said to,
//  have something done
//  Chaque section = { title, html }. Blocs spéciaux utilisables :
//   <div class="tip">…</div>    astuce
//   <div class="warn">…</div>   piège / erreur fréquente
//   <div class="story">…</div>  texte à lire
//   <div class="try">…<details><summary>Voir la correction</summary>…</details></div>  mini-exercice
// ============================================================
window.LESSONS = window.LESSONS || {};
window.LESSONS["jurassic"] = [
  {
    title: "1. Objectifs de la mission",
    html: `
<p>Bienvenue sur <b>Isla Nublar</b>, au large du Costa Rica ! Tu viens d'être recruté(e) comme stagiaire par <b>InGen</b>. Ici, rien n'est naturel : les dinosaures <b>ont été clonés</b>, les œufs <b>sont surveillés</b> jour et nuit, les clôtures <b>sont électrifiées</b>… et les visiteurs <b>sont parfois dévorés</b>. Tu remarques quelque chose ? Dans toutes ces phrases, le sujet <b>ne fait pas</b> l'action : il la <b>subit</b>. C'est la <b>voix passive</b>.</p>
<blockquote>The dinosaurs were brought back to life by InGen scientists.</blockquote>
<p>À la fin de cette mission, tu sauras :</p>
<ul>
  <li>transformer une phrase active en phrase passive (et inversement) ;</li>
  <li>former le passif à <b>tous les temps</b> : présent, prétérit, present perfect, past perfect, futur, be + -ing ;</li>
  <li>savoir quand mentionner l'agent avec <b>by</b> … et quand l'oublier ;</li>
  <li>construire le passif à la <b>forme négative et interrogative</b> ;</li>
  <li>utiliser le passif avec les <b>modaux</b> : <i>must be fed, should have been checked</i> ;</li>
  <li>employer le <b>get passive</b> : <i>he got eaten</i> ;</li>
  <li>traduire le « on » français avec <b>it is said that… / he is said to…</b> ;</li>
  <li>dire qu'on <b>fait faire</b> quelque chose : <b>have something done</b> ;</li>
  <li>parler de science, de dinosaures et de survie.</li>
</ul>
<div class="tip">💡 <b>Pourquoi c'est important ?</b> Le passif est <b>beaucoup plus fréquent en anglais qu'en français</b>. Là où le français dit « <i>on</i> a cloné les dinosaures » ou « les dinosaures <i>se sont fait</i> cloner », l'anglais dit simplement <i>The dinosaurs were cloned</i>. Les journaux, les textes scientifiques et les documentaires en sont remplis.</div>`,
  },
  {
    title: "2. Actif ou passif ? Le principe",
    html: `
<p>Une phrase <b>active</b> met en avant <b>celui qui fait l'action</b> (l'agent). Une phrase <b>passive</b> met en avant <b>celui ou ce qui subit l'action</b>.</p>
<table class="irr">
<tr><th>Voix</th><th>Sujet</th><th>Verbe</th><th>Complément</th></tr>
<tr><td>Active</td><td>InGen</td><td>built</td><td>the park.</td></tr>
<tr><td>Passive</td><td>The park</td><td>was built</td><td>by InGen.</td></tr>
</table>
<h4>La transformation en 4 étapes</h4>
<ol>
  <li>Le <b>complément d'objet</b> de la phrase active devient le <b>sujet</b> : <i>the park</i>.</li>
  <li>On garde <b>le temps</b> du verbe actif et on le met sur <b>be</b> : <i>built</i> (prétérit) → <i>was</i>.</li>
  <li>On ajoute le <b>participe passé</b> du verbe : <i>built</i>.</li>
  <li>Si c'est utile, l'ancien sujet devient l'<b>agent</b>, introduit par <b>by</b> : <i>by InGen</i>.</li>
</ol>
<p>La formule magique, à retenir comme un code d'accès au centre de contrôle :</p>
<blockquote><b>BE (au temps voulu) + PARTICIPE PASSÉ (+ by + agent)</b></blockquote>
<h4>Exemples sur l'île</h4>
<ul>
  <li><i>A T. rex attacked the jeep.</i> → <b>The jeep was attacked</b> by a T. rex.</li>
  <li><i>Dr Wu creates the dinosaurs.</i> → <b>The dinosaurs are created</b> by Dr Wu.</li>
  <li><i>Nedry turned off the security system.</i> → <b>The security system was turned off</b> by Nedry.</li>
</ul>
<div class="warn">⚠️ <b>Seuls les verbes qui ont un complément d'objet</b> peuvent se mettre au passif. <i>The dinosaur escaped</i> n'a pas de complément : ❌ <i>The dinosaur was escaped</i> n'existe pas. De même : ❌ <i>The accident was happened</i> → ✅ <i>The accident happened</i>.</div>
<div class="try"><h4>✏️ À toi : ces phrases sont-elles actives ou passives ?</h4>
<ol><li>The raptors were trained by Owen.</li><li>Claire runs the park.</li><li>Many tourists are attracted by the Mosasaurus show.</li><li>The kids hid in the kitchen.</li><li>The goat was eaten.</li></ol>
<details><summary>Voir la correction</summary><ol><li>Passive (were + trained)</li><li>Active</li><li>Passive (are + attracted)</li><li>Active (hid = prétérit de hide)</li><li>Passive (was + eaten, agent non précisé)</li></ol></details></div>`,
  },
  {
    title: "3. Le passif à tous les temps",
    html: `
<p>Le secret : <b>seul l'auxiliaire be change de temps</b>. Le participe passé, lui, ne bouge jamais. Si tu sais conjuguer <i>be</i>, tu sais conjuguer n'importe quel verbe au passif !</p>
<table class="irr">
<tr><th>Temps</th><th>Actif</th><th>Passif</th></tr>
<tr><td>Présent simple</td><td>They <b>feed</b> the raptors.</td><td>The raptors <b>are fed</b>.</td></tr>
<tr><td>Présent en be + -ing</td><td>They <b>are feeding</b> the raptors.</td><td>The raptors <b>are being fed</b>.</td></tr>
<tr><td>Prétérit</td><td>They <b>fed</b> the raptors.</td><td>The raptors <b>were fed</b>.</td></tr>
<tr><td>Prétérit en be + -ing</td><td>They <b>were feeding</b> the raptors.</td><td>The raptors <b>were being fed</b>.</td></tr>
<tr><td>Present perfect</td><td>They <b>have fed</b> the raptors.</td><td>The raptors <b>have been fed</b>.</td></tr>
<tr><td>Past perfect</td><td>They <b>had fed</b> the raptors.</td><td>The raptors <b>had been fed</b>.</td></tr>
<tr><td>Futur (will)</td><td>They <b>will feed</b> the raptors.</td><td>The raptors <b>will be fed</b>.</td></tr>
<tr><td>Futur (going to)</td><td>They <b>are going to feed</b> the raptors.</td><td>The raptors <b>are going to be fed</b>.</td></tr>
</table>
<h4>Exemples du film</h4>
<ul>
  <li><b>Present simple</b> : Every day, hundreds of visitors <b>are welcomed</b> at the gates of Jurassic World.</li>
  <li><b>Be + -ing</b> : Look! A new paddock <b>is being built</b> for the Indominus Rex.</li>
  <li><b>Prétérit</b> : The mosquito <b>was trapped</b> in amber millions of years ago.</li>
  <li><b>Present perfect</b> : Since the park opened, no visitor <b>has been hurt</b>… officially.</li>
  <li><b>Past perfect</b> : When Grant arrived at the island, the first dinosaurs <b>had already been created</b>.</li>
  <li><b>Futur</b> : The park <b>will be opened</b> to the public next year, says Hammond.</li>
</ul>
<div class="tip">💡 <b>Les participes passés irréguliers</b> sont indispensables : <i>build → built, bring → brought, eat → eaten, bite → bitten, hide → hidden, find → found, keep → kept, break → broken, steal → stolen, take → taken, give → given, see → seen, hold → held, feed → fed, lose → lost, catch → caught</i>. Révise la 3e colonne !</div>
<div class="try"><h4>✏️ À toi : mets au passif en gardant le temps</h4>
<ol><li>Hammond invited the scientists.</li><li>The workers are repairing the fence.</li><li>InGen has cloned fifteen species.</li><li>The rangers will capture the Dilophosaurus.</li><li>Someone had stolen the embryos.</li></ol>
<details><summary>Voir la correction</summary><ol><li>The scientists were invited by Hammond.</li><li>The fence is being repaired (by the workers).</li><li>Fifteen species have been cloned by InGen.</li><li>The Dilophosaurus will be captured (by the rangers).</li><li>The embryos had been stolen.</li></ol></details></div>`,
  },
  {
    title: "4. By + agent : le mentionner ou non ?",
    html: `
<p>Dans la grande majorité des phrases passives (environ 80 % !), <b>l'agent n'est pas mentionné</b>. On choisit justement le passif parce que l'agent est :</p>
<ul>
  <li><b>inconnu</b> : <i>The embryos were stolen.</i> (au début, personne ne sait que c'est Nedry) ;</li>
  <li><b>évident</b> : <i>The T. rex is fed every day.</i> (par les soigneurs, évidemment) ;</li>
  <li><b>sans importance</b> : <i>The gates were closed at 6 p.m.</i> ;</li>
  <li><b>« les gens » en général</b> : <i>Dinosaurs are loved all over the world.</i></li>
</ul>
<p>On garde <b>by + agent</b> quand il apporte une <b>information nouvelle ou importante</b> :</p>
<blockquote>The Indominus Rex was designed <b>by Dr Henry Wu</b>.<br>Nedry was killed <b>by a Dilophosaurus</b>.<br>The film <i>Jurassic Park</i> was directed <b>by Steven Spielberg</b>.</blockquote>
<div class="warn">⚠️ <b>Pas d'agent inutile !</b> ❌ <i>The park was visited by people.</i> → ✅ <i>The park was visited.</i> / ❌ <i>He was arrested by someone.</i> → ✅ <i>He was arrested.</i> « By people », « by someone », « by them » n'apportent rien.</div>
<h4>By ou with ?</h4>
<p><b>By</b> introduit <b>celui qui agit</b> ; <b>with</b> introduit <b>l'outil ou la matière</b> utilisés.</p>
<ul>
  <li>The gap in the DNA was filled <b>with</b> frog DNA <b>by</b> the geneticists.</li>
  <li>The raptor was calmed <b>with</b> a tranquillizer gun <b>by</b> Owen.</li>
  <li>The fence was covered <b>with</b> leaves.</li>
</ul>
<div class="try"><h4>✏️ À toi : by ou with ? (ou rien du tout ?)</h4>
<ol><li>The gates were opened ___ an electronic key.</li><li>The park was designed ___ John Hammond.</li><li>The mosquito was found ___ a team of miners.</li><li>The jeep was crushed ___ a T. rex.</li><li>The cake was decorated ___ chocolate dinosaurs.</li></ol>
<details><summary>Voir la correction</summary><ol><li>with (l'outil)</li><li>by (Hammond est l'agent)</li><li>by (des personnes qui agissent)</li><li>by (l'agent, même si c'est un animal)</li><li>with (la matière)</li></ol></details></div>`,
  },
  {
    title: "5. Négation et questions au passif",
    html: `
<p>Au passif, on applique les règles habituelles <b>sur le premier auxiliaire</b>. Pas besoin de <i>do / does / did</i> : l'auxiliaire <b>be</b> (ou <i>have</i>, ou le modal) fait tout le travail.</p>
<h4>La négation : not après le premier auxiliaire</h4>
<table class="irr">
<tr><th>Temps</th><th>Négation</th></tr>
<tr><td>Présent</td><td>Visitors <b>are not (aren't) allowed</b> in the lab.</td></tr>
<tr><td>Prétérit</td><td>The fences <b>were not (weren't) switched</b> back on.</td></tr>
<tr><td>Present perfect</td><td>The T. rex <b>has not (hasn't) been seen</b> since last night.</td></tr>
<tr><td>Futur</td><td>The park <b>will not (won't) be opened</b> this year.</td></tr>
</table>
<h4>Les questions : on inverse le premier auxiliaire et le sujet</h4>
<ul>
  <li><b>Was</b> the park <b>built</b> by InGen? — Yes, it was.</li>
  <li><b>Have</b> the eggs <b>been checked</b>? — No, they haven't.</li>
  <li><b>Will</b> the visitors <b>be evacuated</b>? — Yes, they will.</li>
  <li><b>When were</b> the dinosaurs <b>created</b>?</li>
  <li><b>Who was</b> the Indominus Rex <b>designed by</b>? (la préposition se met souvent à la fin !)</li>
</ul>
<div class="warn">⚠️ <b>Erreur fréquente</b> : ajouter <i>did</i>. ❌ <i>Did the park was built?</i> ❌ <i>Did the park built?</i> → ✅ <i>Was the park built?</i> / ❌ <i>The fence didn't was repaired.</i> → ✅ <i>The fence wasn't repaired.</i></div>
<div class="try"><h4>✏️ À toi : transforme selon l'indication</h4>
<ol><li>The embryos were stolen. (question)</li><li>The kids were rescued by Grant. (question avec « Who … by? »)</li><li>The raptors are kept in a high-security paddock. (négation)</li><li>The power has been restored. (question)</li><li>The island will be destroyed. (négation)</li></ol>
<details><summary>Voir la correction</summary><ol><li>Were the embryos stolen?</li><li>Who were the kids rescued by?</li><li>The raptors aren't (are not) kept in a high-security paddock.</li><li>Has the power been restored?</li><li>The island won't (will not) be destroyed.</li></ol></details></div>`,
  },
  {
    title: "6. Le passif avec les modaux",
    html: `
<p>Les règles de sécurité d'un parc à dinosaures sont pleines de modaux au passif ! La structure est toujours la même :</p>
<blockquote><b>MODAL + BE + PARTICIPE PASSÉ</b></blockquote>
<ul>
  <li>The carnivores <b>must be fed</b> twice a day.</li>
  <li>The doors of the control room <b>can be opened</b> with a card.</li>
  <li>Visitors <b>should be warned</b> about the danger.</li>
  <li>The Indominus <b>can't be controlled</b>.</li>
  <li>The kids <b>might be found</b> before night.</li>
  <li>This gate <b>has to be closed</b> at all times.</li>
</ul>
<h4>Pour le passé : modal + have been + participe passé</h4>
<p>Très utile pour exprimer un <b>regret, un reproche ou une hypothèse sur le passé</b> — parfait pour analyser la catastrophe !</p>
<ul>
  <li>The park <b>should never have been built</b>. (n'aurait jamais dû être construit)</li>
  <li>The fences <b>should have been checked</b> before the storm.</li>
  <li>The goat <b>must have been eaten</b> during the night. (a dû être mangée : déduction)</li>
  <li>The accident <b>could have been avoided</b>. (aurait pu être évité)</li>
</ul>
<div class="warn">⚠️ <b>Pas de « to » après un modal</b> (sauf <i>have to, ought to</i>) et <b>pas de -s</b> : ❌ <i>The raptors must to be fed.</i> ❌ <i>The raptors must are fed.</i> → ✅ <i>The raptors must be fed.</i></div>
<div class="tip">💡 Pense à Ian Malcolm : <i>« Your scientists were so preoccupied with whether or not they could, that they didn't stop to think if they should. »</i> Avec le passif modal, tu peux résumer son idée : <i>Dinosaurs <b>could be cloned</b>, but they <b>shouldn't have been cloned</b>.</i></div>
<div class="try"><h4>✏️ À toi : complète avec le modal + passif</h4>
<ol><li>Velociraptors (must / keep) in a separate paddock.</li><li>The visitors (should / evacuate) immediately.</li><li>This door (can't / open) from the outside.</li><li>The embryos (should / not / give) to Nedry. (passé)</li><li>The tourists (might / hurt) if the fence fails.</li></ol>
<details><summary>Voir la correction</summary><ol><li>must be kept</li><li>should be evacuated</li><li>can't be opened</li><li>should not have been given</li><li>might be hurt</li></ol></details></div>`,
  },
  {
    title: "7. Le get passive : quand ça tourne mal",
    html: `
<p>À l'oral, les anglophones remplacent souvent <b>be</b> par <b>get</b> : <b>GET + PARTICIPE PASSÉ</b>. Ce « get passive » est plus familier et s'emploie surtout pour des <b>événements soudains, accidentels ou désagréables</b>… autant dire qu'à Jurassic Park, il est partout !</p>
<ul>
  <li>Gennaro <b>got eaten</b> by the T. rex.</li>
  <li>Tim <b>got electrocuted</b> on the fence.</li>
  <li>Be careful or you'll <b>get bitten</b>!</li>
  <li>Grant and the kids <b>got lost</b> in the jungle.</li>
  <li>Many of the workers <b>got injured</b> during the escape.</li>
</ul>
<h4>Conjugaison : on conjugue get</h4>
<table class="irr">
<tr><th>Temps</th><th>Exemple</th></tr>
<tr><td>Présent</td><td>Tourists sometimes <b>get hurt</b>.</td></tr>
<tr><td>Prétérit</td><td>The jeep <b>got crushed</b>.</td></tr>
<tr><td>Present perfect</td><td>Owen <b>has</b> never <b>got (gotten, US) caught</b>.</td></tr>
<tr><td>Futur</td><td>You <b>will get killed</b> if you go in there!</td></tr>
<tr><td>Négation / question</td><td>He <b>didn't get hurt</b>. / <b>Did</b> anyone <b>get hurt</b>?</td></tr>
</table>
<div class="warn">⚠️ <b>Attention</b> : avec <i>get</i>, qui est un verbe ordinaire, on utilise <b>do / does / did</b> pour la négation et la question, contrairement au passif avec <i>be</i>. ❌ <i>Got he eaten?</i> → ✅ <i>Did he get eaten?</i></div>
<p>Expressions courantes en get + participe : <i>get married, get dressed, get lost, get stuck, get caught, get hurt, get fired</i> (être viré), <i>get paid</i>.</p>
<div class="try"><h4>✏️ À toi : complète avec get au bon temps + participe passé</h4>
<ol><li>Don't go near the cage, you'll ___ (bite).</li><li>Last night, Nedry ___ (lose) in the storm.</li><li>___ anyone ___ (hurt) during the attack?</li><li>The car ___ (stick) in the mud yesterday.</li><li>Dennis Nedry was greedy: he wanted to ___ (pay) more.</li></ol>
<details><summary>Voir la correction</summary><ol><li>get bitten</li><li>got lost</li><li>Did … get hurt</li><li>got stuck</li><li>get paid</li></ol></details></div>`,
  },
  {
    title: "8. « On dit que… » : it is said that / he is said to",
    html: `
<p>Le français utilise <b>« on »</b> pour rapporter une rumeur ou une opinion générale : « on dit que », « on pense que », « on croit que ». L'anglais a deux structures passives très élégantes, typiques des journaux et documentaires.</p>
<h4>Structure 1 : IT + BE + participe + THAT + phrase</h4>
<ul>
  <li><b>It is said that</b> the island is full of dinosaurs. (On dit que…)</li>
  <li><b>It is believed that</b> dinosaurs became extinct 66 million years ago. (On croit que…)</li>
  <li><b>It was reported that</b> a T. rex had attacked San Diego. (On a rapporté que…)</li>
</ul>
<h4>Structure 2 : SUJET + BE + participe + TO + verbe</h4>
<ul>
  <li>The island <b>is said to be</b> full of dinosaurs.</li>
  <li>Velociraptors <b>are thought to be</b> very intelligent.</li>
  <li>Blue <b>is known to be</b> the cleverest raptor of the pack.</li>
</ul>
<h4>Quand la rumeur porte sur le passé : TO HAVE + participe</h4>
<ul>
  <li>Dinosaurs <b>are believed to have lived</b> for more than 160 million years.</li>
  <li>The T. rex <b>is said to have escaped</b> during the storm.</li>
</ul>
<p>Verbes utilisables : <i>say, think, believe, know, report, expect, consider, suppose</i>.</p>
<div class="warn">⚠️ <b>Calque du français</b> : ❌ <i>One says that the park is dangerous.</i> / ❌ <i>It is said the park to be dangerous.</i> → ✅ <i>It is said that the park is dangerous.</i> ✅ <i>The park is said to be dangerous.</i></div>
<div class="try"><h4>✏️ À toi : réécris avec la structure 2 (sujet + is said to…)</h4>
<ol><li>It is said that the Indominus is very dangerous.</li><li>It is believed that the raptors communicate with each other.</li><li>It is thought that Hammond spared no expense.</li><li>It is said that the T. rex escaped last night.</li></ol>
<details><summary>Voir la correction</summary><ol><li>The Indominus is said to be very dangerous.</li><li>The raptors are believed to communicate with each other.</li><li>Hammond is thought to have spared no expense.</li><li>The T. rex is said to have escaped last night.</li></ol></details></div>`,
  },
  {
    title: "9. Have something done : faire faire quelque chose",
    html: `
<p>John Hammond est milliardaire : il ne construit pas son parc lui-même, il le <b>fait construire</b>. En anglais, on utilise la structure <b>causative</b> :</p>
<blockquote><b>HAVE + OBJET + PARTICIPE PASSÉ</b></blockquote>
<ul>
  <li>Hammond <b>had the park built</b> on Isla Nublar. (a fait construire le parc)</li>
  <li>He <b>had the fences electrified</b>. (a fait électrifier les clôtures)</li>
  <li>Claire <b>is having a new attraction designed</b>. (est en train de faire concevoir)</li>
  <li>We <b>will have the gates repaired</b> tomorrow. (nous ferons réparer)</li>
</ul>
<p>Comme d'habitude, on conjugue <b>have</b> (avec <i>do/does/did</i> pour la négation et la question) :</p>
<ul>
  <li>Hammond <b>didn't have</b> the security system <b>checked</b>.</li>
  <li><b>Did</b> he <b>have</b> the computers <b>installed</b> by Nedry?</li>
</ul>
<h4>Variante familière : get something done</h4>
<p><i>I need to <b>get my hair cut</b></i> = je dois me faire couper les cheveux. <i>Owen <b>got his bike repaired</b>.</i></p>
<h4>Ça peut aussi être subi !</h4>
<p>La même structure sert pour un <b>événement désagréable</b> qu'on subit : <i>The tourists <b>had their jeep destroyed</b> by the T. rex.</i> (leur jeep a été détruite)</p>
<div class="warn">⚠️ <b>L'ordre des mots est crucial</b> : ❌ <i>Hammond had built the park</i> = Hammond avait construit le parc (lui-même, au past perfect !). ✅ <i>Hammond had <b>the park</b> built</i> = il l'a fait construire. Et ❌ <i>He made build the park</i> (calque de « faire construire ») n'existe pas.</div>
<div class="try"><h4>✏️ À toi : traduis avec have something done</h4>
<ol><li>Hammond a fait cloner des dinosaures.</li><li>Claire fait nettoyer les enclos tous les jours.</li><li>Nous ferons réparer la clôture demain.</li><li>Owen s'est fait couper les cheveux.</li></ol>
<details><summary>Voir la correction</summary><ol><li>Hammond had dinosaurs cloned.</li><li>Claire has the paddocks cleaned every day.</li><li>We will have the fence repaired tomorrow.</li><li>Owen had (got) his hair cut.</li></ol></details></div>`,
  },
  {
    title: "10. Pièges et nuances : quand (ne pas) utiliser le passif",
    html: `
<h4>Piège 1 : les verbes à double complément</h4>
<p>Avec <i>give, send, offer, show, tell, teach</i>, il y a deux compléments : on peut faire deux passifs, mais l'anglais préfère <b>la personne en sujet</b> — impossible en français !</p>
<ul>
  <li>Active : InGen gave <b>the scientists</b> <b>a tour</b>.</li>
  <li>✅ <b>The scientists were given</b> a tour. (le plus naturel)</li>
  <li>✅ A tour was given to the scientists.</li>
</ul>
<div class="warn">⚠️ « On m'a donné un badge » : ❌ <i>It was given to me a badge.</i> → ✅ <i>I was given a badge.</i> / « On nous a dit de rester dans la voiture » → ✅ <i>We were told to stay in the car.</i></div>
<h4>Piège 2 : les verbes prépositionnels</h4>
<p>La préposition <b>reste collée au verbe</b> : <i>They looked after the baby triceratops</i> → <i>The baby triceratops <b>was looked after</b>.</i> / <i>Nobody laughed at Malcolm's theory</i> → <i>Malcolm's theory <b>wasn't laughed at</b>.</i></p>
<h4>Piège 3 : born</h4>
<p>« Naître » est toujours passif en anglais : <i>I <b>was born</b> in 2009.</i> ❌ <i>I am born in 2009.</i> Et pour les bébés dinosaures : <i>The raptor <b>was born</b> in the lab</i> (ou mieux, <i>hatched</i>).</p>
<h4>Piège 4 : le participe passé vs le prétérit</h4>
<p>❌ <i>The goat was ate.</i> ❌ <i>The car was broke.</i> → ✅ <i>was <b>eaten</b></i>, <i>was <b>broken</b></i>. C'est toujours la <b>3e colonne</b> !</p>
<h4>Nuance : passif ou actif, que choisir ?</h4>
<ul>
  <li>On utilise le <b>passif</b> pour garder le même sujet dans le récit, ou quand l'agent est inconnu ou évident (textes scientifiques, journaux, règlements).</li>
  <li>On garde l'<b>actif</b> quand l'agent est important et qu'on raconte de façon vivante : <i>The T. rex smashed the glass roof!</i> est plus percutant que <i>The glass roof was smashed by the T. rex.</i></li>
</ul>
<div class="try"><h4>✏️ À toi : corrige les erreurs</h4>
<ol><li>It was told to us to stay in the jeep.</li><li>The baby dinosaurs were took care of by Ellie.</li><li>The fence was broke by the raptors.</li><li>The accident was happened at night.</li><li>Grant is born in Montana.</li></ol>
<details><summary>Voir la correction</summary><ol><li>We were told to stay in the jeep.</li><li>The baby dinosaurs were taken care of by Ellie.</li><li>The fence was broken by the raptors.</li><li>The accident happened at night. (happen n'a pas de passif)</li><li>Grant was born in Montana.</li></ol></details></div>`,
  },
  {
    title: "11. Le vocabulaire du paléontologue",
    html: `
<h4>🧬 Science et laboratoire</h4>
<table class="irr">
<tr><th>Anglais</th><th>Français</th><th>Anglais</th><th>Français</th></tr>
<tr><td>DNA</td><td>ADN</td><td>a gene / genetics</td><td>un gène / la génétique</td></tr>
<tr><td>to clone</td><td>cloner</td><td>an embryo (pl. embryos)</td><td>un embryon</td></tr>
<tr><td>amber</td><td>l'ambre</td><td>a mosquito</td><td>un moustique</td></tr>
<tr><td>a hybrid</td><td>un hybride</td><td>to breed</td><td>se reproduire, élever</td></tr>
<tr><td>to hatch</td><td>éclore</td><td>an egg / a nest</td><td>un œuf / un nid</td></tr>
<tr><td>a fossil / a bone</td><td>un fossile / un os</td><td>to dig (dug, dug)</td><td>creuser, fouiller</td></tr>
</table>
<h4>🦖 Les dinosaures</h4>
<table class="irr">
<tr><th>Anglais</th><th>Français</th><th>Anglais</th><th>Français</th></tr>
<tr><td>a predator</td><td>un prédateur</td><td>prey (indénombrable)</td><td>une proie, des proies</td></tr>
<tr><td>a carnivore / meat-eater</td><td>un carnivore</td><td>a herbivore / plant-eater</td><td>un herbivore</td></tr>
<tr><td>a claw</td><td>une griffe</td><td>a tooth (pl. teeth)</td><td>une dent</td></tr>
<tr><td>a tail</td><td>une queue</td><td>a pack / a herd</td><td>une meute / un troupeau</td></tr>
<tr><td>to roar</td><td>rugir</td><td>to hunt</td><td>chasser</td></tr>
<tr><td>extinct</td><td>disparu (espèce)</td><td>an extinction</td><td>une extinction</td></tr>
</table>
<h4>🚨 Le parc et la survie</h4>
<table class="irr">
<tr><th>Anglais</th><th>Français</th><th>Anglais</th><th>Français</th></tr>
<tr><td>an enclosure / a paddock</td><td>un enclos</td><td>a fence</td><td>une clôture</td></tr>
<tr><td>a power failure</td><td>une panne de courant</td><td>a storm</td><td>une tempête</td></tr>
<tr><td>to escape</td><td>s'échapper</td><td>to rescue</td><td>secourir</td></tr>
<tr><td>to evacuate</td><td>évacuer</td><td>a ranger</td><td>un garde</td></tr>
<tr><td>to be in charge of</td><td>être responsable de</td><td>a theme park</td><td>un parc à thème</td></tr>
</table>
<div class="tip">💡 Beaucoup de ces verbes s'emploient naturellement au passif : <i>to be cloned, to be hatched, to be rescued, to be evacuated, to be hunted, to be trapped</i>. Apprends-les directement sous cette forme !</div>
<div class="try"><h4>✏️ À toi : complète avec un mot du vocabulaire au passif</h4>
<ol><li>The mosquito ___ in amber. (piégé)</li><li>The visitors ___ by helicopter. (évacués)</li><li>The goat ___ by the T. rex. (chassée)</li><li>The kids ___ by Grant. (secourus)</li></ol>
<details><summary>Voir la correction</summary><ol><li>was trapped</li><li>were evacuated</li><li>was hunted</li><li>were rescued</li></ol></details></div>`,
  },
  {
    title: "12. Lecture : How Jurassic Park Was Made",
    html: `
<div class="story">
<p><i>Jurassic Park</i> <b>was based on</b> a novel <b>written by</b> Michael Crichton and <b>published</b> in 1990. Even before the book came out, the film rights <b>were bought</b> by Universal, and the film <b>was directed by</b> Steven Spielberg. It <b>was released</b> in June 1993.</p>
<p>At first, the dinosaurs <b>were supposed to be animated</b> with "go-motion", a traditional stop-motion technique. But some young artists at Industrial Light &amp; Magic secretly made a test with computer graphics. When Spielberg saw a computer-generated T. rex walking in daylight, he was amazed, and the old technique <b>was abandoned</b>. Phil Tippett, the stop-motion expert, <b>was not fired</b>: he <b>was asked</b> to supervise the movements of the digital dinosaurs.</p>
<p>However, most of the dinosaurs you see on screen are not digital at all. Giant animatronic creatures <b>were built</b> by Stan Winston's studio. The full-size T. rex weighed about 9,000 pounds. During the famous rain scene, its foam latex skin absorbed water, and the robot started shaking. Between takes, it <b>had to be dried</b> with towels and heaters!</p>
<p>Most of the outdoor scenes <b>were filmed</b> on the island of Kauai, in Hawaii. In September 1992, on the last day of shooting there, the island <b>was hit</b> by Hurricane Iniki. The cast and crew <b>were kept safe</b> in their hotel, and some shots of the storm <b>were used</b> in the final film.</p>
<p>The roar of the T. rex <b>is said to have been created</b> by mixing the sounds of a baby elephant, a tiger and an alligator. The film <b>was seen</b> by millions of people and became the highest-grossing film in history at the time. In 2015, the saga <b>was brought back to life</b> with <i>Jurassic World</i>, and since then, new films <b>have been made</b> regularly. Life finds a way!</p>
</div>
<p class="small">Glossaire : <i>novel</i> = roman · <i>rights</i> = droits · <i>released</i> = sorti (film) · <i>to supervise</i> = superviser · <i>foam</i> = mousse · <i>take</i> = prise · <i>shooting</i> = tournage · <i>cast and crew</i> = acteurs et équipe · <i>highest-grossing</i> = qui a rapporté le plus</p>
<div class="try"><h4>📖 Compréhension</h4>
<ol><li>Who was the novel written by, and when was it published?</li><li>How were the dinosaurs supposed to be animated at first? Why was this technique abandoned?</li><li>What happened to the T. rex animatronic during the rain scene?</li><li>What event happened on Kauai in September 1992?</li><li>How is the T. rex roar said to have been created?</li><li>Relève dans le texte : un passif au prétérit avec agent, un passif avec modal, un present perfect passif et une structure « is said to ».</li></ol>
<details><summary>Voir la correction</summary><ol><li>It was written by Michael Crichton and published in 1990.</li><li>They were supposed to be animated with go-motion (stop-motion). It was abandoned because Spielberg was amazed by the computer-generated T. rex made by ILM.</li><li>Its skin absorbed water, so it started shaking; it had to be dried with towels and heaters.</li><li>The island was hit by Hurricane Iniki.</li><li>It is said to have been created by mixing the sounds of a baby elephant, a tiger and an alligator.</li><li>Ex. : <i>was directed by Steven Spielberg</i> / <i>had to be dried</i> / <i>have been made</i> / <i>is said to have been created</i>.</li></ol></details></div>`,
  },
  {
    title: "13. Récapitulatif & méthode pour la rédaction",
    html: `
<table class="irr">
<tr><th>Structure</th><th>Formule</th><th>Exemple</th></tr>
<tr><td>Passif simple</td><td>be (au bon temps) + participe passé</td><td>The park <b>was built</b>.</td></tr>
<tr><td>Avec agent</td><td>… + by + agent</td><td>… <b>by InGen</b>.</td></tr>
<tr><td>Be + -ing</td><td>be + being + participe</td><td>The fence <b>is being repaired</b>.</td></tr>
<tr><td>Perfect</td><td>have/has/had + been + participe</td><td>The eggs <b>have been stolen</b>.</td></tr>
<tr><td>Modal</td><td>modal + be + participe</td><td>Raptors <b>must be fed</b>.</td></tr>
<tr><td>Modal passé</td><td>modal + have been + participe</td><td>It <b>should have been stopped</b>.</td></tr>
<tr><td>Get passive</td><td>get + participe (do/did)</td><td>Gennaro <b>got eaten</b>.</td></tr>
<tr><td>Rumeur</td><td>it is said that… / X is said to…</td><td>The island <b>is said to be</b> cursed.</td></tr>
<tr><td>Causatif</td><td>have + objet + participe</td><td>Hammond <b>had the park built</b>.</td></tr>
</table>
<h4>Méthode pour écrire un article de presse ou un rapport (rédaction)</h4>
<ol>
<li><b>Un titre accrocheur</b> au style journal : <i>Dinosaurs Escape: Island Evacuated!</i> (les titres de presse omettent souvent <i>be</i>).</li>
<li><b>Le chapeau (lead)</b> : qui, quoi, où, quand, au passif : <i>Yesterday, several tourists were attacked on Isla Nublar, a small island off the coast of Costa Rica.</i></li>
<li><b>Le contexte</b> au past perfect passif : <i>The park had been built in secret by InGen, and the dinosaurs had been cloned from ancient DNA.</i></li>
<li><b>Les faits</b>, enchaînés avec des connecteurs : <i>First, the power was cut. Then, the fences were turned off. Finally, the survivors were rescued by helicopter.</i></li>
<li><b>Les rumeurs</b> : <i>It is said that… / The owner is believed to have…</i></li>
<li><b>La conclusion</b> avec des modaux passifs : <i>The park should never have been opened. The island must be closed.</i></li>
</ol>
<h4>Connecteurs utiles</h4>
<p><b>First</b> (d'abord) · <b>Then</b> (puis) · <b>Suddenly</b> (soudain) · <b>Meanwhile</b> (pendant ce temps) · <b>As a result</b> (en conséquence) · <b>However</b> (cependant) · <b>According to</b> (selon) · <b>Fortunately</b> (heureusement) · <b>In the end</b> (finalement).</p>
<div class="tip">💡 <b>Checklist avant d'envoyer ta rédaction :</b> ☐ au moins 8 verbes au passif ☐ <i>be</i> conjugué au bon temps ☐ participes passés irréguliers vérifiés (3e colonne !) ☐ pas de <i>by people / by someone</i> inutile ☐ pas de <i>did</i> avec le passif en <i>be</i> ☐ au moins un modal passif ☐ au moins un <i>it is said that</i> ou <i>is said to</i> ☐ au moins 3 connecteurs.</div>
<p>Félicitations, stagiaire : ta formation est terminée et ton badge <b>a été activé</b>. Passe à l'onglet <b>🃏 Vocabulaire</b>, puis aux <b>⚔️ Exercices</b>… mais reste dans le véhicule et garde les mains à l'intérieur. Welcome to Jurassic Park! 🦖</p>`,
  },
];
