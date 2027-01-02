---
titolo: "Travail et énergie"
sommario: "Travail d’une force constante ou variable, puissance et théorème de l’énergie cinétique. Calcul de la vitesse par conservation de l’énergie mécanique et étude du mouvement et des équilibres à partir de la courbe d’énergie potentielle."
---

## Travail d’une force constante

Dans tout ce chapitre, on assimile le corps à un point matériel et on se place dans un référentiel galiléen.

:::richiamo{titolo="Produit scalaire"}
Pour deux vecteurs $\vec{a}$ et $\vec{b}$ formant un angle $\theta \in [0, \pi]$, on a $\vec{a} \cdot \vec{b} = a\,b\cos\theta = a_x b_x + a_y b_y + a_z b_z$. Voir le chapitre sur les vecteurs en algèbre linéaire et celui sur les grandeurs physiques et les vecteurs.
:::

:::definizione{#lavoro-forza-costante titolo="Travail d’une force constante"}
Considérons un point matériel qui subit un déplacement rectiligne $\vec{s}$ sous l’action d’une force constante $\vec{F}$. Le **travail** de cette force est le scalaire
$$
L = \vec{F} \cdot \vec{s} = F\, s \cos\theta ,
$$
où $\theta$ est l’angle entre $\vec{F}$ et $\vec{s}$. Dans le Système international, le travail s’exprime en **joules**, avec $1\,\mathrm{J} = 1\,\mathrm{N \cdot m}$. En coordonnées cartésiennes, $L = F_x\,\Delta x + F_y\,\Delta y + F_z\,\Delta z$, où $\Delta x$, $\Delta y$ et $\Delta z$ sont les composantes du déplacement.

Le travail dépend uniquement de la composante $F\cos\theta$ de la force parallèle au déplacement, car la composante perpendiculaire a un produit scalaire zéro avec $\vec{s}$. Par exemple, un chariot tiré pour $10\,\mathrm{m}$ sur un plan horizontal avec une force de $50\,\mathrm{N}$ inclinée à $30^\circ$ a le travail $L = 50 \cdot 10 \cdot \cos 30^\circ\,\mathrm{J} \approx 433\,\mathrm{J}$ fait sur lui par la force.

::grafico{assi=0 vettori="0,0,6,0,s;0,0,3.46,2,F" segmenti="3.46,0,3.46,2" etichette="0.75,0.18,θ;1.7,-0.4,F cos θ" xmin=-0.6 xmax=6.6 ymin=-0.9 ymax=2.6 uguale=1 titolo="Une force constante $\vec{F}$ inclinée à $\theta$ jusqu’au déplacement $\vec{s}$ fait le travail $F s \cos\theta$, qui dépend uniquement de la projection de $\vec{F}$ dans la direction de $\vec{s}$"}

:::

:::osservazione{#segno-del-lavoro titolo="Signe du travail"}
Le signe de l’œuvre est le signe de $\cos\theta$.

- Si $0 \leq \theta < \dfrac{\pi}{2}$, le travail est positif et la force est appelée **conduite** ; par exemple, le poids fait un travail positif sur un corps se déplaçant vers le bas.
- Si $\theta = \dfrac{\pi}{2}$, le travail est nul ; la force normale d’un plan sur lequel le corps glisse et la force centripète en mouvement circulaire uniforme sont perpendiculaires au déplacement et ne fonctionnent *pas*.
- Si $\dfrac{\pi}{2} < \theta \leq \pi$, le travail est négatif et la force est appelée **Résistant** ; la frottement cinétique, opposée au déplacement, a $\theta = \pi$ et fait le travail $L = -f\,s$.

Par conséquent, une force peut agir sur un corps en mouvement sans faire de travail, lorsqu’elle est perpendiculaire au déplacement.
:::

:::teorema{#lavoro-della-risultante titolo="Travail de la résultante des forces"}
Si la constante $\vec{F}_1, \dots, \vec{F}_n$ agit sur la particule ponctuelle, avec la force nette $\vec{R} = \vec{F}_1 + \dots + \vec{F}_n$, le travail total pendant le déplacement $\vec{s}$ est
$$
L_{\text{tot}} = L_1 + \dots + L_n = \vec{R} \cdot \vec{s} .
$$
L’égalité découle de la propriété distributive du produit scalaire sur l’addition. Par conséquent, le travail total peut être calculé de deux façons équivalentes, en ajoutant le travail effectué par les forces individuelles ou en calculant le travail de la force nette ; la première est plus pratique lorsque la contribution de chaque force est également nécessaire. Le travail total est la quantité qui apparaît dans le théorème travail-énergie.
:::

## Travail d’une force variable

:::richiamo{titolo="Intégrale définie"}
Pour une fonction $f$ continue sur $[a, b]$, l’intégrale $\displaystyle\int_a^b f(x)\,dx$ est la limite des sommes $\sum_i f(x_i)\,\Delta x_i$ puisque la largeur maximale des sous-intervalles tend vers zéro, et elle mesure la zone signée entre le graphique de $f$ et l’axe $x$. Voir le sujet sur les intégrales dans l’analyse mathématique 1.
:::

:::definizione{#lavoro-forza-variabile titolo="Travail d’une force variable"}
Considérer une particule pointée se déplaçant le long de l’axe $x$ de $x_A$ à $x_B$, sous réserve d’une force dont la composante $F_x(x)$ dépend de la position. L’intervalle est divisé en morceaux de largeur $\Delta x_i$ si petit que sur chacun d’eux la force peut être considérée comme constante ; le travail sur la pièce $i$-ème est d’environ $F_x(x_i)\,\Delta x_i$, et la somme de ces contributions tend à l’intégrale lorsque les morceaux se rétrécissent. Nous avons donc fixé
$$
L = \int_{x_A}^{x_B} F_x(x)\, dx .
$$
Le travail est la **zone signée** sous le graphique de $F_x$ en fonction de $x$, et pour une force constante la définition donne $L = F_x\,(x_B - x_A)$. Par exemple, avec $F_x(x) = 4 + 2x$, où $x$ est en mètres et $F_x$ en newtons, le travail entre $x = 0$ et $x = 3\,\mathrm{m}$ est $\left[ 4x + x^2 \right]_0^3 = 21\,\mathrm{J}$.

::grafico{f="4+2*x" area="4+2*x;0;0;3" segmenti="3,0,3,10" xmin=-0.6 xmax=4.2 ymin=-1 ymax=12 nomi="x,F" titolo="Le travail de $F_x(x) = 4 + 2x$ entre $x = 0$ et $x = 3$ est la zone du trapèze ombragé, $21\,\mathrm{J}$"}

:::

:::osservazione{#lavoro-lungo-una-curva titolo="Travail le long d’une trajectoire courbe"}
Si la particule se déplace le long d’un chemin courbé $\gamma$ de $A$ à $B$ et que la force dépend de la position, le travail est
$$
L = \int_\gamma \vec{F} \cdot d\vec{r} ,
$$
où $d\vec{r}$ est le déplacement infiniment simal le long du chemin. La définition reprend le raisonnement précédent, ajoutant les contributions $\vec{F} \cdot \Delta\vec{r}$ des petits morceaux dans lesquels la courbe est divisée. C’est une intégrale de ligne, pour laquelle voir le sujet sur les courbes et intégrales de ligne dans l’analyse mathématique 2. Dans les problèmes de la mécanique des particules, le chemin est souvent droit ou la force est conservatrice, et le calcul se réduit à une intégrale dans une variable ou à une différence d’énergies potentielles.
:::

::::teorema{#lavoro-forza-elastica titolo="Travail de la force de rappel élastique"}
Considérer un ressort idéal avec la raideur du ressort $k$, avec une extrémité fixée et l’autre attachée à un corps se déplaçant le long de l’axe $x$, avec l’origine à la position non tendue ; par la loi de Hooke la force élastique est $F_x = -kx$. Lorsque la déformation va de $x_A$ à $x_B$, la force élastique fait le travail
$$
L = \frac{1}{2} k x_A^2 - \frac{1}{2} k x_B^2 .
$$
Le travail est négatif lorsque la déformation augmente en valeur absolue, parce que la force s’oppose au déplacement, et positif lorsque le ressort revient vers sa longueur de repos. Pour un ressort avec $k = 200\,\mathrm{N/m}$ qui retourne à sa longueur de repos d’une extension de $0{,}10\,\mathrm{m}$ nous avons $L = \dfrac{1}{2} \cdot 200 \cdot 0{,}10^2\,\mathrm{J} = 1{,}0\,\mathrm{J}$.

::grafico{f="-2*x" area="0;-2*x;0;2" segmenti="2,0,2,-4" xmin=-2.6 xmax=2.8 ymin=-5 ymax=5 nomi="x,F" etichette="0.9,-0.9,aire" titolo="La force élastique $F_x = -kx$ : lorsque le ressort s’étend de $0$ à $x$, le travail est la zone signée du triangle, $-\dfrac{1}{2} k x^2$"}

:::dimostrazione
Par la définition du travail d’une force variable,
$$
L = \int_{x_A}^{x_B} (-kx)\,dx = \left[ -\frac{1}{2} k x^2 \right]_{x_A}^{x_B} = \frac{1}{2} k x_A^2 - \frac{1}{2} k x_B^2 .
$$
Le résultat dépend uniquement des déformations initiales et finales.
:::
::::

## Puissance

:::definizione{#potenza titolo="Puissance"}
Si une force effectue le travail $L$ dans l’intervalle de temps $\Delta t$, la **Puissance moyenne** est $P_m = \dfrac{L}{\Delta t}$ ; la **puissance instantanée** est la dérivée du travail par rapport au temps,
$$
P = \frac{dL}{dt} .
$$
L’unité est le watt, $1\,\mathrm{W} = 1\,\mathrm{J/s}$. La puissance mesure la vitesse à laquelle une force fonctionne ; deux moteurs qui portent la même charge à la même hauteur font le même travail, et le plus puissant prend moins de temps. Il ressort de la définition que la multiplication de la puissance par le temps donne de l’énergie, et pour cette raison l’énergie électrique est également mesurée en kilowatt-heures, $1\,\mathrm{kWh} = 1000\,\mathrm{W} \cdot 3600\,\mathrm{s} = 3{,}6 \cdot 10^6\,\mathrm{J}$.
:::

:::teorema{#potenza-e-velocita titolo="Puissance et vitesse"}
Si une force $\vec{F}$ agit sur une particule ponctuelle à vitesse $\vec{v}$, la puissance instantanée de la force est
$$
P = \vec{F} \cdot \vec{v} = F\,v\cos\theta .
$$
En effet, dans l’intervalle $dt$, le déplacement est $d\vec{r} = \vec{v}\,dt$, de sorte que le travail est $dL = \vec{F} \cdot \vec{v}\,dt$, et la division par $dt$ donne la formule. Pour un véhicule se déplaçant à vitesse constante, la force motrice équilibre les forces résistives, de sorte que la puissance requise du moteur est le produit de la force résistive et de la vitesse. Une voiture voyageant à $25\,\mathrm{m/s}$ contre une force de résistance de $600\,\mathrm{N}$ nécessite $P = 600 \cdot 25\,\mathrm{W} = 15\,\mathrm{kW}$.
:::

:::definizione{#rendimento titolo="Rendement d’un moteur"}
Un moteur prend la puissance $P_{\text{cul}}$ (électrique ou chimique) et ne délivre qu’une partie $P_{\text{u}}$ de celui-ci comme travail utile, parce que le reste est perdu à la friction et à la chaleur. Le **rendement** est le rapport
$$
\eta = \frac{P_{\text{u}}}{P_{\text{cul}}} , \qquad 0 < \eta < 1 .
$$
Un moteur avec $\eta = 0{,}80$ qui doit livrer $4{,}0\,\mathrm{kW}$ prend $\dfrac{4{,}0}{0{,}80}\,\mathrm{kW} = 5{,}0\,\mathrm{kW}$. L’efficacité des moteurs à chaleur a la même forme ; voir le sujet sur la deuxième loi de la thermodynamique.
:::

## Énergie cinétique et théorème de l’énergie cinétique

:::definizione{#energia-cinetica titolo="Énergie cinétique"}
L’**énergie cinétique** d’une particule ponctuelle de masse $m$ avec vitesse $\vec{v}$ est
$$
K = \frac{1}{2} m v^2 .
$$
C’est un scalaire positif ou zéro, qui dépend de la norme de la vitesse et non de sa direction, et il est mesuré en joules, puisque $1\,\mathrm{kg \cdot m^2/s^2} = 1\,\mathrm{N \cdot m}$. L’énergie cinétique est proportionnelle au carré de la vitesse, donc doubler la vitesse quadruple. Une voiture de $1000\,\mathrm{kg}$ à $20\,\mathrm{m/s}$ a $K = \dfrac{1}{2} \cdot 1000 \cdot 20^2\,\mathrm{J} = 2{,}0 \cdot 10^5\,\mathrm{J}$.
:::

::::teorema{#teorema-energia-cinetica titolo="Théorème de l’énergie cinétique"}
Considérer une particule de masse $m$ qui passe de $A$ à $B$ dans un référentiel inertiel. Le travail total $L_{\text{tot}}$ effectué par toutes les forces agissant sur elle est égal au changement de son énergie cinétique :
$$
L_{\text{tot}} = K_B - K_A = \frac{1}{2} m v_B^2 - \frac{1}{2} m v_A^2 .
$$
Le théorème relie les forces à la vitesse sans passer par l’accélération et le temps, et il est utilisé lorsque les données et les inconnus sont des vitesses et des déplacements. Le travail total positif augmente la vitesse, le travail total négatif diminue. Le théorème se maintient également avec des forces variables et des chemins incurvés, où la seconde loi de Newton conduirait à une équation différentielle.

:::dimostrazione
Soit $\vec{R}$ la résultante des forces. Dans l’intervalle de temps $dt$, la particule subit le déplacement $d\vec{r} = \vec{v}\,dt$ et par **Deuxième loi de Newton** $\vec{R} = m\,\dfrac{d\vec{v}}{dt}$. Donc
$$
\vec{R} \cdot d\vec{r} = m\,\frac{d\vec{v}}{dt} \cdot \vec{v}\,dt .
$$
Comme $v^2 = \vec{v} \cdot \vec{v}$, la règle pour différencier un produit scalaire donne $\dfrac{d}{dt}\left( v^2 \right) = 2\,\vec{v} \cdot \dfrac{d\vec{v}}{dt}$, donc
$$
m\,\frac{d\vec{v}}{dt} \cdot \vec{v} = \frac{d}{dt}\left( \frac{1}{2} m v^2 \right) .
$$
Intégration entre l’instant $t_A$ auquel la particule est à $A$ et l’instant $t_B$ auquel elle est à $B$ nous obtenons
$$
L_{\text{tot}} = \int_{t_A}^{t_B} \frac{d}{dt}\left( \frac{1}{2} m v^2 \right) dt = \frac{1}{2} m v_B^2 - \frac{1}{2} m v_A^2 ,
$$
où la dernière égalité découle de la formule Newton–Leibniz.
:::
::::

:::richiamo{titolo="Deuxième loi de Newton"}
Dans un référentiel inertiel, la force nette $\vec{R}$ agissant sur une particule ponctuelle de masse $m$ satisfait $\vec{R} = m\vec{a} = m\,\dfrac{d\vec{v}}{dt}$. Voir le sujet sur les lois et les forces de Newton.
:::

:::esempio{titolo="Distance de freinage"}
Une voiture circulant à la vitesse $v_0$ sur un frein horizontal avec roues verrouillées, et le coefficient de frottement cinétique entre les pneus et l’asphalte est $\mu_d$. Les forces agissant sur la voiture sont le poids, la force normale $N = mg$ et la friction $f = \mu_d\,m g$, en face du déplacement. Le poids et la force normale sont perpendiculaires au déplacement, de sorte que le travail total sur la distance de freinage $d$ est celui de frottement, $-\mu_d\,m g\,d$. Le **théorème de l’énergie cinétique**, avec une vitesse finale zéro, donne
$$
-\mu_d\, m g\, d = 0 - \frac{1}{2} m v_0^2
\quad\Longrightarrow\quad
d = \frac{v_0^2}{2 \mu_d\, g} .
$$
La masse s’annule, et la distance de freinage est proportionnelle au carré de la vitesse initiale. Avec $v_0 = 20\,\mathrm{m/s}$ et $\mu_d = 0{,}50$, nous obtenons $d = \dfrac{400}{2 \cdot 0{,}50 \cdot 9{,}81}\,\mathrm{m} \approx 41\,\mathrm{m}$.
:::

## Forces conservatives

:::definizione{#forza-conservativa titolo="Force conservative"}
Une force qui dépend uniquement de la position est appelée **conservateur** si le travail qu’elle effectue lorsque la particule de point se déplace de $A$ à $B$ dépend uniquement des positions $A$ et $B$, et non du chemin suivi. De même, une force est conservatrice si son travail sur *chaque* voie fermée est nul.

Les deux formulations sont équivalentes car un chemin fermé passant par $A$ et $B$ se divise en un chemin $\gamma_1$ allant de $A$ à $B$ et un chemin allant de $B$ à $A$ ; en dénotant par $\gamma_2$ ce dernier chemin passant de $A$ à $B$, chaque déplacement change de signe et le travail avec lui, de sorte que le travail le long du chemin fermé est $L_{\gamma_1} - L_{\gamma_2}$. Cette différence est nulle si et seulement si le travail effectué le long des deux chemins de $A$ à $B$ est le même. Le poids et la force élastique sont prudents ; la frottement cinétique ne l’est pas.
:::

::::teorema{#lavoro-del-peso titolo="Travail du poids"}
Considérer une particule ponctuelle de la masse $m$ près de la surface de la Terre, où le poids $\vec{P} = -mg\,\hat{\jmath}$ est constant, avec l’axe $y$ vertical et pointant vers le haut. Le long du trajet *n’importe lequel* d’une position à la hauteur $y_A$ à une position à la hauteur $y_B$ le poids fait le travail
$$
L_P = -mg\,(y_B - y_A) = mg\,(y_A - y_B) .
$$
Le travail est positif lorsque le corps descend et négatif quand il monte, et il dépend seulement de la différence de taille ; donc le poids est une **force conservative**. Une caisse $20\,\mathrm{kg}$ portée du sol sur une étagère $1{,}5\,\mathrm{m}$ haute, par une échelle ou le long d’une rampe, a le travail $-20 \cdot 9{,}81 \cdot 1{,}5\,\mathrm{J} \approx -294\,\mathrm{J}$ fait sur elle par son poids.

::grafico{assi=0 curve="4*t,3-2*t,0,1;4*t,3-2*t+1.4*sin(pi*t),0,1" segmenti="0,3,4,3;4,3,4,1" punti="0,3,pieno,A;4,1,pieno,B" etichette="4.15,2.1,Δy;1.4,1.75,γ₁;1.6,3.85,γ₂" xmin=-0.6 xmax=5.2 ymin=0.4 ymax=4.5 uguale=1 titolo="Le long des chemins $\gamma_1$ et $\gamma_2$ de $A$ à $B$, le poids fait le même travail $-mg\,\Delta y$, avec $\Delta y = y_B - y_A$"}

:::dimostrazione
Le déplacement infinisimal le long du chemin est $d\vec{r} = dx\,\hat{\imath} + dy\,\hat{\jmath} + dz\,\hat{k}$, donc $\vec{P} \cdot d\vec{r} = -mg\,dy$. Seuls les déplacements verticaux entrent dans le produit scalaire, ajoutant ainsi les contributions le long du chemin que nous obtenons
$$
L_P = \int_\gamma \vec{P} \cdot d\vec{r} = \int_{y_A}^{y_B} (-mg)\,dy = -mg\,(y_B - y_A) .
$$
:::
::::

:::osservazione{#forza-elastica-conservativa titolo="La force de rappel élastique est conservative"}
Par le théorème sur le travail de la force élastique, le travail $\dfrac{1}{2} k x_A^2 - \dfrac{1}{2} k x_B^2$ dépend uniquement des déformations initiales et finales, de sorte que la force élastique est conservatrice. En particulier, si le ressort revient à sa déformation de départ, le travail total est nul même si, entre temps, le ressort s’est étiré et raccourci plusieurs fois. La force de la gravitation universelle est également conservatrice ; voir le sujet sur la gravitation.
:::

:::attenzione{#attrito-non-conservativo}
La frottement cinétique n’est *pas* une force conservatrice. Une caisse de masse $m = 2{,}0\,\mathrm{kg}$ est traînée sur un plancher horizontal, avec $\mu_d = 0{,}30$, pour $d = 5{,}0\,\mathrm{m}$ dans une direction, puis pour $5{,}0\,\mathrm{m}$ dans la direction opposée, retour au point de départ. La friction a une norme $\mu_d\,mg$ et est toujours opposée au déplacement, donc elle fait un travail négatif sur les deux jambes :
$$
L_{\text{Attaché}} = -2\,\mu_d\, m g\, d = -2 \cdot 0{,}30 \cdot 2{,}0 \cdot 9{,}81 \cdot 5{,}0\,\mathrm{J} \approx -59\,\mathrm{J} .
$$
Le chemin est fermé et le travail est différent de zéro. De plus, le travail de friction est proportionnel à la longueur du chemin, donc il dépend du chemin suivi.
:::

## Énergie potentielle

:::definizione{#energia-potenziale titolo="Énergie potentielle"}
Soit $\vec{F}$ soit une force conservatrice et que $O$ soit une position de référence arbitrairement choisie. L’**énergie potentielle** associé à $\vec{F}$ à la position $A$ est
$$
U(A) = L_{A \to O} ,
$$
c’est-à-dire le travail que la force effectue lorsque la particule passe de $A$ à la position de référence. Cette définition est sans ambiguïté car le travail d’une force conservatrice ne dépend pas de la voie à suivre. Nous allons de $A$ à $B$ à $O$ nous avons $L_{A \to B} = L_{A \to O} + L_{O \to B} = U(A) - U(B)$, donc pour chaque paire de positions
$$
L_{A \to B} = U(A) - U(B) = -\Delta U .
$$
Changer la position de référence ajoute une constante à $U$, ce qui n’affecte pas les différences ; pour cette raison, seul **changements** dans l’énergie potentielle a une signification physique.
:::

:::teorema{#energia-potenziale-gravitazionale titolo="Énergie potentielle de pesanteur"}
Près de la surface de la Terre, avec l’axe $y$ vertical et pointant vers le haut et la référence à la hauteur $y = 0$, l’énergie potentielle associée au poids d’un corps de masse $m$ est
$$
U = m g y .
$$
La formule s’inspire du travail du poids, puisque de la taille $y$ à la taille de référence le poids fait le travail $mg\,(y - 0) = mgy$. La hauteur zéro est choisie lorsque cela est pratique, par exemple au niveau du sol ou au point le plus bas du sentier, et $y$ est négatif au-dessous de ce niveau. La formule tient aussi longtemps que le poids peut être considéré comme constant, c’est-à-dire pour les différences de taille petites par rapport au rayon de la Terre ; pour les plus grandes distances voir le sujet sur la gravitation.
:::

:::teorema{#energia-potenziale-elastica titolo="Énergie potentielle élastique"}
Pour un ressort idéal de la constante $k$, avec la position de référence à la longueur du repos, l’énergie de potentiel élastique lorsque la déformation est $x$ est
$$
U = \frac{1}{2} k x^2 .
$$
La formule est issue du travail de la force élastique avec $x_A = x$ et $x_B = 0$. L’énergie de potentiel élastique est positive tant pour un ressort tendu que pour un ressort comprimé et pousse avec le carré de la déformation ; un ressort avec $k = 800\,\mathrm{N/m}$ comprimé par $0{,}10\,\mathrm{m}$ a $U = \dfrac{1}{2} \cdot 800 \cdot 0{,}10^2\,\mathrm{J} = 4{,}0\,\mathrm{J}$.
:::

::::teorema{#forza-da-energia-potenziale titolo="Force et dérivée de l’énergie potentielle"}
Considérer une particule ponctuelle se déplaçant le long de l’axe $x$, soumise à une force conservatrice avec une composante continu $F_x(x)$, et soit $U(x)$ être l’énergie potentielle associée. Alors
$$
F_x(x) = -\frac{dU}{dx} .
$$
La formule permet d’obtenir la force de l’énergie potentielle, et elle montre que la force se dirige vers les positions où l’énergie potentielle diminue. Pour $U = mgy$, nous obtenons $F_y = -mg$, c’est-à-dire le poids, et pour $U = \dfrac{1}{2} k x^2$, nous obtenons $F_x = -kx$, c’est-à-dire la loi de Hooke. Dans l’espace, la relation devient $\vec{F} = -\nabla U$ ; pour les champs conservateurs, voir le sujet sur les champs vecteurs dans l’analyse mathématique 2.

:::dimostrazione
Soit $x_0$ soit la position de référence. Par la définition de l’énergie potentielle et par la définition du travail d’une force variable,
$$
U(x) = L_{x \to x_0} = -\int_{x_0}^{x} F_x(s)\,ds .
$$
Puisque $F_x$ est continu, par la fonction **théorème fondamental du calcul**, la fonction intégrale est différentiable avec la dérivée $F_x(x)$, donc $U'(x) = -F_x(x)$, qui est la revendication.
:::
::::

:::richiamo{titolo="Théorème fondamental de l’analyse"}
Si $f$ est continu sur un intervalle $I$ et $x_0 \in I$, la fonction $G(x) = \displaystyle\int_{x_0}^{x} f(s)\,ds$ est différenciable à chaque point de $I$ et $G'(x) = f(x)$. Voir le sujet sur les intégrales dans l’analyse mathématique 1.
:::

## Conservation de l’énergie mécanique

:::definizione{#energia-meccanica titolo="Énergie mécanique"}
L’**énergie mécanique** d’une particule ponctuelle est la somme de l’énergie cinétique et des énergies potentielles associées aux forces conservatrices agissant sur elle :
$$
E = K + U .
$$
Si le poids et une force élastique agissent, $U = mgy + \dfrac{1}{2} k x^2$. La valeur de $E$ dépend des positions de référence choisies pour les énergies potentielles, alors que ses changements ne dépendent pas d’elles.
:::

::::teorema{#conservazione-energia-meccanica titolo="Conservation de l’énergie mécanique"}
Considérer une particule ponctuelle soumise à des forces conservatrices et éventuellement à d’autres forces qui ne fonctionnent pas, comme la force normale d’une surface lisse fixe ou la tension d’une corde inextensible avec une extrémité fixe. Ensuite, l’énergie mécanique est conservée pendant le mouvement, c’est-à-dire pour chaque paire de positions $A$ et $B$
$$
K_A + U_A = K_B + U_B .
$$
Le théorème donne la vitesse en fonction de la position sans connaître la forme du chemin ou la durée du mouvement. Un corps qui glisse du repos le long d’une piste lisse avec une chute de hauteur $h$ atteint le bas avec $mgh = \dfrac{1}{2} m v^2$, c’est-à-dire avec $v = \sqrt{2gh}$, quel que soit le profil de la piste ; pour $h = 5{,}0\,\mathrm{m}$, nous obtenons $v \approx 9{,}9\,\mathrm{m/s}$.

::grafico{assi=0 linee="0.00,5.000 0.25,4.395 0.50,3.828 0.75,3.301 1.00,2.812 1.25,2.363 1.50,1.953 1.75,1.582 2.00,1.250 2.25,0.957 2.50,0.703 2.75,0.488 3.00,0.312 3.25,0.176 3.50,0.078 3.75,0.020 4.00,0.000 6.8,0;-0.4,-0.12 6.8,-0.12" segmenti="-0.25,0,-0.25,5" vettori="5,0,6.4,0,v" punti="0,5,pieno,A;5,0,pieno,B" etichette="-0.55,2.6,h" xmin=-0.9 xmax=7 ymin=-0.6 ymax=5.8 uguale=1 titolo="Le long d’une piste lisse, le corps libéré du repos à $A$ atteint $B$ avec $v = \sqrt{2gh}$, quelle que soit la forme du profilé"}

:::dimostrazione
Les forces qui ne travaillent pas ne contribuent pas au travail total, donc $L_{\text{tot}}$ coïncide avec le travail $L_c$ des forces conservatrices. Par la définition de l’énergie potentielle $L_c = U_A - U_B$ et par le **théorème de l’énergie cinétique** $L_{\text{tot}} = K_B - K_A$. Apparition des deux expressions que nous obtenons
$$
K_B - K_A = U_A - U_B
\quad\Longrightarrow\quad
K_A + U_A = K_B + U_B .
$$
:::
::::

:::richiamo{titolo="Théorème de l’énergie cinétique"}
Pour une particule pointée passant de $A$ à $B$ dans un référentiel inertiel, le travail total des forces agissant sur elle est $L_{\text{tot}} = K_B - K_A$.
:::

:::esempio{titolo="Échanges entre énergie cinétique et énergie potentielle"}
Un corps de masse $1{,}0\,\mathrm{kg}$ tombe du repos de la hauteur $h_0 = 5{,}0\,\mathrm{m}$, avec une résistance de l’air négligeable. L’énergie mécanique est $E = m g h_0 \approx 49\,\mathrm{J}$ et reste constante. À la hauteur $h$, l’énergie potentielle est $U = mgh$ et l’énergie cinétique est $K = E - U = mg\,(h_0 - h)$ ; par conséquent, lorsque le corps descend, l’énergie potentielle est convertie en énergie cinétique. Au sol $K = 49\,\mathrm{J}$, c’est-à-dire $v = \sqrt{2 g h_0} \approx 9{,}9\,\mathrm{m/s}$.

::grafico{f="9.81*x+0*sqrt(x*(5-x));49.05-9.81*x+0*sqrt(x*(5-x));49.05+0*sqrt(x*(5-x))" segmenti="5,0,5,49.05" xmin=-0.5 xmax=6 ymin=-7 ymax=63 nomi="h,E" etichette="3.4,40,U = mgh;0.5,40,K;2.3,54,E = K + U" titolo="Énergies en fonction de la hauteur $h$ en chute de $h_0 = 5{,}0\,\mathrm{m}$ : la somme de $K$ et $U$ reste égale à $E \approx 49\,\mathrm{J}$"}

:::

:::esempio{titolo="Vitesse d’un pendule"}
Un simple pendule de longueur $\ell$ est libéré du repos avec la corde inclinée à $\theta_0$ vers la verticale. La tension de la corde est toujours perpendiculaire à la vitesse, donc elle ne fonctionne pas, et l’énergie mécanique est conservée. En passant de la position initiale au point le plus bas, le corps tombe par la hauteur $\ell\,(1 - \cos\theta_0)$, donc
$$
mg\,\ell\,(1 - \cos\theta_0) = \frac{1}{2} m v^2
\quad\Longrightarrow\quad
v = \sqrt{2 g \ell\,(1 - \cos\theta_0)} .
$$
Pour $\ell = 1{,}0\,\mathrm{m}$ et $\theta_0 = 60^\circ$, nous obtenons $v = \sqrt{9{,}81}\,\mathrm{m/s} \approx 3{,}1\,\mathrm{m/s}$.
:::

:::esempio{titolo="Bloc lancé par un ressort"}
Un bloc de masse $0{,}50\,\mathrm{kg}$ repose contre un ressort avec $k = 800\,\mathrm{N/m}$ comprimé par $0{,}10\,\mathrm{m}$, sur un plan horizontal lisse, et est libéré. Le poids et la force normale ne fonctionnent pas, de sorte que la somme de l’énergie cinétique et de l’énergie de potentiel élastique est conservée. Au début, le bloc est au repos, et lorsque le ressort revient à sa longueur de repos, l’énergie potentielle élastique est nulle ;
$$
\frac{1}{2} k x^2 = \frac{1}{2} m v^2
\quad\Longrightarrow\quad
v = x\sqrt{\frac{k}{m}} = 0{,}10 \cdot \sqrt{\frac{800}{0{,}50}}\,\mathrm{m/s} = 4{,}0\,\mathrm{m/s} .
$$
:::

## Forces non conservatives et travail des frottements

::::teorema{#lavoro-forze-non-conservative titolo="Travail des forces non conservatives"}
Considérer une particule ponctuelle soumise à des forces conservatrices, avec une énergie potentielle totale $U$, et à d’autres forces qui font ensemble le travail $L_{\text{nc}}$ lorsque la particule passe de $A$ à $B$. Alors
$$
L_{\text{nc}} = E_B - E_A = (K_B + U_B) - (K_A + U_A) .
$$
Par conséquent, le changement d’énergie mécanique est égal au travail des forces non conservatrices, et la conservation de l’énergie mécanique est le cas particulier $L_{\text{nc}} = 0$. Le théorème est utilisé lorsque le travail de friction peut être calculé directement, par exemple lorsque la force de frottement a une grandeur constante sur une longueur connue.

:::dimostrazione
Le travail total est la somme du travail $L_c$ des forces conservatrices et du travail $L_{\text{nc}}$ des autres forces. Par la définition de l’énergie potentielle $L_c = U_A - U_B$ et par le **théorème de l’énergie cinétique** $L_c + L_{\text{nc}} = K_B - K_A$. Substituer $L_c$ nous obtenons $L_{\text{nc}} = (K_B - K_A) + (U_B - U_A)$, qui est la revendication.
:::
::::

:::osservazione{#energia-dissipata titolo="Énergie dissipée par frottement"}
Le frottement cinétique est toujours opposé à la vitesse du corps par rapport à la surface, de sorte qu’il fait un travail négatif et l’énergie mécanique **diminutions**. Si la caisse glisse sur une distance $d$ sur une surface fixe à force normale constante $N$, la friction a une norme $\mu_d N$ et
$$
L_{\text{Attaché}} = -\mu_d\, N\, d .
$$
L’énergie mécanique perdue, égale à $|L_{\text{Attaché}}|$, est appelée **dissipés** ; elle réapparaît comme une augmentation de l’énergie interne des corps en contact, qui se réchauffent ; voir le sujet sur la première loi de la thermodynamique. En l’absence d’autres forces perpendiculaires à la surface, la force normale est $mg$ sur un plan horizontal et $mg\cos\alpha$ sur un plan incliné à l’angle $\alpha$.
:::

:::esempio{titolo="Glissement sur un plan incliné rugueux"}
Un bloc libéré en haut d’un plan incliné à $\alpha = 30^\circ$, de longueur $d = 4{,}0\,\mathrm{m}$, glisse vers le bas avec le coefficient de frottement cinétique $\mu_d = 0{,}20$. La chute de hauteur est $h = d\sin\alpha = 2{,}0\,\mathrm{m}$, la force normale est $mg\cos\alpha$ et la friction fait le travail $-\mu_d\, mg\cos\alpha\, d$. Avec une hauteur zéro à la base du plan, le théorème sur le travail des forces non conservatrices donne
$$
-\mu_d\, m g \cos\alpha\, d = \frac{1}{2} m v^2 - m g\, d \sin\alpha
\quad\Longrightarrow\quad
v = \sqrt{2 g d\,(\sin\alpha - \mu_d \cos\alpha)} ,
$$
et numériquement $v = \sqrt{2 \cdot 9{,}81 \cdot 4{,}0 \cdot (0{,}50 - 0{,}20 \cdot 0{,}866)}\,\mathrm{m/s} \approx 5{,}1\,\mathrm{m/s}$. Sans frottement, la vitesse serait $\sqrt{2gh} \approx 6{,}3\,\mathrm{m/s}$.

::grafico{assi=0 poligoni="0,0 6.93,0 6.93,4;3.20,1.85 3.72,2.15 3.42,2.67 2.90,2.37" vettori="3.31,2.26,2.21,4.17,N;3.31,2.26,3.31,-0.34,P;3.31,2.26,4.09,2.71,f" punti="3.31,2.26,pieno" etichette="1.3,0.25,α" xmin=-0.6 xmax=7.6 ymin=-0.8 ymax=4.8 uguale=1 titolo="Bloc coulissant sur un plan incliné rugueux : la force normale $\vec{N}$ ne fonctionne pas, le poids $\vec{P}$ fait un travail positif et la friction $\vec{f}$, pointant vers le haut l’inclinaison, fait un travail négatif"}

:::

## Courbes d’énergie potentielle et équilibre

:::osservazione{#curve-energia-potenziale titolo="Interprétation d’une courbe d’énergie potentielle"}
Considérer une particule ponctuelle se déplaçant le long de l’axe $x$ comme une seule force conservatrice avec une énergie potentielle $U(x)$. Par la conservation de l’énergie mécanique $K = E - U(x)$, et depuis $K \geq 0$ le mouvement peut avoir lieu seulement où
$$
U(x) \leq E .
$$
Les points où $U(x) = E$ s’appelle **points tournants**, parce que là la vitesse est zéro et, si la force n’est pas zéro, la direction du mouvement s’inverse. Si la région autorisée contenant la position initiale est un intervalle délimité, le mouvement est confiné entre deux points de retournement et la particule oscille vers l’avant et vers l’arrière ; si la région est non délimitée, la particule peut s’éloigner indéfiniment. Dans le graphique de $U$, la distance verticale entre la droite horizontale à la hauteur de $E$ et la courbe est l’énergie cinétique, de sorte que la vitesse est la plus grande où $U$ est la plus petite.
:::

:::definizione{#posizione-di-equilibrio titolo="Position d’équilibre"}
Une position $x_0$ est une position **équilibre** si la force à $x_0$ est nulle, c’est-à-dire par la relation entre la force et l’énergie potentielle, si $U'(x_0) = 0$. Une particule pointée au repos à une position d’équilibre y reste indéfiniment. L’équilibre est appelé **stable** si, lorsque la particule est légèrement déplacée, la force tend à la ramener vers $x_0$, et *instable* si elle tend à la déplacer.
:::

:::teorema{#stabilita-equilibrio titolo="Critère de stabilité d’un équilibre"}
Soit $x_0$ soit une position d’équilibre, avec $U$ deux fois différentiable et $U''$ continu.

- Si $U''(x_0) > 0$, c’est-à-dire si $x_0$ est un point minimum local de $U$, l’équilibre est stable.
- Si $U''(x_0) < 0$, c’est-à-dire si $x_0$ est un point maximal local de $U$, l’équilibre est instable.

Le critère découle du signe de la force près de $x_0$. Si $U''(x_0) > 0$, la dérivée $U'$ augmente près de $x_0$ et disparaît à $x_0$, donc $U' > 0$ à droite de $x_0$ et $U' < 0$ à gauche ; donc $F_x = -U'$ est négatif à droite et positif à gauche, c’est-à-dire dirigé vers $x_0$. Le cas $U''(x_0) < 0$ est analogue, les signes étant échangés. Près d’un minimum, la force est d’environ $F_x \approx -U''(x_0)\,(x - x_0)$, comme celle d’un ressort de $U''(x_0)$ constant, et la particule effectue de petites oscillations ; voir le sujet sur les oscillations et le mouvement harmonique.
:::

:::esempio{titolo="Équilibre dans un potentiel cubique"}
Soit $U(x) = 2x^3 - 6x$, avec $x$ en mètres et $U$ en joules. La dérivée $U'(x) = 6x^2 - 6$ disparaît à $x = -1\,\mathrm{m}$ et à $x = 1\,\mathrm{m}$, et $U''(x) = 12x$. Comme $U''(1) = 12 > 0$, la position $x = 1\,\mathrm{m}$ est une position d’**équilibre stable**, avec $U(1) = -4\,\mathrm{J}$ ; depuis $U''(-1) = -12 < 0$, la position $x = -1\,\mathrm{m}$ est une position d’équilibre instable, avec $U(-1) = 4\,\mathrm{J}$.

Une particule à énergie mécanique $E = 2\,\mathrm{J}$ située près des minimums de reste confinés entre les points de virage $x_1 \approx -0{,}35\,\mathrm{m}$ et $x_2 \approx 1{,}88\,\mathrm{m}$, solutions de $2x^3 - 6x = 2$. Avec $E > 4\,\mathrm{J}$, la particule passe au-dessus du maximum à $x = -1\,\mathrm{m}$ et continue à gauche, où $U$ diminue sans liaison.

::grafico{f="2*x^3-6*x;2" punti="1,-4,pieno;-1,4,pieno;-0.347,2,vuoto,x₁;1.879,2,vuoto,x₂" etichette="-2.5,2.6,E" xmin=-2.6 xmax=2.6 ymin=-6 ymax=7 nomi="x,U" titolo="Énergie potentielle $U(x) = 2x^3 - 6x$ : minimum stable à $x = 1$, maximum instable à $x = -1$ ; avec $E = 2\,\mathrm{J}$, le mouvement proche du minimum est confiné entre $x_1$ et $x_2$"}

:::
