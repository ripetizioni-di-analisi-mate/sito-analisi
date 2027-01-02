---
titolo: "Calcul différentiel à plusieurs variables"
sommario: "Dérivées partielles et gradient, différentiabilité et plan tangent. Calcul des dérivées directionnelles, dérivation des fonctions composées, dérivées secondes et formule de Taylor à l’ordre deux."
---

## Dérivées partielles et gradient

:::definizione{#derivata-parziale titolo="Dérivée partielle"}
$f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$, $(x_0, y_0)$ intérieur à $A$. La **dérivée partiel** de $f$ par rapport à $x$ à $(x_0, y_0)$ est
$$
\frac{\partial f}{\partial x}(x_0, y_0) = \lim_{t \to 0} \frac{f(x_0 + t,\, y_0) - f(x_0, y_0)}{t},
$$
si la limite existe et est finie ; la dérivée partielle par rapport à $y$ est défini de la même manière, avec l’accroissement sur la deuxième variable. On écrit aussi $f_x(x_0, y_0)$ et $f_y(x_0, y_0)$. Si les *deux* existent, $f$ s’appelle **partiellement dissociables** à $(x_0, y_0)$. Dans le taux d’accroissement de $f_x$, la variable $y$ reste fixée à la valeur $y_0$, de sorte que dans le calcul on différencie par rapport à $x$ le traitement de $y$ comme une **constante**, avec les règles de dérivation d’une variable.
:::

:::esempio
$f(x, y) = x^2 y^3 + \sin x$. La différenciation par rapport à $x$ avec la constante $y$ donne $f_x = 2x y^3 + \cos x$ ; la différenciation par rapport à $y$ avec la constante $x$ donne $f_y = 3 x^2 y^2$, car $\sin x$ est **constante** par rapport à $y$ et sa dérivée est nul.
:::

:::definizione{#gradiente titolo="Gradient"}
Si $f$ est partiellement différentiable à $(x_0, y_0)$, le **gradient** de $f$ à $(x_0, y_0)$ est le vecteur de dérivées partielles
$$
\nabla f(x_0, y_0) = \bigl( f_x(x_0, y_0),\; f_y(x_0, y_0) \bigr).
$$
Pour une fonction de variables $n$ le gradient a des composants $n$. Le gradient apparaît dans la différence, dans la formule pour la dérivée directionnelle et dans la recherche de points critiques, donc presque chaque exercice dans ce chapitre commence par son calcul. Pour $f(x, y) = x^2 y^3 + \sin x$, nous avons $\nabla f(x, y) = (2x y^3 + \cos x,\; 3x^2 y^2)$.
:::

## Différentiabilité

:::definizione{#differenziabilita titolo="Fonction différentiable"}
$f : A \to \mathbb{R}$, $(x_0, y_0)$ intérieur à $A$. $f$ est **différentiable** à $(x_0, y_0)$ si elle est partiellement différentiable à $(x_0, y_0)$ et
$$
\lim_{(h, k) \to (0, 0)} \frac{f(x_0 + h,\, y_0 + k) - f(x_0, y_0) - f_x(x_0, y_0)\, h - f_y(x_0, y_0)\, k}{\sqrt{h^2 + k^2}} = 0 .
$$
La carte linéaire $(h, k) \mapsto f_x(x_0, y_0)\, h + f_y(x_0, y_0)\, k$ est appelée le **différentiel** de $f$ à $(x_0, y_0)$. La condition indique que l’accroissement de $f$ est approximatif par une **fonction linéaire** des incréments $h$ et $k$, avec une erreur qui est $o\!\left(\sqrt{h^2 + k^2}\right)$ :
$$
f(x_0 + h,\, y_0 + k) = f(x_0, y_0) + f_x\, h + f_y\, k + o\!\left(\sqrt{h^2 + k^2}\right).
$$
Dans les exercices, la différenciation à un point est vérifiée en calculant d’abord les dérivées partielles avec la définition puis cette limite.
:::

:::osservazione
Dans une variable, l’existence de la dérivée et la différenciation sont **équivalent**. Dans deux variables, l’existence des dérivées partielles est un **état plus faible**, puisque les dérivées partielles contrôlent $f$ *seulement* le long des deux droites par $(x_0, y_0)$ parallèlement aux axes, tandis que la limite de différenciation contrôle l’accroissement dans *tous* les sens de l’approche du point. Pour cette raison, dans plusieurs variables, la notion centrale de calcul différentiel est la différenciation.
:::

::::teorema{#differenziabile-implica-continua titolo="Toute fonction différentiable est continue"}
Si $f$ est différentiable à $(x_0, y_0)$, alors $f$ est **continu** à $(x_0, y_0)$. Le théorème est souvent utilisé sous la forme suivante : si $f$ n’est *pas* continu à un point, alors $f$ **n’est pas différentiable** à ce point.

:::dimostrazione
Par différenciation, comme $(h, k) \to (0, 0)$ nous avons
$$
f(x_0 + h,\, y_0 + k) - f(x_0, y_0) = f_x\, h + f_y\, k + o\!\left(\sqrt{h^2 + k^2}\right).
$$
Les termes $f_x h$ et $f_y k$ tendent vers $0$ parce qu’ils sont produits d’une constante et d’un infinitésimal ; le reste tend vers $0$ parce qu’il est $o\!\left(\sqrt{h^2 + k^2}\right)$ et $\sqrt{h^2 + k^2} \to 0$. Par conséquent, $f(x_0 + h,\, y_0 + k) \to f(x_0, y_0)$, et c’est la **continuité** de $f$ à $(x_0, y_0)$.
:::
::::

:::attenzione
L’existence des dérivées partielles en un point ne garantit *pas* la continuité à ce moment. La fonction
$$
f(x, y) =
\begin{cases}
\dfrac{xy}{x^2 + y^2} & (x, y) \neq (0, 0) \\[10pt]
0 & (x, y) = (0, 0)
\end{cases}
$$
est zéro sur les axes, donc $f_x(0,0) = f_y(0,0) = 0$ et les deux dérivées partielles existent. Le long de la droite $y = x$, nous avons $f(t, t) = \dfrac{t^2}{2t^2} = \dfrac{1}{2}$ pour chaque $t \neq 0$, tandis que le long de l’axe $x$ la fonction est zéro, de sorte que la limite de $f$ à $(0,0)$ n’existe pas et $f$ **n’est pas continu** à l’origine. Puisque la différenciation implique une continuité, $f$ **n’est pas différentiable** à $(0,0)$.

::grafico{f="x;-x" punti="0,0,pieno" etichette="1.5,0.15,f = 0;0.1,1.9,f = 0" xmin=-2.2 xmax=2.2 ymin=-2 ymax=2.2 uguale=1 titolo="$f(x, y) = \dfrac{xy}{x^2 + y^2}$ vaut $0$ sur les axes, $\dfrac{1}{2}$ sur la droite $y = x$ en couleur et $-\dfrac{1}{2}$ sur la droite $y = -x$ en pointillés. Il n’y a donc pas de limite à l’origine"}

:::

## Plan tangent

:::definizione{#piano-tangente titolo="Plan tangent à la surface représentative"}
Si $f$ est différentiable à $(x_0, y_0)$, le **plan tangent** au graphique de $f$ au point $\bigl(x_0, y_0, f(x_0, y_0)\bigr)$ est le plan avec équation
$$
z = f(x_0, y_0) + f_x(x_0, y_0)\,(x - x_0) + f_y(x_0, y_0)\,(y - y_0).
$$
La différenciation indique *que* la différence entre $f(x, y)$ et la hauteur du plan est de $o$ de la distance de $(x, y)$ de $(x_0, y_0)$, de sorte que le plan est approximatif du graphique **à la première commande**, comme la droite tangente est approximative du graphique d’une fonction d’une variable. L’équation n’acquiert cette signification géométrique qu’aux points de différenciation.
:::

:::esempio
$f(x, y) = x^2 + y^2$ à $(1, 1)$. Nous avons $f(1,1) = 2$, $f_x = 2x$ et $f_y = 2y$, donc $f_x(1,1) = f_y(1,1) = 2$. Le plan tangent a l’équation
$$
z = 2 + 2(x - 1) + 2(y - 1) = 2x + 2y - 2 .
$$
Les dérivées partielles sont continus sur l’ensemble de $\mathbb{R}^2$, donc la différenciation à $(1,1)$ suit du **Théorème différentiel total**.
:::

## Le théorème de la différentielle totale

La vérification de la différenciation avec la définition nécessite une limite en deux variables ; le théorème différentiel total fournit une condition beaucoup plus rapide *suffisante*.

::::teorema{#teorema-del-differenziale-totale titolo="Théorème de la différentielle totale"}
Si les dérivées partielles de $f$ existent dans un voisinage de $(x_0, y_0)$ et sont continus à $(x_0, y_0)$, alors $f$ est **différentiable** à $(x_0, y_0)$. En particulier, une fonction de la classe $C^1(A)$, c’est-à-dire avec des dérivées partielles continus sur l’ensemble ouvert $A$, est différenciable à chaque point de $A$. Avec ce théorème, la différenciation des fonctions donnée par une formule est reconnue du calcul des dérivées partielles : pour $f(x, y) = e^{xy} + x^2$, nous avons $f_x = y\,e^{xy} + 2x$ et $f_y = x\,e^{xy}$, **continue** sur $\mathbb{R}^2$ parce qu’elles sont des compositions de fonctions continues, donc $f$ est différentiable à chaque point. Il reste nécessaire de vérifier avec la définition aux points où les dérivées partielles ne sont pas continus, généralement les **points de jonction** des fonctions définies par la pièce.

:::dimostrazione
L’accroissement de $f$ se divise en deux accroissements le long des axes :
$$
\begin{aligned}
f(x_0 + h,\, y_0 + k) - f(x_0, y_0)
&= \bigl[ f(x_0 + h,\, y_0 + k) - f(x_0,\, y_0 + k) \bigr] \\[4pt]
&\quad + \bigl[ f(x_0,\, y_0 + k) - f(x_0, y_0) \bigr].
\end{aligned}
$$
La fonction $t \mapsto f(t,\, y_0 + k)$ est différenciable sur l’intervalle avec les paramètres $x_0$ et $x_0 + h$, car dans un voisinage de $(x_0, y_0)$ existe la dérivée partielle $f_x$ ; par le **théorème des accroissements finis** il existe donc $\xi$ entre $x_0$ et $x_0 + h$ de sorte que le premier incrément est égal à $f_x(\xi,\, y_0 + k)\, h$. Pour la même raison, il existe $\eta$ entre $y_0$ et $y_0 + k$ de sorte que le deuxième incrément est égal à $f_y(x_0, \eta)\, k$. Le numérateur de la limite de différenciation devient donc
$$
\bigl[ f_x(\xi,\, y_0 + k) - f_x(x_0, y_0) \bigr] h + \bigl[ f_y(x_0, \eta) - f_y(x_0, y_0) \bigr] k .
$$
Comme $\dfrac{|h|}{\sqrt{h^2 + k^2}} \leq 1$ et $\dfrac{|k|}{\sqrt{h^2 + k^2}} \leq 1$, la valeur absolue du quotient intervenant dans la définition de la différentiabilité est majorée par
$$
\bigl| f_x(\xi,\, y_0 + k) - f_x(x_0, y_0) \bigr| + \bigl| f_y(x_0, \eta) - f_y(x_0, y_0) \bigr| .
$$
Comme $(h, k) \to (0, 0)$ les points $(\xi,\, y_0 + k)$ et $(x_0, \eta)$ tendent vers $(x_0, y_0)$, ainsi par la continuité de $f_x$ et $f_y$ à $(x_0, y_0)$ les deux termes tendent vers $0$. Par le **théorème des gendarmes**, le rapport tend vers $0$, donc $f$ est **différentiable** à $(x_0, y_0)$.
:::
::::

:::richiamo{titolo="Théorème des accroissements finis"}
Si $g$ est continu sur $[a, b]$ et différenciable sur $(a, b)$, il existe $c \in (a, b)$ de telle sorte que $g(b) - g(a) = g'(c)\,(b - a)$.
:::

:::osservazione
La condition du théorème est *suffisante* et l’inverse est **faux** : il existe des fonctions qui sont différenciables à un point avec des dérivées partielles discontinus à ce point, comme $f(x, y) = (x^2 + y^2) \sin \dfrac{1}{\sqrt{x^2 + y^2}}$ étendu avec $f(0,0) = 0$, qui est différentiable à l’origine avec différentiel zéro. L’approche des implications entre les notions du présent chapitre est donc
$$
C^1 \implies \text{différentiable} \implies \text{continue},
\qquad
\text{différentiable} \implies \text{les dérivées partielles existent},
$$
et *aucune* des flèches ne peut être inversée, comme le montrent les contre-exemples de ce chapitre.
:::

## Dérivées directionnelles et formule du gradient

:::definizione{#derivata-direzionale titolo="Dérivée directionnelle"}
Soit $\mathbf{v} = (v_1, v_2)$ un **vecteur unitaire**, c’est-à-dire un vecteur de la norme $1$. La **dérivée directionnel** de $f$ à $(x_0, y_0)$ le long de $\mathbf{v}$ est
$$
D_{\mathbf{v}} f(x_0, y_0) = \lim_{t \to 0} \frac{f(x_0 + t v_1,\, y_0 + t v_2) - f(x_0, y_0)}{t},
$$
si la limite existe et est finie. Il mesure le **taux de variation** de $f$ le long de la droite $(x_0, y_0)$ avec la direction $\mathbf{v}$ ; pour $\mathbf{v} = (1, 0)$ et $\mathbf{v} = (0, 1)$, on récupère les dérivées partielles $f_x$ et $f_y$. Lorsque la direction est donnée par un vecteur $\mathbf{w}$ de norme arbitraire, un premier *normalise* : $\mathbf{v} = \dfrac{\mathbf{w}}{|\mathbf{w}|}$.

::grafico{vettori="1,1,1.8,1.6,v;1,1,2,1;1,1,1,2" segmenti="-0.5,1,3.8,1;1,-0.5,1,3.1;-0.44,-0.08,3.4,2.8" punti="1,1,pieno" etichette="0.55,0.75,P₀;2.05,0.78,(1, 0);0.45,1.85,(0, 1)" xmin=-0.5 xmax=4 ymin=-0.5 ymax=3.2 uguale=1 titolo="Par $P_0 = (1, 1)$ passent la droite de direction $\mathbf{v}$, le long de laquelle on calcule $D_{\mathbf{v}} f$, et les droites parallèles aux axes, le long desquelles on calcule $f_x$ et $f_y$"}

:::

::::teorema{#formula-del-gradiente titolo="Formule du gradient"}
Si $f$ est différentiable à $(x_0, y_0)$, alors pour *chaque* unité vecteur $\mathbf{v} = (v_1, v_2)$, la dérivée directionnel **existe** et
$$
D_{\mathbf{v}} f(x_0, y_0) = \nabla f(x_0, y_0) \cdot \mathbf{v} = f_x(x_0, y_0)\, v_1 + f_y(x_0, y_0)\, v_2 .
$$
La formule réduit le calcul de chaque dérivée directionnel à celui de la **deux dérivées partielles**. Pour $f(x, y) = x^2 + y^2$ à $(1, 0)$, qui est différent car il est de classe $C^1$, avec $\mathbf{v} = \left( \dfrac{\sqrt{2}}{2}, \dfrac{\sqrt{2}}{2} \right)$ nous obtenons $D_{\mathbf{v}} f(1, 0) = 2 \cdot \dfrac{\sqrt{2}}{2} + 0 \cdot \dfrac{\sqrt{2}}{2} = \sqrt{2}$.

::grafico{vettori="1,0,3,0,∇f;1,0,1.7071,0.7071,v" segmenti="3,0,2,1;1.7071,0.7071,2,1" punti="1,0,pieno;2,1,pieno" xmin=-0.5 xmax=3.5 ymin=-0.8 ymax=1.8 uguale=1 titolo="$f(x, y) = x^2 + y^2$ en $(1, 0)$. La dérivée selon $\mathbf{v}$ est la projection scalaire de $\nabla f(1, 0) = (2, 0)$ sur la direction de $\mathbf{v}$, de longueur $\sqrt{2}$"}

:::dimostrazione
Dans la définition de la différenciation de l’ensemble $(h, k) = (t v_1,\, t v_2)$ ; puisque $|\mathbf{v}| = 1$, nous avons $\sqrt{h^2 + k^2} = |t|$. Par conséquent, comme $t \to 0$
$$
f(x_0 + t v_1,\, y_0 + t v_2) - f(x_0, y_0) = t \,( f_x v_1 + f_y v_2 ) + o(|t|).
$$
La division par $t$ donne le taux d’accroissement de la dérivée directionnel, égal à $f_x v_1 + f_y v_2 + \dfrac{o(|t|)}{t}$. Le dernier terme tend vers $0$ par la définition de peu-o, donc la limite **existe** et égale $f_x v_1 + f_y v_2$.
:::
::::

:::attenzione
Sans l’hypothèse de différenciation, la **formule du gradient** ne s’applique *pas*, et l’existence de tous les dérivées directionnels à un point ne garantit ni différenciation ni continuité. Pour la fonction $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$, étendue avec $f(0,0) = 0$, chaque dérivée directionnel à l’origine existe ; le long de la parabole $y = x^2$, cependant, $f(t, t^2) = \dfrac{t^4}{2t^4} = \dfrac{1}{2}$ pour chaque $t \neq 0$, donc $f$ **n’est pas continu** à $(0,0)$ et donc **n’est pas différentiable** à $(0,0)$.
:::

:::teorema{#direzione-di-massima-crescita titolo="Direction de plus grande pente"}
Soit $f$ une fonction différentiable à $(x_0, y_0)$ avec $\nabla f(x_0, y_0) \neq (0,0)$. Par les **Inégalités de Cauchy-Schwarz**, pour chaque vecteur d’unité $\mathbf{v}$
$$
\bigl| D_{\mathbf{v}} f(x_0, y_0) \bigr| = \bigl| \nabla f(x_0, y_0) \cdot \mathbf{v} \bigr| \leq \bigl| \nabla f(x_0, y_0) \bigr|,
$$
avec égalité *si et seulement si* $\mathbf{v}$ est parallèle au gradient. Par conséquent, la dérivée directionnel est **maximal** le long du vecteur unitaire $\mathbf{v} = \dfrac{\nabla f(x_0, y_0)}{|\nabla f(x_0, y_0)|}$, où il est égal à $|\nabla f(x_0, y_0)|$, et il est minimal le long du vecteur unitaire opposé, où il est égal à $-|\nabla f(x_0, y_0)|$. Dans les directions orthogonales au gradient, la dérivée directionnel est nul ; ces directions sont tangentes à la courbe de niveau de $f$ par le point, donc le gradient est **orthogonale aux courbes de niveau**. Le résultat répond à la question typique des exercices : dans quelle direction $f$ augmente le plus rapidement et à quelle vitesse.

::grafico{f="2/x;4/x" segmenti="0.25,3.5,2,0" vettori="1,2,3,3" punti="1,2,pieno" etichette="3.05,3.25,∇f;3,0.85,xy = 2;3.3,1.42,xy = 4" xmin=-0.5 xmax=4.5 ymin=-0.5 ymax=4.3 uguale=1 titolo="Courbes de niveau de $f(x, y) = xy$. En $(1, 2)$, le gradient $\nabla f = (2, 1)$ est orthogonal à la tangente à la courbe $xy = 2$ et pointe vers les niveaux supérieurs. La courbe $xy = 4$ est en pointillés"}

:::

## Dérivation d’une fonction composée

::::teorema{#regola-della-catena titolo="Dérivation d’une fonction composée"}
Soit les $x(t)$ et $y(t)$ être différenciables à $t_0$ et soit les $f$ être différenciables à $\bigl(x(t_0), y(t_0)\bigr)$. Ensuite, la fonction composite $F(t) = f\bigl(x(t), y(t)\bigr)$ est **différentiable** à $t_0$ et
$$
F'(t_0) = f_x\bigl(x(t_0), y(t_0)\bigr)\, x'(t_0) + f_y\bigl(x(t_0), y(t_0)\bigr)\, y'(t_0),
$$
c’est-à-dire, $F'(t_0) = \nabla f\bigl(x(t_0), y(t_0)\bigr) \cdot \bigl(x'(t_0), y'(t_0)\bigr)$. Si les variables intermédiaires dépendent de deux paramètres, $x = x(s, t)$ et $y = y(s, t)$ avec des dérivées partielles à $(s_0, t_0)$, la fonction composite $F(s, t) = f\bigl(x(s,t), y(s,t)\bigr)$ a des dérivées partielles
$$
\frac{\partial F}{\partial s} = f_x\, \frac{\partial x}{\partial s} + f_y\, \frac{\partial y}{\partial s},
\qquad
\frac{\partial F}{\partial t} = f_x\, \frac{\partial x}{\partial t} + f_y\, \frac{\partial y}{\partial t}.
$$
Dans *tous* les cas, la dérivée par rapport à un paramètre est la **somme**, étendu sur toutes les variables intermédiaires, de la dérivée de $f$ par rapport à la variable multipliée par la dérivée de la variable par rapport au paramètre. La règle est utilisée pour différencier les fonctions composites sans les écrire explicitement et pour calculer le changement de $f$ le long d’une courbe.

:::dimostrazione
Nous prouvons le cas d’un paramètre. Poser $h(\tau) = x(t_0 + \tau) - x(t_0)$ et $k(\tau) = y(t_0 + \tau) - y(t_0)$, par la différenciation de $f$ nous avons
$$
F(t_0 + \tau) - F(t_0) = f_x\, h(\tau) + f_y\, k(\tau) + \omega\bigl(h(\tau), k(\tau)\bigr) \sqrt{h(\tau)^2 + k(\tau)^2},
$$
où $\omega(h, k) \to 0$ comme $(h, k) \to (0, 0)$ et $\omega(0,0) = 0$. En divisant par $\tau$, on obtient
$$
\frac{F(t_0 + \tau) - F(t_0)}{\tau} = f_x\, \frac{h(\tau)}{\tau} + f_y\, \frac{k(\tau)}{\tau} + \omega\bigl(h(\tau), k(\tau)\bigr)\, \frac{\sqrt{h(\tau)^2 + k(\tau)^2}}{\tau}.
$$
Comme $\tau \to 0$, nous avons $\dfrac{h(\tau)}{\tau} \to x'(t_0)$ et $\dfrac{k(\tau)}{\tau} \to y'(t_0)$ par la différenciation de $x$ et $y$ ; en outre $h(\tau) \to 0$ et $k(\tau) \to 0$ par la continuité de $x$ et $y$, donc $\omega \to 0$. Le facteur $\dfrac{\sqrt{h^2 + k^2}}{|\tau|}$ tend vers $\sqrt{x'(t_0)^2 + y'(t_0)^2}$, donc il est limité, et le produit d’une fonction **bornée** et d’un infinitésimal tend vers $0$. Par conséquent, le taux d’accroissement de $F$ tend vers $f_x\, x'(t_0) + f_y\, y'(t_0)$. Le cas de deux paramètres suit en appliquant ce résultat aux restrictions avec un paramètre maintenu fixe.
:::
::::

:::esempio
$f(x, y) = x y^2$ avec $x(t) = t^2$ et $y(t) = 3t$. Avec la **dérivation d’une fonction composée**, puisque $f_x = y^2$ et $f_y = 2xy$,
$$
F'(t) = y^2 \cdot 2t + 2xy \cdot 3 = 9t^2 \cdot 2t + 2 \cdot t^2 \cdot 3t \cdot 3 = 18 t^3 + 18 t^3 = 36 t^3 .
$$
Le **contrôle direct** confirme le résultat : $F(t) = t^2 \cdot 9t^2 = 9t^4$, donc $F'(t) = 36 t^3$.
:::

::::teorema{#teorema-del-valor-medio titolo="Théorème des accroissements finis"}
Soit $f$ une fonction différentiable sur le ensemble ouvert $A \subseteq \mathbb{R}^2$, et soit $P$ et $Q$ être des points distincts de sorte que le segment de ligne reliant $P$ et $Q$ se trouve dans $A$. Ensuite, il y a un point $C$ dans l’intérieur du segment de sorte que
$$
f(Q) - f(P) = \nabla f(C) \cdot (Q - P) .
$$
Par conséquent, si $\|\nabla f\| \leq M$ à chaque point du segment, nous avons l’inégalité
$$
|f(Q) - f(P)| \leq M\, \|Q - P\| ,
$$
connu sous le nom d’**inégalité de valeur moyenne**. Ce théorème étend le théorème moyen de valeur de Calcul 1 aux fonctions de plusieurs variables. Il utilise le gradient pour relier la variation de $f$ entre deux points.

:::dimostrazione
Nous réduisons le problème à une variable en limitant $f$ au segment. Définit $F(t) = f\bigl(P + t\,(Q - P)\bigr)$ pour $t \in [0, 1]$, de sorte que $F(0) = f(P)$ et $F(1) = f(Q)$. Par la **dérivation d’une fonction composée**, $F$ est différentiable et
$$
F'(t) = \nabla f\bigl(P + t\,(Q - P)\bigr) \cdot (Q - P) .
$$
L’application du **théorème des accroissements finis** à $F$ sur $[0, 1]$ donne $t_0 \in (0, 1)$ avec $F(1) - F(0) = F'(t_0)$. Poser $C = P + t_0\,(Q - P)$ donne l’égalité déclarée. L’inégalité découle des **Inégalités de Cauchy-Schwarz**, puisque $|\nabla f(C) \cdot (Q - P)| \leq \|\nabla f(C)\|\, \|Q - P\| \leq M\, \|Q - P\|$.
:::
::::

:::attenzione
L’égalité dans le théorème des accroissements finis n’a pas besoin de tenir pour des fonctions à valeur vectorielle. La fonction $\gamma(t) = (\cos t, \sin t)$ satisfait $\gamma(2\pi) - \gamma(0) = (0, 0)$, mais $\gamma'(t) = (-\sin t, \cos t)$ a la norme $1$ pour chaque $t$ et ne s’annule donc jamais. Ainsi, il n’y a pas de $t_0$ tel *que* $\gamma(2\pi) - \gamma(0) = 2\pi\, \gamma'(t_0)$. Pour les fonctions à valeur vectorielle, seule l’inégalité de valeur moyenne reste valable en général.
:::

::::teorema{#gradiente-nullo titolo="Fonctions à gradient nul"}
Soit $f$ une fonction différentiable sur un ensemble **connecté** ouvert $A \subseteq \mathbb{R}^2$. Si $\nabla f(x, y) = (0, 0)$ pour chaque $(x, y) \in A$, alors $f$ est **constante** sur $A$. Ceci étend le résultat du calcul 1 sur les fonctions avec dérivée zéro sur un intervalle. Il montre également que deux potentiels du même champ vecteur diffèrent par une constante.

:::dimostrazione
Nous appliquons le théorème des accroissements finis le long d’un chemin polygonal reliant deux points. Les deux points $P$ et $Q$ d’un ensemble ouvert connecté peuvent être reliés par un chemin polygonal contenu dans $A$ avec des sommets $P = P_0, P_1, \dots, P_m = Q$. Nous utilisons cette propriété de ensembles ouverts connectés sans preuve. Sur chaque segment de $P_{i-1}$ à $P_i$, le **théorème des accroissements finis** donne
$$
f(P_i) - f(P_{i-1}) = \nabla f(C_i) \cdot (P_i - P_{i-1}) = 0 ,
$$
parce que le gradient est nul partout. Donc $f(P_0) = f(P_1) = \dots = f(P_m)$, c’est-à-dire $f(P) = f(Q)$.
:::
::::

:::attenzione
Sans connexion, la conclusion peut échouer. Le ensemble ouvert $A = \{ (x, y) : x \neq 0 \}$ se compose de deux demi-plans disjoints. La fonction qui est égale à $1$ pour $x > 0$ et $-1$ pour $x < 0$ a un gradient nul partout mais n’est pas constante.
:::

## Dérivées secondes et matrice hessienne

:::definizione{#derivate-parziali-seconde titolo="Dérivées partielles secondes"}
Si $f_x$ et $f_y$ sont partiellement dissociables, leurs dérivées partielles sont les **dérivées secondes** de $f$ :
$$
f_{xx} = \frac{\partial}{\partial x} f_x, \qquad
f_{xy} = \frac{\partial}{\partial y} f_x, \qquad
f_{yx} = \frac{\partial}{\partial x} f_y, \qquad
f_{yy} = \frac{\partial}{\partial y} f_y .
$$
Dans le symbole $f_{xy}$, on distingue d’abord par rapport à $x$ puis par rapport à $y$ ; $f_{xy}$ et $f_{yx}$ sont appelés **dérivées secondes mixtes**. $f$ est **de la classe** $C^2(A)$ si *tous* les deuxièmes dérivées existent et sont continus sur $A$. Les deuxièmes dérivées décrivent la courbure du graphique et apparaissent dans la formule Taylor et dans l’étude des maxima et des minima.
:::

::::teorema{#teorema-di-schwarz titolo="Théorème de Schwarz"}
Si les dérivées $f_{xy}$ et $f_{yx}$ mixtes sont présents dans un voisinage de $(x_0, y_0)$ et sont continus à $(x_0, y_0)$, alors
$$
f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0).
$$
En particulier, pour une fonction de classe $C^2$, l’**ordre de différenciation** n’a *pas* d’importance. En pratique, il suffit de calculer trois des quatre deuxièmes dérivées partielles. Pour des fonctions lisses, la comparaison entre $f_{xy}$ et $f_{yx}$ fournit un **vérifier les calculs** utile.

:::dimostrazione
Nous exprimons le même double incrément de deux façons, chaque fois en appliquant le théorème des accroissements finis deux fois. Pour les $h \neq 0$ et $k \neq 0$ suffisamment petits, ensemble
$$
\Delta(h, k) = f(x_0 + h, y_0 + k) - f(x_0 + h, y_0) - f(x_0, y_0 + k) + f(x_0, y_0) .
$$
Prendre $\varphi(x) = f(x, y_0 + k) - f(x, y_0)$ donne $\Delta(h, k) = \varphi(x_0 + h) - \varphi(x_0)$. Par le **théorème des accroissements finis**, il existe $\xi$ entre $x_0$ et $x_0 + h$ de sorte que
$$
\Delta(h, k) = h\, \varphi'(\xi) = h \bigl[ f_x(\xi, y_0 + k) - f_x(\xi, y_0) \bigr] .
$$
En appliquant le théorème des accroissements finis à nouveau à $y \mapsto f_x(\xi, y)$ donne $\eta$ entre $y_0$ et $y_0 + k$ avec
$$
\Delta(h, k) = h\, k\, f_{xy}(\xi, \eta) .
$$
Échange maintenant les rôles des variables. Prendre $\psi(y) = f(x_0 + h, y) - f(x_0, y)$ donne $\Delta(h, k) = \psi(y_0 + k) - \psi(y_0)$. L’application du théorème des accroissements finis donne deux fois un point $(\xi', \eta')$, avec $\xi'$ entre $x_0$ et $x_0 + h$ et $\eta'$ entre $y_0$ et $y_0 + k$, de sorte que
$$
\Delta(h, k) = h\, k\, f_{yx}(\xi', \eta') .
$$
Comme $h k \neq 0$, comparer les deux expressions donne $f_{xy}(\xi, \eta) = f_{yx}(\xi', \eta')$. Comme $(h, k) \to (0, 0)$, les points $(\xi, \eta)$ et $(\xi', \eta')$ tendent vers $(x_0, y_0)$. Les dérivées partielles mixtes sont continus à $(x_0, y_0)$, donc passer à la limite donne $f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0)$.
:::
::::

:::definizione{#matrice-hessiana titolo="Matrice hessienne"}
Si $f$ a tous ses dérivées secondaires à $(x_0, y_0)$, la **Matrice hessienne** de $f$ à $(x_0, y_0)$ est
$$
H_f(x_0, y_0) =
\begin{pmatrix}
f_{xx}(x_0, y_0) & f_{xy}(x_0, y_0) \\[4pt]
f_{yx}(x_0, y_0) & f_{yy}(x_0, y_0)
\end{pmatrix}.
$$
Par **Théorème de Schwarz**, si $f$ est de classe $C^2$, la matrice est **symétrique**. La matrice hessienne recueille les seconds dérivées comme le gradient recueille les premiers : elle fournit le terme quadratique de la formule Taylor et, dans le chapitre sur maxima et minima, elle classifie les points critiques à travers le signe de ses valeurs propres.
:::

:::esempio
$f(x, y) = x^3 + x y^2$. Nous obtenons les premiers dérivées $f_x = 3x^2 + y^2$ et $f_y = 2xy$ $f_{xx} = 6x$, $f_{xy} = 2y$, $f_{yx} = 2y$ et $f_{yy} = 2x$, donc
$$
H_f(x, y) =
\begin{pmatrix}
6x & 2y \\[4pt]
2y & 2x
\end{pmatrix}.
$$
Les dérivées mixtes **coïncident**, en accord avec **Théorème de Schwarz**, puisque $f$ est un polynôme et donc de la classe $C^2$.
:::

## Formule de Taylor à l’ordre 2<span id="formule-de-taylor-à-lordre-deux"></span>

:::teorema{#formula-di-taylor-secondo-ordine titolo="Formule de Taylor à l’ordre deux avec reste de Peano"}
Si $f$ est de classe $C^2$ dans un voisinage de $(x_0, y_0)$, alors comme $(h, k) \to (0, 0)$
$$
\begin{aligned}
f(x_0 + h,\, y_0 + k) ={}& f(x_0, y_0) + f_x(x_0, y_0)\, h + f_y(x_0, y_0)\, k \\[6pt]
&+ \frac{1}{2} \Bigl( f_{xx}(x_0, y_0)\, h^2 + 2 f_{xy}(x_0, y_0)\, h k + f_{yy}(x_0, y_0)\, k^2 \Bigr) \\[6pt]
&+ o\bigl(h^2 + k^2\bigr).
\end{aligned}
$$
Le polynôme dans les termes $h = x - x_0$ et $k = y - y_0$ est appelé le **polynôme Taylor de deuxième ordre** de $f$ centré à $(x_0, y_0)$ ; le terme du premier degré est $\nabla f \cdot (h, k)$ et le terme du second degré est la **forme quadratique** associé à la matrice hessienne, avec le facteur $\dfrac{1}{2}$. La formule est obtenue en appliquant la formule Taylor à une variable à la fonction $g(t) = f(x_0 + t h,\, y_0 + t k)$, dont les dérivées sont calculés avec la règle de chaîne ; pour les détails, nous nous référons aux textes de référence. Le polynôme est proche de $f$ avec une erreur négligeable par rapport au carré de la distance, et dans le chapitre sur maxima et minimum, le **signe du terme quadratique** décide de la nature des points critiques.
:::

:::esempio
$f(x, y) = e^x \cos y$ à $(0, 0)$. Nous avons $f(0,0) = 1$, et à partir des dérivées $f_x = e^x \cos y$, $f_y = -e^x \sin y$, $f_{xx} = e^x \cos y$, $f_{xy} = -e^x \sin y$, $f_{yy} = -e^x \cos y$ nous obtenons les valeurs $f_x(0,0) = 1$, $f_y(0,0) = 0$, $f_{xx}(0,0) = 1$, $f_{xy}(0,0) = 0$ et $f_{yy}(0,0) = -1$. Le polynôme Taylor de deuxième ordre est donc
$$
T_2(x, y) = 1 + x + \frac{x^2}{2} - \frac{y^2}{2}.
$$
:::

:::osservazione
Si $f$ est un polynôme de degré au plus $2$, le polynôme Taylor de deuxième ordre centré à *n’importe lequel* **coïncide avec** $f$, parce que la différence entre les deux est un polynôme de degré au plus $2$ qui est $o(h^2 + k^2)$, donc zéro. Cela fournit un **contrôle immédiat** des calculs dans les exercices avec des fonctions polynomiales.
:::
