---
titolo: "Trigonométrie, statistique et dénombrement"
sommario: "Étudier les angles et les triangles, utiliser les identités trigonométriques et résoudre des équations. Calculer des fréquences et des indicateurs statistiques, puis dénombrer des choix selon que l’ordre intervient ou non."
---

## Angles, radians et cercle

:::definizione{#radianti titolo="Mesurer un angle en radians"}
Le **radian** est une unité de mesure des angles, comme le degré. Un **angle au centre** a son sommet au centre d’un cercle et ses côtés coupent un arc du cercle. La mesure de l’angle en radians est la longueur de l’arc divisée par le rayon. Sur un cercle de rayon $5\,\mathrm{cm}$, un angle qui coupe un arc $10\,\mathrm{cm}$ long mesure $\dfrac{10}{5}=2$ radians.

Si l’arc a une longueur $s$ et un rayon $r>0$, la mesure de l’angle, indiquée par la lettre grecque $\theta$ (theta), est $\theta=\dfrac sr$, les deux longueurs étant dans la même unité.

Le nombre $\pi$ (pi, environ $3.14$) est le rapport entre la longueur d’un cercle et son diamètre, de sorte qu’un cercle de rayon $r$ a une longueur $2\pi r$. Un tour complet coupe tout le cercle, d’où la mesure des rayons $\dfrac{2\pi r}{r}=2\pi$. Un angle plat est un demi-tour et mesure les rayons $\pi$.

Un angle plat mesure également $180^\circ$, donc $180^\circ=\pi$ radians. Une mesure en degrés est donc convertie en radians en la multipliant par $\dfrac{\pi}{180}$, et une mesure en radians est convertie en degrés en la multipliant par $\dfrac{180}{\pi}$ :
$$
150^\circ=150\cdot\frac{\pi}{180}=\frac{5\pi}{6}\ \text{radians},\qquad \frac\pi3\ \text{radians}=\frac\pi3\cdot\frac{180^\circ}{\pi}=60^\circ.
$$
Un radian correspond donc à $\dfrac{180^\circ}{\pi}$, environ $57.3^\circ$. Les radians et les degrés sont des unités différentes pour la même ouverture.
:::

:::esempio{titolo="Longueur d’arc et rotation"}
La multiplication des deux côtés de $\theta=\dfrac sr$ par $r$ donne la longueur de l’arc, $s=r\theta$. Sur un cercle de rayon $6\,\mathrm{cm}$, l’arc coupé par un angle de rayons $\dfrac{2\pi}{3}$ a de la longueur
$$
s=6\cdot\frac{2\pi}{3}=4\pi\,\mathrm{cm}\approx12.6\,\mathrm{cm}.
$$
Le symbole $\approx$ est « approximativement égal à ».

Un **secteur** est la partie d’un disque délimité par deux rayons et l’arc. Un angle $\theta$, avec $0\le\theta\le2\pi$, est la fraction $\dfrac{\theta}{2\pi}$ d’un tour complet, de sorte que le secteur prend la même fraction de l’aire $\pi r^2$ du disque : $\mathcal A=\dfrac{\theta}{2\pi}\cdot\pi r^2=\dfrac12r^2\theta$. Avec les données précédentes, $\mathcal A=\dfrac12\cdot36\cdot\dfrac{2\pi}{3}=12\pi\,\mathrm{cm^2}$. L’aire a des unités carrées, contrairement à la longueur de l’arc.

Un **angle orienté** est positif si la rotation est dans le sens antihoraire et négatif si elle est dans le sens horaire. Deux angles qui diffèrent par un nombre entier de tours, c’est-à-dire par un multiple de $2\pi$, mènent à la même position finale. C’est le cas pour $-\dfrac{5\pi}{4}$ et $\dfrac{3\pi}{4}$, parce que $-\dfrac{5\pi}{4}+2\pi=\dfrac{3\pi}{4}$. La rotation effectuée est différente : dans le premier cas, dans le second, dans le sens inverse des aiguilles d’une montre.
:::

:::attenzione
Les formules $s=r\theta$ et $\mathcal A=\dfrac12r^2\theta$ sont maintenues avec l’angle mesuré en radians. Dans l’exemple, l’angle des radians $\dfrac{2\pi}{3}$ est $120^\circ$. L’utilisation du nombre $120$ donnerait $6\cdot120=720\,\mathrm{cm}$, alors que le cercle entier a une longueur $12\pi\approx37.7\,\mathrm{cm}$.
:::

:::definizione{#circonferenza-goniometrica titolo="Coordonnées sur le cercle trigonométrique"}
Le **cercle trigonométrique** a son centre à l’origine $O$ des axes de coordonnées et rayon $1$. Un angle $\theta$ est placé sur lui à partir du rayon qui se termine au point $(1,0)$, sur la demi-axe horizontale positive. Le rayon tourne à travers $\theta$ autour de $O$, dans le sens antihoraire si $\theta$ est positif et dans le sens horaire s’il est négatif, et se termine au point $P$ du cercle. Le **cosinus** de $\theta$, écrit $\cos\theta$, est la coordonnée horizontale de $P$. Le **sinus** de $\theta$, écrit $\sin\theta$, est la coordonnée verticale de $P$. Dans les symboles, $P=(\cos\theta,\sin\theta)$.

Dans la figure, l’angle est $60^\circ$ et les segments tirés de $P$ aux deux axes atteignent la coordonnée horizontale $0.5$ et la coordonnée verticale $0.87$, environ, donc $\cos60^\circ=0.5$ et $\sin60^\circ\approx0.87$. Le sinus et le cosinus se situent toujours entre $-1$ et $1$, car $P$ est à la distance $1$ de l’origine.

Pour un angle aigu, le rayon $OP$ et le segment vertical de $P$ à l’axe horizontal forment un triangle droit avec cet axe. L’hypoténuse, c’est-à-dire le côté opposé à l’angle droit, est le rayon et a une longueur $1$. Les deux autres côtés forment l’angle droit. Le côté horizontal mesure $\cos\theta$ et le côté vertical, opposé à l’angle $\theta$, mesure $\sin\theta$. La définition du cercle s’applique à chaque angle, y compris les angles supérieurs à $90^\circ$ et les angles négatifs.

::grafico{curve="cos(t),sin(t),0,6.2831853072" legenda=0 uguale=1 xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 punti="0.5,0.8660254038,pieno,P" segmenti="0,0,0.5,0.8660254038;0.5,0,0.5,0.8660254038;0,0.8660254038,0.5,0.8660254038" titolo="Les projections du point P donnent le cosinus et le sinus de l’angle."}
:::

## Valeurs remarquables, signes et symétries

:::teorema{#valori-notevoli titolo="Valeurs pour les angles remarquables"}
Pour les angles $30^\circ$, $45^\circ$ et $60^\circ$, sinus et cosinus ont des valeurs exactes, obtenues à partir de deux triangles de droite. Les valeurs à $0$ et à $\dfrac\pi2$ sont lues sur le cercle de l’unité, aux points $(1,0)$ et $(0,1)$. La dernière colonne donne la **tangente**, c’est-à-dire le rapport sinus par cosinus ; à $\dfrac\pi2$, le rapport cosinus est $0$ et le rapport est indéfini.

| Angle | Sinus | Cosinus | Tangente |
| --- | --- | --- | --- |
| $0$ | $0$ | $1$ | $0$ |
| $\dfrac\pi6=30^\circ$ | $\dfrac12$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt3}{3}$ |
| $\dfrac\pi4=45^\circ$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt2}{2}$ | $1$ |
| $\dfrac\pi3=60^\circ$ | $\dfrac{\sqrt3}{2}$ | $\dfrac12$ | $\sqrt3$ |
| $\dfrac\pi2=90^\circ$ | $1$ | $0$ | non défini |

*L’angle $45^\circ$.* Un triangle droit isocèle, c’est-à-dire un triangle avec des côtés de l’angle droit égales, a deux angles de $45^\circ$. Si les côtés de l’angle droit ont la longueur $1$, par le théorème pythagore (le carré de l’hypoténuse est la somme des carrés des côtés de l’angle droit), l’hypoténuse a la longueur $\sqrt{1^2+1^2}=\sqrt2$. La division des côtés par $\sqrt2$ donne un triangle avec les mêmes angles et l’hypoténuse $1$, comme celui du cercle de l’unité. Ses côtés de l’angle droit ont une longueur $\dfrac1{\sqrt2}$, c’est-à-dire $\dfrac{\sqrt2}{2}\approx0.71$ après avoir multiplié le numérateur et le dénominateur par $\sqrt2$. Donc $\sin45^\circ=\cos45^\circ=\dfrac{\sqrt2}{2}$.

*Les angles $30^\circ$ et $60^\circ$.* Un triangle équilatéral a trois angles de $60^\circ$. Son altitude bisecte un angle et le côté opposé, il forme donc deux triangles droit avec des angles aigus de $30^\circ$ et $60^\circ$. Si le côté a la longueur $2$, l’hypoténue a la longueur $2$, un côté est une demi-face et la longueur $1$, l’autre est la hauteur et la longueur $\sqrt{2^2-1^2}=\sqrt3$. Diviser les côtés par $2$, l’hypoténuse devient $1$ et les côtés de l’angle droit deviennent $\dfrac12$ et $\dfrac{\sqrt3}{2}\approx0.87$. La côté courte est opposée à l’angle $30^\circ$, donc $\sin30^\circ=\dfrac12$ et $\cos30^\circ=\dfrac{\sqrt3}{2}$. Pour l’angle $60^\circ$, les deux valeurs sont échangées.
:::

:::definizione{#tangente titolo="Tangente et quadrants"}
La **tangente** d’un angle $\theta$ est le rapport de sa sinus à sa cosinus, $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$. La division par $\dfrac12$ est la même que la multiplication par $2$, donc $\tan60^\circ=\dfrac{\sqrt3}{2}\cdot2=\sqrt3\approx1.73$. De même, $\tan30^\circ=\dfrac12\cdot\dfrac2{\sqrt3}=\dfrac1{\sqrt3}=\dfrac{\sqrt3}{3}$.

Le rapport existe lorsque $\cos\theta\ne0$. Le cosinus est $0$ lorsque $P$ se trouve sur l’axe vertical, c’est-à-dire pour $\theta=\dfrac\pi2+k\pi$ avec $k\in\mathbb Z$. La notation $k\in\mathbb Z$ se lit comme suit : « $k$ appartient à l’ensemble des entiers » : $k$ prend les valeurs $0,1,-1,2,-2$ et ainsi de suite.

Les axes divisent le plan en quatre **quadrants**, numérotés dans le sens antihoraire à partir de celui où les deux coordonnées sont positives. Le cosinus a le signe de la coordonnée horizontale de $P$ et le sinus de la coordonnée verticale. La tangente est positive là où les deux signes sont égaux.

| Quadrant | Cosinus | Sinus | Tangente |
| --- | --- | --- | --- |
| premier ($0^\circ$–$90^\circ$) | $+$ | $+$ | $+$ |
| deuxième ($90^\circ$–$180^\circ$) | $-$ | $+$ | $-$ |
| troisième ($180^\circ$–$270^\circ$) | $-$ | $-$ | $+$ |
| quatrième ($270^\circ$–$360^\circ$) | $+$ | $-$ | $-$ |

L’**angle de référence** d’un angle est l’angle aigu entre le rayon $OP$ et l’axe horizontal. Le sinus et le cosinus d’un angle ont la valeur absolue (le nombre sans son signe) de ceux de l’angle de référence et du signe donné par le quadrant. L’angle $\dfrac{5\pi}{6}=150^\circ$ se trouve dans le deuxième quadrant et a un angle de référence $180^\circ-150^\circ=30^\circ$, donc $\sin\dfrac{5\pi}{6}=\dfrac12$ et $\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}$.
:::

:::teorema{#simmetrie titolo="Angles associés"}
Les **angles associés** d’un angle $x$ comprend $-x$, $\pi-x$ et $\dfrac\pi2-x$. Leurs points sur le cercle unitaire sont symétriques au point de $x$, de sorte que leurs sinus et leurs cosinus sont obtenues à partir de ceux de $x$. Chaque égalité est une **identité**, c’est-à-dire qu’elle est tenue pour chaque $x$, et est cochée ici avec $x=\dfrac\pi6$.

- Angles opposés, $x$ et $-x$. Les deux points ont la même coordonnée horizontale et les mêmes coordonnées verticales opposées, donc $\cos(-x)=\cos x$ et $\sin(-x)=-\sin x$. Vérifier : $\sin\left(-\dfrac\pi6\right)=-\dfrac12$.
- Angles supplémentaires, $x$ et $\pi-x$ (somme $\pi$). Les deux points ont la même coordonnée verticale et les coordonnées horizontales opposées, donc $\sin(\pi-x)=\sin x$ et $\cos(\pi-x)=-\cos x$. Vérifier : $\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}=-\cos\dfrac\pi6$.
- Angles complémentaires, $x$ et $\dfrac\pi2-x$ (somme $\dfrac\pi2$). Dans les deux points, les coordonnées sont échangées, donc $\sin x=\cos\left(\dfrac\pi2-x\right)$. Vérifier : $\sin\dfrac\pi6=\dfrac12=\cos\dfrac\pi3$.

Avec ces identités, un angle est réduit à un angle spécial : $\cos\dfrac{2\pi}{3}=\cos\left(\pi-\dfrac\pi3\right)=-\cos\dfrac\pi3=-\dfrac12$.
:::

## Identités et formules d’addition

::::teorema{#identita-fondamentale titolo="Identité fondamentale"}
Pour chaque nombre réel $x$,
$$
\sin^2x+\cos^2x=1,
$$
où $\sin^2x$ signifie $(\sin x)^2$. Pour $x=\dfrac\pi6$, nous obtenons $\left(\dfrac12\right)^2+\left(\dfrac{\sqrt3}{2}\right)^2=\dfrac14+\dfrac34=1$.
:::dimostrazione
Le point $P=(\cos x,\sin x)$ se trouve sur le cercle de l’unité, donc il est à la distance $1$ de l’origine. Par le théorème pythagore, le carré de la distance d’un point de l’origine est la somme des carrés de ses coordonnées. Donc $\cos^2x+\sin^2x=1$.
:::
::::

:::esempio{titolo="Déterminer le cosinus et choisir son signe"}
Soit $\alpha$ (alpha) soit un angle avec $\sin\alpha=\dfrac35$. L’identité fondamentale donne
$$
\cos^2\alpha=1-\left(\frac35\right)^2=1-\frac9{25}=\frac{16}{25}.
$$
Deux numéros ont le carré $\dfrac{16}{25}$, à savoir $\dfrac45$ et $-\dfrac45$. Nous écrivons $\cos\alpha=\pm\dfrac45$, où $\pm$ est lu « plus ou moins ». Dans le second quadrant, le cosinus est négatif, donc $\cos\alpha=-\dfrac45$. Dans le premier quadrant $\cos\alpha=\dfrac45$. Sans information sur le quadrant, le signe reste indéterminé.

Diviser les deux côtés de l’identité fondamentale par $\cos^2x$, avec $\cos x\ne0$, donne
$$
\frac{\sin^2x}{\cos^2x}+1=\frac1{\cos^2x},\quad\text{c’est-à-dire}\quad1+\tan^2x=\frac1{\cos^2x}.
$$
Pour $x=\dfrac\pi3$, le côté gauche est égal à $1+\left(\sqrt3\right)^2=4$ et le côté droit est égal à $\dfrac1{\left(\frac12\right)^2}=4$.
:::

:::attenzione
La condition $\cos x\ne0$ reste après une simplification. L’égalité $\tan x\cos x=\sin x$ ne tient que lorsque la tangente est définie : pour $x=\dfrac\pi2$, le côté droit est égal à $1$, alors que le côté gauche n’a aucune valeur, car $\tan\dfrac\pi2$ n’existe pas.
:::

:::teorema{#addizione-duplicazione titolo="Addition, soustraction et angle double"}
Les **formules d’addition** exprime le sinus et le cosinus de la somme de deux angles à travers le sinus et le cosinus des deux angles. Pour chaque paire d’angles $a$ et $b$,
$$
\sin(a+b)=\sin a\cos b+\cos a\sin b,
$$
$$
\cos(a+b)=\cos a\cos b-\sin a\sin b.
$$
Les deux formules suivent de la composition de deux rotations du cercle de l’unité, à travers les angles $a$ et $b$. Avec $a=\dfrac\pi6$ et $b=\dfrac\pi3$, dont la somme est $\dfrac\pi2$, la première formule donne $\dfrac12\cdot\dfrac12+\dfrac{\sqrt3}{2}\cdot\dfrac{\sqrt3}{2}=\dfrac14+\dfrac34=1$, qui est $\sin\dfrac\pi2$.

Remplacer $b$ par $-b$ et utiliser $\sin(-b)=-\sin b$ et $\cos(-b)=\cos b$ donne les **formules de soustraction**, $\sin(a-b)=\sin a\cos b-\cos a\sin b$ et $\cos(a-b)=\cos a\cos b+\sin a\sin b$. Comme $15^\circ=45^\circ-30^\circ$, nous calculons
$$
\cos15^\circ=\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12=\frac{\sqrt6+\sqrt2}{4}\approx0.97.
$$

Le paramètre $a=b=x$ dans les formules d’ajout donne les **formules de duplication** :
$$
\sin(2x)=2\sin x\cos x,
$$
$$
\cos(2x)=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1.
$$
Les deux dernières formes de cosinus sont obtenues en remplaçant $\cos^2x=1-\sin^2x$ ou $\sin^2x=1-\cos^2x$. Pour $x=\dfrac\pi6$, nous récupérons les valeurs à $\dfrac\pi3$ : la sinus est $2\cdot\dfrac12\cdot\dfrac{\sqrt3}{2}=\dfrac{\sqrt3}{2}$ et le cosinus est $\dfrac34-\dfrac14=\dfrac12$.

Les deux derniers formes donnent $\sin^2x=\dfrac{1-\cos2x}{2}$ et $\cos^2x=\dfrac{1+\cos2x}{2}$. Pour $x=\dfrac\pi6$, la première donne $\dfrac12\left(1-\dfrac12\right)=\dfrac14$, qui est le carré de $\sin\dfrac\pi6$. Le signe de sinus et de cosinus est alors déterminé par le quadrant.
:::

:::attenzione
Le sinus d’une somme diffère de la somme des sinus. Avec $a=\dfrac\pi6$ et $b=\dfrac\pi3$, nous avons $\sin(a+b)=1$, alors que $\sin a+\sin b=\dfrac12+\dfrac{\sqrt3}{2}\approx1.37$, un nombre supérieur à $1$.
:::

## Courbes, périodicité et équations

:::definizione{#periodicita titolo="Période et amplitude"}
Une fonction $f$ est **périodique** si ses valeurs se répètent à intervalles égaux, c’est-à-dire s’il y a un nombre $T>0$ tel que $f(x+T)=f(x)$ pour chaque $x$ dans le domaine, avec $x+T$ toujours dans le domaine. Le domaine est l’ensemble des nombres auxquels $f$ est défini. Le plus petit $T$ avec cette propriété, lorsqu’elle existe, est la **période fondamentale**, ou simplement la période.

Ajouter $2\pi$ à un angle signifie faire un tour complet de plus, ce qui ramène au même point $P$. Par conséquent, le sinus et le cosinus ont la période $2\pi$ : par exemple, $\sin\dfrac{13\pi}{6}=\sin\left(\dfrac\pi6+2\pi\right)=\dfrac12$. La tangente a la période $\pi$, car un demi-tour change le signe des coordonnées de $P$ et laisse leur rapport inchangé : $\tan\dfrac{5\pi}{4}=\tan\dfrac\pi4=1$.

Pour les fonctions $A\sin(bx)+c$, avec $A\ne0$ et $b\ne0$, laissez $|A|$ et $|b|$ indiquer les valeurs absolues de $A$ et $b$.

- La période est $\dfrac{2\pi}{|b|}$, car la quantité $bx$ change de $2\pi$ lorsque $x$ augmente de $\dfrac{2\pi}{|b|}$.
- Le **amplitude** est $|A|$, car le sinus varie entre $-1$ et $1$ et donc $A\sin(bx)$ varie entre $-|A|$ et $|A|$.
- Le nombre $c$ déplace le graphique verticalement sans changer la période. La fonction oscille autour du niveau $c$ et ses valeurs forment l’intervalle $[c-|A|,\,c+|A|]$, c’est-à-dire qu’elles vont de $c-|A|$ à $c+|A|$, les paramètres inclus.

Pour $3\sin(2x)+1$, la période est $\dfrac{2\pi}{2}=\pi$, l’amplitude est $3$ et les valeurs vont de $1-3=-2$ à $1+3=4$.

Dans le graphique, le sinus est égal à $0$ à $x=0$, il atteint $1$ à $\dfrac\pi2\approx1.57$, il tombe à $-1$ à $\dfrac{3\pi}{2}\approx4.71$ et retourne à $0$ à $2\pi\approx6.28$. Le cosinus est égale à $1$ à $x=0$, elle tombe à $-1$ à $\pi\approx3.14$ et retourne à $1$ à $2\pi$.

::grafico{f="sin(x);cos(x)" xmin=-1 xmax=7 ymin=-1.5 ymax=1.5 titolo="Les fonctions sinus et cosinus oscillent entre -1 et 1 et retrouvent les mêmes valeurs après un tour complet."}
:::

:::esempio{#equazioni-goniometriche titolo="Équations sur un intervalle"}
Le fait de résoudre $\sin x=\dfrac12$ signifie trouver les angles dont le point $P$ a la coordonnées verticales $\dfrac12$. Dans un virage, il y a deux points de ce type : celui de l’angle $\dfrac\pi6$ et de son image miroir dans l’axe vertical, qui correspond à l’angle $\pi-\dfrac\pi6=\dfrac{5\pi}{6}$. Le sinus a la période $2\pi$, donc toutes les solutions réelles sont
$$
x=\frac\pi6+2k\pi\quad\text{ou}\quad x=\frac{5\pi}{6}+2k\pi,\qquad k\in\mathbb Z.
$$
Si la question spécifie un intervalle, les solutions qui en font partie sont conservées : en $[2\pi,4\pi]$, elles sont $\dfrac{13\pi}{6}$ et $\dfrac{17\pi}{6}$, obtenues avec $k=1$.

L’intervalle $[0,\pi)$ contient les nombres $x$ avec $0\le x<\pi$ : le point final $0$ est inclus, le point final $\pi$ est exclu. Pour résoudre $\sin(2x)=0$ sur $[0,\pi)$, définissez $t=2x$. À partir de $0\le x<\pi$, il s’ensuit que $0\le t<2\pi$. Sur cet intervalle $\sin t=0$ pour $t=0$ et pour $t=\pi$. La division par $2$ donne $x=0$ ou $x=\dfrac\pi2$. La valeur $x=\pi$ fait zéro $\sin(2x)$ mais est exclue de l’intervalle.
:::

:::esempio{#disequazioni-goniometriche titolo="Comparaisons sur le cercle trigonométrique"}
Nous recherchons le $x$ en $[0,\pi]$ de telle sorte que $\sin x\ge\dfrac{\sqrt2}{2}$, c’est-à-dire les angles dont le point $P$ a une coordination verticale au moins $\dfrac{\sqrt2}{2}\approx0.71$. L’égalité $\sin x=\dfrac{\sqrt2}{2}$ est valable pour $\dfrac\pi4$ et $\pi-\dfrac\pi4=\dfrac{3\pi}{4}$. Entre ces deux angles, le point $P$ est plus élevé, donc l’inéquation est satisfaite ; par exemple, à $\dfrac\pi2$, le sinus est $1$. Ailleurs, le point est inférieur ; par exemple, à $\dfrac\pi6$, le sinus est $0.5$. Les solutions forment l’intervalle $\left[\dfrac\pi4,\dfrac{3\pi}{4}\right]$. Avec le signe $>$ au lieu de $\ge$, les deux paramètres seraient exclus.
:::

## Triangles et mesures indirectes

:::definizione{#triangolo-rettangolo titolo="Rapports dans un triangle rectangle"}
Dans un triangle droit, l’**hypoténuse** est le côté opposé à l’angle droit et le **cathètes** est les deux autres côtés. En ce qui concerne l’angle aigu $\alpha$, le côté opposé est celle qui fait face à $\alpha$ et le côté adjacent est celle qui forme $\alpha$ avec l’hypoténuse. Les rapports sinus, cosinus et tangents de $\alpha$ sont des rapports de côtés.

- $\sin\alpha=\dfrac{\text{côté opposé}}{\text{hypoténuse}}$
- $\cos\alpha=\dfrac{\text{côté adjacent}}{\text{hypoténuse}}$
- $\tan\alpha=\dfrac{\text{côté opposé}}{\text{côté adjacent}}$

Dans le triangle avec les côtés de l’angle droit $3$ et $4$ et l’hypoténuse $5$, pour l’angle $\alpha$ faisant face à le côté $3$, nous avons $\sin\alpha=\dfrac35=0.6$, $\cos\alpha=\dfrac45=0.8$ et $\tan\alpha=\dfrac34=0.75$. Pour l’autre angle aigu, les deux côtés de l’angle droit échangent des noms, donc son sinus est $\dfrac45$. La division des trois côtés par l’hypoténuse donne un triangle avec les mêmes angles et l’hypoténuse $1$, c’est-à-dire l’un des cercles unitaires, de sorte que les deux définitions sont d’accord.

Une rampe $8\,\mathrm m$ longue, inclinée à $30^\circ$ vers l’horizontale, est l’hypoténuse d’un triangle droit. La montée verticale est le côté opposé à l’angle $30^\circ$ et mesure $8\sin30^\circ=8\cdot\dfrac12=4\,\mathrm m$. La distance horizontale est le côté adjacent et mesure $8\cos30^\circ=8\cdot\dfrac{\sqrt3}{2}=4\sqrt3\,\mathrm m\approx6.93\,\mathrm m$.

::grafico{linee="0,0 6.9282032303,0 6.9282032303,4 0,0" assi=0 uguale=1 xmin=-1 xmax=8 ymin=-1 ymax=5 etichette="3.2,-0.5,horizontal;7.3,2,4 m;2.9,2.7,8 m;1.2,0.35,30°" titolo="La rampe, la distance horizontale et le dénivelé forment un triangle rectangle."}
:::

:::teorema{#teoremi-triangoli titolo="Loi des sinus et loi des cosinus"}
Dans tous les triangles, que $a$, $b$, $c$ soient les côtés et $\alpha$, $\beta$, $\gamma$ (alpha, bêta, gamma) respectivement les angles opposés. La **loi des sinus** indique que le rapport d’un côté à la sinus de l’angle opposé est le même pour les trois côtés. La **loi des cosinus** donne un côté des deux autres et l’angle compris entre eux.
$$
\frac a{\sin\alpha}=\frac b{\sin\beta}=\frac c{\sin\gamma},
\qquad c^2=a^2+b^2-2ab\cos\gamma.
$$
Les deux sont obtenus en dessinant une hauteur et en appliquant les rapports latéraux et le théorème Pythagore aux deux triangles de droite obtenus.

- Loi des sinus. Si $\alpha=30^\circ$, $\beta=45^\circ$ et $a=4$, on déduit de $\dfrac b{\sin\beta}=\dfrac a{\sin\alpha}$ que $b=\dfrac{a\sin\beta}{\sin\alpha}=4\cdot\dfrac{\sqrt2}{2}\cdot2=4\sqrt2\approx5.66$.
- Loi des cosinus. Si $a=5$, $b=8$ et $\gamma=60^\circ$, alors $c^2=25+64-2\cdot5\cdot8\cdot\dfrac12=49$, donc $c=7$. Pour $\gamma=90^\circ$, le cosinus est $0$ et la formule devient le théorème Pythagore, $c^2=a^2+b^2$.

Avec deux côtés et un angle non inclus entre eux, la règle sinusale donne le sinus d’un deuxième angle, et deux angles supplémentaires ont le même sinus. Avec $\alpha=30^\circ$, $a=2$ et $b=2\sqrt2$, nous trouvons $\sin\beta=\dfrac{b\sin\alpha}{a}=\dfrac{\sqrt2}{2}$, donc $\beta=45^\circ$ ou $\beta=135^\circ$. Les angles d’un triangle s’additionnent à $180^\circ$, de sorte qu’une valeur de $\beta$ est acceptée si elle laisse un troisième angle positif, c’est-à-dire si $\alpha+\beta<180^\circ$. Les sommes sont $75^\circ$ et $165^\circ$, donc il y a deux triangles avec ces données.

L’aire du triangle est $\dfrac12ab\sin\gamma$, car la hauteur par rapport au côté $a$ mesure $b\sin\gamma$. Avec $a=6\,\mathrm{cm}$, $b=8\,\mathrm{cm}$ et $\gamma=30^\circ$, la hauteur est $8\cdot\dfrac12=4\,\mathrm{cm}$ et l’aire est $\dfrac12\cdot6\cdot4=12\,\mathrm{cm^2}$.
:::

## Données, fréquences et représentations graphiques

:::definizione{#frequenze titolo="Variables et fréquences"}
Une enquête statistique enregistre une **variable**, c’est-à-dire une caractéristique, sur un groupe de personnes ou d’objets. Chaque valeur enregistrée est une observation ; les différentes valeurs prises par la variable sont appelées **catégories** quand elles sont des étiquettes et simplement des valeurs quand elles sont des nombres. Une variable est *qualitative* si elle prend des catégories, comme le moyen de transport utilisé, et *quantitative* si elle prend des nombres. Une variable quantitative est discrète lorsqu’elle provient d’un comptage, comme le nombre d’absences, et continue lorsqu’elle provient d’une mesure, comme une durée.

L’**effectif** $n_i$ de la valeur $i$ est le nombre d’observations égales à cette valeur. Si l’on note $N$ l’effectif total, la **fréquence relative** vaut $f_i=\dfrac{n_i}{N}$ et la fréquence exprimée en pourcentage vaut $100\cdot f_i$. Supposons que, sur les articles $80$ inspectés, $12$ soient défectueux et $68$ ne le sont pas. La fréquence relative des éléments défectueux est $\dfrac{12}{80}=0.15$ et le pourcentage est $15\%$. Pour les éléments non-défectives, nous obtenons $\dfrac{68}{80}=0.85$, c’est-à-dire $85\%$. Chaque article appartient exactement à l’une des deux catégories, de sorte que les fréquences absolues s’additionnent à $N=80$ et les fréquences relatives à $1$.

Le dénominateur est la taille du groupe considéré. Si $3$ des objets défectueux de $12$ ont un défaut de couleur, ils sont $\dfrac3{12}=0.25$, c’est-à-dire $25\%$ des objets défectueux, et $\dfrac3{80}=0.0375$, c’est-à-dire $3.75\%$ de tous les articles.
:::

:::definizione{#frequenze-cumulative titolo="Fréquences cumulées"}
La **fréquence cumulée** d’une valeur est le nombre d’observations inférieur ou égal à cette valeur. Il exige des valeurs qui peuvent être ordonnées et qui sont calculées en ajoutant les fréquences absolues de la première valeur à celle considérée. Supposons que les absences des étudiants $19$ en un mois soient réparties comme dans le tableau.

| Absences | Effectif | Fréquence cumulée |
| --- | --- | --- |
| $0$ | $4$ | $4$ |
| $1$ | $7$ | $4+7=11$ |
| $2$ | $5$ | $11+5=16$ |
| $3$ | $3$ | $16+3=19$ |

La ligne de la valeur $2$ montre que les étudiants $16$ ont au plus des absences $2$. Les fréquences cumulées augmentent ou restent égales d’une ligne à l’autre, car chaque ligne ajoute des observations et n’en retire aucune ; la dernière est le $N$ total.

La différence entre deux fréquences cumulatives consécutives est une fréquence absolue. Si les fréquences cumulatives jusqu’à $2$ et jusqu’à $3$ sont $13$ et $18$, les observations égales à $3$ sont $18-13=5$ ; dans le tableau des absences, elles sont $19-16=3$.
:::

:::definizione{#istogrammi titolo="Diagrammes et histogrammes"}
- Dans un **diagramme circulaire** chaque catégorie est un secteur d’angle $360^\circ\cdot f$, où $f$ est la fréquence relative. La catégorie « défectueuse », avec $f=0.15$, obtient un angle de $360^\circ\cdot0.15=54^\circ$.
- Dans un **diagramme en barres** chaque catégorie a une barre dont la hauteur égale sa fréquence.
- Un **histogramme** représente une variable quantitative dont les valeurs sont regroupées en **classes**, c’est-à-dire des intervalles. Chaque classe a un rectangle dont *aire* est la fréquence. La base est la largeur de classe et la hauteur est la **masse volumique**, c’est-à-dire la fréquence divisée par la largeur.

Avec les classes $[0,10)$ et $[10,20)$ chaque observation appartient exactement à une classe : la valeur $10$ est exclue de la première et se situe dans la seconde.

Dans la figure, l’axe vertical indique la densité $d$. Le premier rectangle a la base $2$ et la hauteur $8$, donc sa classe contient des observations $2\cdot8=16$. La deuxième a la base $5$ et la hauteur $4$ et contient des observations $5\cdot4=20$ ; la troisième a la base $4$ et la hauteur $3$ et contient $12$. Le premier rectangle est le plus haut et contient moins d’observations que le second, car il est plus étroit.

::grafico{poligoni="0,0 2,0 2,8 0,8;2,0 7,0 7,4 2,4;7,0 11,0 11,3 7,3" xmin=-1 xmax=12 ymin=-1 ymax=9 nomi="x,d" titolo="Les rectangles ont pour aires 16, 20 et 12. Leurs hauteurs représentent des densités."}
:::

:::esempio{titolo="Informations exactes et données regroupées"}
Un tableau énumère les classes $[0,10)$ et $[10,20)$ avec les fréquences $4$ et $6$. Le tableau montre que les observations de $4$ sont inférieures à $10$. Le nombre d’observations inférieures à $5$ reste inconnu, car les valeurs individuelles ne sont pas listées : les quatre, aucune ou seulement certaines d’entre elles pourraient l’être.

Pour la même raison, la moyenne, c’est-à-dire la somme des observations divisée par leur nombre, ne peut être calculée qu’approximativement. Chaque observation est assignée au point médian de sa classe, $5$ pour la première et $15$ pour la seconde, ce qui donne $\dfrac{4\cdot5+6\cdot15}{10}=11$. Le nombre $11$ est une estimation, car avec quatre observations égales à $1$ et six à $12$, le tableau serait le même et la moyenne serait $\dfrac{4\cdot1+6\cdot12}{10}=7.6$.
:::

## Moyenne, médiane et mode

:::definizione{#media titolo="Moyenne arithmétique et moyenne pondérée"}
La **moyenne arithmétique** des observations $N$ $x_1,\dots,x_N$ est leur somme divisée par $N$. Il est indiqué par $\bar x$, lire « x bar » : $\bar x=\dfrac{x_1+\cdots+x_N}{N}$. Supposons que trois étudiants aient résolu les exercices $2$, $4$ et $6$ en une semaine. La somme est $12$, donc $\bar x=\dfrac{12}{3}=4$ exercices. En général, la somme des observations est $N\bar x$ ; ici $3\cdot4=12$.

Lorsque les données sont recueillies dans un tableau de fréquence, chaque valeur $v_i$ est comptée $n_i$ fois. La moyenne est alors
$$
\bar x=\frac{\sum_i n_iv_i}{\sum_i n_i},
$$
où le symbole $\sum_i$, appelé signe de sommation, indique la somme des termes à sa droite, une pour chaque ligne $i$ du tableau. La moyenne est appelée **pondérée** parce que les fréquences agissent comme des poids. Pour le tableau des absences, avec les valeurs $0,1,2,3$ et les fréquences $4,7,5,3$,
$$
\bar x=\frac{4\cdot0+7\cdot1+5\cdot2+3\cdot3}{4+7+5+3}=\frac{26}{19}\approx1.37.
$$

Le même calcul combine deux groupes dont les moyens sont connus. Un groupe de personnes de $20$ avec la moyenne $24$ a la somme $20\cdot24=480$ ; un groupe de personnes de $10$ avec la moyenne $27$ a la somme $10\cdot27=270$. Les personnes $30$ ensemble ont la somme $750$ et la moyenne $\dfrac{750}{30}=25$.
:::

:::attenzione
La moyenne de deux groupes combinés diffère de la moyenne des deux groupes lorsque ceux-ci ont des tailles et des moyens différents. Dans l’exemple $\dfrac{24+27}{2}=25.5$, alors que la moyenne des personnes $30$ est $25$. Le premier groupe a deux fois plus de poids, car il contient deux fois plus de personnes.
:::

:::definizione{#mediana-moda titolo="Médiane et mode"}
La **médiane** est la valeur dans la position centrale lorsque les observations sont écrites dans l’ordre croissant.

- Avec un nombre impair d’observations, c’est la plus centrale : en $2,4,5,7,8$, c’est la troisième, à savoir $5$.
- Avec un nombre pair, c’est la moyenne des deux observations centrales. Les observations $4,7,2,13,6,8$, dans l’ordre, sont $2,4,6,7,8,13$. Les deux centrales sont le troisième et le quatrième, donc la médiane est $\dfrac{6+7}{2}=6.5$.

La position centrale se trouve dans la liste ordonnée. Dans la liste originale, les deux observations au milieu sont $2$ et $13$, qui ont une moyenne $7.5$.

Le **mode** est la valeur avec la plus haute fréquence. Dans le tableau des absences, le mode est $1$, qui a la fréquence $7$. Le jeu de données $2,2,5,9,9$ a deux modes, $2$ et $9$.

Dans un tableau de fréquence, la médiane est trouvée avec les fréquences cumulatives. Le tableau des absences contient des observations de $19$, donc la dixième est la centrale. La fréquence cumulée va de $4$ à $11$ dans la rangée de la valeur $1$, donc la dixième observation est égale à $1$ et la médiane est $1$.

La moyenne dépend de toutes les observations, de la médiane de leur ordre et de celles du centre, du mode des fréquences. Si dans les données $2,4,6,7,8,13$ la valeur $13$ devient $73$, la somme augmente de $60$ et la moyenne augmente de $\dfrac{60}{6}=10$, alors que les observations centrales sont toujours $6$ et $7$ et la médiane reste $6.5$.
:::

:::esempio{titolo="Valeur manquante ou supprimée"}
Cinq mesures ont une moyenne de $18$, donc leur somme est de $5\cdot18=90$.

- Observation manquante. Si quatre des mesures sont $15$, $17$, $20$ et $22$, leur somme est $74$ et la cinquième mesure est $90-74=16$.
- Valeur supprimée. Si une mesure égale à $26$ est retirée, il reste quatre mesures, avec la somme $90-26=64$ et la moyenne $\dfrac{64}{4}=16$.
- Valeur ajoutée. L’ajout d’une mesure égale à $30$ donne six mesures, avec la somme $90+30=120$ et la moyenne $\dfrac{120}{6}=20$.

Lorsqu’une observation est supprimée ou ajoutée, la somme et le diviseur changent.
:::

## Dispersion et transformation des données

:::definizione{#varianza titolo="Variance descriptive et écart type"}
La variance mesure la dispersion des observations autour de leur moyenne. Les ensembles de données $2,4,6$ et $0,4,8$ ont la même moyenne $4$, et dans la seconde, les observations sont plus éloignées de $4$.

L’**écart** d’une observation est la différence $x_i-\bar x$ entre cette observation et la moyenne. La **variance descriptive** est la moyenne des carrés de ces écarts.
$$
\sigma^2=\frac1N\sum_{i=1}^N(x_i-\bar x)^2.
$$
Le symbole $\sigma$ est le sigma grec ; la somme $\sum_{i=1}^N$ a un terme pour chaque observation, du premier au $N$-th. La racine carrée de la variance, $\sigma=\sqrt{\sigma^2}$, est l’**écart type**, aussi appelé écart quadratique moyen.

Pour les données $2,4,6$, qui ont la moyenne $4$, les écarts sont $-2$, $0$ et $2$, avec la somme $0$. Leurs carrés sont $4$, $0$ et $4$, avec la somme $8$. La variance est $\sigma^2=\dfrac83\approx2.67$ et l’écart type est $\sigma=\sqrt{\dfrac83}\approx1.63$.

La somme des écarts est $0$ pour tout ensemble de données, car $N$ fois la moyenne est soustraite de la somme des observations, qui est $N\bar x$. C’est pourquoi les carrés, qui sont positifs ou zéro, sont ajoutés, et la variance est toujours positive ou zéro. L’écart type a l’unité des données, la variance a l’unité carrée.

L’élargissement des carrés et l’utilisation de $\sum_i x_i=N\bar x$ donne une deuxième formule : la variance est la moyenne des carrés des observations moins le carré de la moyenne, $\sigma^2=\dfrac{\sum_i x_i^2}{N}-\bar x^2$. Avec les données $2,4,6$ nous obtenons $\dfrac{4+16+36}{3}-4^2=\dfrac{56}{3}-\dfrac{48}{3}=\dfrac83$.

Pour $N>1$, il y a aussi une variance avec le diviseur $N-1$, qui pour les données $2,4,6$ équivaut à $\dfrac82=4$ ; la question indique lequel des deux est requis. L’**ensemble image** est la différence entre la plus grande et la plus petite observation, ici $6-2=4$, et utilise seulement les deux observations extrêmes.
:::

:::teorema{#trasformazioni-dati titolo="Effet d’une transformation affine"}
Une **transformation affine** des données remplace chaque observation $x_i$ par $y_i=ax_i+b$, où $a$ et $b$ sont deux numéros fixes. La moyenne, la variance et l’écart type des nouvelles données sont
$$
\bar y=a\bar x+b,\qquad \sigma_y^2=a^2\sigma_x^2,\qquad \sigma_y=|a|\,\sigma_x.
$$
En effet, l’écart d’une nouvelle observation est $y_i-\bar y=(ax_i+b)-(a\bar x+b)=a(x_i-\bar x)$. Le nombre $b$ annule et chaque écart est multiplié par $a$, donc son carré est multiplié par $a^2$.

Avec $a=2$ et $b=1$, les données $2,4,6$ deviennent $5,9,13$. Leur moyenne est $\dfrac{27}{3}=9$, qui est $2\cdot4+1$. Les écarts sont $-4,0,4$ et leurs carrés s’additionnent à $32$, donc la variance est $\dfrac{32}{3}$, qui est $2^2\cdot\dfrac83$, et l’écart type est $\sqrt{\dfrac{32}{3}}=2\sqrt{\dfrac83}$.

- L’ajout de $3$ à toutes les observations ($a=1$, $b=3$) augmente la moyenne de $3$ et laisse la variance et l’écart type inchangés.
- Le doublement de toutes les observations ($a=2$, $b=0$) double la moyenne et l’écart type et multiplie la variance par $4$.
- Avec $a=-2$ l’écart type double, car il s’agit d’une racine carrée et reste positif ; c’est pourquoi $|a|$ apparaît dans la formule.
- La répétition de chaque observation du même nombre de fois laisse la moyenne et la variance descriptive inchangée, car les sommes et le nombre d’observations sont multipliés par le même facteur. En écrivant les données $2,4,6$ deux fois, la moyenne est $\dfrac{24}{6}=4$ et la variance est $\dfrac{16}{6}=\dfrac83$, comme auparavant.
- Une variance zéro signifie que tous les écarts carrés sont zéro, c’est-à-dire que toutes les observations sont égales à la moyenne. Les groupes $3,3,3$ et $7,7,7$ ont tous deux une variance $0$. Combinés, ils ont la moyenne $5$ et les écarts $-2$ ou $2$, donc la variance $4$. La dispersion est mesurée à partir de la moyenne des données combinées.
:::

## Dénombrement, ordre et répétition

:::definizione{#principi-conteggio titolo="Principe multiplicatif et cas possibles"}
La Combinaison compte de combien de façons un choix peut être fait, sans les énumérer.

Le **principe multiplicatif** concerne un choix effectué par étapes successives : si le nombre de possibilités à chaque étape est le même quel que soit le résultat des étapes précédentes, le nombre total est le produit de ces chiffres. Un menu propose des entrées $3$, des plats principaux $5$ et des desserts $2$. Pour chaque entrée il y a des cours principaux $5$, il y a donc des paires de entrées et de sorties $3\cdot5=15$. Pour chaque paire il y a des desserts $2$, donc il y a des repas complets $15\cdot2=30$.

Le **principe additif** concerne un choix entre des cas alternatifs sans éléments communs : les possibilités des cas sont ajoutées. Quelqu’un qui commande un plat unique, choisi parmi les plats principaux et les desserts, a des possibilités $5+2=7$.

Si deux cas ont des éléments communs, la somme les compte deux fois, de sorte que leur nombre est soustrait une fois. Parmi les entiers de $1$ à $20$, il y a des multiples $10$ de $2$ et $4$ de $5$, à savoir $5,10,15,20$. Les nombres $10$ et $20$ sont multiples des deux, de sorte que les multiples de $2$ ou $5$ sont $10+4-2=12$.
:::

:::definizione{#permutazioni-combinazioni titolo="Arrangements, permutations et combinaisons"}
La **factorielle** d’un entier $n\ge1$, écrit $n!$, est le produit des entiers de $n$ à $1$, c’est-à-dire $n!=n(n-1)\cdots1$. Par exemple, $3!=6$, $4!=24$ et $5!=120$. Par convention $0!=1$. Dans les nombres suivants, $n$ et $k$ sont des entiers avec $0\le k\le n$.

- **Permutations.** Les ordres des objets $n$ distincts sont $n!$, car la première place peut être remplie de manière $n$, la seconde en $n-1$ et ainsi de suite. Les lettres $\mathrm A$, $\mathrm B$, $\mathrm C$ ont des ordres $3!=6$ : $\mathrm{ABC}$, $\mathrm{ACB}$, $\mathrm{BAC}$, $\mathrm{BCA}$, $\mathrm{CAB}$, $\mathrm{CBA}$.
- **Arrangements.** Les façons de choisir des objets $k$ hors de $n$, donnant chacun un lieu ou un rôle différent, sans répétition, sont $n(n-1)\cdots(n-k+1)$, un produit de facteurs $k$. Un président et un secrétaire parmi les $5$ peuvent être choisis de la manière $5\cdot4=20$.
- **Combinaisons.** Si l’ordre n’a pas d’importance, chaque groupe d’objets $k$ apparaît $k!$ fois parmi les arrangements, une fois pour chacune de ses commandes. Le nombre de groupes est donc le nombre de dispositions divisée par $k!$. C’est le coefficient binomial $\binom nk$, lire « $n$ choose $k$ », qui vaut $\binom nk=\dfrac{n!}{k!\,(n-k)!}$. Une paire parmi les personnes de $5$ peut être choisie de la manière de $\dfrac{20}{2}=10$ ; avec la formule, $\dfrac{5!}{2!\,3!}=\dfrac{120}{2\cdot6}=10$.
- Listes avec répétition. Si chaque endroit peut être rempli avec l’un des symboles $n$, les lieux $k$ donnent des séquences $n^k$. Les codes des chiffres $3$, chacun de $0$ à $9$, sont $10^3=1000$.
- Anagrammes avec des lettres répétées. La factorielle du nombre de lettres est divisée par les factorielles du nombre de répétitions de chaque lettre. Le mot « mamma » a des lettres $5$, avec m répétés $3$ fois et un $2$ fois répété, donc il a des anagrammes distincts $\dfrac{5!}{3!\,2!}=\dfrac{120}{12}=10$.

Une demande du type « au moins un » est comptée en soustrayant les cas opposés du total. Les codes des chiffres $3$ sans $7$ utilisent les chiffres $9$ par endroit et sont $9^3=729$, de sorte que les codes avec au moins un $7$ sont $1000-729=271$.

Un décompte décrit les possibilités. Il devient une probabilité, comme le rapport des cas favorables aux cas possibles, seulement sous l’hypothèse que les cas comptés sont également probables.
:::

:::esempio{titolo="Contraintes sur la première position et les positions voisines"}
En utilisant les chiffres $0,1,2,3,4$, nous comptons les chiffres à trois chiffres avec tous les chiffres différents. Le premier chiffre a des possibilités de $4$, car un nombre à trois chiffres ne commence pas par $0$. La seconde a $4$, car elle exclut la première et permet $0$. La troisième a $3$, car elle exclut les deux premières. Selon la règle du produit, il y a des numéros $4\cdot4\cdot3=48$.

Cinq personnes se tiennent à côté et deux d’entre elles, Anna et Bruno, se tiennent à côté. Les deux personnes sont traitées comme un seul bloc, il y a donc des objets $4$ à commander, le bloc et les trois autres personnes, avec des commandes $4!=24$. Dans le bloc il y a des ordres $2$, Anna-Bruno et Bruno-Anna. Il y a donc des lignes $2\cdot24=48$, deux fois les ordres $4!$, car l’ordre dans le bloc compte aussi.
:::
