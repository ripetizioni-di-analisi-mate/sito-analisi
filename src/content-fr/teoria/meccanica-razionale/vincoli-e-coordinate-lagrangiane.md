---
titolo: "Liaisons, degrés de liberté et coordonnées de Lagrange"
sommario: "Écrire les équations de liaison d’un système mécanique, déterminer son nombre de degrés de liberté et choisir ses coordonnées de Lagrange. Distinguer déplacements possibles et déplacements virtuels et établir les réactions des liaisons usuelles."
---

## Configurations et liaisons

:::definizione{#configurazione titolo="Configuration d’un système"}
Soit un système de $N$ points matériels $P_1, \dots, P_N$. La **configuration** du système à un instant donné est l’ensemble ordonné des positions de ses points, repérées dans le référentiel fixe $(O; x, y, z)$ par les $3N$ coordonnées cartésiennes
$$
x_1,\, y_1,\, z_1,\; \dots,\; x_N,\, y_N,\, z_N .
$$
Si les points sont libres, chaque point de $\mathbb{R}^{3N}$ est une configuration du système. Un solide indéformable est un continuum de points, et pourtant il est identifié par un nombre fini de paramètres, puisque les distances mutuelles de ses points sont assignées.
:::

:::definizione{#vincolo titolo="Liaison et équation de liaison"}
Une **liaison** est une limitation, imposée a priori, sur les configurations que le système peut assumer ou sur les vitesses avec lesquelles ses points peuvent se déplacer. Une limitation des configurations est écrite sous la forme d’une **équation de liaison**
$$
f(P_1, \dots, P_N, t) = 0
$$
ou comme inégalité $f(P_1, \dots, P_N, t) \geq 0$, où $f$ est une fonction lisse des coordonnées des points et, éventuellement, du temps. Une limitation des vitesses est plutôt écrite comme une relation entre les coordonnées et leurs dérivées.

Un point forcé de se coucher sur le cercle du centre $O$ et le rayon $R$ du plan $Oxy$ satisfait à l’équation $x^2 + y^2 - R^2 = 0$, et deux points reliés par une tige rigide de longueur $\ell$ satisfont à $|P_2 - P_1|^2 - \ell^2 = 0$. Un point suspendu à une corde de longueur inextensible $\ell$ fixée à $O$ satisfait plutôt l’inégalité $\ell^2 - |P - O|^2 \geq 0$, car la corde empêche le point de s’éloigner de $O$ au-delà de $\ell$ et laisse libre de se rapprocher.
:::

## Classification des liaisons

:::definizione{#vincolo-olonomo titolo="Liaisons holonomes et non holonomes"}
Une liaison est **holonome** lorsqu’elle s’exprime par une relation entre les seules positions des points et le temps, c’est-à-dire par une équation ou une inéquation de la forme $f(P_1, \dots, P_N, t) = 0$ ou $f(P_1, \dots, P_N, t) \geq 0$. Une liaison portant sur les vitesses est **non holonome** si elle ne se ramène pas à une relation sur les positions seules, autrement dit si elle ne peut s’exprimer par la conservation d’une fonction des coordonnées et du temps pour tous les mouvements admissibles.

La distinction réside dans les configurations accessibles. Une liaison holonome réduit l’ensemble des configurations admissibles, alors qu’une liaison non holonome laisse toutes les configurations accessibles et limite seulement la façon des atteindre ; les roues d’une voiture empêchent le déplacement latéral instantané, et pourtant chaque position dans le stationnement est atteinte avec les manœuvres appropriées. Une liaison sur les vitesses qui peuvent être intégrées, comme le simple roulement d’un disque sur une droite, est une liaison holonome pour toutes les finalités. Les systèmes des sujets suivants, des équations fondamentales aux équations de Lagrange, sont supposés être holonomes.
:::

:::definizione{#vincolo-bilaterale titolo="Liaisons bilatérales et unilatérales"}
Une liaison est **bilatérale** lorsqu’elle est exprimée par une équation $f = 0$, et **unilatéral** lorsqu’elle est exprimée par une inégalité $f \geq 0$. Une articulation, une tige rigide et une manchon sont des liaisons bilatérales ; un simple appui, une corde inextensible et un stop sont des liaisons unilatérales.

Avec une liaison unilatérale, les configurations se divisent en deux familles. Dans les configurations **ordinaire** la stricte inégalité que détient $f > 0$, puis la liaison n’exerce aucune force ; dans les configurations **limite**, $f = 0$ tient, et ensuite la liaison agit comme la liaison bilatérale correspondante. Un point reposant sur un plan horizontal et soumis à son propre poids reste sur la limite $y = 0$, où le plan le soutient.
:::

:::definizione{#vincolo-fisso titolo="Liaison fixe et liaison mobile"}
Une liaison est **fixe**, ou indépendante du temps, lorsque son équation ne contient pas explicitement $t$, c’est-à-dire lorsque $\dfrac{\partial f}{\partial t} = 0$ ; c’est **mobile** lorsque $t$ apparaît explicitement. Un guide rectiligne immobile constitue une liaison fixe. Si ce même guide tourne autour de $O$ à la vitesse angulaire constante imposée $\omega$, il constitue une liaison mobile d’équation
$$
x \sin(\omega t) - y \cos(\omega t) = 0 .
$$
La distinction est importante dans la mécanique lagrangienne. Avec des liaisons fixes, l’énergie cinétique est une forme quadratique dans les vitesses généralisées et l’énergie mécanique est conservée sous une charge conservative, alors qu’avec des liaisons mobiles apparaissent les termes du premier degré et du degré zéro, comme on le voit dans le sujet sur les équations de Lagrange.
:::

:::definizione{#vincolo-liscio titolo="Liaison sans frottement et liaison avec frottement"}
Une liaison est **lisse**, ou sans frottement, lorsque la force qu’elle exerce sur le système est orthogonale à chaque déplacement autorisé par la liaison elle-même ; c’est **rugueux** lorsque cette force a également une composante le long des déplacements autorisés, c’est-à-dire lorsque la liaison exerce une friction. Un anneau qui glisse sans frottement sur un guide reçoit de lui une force orthogonale au guide ; un bloc reposant sur un sol rugueux reçoit également du plancher une force tangentale, qui s’oppose au glissement.

Sauf indication contraire, les liaisons sont supposées être lisses, car dans ce cas la force de la liaison a une direction connue et un seul scalaire inconnu.
:::

## Degrés de liberté et coordonnées de Lagrange

:::richiamo{titolo="Théorème des fonctions implicites"}
Soit $F : A \subseteq \mathbb{R}^{n+m} \to \mathbb{R}^m$ soit de classe $C^1$ sur le jeu ouvert $A$, que $F(u_0, w_0) = 0$ avec $u_0 \in \mathbb{R}^n$ et $w_0 \in \mathbb{R}^m$, et que la matrice jacobienne $\dfrac{\partial F}{\partial w}(u_0, w_0)$, de l’ordre $m$, soit inversible. Ensuite il existe un voisinage $U$ de $u_0$, un voisinage $W$ de $w_0$ et une fonction unique $g : U \to W$ de classe $C^1$ telle que, pour $(u, w) \in U \times W$, l’égalité $F(u, w) = 0$ tient si et seulement si $w = g(u)$. Voir le sujet sur les fonctions implicites de l’analyse mathématique 2.
:::

::::teorema{#gradi-di-liberta titolo="Degrés de liberté d’un système holonome"}
Laisser un système de points matériels $N$ être donné, sous réserve de liaisons holonomes bilatérales $m$
$$
f_\alpha(x_1, y_1, z_1, \dots, x_N, y_N, z_N, t) = 0 ,
\qquad \alpha = 1, \dots, m ,
$$
avec le $f_\alpha$ de la classe $C^1$ et avec la matrice jacobin $\Big( \dfrac{\partial f_\alpha}{\partial x_i} \Big)$, de lignes $m$ et de colonnes $3N$, de rang $m$ dans une configuration $\mathcal{C}_0$ admissible à l’instant $t_0$. Réglage
$$
n = 3N - m ,
$$
il existe alors un voisinage de $\mathcal{C}_0$ et de $n$ paramètres $q_1, \dots, q_n$ de sorte que les configurations admissibles de ce voisinage sont écrites
$$
P_i = P_i(q_1, \dots, q_n, t) ,
\qquad i = 1, \dots, N ,
$$
avec correspondance individuelle et avec fonctions de classe $C^1$. Le numéro $n$ est appelé le numéro de **degrés de liberté** du système.

Le nombre de paramètres à attribuer pour fixer la configuration est donc obtenu en soustrayant le nombre de liaisons indépendantes du nombre de coordonnées. Deux points du plan reliés par une tige rigide ont $N = 2$, $m = 1$ et donc $n = 4 - 1 = 3$ degrés de liberté, qui sont les deux coordonnées d’une extrémité et l’angle de la tige.

:::dimostrazione
L’hypothèse sur le rang indique que la matrice jacobin possède des colonnes linéairement indépendantes de $m$ dans la configuration $\mathcal{C}_0$. Soit $w = (w_1, \dots, w_m)$ indique les coordonnées $m$ correspondant à ces colonnes et $u = (u_1, \dots, u_n)$ les autres $n = 3N - m$. La matrice $\dfrac{\partial f}{\partial w}$ est donc inversible en $\mathcal{C}_0$, d’où le théorème implicite de la fonction s’applique au système $f(u, w, t) = 0$ et garantit l’existence d’un voisinage de $\mathcal{C}_0$ et d’une fonction $g$ de classe $C^1$ telle que dans ce voisinage les configurations admissibles sont toutes et seulement celles avec $w = g(u, t)$. Les coordonnées $n$ $u$ restent libres, car à chacune de leurs valeurs dans le voisinage il y a une seule et même configuration admissible ; l’une définit alors $q_h = u_h$ pour $h = 1, \dots, n$ et obtient la représentation de l’instruction, car les coordonnées de chaque point sont soit l’une des $u$ soit une composante de $g(u, t)$.
:::
::::

:::definizione{#coordinate-lagrangiane titolo="Coordonnées de Lagrange"}
Les paramètres $q_1, \dots, q_n$ qui identifient la configuration d’un système holonome avec $n$ degrés de liberté sont appelés **Coordonnées de Lagrange**, ou coordonnées libres, et leurs dérivées $\dot{q}_1, \dots, \dot{q}_n$ sont appelés **vitesses généralisées**. Les positions des points du système sont des fonctions connues des coordonnées de Lagrange et du temps, $P_i = P_i(q, t)$, et les vitesses sont obtenues en différenciant :
$$
\vec{v}_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\dot{q}_h + \frac{\partial P_i}{\partial t} .
$$
Le choix des coordonnées de Lagrange n’est pas unique, et il est fait de sorte que les positions des points ont l’expression la plus simple. Dans le plan, on utilise les angles que les tiges forment avec une direction fixe, les abscisses des points qui glissent sur des guides droites et les angles de rotation des disques. Avec ces coordonnées on écrit l’énergie cinétique et le potentiel, qui sont les données de départ des équations de Lagrange.
:::

:::osservazione{#gdl-corpo-rigido titolo="Degrés de liberté des solides indéformables et des liens"}
Un solide indéformable libre a $6$ degrés de liberté dans l’espace, qui sont les trois coordonnées de l’un de ses points et les trois angles d’Euler, et il a $3$ dans le plan, qui sont les deux coordonnées de l’un de ses points et l’angle de rotation. Une tige considérée comme un segment a $5$ degrés de liberté dans l’espace, parce que la rotation autour de son propre axe ne change pas la position de ses points.

Pour un système plan formé par des solides indéformables $c$, on part de $3c$ et soustrait les conditions scalaires imposées par les liaisons :
$$
\begin{aligned}
&\text{articulation au sol : } 2 , \qquad \text{articulation interne entre deux corps : } 2 , \\[4pt]
&\text{appui simple sur rouleaux } 1 , \qquad \text{encastrement au sol } 3 , \\[4pt]
&\text{coulisseau sur un guide fixe } 2 , \qquad \text{disque roulant sans glissement } 2 .
\end{aligned}
$$
Les deux conditions du disque roulant sont le contact avec le guide et l’absence de glissement. Deux tiges articulées l’une à l’autre, avec une articulation au sol au premier bout et un appui à rouleaux au second, ont un degré de liberté de $3 \cdot 2 - (2 + 2 + 1) = 1$. Le compte tient lorsque les liaisons sont indépendantes, c’est-à-dire lorsque la matrice jacobinienne a rang égal à leur nombre ; si elles ne sont pas, comme pour deux appuis à rouleaux qui empêchent le même déplacement, le nombre de degrés de liberté est plus grand que celui donné par le compte.
:::

## Systèmes plans usuels

:::esempio{#punto-su-una-curva titolo="Point sur une courbe et sur une surface"}
Un point limité à une courbe lisse et fixe du plan a un degré de liberté, et un paramètre de la courbe est pris comme la coordination lagrangienne. Pour la parabole de l’équation $y = \dfrac{x^2}{2a}$ on prend $q = x$, donc
$$
P - O = x\,\hat{\imath} + \frac{x^2}{2a}\,\hat{\jmath} ,
\qquad
\vec{v}_P = \dot{x}\,\Big( \hat{\imath} + \frac{x}{a}\,\hat{\jmath} \Big) .
$$
La vitesse est parallèle au vecteur $\hat{\imath} + \dfrac{x}{a}\,\hat{\jmath}$, qui est tangente à la courbe ; pour une liaison sans frottement, la réaction est alors parallèle à $-\dfrac{x}{a}\,\hat{\imath} + \hat{\jmath}$, qui est orthogonale à la tangente.

::struttura{linee="-3.5,3.06 -3,2.25 -2.5,1.56 -2,1 -1.5,0.56 -1,0.25 -0.5,0.06 0,0 0.5,0.06 1,0.25 1.5,0.56 2,1 2.5,1.56 3,2.25 3.5,3.06" punti="2,1,P,pieno" reazioni="2 1,-0.85,0.85,Φ" frecce="2,1,2.95,1.95,δP" titolo="Point sur un guide lisse : le déplacement virtuel $\delta P$ est tangent au guide, la réaction $\vec{\Phi}$ est orthogonale"}

Un point limité à une surface fixe a deux degrés de liberté. Sur la surface sphérique du centre $O$ et du rayon $R$, on prend la colatitude $\vartheta$ et la longitude $\varphi$, donc
$$
P - O = R\,\big( \sin\vartheta \cos\varphi\,\hat{\imath} + \sin\vartheta \sin\varphi\,\hat{\jmath} + \cos\vartheta\,\hat{k} \big) ,
$$
et la vitesse de la vitesse s’avère être $|\vec{v}_P| = R\,\sqrt{\dot{\vartheta}^2 + \dot{\varphi}^2 \sin^2\vartheta}$.
:::

:::esempio{#asta-su-due-guide titolo="Tige dont les extrémités se déplacent sur deux guides orthogonaux"}
Une tige $AB$ de longueur $\ell$ a la fin $A$ sur un guide vertical et la fin $B$ sur un guide horizontal, et les deux guides se rencontrent à $O$. La tige est un solide indéformable dans le plan, donc elle commence à trois degrés de liberté ; les deux appuis à rouleaux imposent $x_A = 0$ et $y_B = 0$, donc un degré de liberté reste. L’angle $\vartheta$ que la tige forme avec le guide horizontal est pris comme la coordination lagrangienne, et puis
$$
A - O = \ell \sin\vartheta\,\hat{\jmath} ,
\qquad
B - O = \ell \cos\vartheta\,\hat{\imath} ,
\qquad
G - O = \frac{\ell}{2}\,\big( \cos\vartheta\,\hat{\imath} + \sin\vartheta\,\hat{\jmath} \big) ,
$$
où $G$ est le point médian de la tige. Comme $|G - O| = \dfrac{\ell}{2}$ pour chaque $\vartheta$, le point médian se déplace le long du cercle du centre $O$ et du rayon $\dfrac{\ell}{2}$.

::struttura{nodi="A,0,3;B,4,0" aste="A-B" vincoli="A,carrello,180;B,carrello,270" linee="0,-0.4 0,4.2;-0.4,0 5,0" punti="2,1.5,G,centre de masse" etichette="3.45,0.28,ϑ" quote="A,B,ℓ,-0.9" titolo="Tige dont les extrémités glissent sur deux guides orthogonaux. Un degré de liberté, de coordonnée de Lagrange $\vartheta$"}
:::

:::esempio{#biella-manovella titolo="Mécanisme bielle-manivelle"}
La manivelle $OA$, de longueur $r$, tourne autour de l’articulation fixe $O$ ; la tige de connexion $AB$, de longueur $\ell > r$, est articulée à $A$ à l’autre extrémité et a la fin $B$ forcé à glisser sur le guide horizontal à travers $O$. Les deux solides indéformables donnent $3 \cdot 2 = 6$ et les liaisons imposent des conditions $2 + 2 + 1 = 5$, donc le système a un degré de liberté. L’angle $\vartheta$ de la manivelle est pris comme la coordonnée de Lagrange et la position de l’extrémité de la tige de connexion est obtenue à partir de l’équation $|B - A| = \ell$ :
$$
x_B = r \cos\vartheta + \sqrt{\ell^2 - r^2 \sin^2\vartheta} .
$$
L’angle $\varphi$ de la tige de connexion avec le guide n’est pas une coordination indépendante, puisque la condition $y_A = y_B + \ell \sin\varphi$ avec $y_B = 0$ donne $\sin\varphi = \dfrac{r}{\ell}\,\sin\vartheta$. Avec $\ell = 2r$ on obtient $x_B = 3r$ pour $\vartheta = 0$ et $x_B = r$ pour $\vartheta = \pi$, d’où la course de l’extrémité de la tige de connexion égale $2r$.

::struttura{nodi="O,0,0;A,0.75,1.3;B,3.45,0" aste="O-A;A-B" cerniere="A" vincoli="O,cerniera;B,carrello,270" linee="-0.6,0 4.4,0" quote="A,B,ℓ,-0.7" etichette="0.2,0.85,r;0.62,0.3,ϑ;3.05,0.3,φ" titolo="Mécanisme bielle-manivelle. Un degré de liberté, de coordonnée de Lagrange $\vartheta$"}
:::

:::esempio{#pendolo-doppio titolo="Pendule double"}
Deux tiges $OA$ et $AB$, de longueurs $\ell_1$ et $\ell_2$, sont articulées l’une à l’autre à $A$, et la tige $OA$ est articulée au point fixe $O$. Le compte donne $3 \cdot 2 - (2 + 2) = 2$ degrés de liberté. Les angles $\vartheta_1$ et $\vartheta_2$ que les deux tiges forment avec la verticale vers le bas sont pris comme coordonnées de Lagrange, par conséquent
$$
A - O = \ell_1\,\big( \sin\vartheta_1\,\hat{\imath} - \cos\vartheta_1\,\hat{\jmath} \big) ,
\qquad
B - A = \ell_2\,\big( \sin\vartheta_2\,\hat{\imath} - \cos\vartheta_2\,\hat{\jmath} \big) .
$$
Les deux angles sont indépendants, puisque chaque paire de valeurs identifie une configuration admissible. Le double pendule est l’exemple standard d’un système à deux degrés de liberté, et il se retrouve dans le sujet sur les équations Lagrange et dans celui sur les petites oscillations.

::struttura{nodi="O,0,0;A,1,-1.73;B,2.03,-2.96" aste="O-A;A-B" cerniere="A" vincoli="O,cerniera,90" tratteggi="0,0 0,-2.3;1,-1.73 1,-3.3" etichette="0.32,-1.05,ϑ_1;1.3,-2.6,ϑ_2" titolo="Double pendule : deux degrés de liberté, coordonnées de Lagrange $\vartheta_1$ et $\vartheta_2$"}
:::

## Roulement sans glissement et liaisons non holonomes

:::richiamo{titolo="Relation fondamentale de la cinématique du solide"}
Laisser un solide indéformable en mouvement et soit $\Omega$ et $P$ être deux de ses points. Puis il existe un vecteur $\vec{\omega}$, la vitesse angulaire, selon seulement l’instant et non sur les deux points, de sorte que
$$
\vec{v}_P = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega) .
$$
Dans le plan, le mouvement rigide dans le plan $Oxy$ est $\vec{\omega} = \dot{\vartheta}\,\hat{k}$, où $\vartheta$ est l’angle de rotation du solide, positif dans le sens antihoraire. Voir le sujet sur la cinématique du solide indéformable.
:::

::::teorema{#puro-rotolamento titolo="Roulement sans glissement d’un disque sur une droite"}
Un disque de rayon $R$ se déplace dans le plan $Oxy$ en contact avec la droite fixe $y = 0$ ; son centre a donc des coordonnées $C = (x_C, R)$ et sa rotation est mesurée par l’angle $\vartheta$, positif dans le sens antihoraire. La condition de **roulement sans glissement**, c’est-à-dire la condition que le point du disque en contact avec la droite ait une vitesse zéro, est écrite
$$
\dot{x}_C + R\,\dot{\vartheta} = 0 ,
$$
et il est équivalent à la liaison holonome
$$
x_C + R\,\vartheta = \text{constante} .
$$
Le disque qui roule sans glissement sur une droite a donc un degré de liberté, et soit $x_C$ ou $\vartheta$ est pris comme la coordination lagrangienne. Le signe dit qu’une rotation dans le sens antihoraire correspond à une avancée vers les abscisses négatives, en accord avec la convention sur les sens positifs. Si le disque roule à droite, $\dot{x}_C > 0$, alors $\dot{\vartheta} < 0$ et le disque tourne dans le sens horaire.

::struttura{cerchi="3,1.2,1.2" linee="-0.3,0 6,0" punti="3,1.2,C,centre de masse;3,0,H,centre" coppie="3 1.2,1,ϑ" tratteggi="0,-1.3 0,0.5" quote="0 0,3 0,x_C,0.9" etichette="3.3,0.6,R;-0.3,0.3,O" riferimento=0 titolo="Roulement du disque sans glissement : le point de contact $H$ a une vitesse zéro, donc $\dot{x}_C = -R\,\dot{\vartheta}$"}

:::dimostrazione
Le point du disque en contact avec la droite est $H = C - R\,\hat{\jmath}$. Le centre se déplace sur une droite parallèle à la droite, donc $\vec{v}_C = \dot{x}_C\,\hat{\imath}$. Par la formule fondamentale de la cinématique rigide, appliquée aux points $C$ et $H$ du disque,
$$
\vec{v}_H = \vec{v}_C + \dot{\vartheta}\,\hat{k} \wedge (H - C) = \dot{x}_C\,\hat{\imath} + \dot{\vartheta}\,\hat{k} \wedge (-R\,\hat{\jmath}) = \big( \dot{x}_C + R\,\dot{\vartheta} \big)\,\hat{\imath} ,
$$
où $\hat{k} \wedge \hat{\jmath} = -\hat{\imath}$ a été utilisé. La condition $\vec{v}_H = \vec{0}$ est donc équivalente à $\dot{x}_C + R\,\dot{\vartheta} = 0$. Le côté gauche est la dérivée de la fonction $x_C + R\,\vartheta$, donc la condition tient à chaque instant si et seulement si cette fonction est constante le long du mouvement, c’est-à-dire si et seulement si la liaison holonome de la proposition est satisfaite.
:::
::::

::::teorema{#slitta-anolonoma titolo="Liaison non holonome du traîneau"}
Une tige $AB$ se déplace dans le plan $Oxy$ et son extrémité $A$ est forcée d’avoir une vitesse parallèle à la tige, comme la lame d’un patin qui ne glisse pas latéralement. Poser $A = (x, y)$ et en dénotant par $\vartheta$ l’angle de la tige avec l’axe $x$, la liaison est écrite
$$
\dot{x} \sin\vartheta - \dot{y} \cos\vartheta = 0 ,
$$
et il n’est **pas** réductible à une relation entre $x$, $y$ et $\vartheta$, d’où la liaison est non holonome. Le système a trois coordonnées libres et deux degrés cinématiques de liberté, car dans chaque configuration les vitesses admissibles forment un sous-espace de dimension $2$ de l’espace des triples $(\dot{x}, \dot{y}, \dot{\vartheta})$.

:::dimostrazione
Le vecteur unitaire de la tige est $\cos\vartheta\,\hat{\imath} + \sin\vartheta\,\hat{\jmath}$, donc la vitesse $\vec{v}_A = \dot{x}\,\hat{\imath} + \dot{y}\,\hat{\jmath}$ est parallèle à la tige si et seulement si le déterminant disparaît,
$$
\dot{x} \sin\vartheta - \dot{y} \cos\vartheta = 0 ,
$$
qui est l’équation de l’énoncé. Supposons maintenant, pour contradiction, qu’il existe une fonction $f(x, y, \vartheta)$ de classe $C^2$ et une fonction $\lambda$ qui disparaît nulle part
$$
\lambda\,\big( \dot{x} \sin\vartheta - \dot{y} \cos\vartheta \big) = \frac{df}{dt} = \frac{\partial f}{\partial x}\,\dot{x} + \frac{\partial f}{\partial y}\,\dot{y} + \frac{\partial f}{\partial \vartheta}\,\dot{\vartheta}
$$
pour chaque triple $(\dot{x}, \dot{y}, \dot{\vartheta})$. L’équation des coefficients des trois vitesses obtient le système
$$
\begin{cases}
\dfrac{\partial f}{\partial x} = \lambda \sin\vartheta \\[8pt]
\dfrac{\partial f}{\partial y} = -\lambda \cos\vartheta \\[8pt]
\dfrac{\partial f}{\partial \vartheta} = 0
\end{cases}
$$
La troisième équation indique que les dérivées $\dfrac{\partial^2 f}{\partial \vartheta\,\partial x}$ et $\dfrac{\partial^2 f}{\partial \vartheta\,\partial y}$ sont nuls. Puisque $f$ est de classe $C^2$, les dérivées secondaires mixtes ne dépendent pas de l’ordre de dérivation, ce qui différencie les deux premières équations par rapport à $\vartheta$ on obtient
$$
\begin{cases}
\dfrac{\partial \lambda}{\partial \vartheta}\,\sin\vartheta + \lambda \cos\vartheta = 0 \\[8pt]
-\dfrac{\partial \lambda}{\partial \vartheta}\,\cos\vartheta + \lambda \sin\vartheta = 0
\end{cases}
$$
On multiplie la première équation par $\cos\vartheta$, la seconde par $\sin\vartheta$ et ajoute les deux équations ; les termes en $\dfrac{\partial \lambda}{\partial \vartheta}$ annulent et $\lambda\,(\cos^2\vartheta + \sin^2\vartheta) = 0$ restent, c’est-à-dire $\lambda = 0$. Ceci contredit l’hypothèse selon laquelle $\lambda$ n’est nulle part zéro, donc la fonction $f$ n’existe pas et la liaison n’est pas réductible à une relation entre les coordonnées.
:::
::::

:::osservazione{#disco-su-un-piano titolo="Disque roulant sur un plan horizontal"}
Un disque de rayon $R$ qui garde verticalement et roule sans glissement sur un plan horizontal est identifié par quatre paramètres : les coordonnées $x$ et $y$ du point de contact, l’angle $\psi$ que le plan du disque forme avec l’axe $x$ et l’angle de rotation correcte $\varphi$. Le roulement sans glissement impose alors les deux conditions
$$
\begin{cases}
\dot{x} + R\,\dot{\varphi} \cos\psi = 0 \\[4pt]
\dot{y} + R\,\dot{\varphi} \sin\psi = 0
\end{cases}
$$
qui sont non holonomes. En effet, le disque, en roulant vers l’avant à travers une longueur $s$, tournant un demi-tour sur la verticale à travers le point de contact, roulant à nouveau à travers $s$ et tournant un demi-tour vers l’arrière, retourne à l’initiale la configuration avec le même $\psi$ et avec $\varphi$ diminué de $\dfrac{2s}{R}$ ; puisque $s$ est arbitraire, aucune relation entre les quatre paramètres n’est conservée le long des mouvements admissibles. Le disque a donc quatre paramètres de configuration et deux degrés cinématiques de liberté, et le cas plan est récupéré en réglant la constante $\psi$.
:::

## Déplacements possibles et déplacements virtuels

:::definizione{#spostamento-possibile titolo="Déplacement possible"}
Soit le système être dans une configuration admissible à l’instant $t$. Un **déplacement possible** est l’ensemble des déplacements infinitésimaux
$$
dP_i = \vec{v}_i\,dt ,
\qquad i = 1, \dots, N ,
$$
où $(\vec{v}_1, \dots, \vec{v}_N)$ est un état de mouvement compatible avec les liaisons en l’instant $t$. Dans les coordonnées de Lagrange, différenciant $P_i = P_i(q, t)$,
$$
dP_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,dq_h + \frac{\partial P_i}{\partial t}\,dt .
$$
Le déplacement possible est celui que le système effectue dans un intervalle de temps infinitésimal, et il prend en compte le mouvement des liaisons à travers le terme $\dfrac{\partial P_i}{\partial t}\,dt$.
:::

:::definizione{#spostamento-virtuale titolo="Déplacement virtuel"}
Un **déplacement virtuel** du système dans la configuration et à l’instant considéré est un ensemble de vecteurs
$$
\delta P_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\delta q_h ,
\qquad i = 1, \dots, N ,
$$
avec $\delta q_1, \dots, \delta q_n$ arbitraire. Le déplacement virtuel est le déplacement compatible avec les liaisons considérées comme immobiles à l’instant $t$, c’est-à-dire avec le temps gelé, et il sert de déplacement d’essai pour l’écriture des conditions d’équilibre.

Les déplacements virtuels d’un système avec des liaisons bilatérales forment un espace vecteur de dimension $n$, puisque le $\delta q_h$ est arbitraire ; en particulier, si $(\delta P_i)$ est virtuel, il en est de même pour $(-\delta P_i)$. Avec une liaison unilatérale $f \geq 0$ dans la configuration de la frontière $f = 0$, les déplacements virtuels sont plutôt ceux qui satisfont à l’inégalité linéaire $\sum_i \operatorname{grad}_{P_i} f \cdot \delta P_i \geq 0$, et ils forment un demi-espace. Sur ces déplacements, le travail virtuel est construit, avec lequel les configurations d’équilibre sont trouvées dans le sujet sur le travail virtuel.
:::

::::teorema{#spostamenti-virtuali-e-vincoli titolo="Déplacements virtuels et équations de liaison"}
Qu’un système soit donné, sous réserve des liaisons holonomes bilatérales indépendantes $m$ $f_\alpha(P_1, \dots, P_N, t) = 0$. Ensuite, les déplacements virtuels dans la configuration et à l’instant considéré sont tous et seulement les solutions du système linéaire homogène
$$
\sum_{i=1}^{N} \operatorname{grad}_{P_i} f_\alpha \cdot \delta P_i = 0 ,
\qquad \alpha = 1, \dots, m ,
$$
où $\operatorname{grad}_{P_i} f_\alpha$ est le vecteur des dérivées de $f_\alpha$ par rapport aux coordonnées de $P_i$. De plus, si les liaisons sont fixées, les déplacements possibles coïncident avec les déplacements virtuels, jusqu’au facteur $dt$ ; si au moins une liaison est déplacée, les deux ensembles sont différents.

Le théorème donne la façon pratique de calculer les déplacements virtuels lorsque les coordonnées de Lagrange n’ont pas encore été choisies, car il suffit de différencier les équations de liaison en gardant le temps fixé.

:::dimostrazione
On substitue la représentation $P_i = P_i(q, t)$ aux équations de liaison, qui se révèlent satisfaire de façon identique dans $q$ et dans $t$. La différenciation par rapport à $q_h$ obtient
$$
\sum_{i=1}^{N} \operatorname{grad}_{P_i} f_\alpha \cdot \frac{\partial P_i}{\partial q_h} = 0 ,
\qquad h = 1, \dots, n .
$$
Un multiplie par $\delta q_h$ et des sommes sur $h$ ; par la définition du déplacement virtuel on obtient alors $\sum_i \operatorname{grad}_{P_i} f_\alpha \cdot \delta P_i = 0$, donc chaque déplacement virtuel satisfait le système linéaire. Inversement, le système linéaire a des équations indépendantes $3N$ et $m$, donc son espace de solution a dimension $3N - m = n$ ; puisque les déplacements virtuels forment un sous-espace de dimension $n$ contenu dans l’espace des solutions, les deux sous-espaces coïncident.

Pour la deuxième partie, on compare les deux expressions. Si les liaisons sont fixées, $P_i$ ne dépend pas explicitement de $t$, donc $\dfrac{\partial P_i}{\partial t} = \vec{0}$ et le déplacement possible $dP_i = \sum_h \dfrac{\partial P_i}{\partial q_h}\,dq_h$ est le déplacement virtuel avec $\delta q_h = dq_h$. Si au contraire une liaison se déplace, le déplacement possible contient le terme supplémentaire $\dfrac{\partial P_i}{\partial t}\,dt$, qui n’est pas zéro et qui n’est pas de la forme $\sum_h \dfrac{\partial P_i}{\partial q_h}\,\delta q_h$.
:::
::::

:::attenzione
Avec une liaison mobile, le déplacement virtuel n’est pas le déplacement que le système effectue. Un point $P$ glisse sur un guide droit qui tourne autour de $O$ avec une vitesse angulaire constante $\omega$ assignée et la distance $s = |P - O|$ est prise comme la coordination lagrangienne. Alors
$$
P - O = s\,\big( \cos(\omega t)\,\hat{\imath} + \sin(\omega t)\,\hat{\jmath} \big) ,
$$
d’où le déplacement virtuel est dirigé le long du guide,
$$
\delta P = \delta s\,\big( \cos(\omega t)\,\hat{\imath} + \sin(\omega t)\,\hat{\jmath} \big) ,
$$
alors que le déplacement possible est égal à
$$
dP = ds\,\big( \cos(\omega t)\,\hat{\imath} + \sin(\omega t)\,\hat{\jmath} \big) + s\,\omega\,dt\,\big( -\sin(\omega t)\,\hat{\imath} + \cos(\omega t)\,\hat{\jmath} \big)
$$
et a un élément orthogonal au guide, en raison de la rotation du guide lui-même. À l’instant $t = 0$, avec $s = 2\,\mathrm{m}$ et $\omega = 3\,\mathrm{rad/s}$, le déplacement virtuel est $\delta s\,\hat{\imath}$ et le déplacement possible est $ds\,\hat{\imath} + 6\,dt\,\hat{\jmath}$.

::struttura{nodi="O,0,0;P,3,1.5,-" linee="-0.4,-0.2 4.4,2.2" tratteggi="-0.3,-0.55 4,3.6" vincoli="O,cerniera" punti="3,1.5,P,pieno" frecce="3,1.5,4.1,2.05,δP;3,1.5,2.45,2.6,dP" coppie="1.3 0.65,1,ω" titolo="Point sur un guide tournant : $\delta P$ est le long du guide, le déplacement possible $dP$ a également le composant dû à la rotation"}
:::

## Liaisons idéales et réactions de liaison

:::definizione{#reazione-vincolare titolo="Réaction de liaison"}
Les forces agissant sur un système contraint sont divisées en forces **actif**, affectées comme fonctions des positions, des vitesses et du temps, et **réactions de liaison**, c’est-à-dire les forces avec lesquelles les liaisons agissent sur les points du système. La réaction que la liaison exerce sur le point $P_i$ est indiquée par $\vec{\Phi}_i$.

Les réactions de liaison sont inconnues du problème, car elles dépendent des forces actives et du mouvement. Ce que la liaison détermine a priori, c’est la direction dans laquelle la réaction peut agir.
:::

:::definizione{#vincolo-ideale titolo="Liaison idéale"}
Un système de liaisons est dit être **idéal**, ou parfait, lorsque le travail virtuel des réactions de liaison satisfait
$$
\delta L^{(v)} = \sum_{i=1}^{N} \vec{\Phi}_i \cdot \delta P_i \geq 0
$$
pour chaque déplacement virtuel du système. Si les liaisons sont bilatérales, alors avec $(\delta P_i)$ aussi $(-\delta P_i)$ est virtuel, et l’inégalité appliquée aux deux déplacements donne $\delta L^{(v)} = 0$.

La condition de liaison idéale est l’hypothèse sur laquelle le principe des travaux virtuels et les équations Lagrange, traitées dans les sujets correspondants, sont fondées, puisqu’elle élimine les réactions de liaison des équations d’équilibre et de mouvement. Les liaisons bilatérales lisses sont idéales, et le roulement sans glissement est pur, bien que le contact soit rugueux.
:::

::::teorema{#reazione-di-un-vincolo-liscio titolo="Réaction d’une liaison bilatérale sans frottement"}
Laisser un point $P$ être limité à la surface fixe et régulière de l’équation $f(P) = 0$, et laisser la liaison être lisse et bilatérale. Ensuite, la réaction de liaison est parallèle à $\operatorname{grad} f$, c’est-à-dire orthogonale à la surface :
$$
\vec{\Phi} = \Phi\,\frac{\operatorname{grad} f}{|\operatorname{grad} f|} ,
$$
avec $\Phi$ un scalaire inconnu. Il en va de même pour un point limité à une courbe fixe et lisse, avec la réaction orthogonale à la tangente. Le résultat réduit les inconnues de la réaction de trois à un, donc le mouvement d’un point sur une surface lisse est déterminé par les trois équations de Newton dans les inconnues données par les deux paramètres de la surface et par $\Phi$.

:::dimostrazione
La liaison est lisse et bilatérale, donc elle est idéale et le travail virtuel de la réaction est zéro, c’est-à-dire $\vec{\Phi} \cdot \delta P = 0$ pour chaque déplacement virtuel $\delta P$. La liaison est fixée, donc par le théorème sur les déplacements virtuels les déplacements virtuels sont tous les vecteurs $\delta P$ avec $\operatorname{grad} f \cdot \delta P = 0$, c’est-à-dire tous les vecteurs du plan tangent à la surface à $P$. Le vecteur $\vec{\Phi}$ est donc orthogonal pour chaque vecteur de ce plan, donc parallèle à $\operatorname{grad} f$.
:::
::::

:::osservazione{#reazioni-dei-vincoli-elementari titolo="Réactions exercées par les liaisons élémentaires"}
Dans les systèmes planes, les liaisons sans frottement les plus utilisées exercent les réactions suivantes, qui sont tirées dans le diagramme du corps libre du corps libéré de ses liaisons.

- **Appui simple**, unilatéral : force normale au plan, $\Phi_n \geq 0$, dirigée du plan vers le corps ; $\Phi_n = 0$ signale le détachement.
- **Appui à rouleaux** sur un guide, bilatéral : une force normale au guide, de l’un ou l’autre des signes.
- **articulation** fixe. Les deux composantes $\Phi_{Ax}$ et $\Phi_{Ay}$ s’appliquent à l’axe et le moment est nul car l’articulation laisse la rotation libre.
- **Encastrement**. Les deux composantes de la force et le moment de réaction $\Gamma_A$ interviennent car l’encastrement empêche également la rotation.
- **Coulisseau** sur un guide rectiligne. Il transmet une force normale au guide et un moment de réaction car seule la translation le long du guide reste libre.
- **corde** inextensible, liaison unilatérale. La force est dirigée le long de la corde vers le point d’attache et a pour intensité $T \geq 0$. La condition $T = 0$ indique que la corde est détendue.
- **Articulation intérieure** entre deux corps : deux forces opposées appliquées à l’articulation, par le principe d’action et de réaction.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" reazioni="A,1.2,0,Φ_Ax;A,0,1.2,Φ_Ay;B,0,1.2,Φ_B" titolo="Réactions d’une articulation et d’un appui à rouleaux : trois inconnus scalaires"}

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180" reazioni="A,1.2,0,Φ_Ax;A,0,1.2,Φ_Ay" coppie="0.9 0,1,Γ_A" titolo="Réactions d’un appui serré : deux éléments de force et le moment de réaction $\Gamma_A$"}
:::

:::teorema{#rotolamento-ideale titolo="Le roulement sans glissement est une liaison idéale"}
Un disque qui roule sans glissement sur un guide fixe reçoit du guide une réaction $\vec{\Phi}$ appliquée au point de contact $H$, avec un composant normal et un composant de friction tangentielle. Le travail virtuel de cette réaction est nul, d’où la liaison est idéale. En effet, le point du disque en contact a une vitesse zéro dans chaque état de mouvement compatible avec la liaison, et la liaison est fixe ; par conséquent son déplacement virtuel est zéro, $\delta H = \vec{0}$, et le travail virtuel est égal à $\vec{\Phi} \cdot \delta H = 0$. Le résultat découle du théorème sur le roulement sans glissement et du théorème sur les déplacements virtuels, et permet d’étudier les systèmes avec des disques qui roulent sans glissement avec les équations Lagrange, malgré la présence de friction.
:::

:::attenzione
Un contact brutal avec le glissement n’est pas une liaison idéale. Un bloc qui glisse sur un sol rugueux reçoit une force de frottement tangentiel $\vec{\Phi}_t$ en face du glissement, et le déplacement virtuel du point de contact est dirigé le long du sol ; le travail virtuel $\vec{\Phi}_t \cdot \delta P$ n’est donc pas zéro. Pour ces systèmes, la friction est traitée comme une force active assignée.
:::

## Frottement statique et loi de Coulomb-Morin

:::definizione{#attrito-statico titolo="Composante normale et composante de frottement"}
Laisser un corps en contact au point $A$ avec une surface fixe, de $\hat{n}$ normal au point de contact. La réaction de liaison se divise en **composante normale** et **composant tangentiel**, appelée la force de frottement :
$$
\vec{\Phi} = \Phi_n\,\hat{n} + \vec{\Phi}_t ,
\qquad
\Phi_n = \vec{\Phi} \cdot \hat{n} ,
\qquad
\vec{\Phi}_t = \vec{\Phi} - \Phi_n\,\hat{n} .
$$
Le contact est unilatéral, donc $\Phi_n \geq 0$, avec le sens de $\hat{n}$ choisi de la surface vers le corps. Le composant de frottement est zéro pour un contact lisse et différent de zéro pour un contact rugueux.
:::

::::teorema{#coulomb-morin titolo="Loi de Coulomb-Morin et cône de frottement"}
Laisser un corps se reposer au contact d’une surface rugueuse fixe, et soit $f_s > 0$ le **coefficient de frottement statique** de la paire de matériaux en contact. Le repos est compatible avec le contact si et seulement si
$$
|\vec{\Phi}_t| \leq f_s\,\Phi_n ,
$$
et cette condition est équivalente à la condition géométrique que la réaction $\vec{\Phi}$ appartient au **cône de frottement**, c’est-à-dire au cône du sommet $A$, axe $\hat{n}$ et demi-ouverture
$$
\rho = \arctan f_s ,
$$
"L’angle de frottement". Lorsque l’égalité tient le contact est à la limite de glisser. La loi limite la direction de la réaction et ne la détermine pas, donc dans le plan les inconnus restent deux et ils sont obtenus à partir des équations d’équilibre, traitées dans le sujet sur la statique du point et des systèmes.

::struttura{linee="-0.3,0 6.3,0;3,0 1.4,2.8;3,0 4.6,2.8" tratteggi="3,0 3,3.1" reazioni="3 0,-0.5,1.4,Φ" etichette="3.22,1.95,ρ;2.8,2.95,n" punti="3,0,A,pieno" titolo="Cône de friction de demi-ouverture $\rho = \arctan f_s$ : le repos est possible si et seulement si $\vec{\Phi}$ se trouve à l’intérieur du cône"}

:::dimostrazione
Soit $\phi \in \Big[ 0, \dfrac{\pi}{2} \Big)$ indiquer l’angle que la réaction $\vec{\Phi}$ forme avec le $\hat{n}$ normal, un angle défini par $\Phi_n > 0$. De la décomposition de la réaction, il s’ensuit que
$$
\tan\phi = \frac{|\vec{\Phi}_t|}{\Phi_n} .
$$
La fonction tangente augmente strictement sur $\Big[ 0, \dfrac{\pi}{2} \Big)$, d’où l’inégalité $\tan\phi \leq f_s = \tan\rho$ tient si et seulement si $\phi \leq \rho$, c’est-à-dire si et seulement si $\vec{\Phi}$ se trouve à l’intérieur du cône de l’axe $\hat{n}$ et de la moitié de l’ouverture $\rho$. Multiplier l’inégalité $\tan\phi \leq f_s$ par $\Phi_n > 0$ on obtient finalement $|\vec{\Phi}_t| \leq f_s\,\Phi_n$, donc les deux conditions sont équivalentes.
:::
::::

:::esempio{#blocco-su-piano-inclinato titolo="Solide en appui sur un plan incliné rugueux"}
Un corps de masse $m$ repose sur un plan incliné par l’angle $\alpha$ à l’horizontale, avec un coefficient de frottement statique $f_s$, et les seules forces actives sont le poids et la réaction du plan. L’équilibre du corps exige que la réaction soit opposée au poids, donc ses composants sont égaux
$$
\Phi_n = m g \cos\alpha ,
\qquad
|\vec{\Phi}_t| = m g \sin\alpha .
$$
La loi de Coulomb-Morin donne alors $m g \sin\alpha \leq f_s\,m g \cos\alpha$, c’est-à-dire,
$$
\tan\alpha \leq f_s .
$$
La masse ne doit pas être contenue dans l’état, d’où la masse du corps reste au repos pour chaque masse si et seulement si l’inclinaison ne dépasse pas l’angle de frottement $\rho = \arctan f_s$. Avec $f_s = 0.5$ on obtient $\alpha \leq 26.57^\circ$. Le même résultat est lu sur le cône de frottement, car la réaction est opposée au poids et forme l’angle $\alpha$ avec la normale au plan.
:::
