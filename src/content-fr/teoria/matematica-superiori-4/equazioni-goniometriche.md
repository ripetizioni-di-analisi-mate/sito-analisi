---
titolo: "Équations trigonométriques"
sommario: "Résoudre les équations en sinus, cosinus et tangente à l’aide du cercle trigonométrique. Ramener certaines équations aux cas élémentaires, étudier les formes linéaires et homogènes et donner les solutions sur la droite réelle ou dans un intervalle donné."
---

## Équations trigonométriques et solutions

:::definizione{#equazione-goniometrica titolo="Équation trigonométrique"}
Une **équation trigonométrique** est une équation dans laquelle le $x$ inconnu apparaît dans l’argument d’au moins une fonction trigonométrique, c’est-à-dire une sinus, une cosinus, une tangente ou un cotangent. Par exemple, les équations trigonométriques suivantes sont des équations trigonométriques :
$$
2\sin x = 1 ,
\qquad
\cos (2x) = \cos x ,
\qquad
\tan^2 x - 3 = 0 .
$$
Une **solution** est un nombre réel qui se trouve dans le domaine de chaque expression dans l’équation et qui rend les deux côtés égaux lorsqu’ils sont substitués à $x$. Le numéro $\dfrac{\pi}{6}$ est une solution de $2\sin x = 1$ car $2 \sin \dfrac{\pi}{6} = 2 \cdot \dfrac{1}{2} = 1$. En revanche, le nombre $\dfrac{\pi}{3}$ n’est pas une solution parce que $2\sin\dfrac{\pi}{3} = \sqrt{3}$ et $\sqrt{3} \neq 1$.

Lorsqu’une équation contient une tangente ou une fraction, inscrivez d’abord les **restrictions de domaine**. L’équation $\tan x = 2\sin x$ nécessite $\cos x \neq 0$, c’est-à-dire $x \neq \dfrac{\pi}{2} + k\pi$, car la tangente n’est pas définie à ces points.
:::

:::osservazione{#soluzioni-periodiche titolo="Multiplicité des solutions et périodicité"}
Sinus et cosinus ont la période $2\pi$, et tangente a la période $\pi$. Si $x_0$ résout $2\sin x = 1$, alors $x_0 + 2\pi$, $x_0 + 4\pi$ et $x_0 - 2\pi$ le résoudront aussi, puisque sinus prend la même valeur à tous ces points. Une équation trigonométrique qui a une solution a donc infiniment beaucoup.

Pour les écrire tous ensemble, utilisez un entier $k$, qui peut être positif, négatif ou zéro, et écrivez $k \in \mathbb{Z}$. Les solutions de $2\sin x = 1$ obtenues à partir de $\dfrac{\pi}{6}$ sont
$$
x = \frac{\pi}{6} + 2k\pi , \qquad k \in \mathbb{Z} .
$$
Le paramètre $k = 0$ donne $\dfrac{\pi}{6}$, le paramètre $k = 1$ donne $\dfrac{13\pi}{6}$, et le paramètre $k = -1$ donne $-\dfrac{11\pi}{6}$. Une expression de ce genre est appelée un **famille de solutions**, et toutes les familles ensemble donnent la **solution générale** de l’équation. Tout au long de ce sujet, $k$ désigne un entier arbitraire.
:::

:::richiamo{titolo="Fonctions trigonométriques réciproques"}
Pour $-1 \leq m \leq 1$ :
$$
\arcsin m \in \left[ -\frac{\pi}{2}, \frac{\pi}{2} \right] \text{ et } \sin(\arcsin m) = m ,
\qquad
\arccos m \in [0, \pi] \text{ et } \cos(\arccos m) = m .
$$
Pour chaque $m$ réel :
$$
\arctan m \in \left( -\frac{\pi}{2}, \frac{\pi}{2} \right) \text{ et } \tan(\arctan m) = m .
$$
:::

## Équations élémentaires en sinus

::::teorema{#equazione-seno titolo="L’équation de base sin x = m"}
Soit $m$ un vrai numéro.
- Si $m < -1$ ou $m > 1$, l’équation $\sin x = m$ **n’a pas de solutions**.
- Si $-1 \leq m \leq 1$, laissez $\alpha = \arcsin m$. Les solutions sont les suivantes :
$$
x = \alpha + 2k\pi
\qquad \text{ou} \qquad
x = \pi - \alpha + 2k\pi ,
\qquad k \in \mathbb{Z} .
$$

Le théorème donne une solution en deux étapes. Déterminer un angle $\alpha$ dont le sinus est $m$, puis noter les deux familles. Pour $\sin x = \dfrac{1}{2}$, nous avons $\alpha = \dfrac{\pi}{6}$, donc les solutions sont $x = \dfrac{\pi}{6} + 2k\pi$ ou $x = \dfrac{5\pi}{6} + 2k\pi$, puisque $\pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0.866,0.5,P₁;0,0,-0.866,0.5,P₂" segmenti="-1.4,0.5,1.4,0.5;0.866,0,0.866,0.5;-0.866,0,-0.866,0.5" punti="0.866,0.5,pieno;-0.866,0.5,pieno" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="La droite $y = \dfrac{1}{2}$ relie le cercle de l’unité à $P_1$, correspondant à l’angle $\dfrac{\pi}{6}$, et à $P_2$, correspondant à l’angle $\dfrac{5\pi}{6}$. Ce sont les deux points pour lesquels le sinus est $\dfrac{1}{2}$"}

:::dimostrazione
L’idée est d’interpréter l’équation du cercle unitaire, où le sinus d’un angle est la coordonnée verticale du point correspondant. Le fait de résoudre $\sin x = m$ signifie donc trouver les points sur le cercle dont la coordonnée verticale est $m$, c’est-à-dire les intersections du cercle $X^2 + Y^2 = 1$ et de la droite horizontale $Y = m$.

Si $|m| > 1$, la droite $Y = m$ se trouve à l’extérieur de la bande $-1 \leq Y \leq 1$ qui contient le cercle, il n’a donc aucun point en commun avec le cercle et l’équation n’a aucune solution.

Si $|m| \leq 1$, l’angle $\alpha = \arcsin m$ a siné $m$, donc le point $P_1 = (\cos\alpha, \sin\alpha)$ se trouve sur la droite. Le point $P_2$, la réflexion de $P_1$ à travers l’axe $y$, a la même coordination verticale et correspond à l’angle $\pi - \alpha$, puisque $\sin(\pi - \alpha) = \sin\alpha$ par l’identité pour les angles supplémentaires. Une droite horizontale relie le cercle en deux points au maximum, de sorte que $P_1$ et $P_2$ sont les seuls points avec la coordonnée verticale $m$. Chaque angle dont le point terminal est $P_1$ diffère de $\alpha$ par un multiple de $2\pi$, et chaque angle dont le point terminal est $P_2$ diffère de $\pi - \alpha$ par un multiple de $2\pi$. Cela donne aux deux familles dans la proposition.
:::
::::

:::esempio{titolo="Une équation faisant intervenir un angle remarquable"}
Résoudre $2\sin x + \sqrt{2} = 0$. Isoler le sinus donne $\sin x = -\dfrac{\sqrt{2}}{2}$, qui est entre $-1$ et $1$. Nous avons $\alpha = \arcsin\left(-\dfrac{\sqrt{2}}{2}\right) = -\dfrac{\pi}{4}$, donc
$$
x = -\frac{\pi}{4} + 2k\pi
\qquad \text{ou} \qquad
x = \pi + \frac{\pi}{4} + 2k\pi = \frac{5\pi}{4} + 2k\pi .
$$
La première famille peut également être écrite sous la forme de $x = \dfrac{7\pi}{4} + 2k\pi$, puisque $-\dfrac{\pi}{4}$ et $\dfrac{7\pi}{4}$ diffèrent par $2\pi$. Dans $[0, 2\pi)$, les solutions sont $\dfrac{5\pi}{4}$ et $\dfrac{7\pi}{4}$, la première dans le troisième quadrant et la deuxième dans le quatrième, où le sinus est négatif.
:::

:::esempio{titolo="Une équation dont les solutions ne sont pas des angles spéciaux"}
L’équation $3\sin x = 1$ est équivalente à $\sin x = \dfrac{1}{3}$. Le nombre $\dfrac{1}{3}$ se situe entre $-1$ et $1$, mais ce n’est pas le sinus d’un angle spécial. Les solutions peuvent être écrites en utilisant le sinus inverse :
$$
x = \arcsin\frac{1}{3} + 2k\pi
\qquad \text{ou} \qquad
x = \pi - \arcsin\frac{1}{3} + 2k\pi .
$$
Avec une calculatrice en mode radian, nous obtenons $\arcsin\dfrac{1}{3} \approx 0.340$, donc les solutions en $[0, 2\pi)$ sont environ $0.340$ et $2.802$. L’équation $3\sin x = 4$, par contre, **n’a pas de solutions**, puisqu’elle est équivalente à $\sin x = \dfrac{4}{3}$ et $\dfrac{4}{3} > 1$.
:::

:::osservazione{titolo="Lecture du graphique"}
Les solutions de $\sin x = m$ sont également les coordonnées horizontales des points où le graphique de $y = \sin x$ se croise la droite horizontale $y = m$. Le graphique montre les nombreuses solutions qui existent. Pour $m = \dfrac{1}{2}$, les points consécutifs dans chaque famille sont séparés par $2\pi$, et les points des deux familles alternent.

::grafico{f="sin(x);0.5" punti="-5.7596,0.5,pieno;-3.6652,0.5,pieno;0.5236,0.5,pieno;2.6180,0.5,pieno;6.8068,0.5,pieno;8.9012,0.5,pieno" xmin=-7 xmax=10 ymin=-1.5 ymax=1.5 legenda="y = \sin x;y = \dfrac{1}{2}" titolo="Le graphique de $\sin x$ relie la droite $y = \dfrac{1}{2}$ aux $\dfrac{\pi}{6} + 2k\pi$ et $\dfrac{5\pi}{6} + 2k\pi$. Le graphique montre les intersections pour $k = -1, 0, 1$"}

:::

:::teorema{#casi-particolari titolo="Cas particuliers des équations en sinus et en cosinus"}
Pour $m = 0$ et $m = \pm 1$, les deux familles peuvent être combinées en une seule :
$$
\begin{aligned}
\sin x = 0 &\iff x = k\pi , \\[4pt]
\sin x = 1 &\iff x = \frac{\pi}{2} + 2k\pi , \\[4pt]
\sin x = -1 &\iff x = -\frac{\pi}{2} + 2k\pi , \\[4pt]
\cos x = 0 &\iff x = \frac{\pi}{2} + k\pi , \\[4pt]
\cos x = 1 &\iff x = 2k\pi , \\[4pt]
\cos x = -1 &\iff x = \pi + 2k\pi .
\end{aligned}
$$
Ces formules découlent du théorème de l’équation de base. Pour $\sin x = 1$, nous avons $\alpha = \dfrac{\pi}{2}$ et $\pi - \alpha = \dfrac{\pi}{2}$, donc les deux familles coïncident. La droite $Y = 1$ est tangente au cercle à $(0, 1)$. Pour $\sin x = 0$, les familles sont $2k\pi$ et $\pi + 2k\pi$, c’est-à-dire tous les multiples paires et impairs de $\pi$, qui donnent ensemble $k\pi$. Par exemple, $\sin (3x) = 0$ donne $3x = k\pi$, donc $x = \dfrac{k\pi}{3}$.
:::

## Équations élémentaires en cosinus et en tangente

::::teorema{#equazione-coseno titolo="L’équation élémentaire cos x = m"}
Soit $m$ un vrai numéro.
- Si $m < -1$ ou $m > 1$, l’équation $\cos x = m$ **n’a pas de solutions**.
- Si $-1 \leq m \leq 1$, laissez $\beta = \arccos m$. Les solutions sont les suivantes :
$$
x = \beta + 2k\pi
\qquad \text{ou} \qquad
x = -\beta + 2k\pi ,
\qquad k \in \mathbb{Z} ,
$$
qui peut être écrit plus concisement comme $x = \pm \beta + 2k\pi$.

Pour $\cos x = -\dfrac{1}{2}$, nous avons $\beta = \arccos\left(-\dfrac{1}{2}\right) = \dfrac{2\pi}{3}$, donc les solutions sont $x = \pm\dfrac{2\pi}{3} + 2k\pi$. Dans $[0, 2\pi)$, cela donne $\dfrac{2\pi}{3}$ et $-\dfrac{2\pi}{3} + 2\pi = \dfrac{4\pi}{3}$.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,-0.5,0.866,P₁;0,0,-0.5,-0.866,P₂" segmenti="-0.5,-1.4,-0.5,1.4" punti="-0.5,0.866,pieno;-0.5,-0.866,pieno" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="La droite $x = -\dfrac{1}{2}$ relie le cercle de l’unité à $P_1$, correspondant à l’angle $\dfrac{2\pi}{3}$, et à $P_2$, correspondant à l’angle $-\dfrac{2\pi}{3}$. Ces points sont des reflets les uns des autres dans l’axe $x$"}

:::dimostrazione
L’idée est la même que pour l’équation sinusoïdale, en utilisant des coordonnées horizontales à la place des coordonnées verticales. Le cosinus d’un angle est la coordonnée horizontale du point correspondant sur le cercle unitaire, donc nous cherchons les intersections du cercle et de la droite verticale $X = m$.

Si $|m| > 1$, la droite se trouve en dehors du cercle et il n’y a pas de solutions. Si $|m| \leq 1$, l’angle $\beta = \arccos m$ a le cosinus $m$, donc le point $P_1 = (\cos\beta, \sin\beta)$ se trouve sur la droite. Sa réflexion $P_2$ à travers l’axe $x$ a la même coordination horizontale et correspond à l’angle $-\beta$, puisque $\cos(-\beta) = \cos\beta$ par l’identité de l’angle négatif. La droite verticale relie le cercle en deux points au maximum, de sorte que les solutions sont les angles dont les points terminaux sont $P_1$ ou $P_2$, c’est-à-dire $\beta + 2k\pi$ et $-\beta + 2k\pi$.
:::
::::

:::attenzione
La deuxième famille pour l’équation de le cosinus est $-\beta + 2k\pi$, alors que la deuxième famille pour l’équation de la sinusité est $\pi - \alpha + 2k\pi$. L’interchange des deux formules donne des valeurs incorrectes. Pour $\cos x = \dfrac{1}{2}$, la formule sinusale donnerait $x = \pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$, mais $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$. La valeur correcte de la deuxième famille est $x = -\dfrac{\pi}{3}$, dont le cosinus est $\dfrac{1}{2}$.
:::

::::teorema{#equazione-tangente titolo="L’équation de base tan x = m"}
Pour chaque nombre réel $m$, les solutions de l’équation $\tan x = m$ sont
$$
x = \arctan m + k\pi , \qquad k \in \mathbb{Z} .
$$

Contrairement à la sinusité et à le cosinus, la tangente prend toutes les valeurs réelles, donc il n’y a aucune restriction sur $m$. Une famille unique suffit, avec la période $\pi$. Pour $\tan x = \sqrt{3}$, nous avons $\arctan\sqrt{3} = \dfrac{\pi}{3}$, donc $x = \dfrac{\pi}{3} + k\pi$. Dans $[0, 2\pi)$, les solutions sont $\dfrac{\pi}{3}$ et $\dfrac{4\pi}{3}$.

::grafico{curve="cos(t),sin(t),0,6.29" linee="1,-2 1,2" segmenti="-1.155,-2,1.155,2" punti="0.5,0.866,pieno,P₁;-0.5,-0.866,pieno,P₂;1,1.732,pieno,T" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 legenda=0 titolo="Le point $T(1, \sqrt{3})$ se trouve sur la droite $x = 1$. La droite $OT$ relie le cercle à $P_1$, correspondant à l’angle $\dfrac{\pi}{3}$, et à $P_2$, correspondant à l’angle $\dfrac{4\pi}{3}$. Les deux angles ont une tangente $\sqrt{3}$"}

:::dimostrazione
L’idée est d’utiliser la droite tangente pour le cercle de l’unité au point $(1, 0)$, c’est-à-dire la droite $X = 1$. Si le point $P$ correspondant à l’angle $x$ ne se trouve pas sur l’axe $y$, la droite $OP$ correspond à la droite $X = 1$ à $T(1, \tan x)$, puisque la pente de la droite $OP$ est $\dfrac{\sin x}{\cos x} = \tan x$. Le fait de résoudre $\tan x = m$ signifie donc trouver les angles dont les côtés terminaux sont situés sur la droite à travers $O$ et $T(1, m)$.

Cette droite se croise en deux points diamétralement opposés. On correspond à l’angle $\arctan m$, dont la tangente est $m$. L’autre correspond à l’angle $\arctan m + \pi$. Les solutions sont les angles dont les côtés terminaux passent par l’un ou l’autre des points, c’est-à-dire $\arctan m + 2k\pi$ ou $\arctan m + \pi + 2k\pi$. Ensemble, les nombres des formes $2k\pi$ et $\pi + 2k\pi$ donnent chaque entier multiple de $\pi$, de sorte que les deux familles se combinent pour donner $x = \arctan m + k\pi$.
:::
::::

:::osservazione{titolo="Équations en cotangente"}
Le cotangent est défini comme $\cot x = \dfrac{\cos x}{\sin x}$ pour $x \neq k\pi$. Pour $m \neq 0$, l’équation $\cot x = m$ est équivalente à $\tan x = \dfrac{1}{m}$, car partout où les deux fonctions sont définies, le cotangent est la réciproque de la tangente. Par exemple, $\cot x = -1$ est équivalent à $\tan x = -1$, ce qui donne $x = -\dfrac{\pi}{4} + k\pi$. Pour $m = 0$, l’équation $\cot x = 0$ est équivalente à $\cos x = 0$ avec $\sin x \neq 0$, de sorte que les solutions sont $x = \dfrac{\pi}{2} + k\pi$.
:::

## Égalité de deux sinus, de deux cosinus ou de deux tangentes

:::teorema{#stesso-seno titolo="Équations de la forme sin f(x) = sin g(x)"}
Soient $f(x)$ et $g(x)$ soient deux expressions dans le $x$ inconnu, définies pour les mêmes valeurs. Les équivalences suivantes sont établies :
$$
\begin{aligned}
\sin f(x) = \sin g(x) &\iff f(x) = g(x) + 2k\pi \ \text{ ou } \ f(x) = \pi - g(x) + 2k\pi , \\[6pt]
\cos f(x) = \cos g(x) &\iff f(x) = g(x) + 2k\pi \ \text{ ou } \ f(x) = -g(x) + 2k\pi , \\[6pt]
\tan f(x) = \tan g(x) &\iff f(x) = g(x) + k\pi ,
\end{aligned}
$$
où les deux tangents doivent être définis dans la dernière droite. Les équivalences découlent des théorèmes sur les équations de base. Pour un $x$ fixe, le nombre $m = \sin g(x)$ est le sinus de l’angle $g(x)$, et les angles avec ce sinus sont $g(x) + 2k\pi$ et $\pi - g(x) + 2k\pi$.

Par exemple, $\sin (3x) = \sin x$ donne deux équations linéaires en $x$ :
$$
\begin{aligned}
3x = x + 2k\pi &\implies 2x = 2k\pi \implies x = k\pi , \\[6pt]
3x = \pi - x + 2k\pi &\implies 4x = \pi + 2k\pi \implies x = \frac{\pi}{4} + \frac{k\pi}{2} .
\end{aligned}
$$
Lorsque nous divisons par $2$ et par $4$, nous devons également diviser le terme $2k\pi$, de sorte que la période de chaque famille change.

::grafico{f="sin(3*x);sin(x)" punti="0,0,pieno;0.7854,0.7071,pieno;2.3562,0.7071,pieno;3.1416,0,pieno;3.9270,-0.7071,pieno;5.4978,-0.7071,pieno;6.2832,0,pieno" xmin=0 xmax=7 ymin=-1.5 ymax=1.5 legenda="y = \sin 3x;y = \sin x" titolo="Dans $[0, 2\pi]$, les graphiques de $\sin 3x$ et $\sin x$ se croisent à $0$, $\pi$, $2\pi$ et à $\dfrac{\pi}{4}$, $\dfrac{3\pi}{4}$, $\dfrac{5\pi}{4}$, $\dfrac{7\pi}{4}$"}

:::

:::esempio{titolo="Une équation de la forme cos f(x) = cos g(x)"}
Résoudre $\cos (2x) = \cos\left(x + \dfrac{\pi}{3}\right)$. Par le théorème précédent,
$$
\begin{aligned}
2x = x + \frac{\pi}{3} + 2k\pi &\implies x = \frac{\pi}{3} + 2k\pi , \\[6pt]
2x = -x - \frac{\pi}{3} + 2k\pi &\implies 3x = -\frac{\pi}{3} + 2k\pi \implies x = -\frac{\pi}{9} + \frac{2k\pi}{3} .
\end{aligned}
$$
Dans la deuxième famille, le signe de l’expression $x + \dfrac{\pi}{3}$ entière est inversé. Pour $x = \dfrac{\pi}{3}$, qui appartient à la première famille, les deux membres sont égaux à $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$.
:::

:::teorema{#seno-uguale-coseno titolo="Équations réductibles à des sinus égaux ou à des cosinus égales"}
Les identités pour les angles apparentés réduisent une équation impliquant différentes fonctions ou un signe moins à l’une des équivalences précédentes :
$$
\begin{aligned}
\sin f(x) = \cos g(x) &\iff \sin f(x) = \sin\left( \frac{\pi}{2} - g(x) \right) , \\[6pt]
\sin f(x) = -\sin g(x) &\iff \sin f(x) = \sin\big( -g(x) \big) , \\[6pt]
\cos f(x) = -\cos g(x) &\iff \cos f(x) = \cos\big( \pi - g(x) \big) .
\end{aligned}
$$
La première droite utilise $\cos\alpha = \sin\left(\dfrac{\pi}{2} - \alpha\right)$, la deuxième $-\sin\alpha = \sin(-\alpha)$ et la troisième $-\cos\alpha = \cos(\pi - \alpha)$. Par exemple, $\sin x = \cos x$ devient $\sin x = \sin\left(\dfrac{\pi}{2} - x\right)$. La première famille donne $2x = \dfrac{\pi}{2} + 2k\pi$, c’est-à-dire $x = \dfrac{\pi}{4} + k\pi$. La seconde donne $x = \pi - \dfrac{\pi}{2} + x + 2k\pi$, c’est-à-dire $0 = \dfrac{\pi}{2} + 2k\pi$, ce qui est faux pour chaque entier $k$, donc elle ne donne aucune solution. Les solutions sont donc $x = \dfrac{\pi}{4} + k\pi$.
:::

:::osservazione{#argomento-lineare titolo="Équations avec argument ax + b"}
Lorsque l’argument est une expression linéaire $ax + b$, avec $a \neq 0$, d’abord résoudre l’équation de base pour l’angle $t = ax + b$, puis isoler $x$ dans chaque famille. La période des solutions de $x$ devient $\dfrac{2\pi}{|a|}$ pour le sinus et le cosinus et $\dfrac{\pi}{|a|}$ pour la tangente.

Pour $\tan\left(2x - \dfrac{\pi}{4}\right) = 1$, nous avons $2x - \dfrac{\pi}{4} = \dfrac{\pi}{4} + k\pi$, donc $2x = \dfrac{\pi}{2} + k\pi$ et $x = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$. Les restrictions de domaine exigent $2x - \dfrac{\pi}{4} \neq \dfrac{\pi}{2} + k\pi$, que toutes les solutions trouvées satisfont, puisque la tangente égale $1$ à ces points.
:::

## Équations réductibles aux équations de base

:::teorema{#sostituzione titolo="Équations résolues par substitution"}
Si une équation ne contient qu’une seula fonction trigonométrique de l’inconnu, par exemple $\sin x$, définissez $t = \sin x$ et résolvez l’équation algébrique dans $t$. Pour chaque solution $t_0$, résolvez l’équation de base $\sin x = t_0$. Avec $t = \sin x$ ou $t = \cos x$, ne conserver que les solutions satisfaisant à l’état $-1 \leq t \leq 1$. Avec $t = \tan x$, chaque solution réelle est admissible.

Par exemple,
$$
2\sin^2 x - \sin x - 1 = 0
\qquad \xrightarrow{\ t \, = \, \sin x \ } \qquad
2t^2 - t - 1 = 0 .
$$
Le discriminant est $\Delta = 1 + 8 = 9$, donc $t = \dfrac{1 \pm 3}{4}$, c’est-à-dire $t = 1$ ou $t = -\dfrac{1}{2}$. Les deux valeurs se situent entre $-1$ et $1$. L’équation $\sin x = 1$ donne $x = \dfrac{\pi}{2} + 2k\pi$, et l’équation $\sin x = -\dfrac{1}{2}$ donne $x = -\dfrac{\pi}{6} + 2k\pi$ ou $x = \dfrac{7\pi}{6} + 2k\pi$.
:::

:::esempio{titolo="Une substitution avec une valeur inadmissible"}
L’équation $2\cos^2 x + 3\sin x - 3 = 0$ contient deux fonctions différentes. En utilisant l’identité pythagore $\cos^2 x = 1 - \sin^2 x$, il devient
$$
2 - 2\sin^2 x + 3\sin x - 3 = 0
\iff
2\sin^2 x - 3\sin x + 1 = 0 .
$$
Le paramètre $t = \sin x$ donne $2t^2 - 3t + 1 = 0$, qui a $\Delta = 9 - 8 = 1$ et solutions $t = 1$ et $t = \dfrac{1}{2}$. Par conséquent, $x = \dfrac{\pi}{2} + 2k\pi$, ou $x = \dfrac{\pi}{6} + 2k\pi$, ou $x = \dfrac{5\pi}{6} + 2k\pi$. Si nous résolvons $\sin^2 x - 3\sin x + 2 = 0$ à la place, nous obtenons $t = 1$ et $t = 2$. La valeur $t = 2$ est inadmissible parce que le sinus ne peut pas dépasser $1$, donc seules les solutions de $\sin x = 1$ restent.
:::

:::teorema{#annullamento-prodotto titolo="Équations résolues par factorisation"}
Par le **Biens à produit nul**, un produit de facteurs est zéro si et seulement si au moins un facteur est zéro. Une équation de la forme $A(x) \cdot B(x) = 0$ se divise donc en équations $A(x) = 0$ et $B(x) = 0$, et ses solutions sont l’union de leurs ensembles de solutions.

Par exemple, $2\sin x \cos x - \sin x = 0$ peut être calculé en prenant $\sin x$ :
$$
\sin x \, (2\cos x - 1) = 0 .
$$
Le premier facteur est zéro pour $x = k\pi$, et le second pour $\cos x = \dfrac{1}{2}$, c’est-à-dire pour $x = \pm\dfrac{\pi}{3} + 2k\pi$. Les solutions sont les trois familles.
:::

:::attenzione
La division des deux côtés par une expression contenant l’inconnu peut jeter des solutions. Dans l’équation $\sin x \cos x = \sin x$, la division par $\sin x$ donne $\cos x = 1$, c’est-à-dire $x = 2k\pi$. Cependant, les valeurs $x = \pi + 2k\pi$ résolvent l’équation originale parce que $\sin\pi \cos\pi = 0 = \sin\pi$ et les divisent. Le facteur $\sin x\,(\cos x - 1) = 0$ donne toutes les solutions $x = k\pi$.
:::

:::teorema{#uso-formule titolo="Équations résolues en utilisant des identités trigonométriques"}
Lorsqu’une équation contient différents angles, tels que $x$ et $2x$, ou des somme de sinus et de cosinus, les identités trigonométriques la transforment en une équation avec un angle unique ou en produit. Les identités à double angle et à somme-produit, qui sont les plus fréquemment utilisées, sont celles qui sont abordées dans le sujet des identités trigonométriques.

Par exemple, $\cos (2x) + \cos x = 0$ contient les angles $2x$ et $x$. Utiliser $\cos (2x) = 2\cos^2 x - 1$ donne
$$
2\cos^2 x + \cos x - 1 = 0
\iff
(2\cos x - 1)(\cos x + 1) = 0 ,
$$
$\cos x = \dfrac{1}{2}$ ou $\cos x = -1$, et les solutions sont $x = \pm\dfrac{\pi}{3} + 2k\pi$ ou $x = \pi + 2k\pi$.
:::

:::richiamo{titolo="Formules de duplication et de transformation de sommes en produits"}
Pour tous les vrais $\alpha$, $p$ et $q$ :
$$
\sin (2\alpha) = 2\sin\alpha\cos\alpha ,
\qquad
\cos (2\alpha) = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha ,
$$
$$
\sin p - \sin q = 2\cos\frac{p + q}{2}\sin\frac{p - q}{2} ,
\qquad
\sin p + \sin q = 2\sin\frac{p + q}{2}\cos\frac{p - q}{2} .
$$
:::

:::esempio{titolo="Une équation résolue en utilisant une identité somme-produit"}
Résoudre $\sin (3x) - \sin x = 0$. L’utilisation de l’identité pour la différence de deux sinus, avec $p = 3x$ et $q = x$, donne $\dfrac{p + q}{2} = 2x$ et $\dfrac{p - q}{2} = x$, donc
$$
2\cos (2x) \sin x = 0 .
$$
Le facteur $\sin x$ est zéro pour $x = k\pi$. Le facteur $\cos (2x)$ est zéro pour $2x = \dfrac{\pi}{2} + k\pi$, c’est-à-dire pour $x = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$. Cela donne les mêmes solutions de $\sin (3x) = \sin x$ que le théorème pour les angles avec des sinus égales.
:::

:::esempio{titolo="Une équation avec des restrictions de domaine"}
Dans l’équation $\tan x = 2\sin x$, la tangente est définie pour $\cos x \neq 0$. Dans cette condition, écrivez $\tan x = \dfrac{\sin x}{\cos x}$ et multipliez les deux côtés par $\cos x$ :
$$
\sin x = 2\sin x\cos x
\iff
\sin x\,(1 - 2\cos x) = 0 .
$$
Cela donne $\sin x = 0$, c’est-à-dire $x = k\pi$, et $\cos x = \dfrac{1}{2}$, c’est-à-dire $x = \pm\dfrac{\pi}{3} + 2k\pi$. A chacun de ces points, le cosinus est égale à $\pm 1$ ou $\dfrac{1}{2}$, donc les restrictions de domaine sont satisfaites et toutes les solutions sont admissibles.
:::

## Équations linéaires en sinus et en cosinus

:::definizione{#equazioni-lineari titolo="Une équation linéaire en sinus et en cosinus"}
Une **équation linéaire** en sinus et en cosinus a la forme
$$
a\sin x + b\cos x = c ,
$$
où $a$, $b$ et $c$ sont des nombres réels et les deux $a$ et $b$ diffèrent de $0$. Si $c = 0$, l’équation est appelée **équation homogène du premier degré** et peut être résolue en divisant par $\cos x$. Cette division est valide car les points avec $\cos x = 0$ ne sont pas des solutions. En effet, à ces points $\sin x = \pm 1$, donc $a\sin x \neq 0$. Par exemple, $\sin x - \sqrt{3}\cos x = 0$ devient $\tan x = \sqrt{3}$, et les solutions sont $x = \dfrac{\pi}{3} + k\pi$.

Si la division $c \neq 0$ ne réduit pas l’équation à une seula fonction. Trois méthodes sont disponibles, illustrées ici pour la même équation $\sin x + \cos x = 1$.
:::

:::richiamo{titolo="Angle auxiliaire"}
Soient $a$ et $b$ soient des nombres qui ne sont pas à la fois zéro et que $r = \sqrt{a^2 + b^2}$. Il y a un angle $\varphi$ avec $\cos\varphi = \dfrac{a}{r}$ et $\sin\varphi = \dfrac{b}{r}$, et pour chaque vrai $x$,
$$
a\sin x + b\cos x = r\sin(x + \varphi) .
$$
:::

:::teorema{#angolo-aggiunto titolo="Méthode de l’angle auxiliaire"}
En utilisant l’angle auxiliaire, l’équation $a\sin x + b\cos x = c$ devient
$$
r\sin(x + \varphi) = c
\iff
\sin(x + \varphi) = \frac{c}{r} ,
$$
qui est une équation de base avec l’argument $x + \varphi$. Il s’ensuit que l’équation linéaire a des solutions si et seulement si $|c| \leq r$, c’est-à-dire si et seulement si $c^2 \leq a^2 + b^2$.

Pour $\sin x + \cos x = 1$, nous avons $a = b = 1$ et $r = \sqrt{2}$, donc $\cos\varphi = \sin\varphi = \dfrac{1}{\sqrt{2}}$ et $\varphi = \dfrac{\pi}{4}$. L’équation devient $\sin\left(x + \dfrac{\pi}{4}\right) = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, donc
$$
x + \frac{\pi}{4} = \frac{\pi}{4} + 2k\pi
\qquad \text{ou} \qquad
x + \frac{\pi}{4} = \frac{3\pi}{4} + 2k\pi ,
$$
c’est-à-dire $x = 2k\pi$ ou $x = \dfrac{\pi}{2} + 2k\pi$. En revanche, l’équation $\sin x + \cos x = 2$ n’a pas de solution, puisque $2 > \sqrt{2}$.
:::

:::richiamo{titolo="Formules utilisant la tangente de l’angle moitié"}
Si $x \neq \pi + 2k\pi$ et $t = \tan\dfrac{x}{2}$, alors
$$
\sin x = \frac{2t}{1 + t^2} ,
\qquad
\cos x = \frac{1 - t^2}{1 + t^2} .
$$
:::

::::teorema{#metodo-parametriche titolo="Changement de variable par la tangente de l’angle moitié"}
Pour résoudre $a\sin x + b\cos x = c$, procédez en deux étapes.
- Vérifier séparément si les valeurs $x = \pi + 2k\pi$ sont des solutions en remplaçant $\sin x = 0$ et $\cos x = -1$. Ces valeurs sont des solutions si et seulement si $-b = c$.
- Pour $x \neq \pi + 2k\pi$, remplacer les formules de demi-angle tangente par $t = \tan\dfrac{x}{2}$, résoudre l’équation en $t$ et trouver $x$ de $\tan\dfrac{x}{2} = t$.

Pour $\sin x + \cos x = 1$, la vérification séparée donne $0 + (-1) = -1 \neq 1$, donc $x = \pi + 2k\pi$ n’est pas une solution. En utilisant les formules de demi-angle tangente et en multipliant par $1 + t^2 > 0$ donne
$$
2t + 1 - t^2 = 1 + t^2
\iff
2t^2 - 2t = 0
\iff
2t\,(t - 1) = 0 .
$$
De $t = 0$ il s’ensuit que $\dfrac{x}{2} = k\pi$, c’est-à-dire $x = 2k\pi$. De $t = 1$ il s’ensuit que $\dfrac{x}{2} = \dfrac{\pi}{4} + k\pi$, c’est-à-dire $x = \dfrac{\pi}{2} + 2k\pi$.

:::dimostrazione
La vérification séparée est nécessaire parce que les formules tangente demi-angle ne tiennent que là où $\tan\dfrac{x}{2}$ est défini, c’est-à-dire pour $\dfrac{x}{2} \neq \dfrac{\pi}{2} + k\pi$. Le multipliage par $2$ donne la condition $x \neq \pi + 2k\pi$. La substitution exclut donc les valeurs $x = \pi + 2k\pi$, et l’équation de $t$ ne peut pas les donner même lorsqu’elles sont des solutions. A ces points $\sin x = 0$ et $\cos x = -1$, donc le côté gauche est égal à $-b$, et les points sont des solutions si et seulement si $-b = c$. Pour toutes les autres valeurs de $x$, la substitution remplace chaque expression par une expression égale, et l’équation de $t$ est équivalente à celle de l’original.
:::
::::

:::esempio{titolo="Cas où x = π + 2kπ est une solution"}
Dans l’équation $\sin x - \cos x = 1$, nous avons $b = -1$ et $c = 1$, donc $-b = c$ et les valeurs $x = \pi + 2k\pi$ sont des solutions, puisque $\sin\pi - \cos\pi = 0 + 1 = 1$. L’utilisation des formules de demi-angle tangente donne $2t - 1 + t^2 = 1 + t^2$, c’est-à-dire $t = 1$, à partir de laquelle $x = \dfrac{\pi}{2} + 2k\pi$ suit. Sans le contrôle séparé, la famille $x = \pi + 2k\pi$ serait perdue. Les solutions sont donc $x = \dfrac{\pi}{2} + 2k\pi$ ou $x = \pi + 2k\pi$.
:::

:::teorema{#metodo-grafico titolo="Méthode graphique"}
Définit les valeurs $X = \cos x$ et $Y = \sin x$. Le point $(X, Y)$ se trouve sur le cercle d’unité, de sorte que l’équation $a\sin x + b\cos x = c$ est équivalente au système
$$
\begin{cases}
bX + aY = c \\[4pt]
X^2 + Y^2 = 1
\end{cases}
$$
Les solutions du système sont les points où la droite $bX + aY = c$ se croise le cercle. Pour chaque intersection, trouvez l’angle $x$ pour lequel $\cos x = X$ et $\sin x = Y$. La droite peut traverser le cercle deux fois, y être tangente, ou tout simplement la manquer, donnant deux familles de solutions, une famille, ou aucune solution, respectivement.

Pour $\sin x + \cos x = 1$, le système est composé de $X + Y = 1$ et $X^2 + Y^2 = 1$. Substituer $Y = 1 - X$ donne $X^2 + 1 - 2X + X^2 = 1$, c’est-à-dire $2X\,(X - 1) = 0$. Les solutions sont $A(1, 0)$ et $B(0, 1)$, correspondant aux angles $x = 2k\pi$ et $x = \dfrac{\pi}{2} + 2k\pi$.

::grafico{curve="cos(t),sin(t),0,6.29" segmenti="-0.4,1.4,1.4,-0.4" punti="1,0,pieno,A;0,1,pieno,B" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 nomi="X,Y" legenda=0 titolo="La droite $X + Y = 1$ relie le cercle de l’unité aux $A(1, 0)$ et $B(0, 1)$, donc $\sin x + \cos x = 1$ pour $x = 2k\pi$ et $x = \dfrac{\pi}{2} + 2k\pi$"}

:::

:::osservazione{titolo="Comparaison des trois méthodes"}
Les trois méthodes donnent les mêmes solutions. La méthode de l’angle auxiliaire produit une équation de base, et la condition $c^2 \leq a^2 + b^2$ montre immédiatement si des solutions existent. C’est la méthode la plus rapide lorsque $\dfrac{b}{a}$ est la tangente d’un angle spécial, comme dans les cas $\dfrac{b}{a} = 1$, $\sqrt{3}$ et $\dfrac{1}{\sqrt{3}}$. La substitution de demi-angle tangente donne toujours une équation du second degré en $t$, même si $\varphi$ n’est pas un angle spécial, mais elle nécessite un contrôle séparé de $x = \pi + 2k\pi$. Avec la méthode graphique, le nombre de solutions peut être lu depuis la position de la droite par rapport au cercle.
:::

## Équations homogènes du second degré

:::definizione{#equazioni-omogenee titolo="Une équation du second degré homogène"}
Une équation **homogène quadratique** en sinus et en cosinus a la forme
$$
a\sin^2 x + b\sin x\cos x + c\cos^2 x = 0 ,
$$
où $a$, $b$ et $c$ sont des nombres réels qui ne sont pas tous zéro. Le nom indique que chaque terme a un degré $2$ total en $\sin x$ et $\cos x$.

Si $a \neq 0$, les points avec $\cos x = 0$ ne sont pas des solutions, car à ces points $\sin^2 x = 1$ et le côté gauche est égal à $a \neq 0$. Nous pouvons donc diviser par $\cos^2 x$ pour obtenir une équation du second degré dans la tangente :
$$
a\tan^2 x + b\tan x + c = 0 .
$$
Par exemple, $\sin^2 x - (1 + \sqrt{3})\sin x\cos x + \sqrt{3}\cos^2 x = 0$ devient $\tan^2 x - (1 + \sqrt{3})\tan x + \sqrt{3} = 0$. Les racines ont la somme $1 + \sqrt{3}$ et le produit $\sqrt{3}$, donc ils sont $\tan x = 1$ et $\tan x = \sqrt{3}$, et les solutions sont $x = \dfrac{\pi}{4} + k\pi$ ou $x = \dfrac{\pi}{3} + k\pi$.
:::

:::attenzione
Si $a = 0$, les points avec $\cos x = 0$ sont des solutions, et la division par $\cos^2 x$ les rejette. Dans l’équation $\sin x\cos x - \sqrt{3}\cos^2 x = 0$, le coefficient de $\sin^2 x$ est $a = 0$. Pour $x = \dfrac{\pi}{2}$, le côté gauche est égal à $1 \cdot 0 - \sqrt{3} \cdot 0 = 0$, donc $\dfrac{\pi}{2}$ est une solution. Dans ce cas, il faut calculer $\cos x$ :
$$
\cos x\,(\sin x - \sqrt{3}\cos x) = 0 ,
$$
Cela donne $x = \dfrac{\pi}{2} + k\pi$ du premier facteur et $x = \dfrac{\pi}{3} + k\pi$ du second, qui est homogène du degré un.
:::

:::teorema{#riconducibili-omogenee titolo="Équations réductibles à des équations homogènes"}
L’équation
$$
a\sin^2 x + b\sin x\cos x + c\cos^2 x = d ,
$$
avec $d \neq 0$, peut être transformé en une équation homogène en écrivant le terme constant comme $d = d\,(\sin^2 x + \cos^2 x)$. Ceci est valide parce que $\sin^2 x + \cos^2 x = 1$ pour chaque $x$. Déplacer tous les termes à gauche donne
$$
(a - d)\sin^2 x + b\sin x\cos x + (c - d)\cos^2 x = 0 .
$$
Par exemple, $2\sin^2 x - \sqrt{3}\sin x\cos x + \cos^2 x = 1$ devient
$$
2\sin^2 x - \sqrt{3}\sin x\cos x + \cos^2 x = \sin^2 x + \cos^2 x
\iff
\sin^2 x - \sqrt{3}\sin x\cos x = 0 .
$$
Le coefficient de $\sin^2 x$ est $1 \neq 0$, donc diviser par $\cos^2 x$ donne $\tan^2 x - \sqrt{3}\tan x = 0$, c’est-à-dire $\tan x\,(\tan x - \sqrt{3}) = 0$. Les solutions sont $x = k\pi$ ou $x = \dfrac{\pi}{3} + k\pi$. Pour $x = 0$, le côté gauche original est égal à $0 - 0 + 1 = 1$, en accord avec le résultat.
:::

:::osservazione{titolo="Équations contenant le produit sin x cos x"}
Une équation contenant $\sin x\cos x$ et un terme constant, comme $\sin x\cos x = \dfrac{1}{4}$, peut également être résolue de deux façons. En utilisant l’identité double angle $\sin x\cos x = \dfrac{1}{2}\sin(2x)$, il devient $\sin(2x) = \dfrac{1}{2}$, une équation de base. Avec la méthode pour les équations homogènes, écrire $4\sin x\cos x = \sin^2 x + \cos^2 x$, c’est-à-dire $\tan^2 x - 4\tan x + 1 = 0$. L’identité double-angle donne $2x = \dfrac{\pi}{6} + 2k\pi$ ou $2x = \dfrac{5\pi}{6} + 2k\pi$ immédiatement, donc $x = \dfrac{\pi}{12} + k\pi$ ou $x = \dfrac{5\pi}{12} + k\pi$.
:::

## Solutions dans un intervalle et équations avec un paramètre

:::teorema{#soluzioni-intervallo titolo="Solutions dans un intervalle spécifié"}
Pour trouver les solutions qui se trouvent dans un intervalle $[p, q]$, écrivez la solution générale et, pour chaque famille, trouvez les entiers $k$ pour lesquels la solution se trouve dans l’intervalle. Pour la famille $x = x_0 + kT$, avec la période $T > 0$, la condition est la double inégalité
$$
p \leq x_0 + kT \leq q ,
$$
qui est résolu pour $k$, en conservant les valeurs entières.

Par exemple, $\cos(2x) = \dfrac{1}{2}$ donne $2x = \pm\dfrac{\pi}{3} + 2k\pi$, c’est-à-dire $x = \pm\dfrac{\pi}{6} + k\pi$. Dans l’intervalle $[0, 2\pi]$, la famille $\dfrac{\pi}{6} + k\pi$ donne les valeurs $\dfrac{\pi}{6}$ et $\dfrac{7\pi}{6}$ pour $k = 0$ et $k = 1$. La famille $-\dfrac{\pi}{6} + k\pi$ donne $\dfrac{5\pi}{6}$ et $\dfrac{11\pi}{6}$ pour $k = 1$ et $k = 2$. Il y a donc quatre solutions, les coordonnées horizontales des intersections du graphique de $\cos(2x)$ et de la droite $y = \dfrac{1}{2}$.

::grafico{f="cos(2*x);0.5" punti="0.5236,0.5,pieno;2.6180,0.5,pieno;3.6652,0.5,pieno;5.7596,0.5,pieno" segmenti="6.2832,-1.5,6.2832,1.5" xmin=0 xmax=7 ymin=-1.5 ymax=1.5 legenda="y = \cos 2x;y = \dfrac{1}{2}" titolo="Dans $[0, 2\pi]$, l’équation $\cos 2x = \dfrac{1}{2}$ a les quatre solutions $\dfrac{\pi}{6}$, $\dfrac{5\pi}{6}$, $\dfrac{7\pi}{6}$ et $\dfrac{11\pi}{6}$. La fonction $\cos 2x$ a la période $\pi$, donc son graphique en $[0, 2\pi]$ couvre deux périodes"}

:::

:::esempio{titolo="Choisir k en utilisant une double inégalité"}
Déterminer les solutions de $\sin\left(3x\right) = 1$ dans l’intervalle $[0, \pi]$. Les solutions générales sont $3x = \dfrac{\pi}{2} + 2k\pi$, c’est-à-dire $x = \dfrac{\pi}{6} + \dfrac{2k\pi}{3}$. La condition est :
$$
0 \leq \frac{\pi}{6} + \frac{2k\pi}{3} \leq \pi
\iff
-\frac{\pi}{6} \leq \frac{2k\pi}{3} \leq \frac{5\pi}{6}
\iff
-\frac{1}{4} \leq k \leq \frac{5}{4} .
$$
La dernière étape se multiplie par $\dfrac{3}{2\pi} > 0$. Les entiers entre $-\dfrac{1}{4}$ et $\dfrac{5}{4}$ sont $k = 0$ et $k = 1$, de sorte que les solutions dans l’intervalle sont $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$.
:::

:::teorema{#discussione-parametro titolo="Comment le nombre de solutions change avec un paramètre"}
Dans une équation de la forme $\sin x = h(m)$, où $h(m)$ dépend d’un paramètre réel $m$, le nombre de solutions dans un intervalle peut être trouvé à partir du graphique de $y = \sin x$ sur cet intervalle et de la droite horizontale $y = h(m)$, puisque chaque intersection correspond à une solution. Il en va de même pour le cosinus et la tangente.

Par exemple, l’équation $2\sin x = m$ de l’intervalle $[0, 2\pi)$ est équivalente à $\sin x = \dfrac{m}{2}$. Le graphique de $y = 2\sin x$ sur $[0, 2\pi)$ et la droite $y = m$ montrent que
- pour $m < -2$ ou $m > 2$ il n’y a pas de solutions ;
- pour $m = 2$ la seule solution est $\dfrac{\pi}{2}$, et pour $m = -2$ la seule solution est $\dfrac{3\pi}{2}$ ;
- pour $-2 < m < 2$ il y a deux solutions.

Pour $m = 0$, les deux solutions sont $0$ et $\pi$. Le point $2\pi$ n’appartient pas à l’intervalle car le bon point d’arrêt est exclu, donc il ne donne pas une troisième solution.

::grafico{f="2*sin(x)" segmenti="0,1,6.2832,1;0,2,6.2832,2" punti="0.5236,1,pieno;2.6180,1,pieno;1.5708,2,pieno;6.2832,0,vuoto" xmin=0 xmax=7 ymin=-3 ymax=3 legenda="y = 2\sin x" titolo="Graphique de $2\sin x$ sur $[0, 2\pi)$. La droite $y = 1$ l’entrecroise en deux points, et la droite $y = 2$ l’entrecroise en un seul point."}

:::

## Systèmes d’équations trigonométriques

:::definizione{#sistemi-goniometrici titolo="Un système d’équations trigonométriques"}
Un **système d’équations trigonométriques** consiste en deux ou plusieurs équations dans deux ou plusieurs inconnues, avec au moins une équation trigonométrique. Une solution est une paire $(x, y)$ qui satisfait toutes les équations simultanément. Un tel système est résolu en utilisant les méthodes pour les systèmes algébriques, c’est-à-dire en remplaçant un inconnu ou en combinant les équations.

Dans le système
$$
\begin{cases}
\sin x + \cos y = 1 \\[4pt]
\sin x - \cos y = 0
\end{cases}
$$
les inconnus apparaissent uniquement dans $\sin x$ et $\cos y$. L’ajout des deux équations donne $2\sin x = 1$, et la soustraction donne $2\cos y = 1$. Par conséquent, $\sin x = \dfrac{1}{2}$ et $\cos y = \dfrac{1}{2}$, c’est-à-dire $x = \dfrac{\pi}{6} + 2k\pi$ ou $x = \dfrac{5\pi}{6} + 2k\pi$, et $y = \pm\dfrac{\pi}{3} + 2h\pi$, avec des entiers indépendants $h$ et $k$. Chaque choix de $x$ peut être jumelé à chaque choix de $y$.
:::

:::esempio{titolo="Un système faisant intervenir la somme des inconnues"}
Avec $x$ et $y$ dans l’intervalle $[0, \pi]$, résoudre le système
$$
\begin{cases}
\sin x + \sin y = \sqrt{3} \\[4pt]
x + y = \pi
\end{cases}
$$
La seconde équation donne $y = \pi - x$, et l’identité pour les angles supplémentaires donne $\sin y = \sin(\pi - x) = \sin x$. La première équation devient $2\sin x = \sqrt{3}$, c’est-à-dire $\sin x = \dfrac{\sqrt{3}}{2}$. Dans $[0, \pi]$, cela donne $x = \dfrac{\pi}{3}$ et $x = \dfrac{2\pi}{3}$, et les valeurs correspondantes $y = \pi - x$ se trouvent également dans $[0, \pi]$. Les solutions sont les paires $\left(\dfrac{\pi}{3}, \dfrac{2\pi}{3}\right)$ et $\left(\dfrac{2\pi}{3}, \dfrac{\pi}{3}\right)$.
:::
