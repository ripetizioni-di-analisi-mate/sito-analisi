---
titolo: "Liaisons et équilibre des structures planes"
sommario: "Isoler les solides et exploiter les conditions d’appui pour calculer les réactions des poutres et des portiques. Distinguer les structures instables, isostatiques et hyperstatiques."
---

## De la structure réelle au modèle plan

:::definizione{#corpo-rigido titolo="Solides indéformables et degrés de liberté"}
Pour calculer les réactions d’une structure isostatique, on peut représenter sa géométrie initiale par des solides indéformables. Un **solide indéformable** conserve la distance entre deux points quelconques. Dans le plan, les deux coordonnées d’un point $O$ et l’angle d’un segment matériel passant par $O$ décrivent sa configuration. Ces trois grandeurs sont les degrés de liberté du solide. Une liaison ajoute une condition qu’une configuration admissible doit satisfaire.

Un modèle planaire s’applique lorsque la géométrie et les charges étudiées peuvent être représentées dans le même plan. L’axe $x$ pointe à droite, l’axe $y$ vers le haut et l’axe $z$ hors de la page. Une force inclinée est représentée par ses composantes $F_x$ et $F_y$. Un couple est positif s’il a tendance à tourner le corps dans le sens antihoraire. Les distances sont mesurées en mètres, les forces en kilonewtons et les moments en kilonewtonmètres.
:::

:::definizione{#momento-forza-piana titolo="Moment d’une force par rapport à un point"}
Le **moment** d’une force sur le point $O$ mesure son effet de tournant sur ce point. Soit $P$ soit le point d’application, et que $(x_P,y_P)$ et $(x_O,y_O)$ soient les coordonnées des deux points. Le composant $z$ du produit vectoriel est
$$
M_O(F)=(x_P-x_O)F_y-(y_P-y_O)F_x.
$$
Une force descendante agissant à droite de $O$ a un moment négatif car elle tend à tourner le corps dans le sens horaire. Pour une force horizontale appliquée au-dessus ou au-dessous du point de référence, le bras de levier est égal à la différence de hauteur. La formule reste valable si $P$ se déplace le long de la droite d’action parce que le déplacement supplémentaire est parallèle à la force et ne contribue rien au produit vectoriel.

::struttura{nodi="O,0,0;P,4,2" tratteggi="0,0 4,0 4,2" forze="P,1.4,-0.7,F" quote="0 0,4 0,4 m;4 0,4 2,2 m,0.65" titolo="Coordonnées du point d’application par rapport à O"}
:::

:::esempio{titolo="Force appliquée au-dessus du point de référence"}
Une force avec les composantes $F_x=6\,\mathrm{kN}$ et $F_y=-3\,\mathrm{kN}$ agit à $P=(4,2)$, dont les coordonnées sont en mètres. La composante verticale contribue $4\cdot(-3)=-12\,\mathrm{kN\,m}$ au moment de l’origine. La composante horizontale contribue à $-2\cdot6=-12\,\mathrm{kN\,m}$. Le moment total est donc $-24\,\mathrm{kN\,m}$, dans le sens horaire. Si des moments sont pris sur $P$, les deux composants ont un bras zéro moment, et le moment disparaît.
:::

:::esempio{titolo="Transport d’une force et ajout d’un couple équivalent"}
Une force vers le bas de $10\,\mathrm{kN}$ agit $3\,\mathrm{m}$ à droite de $O$. Le système a un résultat à la baisse de $10\,\mathrm{kN}$ et un moment environ $O$ égal à $-30\,\mathrm{kN\,m}$. Si la force est appliquée à $O$, le résultat est inchangé, mais le moment de la force autour de $O$ disparaît. L’équivalence nécessite donc un couple supplémentaire de $30\,\mathrm{kN\,m}$ dans le sens horaire.

Ce transfert est utile lorsqu’une charge agit à travers un support de projection. La géométrie de la console détermine le bras de levier par rapport à l’axe de la poutre. Sur le diagramme du corps libre de la poutre, la force peut être placée sur l’axe avec le couple correspondant. La force transférée et le couple reproduisent ensemble la charge originale. Le résultat peut être vérifié sur n’importe quel point autre que $O$, puisque les deux systèmes ont à la fois le même résultat et le même moment environ $O$.
:::

:::esempio{titolo="Appareil d’appui à rouleaux d’un pont"}
Les rouleaux permettent un déplacement dans le sens du laminage. L’articulation permet une rotation relative. Un modèle planaire d’un appui à rouleaux idéal comprend une réaction normale au guide. La photographie montre la base physique de cette idéalisation.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/appoggio-rulli.webp" alt="Roulement en acier avec rouleaux parallèles sous une articulation" width="1280" height="960" loading="lazy" decoding="async"><figcaption>Appareil d’appui à rouleaux d’un pont. Photographie redimensionnée de <a href="https://commons.wikimedia.org/wiki/File:BridgeBearing.jpg">Douglas W. Jones</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a>.</figcaption></figure>
:::

## Appuis extérieurs et solides isolés

:::definizione{#vincoli-piani titolo="Appui à rouleaux, articulation et encastrement"}
Un **un appui idéal** exerce une réaction associée à le mouvement qu’il retient. Un rouleau sur un plan lisse empêche la translation normale à le plan. Sa réaction introduit donc un seul scalaire inconnu. Sur un plan horizontal, la réaction est verticale. Sur un plan incliné, ses composantes horizontaux et verticaux sont des projections de la même force, il n’y a donc qu’un seul inconnu.

Un appui d’articulation retient son point dans les deux sens, mais permet au corps de tourner autour d’elle. Pour une articulation à $A$, introduire les composants $H_A$ et $V_A$. Un encastrement restreint les coordonnées du point et l’orientation de la section transversale ci-jointe. Il fournit donc un couple de réaction $M_A$ en plus des deux éléments de force.
:::

:::esempio{titolo="De la structure sur appuis au solide isolé"}
La poutre de la figure a un appui d’articulation à gauche et un rouleau sur une surface horizontale à droite. Dans le **diagramme du corps libre**, les appuis sont remplacés par leurs réactions. Les éléments de force inconnus sont tracés le long des axes de coordonnées. Le signe obtenu dans le calcul indique si la direction réelle est conforme à la flèche.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2 0,0,-1.1,P" quote="A,2 0,2 m;2 0,B,4 m" titolo="Poutre sur appuis avec une charge ponctuelle"}

::struttura{nodi="A,0,0;B,6,0" aste="A-B" forze="2 0,0,-1.1,P" reazioni="A,0,1,V_A;A,0.9,0,H_A;B,0,1,V_B" titolo="Solide isolé avec trois réactions inconnues"}

Un diagramme de l’ensemble du système montre ses charges externes. Lorsqu’une partie est isolée, son diagramme inclut également les forces et les moments transmis par les autres parties à travers leurs connexions. Le choix du corps libre détermine donc quelles forces entrent dans les équations.
:::

:::osservazione{titolo="Normale à un appui à rouleaux incliné"}
Soit $\boldsymbol{n}=(n_x,n_y)$ soit l’unité choisie normale au plan coulissant. La réaction du rouleau à $B$ est $R_B\boldsymbol{n}$. Si $\boldsymbol{n}=\left(-\dfrac{3}{5},\dfrac{4}{5}\right)$, ses deux composants sont $-\dfrac{3}{5} R_B$ et $\dfrac{4}{5} R_B$. Le signe de $R_B$ détermine le sens le long de la normale. Remplacer les deux projections avant d’écrire les équations de sorte que le nombre d’inconnus corresponde au nombre de contraintes.
:::

## Équations d’équilibre et choix du point de calcul des moments<span id="equipations-déquilibre-et-choix-du-centre-du-moment"></span>

::::teorema{#equilibrio-piano titolo="Équations d’équilibre dans le plan"}
Un solide indéformable plan est en équilibre statique si le résultat des forces appliquées est zéro et le moment résultant autour d’un point $O$ est zéro. Le moment qui en résulte comprend les moments des forces et de tout couple appliqué directement. Les conditions sont les suivantes :
$$
\begin{cases}
\sum F_x=0,\\[4pt]
\sum F_y=0,\\[4pt]
\sum M_O=0.
\end{cases}
$$

:::dimostrazione
Exprimer un déplacement virtuel du solide indéformable en termes de deux translations indépendantes et d’une rotation indépendante infinitésimale. Si $\delta u_O$ et $\delta v_O$ sont des translations du point de référence et que $\delta\varphi$ est la rotation dans le sens antihoraire, le déplacement du point d’application d’une force est
$$
\delta x_P=\delta u_O-(y_P-y_O)\delta\varphi,\qquad
\delta y_P=\delta v_O+(x_P-x_O)\delta\varphi.
$$
Le travail effectué par la force est $F_x\delta x_P+F_y\delta y_P$. Inclure le travail effectué par les couples donne
$$
\delta L=\left(\sum F_x\right)\delta u_O+
\left(\sum F_y\right)\delta v_O+
\left(\sum M_O\right)\delta\varphi.
$$
Une fois les appuis remplacés par leurs réactions, le corps libre est en équilibre lorsque ce travail disparaît pour chaque mouvement virtuel du solide indéformable. Les trois variations sont indépendantes. Le travail est donc nul pour tout choix si et seulement si les trois coefficients sont nuls.
:::
::::

:::esempio{titolo="Force appliquée en dehors du milieu de la travée"}
La poutre de longueur $6\,\mathrm{m}$ du diagramme de corps libre transporte $P=18\,\mathrm{kN}$ à une distance $2\,\mathrm{m}$ de $A$. Prendre des moments sur $A$ donne les deux réactions de articulations de zéro moment bras. Cela laisse $6V_B-2\cdot18=0$, donc $V_B=6\,\mathrm{kN}$. L’équilibre vertical donne $V_A=18-6=12\,\mathrm{kN}$. La force appliquée est verticale et le rouleau se trouve sur un plan horizontal, donc $H_A=0$.

La force est plus proche de $A$ que de $B$. Son bras moment autour de $B$ est donc plus grand, donnant une réaction plus grande à $A$. Prendre des moments sur $B$ donne le solde $-6\cdot12+4\cdot18=0$, en kilonewton-mètres.
:::

:::osservazione{titolo="Forces, couples et changement du point de calcul des moments"}
Le moment d’un couple est indépendant du point de référence parce que les deux forces qui le forment n’ont aucun résultat. Pour un système avec $\boldsymbol R$ résultant, changer le point de référence de $O$ à $B$ donne
$$
M_B=M_O-(x_B-x_O)R_y+(y_B-y_O)R_x.
$$
Ainsi, si $\boldsymbol R=\boldsymbol 0$, les moments autour des deux points sont d’accord. Choisir un point approprié peut simplifier le calcul des réactions. Prendre des instants autour d’un second point vérifie également les bras et les signes de moment utilisés dans le calcul original.
:::

## Charges réparties et résultantes équivalentes

::::teorema{#risultante-carichi titolo="Résultante et point d’application"}
Soit $q(x)\geq0$ indique l’intensité d’une charge verticale descendante en kilonewtons par mètre. Sur l’intervalle de $a$ à $b$, supposons que $q$ est intégrable et que son résultat a une norme positive. En ce qui concerne l’origine, la charge est équivalente à une force vers le bas de norme $Q$ agissant à la coordonnée $x_Q$, où
$$
Q=\int_a^b q(x)\,\mathrm{d}x,\qquad
x_Q=\frac{\int_a^b xq(x)\,\mathrm{d}x}{Q}.
$$

:::dimostrazione
Considérer la force qui en résulte et le moment où elle est née. Un élément de longueur $\mathrm{d}x$ apporte une force verticale d’intensité $q(x)\,\mathrm{d}x$ et un moment $-xq(x)\,\mathrm{d}x$. Intégrer les sommes de ces contributions, donc le moment total est $-\int_a^b xq(x)\,\mathrm{d}x$. Une charge ponctuelle de norme $Q$ a un moment $-Qx_Q$. L’équation des moments donne la formule. La relation de changement de point de référence garantit également l’équivalence sur d’autres points.
:::
::::

:::esempio{titolo="Un rectangle et un triangle sur le même intervalle"}
L’intensité de charge augmente linéairement de $2\,\mathrm{kN/m}$ à $8\,\mathrm{kN/m}$ sur une longueur de $6\,\mathrm{m}$. Mesurer $x$ à partir du début de l’intervalle chargé. Le diagramme est la somme d’un rectangle de hauteur $2\,\mathrm{kN/m}$ et d’un triangle de hauteur $6\,\mathrm{kN/m}$. La première contribue $12\,\mathrm{kN}$ à $3\,\mathrm{m}$. La deuxième contribue $18\,\mathrm{kN}$ à $4\,\mathrm{m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" carichi="A,B,0.35,1.4,q" quote="A,B,6 m" titolo="Charge trapézoïdale croissante de 2 à 8 kN/m"}

Le résultat total est $30\,\mathrm{kN}$. Son moment sur l’origine doit égaler la somme des deux moments, donc
$$
x_Q=\frac{12\cdot3+18\cdot4}{30}\,\mathrm{m}
=\frac{18}{5}\,\mathrm{m}=3.6\,\mathrm{m}.
$$
Le point d’application se trouve à droite du point médian car la charge est plus intense à droite. Ce résultat peut être utilisé pour l’équilibre global. Pour trouver des forces et des moments internes dans une section, n’incluez que le chargement sur la partie isolée.
:::

:::osservazione{titolo="Direction de la charge croissante et bras moment d’une distribution triangulaire"}
Pour une charge passant de zéro à $q_{\max}$ sur une longueur $\ell$, mesurer $x$ à partir de l’extrémité de l’intensité zéro. Puis $q(x)=\dfrac{q_{\max}}{\ell}x$. Le résultat est $\dfrac{q_{\max}\ell}{2}$, alors que le moment statique de la charge est
$$
\int_0^\ell xq(x)\,\mathrm{d}x
=\frac{q_{\max}}{\ell}\int_0^\ell x^2\,\mathrm{d}x
=\frac{q_{\max}\ell^2}{3}.
$$
Diviser le moment par le résultat donne $x_Q=\dfrac{2\ell}{3}$. Si la charge diminue de $q_{\max}$ à zéro, la réflexion sur le point médian donne son diagramme. Le résultat est inchangé, et son point d’application devient $x_Q=\dfrac{\ell}{3}$.

Si la charge triangulaire commence par une coordonnée non nulle $a$, ajouter la distance mesurée depuis le début de la charge à $a$. Par exemple, une charge triangulaire augmentant sur $3\,\mathrm{m}$ et commençant à $x=2\,\mathrm{m}$ a son résultat à $x_Q=2+2=4\,\mathrm{m}$. Son bras moment sur l’origine est donc $4\,\mathrm{m}$. La distinction de la coordonnée absolue à partir de la distance mesurée à partir du début de la charge affecte directement la réaction obtenue à partir de l’équilibre du moment.
:::

## Classification des systèmes d’appui

:::definizione{#classificazione-vincoli titolo="Isostaticité, hyperstaticité et instabilité"}
Une structure est **à déterminer statiquement** si ses appuis empêchent tout mouvement de solide indéformable infinitésimal et l’équilibre détermine chaque réaction. C’est **hyperstatique** si les mouvements du solide indéformable sont évités mais l’équilibre laisse certaines réactions indéterminées. C’est **instable** s’il admet au moins un mouvement infinitésimal de solide indéformable compatible avec ses contraintes. Une structure instable peut aussi avoir des contraintes redondantes. La comparaison du nombre de restrictions et du degré de liberté ne donne donc qu’une indication initiale. Il faut également vérifier le sens des liaisons.
:::

::::teorema{#rango-vincoli titolo="Rang des équations de liaison"}
Pour un solide indéformable dans le plan, que $K$ soit la matrice qui cartographie trois mouvements de solide indéformable infinitésimaux à leurs composants restreints. S’il y a des contraintes scalaires $m$ et que le rang de $K$ est $r$, l’espace des mouvements compatibles a dimension $3-r$. L’espace des combinaisons de réactions auto-équilibres a la dimension $m-r$.

:::dimostrazione
Les mouvements compatibles satisfont $K\boldsymbol d=\boldsymbol 0$, où $\boldsymbol d$ contient les deux translations et la rotation. Par le théorème rang–nullity, la dimension de l’espace nul est le nombre de colonnes moins le rang. Le travail virtuel des réactions est le produit de leurs valeurs avec $K\boldsymbol d$. Les forces généralisées équivalentes sont ainsi obtenues de la transposition $K^{\mathsf T}$. Comme une matrice et sa transposition ont le même rang, l’espace nul de la transposition a la dimension $m-r$.
:::
::::

:::esempio{titolo="Trois appuis à rouleaux et une translation libre"}
Trois rouleaux sur surfaces horizontales sont situés aux coordonnées $0$, $2$ et $5\,\mathrm{m}$. Le déplacement vertical infinitésimal d’un point avec la coordonnée $x$ est $\delta v_O+x\delta\varphi$. Les trois liaisons exigent que cette valeur disparaisse à chaque appui. Les deux premières imposent $\delta v_O=0$ et $\delta\varphi=0$. La troisième répète une condition déjà remplie. La translation $\delta u_O$ reste libre, donc le rang est deux et la structure est instable.

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-C;C-B" vincoli="A,carrello;C,carrello;B,carrello" frecce="1,0.9,3,0.9,u" titolo="Translation horizontale compatible avec trois rouleaux"}

Si une articulation remplace le premier rouleau, le mouvement horizontal est retenu. Avec trois liaisons verticales, une réaction verticale reste redondante. Si le rouleau moyen est également enlevé, il reste trois liaisons indépendantes et la structure devient isostatique.
:::

:::esempio{titolo="Réactions concourantes et rotation libre"}
Trois rouleaux peuvent avoir des orientations différentes mais laisser la structure instable. Dans la figure, les normales des trois guides passent toutes par $O$. Pendant une rotation infinitésimale autour de $O$, la vitesse de chaque point d’appui est perpendiculaire au rayon qui l’associe à $O$. Comme ce rayon est parallèle à la normale du guide, chaque composant de vitesse normale disparaît. La rotation satisfait donc toutes les liaisons.

::struttura{nodi="A,-3,0;B,0,-2;C,2,2;O,0,0" aste="A-B;B-C" vincoli="A,carrello,180;B,carrello,270;C,carrello,45" tratteggi="-3,0 0,0;0,-2 0,0;2,2 0,0" titolo="Les droites d’action des trois réactions passent par O"}

Le diagramme du corps libre donne la même conclusion. Toutes les réactions ont un moment zéro sur $O$, donc elles ne peuvent pas équilibrer un couple appliqué avec un moment non nul. La vérification cinématique identifie le mouvement admissible, tandis que la vérification statique identifie une charge qui ne peut pas être équilibrée. Rotation d’un guide de sorte que sa normale ratée $O$ donne cette réaction un bras de levier non nul. Les deux autres guides retiennent deux éléments de mouvement indépendants, de sorte que le guide réorienté peut limiter la rotation restante.
:::

## Articulations et travées suspendues

:::definizione{#cerniera-interna titolo="Forces transmises par une articulation"}
Une **articulation intérieure** exige que les corps connectés aient le même déplacement à leur connexion et leur permet de tourner les uns par rapport aux autres. Il peut donc transmettre une force avec deux composantes. Une articulation idéale transmet un moment zéro entre les corps. Un couple ponctuel appliqué à un corps à la connexion est une charge externe dans les équations d’équilibre de ce corps. Le diagramme de corps libre d’un corps montre les éléments de force exercés par l’autre. Sur le second diagramme, les mêmes éléments apparaissent avec des signes opposés.

Une articulation interne relie deux parties de la structure, tandis qu’un appui d’articulation relie la structure à son environnement. La force transmise s’annule en équilibre global. Si les équations globales seules laissent une réaction indéterminée, l’isolant de chaque partie fournit une équation de moment sur l’articulation dans laquelle les deux composants transmis ont un bras de levier zéro.
:::

:::esempio{titolo="Réactions d’une poutre Gerber"}
Soit $AC$ soit un segment de longueur $3\,\mathrm{m}$ fixé à $A$. Le segment $CB$, de longueur $4\,\mathrm{m}$, est articulé à $C$ et repose à $B$ sur un rouleau sur une surface horizontale. Une force vers le bas de $20\,\mathrm{kN}$ agit à une distance de $1\,\mathrm{m}$ de $C$.

::struttura{nodi="A,0,0;C,3,0;B,7,0" aste="A-C;C-B" vincoli="A,incastro,180;B,carrello" cerniere="C" forze="4 0,0,-1.15,P" quote="A,C,3 m;C,4 0,1 m;4 0,B,3 m" titolo="Poutre Gerber avec une force sur la travée suspendue"}

Pour le segment $CB$, choisissez les forces verticales inconnues $Y_C$ et $V_B$, toutes deux positives vers le haut. Prendre des moments autour de $C$ donne $4V_B-20\cdot1=0$, donc $V_B=5\,\mathrm{kN}$. L’équilibre vertical donne $Y_C=15\,\mathrm{kN}$. Le segment $AC$ a donc une force vers le bas de $15\,\mathrm{kN}$. L’encastrement fournit une force vers le haut de $15\,\mathrm{kN}$ et un couple de $45\,\mathrm{kN\,m}$ dans le sens antihoraire. Comme la charge est verticale, les réactions horizontales sont nulles.

::struttura{nodi="C,0,0;B,4,0" aste="C-B" forze="1 0,0,-1.2,P" reazioni="C,0,0.9,Y_C;B,0,0.9,V_B" quote="C,1 0,1 m;1 0,B,3 m" titolo="Schéma de la travée suspendue CB isolée"}

Les forces de $C$ s’annulent en équilibre global. Prendre des moments sur $A$ donne $45+5\cdot7-20\cdot4=0$. Ce calcul contrôle le bras moment de la charge, le moment de fin fixe et la réaction à $B$ ensemble.
:::

:::osservazione{titolo="Liaisons entre deux solides"}
Deux solides indéformables planaires pris séparément ont six degrés de liberté. Dans la poutre Gerber montré, l’encastrement fournit trois liaisons, l’articulation interne deux et le rouleau un. Cela donne six contraintes, mais la détermination statique exige qu’elles soient indépendantes. Pour vérifier l’indépendance, il faut d’abord considérer le corps $AC$. L’encastrement empêche tous ses mouvements rigides du corps. L’articulation fixe donc le point $C$ du solide $CB$. Le corps $CB$ pourrait encore tourner autour de $C$. Puisque $B$ est une distance horizontale positive de $C$, cette rotation provoquerait un déplacement vertical à $B$. Le rouleau empêche ce déplacement, donc la rotation est zéro.

Si le rouleau à $B$ avait une normale horizontale, une rotation infinitésimale de $CB$ produirait encore une vitesse verticale à $B$, désormais compatible avec l’appui. Le nombre de restrictions serait le même, mais leur indépendance changerait, laissant un mécanisme possible. La position de l’articulation et la direction de la réaction doivent donc être considérées ensemble.
:::

## Réactions négatives et appuis unilatéraux

:::osservazione{#controllo-reazioni titolo="Interprétation et vérification des réactions d’appui"}
Pour vérifier les réactions, revenez au diagramme du corps libre et vérifiez séparément les unités, les composants et les moments. Une réaction négative agit en face de sa flèche supposée. Pour un appui bilatéral, cela est conforme au modèle. Pour un appui unilatéral, la réaction doit agir dans une direction que l’appui peut fournir. Son signe détermine donc si le contact supposé peut être maintenu.

Sur une poutre avec porte-à-faux, le bras de levier de la force peut dépasser celui de la réaction du dernier appui. L’équilibre peut alors nécessiter l’appui opposé pour tirer la poutre vers le bas. Ceci distingue un simple roulement d’un raccord capable de maintenir la structure en bas.
:::

:::esempio{titolo="Porte-à-faux et perte de contact"}
La poutre montrée a une articulation à $A$ et un rouleau à $B$. Les distances sont $AB=4\,\mathrm{m}$ et $BD=2\,\mathrm{m}$. À la fin de $D$, une force $P=10\,\mathrm{kN}$ agit vers le bas.

::struttura{nodi="A,0,0;B,4,0;D,6,0" aste="A-B;B-D" vincoli="A,cerniera;B,carrello" forze="D,0,-1.1,P" quote="A,B,4 m;B,D,2 m" titolo="Force à l’extrémité du porte-à-faux BD"}

Prendre des moments sur $A$ donne $4V_B-6\cdot10$, donc $V_B=15\,\mathrm{kN}$. L’équilibre vertical donne $V_A=-5\,\mathrm{kN}$. Prendre des moments autour de $B$ comme un chèque donne $(-4)(-5)+2(-10)=0$. L’articulation à $A$ doit donc exercer une force vers le bas. Une connexion bilatérale peut la fournir. Si $A$ était simplement supporté par contact depuis le bas, le signe calculé nécessiterait une force que l’appui ne pouvait pas exercer. Le problème devrait alors être reformulé avec une configuration de contact différente.
:::

## Forces horizontales sur les portiques

:::esempio{titolo="Bras de levier vertical d’une force horizontale"}
Le portique rigide du portique montré a la hauteur $3\,\mathrm{m}$ et la largeur $6\,\mathrm{m}$. Une force $P=12\,\mathrm{kN}$ agit à droite en hauteur $3\,\mathrm{m}$. Il y a une articulation à $A$ et un rouleau sur une surface horizontale à $B$. La force appliquée est horizontale, mais sa droite d’action se situe au-dessus des appuis. Il produit donc un moment dans le sens horaire autour de $A$.

::struttura{nodi="A,0,0;C,0,3;D,6,3;B,6,0" aste="A-C;C-D;D-B" vincoli="A,cerniera;B,carrello" forze="C,1.1,0,P" quote="A,C,3 m;C,D,6 m,-0.65" titolo="Force horizontale appliquée en haut du portique"}

Les équations d’équilibre du moment et de la force donnent
$$
\begin{cases}
6V_B-3\cdot12=0,\\[4pt]
V_A+V_B=0,\\[4pt]
H_A+12=0.
\end{cases}
$$
Il s’ensuit que $V_B=6\,\mathrm{kN}$, $V_A=-6\,\mathrm{kN}$ et $H_A=-12\,\mathrm{kN}$. Les deux réactions verticales ont des grandeurs égales et des directions opposées, formant le couple qui équilibre le moment de la force horizontale. Le composant $H_A$ équilibre la force appliquée dans la direction horizontale.

Une fois les réactions connues, couper le portique à une section de la poutre de croisement et isoler une partie du portique. Les réactions externes sur ce corps libre sont alors connues. Le passage de l’équilibre de la structure entière à celui d’une partie permet d’obtenir l’effort normal, l’effort tranchant et le moment fléchissant.
:::
