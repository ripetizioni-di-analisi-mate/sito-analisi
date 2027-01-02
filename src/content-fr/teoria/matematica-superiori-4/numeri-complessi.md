---
titolo: "Nombres complexes"
sommario: "Représenter un nombre complexe dans le plan et calculer sous forme algébrique, trigonométrique ou exponentielle. Utiliser la formule de Moivre pour les puissances et les racines, puis résoudre des équations du second degré à discriminant négatif."
---

## L’unité imaginaire et la forme algébrique

:::definizione{#unita-immaginaria titolo="L’unité imaginaire"}
L’équation $x^2 + 1 = 0$ n’a pas de vraies solutions car le carré d’un nombre réel n’est jamais négatif, donc $x^2 + 1 \geq 1$. Pour résoudre ce genre d’équations, nous introduisons un nouveau nombre qui n’est pas réel. L’**unité imaginaire** est le nombre $i$ tel que
$$
i^2 = -1 .
$$
Avec ce nombre, l’équation $x^2 + 1 = 0$ a la solution $x = i$ et aussi la solution $x = -i$, parce que $(-i)^2 = (-1)^2 \cdot i^2 = -1$. De même, l’équation $x^2 = -9$ a des solutions $3i$ et $-3i$, parce que $(3i)^2 = 9i^2 = -9$.
:::

:::definizione{#forma-algebrica titolo="Un nombre complexe sous forme algébrique"}
Un **nombre complexe** est une expression du formulaire
$$
z = a + bi ,
\qquad
\text{avec } a, b \in \mathbb{R} .
$$
Le nombre réel $a$ est appelé **partie réelle** de $z$ et est indiqué par $\operatorname{Re} z$. Le nombre réel $b$ est appelé **partie imaginaire** et est indiqué par $\operatorname{Im} z$. L’expression $a + bi$ est appelée **forme algébrique** de $z$, et l’ensemble de nombres complexes est indiqué par $\mathbb{C}$.

Par exemple, $z = 4 - 3i$ a $\operatorname{Re} z = 4$ et $\operatorname{Im} z = -3$. La partie imaginaire est le coefficient de $i$, donc c’est le nombre réel de $-3$, sans $i$.

- Si $b = 0$, le nombre $z = a$ est réel. Ainsi, chaque nombre réel est aussi un nombre complexe, et $\mathbb{R}$ est contenu dans $\mathbb{C}$.
- Si $a = 0$ et $b \neq 0$, le numéro $z = bi$ s’appelle **purement imaginaire**. Des exemples sont les $5i$ et $-\dfrac{i}{2}$.
:::

:::definizione{#uguaglianza titolo="Égalité de deux nombres complexes"}
Deux nombres complexes sont égaux quand ils ont la même partie réelle et la même partie imaginaire :
$$
a + bi = c + di
\iff
\begin{cases}
a = c \\[4pt]
b = d
\end{cases}
$$
Une égalité entre nombres complexes est donc équivalente à deux égalités entre nombres réels et peut être utilisée pour trouver deux vrais inconnus. Par exemple, l’égalité $(x - 1) + 6i = 3 + 2y\,i$, avec $x$ et $y$ réel, est équivalente au système
$$
\begin{cases}
x - 1 = 3 \\
6 = 2y
\end{cases}
$$
donc $x = 4$ et $y = 3$. En particulier, $a + bi = 0$ si et seulement si $a = 0$ et $b = 0$.
:::

:::attenzione
Il n’y a pas d’ordre des nombres complexes compatibles avec leurs opérations arithmétiques, et des expressions telles que $i > 0$ et $2 + i < 3$ n’ont aucune signification. Si $i > 0$ était retenu, le nombre positif de $i$ donnerait $i \cdot i > 0$, c’est-à-dire $-1 > 0$, ce qui est faux. Si $i < 0$ était retenu, alors $-i > 0$, et la multiplication par $-i$ donnerait $(-i)^2 > 0$, produisant à nouveau $-1 > 0$. Ainsi, les inégalités ne sont écrites qu’entre les nombres réels, tels que les parties réelles, les parties imaginaires et les modules.
:::

## Opérations sous forme algébrique

:::teorema{#somma-prodotto titolo="Somme, différence et produit"}
L’arithmétique avec des nombres complexes suit les règles de l’algèbre : traiter $i$ comme une variable et remplacer $i^2$ par $-1$ chaque fois qu’il se produit. Pour $z = a + bi$ et $w = c + di$ nous obtenons
$$
\begin{aligned}
z + w &= (a + c) + (b + d)\,i , \\[6pt]
z - w &= (a - c) + (b - d)\,i , \\[6pt]
z \cdot w &= (ac - bd) + (ad + bc)\,i .
\end{aligned}
$$
La formule produit est issue de la propriété distributive : $(a + bi)(c + di) = ac + adi + bci + bd\,i^2$, et puisque $i^2 = -1$, le terme $bd\,i^2$ devient $-bd$. Par exemple,
$$
(2 + 3i)(1 - 2i) = 2 - 4i + 3i - 6i^2 = 2 - i + 6 = 8 - i .
$$
Les opérations définies de cette façon ont les mêmes propriétés que l’arithmétique avec les nombres réels (les propriétés commutatives, associatives et distributives), de sorte que les identités de produits familières tiennent aussi. Par exemple, $(1 + i)^2 = 1 + 2i + i^2 = 2i$ et $(3 + i)(3 - i) = 9 - i^2 = 10$.
:::

:::teorema{#potenze-di-i titolo="Puissances de l’unité imaginaire"}
Les puissances de $i$ avec des exposants en nombre naturel se répètent en cycles de quatre :
$$
i^0 = 1 ,
\qquad
i^1 = i ,
\qquad
i^2 = -1 ,
\qquad
i^3 = i^2 \cdot i = -i ,
\qquad
i^4 = i^2 \cdot i^2 = 1 .
$$
Comme $i^4 = 1$, pour chaque nombre naturel $n$, nous avons $i^{n + 4} = i^n \cdot i^4 = i^n$. Pour trouver $i^n$, nous divisons donc $n$ par $4$. Si $r$ est le reste, alors $i^n = i^r$. Par exemple, $27 = 4 \cdot 6 + 3$, donc $i^{27} = i^3 = -i$. De même, $2026 = 4 \cdot 506 + 2$, donc $i^{2026} = i^2 = -1$.
:::

:::esempio{titolo="Cube d’un binôme"}
Nous calculons $(2 - i)^3$ en utilisant la formule pour le cube d’un binomial, $(a - b)^3 = a^3 - 3a^2 b + 3ab^2 - b^3$ :
$$
\begin{aligned}
(2 - i)^3 &= 8 - 3 \cdot 4 \cdot i + 3 \cdot 2 \cdot i^2 - i^3 \\[6pt]
&= 8 - 12i - 6 + i \\[6pt]
&= 2 - 11i .
\end{aligned}
$$
La deuxième étape utilise $i^2 = -1$ et $i^3 = -i$, donc $-i^3 = i$.
:::

## Conjugués et quotients

:::definizione{#coniugato titolo="Conjugaison complexe"}
Le **conjugué** de $z = a + bi$ est le nombre avec la même partie réelle et la partie imaginaire opposée :
$$
\bar z = a - bi .
$$
Par exemple, le conjugué de $3 + 2i$ est $3 - 2i$, le conjugué de $-5i$ est $5i$, et le conjugué d’un nombre réel est le nombre lui-même. Multiplier un nombre complexe par son conjugué donne un nombre réel, c’est pourquoi nous utilisons le conjugué pour calculer les quotients.
:::

::::teorema{#proprieta-coniugato titolo="Propriétés du conjugué"}
Pour chaque $z = a + bi$ et chaque $w$ de $\mathbb{C}$, les identités suivantes sont retenues :
$$
z + \bar z = 2a ,
\qquad
z \cdot \bar z = a^2 + b^2 ,
\qquad
\overline{z + w} = \bar z + \bar w ,
\qquad
\overline{z \cdot w} = \bar z \cdot \bar w .
$$
Les deux premières identités disent que la somme et le produit d’un nombre complexe et de son conjugué sont des nombres **réel**. En particulier, le produit est positif si $z \neq 0$. Pour $z = 3 + 2i$, nous avons $z + \bar z = 6$ et $z \cdot \bar z = 9 + 4 = 13$. Les deux dernières identités disent que le conjugué d’une somme ou d’un produit est obtenu en conjuguant chaque terme ou facteur. Nous les utiliserons pour résoudre des équations avec des coefficients réels.

:::dimostrazione
Les deux premières identités suivent par calcul direct. La somme est $(a + bi) + (a - bi) = 2a$. Pour le produit nous utilisons la différence d’identité des carrés :
$$
(a + bi)(a - bi) = a^2 - b^2 i^2 = a^2 + b^2 .
$$
Pour la troisième identité, laissez $w = c + di$. La somme $z + w$ est $(a + c) + (b + d)\,i$, donc son conjugué est $(a + c) - (b + d)\,i$, ce qui équivaut à $\bar z + \bar w = (a - bi) + (c - di)$. Pour la quatrième identité, comparez les deux côtés. Le produit $z w$ est $(ac - bd) + (ad + bc)\,i$, donc son conjugué est $(ac - bd) - (ad + bc)\,i$. D’un autre côté,
$$
\bar z \cdot \bar w = (a - bi)(c - di) = ac - adi - bci + bd\,i^2 = (ac - bd) - (ad + bc)\,i ,
$$
qui vaut $\overline{z w}$.
:::
::::

:::teorema{#quoziente titolo="Inverse et quotient"}
Supposons que $w = c + di$ soit différent de $0$. Pour calculer le quotient $\dfrac{z}{w}$, multipliez le numérateur et le dénominateur par le conjugué du dénominateur. Le dénominateur devient $w \bar w = c^2 + d^2$, un nombre réel positif, et donc
$$
\frac{z}{w} = \frac{z \cdot \bar w}{c^2 + d^2} ,
\qquad
\frac{1}{w} = \frac{\bar w}{c^2 + d^2} = \frac{c}{c^2 + d^2} - \frac{d}{c^2 + d^2}\,i .
$$
Cela donne le quotient en forme algébrique, avec des parties réelles et imaginaires séparées. Par exemple,
$$
\frac{3 + i}{1 - i} = \frac{(3 + i)(1 + i)}{(1 - i)(1 + i)} = \frac{3 + 3i + i + i^2}{1 + 1} = \frac{2 + 4i}{2} = 1 + 2i .
$$
En particulier, $\dfrac{1}{i} = \dfrac{-i}{1} = -i$, parce que le conjugué de $i$ est $-i$ et $i \cdot (-i) = 1$.
:::

:::attenzione
Le produit $z \cdot \bar z$ diffère du carré $z^2$. Pour $z = 3 + 4i$, nous avons $z \cdot \bar z = 9 + 16 = 25$, alors que
$$
z^2 = 9 + 24i + 16i^2 = -7 + 24i ,
$$
Ce n’est pas un vrai nombre. Le dénominateur d’un quotient ne devient réel que lorsque nous multiplions par le *conjugué*.
:::

:::esempio{titolo="Une équation linéaire"}
Considérer l’équation $(2 + i)\,z = 1 + 3i$. Le coefficient $2 + i$ est différent de $0$, donc nous divisons les deux côtés par $2 + i$ :
$$
z = \frac{1 + 3i}{2 + i} = \frac{(1 + 3i)(2 - i)}{(2 + i)(2 - i)} = \frac{2 - i + 6i - 3i^2}{4 + 1} = \frac{5 + 5i}{5} = 1 + i .
$$
Ainsi, les équations linéaires sont résolues par les mêmes règles que dans $\mathbb{R}$, en utilisant le conjugué pour calculer le quotient.
:::

## Le plan complexe et le module

:::definizione{#piano-di-gauss titolo="Le plan complexe"}
Un nombre complexe $z = a + bi$ est déterminé par la paire de nombres réels $(a, b)$. Il peut donc être représenté par le point $P(a, b)$ dans un plan cartésien dans lequel l’axe $x$ est appelé **axe réel** et l’axe $y$ est appelé **axe imaginaire**. Ce plan s’appelle le **plan complexe**. Le nombre $z$ peut également être représenté par le vecteur de l’origine $O$ au point $P$.

Les nombres réels sont sur l’axe réel et les nombres purement imaginaires sur l’axe imaginaire. Le conjugué $\bar z = a - bi$ correspond au point $(a, -b)$, la réflexion de $P$ sur l’axe réel. Le $-z$ négatif correspond au point $(-a, -b)$, la réflexion de $P$ par l’origine.

::grafico{vettori="0,0,3,2,3 + 2i;0,0,3,-2,3 − 2i;0,0,-3,-2,−3 − 2i" punti="3,2,pieno;3,-2,pieno;-3,-2,pieno" segmenti="3,2,3,0;3,2,0,2" xmin=-4 xmax=5 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" titolo="Dans le plan complexe, $z = 3 + 2i$ est le point $(3, 2)$. Son conjugué $\bar z = 3 - 2i$ est sa réflexion sur l’axe réel, et son négatif $-z = -3 - 2i$ est sa réflexion sur l’origine"}

:::

:::teorema{#somma-vettori titolo="Addition et règle du parallélogramme"}
Dans la somme $z + w$, les parties réelles sont ajoutées ensemble et les parties imaginaires sont ajoutées ensemble. Ce sont les composantes des deux vecteurs. Par conséquent, le vecteur représentant $z + w$ est la somme des vecteurs représentant $z$ et $w$ et est construit à l’aide de la **règle du parallélogramme** : c’est la diagonale du parallélogramme avec ces deux vecteurs comme côtés. Par exemple, si $z = 1 + 2i$ et $w = 3 + i$, alors $z + w = 4 + 3i$, et les points $O$, $(1, 2)$, $(4, 3)$ et $(3, 1)$ sont les sommets d’un parallélogramme. De même, $z - w$ est le vecteur du point $w$ au point $z$.

::grafico{vettori="0,0,1,2,z;0,0,3,1,w;0,0,4,3,z + w" segmenti="1,2,4,3;3,1,4,3" punti="4,3,pieno" xmin=-1 xmax=5 ymin=-1 ymax=4 uguale=1 nomi="Re,Im" titolo="La somme de $z = 1 + 2i$ et $w = 3 + i$ est la diagonale $z + w = 4 + 3i$ du parallélogramme dont les côtés sont les vecteurs $z$ et $w$"}

:::

:::definizione{#modulo titolo="Module d’un nombre complexe"}
Le **module** de $z = a + bi$ est la distance entre le point $(a, b)$ et l’origine, c’est-à-dire la longueur du vecteur représentant $z$. Par le théorème pythagore,
$$
|z| = \sqrt{a^2 + b^2} .
$$
Le module est un nombre réel non négatif, et il est $0$ seulement lorsque $z = 0$. Par exemple, $|3 - 4i| = \sqrt{9 + 16} = 5$ et $|-2i| = 2$. Pour un nombre réel $a$, le module est $\sqrt{a^2}$, qui est la valeur absolue $|a|$. C’est pourquoi le même symbole est utilisé. De l’identité $z \bar z = a^2 + b^2$ il s’ensuit que
$$
z \cdot \bar z = |z|^2 ,
$$
et donc la réciproque d’un nombre non nul peut être écrite comme $\dfrac{1}{z} = \dfrac{\bar z}{|z|^2}$.
:::

::::teorema{#proprieta-modulo titolo="Module d’un produit ou d’un quotient"}
Pour toutes les identités $z$ et $w$ de $\mathbb{C}$, les identités suivantes sont conservées :
$$
|\bar z| = |z| ,
\qquad
|z \cdot w| = |z| \cdot |w| ,
\qquad
\left| \frac{z}{w} \right| = \frac{|z|}{|w|} \quad \text{si } w \neq 0 .
$$
Ces identités nous permettent de calculer le module d’un produit ou d’un quotient sans effectuer la multiplication ou la division. Par exemple,
$$
\left| \frac{3 + 4i}{1 - i} \right| = \frac{5}{\sqrt{2}} = \frac{5\sqrt{2}}{2} .
$$
La seconde identité donne également le **Biens à produit nul** en $\mathbb{C}$ : si $z w = 0$, alors $|z| \cdot |w| = 0$. Ainsi, au moins un des deux modules est $0$, et donc au moins un des deux nombres est $0$.

:::dimostrazione
La première identité tient parce que $\bar z = a - bi$ a module $\sqrt{a^2 + (-b)^2} = \sqrt{a^2 + b^2}$. Pour la deuxième, calculez le carré du module en utilisant la formule $|u|^2 = u \bar u$ et la propriété du conjugué d’un produit :
$$
|z w|^2 = (z w) \cdot \overline{z w} = z w \bar z \bar w = (z \bar z)(w \bar w) = |z|^2 |w|^2 .
$$
Les deux modules sont des nombres non négatifs avec le même carré, donc ils sont égaux. Pour la troisième identité, définissez $q = \dfrac{z}{w}$. Puis $z = q w$ et, par la seconde identité, $|z| = |q| \cdot |w|$. La division par $|w| \neq 0$ donne $|q| = \dfrac{|z|}{|w|}$.
:::
::::

:::esempio{titolo="Distance entre deux nombres et cercles"}
Les parties réelles et imaginaires de $z - w$ sont les différences entre les coordonnées correspondantes des deux points, donc $|z - w|$ est la **distance** entre les points représentant $z$ et $w$. Par exemple, la distance entre $1 + i$ et $4 + 5i$ est $|3 + 4i| = 5$.

Par conséquent, l’ensemble des nombres $z$ de telle sorte que $|z - z_0| = r$, avec $r > 0$, est le cercle avec le centre $z_0$ et le rayon $r$. Pour $|z - (1 + i)| = 2$, avec $z = x + yi$, nous avons $z - (1 + i) = (x - 1) + (y - 1)\,i$, et l’équation devient
$$
\sqrt{(x - 1)^2 + (y - 1)^2} = 2
\iff
(x - 1)^2 + (y - 1)^2 = 4 ,
$$
où nous avons carrément les deux côtés parce qu’ils sont non négatifs. C’est le cercle avec le centre $(1, 1)$ et le rayon $2$. L’inégalité $|z - (1 + i)| < 2$ décrit les points à l’intérieur du cercle.

::grafico{curve="1+2*cos(t),1+2*sin(t),0,6.29" punti="1,1,pieno,1 + i;3,1,pieno;1,3,pieno" vettori="1,1,3,1,r = 2" xmin=-2 xmax=4 ymin=-2 ymax=4 uguale=1 nomi="Re,Im" legenda="|z - (1 + i)| = 2" titolo="Les nombres $z$ avec $|z - (1 + i)| = 2$ forment le cercle avec le centre $1 + i$ et le rayon $2$. Par exemple, $3 + i$ et $1 + 3i$ sont sur lui"}

:::

## Argument et forme trigonométrique

:::definizione{#argomento titolo="Argument d’un nombre complexe"}
Soit $z = a + bi$ différent de $0$ et représenté par le point $P(a, b)$. Une **argumentation** de $z$ est tout angle $\theta$ par lequel l’axe réel positif peut être tourné dans le sens antihoraire pour coïncider avec le rayon $OP$. Les arguments de $z$ sont infinis en nombre et diffèrent par des multiples entiers de $2\pi$. Celui de l’intervalle $[0, 2\pi)$ est indiqué par $\arg z$. Certains livres utilisent l’intervalle $(-\pi, \pi]$ à la place. Les deux conventions donnent le même nombre complexe.

Le nombre $0$ a module $0$ et n’a aucun argument parce que le point $O$ ne détermine pas un rayon. Pour les nombres sur les axes, l’argument peut être lu à partir de la position du point. Par exemple, $\arg 5 = 0$, $\arg (2i) = \dfrac{\pi}{2}$, $\arg (-3) = \pi$, $\arg (-i) = \dfrac{3\pi}{2}$.
:::

:::teorema{#calcolo-argomento titolo="Calcul de l’argument"}
Soit $z = a + bi \neq 0$ et $\rho = |z|$. Le point $P(a, b)$ se trouve sur le cercle avec le centre $O$ et le rayon $\rho$, donc par les définitions de sinus et de cosinus, ses coordonnées sont $a = \rho\cos\theta$ et $b = \rho\sin\theta$. L’argument $\theta$ est donc l’angle satisfaisant aux deux équations
$$
\begin{cases}
\cos\theta = \dfrac{a}{\rho} \\[10pt]
\sin\theta = \dfrac{b}{\rho}
\end{cases}
$$
Les signes de $\cos\theta$ et $\sin\theta$ déterminent le quadrant. Pour $z = -1 + \sqrt{3}\,i$, le module est $\rho = \sqrt{1 + 3} = 2$, donc $\cos\theta = -\dfrac{1}{2}$ et $\sin\theta = \dfrac{\sqrt{3}}{2}$. Le cosinus est négative et la sinus est positive. Par conséquent, $\theta$ se trouve dans le deuxième quadrant, et l’angle avec l’angle de référence $\dfrac{\pi}{3}$ est $\theta = \pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29;0.6*cos(t),0.6*sin(t),0,2.094" vettori="0,0,-1,1.732,z" punti="-1,1.732,pieno" segmenti="-1,1.732,-1,0;-1,1.732,0,1.732" etichette="0.35,0.75,θ;-1.75,0.85,ρ = 2" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" legenda="|z| = 2;\theta = \frac{2\pi}{3}" titolo="Le nombre $z = -1 + \sqrt{3}\,i$ a module $2$ et argument $\dfrac{2\pi}{3}$. Ses projections sur les axes sont $a = 2\cos\dfrac{2\pi}{3} = -1$ et $b = 2\sin\dfrac{2\pi}{3} = \sqrt{3}$"}

:::

:::attenzione
La condition $\tan\theta = \dfrac{b}{a}$ seule ne détermine pas l’argument parce que la tangente a la période $\pi$ et prend donc la même valeur à deux angles dont les rayons terminaux pointent dans des directions opposées. Pour $z = -1 - i$, nous avons $\dfrac{b}{a} = 1$, et $\arctan 1 = \dfrac{\pi}{4}$ est l’argument de $1 + i$, dans le premier quadrant. Le point $(-1, -1)$, cependant, est dans le troisième quadrant, et l’argument de $-1 - i$ est $\dfrac{\pi}{4} + \pi = \dfrac{5\pi}{4}$.
:::

:::definizione{#forma-trigonometrica titolo="Forme trigonométrique"}
En remplaçant $a = \rho\cos\theta$ et $b = \rho\sin\theta$ dans la forme algébrique, nous pouvons écrire chaque nombre $z \neq 0$ comme
$$
z = \rho\,(\cos\theta + i\sin\theta) ,
$$
où $\rho = |z| > 0$ et $\theta$ est un argument de $z$. Cette expression est appelée **forme trigonométrique** de $z$. Pour le nombre dans la figure, nous avons $-1 + \sqrt{3}\,i = 2\left( \cos\dfrac{2\pi}{3} + i\sin\dfrac{2\pi}{3} \right)$.

Pour revenir à la forme algébrique, évaluer le sinus et le cosinus. Par exemple,
$$
4\left( \cos\frac{7\pi}{6} + i\sin\frac{7\pi}{6} \right) = 4\left( -\frac{\sqrt{3}}{2} - \frac{1}{2}\,i \right) = -2\sqrt{3} - 2i .
$$
Deux nombres non nuls écrits sous forme trigonométrique sont égaux si et seulement s’ils ont le même module et leurs arguments diffèrent par un multiple entier de $2\pi$. Nous utiliserons cette condition pour trouver les racines $n$-th.
:::

:::esempio{titolo="Forme trigonométrique de certains nombres complexes"}
Pour chaque nombre, d’abord calculer le module, puis trouver l’argument à partir des équations pour le cosinus et le sinus.

- $1 + i$ a module $\sqrt{2}$ et satisfait $\cos\theta = \sin\theta = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, donc $1 + i = \sqrt{2}\left( \cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4} \right)$.
- $\sqrt{3} - i$ a un module $2$, avec $\cos\theta = \dfrac{\sqrt{3}}{2}$ et $\sin\theta = -\dfrac{1}{2}$. L’angle est dans le quatrième quadrant, donc $\theta = 2\pi - \dfrac{\pi}{6} = \dfrac{11\pi}{6}$.
- $-4$ a module $4$ et argument $\pi$, donc $-4 = 4\,(\cos\pi + i\sin\pi)$.
- $-3i$ a module $3$ et argument $\dfrac{3\pi}{2}$, donc $-3i = 3\left( \cos\dfrac{3\pi}{2} + i\sin\dfrac{3\pi}{2} \right)$.
:::

## Produits et quotients sous forme trigonométrique

:::richiamo{titolo="Formules d’addition des angles"}
Pour tous les vrais $\alpha$ et $\beta$, les identités suivantes sont retenues :
$$
\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta ,
\qquad
\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta .
$$
:::

::::teorema{#prodotto-trigonometrico titolo="Produit sous forme trigonométrique"}
Soit $z_1 = \rho_1(\cos\theta_1 + i\sin\theta_1)$ et $z_2 = \rho_2(\cos\theta_2 + i\sin\theta_2)$. Alors
$$
z_1 z_2 = \rho_1 \rho_2 \big( \cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2) \big) .
$$
En mots, le module du produit est le **produit des modules**, et un argument du produit est la **somme des arguments**. Multiplier ainsi par $z_2$ les échelles du vecteur $z_1$ par le facteur $\rho_2$ et le faire tourner à travers l’angle $\theta_2$. Par exemple, avec $z_1 = 2\left( \cos\dfrac{\pi}{6} + i\sin\dfrac{\pi}{6} \right) = \sqrt{3} + i$ et $z_2 = \sqrt{2}\left( \cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4} \right) = 1 + i$, le produit a module $2\sqrt{2}$ et argument $\dfrac{\pi}{6} + \dfrac{\pi}{4} = \dfrac{5\pi}{12}$. En forme algébrique, le même produit est $(\sqrt{3} + i)(1 + i) = (\sqrt{3} - 1) + (\sqrt{3} + 1)\,i$.

::grafico{vettori="0,0,1.732,1,z₁;0,0,1,1,z₂;0,0,0.732,2.732,z₁z₂" curve="0.7*cos(t),0.7*sin(t),0,1.309" xmin=-1 xmax=3 ymin=-1 ymax=3 uguale=1 nomi="Re,Im" legenda="\theta_1 + \theta_2 = \frac{5\pi}{12}" titolo="Le produit de $z_1 = \sqrt{3} + i$, avec l’argument $\dfrac{\pi}{6}$, et $z_2 = 1 + i$, avec l’argument $\dfrac{\pi}{4}$, a l’argument $\dfrac{5\pi}{12}$ et module $2 \cdot \sqrt{2}$"}

:::dimostrazione
L’idée est d’étendre le produit sous forme algébrique et de reconnaître les formules d’ajout d’angle. Multiplier les modules et les deux binomiaux :
$$
\begin{aligned}
z_1 z_2 &= \rho_1 \rho_2 (\cos\theta_1 + i\sin\theta_1)(\cos\theta_2 + i\sin\theta_2) \\[6pt]
&= \rho_1 \rho_2 \big( \cos\theta_1\cos\theta_2 + i\cos\theta_1\sin\theta_2 + i\sin\theta_1\cos\theta_2 + i^2\sin\theta_1\sin\theta_2 \big) \\[6pt]
&= \rho_1 \rho_2 \big( (\cos\theta_1\cos\theta_2 - \sin\theta_1\sin\theta_2) + i\,(\sin\theta_1\cos\theta_2 + \cos\theta_1\sin\theta_2) \big) .
\end{aligned}
$$
Dans la dernière étape, nous avons remplacé $i^2 = -1$ et collecté les termes contenant $i$. Par les formules d’ajout d’angle, la première expression est $\cos(\theta_1 + \theta_2)$ et la seconde est $\sin(\theta_1 + \theta_2)$, ce qui prouve le résultat.
:::
::::

:::esempio{titolo="La multiplication par i est une rotation"}
Le nombre $i$ a module $1$ et argument $\dfrac{\pi}{2}$. Par la règle du produit, multiplier un nombre par $i$ laisse son module inchangé et ajoute $\dfrac{\pi}{2}$ à son argument. En d’autres termes, il tourne le vecteur dans le sens antihoraire à travers un angle droit. Par exemple, $i\,(3 + 2i) = 3i + 2i^2 = -2 + 3i$. En effet, le point $(3, 2)$ tourne à travers $\dfrac{\pi}{2}$ sur l’origine jusqu’au point $(-2, 3)$. Nous utilisons ce fait dans les problèmes de géométrie, par exemple, pour construire un carré à partir d’un de ses côtés.
:::

::::teorema{#quoziente-trigonometrico titolo="Quotient sous forme trigonométrique"}
Soit $z_1 = \rho_1(\cos\theta_1 + i\sin\theta_1)$ et $z_2 = \rho_2(\cos\theta_2 + i\sin\theta_2)$, avec $z_2 \neq 0$. Alors
$$
\frac{z_1}{z_2} = \frac{\rho_1}{\rho_2} \big( \cos(\theta_1 - \theta_2) + i\sin(\theta_1 - \theta_2) \big) .
$$
Ainsi, le module du quotient est le quotient des modules, et un argument du quotient est la différence des arguments. Avec $z_1 = 6\left( \cos\dfrac{5\pi}{6} + i\sin\dfrac{5\pi}{6} \right)$ et $z_2 = 2\left( \cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3} \right)$ nous obtenons
$$
\frac{z_1}{z_2} = 3\left( \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} \right) = 3i .
$$
Si la différence des arguments est négative, ajoutez $2\pi$ pour obtenir l’argument dans $[0, 2\pi)$. Avec $z_1 = 1 = 1\,(\cos 0 + i\sin 0)$ et $z_2 = \rho\,(\cos\theta + i\sin\theta)$, nous obtenons la $\dfrac{1}{z_2}$ réciproque qui a module $\dfrac{1}{\rho}$ et argument $-\theta$.

:::dimostrazione
L’idée est de vérifier que le nombre de multiplication proposé par $z_2$ donne $z_1$. Laisse-moi.
$$
q = \frac{\rho_1}{\rho_2} \big( \cos(\theta_1 - \theta_2) + i\sin(\theta_1 - \theta_2) \big) .
$$
Par la règle du produit, $q \cdot z_2$ a module $\dfrac{\rho_1}{\rho_2} \cdot \rho_2 = \rho_1$ et argument $(\theta_1 - \theta_2) + \theta_2 = \theta_1$, donc $q \cdot z_2 = z_1$. Comme $z_2 \neq 0$, l’équation $w \cdot z_2 = z_1$ a la solution unique $w = \dfrac{z_1}{z_2}$, obtenue en divisant par $z_2$. Par conséquent, $q = \dfrac{z_1}{z_2}$.
:::
::::

## Formule de Moivre

::::teorema{#de-moivre titolo="Formule de Moivre"}
Soit $z = \rho(\cos\theta + i\sin\theta)$, et soit $n$ un nombre naturel avec $n \geq 1$. Alors
$$
z^n = \rho^n \big( \cos(n\theta) + i\sin(n\theta) \big) .
$$
Ainsi, élever un nombre complexe à une puissance élève son module à la même puissance et multiplie son argument par $n$. La formule nous permet de calculer les hautes puissances sans étendre le binôme. Par exemple, $1 + i = \sqrt{2}\left( \cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4} \right)$, donc
$$
(1 + i)^8 = \left( \sqrt{2} \right)^8 \big( \cos(2\pi) + i\sin(2\pi) \big) = 16 .
$$
Pour $z \neq 0$, la formule contient également des exposants entiers négatifs, avec $z^{-n} = \dfrac{1}{z^n}$.

:::dimostrazione
L’idée est d’appliquer la règle du produit à plusieurs reprises. Avec $z_1 = z_2 = z$, la règle donne
$$
z^2 = \rho \cdot \rho \,\big( \cos(\theta + \theta) + i\sin(\theta + \theta) \big) = \rho^2 \big( \cos(2\theta) + i\sin(2\theta) \big) .
$$
Supposons maintenant que la formule soit valable pour un exposant $n$. Comme $z^{n + 1} = z^n \cdot z$, la règle produit donne $z^{n + 1}$ un module de $\rho^n \cdot \rho = \rho^{n + 1}$ et un argument de $n\theta + \theta = (n + 1)\,\theta$. Ainsi, la formule est aussi valable pour l’exposant $n + 1$. À partir de $n = 1$, pour lequel la formule est juste la forme trigonométrique de $z$, nous obtenons la formule pour $n = 2$, puis pour $n = 3$, et ainsi de suite pour chaque $n$. Ce raisonnement est appelé principe d’induction et est étudié dans le chapitre sur les séquences et les progressions.

Pour les exposants négatifs, appliquer la règle du quotient à $\dfrac{1}{z^n}$, avec $1 = 1\,(\cos 0 + i\sin 0)$. Cela donne le module $\dfrac{1}{\rho^n} = \rho^{-n}$ et l’argument $0 - n\theta = -n\theta$.
:::
::::

:::esempio{titolo="Une puissance dont l’argument n’est pas un angle particulier"}
Nous calculons $\left( 1 - \sqrt{3}\,i \right)^6$. Le nombre a module $\sqrt{1 + 3} = 2$, et le cosinus et le sinus de son argument sont $\dfrac{1}{2}$ et $-\dfrac{\sqrt{3}}{2}$. Il se trouve donc dans le quatrième quadrant et a l’argument $\dfrac{5\pi}{3}$. Par la formule de De Moivre,
$$
\left( 1 - \sqrt{3}\,i \right)^6 = 2^6 \left( \cos\frac{30\pi}{3} + i\sin\frac{30\pi}{3} \right) = 64\,(\cos 10\pi + i\sin 10\pi) = 64 ,
$$
parce que $10\pi$ est un multiple de $2\pi$, donc $\cos 10\pi = 1$ et $\sin 10\pi = 0$. L’élargissement de la sixième puissance du binomial nécessiterait sept termes pour le même calcul.
:::

:::esempio{titolo="Dériver les formules à double angle de la formule de De Moivre"}
Pour $\rho = 1$ et $n = 2$, la formule de De Moivre donne $(\cos\theta + i\sin\theta)^2 = \cos(2\theta) + i\sin(2\theta)$. Le côté gauche s’étend comme le carré d’un binôme :
$$
(\cos\theta + i\sin\theta)^2 = \cos^2\theta - \sin^2\theta + 2i\sin\theta\cos\theta .
$$
Puisque les deux nombres complexes sont égaux, leurs parties réelles sont égales et leurs parties imaginaires sont égales. Par conséquent,
$$
\cos(2\theta) = \cos^2\theta - \sin^2\theta ,
\qquad
\sin(2\theta) = 2\sin\theta\cos\theta ,
$$
qui sont les formules à double angle du chapitre sur les identités trigonométriques. La prise de $n = 3$ donne les formules triple-angle de la même manière.
:::

## Racines n-ièmes d’un nombre complexe

:::definizione{#radice-n-esima titolo="Racine n-ième complexe"}
Soit $n$ un nombre naturel avec $n \geq 2$, et soit $z$ un nombre complexe. Un **$n$-ème racine** de $z$ est un nombre complexe $w$ tel que
$$
w^n = z .
$$
Parmi les nombres réels, $4$ a deux racines carrées, $2$ et $-2$, alors que $-4$ n’en a pas. Dans $\mathbb{C}$, même $-4$ a deux racines carrées, $2i$ et $-2i$, parce que $(2i)^2 = 4i^2 = -4$ et $(-2i)^2 = -4$. Pour distinguer les racines complexes de la racine principale $\sqrt[n]{\ }$ d’un nombre réel positif, nous écrivons l’équation $w^n = z$ à la place du signe radical.
:::

::::teorema{#radici-n-esime titolo="Racines n-ièmes sous forme trigonométrique"}
Soit $z = \rho(\cos\theta + i\sin\theta)$ différent de $0$, et laissez $n \geq 2$. $z$ a exactement $n$ $n$-th racines distinctes, données par
$$
w_k = \sqrt[n]{\rho}\left( \cos\frac{\theta + 2k\pi}{n} + i\sin\frac{\theta + 2k\pi}{n} \right) ,
\qquad
k = 0, 1, \dots, n - 1 ,
$$
où $\sqrt[n]{\rho}$ est la racine principale du nombre réel positif $\rho$. Toutes les racines ont le même module, et leurs arguments sont obtenus à partir du premier, $\dfrac{\theta}{n}$, en ajoutant $\dfrac{2\pi}{n}$ à chaque étape. Par exemple, les racines cubes de $8 = 8\,(\cos 0 + i\sin 0)$ ont le module $\sqrt[3]{8} = 2$ et les arguments $0$, $\dfrac{2\pi}{3}$ et $\dfrac{4\pi}{3}$ :
$$
w_0 = 2 ,
\qquad
w_1 = -1 + \sqrt{3}\,i ,
\qquad
w_2 = -1 - \sqrt{3}\,i .
$$

::grafico{curve="2*cos(t),2*sin(t),0,6.29" linee="2,0 -1,1.732 -1,-1.732 2,0" punti="2,0,pieno,w₀;-1,1.732,pieno,w₁;-1,-1.732,pieno,w₂" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" legenda="|w| = 2" titolo="Les racines cubes de $8$ se trouvent sur le cercle de rayon $\sqrt[3]{8} = 2$ et sont les sommets d’un triangle équilatéral, avec les arguments $0$, $\dfrac{2\pi}{3}$ et $\dfrac{4\pi}{3}$"}

:::dimostrazione
L’idée est d’écrire $w$ sous forme trigonométrique et de comparer les moduli et les arguments. Soit $w = r(\cos\varphi + i\sin\varphi)$ avec $r > 0$. Par la formule de De Moivre, l’équation $w^n = z$ devient
$$
r^n \big( \cos(n\varphi) + i\sin(n\varphi) \big) = \rho\,(\cos\theta + i\sin\theta) .
$$
Deux nombres en forme trigonométrique sont égaux si et seulement s’ils ont le même module et leurs arguments diffèrent par un multiple entier de $2\pi$. Ainsi, nous devons avoir $r^n = \rho$ et $n\varphi = \theta + 2k\pi$ pour certains entiers $k$. Puisque $r$ est un nombre réel positif, la première condition donne $r = \sqrt[n]{\rho}$, et la seconde donne $\varphi = \dfrac{\theta + 2k\pi}{n}$.

Il reste à compter les racines distinctes. Pour $k = 0, 1, \dots, n - 1$, les angles $\dfrac{\theta + 2k\pi}{n}$ sont situés dans l’intervalle $\left[ \dfrac{\theta}{n}, \dfrac{\theta}{n} + 2\pi \right)$, qui a une longueur $2\pi$ et sont différents les uns des autres. Ils donnent donc des points différents à $n$. La valeur $k = n$ donne l’angle $\dfrac{\theta}{n} + 2\pi$, donnant à nouveau $w_0$. En général, $k$ et $k + n$ donnent la même racine. Il y a donc exactement des racines distinctes de $n$.
:::
::::

:::osservazione{#poligono-regolare titolo="Les racines sont les sommets d’un polygone régulier"}
Les racines $n$ distinctes de $n$-ème de $z \neq 0$ se trouvent sur le cercle avec le centre $O$ et le rayon $\sqrt[n]{\rho}$, et deux racines consécutives forment un angle de $\dfrac{2\pi}{n}$ à l’origine. Ainsi, pour $n \geq 3$, les racines sont les sommets d’un **polygone régulier** avec les côtés $n$ inscrits dans ce cercle. Par exemple, les quatrièmes racines de $-16 = 16\,(\cos\pi + i\sin\pi)$ ont module $\sqrt[4]{16} = 2$ et les arguments $\dfrac{\pi}{4}$, $\dfrac{3\pi}{4}$, $\dfrac{5\pi}{4}$ et $\dfrac{7\pi}{4}$ :
$$
\sqrt{2} + \sqrt{2}\,i ,
\qquad
-\sqrt{2} + \sqrt{2}\,i ,
\qquad
-\sqrt{2} - \sqrt{2}\,i ,
\qquad
\sqrt{2} - \sqrt{2}\,i ,
$$
et ce sont les sommets d’un carré avec la longueur du côté $2\sqrt{2}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" linee="1.414,1.414 -1.414,1.414 -1.414,-1.414 1.414,-1.414 1.414,1.414" punti="1.414,1.414,pieno,w₀;-1.414,1.414,pieno,w₁;-1.414,-1.414,pieno,w₂;1.414,-1.414,pieno,w₃" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" legenda="|w| = 2" titolo="Les quatrièmes racines de $-16$ ont module $2$ et arguments $\dfrac{\pi}{4} + \dfrac{k\pi}{2}$, ce sont donc les sommets d’un carré inscrit dans le cercle de rayon $2$"}

Les racines $n$-th de $1$ sont appelées **$n$-ème racines de l’unité**. Ils ont module $1$ et arguments $\dfrac{2k\pi}{n}$, et l’un d’eux est toujours le nombre $1$. Les sixièmes racines de l’unité, par exemple, sont les sommets d’un hexagone régulier inscrit dans le cercle du rayon $1$.
:::

:::esempio{titolo="Racines carrées sous forme algébrique"}
Les racines carrées peuvent également être calculées sous forme algébrique lorsque l’argument n’est pas un angle particulier. Nous recherchons les racines carrées de $3 + 4i$ dans la forme $w = x + yi$, avec $x$ et $y$ réel. Comme $w^2 = x^2 - y^2 + 2xy\,i$, l’égalité des deux nombres complexes exige
$$
\begin{cases}
x^2 - y^2 = 3 \\[4pt]
2xy = 4
\end{cases}
$$
La deuxième équation donne $y = \dfrac{2}{x}$, avec $x \neq 0$. La substitution dans la première donne $x^2 - \dfrac{4}{x^2} = 3$, c’est-à-dire $x^4 - 3x^2 - 4 = 0$. Cette équation biquadratique donne $x^2 = 4$ ou $x^2 = -1$. Nous rejetons la deuxième possibilité parce que $x$ est réel. Ainsi, $x = 2$ et $y = 1$, ou $x = -2$ et $y = -1$, et les racines carrées de $3 + 4i$ sont $2 + i$ et $-2 - i$.
:::

## Forme exponentielle et formule d’Euler

:::teorema{#formula-eulero titolo="Formule d’Euler"}
Pour chaque nombre réel $\theta$, nous définissons
$$
e^{i\theta} = \cos\theta + i\sin\theta .
$$
Cette identité s’appelle **Formule d’Euler**. Le nombre $e^{i\theta}$ a module $\sqrt{\cos^2\theta + \sin^2\theta} = 1$ et argument $\theta$. Ainsi, comme $\theta$ varie, le point qui le représente trace le cercle avec le centre $O$ et le rayon $1$. Par exemple,
$$
e^{i\frac{\pi}{2}} = \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} = i ,
\qquad
e^{i\pi} = \cos\pi + i\sin\pi = -1 .
$$
La seconde identité peut également être écrite sous la forme de $e^{i\pi} + 1 = 0$ et contient les nombres $e$, $i$, $\pi$, $1$ et $0$. Une preuve de la formule utilise les expansions de séries des fonctions exponentielles, sinus et cosinus, qui sont étudiées au collège. Au lycée, la formule est prise comme la définition de l’exponentielle d’exposant imaginaire.

::grafico{curve="cos(t),sin(t),0,6.29;0.3*cos(t),0.3*sin(t),0,0.785" vettori="0,0,0.707,0.707,P" punti="0.707,0.707,pieno" segmenti="0.707,0.707,0.707,0;0.707,0.707,0,0.707" etichette="0.75,-0.15,cos θ;-0.45,0.72,sin θ;0.38,0.12,θ" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 nomi="Re,Im" legenda="|e^{i\theta}| = 1" titolo="Le nombre $e^{i\theta} = \cos\theta + i\sin\theta$ est le point sur le cercle de rayon $1$ avec l’argument $\theta$. Dans la figure, $\theta = \dfrac{\pi}{4}$"}

:::

:::definizione{#forma-esponenziale titolo="Forme exponentielle"}
La formule d’Euler permet d’écrire plus brièvement la forme trigonométrique $z = \rho(\cos\theta + i\sin\theta)$ comme
$$
z = \rho\,e^{i\theta} ,
$$
qui est appelé la **forme exponentielle** de $z$. Par exemple, $1 + i = \sqrt{2}\,e^{i\frac{\pi}{4}}$, $-4 = 4\,e^{i\pi}$ et $-1 + \sqrt{3}\,i = 2\,e^{i\frac{2\pi}{3}}$.

Dans cette notation, les règles de produit et de quotient et la formule de De Moivre suivent les règles habituelles des exposants :
$$
\rho_1 e^{i\theta_1} \cdot \rho_2 e^{i\theta_2} = \rho_1 \rho_2\, e^{i(\theta_1 + \theta_2)} ,
\qquad
\frac{\rho_1 e^{i\theta_1}}{\rho_2 e^{i\theta_2}} = \frac{\rho_1}{\rho_2}\, e^{i(\theta_1 - \theta_2)} ,
\qquad
\left( \rho\,e^{i\theta} \right)^n = \rho^n e^{in\theta} .
$$
Par exemple, $\left( 2\,e^{i\frac{\pi}{6}} \right)^3 = 8\,e^{i\frac{\pi}{2}} = 8i$. Le conjugué de $\rho\,e^{i\theta}$ est $\rho\,e^{-i\theta}$, car la réflexion à travers l’axe réel préserve le module et modifie le signe de l’argument.
:::

:::esempio{titolo="Calculs sous forme exponentielle"}
Soit $z = 4\,e^{i\frac{5\pi}{6}}$ et $w = 2\,e^{i\frac{\pi}{3}}$. Leur produit et leur quotient sont
$$
z w = 8\,e^{i\left( \frac{5\pi}{6} + \frac{\pi}{3} \right)} = 8\,e^{i\frac{7\pi}{6}} ,
\qquad
\frac{z}{w} = 2\,e^{i\left( \frac{5\pi}{6} - \frac{\pi}{3} \right)} = 2\,e^{i\frac{\pi}{2}} = 2i .
$$
Pour revenir à la forme algébrique, évaluer le cosinus et le sinus de l’argument. Comme $\cos\dfrac{7\pi}{6} = -\dfrac{\sqrt{3}}{2}$ et $\sin\dfrac{7\pi}{6} = -\dfrac{1}{2}$, nous avons $z w = -4\sqrt{3} - 4i$.
:::

## Équations dans ℂ<span id="équations-sur-les-nombres-complexes"></span>

::::teorema{#equazioni-secondo-grado titolo="Équations du second degré à discriminant négatif"}
Soit $a z^2 + b z + c = 0$ une équation avec des coefficients réels, $a \neq 0$, et un $\Delta = b^2 - 4ac < 0$ discriminant. Ensuite, l’équation a deux solutions dans $\mathbb{C}$ :
$$
z_{1,2} = \frac{-b \pm i\sqrt{-\Delta}}{2a} ,
$$
qui sont **complexes conjugués**. Le nombre $-\Delta$ est positif, donc $\sqrt{-\Delta}$ est sa racine carrée principale. Par exemple, $z^2 - 4z + 13 = 0$ a $\Delta = 16 - 52 = -36$, donc
$$
z_{1,2} = \frac{4 \pm 6i}{2} = 2 \pm 3i .
$$
Les relations entre les coefficients et les solutions sont également présentes dans ce cas : $z_1 + z_2 = 4 = -\dfrac{b}{a}$ et $z_1 z_2 = 4 + 9 = 13 = \dfrac{c}{a}$.

::grafico{punti="2,3,pieno,z₁ = 2 + 3i;2,-3,pieno,z₂ = 2 − 3i" segmenti="2,3,2,-3" xmin=-2 xmax=5 ymin=-4 ymax=4 uguale=1 nomi="Re,Im" titolo="Les solutions de $z^2 - 4z + 13 = 0$ sont $2 + 3i$ et $2 - 3i$. Ce sont des réflexions les unes des autres à travers l’axe réel parce qu’elles sont conjuguées"}

:::dimostrazione
L’idée est de compléter le carré, comme dans la dérivation de la formule de résolution du second degré sur les nombres réels. Multiplier les deux côtés par $4a \neq 0$ et ajouter $b^2$ :
$$
4a^2 z^2 + 4ab z + b^2 = b^2 - 4ac
\iff
(2az + b)^2 = \Delta .
$$
Comme $\Delta < 0$, nous avons $\Delta = -(-\Delta) = i^2 \left( \sqrt{-\Delta} \right)^2 = \left( i\sqrt{-\Delta} \right)^2$. L’équation devient une différence de carrés égale à $0$, qui facteurs comme suit :
$$
\left( 2az + b - i\sqrt{-\Delta} \right)\left( 2az + b + i\sqrt{-\Delta} \right) = 0 .
$$
Par la propriété zéro produit, qui détient également dans $\mathbb{C}$, l’un des deux facteurs est zéro, donc $2az + b = \pm i\sqrt{-\Delta}$. La division par $2a$ donne les deux solutions dans la proposition.
:::
::::

:::teorema{#teorema-fondamentale-algebra titolo="Théorème fondamental de l’algèbre"}
Chaque équation polynôme de degré $n \geq 1$ avec des coefficients complexes,
$$
a_n z^n + a_{n-1} z^{n-1} + \dots + a_1 z + a_0 = 0 ,
\qquad
a_n \neq 0 ,
$$
possède au moins une solution dans $\mathbb{C}$. Par conséquent, les facteurs polynômes dans un produit de facteurs linéaires $n$, et l’équation a exactement des solutions $n$ quand chacun est compté autant de fois que son facteur se produit. La preuve est étudiée à l’université.

Le théorème garantit qu’aucun nouveau nombre au-delà de $\mathbb{C}$ n’est nécessaire pour résoudre les équations polynômes. Par exemple, l’équation $z^3 - 1 = 0$ a un degré $3$ et a en effet trois solutions. Le facteur $z^3 - 1 = (z - 1)\left( z^2 + z + 1 \right)$ donne $z = 1$ et, à partir du facteur quadratique avec $\Delta = -3$, les solutions $-\dfrac{1}{2} \pm \dfrac{\sqrt{3}}{2}\,i$. Ce sont les racines cubes de l’unité.
:::

:::osservazione{#radici-coniugate titolo="Polynômes avec coefficients réels"}
Si un $p(z)$ polynomial a des coefficients *réel* et $z_0$ est une racine, alors $\bar z_0$ est aussi une racine. En effet, le conjugué d’une somme est la somme des conjugués, et le conjugué d’un produit est le produit des conjugués. Ainsi $\overline{p(z_0)} = p(\bar z_0)$, parce que chaque coefficient réel est égal à son propre conjugué. Comme $p(z_0) = 0$, il s’ensuit que $p(\bar z_0) = \bar 0 = 0$ aussi. Les racines non-réelles d’un polynôme avec des coefficients réels se produisent donc dans des paires conjuguées.

Par exemple, le polynomial $p(z) = z^3 - 3z^2 + 4z - 2$ s’annule à $z = 1$ parce que $1 - 3 + 4 - 2 = 0$. La division synthétique donne $p(z) = (z - 1)\left( z^2 - 2z + 2 \right)$, et le facteur quadratique a $\Delta = 4 - 8 = -4$ et les racines $1 \pm i$, qui sont conjuguées.
:::
