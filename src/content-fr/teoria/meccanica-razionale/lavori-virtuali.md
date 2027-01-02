---
titolo: "Travail virtuel, potentiel et équilibre"
sommario: "Calculer le travail d’une force, le potentiel des forces conservatives et les composantes généralisées des forces. Utiliser le principe des travaux virtuels pour déterminer les configurations d’équilibre d’un système soumis à des liaisons et calculer les réactions de liaison."
---

## Travail d’une force

:::richiamo{titolo="Intégrale curviligne d’un champ de vecteurs"}
Soient $\vec{F}$ un champ vectoriel continu et $\gamma$ une courbe régulière d’extrémités $P_1$ et $P_2$, donnée par le paramétrage $P(u)$ avec $u \in [u_1, u_2]$. L’intégrale curviligne de $\vec{F}$ le long de $\gamma$ vaut
$$
\int_\gamma \vec{F} \cdot dP = \int_{u_1}^{u_2} \vec{F}\big(P(u)\big) \cdot \frac{dP}{du}\,du ,
$$
et sa valeur ne dépend pas de la paramétrisation choisie, à condition que la direction de déplacement reste la même. Voir le chapitre consacré aux intégrales curvilignes et aux formes différentielles en Analyse 2.
:::

:::definizione{#lavoro-di-una-forza titolo="Travail d’une force"}
Soit $\vec{F}$ soit une force appliquée au point $P$ et que $dP$ soit le déplacement infinitésimal de son point d’application. Le **travail élémentaire** de la force est le produit scalaire
$$
dL = \vec{F} \cdot dP .
$$
Le travail élémentaire est positif lorsque la force et le déplacement forment un angle aigu, zéro lorsque les deux vecteurs sont orthogonaux et négatifs lorsque l’angle est obtus. Si le point d’application se déplace le long de la courbe $\gamma$ de la position $P_1$ à la position $P_2$, le **travail** de la force le long de $\gamma$ est
$$
L = \int_\gamma \vec{F} \cdot dP ,
$$
mesurée en joules, avec $1\,\mathrm{J} = 1\,\mathrm{N}\,\mathrm{m}$. Pour une force constante, l’intégrale dépend uniquement des paramètres, donc $L = \vec{F} \cdot (P_2 - P_1)$. Le poids $-mg\,\hat{\jmath}$ d’une particule qui passe de la hauteur $y_1$ à la hauteur $y_2$ fait donc le travail $mg\,(y_1 - y_2)$, positif lorsque la particule descend.

::struttura{linee="0,0 0.8,0.55 1.6,0.9 2.4,1.1 3.2,1.25 4,1.5" punti="2.4,1.1,P" forze="2.4 1.1,1,0.75,F" frecce="2.4,1.1,3.18,1.25,dP" etichette="0.05,-0.4,P_1;4.05,1.75,P_2" titolo="Le travail élémentaire $dL = \vec{F} \cdot dP$ dépend de l’angle entre la force et le déplacement du point d’application"}

:::

:::definizione{#lavoro-di-un-sistema-di-forze titolo="Travail et puissance d’un système de forces"}
Que le système matériel soit mis en œuvre par les forces $\vec{F}_1, \dots, \vec{F}_n$, appliquées respectivement aux points $P_1, \dots, P_n$. Le **travail élémentaire du système de forces** est la somme des travaux élémentaires,
$$
dL = \sum_{i=1}^{n} \vec{F}_i \cdot dP_i ,
$$
et la **puissance** du système de force est
$$
\Pi = \sum_{i=1}^{n} \vec{F}_i \cdot \vec{v}_{P_i} ,
$$
pour que $dL = \Pi\,dt$ et la puissance soient mesurées en watts. Un couple de moment $\mathcal{M}\,\hat{k}$ appliqué à un solide indéformable qui tourne à vitesse angulaire $\dot{\vartheta}\,\hat{k}$ a la puissance $\mathcal{M}\,\dot{\vartheta}$ et le travail élémentaire $\mathcal{M}\,d\vartheta$, parce que son résultat est zéro et son moment est le même par rapport à chaque pôle.
:::

## Forces conservatives et potentiel

:::definizione{#forza-conservativa titolo="Force conservative et potentiel"}
Soit $\vec{F}(P)$ soit une force qui dépend uniquement de la position de son point d’application, définie sur une région connectée $D$ de l’espace. La force est **conservative** s’il existe une fonction $U : D \to \mathbb{R}$, appelée **potentiel**, de telle sorte que
$$
\vec{F} = \operatorname{grad} U .
$$
Tout au long de la mécanique analytique, cette convention est adoptée, avec le signe plus devant le gradient, et la fonction $V = -U$ est appelée l’**énergie potentielle**, de sorte que $\vec{F} = -\operatorname{grad} V$ ; l’énergie mécanique d’un système est $E = T + V$, où $T$ est l’énergie cinétique. Le potentiel est déterminé jusqu’à une constante additive, puisque deux fonctions avec le même gradient sur une région connectée diffèrent par une constante. La constante est éliminée sans conséquences, car le travail et les configurations d’équilibre dépendent uniquement des dérivées de $U$.
:::

::::teorema{#lavoro-di-una-forza-conservativa titolo="Travail d’une force conservative"}
Soit $\vec{F} = \operatorname{grad} U$ soit une force conservative sur la région $D$ et que $\gamma \subset D$ soit une courbe régulière avec les paramètres $P_1$ et $P_2$. Alors
$$
L = U(P_2) - U(P_1) = V(P_1) - V(P_2) ,
$$
Par conséquent, le travail dépend uniquement de la position initiale et de la position finale, et non de la courbe parcourue ; sur une courbe fermée, le travail est donc nul. Une fois le potentiel connu, on obtient le travail sans calculer l’intégrale curviligne. La force élastique de la constante $k$ qui tire une particule vers l’origine a un potentiel $U = -\dfrac{1}{2}\,k\,r^2$, où $r$ est la distance de l’origine ; son travail de $r_1 = \ell$ à $r_2 = 2\ell$ est donc $-\dfrac{3}{2}\,k\,\ell^2$, quel que soit le chemin suivi.

:::dimostrazione
Soit $P(u)$, avec $u \in [u_1, u_2]$, soit une paramétrisation régulière de $\gamma$, avec $P(u_1) = P_1$ et $P(u_2) = P_2$. La fonction composite $u \mapsto U\big(P(u)\big)$ est différentiable et, par la règle de la chaîne,
$$
\frac{d}{du}\,U\big(P(u)\big) = \operatorname{grad} U\big(P(u)\big) \cdot \frac{dP}{du} = \vec{F}\big(P(u)\big) \cdot \frac{dP}{du} .
$$
L’intégrande du travail est donc la dérivée de $U\big(P(u)\big)$. D’après le théorème fondamental de l’analyse,
$$
L = \int_{u_1}^{u_2} \frac{d}{du}\,U\big(P(u)\big)\,du = U(P_2) - U(P_1) .
$$
L’expression obtenue ne contient que les paramètres, donc le travail ne dépend pas de la courbe ; si $P_2 = P_1$ la différence est zéro.
:::
::::

:::osservazione{#potenziale-di-un-sistema titolo="Potentiel d’un système de forces"}
Soit $\vec{F}_1, \dots, \vec{F}_n$ soit une force conservative avec des potentiels $U_1, \dots, U_n$. Le travail élémentaire du système de force est la somme des travaux élémentaires, d’où le système de force global est conservateur et son potentiel est
$$
U = \sum_{i=1}^{n} U_i .
$$
Pour un système composé de tiges, disques, particules et ressorts, on écrit donc un terme pour le poids de chaque corps et un terme pour chaque ressort. La résistance visqueuse $-h\,\vec{v}$ n’est pas conservatrice, car elle n’est pas une fonction de position seule.
:::

## Potentiels usuels

Les trois potentiels qui suivent couvrent presque tous les systèmes de force des exercices.

::::teorema{#potenziale-del-peso titolo="Potentiel du poids"}
Laisser un système matériel avoir la masse totale $M$ et le centre de masse $G$, soumis au champ gravitationnel $-g\,\hat{\jmath}$ avec $\hat{\jmath}$ verticale et pointant vers le haut. Le poids du système est conservatif et a un potentiel
$$
U = -M g\,y_G ,
$$
où $y_G$ est la hauteur du centre de masse, et l’énergie potentielle $V = M g\,y_G$. Pour écrire le potentiel du poids, il suffit donc d’avoir la hauteur du centre de masse en fonction des coordonnées généralisées. Une tige homogène de masse $m$ et de longueur $\ell$, articulée à l’origine et inclinée par l’angle $\vartheta$ par rapport à la verticale descendante, a son centre de masse au point médian, à la hauteur $y_G = -\dfrac{\ell}{2}\cos\vartheta$, donc $U = \dfrac{m g \ell}{2}\cos\vartheta$.

::struttura{nodi="O,0,0;A,1.6,-2.2" aste="O-A" vincoli="O,cerniera,90" punti="0.8,-1.1,G,centre de masse" tratteggi="0,0 0,-2.6;-1.1,-1.1 0.8,-1.1" forze="0.8 -1.1,0,-0.9,mg" etichette="0.32,-1,ϑ;-1.45,-1.1,y_G" titolo="Le potentiel du poids d’une tige dépend uniquement de la hauteur $y_G$ du centre de masse"}

:::dimostrazione
Le poids du point $P_i$ de la masse $m_i$ est $-m_i g\,\hat{\jmath}$ et la fonction $-m_i g\,y_i$ a un gradient $-m_i g\,\hat{\jmath}$, donc le poids de chaque point est conservatif avec le potentiel $-m_i g\,y_i$. Par l’additivité des potentiels d’un système de forces
$$
U = -g \sum_{i=1}^{N} m_i\,y_i .
$$
La définition du centre de masse donne $M\,y_G = \sum_i m_i\,y_i$, comme vu dans le sujet sur la géométrie de masse ; par substitution donne $U = -M g\,y_G$. Pour un système continu, la somme est intégrale et l’argument est le même.
:::
::::

::::teorema{#potenziale-della-molla titolo="Potentiel d’un ressort"}
Un **ressort idéal** de raideur $k$ et de longueur à vide $\ell_0$, dont les extrémités sont aux points $A$ et $B$ du système, exerce sur $A$ la force
$$
\vec{F}_A = -k\,(\ell - \ell_0)\,\frac{A - B}{\ell} ,
\qquad
\ell = |A - B| ,
$$
et sur $B$, la force opposée. La paire de forces est conservatrice avec un potentiel
$$
U = -\frac{1}{2}\,k\,(\ell - \ell_0)^2 ,
$$
une fonction de la distance $\ell$ entre les extrémités. Dans les exercices on calcule $\ell$ en fonction des coordonnées généralisées et des substituts. Pour $\ell_0 = 0$, le potentiel devient $U = -\dfrac{1}{2}\,k\,\ell^2$. La même expression s’applique si l’une des deux extrémités est fixe car le travail de la force exercée au point fixe est alors nul.

::struttura{nodi="A,0,0;B,4,0" linee="0,0 0.5,0 0.75,0.35 1.25,-0.35 1.75,0.35 2.25,-0.35 2.75,0.35 3.25,-0.35 3.5,0 4,0" forze="A,0.95,0,F_A;B,-0.95,0,F_B" quote="A,B,ℓ,1" etichette="2,0.75,k" titolo="Ressort de la constante $k$ entre les points $A$ et $B$ : le potentiel $U = -\dfrac{1}{2}\,k\,(\ell - \ell_0)^2$ dépend uniquement de la distance $\ell$"}

:::dimostrazione
Définit $\vec{w} = A - B$, de sorte que $\ell = |\vec{w}|$ et $\vec{F}_A = -k\,\dfrac{\ell - \ell_0}{\ell}\,\vec{w}$. Le travail élémentaire de la paire de forces est
$$
dL = \vec{F}_A \cdot dA + \vec{F}_B \cdot dB = -k\,\frac{\ell - \ell_0}{\ell}\,\vec{w} \cdot (dA - dB) = -k\,\frac{\ell - \ell_0}{\ell}\,\vec{w} \cdot d\vec{w} ,
$$
depuis $\vec{F}_B = -\vec{F}_A$ et $dA - dB = d\vec{w}$. De l’égalité $\vec{w} \cdot \vec{w} = \ell^2$, différenciée, il s’ensuit que $\vec{w} \cdot d\vec{w} = \ell\,d\ell$, par conséquent
$$
dL = -k\,(\ell - \ell_0)\,d\ell = d\!\left[ -\frac{1}{2}\,k\,(\ell - \ell_0)^2 \right] .
$$
Le travail élémentaire est donc la différence de la fonction $-\dfrac{1}{2}\,k\,(\ell - \ell_0)^2$, qui est donc le potentiel de la paire de forces élastiques.
:::
::::

:::teorema{#potenziale-forza-centrale titolo="Potentiel d’une force centrale"}
Soit $O$ un point fixe, soit $r = |P - O|$ et laissez $\hat{u} = \dfrac{P - O}{r}$. Une force de la forme $\vec{F} = f(r)\,\hat{u}$, avec $f$ continu, est appelée **central** et est conservatrice avec un potentiel primitive de $f$,
$$
U(r) = \int f(r)\,dr ,
$$
depuis $\operatorname{grad} U(r) = U'(r)\,\operatorname{grad} r = f(r)\,\hat{u}$. La force élastique qui se replie vers $O$ a $f(r) = -k\,r$, donc $U = -\dfrac{1}{2}\,k\,r^2$ ; l’attraction gravitationnelle d’une masse $M$ placée à $O$ a $f(r) = -\dfrac{G\,m\,M}{r^2}$, donc $U = \dfrac{G\,m\,M}{r}$. Ces potentiels sont utilisés dans la dynamique d’une particule pour des mouvements conservateurs unidimensionnels et pour des mouvements képleriens.
:::

:::esempio{titolo="Potentiel d’une tige reliée à un ressort"}
Une tige homogène $OA$, de masse $m$ et de longueur $\ell$, est articulée à l’origine $O$ et se déplace dans le plan vertical $Oxy$. Un ressort de longueur à vide constante $k$ et zéro relie la fin $A$ au point fixe $B = (0, \ell)$. L’angle $\vartheta$ entre la tige et la verticale descendante, mesuré dans le sens antihoraire, est pris comme la coordonnée généralisée, de sorte que
$$
A - O = \ell\,(\sin\vartheta\,\hat{\imath} - \cos\vartheta\,\hat{\jmath}) ,
\qquad
y_G = -\frac{\ell}{2}\cos\vartheta .
$$
La longueur du ressort est obtenue à partir du carré de la distance,
$$
\ell_{AB}^{\,2} = \ell^2\sin^2\vartheta + (-\ell\cos\vartheta - \ell)^2 = \ell^2\,(2 + 2\cos\vartheta) ,
$$
en ajoutant le potentiel du poids et celui du ressort,
$$
U(\vartheta) = \frac{m g \ell}{2}\cos\vartheta - \frac{1}{2}\,k\,\ell^2\,(2 + 2\cos\vartheta) = \left( \frac{m g \ell}{2} - k\,\ell^2 \right)\cos\vartheta - k\,\ell^2 .
$$
Le dernier terme est constant et peut être écarté. Le système réapparaît dans les configurations d’équilibre et dans le calcul de la réaction de l’articulation.

::struttura{nodi="O,0,0;A,1.3,-1.8;B,0,2.2" aste="O-A" vincoli="O,cerniera,90" punti="0.65,-0.9,G,centre de masse" linee="0.00,2.20 0.12,1.82 0.40,1.69 0.11,1.14 0.66,0.88 0.37,0.33 0.93,0.07 0.64,-0.48 1.19,-0.74 0.90,-1.29 1.18,-1.42 1.30,-1.80" tratteggi="0,0 0,-2.2" forze="0.65 -2.35,0,-0.6,mg" etichette="0.3,-0.85,ϑ;1.25,0.8,k" titolo="Articulation à $O$ avec ressort entre $A$ et le point fixe $B = (0, \ell)$"}

:::

## Déplacements virtuels et travail virtuel

:::richiamo{titolo="Déplacements virtuels"}
Soit un système avoir des liaisons holonomes, avec $n$ degrés de liberté et des coordonnées généralisées $q_1, \dots, q_n$, de sorte que la position de chacun de ses points est $P_i = P_i(q_1, \dots, q_n, t)$. Le **déplacement virtuel** du point $P_i$ à partir d’une configuration donnée est
$$
\delta P_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\delta q_h ,
$$
où le temps est fixé et les variations $\delta q_h$ sont arbitraires et indépendantes si les liaisons sont bilatérales. Avec des liaisons fixes, les déplacements virtuels coïncident avec les déplacements possibles, alors qu’avec des liaisons mobiles, les deux familles sont différentes. Voir le sujet sur les liaisons et les coordonnées généralisées.
:::

:::definizione{#lavoro-virtuale titolo="Travail virtuel"}
Soit $\vec{F}_1, \dots, \vec{F}_N$ soit un système de forces appliqué aux points $P_1, \dots, P_N$ d’un système contraint. Le **travail virtuel** du système de force, par rapport à un déplacement virtuel fixe, est
$$
\delta L = \sum_{i=1}^{N} \vec{F}_i \cdot \delta P_i .
$$
Les forces sont évaluées dans la configuration à partir de laquelle on commence, donc $\delta L$ est une fonction linéaire des variations $\delta q_h$. On distingue les **forces actives**, connues en fonction de la configuration, et les **réactions de liaison**, qui sont inconnues. Leurs travaux virtuels se notent respectivement $\delta L^{(a)}$ et $\delta L^{(v)}$.

::struttura{nodi="A,0,2.4;B,3.2,0" aste="A-B" vincoli="A,carrello,180;B,carrello" linee="0,-0.2 0,3.1;-0.3,0 4.1,0" tratteggi="0,1.9 3.6,0" punti="1.6,1.2,G,centre de masse" frecce="0,2.4,0,1.9,δA;3.2,0,3.62,0,δB" titolo="Déplacement virtuel d’une tige avec ses extrémités sur deux guides : la configuration en tirets est celle déplacée"}

:::

:::definizione{#componenti-lagrangiane titolo="Composantes généralisées du système de forces"}
Soit un système avoir des liaisons holonomes avec des coordonnées généralisées $q_1, \dots, q_n$. En remplaçant les déplacements virtuels des points d’application dans l’expression du travail virtuel, on obtient
$$
\delta L = \sum_{i=1}^{N} \vec{F}_i \cdot \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\delta q_h = \sum_{h=1}^{n} Q_h\,\delta q_h ,
$$
où le numéro
$$
Q_h = \sum_{i=1}^{N} \vec{F}_i \cdot \frac{\partial P_i}{\partial q_h}
$$
est appelé la **composante généralisée du système de forces** relatif à la coordonnée $q_h$. Le travail virtuel est ainsi écrit comme une somme de termes $n$, un pour chaque degré de liberté, et le $Q_h$ sont les quantités qui apparaissent dans les équations d’équilibre et dans les équations de Lagrange. Si $q_h$ est un angle, le $Q_h$ correspondant a les dimensions d’un moment ; si $q_h$ est une longueur, il a les dimensions d’une force.
:::

::::teorema{#componenti-lagrangiane-conservative titolo="Les composantes généralisées d’un système de force conservateur"}
Que le système de force active soit conservatif, avec un potentiel $U$, et que les liaisons soient fixées, de sorte que le potentiel, exprimé dans les coordonnées généralisées, soit la fonction $U(q_1, \dots, q_n)$. Alors
$$
Q_h = \frac{\partial U}{\partial q_h} ,
\qquad h = 1, \dots, n .
$$
Les composants lagrangien sont donc obtenus en différenciant une fonction unique, ce qui fait du potentiel l’outil le plus rapide pour écrire les équations d’équilibre d’un système conservatif.

:::dimostrazione
Soit $U$ soit le potentiel du système de force en fonction des positions des points, de sorte que $\vec{F}_i = \operatorname{grad}_{P_i} U$. La fonction composite $U\big(P_1(q), \dots, P_N(q)\big)$ est différenciée par rapport à $q_h$ par la règle de chaîne,
$$
\frac{\partial U}{\partial q_h} = \sum_{i} \operatorname{grad}_{P_i} U \cdot \frac{\partial P_i}{\partial q_h} = \sum_{i} \vec{F}_i \cdot \frac{\partial P_i}{\partial q_h} = Q_h .
$$
:::
::::

::::teorema{#lavoro-virtuale-di-un-rigido titolo="Travail virtuel d’un système de forces sur un solide indéformable"}
Que le corps soit rigide, que $\Omega$ soit l’un de ses points et que $\delta\vec{\vartheta}$ soit la rotation virtuelle infinitésimale. Les déplacements virtuels des points du solide indéformable sont
$$
\delta P = \delta\Omega + \delta\vec{\vartheta} \wedge (P - \Omega) ,
$$
et le travail virtuel d’un système de forces avec résultat $\vec{R}$ et le moment résultant $\vec{M}_\Omega$ est
$$
\delta L = \vec{R} \cdot \delta\Omega + \vec{M}_\Omega \cdot \delta\vec{\vartheta} .
$$
Le travail virtuel sur un solide indéformable dépend donc des forces uniquement par $\vec{R}$ et $\vec{M}_\Omega$, donc deux systèmes de forces équivalents font le même travail virtuel. Dans le plan, avec $\delta\vec{\vartheta} = \delta\vartheta\,\hat{k}$, l’expression devient $\delta L = \vec{R} \cdot \delta\Omega + M_\Omega\,\delta\vartheta$ : pour une tige qui tourne autour de l’articulation fixe $\Omega$ on a $\delta\Omega = \vec{0}$ et $\delta L = M_\Omega\,\delta\vartheta$.

:::dimostrazione
La formule pour les déplacements virtuels d’un solide indéformable découle de la formule fondamentale de la cinématique du solide indéformable, multipliée par l’intervalle de temps et avec le temps maintenu fixe ; voir le sujet sur la cinématique d’un solide indéformable. En reportant cette expression dans celle du travail virtuel, on obtient
$$
\delta L = \sum_{i} \vec{F}_i \cdot \delta\Omega + \sum_{i} \vec{F}_i \cdot \big( \delta\vec{\vartheta} \wedge (P_i - \Omega) \big) .
$$
La première somme est $\vec{R} \cdot \delta\Omega$. Dans la seconde, on utilise l’identité du produit triple scalaire $\vec{a} \cdot (\vec{b} \wedge \vec{c}) = \vec{b} \cdot (\vec{c} \wedge \vec{a})$ avec $\vec{a} = \vec{F}_i$, $\vec{b} = \delta\vec{\vartheta}$ et $\vec{c} = P_i - \Omega$, d’où
$$
\sum_{i} \vec{F}_i \cdot \big( \delta\vec{\vartheta} \wedge (P_i - \Omega) \big) = \delta\vec{\vartheta} \cdot \sum_{i} (P_i - \Omega) \wedge \vec{F}_i = \vec{M}_\Omega \cdot \delta\vec{\vartheta} .
$$
:::
::::

## Liaisons idéales

:::definizione{#vincolo-ideale titolo="Liaison idéale"}
Une liaison est appelée **idéal**, ou parfaite, si les réactions qu’elle peut exercer sont toutes et seules les systèmes de forces dont le travail virtuel satisfait
$$
\delta L^{(v)} \geq 0
$$
pour chaque déplacement virtuel du système contraint. Si la liaison est bilatérale, chaque déplacement virtuel est réversible, c’est-à-dire que $-\delta P_i$ est à nouveau virtuelle, donc $\delta L^{(v)} \geq 0$ et $-\delta L^{(v)} \geq 0$ tiennent ensemble, donc $\delta L^{(v)} = 0$ : les réactions d’une liaison bilatérale idéale ne font aucun travail virtuel. La définition identifie les réactions sans les connaître une par une, et cela permet des éliminer des équations d’équilibre.
:::

:::osservazione{#vincoli-ideali-esempi titolo="Quelles liaisons sont idéales ?"}
L’appui lisse, le rouleau lisse, l’articulation lisse, l’encastrement, le manchon lisse, la corde inextensible et le contact avec le roulement sans glissement sont idéaux. Dans l’articulation lisse, la réaction est appliquée à un point fixe, dont le déplacement virtuel est nul, donc le travail virtuel est nul ; dans l’appui lisse, la réaction est normale à la surface et au virtuel. Le déplacement est tangent, d’où les deux vecteurs sont orthogonaux ; dans le roulement sans glissement, la réaction est appliquée au point de contact, qui a une vitesse zéro et donc un déplacement virtuel zéro. Les réactions internes d’une liaison de rigidité et celles d’une articulation intérieure lisse ne font pas non plus de travail virtuel dans l’ensemble, parce que les deux forces que les corps échangent sont opposées et agissent sur des points qui sont déplacés de la même manière.
:::

:::attenzione
Le frottement coulissant rend la liaison non idéale. Une particule reposant sur un plan rugueux reçoit une réaction avec un composant tangentiel opposé au déplacement, donc $\delta L^{(v)} < 0$ pour les déplacements virtuels autres que le zéro, et le principe des travaux virtuels ne s’applique pas. L’équilibre d’un corps reposant avec friction est étudié avec les équations fondamentales de la statique et avec la loi Coulomb-Morin, comme le montre le sujet sur les liaisons et les coordonnées généralisées.
:::

## Le principe des travaux virtuels

::::teorema{#principio-dei-lavori-virtuali titolo="Principe des travaux virtuels"}
Considérons un système matériel soumis à des liaisons holonomes, fixes et idéales et à un système de forces actives $\vec{F}_1, \dots, \vec{F}_N$. Une configuration $C$ est une configuration d’équilibre si et seulement si
$$
\delta L^{(a)} \leq 0
$$
pour tout déplacement virtuel à partir de $C$. Si toutes les liaisons sont bilatérales, cette condition devient
$$
\delta L^{(a)} = 0 ,
$$
C’est la forme utilisée dans la grande majorité des problèmes. Le principe fournit les équations d’équilibre sans que les réactions de liaison y apparaissent, il permet donc de trouver les configurations d’équilibre d’un système avec de nombreuses liaisons en écrivant une seule équation scalaire pour chaque degré de liberté.

::struttura{poligoni="0,0 3.4,0 3.4,1.9 0,1.9" nodi="Ω,0.6,0.6" punti="2.4,1.2,P" forze="2.4 1.2,0.9,0.6,F_i" frecce="0.6,0.6,1.3,0.95,δΩ" coppie="1.75 0.55,1,δϑ" titolo="Déplacement virtuel d’un solide indéformable : la translation $\delta\Omega$ et la rotation $\delta\vartheta$ déterminent $\delta P$ à chaque point"}

:::dimostrazione
L’énoncé est prouvé pour un solide indéformable limité, le cas où les équations fondamentales de statique sont nécessaires et suffisantes pour l’équilibre, comme vu dans le sujet sur la statique des systèmes. Soit $\Omega$ soit un point du solide indéformable, et que $\vec{R}^{(a)}$, $\vec{M}_\Omega^{(a)}$ soit le résultat et le moment résultant des forces actives, $\vec{R}^{(v)}$, $\vec{M}_\Omega^{(v)}$ celles des réactions.

Supposons que $C$ soit une configuration d’équilibre. Alors les équations fondamentales sont satisfaites,
$$
\begin{cases}
\vec{R}^{(a)} + \vec{R}^{(v)} = \vec{0} \\[4pt]
\vec{M}_\Omega^{(a)} + \vec{M}_\Omega^{(v)} = \vec{0}
\end{cases}
$$
Par le travail virtuel d’un système de forces sur un solide indéformable, en prenant le produit scalaire de la première équation avec $\delta\Omega$ et de la seconde avec $\delta\vec{\vartheta}$ et en ajoutant, on obtient $\delta L^{(a)} + \delta L^{(v)} = 0$ pour chaque déplacement virtuel. Les liaisons sont idéales, donc $\delta L^{(v)} \geq 0$, donc $\delta L^{(a)} = -\delta L^{(v)} \leq 0$.

Supposons que $\delta L^{(a)} \leq 0$ pour chaque déplacement virtuel, et considérez le système de forces avec $-\vec{R}^{(a)}$ et moment $-\vec{M}_\Omega^{(a)}$ résultants. Son travail virtuel est
$$
-\vec{R}^{(a)} \cdot \delta\Omega - \vec{M}_\Omega^{(a)} \cdot \delta\vec{\vartheta} = -\delta L^{(a)} \geq 0 ,
$$
C’est donc un système de réactions que la liaison idéale peut exercer. Avec ces réactions, les deux équations fondamentales sont satisfaites, et comme pour un solide indéformable elles sont suffisantes pour l’équilibre, la configuration $C$ est une configuration d’équilibre. Pour un système de plusieurs solides indéformables connectés, l’argument est répété sur chaque corps, en tenant compte du fait que le travail virtuel des réactions internes des liaisons de connexion idéales est zéro.
:::
::::

:::osservazione{#plv-e-equazioni-cardinali titolo="Comparaison avec les équations fondamentales de la dynamique"}
Les équations fondamentales de la statique et le principe des travaux virtuels donnent les mêmes configurations d’équilibre, mais elles nécessitent des calculs différents. Les équations fondamentales contiennent également les réactions de liaison, donc pour un système de corps $c$ dans le plan on écrit des équations $3c$ et résolve le système pour les réactions et les coordonnées. Le principe des travaux virtuels élimine les réactions et donne des équations $n$, une pour chaque degré de liberté. Pour un système avec un degré de liberté fait de trois tiges la première méthode conduit à neuf équations, la seconde à une seule.
:::

## Configurations d’équilibre

::::teorema{#equilibrio-stazionarieta-del-potenziale titolo="Équilibre et stationnarité du potentiel"}
Soit un système avoir des liaisons holonomes fixes, idéales et bilatérales, avec $n$ degrés de liberté et des coordonnées généralisées $q_1, \dots, q_n$, et soit le système de force active être conservatif avec le potentiel $U(q_1, \dots, q_n)$ de classe $C^1$. Une configuration est une configuration d’équilibre si et seulement si elle est un point stationnaire du potentiel, c’est-à-dire,
$$
\begin{cases}
\dfrac{\partial U}{\partial q_1} = 0 \\[6pt]
\;\;\vdots \\[4pt]
\dfrac{\partial U}{\partial q_n} = 0
\end{cases}
$$
Les configurations d’équilibre d’un système conservatif se trouvent donc en écrivant le potentiel et en fixant ses dérivées partiels à zéro, et ce sont aussi les points stationnaires de l’énergie potentielle $V = -U$. Pour $n = 1$, on résout la seule équation $U'(q) = 0$.

:::dimostrazione
Les liaisons sont idéales et bilatérales, donc par le principe des travaux virtuels la configuration est une configuration d’équilibre si et seulement si $\delta L^{(a)} = 0$ pour chaque déplacement virtuel. Le système de force est conservateur et les liaisons sont fixées, d’où les composantes généralisées d’un système de force conservateur
$$
\delta L^{(a)} = \sum_{h=1}^{n} Q_h\,\delta q_h = \sum_{h=1}^{n} \frac{\partial U}{\partial q_h}\,\delta q_h .
$$
Les liaisons sont bilatérales, donc les variations $\delta q_1, \dots, \delta q_n$ sont arbitraires et indépendantes. Le choix de $\delta q_h = 1$ et de tous les autres zéro donne $\dfrac{\partial U}{\partial q_h} = 0$ pour chaque $h$ ; inversement, si tous les dérivées partiels sont zéro, la somme est zéro pour chaque choix des variations.
:::
::::

:::esempio{titolo="Configurations d’équilibre de la tige avec le ressort"}
Pour la tige articulée à $O$ avec le ressort entre $A$ et $B = (0, \ell)$, le potentiel calculé précédemment est
$$
U(\vartheta) = \left( \frac{m g \ell}{2} - k\,\ell^2 \right)\cos\vartheta - k\,\ell^2 ,
$$
par conséquent
$$
U'(\vartheta) = -\left( \frac{m g \ell}{2} - k\,\ell^2 \right)\sin\vartheta .
$$
Si $k \neq \dfrac{m g}{2 \ell}$ le coefficient est différent de zéro, l’équation $U'(\vartheta) = 0$ est donc équivalente à $\sin\vartheta = 0$ et les configurations d’équilibre sont deux, $\vartheta = 0$ avec la tige verticale et pointant vers le bas et $\vartheta = \pi$ avec la tige verticale et pointant vers le haut. Si au contraire $k = \dfrac{m g}{2 \ell}$ le potentiel est constant, donc **chaque configuration est une configuration d’équilibre** : dans ce cas le moment du ressort par rapport à $O$ équilibre le moment du poids pour chaque valeur de $\vartheta$.

::grafico{f="0.6*cos(x)-1;-0.6*cos(x)-1;-1" xmin=-3.4 xmax=3.4 ymin=-1.9 ymax=-0.2 nomi="ϑ,U" legenda="k < \dfrac{mg}{2\ell};k > \dfrac{mg}{2\ell};k = \dfrac{mg}{2\ell}" titolo="Le potentiel $U(\vartheta)$ en unités de $k\,\ell^2$ : les points stationnaires sont $\vartheta = 0$ et $\vartheta = \pi$, et dans le cas $k = \dfrac{mg}{2\ell}$, le potentiel est constant"}

:::

:::attenzione
L’équation $U'(\vartheta) = 0$ identifie les configurations d’équilibre et ne dit rien de leur stabilité. Dans l’exemple de la tige avec le ressort, avec $k < \dfrac{m g}{2 \ell}$, les deux configurations $\vartheta = 0$ et $\vartheta = \pi$ sont toutes deux des configurations d’équilibre, mais la première est stable et la seconde instable. La stabilité est étudiée avec le théorème Lagrange-Dirichlet et avec la matrice hessienne de l’énergie potentielle, dans le sujet sur l’équilibre, la stabilité et les petites oscillations.
:::

## Réactions de liaison par les travaux virtuels

::::teorema{#reazione-vincolare-con-il-plv titolo="Calcul d’une réaction de liaison"}
Que le système soit en équilibre dans la configuration $C$, avec des liaisons idéales et bilatérales, et que la réaction $\vec{\Phi}$ d’une des liaisons, appliquée au point $P$, soit inconnue. Cette liaison est supprimée et la force $\vec{\Phi}$ est appliquée au système à $P$ en tant que force active. Le système ainsi obtenu a plus de degrés de liberté, ses liaisons restantes sont encore idéales et bilatérales, et la configuration $C$ est une configuration d’équilibre pour lui aussi ; le principe des travaux virtuels donne donc
$$
\delta L^{(a)} + \vec{\Phi} \cdot \delta P = 0
$$
pour chaque déplacement virtuel du système libéré. En choisissant les déplacements virtuels que les coordonnées ajoutées rendent possibles, on obtient autant d’équations scalaires qu’il y a des composants inconnus de $\vec{\Phi}$. La méthode calcule une réaction à la fois, sans écrire les équations fondamentales de tous les corps du système.

:::dimostrazione
Noter par $S$ le système original et par $S'$ celui sans la liaison à l’étude. Dans la configuration $C$, le système $S$ est en équilibre, de sorte que chacun de ses points a zéro résultat des forces agissant sur lui. Dans $S'$, les mêmes forces agissent, car la réaction enlevée a été remise en fonction de la force active $\vec{\Phi}$ ; par conséquent, dans $C$, le système $S'$ est lui aussi en équilibre. Les liaisons restantes de $S'$ sont idéales et bilatérales, donc le principe des travaux virtuels s’applique à $S'$ et donne la disparition du travail virtuel de toutes ses forces actives, qui sont les premières avec $\vec{\Phi}$.
:::
::::

:::esempio{titolo="Réaction à l’articulation de la tige reliée au ressort"}
La réaction $\vec{\Phi}_O$ de l’articulation est calculée dans la configuration d’équilibre $\vartheta = 0$ de la tige avec le ressort. L’articulation est enlevée et la force $\vec{\Phi}_O$ est appliquée à $O$ : la tige, libre dans le plan, a trois degrés de liberté, et les déplacements virtuels de la translation $\delta O = \delta x\,\hat{\imath} + \delta y\,\hat{\jmath}$ sont considérés, pour lesquels chaque point de la tige est déplacé par $\delta O$. Dans la configuration $\vartheta = 0$ on a $A = (0, -\ell)$ et $B = (0, \ell)$, donc le ressort a la longueur $2\ell$ et exerce sur $A$ la force
$$
-k\,(A - B) = 2\,k\,\ell\,\hat{\jmath} ,
$$
vers le haut. Le poids $-m g\,\hat{\jmath}$ agit à $G$. Le travail virtuel des forces actives et de $\vec{\Phi}_O$ pour la translation est
$$
\delta L = \Phi_{Ox}\,\delta x + \big( \Phi_{Oy} + 2\,k\,\ell - m g \big)\,\delta y = 0 ,
$$
et puisque $\delta x$ et $\delta y$ sont arbitraires et indépendants on obtient
$$
\Phi_{Ox} = 0 ,
\qquad
\Phi_{Oy} = m g - 2\,k\,\ell .
$$
La réaction est **vertical**, dirigée vers le haut si $k < \dfrac{m g}{2 \ell}$ et vers le bas si $k > \dfrac{m g}{2 \ell}$, car dans le second cas, le ressort tire la tige vers le haut plus que la tige pèse et l’articulation la retient en arrière. Les équations fondamentales de la statique donnent le même résultat : la translation verticale est $\Phi_{Oy} - m g + 2\,k\,\ell = 0$, alors que la rotation autour de $O$ est également satisfaite, puisque le poids et la force élastique ont des droites d’action passant par $O$.

::struttura{nodi="O,0,0;A,0,-4" aste="O-A" punti="0,-2,G,centre de masse" forze="0 -2,0,-0.55,mg;A,0,0.8,2kℓ" reazioni="O,0,0.7,Φ_Oy" titolo="Diagramme de corps libre de la tige dans la configuration $\vartheta = 0$, avec la réaction de l’articulation dans la deuxième couleur"}

:::

## Équilibre en présence de liaisons unilatérales

:::definizione{#configurazioni-di-confine titolo="Configurations ordinaires et limites"}
Que le système ait des liaisons unilatérales, exprimées par les inégalités $f_j(q) \geq 0$. Une configuration est appelée **ordinaire** si toutes les inégalités sont satisfaites strictement, et une configuration **limite** si au moins l’une d’entre elles est satisfaite d’égalité. Dans une configuration ordinaire, tous les déplacements virtuels sont réversibles, car de petites variations des coordonnées dans les deux directions préservent les inégalités ; dans une configuration de limites, les déplacements qui quittent la liaison active sont virtuels, alors que les déplacements opposés ne le sont pas. Une tige reposant sur un plan est dans une configuration de limite, et le déplacement qui la soulève est virtuel et non réversible.
:::

::::teorema{#equilibrio-vincoli-unilaterali titolo="Équilibre en présence de liaisons unilatérales"}
Que le système ait des liaisons holonomes fixes et idéales, avec des liaisons unilatérales aussi, et que le système de force active soit conservatif avec le potentiel $U$. Une configuration est une configuration d’équilibre si et seulement si
$$
\sum_{h=1}^{n} \frac{\partial U}{\partial q_h}\,\delta q_h \leq 0
$$
pour chaque déplacement virtuel. Dans une configuration ordinaire, la condition est équivalente à la disparition de tous les dérivées partiels de $U$ ; dans une configuration de limite, l’inégalité reste, et elle se déplace en translation en une condition sur les données du problème. Dans les exercices, l’inégalité fournit la **condition de non-détachement** d’un appui unilatéral, et la valeur des données qui en font une égalité identifie le détachement.

:::dimostrazione
Par le principe des travaux virtuels, la configuration est une configuration d’équilibre si et seulement si $\delta L^{(a)} \leq 0$ pour chaque déplacement virtuel. Le système de force est conservatif et les liaisons sont fixées, donc $\delta L^{(a)} = \sum_h \dfrac{\partial U}{\partial q_h}\,\delta q_h$, d’où la condition de la proposition. Dans une configuration ordinaire, chaque déplacement virtuel est réversible, donc de l’inégalité appliquée à $\delta q$ et à $-\delta q$ l’égalité à zéro suit, et on retombe sur le cas bilatéral.
:::
::::

:::esempio{titolo="Perte de contact avec un appui"}
Une tige homogène $AB$, de masse $m$ et de longueur $2\ell$, est articulée à $A$ et repose à $B$ sur un plan horizontal qui ne peut que la pousser vers le haut ; un couple de moment $\mathcal{M}$ dans le sens antihoraire agit sur la tige. Le système a un degré de liberté, l’angle $\vartheta$ de rotation autour de $A$, et les déplacements virtuels à partir de la configuration horizontale sont ceux avec $\delta\vartheta \geq 0$, parce que l’appui empêche $B$ de descendre. Le centre de masse est à la distance $\ell$ de $A$, donc $\delta y_G = \ell\,\delta\vartheta$ et
$$
\delta L^{(a)} = -m g\,\ell\,\delta\vartheta + \mathcal{M}\,\delta\vartheta = (\mathcal{M} - m g \ell)\,\delta\vartheta .
$$
La condition $\delta L^{(a)} \leq 0$ pour chaque $\delta\vartheta \geq 0$ est équivalente à
$$
\mathcal{M} \leq m g \ell ,
$$
et pour $\mathcal{M} = m g \ell$, l’appui est sur le point de se détacher, parce que sa réaction disparaît. Les équations fondamentales donnent la même conclusion : la rotation autour de $A$ est $2\ell\,\Phi_B - m g \ell + \mathcal{M} = 0$, donc $\Phi_B = \dfrac{m g \ell - \mathcal{M}}{2\ell}$, et la réaction d’appui est dirigée vers le haut si et seulement si $\mathcal{M} \leq m g \ell$.

::struttura{nodi="A,0,0;B,3.4,0" aste="A-B" vincoli="A,cerniera" linee="2.85,-0.16 3.95,-0.16" punti="1.7,0,G,centre de masse" forze="1.7 0,0,-0.9,mg" coppie="2.55 0.6,1,ℳ" frecce="3.4,0,3.4,0.65,δy_B" quote="A,1.7 0,ℓ,0.95;1.7 0,B,ℓ,0.95" titolo="Articulation à $A$ et repos à $B$ : le déplacement virtuel soulève $B$ et l’état $\delta L^{(a)} \leq 0$ donne $\mathcal{M} \leq m g \ell$"}

:::
