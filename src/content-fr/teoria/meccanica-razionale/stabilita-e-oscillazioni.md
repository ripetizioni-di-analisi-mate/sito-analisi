---
titolo: "Équilibre, stabilité et petites oscillations"
sommario: "Déterminer les configurations d’équilibre d’un système holonome conservatif à partir du potentiel. Étudier leur stabilité à l’aide du théorème de Lagrange-Dirichlet et de la matrice hessienne, puis calculer les pulsations propres et les modes normaux des petites oscillations."
---

## Équilibre d’un système holonome conservatif

:::richiamo{#matrice-cinetica titolo="Énergie cinétique d’un système holonome à liaisons fixes"}
Considérons un système holonome à liaisons fixes et bilatérales, possédant $n$ degrés de liberté et de coordonnées de Lagrange $q = (q_1, \dots, q_n)$. Son énergie cinétique est la forme quadratique
$$
T = \frac{1}{2} \sum_{h,k=1}^{n} a_{hk}(q)\,\dot{q}_h\,\dot{q}_k = \frac{1}{2}\,\dot{q} \cdot \mathbb{A}(q)\,\dot{q} ,
$$
où la **matrice cinétique** $\mathbb{A}(q)$ est symétrique et définie positive dans toute configuration, puisque $T$ ne s’annule que si le système est au repos. Voir le chapitre sur les équations de Lagrange.
:::

:::definizione{#configurazione-di-equilibrio titolo="Configuration d’équilibre"}
Une configuration $q_0$ est une configuration **équilibre** lorsque le mouvement commençant à $q_0$ avec zéro vitesse généralisée reste à $q_0$, c’est-à-dire lorsque la fonction constante $q(t) = q_0$ est une solution des équations du mouvement. Un système laissé en équilibre, sans vitesse initiale, reste là.
:::

:::definizione{#potenziale-e-energia-potenziale titolo="Potentiel et énergie potentielle"}
Un système de force est **conservative** lorsqu’il admet un potentiel $U$, une fonction des coordonnées de Lagrange seules, de sorte que les composantes généralisées du système de force sont
$$
Q_h = \frac{\partial U}{\partial q_h} ,
\qquad h = 1, \dots, n .
$$
L’**énergie potentielle** est $V = -U$. Tout au long du sujet, la convention $\vec{F} = \operatorname{grad} U$ est utilisée, donc le potentiel du poids d’un corps de masse $m$ et centre de masse $G$ est
$$
U = -m g\,y_G ,
$$
et le potentiel d’un ressort de rigidité $k$, longueur $\ell$ et longueur à vide $\ell_0$ est
$$
U = -\frac{1}{2}\,k\,(\ell - \ell_0)^2 .
$$
Le potentiel d’un système de forces conservatives est la somme des potentiels des forces individuelles. Pour une tige uniforme de masse $m$ et de longueur $\ell$, articulée à $A$ et inclinée par $\vartheta$ par rapport à la verticale vers le bas, le centre de masse est à la hauteur $y_G = -\dfrac{\ell}{2}\cos\vartheta$ par rapport à $A$, donc $U = \dfrac{m g \ell}{2}\cos\vartheta$.
:::

::::teorema{#stazionarieta-del-potenziale titolo="Les configurations d’équilibre sont les points stationnaires du potentiel"}
Considérons un système holonome à liaisons fixes, bilatérales et parfaites, soumis à un système de forces conservatives de potentiel $U$. Une configuration $q_0$ intérieure au domaine des coordonnées est une configuration d’équilibre si et seulement si
$$
\frac{\partial U}{\partial q_h}(q_0) = 0 ,
\qquad h = 1, \dots, n ,
$$
c’est-à-dire, si et seulement si $q_0$ est un point stationnaire de $U$, et équivalent à $V = -U$.

Le théorème transforme la recherche d’équilibre en calcul d’un gradient, car il suffit d’écrire le potentiel en fonction des coordonnées de Lagrange et de résoudre le système $\operatorname{grad} U = 0$. Pour la tige uniforme articulée à une extrémité, nous obtenons $U'(\vartheta) = -\dfrac{m g \ell}{2}\sin\vartheta$, qui disparaît pour $\vartheta = 0$ et $\vartheta = \pi$, donc les configurations d’équilibre sont les deux verticales.

:::dimostrazione
Les équations de Lagrange du système sont
$$
\frac{d}{dt}\frac{\partial T}{\partial \dot{q}_h} - \frac{\partial T}{\partial q_h} = \frac{\partial U}{\partial q_h} ,
\qquad h = 1, \dots, n .
$$
Remplacer la fonction constante $q(t) = q_0$. $\dot{q} = 0$ et $\ddot{q} = 0$ à chaque instant, puisque $T$ est une forme quadratique homogène dans le $\dot{q}_h$, $\dfrac{\partial T}{\partial \dot{q}_h}$ et $\dfrac{\partial T}{\partial q_h}$ disparaissent pour un état de mouvement nul. Le côté gauche est donc zéro, et la fonction constante résout les équations si et seulement si $\dfrac{\partial U}{\partial q_h}(q_0) = 0$ pour chaque $h$.

À l’inverse, laissez $q_0$ être un point stationnaire de $U$. Les équations Lagrange sont écrites dans la forme $\mathbb{A}(q)\,\ddot{q} = b(q, \dot{q})$ avec $b$ zéro lorsque $\dot{q} = 0$ et $\operatorname{grad} U(q) = 0$ ; puisque $\mathbb{A}(q_0)$ est inversible, le problème de valeur initiale avec les données $q(0) = q_0$ et $\dot{q}(0) = 0$ admet une seule et même solution, qui est la fonction constante $q(t) = q_0$. Par conséquent, $q_0$ est une configuration d’équilibre.
:::
::::

:::esempio{titolo="Tige articulée reliée à un ressort"}
La tige uniforme $AB$ de masse $m$ et de longueur $\ell$ est articulée à $A$ et se déplace dans le plan vertical ; un ressort de rigidité $k$ et de longueur à vide zéro relie $B$ au point fixe $C$, placé sur la verticale à la distance $\ell$ sous $A$. L’angle $\vartheta$ entre la tige et la verticale vers le bas est pris comme la coordonnée de Lagrange.

::struttura{nodi="A,0,3;B,1.5,0.4" aste="A-B" vincoli="A,cerniera,90" tratteggi="0,3 0,0.65" linee="0,0 0.3,0.3 0.75,-0.2 1.2,0.3 1.5,0.4" punti="0,0,C;0.75,1.7,G,centre de masse" forze="0.75 1.7,0,-0.9,mg" etichette="0.35,2,ϑ;0.8,-0.6,k" titolo="Articulation à $A$ avec ressort entre $B$ et le point fixe $C$"}

La distance entre $B$ et $C$ satisfait $\overline{BC}^2 = 2\ell^2\,(1 - \cos\vartheta)$, donc
$$
U(\vartheta) = \frac{m g \ell}{2}\cos\vartheta - k\,\ell^2\,(1 - \cos\vartheta)
= \left( \frac{m g \ell}{2} + k\,\ell^2 \right)\cos\vartheta - k\,\ell^2 .
$$
De la condition $U'(\vartheta) = 0$, il s’ensuit que $\sin\vartheta = 0$, donc les configurations d’équilibre sont $\vartheta = 0$ et $\vartheta = \pi$.
:::

## Stabilité au sens de Lyapunov

Sachant qu’une configuration est une configuration d’équilibre indique ce qui se passe avec des données initiales exactes. La stabilité concerne plutôt les mouvements qui commencent près de l’équilibre, avec une petite vitesse initiale.

:::definizione{#stabilita-lyapunov titolo="Équilibre stable au sens de Lyapunov"}
Une configuration d’équilibre $q_0$ est **stable** lorsque, pour chaque $\varepsilon > 0$, il existe $\delta > 0$ de telle sorte que chaque mouvement avec des données initiales satisfaisant
$$
|q(0) - q_0| < \delta ,
\qquad
|\dot{q}(0)| < \delta
$$
satisfait $|q(t) - q_0| < \varepsilon$ et $|\dot{q}(t)| < \varepsilon$ pour chaque $t \ge 0$. Autrement dit, il suffit de commencer assez près de la configuration, et assez lentement, pour rester dans la tolérance requise pour tout le mouvement subséquent. La définition exige que la condition soit maintenue sur les vitesses, car une configuration peut être croisée avec une grande vitesse.
:::

:::osservazione{#equilibrio-instabile titolo="Équilibre instable"}
Une configuration d’équilibre qui ne satisfait pas à la définition de stabilité est appelée **instable** : il existe alors une tolérance $\varepsilon$ qui est dépassée par des mouvements avec des données initiales arbitrairement proches de l’équilibre. La tige articulée à $A$ dans la configuration $\vartheta = \pi$, avec l’extrémité libre vers le haut, est instable : même si le déplacement initial est faible, la tige s’éloigne et atteint la configuration opposée.

::grafico{f="x^4-2*x^2;-0.6" xmin=-2 xmax=2 ymin=-1.5 ymax=1.5 punti="-1,-1,pieno;1,-1,pieno;0,0,pieno" nomi="q,V" etichette="-1.75,-0.35,E;0.12,0.25,instable;0.75,-1.45,stable" titolo="Un mouvement d’énergie $E$ inférieur au maximum de $V$ reste dans le puits autour du minimum"}
:::

:::attenzione{titolo="La stabilité ne signifie pas le retour à l’équilibre"}
La définition exige que le mouvement demeure près de $q_0$, et non qu’il ait tendance au faire. Un simple pendule déplacé par un petit angle oscille indéfiniment autour de la position la plus basse sans s’approcher de lui : la configuration est stable, et le mouvement ne converge pas vers l’équilibre. La convergence apparaît en présence de dissipation, comme dans le cas des oscillations amorties.
:::

## Le théorème de Lagrange-Dirichlet

:::richiamo{#conservazione-energia titolo="Conservation de l’énergie mécanique"}
Pour un système holonome soumis à des liaisons fixes, bilatérales et idéales et à un système de forces conservatives de potentiel $U$, l’énergie mécanique
$$
E = T + V ,
\qquad V = -U ,
$$
reste constante au cours de tout mouvement. Voir le sujet sur la dynamique des systèmes.
:::

::::teorema{#lagrange-dirichlet titolo="Théorème de Lagrange-Dirichlet"}
Qu’un système holonome avec des liaisons fixes, bilatérales et idéales soit donné, sous réserve d’un système de force conservative d’énergie potentielle $V$ de classe $C^2$. Si $q_0$ est un point de **strict minimum relatif** de $V$, c’est-à-dire s’il existe un voisinage de $q_0$ dans lequel $V(q) > V(q_0)$ pour chaque $q \neq q_0$, alors $q_0$ est une configuration d’équilibre stable.

Le théorème réduit l’étude de la stabilité à l’étude d’un minimum de fonction des variables $n$, qui est traité avec les outils d’analyse, à savoir le seconde dérivée avec un degré de liberté et la matrice hessienne avec plusieurs degrés de liberté. L’idée de la preuve est que l’énergie mécanique est conservée, et qu’un puits potentiel autour de $q_0$ ne laisse pas sortir un mouvement qui commence avec une petite énergie.

:::dimostrazione
Puisque $q_0$ est un point minimum intérieur de $V$, le gradient de $V$ y disparaît, donc $q_0$ est une configuration d’équilibre. On peut supposer que $V(q_0) = 0$, puisque l’énergie potentielle est définie jusqu’à une constante additive.

Soit $\varepsilon > 0$ soit assez petit pour que la balle fermée du centre $q_0$ et du rayon $\varepsilon$ soit contenue dans le voisinage où $V(q) > 0$ pour $q \neq q_0$. La limite $|q - q_0| = \varepsilon$ est un ensemble fermé et délimité et $V$ est continu, donc $V$ atteint un minimum là,
$$
\mu = \min_{|q - q_0| = \varepsilon} V(q) > 0 .
$$
La fonction $E(q, \dot{q}) = T(q, \dot{q}) + V(q)$ est continue et $E(q_0, 0) = 0$, donc il existe $\delta > 0$ de telle sorte que $|q - q_0| < \delta$ et $|\dot{q}| < \delta$ impliquent $E(q, \dot{q}) < \mu$.

Considérer le mouvement avec les données initiales dans un tel voisinage. L’énergie est conservée, donc $E(t) = E(0) < \mu$ pour chaque $t$. S’il existait un $t_1 > 0$ instantané avec $|q(t_1) - q_0| = \varepsilon$, alors, puisque $T \ge 0$,
$$
E(t_1) = T(t_1) + V(q(t_1)) \ge V(q(t_1)) \ge \mu ,
$$
contre $E(t_1) < \mu$. La fonction $t \mapsto |q(t) - q_0|$ est continue et commence à partir d’une valeur inférieure à $\delta < \varepsilon$, donc elle ne peut pas dépasser $\varepsilon$ sans prendre la valeur $\varepsilon$ ; donc $|q(t) - q_0| < \varepsilon$ pour chaque $t \ge 0$.

Il reste à contrôler les vitesses. Sur la boule fermée du rayon $\varepsilon$, la matrice $\mathbb{A}(q)$ est symétrique, positive et continue, donc sa plus petite valeur propre a un borne inférieure $\lambda > 0$ et $T \ge \dfrac{\lambda}{2}\,|\dot{q}|^2$. De la part des inégalités $T \le E < \mu$ il s’ensuit que
$$
|\dot{q}(t)| < \sqrt{\frac{2\mu}{\lambda}}
$$
pour chaque $t \ge 0$. Puisque $\mu$ tend vers zéro, $\varepsilon$ tend vers zéro, la limite sur les vitesses peut être faite aussi petite que désiré, et la configuration $q_0$ est stable.
:::
::::

:::osservazione{#inversione-parziale titolo="État et critère suffisants pour l’instabilité"}
Le théorème Lagrange-Dirichlet donne une condition suffisante. Le résultat inverse tient dans les cas rencontrés dans les exercices, puisque, si la matrice hessienne de $V$ à $q_0$ admet une valeur propre négative, alors l’équilibre est instable par les théorèmes d’instabilité de Lyapunov. Dans les exercices la stabilité est donc conclue du signe de l’Hessienne, et seulement le cas dans lequel l’Hessienne est semi-défini et singulier est laissé de côté.
:::

## Stabilité d’un système à un degré de liberté

:::richiamo{#richiamo-taylor titolo="La formule de Taylor avec le reste de Peano"}
Soit $f$ une fonction de classe $C^2$ dans un voisinage de $x_0$. Alors
$$
f(x) = f(x_0) + f'(x_0)\,(x - x_0) + \frac{1}{2}\,f''(x_0)\,(x - x_0)^2 + o\big((x - x_0)^2\big)
$$
comme $x \to x_0$. Voir le sujet sur les dérivées et la formule de Taylor dans l’analyse mathématique 1.
:::

:::teorema{#criterio-un-grado-di-liberta titolo="Critère de la dérivée seconde"}
Qu’un système holonome conservateur avec un degré de liberté soit donné, avec une énergie potentielle $V(q)$ de classe $C^2$, et que $q_0$ soit une configuration d’équilibre, c’est-à-dire $V'(q_0) = 0$. Alors
$$
\begin{cases}
V''(q_0) > 0 & \text{équilibre stable} \\[4pt]
V''(q_0) < 0 & \text{équilibre instable}
\end{cases}
$$
Si $V''(q_0) > 0$, par la formule de Taylor $V(q) - V(q_0) = \dfrac{1}{2}\,V''(q_0)\,(q - q_0)^2 + o\big((q-q_0)^2\big)$ est positive dans un voisinage perforé de $q_0$, donc $q_0$ est un strict minimum et le théorème Lagrange-Dirichlet s’applique. Si $V''(q_0) < 0$ la configuration est un strict maximum de $V$ et l’équilibre est instable. Dans les applications, il est pratique de travailler avec le potentiel $U = -V$, puisque l’équilibre est stable là où $U$ a un maximum.
:::

:::esempio{titolo="Les deux configurations verticales de la tige"}
Pour la tige à articulations avec ressort, il s’ensuit que, à partir de $U(\vartheta) = \left( \dfrac{m g \ell}{2} + k\,\ell^2 \right)\cos\vartheta - k\,\ell^2$,
$$
U''(\vartheta) = -\left( \frac{m g \ell}{2} + k\,\ell^2 \right)\cos\vartheta .
$$
En $\vartheta = 0$, nous avons $U'' < 0$, donc $V'' > 0$ et la configuration avec la tige vers le bas est **stable** ; chez $\vartheta = \pi$, nous avons $V'' < 0$ et la configuration avec la tige vers le haut est **instable**. Le ressort, qui tire $B$ vers le bas, renforce l’effet du poids dans les deux configurations.

::grafico{f="-cos(x)" xmin=-3.6 xmax=3.6 ymin=-1.5 ymax=1.5 punti="0,-1,pieno;3.1416,1,pieno;-3.1416,1,pieno" nomi="ϑ,V" titolo="Énergie potentielle de la tige : minimum à $\vartheta = 0$, maxima à $\vartheta = \pm\pi$"}
:::

:::attenzione{#caso-degenere titolo="Cas où la dérivée seconde s’annule"}
Lorsque $V''(q_0) = 0$ le critère ne s’applique pas et la nature de l’équilibre est décidée avec les dérivées supérieurs. Pour $V(q) = q^4$, la configuration $q = 0$ est un minimum strict, donc elle est stable ; pour $V(q) = -q^4$, elle est un maximum strict et instable ; pour $V(q) = q^3$, elle n’est ni l’un ni l’autre et l’équilibre est instable. Dans les trois cas $V'(0) = V''(0) = 0$.

::grafico{f="x^4;-x^4;x^3" xmin=-1.3 xmax=1.3 ymin=-1.3 ymax=1.3 punti="0,0,pieno" nomi="q,V" titolo="Trois énergies potentielles avec $V'(0) = V''(0) = 0$ : $q^4$ (stable), $-q^4$ et $q^3$ (instable)"}
:::

## Stabilité d’un système à plusieurs degrés de liberté

:::definizione{#matrice-hessiana titolo="Matrice hessienne de l’énergie potentielle"}
Soit $V$ soit de classe $C^2$ et que $q_0$ soit une configuration d’équilibre. La **Matrice hessienne** de $V$ à $q_0$ est la matrice symétrique de l’ordre $n$
$$
\mathbb{V} = \left[ \frac{\partial^2 V}{\partial q_h\,\partial q_k}(q_0) \right]_{h,k = 1,\dots,n} .
$$
C’est la matrice de la forme quadratique qui est approximative de $V - V(q_0)$ près de $q_0$, et elle apparaît aussi dans les équations des petites oscillations.
:::

:::richiamo{#segno-forma-quadratica titolo="Signe d’une forme quadratique"}
Une vraie matrice symétrique a de vraies valeurs propres. La forme quadratique associée est positive et définie si et seulement si toutes les valeurs propres sont positives, et de façon équivalente, par le critère de Sylvester, si et seulement si tous les principaux mineurs sont positifs. Pour une matrice de l’ordre deux, la condition est écrite comme
$$
\begin{cases}
\det \mathbb{V} > 0 \\[4pt]
V_{11} > 0
\end{cases}
$$
$\det \mathbb{V} < 0$ dit que les deux valeurs propres ont un signe opposé. Voir le sujet sur les formes quadratiques et la diagonalisation en algèbre linéaire.
:::

:::teorema{#criterio-hessiano titolo="Critères fondés sur la matrice hessienne"}
Soit $q_0$ soit une configuration d’équilibre d’un système holonome conservateur avec des liaisons fixes, bilatérales et idéales, et que $\mathbb{V}$ soit la matrice hessienne de $V$ à $q_0$. Si $\mathbb{V}$ est défini positivement, alors $q_0$ est un strict minimum de $V$ et l’équilibre est stable par le théorème Lagrange-Dirichlet. Si $\mathbb{V}$ admet une valeur propre négative, l’équilibre est instable.

Avec deux degrés de liberté, le critère est utilisé dans la forme donnée par le signe du déterminant et de la première entrée. Un déterminant négatif suffit pour conclure à l’instabilité, puisque les valeurs propres ont alors un signe opposé, et il n’est pas nécessaire des calculer.
:::

:::esempio{titolo="Pendule double constitué de deux tiges"}
Deux tiges uniformes égales, de masse $m$ et de longueur $\ell$, sont articulées, la première à $O$ et la seconde à l’extrémité libre de la première ; les angles $\vartheta_1$ et $\vartheta_2$ sont mesurés à partir de la verticale vers le bas.

::struttura{nodi="O,0,3.4;A,0.9,1.74;B,2.5,1.1" aste="O-A;A-B" vincoli="O,cerniera,90" cerniere="A" tratteggi="0,3.4 0,1.6;0.9,1.74 0.9,0.3" etichette="0.25,2.5,ϑ_1;1.2,0.95,ϑ_2" punti="0.45,2.57,G_1,centre de masse;1.7,1.42,G_2,centre de masse" titolo="Double pendule : la deuxième tige est articulée à l’extrémité libre de la première"}

L’énergie potentielle est
$$
V = -m g \ell \left( \frac{3}{2}\cos\vartheta_1 + \frac{1}{2}\cos\vartheta_2 \right) ,
$$
et son gradient disparaît dans les quatre configurations avec $\vartheta_1, \vartheta_2 \in \{0, \pi\}$. Le Hessienne est diagonal,
$$
\mathbb{V} = m g \ell
\begin{bmatrix}
\dfrac{3}{2}\cos\vartheta_1 & 0 \\[8pt]
0 & \dfrac{1}{2}\cos\vartheta_2
\end{bmatrix} ,
$$
La seule configuration de **stable** est donc $(0, 0)$, les deux tiges étant orientées vers le bas ; dans les trois autres, au moins une valeur propre est négative.
:::

## Évolution de l’équilibre en fonction d’un paramètre

:::osservazione{#parametro-adimensionale titolo="Le paramètre sans dimension d’un système"}
Lorsque le potentiel contient plusieurs constantes, la discussion est simplifiée en faisant un coefficient et en introduisant un paramètre sans dimension, c’est-à-dire un nombre pur qui compare deux effets. Dans les systèmes à tiges et ressorts lourds, le paramètre est le rapport entre l’action du poids et celle de l’élastique, par exemple $\lambda = \dfrac{m g}{2 k \ell}$. Les configurations d’équilibre et leur stabilité dépendent alors uniquement de $\lambda$, et non des quatre données séparément.
:::

:::esempio{#biforcazione titolo="Bifurcation des équilibres d’une tige posée sur deux guides"}
La tige uniforme $AB$, de masse $m$ et de longueur $\ell$, a l’extrémité $A$ sur un guide vertical lisse et l’extrémité $B$ sur un guide horizontal lisse ; un ressort de rigidité $k$ et de longueur à vide zéro relie $B$ à l’origine $O$.

::struttura{nodi="A,0,2.6;B,3,0" aste="A-B" vincoli="A,carrello,180;B,carrello,270" linee="0,0 4,0;0,0 0,3.2;0,0 0.4,0.3 0.9,0 1.4,0.3 1.9,0 2.4,0.3 2.7,0.15 3,0" punti="1.5,1.3,G,centre de masse" etichette="2.45,0.3,ϑ;1.5,0.75,k" forze="1.5 1.3,0,-0.8,mg" titolo="Rouleau avec $A$ sur le guide vertical, $B$ sur le guide horizontal et le ressort entre $B$ et $O$"}

Avec $\vartheta$ l’angle entre la tige et le guide horizontal et $\lambda = \dfrac{m g}{2 k \ell}$ nous obtenons
$$
U'(\vartheta) = \ell\,\cos\vartheta\,\left( k \ell \sin\vartheta - \frac{m g}{2} \right) ,
$$
d’où la tige est en équilibre pour $\vartheta = \dfrac{\pi}{2}$, et en outre, si $\lambda < 1$, dans les deux configurations obliques avec $\sin\vartheta = \lambda$. La configuration verticale est stable pour $\lambda < 1$ et instable pour $\lambda > 1$, alors que les deux obliques sont instables. La valeur $\lambda = 1$ est une valeur **bifurcation**, car la traversée change le nombre de configurations d’équilibre et la verticale perd de la stabilité.

::grafico{f="pi/2" curve="cos(t),pi/2+t,-1.45,1.45" xmin=0 xmax=3 ymin=0 ymax=3.3 nomi="λ,ϑ" etichette="2.2,1.75,ϑ = π/2;0.5,3.05,sin ϑ = λ;1.08,0.2,λ = 1" segmenti="1,0,1,3.15" titolo="Les configurations d’équilibre comme $\lambda$ varient : les deux branches obliques se détachent de la verticale $\vartheta = \dfrac{\pi}{2}$ à $\lambda = 1$"}
:::

## Les équations des petites oscillations

::::teorema{#equazioni-delle-piccole-oscillazioni titolo="Équations des petites oscillations"}
Soit $q_0$ soit une configuration d’équilibre d’un système holonome conservateur avec des liaisons fixes, bilatérales et idéales, et que $\mathbb{A} = \mathbb{A}(q_0)$ soit la matrice cinétique calculée dans la configuration d’équilibre et $\mathbb{V}$ la matrice hessienne de $V$ à $q_0$. En posant $x = q - q_0$, les mouvements qui se déroulent près de $q_0$ avec de petites vitesses sont décrits, jusqu’à des termes de plus haut ordre, par le système linéaire
$$
\mathbb{A}\,\ddot{x} + \mathbb{V}\,x = 0 .
$$
Le système linéarisé a des coefficients constants, donc il est résolu par les méthodes des équations différentielles linéaires, et ses solutions donnent la période et la forme des oscillations sur l’équilibre. Parler de petites oscillations signifie que le déplacement $x$ et la vitesse $\dot{x}$ restent assez petits pour que les termes négligés ne soient pas pertinents ; le théorème Lagrange-Dirichlet garantit que, sur une configuration d’équilibre stable, les petites données initiales produisent des mouvements qui restent petits pour chaque fois.

:::dimostrazione
Expand $T$ et $V$ vers $q_0$. Dans le substitut d’énergie cinétique $\mathbb{A}(q) = \mathbb{A}(q_0) + O(|x|)$ ; puisque $T$ contient déjà le facteur quadratique $\dot{x} \cdot \mathbb{A}\,\dot{x}$, les termes négligés sont d’ordre supérieur au second dans les variables $x$ et $\dot{x}$, donc
$$
T = \frac{1}{2}\,\dot{x} \cdot \mathbb{A}\,\dot{x} + \cdots
$$
Dans l’énergie potentielle, le terme premier degré disparaît, puisque $q_0$ est stationnaire, donc par la formule de Taylor
$$
V = V(q_0) + \frac{1}{2}\,x \cdot \mathbb{V}\,x + o(|x|^2) .
$$
Maintenant écrivez les équations de Lagrange du quadratique Lagrangien $\mathcal{L} = \dfrac{1}{2}\,\dot{x} \cdot \mathbb{A}\,\dot{x} - \dfrac{1}{2}\,x \cdot \mathbb{V}\,x$. Puisque $\mathbb{A}$ et $\mathbb{V}$ sont symétriques et constants,
$$
\frac{\partial \mathcal{L}}{\partial \dot{x}} = \mathbb{A}\,\dot{x} ,
\qquad
\frac{\partial \mathcal{L}}{\partial x} = -\,\mathbb{V}\,x ,
$$
et les équations $\dfrac{d}{dt}\dfrac{\partial \mathcal{L}}{\partial \dot{x}} - \dfrac{\partial \mathcal{L}}{\partial x} = 0$ deviennent $\mathbb{A}\,\ddot{x} + \mathbb{V}\,x = 0$.
:::
::::

:::teorema{#pulsazioni-proprie titolo="Pulsations propres"}
Soit $\mathbb{A}$ soit positif et $\mathbb{V}$ positif. Le système $\mathbb{A}\,\ddot{x} + \mathbb{V}\,x = 0$ admet des solutions de la forme $x(t) = u\,\cos(\omega t + \varphi)$, avec $u \neq 0$ un vecteur constant, si et seulement si
$$
\det\big( \mathbb{V} - \omega^2\,\mathbb{A} \big) = 0 ,
\qquad
\big( \mathbb{V} - \omega^2\,\mathbb{A} \big)\,u = 0 .
$$
L’équation $\det(\mathbb{V} - \omega^2 \mathbb{A}) = 0$, appelée **équation caractéristique**, est algébrique de degré $n$ dans $\omega^2$ et admet $n$ racines réelles et positives $\omega_1^2, \dots, \omega_n^2$, appelée **pulsations propres** du système. Substituer $x = u\cos(\omega t + \varphi)$ au système donne $(-\omega^2 \mathbb{A} + \mathbb{V})\,u\,\cos(\omega t + \varphi) = 0$, qui tient pour chaque $t$ si et seulement si le vecteur $(\mathbb{V} - \omega^2\mathbb{A})\,u$ est zéro ; un tel système homogène a des solutions non nulles si et seulement si le déterminant de la matrice de coefficients disparaît.

Les racines sont réelles et positives, car $\mathbb{A}$ et $\mathbb{V}$ sont symétriques et positives. En effet, $\omega^2$ est une valeur propre de la matrice $\mathbb{A}^{-1}\mathbb{V}$, qui est similaire à une matrice définie positive symétrique, et pour chaque vecteur propre $u$ nous avons $\omega^2 = \dfrac{u \cdot \mathbb{V}\,u}{u \cdot \mathbb{A}\,u} > 0$. Si $\mathbb{V}$ admet plutôt une valeur propre négative, c’est-à-dire que si l’équilibre est instable, l’équation caractéristique a une racine $\omega^2 < 0$ et la solution correspondante contient un exponentiel croissant, donc le mouvement s’éloigne de la configuration.
:::

:::osservazione{#coordinate-dall-equilibrio titolo="Coordonnées mesurées à partir de la configuration d’équilibre"}
Dans les exercices, il est pratique de prendre la configuration d’équilibre comme l’origine des coordonnées, puisque le terme du premier degré de l’énergie potentielle est alors zéro et que seuls les termes quadratiques restent dans l’expansion. Un corps de masse $m$ suspendu à un ressort de rigidité $k$ a une énergie potentielle $V(s) = \dfrac{1}{2}\,k\,(s - \ell_0)^2 - m g s$, avec $s$ la distance du point de suspension ; le choix $s = s_0 + x$ avec $s_0 = \ell_0 + \dfrac{m g}{k}$ nous obtenons $V = \dfrac{1}{2}\,k\,x^2 + \text{constante}$, donc le poids n’apparaît plus et la pulsation est égale à $\sqrt{\dfrac{k}{m}}$, quelle que soit l’allongement statique du ressort. Il en va de même dans tous les systèmes où le poids ne produit qu’un déplacement de la configuration d’équilibre.
:::

:::teorema{#oscillazioni-un-grado-di-liberta titolo="Pulsation et période d’un système à un degré de liberté"}
Pour un système à un degré de liberté avec énergie cinétique $T = \dfrac{1}{2}\,a(q)\,\dot{q}^2$ et configuration d’équilibre stable $q_0$ avec $V''(q_0) > 0$, l’équation des petites oscillations est $a(q_0)\,\ddot{x} + V''(q_0)\,x = 0$, donc le mouvement est harmonique avec fréquence et période angulaires
$$
\omega = \sqrt{\frac{V''(q_0)}{a(q_0)}} ,
\qquad
\mathcal{T} = \frac{2\pi}{\omega} .
$$
Le coefficient $a(q_0)$ est l’inertie du système par rapport à la coordonnée choisie et $V''(q_0)$ est sa rigidité, donc, pour une inertie égale, un potentiel plus courbé donne des oscillations plus rapides.
:::

:::esempio{titolo="Période du pendule pesant"}
Pour la tige uniforme articulée à une extrémité, $T = \dfrac{1}{2}\,\dfrac{m\ell^2}{3}\,\dot{\vartheta}^2$ et $V = -\dfrac{m g \ell}{2}\cos\vartheta$, donc $V''(0) = \dfrac{m g \ell}{2}$ et
$$
\omega^2 = \frac{\dfrac{m g \ell}{2}}{\dfrac{m \ell^2}{3}} = \frac{3 g}{2 \ell} ,
\qquad
\mathcal{T} = 2\pi\sqrt{\frac{2\ell}{3g}} .
$$
La comparaison avec le simple pendule, qui a $\omega^2 = \dfrac{g}{L}$, donne la **longueur réduite** $L = \dfrac{2\ell}{3}$, d’où la tige oscille comme un simple pendule de longueur deux tiers de la tige.
:::

## Modes normaux et coordonnées normales

:::definizione{#modi-normali titolo="Modes normaux"}
Un **mode normal** est une solution des équations des petites oscillations dans lesquelles toutes les coordonnées oscillent avec la même pulsation et en phase,
$$
x(t) = u_r\,\cos(\omega_r t + \varphi_r) ,
$$
où $\omega_r$ est une pulsation propre et $u_r$ est une solution non nulle de $(\mathbb{V} - \omega_r^2\,\mathbb{A})\,u = 0$. Le vecteur $u_r$ est défini jusqu’à un facteur et indique dans quel rapport les coordonnées se déplacent, puisque les composantes du signe égal oscillent dans la même direction et celles du signe opposé oscillent dans les directions opposées. Le mouvement général est la superposition des modes $n$,
$$
x(t) = \sum_{r=1}^{n} c_r\,u_r\,\cos(\omega_r t + \varphi_r) ,
$$
avec les constantes $2n$ $c_r$ et $\varphi_r$ déterminées par les données initiales.
:::

:::osservazione{#coordinate-normali titolo="Coordonnées normales"}
Les vecteur propres $u_1, \dots, u_n$ peuvent être choisis orthogonaux par rapport à $\mathbb{A}$, c’est-à-dire avec $u_r \cdot \mathbb{A}\,u_s = 0$ pour $r \neq s$, et ils forment une base. L’écriture de $x = \sum_r \xi_r\,u_r$ obtient les **coordonnées normales** $\xi_r$, qui satisfait les équations non couplées
$$
\ddot{\xi}_r + \omega_r^2\,\xi_r = 0 ,
\qquad r = 1, \dots, n .
$$
Chaque coordonnée normale se comporte donc comme un oscillateur harmonique indépendant des autres.

L’orthogonalité par rapport à $\mathbb{A}$ sert également à obtenir les constantes des données initiales, car multiplier $x(0) = \sum_r \xi_r(0)\,u_r$ scalairement par $\mathbb{A}\,u_s$ ne laisse que les termes avec $r = s$, d’où
$$
\xi_s(0) = \frac{u_s \cdot \mathbb{A}\,x(0)}{u_s \cdot \mathbb{A}\,u_s} ,
\qquad
\dot{\xi}_s(0) = \frac{u_s \cdot \mathbb{A}\,\dot{x}(0)}{u_s \cdot \mathbb{A}\,u_s} .
$$
Un mouvement qui commence avec $\dot{x}(0) = 0$ et avec $x(0)$ parallèle à un seul vecteur propre excite ce mode unique, et le système oscille avec la pulsation correspondante.
:::

:::esempio{titolo="Deux masses et trois ressorts"}
Deux particules de masse $m$ s’glissent sur un guide horizontal lisse et sont reliées aux parois et les unes aux autres par trois ressorts égaux de rigidité $k$. Appelant $x_1$ et $x_2$ les abscisses mesurées à partir des positions d’équilibre respectives,
$$
\mathbb{A} = m
\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} ,
\qquad
\mathbb{V} = k
\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix} ,
$$
et l’équation caractéristique $(2k - m\omega^2)^2 - k^2 = 0$ donne $\omega_1^2 = \dfrac{k}{m}$ et $\omega_2^2 = \dfrac{3k}{m}$. Le premier mode est $u_1 = (1, 1)$, dans lequel les deux masses se déplacent ensemble et le ressort central reste déchargé. La seconde est $u_2 = (1, -1)$, dans laquelle les masses s’approchent et se séparent en opposition et le ressort central se déforme deux fois plus. Les coordonnées normales sont $\xi_1 = \dfrac{x_1 + x_2}{2}$ et $\xi_2 = \dfrac{x_1 - x_2}{2}$.

::struttura{poligoni="2,0 3,0 3,1 2,1;5,0 6,0 6,1 5,1" linee="0,0 8,0;0,0 0,1.6;8,0 8,1.6;0,0.5 0.4,0.75 0.9,0.25 1.4,0.75 1.9,0.5 2,0.5;3,0.5 3.4,0.75 3.9,0.25 4.4,0.75 4.9,0.25 5,0.5;6,0.5 6.4,0.75 6.9,0.25 7.4,0.75 7.9,0.5 8,0.5" etichette="1,1.15,k;4,1.15,k;7,1.15,k;2.5,0.5,m;5.5,0.5,m" frecce="2.5,1.5,3.3,1.5,x_1;5.5,1.5,6.3,1.5,x_2" titolo="Les deux masses et les trois ressorts, avec les abscisses mesurées à partir des positions d’équilibre"}
:::

## Petites oscillations amorties

:::osservazione{#oscillazioni-smorzate titolo="Amortissement visqueux"}
Lorsqu’une résistance visqueuse est ajoutée au système avec un degré de liberté, c’est-à-dire un système de force de la composante généralisée $-h\,\dot{q}$ avec $h > 0$, l’équation des petites oscillations sur une configuration d’équilibre stable devient
$$
a\,\ddot{x} + h\,\dot{x} + V''\,x = 0 ,
$$
$\ddot{x} + 2\beta\,\dot{x} + \omega_0^2\,x = 0$ avec $\beta = \dfrac{h}{2a}$ et $\omega_0^2 = \dfrac{V''}{a}$. L’équation caractéristique $s^2 + 2\beta s + \omega_0^2 = 0$ distingue les trois cas
$$
\begin{cases}
\beta < \omega_0 & x = C\,e^{-\beta t}\cos(\omega t + \varphi), \quad \omega = \sqrt{\omega_0^2 - \beta^2} \\[4pt]
\beta = \omega_0 & x = (C_1 + C_2 t)\,e^{-\beta t} \\[4pt]
\beta > \omega_0 & x = C_1 e^{s_1 t} + C_2 e^{s_2 t}, \quad s_{1,2} < 0
\end{cases}
$$
Dans le premier cas, le mouvement est oscillant avec une amplitude qui diminue comme $e^{-\beta t}$ et la pseudo-période $\dfrac{2\pi}{\omega}$ ; la valeur $h = 2a\,\omega_0$ qui sépare le premier cas des autres est la **amortissement critique**. Dans les trois cas, la solution a tendance à zéro, donc la configuration d’équilibre est asymptotiquement stable. Voir le sujet sur la dynamique d’une particule pour l’oscillateur amorti et pour la résonance.

::grafico{f="exp(-0.25*x)*cos(3*x);exp(-0.25*x)" xmin=0 xmax=12 ymin=-1.2 ymax=1.2 nomi="t,x" titolo="Oscillation amortie et courbe $C\,e^{-\beta t}$ qui en borne l’amplitude"}
:::
