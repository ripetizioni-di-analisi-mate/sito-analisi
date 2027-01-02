---
titolo: "Droites et plans dans l’espace"
sommario: "Établir les équations de droites et de plans dans l’espace, étudier leurs positions relatives et calculer des angles, des distances et des projections orthogonales. Décrire un faisceau de plans et déterminer la perpendiculaire commune à deux droites non coplanaires."
---

## Équation cartésienne et vecteur normal d’un plan

:::definizione{#piano-per-un-punto titolo="Plan passant par un point et orthogonal à un vecteur"}
Soient $P_0$ un point de l’espace et $\vec{n}$ un vecteur non nul. Le plan passant par $P_0$ et orthogonal à $\vec{n}$ est l’ensemble des points $P$ pour lesquels le vecteur $\overrightarrow{P_0 P}$ est orthogonal à $\vec{n}$.
$$
\pi = \{ P : \vec{n} \cdot \overrightarrow{P_0 P} = 0 \} .
$$
Le vecteur $\vec{n}$ est appelé **vecteur normal** au plan. Un point et une direction orthogonale déterminent donc un plan. La condition $\vec{n} \cdot \overrightarrow{P_0 P} = 0$ ne change pas si l’on multiplie $\vec{n}$ par un nombre non nul. Le vecteur normal est ainsi défini à un facteur non nul près. Pour le produit scalaire et l’orthogonalité, voir le sujet sur les vecteurs.

::grafico{f="2-x" vettori="1,1,2,2,n;1,1,3,-1;1,1,0.5,2.5,P₀Q" punti="1,1,pieno;3,-1,pieno,P;0.5,2.5,pieno,Q" etichette="3.45,-0.95,π;2.2,0.2,P₀P;0.5,0.72,P₀" xmin=-1 xmax=4 ymin=-2 ymax=3.2 uguale=1 nomi="x,z" titolo="Section par le plan $y = 0$ du plan $\pi : x + z = 2$, avec le vecteur normal $\vec{n} = (1, 0, 1)$ : le vecteur $\overrightarrow{P_0 P}$ avec $P \in \pi$ est orthogonal à $\vec{n}$, alors que pour le point $Q$ hors du plan $\vec{n} \cdot \overrightarrow{P_0 Q} \neq 0$"}

:::

::::teorema{#equazione-cartesiana-piano titolo="Équation cartésienne d’un plan"}
Chaque plan dans l’espace est la solution d’une équation
$$
ax + by + cz + d = 0 \qquad \text{avec } (a, b, c) \neq (0, 0, 0),
$$
et le vecteur $(a, b, c)$ est normal au plan. Inversement, chaque équation de ce genre représente un plan avec le vecteur normal $(a, b, c)$. Les composantes d’un vecteur normal peuvent donc être lus hors de l’équation, et un point et un vecteur normal suffisent pour écrire l’équation. Le plan à travers $P_0 = (1, 2, -1)$ avec $\vec{n} = (2, -1, 3)$ a l’équation $2(x - 1) - (y - 2) + 3(z + 1) = 0$, c’est-à-dire $2x - y + 3z + 3 = 0$.

:::dimostrazione
Soit $\pi$ le plan passant par $P_0 = (x_0, y_0, z_0)$ orthogonal à $\vec{n} = (a, b, c)$. Écrire le produit scalaire dans les composants, l’état $\vec{n} \cdot \overrightarrow{P_0 P} = 0$ devient
$$
a(x - x_0) + b(y - y_0) + c(z - z_0) = 0 ,
$$
c’est-à-dire $ax + by + cz + d = 0$ avec $d = -(a x_0 + b y_0 + c z_0)$. Inversement, que l’équation soit donnée avec $(a, b, c) \neq (0, 0, 0)$ et suppose, par exemple, $a \neq 0$. Le point $P_0 = \left( -\dfrac{d}{a}, 0, 0 \right)$ satisfait à l’équation, donc $d = -(a x_0 + b y_0 + c z_0)$ avec $(x_0, y_0, z_0) = P_0$. Substituant cette expression pour $d$, l’équation devient $a(x - x_0) + b(y - y_0) + c(z - z_0) = 0$, qui est la condition $\vec{n} \cdot \overrightarrow{P_0 P} = 0$ ; par conséquent, les solutions forment le plan par $P_0$ orthogonal à $(a, b, c)$. Si $a = 0$, on applique le même raisonnement à celui des deux termes $b$ et $c$ qui est non nul.
:::
::::

:::osservazione{#piano-per-tre-punti titolo="Plan passant par trois points"}
Trois points non collinéaires $A$, $B$, $C$ déterminent un plan unique. Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont parallèles au plan et non parallèles les uns aux autres, de sorte que leur produit vectoriel est un vecteur normal :
$$
\vec{n} = \overrightarrow{AB} \times \overrightarrow{AC} .
$$
Le point $P = (x, y, z)$ se trouve dans le plan de façon équivalente si et seulement si les vecteurs $\overrightarrow{AP}$, $\overrightarrow{AB}$, $\overrightarrow{AC}$ sont coplanaires, c’est-à-dire si et seulement si leur triple produit scalaire est zéro :
$$
\begin{vmatrix}
x - x_A & y - y_A & z - z_A \\
x_B - x_A & y_B - y_A & z_B - z_A \\
x_C - x_A & y_C - y_A & z_C - z_A
\end{vmatrix} = 0 .
$$
Pour $A = (1, 0, 0)$, $B = (0, 2, 0)$, $C = (0, 0, 3)$ nous avons $\overrightarrow{AB} \times \overrightarrow{AC} = (-1, 2, 0) \times (-1, 0, 3) = (6, 3, 2)$, donc le plan est $6x + 3y + 2z - 6 = 0$. La division par $6$ donne $\dfrac{x}{1} + \dfrac{y}{2} + \dfrac{z}{3} = 1$, une forme dans laquelle les interceptes du plan avec les trois axes peuvent être lus.
:::

:::definizione{#equazioni-parametriche-piano titolo="Équations paramétriques d’un plan"}
Soit $P_0$ un point et $\vec{u}$, $\vec{w}$ deux vecteurs non parallèles. Le plan passant par $P_0$ parallèlement à $\vec{u}$ et à $\vec{w}$ est décrit par les **équations paramétriques**
$$
P = P_0 + s\,\vec{u} + t\,\vec{w}, \qquad s, t \in \mathbb{R} .
$$
La conversion en forme cartésienne nécessite un vecteur normal, qui est $\vec{n} = \vec{u} \times \vec{w}$. La conversion en arrière consiste à résoudre l’équation cartésienne, qui a deux variables libres. Pour le plan $x + y - z = 1$, nous avons défini $y = s$, $z = t$ et obtenons $x = 1 - s + t$, donc $P = (1, 0, 0) + s\,(-1, 1, 0) + t\,(1, 0, 1)$.
:::

## Équations paramétriques et cartésiennes d’une droite

:::definizione{#equazioni-parametriche-retta titolo="Équations paramétriques d’une droite"}
Soit $P_0 = (x_0, y_0, z_0)$ un point et $\vec{v} = (v_1, v_2, v_3)$ un vecteur non nul. La droite passant par $P_0$ parallèle à $\vec{v}$ est la série de points $P = P_0 + t\,\vec{v}$ pour $t \in \mathbb{R}$, c’est-à-dire, des points dont les coordonnées satisfont
$$
\begin{cases}
x = x_0 + v_1\, t \\[4pt]
y = y_0 + v_2\, t \\[4pt]
z = z_0 + v_3\, t
\end{cases}
\qquad t \in \mathbb{R} .
$$
Le vecteur $\vec{v}$ est appelé un **vecteur directionnel** de la droite et ses composantes sont appelés **Numéros de direction** ; comme le vecteur normal d’un plan, le vecteur directionnel est défini jusqu’à un facteur non nul. La droite passant par deux points distincts $A$ et $B$ a le vecteur direction $\overrightarrow{AB}$.
:::

:::esempio
La droite passant par $A = (1, -1, 2)$ avec le vecteur de direction $\vec{v} = (2, 1, -3)$ a des équations paramétriques $x = 1 + 2t$, $y = -1 + t$, $z = 2 - 3t$. Le point $(5, 1, -4)$ appartient à la droite, car il est obtenu pour $t = 2$. Le point $(3, 0, 0)$ n’appartient *pas* à la droite, car les deux premières équations donnent $t = 1$ alors que le troisième donne $t = \dfrac{2}{3}$.
:::

:::definizione{#equazioni-cartesiane-retta titolo="Équations cartésiennes d’une droite"}
Une droite est l’intersection de deux plans non parallèles, elle est donc décrite par le système.
$$
\begin{cases}
a_1 x + b_1 y + c_1 z + d_1 = 0 \\[4pt]
a_2 x + b_2 y + c_2 z + d_2 = 0
\end{cases}
\qquad \text{avec } \operatorname{rk} \begin{pmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{pmatrix} = 2 .
$$
Les deux équations sont appelées **équations cartésiennes** de la droite. La condition de rang indique que les vecteurs normaux $\vec{n}_1$ et $\vec{n}_2$ ne sont *pas* parallèles ; par le **Théorème de Rouché-Capelli**, le système a alors des solutions $\infty^1$, qui forment une droite. Les équations cartésiennes d’une droite ne sont pas uniques, car toute paire de plans distincts qui la contiennent la représente ; l’ensemble de tous ces plans est le crayon de plans ayant la droite comme axe.
:::

:::osservazione{#passaggio-tra-forme titolo="Passer d’une représentation à l’autre"}
- **De paramétrique à cartésienne** : isoler $t$ dans une équation où son coefficient est non nul et le remplacer par les deux autres. Pour la droite de l’exemple précédent, $t = y + 1$ donne $x = 2y + 3$ et $z = -3y - 1$, de sorte que les équations cartésiennes sont
$$
\begin{cases}
x - 2y - 3 = 0 \\[4pt]
3y + z + 1 = 0
\end{cases}
$$
- **De la cartésienne à la paramétrique** : résoudre le système en choisissant une variable libre comme paramètre, ou calculer un point et un vecteur directionnel. La droite se trouve dans les deux plans, de sorte que son vecteur de direction est orthogonal à $\vec{n}_1$ et à $\vec{n}_2$, et on peut prendre
$$
\vec{v} = \vec{n}_1 \times \vec{n}_2 .
$$
Pour la droite avec les équations $x + y - z = 1$ et $2x - y + z = 2$, nous obtenons $\vec{v} = (1, 1, -1) \times (2, -1, 1) = (0, -3, -3)$, parallèlement à $(0, 1, 1)$. L’ajout des deux équations donne $3x = 3$, donc $x = 1$ et $y = z$ ; un point de la droite est $(1, 0, 0)$ et les équations paramétriques sont $x = 1$, $y = t$, $z = t$.
:::

## Positions relatives de deux plans ou d’une droite et d’un plan<span id="positions-relatives-de-deux-plans-et-dune-droite-et-dun-plan"></span>

::::teorema{#posizione-due-piani titolo="Position relative de deux plans"}
Soient $\pi_1 : a_1 x + b_1 y + c_1 z + d_1 = 0$ et $\pi_2 : a_2 x + b_2 y + c_2 z + d_2 = 0$ soient deux plans, et que $A$ et $(A \mid b)$ soient la matrice de coefficients et la matrice augmentée du système formée par les deux équations.

- Si $\operatorname{rk} A = 2$, les avions sont **entre les deux** et se rencontrent dans une droite.
- Si $\operatorname{rk} A = 1$ et $\operatorname{rk} (A \mid b) = 2$, les plans sont parallèles et distincts.
- Si $\operatorname{rk} A = \operatorname{rk} (A \mid b) = 1$, les avions coïncident.

En pratique, les plans sont *parallèle* lorsque les vecteurs normaux sont proportionnels, et *coïncident* lorsque l’ensemble des équations sont proportionnelles. Les plans $x + 2y - z = 1$ et $2x + 4y - 2z = 5$ sont parallèles et distincts, puisque $(2, 4, -2) = 2\,(1, 2, -1)$ alors que $5 \neq 2 \cdot 1$.

:::dimostrazione
Les points communs aux deux plans sont les solutions du système de deux équations dans trois inconnues. Si $\operatorname{rk} A = 2$, alors aussi $\operatorname{rk} (A \mid b) = 2$, puisque la matrice augmentée a deux lignes ; par le **Théorème de Rouché-Capelli**, les solutions dépendent alors du paramètre $3 - 2 = 1$ et forment une ligne. Si $\operatorname{rk} A = 1$, les deux lignes de $A$ sont proportionnelles, de sorte que les vecteurs normaux sont parallèles. Dans ce cas, si $\operatorname{rk} (A \mid b) = 2$ le système n’a pas de solutions et que les plans sont disjoints ; si $\operatorname{rk} (A \mid b) = 1$ la deuxième équation est un multiple du premier et que les deux plans coïncident.
:::
::::

:::richiamo{titolo="Théorème de Rouché-Capelli"}
Soit $Ax = b$ un système linéaire dans les inconnues de $n$. Le système a des solutions si et seulement si $\operatorname{rk} A = \operatorname{rk} (A \mid b)$ ; dans ce cas, les solutions dépendent de paramètres libres de $n - \operatorname{rk} A$.
:::

::::teorema{#posizione-retta-piano titolo="Position relative d’une droite et d’un plan"}
Soit $r$ la droite $P = P_0 + t\,\vec{v}$ et $\pi$ le plan $ax + by + cz + d = 0$, avec le vecteur normal $\vec{n} = (a, b, c)$.

- Si $\vec{n} \cdot \vec{v} \neq 0$, la droite et le plan sont **entre les deux** en un seul point.
- Si $\vec{n} \cdot \vec{v} = 0$ et $P_0 \notin \pi$, la droite est parallèle au plan et n’a pas de points communs avec lui.
- Si $\vec{n} \cdot \vec{v} = 0$ et $P_0 \in \pi$, la droite est contenue dans le plan.

Le critère exige un produit scalaire unique. Dans le cas d’intersecting, le point commun est trouvé en remplaçant les équations paramétriques par l’équation du plan. Pour $r : P = (1 + t,\ 2t,\ -1 + t)$ et $\pi : x - y + 2z = 1$, nous avons $\vec{n} \cdot \vec{v} = (1, -1, 2) \cdot (1, 2, 1) = 1 \neq 0$ ; la substitution donne $t - 1 = 1$, donc $t = 2$ et le point commun est $(3, 4, 1)$.

:::dimostrazione
Soit $P_0 = (x_0, y_0, z_0)$. Substituer les coordonnées de $P_0 + t\,\vec{v}$ dans l’équation du plan donne l’équation linéaire dans le $t$ inconnu
$$
(\vec{n} \cdot \vec{v})\, t + (a x_0 + b y_0 + c z_0 + d) = 0 .
$$
Si $\vec{n} \cdot \vec{v} \neq 0$ l’équation a une solution unique, donc la droite et le plan ont un seul point commun. Si $\vec{n} \cdot \vec{v} = 0$ l’équation se réduit à $a x_0 + b y_0 + c z_0 + d = 0$, ce qui ne dépend pas de $t$. Si $P_0 \in \pi$ cette égalité est vraie, donc chaque point de la droite se trouve dans le plan ; si $P_0 \notin \pi$ il est faux, donc aucun point de la droite se trouve dans le plan.
:::
::::

## Positions relatives de deux droites

:::definizione{#rette-sghembe titolo="Droites coplanaires et droites non coplanaires"}
Deux droites dans l’espace sont appelées **coplanaire** s’il existe un plan contenant les deux, et **non coplanaires** autrement. Deux droites coplanaires sont *entre les deux* si elles ont un seul point en commun, et *parallèle* si elles ont des vecteurs de direction parallèles ; deux droites parallèles avec un point en commun coïncident. Deux droites de skew n’ont pas de points communs et ne sont pas parallèles, situation qui ne se produit pas dans le plan. L’axe $x$ et la droite avec les équations $x = 0$, $z = 1$ sont biaisés, car ils n’ont pas de points communs (sur le premier $z = 0$, sur le second $z = 1$) et leurs vecteurs de direction $(1, 0, 0)$ et $(0, 1, 0)$ ne sont pas parallèles.
:::

::::teorema{#criterio-complanarita-rette titolo="Critère de coplanarité de deux droites"}
Soit $r$ passer par $A$ avec le vecteur direction $\vec{v}$ et $s$ la droite passant par $B$ avec le vecteur direction $\vec{w}$. Les droites $r$ et $s$ sont coplanaires si et seulement si
$$
\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = 0 ,
$$
c’est-à-dire si et seulement si le déterminant de la matrice dont les lignes sont les composants de $\overrightarrow{AB}$, $\vec{v}$ et $\vec{w}$ est zéro. Le critère établit avec un déterminant de l’ordre $3$ si deux droites sont biaisées, sans chercher les points communs.

:::dimostrazione
Si $\vec{v}$ et $\vec{w}$ sont parallèles, le produit vectoriel $\vec{v} \times \vec{w}$ est nul et donc le produit triple scalaire est nul ; d’autre part, deux droites parallèles sont coplanaires, donc dans ce cas l’équivalence est maintenue. Maintenant, laissez $\vec{v}$ et $\vec{w}$ être non parallèles. Si les droites sont dans un plan $\pi$, les vecteurs $\overrightarrow{AB}$, $\vec{v}$, $\vec{w}$ sont parallèles à $\pi$, donc ils sont coplanaires et leur triple produit scalaire est zéro par le **critère de coplanarité** pour les vecteurs. Inversement, supposons que le produit triple scalaire est zéro et que $\pi$ soit le plan à travers $A$ avec le vecteur normal $\vec{n} = \vec{v} \times \vec{w}$, ce qui est non nul. L’avion contient $r$, puisque $A \in \pi$ et $\vec{n} \cdot \vec{v} = 0$. Le plan contient également $B$, puisque $\vec{n} \cdot \overrightarrow{AB} = 0$, et puisque $\vec{n} \cdot \vec{w} = 0$, il contient toute la droite $s$ par le théorème sur la position relative d’une droite et d’un plan. Les droites sont donc coplanaires.
:::
::::

:::richiamo{titolo="Critère de coplanarité pour trois vecteurs"}
Trois vecteurs $\vec{u}$, $\vec{v}$, $\vec{w}$ dans l’espace sont coplanaires si et seulement si $\vec{u} \cdot (\vec{v} \times \vec{w}) = 0$.
:::

:::osservazione{#classificazione-due-rette titolo="Déterminer la position relative de deux droites"}
Si l’une des droites est donnée en forme cartésienne, d’abord calculer un point et un vecteur de direction de celui-ci. La classification nécessite alors deux vérifications.

- Si $\vec{v}$ et $\vec{w}$ sont parallèles, les droites sont **parallèle** ; elles coïncident si $B \in r$.
- Si $\vec{v}$ et $\vec{w}$ ne sont pas parallèles et $\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = 0$, les droites sont **entre les deux**, et le point commun est trouvé en résolvant le système $A + t\,\vec{v} = B + u\,\vec{w}$ dans les inconnues $t$ et $u$.
- Si $\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) \neq 0$, les droites sont **non coplanaires**.
:::

:::esempio
Soit $r : P = (t,\ 1 + t,\ 1)$, avec $A = (0, 1, 1)$ et $\vec{v} = (1, 1, 0)$, et $s : P = (1,\ u,\ 2u)$, avec $B = (1, 0, 0)$ et $\vec{w} = (0, 1, 2)$. Les vecteurs de direction ne sont pas parallèles et $\vec{v} \times \vec{w} = (2, -2, 1)$. Comme $\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = (1, -1, -1) \cdot (2, -2, 1) = 3 \neq 0$, les droites sont **non coplanaires**. La droite $s' : P = (2,\ 2 + u,\ -1 + 2u)$, parallèle à $s$ et passant par $B' = (2, 2, -1)$, donne à la place $\overrightarrow{AB'} \cdot (\vec{v} \times \vec{w}) = (2, 1, -2) \cdot (2, -2, 1) = 0$, donc $r$ et $s'$ sont **entre les deux**. Le système $t = 2$, $1 + t = 2 + u$, $1 = -1 + 2u$ a la solution $t = 2$, $u = 1$, et le point commun est $(2, 3, 1)$.
:::

## Angles entre droites et plans

Les angles sont calculés avec le produit scalaire de la direction et les vecteurs normaux, et l’angle aigu ou droit est toujours choisi.

:::definizione{#angolo-tra-rette titolo="Angle entre deux droites"}
Soient $r$ et $s$ deux droites avec des vecteurs de direction $\vec{v}$ et $\vec{w}$. L’**angle** entre $r$ et $s$ est le nombre $\theta \in \left[0, \dfrac{\pi}{2}\right]$ tel que
$$
\cos\theta = \frac{|\vec{v} \cdot \vec{w}|}{\|\vec{v}\|\, \|\vec{w}\|} .
$$
La valeur absolue est nécessaire car le vecteur directionnel est défini jusqu’à signer, et remplacer $\vec{v}$ par $-\vec{v}$ fait tourner l’angle entre les vecteurs dans son supplément. La définition s’applique également aux droites de calage. Pour $\vec{v} = (1, 1, 0)$ et $\vec{w} = (1, 0, 0)$, nous avons $\cos\theta = \dfrac{1}{\sqrt{2}}$, donc $\theta = \dfrac{\pi}{4}$.
:::

:::definizione{#angolo-retta-piano titolo="Angle entre une droite et un plan"}
Soit $r$ une droite avec le vecteur direction $\vec{v}$ et $\pi$ un plan avec le vecteur normal $\vec{n}$. L’**angle** entre $r$ et $\pi$ est l’angle $\theta \in \left[0, \dfrac{\pi}{2}\right]$ entre $r$ et sa projection orthogonale sur $\pi$, avec $\theta = \dfrac{\pi}{2}$ si $r$ est perpendiculaire à $\pi$. Puisque $\vec{n}$ est orthogonale par rapport au plan, l’angle entre $r$ et la direction de $\vec{n}$ est $\dfrac{\pi}{2} - \theta$, donc
$$
\sin\theta = \frac{|\vec{v} \cdot \vec{n}|}{\|\vec{v}\|\, \|\vec{n}\|} .
$$
La formule contient le *sinus*, car le produit scalaire mesure l’angle avec la normale. Pour $\vec{v} = (1, 0, 1)$ et le plan $x + y = 2$, avec $\vec{n} = (1, 1, 0)$, nous avons $\sin\theta = \dfrac{1}{2}$, donc $\theta = \dfrac{\pi}{6}$.

::grafico{f="0.5*x" vettori="0,0,0,2,n;0,0,2.4,1.2" etichette="1.0,0.85,v;1.3,0.2,θ;0.2,1.3,π/2 − θ;3,-0.4,π;-2.6,-1,r" xmin=-3 xmax=3.4 ymin=-1.6 ymax=2.5 uguale=1 nomi="x,z" titolo="Section par le plan $y = 0$ du plan $\pi : z = 0$ et de la droite $r$ par l’origine avec $\vec{v} = (2, 0, 1)$ : forme $r$ avec $\pi$ l’angle $\theta$ et avec $\vec{n} = (0, 0, 1)$ l’angle $\dfrac{\pi}{2} - \theta$"}

:::

:::definizione{#angolo-tra-piani titolo="Angle entre deux plans"}
Soient $\pi_1$ et $\pi_2$ soient deux plans avec des vecteurs normaux $\vec{n}_1$ et $\vec{n}_2$. L’**angle** entre $\pi_1$ et $\pi_2$ est le nombre $\theta \in \left[0, \dfrac{\pi}{2}\right]$ tel que
$$
\cos\theta = \frac{|\vec{n}_1 \cdot \vec{n}_2|}{\|\vec{n}_1\|\, \|\vec{n}_2\|} .
$$
Si les plans se croisent, la section par un plan perpendiculaire à la droite commune les montre comme deux droites, et les vecteurs normaux comme deux vecteurs orthogonaux à ces droites ; par conséquent, l’angle entre les normales est égal à l’angle entre les deux droites de la section. Pour $\pi_1 : x - y = 0$ et $\pi_2 : y - z = 0$, nous avons $|\vec{n}_1 \cdot \vec{n}_2| = |(1, -1, 0) \cdot (0, 1, -1)| = 1$ et $\|\vec{n}_1\| = \|\vec{n}_2\| = \sqrt{2}$, donc $\cos\theta = \dfrac{1}{2}$ et $\theta = \dfrac{\pi}{3}$.

::grafico{f="x" vettori="0,0,0,1.8,n₁;0,0,-1.27,1.27,n₂" etichette="2.7,-0.4,π₁;2.1,2.5,π₂;0.6,0.22,θ;-0.35,1.05,θ" xmin=-2.4 xmax=3 ymin=-1.2 ymax=2.8 uguale=1 nomi="x,z" titolo="Section par le plan $y = 0$ des plans $\pi_1 : z = 0$ et $\pi_2 : x - z = 0$, qui se croisent le long de l’axe $y$ : les traces forment l’angle $\theta = \dfrac{\pi}{4}$, le même angle formé par les vecteurs normaux $\vec{n}_1 = (0, 0, 1)$ et $\vec{n}_2 = (-1, 0, 1)$"}

:::

:::osservazione{#parallelismo-perpendicolarita titolo="Parallélisme et perpendicularité"}
Les conditions de parallélisme et de perpendiculaire peuvent être déterminées à partir de la direction et des vecteurs normaux.

- Une droite $r$ est parallèle au plan $\pi$ si et seulement si $\vec{v} \cdot \vec{n} = 0$, et est perpendiculaire à $\pi$ si et seulement si $\vec{v}$ et $\vec{n}$ sont parallèles.
- Deux plans sont parallèles si et seulement si $\vec{n}_1$ et $\vec{n}_2$ sont parallèles, et perpendiculaires si et seulement si $\vec{n}_1 \cdot \vec{n}_2 = 0$.
- Deux droites sont perpendiculaires si et seulement si $\vec{v} \cdot \vec{w} = 0$, même lorsqu’elles sont biaisées.

Ces conditions sont utilisées pour écrire des équations de droites et de plans soumis à des contraintes données. La droite passant par $P_0$ perpendiculairement au plan $\pi$ a un vecteur de direction $\vec{n}$, et le plan passant par $P_0$ perpendiculairement à la droite $r$ a un vecteur normal $\vec{v}$.
:::

## Distances

::::teorema{#distanza-punto-piano titolo="Distance d’un point à un plan"}
Soit $P_1 = (x_1, y_1, z_1)$ un point et $\pi : ax + by + cz + d = 0$ un plan. La distance entre $P_1$ et $\pi$, c’est-à-dire la distance minimale entre $P_1$ et les points de $\pi$, est
$$
d(P_1, \pi) = \frac{|a x_1 + b y_1 + c z_1 + d|}{\sqrt{a^2 + b^2 + c^2}} ,
$$
et le minimum est atteint au pied $H$ de la perpendiculaire à $\pi$ tiré de $P_1$. La formule est l’analogue de celle pour la distance d’un point à une droite dans le plan : dans le numérateur, les coordonnées du point sont remplacées dans le côté gauche de l’équation, dans le dénominateur il y a la norme du vecteur normal. Pour $P_1 = (2, 1, -1)$ et $\pi : x + 2y + 2z - 6 = 0$, nous obtenons $d = \dfrac{|2 + 2 - 2 - 6|}{3} = \dfrac{4}{3}$.

::grafico{f="2-x" vettori="3,-1,4,0,n;3,-1,3,3,P₀P₁" segmenti="3,3,1,1" punti="3,-1,pieno;1,1,pieno,H;3,3,pieno,P₁" etichette="-0.6,2.2,π;2.5,-1.35,P₀" xmin=-1 xmax=4.6 ymin=-1.8 ymax=3.6 uguale=1 nomi="x,z" titolo="Section par le plan $y = 0$ du plan $\pi : x + z = 2$ et du point $P_1 = (3, 0, 3)$ : la distance $\|\overrightarrow{H P_1}\| = 2\sqrt{2}$ est la valeur absolue de la composante de $\overrightarrow{P_0 P_1}$ le long de $\vec{n} = (1, 0, 1)$"}

:::dimostrazione
Soient $\vec{n} = (a, b, c)$ et $H$ le point où la droite passant par $P_1$ avec le vecteur direction $\vec{n}$ rencontre $\pi$ ; ce point existe et est unique par le théorème sur la position relative d’une droite et d’un plan, puisque $\vec{n} \cdot \vec{n} \neq 0$. Pour chaque $Q \in \pi$, le vecteur $\overrightarrow{HQ}$ est orthogonal à $\vec{n}$, alors que $\overrightarrow{H P_1}$ est parallèle à $\vec{n}$, d’où le **Théorème de Pythagore**
$$
\|\overrightarrow{Q P_1}\|^2 = \|\overrightarrow{H P_1}\|^2 + \|\overrightarrow{Q H}\|^2 \geq \|\overrightarrow{H P_1}\|^2 ,
$$
avec égalité uniquement pour $Q = H$. La distance est donc $\|\overrightarrow{H P_1}\|$. Maintenant, laissez $P_0$ être un point de $\pi$. Puisque $\overrightarrow{P_0 P_1} = \overrightarrow{P_0 H} + \overrightarrow{H P_1}$ et $\overrightarrow{P_0 H}$ sont orthogonaux à $\vec{n}$, nous avons $\vec{n} \cdot \overrightarrow{P_0 P_1} = \vec{n} \cdot \overrightarrow{H P_1}$, et ce dernier produit est égal à $\pm \|\vec{n}\|\, \|\overrightarrow{H P_1}\|$ parce que les deux vecteurs sont parallèles. Donc
$$
d(P_1, \pi) = \frac{|\vec{n} \cdot \overrightarrow{P_0 P_1}|}{\|\vec{n}\|} .
$$
Enfin, $P_0$ satisfait à l’équation du plan, donc $a x_0 + b y_0 + c z_0 = -d$ et $\vec{n} \cdot \overrightarrow{P_0 P_1} = a x_1 + b y_1 + c z_1 + d$, qui donne la formule.
:::
::::

::::teorema{#distanza-punto-retta titolo="Distance d’un point à une droite"}
Soit $r$ passer par $A$ avec le vecteur direction $\vec{v}$ et $P$ un point. La distance entre $P$ et $r$ est
$$
d(P, r) = \frac{\|\overrightarrow{AP} \times \vec{v}\|}{\|\vec{v}\|} .
$$
On trouve aussi le pied $H$ de la perpendiculaire, en croisant $r$ avec le plan par $P$ orthogonal à $r$, et calcule $\|\overrightarrow{HP}\|$ ; cette deuxième méthode donne également la projection de $P$ sur $r$. Pour $A = (1, 0, 0)$, $\vec{v} = (1, 2, 2)$ et $P = (2, 2, -1)$, nous avons $\overrightarrow{AP} \times \vec{v} = (1, 2, -1) \times (1, 2, 2) = (6, -3, 0)$, avec la norme $3\sqrt{5}$, et puisque $\|\vec{v}\| = 3$, la distance est $\sqrt{5}$.

::grafico{f="1+0*x" area="((x+2)/2+1+3-abs((x+2)/2+1-3))/2;(x/2+2+abs(x/2))/2;-2;4" vettori="-2,1,0,1,v;-2,1,2,3" segmenti="2,3,2,1" punti="-2,1,pieno;2,1,pieno,H;2,3,pieno,P" etichette="4.3,0.55,r;-0.6,2.2,AP;-2.6,1.2,A" xmin=-2.8 xmax=4.8 ymin=-0.6 ymax=3.6 uguale=1 titolo="Dans le plan $z = 0$, on considère la droite $r$ passant par $A = (-2, 1, 0)$ avec $\vec{v} = (2, 0, 0)$ et le point $P = (2, 3, 0)$. Le parallélogramme engendré par $\vec{v}$ et $\overrightarrow{AP}$ a pour base $\|\vec{v}\| = 2$ et pour hauteur $d(P, r) = \|\overrightarrow{HP}\| = 2$"}

:::dimostrazione
Placez les vecteurs $\vec{v}$ et $\overrightarrow{AP}$ au point $A$. Le parallélogramme qu’ils déterminent a la surface $\|\overrightarrow{AP} \times \vec{v}\|$, par la signification géométrique du produit vectoriel. La même surface est le produit de la base et de la hauteur : la base est le côté $\vec{v}$, de la longueur $\|\vec{v}\|$, qui se trouve sur $r$, et la hauteur par rapport à cette base est la distance de $P$ à la droite $r$. La division de l’aire par $\|\vec{v}\|$ donne la formule.
:::
::::

:::osservazione{#distanze-tra-rette-e-piani titolo="Distances entre droites et plans"}
Les autres distances se réduisent aux deux formules précédentes.

- Deux plans parallèles ont une distance égale à la distance entre n’importe quel point de l’un d’eux et l’autre. Si les équations ont les mêmes coefficients, $ax + by + cz + d_1 = 0$ et $ax + by + cz + d_2 = 0$, la distance est $\dfrac{|d_1 - d_2|}{\sqrt{a^2 + b^2 + c^2}}$.
- La distance entre une droite et un plan parallèle est égale à la distance entre n’importe quel point de la droite et le plan.
- Deux droites parallèles ont une distance égale à la distance d’un point de l’une à l’autre.
- Les droites et les plans qui ont des points en commun ont la distance $0$.

Les plans $x + 2y - 2z - 3 = 0$ et $x + 2y - 2z + 6 = 0$ ont une distance $\dfrac{|-3 - 6|}{3} = 3$. Le cas restant est celui des droites de broche, dont la distance est positive et est calculée avec le théorème sur la perpendiculaire commune.
:::

## Projections orthogonales et symétriques de points

:::definizione{#proiezione-punto-piano titolo="Projection orthogonale d’un point sur un plan"}
Soit $P$ un point et $\pi : ax + by + cz + d = 0$ un plan avec le vecteur normal $\vec{n}$. La **projection orthogonale** de $P$ sur $\pi$ est le point $H \in \pi$ de telle sorte que $\overrightarrow{HP}$ soit parallèle à $\vec{n}$, c’est-à-dire le pied de la perpendiculaire à $\pi$ tiré de $P$. Pour le trouver, intersecter $\pi$ avec la droite $P + t\,\vec{n}$ ; résoudre l’équation dans $t$ donne
$$
H = P - \frac{a x_P + b y_P + c z_P + d}{a^2 + b^2 + c^2}\, \vec{n} .
$$
Pour $P = (3, 1, 2)$ et $\pi : x + y + z = 0$, la droite $(3 + t,\ 1 + t,\ 2 + t)$ correspond au plan lorsque $6 + 3t = 0$, c’est-à-dire pour $t = -2$, donc $H = (1, -1, 0)$.
:::

:::definizione{#punto-simmetrico titolo="Symétrique d’un point"}
La **réflexion** d’un point $P$ par rapport à un plan, ou à une droite, est le point $P'$ de telle sorte que la projection orthogonale $H$ de $P$ soit le point médian du segment $P P'$. La formule du point médian suit
$$
P' = 2H - P ,
$$
lorsque l’opération est effectuée sur les coordonnées. La réflexion par rapport à un point $C$ est obtenue avec la même formule, avec $H = C$. Dans le cas du plan $x + y + z = 0$ et de $P = (3, 1, 2)$, nous avons $H = (1, -1, 0)$, donc $P' = (2, -2, 0) - (3, 1, 2) = (-1, -3, -2)$ ; comme un contrôle, $\overrightarrow{P P'} = (-4, -4, -4)$ est parallèle à $\vec{n}$.

::grafico{f="1+0*x" segmenti="1,3,1,-1" vettori="-1.5,1,-1.5,2.2,n" punti="1,3,pieno,P;1,1,pieno,H;1,-1,pieno,P′" etichette="2.6,1.25,π" xmin=-2.5 xmax=3 ymin=-1.6 ymax=3.6 uguale=1 nomi="x,z" titolo="Section par le plan $y = 0$ du plan $\pi : z = 1$ et du point $P = (1, 0, 3)$ : la projection orthogonale $H = (1, 0, 1)$ est le point médian du segment $P P'$, avec $P' = (1, 0, -1)$"}

:::

:::osservazione{#proiezione-punto-retta titolo="Projection orthogonale d’un point sur une droite"}
La projection orthogonale de $P$ sur la droite $r : A + t\,\vec{v}$ est le point $H \in r$ de telle sorte que $\overrightarrow{HP}$ est orthogonale à $\vec{v}$. Il y a deux méthodes pour le trouver.

- Intersecter $r$ avec le plan à travers $P$ qui a le vecteur normal $\vec{v}$.
- Impose $\left( P - A - t\,\vec{v} \right) \cdot \vec{v} = 0$, qui donne $t = \dfrac{\overrightarrow{AP} \cdot \vec{v}}{\|\vec{v}\|^2}$, et remplace la valeur de $t$ dans les équations de $r$.

Pour la droite $r$ avec les équations paramétriques $x = 1 + t$, $y = t$, $z = -t$, avec $A = (1, 0, 0)$ et $\vec{v} = (1, 1, -1)$, et pour le point $P = (2, 3, 1)$, nous avons $\overrightarrow{AP} = (1, 3, 1)$ et $\overrightarrow{AP} \cdot \vec{v} = 1 + 3 - 1 = 3 = \|\vec{v}\|^2$, donc $t = 1$, $H = (2, 1, -1)$ et la réflexion de $P$ par rapport à $r$ est $P' = (2, -1, -3)$. En outre, $d(P, r) = \|\overrightarrow{HP}\| = \|(0, 2, 2)\| = 2\sqrt{2}$.
:::

:::osservazione{#proiezione-retta-piano titolo="Projection orthogonale d’une droite sur un plan"}
Soit $r$ une droite non perpendiculaire au plan $\pi$. Les projections orthogonales des points de $r$ sur $\pi$ forment une droite, l’intersection de $\pi$ avec le plan qui contient $r$ et est perpendiculaire à $\pi$. Le plan qui contient $r$ et qui est perpendiculaire à $\pi$ est déterminé avec le crayon des plans avec l’axe $r$. Sinon, projetez deux points de $r$ ; si $r$ rencontre $\pi$, il est pratique de choisir comme premier point le point d’intersection, qui coïncide avec sa propre projection. Si $r$ est perpendiculaire à $\pi$, la projection est le seul point d’intersection. Sur le plan $z = 0$, la projection est obtenue en réglant la troisième coordonnée à zéro, donc la droite $(1 + t,\ t,\ 2t)$ projette sur la droite $(1 + t,\ t,\ 0)$.
:::

## Faisceaux de plans

:::definizione{#fascio-di-piani titolo="Faisceau de plans"}
Le **faisceau de plans sécants** avec l’axe $r$ est l’ensemble de tous les plans contenant la droite $r$. Le **faisceau de plans parallèles** est l’ensemble de plans parallèles à un plan donné $ax + by + cz + d = 0$, c’est-à-dire des plans $ax + by + cz + k = 0$ pour $k \in \mathbb{R}$. Les crayons sont utilisés pour écrire le plan qui contient une droite donnée et satisfait une autre condition, comme passer par un point ou être parallèle à une droite.

::grafico{f="0.5*x;-x;3*x" punti="0,0,pieno" xmin=-2.5 xmax=2.5 ymin=-2.5 ymax=2.5 uguale=1 nomi="x,z" titolo="Section par le plan $y = 0$ de trois plans du crayon dont l’axe est l’axe $y$ : chaque plan du crayon apparaît comme une droite à travers l’origine, le point où la section rencontre l’axe"}

:::

::::teorema{#piani-per-una-retta titolo="Plans contenant une droite"}
Soit $r$ la droite avec les équations cartésiennes $a_1 x + b_1 y + c_1 z + d_1 = 0$ et $a_2 x + b_2 y + c_2 z + d_2 = 0$, avec les vecteurs normaux non parallèles $\vec{n}_1$ et $\vec{n}_2$. Les plans contenant $r$ sont exactement les plans avec équation
$$
\lambda\, (a_1 x + b_1 y + c_1 z + d_1) + \mu\, (a_2 x + b_2 y + c_2 z + d_2) = 0, \qquad (\lambda, \mu) \neq (0, 0) .
$$
Pour trouver le plan du crayon qui satisfait une autre condition, imposer la condition sur l’équation, obtenir une équation linéaire homogène en $\lambda$ et $\mu$ ; la paire $(\lambda, \mu)$ est déterminée jusqu’à un facteur. Poser $\lambda = 1$ à partir du début exclut le second plan, qui correspond à $\lambda = 0$. Pour la droite $x - y = 0$, $z - 1 = 0$ et le point $P = (1, 0, 0)$, la substitution donne $\lambda - \mu = 0$ ; avec $\lambda = \mu = 1$, nous obtenons le plan $x - y + z - 1 = 0$.

:::dimostrazione
L’équation du crayon a un coefficient vecteur $\lambda\,\vec{n}_1 + \mu\,\vec{n}_2$, qui est non nul puisque $\vec{n}_1$ et $\vec{n}_2$ sont linéairement indépendants et $(\lambda, \mu) \neq (0, 0)$ ; d’où l’équation représente un plan. Chaque point de $r$ fait disparaître $a_1 x + b_1 y + c_1 z + d_1$ et $a_2 x + b_2 y + c_2 z + d_2$, donc leur combinaison disparaît, et le plan contient $r$. Inversement, laissez $\sigma$ être un plan contenant $r$, avec le vecteur normal $\vec{n}$. Puisque $\sigma$ contient $r$, le vecteur $\vec{n}$ est orthogonal au vecteur direction $\vec{v}$ de $r$. Les vecteurs orthogonaux à $\vec{v}$ forment un sous-espace de dimension $2$, le complément orthogonal de $\langle \vec{v} \rangle$, qui contient les vecteurs indépendants $\vec{n}_1$ et $\vec{n}_2$ et est donc couvert par eux ; donc $\vec{n} = \lambda\,\vec{n}_1 + \mu\,\vec{n}_2$ pour le $\lambda$, $\mu$ approprié pas les deux zéro. Le plan du crayon avec ces coefficients et le plan $\sigma$ ont le même vecteur normal et les deux passent par un point $P_0$ de $r$, donc ils sont le même plan, par la définition du plan à travers un point orthogonal à un vecteur.
:::
::::

:::esempio{titolo="Plan contenant une droite et perpendiculaire à un plan"}
Nous recherchons le plan qui contient la droite $r$ avec les équations $x + z - 1 = 0$, $y - 2 = 0$ et est perpendiculaire au plan $\pi : x + y + 2z = 0$. Le faisceau d’axe $r$ est donné par $\lambda\,(x + z - 1) + \mu\,(y - 2) = 0$, de vecteur normal $(\lambda, \mu, \lambda)$. La perpendicularité à $\pi$ nécessite $(\lambda, \mu, \lambda) \cdot (1, 1, 2) = 3\lambda + \mu = 0$, donc on peut choisir $\lambda = 1$, $\mu = -3$, et le plan requis est
$$
x - 3y + z + 5 = 0 .
$$
L’intersection de ce plan avec $\pi$ est la projection orthogonale de $r$ sur $\pi$.
:::

## Distance et perpendiculaire commune à deux droites non coplanaires

::::teorema{#perpendicolare-comune titolo="Perpendiculaire commune à deux droites non coplanaires"}
Soient $r : A + t\,\vec{v}$ et $s : B + u\,\vec{w}$ deux droites non coplanaires. Il existe une seule et même droite qui correspond à la fois à $r$ et $s$ et est perpendiculaire aux deux, appelée **fréquent perpendiculaire** ou **droite de distance minimale**. Si $H \in r$ et $K \in s$ sont les points où il rencontre les deux droites, alors pour chaque $P \in r$ et $Q \in s$
$$
\|\overrightarrow{PQ}\| \geq \|\overrightarrow{HK}\| ,
$$
avec égalité uniquement pour $P = H$ et $Q = K$. La distance entre $r$ et $s$ est donc $d(r, s) = \|\overrightarrow{HK}\|$. Pour trouver $H$ et $K$, écrivez-les comme points génériques des deux droites et imposez que $\overrightarrow{HK}$ soit orthogonale à $\vec{v}$ et à $\vec{w}$.

::grafico{f="0.5*x;-x" punti="0,0,pieno" etichette="0.25,0.4,H et K;2.2,1.45,r;-2.2,2.6,s" xmin=-2.6 xmax=2.8 ymin=-2.6 ymax=3 uguale=1 titolo="Les droites de broche $r : y = \dfrac{x}{2},\ z = 0$ et $s : y = -x,\ z = 2$ vues d’en haut : les projections sur le plan $z = 0$ se rencontrent à l’origine, sur laquelle les projets perpendiculaires communs, le segment de l’axe $z$ de $H = (0, 0, 0)$ à $K = (0, 0, 2)$"}

:::dimostrazione
Soit $H = A + t\,\vec{v}$ et $K = B + u\,\vec{w}$, de sorte que $\overrightarrow{HK} = \overrightarrow{AB} + u\,\vec{w} - t\,\vec{v}$. Les conditions $\overrightarrow{HK} \cdot \vec{v} = 0$ et $\overrightarrow{HK} \cdot \vec{w} = 0$ forment le système linéaire dans les inconnues $t$ et $u$
$$
\begin{cases}
(\vec{v} \cdot \vec{v})\, t - (\vec{v} \cdot \vec{w})\, u = \overrightarrow{AB} \cdot \vec{v} \\[4pt]
(\vec{v} \cdot \vec{w})\, t - (\vec{w} \cdot \vec{w})\, u = \overrightarrow{AB} \cdot \vec{w}
\end{cases}
$$
dont le déterminant est $(\vec{v} \cdot \vec{w})^2 - \|\vec{v}\|^2 \|\vec{w}\|^2$. Les droites sont biaisées, de sorte que $\vec{v}$ et $\vec{w}$ ne sont pas parallèles et par l’**Inégalité de Cauchy-Schwarz** le déterminant est non nul. Le système a donc une solution unique, et les points $H$, $K$ sont distincts parce que les droites n’ont pas de points communs ; la droite $HK$ est donc la seule droite qui rencontre les deux et est perpendiculaire aux deux. Maintenant, laissez $P = A + t'\,\vec{v}$ et $Q = B + u'\,\vec{w}$ être deux points des deux droites. On a
$$
\overrightarrow{PQ} = \overrightarrow{HK} + \left[ (u' - u)\, \vec{w} - (t' - t)\, \vec{v} \right] ,
$$
et le vecteur $(u' - u)\, \vec{w} - (t' - t)\, \vec{v}$ est orthogonal à $\overrightarrow{HK}$, puisqu’il s’agit d’une combinaison de $\vec{v}$ et $\vec{w}$. Par le **Théorème de Pythagore**
$$
\|\overrightarrow{PQ}\|^2 = \|\overrightarrow{HK}\|^2 + \|(u' - u)\, \vec{w} - (t' - t)\, \vec{v}\|^2 \geq \|\overrightarrow{HK}\|^2 ,
$$
et l’égalité ne tient que si la combinaison est zéro, c’est-à-dire, puisque $\vec{v}$ et $\vec{w}$ sont indépendants, seulement pour $t' = t$ et $u' = u$.
:::
::::

:::richiamo{titolo="Inégalité de Cauchy-Schwarz"}
Pour chaque paire de vecteurs $\vec{v}$, $\vec{w}$ nous avons $|\vec{v} \cdot \vec{w}| \leq \|\vec{v}\|\, \|\vec{w}\|$, avec égalité si et seulement si $\vec{v}$ et $\vec{w}$ sont parallèles.
:::

::::teorema{#distanza-rette-sghembe titolo="Distance entre deux droites non coplanaires"}
Soient $r : A + t\,\vec{v}$ et $s : B + u\,\vec{w}$ deux droites non coplanaires. Alors
$$
d(r, s) = \frac{|\overrightarrow{AB} \cdot (\vec{v} \times \vec{w})|}{\|\vec{v} \times \vec{w}\|} .
$$
La formule donne la distance sans calculer $H$ et $K$. Le numérateur est le triple produit scalaire du critère de coplanarité, de sorte que la formule attribue une distance positive précisément aux droites de brochet. Pour $r : P = (t,\ t,\ 0)$ et $s : P = (1,\ u,\ 2 + u)$, nous avons $\vec{v} \times \vec{w} = (1, 1, 0) \times (0, 1, 1) = (1, -1, 1)$ et $\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = (1, 0, 2) \cdot (1, -1, 1) = 3$, donc $d(r, s) = \dfrac{3}{\sqrt{3}} = \sqrt{3}$.

:::dimostrazione
Soient $H = A + t\,\vec{v}$ et $K = B + u\,\vec{w}$ soient les points de la perpendiculaire commune. Ensuite, $\overrightarrow{AB} = \overrightarrow{HK} + t\,\vec{v} - u\,\vec{w}$, et en prenant le produit scalaire avec $\vec{v} \times \vec{w}$, qui est orthogonal à $\vec{v}$ et à $\vec{w}$, nous obtenons
$$
\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = \overrightarrow{HK} \cdot (\vec{v} \times \vec{w}) .
$$
Le vecteur $\overrightarrow{HK}$ est orthogonal à $\vec{v}$ et à $\vec{w}$, qui sont indépendants, donc il est parallèle à $\vec{v} \times \vec{w}$, et la valeur absolue de leur produit scalaire est $\|\overrightarrow{HK}\|\, \|\vec{v} \times \vec{w}\|$. La division par $\|\vec{v} \times \vec{w}\|$ donne $\|\overrightarrow{HK}\| = d(r, s)$.
:::
::::

:::osservazione{#metodi-retta-minima-distanza titolo="Deux méthodes pour déterminer la perpendiculaire commune"}
- **Méthode des points génériques** : écrire $H = A + t\,\vec{v}$ et $K = B + u\,\vec{w}$, imposer $\overrightarrow{HK} \cdot \vec{v} = 0$ et $\overrightarrow{HK} \cdot \vec{w} = 0$ et résoudre le système en $t$ et $u$. La droite requise est la droite $HK$, et la méthode indique également les points de distance minimale et la distance.
- **Méthode de deux plans** : la perpendiculaire commune a le vecteur de direction $\vec{n} = \vec{v} \times \vec{w}$, donc elle se trouve dans le plan $\alpha$ qui contient $r$ et est parallèle à $\vec{n}$ et dans le plan $\beta$ qui contient $s$ et est parallèle à $\vec{n}$. Le plan $\alpha$ passe par $A$ avec le vecteur normal $\vec{v} \times \vec{n}$, le plan $\beta$ passe par $B$ avec le vecteur normal $\vec{w} \times \vec{n}$, et leurs équations sont les équations cartésiennes de la perpendiculaire commune.
:::

:::esempio{titolo="Perpendiculaire commune"}
Pour les droites $r : P = (t,\ t,\ 0)$ et $s : P = (1,\ u,\ 2 + u)$, les points génériques sont $H = (t, t, 0)$ et $K = (1, u, 2 + u)$, donc $\overrightarrow{HK} = (1 - t,\ u - t,\ 2 + u)$. Les deux conditions d’orthogonalité sont
$$
\begin{cases}
\overrightarrow{HK} \cdot (1, 1, 0) = 1 - 2t + u = 0 \\[4pt]
\overrightarrow{HK} \cdot (0, 1, 1) = 2 - t + 2u = 0
\end{cases}
$$
À partir de la première équation $u = 2t - 1$, et en remplaçant la seconde donne $3t = 0$ ; donc $t = 0$, $u = -1$, $H = (0, 0, 0)$ et $K = (1, -1, 1)$. La droite de distance minimale est $P = (\lambda,\ -\lambda,\ \lambda)$ avec $\lambda \in \mathbb{R}$, et $\|\overrightarrow{HK}\| = \sqrt{3}$ confirme la distance calculée avec la formule.
:::
