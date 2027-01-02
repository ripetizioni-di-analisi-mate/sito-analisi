---
titolo: "Fonctions implicites"
sommario: "Conditions pour qu’une équation F(x, y) = 0 définisse une fonction y = φ(x) et calcul des dérivées de φ sans en connaître l’expression explicite. Extension aux surfaces et aux systèmes d’équations."
---

## Le problème

:::definizione{#equazione-implicita titolo="Équation implicite et ensemble des zéros"}
Soit $F : A \subseteq \mathbb{R}^2 \to \mathbb{R}$. L’équation $F(x, y) = 0$ détermine le **zéro**
$$
Z = \{ (x, y) \in A : F(x, y) = 0 \},
$$
aussi appelé la **courbe de niveau zéro** de $F$. De nombreuses courbes planes sont présentées sous cette forme et *non* sous forme de graphiques : le cercle $x^2 + y^2 - 1 = 0$, l’ellipse $\dfrac{x^2}{4} + y^2 - 1 = 0$, la courbe $x^3 + y^3 - 2xy = 0$. Le problème de ce chapitre est de déterminer si, près d’un point de $Z$, le ensemble $Z$ coïncide avec le graphique d’une fonction $y = \varphi(x)$, et dans ce cas pour calculer ses dérivées.

::grafico{curve="2*tan(t)/(1+tan(t)^3),2*tan(t)^2/(1+tan(t)^3),-1.53,1.56" segmenti="0.5,-1.8,0.5,2" punti="0.5,-1.0575,pieno;0.5,0.1271,pieno;0.5,0.9304,pieno" xmin=-2 xmax=2 ymin=-1.8 ymax=2 uguale=1 titolo="La courbe $x^3 + y^3 - 2xy = 0$ : la droite $x = \dfrac{1}{2}$ la rencontre en trois points, donc la courbe n’est pas le graphique d’une fonction $y = \varphi(x)$"}

:::

:::definizione{#funzione-definita-implicitamente titolo="Fonction définie implicitement"}
Soit $(x_0, y_0) \in Z$. Une fonction $\varphi : I \to \mathbb{R}$, avec $I$ un voisinage de $x_0$, est **implicitement défini** par l’équation $F(x, y) = 0$ près de $(x_0, y_0)$ si
$$
\begin{cases}
\varphi(x_0) = y_0 \\[4pt]
F(x, \varphi(x)) = 0 \quad \text{pour tout } x \in I .
\end{cases}
$$
La notion est **locaux** : la même équation peut définir différentes fonctions à proximité de différents points de la courbe, et à proximité de certains points elle peut en définir aucune.
:::

:::esempio{titolo="Le cercle n’est pas le graphe d’une fonction, mais il peut l’être localement"}
Pour $F(x, y) = x^2 + y^2 - 1$, le zéro est le cercle unitaire, qui est **Pas le graphique** de toute fonction $y = \varphi(x)$ : chaque $x \in (-1, 1)$ correspond à *deux* points de la courbe. Près du point $\left( \dfrac{3}{5}, \dfrac{4}{5} \right)$, la courbe coïncide avec le graphique de $\varphi(x) = \sqrt{1 - x^2}$ ; près de $\left( \dfrac{3}{5}, -\dfrac{4}{5} \right)$ avec le graphique de $-\sqrt{1 - x^2}$. Près de $(1, 0)$ **aucune fonction** de $x$ décrit la courbe, parce que chaque voisinage de $(1, 0)$ contient, pour une et la même valeur $x < 1$, deux points du cercle.

::grafico{f="sqrt(1-x*x)" xmin=-1.6 xmax=1.6 ymin=-0.3 ymax=1.4 uguale=1 punti="0.6,0.8,pieno" titolo="La branche supérieure du cercle : près de $\left(\dfrac{3}{5}, \dfrac{4}{5}\right)$ la courbe est le graphique de $y = \sqrt{1 - x^2}$"}

:::

:::osservazione
En général, il n’est pas possible de résoudre $F(x, y) = 0$ pour $y$ algébriquement. L’équation $y^5 + y + x = 0$ associe à chaque $x$ *un seul et un seul* $y$, car la fonction $y \mapsto y^5 + y$ est strictement croissante et prend toutes les valeurs réelles. La solution $y = \varphi(x)$ ne peut cependant pas s’écrire à l’aide de fonctions élémentaires. Le **théorème implicite de fonction** garantit l’existence, l’unicité locale et la régularité de la fonction implicite *sans* la présenter, et il fournit ses dérivées.
:::

## Le théorème des fonctions implicites

::::teorema{#teorema-di-dini titolo="Théorème des fonctions implicites à deux variables"}
Soit $F$ de classe $C^1$ sur un ensemble ouvert $A \subseteq \mathbb{R}^2$ et que $(x_0, y_0) \in A$ soit tel que
$$
\begin{cases}
F(x_0, y_0) = 0 \\[4pt]
F_y(x_0, y_0) \neq 0 .
\end{cases}
$$
Ensuite, il existe un voisinage $I$ de $x_0$, un voisinage $J$ de $y_0$ et une **fonction unique** $\varphi : I \to J$ de telle sorte que $\varphi(x_0) = y_0$ et $F(x, \varphi(x)) = 0$ pour chaque $x \in I$. De plus, $\varphi$ est **de la classe** $C^1$ sur $I$ et
$$
\varphi'(x) = -\,\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))} .
$$
Le théorème est utilisé en deux étapes : d’abord les deux conditions sont vérifiées au point donné, puis $\varphi'(x_0) = -\dfrac{F_x(x_0, y_0)}{F_y(x_0, y_0)}$ est calculé à partir des valeurs des dérivées partielles au point, *sans* connaître $\varphi$.

:::dimostrazione
Soit $F_y(x_0, y_0) > 0$ (dans le cas inverse, on applique l’argument à $-F$). Puisque $F_y$ est continu, par le **Bien de préservation des signes** il existe un rectangle $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b] \subseteq A$ sur lequel $F_y > 0$. Pour chaque valeur fixée de $x$, la fonction $y \mapsto F(x, y)$ est donc strictement croissante sur $[y_0 - b, y_0 + b]$. Comme $F(x_0, y_0) = 0$, nous avons $F(x_0, y_0 - b) < 0 < F(x_0, y_0 + b)$ ; par la continuité de $F$, il existe alors $\delta \in (0, a]$ de telle sorte que
$$
F(x, y_0 - b) < 0 < F(x, y_0 + b) \qquad \text{pour tout } x \in I = (x_0 - \delta,\, x_0 + \delta) .
$$
Pour $x \in I$ fixe, la fonction continue $y \mapsto F(x, y)$ change de signe aux extrémités de $[y_0 - b, y_0 + b]$, donc par le **théorème de Bolzano** il existe $y \in (y_0 - b, y_0 + b)$ avec $F(x, y) = 0$ ; un tel $y$ est unique par une monotonicité stricte, et nous définissons $\varphi(x) = y$.

::grafico{f="sqrt(1-x*x)" segmenti="0.4,0.5,0.8,0.5;0.4,1.1,0.8,1.1;0.4,0.5,0.4,1.1;0.8,0.5,0.8,1.1" punti="0.6,0.8,pieno" etichette="0.47,0.43,F < 0;0.47,1.15,F > 0;0.85,0.95,R" xmin=-0.2 xmax=1.4 ymin=-0.15 ymax=1.35 uguale=1 titolo="Le cas $F(x, y) = x^2 + y^2 - 1$ près de $(x_0, y_0) = \left(\dfrac{3}{5}, \dfrac{4}{5}\right)$ : dans le rectangle $R$, la fonction est négative sur le côté inférieur et positive sur le côté supérieur, et pour chaque $x$ le zéro est unique"}

Pour la formule dérivée, nous considérons le taux d’accroissement. Poser $P = (x, \varphi(x))$ et $v = (h, \varphi(x + h) - \varphi(x))$, les points $P$ et $P + v$ appartiennent au rectangle et $F(P) = F(P + v) = 0$ ; par le **théorème des accroissements finis** appliqué le long du segment, il existe un point $Q_h$ du segment de sorte que
$$
0 = F(P + v) - F(P) = F_x(Q_h)\, h + F_y(Q_h) \bigl( \varphi(x + h) - \varphi(x) \bigr) ,
$$
donc
$$
\frac{\varphi(x + h) - \varphi(x)}{h} = -\,\frac{F_x(Q_h)}{F_y(Q_h)} .
$$
Sur $R$, la fonction $|F_x|$ est limitée et $F_y$ a un minimum positif, donc le taux d’accroissement est limité et $\varphi(x + h) \to \varphi(x)$ comme $h \to 0$ : $\varphi$ est continu. Par conséquent, $Q_h \to (x, \varphi(x))$ comme $h \to 0$, et puisque $F_x$ et $F_y$ sont continus, le taux d’accroissement tend vers $-\dfrac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}$. $\varphi$ est donc différentiable de la dérivée déclaré, qui est continu en tant que composition de fonctions continues, donc $\varphi$ est de classe $C^1$.
:::
::::

:::richiamo{titolo="Théorème de Bolzano"}
Si $g$ est continu sur $[a, b]$ et $g(a)\, g(b) < 0$, il existe $c \in (a, b)$ avec $g(c) = 0$.
:::

:::richiamo{titolo="Théorème des accroissements finis sur un segment"}
Si $F$ est différentiable sur un ensemble ouvert contenant le segment avec les paramètres $P$ et $P + v$, il existe $t \in (0, 1)$ de telle sorte que $F(P + v) - F(P) = \nabla F(P + t\,v) \cdot v$.
:::

:::esempio{titolo="Application au cercle"}
$F(x, y) = x^2 + y^2 - 1$ au point $\left( \dfrac{3}{5}, \dfrac{4}{5} \right)$. Nous avons $F\!\left( \dfrac{3}{5}, \dfrac{4}{5} \right) = \dfrac{9}{25} + \dfrac{16}{25} - 1 = 0$ et $F_y\!\left( \dfrac{3}{5}, \dfrac{4}{5} \right) = \dfrac{8}{5} \neq 0$, donc le **théorème implicite de fonction** s’applique et
$$
\varphi'\!\left( \tfrac{3}{5} \right)
= -\,\frac{F_x}{F_y}
= -\,\frac{2 \cdot \dfrac{3}{5}}{2 \cdot \dfrac{4}{5}}
= -\,\frac{3}{4} .
$$
La valeur coïncide avec la dérivée de $\sqrt{1 - x^2}$ à $x = \dfrac{3}{5}$, qui est connue ici ; le théorème donne le même résultat même lorsque la forme explicite n’existe *pas*.
:::

:::osservazione{#scambio-delle-variabili titolo="Échange des variables"}
Le théorème tient avec les rôles de $x$ et $y$ **échangés** : si $F(x_0, y_0) = 0$ et $F_x(x_0, y_0) \neq 0$, près du point, la courbe est le graphique d’une fonction $x = \psi(y)$ avec $\psi'(y) = -\dfrac{F_y}{F_x}$. Aux points de la courbe où $F_y = 0$ et $F_x \neq 0$ la courbe reste donc localement un graphique, par rapport à l’autre variable, et la droite tangente est **vertical**. Aux points où $F_x$ et $F_y$ sont tous *deux* zéro, le théorème ne fournit aucune information, dans les deux sens : ces points sont appelés **singulier** et doivent être étudiés directement.

::grafico{curve="cos(t),sin(t),0,6.29" segmenti="1,-1.3,1,1.3" punti="1,0,pieno" xmin=-1.6 xmax=2 ymin=-1.4 ymax=1.4 uguale=1 titolo="Le cercle $x^2 + y^2 = 1$ au point $(1, 0)$ : $F_y = 0$ et $F_x = 2$, la tangente est verticale et près du point où la courbe est le graphique de $x = \sqrt{1 - y^2}$"}

:::

:::attenzione
La condition $F_y(x_0, y_0) \neq 0$ est *suffisante*, pas *nécessaire*. Pour $F(x, y) = (y - x^2)^2$, le gradient est zéro à chaque point de la valeur zéro, et pourtant la valeur est la courbe représentative de la fonction $y = x^2$. Lorsque les hypothèses ne sont pas satisfaites, l’existence de la fonction implicite est **Non exclu** : il faut la décider en étudiant l’équation.
:::

## Dérivées d’ordre supérieur de la fonction implicite

:::proposizione{#derivata-seconda-implicita titolo="Dérivée seconde de la fonction implicite"}
Si $F$ est de classe $C^2$ et que le théorème de fonction implicite s’applique, la fonction implicite $\varphi$ est **de la classe** $C^2$ et
$$
\varphi''(x) = -\,\frac{F_{xx} F_y^2 - 2 F_{xy} F_x F_y + F_{yy} F_x^2}{F_y^3} ,
$$
avec tous les dérivées partielles évalués à $(x, \varphi(x))$. La formule est obtenue en différenciant par rapport à $x$ l’identité $\varphi' = -\dfrac{F_x}{F_y}$ en utilisant la **dérivation d’une fonction composée** et en remplaçant à nouveau $\varphi'$. Aux points où $\varphi'(x_0) = 0$, c’est-à-dire $F_x(x_0, y_0) = 0$, la formule se réduit à
$$
\varphi''(x_0) = -\,\frac{F_{xx}(x_0, y_0)}{F_y(x_0, y_0)} .
$$
:::

:::richiamo{titolo="Dérivation d’une fonction composée"}
Si $F$ est différentiable et $t \mapsto (x(t), y(t))$ est différentiable, alors $h(t) = F(x(t), y(t))$ est différentiable et $h'(t) = F_x\, x'(t) + F_y\, y'(t)$.
:::

:::esempio{titolo="Méthode pratique : différencier l’identité"}
Dans les exercices, il est pratique pour **différencier l’identité deux fois** $F(x, \varphi(x)) = 0$ au lieu d’appliquer la formule. Pour le cercle $x^2 + y^2 = 1$, avec $y = \varphi(x)$, la première différenciation donne $2x + 2y\,y' = 0$, à partir de laquelle $y' = -\dfrac{x}{y}$. Nous obtenons donc $2 + 2(y')^2 + 2y\,y'' = 0$, en différenciant à nouveau
$$
y'' = -\,\frac{1 + (y')^2}{y}
= -\,\frac{1 + \dfrac{x^2}{y^2}}{y}
= -\,\frac{x^2 + y^2}{y^3}
= -\,\frac{1}{y^3} ,
$$
où la dernière étape utilise l’**équation de la courbe**.
:::

:::osservazione{#studio-locale-implicita titolo="Étude locale de la fonction implicite"}
Les premier et deuxième dérivées permettent d’étudier $\varphi$ *sans* le savoir. Le signe de $\varphi' = -\dfrac{F_x}{F_y}$ le long de la courbe donne la **monotonie** ; les **points stationnaires** de $\varphi$ est les points de la courbe où $F_x = 0$ (avec $F_y \neq 0$) et à ces points le signe de $\varphi''(x_0) = -\dfrac{F_{xx}}{F_y}$ décide si $x_0$ est un point maximum local ($\varphi'' < 0$) ou un point minimum local ($\varphi'' > 0$). Le signe de $\varphi''$ donne également le **concavité** de la branche de la courbe.
:::

## Tangente à une courbe de niveau

:::proposizione{#retta-tangente-implicita titolo="Tangente à une courbe définie implicitement"}
Soit $F$ de classe $C^1$, $F(x_0, y_0) = 0$ et $\nabla F(x_0, y_0) \neq (0, 0)$. La courbe de **droite tangente** à niveau à $(x_0, y_0)$ a une équation
$$
F_x(x_0, y_0)\,(x - x_0) + F_y(x_0, y_0)\,(y - y_0) = 0 .
$$
Si $F_y(x_0, y_0) \neq 0$ cette droite coïncide avec la tangente du graphique de la fonction implicite, $y = y_0 + \varphi'(x_0)(x - x_0)$, puisque $\varphi'(x_0) = -\dfrac{F_x}{F_y}$ ; si $F_y(x_0, y_0) = 0$ et $F_x(x_0, y_0) \neq 0$, la droite est **vertical**, $x = x_0$. Le dégradé de forme gère donc les deux cas avec une **équation unique**.
:::

:::esempio
Droite Tangent vers la courbe $x^2 + 3y^2 = 4$ au point $(1, 1)$. En posant $F(x, y) = x^2 + 3y^2 - 4$, nous avons $F(1, 1) = 0$, $F_x(1, 1) = 2$ et $F_y(1, 1) = 6$, donc la tangente est
$$
2(x - 1) + 6(y - 1) = 0,
\qquad \text{c’est-à-dire} \qquad
x + 3y = 4 .
$$

::grafico{curve="2*cos(t),2/sqrt(3)*sin(t),0,6.29;t,(4-t)/3,-1.5,4" vettori="1,1,1.5,2.5,∇F" punti="1,1,pieno" xmin=-2.5 xmax=4.2 ymin=-1.6 ymax=2.8 uguale=1 titolo="L’ellipse $x^2 + 3y^2 = 4$, sa tangente $x + 3y = 4$ au point $(1, 1)$ (en pointillés) et le gradient $\nabla F(1, 1) = (2, 6)$, tracé à échelle réduite et orthogonal à la tangente"}

:::

:::osservazione{#gradiente-ortogonale titolo="Le gradient est orthogonal aux courbes de niveau"}
L’équation de la droite tangente peut être écrite $\nabla F(x_0, y_0) \cdot (x - x_0,\; y - y_0) = 0$ : le gradient est **orthogonale** à la droite tangente, donc à la courbe de niveau. Cette propriété est reprise dans le chapitre sur maxima et minima limités, où elle sous-tend la **méthode des multiplicateurs de lagrange**.
:::

## Le théorème des fonctions implicites en trois variables

:::teorema{#teorema-di-dini-tre-variabili titolo="Théorème des fonctions implicites à trois variables"}
Soit $F$ de classe $C^1$ sur un ensemble ouvert $A \subseteq \mathbb{R}^3$ et que $P_0 = (x_0, y_0, z_0) \in A$ soit tel que
$$
\begin{cases}
F(x_0, y_0, z_0) = 0 \\[4pt]
F_z(x_0, y_0, z_0) \neq 0 .
\end{cases}
$$
Il existe ensuite un voisinage $U$ de $(x_0, y_0)$ et une **fonction unique** $g : U \to \mathbb{R}$ de classe $C^1$ de telle sorte que $g(x_0, y_0) = z_0$ et $F(x, y, g(x, y)) = 0$ en $U$, avec
$$
g_x = -\,\frac{F_x}{F_z},
\qquad
g_y = -\,\frac{F_y}{F_z},
$$
où les dérivées partielles de $F$ sont évalués à $(x, y, g(x, y))$. La preuve répète celle du cas à deux variables, la variable $x$ étant remplacée par la paire $(x, y)$ ; les formules suivent en différenciant l’identité $F(x, y, g(x, y)) = 0$ par rapport à $x$ et par rapport à $y$. Le théorème indique que près de $P_0$ la surface de niveau $F = 0$ est le **graphique d’une fonction de deux variables**, dont les dérivées partielles à $(x_0, y_0)$ peuvent être calculés.
:::

:::proposizione{#piano-tangente-implicito titolo="Plan tangent à une surface de niveau"}
Sous les hypothèses du théorème, le **plan tangent** à la surface $F = 0$ à $P_0$ est le plan tangent au graphique de $g$,
$$
z = z_0 + g_x(x_0, y_0)(x - x_0) + g_y(x_0, y_0)(y - y_0) ,
$$
qui, après avoir remplacé les formules pour $g_x$ et $g_y$, devient
$$
F_x(P_0)(x - x_0) + F_y(P_0)(y - y_0) + F_z(P_0)(z - z_0) = 0 .
$$
Cette forme tient à chaque point de la surface avec la variable $\nabla F(P_0) \neq (0,0,0)$, *la plus proche* le théorème est appliqué par rapport à : le gradient de $F$ est le **vecteur normal** au plan tangent, donc il est **orthogonale** à la surface de niveau.
:::

:::esempio
Plan Tangent vers la sphère $x^2 + y^2 + z^2 = 9$ au point $(1, 2, 2)$. En posant $F(x, y, z) = x^2 + y^2 + z^2 - 9$, nous avons $F(1, 2, 2) = 0$ et $\nabla F(1, 2, 2) = (2, 4, 4) \neq (0,0,0)$, donc le plan tangent est
$$
2(x - 1) + 4(y - 2) + 4(z - 2) = 0,
\qquad \text{c’est-à-dire} \qquad
x + 2y + 2z = 9 .
$$
Comme $F_z(1,2,2) = 4 \neq 0$, près du point, la sphère est le **graphique d’une fonction** $z = g(x, y)$ avec $g_x(1, 2) = -\dfrac{2}{4} = -\dfrac{1}{2}$ et $g_y(1, 2) = -1$.
:::

## Systèmes d’équations et matrice jacobienne

:::teorema{#dini-per-sistemi titolo="Théorème des fonctions implicites pour les systèmes"}
Soit $F, G$ de classe $C^1$ sur un sous-ensemble ouvert de $\mathbb{R}^3$ et que $P_0 = (x_0, y_0, z_0)$ soit une solution du système
$$
\begin{cases}
F(x, y, z) = 0 \\[4pt]
G(x, y, z) = 0 .
\end{cases}
$$
Si le **déterminant jacobien** par rapport aux variables $(y, z)$ est non nulle à $P_0$,
$$
\frac{\partial(F, G)}{\partial(y, z)}(P_0)
= \det \begin{pmatrix} F_y & F_z \\ G_y & G_z \end{pmatrix}(P_0) \neq 0 ,
$$
puis près de $P_0$ le système définit deux fonctions $y = y(x)$ et $z = z(x)$ de classe $C^1$ avec $y(x_0) = y_0$ et $z(x_0) = z_0$. Géométriquement, près de $P_0$, l’intersection des deux surfaces de niveau est une **courbe**, paramétrisé par $x$. Les dérivées $y'(x_0)$ et $z'(x_0)$ sont obtenus en distinguant les deux identités par rapport à $x$ et en résolvant le **système linéaire** résultant. La même proposition tient en général pour les équations $m$ dans les variables $n + m$ : si au point où le bloc de la matrice jacobin correspondant aux variables $m$ choisies comme dépendantes a un déterminant non nul, le système les définit comme des fonctions $C^1$ de l’autre $n$.
:::

:::esempio
Le système des équations
$$
\begin{cases}
x^2 + y^2 - z - 1 = 0 \\[4pt]
x + y + z - 3 = 0
\end{cases}
$$
a la solution $P_0 = (1, 1, 1)$. Le déterminant jacobin par rapport à $(y, z)$ à $P_0$ est
$$
\det \begin{pmatrix} 2y & -1 \\ 1 & 1 \end{pmatrix}_{(1,1,1)} = 2 + 1 = 3 \neq 0 ,
$$
donc près de $P_0$ le système **définit** $y = y(x)$ et $z = z(x)$. En différenciant les deux équations par rapport à $x$, nous obtenons, au point,
$$
\begin{cases}
2 + 2\,y'(1) - z'(1) = 0 \\[4pt]
1 + y'(1) + z'(1) = 0 ,
\end{cases}
$$
et l’ajout des deux équations donne $3 + 3\,y'(1) = 0$, donc $y'(1) = -1$ et $z'(1) = 0$.
:::
