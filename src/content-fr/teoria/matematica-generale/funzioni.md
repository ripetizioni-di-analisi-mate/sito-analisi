---
titolo: "Fonctions réelles et modèles économiques"
sommario: "Définir une fonction réelle, déterminer son domaine de définition, tracer sa courbe et étudier les fonctions réciproques et composées. Utiliser des fonctions linéaires, quadratiques, exponentielles et logarithmiques pour décrire la demande, l’offre, les coûts, les recettes et les bénéfices."
---

## Ensembles et intervalles

:::definizione{#insiemi titolo="Ensembles et opérations"}
Un **ensemble** est une collection d’objets appelés éléments. La notation $x \in A$ signifie que $x$ est un élément de $A$ et la notation $A \subseteq B$ que tout élément de $A$ appartient aussi à $B$. Pour deux ensembles $A$ et $B$ :

- la **réunion** $A \cup B$ est formée des éléments qui appartiennent à $A$ ou à $B$,
- l’**intersection** $A \cap B$ est formée des éléments qui appartiennent à la fois à $A$ et à $B$,
- la **différence** $A \setminus B$ est composé des éléments de $A$ qui ne sont pas dans $B$.

Les séries de nombres utilisées dans le cours sont $\mathbb{N} \subseteq \mathbb{Z} \subseteq \mathbb{Q} \subseteq \mathbb{R}$, c’est-à-dire les nombres naturels, les nombres entiers, les nombres rationnels et les nombres réels. Les solutions d’un système d’inégalités forment l’*intersection* des solutions des inégalités individuelles, car elles doivent satisfaire toutes en même temps. Pour la théorie complète des ensembles, voir le sujet sur les ensembles dans l’analyse mathématique 1.
:::

:::definizione{#intervalli titolo="Intervalles"}
Un **intervalle** est un ensemble de nombres réels entre deux paramètres. Pour $a < b$ :
$$
[a, b] = \{x \in \mathbb{R} : a \leq x \leq b\},
\qquad
(a, b) = \{x \in \mathbb{R} : a < x < b\},
$$
et de la même manière $[a, b)$ inclut le paramètre $a$ mais non $b$, et $(a, b]$ inclut $b$ mais pas $a$. Les intervalles non limités sont des rayons tels que $[a, +\infty) = \{x \in \mathbb{R} : x \geq a\}$ et $(-\infty, b) = \{x \in \mathbb{R} : x < b\}$ ; les symboles $\pm\infty$ ne sont pas des nombres, donc ils n’appartiennent jamais à un intervalle. Les quantités produites ou vendues ne sont pas négatives, de sorte que dans les modèles économiques les variables sont généralement en $[0, +\infty)$.
:::

## Fonctions, domaines de définition et courbes représentatives

:::definizione{#funzione titolo="Fonction réelle d’une variable réelle"}
Soit $A \subseteq \mathbb{R}$ et $B \subseteq \mathbb{R}$. Une **fonction** $f : A \to B$ attribue à *chacune* $x \in A$ *un seul et un seul* élément $f(x) \in B$. Le ensemble $A$ est l’**ensemble de définition**, $x$ est la **variable indépendante** et $f(x)$ est l’**image** de $x$. Le ensemble de toutes les images,
$$
f(A) = \{f(x) : x \in A\},
$$
est l’**ensemble image** de la fonction, et il est contenu dans $B$. Par exemple, $f(x) = x^2$, défini sur $\mathbb{R}$, a une image $[0, +\infty)$, car un carré n’est jamais négatif et chaque nombre $y \geq 0$ est le carré de $\sqrt{y}$.
:::

:::definizione{#grafico titolo="Graphique d’une fonction"}
La **courbe** de $f : A \to \mathbb{R}$ est le ensemble de points dans le plan
$$
G_f = \{(x, f(x)) : x \in A\} .
$$
Puisque chaque $x$ ne correspond qu’à une seule valeur, chaque droite verticale $x = x_0$ correspond au graphique *au plus* une fois. Il répond exactement une fois au graphique si $x_0 \in A$ et jamais si $x_0 \notin A$. Pour cette raison, un cercle n’est pas le graphique d’une fonction $y = f(x)$, alors que son demi-cercle supérieur est. Le point $(x_0, y_0)$ appartient au graphique *si et seulement si* $x_0 \in A$ et $y_0 = f(x_0)$. Avec $f(x) = x^2 - 3$, le point $(2, 1)$ appartient au graphique parce que $2^2 - 3 = 1$. Le point $(1, 1)$ n’appartient pas au graphique parce que $1^2 - 3 = -2$.

::grafico{f="sqrt(4-x^2)" curve="2*cos(t),2*sin(t),0,6.29" segmenti="1,-2.6,1,2.6" punti="1,1.732,pieno;1,-1.732,pieno" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda="y = \sqrt{4 - x^2};x^2 + y^2 = 4" titolo="La droite $x = 1$ rencontre le cercle $x^2 + y^2 = 4$ en deux points, de sorte que le cercle n’est pas le graphique d’une fonction ; il rencontre le demi-cercle $y = \sqrt{4 - x^2}$ en un seul point"}

:::

## Monotonie, réciproque et composition

:::definizione{#monotonia titolo="Fonctions croissantes et décroissantes"}
Soit $f$ une fonction définie sur un intervalle $I$. La fonction est **augmentation stricte** sur $I$ si pour tous les $x_1, x_2 \in I$
$$
x_1 < x_2 \implies f(x_1) < f(x_2),
$$
et c’est **strictement décroissante** si $x_1 < x_2$ implique $f(x_1) > f(x_2)$. Avec les inégalités non-strictes, $f(x_1) \leq f(x_2)$ et $f(x_1) \geq f(x_2)$, la fonction est appelée **non diminué** et **non-augmentation**, respectivement. Par exemple, $x^3$ augmente sur $\mathbb{R}$, alors que $\dfrac{1}{x}$ diminue sur $(0, +\infty)$, parce que pour $0 < x_1 < x_2$, nous avons $\dfrac{1}{x_1} > \dfrac{1}{x_2}$.
:::

:::definizione{#iniettiva titolo="Fonction injective"}
Une fonction $f : A \to \mathbb{R}$ est **injective** si différentes valeurs de la variable ont des images différentes :
$$
x_1 \neq x_2 \implies f(x_1) \neq f(x_2) .
$$
Chaque droite horizontale correspond à son graphique en un point *au plus*. Une fonction strictement croissante ou décroissante sur un intervalle est injective car les images de deux valeurs $x_1 < x_2$ sont inégales. La fonction $f(x) = x^2$ n’est *pas* injective sur $\mathbb{R}$, car $f(-2) = f(2) = 4$, alors qu’elle est injective sur $[0, +\infty)$, où elle augmente.
:::

:::definizione{#funzione-inversa titolo="Fonction réciproque"}
Soit le $f : A \to \mathbb{R}$ injecter, avec l’image $f(A)$. La **fonction réciproque** $f^{-1} : f(A) \to A$ attribue à chaque $y \in f(A)$ le $x \in A$ unique tel que $f(x) = y$ :
$$
f^{-1}(y) = x \iff f(x) = y .
$$
Pour le trouver, résolvez l’équation $y = f(x)$ pour $x$. Appliquer $f$ puis $f^{-1}$ retourne la valeur de départ. $f^{-1}(f(x)) = x$ pour chaque $x \in A$ et $f(f^{-1}(y)) = y$ pour chaque $y \in f(A)$. Le graphique de $f^{-1}$, avec la variable à nouveau sur l’axe horizontal, est le reflet du graphique de $f$ sur la droite $y = x$, car le point $(x, y)$ se trouve sur le graphique de $f$ exactement quand $(y, x)$ se trouve sur le graphique de $f^{-1}$.
:::

:::esempio{titolo="Réciproque d’une fonction affine"}
La fonction $f(x) = 2x + 3$ augmente sur $\mathbb{R}$, donc elle est injective, et sa image est $\mathbb{R}$. Le fait de résoudre $y = 2x + 3$ pour $x$ donne
$$
f^{-1}(y) = \frac{y - 3}{2}, \qquad y \in \mathbb{R} .
$$
Comme un chèque, $f(1) = 5$ et $f^{-1}(5) = \dfrac{5 - 3}{2} = 1$. La même procédure, appliquée à la fonction de demande $q = 100 - 4p$, donne la demande inverse $p = 25 - \dfrac{q}{4}$, c’est-à-dire le prix auquel la quantité $q$ est vendue.
:::

:::definizione{#funzione-composta titolo="Fonction composée"}
Soit $f : A \to \mathbb{R}$ et $g : B \to \mathbb{R}$, et soit $x \in A$ tel que $f(x) \in B$. La **Fonction composite** $g \circ f$ applique $f$ d’abord, puis $g$ :
$$
(g \circ f)(x) = g(f(x)) .
$$
Son domaine est composé du $x \in A$ pour lequel $f(x)$ se trouve dans le domaine de $g$. L’ordre de composition est en jeu. Par exemple, avec $f(x) = x + 1$ et $g(x) = x^2$, nous avons $g(f(x)) = (x + 1)^2$ et $f(g(x)) = x^2 + 1$, qui sont des fonctions différentes.
:::

## Fonctions affines

:::definizione{#funzione-lineare titolo="Fonction affine et coefficient directeur"}
Une fonction **linéaire** (plus précisément affine) est une fonction de la forme
$$
f(x) = m x + k, \qquad m, k \in \mathbb{R},
$$
et son graphique est une droite. Le nombre $k = f(0)$ est le **Intercepter**, c’est-à-dire la coordonnée verticale du point où la droite traverse l’axe vertical. Le nombre $m$ est la **pente**. Pour deux valeurs $x_1 \neq x_2$, le rapport entre la variation de $f$ et la variation de la variable est
$$
\frac{f(x_2) - f(x_1)}{x_2 - x_1} = \frac{m x_2 - m x_1}{x_2 - x_1} = m ,
$$
$m$ est donc la variation constante de $f$ pour chaque augmentation d’une unité dans la variable. Si $m > 0$ la fonction augmente, si $m < 0$ elle diminue, si $m = 0$ elle est constante. Dans les modèles économiques, un coût linéaire $C(q) = 200 + 12q$ a une ordonnée à l’origine de $200$, le coût fixe, et une pente de $12$, le coût de chaque unité supplémentaire.

::grafico{f="0.5*x+1" punti="0,1,pieno;2,2,pieno;6,4,pieno" segmenti="2,2,6,2;6,2,6,4" etichette="3.4,1.6,Δx = 4;6.2,3,Δy = 2" xmin=-2 xmax=8 ymin=-1 ymax=6 legenda="y = \dfrac{1}{2}\,x + 1" titolo="Pour $f(x) = \dfrac{1}{2}\,x + 1$, l’ordonnée à l’origine est $1$, et une augmentation $\Delta x = 4$ correspond à $\Delta y = 2$, donc la pente est $\dfrac{2}{4} = \dfrac{1}{2}$"}

:::

:::teorema{#retta-per-due-punti titolo="Droite passant par deux points"}
Soient $(x_1, y_1)$ et $(x_2, y_2)$ soient deux points avec $x_1 \neq x_2$. Il n’y a qu’une seula fonction linéaire dont le graphique passe par les deux :
$$
f(x) = y_1 + m\,(x - x_1),
\qquad
m = \frac{y_2 - y_1}{x_2 - x_1} .
$$
La pente est fixée par les deux points, car elle doit égaler le rapport entre la variation de $y$ et la variation de $x$ ; une fois que $m$ est connu, la droite passant par $(x_1, y_1)$ avec cette pente est unique. Substitut, on vérifie que $f(x_1) = y_1$ et $f(x_2) = y_1 + (y_2 - y_1) = y_2$. Par exemple, la droite à travers $(1, 3)$ et $(4, 9)$ a
$$
m = \frac{9 - 3}{4 - 1} = 2,
\qquad
f(x) = 3 + 2\,(x - 1) = 2x + 1 .
$$
:::

## Fonctions quadratiques

:::teorema{#vertice-parabola titolo="Sommet de la parabole"}
Soit $f(x) = a x^2 + b x + c$ avec $a \neq 0$. Le graphique est une parabole avec un axe vertical et un sommet en point
$$
x_V = -\frac{b}{2a},
\qquad
y_V = f(x_V) = c - \frac{b^2}{4a} .
$$

- Si $a > 0$ la parabole s’ouvre vers le haut et $y_V$ est la **Valeur minimale** de $f$.
- Si $a < 0$ la parabole s’ouvre vers le bas et $y_V$ est la **Valeur maximale** de $f$.

Les formules suivent de remplir le carré :
$$
\begin{aligned}
a x^2 + b x + c
&= a \left( x^2 + \frac{b}{a}\,x \right) + c \\[6pt]
&= a \left( x + \frac{b}{2a} \right)^2 - \frac{b^2}{4a} + c .
\end{aligned}
$$
Le carré $\left( x + \dfrac{b}{2a} \right)^2$ est non négatif et s’annule *uniquement* pour $x = -\dfrac{b}{2a}$ ; par conséquent, pour $a > 0$, la valeur $c - \dfrac{b^2}{4a}$ est la plus petite de $f$. Pour $a < 0$, c’est le plus grand. Les fonctions quadratiques décrivent les revenus et les bénéfices lorsque le prix dépend linéairement de la quantité, et le sommet donne la quantité qui les maximise.

::grafico{f="-x^2+4*x+1" punti="2,5,pieno;-0.236,0,pieno;4.236,0,pieno" segmenti="2,0,2,5" xmin=-2 xmax=6 ymin=-4 ymax=6 titolo="La parabole $f(x) = -x^2 + 4x + 1$ a $a < 0$, donc le sommet $(2, 5)$ est le point maximum ; les zéros sont $2 \pm \sqrt{5}$"}

:::

:::esempio{titolo="Zéros et signe d’une fonction quadratique"}
Les zéros de $f(x) = a x^2 + b x + c$ sont les solutions de l’équation $a x^2 + b x + c = 0$, et ils dépendent du discriminant $\Delta = b^2 - 4ac$.

- Si $\Delta > 0$ il y a deux zéros $x_1 < x_2$, et $f$ a le signe de $a$ en dehors de l’intervalle $[x_1, x_2]$ et le signe opposé à l’intérieur.
- Si $\Delta = 0$ il n’y a qu’un seul zéro, le sommet, et ailleurs $f$ a le signe de $a$.
- Si $\Delta < 0$ il n’y a pas de zéros et $f$ a le signe de $a$ partout.

Pour $f(x) = x^2 - 2x - 3$, nous avons $\Delta = 4 + 12 = 16 > 0$, et les zéros sont $-1$ et $3$. Comme $a = 1 > 0$, la fonction est positive pour $x < -1$ et pour $x > 3$, négative pour $-1 < x < 3$.
:::

## Puissances, exponentielles et logarithmes

:::definizione{#esponenziale titolo="Fonction exponentielle"}
Soit $a > 0$ avec $a \neq 1$. La **fonction exponentielle** avec la base $a$ est
$$
f(x) = a^{x}, \qquad x \in \mathbb{R} .
$$
Il est toujours positif et égal à $1$ à $x = 0$ ; il augmente si $a > 1$ et diminue si $0 < a < 1$. Les propriétés des puissances deviennent $a^{x + y} = a^{x} a^{y}$ et $(a^{x})^{y} = a^{xy}$. La propriété de définition d’un exponentiel est que les incréments égaux dans la variable donnent *ratios* égale des valeurs de la fonction. En effet, $\dfrac{a^{x + 1}}{a^{x}} = a$ pour chaque $x$. Un investissement initial de $1000$ euros gagnant $5\%$ par an, avec des intérêts ajoutés à la fin de chaque année, a une valeur après $t$ ans de $1000 \cdot 1{,}05^{t}$ euros, parce que le solde est multiplié chaque année par $1{,}05$. La base la plus courante dans le calcul est $e \approx 2{,}718$, qui sera définie comme une limite dans le sujet sur les limites.
:::

:::definizione{#logaritmo titolo="Logarithme"}
Soit $a > 0$ avec $a \neq 1$ et $y > 0$. Le **logarithme** à la base $a$ de $y$ est l’exposant auquel $a$ est élevé pour obtenir $y$ :
$$
\log_a y = x \iff a^{x} = y .
$$
La fonction $\log_a$, définie pour $y > 0$, est l’inverse de l’exponentielle avec la base $a$ ; on écrit $\ln$ pour le logarithme à la base $e$. Pour $x, y > 0$, nous avons
$$
\log_a (xy) = \log_a x + \log_a y,
\qquad
\log_a \frac{x}{y} = \log_a x - \log_a y,
\qquad
\log_a x^{k} = k \log_a x ,
$$
et la formule de changement de base $\log_a x = \dfrac{\ln x}{\ln a}$. Le logarithme est utilisé pour trouver un exposant inconnu. Par exemple, l’investissement dans la définition d’une fonction exponentielle double lorsque $1{,}05^{t} = 2$, et en prenant le logarithme des deux côtés donne
$$
t = \frac{\ln 2}{\ln 1{,}05} \approx 14{,}2 \text{ ans} .
$$

::grafico{f="exp(x);log(x)" segmenti="-3,-3,5,5" punti="0,1,pieno;1,0,pieno" xmin=-3 xmax=5 ymin=-3 ymax=5 uguale=1 legenda="y = e^{x};y = \ln x" titolo="Les graphiques de $e^{x}$ et $\ln x$ sont symétriques par rapport à la droite $y = x$, car les deux fonctions sont inverses les unes des autres."}

:::

:::osservazione{#crescita-lineare-esponenziale titolo="Croissance linéaire et croissance exponentielle"}
Pour chaque augmentation d’une unité de la variable, une fonction linéaire se développe par un *Montant* fixe et un exponentiel avec le $a > 1$ de base se développe par un *Pourcentage* fixe. Pour cette raison, à partir d’une certaine valeur de la variable vers l’avant, l’exponentielle dépasse toute fonction linéaire. Les fonctions $1000 \cdot 1{,}05^{t}$ et $1000 + 50\,t$ sont toutes deux égales à $1000$ pour $t = 0$ et $1050$ pour $t = 1$, mais après $40$ ans, la première vaut environ $7040$ euros et la seconde $3000$ euros. Les deux modèles décrivent l’intérêt composé et l’intérêt simple, qui sont abordés dans le sujet des mathématiques financières.

::grafico{f="1000*1.05^x+0*sqrt(x);1000+50*x+0*sqrt(x)" xmin=-5 xmax=45 ymin=-1000 ymax=9000 nomi="t,M" legenda="M = 1000 \cdot 1{,}05^{t};M = 1000 + 50\,t" titolo="Un investissement initial de $1000$ euros gagnant $5\%$ par an augmente exponentiellement avec intérêt composé et linéairement avec intérêt simple"}

:::

## Ensemble de définition naturel

:::definizione{#dominio-naturale titolo="Ensemble de définition naturel"}
Lorsqu’une fonction n’est donnée que par sa formule, son **domaine naturel** est l’ensemble des nombres réels $x$ pour lesquels la formule a du sens. Les conditions à imposer sont les suivantes :

- les dénominateurs ne doivent pas être nuls ;
- le radicande d’une racine d’indice pair doit être positif ou nul,
- Les arguments logarithmiques doivent être strictement positifs.

Lorsqu’il y a plus d’une condition, ils doivent tous tenir en même temps, donc le domaine est l’intersection de leurs ensembles de solutions. Les racines d’indice impair, les exponentielles et les polynômes n’imposent aucune condition.
:::

:::esempio{titolo="Domaine avec racine et logarithme"}
Pour $f(x) = \sqrt{x - 1} + \ln(5 - x)$, la racine carrée nécessite $x - 1 \geq 0$ et le logarithme nécessite $5 - x > 0$. Les deux conditions doivent être remplies.
$$
\begin{cases}
x - 1 \geq 0 \\[4pt]
5 - x > 0
\end{cases}
\iff
\begin{cases}
x \geq 1 \\[4pt]
x < 5
\end{cases}
$$
Par conséquent, le domaine est l’intervalle $[1, 5)$. Le paramètre $1$ appartient au domaine, car $\sqrt{0} = 0$ ; le paramètre $5$ ne l’est pas, parce que $\ln 0$ n’est pas défini.
:::

## Demande, offre et équilibre du marché

:::definizione{#domanda-offerta titolo="Fonctions de demande et d’offre"}
La **fonction de demande** $q_d(p)$ donne la quantité d’un bien que les consommateurs achètent au prix $p$ ; la **fonction d’offre** $q_s(p)$ donne la quantité que les producteurs offrent au même prix. En règle générale, la demande diminue et l’offre augmente, et toutes les variables sont non négatives. En économie, le prix est généralement tracé sur l’axe vertical et la quantité sur l’axe horizontal. La courbe de la demande représente alors la demande inverse, ce qui donne le prix en fonction de la quantité. Le seuil de prix au-dessus duquel les producteurs fournissent le produit satisfait $q_s(p) = 0$. Le prix maximal que les consommateurs sont prêts à payer vérifie $q_d(p) = 0$.
:::

:::definizione{#equilibrio-di-mercato titolo="Équilibre du marché"}
Le marché est en **équilibre** au prix $p^*$ auquel la quantité demandée est égale à la quantité fournie :
$$
q_d(p^*) = q_s(p^*) ,
$$
et la **quantité d’équilibre** est $q^* = q_d(p^*) = q_s(p^*)$. Dans le graphique avec quantité sur l’axe horizontal et prix sur l’axe vertical, le point d’équilibre $(q^*, p^*)$ est l’intersection des courbes de demande et d’offre. Pour un prix supérieur à $p^*$, l’offre dépasse la demande (offre excédentaire). À un prix plus bas, la demande dépasse l’offre (demande excédentaire).
:::

:::esempio{titolo="Équilibre avec demande et offre linéaires"}
La demande inverse et l’offre inverse d’un bien sont $p = 50 - 2q$ et $p = 10 + 3q$, avec $q \geq 0$. À l’équilibre, le prix est le même sur les deux courbes, donc
$$
50 - 2q = 10 + 3q
\iff
5q = 40
\iff
q^* = 8,
\qquad
p^* = 50 - 2 \cdot 8 = 34 .
$$
Le marché se dégage au prix de $34$ euros avec des unités de $8$ échangées. Comme un contrôle, sur la courbe d’alimentation $10 + 3 \cdot 8 = 34$. Au prix de $40$ euros la quantité demandée est $q = \dfrac{50 - 40}{2} = 5$ et la quantité fournie est $q = \dfrac{40 - 10}{3} = 10$, il y a donc une offre excédentaire de $5$.

::grafico{f="50-2*x+0*sqrt(x*(25-x));10+3*x+0*sqrt(x)" punti="8,34,pieno" segmenti="8,0,8,34;0,34,8,34;5,40,10,40" xmin=-2 xmax=18 ymin=-10 ymax=90 nomi="q,p" legenda="p = 50 - 2q;p = 10 + 3q" titolo="La demande et l’offre se croisent au point d’équilibre $(8, 34)$ ; au prix $40$, le segment horizontal entre les deux courbes est l’offre excédentaire, $10 - 5 = 5$ unités"}

:::

## Coût, recettes et bénéfice

:::definizione{#costo-ricavo-profitto titolo="Coût, recettes et bénéfice"}
Pour une entreprise qui produit et vend la quantité $q$ :

- le **Coût total** $C(q)$ est la somme du **Coût fixe** $C(0)$, qui ne dépend pas de $q$, ni du **coût variable** $C(q) - C(0)$ ;
- le **Recettes** est $R(q) = p\,q$, où $p$ est le prix unitaire, constant sous concurrence parfaite ou donné par la demande inverse $p(q)$ ;
- le **Bénéfice** est la différence $\pi(q) = R(q) - C(q)$.

Avec le prix constant $p = 20$ et le coût $C(q) = 200 + 12q$, le bénéfice est $\pi(q) = 20q - 200 - 12q = 8q - 200$. Chaque unité vendue contribue à une marge de $8$ euros. Avec la demande inverse $p = 50 - 2q$ le revenu est $R(q) = (50 - 2q)\,q = 50q - 2q^2$, une fonction quadratique.
:::

:::definizione{#punto-di-pareggio titolo="Seuil de rentabilité"}
La **quantité de seuil de rentabilité** (*point de rentabilité*) est la quantité $q_0$ à laquelle les recettes couvrent exactement les coûts :
$$
R(q_0) = C(q_0), \qquad \text{c’est-à-dire} \qquad \pi(q_0) = 0 .
$$
Avec un prix constant $p$ et une fonction de coût linéaire $C(q) = F + c\,q$, avec $F$ le coût fixe et $c$ le coût variable par unité, et avec $p > c$, l’équation $p\,q = F + c\,q$ donne
$$
q_0 = \frac{F}{p - c} .
$$
Le dénominateur $p - c$ est la marge de chaque unité, et le seuil de rentabilité est atteint lorsque la somme des marges couvre le coût fixe. Avec $F = 200$, $p = 20$ et $c = 12$, nous avons $q_0 = \dfrac{200}{8} = 25$, donc la société fait une perte sous $25$ et un bénéfice au-dessus de cette quantité.

::grafico{f="20*x+0*sqrt(x);200+12*x+0*sqrt(x)" punti="25,500,pieno" segmenti="25,0,25,500" xmin=-5 xmax=45 ymin=-100 ymax=900 nomi="q,€" legenda="R = 20q;C = 200 + 12q" titolo="Les recettes et les coûts se rencontrent au point de rentabilité $q_0 = 25$, où les deux sont égales à $500$ euros"}

:::

:::definizione{#costo-medio titolo="Coût moyen"}
Le **coût moyen** (ou coût unitaire) est le coût total divisé par la quantité produite :
$$
\bar{C}(q) = \frac{C(q)}{q}, \qquad q > 0 .
$$
Pour un coût linéaire $C(q) = F + c\,q$ nous avons $\bar{C}(q) = \dfrac{F}{q} + c$. À mesure que $q$ augmente, le coût fixe est réparti sur un plus grand nombre d’unités, de sorte que le coût moyen diminue et approche le coût variable par unité $c$ sans l’atteindre. Avec $C(q) = 200 + 12q$, le coût moyen est de $32$ euros pour $q = 10$ et $14$ euros pour $q = 100$. Le comportement pour le $q$ grand est décrit avec des limites, et le coût moyen minimum des coûts non linéaires est trouvé avec les dérivées dans le dessin de courbe.

::grafico{f="200/x+12+0*sqrt(x)" asintoti="y=12" punti="10,32,pieno;100,14,pieno" xmin=-20 xmax=180 ymin=-5 ymax=45 nomi="q,C̄" legenda="\bar{C}(q) = \dfrac{200}{q} + 12" titolo="Le coût moyen $\bar{C}(q) = \dfrac{200}{q} + 12$ est de $32$ euros pour $q = 10$ et $14$ euros pour $q = 100$, et s’approche de $12$ euros à mesure que la quantité augmente"}

:::
