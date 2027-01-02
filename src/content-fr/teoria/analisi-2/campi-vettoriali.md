---
titolo: "Champs de vecteurs et théorème de Green"
sommario: "Champs de vecteurs dans le plan et dans l’espace, travail le long d’une courbe et champs dérivant d’un potentiel. Champs irrotationnels, domaines simplement connexes et calcul d’aires par le théorème de Green."
---

## Champs de vecteurs

:::definizione{#campo-vettoriale titolo="Champ de vecteurs"}
Un **champ de vecteurs** sur un ensemble ouvert $A \subseteq \mathbb{R}^2$ est une fonction $F : A \to \mathbb{R}^2$ qui assigne un vecteur à chaque point,
$$
F(x, y) = \bigl( F_1(x, y),\; F_2(x, y) \bigr),
$$
où $F_1$ et $F_2$, la **composants** du champ, sont des fonctions scalaires sur $A$. Dans l’espace, un champ vectoriel sur $A \subseteq \mathbb{R}^3$ comporte trois composantes, $F = (F_1, F_2, F_3)$. Le champ est dit être de classe $C^k$ si ses composants sont de classe $C^k$. Un champ vecteur est le modèle mathématique d’une force qui dépend du point, comme le champ gravitationnel ou un champ électrique ; l’image typique montre à chaque point du plan une flèche avec la direction et la longueur du vecteur associé.
:::

:::esempio
$F(x, y) = (-y, x)$ est un champ vectoriel de classe $C^{\infty}$ sur $\mathbb{R}^2$. A chaque point, le vecteur $(-y, x)$ est perpendiculaire au vecteur de position $(x, y)$, puisque le produit scalaire $(-y) \cdot x + x \cdot y$ est zéro, d’où les flèches **rotation autour de l’origine** dans le sens antihoraire. Un exemple dans l’espace est le champ $F(x, y, z) = (yz, xz, xy)$, de la classe $C^{\infty}$ sur $\mathbb{R}^3$.

::grafico{xmin=-3.2 xmax=3.2 ymin=-3 ymax=3 uguale=1 vettori="0.8,0,0.8,0.32;1.48,0.61,1.23,1.2;2.4,0,2.4,0.96;0.57,0.57,0.34,0.79;0.61,1.48,0.02,1.72;1.7,1.7,1.02,2.38;0,0.8,-0.32,0.8;-0.61,1.48,-1.2,1.23;0,2.4,-0.96,2.4;-0.57,0.57,-0.79,0.34;-1.48,0.61,-1.72,0.02;-1.7,1.7,-2.38,1.02;-0.8,0,-0.8,-0.32;-1.48,-0.61,-1.23,-1.2;-2.4,0,-2.4,-0.96;-0.57,-0.57,-0.34,-0.79;-0.61,-1.48,-0.02,-1.72;-1.7,-1.7,-1.02,-2.38;0,-0.8,0.32,-0.8;0.61,-1.48,1.2,-1.23;0,-2.4,0.96,-2.4;0.57,-0.57,0.79,-0.34;1.48,-0.61,1.72,-0.02;1.7,-1.7,2.38,-1.02" titolo="Le champ $F(x, y) = (-y, x)$ en quelques points de trois cercles centrés à l’origine. Les flèches tournent dans le sens trigonométrique et s’allongent à mesure qu’on s’éloigne de l’origine"}

:::

:::osservazione
Chaque fonction scalaire $f$ de classe $C^1$ sur un ensemble ouvert $A$ génère un champ vectoriel, son **gradient** $\nabla f = (f_x, f_y)$. La question centrale de ce chapitre est la *inverse* : étant donné un champ $F$, déterminer s’il existe une fonction scalaire dont $F$ est le gradient. Pour le gradient, nous nous référons au chapitre sur le calcul différentiel.
:::

## Travail et circulation

:::richiamo{titolo="Intégrale curviligne de seconde espèce"}
Soit $F$ un champ vectoriel continu sur un ensemble ouvert $A$ et soit $\gamma$ une courbe régulière avec trace dans $A$, avec paramétrisation $r : [a, b] \to A$. La ligne intégrale de $F$ le long de $\gamma$ est
$$
\int_{\gamma} F \cdot dr = \int_{a}^{b} F(r(t)) \cdot r'(t) \, dt ,
$$
où le point indique le produit scalaire. Le **changement de signe** intégrale si la direction de déplacement est inversée et ne dépend *pas* de la paramétrisation choisie, à condition que la direction soit la même. La définition et les propriétés sont dans le chapitre sur les courbes et les intégrales curvilignes.
:::

:::definizione{#lavoro-e-circuitazione titolo="Travail et circulation"}
La ligne intégrale du second type de champ $F$ le long d’une courbe orientée $\gamma$ est appelée **travail** de $F$ le long de $\gamma$. Dans le plan il est également écrit dans la forme
$$
\int_{\gamma} F_1 \, dx + F_2 \, dy ,
$$
qui dans le calcul devient $\displaystyle\int_a^b \bigl( F_1(r(t))\, x'(t) + F_2(r(t))\, y'(t) \bigr) dt$. Si la courbe est fermée, c’est-à-dire $r(a) = r(b)$, l’œuvre est appelée **circulation** de $F$ le long de $\gamma$ et est indiquée par
$$
\oint_{\gamma} F \cdot dr .
$$
Le nom vient de la physique : si $F$ est une force, l’intégrale mesure le travail effectué par la force sur une particule qui voyage le long de la courbe. Circulation est l’outil avec lequel les champs **non conservatifs** sont reconnus, comme le montre le théorème de caractérisation.
:::

:::esempio{titolo="Calcul du travail"}
Travaux de $F(x, y) = (y, x^2)$ le long du segment de $(0, 0)$ à $(1, 1)$, paramétrés par $r(t) = (t, t)$ avec $t \in [0, 1]$. Comme $r'(t) = (1, 1)$ et $F(r(t)) = (t, t^2)$, le travail est
$$
\int_0^1 (t \cdot 1 + t^2 \cdot 1) \, dt = \frac{1}{2} + \frac{1}{3} = \frac{5}{6} .
$$
:::

## Champs conservatifs et potentiel

:::definizione{#campo-conservativo titolo="Champ conservatif et potentiel"}
Un champ vecteur $F$ continu sur un ensemble ouvert connecté $A$ est dit être **conservatif** dans $A$ s’il *existe* une fonction $U : A \to \mathbb{R}$ de classe $C^1$ telle que
$$
\nabla U(x) = F(x) \qquad \text{pour tout } x \in A .
$$
La fonction $U$ est appelée un **potentiel** de $F$ dans $A$. Dans le plan, l’état signifie $U_x = F_1$ et $U_y = F_2$ ; dans l’espace on ajoute $U_z = F_3$. La propriété **dépend du ensemble** $A$ : le même champ peut être conservatif sur un ensemble ouvert et ne pas l’être sur un ensemble ouvert plus grand, comme le contre-exemple du champ de rotation le montre.
:::

:::esempio
$F(x, y) = (2x, 2y)$ est **conservatif** sur $\mathbb{R}^2$ avec $U(x, y) = x^2 + y^2$, puisque $U_x = 2x = F_1$ et $U_y = 2y = F_2$. $U(x, y) = x^2 + y^2 + 7$ est également un potentiel du même champ, donc le potentiel **n’est pas unique**.
:::

::::teorema{#lavoro-campo-conservativo titolo="Travail d’un champ conservatif"}
Soit $F$ prudent sur un ensemble ouvert connecté $A$ avec $U$ potentiel et soit $\gamma$ une courbe régulière à la pièce avec trace dans $A$, du point $P$ au point $Q$. Alors
$$
\int_{\gamma} F \cdot dr = U(Q) - U(P) .
$$
Le travail dépend de **seulement sur les paramètres** de la courbe et non du chemin qui les relie ; en particulier, la circulation le long de *chaque* courbe fermée est nulle. Ce théorème est l’analogue à plusieurs variables du théorème fondamental du calcul et dans les exercices il remplace le calcul direct de l’intégrale curviligne : une fois qu’un potentiel est trouvé, le travail est une différence de deux valeurs.

::grafico{xmin=-0.5 xmax=5 ymin=-0.6 ymax=3.6 uguale=1 curve="0.5+3.5*t,0.5+2*t,0,1;0.5+3.5*t,0.5+2*t+1.5*sin(pi*t),0,1;0.5+3.5*t,0.5+2*t-1.2*sin(pi*t),0,1" vettori="1.97,1.34,2.53,1.66;1.97,0.178,2.53,0.498;1.97,2.793,2.53,3.113" punti="0.5,0.5,pieno,P;4,2.5,pieno,Q" etichette="2.9,1.45,γ₁;0.9,2.2,γ₂;3.4,0.75,γ₃" titolo="Trois courbes de $P$ à $Q$. Pour un champ conservatif, le travail le long de chacune d’elles vaut $U(Q) - U(P)$"}

:::dimostrazione
Soit $r : [a, b] \to A$ une paramétrisation régulière de $\gamma$ avec $r(a) = P$ et $r(b) = Q$, et que $g(t) = U(r(t))$. Puisque $U$ est de classe $C^1$, par la **dérivation d’une fonction composée** $g$ est différentiable et
$$
g'(t) = \nabla U(r(t)) \cdot r'(t) = F(r(t)) \cdot r'(t) .
$$
Par le **théorème fondamental de l’analyse**, donc,
$$
\int_{\gamma} F \cdot dr = \int_a^b g'(t) \, dt = g(b) - g(a) = U(Q) - U(P) .
$$
Si la courbe est régulière, l’argument est appliqué à chaque pièce et les résultats sont ajoutés ; les valeurs de $U$ aux points de jonction apparaissent une fois avec un signe plus et une fois avec un signe moins, donc ils annulent par paires.
:::
::::

:::richiamo{titolo="Dérivation d’une fonction composée"}
Si $U$ est de classe $C^1$ sur $A$ et $r : [a, b] \to A$ est différentiable, alors $t \mapsto U(r(t))$ est différentiable et sa dérivée est $\nabla U(r(t)) \cdot r'(t)$.
:::

:::osservazione
Sur un ensemble ouvert connecté deux potentiels du même champ **différent d’une constante**. En effet, si $\nabla U = \nabla V = F$, la différence $W = U - V$ a un gradient zéro à chaque point ; sur un ensemble ouvert connecté, une fonction $C^1$ avec un gradient zéro est constante, donc $U = V + c$. Pour cette raison, le potentiel est toujours écrit avec une constante additive arbitraire, comme la primitive d’une fonction d’une variable.
:::

## Indépendance du chemin suivi

::::teorema{#caratterizzazione-conservativi titolo="Caractérisation des champs conservatifs"}
Soit $F$ un champ vectoriel continu sur un ensemble ouvert connecté $A$. Les trois conditions suivantes sont équivalentes.

1. $F$ est conservatif dans $A$.
2. Le travail de $F$ dépend *uniquement* des paramètres : pour chaque paire de courbes régulières en $A$ avec les mêmes paramètres et la même orientation, le travail effectué le long des deux courbes est égal.
3. La circulation de $F$ sur chaque courbe fermée régulière dans le sens des pièces dans $A$ est nulle.

Le théorème fournit le critère par lequel on prouve qu’un champ n’est pas prudent : une fois que la courbe fermée *un seul* avec circulation non nulle est trouvée, la condition 3 n’est pas satisfaite, d’où l’absence de potentiel. La même équivalence justifie la construction du potentiel comme travail le long d’un chemin polygonal.

:::dimostrazione
La condition 1 implique la condition 2 par le théorème sur le travail d’un champ conservatif, puisque le travail est égal à $U(Q) - U(P)$ quelle que soit la courbe de $P$ à $Q$.

Les conditions 2 et 3 sont **équivalent**. Si le travail dépend uniquement des paramètres et que $\gamma$ est fermé avec le point initial et le point final $P$, on fixe un point $Q$ de la trace différent de $P$ et divise $\gamma$ en deux arcs, $\gamma_1$ de $P$ à $Q$ et une seconde arc de $Q$ à $P$, dont $\gamma_2$ inverse va de $P$ à $Q$ ; le travail effectué le long de $\gamma_1$ est égal à celui effectué le long de $\gamma_2$, donc le travail effectué le long de $\gamma_1$ suivi de $\gamma_2$ inversé, c’est-à-dire le long de $\gamma$, est nul. Inversement, si chaque circulation est nulle et que $\gamma_1$, $\gamma_2$ est deux courbes de $P$ à $Q$, la courbe obtenue en traversant $\gamma_1$ et $\gamma_2$ dans la direction opposée est fermée, d’où son travail est nul, et le travail effectué le long de $\gamma_1$ est égal à celui effectué le long de $\gamma_2$.

La condition 2 implique la condition 1. La fixation de $P_0 \in A$, pour chaque $x \in A$, définit $U(x)$ comme le travail de $F$ sur n’importe quelle courbe régulière en $A$ de $P_0$ à $x$ ; une telle courbe existe parce qu’un sous-ensemble ouvert connecté de $\mathbb{R}^n$ est polygonalement connecté, et la valeur ne dépend pas de la courbe par l’hypothèse. On vérifie que $U_x = F_1$ au point $(x, y)$ : pour le petit $h$, le segment horizontal de $(x, y)$ à $(x + h, y)$ est contenu dans $A$, et en choisissant comme chemin vers $(x + h, y)$ un chemin vers $(x, y)$ suivi du segment on obtient
$$
U(x + h, y) - U(x, y) = \int_0^1 F_1(x + th, y)\, h \, dt ,
$$
puisque sur le segment, le deuxième composant de la paramétrisation $r(t) = (x + th, y)$ est constant. Diviser par $h$ et prendre la limite comme $h \to 0$, par la continuité de $F_1$, le taux d’accroissement tend vers $F_1(x, y)$. Le même argument avec les segments verticaux donne $U_y = F_2$. Les dérivées partielles de $U$ coïncident avec les composants de $F$, qui sont continus, donc $U$ est de classe $C^1$ et $\nabla U = F$.
:::
::::

:::richiamo{titolo="Travail d’un champ conservatif"}
Si $F = \nabla U$ sur $A$ et $\gamma$ est une courbe régulière en $A$ de $P$ à $Q$, alors le travail de $F$ le long de $\gamma$ est $U(Q) - U(P)$.
:::

## Champs irrotationnels

:::definizione{#campo-irrotazionale titolo="Champ irrotationnel et forme différentielle fermée"}
Un champ $F = (F_1, F_2)$ de la classe $C^1$ sur un ensemble ouvert $A \subseteq \mathbb{R}^2$ est dit être **irrotationnel**, ou **fermé**, si
$$
\frac{\partial F_1}{\partial y}(x, y) = \frac{\partial F_2}{\partial x}(x, y) \qquad \text{pour tout } (x, y) \in A .
$$
Dans l’espace, le champ **rotationnel** d’un champ $F = (F_1, F_2, F_3)$ de classe $C^1$ est le champ vectoriel
$$
\operatorname{rot} F = \left( \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z},\;\; \frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x},\;\; \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right),
$$
et $F$ est dit être irrotationnel si $\operatorname{rot} F = (0, 0, 0)$ à chaque point de $A$. Dans le plan, on retrouve le cas particulier où $F_3 = 0$ et où les composantes ne dépendent pas de $z$. Seule la troisième composante du rotationnel subsiste. L’irrotationalité est vérifiée avec un calcul de dérivées partielles, donc dans les exercices c’est toujours la vérification *premier* sur un champ donné.
:::

::::teorema{#conservativo-implica-irrotazionale titolo="Tout champ conservatif de classe C¹ est irrotationnel"}
Soit $F$ un champ de classe $C^1$ sur un ensemble ouvert connecté $A$. Si $F$ est conservatif dans $A$, alors $F$ est irrotationnel dans $A$. La condition est *nécessaire* et est utilisée dans la contraposée : si les dérivées croisés ne coïncident pas, le champ **n’est pas conservatif** et la recherche des fins potentielles.

:::dimostrazione
Soit $U$ un potentiel de $F$ dans le plan, avec $U_x = F_1$ et $U_y = F_2$. Puisque $F$ est de classe $C^1$, les dérivées secondaires mixtes de $U$ existent et sont continus, donc **Théorème de Schwarz** s’applique et
$$
\frac{\partial F_1}{\partial y} = \frac{\partial^2 U}{\partial y \, \partial x} = \frac{\partial^2 U}{\partial x \, \partial y} = \frac{\partial F_2}{\partial x} .
$$
Dans l’espace, le même échange des dérivées, appliqué aux trois paires de variables, annule les trois composantes du rotationnel.
:::
::::

:::richiamo{titolo="Théorème de Schwarz"}
Si les dérivées mixtes de second de $U$ existent et sont continus dans un ensemble ouvert, alors à chaque point du ensemble ouvert ils **coïncident**. La proposition complète est dans le chapitre sur le calcul différentiel.
:::

:::attenzione
L’implication inverse n’est *pas* vraie en général : il existe **les champs irrotationnels qui ne sont pas conservatifs**. Le contre-exemple classique est le champ de rotation
$$
F(x, y) = \left( \frac{-y}{x^2 + y^2},\; \frac{x}{x^2 + y^2} \right),
$$
de classe $C^{\infty}$ sur le ensemble ouvert connecté $A = \mathbb{R}^2 \setminus \{(0, 0)\}$. Le champ est irrotationnel, puisque les deux dérivées croisés sont égaux
$$
\frac{\partial F_1}{\partial y} = \frac{\partial F_2}{\partial x} = \frac{y^2 - x^2}{(x^2 + y^2)^2} .
$$
Le long du cercle $r(t) = (\cos t, \sin t)$ avec $t \in [0, 2\pi]$, traversé dans le sens antihoraire, on a $F(r(t)) = (-\sin t, \cos t) = r'(t)$, d’où la circulation est
$$
\oint_{\gamma} F \cdot dr = \int_0^{2\pi} (\sin^2 t + \cos^2 t) \, dt = 2\pi \neq 0 .
$$
Par le **théorème de caractérisation** le champ **n’est pas conservatif** dans $A$. L’obstacle est le point $(0,0)$ retiré du domaine : la notion de domaine simplement connecté rend cette idée précise.

::grafico{xmin=-3.2 xmax=3.2 ymin=-3 ymax=3 uguale=1 curve="cos(t),sin(t),0,6.29" vettori="1,0,1,0.75;1.39,0.8,1.15,1.21;2.4,0,2.4,0.31;0.5,0.87,-0.15,1.24;0,1.6,-0.47,1.6;1.2,2.08,0.93,2.23;-0.5,0.87,-1.15,0.49;-1.39,0.8,-1.62,0.39;-1.2,2.08,-1.47,1.92;-1,0,-1,-0.75;-1.39,-0.8,-1.15,-1.21;-2.4,0,-2.4,-0.31;-0.5,-0.87,0.15,-1.24;0,-1.6,0.47,-1.6;-1.2,-2.08,-0.93,-2.23;0.5,-0.87,1.15,-0.49;1.39,-0.8,1.62,-0.39;1.2,-2.08,1.47,-1.92" punti="0,0,vuoto" titolo="Champ de rotation. Les flèches sont tangentes aux cercles centrés à l’origine et ont une longueur proportionnelle à $\dfrac{1}{\sqrt{x^2 + y^2}}$. L’origine n’appartient pas au domaine"}

:::

## Domaines simplement connexes

:::definizione{#semplicemente-connesso titolo="Ouvert simplement connexe"}
Un ensemble ouvert connecté $A \subseteq \mathbb{R}^n$ est dit être **simplement connexe** si *chaque* courbe fermée avec trace dans $A$ peut être déformée en continu, tout en restant dans $A$, jusqu’à ce qu’il se rétrécisse à un point. Dans le plan, l’état a une lecture géométrique : $A$ est simplement connecté quand il **n’a pas de trous**, c’est-à-dire que la région fermée par chaque courbe fermée en $A$ est entièrement contenue dans $A$.

- Simplement connecté : $\mathbb{R}^2$ et $\mathbb{R}^3$, disques et boules, rectangles, chaque ensemble convexe, chaque demi-plan, $\mathbb{R}^3$ moins un point.
- Non simplement connecté : $\mathbb{R}^2 \setminus \{(0,0)\}$, un annulaire, $\mathbb{R}^3$ moins une droite.

Dans le plan, le retrait d’un point crée un trou, car un cercle autour du point ne peut être contracté sans le traverser ; dans l’espace, une courbe fermée peut contourner un point manquant, donc $\mathbb{R}^3$ moins un point reste simplement connecté, tandis qu’une droite supprimée *ne peut pas* est contournée.

::grafico{xmin=-4 xmax=4.5 ymin=-1.6 ymax=2.1 uguale=1 area="sqrt(abs(1.69-(x+2.2)^2));-sqrt(abs(1.69-(x+2.2)^2));-3.5;-0.9|sqrt(abs(1.69-(x-2.2)^2));-sqrt(abs(1.69-(x-2.2)^2));0.9;1.7|sqrt(abs(1.69-(x-2.2)^2));sqrt(abs(0.25-(x-2.2)^2));1.7;2.7|-sqrt(abs(0.25-(x-2.2)^2));-sqrt(abs(1.69-(x-2.2)^2));1.7;2.7|sqrt(abs(1.69-(x-2.2)^2));-sqrt(abs(1.69-(x-2.2)^2));2.7;3.5" curve="-2.2+1.3*cos(t),1.3*sin(t),0,6.29;2.2+0.9*cos(t),0.9*sin(t),0,6.29;2.2+0.5*cos(t),0.5*sin(t),0,6.29;2.2+1.3*cos(t),1.3*sin(t),0,6.29" etichette="-3.9,1.6,simplement connexe;0.7,1.6,non simplement connexe" titolo="Un disque est simplement connexe, une couronne ne l’est pas. La courbe en pointillés entoure le trou et ne peut pas se réduire à un point sans sortir de la couronne"}

:::

:::teorema{#irrotazionale-su-semplicemente-connesso titolo="Sur un ouvert simplement connexe, tout champ irrotationnel est conservatif"}
Soit $F$ un champ de classe $C^1$ qui est irrotationnel sur un ensemble ouvert simplement connecté $A$. $F$ est alors **conservatif** dans $A$. Avec la condition nécessaire, le théorème donne le critère utilisé dans les exercices, avec deux contrôles en suite :
$$
\begin{cases}
\dfrac{\partial F_1}{\partial y} = \dfrac{\partial F_2}{\partial x} \ \text{dans } A \\[10pt]
A \ \text{simplement connexe}
\end{cases}
\implies F \ \text{Le Conseil de l’Europe a } A .
$$
Dans le plan, pour un domaine dont la limite est une courbe fermée contenue dans $A$ avec la région fermée, la preuve est de **Théorème de Green** : la circulation est la double intégrale de $\dfrac{\partial F_2}{\partial x} - \dfrac{\partial F_1}{\partial y}$, qui est la fonction nulle, donc toute circulation de ce type est zéro. La preuve générale exige une théorie de l’homotopie et est omise. Le contre-exemple du champ de rotation montre que l’hypothèse sur le domaine *ne peut pas* est supprimée ; sur un ensemble ouvert qui n’est pas simplement connecté le théorème ne donne aucune information et l’analyse se fait par calcul direct des circulations autour des trous.
:::

:::osservazione
Un champ qui est irrotationnel sur un ensemble ouvert arbitraire $A$ est **conservatif** sur *chaque* ensemble ouvert simplement connecté contenu dans $A$. Le champ de rotation, non conservatif sur $\mathbb{R}^2 \setminus \{(0,0)\}$, est conservatif sur le demi-plan $x > 0$, où un potentiel est $U(x, y) = \arctan \dfrac{y}{x}$. Être conservatif est donc une **propriété de la paire constituée du domaine et de son domaine**, pas seulement du champ.
:::

## Construction du potentiel

:::proposizione{#potenziale-per-integrazione-successiva titolo="Détermination du potentiel par intégrations successives"}
Soit $F = (F_1, F_2)$ conservatif sur $A$. Chaque $U$ potentiel satisfait le système
$$
\begin{cases}
U_x = F_1 \\[4pt]
U_y = F_2
\end{cases}
$$
et est construit en deux étapes. À partir de la première équation, l’intégration de $F_1$ par rapport à $x$ avec $y$ fixe, on obtient
$$
U(x, y) = \int F_1(x, y) \, dx + c(y),
$$
où la constante d’intégration $c(y)$ est une **fonction seulement de** $y$, puisque la dérivée partielle par rapport à $x$ d’une fonction de $y$ est zéro. La différenciation de cette expression par rapport à $y$ et l’imposition de la deuxième équation, trouve $c'(y)$, et avec une intégration dans $y$, on obtient $c(y)$ jusqu’à une constante. Si le champ est conservatif, $c'(y)$ s’avère être une fonction de $y$ seul ; si l’expression de $c'(y)$ contient toujours la variable $x$, le champ **n’est pas conservatif**. Dans l’espace, la procédure comporte trois étapes, avec une fonction $c(y, z)$ à la première étape et une fonction $c(z)$ à la seconde.
:::

:::esempio{titolo="Construction d’un potentiel"}
$F(x, y) = (2xy, \, x^2 + 1)$ sur $\mathbb{R}^2$. Les dérivées croisés sont à la fois $2x$ et le domaine est simplement connecté, d’où le champ est **conservatif**. L’intégration de $F_1 = 2xy$ à l’égard de $x$ obtient $U(x, y) = x^2 y + c(y)$. La différenciation en ce qui concerne $y$ et l’imposition de $U_y = F_2$ obtient
$$
x^2 + c'(y) = x^2 + 1 ,
$$
donc $c'(y) = 1$, donc $c(y) = y + k$. Les potentiels sont $U(x, y) = x^2 y + y + k$ avec $k \in \mathbb{R}$.
:::

::::proposizione{#potenziale-su-spezzate titolo="Calcul du potentiel par le travail le long d’une ligne polygonale"}
Soit $F = (F_1, F_2)$ conservatif sur un ensemble ouvert $A$ contenant le rectangle avec les sommets opposés $(x_0, y_0)$ et $(x, y)$. Un potentiel est le **travail le long du chemin polygonal** qui va de $(x_0, y_0)$ à $(x, y_0)$ horizontalement, puis de $(x, y_0)$ à $(x, y)$ verticalement :
$$
U(x, y) = \int_{x_0}^{x} F_1(t, y_0) \, dt + \int_{y_0}^{y} F_2(x, t) \, dt .
$$
Dans l’espace on ajoute la troisième pièce verticale, avec le terme $\displaystyle\int_{z_0}^{z} F_3(x, y, t) \, dt$. La formule remplace l’intégration successive lorsque les primitives partiels sont plus simples le long du chemin polygonal ; le choix pratique est souvent $(x_0, y_0) = (0, 0)$.

::grafico{xmin=-0.5 xmax=4.5 ymin=-0.5 ymax=3.3 uguale=1 vettori="0.5,0.5,3,0.5;3,0.5,3,2.5" punti="0.5,0.5;3,0.5;3,2.5" etichette="0.05,0.15,(x₀, y₀);3.12,0.15,(x, y₀);3.12,2.6,(x, y)" titolo="De $(x_0, y_0)$ à $(x, y)$, la ligne polygonale suit d’abord un segment horizontal puis un segment vertical"}

:::dimostrazione
Par le **théorème de caractérisation** le travail d’un champ conservatif de $(x_0, y_0)$ à $(x, y)$ ne dépend pas du chemin, et la fonction qui assigne ce travail à chaque point est un potentiel. Sur la pièce horizontale, paramétrisée par $r(t) = (t, y_0)$ avec $t$ de $x_0$ à $x$, on a $r'(t) = (1, 0)$, donc l’œuvre est l’intégrale de $F_1(t, y_0)$ ; sur la pièce verticale, paramétrisée par $r(t) = (x, t)$ avec $t$ de $y_0$ à $y$, on a $r'(t) = (0, 1)$, donc l’œuvre est l’intégrale de $F_2(x, t)$. La somme des deux pièces est la formule indiquée.
:::
::::

## Théorème de Green

:::definizione{#bordo-orientato titolo="Domaine régulier et bord orienté positivement"}
Un domaine $D \subset \mathbb{R}^2$ est dit **normale** par rapport à l’axe $x$ si
$$
D = \{ (x, y) : a \leq x \leq b, \ g_1(x) \leq y \leq g_2(x) \}
$$
avec $g_1, g_2$ de la classe $C^1$ sur $[a, b]$ et $g_1 \leq g_2$ ; la définition relative à l’axe $y$ échange les rôles des variables. Un **domaine régulier** est un domaine normal par rapport à un axe, ou l’union de domaines normaux finiement nombreux avec des intérieurs disjoints par paire. La limite $\partial D$ est **orientées positivement** lorsqu’elle est traversée en gardant le domaine à gauche : pour un domaine sans trous, la direction est dans le sens antihoraire, pour un éventuel trou intérieur, la direction de la courbe qui la limite est dans le sens horaire.

::grafico{xmin=-3.6 xmax=3.6 ymin=-2.5 ymax=2.6 uguale=1 area="2*sqrt(abs(1-x^2/9));-2*sqrt(abs(1-x^2/9));-3;-0.8|2*sqrt(abs(1-x^2/9));sqrt(abs(0.64-x^2));-0.8;0.8|-sqrt(abs(0.64-x^2));-2*sqrt(abs(1-x^2/9));-0.8;0.8|2*sqrt(abs(1-x^2/9));-2*sqrt(abs(1-x^2/9));0.8;3" curve="3*cos(t),2*sin(t),0,6.29;0.8*cos(t),0.8*sin(t),0,6.29;0.8*cos(t),0.8*sin(t),0,6.29" vettori="0.6,1.96,-0.6,1.96;-0.35,0.72,0.35,0.72" etichette="1.5,0.3,D" titolo="Bord orienté positivement d’un domaine troué. On parcourt la courbe extérieure dans le sens trigonométrique et la courbe intérieure dans le sens horaire. Dans les deux cas, $D$ reste à gauche"}

:::

::::teorema{#teorema-di-green titolo="Théorème de Green"}
Soit $D \subset \mathbb{R}^2$ un domaine régulier avec une limite $\partial D$ régulière orientée positivement et que $F = (F_1, F_2)$ soit un champ de classe $C^1$ sur un ensemble ouvert contenant $D$. Alors
$$
\oint_{\partial D} F_1 \, dx + F_2 \, dy
= \iint_{D} \left( \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right) dx \, dy .
$$
Le théorème relie la **circulation le long de la frontière** à un **double intégrale sur le domaine** et est utilisé dans les deux sens : il transforme une circulation en double intégrale, généralement plus simple à calculer, et il transforme l’aire d’un domaine en une ligne intégrale le long de la frontière, utile lorsque la limite est donnée sous forme paramétrique. Pour le champ $F = (-y^3, x^3)$ sur le disque $x^2 + y^2 \leq 4$, par exemple, la circulation le long du cercle est la double intégrale de $3x^2 + 3y^2$, qui, dans les coordonnées polaires, est égale à $24\pi$.

:::dimostrazione
Nous prouvons l’identité d’un domaine $D$ normal par rapport aux deux axes ; le cas général suit en décomposant le domaine régulier dans des domaines normaux et en ajoutant les identités, puisque les coupes intérieures sont traversées deux fois dans des directions opposées et leurs contributions à la circulation **annuler**.

Première étape, l’identité $\displaystyle\oint_{\partial D} F_1 \, dx = - \iint_D \frac{\partial F_1}{\partial y} \, dx \, dy$ pour $D$ normale par rapport à l’axe $x$, avec $a \leq x \leq b$ et $g_1(x) \leq y \leq g_2(x)$. Par le **théorème de réduction** et par le **théorème fondamental de l’analyse** appliquée à la variable $y$,
$$
\begin{aligned}
\iint_D \frac{\partial F_1}{\partial y} \, dx \, dy
&= \int_a^b \left( \int_{g_1(x)}^{g_2(x)} \frac{\partial F_1}{\partial y}(x, y) \, dy \right) dx \\[6pt]
&= \int_a^b \bigl( F_1(x, g_2(x)) - F_1(x, g_1(x)) \bigr) \, dx .
\end{aligned}
$$
La limite orientée positivement est constituée par le graphique de $g_1$ traversé de gauche à droite, le segment vertical $x = b$, le graphique de $g_2$ traversé de droite à gauche et le segment vertical $x = a$. Sur les deux segments verticaux $x$ est constant, donc $dx = 0$ et la contribution à l’intégrale de $F_1 \, dx$ est **nulle**. Sur le graphique de $g_1$, avec la paramétrisation $(x, g_1(x))$ et $x$ de $a$ à $b$, l’intégrale est égale à $\displaystyle\int_a^b F_1(x, g_1(x)) \, dx$ ; sur le graphique de $g_2$, traversé dans la direction opposée, elle est égale à $\displaystyle -\int_a^b F_1(x, g_2(x)) \, dx$. Ajout des quatre pièces que l’on obtient
$$
\oint_{\partial D} F_1 \, dx
= \int_a^b \bigl( F_1(x, g_1(x)) - F_1(x, g_2(x)) \bigr) \, dx
= - \iint_D \frac{\partial F_1}{\partial y} \, dx \, dy .
$$

::grafico{xmin=-0.4 xmax=4.4 ymin=-0.6 ymax=3.8 area="3+0.4*sin(1.5*x);0.5+0.3*(x-2)^2;0.5;3.5" curve="t,0.5+0.3*(t-2)^2,0.5,3.5;2.6,t,0.608,2.725;t,3+0.4*sin(1.5*t),0.5,3.5" segmenti="0.5,0,0.5,3.273;3.5,0,3.5,2.656" vettori="1.3,0.647,1.9,0.503;1.9,3.115,1.3,3.372" etichette="0.45,-0.45,a;3.45,-0.45,b;2.6,0.15,y = g₁(x);2.3,3.3,y = g₂(x)" titolo="Domaine simple par rapport à l’axe $x$. Dans le sens positif, on parcourt la courbe de $g_1$ de gauche à droite et celle de $g_2$ de droite à gauche. Sur les côtés verticaux, $dx = 0$"}

Deuxième étape, l’identité $\displaystyle\oint_{\partial D} F_2 \, dy = \iint_D \frac{\partial F_2}{\partial x} \, dx \, dy$ pour $D$ normale par rapport à l’axe $y$. Le calcul est le même avec les rôles de $x$ et $y$ échangés ; le signe est *opposé* parce que, avec l’orientation positive de la limite, la courbe représentative de la fonction liant le domaine à droite est traversé de bas en haut. L’ajout des deux identités permet d’obtenir la revendication.
:::
::::

:::richiamo{titolo="Théorème de réduction des intégrales doubles"}
Si $f$ est continu sur le domaine normal $D = \{ (x,y) : a \leq x \leq b, \ g_1(x) \leq y \leq g_2(x) \}$, la double intégrale de $f$ sur $D$ est égale à **intégrale** $\displaystyle\int_a^b \left( \int_{g_1(x)}^{g_2(x)} f(x, y) \, dy \right) dx$.
:::

:::osservazione
**Théorème de Green** explique le lien entre l’irrotationalité et les circulations. Si $F$ est irrotationnel, l’intégrande $\dfrac{\partial F_2}{\partial x} - \dfrac{\partial F_1}{\partial y}$ est zéro, d’où la circulation le long de la limite de chaque domaine régulier contenu, avec son intérieur, dans le domaine du champ est zéro. Pour le champ de rotation, la circulation le long du cercle unitaire est égale à $2\pi$ et le théorème de Green ne s’applique *pas* au disque unitaire, puisque le champ n’est pas défini à l’origine : les deux énoncés sont **cohérente**.
:::

## Calcul d’aires par la formule de Green

::::proposizione{#area-con-green titolo="Formules de calcul d’aires"}
Soit $D$ un domaine régulier avec une limite orientée positivement. La surface de $D$ est calculée avec *n’importe lequel* des trois intégrales de la ligne
$$
\operatorname{area}(D)
= \oint_{\partial D} x \, dy
= - \oint_{\partial D} y \, dx
= \frac{1}{2} \oint_{\partial D} ( x \, dy - y \, dx ) .
$$
Les formules sont utiles lorsque la limite est connue sous forme paramétrique et qu’une description cartésienne du domaine est peu commode, comme pour l’ellipse ou pour les courbes fermées données par $x = x(t)$, $y = y(t)$. La troisième formule est souvent la plus pratique pour les limites paramétrisées avec du sinus et du cosinus, puisque son entier contient la somme $\cos^2 t + \sin^2 t = 1$, comme pour l’ellipse.

:::dimostrazione
L’un d’eux applique **Théorème de Green** à trois champs. Pour $F = (0, x)$, l’intégrande de la double intégrale est $\dfrac{\partial F_2}{\partial x} - \dfrac{\partial F_1}{\partial y} = 1$, d’où la circulation de $x \, dy$ est la double intégrale de la constante $1$, c’est-à-dire l’aire. Pour $F = (-y, 0)$, l’intégrande est encore $1$, donc $-\oint y \, dx$ est aussi l’aire. La troisième formule est la **moyenne arithmétique** des deux premières.
:::
::::

:::esempio{titolo="Aire de l’ellipse"}
L’ellipse avec des demi-axes $a$ et $b$ a une limite $r(t) = (a \cos t, \, b \sin t)$ avec $t \in [0, 2\pi]$, traversé dans le sens antihoraire. Avec la troisième formule,
$$
\begin{aligned}
\operatorname{area}
&= \frac{1}{2} \int_0^{2\pi} \bigl( a \cos t \cdot b \cos t - b \sin t \cdot (-a \sin t) \bigr) \, dt \\[6pt]
&= \frac{ab}{2} \int_0^{2\pi} (\cos^2 t + \sin^2 t) \, dt = \pi a b .
\end{aligned}
$$
Pour $a = b = R$ on récupère la **zone du disque** $\pi R^2$.
:::
