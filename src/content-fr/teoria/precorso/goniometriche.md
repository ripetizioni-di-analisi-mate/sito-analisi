---
titolo: "Équations et inéquations trigonométriques"
sommario: "Définir le sinus, le cosinus et la tangente sur le cercle trigonométrique, établir les identités qui les relient et choisir une méthode de résolution adaptée à chaque type d’équation ou d’inéquation."
---

## Cercle trigonométrique

:::definizione{#circonferenza-goniometrica titolo="Cercle trigonométrique, sinus et cosinus"}
Dans le plan cartésien, chaque point est déterminé par deux coordonnées, l’**abscisse** lue sur l’axe horizontal et l’**ordonnée** lue sur l’axe vertical. L’origine a pour coordonnées $(0, 0)$. Le **cercle trigonométrique** est le cercle de centre l’origine et de rayon $1$. Un angle $x$, mesuré en radians à partir du demi-axe horizontal positif dans le sens inverse des aiguilles d’une montre, détermine sur ce cercle un point $P$. On pose alors
$$
\cos x = \text{abscisse de } P, \qquad \sin x = \text{coordonnées de } P .
$$
Puisque $P$ se trouve sur le cercle de rayon $1$, nous avons $-1 \leq \sin x \leq 1$ et $-1 \leq \cos x \leq 1$. L’ajout de $2\pi$ à l’angle ne modifie pas le point $P$, donc la sinus et le cosinus sont **périodique** avec la période $2\pi$ :
$$
\sin(x + 2\pi) = \sin x, \qquad \cos(x + 2\pi) = \cos x .
$$
En raison de cette périodicité, une équation trigonométrique qui a une solution a **infiniment nombreux**, et les solutions sont écrites comme des familles selon un entier.

::grafico{curve="cos(t),sin(t),0,6.29;0.25*cos(t),0.25*sin(t),0,1.047" uguale=1 xmin=-1.4 xmax=1.4 ymin=-1.3 ymax=1.3 segmenti="0,0,0.5,0.866" vettori="0,0,0.5,0;0.5,0,0.5,0.866,sin x" punti="0.5,0.866,pieno,P" etichette="0.28,0.2,x;0.1,-0.17,cos x" titolo="Cercle unitaire : l’angle $x$ détermine le point $P$, avec abscisse $\cos x$ et l’ordonné $\sin x$"}
:::

:::osservazione
La mesure radienne d’un angle est la longueur de l’arc que l’angle détermine sur le cercle de l’unité. Le tour complet mesure $2\pi$, de sorte que l’angle de $180°$ correspond à $\pi$. Si $\alpha$ est la mesure en degrés et $x$ la mesure en radians, la proportion $\alpha : 180 = x : \pi$ est donc maintenue, c’est-à-dire :
$$
x = \frac{\pi}{180}\,\alpha .
$$
Par exemple, l’angle de $150°$ mesure $\dfrac{150}{180}\,\pi = \dfrac{5\pi}{6}$, et l’angle de $45°$ mesure $\dfrac{\pi}{4}$. Les solutions des équations trigonométriques sont écrites en radians, comme la période $2\pi$ qui apparaît dans les familles de solutions.
:::

:::definizione{#tangente titolo="Tangente"}
$$
\tan x = \frac{\sin x}{\cos x}, \qquad \text{pour } \cos x \neq 0, \ \text{c’est-à-dire } x \neq \frac{\pi}{2} + n\pi, \ n \in \mathbb{Z} .
$$
La tangente est **périodique** avec la période $\pi$ : l’ajout de $\pi$ à l’angle change le signe de sinus et de cosinus, donc leur rapport **ne change pas**. Sur le cercle unitaire, $\tan x$ est l’ordonnée du point où la droite passant par l’origine et $P$ intersectionne la droite tangente au cercle au point $(1, 0)$.

::grafico{curve="cos(t),sin(t),0,6.29" uguale=1 xmin=-1.4 xmax=1.6 ymin=-1.3 ymax=1.4 segmenti="1,-1.3,1,1.4;0,0,1,1" vettori="1,0,1,1,tan x" punti="0.7071,0.7071,pieno,P;1,1,pieno,T" titolo="$\tan x$ est l’ordonnée du point $T$ où la droite $OP$ rencontre la droite tangente au cercle à $(1, 0)$ ; ici $x = \dfrac{\pi}{4}$ et $\tan x = 1$"}
:::

:::osservazione
Le signe de sinus et de cosinus est le signe des coordonnées de $P$, donc il dépend du quadrant dans lequel se trouve $P$ ; la tangente est positive lorsque sinus et cosinus ont le même signe.

- Premier quadrant, $0 < x < \dfrac{\pi}{2}$ : $\sin x > 0$, $\cos x > 0$, $\tan x > 0$.
- Deuxième quadrant, $\dfrac{\pi}{2} < x < \pi$ : $\sin x > 0$, $\cos x < 0$, $\tan x < 0$.
- Troisième quadrant, $\pi < x < \dfrac{3\pi}{2}$ : $\sin x < 0$, $\cos x < 0$, $\tan x > 0$.
- Quatrième quadrant, $\dfrac{3\pi}{2} < x < 2\pi$ : $\sin x < 0$, $\cos x > 0$, $\tan x < 0$.

Par exemple, $\dfrac{4\pi}{3} = \pi + \dfrac{\pi}{3}$ se trouve dans le troisième quadrant, donc $\sin\dfrac{4\pi}{3} = -\dfrac{\sqrt{3}}{2}$ et $\cos\dfrac{4\pi}{3} = -\dfrac{1}{2}$, alors que $\tan\dfrac{4\pi}{3} = \sqrt{3}$ est positif. Le signe dans les quadrants est utilisé pour choisir le signe correct lorsqu’une valeur est obtenue à partir de l’identité Pythagore.
:::

:::definizione{#valori-notevoli titolo="Valeurs remarquables"}
| $x$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ | $\dfrac{3\pi}{2}$ |
|---|---|---|---|---|---|---|---|
| $\sin x$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ | $0$ | $-1$ |
| $\cos x$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ | $-1$ | $0$ |
| $\tan x$ | $0$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | non défini | $0$ | non défini |

Ces valeurs, ainsi que les symétries des angles associés, couvrent *tous* les angles spéciaux du cercle. Les solutions des équations trigonométriques dans les exercices sont presque toujours exprimées par des angles de ce tableau.
:::

## Les identités

::::teorema{#identita-fondamentale titolo="Identité pythagorienne"}
Pour chaque $x \in \mathbb{R}$,
$$
\sin^2 x + \cos^2 x = 1 .
$$
C’est le **Théorème de Pythagore** appliqué au triangle avec les côtés de l’angle droit $|\cos x|$ et $|\sin x|$ et hypoténuse le rayon $1$. Il est utilisé pour passer d’une fonction à l’autre : étant donné $\sin x$, la valeur de $\cos x$ est déterminée **jusqu’à l’inscription**, et le signe est lu à partir du quadrant dans lequel l’angle se trouve. Dans les équations, il permet d’écrire $\sin^2 x = 1 - \cos^2 x$, et avec cette substitution, une équation contenant les deux fonctions se réduit à une fonction contenant *un seul*.

:::dimostrazione
L’idée est d’écrire que le point $P$ est à distance $1$ de l’origine. Le point $P = (\cos x, \sin x)$ se trouve sur le cercle avec le centre $O = (0, 0)$ et le rayon $1$, donc $\overline{OP} = 1$. Par la formule de la distance entre deux points, qui se trouve dans le chapitre sur la géométrie analytique,
$$
\overline{OP} = \sqrt{(\cos x - 0)^2 + (\sin x - 0)^2} = \sqrt{\cos^2 x + \sin^2 x} .
$$
Par conséquent, $\sqrt{\cos^2 x + \sin^2 x} = 1$. Les deux membres sont positifs ou nuls. En les élevant au carré, on obtient l’égalité équivalente $\cos^2 x + \sin^2 x = 1$.
:::
::::

:::esempio
Si $\sin x = \dfrac{3}{5}$ et $x$ se trouvent dans le deuxième quadrant, alors $\cos^2 x = 1 - \dfrac{9}{25} = \dfrac{16}{25}$. Dans le second quadrant, le cosinus est **négatif**, donc $\cos x = -\dfrac{4}{5}$.
:::

:::osservazione
La division de l’identité pythagorienne par $\cos^2 x$, avec $\cos x \neq 0$, donne
$$
\frac{\sin^2 x}{\cos^2 x} + 1 = \frac{1}{\cos^2 x},
\qquad\text{c’est-à-dire}\qquad
1 + \tan^2 x = \frac{1}{\cos^2 x} .
$$
Cette forme permet d’obtenir le cosinus lorsque la tangente est connue. Si $\tan x = 2$ et $x$ se trouvent dans le troisième quadrant, alors $\cos^2 x = \dfrac{1}{1 + 4} = \dfrac{1}{5}$. Dans le troisième quadrant, le cosinus est négative, donc $\cos x = -\dfrac{1}{\sqrt{5}} = -\dfrac{\sqrt{5}}{5}$ et à partir de $\sin x = \tan x \cos x$ il en résulte que $\sin x = -\dfrac{2\sqrt{5}}{5}$.
:::

:::teorema{#angoli-associati titolo="Angles associés"}
Pour chaque $x \in \mathbb{R}$ :

- $\sin(-x) = -\sin x$ et $\cos(-x) = \cos x$ ;
- $\sin(\pi - x) = \sin x$ et $\cos(\pi - x) = -\cos x$ ;
- $\sin(\pi + x) = -\sin x$ et $\cos(\pi + x) = -\cos x$ ;
- $\sin\left(\dfrac{\pi}{2} - x\right) = \cos x$ et $\cos\left(\dfrac{\pi}{2} - x\right) = \sin x$.

Ils suivent du **symétries** du cercle unitaire par rapport aux axes et au bisecteur du premier quadrant. Ils permettent de réduire *chaque* angle au premier quadrant et de transformer un cosinus en sinus, par exemple dans les équations de la forme $\sin A = \cos B$. À partir de la deuxième droite, il s’ensuit que $\cos\dfrac{5\pi}{6} = \cos\left(\pi - \dfrac{\pi}{6}\right) = -\cos\dfrac{\pi}{6} = -\dfrac{\sqrt{3}}{2}$.

::grafico{curve="cos(t),sin(t),0,6.29" uguale=1 xmin=-1.7 xmax=1.7 ymin=-1.3 ymax=1.3 segmenti="0,0,0.866,0.5;0,0,-0.866,0.5;0,0,-0.866,-0.5;0,0,0.866,-0.5;-0.866,0.5,0.866,0.5;0.866,0.5,0.866,-0.5" punti="0.866,0.5;-0.866,0.5;-0.866,-0.5;0.866,-0.5" etichette="0.95,0.6,x;-1.35,0.62,π − x;-1.35,-0.72,π + x;0.95,-0.72,−x" titolo="Avec $x = \dfrac{\pi}{6}$ : le point de $\pi - x$ est symétrique par rapport à l’axe $y$, celui de $-x$ par rapport à l’axe $x$, celui de $\pi + x$ par rapport à l’origine"}
:::

:::teorema{#formule-di-addizione titolo="Formules de duplication et d’addition"}
Pour chaque $a, b \in \mathbb{R}$ :
$$
\begin{gathered}
\sin(a \pm b) = \sin a \cos b \pm \cos a \sin b, \\[4pt]
\cos(a \pm b) = \cos a \cos b \mp \sin a \sin b .
\end{gathered}
$$
Poser $b = a$ dans les formules avec le signe plus donne les **Formules à double angle** :
$$
\sin 2a = 2 \sin a \cos a, \qquad \cos 2a = \cos^2 a - \sin^2 a = 1 - 2\sin^2 a = 2\cos^2 a - 1 .
$$
Les deux formes alternatives de $\cos 2a$ suivent de l’**Identité pythagorienne** et sont utilisées lorsqu’une équation contient $\cos 2x$ avec $\sin x$ ou avec $\cos x$ : la forme droite la transforme en une équation du second degré en une seula fonction.
:::

:::esempio
Avec la **formule du cosinus d’une différence** :
$$
\begin{aligned}
\cos\frac{\pi}{12} = \cos\left(\frac{\pi}{3} - \frac{\pi}{4}\right)
&= \cos\frac{\pi}{3}\cos\frac{\pi}{4} + \sin\frac{\pi}{3}\sin\frac{\pi}{4} \\[6pt]
&= \frac{1}{2}\cdot\frac{\sqrt{2}}{2} + \frac{\sqrt{3}}{2}\cdot\frac{\sqrt{2}}{2}
= \frac{\sqrt{2} + \sqrt{6}}{4} .
\end{aligned}
$$
:::

:::esempio
Soit $a$ un angle dans le deuxième quadrant avec $\sin a = \dfrac{3}{5}$ et $\cos a = -\dfrac{4}{5}$. Avec les **Formules à double angle** :
$$
\begin{aligned}
\sin 2a &= 2 \cdot \frac{3}{5} \cdot \left(-\frac{4}{5}\right) = -\frac{24}{25}, \\[6pt]
\cos 2a &= 1 - 2 \cdot \frac{9}{25} = \frac{25 - 18}{25} = \frac{7}{25} .
\end{aligned}
$$
Le sinus de $2a$ est négatif et le cosinus est positif, de sorte que le point associé à l’angle $2a$ se trouve dans le quatrième quadrant.
:::

:::attenzione
Le sinus d’une somme est en général différent de la somme des sinus. Avec $a = b = \dfrac{\pi}{4}$ nous avons
$$
\sin\left(\frac{\pi}{4} + \frac{\pi}{4}\right) = \sin\frac{\pi}{2} = 1,
\qquad
\sin\frac{\pi}{4} + \sin\frac{\pi}{4} = \sqrt{2} .
$$
$\sin 2x$ est également différent de $2\sin x$ : pour $x = \dfrac{\pi}{2}$, nous avons $\sin\pi = 0$, alors que $2\sin\dfrac{\pi}{2} = 2$.
:::

## Courbes du sinus et du cosinus

:::osservazione
Le graphique du sinus est l’**onde sinusoïdale** : sur une période, il commence à $0$, monte à $1$ à $\dfrac{\pi}{2}$, revient à $0$ à $\pi$, tombe à $-1$ à $\dfrac{3\pi}{2}$ et remonte à $0$ à $2\pi$. Le graphique du cosinus a la même forme, déplacé $\dfrac{\pi}{2}$ à gauche, puisque $\cos x = \sin\left(x + \dfrac{\pi}{2}\right)$.

::grafico{f="sin(x)" xmin=-6.3 xmax=6.3 ymin=-1.5 ymax=1.5 titolo="$y = \sin x$ sur deux périodes"}

::grafico{f="cos(x)" xmin=-6.3 xmax=6.3 ymin=-1.5 ymax=1.5 titolo="$y = \cos x$ sur deux périodes"}

Les solutions des équations élémentaires peuvent être lues à partir du graphique : pour $|k| < 1$, la droite horizontale $y = k$ se croise l’onde sinusoïdale à **deux points** dans chaque période, donc les solutions forment **deux familles**.
:::

## Équations élémentaires

:::teorema{#equazioni-elementari titolo="Équations élémentaires"}
Soit $k \in \mathbb{R}$ et laisser $n \in \mathbb{Z}$.

- $\sin x = k$ avec $|k| \leq 1$ : si $\alpha$ est un angle avec $\sin \alpha = k$, les solutions sont
$$
x = \alpha + 2n\pi \quad \text{ou} \quad x = \pi - \alpha + 2n\pi .
$$
- $\cos x = k$ avec $|k| \leq 1$ : si $\alpha$ est un angle avec $\cos \alpha = k$, les solutions sont
$$
x = \alpha + 2n\pi \quad \text{ou} \quad x = -\alpha + 2n\pi .
$$
- $\tan x = k$, pour chaque $k \in \mathbb{R}$ : si $\alpha$ est un angle avec $\tan \alpha = k$, les solutions sont
$$
x = \alpha + n\pi .
$$
- $\sin x = k$ et $\cos x = k$ avec $|k| > 1$ **n’ont pas de solution**, puisque sinus et cosinus ne prennent *que* des valeurs entre $-1$ et $1$.

Sur le cercle unitaire : les points avec l’ordonnée $k$ sont les deux points des angles $\alpha$ et $\pi - \alpha$, symétriques par rapport à l’axe vertical ; les points avec l’abscisse $k$ sont les deux points des angles $\alpha$ et $-\alpha$, symétriques par rapport à l’axe horizontal. La tangente a la période $\pi$, d’où ses solutions sont séparées par **demi-tour**.

::grafico{curve="cos(t),sin(t),0,6.29" uguale=1 xmin=-1.4 xmax=1.4 ymin=-1.3 ymax=1.3 segmenti="-1.4,0.866,1.4,0.866;0,0,0.5,0.866;0,0,-0.5,0.866" punti="0.5,0.866,pieno,π/3;-0.5,0.866,pieno,2π/3" titolo="$\sin x = \dfrac{\sqrt{3}}{2}$ : la droite $y = \dfrac{\sqrt{3}}{2}$ correspond au cercle aux deux points des angles $\dfrac{\pi}{3}$ et $\dfrac{2\pi}{3}$"}
:::

:::esempio{titolo="Trois équations élémentaires"}
- $\sin x = \dfrac{\sqrt{3}}{2}$ : du tableau $\alpha = \dfrac{\pi}{3}$, donc $x = \dfrac{\pi}{3} + 2n\pi$ ou $x = \dfrac{2\pi}{3} + 2n\pi$.
- $\cos x = -\dfrac{1}{2}$ : un angle avec cette cosinus est $\alpha = \dfrac{2\pi}{3}$, donc $x = \pm\dfrac{2\pi}{3} + 2n\pi$.
- $\tan x = 1$ : $\alpha = \dfrac{\pi}{4}$, donc $x = \dfrac{\pi}{4} + n\pi$.
:::

:::attenzione
L’angle $\alpha$ lu dans le tableau indique *Un seul* des deux familles. Pour $\sin x = \dfrac{1}{2}$, la famille $x = \dfrac{\pi}{6} + 2n\pi$ ne contient pas $\dfrac{5\pi}{6}$, qui est une solution parce que $\sin\dfrac{5\pi}{6} = \sin\left(\pi - \dfrac{\pi}{6}\right) = \dfrac{1}{2}$. La deuxième famille est obtenue à partir de l’angle supplémentaire $\pi - \alpha$ pour le sinus et de l’angle opposé $-\alpha$ pour le cosinus.
:::

:::osservazione
Pour les valeurs $0$, $1$ et $-1$, les deux familles se fusionnent en une seule :

- $\sin x = 0$ pour $x = n\pi$ ; $\sin x = 1$ pour $x = \dfrac{\pi}{2} + 2n\pi$ ; $\sin x = -1$ pour $x = -\dfrac{\pi}{2} + 2n\pi$ ;
- $\cos x = 0$ pour $x = \dfrac{\pi}{2} + n\pi$ ; $\cos x = 1$ pour $x = 2n\pi$ ; $\cos x = -1$ pour $x = \pi + 2n\pi$.

Pour $\sin x = 1$, nous avons $\alpha = \dfrac{\pi}{2}$ et $\pi - \alpha = \dfrac{\pi}{2}$, donc les deux familles coïncident. Pour $\sin x = 0$, les familles $x = 2n\pi$ et $x = \pi + 2n\pi$ contiennent ensemble tous les multiples entiers de $\pi$, donc elles sont écrites comme $x = n\pi$.
:::

:::esempio{titolo="Un argument multiple de l’inconnue"}
$\sin 2x = \dfrac{1}{2}$. L’équation est élémentaire dans le $2x$ inconnu, donc
$$
2x = \frac{\pi}{6} + 2n\pi \quad \text{ou} \quad 2x = \frac{5\pi}{6} + 2n\pi .
$$
Diviser la droite *entier* par $2$, y compris le terme $2n\pi$, donne
$$
x = \frac{\pi}{12} + n\pi \quad \text{ou} \quad x = \frac{5\pi}{12} + n\pi .
$$
Les solutions répètent chaque $\pi$, donc dans l’intervalle $[0, 2\pi)$, c’est-à-dire pour $0 \leq x < 2\pi$, il y en a quatre : $\dfrac{\pi}{12}$, $\dfrac{5\pi}{12}$, $\dfrac{13\pi}{12}$ et $\dfrac{17\pi}{12}$.

::grafico{f="sin(2*x);0.5" xmin=-0.3 xmax=6.6 ymin=-1.5 ymax=1.5 punti="0.2618,0.5,pieno;1.309,0.5,pieno;3.4034,0.5,pieno;4.4506,0.5,pieno" titolo="Sur $[0, 2\pi)$, le graphique de $y = \sin 2x$ correspond à la droite $y = \dfrac{1}{2}$ à $\dfrac{\pi}{12}$, $\dfrac{5\pi}{12}$, $\dfrac{13\pi}{12}$ et $\dfrac{17\pi}{12}$"}
:::

## Équations réductibles aux équations élémentaires

:::teorema{#riconducibili-a-elementari titolo="Égalité de deux sinus ou de deux cosinus"}
Pour $n \in \mathbb{Z}$ :

- $\sin A = \sin B$ *si et seulement si* $A = B + 2n\pi$ ou $A = \pi - B + 2n\pi$ ;
- $\cos A = \cos B$ *si et seulement si* $A = B + 2n\pi$ ou $A = -B + 2n\pi$.

Les alternatives sont les mêmes que pour les équations élémentaires : deux angles ont la même sinus quand ils coïncident avec des tours complets ou sont **supplémentaire** jusqu’à des tours complets, et la même cosinus quand ils coïncident ou sont **négatifs l’un de l’autre** jusqu’à des tours complets. Une équation de la forme $\sin A = \cos B$ est introduite dans cette forme avec **angles apparentés**, en écrivant $\cos B = \sin\left(\dfrac{\pi}{2} - B\right)$.
:::

:::esempio
$\sin 2x = \sin\left(x + \dfrac{\pi}{3}\right)$. Les deux solutions sont les suivantes :
$$
2x = x + \frac{\pi}{3} + 2n\pi \quad \text{ou} \quad 2x = \pi - x - \frac{\pi}{3} + 2n\pi ,
$$
donc la première donne $x = \dfrac{\pi}{3} + 2n\pi$, et la seconde donne $3x = \dfrac{2\pi}{3} + 2n\pi$, c’est-à-dire $x = \dfrac{2\pi}{9} + \dfrac{2n\pi}{3}$.
:::

## Équations du second degré en sinus ou en cosinus

:::teorema{#secondo-grado-goniometriche titolo="Équations du second degré en sinus ou en cosinus"}
Une équation de la forme $a\sin^2 x + b\sin x + c = 0$ est résolue avec la **substitution** $t = \sin x$, qui la transforme en système
$$
\begin{cases}
a t^2 + b t + c = 0 \\[4pt]
-1 \leq t \leq 1
\end{cases}
$$
Chaque racine $t$ avec $|t| \leq 1$ donne l’équation élémentaire $\sin x = t$ ; une racine avec $|t| > 1$ **doit être éliminé**, parce que la condition $-1 \leq t \leq 1$ n’est pas satisfaite. La même procédure s’applique avec $t = \cos x$. Si l’équation contient à la fois $\sin^2 x$ et $\cos x$, la substitution $\sin^2 x = 1 - \cos^2 x$, qui découle de l’**Identité pythagorienne**, l’exprime en termes d’une seula fonction.
:::

:::esempio
$2\cos^2 x - \cos x - 1 = 0$. En posant $t = \cos x$, l’équation $2t^2 - t - 1 = 0$ a des racines $t = 1$ et $t = -\dfrac{1}{2}$, les deux **acceptable**. De $\cos x = 1$ il s’ensuit que $x = 2n\pi$ ; de $\cos x = -\dfrac{1}{2}$ il s’ensuit que $x = \pm\dfrac{2\pi}{3} + 2n\pi$.
:::

:::esempio{titolo="Équation sans terme constant"}
$2\sin^2 x - \sin x = 0$. L’équation $\sin x$ devient $\sin x\,(2\sin x - 1) = 0$ et un produit est zéro si et seulement si au moins un facteur est zéro. $\sin x = 0$ signifie que $x = n\pi$ ; $\sin x = \dfrac{1}{2}$ signifie que $x = \dfrac{\pi}{6} + 2n\pi$ ou $x = \dfrac{5\pi}{6} + 2n\pi$. La division par $\sin x$ aurait supprimé la famille $x = n\pi$, qui consiste en des solutions parce que pour $x = n\pi$, les deux termes sont égaux à $0$.
:::

## Équations homogènes et équations linéaires

:::teorema{#omogenee-e-lineari titolo="Équations homogènes du second degré"}
Une équation de la forme
$$
a\sin^2 x + b\sin x \cos x + c\cos^2 x = 0
$$
est appelé **homogène du degré deux** dans le sinus et le cosinus. Si $a \neq 0$, les points avec $\cos x = 0$ ne sont *pas* des solutions, car pour eux $\sin^2 x = 1$ et le côté gauche est égal à $a \neq 0$. On peut donc diviser par $\cos^2 x$, obtenant l’équation du second degré
$$
a\tan^2 x + b\tan x + c = 0 ,
$$
dont les racines donnent des équations élémentaires dans la tangente. Si $a = 0$, on fait abstraction de $\cos x$ et de l’équation **scindées en deux facteurs**.
:::

:::esempio{titolo="Cas avec $a = 0$"}
$\sin x \cos x - \sqrt{3}\cos^2 x = 0$. Le terme en $\sin^2 x$ est manquant, de sorte que les points avec $\cos x = 0$ sont des solutions et diviser par $\cos^2 x$ les perdrait. La factorisation de $\cos x$ donne
$$
\cos x\,\left(\sin x - \sqrt{3}\cos x\right) = 0 .
$$
Le premier facteur donne $x = \dfrac{\pi}{2} + n\pi$. Les points avec $\cos x = 0$ ne font pas s’annuler le second facteur, parce qu’il y a $\sin x = \pm 1$ ; nous separons donc par $\cos x$ et obtenons $\tan x = \sqrt{3}$, c’est-à-dire $x = \dfrac{\pi}{3} + n\pi$.
:::

:::osservazione
Une équation de la forme $a\sin^2 x + b\sin x \cos x + c\cos^2 x = d$, avec $d \neq 0$, est ramenée à une équation homogène en écrivant $d = d\,(\sin^2 x + \cos^2 x)$, par l’identité pythagorienne. Par exemple
$$
\begin{aligned}
\sin^2 x + \sin x \cos x &= 1 \\[4pt]
\sin^2 x + \sin x \cos x &= \sin^2 x + \cos^2 x \\[4pt]
\sin x \cos x - \cos^2 x &= 0 \\[4pt]
\cos x\,(\sin x - \cos x) &= 0 .
\end{aligned}
$$
De $\cos x = 0$ il s’ensuit que $x = \dfrac{\pi}{2} + n\pi$ ; de $\sin x = \cos x$, c’est-à-dire $\tan x = 1$, il s’ensuit que $x = \dfrac{\pi}{4} + n\pi$.
:::

::::teorema{#angolo-aggiunto titolo="Méthode de l’angle auxiliaire"}
Soit $a, b$ ne soit pas à la fois zéro et $R = \sqrt{a^2 + b^2}$. Il *existe* un angle $\varphi$ tel que
$$
\begin{cases}
\cos\varphi = \dfrac{a}{R} \\[8pt]
\sin\varphi = \dfrac{b}{R}
\end{cases}
$$
et pour chaque $x$,
$$
a\sin x + b\cos x = R\sin(x + \varphi) .
$$
L’égalité est vérifiée en élargissant $R\sin(x + \varphi)$ avec la **formule d’addition sinusoïdale**. Avec cette forme, l’équation linéaire $a\sin x + b\cos x = c$ devient l’équation élémentaire $\sin(x + \varphi) = \dfrac{c}{R}$, qui a des solutions *si et seulement si* $|c| \leq R$.

:::dimostrazione
Nous montrons que le point avec les coordonnées $\left(\dfrac{a}{R}, \dfrac{b}{R}\right)$ se trouve sur le cercle d’unité, puis nous étendons $R\sin(x + \varphi)$. Puisque $a$ et $b$ ne sont pas à la fois zéro, $R > 0$ et les divisions par $R$ sont autorisés. On a
$$
\left(\frac{a}{R}\right)^2 + \left(\frac{b}{R}\right)^2 = \frac{a^2 + b^2}{R^2} = 1 ,
$$
Ainsi, le point se trouve sur le cercle d’unité, et il existe un angle $\varphi$ dont il est le point associé, c’est-à-dire avec $\cos\varphi = \dfrac{a}{R}$ et $\sin\varphi = \dfrac{b}{R}$. Par la formule d’addition sinusoïdale,
$$
\begin{aligned}
R\sin(x + \varphi) &= R\,(\sin x \cos\varphi + \cos x \sin\varphi) \\[6pt]
&= R\left(\sin x \cdot \frac{a}{R} + \cos x \cdot \frac{b}{R}\right) \\[6pt]
&= a\sin x + b\cos x .
\end{aligned}
$$
:::
::::

:::esempio
$\sin x + \sqrt{3}\cos x = 1$. Ici $R = \sqrt{1 + 3} = 2$, et de $\cos\varphi = \dfrac{1}{2}$, $\sin\varphi = \dfrac{\sqrt{3}}{2}$, il s’ensuit que $\varphi = \dfrac{\pi}{3}$. L’équation devient $2\sin\left(x + \dfrac{\pi}{3}\right) = 1$, c’est-à-dire $\sin\left(x + \dfrac{\pi}{3}\right) = \dfrac{1}{2}$, donc
$$
x + \frac{\pi}{3} = \frac{\pi}{6} + 2n\pi \quad \text{ou} \quad x + \frac{\pi}{3} = \frac{5\pi}{6} + 2n\pi ,
$$
qui donne $x = -\dfrac{\pi}{6} + 2n\pi$ ou $x = \dfrac{\pi}{2} + 2n\pi$.

::grafico{f="sin(x)+sqrt(3)*cos(x);1" xmin=-3.5 xmax=6.5 ymin=-2.5 ymax=2.5 punti="-0.5236,1,pieno;1.5708,1,pieno,π/2;5.7596,1,pieno,11π/6" etichette="-1.75,1.3,−π/6" titolo="$y = \sin x + \sqrt{3}\cos x = 2\sin\left(x + \dfrac{\pi}{3}\right)$ oscille entre $-2$ et $2$ et répond à la droite $y = 1$ aux $-\dfrac{\pi}{6}$ et $\dfrac{\pi}{2}$, jusqu’à plusieurs $2\pi$"}
:::

:::attenzione
Diviser par un facteur qui peut s’annuler **perd des solutions**. Dans l’équation $\sin x \cos x = \cos x$, la factorisation donne $\cos x\,(\sin x - 1) = 0$, avec les familles $x = \dfrac{\pi}{2} + n\pi$ (à partir du premier facteur) et $x = \dfrac{\pi}{2} + 2n\pi$ (à partir du second, déjà contenu dans le premier) ; diviser par $\cos x$ aurait laissé *seulement* $\sin x = 1$.
:::

## Inéquations élémentaires

:::teorema{#disequazioni-goniometriche titolo="Inéquations élémentaires"}
L’inégalité $\sin x > k$ avec $|k| < 1$ est lue sur le cercle unitaire : les solutions sont les angles dont le point a une coordonnée supérieure à $k$. La procédure sur une période :

1. résoudre l’équation $\sin x = k$ sur un tour, en trouvant deux angles ;
2. les deux points correspondants divisent le cercle en deux arcs ;
3. l’arc dont les points ont une ordonnée supérieure à $k$ donne l’intervalle de solutions ;
4. la solution générale est obtenue en ajoutant $2n\pi$ aux paramètres de l’intervalle.

Pour $\cos x > k$, la procédure est la même, l’abscisse étant à la place de l’ordonnée. Si $k \geq 1$ l’inéquation $\sin x > k$ **n’a pas de solutions**, parce que le sinus n’excède pas $1$ ; si $k = -1$ *tous* les $x$ sont des solutions sauf $x = \dfrac{3\pi}{2} + 2n\pi$, où le sinus est égal à $-1$ ; si $k < -1$ tous les $x \in \mathbb{R}$ sont une solution.
:::

:::esempio
$\sin x > \dfrac{1}{2}$. Sur $[0, 2\pi)$, l’équation $\sin x = \dfrac{1}{2}$ a des solutions $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$ ; l’arc avec une ordonnée supérieure à $\dfrac{1}{2}$ est la **haut**, donc les solutions sur une période sont $\dfrac{\pi}{6} < x < \dfrac{5\pi}{6}$ et la solution générale est
$$
\frac{\pi}{6} + 2n\pi < x < \frac{5\pi}{6} + 2n\pi, \qquad n \in \mathbb{Z} .
$$

::grafico{curve="cos(t),sin(t),0.5236,2.618;cos(t),sin(t),2.618,6.8068" uguale=1 xmin=-1.4 xmax=1.4 ymin=-1.3 ymax=1.3 segmenti="-1.4,0.5,1.4,0.5;0,0,0.866,0.5;0,0,-0.866,0.5" punti="0.866,0.5,vuoto,π/6;-0.866,0.5,vuoto,5π/6" titolo="$\sin x > \dfrac{1}{2}$ : l’arc solide, dont l’ordonnée est supérieure à $\dfrac{1}{2}$, passe de $\dfrac{\pi}{6}$ à $\dfrac{5\pi}{6}$, les paramètres sont exclus"}
:::

:::esempio
$\cos x > -\dfrac{\sqrt{2}}{2}$. Sur $[0, 2\pi)$, l’équation $\cos x = -\dfrac{\sqrt{2}}{2}$ a des solutions $\dfrac{3\pi}{4}$ et $\dfrac{5\pi}{4}$ ; l’arc avec abscisse supérieure à $-\dfrac{\sqrt{2}}{2}$ est celui qui contient le point d’angle $0$, donc les solutions sur $[0, 2\pi)$ sont $\left[0, \dfrac{3\pi}{4}\right) \cup \left(\dfrac{5\pi}{4}, 2\pi\right)$, c’est-à-dire $0 \leq x < \dfrac{3\pi}{4}$ ou $\dfrac{5\pi}{4} < x < 2\pi$, et la solution générale est
$$
-\frac{3\pi}{4} + 2n\pi < x < \frac{3\pi}{4} + 2n\pi, \qquad n \in \mathbb{Z} .
$$

::grafico{f="cos(x);-0.7071" xmin=-6.5 xmax=6.5 ymin=-1.5 ymax=1.5 area="cos(x);-0.7071;-2.356;2.356|cos(x);-0.7071;3.927;6.5|cos(x);-0.7071;-6.5;-3.927" punti="-2.356,-0.7071,vuoto,−3π/4;2.356,-0.7071,vuoto,3π/4" titolo="$\cos x > -\dfrac{\sqrt{2}}{2}$ : le graphique du cosinus se trouve au-dessus de la droite $y = -\dfrac{\sqrt{2}}{2}$ pour $-\dfrac{3\pi}{4} < x < \dfrac{3\pi}{4}$, jusqu’à plusieurs de $2\pi$"}
:::

:::attenzione
Si l’arc de solutions contient le point d’angle $0$, les angles trouvés sur $[0, 2\pi)$, pris dans l’ordre où l’arc passe à travers eux, ne forment pas un intervalle. Pour $\cos x > -\dfrac{\sqrt{2}}{2}$ l’expression $\dfrac{5\pi}{4} + 2n\pi < x < \dfrac{3\pi}{4} + 2n\pi$ décrit le ensemble vide, parce que $\dfrac{5\pi}{4} > \dfrac{3\pi}{4}$. Le paramètre $\dfrac{5\pi}{4}$ est remplacé par l’angle $\dfrac{5\pi}{4} - 2\pi = -\dfrac{3\pi}{4}$, qui détermine le même point, et nous obtenons $-\dfrac{3\pi}{4} + 2n\pi < x < \dfrac{3\pi}{4} + 2n\pi$.
:::

:::esempio{titolo="Inéquation en tangente"}
$\tan x > 1$. La tangente a la période $\pi$ et augmente sur l’intervalle $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, où elle est définie. Dans cet intervalle $\tan x = 1$ pour $x = \dfrac{\pi}{4}$, l’inégalité est donc satisfaite pour $\dfrac{\pi}{4} < x < \dfrac{\pi}{2}$. Le critère d’évaluation $\dfrac{\pi}{2}$ est exclu parce que la tangente n’est pas définie là. L’ajout de $n\pi$ donne la solution générale
$$
\frac{\pi}{4} + n\pi < x < \frac{\pi}{2} + n\pi, \qquad n \in \mathbb{Z} .
$$

::grafico{f="tan(x);1" xmin=-1.7 xmax=1.7 ymin=-3.5 ymax=3.5 asintoti="x=-1.5708;x=1.5708" segmenti="0.7854,0,0.7854,1" punti="0.7854,1,vuoto,π/4" titolo="$\tan x > 1$ en $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ : le graphique de la tangente se trouve au-dessus de la droite $y = 1$ pour $\dfrac{\pi}{4} < x < \dfrac{\pi}{2}$"}
:::

## Inéquations se ramenant aux cas élémentaires

:::teorema{#disequazioni-riconducibili titolo="Inéquations du second degré et inéquations rationnelles"}
Une inéquation quadratique dans une seula fonction trigonométrique, par exemple $a\sin^2 x + b\sin x + c > 0$, est résolue par la substitution $t = \sin x$ :

1. résoudre l’inégalité algébrique $a t^2 + b t + c > 0$, en trouvant un ou deux intervalles de valeurs de $t$ ;
2. intersecter ces intervalles avec $[-1, 1]$, car la sinus prend seulement des valeurs en $[-1, 1]$ ;
3. chaque condition restante sur $t$ est une inégalité élémentaire dans $\sin x$, qui est résolue sur le cercle d’unité ;
4. les solutions de conditions alternatives sont jointes, celles de conditions à satisfaire ensemble sont intersectées.

Dans une inégalité rationnelle $\dfrac{N(x)}{D(x)} > 0$ le signe de $N(x)$ et celui de $D(x)$ sont étudiés séparément sur une période et comparés à la règle des signes ; les points où $D(x) = 0$ sont exclus dans tous les cas, parce que la fraction n’est pas définie là.
:::

:::esempio
$2\sin^2 x - \sin x - 1 < 0$ sur $[0, 2\pi)$. Avec $t = \sin x$, le trinôme $2t^2 - t - 1$ a des racines $t = -\dfrac{1}{2}$ et $t = 1$, et comme le coefficient de $t^2$ est positif, le trinôme est négatif entre les racines. L’inégalité est donc équivalente au système
$$
\begin{cases}
\sin x > -\dfrac{1}{2} \\[8pt]
\sin x < 1
\end{cases}
$$
La première inégalité est satisfaite sur $\left[0, \dfrac{7\pi}{6}\right) \cup \left(\dfrac{11\pi}{6}, 2\pi\right)$, c’est-à-dire pour $0 \leq x < \dfrac{7\pi}{6}$ ou $\dfrac{11\pi}{6} < x < 2\pi$. La seconde est satisfaite pour chaque $x$ sauf $x = \dfrac{\pi}{2}$, où le sinus est égal à $1$. Les solutions sont donc :
$$
0 \leq x < \frac{\pi}{2}, \qquad \frac{\pi}{2} < x < \frac{7\pi}{6}, \qquad \frac{11\pi}{6} < x < 2\pi .
$$

::grafico{f="sin(x);-0.5;1" xmin=-0.3 xmax=6.6 ymin=-1.5 ymax=1.5 area="sin(x);-0.5;0;3.6652|sin(x);-0.5;5.7596;6.2832" punti="1.5708,1,vuoto,π/2;3.6652,-0.5,vuoto,7π/6;5.7596,-0.5,vuoto,11π/6" titolo="$-\dfrac{1}{2} < \sin x < 1$ sur $[0, 2\pi)$ : le graphique du sinus se trouve au-dessus de la droite $y = -\dfrac{1}{2}$ et du point $x = \dfrac{\pi}{2}$, où $\sin x = 1$ est exclu"}
:::
