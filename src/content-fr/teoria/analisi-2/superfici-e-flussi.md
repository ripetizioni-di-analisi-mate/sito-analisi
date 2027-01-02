---
titolo: "Surfaces, flux et théorèmes de Gauss et de Stokes"
sommario: "Surfaces paramétrées régulières, vecteur normal, aire, intégrales de surface et flux d’un champ. Divergence et rotationnel, théorème de Gauss et théorème de Stokes."
---

## Surfaces paramétrées

:::definizione{#superficie-parametrica titolo="Surface paramétrée"}
Une **surface paramétrique** est une carte $\mathbf{r} : D \subseteq \mathbb{R}^2 \to \mathbb{R}^3$ de la classe $C^1$,
$$
\mathbf{r}(u, v) = \bigl( x(u, v),\; y(u, v),\; z(u, v) \bigr), \qquad (u, v) \in D,
$$
avec $D$ fermé et borné, l’union d’un ensemble ouvert connecté et sa limite. L’image $\Sigma = \mathbf{r}(D)$ est appelée **trace** de la surface. Une courbe dépend d’un paramètre, donc sa trace est un objet unidimensionnel ; une surface dépend de deux paramètres et sa trace est un objet bidimensionnel dans l’espace. La fixation de $v = v_0$, la carte $u \mapsto \mathbf{r}(u, v_0)$ est une courbe tracée sur la surface, appelée **droite de coordonnées** ; la même tenue avec $u = u_0$ fixe.
:::

:::esempio{titolo="Sphère et cylindre"}
La sphère centrée à l’origine avec rayon $R$ est paramétrée par **coordonnées sphériques**
$$
\mathbf{r}(\varphi, \theta) = \bigl( R \sin\varphi \cos\theta,\; R \sin\varphi \sin\theta,\; R \cos\varphi \bigr),
\qquad (\varphi, \theta) \in [0, \pi] \times [0, 2\pi],
$$
où $\varphi$ est la colatitude mesurée à partir de l’axe $z$ et $\theta$ la longitude. La surface latérale du cylindre $x^2 + y^2 = R^2$ avec $0 \leq z \leq h$ est paramétrée par
$$
\mathbf{r}(\theta, t) = \bigl( R \cos\theta,\; R \sin\theta,\; t \bigr),
\qquad (\theta, t) \in [0, 2\pi] \times [0, h].
$$
Ces deux paramétrisations apparaissent dans la plupart des exercices sur les zones et les flux.

::grafico{xmin=-0.5 xmax=5.5 ymin=-0.6 ymax=7.3 nomi="φ,θ" area="6.2832;0;0;3.1416" segmenti="1.2,0,1.2,6.2832;0,2,3.1416,2;3.1416,0,3.1416,6.2832;0,6.2832,3.1416,6.2832" etichette="1.3,6.7,φ = φ₀;3.3,2.1,θ = θ₀" titolo="Rectangle des paramètres $[0, \pi] \times [0, 2\pi]$ de la sphère. Le segment $\varphi = \varphi_0$ donne un parallèle et le segment $\theta = \theta_0$ un méridien"}

:::

:::definizione{#superficie-regolare titolo="Surface régulière"}
Les vecteurs dérivées de la paramétrisation sont
$$
\mathbf{r}_u = \left( \frac{\partial x}{\partial u},\; \frac{\partial y}{\partial u},\; \frac{\partial z}{\partial u} \right),
\qquad
\mathbf{r}_v = \left( \frac{\partial x}{\partial v},\; \frac{\partial y}{\partial v},\; \frac{\partial z}{\partial v} \right).
$$
La surface est **régulière** si $\mathbf{r}$ est injectée à l’intérieur de $D$ et si
$$
\mathbf{r}_u \wedge \mathbf{r}_v \neq \mathbf{0} \qquad \text{aux points intérieurs de } D.
$$
Le vecteur $\mathbf{r}_u$ est tangent à la droite de coordonnées avec $v$ fixe, le vecteur $\mathbf{r}_v$ à celui avec $u$ fixe. L’état $\mathbf{r}_u \wedge \mathbf{r}_v \neq \mathbf{0}$ indique que les deux vecteurs tangents ne sont *pas* parallèles, de sorte que, à chaque point intérieur, la surface a un **plan tangent** bien défini, sans point de rebroussements ni bords. Toutes les formules de ce chapitre, de la surface au flux, sont construites avec le vecteur $\mathbf{r}_u \wedge \mathbf{r}_v$, donc la régularité est l’hypothèse présente dans chaque énoncé.
:::

:::esempio{titolo="Régularité de la sphère"}
Pour la sphère de rayon $R$, nous calculons $\lVert \mathbf{r}_\varphi \wedge \mathbf{r}_\theta \rVert = R^2 \sin\varphi$, qui s’annule *uniquement* pour $\varphi = 0$ et $\varphi = \pi$, c’est-à-dire aux deux pôles, qui sont des images de points sur la limite du rectangle du paramètre. Aux points intérieurs, la condition de régularité est **satisfait**.
:::

## Vecteur normal et plan tangent

:::definizione{#vettore-normale titolo="Vecteur normal"}
Soit $\Sigma$ une surface régulière et $P_0 = \mathbf{r}(u_0, v_0)$ un point correspondant à l’intérieur de $(u_0, v_0)$ à $D$. Le **vecteur normal** à $\Sigma$ à $P_0$ est
$$
\mathbf{N}(u_0, v_0) = \mathbf{r}_u(u_0, v_0) \wedge \mathbf{r}_v(u_0, v_0),
$$
et le **vecteur normal unité** est $\mathbf{n} = \dfrac{\mathbf{N}}{\lVert \mathbf{N} \rVert}$. Le produit vectoriel est orthogonal aux deux facteurs, de sorte que $\mathbf{N}$ est orthogonal aux deux vecteurs tangent $\mathbf{r}_u$ et $\mathbf{r}_v$, donc il est **orthogonale à la surface** à $P_0$. Le calcul $\mathbf{N}$ est la première étape de presque chaque exercice : sa direction donne le plan tangent, sa norme donne l’élément de zone, et la direction dans laquelle il pointe détermine l’orientation dans les calculs de flux.
:::

:::definizione{#piano-tangente titolo="Plan tangent à une surface"}
Le **plan tangent** à $\Sigma$ à $P_0 = (x_0, y_0, z_0)$ est le plan passant par $P_0$ orthogonal à $\mathbf{N} = (N_1, N_2, N_3)$, avec équation
$$
N_1 (x - x_0) + N_2 (y - y_0) + N_3 (z - z_0) = 0 .
$$
Le plan tangent contient les vecteurs tangents à *toutes* les courbes tracées sur la surface et passant par $P_0$, de sorte qu’il avoisine la surface près du point tout comme la droite tangente avoisine le graphique d’une fonction d’une variable.
:::

:::esempio
Pour $\mathbf{r}(u, v) = (u \cos v,\; u \sin v,\; 2v)$ au point $(u_0, v_0) = \left(1, \dfrac{\pi}{2}\right)$, nous avons $P_0 = (0, 1, \pi)$, $\mathbf{r}_u = (0, 1, 0)$, $\mathbf{r}_v = (-1, 0, 2)$, donc
$$
\mathbf{N} = \mathbf{r}_u \wedge \mathbf{r}_v = (2,\; 0,\; 1),
$$
et le **plan tangent** a l’équation $2x + (z - \pi) = 0$, c’est-à-dire $2x + z = \pi$.
:::

:::definizione{#superficie-cartesiana titolo="Surface définie par une équation cartésienne"}
Le graphique d’une fonction $f : D \subseteq \mathbb{R}^2 \to \mathbb{R}$ de classe $C^1$ est une surface, appelée **Cartésien**, avec la paramétrisation
$$
\mathbf{r}(x, y) = \bigl( x,\; y,\; f(x, y) \bigr), \qquad (x, y) \in D .
$$
Nous obtenons de $\mathbf{r}_x = (1, 0, f_x)$ et $\mathbf{r}_y = (0, 1, f_y)$
$$
\mathbf{N} = \mathbf{r}_x \wedge \mathbf{r}_y = \bigl( -f_x,\; -f_y,\; 1 \bigr),
\qquad
\lVert \mathbf{N} \rVert = \sqrt{1 + f_x^2 + f_y^2} .
$$
Le troisième composant de $\mathbf{N}$ est égal à $1 > 0$, donc une surface cartésienne est *toujours* **régulière** et son vecteur normal **points vers le haut**. Le plan tangent, $z = f(x_0, y_0) + f_x (x - x_0) + f_y (y - y_0)$, qui en résulte, coïncide avec le plan tangent introduit dans le chapitre sur le calcul différentiel pour des fonctions différentes.

::grafico{xmin=-2 xmax=2.4 ymin=-0.6 ymax=2.8 uguale=1 nomi="x,z" f="2-x^2" vettori="0.7,1.51,1.4,2.01,N;0.7,1.51,1.2,0.81,rₓ" punti="0.7,1.51" titolo="Section de la surface par le plan $y = 0$ pour le graphe de $f(x, y) = 2 - x^2$. Le vecteur tangent $\mathbf{r}_x$ et le vecteur normal $\mathbf{N}$ sont représentés. Ce dernier a pour troisième composante $1$ et pointe vers le haut"}

:::

## Aire d’une surface

:::definizione{#area-di-una-superficie titolo="Aire d’une surface"}
L’**aire** d’une surface normale $\Sigma = \mathbf{r}(D)$ est
$$
\operatorname{Area}(\Sigma) = \iint_D \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv .
$$
La définition se fait de l’approximation de la surface avec des parallélogrammes : un rectangle avec les côtés $du$ et $dv$ dans le plan du paramètre est mappé, en premier ordre, au parallélogramme avec les côtés $\mathbf{r}_u \, du$ et $\mathbf{r}_v \, dv$, dont la surface est $\lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv$, par la propriété du produit vectoriel. La quantité $d\sigma = \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv$ est appelée l’**élément de surface**. La valeur de l’intégrale ne dépend *pas* de la paramétrisation choisie pour la surface, par le changement de formule de variables pour les doubles intégrales.
:::

:::esempio{titolo="Aire de la sphère"}
Pour la sphère de rayon $R$ nous avons $\lVert \mathbf{r}_\varphi \wedge \mathbf{r}_\theta \rVert = R^2 \sin\varphi$, donc
$$
\operatorname{Area} = \int_0^{2\pi} \! \int_0^{\pi} R^2 \sin\varphi \, d\varphi \, d\theta
= 2\pi R^2 \bigl[ -\cos\varphi \bigr]_0^{\pi} = 4\pi R^2 .
$$
:::

:::teorema{#area-superficie-cartesiana titolo="Aire d’une surface définie par une équation cartésienne"}
Si $\Sigma$ est le graphique de $f : D \to \mathbb{R}$ de la classe $C^1$, alors
$$
\operatorname{Area}(\Sigma) = \iint_D \sqrt{1 + f_x^2 + f_y^2} \; dx \, dy .
$$
La formule s’inspire de la définition de l’aire, puisque pour la paramétrisation cartésienne la norme du vecteur normal est $\sqrt{1 + f_x^2 + f_y^2}$. Le facteur sous la racine carrée mesure **à quel point le graphique est incliné** par rapport au plan $xy$ : où $f$ est constante, la racine est égale à $1$ et la surface coïncide avec celle de la projection, où le graphique est raide, la racine est grande.
:::

::::teorema{#area-superficie-di-rotazione titolo="Aire d’une surface de révolution"}
Soit $\gamma$ la courbe régulière dans le demi-plan $\{ x \geq 0,\, y = 0 \}$ avec les équations $x = g(t)$, $z = h(t)$ pour $t \in [a, b]$, $g \geq 0$ et $g, h$ de la classe $C^1$. La surface obtenue par rotation $\gamma$ un tour complet autour de l’axe $z$ a une surface
$$
\operatorname{Area}(\Sigma) = 2\pi \int_a^b g(t) \, \sqrt{g'(t)^2 + h'(t)^2} \; dt .
$$
L’aire est l’intégrale du **circonférence du cercle** décrit par chaque point de la courbe, $2\pi g(t)$, par rapport à l’élément de longueur de l’arc de la courbe. La formule s’applique aux cônes, cônes tronqués, paraboloïdes et bouchons sphériques sans répéter le calcul du produit vectoriel à chaque fois.

::grafico{xmin=-2.4 xmax=2.6 ymin=-0.4 ymax=3.4 uguale=1 nomi="x,z" curve="1+0.4*sin(2*t),t,0,3;-1-0.4*sin(2*t),t,0,3" segmenti="-1.2702,1.2,1.2702,1.2" punti="1.2702,1.2,pieno,P" etichette="0.35,1.32,g(t);1.15,2.6,γ" titolo="Section d’une surface de révolution par le plan $y = 0$, avec $h(t) = t$. Le point $P = (g(t), h(t))$ de la courbe $\gamma$ décrit autour de l’axe $z$ un cercle de rayon $g(t)$"}

:::dimostrazione
La surface de la révolution est paramétrée par
$$
\mathbf{r}(t, \theta) = \bigl( g(t) \cos\theta,\; g(t) \sin\theta,\; h(t) \bigr),
\qquad (t, \theta) \in [a, b] \times [0, 2\pi].
$$
Les vecteurs dérivés sont $\mathbf{r}_t = (g' \cos\theta,\; g' \sin\theta,\; h')$ et $\mathbf{r}_\theta = (-g \sin\theta,\; g \cos\theta,\; 0)$, d’où
$$
\mathbf{r}_t \wedge \mathbf{r}_\theta = \bigl( -g\, h' \cos\theta,\; -g\, h' \sin\theta,\; g\, g' \bigr),
\qquad
\lVert \mathbf{r}_t \wedge \mathbf{r}_\theta \rVert = g \sqrt{g'^2 + h'^2} .
$$
L’intégrande ne dépend *pas* de $\theta$, donc la double intégrale dans la définition de zone se réduit à **produit** de $2\pi$ et l’intégrale dans $t$, qui est la formule dans l’énoncé.
:::
::::

## Intégrales de surface de fonctions scalaires

:::definizione{#integrale-di-superficie titolo="Intégrale de surface"}
Soit $\Sigma = \mathbf{r}(D)$ une surface régulière et $f : \Sigma \to \mathbb{R}$ une fonction continue. La **surface intégrale** de $f$ sur $\Sigma$ est
$$
\iint_\Sigma f \, d\sigma = \iint_D f\bigl( \mathbf{r}(u, v) \bigr) \, \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv .
$$
Le calcul suit toujours le même schéma : nous substituons la paramétrisation à la fonction, nous multiplions par la norme du vecteur normal et nous intégrons sur le domaine des paramètres. Pour $f = 1$, nous récupérons la surface de la surface. La valeur ne dépend pas de la paramétrisation. Si $f$ est la densité de surface d’une lamina en forme de $\Sigma$, l’intégrale est la **masse** de la lamina ; la même intégrale est utilisée pour calculer les centres de masse et les moments d’inertie des surfaces de matériau.
:::

:::esempio
Pour $\Sigma$, la partie du plan $z = 1 - x - y$ au-dessus du triangle $T$ avec les sommets $(0,0)$, $(1,0)$, $(0,1)$ nous avons $d\sigma = \sqrt{1 + 1 + 1} \, dx \, dy = \sqrt{3} \, dx \, dy$, donc
$$
\iint_\Sigma z \, d\sigma = \sqrt{3} \iint_T (1 - x - y) \, dx \, dy = \frac{\sqrt{3}}{6} .
$$
:::

## Surfaces orientées et flux

:::definizione{#superficie-orientata titolo="Surface orientée"}
Une surface normale $\Sigma$ est **orientées vers l’extérieur** lorsqu’un champ continu de vecteurs normaux d’unités $\mathbf{n}$ a été choisi sur elle. À chaque point, il y a deux vecteurs normaux unitaires possibles, opposés les uns aux autres, donc une surface orientale admet deux orientations. Une paramétrisation régulière induit l’orientation donnée par
$$
\mathbf{n} = \frac{\mathbf{r}_u \wedge \mathbf{r}_v}{\lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert} .
$$
Pour une surface fermée, c’est-à-dire une surface qui renferme une région d’espace bornée, telle qu’une sphère ou la limite d’un cube, l’orientation standard est celle de l’**unité extérieure normale**, qui se situe hors de la région fermée. Pour une surface cartésienne, l’orientation induite par la paramétrisation $\mathbf{r}(x,y) = (x, y, f(x,y))$ a un troisième composant positif et est appelée le **Orientation vers le haut**.

::grafico{xmin=-2.2 xmax=2.8 ymin=-2 ymax=2.4 uguale=1 nomi="x,z" curve="1.5*cos(t),1.5*sin(t),0,6.29" vettori="0.964,1.149,1.607,1.915,n;0.964,1.149,0.321,0.383,−n" punti="0.964,1.149" titolo="Section d’une sphère par un plan passant par son centre. En chaque point, il existe deux vecteurs normaux unitaires opposés. Pour une surface fermée, on choisit $\mathbf{n}$, orienté vers l’extérieur du domaine délimité par la surface"}

:::

:::osservazione
Il existe **surfaces *non* orientées**, sur lequel aucun choix continu du vecteur normal de l’unité n’est possible : l’exemple classique est la **Bande de Möbius**, une bande collée après une demi-tour, le long de laquelle le vecteur normal de l’unité transportait revient en permanence au point de départ avec l’orientation opposée. Les surfaces des exercices, des graphiques, des sphères, des cylindres et des parties d’exercices sont toutes orientées.
:::

:::definizione{#flusso titolo="Flux d’un champ de vecteurs"}
Soit $\Sigma$ une surface régulière orientée par le vecteur normal $\mathbf{n}$ et que $\mathbf{F} : A \subseteq \mathbb{R}^3 \to \mathbb{R}^3$ soit un champ vecteur continu défini sur un ensemble ouvert contenant $\Sigma$. Le **flux** de $\mathbf{F}$ à $\Sigma$ est
$$
\Phi_\Sigma(\mathbf{F}) = \iint_\Sigma \mathbf{F} \cdot \mathbf{n} \; d\sigma
= \iint_D \mathbf{F}\bigl( \mathbf{r}(u, v) \bigr) \cdot \bigl( \mathbf{r}_u \wedge \mathbf{r}_v \bigr) \, du \, dv ,
$$
où la seconde égalité tient lorsque la paramétrisation induit l’orientation choisie ; sinon le flux **changement de signe**. En passant de la première à la seconde expression, la norme $\lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert$ de l’élément de surface annule avec le dénominateur du vecteur unitaire, de sorte que dans le calcul réel nous intégrons le produit scalaire du champ avec le vecteur normal normalisé *non*. Si $\mathbf{F}$ est le champ de vitesse d’un fluide, le flux mesure le volume de fluide traversant $\Sigma$ par unité de temps, compte tenu d’un signe positif dans la direction de $\mathbf{n}$.
:::

:::teorema{#flusso-superficie-cartesiana titolo="Flux à travers une surface définie par une équation cartésienne"}
Si $\Sigma$ est le graphique de $f : D \to \mathbb{R}$ de la classe $C^1$ orienté vers le haut et $\mathbf{F} = (F_1, F_2, F_3)$ continue, alors
$$
\Phi_\Sigma(\mathbf{F}) = \iint_D \bigl( -F_1\, f_x - F_2\, f_y + F_3 \bigr) \, dx \, dy ,
$$
où les composants de $\mathbf{F}$ sont évalués à $(x, y, f(x, y))$. La formule découle de la définition du flux, puisque pour la paramétrisation cartésienne, le vecteur normal est $(-f_x, -f_y, 1)$. Il réduit le flux à travers un graphique à un **double intégrale sur le domaine de base**, sans écrire la paramétrisation explicitement.
:::

## Divergence et rotationnel

:::definizione{#divergenza titolo="Divergence"}
Soit $\mathbf{F} = (F_1, F_2, F_3)$ un champ vectoriel de classe $C^1$ sur un ensemble ouvert $A \subseteq \mathbb{R}^3$. La fonction **divergence** de $\mathbf{F}$ est la fonction scalaire
$$
\operatorname{div} \mathbf{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z} .
$$
Un champ avec une divergence identique à zéro est appelé **solénoïde**. La signification géométrique de la divergence est donnée par le **Théorème de divergence** : son intégrale sur une région est le flux extérieur à travers la frontière, donc $\operatorname{div} \mathbf{F}(P) > 0$ indique que plus de flux laisse un voisinage de $P$ que ne l’entre. Pour le champ radial $\mathbf{F}(x, y, z) = (x, y, z)$ nous avons $\operatorname{div} \mathbf{F} = 3$ à chaque point.

::grafico{xmin=-3.2 xmax=3.2 ymin=-3 ymax=3 uguale=1 curve="cos(t),sin(t),0,6.29" vettori="0.59,0.12,0.88,0.18;1,0.67,1.5,1;1.77,0.35,2.65,0.53;0.33,0.5,0.5,0.75;0.23,1.18,0.35,1.77;1,1.5,1.5,2.24;-0.12,0.59,-0.18,0.88;-0.67,1,-1,1.5;-0.35,1.77,-0.53,2.65;-0.5,0.33,-0.75,0.5;-1.18,0.23,-1.77,0.35;-1.5,1,-2.24,1.5;-0.59,-0.12,-0.88,-0.18;-1,-0.67,-1.5,-1;-1.77,-0.35,-2.65,-0.53;-0.33,-0.5,-0.5,-0.75;-0.23,-1.18,-0.35,-1.77;-1,-1.5,-1.5,-2.24;0.12,-0.59,0.18,-0.88;0.67,-1,1,-1.5;0.35,-1.77,0.53,-2.65;0.5,-0.33,0.75,-0.5;1.18,-0.23,1.77,-0.35;1.5,-1,2.24,-1.5" titolo="Le champ radial $\mathbf{F}(x, y, z) = (x, y, z)$ dans le plan $z = 0$. Les flèches pointent vers l’extérieur de chaque cercle centré à l’origine, conformément à $\operatorname{div} \mathbf{F} = 3 > 0$"}

:::

:::definizione{#rotore titolo="Rotationnel"}
Le **rotationnel** d’un champ $\mathbf{F} = (F_1, F_2, F_3)$ de classe $C^1$ est le champ vectoriel
$$
\operatorname{rot} \mathbf{F} =
\left( \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z},\;
\frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x},\;
\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right),
$$
dont on se souvient par l’expansion formelle du déterminant
$$
\operatorname{rot} \mathbf{F} = \nabla \wedge \mathbf{F} =
\begin{vmatrix}
\mathbf{i} & \mathbf{j} & \mathbf{k} \\[4pt]
\dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt]
F_1 & F_2 & F_3
\end{vmatrix} .
$$
Un champ dont le rotationnel est identiquement nul est dit **irrotationnel**. **Théorème de Stokes** donne l’interprétation du rotationnel. Le flux du rotationnel à travers une surface est égal à la circulation du champ le long du bord. Le rotationnel mesure ainsi la tendance locale du champ à faire tourner le fluide qui le suit. Pour le champ $\mathbf{F} = (-y, x, 0)$, qui tourne autour de l’axe $z$, nous calculons $\operatorname{rot} \mathbf{F} = (0, 0, 2)$ : un vecteur dirigé le long de l’axe de rotation.
:::

::::teorema{#proprieta-divergenza-rotore titolo="Propriétés de la divergence et du rotationnel"}
La divergence et le rotationnel sont **linéaire**. De plus, pour chaque fonction $f$ de classe $C^2$ et chaque champ $\mathbf{F}$ de classe $C^2$ sur un ensemble ouvert $A \subseteq \mathbb{R}^3$ les identités suivantes sont maintenues :
$$
\operatorname{rot} \bigl( \nabla f \bigr) = \mathbf{0},
\qquad
\operatorname{div} \bigl( \operatorname{rot} \mathbf{F} \bigr) = 0 .
$$
La première identité indique que *tout* champ de gradients est **irrotationnel**. Comme tout champ conservatif est un champ de gradients, le calcul du rotationnel constitue un premier test pour savoir si un champ est conservatif, comme dans le chapitre sur les champs de vecteurs. La seconde identité montre que tout rotationnel est **solénoïde**. Un champ dont la divergence est non nulle ne peut donc être le rotationnel d’un champ $C^2$.

:::dimostrazione
Pour la première identité, le premier composant de $\operatorname{rot}(\nabla f)$ est
$$
\frac{\partial}{\partial y} \frac{\partial f}{\partial z} - \frac{\partial}{\partial z} \frac{\partial f}{\partial y}
= f_{zy} - f_{yz} = 0 ,
$$
puisque $f$ est de classe $C^2$ et **Théorème de Schwarz** s’applique ; les deux autres composants s’annulent de la même manière. Pour la deuxième identité nous calculons
$$
\operatorname{div} \bigl( \operatorname{rot} \mathbf{F} \bigr)
= \frac{\partial}{\partial x} \left( \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z} \right)
+ \frac{\partial}{\partial y} \left( \frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x} \right)
+ \frac{\partial}{\partial z} \left( \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right),
$$
et les six deuxièmes dérivées mixtes **annuler par paire**, encore une fois par le théorème de Schwarz.
:::
::::

:::richiamo{titolo="Théorème de Schwarz"}
Si $f$ est de classe $C^2$ sur un ensemble ouvert, alors les dérivées de seconde mixte **coïncident** : $f_{xy} = f_{yx}$, et la même chose pour chaque paire de variables.
:::

:::attenzione
Un champ irrotationnel n’est *pas* nécessairement **conservatif** : le champ $\mathbf{F} = \left( \dfrac{-y}{x^2 + y^2},\, \dfrac{x}{x^2 + y^2},\, 0 \right)$ a une boucle nulle sur son domaine mais la circulation $2\pi$ le long d’un cercle autour de l’axe $z$. L’implication inverse nécessite une hypothèse sur le domaine, et nous nous référons au chapitre sur les champs vectoriels.
:::

## Le théorème de la divergence

:::definizione{#dominio-regolare titolo="Domaine régulier de l’espace"}
Un ensemble fermé et borné $V \subset \mathbb{R}^3$ est un **domaine régulier** si sa limite $\partial V$ est l’union d’un nombre fini de surfaces régulières, orientées avec l’unité extérieure normale $\mathbf{n}$, pointant hors de $V$. La boule, le cube, le cylindre solide et les régions situées entre deux graphiques sont des domaines réguliers. Le théorème de divergence est indiqué sur ces ensembles.
:::

::::teorema{#teorema-della-divergenza titolo="Théorème de la divergence (Gauss)"}
Soit $V \subset \mathbb{R}^3$ un domaine régulier avec une limite $\partial V$ orientée avec l’unité extérieure normale, et que $\mathbf{F}$ soit un champ vecteur de classe $C^1$ sur un ensemble ouvert contenant $V$. Alors
$$
\iint_{\partial V} \mathbf{F} \cdot \mathbf{n} \; d\sigma
= \iiint_V \operatorname{div} \mathbf{F} \; dx \, dy \, dz .
$$
Le théorème transforme un **flux** en **triple intégrale** et vice versa. Dans les exercices, il est pratique lorsque la surface est fermée et la divergence est simple : le flux extérieur du champ radial $\mathbf{F} = (x, y, z)$ à la surface fermée *n’importe lequel* est égal à $3 \operatorname{Vol}(V)$, sans aucune paramétrisation.

:::dimostrazione
Nous prouvons l’identité du troisième composant,
$$
\iint_{\partial V} F_3 \, \mathbf{k} \cdot \mathbf{n} \; d\sigma = \iiint_V \frac{\partial F_3}{\partial z} \, dx \, dy \, dz ,
$$
dans le cas où $V$ est normal par rapport à l’axe $z$, c’est-à-dire :
$$
V = \bigl\{ (x, y, z) : (x, y) \in D,\; g(x, y) \leq z \leq h(x, y) \bigr\}
$$
avec $g, h$ de la classe $C^1$ sur $D$. Par les formules de réduction pour les trois intégrales, le côté droit est
$$
\iint_D \left( \int_{g(x,y)}^{h(x,y)} \frac{\partial F_3}{\partial z} \, dz \right) dx \, dy
= \iint_D \Bigl( F_3\bigl(x, y, h(x,y)\bigr) - F_3\bigl(x, y, g(x,y)\bigr) \Bigr) \, dx \, dy ,
$$
par la variable **théorème fondamental de l’analyse** appliquée à la variable $z$. Le côté gauche se sépare au-dessus des trois parties de la frontière. Sur le graphique supérieur $z = h(x, y)$, l’unité extérieure est normale, elle est donc parallèle à $(-h_x, -h_y, 1)$ et le flux de $F_3 \mathbf{k}$ est égal à $\iint_D F_3(x, y, h(x,y)) \, dx \, dy$, par la formule du flux à travers une surface cartésienne. Sur le graphique inférieur $z = g(x, y)$, l’unité extérieure est normale et les points vers le bas, donc le flux est égal à $-\iint_D F_3(x, y, g(x,y)) \, dx \, dy$. Sur la surface latérale, où $(x, y)$ court le long de la limite de $D$, le vecteur normal de l’unité est horizontal, donc $\mathbf{k} \cdot \mathbf{n} = 0$ et la contribution est **nulle**. La somme des trois contributions **coïncide avec le côté droit**, et cela prouve l’identité du troisième volet. Si $V$ est également normal en ce qui concerne les axes $x$ et $y$, les identités analogues pour $F_1$ et $F_2$ sont prouvées de la même manière et la somme des trois donne le théorème. Pour un domaine régulier arbitraire, nous décomposons $V$ en un nombre fini de domaines normaux : les flux à travers les surfaces de coupe intérieure s’annulent par paires, puisque les deux parties adjacentes les croisent avec des normales d’unité opposées.
:::
::::

:::richiamo{titolo="Flux à travers une surface définie par une équation cartésienne"}
Si $\Sigma$ est le graphique de $f$ sur $D$ orienté vers le haut, alors $\Phi_\Sigma(\mathbf{F}) = \displaystyle\iint_D \bigl( -F_1 f_x - F_2 f_y + F_3 \bigr) \, dx \, dy$.
:::

:::osservazione
Le théorème de divergence applique *aussi* aux surfaces non fermées, par **les fermer**. Si $\Sigma$ est une surface avec limite, nous ajoutons une **surface auxiliaire** $\Sigma'$ de sorte que $\Sigma \cup \Sigma'$ enferme un domaine régulier $V$ ; alors le flux à travers $\Sigma$ est l’intégrale de la divergence sur $V$ moins le flux à travers $\Sigma'$, avec les orientations extérieures. La technique est pratique lorsque $\Sigma'$ est un disque plat, sur lequel le flux est calculé en quelques droites.
:::

## Théorème de Stokes

:::definizione{#orientazione-coerente titolo="Orientation compatible d’une surface et de son bord"}
Soit $\Sigma$ une surface régulière orientée par le vecteur $\mathbf{n}$ de l’unité, dont la limite $\partial\Sigma$ est une courbe fermée régulière à la pièce. La limite est **orientées de manière compatible** avec $\Sigma$ si, pour un observateur debout le long de $\mathbf{n}$ et marchant le long de la limite dans la direction choisie, la surface reste sur leur **gauche**. Pour une surface cartésienne orientée vers le haut, l’orientation compatible de la limite est dans le sens antihoraire, comme on le voit d’en haut. La compatibilité des deux orientations est une hypothèse du théorème de Stokes : inverser *Un seul* des deux change le signe de l’égalité.
:::

::::teorema{#teorema-di-stokes titolo="Théorème de Stokes et circulation du champ"}
Soit $\Sigma$ une surface régulière orientée avec une bordure orientée $\partial\Sigma$ de manière compatible, et que $\mathbf{F}$ soit un champ vectoriel de classe $C^1$ sur un ensemble ouvert contenant $\Sigma$. Alors
$$
\oint_{\partial\Sigma} \mathbf{F} \cdot d\mathbf{r}
= \iint_\Sigma \operatorname{rot} \mathbf{F} \cdot \mathbf{n} \; d\sigma .
$$
La **circulation** d’un champ le long d’une courbe fermée dans l’espace est la surface **flux du rotationnel** à *n’importe lequel* orientée dont la limite est compatiblement orientée vers cette courbe. Dans les exercices, on utilise le théorème dans les deux sens. Une circulation difficile à calculer se ramène au flux d’un rotationnel souvent simple. Parmi les surfaces de même bord, on choisit alors la plus commode, généralement une portion de plan.

:::dimostrazione
Pour une surface cartésienne $z = f(x, y)$ sur un domaine $D$ du plan, la ligne intégrale le long de $\partial\Sigma$ est réécrite, en remplaçant la paramétrisation de la limite, comme une ligne intégrale le long de la limite de $D$ dans le plan $xy$. On applique **Théorème de Green** à ce dernier. Un calcul direct par dérivation des fonctions composées montre que l’intégrande obtenu coïncide avec $\operatorname{rot} \mathbf{F} \cdot (-f_x, -f_y, 1)$, c’est-à-dire avec l’intégrande du flux du rotationnel. Le cas général est obtenu en décomposant la surface en portions cartésiennes : le long de l’intérieur coupe les circulations s’annulent par paires, puisque chaque coupe est traversée deux fois dans des directions opposées. La rédaction de toutes les étapes ne nécessite que des manipulations de dérivées, mais est longue, et nous nous référons aux manuels standard du cours.
:::
::::

:::richiamo{titolo="Théorème de Green"}
Si $D \subset \mathbb{R}^2$ est un domaine régulier avec la limite $\partial D$ traversée dans le sens antihoraire et que $P, Q$ est de classe $C^1$ sur un ensemble ouvert contenant $D$, alors
$$
\oint_{\partial D} P \, dx + Q \, dy = \iint_D \left( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \right) dx \, dy .
$$
:::

:::osservazione{#green-caso-particolare}
Le théorème de Green est le **cas spécial du théorème de Stokes** dans lequel la surface est plane. Soit $\Sigma = D$ un domaine régulier dans le plan $z = 0$ orienté avec $\mathbf{n} = \mathbf{k}$, et soit $\mathbf{F} = (P, Q, 0)$ avec $P$ et $Q$ indépendamment de $z$. Le bord orienté de façon compatible est celui de $D$ parcouru dans le sens trigonométrique. La circulation se réduit à $\oint_{\partial D} P \, dx + Q \, dy$ et le flux du rotationnel à
$$
\iint_D \operatorname{rot} \mathbf{F} \cdot \mathbf{k} \; d\sigma
= \iint_D \left( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \right) dx \, dy ,
$$
puisque la troisième composante du rotationnel de $(P, Q, 0)$ vaut $Q_x - P_y$. L’égalité de Stokes devient **Formule de Green**.
:::

:::osservazione
Le théorème de Stokes explique le lien entre les champs irrotationnels et les champs conservatifs. Si $\operatorname{rot} \mathbf{F} = \mathbf{0}$ sur un ensemble ouvert dans lequel *chaque* courbe fermée est la limite d’une surface contenue dans le ensemble ouvert, alors chaque circulation de $\mathbf{F}$ est zéro, donc le champ est **conservatif**. La condition du domaine et ses conséquences sont traitées dans le chapitre sur les champs vectoriels.
:::
