---
titolo: "Nombres complexes"
sommario: "Les nombres complexes sous forme algébrique, trigonométrique et exponentielle. Calcul des puissances et des racines, puis résolution d’équations dans ℂ."
---

## Définition et forme algébrique

:::definizione{#numero-complesso titolo="Nombre complexe"}
Un **nombre complexe** est une paire de nombres réels commandée $(a, b)$, avec somme et produit définis par
$$
\begin{gathered}
(a, b) + (c, d) = (a + c,\; b + d), \\[4pt]
(a, b) \cdot (c, d) = (ac - bd,\; ad + bc).
\end{gathered}
$$
L’ensemble de nombres complexes est indiqué par $\mathbb{C}$. La définition du produit $i = (0, 1)$ donne $i^2 = (0,1) \cdot (0,1) = (-1, 0)$ et l’identification de $(a, 0)$ avec le nombre réel $a$ on obtient la notation
$$
z = (a, b) = a + i b, \qquad i^2 = -1 ,
$$
appelé la **forme algébrique**. Dans la forme algébrique on calcule comme avec les polynômes dans $i$, remplaçant $i^2$ par $-1$ *à chaque fois* il apparaît.
:::

:::definizione{#parte-reale-immaginaria titolo="Partie réelle et partie imaginaire"}
Pour $z = a + ib$ avec $a, b \in \mathbb{R}$ nous définissons
$$
\operatorname{Re}(z) = a, \qquad \operatorname{Im}(z) = b .
$$
La partie imaginaire est le nombre réel $b$, *pas* $ib$. Deux nombres complexes sont **égal** si et seulement s’ils ont la même partie réelle et la même partie imaginaire ; les équations résolues en posant $z = x + iy$ sont basées sur cette propriété, parce qu’une égalité en $\mathbb{C}$ est équivalente à un **système de deux égalités** en $\mathbb{R}$.
:::

:::osservazione
Dans $\mathbb{C}$, il n’y a *pas* de **commande** compatible avec les opérations : des expressions comme $z_1 < z_2$ n’ont aucune signification entre des nombres complexes non réels. Les inégalités dans $\mathbb{C}$ concernent toujours **quantités réelles**, comme le module ou la partie réelle.
:::

## Opérations

:::definizione{#operazioni titolo="Somme, produit, réciproque et quotient"}
Pour $z = a + ib$ et $w = c + id$ :
$$
\begin{gathered}
z + w = (a + c) + i(b + d), \\[4pt]
z \cdot w = (ac - bd) + i(ad + bc), \\[6pt]
\frac{1}{z} = \frac{a - ib}{a^2 + b^2} \quad (z \neq 0), \qquad
\frac{z}{w} = z \cdot \frac{1}{w} \quad (w \neq 0).
\end{gathered}
$$
Le produit est obtenu en élargissant $(a + ib)(c + id)$ avec la propriété distributive et en remplaçant $i^2 = -1$. Pour le quotient réciproque et le quotient, le numérateur et le dénominateur sont multipliés par $c - id$, appelé **conjugué** du dénominateur $c + id$, de sorte que le dénominateur devienne le nombre réel $(c + id)(c - id) = c^2 + d^2$. Avec ces opérations $\mathbb{C}$ est un **champ** : les mêmes règles algébriques que dans $\mathbb{R}$.
:::

:::esempio{titolo="Quotient sous forme algébrique"}
$$
\frac{2 + i}{1 - 3i}
= \frac{(2 + i)(1 + 3i)}{(1 - 3i)(1 + 3i)}
= \frac{2 + 6i + i + 3i^2}{1 + 9}
= \frac{-1 + 7i}{10}
= -\frac{1}{10} + \frac{7}{10}\, i
$$
Le numérateur et le dénominateur sont multipliés par $1 + 3i$, le conjugué du dénominateur ; le dénominateur devient $1^2 + 3^2 = 10$, qui est **réel**, donc le résultat se divise en partie réelle et partie imaginaire.
:::

## Conjugué d’un nombre complexe<span id="conjugaison"></span>

:::definizione{#coniugato titolo="Conjugaison et ses propriétés"}
Le **conjugué** de $z = a + ib$ est
$$
\bar{z} = a - ib .
$$
Pour chaque $z, w \in \mathbb{C}$, la tenue suivante :
$$
\begin{gathered}
\overline{z + w} = \bar{z} + \bar{w}, \qquad \overline{z \cdot w} = \bar{z} \cdot \bar{w}, \qquad \overline{\bar{z}} = z, \\[6pt]
z + \bar{z} = 2 \operatorname{Re}(z), \qquad z - \bar{z} = 2i \operatorname{Im}(z),
\end{gathered}
$$
et en outre $z = \bar{z}$ *si et seulement si* $z$ est **réel**. Le conjugué est utilisé pour faire des dénominateurs réels et pour extraire la partie réelle et la partie imaginaire, et il apparaît dans les équations avec $\bar{z}$, qui sont résolues en posant $z = x + iy$.
:::

:::definizione{#modulo titolo="Modulus et ses propriétés"}
Le **module** de $z = a + ib$ est le nombre réel
$$
|z| = \sqrt{a^2 + b^2} \geq 0 ,
$$
qui est zéro *seulement* pour $z = 0$. Pour chaque $z, w \in \mathbb{C}$, la tenue suivante :
$$
\begin{gathered}
z \cdot \bar{z} = |z|^2, \qquad |z \cdot w| = |z| \, |w|, \qquad \left| \frac{z}{w} \right| = \frac{|z|}{|w|} \ \ (w \neq 0), \\[6pt]
|z + w| \leq |z| + |w| \quad \text{(inégalités triangulaires)}.
\end{gathered}
$$
L’identité $z \bar{z} = |z|^2$ est vérifiée par calcul : $(a + ib)(a - ib) = a^2 + b^2$. De lui, suivez les **formule réciproque**, $\dfrac{1}{z} = \dfrac{\bar{z}}{|z|^2}$ et **multiplicabilité du module** : $|zw|^2 = zw \, \overline{zw} = z \bar{z} \, w \bar{w} = |z|^2 |w|^2$. La forme trigonométrique et les lieux géométriques dans le plan décrits par des équations telles que $|z - z_0| = r$ sont basés sur le module.
:::

## Le plan complexe

:::definizione{#piano-di-gauss titolo="Plan complexe"}
Le nombre $z = a + ib$ est représenté dans le plan cartésien par le point avec les coordonnées $(a, b)$ : l’axe horizontal contient les nombres réels, l’axe vertical les nombres purement imaginaires $ib$. Avec cette identification

- la somme $z + w$ est la somme des vecteurs qui joignant l’origine aux points $z$ et $w$ (**règle du parallélogramme**) ;
- le module $|z|$ est la **distance** du point $z$ de l’origine, et $|z - w|$ est la distance entre les points $z$ et $w$ ;
- le conjugué $\bar{z}$ est la **réflexion** de $z$ sur l’axe réel.

L’interprétation de $|z - w|$ comme distance translaté les équations et les inégalités avec le module en lieux géométriques : $|z - z_0| = r$ est le cercle avec centre $z_0$ et rayon $r$, $|z - z_0| \leq r$ est le disque correspondant, $|z - z_1| = |z - z_2|$ est le bisecteur perpendiculaire du segment avec les paramètres $z_1$ et $z_2$.

::grafico{xmin=-1 xmax=5 ymin=-1 ymax=4 uguale=1 nomi="Re,Im" vettori="0,0,3,1,z;0,0,1,2,w;0,0,4,3,z + w" segmenti="3,1,4,3;1,2,4,3" titolo="Règle du parallélogramme : avec $z = 3 + i$ et $w = 1 + 2i$, la somme $z + w = 4 + 3i$ est la diagonale du parallélogramme avec les côtés $z$ et $w$"}

::grafico{xmin=-1 xmax=4.5 ymin=-1 ymax=5 uguale=1 nomi="Re,Im" vettori="0,0,3,4,z" segmenti="3,0,3,4;0,4,3,4" titolo="Le module de $z = 3 + 4i$ est la distance du point $(3, 4)$ par rapport à l’origine : $|z| = \sqrt{3^2 + 4^2} = 5$"}

::grafico{xmin=-1 xmax=4.5 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" vettori="0,0,3,2,z;0,0,3,-2,z̄" segmenti="3,2,3,-2" titolo="Le conjugué $\bar{z} = 3 - 2i$ est le reflet de $z = 3 + 2i$ sur l’axe réel"}

:::

:::esempio
$|z - i| = 2$ est le cercle avec le centre $(0, 1)$ et le rayon $2$. En posant $z = x + iy$, l’équation devient $\sqrt{x^2 + (y - 1)^2} = 2$, c’est-à-dire $x^2 + (y - 1)^2 = 4$, qui est l’**équation cartésienne** du même cercle.

::grafico{curve="2*cos(t),1+2*sin(t),0,6.29" xmin=-3 xmax=3 ymin=-1.5 ymax=3.5 uguale=1 nomi="Re,Im" punti="0,1,pieno,i" segmenti="0,1,2,1" titolo="$|z - i| = 2$ : les points à la distance $2$ du point $i$ forment le cercle avec le centre $(0, 1)$ et le rayon $2$"}

:::

## Forme trigonométrique

:::definizione{#forma-trigonometrica titolo="Forme et argument trigonométriques"}
Chaque $z = a + ib \neq 0$ peut être écrit comme
$$
z = \rho \, (\cos\theta + i \sin\theta), \qquad \rho = |z| = \sqrt{a^2 + b^2},
$$
où $\theta$, appelé l’**argumentation** de $z$, est l’angle que le vecteur de $z$ se forme avec l’axe réel positif, déterminé par $\cos\theta = \dfrac{a}{\rho}$ et $\sin\theta = \dfrac{b}{\rho}$ jusqu’à plusieurs de $2\pi$. Le **principal argument** est la valeur $\theta \in (-\pi, \pi]$ ; pour $a \neq 0$, il est obtenu à partir de l’arctangente de $\dfrac{b}{a}$, corrigé selon le quadrant :
$$
\theta =
\begin{cases}
\arctan \dfrac{b}{a} & \text{si } a > 0 \\[10pt]
\arctan \dfrac{b}{a} + \pi & \text{si } a < 0,\ b \geq 0 \\[10pt]
\arctan \dfrac{b}{a} - \pi & \text{si } a < 0,\ b < 0 \\[10pt]
\dfrac{\pi}{2} & \text{si } a = 0,\ b > 0 \\[10pt]
-\dfrac{\pi}{2} & \text{si } a = 0,\ b < 0
\end{cases}
$$
La correction est nécessaire car l’arctangente ne retourne *que* des angles en $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, c’est-à-dire des points avec une partie réelle positive. La forme trigonométrique est adaptée au calcul des produits, des puissances et des racines.
:::

:::esempio{titolo="Forme trigonométrique d’un nombre dans le deuxième quadrant"}
$z = -1 + i$ : le module est $\rho = \sqrt{1 + 1} = \sqrt{2}$. Comme $a = -1 < 0$ et $b = 1 \geq 0$, l’argument principal est $\theta = \arctan(-1) + \pi = -\dfrac{\pi}{4} + \pi = \dfrac{3\pi}{4}$, donc
$$
z = \sqrt{2} \left( \cos \frac{3\pi}{4} + i \sin \frac{3\pi}{4} \right).
$$

::grafico{curve="0.35*cos(t),0.35*sin(t),0,2.356" xmin=-2 xmax=1.5 ymin=-0.8 ymax=1.8 uguale=1 nomi="Re,Im" vettori="0,0,-1,1,z" segmenti="-1,0,-1,1;0,1,-1,1" etichette="0.12,0.5,θ" titolo="$z = -1 + i$ a module $\sqrt{2}$ et principal argument $\theta = \dfrac{3\pi}{4}$"}

:::

:::teorema{#prodotto-quoziente-trigonometrico titolo="Produit et quotient sous forme trigonométrique"}
Si $z = \rho (\cos\theta + i \sin\theta)$ et $w = \sigma (\cos\varphi + i \sin\varphi)$ avec $\rho, \sigma > 0$, alors
$$
\begin{gathered}
z \cdot w = \rho \sigma \, \bigl( \cos(\theta + \varphi) + i \sin(\theta + \varphi) \bigr), \\[6pt]
\frac{z}{w} = \frac{\rho}{\sigma} \, \bigl( \cos(\theta - \varphi) + i \sin(\theta - \varphi) \bigr).
\end{gathered}
$$
Dans le produit, le moduli **sont multipliés** et les arguments **sont ajoutés** ; dans le quotient, les moduli sont divisés et les arguments sont soustraits. La formule du produit est obtenue en élargissant le produit des deux formes trigonométriques et en appliquant les formules d’addition pour le sinus et le cosinus ; la formule du quotient suit en appliquant la formule du produit aux $\dfrac{z}{w}$ et $w$. Multiplier par $w$ revient donc à effectuer une rotation d’angle $\varphi$ et une homothétie de rapport $\sigma$. C’est cette **interprétation géométrique** qui simplifie le calcul des puissances.

::grafico{xmin=-1 xmax=3 ymin=-0.8 ymax=3.5 uguale=1 nomi="Re,Im" vettori="0,0,2,1,z;0,0,1,1,w;0,0,1,3,zw" titolo="Avec $z = 2 + i$ et $w = 1 + i$, du module $\sqrt{2}$ et de l’argument $\dfrac{\pi}{4}$ : le produit $zw = 1 + 3i$ est $z$ tourné par $\dfrac{\pi}{4}$, avec le module $\sqrt{5} \cdot \sqrt{2} = \sqrt{10}$"}

:::

::::teorema{#de-moivre titolo="La formule de De Moivre"}
Pour chaque $\rho > 0$, $\theta \in \mathbb{R}$ et $n \in \mathbb{N}$, $n \geq 1$ :
$$
\bigl( \rho (\cos\theta + i \sin\theta) \bigr)^n = \rho^n \bigl( \cos(n\theta) + i \sin(n\theta) \bigr).
$$
Il réduit le calcul d’une puissance à **multiplication de l’argument** par $n$ : le calcul de $z^{10}$ ne nécessite que la forme trigonométrique de $z$, au lieu de neuf produits successifs. C’est l’outil pour les hautes puissances et le point de départ pour les racines $n$-th.

::grafico{xmin=-4.6 xmax=1.8 ymin=-0.8 ymax=2.8 uguale=1 nomi="Re,Im" vettori="0,0,1,1,z;0,0,0,2,z²;0,0,-2,2,z³;0,0,-4,0,z⁴" titolo="Puissances de $z = 1 + i$ : $z^2 = 2i$, $z^3 = -2 + 2i$, $z^4 = -4$ ; à chaque étape, le module est multiplié par $\sqrt{2}$ et l’argument augmente par $\dfrac{\pi}{4}$"}

:::dimostrazione
Nous passons par **récurrence** sur $n$. Pour $n = 1$, la formule indique que $z^1 = \rho(\cos\theta + i\sin\theta)$, qui est la forme trigonométrique de $z$, de sorte que le cas de base est vérifié. Supposons que la formule est vraie pour $n$ ; alors
$$
\begin{aligned}
z^{n+1} &= z^n \cdot z \\[6pt]
&= \rho^n \bigl( \cos(n\theta) + i \sin(n\theta) \bigr) \cdot \rho \, (\cos\theta + i \sin\theta) \\[6pt]
&= \rho^{n+1} \bigl( \cos(n\theta + \theta) + i \sin(n\theta + \theta) \bigr) \\[6pt]
&= \rho^{n+1} \bigl( \cos((n+1)\theta) + i \sin((n+1)\theta) \bigr),
\end{aligned}
$$
où la troisième étape applique la **Formule de produit** sous forme trigonométrique. La formule tient pour $n + 1$, donc par récurrence elle tient pour *chaque* $n \geq 1$.
:::
::::

:::richiamo{titolo="Produit sous forme trigonométrique"}
Si $z = \rho(\cos\theta + i\sin\theta)$ et $w = \sigma(\cos\varphi + i\sin\varphi)$, alors $z w = \rho\sigma \bigl( \cos(\theta + \varphi) + i \sin(\theta + \varphi) \bigr)$.
:::

## Forme exponentielle

:::definizione{#forma-esponenziale titolo="Formule d’Euler et forme exponentielle"}
Pour $\theta \in \mathbb{R}$, nous avons défini
$$
e^{i\theta} = \cos\theta + i \sin\theta
$$
(**Formule d’Euler**). Chaque $z \neq 0$ peut alors être écrit en **forme exponentielle**
$$
z = \rho \, e^{i\theta}, \qquad \rho = |z|, \quad \theta = \arg z .
$$
La définition est compatible avec les propriétés des puissances. La règle du produit sous forme trigonométrique donne $e^{i\theta} e^{i\varphi} = e^{i(\theta + \varphi)}$ et la formule de Moivre devient $\left( \rho e^{i\theta} \right)^n = \rho^n e^{in\theta}$. La forme exponentielle est la plus compacte pour les produits, quotients, puissances et racines ; de plus $e^{i\theta} = e^{i\varphi}$ *si et seulement si* $\theta - \varphi$ est un multiple entier de $2\pi$, et c’est cette propriété qui génère les solutions $n$ des équations $z^n = w$.
:::

:::esempio
$e^{i\pi} = \cos\pi + i\sin\pi = -1$, et $i = e^{i\frac{\pi}{2}}$. Le nombre $z = \sqrt{2}\, e^{\,i\frac{3\pi}{4}}$ est le nombre $-1 + i$ de l’exemple sur la forme trigonométrique, écrit sous forme exponentielle.
:::

## Racines n-ièmes

::::teorema{#radici-n-esime titolo="racines n-ièmes d’un nombre complexe"}
Soient $w = \sigma \, e^{i\varphi} \neq 0$ et $n \geq 1$ un entier. L’équation $z^n = w$ a *exactement* des solutions distinctes de $n$ :
$$
z_k = \sqrt[n]{\sigma} \; e^{\,i \left( \frac{\varphi + 2k\pi}{n} \right)}, \qquad k = 0, 1, \dots, n - 1 .
$$
Les racines $n$ ont *toutes* le même module $\sqrt[n]{\sigma}$ et les arguments qui diffèrent par $\dfrac{2\pi}{n}$ : dans le plan complexe, ce sont les sommets d’un **polygone régulier** avec les côtés $n$ inscrits dans le cercle centré à l’origine avec le rayon $\sqrt[n]{\sigma}$. Une fois qu’une racine est connue, les autres sont obtenues en la tournant par $\dfrac{2\pi}{n}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" xmin=-2.6 xmax=2.6 ymin=-2.4 ymax=2.4 uguale=1 nomi="Re,Im" punti="2,0,pieno,z₀;0.618,1.902,pieno,z₁;-1.618,1.176,pieno,z₂;-1.618,-1.176,pieno,z₃;0.618,-1.902,pieno,z₄" segmenti="2,0,0.618,1.902;0.618,1.902,-1.618,1.176;-1.618,1.176,-1.618,-1.176;-1.618,-1.176,0.618,-1.902;0.618,-1.902,2,0" titolo="Les cinquièmes racines de $32$ sont $z_k = 2\, e^{\,i \frac{2k\pi}{5}}$ avec $k = 0, \dots, 4$ : des sommets d’un pentagone régulier inscrits dans le cercle de rayon $2$"}

:::dimostrazione
Poser $z = \rho \, e^{i\theta}$ avec $\rho > 0$, par **La formule de De Moivre**, l’équation $z^n = w$ est équivalente à $\rho^n e^{in\theta} = \sigma e^{i\varphi}$, c’est-à-dire au système
$$
\begin{cases}
\rho^n = \sigma \\[4pt]
n\theta = \varphi + 2k\pi, \quad k \in \mathbb{Z} .
\end{cases}
$$
À partir de la première équation, puisque $\rho$ et $\sigma$ sont des réels positifs, il s’ensuit que $\rho = \sqrt[n]{\sigma}$ ; à partir de la seconde, $\theta = \dfrac{\varphi + 2k\pi}{n}$. Deux valeurs $k$ et $k'$ donnent la même solution *si et seulement si* les arguments correspondants diffèrent par un multiple de $2\pi$, c’est-à-dire si $k - k'$ est un multiple de $n$ ; par conséquent, les valeurs $k = 0, 1, \dots, n-1$ donnent $n$ des solutions **distinct** appariées, et tous les autres $k$ répètent l’une d’entre elles.
:::
::::

:::definizione{#radici-unita titolo="racines n-ièmes de l’unité"}
Les solutions de $z^n = 1$ sont
$$
z_k = e^{\,i \frac{2k\pi}{n}}, \qquad k = 0, 1, \dots, n - 1 :
$$
les sommets du polygone régulier avec les côtés $n$ inscrits dans le **cercle unitaire**, avec un sommet à $z_0 = 1$. Pour $n = 4$, les racines sont $1, i, -1, -i$. Multiplier n’importe quelle racine $n$-th de $w$ par les racines $n$ de l’unité donne *toutes* les racines $n$-th de $w$.

::grafico{curve="cos(t),sin(t),0,6.29" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 nomi="Re,Im" punti="1,0,pieno,1;0,1,pieno,i;-1,0,pieno,−1;0,-1,pieno,−i" segmenti="1,0,0,1;0,1,-1,0;-1,0,0,-1;0,-1,1,0" titolo="Les quatrièmes racines de l’unité $1$, $i$, $-1$, $-i$ : sommets d’un carré inscrit dans le cercle unitaire"}

:::

## Équations dans ℂ<span id="équations-dans-le-domaine-complexe"></span>

:::teorema{#equazioni-secondo-grado titolo="équations du second degré avec coefficients réels"}
L’équation $a z^2 + b z + c = 0$ avec $a, b, c \in \mathbb{R}$, $a \neq 0$ et $\Delta = b^2 - 4ac < 0$ discriminant a les deux **solutions conjuguées complexes**
$$
z = \frac{-b \pm i \sqrt{-\Delta}}{2a} .
$$
La formule suit de **mise sous forme canonique** : de $\left( z + \dfrac{b}{2a} \right)^2 = \dfrac{\Delta}{4a^2} < 0$ et du fait que les nombres complexes dont le carré est égal au réel négatif $t$ sont $\pm i\sqrt{-t}$. Dans $\mathbb{C}$ chaque équation du second degré avec des coefficients réels a donc **deux solutions**, compté avec leur multiplicité.
:::

:::esempio
$z^2 - 2z + 5 = 0$ : le discriminant est $\Delta = 4 - 20 = -16 < 0$, donc
$$
z = \frac{2 \pm i \sqrt{16}}{2} = 1 \pm 2i .
$$
Les deux solutions sont **conjugué**, comme *toujours* pour les polynômes avec des coefficients réels.
:::

:::definizione{#equazioni-in-c titolo="Équations avec conjugué et module"}
Une équation dans laquelle $\bar{z}$, $|z|$, $\operatorname{Re}(z)$ ou $\operatorname{Im}(z)$ apparaissent n’est *pas* algébrique dans $z$ seulement et est résolu en réglant $z = x + iy$ avec $x, y \in \mathbb{R}$ : en remplaçant $\bar{z} = x - iy$ et $|z| = \sqrt{x^2 + y^2}$, l’équation se divise en **partie réelle et partie imaginaire** et devient le système
$$
\begin{cases}
\operatorname{Re}(\text{côté gauche}) = \operatorname{Re}(\text{côté droit}) \\[4pt]
\operatorname{Im}(\text{côté gauche}) = \operatorname{Im}(\text{côté droit})
\end{cases}
$$
de deux **équations réelles** dans les inconnues $x$ et $y$. Les équations de la forme $z^n = w$ sont plutôt résolues avec la formule pour les racines $n$-th, *sans* passer par $x$ et $y$.
:::

:::esempio
$z + 2\bar{z} = 3 + i$ : en posant $z = x + iy$, le côté gauche est $x + iy + 2(x - iy) = 3x - iy$, de sorte que l’équation est équivalente au système
$$
\begin{cases}
3x = 3 \\[4pt]
-y = 1
\end{cases}
$$
D’où $x = 1$, $y = -1$, c’est-à-dire $z = 1 - i$.
:::

## Théorème fondamental de l’algèbre

:::teorema{#teorema-fondamentale-algebra titolo="Théorème fondamental de l’algèbre"}
Chaque $p(z) = a_n z^n + \dots + a_1 z + a_0$ polynôme avec des coefficients complexes, de degré $n \geq 1$, a *au moins une* racine dans $\mathbb{C}$. En appliquant à plusieurs reprises la division par $z - z_0$, il s’ensuit que $p$ a *exactement* $n$ racines comptées avec la multiplicité et **Facteurs** comme
$$
p(z) = a_n (z - z_1)(z - z_2) \cdots (z - z_n).
$$
Dans $\mathbb{C}$, contrairement à $\mathbb{R}$, aucune équation polynôme n’est laissée **sans solutions** : le nombre de racines est déterminé par le degré. La preuve exige des outils d’analyse complexe, et le résultat est supposé ici.
:::

::::teorema{#radici-coniugate titolo="Des racines conjuguées complexes de véritables polynômes"}
Si $p$ est un polynôme avec des coefficients réels et $z_0 \in \mathbb{C}$ est l’une de ses racines, alors $\bar{z}_0$ est aussi une **racine** de $p$, avec la *même* multiplicité. Les racines non réelles d’un vrai polynôme apparaissent donc dans **paires conjuguées** ; en particulier un vrai polynôme de degré impair a *au moins une* vraie racine.

:::dimostrazione
Soit $p(z) = a_n z^n + \dots + a_1 z + a_0$ avec $a_k \in \mathbb{R}$ pour chaque $k$, et laisser $p(z_0) = 0$. Comme le conjugué d’une somme est la somme des conjugués et le conjugué d’un produit est le produit des conjugués, nous avons $\overline{z_0^{\,k}} = \bar{z}_0^{\,k}$ et donc
$$
\begin{aligned}
p(\bar{z}_0) &= \sum_{k=0}^{n} a_k \, \bar{z}_0^{\,k}
= \sum_{k=0}^{n} \overline{a_k} \; \overline{z_0^{\,k}} \\[6pt]
&= \overline{ \sum_{k=0}^{n} a_k \, z_0^{\,k} }
= \overline{p(z_0)} = \bar{0} = 0 ,
\end{aligned}
$$
où la deuxième étape utilise $\overline{a_k} = a_k$, parce que les coefficients sont réels. $\bar{z}_0$ est donc une **racine** de $p$. Quant à la multiplicité : si $z_0$ a la multiplicité $m$, alors $p(z) = (z - z_0)^m q(z)$ avec $q(z_0) \neq 0$ ; en conjuguant les coefficients de la factorisation on obtient que $\bar{z}_0$ a **multiplicité** $m$ pour le polynôme conjugué, qui coïncide avec $p$ parce que les coefficients sont réels.
:::
::::

:::richiamo{titolo="Conjugaison et opérations"}
Pour chaque $z, w \in \mathbb{C}$ : $\overline{z + w} = \bar{z} + \bar{w}$ et $\overline{z \cdot w} = \bar{z} \cdot \bar{w}$ ; en outre $\bar{z} = z$ si et seulement si $z$ est réel.
:::

:::teorema{#fattorizzazione-reale titolo="factorisation réelle des polynômes"}
Chaque polynôme avec des coefficients réels de degrés $n \geq 1$ facteurs en $\mathbb{R}$ comme produit de **facteurs linéaires** et **Facteurs quadratiques** avec discriminant négatif. La factorisation est obtenue à partir du complexe en jumelant chaque racine non réelle $z_0 = \alpha + i\beta$ avec son **conjugué** : le produit
$$
(z - z_0)(z - \bar{z}_0) = z^2 - 2\alpha z + (\alpha^2 + \beta^2)
$$
a des coefficients réels et discriminant $4\alpha^2 - 4(\alpha^2 + \beta^2) = -4\beta^2 < 0$. Cette factorisation est utilisée dans l’intégration des fonctions rationnelles, où les facteurs quadratiques irréductibles produisent les termes avec logarithme et arctangente.
:::

:::esempio
$p(z) = z^4 - 16$ : les racines sont les quatrièmes racines de $16$, c’est-à-dire $2, 2i, -2, -2i$. L’association des racines conjuguées $2i$ et $-2i$ obtient la **factorisation réelle**
$$
z^4 - 16 = (z - 2)(z + 2)(z^2 + 4).
$$
Le facteur $z^2 + 4$ a un discriminant négatif et **ne se factorise pas** davantage dans $\mathbb{R}$.
:::
