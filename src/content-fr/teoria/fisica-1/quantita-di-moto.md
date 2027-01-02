---
titolo: "Systèmes de points matériels, quantité de mouvement et chocs"
sommario: "Quantité de mouvement, impulsion et centre de masse d’un système de corps. Conservation de la quantité de mouvement en l’absence de forces extérieures et bilans d’énergie appliqués aux chocs, aux explosions et à la propulsion d’une fusée."
---

## Quantité de mouvement d’un point matériel

:::definizione{#quantita-di-moto titolo="Quantité de mouvement"}
Soit $P$ une particule de masse $m$ animée d’une vitesse $\vec{v}$. La **quantité de mouvement** de $P$ est le vecteur
$$
\vec{p} = m\,\vec{v} .
$$
Elle a même direction et même sens que la vitesse et s’exprime en $\mathrm{kg\cdot m/s}$, unité équivalente à $\mathrm{N\cdot s}$. Deux corps ayant la même vitesse ont des quantités de mouvement proportionnelles à leurs masses. Par exemple, une voiture de $1200\,\mathrm{kg}$ roulant à $15\,\mathrm{m/s}$ possède une quantité de mouvement $p = 1{,}8 \cdot 10^4\,\mathrm{kg\cdot m/s}$, tandis qu’une balle de tennis de $0{,}058\,\mathrm{kg}$ lancée à $30\,\mathrm{m/s}$ possède une quantité de mouvement $p \approx 1{,}7\,\mathrm{kg\cdot m/s}$. La quantité de mouvement est la grandeur que les corps échangent lorsqu’ils interagissent. Dans un problème de choc, c’est la première grandeur à exprimer.
:::

:::teorema{#secondo-principio-quantita-di-moto titolo="Deuxième loi de Newton et quantité de mouvement"}
La deuxième loi de Newton, loi expérimentale présentée dans le chapitre sur les lois de Newton, peut s’écrire sous la forme
$$
\vec{F} = \frac{d\vec{p}}{dt} ,
$$
où $\vec{F}$ est la résultante des forces qui s’exercent sur la particule. Si la masse est constante, alors $\dfrac{d\vec{p}}{dt} = m\,\dfrac{d\vec{v}}{dt} = m\,\vec{a}$ et l’on retrouve $\vec{F} = m\vec{a}$. La formulation faisant intervenir $\vec{p}$ indique que la force est le taux de variation de la quantité de mouvement. On en déduit le théorème de l’impulsion et l’équation du mouvement des systèmes à masse variable. Par exemple, si la quantité de mouvement d’un corps augmente uniformément de $6{,}0\,\mathrm{kg\cdot m/s}$ toutes les $2{,}0\,\mathrm{s}$, la résultante des forces a pour norme $3{,}0\,\mathrm{N}$.
:::

## Impulsion et théorème de la quantité de mouvement

:::definizione{#impulso titolo="Impulsion d’une force"}
Soit $\vec{F}(t)$ soit une force agissant sur une particule dans l’intervalle de temps $[t_1, t_2]$. L’**impulsion** de la force sur l’intervalle est le vecteur
$$
\vec{J} = \int_{t_1}^{t_2} \vec{F}(t)\,dt ,
$$
composante calculée par composante. Pour une force constante, l’impulsion est $\vec{J} = \vec{F}\,\Delta t$, avec $\Delta t = t_2 - t_1$. Si la force a une direction fixe, l’amplitude de l’impulsion est la zone sous le graphique de $F(t)$, ce qui permet de la calculer même si la force n’est connue qu’à certains points ou à partir d’un graphique.

::grafico{f="3*sin(pi*min(max(x,0),4)/4)" area="3*sin(pi*x/4);0;0;4" segmenti="0,1.91,4,1.91;4,0,4,1.91" etichette="4.15,1.85,Fₘ" xmin=-0.3 xmax=5.2 ymin=-0.4 ymax=3.6 nomi="t,F" titolo="L’impulsion de la force $F(t) = F_{\max} \sin \dfrac{\pi t}{\tau}$, avec $F_{\max} = 3\,\mathrm{kN}$ et $\tau = 4\,\mathrm{ms}$, est la zone ombragée $J = \dfrac{2 F_{\max} \tau}{\pi} \approx 7{,}6\,\mathrm{N\cdot s}$ ; le rectangle en tirets avec la base $\tau$ et la hauteur $F_m \approx 1{,}9\,\mathrm{kN}$ a la même zone"}

:::

::::teorema{#teorema-dell-impulso titolo="Théorème de la quantité de mouvement"}
Soit $\vec{F}(t)$ soit le résultat des forces agissant sur une particule dans l’intervalle $[t_1, t_2]$. Alors l’impulsion du résultat est égale au changement de la quantité de mouvement :
$$
\vec{J} = \vec{p}(t_2) - \vec{p}(t_1) = \Delta \vec{p} .
$$
Le théorème rapporte une quantité qui dépend de l’histoire entière de la force, de l’impulsion, à une différence entre deux instantes. Il est utilisé lorsque la force est intense, brève et ne peut pas être mesurée instantanément, comme dans la course d’une raquette ou dans une collision avec une paroi ; dans ces cas, l’impulsion est obtenue par le changement de vitesse, et par l’impulsion la force moyenne.

:::dimostrazione
La deuxième loi de Newton exprimée en fonction de la quantité de mouvement donne à tout instant $\vec{F}(t) = \dfrac{d\vec{p}}{dt}$. Intégrer les deux côtés entre $t_1$ et $t_2$, composant par composant, et appliquer le **théorème fondamental du calcul** à droite, nous obtenons
$$
\int_{t_1}^{t_2} \vec{F}(t)\,dt = \int_{t_1}^{t_2} \frac{d\vec{p}}{dt}\,dt = \vec{p}(t_2) - \vec{p}(t_1) ,
$$
qui est la revendication.
:::
::::

:::richiamo{titolo="Théorème fondamental de l’analyse"}
Si $g$ a une dérivée continu sur $[a, b]$, alors $\displaystyle\int_a^b g'(t)\,dt = g(b) - g(a)$. Nous nous référons au sujet des intégrales dans l’analyse mathématique 1.
:::

:::definizione{#forza-media titolo="Force moyenne"}
La **force moyenne** sur l’intervalle $[t_1, t_2]$ est la force constante qui produit la même impulsion sur le même intervalle :
$$
\vec{F}_{m} = \frac{\vec{J}}{\Delta t} = \frac{\Delta \vec{p}}{\Delta t} .
$$
Dans le graphique de $F(t)$, c’est la hauteur du rectangle avec la base $\Delta t$ et la même zone. Pour une même variation de la quantité de mouvement, la force moyenne est d’autant plus faible que la durée du contact est longue. C’est pourquoi un coussin gonflable ou un tapis en mousse réduit la force exercée sur le corps que l’on arrête.
:::

:::esempio{titolo="Rebond d’une balle de tennis contre un mur"}
Une balle de tennis de masse $m = 0{,}058\,\mathrm{kg}$ frappe perpendiculairement un mur avec la vitesse $30\,\mathrm{m/s}$ et rebondit à $25\,\mathrm{m/s}$ ; le contact dure $\Delta t = 4{,}0\,\mathrm{ms}$. L’axe $x$ pointant de la paroi vers l’extérieur, $v_1 = -30\,\mathrm{m/s}$ et $v_2 = 25\,\mathrm{m/s}$, donc
$$
J_x = m\,(v_2 - v_1) = 0{,}058 \cdot 55\,\mathrm{kg\cdot m/s} \approx 3{,}2\,\mathrm{N\cdot s},
\qquad
F_m = \frac{J_x}{\Delta t} \approx 8{,}0 \cdot 10^{2}\,\mathrm{N} .
$$
La variation de vitesse est la somme des deux normes, car la vitesse inverse la direction. La force moyenne du mur est environ $1400$ fois le poids de la balle, qui est $0{,}57\,\mathrm{N}$.
:::

:::osservazione{#forze-impulsive titolo="Forces impulsives"}
Les forces très intenses et agissant pendant une très courte période, comme les forces de contact lors d’une collision, sont appelées **impulsifs**. Pendant un petit intervalle $\Delta t$, une force d’intensité limitée, comme le poids ou la friction, produit une impulsion de norme au plus $F_{\max}\,\Delta t$, qui tend vers zéro avec $\Delta t$ ; les forces impulsives produisent plutôt une impulsion finie. Par conséquent, au cours de l’intervalle de collision, toutes les forces non-impulses peuvent être négligées. Dans l’exemple de la balle de tennis, l’impulsion du poids pendant le contact est $0{,}57 \cdot 0{,}004\,\mathrm{N\cdot s} \approx 2 \cdot 10^{-3}\,\mathrm{N\cdot s}$, par rapport à $3{,}2\,\mathrm{N\cdot s}$ pour l’impulsion du mur.
:::

## Systèmes de points matériels et centre de masse

:::definizione{#sistema-di-punti titolo="Système de points matériels"}
Un **Système de particules** est un ensemble de particules $N$ $P_1, \dots, P_N$ avec des masses $m_1, \dots, m_N$, des positions $\vec{r}_i$ et des vitesses $\vec{v}_i$ ; la **Masse totale** est $M = m_1 + \dots + m_N$. Les forces agissant sur la particule $P_i$ sont divisées en **forces intérieures**, exercées par les autres particules du système, et **forces extérieures**, exercées par des corps qui ne font pas partie du système. Le **Montant total de la quantité de mouvement** du système est
$$
\vec{P} = \sum_{i=1}^{N} m_i\,\vec{v}_i .
$$
La division en interne et externe dépend du choix du système ; par exemple, pour deux chariots qui entrent en collision, la force de l’un sur l’autre est interne si le système se compose des deux, externe si le système est un seul chariot.
:::

:::definizione{#centro-di-massa titolo="Centre de masse"}
Le **centre de masse** d’un système de particules est le point avec position
$$
\vec{r}_{cm} = \frac{1}{M} \sum_{i=1}^{N} m_i\,\vec{r}_i ,
$$
c’est-à-dire en composantes,
$$
x_{cm} = \frac{\sum_i m_i x_i}{M},
\qquad
y_{cm} = \frac{\sum_i m_i y_i}{M},
\qquad
z_{cm} = \frac{\sum_i m_i z_i}{M} .
$$
Chaque coordonnée du centre de masse est la moyenne des coordonnées des particules, pondérée par les masses ; par conséquent, le centre de masse est plus proche des particules de plus grande masse. Pour deux particules sur l’axe $x$, le centre de masse se trouve sur le segment qui les relie et divise le segment en parties inversement proportionnelles aux masses.

::grafico{punti="1,1,pieno,m₁ = 2 kg;5,1,pieno,m₂ = 1 kg;3,5,pieno,m₃ = 1 kg;2.5,2,vuoto,CM" segmenti="1,1,5,1;5,1,3,5;3,5,1,1" xmin=-0.6 xmax=6.4 ymin=-0.6 ymax=5.8 uguale=1 titolo="Le centre de masse des masses $m_1 = 2\,\mathrm{kg}$ à $(1, 1)$, $m_2 = 1\,\mathrm{kg}$ à $(5, 1)$, $m_3 = 1\,\mathrm{kg}$ à $(3, 5)$ a $x_{cm} = \dfrac{2 + 5 + 3}{4} = 2{,}5\,\mathrm{m}$ et $y_{cm} = \dfrac{2 + 1 + 5}{4} = 2\,\mathrm{m}$, et est plus proche de la masse plus grande"}

:::

:::definizione{#centro-di-massa-corpi-continui titolo="Centre de masse d’un corps continu"}
Pour un corps étendu, la somme devient intégrale. Le corps est divisé en éléments de masse $dm$ et nous définissons
$$
\vec{r}_{cm} = \frac{1}{M} \int \vec{r}\,dm .
$$
Pour une tige située sur l’axe $x$ entre $0$ et $L$, avec une densité linéaire $\lambda(x)$, nous avons $dm = \lambda(x)\,dx$, donc
$$
x_{cm} = \frac{\displaystyle\int_0^L x\,\lambda(x)\,dx}{\displaystyle\int_0^L \lambda(x)\,dx} .
$$
Pour une tige uniforme, avec $\lambda$ constante, nous obtenons $x_{cm} = \dfrac{L}{2}$ ; pour $\lambda(x) = kx$, avec $k > 0$, le numérateur est $\dfrac{kL^3}{3}$ et le dénominateur $\dfrac{kL^2}{2}$, donc $x_{cm} = \dfrac{2L}{3}$, déplacé vers l’extrémité plus dense. Si un corps uniforme a un centre ou un axe de symétrie, le centre de masse se trouve sur lui, car les éléments symétriques donnent des contributions opposées aux coordonnées mesurées à partir du centre ou de l’axe ; le centre de masse d’une sphère uniforme, disque ou rectangle est donc le centre géométrique.
:::

::::teorema{#centro-di-massa-corpi-composti titolo="Centre de masse d’un corps composé"}
Qu’un système soit divisé en deux parties de masses $M_1$ et $M_2$, avec des centres de masse $\vec{r}_1$ et $\vec{r}_2$. Le centre de masse du système est alors
$$
\vec{r}_{cm} = \frac{M_1\,\vec{r}_1 + M_2\,\vec{r}_2}{M_1 + M_2} ,
$$
c’est-à-dire qu’il est obtenu en traitant chaque partie comme une particule située au centre de sa masse. La règle s’applique à tout nombre de pièces et permet de calculer le centre de masse des plaques en L, des corps avec des trous (substraction de la partie manquante comme masse négative) et des systèmes en barres et sphères.

::grafico{area="1;0;0;4|4;1;0;1" punti="2,0.5,pieno,C₁;0.5,2.5,pieno,C₂;1.357,1.357,vuoto,CM" segmenti="2,0.5,0.5,2.5" xmin=-0.6 xmax=4.6 ymin=-0.6 ymax=4.6 uguale=1 titolo="Plaque uniforme en L, en rectangle $4 \times 1$ (centre $C_1$) et rectangle $1 \times 3$ (centre $C_2$) : le centre de masse se trouve sur le segment $C_1C_2$ et a les coordonnées $x_{cm} = y_{cm} = \dfrac{4 \cdot 2 + 3 \cdot 0{,}5}{7} = \dfrac{19}{14}$"}

:::dimostrazione
Soient $I_1$ et $I_2$ soient les ensembles d’indices des particules des deux parties. Par la définition du centre de masse de chaque partie, $\sum_{i \in I_1} m_i\,\vec{r}_i = M_1\,\vec{r}_1$ et $\sum_{i \in I_2} m_i\,\vec{r}_i = M_2\,\vec{r}_2$. fractionnement de la somme qui définit $\vec{r}_{cm}$ dans les deux parties que nous obtenons
$$
\vec{r}_{cm} = \frac{1}{M_1 + M_2}\left( \sum_{i \in I_1} m_i\,\vec{r}_i + \sum_{i \in I_2} m_i\,\vec{r}_i \right) = \frac{M_1\,\vec{r}_1 + M_2\,\vec{r}_2}{M_1 + M_2} .
$$
Pour un corps continu, la preuve est la même, avec les intégrales sur les deux parties en lieu et place des sommes.
:::
::::

## Mouvement du centre de masse

::::teorema{#quantita-di-moto-del-sistema titolo="Quantité de mouvement totale et vitesse du centre de masse"}
Pour un système de particules avec une masse totale constante $M$, la vitesse du centre de masse est $\vec{v}_{cm} = \dfrac{d\vec{r}_{cm}}{dt}$ et nous avons
$$
\vec{P} = M\,\vec{v}_{cm} .
$$
La quantité de mouvement totale du système est donc celle d’une seule particule de masse $M$ se déplaçant avec le centre de masse. Pour deux chariots de $2{,}0\,\mathrm{kg}$ et $1{,}0\,\mathrm{kg}$ avec vitesses $3{,}0\,\mathrm{m/s}$ et $0$, nous avons $P = 6{,}0\,\mathrm{kg\cdot m/s}$, donc $v_{cm} = 2{,}0\,\mathrm{m/s}$.

:::dimostrazione
Les masses sont constantes, si différentiantes par rapport au temps la définition $M\,\vec{r}_{cm} = \sum_i m_i\,\vec{r}_i$ nous obtenons $M\,\vec{v}_{cm} = \sum_i m_i\,\vec{v}_i = \vec{P}$.
:::
::::

::::teorema{#moto-del-centro-di-massa titolo="Théorème du centre de masse"}
Laisser un système de particules avoir une masse totale constante $M$ et soit $\vec{F}_{\mathrm{est}}$ le résultat des forces externes seulement. Alors
$$
\frac{d\vec{P}}{dt} = \vec{F}_{\mathrm{est}},
\qquad\text{c’est-à-dire}\qquad
M\,\vec{a}_{cm} = \vec{F}_{\mathrm{est}} .
$$
Cette équation est l’**équilibre linéaire de la quantité de mouvement** pour les systèmes de particules. Le centre de masse se déplace comme une particule de masse $M$ actionnée par le résultat des forces extérieures, quelles que soient les forces internes. Par exemple, le centre de masse d’un projectile qui explose en vol continue à suivre la parabole qu’il aurait suivie sans l’explosion, jusqu’à ce qu’un fragment touche le sol, parce que les forces de l’explosion sont internes et que le résultat des forces extérieures reste le poids total $M\vec{g}$.

:::dimostrazione
Soit $\vec{F}_i$ soit le résultat des forces externes sur $P_i$ et que $\vec{F}_{ij}$ soit la force que la particule $P_j$ exerce sur $P_i$, avec $j \neq i$. La deuxième loi de Newton appliquée à la particule $P_i$ donne
$$
m_i\,\vec{a}_i = \vec{F}_i + \sum_{j \neq i} \vec{F}_{ij} .
$$
Sommelant tous les indices $i$ que nous obtenons
$$
\sum_i m_i\,\vec{a}_i = \sum_i \vec{F}_i + \sum_i \sum_{j \neq i} \vec{F}_{ij} .
$$
Dans la somme double, les forces internes apparaissent dans les paires $\vec{F}_{ij} + \vec{F}_{ji}$, et par **Troisième loi de Newton** $\vec{F}_{ji} = -\vec{F}_{ij}$, donc chaque paire a une somme zéro et la somme double égale $\vec{0}$. Le côté gauche est la dérivée de $\sum_i m_i\,\vec{v}_i = \vec{P}$, et le premier terme du côté droit est $\vec{F}_{\mathrm{est}}$. Donc $\dfrac{d\vec{P}}{dt} = \vec{F}_{\mathrm{est}}$, et depuis $\vec{P} = M\,\vec{v}_{cm}$ avec la constante $M$, $M\,\vec{a}_{cm} = \vec{F}_{\mathrm{est}}$.
:::
::::

:::richiamo{titolo="Troisième loi de Newton"}
Si le corps $A$ exerce sur le corps $B$ la force $\vec{F}_{BA}$, alors $B$ exerce sur le $A$ la force $\vec{F}_{AB} = -\vec{F}_{BA}$, avec la même ligne d’action. Nous nous référons au sujet des lois de Newton.
:::

:::esempio{titolo="Projectile qui explose en vol"}
Un projectile est lancé à partir d’un sol horizontal et, négligeant la résistance de l’air, sa trajectoire atteindrait le sol à la distance $R$ du point de lancement. Au point le plus élevé, il explose en deux fragments de masse égale : le premier, immédiatement après l’explosion, a une vitesse nulle et tombe verticalement, de sorte qu’il touche le sol à la distance $\dfrac{R}{2}$. Juste avant l’explosion, la quantité de mouvement est horizontale. Elle se conserve pendant l’explosion, car l’impulsion du poids est négligeable. Le premier fragment étant au repos, la vitesse du second est horizontale. Par conséquent, les deux fragments tombent de la même hauteur avec une vitesse verticale initiale nulle et touchent le sol au même instant. A cet instant, le centre de masse, qui suit la parabole originale, est à la distance $R$ ; puisque les masses sont égales, $R = \dfrac{1}{2}\left(\dfrac{R}{2} + x_2\right)$, donc le second fragment touche le sol à $x_2 = \dfrac{3R}{2}$.

::grafico{curve="t,t-t^2/20,0,10;t,t-t^2/20,10,20;t,5-(t-10)^2/80,10,30" vettori="10,5,10,0.15" punti="10,5,pieno;10,0,vuoto,A;20,0,vuoto,CM;30,0,vuoto,B" xmin=-0.5 xmax=33 ymin=-0.6 ymax=7 titolo="Avec $R = 20\,\mathrm{m}$ fragment $A$ tombe verticalement et touche le sol à $10\,\mathrm{m}$, le fragment $B$ touche le sol à $30\,\mathrm{m}$, et le centre de masse (courbe écrasée) continue le long de la parabole jusqu’à $20\,\mathrm{m}$, le point médian entre $A$ et $B$"}

:::

## Conservation de la quantité de mouvement

::::teorema{#conservazione-quantita-di-moto titolo="Conservation de la quantité de mouvement"}
Que le système de particules soit tel que le résultat des forces externes soit zéro à chaque instant d’un intervalle de temps. Ensuite, au cours de cet intervalle, la quantité de mouvement totale est constante :
$$
\vec{P} = \sum_i m_i\,\vec{v}_i = \text{constante},
\qquad
\vec{v}_{cm} = \text{constante} .
$$
Un système sur lequel aucune force extérieure n’agit est appelé **isolé**, et la conservation se maintient en particulier pour les systèmes isolés. La loi ne requiert pas de connaissance des forces internes, qui, dans les collisions et les explosions, sont compliquées et inconnues ; il suffit d’égaler la quantité de mouvement total avant et après l’interaction. Les forces internes peuvent dissiper l’énergie, donc l’énergie cinétique totale peut changer même lorsque $\vec{P}$ est conservé.

:::dimostrazione
Par le **théorème du centre de masse** $\dfrac{d\vec{P}}{dt} = \vec{F}_{\mathrm{est}} = \vec{0}$ à chaque instant de l’intervalle. Une fonction vectorielle avec dérivée zéro sur un intervalle est constante, car chacun de ses composantes est ; donc $\vec{P}$ est constante et, puisque $\vec{P} = M\,\vec{v}_{cm}$, $\vec{v}_{cm}$ est constante aussi.
:::
::::

:::osservazione{#conservazione-per-componenti titolo="Conservation d’une seule composante"}
Si le résultat des forces externes a une composante zéro dans une direction fixe, par exemple $F_{\mathrm{est},x} = 0$, l’équilibre linéaire de la quantité de mouvement le long de $x$ donne $\dfrac{dP_x}{dt} = 0$, donc seul la composante $P_x$ est conservé. Sur un plan horizontal lisse, par exemple, le poids et la force normale sont verticaux, de sorte que la composante horizontale de la quantité de mouvement est conservée, tandis que la verticale peut changer. La conservation se maintient également sous forme approximative pendant une collision ou une explosion, car les forces extérieures non impulsives, comme le poids, produisent une impulsion négligeable sur cet intervalle ; par conséquent, $\vec{P}$ immédiatement après est égale à $\vec{P}$ immédiatement avant.
:::

:::esempio{titolo="Recul"}
Un fusil de masse $M = 4{,}0\,\mathrm{kg}$, libre de se déplacer, tire une balle de masse $m = 10\,\mathrm{g}$ horizontalement à $v = 400\,\mathrm{m/s}$. Avant le tir, le système est au repos et les forces des gaz sont internes, de sorte que la composante horizontale de la quantité de mouvement reste zéro : $m\,v + M\,V = 0$, à partir de laquelle
$$
V = -\frac{m}{M}\,v = -\frac{0{,}010}{4{,}0} \cdot 400\,\mathrm{m/s} = -1{,}0\,\mathrm{m/s} .
$$
Le signe moins indique que le fusil **reculs** dans la direction opposée à la balle, avec une vitesse plus petite que sa masse.
:::

:::esempio{titolo="Personne à bord d’un bateau"}
Une personne de masse $m = 70\,\mathrm{kg}$ marche d’un bout à l’autre d’un bateau de masse $M = 140\,\mathrm{kg}$ et de longueur $L = 3{,}0\,\mathrm{m}$, initialement au repos ; la résistance horizontale de l’eau est négligée. Les forces extérieures sont verticales et le système part du repos, de sorte que le centre de masse reste au repos horizontalement. Si le bateau se déplace par $d$ dans une direction, la personne se déplace par $L - d$ par rapport à l’eau dans la direction opposée, et la position du centre de masse ne change pas si $m\,(L - d) - M\,d = 0$, c’est-à-dire
$$
d = \frac{m\,L}{m + M} = \frac{70 \cdot 3{,}0}{210}\,\mathrm{m} = 1{,}0\,\mathrm{m} .
$$
:::

## Chocs à une dimension

:::definizione{#urto titolo="Choc"}
Un **choc** est une interaction entre deux corps qui dure très peu de temps, au cours de laquelle les corps échangent des forces impulsives ; on suppose que les positions ne changent pas pendant la collision. Si les forces extérieures ne sont pas impulsives, la quantité de mouvement totale immédiatement après la collision est égale à celle immédiatement avant, par la **Conservation de la quantité de mouvement** sous forme approximative. Les collisions avec une contrainte fixe, comme un mur ou le plancher, dont la force de réaction est impulsive, sont une exception. Sur la base de l’énergie cinétique, les collisions sont divisées en trois classes :

- **élastique**, si l’énergie cinétique totale est conservée ;
- **inélastique**, si l’énergie cinétique totale diminue ;
- **parfaitement inélastique**, si après la collision les deux corps restent ensemble et se déplacent avec la même vitesse.

La collision entre deux boules de billard est élastique à une bonne approximation ; une balle qui s’intègre dans un bloc en bois donne une collision parfaitement inélastique.
:::

::::teorema{#urto-completamente-anelastico titolo="Choc parfaitement inélastique"}
Deux masses $m_1$ et $m_2$ se déplacent le long d’une droite de vitesses $v_1$ et $v_2$ (composantes signés) et se collent, collant ensemble, sans forces extérieures impulsives. Ensuite, la vitesse commune après la collision et le changement d’énergie cinétique sont
$$
V = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2},
\qquad
\Delta K = -\frac{1}{2}\,\frac{m_1 m_2}{m_1 + m_2}\,(v_1 - v_2)^2 .
$$
La vitesse $V$ est la vitesse du centre de masse, qui reste inchangée par la collision. L’énergie cinétique diminue toujours, sauf dans le cas $v_1 = v_2$ où il n’y a pas de collision, et la perte dépend uniquement de la vitesse relative. Pour $m_1 = 2{,}0\,\mathrm{kg}$ à $3{,}0\,\mathrm{m/s}$ contre $m_2 = 1{,}0\,\mathrm{kg}$ au repos, nous obtenons $V = 2{,}0\,\mathrm{m/s}$, et l’énergie cinétique passe de $9{,}0\,\mathrm{J}$ à $6{,}0\,\mathrm{J}$, avec $\Delta K = -3{,}0\,\mathrm{J}$.

:::dimostrazione
La conservation de la quantité de mouvement donne $m_1 v_1 + m_2 v_2 = (m_1 + m_2)\,V$, dont la première formule suit. Pour la seconde, $V$ est remplacé par l’énergie finale :
$$
\begin{aligned}
\Delta K &= \frac{(m_1 v_1 + m_2 v_2)^2}{2\,(m_1 + m_2)} - \frac{1}{2}\,m_1 v_1^2 - \frac{1}{2}\,m_2 v_2^2 \\[6pt]
&= \frac{m_1^2 v_1^2 + 2 m_1 m_2 v_1 v_2 + m_2^2 v_2^2 - (m_1 + m_2)(m_1 v_1^2 + m_2 v_2^2)}{2\,(m_1 + m_2)} \\[6pt]
&= \frac{-m_1 m_2\,(v_1^2 - 2 v_1 v_2 + v_2^2)}{2\,(m_1 + m_2)} = -\frac{1}{2}\,\frac{m_1 m_2}{m_1 + m_2}\,(v_1 - v_2)^2 .
\end{aligned}
$$
:::
::::

::::teorema{#pendolo-balistico titolo="Pendule balistique"}
Une balle de masse $m$ et une vitesse horizontale $v$ s’intègrent dans un bloc de masse $M$ suspendu à des cordes inextensibles de masse négligeable, au repos en position d’équilibre ; après la collision, le bloc avec la balle monte à une hauteur maximale $h$ au-dessus de la position initiale. Puis, en négligeant la résistance de l’air,
$$
v = \frac{m + M}{m}\,\sqrt{2 g h} .
$$
Le pendule balistique mesure de grandes vitesses, comme celle d’une balle, à travers une hauteur de quelques centimètres. Avec $m = 10\,\mathrm{g}$, $M = 2{,}0\,\mathrm{kg}$ et $h = 5{,}0\,\mathrm{cm}$, nous obtenons $v \approx 2{,}0 \cdot 10^{2}\,\mathrm{m/s}$ ; l’énergie cinétique restant après la collision est la fraction $\dfrac{m}{m + M} \approx 0{,}5\,\%$ de celle de la balle.

::grafico{curve="1+2.4*t,4.5-3.2*t,0,1;1+4*sin(t),4.5-4*cos(t),0,0.6435" vettori="-1.6,0.5,0.6,0.5,v" segmenti="1,4.5,1,0.5;1,0.5,3.4,0.5;3.4,0.5,3.4,1.3" punti="1,4.5,vuoto;1,0.5,pieno;3.4,1.3,pieno" etichette="3.55,0.8,h;1.15,0.05,M" xmin=-2 xmax=4.6 ymin=-0.4 ymax=5 uguale=1 titolo="La balle s’intègre dans le bloc au repos (collision inélastique parfaite), puis le système monte le long de l’arc en tirets jusqu’à la hauteur $h$ (conservation de l’énergie mécanique)"}

:::dimostrazione
Le mouvement est divisée en deux phases régies par des lois différentes. Pendant la collision, les cordes sont verticales, de sorte que les forces extérieures, c’est-à-dire les poids et les tensions, n’ont *pas* de composante horizontale, et la composante horizontale de la quantité de mouvement est conservée : $m v = (m + M)\,V$. Puisque la collision est **parfaitement inélastique**, dans cette phase l’énergie mécanique n’est pas conservée. Après la collision, la tension est perpendiculaire à la vitesse et ne fonctionne pas, et la seule force qui fonctionne est le poids, qui est prudent ; donc l’énergie mécanique est conservée : $\dfrac{1}{2}\,(m + M)\,V^2 = (m + M)\,g h$, à partir de laquelle $V = \sqrt{2 g h}$. En se substituant à la première relation, nous obtenons $v = \dfrac{m + M}{m}\,\sqrt{2 g h}$.
:::
::::

:::richiamo{titolo="Conservation de l’énergie mécanique"}
Si les seules forces qui fonctionnent sont conservatrices, alors $K + U$ est constant pendant le mouvement. Nous nous référons au sujet du travail et de l’énergie.
:::

::::teorema{#urto-elastico titolo="Choc élastique à une dimension"}
Deux masses $m_1$ et $m_2$ se déplacent le long d’une droite avec des vitesses $v_1$ et $v_2$ et se heurtent élastiquement, sans forces extérieures impulsives. Ensuite, les vitesses après la collision sont
$$
v_1' = \frac{(m_1 - m_2)\,v_1 + 2 m_2 v_2}{m_1 + m_2},
\qquad
v_2' = \frac{(m_2 - m_1)\,v_2 + 2 m_1 v_1}{m_1 + m_2} ,
$$
et le signe de changement de vitesse relative : $v_2' - v_1' = -(v_2 - v_1)$. Les formules donnent directement les vitesses finales ; la relation sur la vitesse relative, ainsi que la conservation de la quantité de mouvement, forme un système linéaire qui est plus simple à résoudre à la main. Pour $m_1 = 1{,}0\,\mathrm{kg}$ à $3{,}0\,\mathrm{m/s}$ contre $m_2 = 2{,}0\,\mathrm{kg}$ au repos, nous obtenons $v_1' = -1{,}0\,\mathrm{m/s}$ et $v_2' = 2{,}0\,\mathrm{m/s}$.

::grafico{f="min(3*x,8-x);x+4;max(6,2*x+2)" punti="2,6,pieno" etichette="4.7,2.0,corps 1;3.9,11.2,corps 2;4.9,8.0,CM" xmin=-0.3 xmax=5.6 ymin=-0.6 ymax=14 nomi="t,x" titolo="Graphiques de position-temps dans la collision élastique entre $m_1 = 1\,\mathrm{kg}$ et $v_1 = 3\,\mathrm{m/s}$ et $m_2 = 2\,\mathrm{kg}$ au repos à $x = 6\,\mathrm{m}$ ; après la collision $v_1' = -1\,\mathrm{m/s}$ et $v_2' = 2\,\mathrm{m/s}$, tandis que le centre de masse (droite déchiquetée) se déplace à vitesse constante $v_{cm} = 1\,\mathrm{m/s}$"}

:::dimostrazione
La conservation de la quantité de mouvement et la conservation de l’énergie cinétique, après avoir groupé les termes de chaque organisme, sont écrites
$$
\begin{cases}
m_1\,(v_1 - v_1') = m_2\,(v_2' - v_2) \\[6pt]
m_1\,(v_1 - v_1')(v_1 + v_1') = m_2\,(v_2' - v_2)(v_2' + v_2)
\end{cases}
$$
où la deuxième équation est obtenue en multipliant par $2$ l’équation pour la conservation de l’énergie cinétique, qui devient $m_1 v_1^2 + m_2 v_2^2 = m_1 v_1'^2 + m_2 v_2'^2$, et en factorisant les différences de carrés. La solution $v_1' = v_1$, $v_2' = v_2$ ne correspond à aucune collision et est rejetée ; par conséquent $v_1' \neq v_1$, le côté gauche de la première équation est non nul et la seconde équation peut être divisée par la première, donnant $v_1 + v_1' = v_2' + v_2$, c’est-à-dire $v_2' - v_1' = -(v_2 - v_1)$. Isoler $v_2' = v_1 + v_1' - v_2$ et substituer dans la première équation nous obtenons $(m_1 + m_2)\,v_1' = (m_1 - m_2)\,v_1 + 2 m_2 v_2$, qui est la formule pour $v_1'$ ; que pour $v_2'$ suit en échangeant les indices.
:::
::::

:::osservazione{#casi-particolari-urto-elastico titolo="Cas particuliers du choc élastique"}
Avec le second corps au repos, $v_2 = 0$, les formules donnent $v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}\,v_1$ et $v_2' = \dfrac{2 m_1}{m_1 + m_2}\,v_1$, et trois situations peuvent être distinguées.

- Masses égales : $v_1' = 0$ et $v_2' = v_1$, de sorte que les corps échangent des vitesses, comme dans les boules du berceau de Newton.
- Cible beaucoup plus lourde, $m_2 \gg m_1$ : $v_1' \approx -v_1$ et $v_2' \approx 0$, donc le corps léger rebondit avec une vitesse presque inchangée, comme une balle contre un mur.
- Le projectile beaucoup plus lourd, $m_1 \gg m_2$ : $v_1' \approx v_1$ et $v_2' \approx 2 v_1$, donc le corps lourd continue presque sans perturbation et la lumière on se déplace avec presque deux fois la vitesse.
:::

:::osservazione{#coefficiente-di-restituzione titolo="Coefficient de restitution"}
Pour une collision le long d’une droite, le **coefficient de restitution** est défini comme suit :
$$
e = -\frac{v_2' - v_1'}{v_2 - v_1} ,
$$
le rapport entre la vitesse relative de séparation et celle d’approche. Il est égal à $e = 1$ dans les collisions élastiques, par la relation sur la vitesse relative, et $e = 0$ dans les collisions parfaitement inélastiques, parce que $v_1' = v_2'$ ; collisions inélastiques ont $0 < e < 1$. Pour une balle qui frappe le sol au repos, nous avons $e = \dfrac{v'}{v}$, le rapport entre les vitesses après et avant la collision ; si la balle tombe d’une hauteur $h$ et rebondit jusqu’à $h'$, la conservation de l’énergie mécanique pendant le vol donne $e = \sqrt{\dfrac{h'}{h}}$.
:::

## Chocs à deux dimensions

:::osservazione{#urti-nel-piano titolo="Chocs dans le plan"}
Lorsque les vitesses ne sont pas situées sur la même droite, la conservation de la quantité de mouvement est une égalité entre les vecteurs, et dans le plan elle est équivalente à deux équations scalaires :
$$
\begin{cases}
m_1 v_{1x} + m_2 v_{2x} = m_1 v_{1x}' + m_2 v_{2x}' \\[6pt]
m_1 v_{1y} + m_2 v_{2y} = m_1 v_{1y}' + m_2 v_{2y}'
\end{cases}
$$
Dans une collision parfaitement inélastique, les inconnus sont les deux composantes de la vitesse commune, donc le système les détermine. Dans une collision élastique, il y a quatre inconnues, les composantes de $\vec{v}_1'$ et de $\vec{v}_2'$, alors qu’il y a trois équations, les deux composantes de la quantité de mouvement et la conservation de l’énergie cinétique ; donc un morceau de plus de Il faut des données, généralement la direction de l’un des deux corps après la collision, qui dépend du point où les corps se touchent.
:::

::::teorema{#urto-elastico-masse-uguali titolo="Choc élastique oblique entre deux corps de même masse"}
Un corps de masse $m$ à vitesse $\vec{v}_1$ se heurte élastiquement à un corps de masse égale au repos, sans forces extérieures impulsives. Ensuite, si après la collision les deux corps se déplacent, leurs vitesses sont perpendiculaires :
$$
\vec{v}_1' \cdot \vec{v}_2' = 0 .
$$
Les vitesses $\vec{v}_1'$ et $\vec{v}_2'$ sont donc les jambes d’un triangle droit avec l’hypoténuse $\vec{v}_1$. Si le premier corps est dévié par un angle $\theta$, alors $v_1' = v_1 \cos\theta$ et $v_2' = v_1 \sin\theta$, et le second corps se déplace à un angle $\dfrac{\pi}{2} - \theta$ de l’autre côté de la direction initiale. Balles de billard après un tir de glissade séparé à angle droit à une bonne approximation.

::grafico{vettori="0,0,4,0,v₁;0,0,1,1.732,v₁';0,0,3,-1.732,v₂'" segmenti="1,1.732,4,0" xmin=-0.6 xmax=4.8 ymin=-2.2 ymax=2.4 uguale=1 titolo="Avec $v_1 = 4\,\mathrm{m/s}$ et la déviation $\theta = 60^\circ$, nous avons $v_1' = 2\,\mathrm{m/s}$ et $v_2' = 2\sqrt{3}\,\mathrm{m/s}$ à $30^\circ$ de l’autre côté ; le segment en tirets est $\vec{v}_2'$ placé avec sa queue à l’extrémité de $\vec{v}_1'$, et $\vec{v}_1' + \vec{v}_2' = \vec{v}_1$"}

:::dimostrazione
Les masses sont égales, donc en divisant par $m$ les équations pour la conservation de l’énergie cinétique et de la quantité de mouvement que nous obtenons
$$
\begin{cases}
\vec{v}_1 = \vec{v}_1' + \vec{v}_2' \\[6pt]
v_1^2 = v_1'^2 + v_2'^2
\end{cases}
$$
En prenant le produit scalaire de la première équation avec lui-même, nous avons $v_1^2 = v_1'^2 + v_2'^2 + 2\,\vec{v}_1' \cdot \vec{v}_2'$, et en comparant avec la deuxième équation nous obtenons $\vec{v}_1' \cdot \vec{v}_2' = 0$. Comme les deux vecteurs ne sont pas zéro, ils sont perpendiculaires.
:::
::::

## Théorème de König

:::definizione{#sistema-del-centro-di-massa titolo="Référentiel du centre de masse"}
Le **Référentiel du centre de masse** est le référentiel avec origine au centre de masse et des axes parallèles à ceux d’un référentiel inertiel ; il se déplace en mouvement translationnel avec la vitesse $\vec{v}_{cm}$. Par les transformations galiléennes, pour lesquelles nous nous référons au sujet en mouvement dans le plan, la vitesse de la particule $P_i$ dans ce référentiel est
$$
\vec{v}_i^{\,*} = \vec{v}_i - \vec{v}_{cm} .
$$
Dans le référentiel du centre de masse, la quantité de mouvement totale est nulle, puisque $\sum_i m_i\,\vec{v}_i^{\,*} = \vec{P} - M\,\vec{v}_{cm} = \vec{0}$. C’est pourquoi les collisions sont décrites simplement dans le référentiel du centre de masse ; en particulier, dans une collision élastique d’une dimension, chaque corps inverse sa vitesse $\vec{v}_i^{\,*}$ sans changer de norme.
:::

::::teorema{#teorema-di-konig titolo="Théorème de König pour l’énergie cinétique"}
Laisser un système de particules ont la masse totale $M$, avec centre de masse se déplaçant avec la vitesse $\vec{v}_{cm}$. Alors l’énergie cinétique du système est
$$
K = \frac{1}{2}\,M v_{cm}^2 + K^{*},
\qquad
K^{*} = \sum_i \frac{1}{2}\,m_i\,(v_i^{*})^2 ,
$$
où $K^{*}$ est l’énergie cinétique calculée dans le référentiel du centre de masse. L’énergie cinétique se divise en une partie en raison du mouvement global, comme si toute la masse était concentrée au centre de masse, et une partie en raison du mouvement par rapport au centre de masse. Le théorème est également utilisé pour le corps rigide, où $K^{*}$ est l’énergie cinétique rotationnelle, et nous nous référons au sujet de la dynamique du corps rigide.

:::dimostrazione
Nous remplaçons $\vec{v}_i = \vec{v}_{cm} + \vec{v}_i^{\,*}$ en $K = \sum_i \dfrac{1}{2}\,m_i\,\vec{v}_i \cdot \vec{v}_i$ et élargissons le produit scalaire :
$$
\begin{aligned}
K &= \sum_i \frac{1}{2}\,m_i\,\big( v_{cm}^2 + 2\,\vec{v}_{cm} \cdot \vec{v}_i^{\,*} + (v_i^{*})^2 \big) \\[6pt]
&= \frac{1}{2}\,M v_{cm}^2 + \vec{v}_{cm} \cdot \sum_i m_i\,\vec{v}_i^{\,*} + K^{*} .
\end{aligned}
$$
La somme $\sum_i m_i\,\vec{v}_i^{\,*}$ est la quantité de mouvement totale dans le référentiel du centre de masse, qui est zéro, donc le terme moyen disparaît et la revendication reste.
:::
::::

:::osservazione{#energia-disponibile-negli-urti titolo="Énergie susceptible d’être dissipée lors d’un choc"}
Dans une collision sans forces externes impulsives $\vec{v}_{cm}$ ne change pas, donc par le théorème de König le terme $\dfrac{1}{2}\,M v_{cm}^2$ est le même avant et après la collision, et la collision ne peut changer que $K^{*}$. Dans la collision parfaitement inélastique, les corps restent ensemble et au repos par rapport au centre de masse, donc $K^{*}$ après la collision est zéro ; par conséquent l’énergie dissipée est l’ensemble de la $K^{*}$ initiale et c’est la perte maximale possible. Pour deux corps, nous obtenons
$$
K^{*} = \frac{1}{2}\,\mu\,(v_1 - v_2)^2,
\qquad
\mu = \frac{m_1 m_2}{m_1 + m_2} ,
$$
où $\mu$ est appelé la **masse réduite** ; la formule coïncide avec la perte d’énergie de la collision parfaitement inélastique. Pour $m_1 = 1{,}0\,\mathrm{kg}$ à $3{,}0\,\mathrm{m/s}$ et $m_2 = 2{,}0\,\mathrm{kg}$ au repos, nous avons $K = 4{,}5\,\mathrm{J}$, $v_{cm} = 1{,}0\,\mathrm{m/s}$ et $\dfrac{1}{2}\,M v_{cm}^2 = 1{,}5\,\mathrm{J}$, donc $K^{*} = 3{,}0\,\mathrm{J}$.
:::

## Systèmes à masse variable et propulsion d’une fusée

::::teorema{#sistemi-a-massa-variabile titolo="Équation des systèmes à masse variable"}
Un corps de masse $M(t)$ se déplace avec la vitesse $\vec{v}$ et dans chaque intervalle $dt$ gagne ou perd la masse $|dM|$, qui a la vitesse $\vec{u}$ par rapport au corps. Soit $\vec{F}_{\mathrm{est}}$ soit le résultat des forces extérieures sur le corps. Alors
$$
M\,\frac{d\vec{v}}{dt} = \vec{F}_{\mathrm{est}} + \vec{u}\,\frac{dM}{dt} .
$$
Le terme $\vec{u}\,\dfrac{dM}{dt}$ a les dimensions d’une force et s’appelle **poussée**. Dans une fusée, les gaz partent en arrière avec la vitesse relative $u$, alors que $\dfrac{dM}{dt} < 0$, donc la poussée pointe vers l’avant et a la norme $u\,\left|\dfrac{dM}{dt}\right|$. Un wagon qui reçoit du sable tombant verticalement a $\dfrac{dM}{dt} > 0$ et $\vec{u} = -\vec{v}$, de sorte qu’il reste à vitesse constante une force externe $\vec{v}\,\dfrac{dM}{dt}$ est nécessaire.

:::dimostrazione
Nous appliquons le **théorème de l’impulsion** au système formé par le corps et la masse $|dM|$ échangée dans l’intervalle $dt$ ; les forces entre le corps et cette masse sont internes. Dans le cas où le corps gagne en masse ($dM > 0$), à l’époque $t$, la quantité de mouvement du système est $M\vec{v} + dM\,(\vec{v} + \vec{u})$, à l’époque $t + dt$, c’est $(M + dM)(\vec{v} + d\vec{v})$. Negling le produit $dM\,d\vec{v}$, qui est un infinitésimal de l’ordre supérieur, le changement est
$$
(M + dM)(\vec{v} + d\vec{v}) - M\vec{v} - dM\,(\vec{v} + \vec{u}) = M\,d\vec{v} - \vec{u}\,dM ,
$$
et, d’après le théorème de l’impulsion, elle est égale à $\vec{F}_{\mathrm{est}}\,dt$. Dans le cas où le corps perd de la masse ($dM < 0$), à l’époque $t$, la quantité de mouvement est $M\vec{v}$ et à l’époque $t + dt$, c’est $(M + dM)(\vec{v} + d\vec{v}) + (-dM)(\vec{v} + \vec{u})$, et le changement a la même expression $M\,d\vec{v} - \vec{u}\,dM$. Dans les deux cas, nous obtenons la réclamation en divisant par $dt$.
:::
::::

::::teorema{#equazione-del-razzo titolo="Équation de la fusée"}
Une fusée expulse du gaz à vitesse relative de norme constante $u$, dirigée en face du mouvement, et n’est pas soumise à des forces extérieures. Ensuite, si la masse passe de $M_i$ à $M_f$, la vitesse passe de $v_i$ à
$$
v_f = v_i + u \ln \frac{M_i}{M_f} .
$$
L’augmentation de la vitesse dépend uniquement de la vitesse des gaz d’échappement et du rapport de masse, et le rapport requis croît de façon exponentielle avec la vitesse requise, puisque $\dfrac{M_i}{M_f} = \exp\left(\dfrac{v_f - v_i}{u}\right)$. Avec $u = 2{,}5\,\mathrm{km/s}$ et $\dfrac{M_i}{M_f} = 4$, nous obtenons $v_f - v_i = 2{,}5 \ln 4\,\mathrm{km/s} \approx 3{,}5\,\mathrm{km/s}$ ; pour doubler cette valeur, le rapport de masse doit passer de $4$ à $16$. En présence de poids, pour un lancement vertical, le terme $-g\,t$ est ajouté, où $t$ est le temps de combustion.

:::dimostrazione
Dans la direction du mouvement, l’**équation des systèmes à masse variable** avec $\vec{F}_{\mathrm{est}} = \vec{0}$ et $u_x = -u$ donne $M\,\dfrac{dv}{dt} = -u\,\dfrac{dM}{dt}$. En divisant par $M$ et en intégrant par rapport au temps entre les instants initial et final, on obtient
$$
v_f - v_i = -u \int_{M_i}^{M_f} \frac{dM}{M} = -u\,(\ln M_f - \ln M_i) = u \ln \frac{M_i}{M_f} .
$$
:::
::::

:::richiamo{titolo="Intégration et changement de variable"}
Une primitive de $\dfrac{1}{x}$ pour $x > 0$ est $\ln x$ ; en outre, avec le changement de la variable $M = M(t)$, nous avons $\displaystyle\int_{t_1}^{t_2} \frac{1}{M(t)}\,\frac{dM}{dt}\,dt = \int_{M(t_1)}^{M(t_2)} \frac{dM}{M}$. Nous nous référons au sujet des intégrales dans l’analyse mathématique 1.
:::
