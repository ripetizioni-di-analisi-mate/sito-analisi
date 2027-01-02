---
titolo: "Inéquations trigonométriques"
sommario: "Résoudre les inéquations élémentaires sur le cercle trigonométrique ou sur un graphique. Exprimer les solutions sur une période et sur toute la droite réelle. Traiter les inéquations qui s’y ramènent, les formes linéaires, homogènes ou rationnelles et les systèmes. Déterminer le domaine des fonctions trigonométriques."
---

## Inéquations trigonométriques et périodicité

:::definizione{#disequazione-goniometrica titolo="Inéquation trigonométrique"}
Un **inéquation trigonométrique** est une inéquation dans laquelle le $x$ inconnu apparaît dans l’argument d’au moins une fonction trigonométrique, par exemple
$$
2\sin x - 1 > 0 ,
\qquad
\cos^2 x \leq \frac{1}{4} ,
\qquad
\frac{\tan x - 1}{\cos x} \geq 0 .
$$
Pour le résoudre, il faut trouver tous les nombres réels $x$, c’est-à-dire tous les angles mesurés en radians, qui rendent l’inégalité vraie. L’ensemble de ces numéros s’appelle l’**ensemble de solution**. Par exemple, $x = \dfrac{\pi}{2}$ résout la première inégalité parce que $2\sin\dfrac{\pi}{2} - 1 = 1 > 0$, alors que $x = 0$ ne le fait pas parce que $2\sin 0 - 1 = -1 < 0$.
:::

:::richiamo{titolo="Équations trigonométriques élémentaires"}
Soit $-1 \leq m \leq 1$. Puis, avec $k \in \mathbb{Z}$,
$$
\sin x = m \iff x = \arcsin m + 2k\pi \quad \text{ou} \quad x = \pi - \arcsin m + 2k\pi ,
$$
$$
\cos x = m \iff x = \pm \arccos m + 2k\pi .
$$
Pour chaque $m$, nous avons $\tan x = m \iff x = \arctan m + k\pi$.
:::

::::teorema{#periodicita-soluzioni titolo="Périodicité de l’ensemble de solutions"}
Si toutes les fonctions d’une inégalité sont périodiques avec la période $T$, alors un nombre $x$ est une solution si et seulement si $x + T$ est une solution. Il suffit donc de résoudre l’inégalité dans un intervalle de longueur $T$ puis d’ajouter $kT$, avec $k \in \mathbb{Z}$, aux paramètres des intervalles résultants.

Par exemple, $\sin x$ est positif pour $0 < x < \pi$ dans l’intervalle $[0, 2\pi)$. Sinus a la période $2\pi$, donc la solution de $\sin x > 0$ sur $\mathbb{R}$ est
$$
2k\pi < x < \pi + 2k\pi , \qquad k \in \mathbb{Z} .
$$
Poser $k = 1$ donne l’intervalle $(2\pi, 3\pi)$, et le choix $k = -1$ donne l’intervalle $(-2\pi, -\pi)$.

:::dimostrazione
L’idée est que chaque côté de l’inégalité prend la même valeur à $x$ qu’à $x + T$. Soit $f(x) > 0$ l’inégalité, où $f$ est formé à partir des fonctions de la période $T$. Ensuite, $f(x + T) = f(x)$ pour chaque $x$ auquel $f$ est défini. Si $x$ est une solution, alors $f(x) > 0$, donc $f(x + T) > 0$ aussi, et $x + T$ est une solution. La répétition de l’argument avec $x - T$ au lieu de $x$ donne l’inverse.
:::
::::

:::osservazione{#intervallo-base titolo="Choix de l’intervalle initial"}
L’intervalle sur lequel l’inégalité est résolue pour la première fois peut être choisi librement, à condition que sa longueur soit $T$. Le choix habituel est $[0, 2\pi)$, mais lorsque les solutions sont proches de $x = 0$, l’intervalle $[-\pi, \pi)$ donne une expression plus compacte. Par exemple, l’inégalité $\cos x > \dfrac{1}{2}$ dans $[0, 2\pi)$ a des solutions
$$
0 \leq x < \frac{\pi}{3} \quad \text{ou} \quad \frac{5\pi}{3} < x < 2\pi ,
$$
C’est-à-dire deux intervalles. Dans $[-\pi, \pi)$, les mêmes solutions forment un seul intervalle, $-\dfrac{\pi}{3} < x < \dfrac{\pi}{3}$, et sur $\mathbb{R}$, elles sont écrites comme $-\dfrac{\pi}{3} + 2k\pi < x < \dfrac{\pi}{3} + 2k\pi$.
:::

## Inéquations élémentaires en sinus

:::teorema{#disequazioni-seno titolo="Inéquations élémentaires en sinus"}
Sur le cercle de l’unité, le sinus de $x$ est la coordonnée verticale du point correspondant à l’angle $x$. L’inégalité $\sin x > m$ demande donc les angles dont les points sont *ci-dessus* la droite horizontale $y = m$. Soit $-1 < m < 1$ et laisser $\alpha = \arcsin m$, avec $-\dfrac{\pi}{2} < \alpha < \dfrac{\pi}{2}$. La droite $y = m$ relie le cercle aux points correspondant à $\alpha$ et $\pi - \alpha$, et pour $k \in \mathbb{Z}$ nous avons
$$
\sin x > m \iff \alpha + 2k\pi < x < \pi - \alpha + 2k\pi ,
$$
$$
\sin x < m \iff \pi - \alpha + 2k\pi < x < 2\pi + \alpha + 2k\pi .
$$
Avec $\geq$ ou $\leq$, les paramètres sont inclus. Lorsque $m$ se trouve en dehors de l’intervalle $(-1, 1)$, comparez $m$ avec l’image $[-1, 1]$ de sinus.

- Si $m \geq 1$, l’inégalité $\sin x > m$ n’a pas de solutions, $\sin x \geq 1$ a les solutions $x = \dfrac{\pi}{2} + 2k\pi$, et $\sin x < m$ détient pour chaque $x$ réel si $m > 1$.
- Si $m \leq -1$, l’inégalité $\sin x < m$ n’a pas de solutions, et $\sin x > -1$ détient pour chaque $x \neq \dfrac{3\pi}{2} + 2k\pi$.

Pour $m = \dfrac{1}{2}$, nous avons $\alpha = \dfrac{\pi}{6}$ et $\pi - \alpha = \dfrac{5\pi}{6}$, donc
$$
\sin x > \frac{1}{2} \iff \frac{\pi}{6} + 2k\pi < x < \frac{5\pi}{6} + 2k\pi .
$$

::grafico{curve="cos(t),sin(t),0.5236,2.618;cos(t),sin(t),2.618,6.8068;t,0.5,-1.4,1.4" vettori="0,0,0.866,0.5;0,0,-0.866,0.5" unicolore=1 punti="0.866,0.5,vuoto,π/6;-0.866,0.5,vuoto,5π/6" etichette="1.2,0.35,y = 1/2" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 legenda=0 titolo="Les points du cercle dont la coordonnée verticale est supérieure à $\dfrac{1}{2}$ forment l’arc solide de $\dfrac{\pi}{6}$ à $\dfrac{5\pi}{6}$. Ils donnent les solutions de $\sin x > \dfrac{1}{2}$"}

:::

:::esempio{titolo="Résoudre graphiquement une inéquation en sinus"}
Résoudre $\sin x \leq -\dfrac{\sqrt{2}}{2}$. Dans l’intervalle $[0, 2\pi)$, l’équation $\sin x = -\dfrac{\sqrt{2}}{2}$ a des solutions $\dfrac{5\pi}{4}$ et $\dfrac{7\pi}{4}$ car les angles correspondants se trouvent dans les troisième et quatrième quadrants et ont un angle de référence $\dfrac{\pi}{4}$. Le graphique de $y = \sin x$ se trouve en dessous de la droite $y = -\dfrac{\sqrt{2}}{2}$ entre ces valeurs et le rencontre aux points d’arrivée. Par conséquent
$$
\frac{5\pi}{4} + 2k\pi \leq x \leq \frac{7\pi}{4} + 2k\pi , \qquad k \in \mathbb{Z} .
$$

::grafico{f="sin(x);-0.7071" area="-0.7071;sin(x);3.927;5.4978" punti="3.927,-0.7071,pieno;5.4978,-0.7071,pieno" xmin=-0.5 xmax=7 ymin=-1.5 ymax=1.5 legenda="y = \sin x;y = -\dfrac{\sqrt{2}}{2}" titolo="Dans l’intervalle $[0, 2\pi)$, le graphique sinusal se trouve sous la droite $y = -\dfrac{\sqrt{2}}{2}$ pour $\dfrac{5\pi}{4} \leq x \leq \dfrac{7\pi}{4}$"}

:::

:::attenzione
Dans l’expression $a + 2k\pi < x < b + 2k\pi$, le paramètre de gauche $a$ doit être inférieur au paramètre de droite $b$. Pour $\sin x < \dfrac{1}{2}$, les points se déplacent autour du cercle de $\dfrac{5\pi}{6}$ à $\dfrac{\pi}{6}$ jusqu’à $\dfrac{3\pi}{2}$, et l’expression $\dfrac{5\pi}{6} + 2k\pi < x < \dfrac{\pi}{6} + 2k\pi$ décrit le ensemble vide parce que $\dfrac{5\pi}{6} > \dfrac{\pi}{6}$. Par conséquent, ajoutez un tour complet au point final droit :
$$
\frac{5\pi}{6} + 2k\pi < x < \frac{13\pi}{6} + 2k\pi .
$$
Dans $[0, 2\pi)$, les mêmes solutions peuvent être écrites comme $0 \leq x < \dfrac{\pi}{6}$ ou $\dfrac{5\pi}{6} < x < 2\pi$.
:::

## Inéquations élémentaires en cosinus et en tangente

:::teorema{#disequazioni-coseno titolo="Inéquations élémentaires en cosinus"}
Le cosinus de $x$ est la coordonnée horizontale du point correspondant à $x$ sur le cercle de l’unité, donc $\cos x > m$ demande les points *à droite* de la droite verticale $x = m$. Soit $-1 < m < 1$ et laisser $\beta = \arccos m$, avec $0 < \beta < \pi$. Pour $k \in \mathbb{Z}$, nous avons
$$
\cos x > m \iff -\beta + 2k\pi < x < \beta + 2k\pi ,
$$
$$
\cos x < m \iff \beta + 2k\pi < x < 2\pi - \beta + 2k\pi .
$$
Avec $\geq$ ou $\leq$, les paramètres sont inclus. Les cas $m \geq 1$ et $m \leq -1$ sont traités comme pour sinus. Par exemple, les seules solutions de $\cos x \geq 1$ sont $x = 2k\pi$.

Pour $m = -\dfrac{1}{2}$, nous avons $\beta = \dfrac{2\pi}{3}$ et $2\pi - \beta = \dfrac{4\pi}{3}$, donc
$$
\cos x < -\frac{1}{2} \iff \frac{2\pi}{3} + 2k\pi < x < \frac{4\pi}{3} + 2k\pi .
$$

::grafico{curve="cos(t),sin(t),2.0944,4.1888;cos(t),sin(t),4.1888,8.3776;-0.5,t,-1.35,1.35" vettori="0,0,-0.5,0.866;0,0,-0.5,-0.866" unicolore=1 punti="-0.5,0.866,vuoto,2π/3;-0.5,-0.866,vuoto,4π/3" etichette="-0.45,1.3,x = −1/2" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 legenda=0 titolo="Les points avec une coordonnée horizontale inférieure à $-\dfrac{1}{2}$ forment l’arc solide de $\dfrac{2\pi}{3}$ à $\dfrac{4\pi}{3}$. Ils donnent les solutions de $\cos x < -\dfrac{1}{2}$"}

:::

:::esempio{titolo="Une inéquation en cosinus dont les solutions se situent autour de zéro"}
Résoudre $2\cos x - \sqrt{3} \geq 0$, c’est-à-dire $\cos x \geq \dfrac{\sqrt{3}}{2}$. Comme $\arccos \dfrac{\sqrt{3}}{2} = \dfrac{\pi}{6}$, les points avec une coordination horizontale supérieure ou égale à $\dfrac{\sqrt{3}}{2}$ forment l’arc de $-\dfrac{\pi}{6}$ à $\dfrac{\pi}{6}$ jusqu’au point $(1, 0)$. Par conséquent
$$
-\frac{\pi}{6} + 2k\pi \leq x \leq \frac{\pi}{6} + 2k\pi , \qquad k \in \mathbb{Z} .
$$
Dans l’intervalle $[0, 2\pi]$, prendre $k = 0$ et $k = 1$. Les solutions sont $0 \leq x \leq \dfrac{\pi}{6}$ ou $\dfrac{11\pi}{6} \leq x \leq 2\pi$.
:::

:::teorema{#disequazioni-tangente titolo="Inéquations élémentaires en tangente"}
Tangent a la période $\pi$, est définie pour $x \neq \dfrac{\pi}{2} + k\pi$, et est **croissante** sur chaque intervalle $\left( -\dfrac{\pi}{2} + k\pi, \dfrac{\pi}{2} + k\pi \right)$, où il prend chaque valeur réelle exactement une fois. Ainsi, pour chaque $m$ réel et pour $k \in \mathbb{Z}$,
$$
\tan x > m \iff \arctan m + k\pi < x < \frac{\pi}{2} + k\pi ,
$$
$$
\tan x < m \iff -\frac{\pi}{2} + k\pi < x < \arctan m + k\pi .
$$
Le paramètre $\pm\dfrac{\pi}{2} + k\pi$ est toujours exclu parce que la tangente n’est pas définie là-bas. Le paramètre $\arctan m + k\pi$ est inclus avec $\geq$ ou $\leq$. Par exemple, puisque $\arctan 1 = \dfrac{\pi}{4}$,
$$
\tan x \geq 1 \iff \frac{\pi}{4} + k\pi \leq x < \frac{\pi}{2} + k\pi .
$$

::grafico{f="tan(x);1" punti="0.7854,1,pieno;3.927,1,pieno" asintoti="x=1.5708;x=4.7124" xmin=-1.6 xmax=4.8 ymin=-4 ymax=4 legenda="y = \tan x;y = 1" titolo="Le graphique de tangente se trouve au-dessus de la droite $y = 1$ de $\dfrac{\pi}{4}$ à l’asymptote $x = \dfrac{\pi}{2}$, et ce fait se répète après chaque période $\pi$"}

:::

:::osservazione{#disequazioni-cotangente titolo="Inéquations en cotangente"}
Cotangent a la période $\pi$, est définie pour $x \neq k\pi$, et est **décroissante** sur chaque intervalle $(k\pi, \pi + k\pi)$. Soit $\gamma$ l’angle de $(0, \pi)$ pour lequel $\cot \gamma = m$. Ensuite, $\cot x > m$ tient pour $k\pi < x < \gamma + k\pi$, et $\cot x < m$ tient pour $\gamma + k\pi < x < \pi + k\pi$. Par exemple, $\cot \dfrac{\pi}{4} = 1$, de sorte que les solutions de $\cot x > 1$ sont $k\pi < x < \dfrac{\pi}{4} + k\pi$.
:::

## Changement d’argument et solutions dans un intervalle<span id="un-argument-transformé-et-des-solutions-dans-un-intervalle"></span>

:::teorema{#argomento-trasformato titolo="Inéquations avec un argument transformé"}
Une inégalité comme $\sin(ax + b) > m$, avec $a \neq 0$, peut être résolue en deux étapes. Définissez $t = ax + b$ et résoudre l’inégalité de base $\sin t > m$. Ensuite, remplacez $ax + b$ par $t$ et résolvez les inégalités résultantes pour $x$. La période $x$ devient $\dfrac{2\pi}{|a|}$ pour le sinus et le cosinus et $\dfrac{\pi}{|a|}$ pour la tangente.

Par exemple, pour résoudre $\cos\left( 2x - \dfrac{\pi}{3} \right) \leq \dfrac{1}{2}$, définissez $t = 2x - \dfrac{\pi}{3}$. L’inégalité $\cos t \leq \dfrac{1}{2}$ a des solutions $\dfrac{\pi}{3} + 2k\pi \leq t \leq \dfrac{5\pi}{3} + 2k\pi$, donc
$$
\begin{aligned}
\frac{\pi}{3} + 2k\pi \leq 2x - \frac{\pi}{3} \leq \frac{5\pi}{3} + 2k\pi
&\iff \frac{2\pi}{3} + 2k\pi \leq 2x \leq 2\pi + 2k\pi \\[6pt]
&\iff \frac{\pi}{3} + k\pi \leq x \leq \pi + k\pi .
\end{aligned}
$$
La première étape ajoute $\dfrac{\pi}{3}$ aux trois parties, et la seconde divise par $2$. La période $2k\pi$ est également divisée par $2$, devenant $k\pi$.
:::

:::attenzione
Lorsque le coefficient de $x$ est négatif, les signes d’inégalité s’inversent quand nous multiplions par un nombre négatif. Pour $\sin\left( \dfrac{\pi}{3} - x \right) \geq 0$, nous avons
$$
\begin{aligned}
2k\pi \leq \frac{\pi}{3} - x \leq \pi + 2k\pi
&\iff -\frac{\pi}{3} + 2k\pi \leq -x \leq \frac{2\pi}{3} + 2k\pi \\[6pt]
&\iff -\frac{2\pi}{3} - 2k\pi \leq x \leq \frac{\pi}{3} - 2k\pi .
\end{aligned}
$$
Comme $k$ gammes sur tout de $\mathbb{Z}$, l’entier $-k$ image aussi sur tout de $\mathbb{Z}$, et les solutions peuvent être écrites sous la forme de $-\dfrac{2\pi}{3} + 2k\pi \leq x \leq \dfrac{\pi}{3} + 2k\pi$. Pour $x = 0$, cela donne $\sin\dfrac{\pi}{3} > 0$, et en effet $0$ se trouve dans l’intervalle pour $k = 0$.
:::

:::teorema{#soluzioni-intervallo titolo="Solutions dans un intervalle spécifié"}
Lorsque des solutions sont nécessaires dans un intervalle $[p, q]$, d’abord écrire les solutions sur $\mathbb{R}$ puis donner $k$ les valeurs entières pour lesquelles les intervalles résultants chevauchent $[p, q]$. Les solutions sont les intersections de ces intervalles avec $[p, q]$.

Pour l’inégalité $\cos\left( 2x - \dfrac{\pi}{3} \right) \leq \dfrac{1}{2}$ sur l’intervalle $[0, 2\pi]$, trois valeurs de $k$ sont nécessaires :

- pour $k = -1$, nous obtenons $\left[ -\dfrac{2\pi}{3}, 0 \right]$, dont le seul point commun avec $[0, 2\pi]$ est $0$ ;
- pour $k = 0$, nous obtenons $\left[ \dfrac{\pi}{3}, \pi \right]$ ;
- pour $k = 1$, nous obtenons $\left[ \dfrac{4\pi}{3}, 2\pi \right]$.

Les solutions de $[0, 2\pi]$ sont donc $x = 0$, $\dfrac{\pi}{3} \leq x \leq \pi$ et $\dfrac{4\pi}{3} \leq x \leq 2\pi$. Le point $x = 0$ est une solution parce que $\cos\left( -\dfrac{\pi}{3} \right) = \dfrac{1}{2}$.

::grafico{f="cos(2*x-pi/3);0.5" area="0.5;cos(2*x-pi/3);1.0472;3.1416|0.5;cos(2*x-pi/3);4.1888;6.2832" punti="0,0.5,pieno;1.0472,0.5,pieno;3.1416,0.5,pieno;4.1888,0.5,pieno;6.2832,0.5,pieno" xmin=-0.5 xmax=7 ymin=-1.5 ymax=1.5 legenda="y = \cos\left( 2x - \dfrac{\pi}{3} \right);y = \dfrac{1}{2}" titolo="Dans $[0, 2\pi]$, le graphique de $\cos\left( 2x - \dfrac{\pi}{3} \right)$ se trouve sous la droite $y = \dfrac{1}{2}$ ou le rencontre à $x = 0$, pour $\dfrac{\pi}{3} \leq x \leq \pi$ et pour $\dfrac{4\pi}{3} \leq x \leq 2\pi$"}

:::

## Inéquations se ramenant aux cas élémentaires

:::teorema{#disequazioni-sostituzione titolo="Inéquations impliquant une fonction trigonométrique unique"}
Si une inéquation ne comporte qu’une seula fonction trigonométrique du même argument, par exemple $\sin x$, définissez $t = \sin x$ pour obtenir une inéquation algébrique dans la variable $t$. Résoudre cette inégalité, puis revenir à la variable $x$ en résolvant les inégalités de base et en prenant l’union de leurs solutions. Avec $t = \sin x$ ou $t = \cos x$, seules les valeurs de $t$ dans $[-1, 1]$ sont pertinentes. Avec $t = \tan x$, chaque valeur réelle est possible.

Par exemple, $2\cos^2 x - \cos x - 1 \leq 0$ devient, avec $t = \cos x$,
$$
2t^2 - t - 1 \leq 0 \iff (2t + 1)(t - 1) \leq 0 \iff -\frac{1}{2} \leq t \leq 1 .
$$
La condition $\cos x \leq 1$ tient pour chaque $x$, donc cela laisse $\cos x \geq -\dfrac{1}{2}$, c’est-à-dire,
$$
-\frac{2\pi}{3} + 2k\pi \leq x \leq \frac{2\pi}{3} + 2k\pi .
$$

::grafico{curve="cos(t),sin(t),-2.0944,2.0944;cos(t),sin(t),2.0944,4.1888;-0.5,t,-1.35,1.35" punti="-0.5,0.866,pieno,2π/3;-0.5,-0.866,pieno,−2π/3" etichette="-0.45,1.3,x = −1/2" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 legenda=0 titolo="Les solutions de $2\cos^2 x - \cos x - 1 \leq 0$ correspondent aux points avec la coordonnée horizontale $\cos x \geq -\dfrac{1}{2}$, c’est-à-dire l’arc solide de $-\dfrac{2\pi}{3}$ à $\dfrac{2\pi}{3}$"}

:::

:::esempio{titolo="Transformer une inégalité en utilisant des identités à double angle"}
Résoudre $\cos 2x + 3\cos x + 2 \geq 0$. L’inégalité contient deux arguments différents, $2x$ et $x$. L’identité double-angle $\cos 2x = 2\cos^2 x - 1$, dérivée dans le sujet sur les identités trigonométriques, donne une inéquation impliquant seulement $\cos x$ :
$$
2\cos^2 x + 3\cos x + 1 \geq 0 .
$$
Avec $t = \cos x$, le $2t^2 + 3t + 1 = (2t + 1)(t + 1)$ trinôme a des racines $-1$ et $-\dfrac{1}{2}$ et son graphique s’ouvre vers le haut, donc il est supérieur ou égal à $0$ pour $t \leq -1$ ou $t \geq -\dfrac{1}{2}$. Puisque $\cos x \geq -1$ pour chaque $x$, la condition $\cos x \leq -1$ est équivalente à $\cos x = -1$, c’est-à-dire à $x = \pi + 2k\pi$. La condition $\cos x \geq -\dfrac{1}{2}$ donne $-\dfrac{2\pi}{3} + 2k\pi \leq x \leq \dfrac{2\pi}{3} + 2k\pi$. Les solutions sont donc
$$
-\frac{2\pi}{3} + 2k\pi \leq x \leq \frac{2\pi}{3} + 2k\pi \quad \text{ou} \quad x = \pi + 2k\pi .
$$
Pour $x = \pi$, le côté gauche est égal à $1 - 3 + 2 = 0$, de sorte que les points $x = \pi + 2k\pi$ sont des solutions. Comme il n’y a pas d’autres solutions près de ces points, elles s’appellent **solutions isolées**.
:::

:::attenzione
La division des deux côtés par une expression contenant $x$ modifie la solution définie si cette expression peut être négative ou nulle. Par exemple, diviser $\sin^2 x > \sin x$ par $\sin x$ donnerait $\sin x > 1$, qui n’a pas de solutions. Pourtant, l’inégalité initiale a des solutions, puisque pour $x = \dfrac{3\pi}{2}$, nous avons $\sin^2 x = 1 > -1 = \sin x$. Déplacez tous les termes à gauche et facteur :
$$
\sin x\,(\sin x - 1) > 0 .
$$
Le facteur $\sin x - 1$ est négatif pour $x \neq \dfrac{\pi}{2} + 2k\pi$, donc le produit est positif lorsque $\sin x < 0$, c’est-à-dire pour $\pi + 2k\pi < x < 2\pi + 2k\pi$.
:::

## Inéquations linéaires en sinus et en cosinus

:::definizione{#disequazioni-lineari titolo="Une inéquation linéaire en sinus et en cosinus"}
Une **inégalité linéaire** en sinus et en cosinus a la forme
$$
a\sin x + b\cos x + c > 0 ,
$$
ou du même forme avec $<$, $\geq$ ou $\leq$, où $a$, $b$ et $c$ sont des nombres réels avec $a \neq 0$ et $b \neq 0$. Le nom reflète le fait que $\sin x$ et $\cos x$ apparaissent à la première puissance. Par exemple, $\sin x + \sqrt{3}\cos x > 1$ est linéaire avec $a = 1$, $b = \sqrt{3}$ et $c = -1$. Les inégalités linéaires peuvent être résolues par la méthode de l’angle auxiliaire, la méthode graphique ou les formules de demi-angle tangente.
:::

:::richiamo{titolo="Identité de l’angle auxiliaire"}
Soient $a$ et $b$ soient des nombres réels qui ne sont pas à la fois zéro et que $r = \sqrt{a^2 + b^2}$. Ensuite, il y a un angle $\varphi$ avec $\cos\varphi = \dfrac{a}{r}$ et $\sin\varphi = \dfrac{b}{r}$, et pour chaque vrai $x$,
$$
a\sin x + b\cos x = r\sin(x + \varphi) .
$$
:::

:::teorema{#metodo-angolo-aggiunto titolo="Méthode de l’angle auxiliaire"}
Par l’identité de l’angle auxiliaire, l’inégalité $a\sin x + b\cos x + c > 0$ devient $r\sin(x + \varphi) > -c$. Comme $r > 0$, la division par $r$ préserve la direction de l’inégalité, et nous obtenons l’inégalité de base avec un argument transformé
$$
\sin(x + \varphi) > -\frac{c}{r} .
$$
Pour $\sin x + \sqrt{3}\cos x > 1$, nous avons $r = \sqrt{1 + 3} = 2$, $\cos\varphi = \dfrac{1}{2}$, et $\sin\varphi = \dfrac{\sqrt{3}}{2}$, donc $\varphi = \dfrac{\pi}{3}$ et
$$
2\sin\left( x + \frac{\pi}{3} \right) > 1 \iff \sin\left( x + \frac{\pi}{3} \right) > \frac{1}{2} .
$$
L’argument $x + \dfrac{\pi}{3}$ doit se trouver entre $\dfrac{\pi}{6} + 2k\pi$ et $\dfrac{5\pi}{6} + 2k\pi$. La soustraction $\dfrac{\pi}{3}$ donne
$$
-\frac{\pi}{6} + 2k\pi < x < \frac{\pi}{2} + 2k\pi .
$$
:::

:::teorema{#metodo-grafico-lineari titolo="Méthode graphique"}
Définit les valeurs $X = \cos x$ et $Y = \sin x$. Le point $(X, Y)$ est le point du cercle de l’unité correspondant à l’angle $x$, de sorte qu’il satisfait à $X^2 + Y^2 = 1$. L’inégalité $a\sin x + b\cos x + c > 0$ devient $aY + bX + c > 0$, qui dans le plan $XY$ décrit un demi-plan borné par la droite $aY + bX + c = 0$. Les solutions sont les angles dont les points sont situés sur le cercle *et* dans le demi-plan :
$$
\begin{cases}
aY + bX + c > 0 \\[4pt]
X^2 + Y^2 = 1
\end{cases}
$$
Pour $\sin x + \sqrt{3}\cos x > 1$, la droite est $Y = 1 - \sqrt{3}X$. Substituer dans l’équation du cercle donne $X^2 + \left( 1 - \sqrt{3}X \right)^2 = 1$, c’est-à-dire $4X^2 - 2\sqrt{3}X = 0$, avec les solutions $X = 0$ et $X = \dfrac{\sqrt{3}}{2}$. La droite se croise donc le cercle aux $(0, 1)$ et $\left( \dfrac{\sqrt{3}}{2}, -\dfrac{1}{2} \right)$, correspondant aux angles $\dfrac{\pi}{2}$ et $-\dfrac{\pi}{6}$. L’origine ne satisfait *pas* $Y + \sqrt{3}X > 1$, de sorte que le demi-plan est celui qui ne contient pas l’origine. L’arc de la solution va de $-\dfrac{\pi}{6}$ à $\dfrac{\pi}{2}$ jusqu’à $(1, 0)$. Le résultat est d’accord avec celui de la méthode de l’angle auxiliaire.

::grafico{curve="cos(t),sin(t),-0.5236,1.5708;cos(t),sin(t),1.5708,5.7596;t,1-1.7321*t,-0.25,1.3" punti="0,1,vuoto,π/2;0.866,-0.5,vuoto,−π/6" etichette="0.75,0.35,Y = 1 − √3 X" nomi="X,Y" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.5 uguale=1 legenda=0 titolo="La droite $Y = 1 - \sqrt{3}X$ relie le cercle aux points correspondant aux angles $-\dfrac{\pi}{6}$ et $\dfrac{\pi}{2}$. L’arc solide se trouve dans le demi-plan $Y + \sqrt{3}X > 1$"}

:::

:::osservazione{#metodo-parametriche titolo="Changement de variable par la tangente de l’angle moitié"}
Pour $x \neq \pi + 2k\pi$, nous pouvons définir $t = \tan\dfrac{x}{2}$ et utiliser les formules de demi-angle tangente
$$
\sin x = \frac{2t}{1 + t^2} ,
\qquad
\cos x = \frac{1 - t^2}{1 + t^2} .
$$
L’inégalité devient une inégalité rationnelle dans $t$. Les valeurs $x = \pi + 2k\pi$, exclues par la substitution, doivent être vérifiées séparément dans l’inégalité initiale. Pour $\sin x + \cos x > 1$, multipliez les deux côtés par $1 + t^2$, ce qui est positif, pour obtenir
$$
2t + 1 - t^2 > 1 + t^2 \iff 2t\,(1 - t) > 0 \iff 0 < t < 1 .
$$
La condition $0 < \tan\dfrac{x}{2} < 1$ donne $k\pi < \dfrac{x}{2} < \dfrac{\pi}{4} + k\pi$, c’est-à-dire $2k\pi < x < \dfrac{\pi}{2} + 2k\pi$. Pour $x = \pi$, nous avons $\sin\pi + \cos\pi = -1$, qui n’est pas plus grand que $1$, donc les valeurs exclues ne sont pas des solutions.
:::

## Inéquations homogènes

:::definizione{#disequazioni-omogenee titolo="Une inéquation homogène du second degré"}
Une inéquation **homogène quadratique** dans le sinus et le cosinus a la forme
$$
a\sin^2 x + b\sin x\cos x + c\cos^2 x > 0 ,
$$
ou le même forme avec $<$, $\geq$ ou $\leq$. Chaque terme a un degré $2$ total en $\sin x$ et $\cos x$. Par exemple, $\sin^2 x - (1 + \sqrt{3})\sin x\cos x + \sqrt{3}\cos^2 x < 0$ est homogène avec $a = 1$, $b = -(1 + \sqrt{3})$ et $c = \sqrt{3}$.
:::

::::teorema{#risoluzione-omogenee titolo="Résoudre une inéquation homogène"}
Pour les valeurs de $x$ avec $\cos x \neq 0$, l’inégalité $a\sin^2 x + b\sin x\cos x + c\cos^2 x > 0$ est équivalente à
$$
a\tan^2 x + b\tan x + c > 0 .
$$
Pour les valeurs de $x$ avec $\cos x = 0$, c’est-à-dire pour $x = \dfrac{\pi}{2} + k\pi$, la gauche est égale à $a$, de sorte que ces valeurs sont des solutions si et seulement si $a > 0$.

Dans l’exemple $\sin^2 x - (1 + \sqrt{3})\sin x\cos x + \sqrt{3}\cos^2 x < 0$, nous obtenons, avec $t = \tan x$,
$$
t^2 - (1 + \sqrt{3})\,t + \sqrt{3} < 0 \iff (t - 1)(t - \sqrt{3}) < 0 \iff 1 < t < \sqrt{3} .
$$
Donc $\dfrac{\pi}{4} + k\pi < x < \dfrac{\pi}{3} + k\pi$. Pour $x = \dfrac{\pi}{2} + k\pi$, la gauche est égale à $a = 1$, ce qui n’est pas négatif, donc ces valeurs ne sont pas ajoutées.

:::dimostrazione
L’idée est de diviser par $\cos^2 x$, ce qui est positif lorsque $\cos x \neq 0$. Supposons que $\cos x \neq 0$. Ensuite, $\cos^2 x > 0$, et diviser les deux côtés par un nombre positif préserve la direction de l’inégalité. Comme $\dfrac{\sin^2 x}{\cos^2 x} = \tan^2 x$ et $\dfrac{\sin x\cos x}{\cos^2 x} = \tan x$, cela donne $a\tan^2 x + b\tan x + c > 0$. Maintenant, supposez $\cos x = 0$. Puis $\sin^2 x = 1 - \cos^2 x = 1$, et le côté gauche réduit à $a \cdot 1 + b \cdot 0 + c \cdot 0 = a$.
:::
::::

:::esempio{titolo="Une inéquation homogène à coefficient nul"}
Résoudre $\sin x\cos x + \cos^2 x \leq 0$, qui est homogène avec $a = 0$. Pour $\cos x \neq 0$, divisez par $\cos^2 x > 0$ pour obtenir $\tan x + 1 \leq 0$, c’est-à-dire $\tan x \leq -1$, qui donne $-\dfrac{\pi}{2} + k\pi < x \leq -\dfrac{\pi}{4} + k\pi$. Pour $\cos x = 0$, le côté gauche est égal à $a = 0$, et $0 \leq 0$ est vrai, de sorte que les valeurs $x = -\dfrac{\pi}{2} + k\pi$ sont également des solutions. Prendre l’union des deux parties donne
$$
-\frac{\pi}{2} + k\pi \leq x \leq -\frac{\pi}{4} + k\pi .
$$
Le même résultat découle de la factorisation $\cos x\,(\sin x + \cos x) \leq 0$.
:::

:::teorema{#riconducibili-omogenee titolo="Inéquations se ramenant à une forme homogène"}
Une inégalité de la forme $a\sin^2 x + b\sin x\cos x + c\cos^2 x > d$, avec $d \neq 0$, devient homogène si le terme constant est écrit comme $d = d\,(\sin^2 x + \cos^2 x)$, par l’identité pythagorienne. Par exemple,
$$
\sin^2 x + 2\sin x\cos x + 3\cos^2 x > 2
$$
devient $\sin^2 x + 2\sin x\cos x + 3\cos^2 x - 2\sin^2 x - 2\cos^2 x > 0$, c’est-à-dire
$$
-\sin^2 x + 2\sin x\cos x + \cos^2 x > 0 .
$$
Pour $\cos x \neq 0$, cela donne $-t^2 + 2t + 1 > 0$ avec $t = \tan x$, c’est-à-dire $t^2 - 2t - 1 < 0$, qui détient $1 - \sqrt{2} < t < 1 + \sqrt{2}$. Comme $\tan\dfrac{\pi}{8} = \sqrt{2} - 1$ et $\tan\dfrac{3\pi}{8} = \sqrt{2} + 1$, valeurs obtenues en utilisant les identités de demi-angle, nous avons
$$
-\frac{\pi}{8} + k\pi < x < \frac{3\pi}{8} + k\pi .
$$
Pour $\cos x = 0$, la partie gauche de la forme homogène est égale à $a = -1$, ce qui n’est pas positif, il n’y a donc pas d’autres solutions à ajouter.
:::

:::osservazione
Une inégalité homogène peut également être résolue en utilisant les identités à double angle, qui la transforment en une inégalité linéaire dans l’angle $2x$. Comme $\cos^2 x - \sin^2 x = \cos 2x$ et $2\sin x\cos x = \sin 2x$, l’inégalité dans l’exemple précédent devient $\cos 2x + \sin 2x > 0$, c’est-à-dire $\sqrt{2}\sin\left( 2x + \dfrac{\pi}{4} \right) > 0$ par la méthode de l’angle auxiliaire. Les solutions $0 + 2k\pi < 2x + \dfrac{\pi}{4} < \pi + 2k\pi$ donnent encore $-\dfrac{\pi}{8} + k\pi < x < \dfrac{3\pi}{8} + k\pi$.
:::

## Inéquations portant sur des produits ou des quotients

:::teorema{#segno-prodotto-quoziente titolo="Détermination du signe d’un produit ou d’un quotient"}
Une inégalité **produit** a la forme $f_1(x) \cdot f_2(x) \cdots f_n(x) > 0$, et une inégalité **rationnel** a la forme $\dfrac{N(x)}{D(x)} > 0$, ou les mêmes formes avec $<$, $\geq$ ou $\leq$. Par les règles du signe, le signe d’un produit ou d’un quotient dépend des signes de ses facteurs. La méthode est la suivante.

- Choisir un intervalle dont la longueur équivaut à une période commune de tous les facteurs, généralement $[0, 2\pi)$.
- Déterminer le signe de chaque facteur dans cet intervalle en résolvant l’inégalité de base $f_i(x) > 0$ et marquer ses zéros.
- Enregistrer les signes dans un **tableau des signes** et déterminer le signe du produit ou du quotient sur chaque intervalle.
- Sélectionnez les intervalles requis et ajouter des multiples entiers de la période. Les zéros du dénominateur sont toujours exclus.

Pour $\cos x\,\big( 2\sin x - \sqrt{3} \big) > 0$, la période commune est $2\pi$. Le facteur $2\sin x - \sqrt{3}$ est positif pour $\dfrac{\pi}{3} < x < \dfrac{2\pi}{3}$, et le facteur $\cos x$ pour $0 \leq x < \dfrac{\pi}{2}$ et pour $\dfrac{3\pi}{2} < x < 2\pi$. Le tableau de signe dans $[0, 2\pi)$ est

| | $\left( 0, \dfrac{\pi}{3} \right)$ | $\left( \dfrac{\pi}{3}, \dfrac{\pi}{2} \right)$ | $\left( \dfrac{\pi}{2}, \dfrac{2\pi}{3} \right)$ | $\left( \dfrac{2\pi}{3}, \dfrac{3\pi}{2} \right)$ | $\left( \dfrac{3\pi}{2}, 2\pi \right)$ |
| --- | --- | --- | --- | --- | --- |
| $2\sin x - \sqrt{3}$ | $-$ | $+$ | $+$ | $-$ | $-$ |
| $\cos x$ | $+$ | $+$ | $-$ | $-$ | $+$ |
| produit | $-$ | $+$ | $-$ | $+$ | $-$ |

Le produit est positif aux deuxième et quatrième intervalles, de sorte que les solutions sont
$$
\frac{\pi}{3} + 2k\pi < x < \frac{\pi}{2} + 2k\pi \quad \text{ou} \quad \frac{2\pi}{3} + 2k\pi < x < \frac{3\pi}{2} + 2k\pi .
$$

::grafico{assi=0 uguale=1 linee="1.0472,2 2.0944,2;0,1 1.5708,1;4.7124,1 6.2832,1;1.0472,0 1.5708,0;2.0944,0 4.7124,0" segmenti="0,2,1.0472,2;2.0944,2,6.2832,2;1.5708,1,4.7124,1;0,0,1.0472,0;1.5708,0,2.0944,0;4.7124,0,6.2832,0" punti="1.0472,2,pieno;2.0944,2,pieno;1.5708,1,pieno;4.7124,1,pieno;1.0472,0,vuoto;1.5708,0,vuoto;2.0944,0,vuoto;4.7124,0,vuoto" etichette="-1.6,2,2 sin x − √3;-1.6,1,cos x;-1.6,0,produit;0,2.6,0;1.0472,2.6,π/3;1.5708,2.6,π/2;2.0944,2.6,2π/3;4.7124,2.6,3π/2;6.2832,2.6,2π;1.5708,2.25,+;0.52,0.25,−;1.31,0.25,+;1.83,0.25,−;3.4,0.25,+;5.5,0.25,−" xmin=-3 xmax=6.6 ymin=-0.5 ymax=2.9 titolo="Tableau des signes pour $\cos x\,\big( 2\sin x - \sqrt{3} \big)$ dans $[0, 2\pi)$. Une trait plein indique un signe positif, et une droite en tirets un signe négatif"}

:::

:::esempio{titolo="Une inéquation rationnelle"}
Résoudre $\dfrac{1 - 2\sin x}{\sin x} \geq 0$ dans $[0, 2\pi)$. Le numérateur est positif pour $\sin x < \dfrac{1}{2}$, c’est-à-dire pour $0 \leq x < \dfrac{\pi}{6}$ et pour $\dfrac{5\pi}{6} < x < 2\pi$, et s’annule aux $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$. Le dénominateur est positif pour $0 < x < \pi$ et s’annule à $0$ et $\pi$, qui sont donc exclus. Le quotient est

- positif sur $\left( 0, \dfrac{\pi}{6} \right)$ et sur $\left( \dfrac{5\pi}{6}, \pi \right)$, où le numérateur et le dénominateur sont positifs ;
- négatif sur $\left( \dfrac{\pi}{6}, \dfrac{5\pi}{6} \right)$, où le numérateur est négatif et le dénominateur positif ;
- négatif sur $(\pi, 2\pi)$, où le numérateur est positif et le dénominateur négatif.

Les zéros du numérateur, $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$, font que le quotient est égal à $0$ et sont inclus. Les solutions sont donc $0 < x \leq \dfrac{\pi}{6}$ ou $\dfrac{5\pi}{6} \leq x < \pi$, et sur $\mathbb{R}$ nous ajoutons $2k\pi$.
:::

:::attenzione
Multiplier les deux côtés d’une inégalité rationnelle par son dénominateur change la solution définie lorsque le dénominateur peut être négatif. Par exemple, multiplier $\dfrac{1 - 2\sin x}{\sin x} \geq 0$ par $\sin x$ donnerait $1 - 2\sin x \geq 0$, qui détient pour $x = \dfrac{3\pi}{2}$. Pourtant, pour $x = \dfrac{3\pi}{2}$, le quotient est $\dfrac{1 + 2}{-1} = -3$, donc $\dfrac{3\pi}{2}$ n’est *pas* une solution.
:::

:::osservazione{#fattori-segno-costante titolo="Facteurs avec un signe constant"}
Un facteur qui a toujours le même signe peut être omis de l’analyse du signe, à condition que ses restrictions soient maintenues. Par exemple, $2 + \cos x \geq 1$ pour chaque $x$, donc $\dfrac{\sin x}{2 + \cos x} > 0$ est équivalent à $\sin x > 0$. Le facteur $1 - \sin x$ est positif pour $x \neq \dfrac{\pi}{2} + 2k\pi$ et zéro pour $x = \dfrac{\pi}{2} + 2k\pi$, donc $\dfrac{2\cos x + 1}{1 - \sin x} \geq 0$ est équivalent au système
$$
\begin{cases}
2\cos x + 1 \geq 0 \\[4pt]
x \neq \dfrac{\pi}{2} + 2k\pi
\end{cases}
$$
dont les solutions sont $-\dfrac{2\pi}{3} + 2k\pi \leq x \leq \dfrac{2\pi}{3} + 2k\pi$ avec $x \neq \dfrac{\pi}{2} + 2k\pi$.
:::

## Systèmes d’inéquations trigonométriques

:::definizione{#sistemi-disequazioni titolo="Un système d’inéquations trigonométriques"}
Un **système** d’inéquations trigonométriques demande les valeurs de $x$ qui satisfont *toutes* les inéquations simultanément. Son ensemble de solutions est donc l’**intersection** des ensembles de solutions des inégalités individuelles. Résoudre chaque inégalité dans le même intervalle dont la longueur est égale à une période commune, entrecroisez les intervalles et ajouter finalement des multiples entiers de la période.

Par exemple, il faut considérer le système
$$
\begin{cases}
2\sin x - 1 > 0 \\[4pt]
\tan x < 1
\end{cases}
$$
Sinus a la période $2\pi$ et tangent a la période $\pi$, donc une période commune est $2\pi$, et nous travaillons dans $[0, 2\pi)$. La première inégalité a des solutions $\dfrac{\pi}{6} < x < \dfrac{5\pi}{6}$. La seconde, répétée sur les deux branches de tangente dans $[0, 2\pi)$, a des solutions
$$
0 \leq x < \frac{\pi}{4} , \qquad \frac{\pi}{2} < x < \frac{5\pi}{4} , \qquad \frac{3\pi}{2} < x < 2\pi .
$$
Les points communs sont ceux de $\left( \dfrac{\pi}{6}, \dfrac{\pi}{4} \right)$ et $\left( \dfrac{\pi}{2}, \dfrac{5\pi}{6} \right)$. Les solutions du système sont donc
$$
\frac{\pi}{6} + 2k\pi < x < \frac{\pi}{4} + 2k\pi \quad \text{ou} \quad \frac{\pi}{2} + 2k\pi < x < \frac{5\pi}{6} + 2k\pi .
$$

::grafico{curve="cos(t),sin(t),0.5236,0.7854;cos(t),sin(t),0.7854,1.5708;t,0.5,-1.4,1.4;cos(t),sin(t),1.5708,2.618;cos(t),sin(t),2.618,6.8068;t,t,-1.1,1.1" punti="0.866,0.5,vuoto,π/6;0.7071,0.7071,vuoto,π/4;0,1,vuoto,π/2;-0.866,0.5,vuoto,5π/6" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 legenda=0 titolo="La droite $y = \dfrac{1}{2}$ sépare les points satisfaisant $\sin x > \dfrac{1}{2}$ du reste du cercle, et la droite $y = x$ passe par les points où $\tan x = 1$. Les arcs solides de $\dfrac{\pi}{6}$ à $\dfrac{\pi}{4}$ et de $\dfrac{\pi}{2}$ à $\dfrac{5\pi}{6}$ donnent les solutions du système"}

:::

:::osservazione
Pour vérifier les solutions d’un système, remplacer une valeur intérieure par une valeur de chaque intervalle résultant. Dans le système précédent, $x = \dfrac{2\pi}{3}$ donne $2\sin x - 1 = \sqrt{3} - 1 > 0$ et $\tan x = -\sqrt{3} < 1$, donc c’est une solution. La valeur $x = \dfrac{\pi}{3}$ donne $\tan x = \sqrt{3}$, qui n’est pas moins de $1$, donc ce n’est pas une solution même si elle satisfait la première inégalité.
:::

## Domaines de définition des fonctions trigonométriques

:::teorema{#dominio-funzioni-goniometriche titolo="Domaine d’une fonction trigonométrique"}
L’**ensemble de définition** d’une fonction $y = f(x)$ est l’ensemble des valeurs de $x$ pour lesquelles l’expression $f(x)$ est définie. Pour les fonctions formées à partir de fonctions trigonométriques, les conditions sont les suivantes.

- Un dénominateur doit différer de $0$.
- Le radicande d’une racine d’indice pair doit être supérieur ou égal à $0$.
- L’argument d’un logarithme doit être supérieur à $0$.
- L’argument de tangent doit différer de $\dfrac{\pi}{2} + k\pi$, et l’argument de cotangent doit différer de $k\pi$.
- Les arguments de $\arcsin$ et $\arccos$ doivent être dans $[-1, 1]$.

Toutes les conditions doivent être maintenues simultanément, alors écrivez-les comme un système. Le domaine est la solution de ce système. Par exemple, la fonction $f(x) = \sqrt{2\sin x - 1}$ est définie lorsque $2\sin x - 1 \geq 0$, c’est-à-dire $\sin x \geq \dfrac{1}{2}$, son domaine est
$$
\frac{\pi}{6} + 2k\pi \leq x \leq \frac{5\pi}{6} + 2k\pi .
$$

::grafico{f="sqrt(2*sin(x)-1);sin(x)" punti="0.5236,0,pieno;2.618,0,pieno" segmenti="0.5236,0,0.5236,0.5;2.618,0,2.618,0.5" xmin=-0.5 xmax=6.6 ymin=-1.5 ymax=1.5 legenda="y = \sqrt{2\sin x - 1};y = \sin x" titolo="Dans $[0, 2\pi]$, la fonction $\sqrt{2\sin x - 1}$ est définie uniquement lorsque $\sin x \geq \dfrac{1}{2}$, c’est-à-dire pour $\dfrac{\pi}{6} \leq x \leq \dfrac{5\pi}{6}$"}

:::

:::esempio{titolo="Domaines impliquant logarithmes et fractions"}
La fonction $g(x) = \ln(\tan x)$ est définie lorsque la tangente est définie et positive. Le système
$$
\begin{cases}
x \neq \dfrac{\pi}{2} + k\pi \\[4pt]
\tan x > 0
\end{cases}
$$
a des solutions $k\pi < x < \dfrac{\pi}{2} + k\pi$ car sur chaque branche la tangente est positive entre son zéro $k\pi$ et l’asymptote $\dfrac{\pi}{2} + k\pi$.

La fonction $h(x) = \dfrac{\sqrt{\cos x}}{2\sin x - 1}$ nécessite un radicande non négatif et un dénominateur non nul :
$$
\begin{cases}
\cos x \geq 0 \\[4pt]
2\sin x - 1 \neq 0
\end{cases}
$$
Dans l’intervalle $\left[ -\dfrac{\pi}{2}, \dfrac{3\pi}{2} \right)$, la première condition donne $-\dfrac{\pi}{2} \leq x \leq \dfrac{\pi}{2}$. La seconde exclut $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$, et de ces deux valeurs, seule $\dfrac{\pi}{6}$ se situe dans l’intervalle obtenu. Le domaine est donc
$$
-\frac{\pi}{2} + 2k\pi \leq x < \frac{\pi}{6} + 2k\pi \quad \text{ou} \quad \frac{\pi}{6} + 2k\pi < x \leq \frac{\pi}{2} + 2k\pi .
$$
:::
