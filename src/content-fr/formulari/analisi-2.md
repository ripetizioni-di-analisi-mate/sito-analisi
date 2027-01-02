---
titolo: "Formulaire d’analyse II"
sommario: "Formules et conditions d’application pour les limites et dérivées à plusieurs variables, les fonctions implicites, les multiplicateurs de Lagrange, les intégrales curvilignes, multiples et de surface, les théorèmes de Green, de Gauss et de Stokes, les séries entières et les séries de Fourier."
descrizione: "Formulaire d’analyse II en PDF. Limites, hessienne, multiplicateurs de Lagrange, intégrales multiples, Green, Gauss, Stokes, séries de Taylor et de Fourier."
---

## Limites et continuité des fonctions de deux variables

Les preuves et les exemples sont présentés au chapitre [Fonctions de plusieurs variables](/fr/analisi-2/funzioni-di-piu-variabili/teoria).

:::formula{#norma-e-distanza titolo="Norme, distance et voisinage"}
$$
\lVert (x, y) \rVert = \sqrt{x^2 + y^2},
\qquad
d(P, Q) = \sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}
$$
$$
B(P_0, r) = \{ P : \lVert P - P_0 \rVert < r \}
$$
Ces formules valent pour $P = (x_1, y_1)$, $Q = (x_2, y_2)$ et $r > 0$. Dans $\mathbb{R}^n$, la norme est la racine carrée de la somme des carrés des $n$ composantes.
:::

:::formula{#condizioni-dominio titolo="Conditions de définition"}
| Expression | Condition |
| --- | --- |
| $\dfrac{A}{B}$ | $B \neq 0$ |
| $\sqrt[2k]{A}$ | $A \geq 0$ |
| $\ln A$ | $A > 0$ |
| $\arcsin A$, $\arccos A$ | $-1 \leq A \leq 1$ |

Les conditions de définition de $f(x, y)$ doivent être vérifiées simultanément. On les réunit donc dans un système.
:::

:::formula{#teorema-delle-restrizioni titolo="Théorème de restriction"}
$$
\lim_{(x, y) \to P_0} f(x, y) = L
\implies
\lim_{t \to t_0} f(\gamma(t)) = L
$$
L’implication vaut pour toute courbe $\gamma$ du domaine telle que $\gamma(t) \to P_0$ et $\gamma(t) \neq P_0$ lorsque $t \to t_0$. Si deux restrictions ont des limites différentes, la limite de $f$ n’existe pas. À l’origine, on utilise souvent $f(x, mx)$, $f(0, y)$ et $f(x, x^2)$.
:::

:::formula{#confronto-due-variabili titolo="Théorème des gendarmes"}
$$
|f(x, y) - L| \leq g(x, y),
\qquad
\lim_{(x, y) \to P_0} g(x, y) = 0
\implies
\lim_{(x, y) \to P_0} f(x, y) = L
$$
L’inégalité doit être vérifiée au voisinage de $P_0$, sauf éventuellement en $P_0$. Le théorème permet de démontrer l’existence d’une limite.
:::

:::formula{#maggiorazioni-utili titolo="Limites utiles"}
$$
|x| \leq \sqrt{x^2 + y^2},
\qquad
x^2 \leq x^2 + y^2,
\qquad
|xy| \leq \frac{x^2 + y^2}{2}
$$
$$
0 \leq \frac{x^2}{x^2 + y^2} \leq 1,
\qquad
|\sin t| \leq |t|,
\qquad
|\sin t| \leq 1
$$
Ces relations valent pour tout $(x, y)$ et tout $t$, avec $(x, y) \neq (0, 0)$ pour le quotient. Elles restent valables avec $y$ à la place de $x$.
:::

:::formula{#limitata-per-infinitesima titolo="Produit d’une fonction bornée et d’une fonction infinitésimale"}
$$
|f(x, y)| \leq C,
\qquad
\lim_{(x, y) \to P_0} g(x, y) = 0
\implies
\lim_{(x, y) \to P_0} f(x, y)\, g(x, y) = 0
$$
La majoration $|f| \leq C$ doit être vérifiée au voisinage de $P_0$. Le sinus et le cosinus sont bornés quel que soit leur argument, tout comme les quotients $\dfrac{x^2}{x^2 + y^2}$ et $\dfrac{xy}{x^2 + y^2}$.
:::

:::formula{#coordinate-polari-limiti titolo="Calcul de limites en coordonnées polaires"}
$$
x = x_0 + \rho \cos\theta,
\qquad
y = y_0 + \rho \sin\theta,
\qquad
\rho > 0, \ \theta \in [0, 2\pi)
$$
$$
\begin{cases}
|f(x_0 + \rho \cos\theta,\, y_0 + \rho \sin\theta) - L| \leq g(\rho) \ \text{ pour tout } \theta \\[4pt]
g(\rho) \to 0 \ \text{ lorsque } \rho \to 0^+
\end{cases}
\implies
\lim_{(x, y) \to P_0} f(x, y) = L
$$
La fonction $g(\rho)$ doit être **indépendante de** $\theta$. Pour $P_0 = (0, 0)$, on a $x^2 + y^2 = \rho^2$.
:::

:::formula{#limiti-notevoli-due-variabili titolo="Limites usuelles lorsque l’argument tend vers zéro"}
$$
\begin{aligned}
\lim_{(x, y) \to P_0} \frac{\sin g(x, y)}{g(x, y)} &= 1,
\qquad
\lim_{(x, y) \to P_0} \frac{1 - \cos g(x, y)}{g(x, y)^2} = \frac{1}{2} \\[6pt]
\lim_{(x, y) \to P_0} \frac{\ln\bigl(1 + g(x, y)\bigr)}{g(x, y)} &= 1,
\qquad
\lim_{(x, y) \to P_0} \frac{e^{g(x, y)} - 1}{g(x, y)} = 1
\end{aligned}
$$
Ces relations valent si $g(x, y) \to 0$ lorsque $(x, y) \to P_0$ et si $g(x, y) \neq 0$ dans un voisinage de $P_0$ privé de $P_0$. À l’origine, on utilise souvent $g = x^2 + y^2$.
:::

:::formula{#continuita-e-prolungamento titolo="Continuité et prolongement par continuité"}
$$
f \text{ continue en } P_0 \iff \lim_{(x, y) \to P_0} f(x, y) = f(P_0)
$$
Cette définition suppose que $P_0$ appartient au domaine et en est un point d’accumulation. Les polynômes et les fonctions élémentaires sont continus sur leur domaine. Les sommes, produits, quotients à dénominateur non nul et composées de fonctions continues le sont aussi. Si $P_0$ n’appartient pas au domaine mais que la limite existe, est finie et vaut $L$, on prolonge la fonction par continuité en posant $\tilde{f}(P_0) = L$.
:::

:::attenzione
Les restrictions aux droites peuvent toutes avoir la même limite même si la limite n’existe pas. Pour $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$ à l’origine on a $f(x, mx) = \dfrac{mx}{x^2 + m^2} \to 0$ pour chaque $m$ et $f(0, y) = 0$, tandis que $f(x, x^2) = \dfrac{1}{2}$ pour chaque $x \neq 0$. Par conséquent, la limite n’existe pas.
:::

## Dérivées partielles, différentiabilité et plan tangent

Les énoncés complets et les preuves sont présentées au chapitre [Calcul différentiel à plusieurs variables](/fr/analisi-2/calcolo-differenziale/teoria).

:::formula{#derivate-parziali titolo="Dérivées partielles"}
$$
\begin{aligned}
f_x(x_0, y_0) &= \lim_{t \to 0} \frac{f(x_0 + t,\, y_0) - f(x_0, y_0)}{t} \\[6pt]
f_y(x_0, y_0) &= \lim_{t \to 0} \frac{f(x_0,\, y_0 + t) - f(x_0, y_0)}{t}
\end{aligned}
$$
Les dérivées existent si les limites existent et sont finies, avec $(x_0, y_0)$ intérieur au domaine. Pour calculer $f_x$, on traite $y$ comme une constante. Aux points de raccord d’une fonction définie par morceaux, on revient à la définition.
:::

:::formula{#gradiente titolo="Gradient"}
$$
\nabla f(x_0, y_0) = \bigl( f_x(x_0, y_0),\; f_y(x_0, y_0) \bigr),
\qquad
\nabla f = (f_x,\, f_y,\, f_z) \ \text{ dans } \mathbb{R}^3
$$
Le gradient est défini aux points où $f$ a des dérivées partielles.
:::

:::formula{#differenziabilita titolo="Différentiabilité"}
$$
\lim_{(h, k) \to (0, 0)} \frac{f(x_0 + h,\, y_0 + k) - f(x_0, y_0) - f_x(x_0, y_0)\, h - f_y(x_0, y_0)\, k}{\sqrt{h^2 + k^2}} = 0
$$
$$
f(x_0 + h,\, y_0 + k) = f(x_0, y_0) + f_x\, h + f_y\, k + o\bigl(\sqrt{h^2 + k^2}\bigr)
$$
Les deux formulations sont équivalentes et supposent que $f$ admet des dérivées partielles en $(x_0, y_0)$. La différentielle est l’application linéaire $(h, k) \mapsto f_x(x_0, y_0)\, h + f_y(x_0, y_0)\, k$.
:::

:::formula{#differenziale-totale titolo="Théorème de la différentielle totale"}
$$
f_x,\ f_y \ \text{continues en } (x_0, y_0)
\implies
f \ \text{différentiable en } (x_0, y_0)
$$
Les dérivées partielles doivent exister au voisinage du point. En particulier, une fonction de classe $C^1(A)$ est différentiable en tout point de l’ouvert $A$.
:::

:::formula{#schema-implicazioni titolo="Schéma des implications"}
$$
C^1 \implies \text{différentiable} \implies \text{continue},
\qquad
\text{différentiable} \implies \text{les dérivées partielles existent}
$$
Aucune de ces implications n’est réciproque. Une fonction discontinue en un point ne peut donc pas y être différentiable.
:::

:::formula{#piano-tangente-grafico titolo="Plan tangent à la surface représentative"}
$$
z = f(x_0, y_0) + f_x(x_0, y_0)\,(x - x_0) + f_y(x_0, y_0)\,(y - y_0)
$$
L’équation décrit le plan tangent au graphe au point $\bigl(x_0, y_0, f(x_0, y_0)\bigr)$ si $f$ est différentiable en $(x_0, y_0)$. Un vecteur normal au plan est $\bigl(f_x(x_0, y_0),\, f_y(x_0, y_0),\, -1\bigr)$.
:::

## Dérivée directionnelle, dérivation en chaîne et formule de Taylor

Les formules sont prouvées dans le chapitre [Calcul différentiel à plusieurs variables](/fr/analisi-2/calcolo-differenziale/teoria).

:::formula{#derivata-direzionale titolo="Dérivée directionnelle"}
$$
D_{\mathbf{v}} f(x_0, y_0) = \lim_{t \to 0} \frac{f(x_0 + t v_1,\, y_0 + t v_2) - f(x_0, y_0)}{t}
$$
Le vecteur $\mathbf{v} = (v_1, v_2)$ est unitaire, autrement dit $v_1^2 + v_2^2 = 1$. Si la direction est donnée par un vecteur $\mathbf{w}$ de longueur quelconque, on utilise $\mathbf{v} = \dfrac{\mathbf{w}}{|\mathbf{w}|}$.
:::

:::formula{#formula-del-gradiente titolo="Formule du gradient"}
$$
D_{\mathbf{v}} f(x_0, y_0) = \nabla f(x_0, y_0) \cdot \mathbf{v} = f_x(x_0, y_0)\, v_1 + f_y(x_0, y_0)\, v_2
$$
Cette formule vaut si $f$ est **différentiable** en $(x_0, y_0)$. Sinon, on calcule la dérivée directionnelle à partir de sa définition.
:::

:::formula{#direzione-massima-crescita titolo="Direction de plus grande pente"}
$$
\max_{|\mathbf{v}| = 1} D_{\mathbf{v}} f(x_0, y_0) = |\nabla f(x_0, y_0)|,
\qquad
\mathbf{v} = \frac{\nabla f(x_0, y_0)}{|\nabla f(x_0, y_0)|}
$$
La formule suppose $f$ différentiable avec $\nabla f(x_0, y_0) \neq (0, 0)$. Le minimum $-|\nabla f(x_0, y_0)|$ est atteint dans la direction du vecteur unitaire opposé. La dérivée directionnelle est nulle dans les directions orthogonales au gradient. Celui-ci est donc normal à la courbe de niveau passant par le point étudié.
:::

:::formula{#regola-della-catena titolo="Dérivation en chaîne avec un paramètre"}
$$
\frac{d}{dt} f\bigl(x(t), y(t)\bigr) = f_x\bigl(x(t), y(t)\bigr)\, x'(t) + f_y\bigl(x(t), y(t)\bigr)\, y'(t)
$$
Cette formule suppose $x(t)$ et $y(t)$ dérivables en $t$ et $f$ différentiable au point $\bigl(x(t), y(t)\bigr)$. Sous forme vectorielle, la dérivée vaut $\nabla f\bigl(x(t), y(t)\bigr) \cdot \bigl(x'(t), y'(t)\bigr)$.
:::

:::formula{#regola-della-catena-due-parametri titolo="Dérivation en chaîne avec deux paramètres"}
$$
\frac{\partial F}{\partial s} = f_x\, \frac{\partial x}{\partial s} + f_y\, \frac{\partial y}{\partial s},
\qquad
\frac{\partial F}{\partial t} = f_x\, \frac{\partial x}{\partial t} + f_y\, \frac{\partial y}{\partial t}
$$
Ces formules s’appliquent à $F(s, t) = f\bigl(x(s, t), y(s, t)\bigr)$ lorsque $f$ est différentiable et que $x$ et $y$ admettent des dérivées partielles. Les dérivées de $f$ sont évaluées en $\bigl(x(s, t), y(s, t)\bigr)$.
:::

:::formula{#teorema-di-schwarz titolo="Dérivées secondes et théorème de Schwarz"}
$$
f_{xy} = \frac{\partial}{\partial y} f_x,
\qquad
f_{yx} = \frac{\partial}{\partial x} f_y,
\qquad
f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0)
$$
Les dérivées mixtes sont égales si $f_{xy}$ et $f_{yx}$ existent au voisinage de $(x_0, y_0)$ et sont continues en ce point. C’est notamment le cas pour toute fonction $f$ de classe $C^2$.
:::

:::formula{#matrice-hessiana titolo="Matrice hessienne"}
$$
H_f(x_0, y_0) =
\begin{pmatrix}
f_{xx}(x_0, y_0) & f_{xy}(x_0, y_0) \\[4pt]
f_{yx}(x_0, y_0) & f_{yy}(x_0, y_0)
\end{pmatrix},
\qquad
\det H_f = f_{xx} f_{yy} - f_{xy}^2
$$
Pour $f$ de la classe $C^2$, la matrice est symétrique, par le théorème de Schwarz, et la formule pour le déterminant utilise $f_{xy} = f_{yx}$.
:::

:::formula{#formula-di-taylor-secondo-ordine titolo="Formule de Taylor à l’ordre deux"}
$$
\begin{aligned}
f(x_0 + h,\, y_0 + k) ={}& f(x_0, y_0) + f_x(x_0, y_0)\, h + f_y(x_0, y_0)\, k \\[6pt]
&+ \frac{1}{2} \Bigl( f_{xx}(x_0, y_0)\, h^2 + 2 f_{xy}(x_0, y_0)\, h k + f_{yy}(x_0, y_0)\, k^2 \Bigr) \\[6pt]
&+ o\bigl(h^2 + k^2\bigr)
\end{aligned}
$$
Ces formules valent pour $f$ de classe $C^2$ au voisinage de $(x_0, y_0)$ et pour $(h, k) \to (0, 0)$, avec $h = x - x_0$ et $k = y - y_0$. Le terme du second degré vaut $\dfrac{1}{2}\, (h, k)\, H_f(x_0, y_0)\, (h, k)^{T}$.
:::

## Fonctions implicites et théorème des fonctions implicites

Les preuves et les exemples sont présentés au chapitre [Fonctions implicites](/fr/analisi-2/funzioni-implicite/teoria).

:::formula{#teorema-di-dini titolo="Théorème des fonctions implicites à deux variables"}
$$
\begin{cases}
F(x_0, y_0) = 0 \\[4pt]
F_y(x_0, y_0) \neq 0
\end{cases}
\implies
\varphi'(x) = -\,\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}
$$
Pour $F$ de classe $C^1$ sur un ouvert contenant $(x_0, y_0)$, les hypothèses garantissent l’existence d’un voisinage $I$ de $x_0$, d’un voisinage $J$ de $y_0$ et d’une unique fonction $\varphi : I \to J$ de classe $C^1$ telle que $\varphi(x_0) = y_0$ et $F(x, \varphi(x)) = 0$ pour tout $x \in I$. En particulier, $\varphi'(x_0) = -\dfrac{F_x(x_0, y_0)}{F_y(x_0, y_0)}$.
:::

:::formula{#dini-scambio-variabili titolo="Fonction implicite de la variable y"}
$$
\begin{cases}
F(x_0, y_0) = 0 \\[4pt]
F_x(x_0, y_0) \neq 0
\end{cases}
\implies
\psi'(y) = -\,\frac{F_y(\psi(y), y)}{F_x(\psi(y), y)}
$$
Au voisinage du point, la courbe $F = 0$ est ici le graphe de $x = \psi(y)$. Lorsque $F_x$ et $F_y$ s’annulent simultanément, aucune des deux formes du théorème ne s’applique. Ces points sont dits singuliers.
:::

:::formula{#derivata-seconda-implicita titolo="Dérivée seconde de la fonction implicite"}
$$
\varphi''(x) = -\,\frac{F_{xx} F_y^2 - 2 F_{xy} F_x F_y + F_{yy} F_x^2}{F_y^3}
$$
La formule vaut pour $F$ de classe $C^2$ sous les hypothèses du théorème des fonctions implicites. Toutes les dérivées partielles sont évaluées en $(x, \varphi(x))$. On obtient le même résultat en dérivant deux fois l’identité $F(x, \varphi(x)) = 0$.
:::

:::formula{#punti-stazionari-implicita titolo="Points stationnaires d’une fonction implicite"}
$$
\varphi'(x_0) = 0 \iff F_x(x_0, y_0) = 0,
\qquad
\varphi''(x_0) = -\,\frac{F_{xx}(x_0, y_0)}{F_y(x_0, y_0)}
$$
Ces formules supposent $F$ de classe $C^2$, $F(x_0, y_0) = 0$ et $F_y(x_0, y_0) \neq 0$. La seconde vaut aux points où $F_x(x_0, y_0) = 0$. Si $\varphi''(x_0) < 0$, le point $x_0$ est un point de maximum local de $\varphi$. Si $\varphi''(x_0) > 0$, c’est un point de minimum local.
:::

:::formula{#retta-tangente-implicita titolo="Tangente à une courbe de niveau"}
$$
F_x(x_0, y_0)\,(x - x_0) + F_y(x_0, y_0)\,(y - y_0) = 0
$$
Cette formule vaut pour $F$ de classe $C^1$ avec $F(x_0, y_0) = 0$ et $\nabla F(x_0, y_0) \neq (0, 0)$. Le gradient $\nabla F(x_0, y_0)$ est normal à la courbe. Si $F_y(x_0, y_0) = 0$, la tangente est verticale.
:::

:::formula{#teorema-di-dini-tre-variabili titolo="Théorème des fonctions implicites à trois variables"}
$$
\begin{cases}
F(x_0, y_0, z_0) = 0 \\[4pt]
F_z(x_0, y_0, z_0) \neq 0
\end{cases}
\implies
g_x = -\,\frac{F_x}{F_z},
\qquad
g_y = -\,\frac{F_y}{F_z}
$$
Le théorème suppose $F$ de classe $C^1$. Au voisinage de $(x_0, y_0, z_0)$, la surface $F = 0$ est le graphe d’une fonction $z = g(x, y)$ de classe $C^1$ telle que $g(x_0, y_0) = z_0$. Les dérivées de $F$ sont évaluées en $(x, y, g(x, y))$.
:::

:::formula{#piano-tangente-superficie-livello titolo="Plan tangent à une surface de niveau"}
$$
F_x(P_0)\,(x - x_0) + F_y(P_0)\,(y - y_0) + F_z(P_0)\,(z - z_0) = 0
$$
La formule vaut pour $F$ de classe $C^1$ avec $F(P_0) = 0$ et $\nabla F(P_0) \neq (0, 0, 0)$, où $P_0 = (x_0, y_0, z_0)$. Le gradient $\nabla F(P_0)$ est un vecteur normal à la surface.
:::

:::formula{#dini-per-sistemi titolo="Théorème des fonctions implicites pour les systèmes"}
$$
\frac{\partial(F, G)}{\partial(y, z)}(P_0)
= \det \begin{pmatrix} F_y & F_z \\ G_y & G_z \end{pmatrix}(P_0) \neq 0
$$
$$
\begin{cases}
F_x + F_y\, y'(x) + F_z\, z'(x) = 0 \\[4pt]
G_x + G_y\, y'(x) + G_z\, z'(x) = 0
\end{cases}
$$
Si $F$ et $G$ sont de classe $C^1$, $P_0$ résout le système $F = 0$, $G = 0$ et le déterminant jacobien est non nul, près de $P_0$, le système définit $y = y(x)$ et $z = z(x)$ de classe $C^1$. Les dérivées $y'(x_0)$ et $z'(x_0)$ résolvent le système linéaire dans les inconnues $y'$ et $z'$, avec les dérivées de $F$ et $G$ évaluées en $P_0$.
:::

## Extrema libres et extrema sous contraintes

Les méthodes et les exemples complets sont présentés au chapitre [Extrema libres et extrema sous contraintes](/fr/analisi-2/massimi-e-minimi/teoria).

:::formula{#punti-critici titolo="Points critiques et théorème de Fermat"}
$$
\begin{cases}
f_x(x_0, y_0) = 0 \\[4pt]
f_y(x_0, y_0) = 0
\end{cases}
$$
Si $(x_0, y_0)$ est un point d’extremum local intérieur au domaine et si $f$ y admet des dérivées partielles, le système est vérifié. On cherche donc les extrema libres parmi les points critiques et les points intérieurs où certaines dérivées partielles de $f$ n’existent pas.
:::

:::formula{#criterio-della-hessiana titolo="Classification à l’aide de la matrice hessienne"}
$$
\begin{aligned}
\det H > 0, \ f_{xx} > 0 &\implies \text{minimum local} \\[4pt]
\det H > 0, \ f_{xx} < 0 &\implies \text{maximum local} \\[4pt]
\det H < 0 &\implies \text{point selle}
\end{aligned}
$$
Le critère vaut pour $f$ de classe $C^2$ en un point critique. On évalue $H = H_f(x_0, y_0)$ et les dérivées en ce point. Si $\det H = 0$, le critère ne permet pas de conclure.
:::

:::formula{#caso-degenere titolo="Hessienne dégénérée et étude du signe"}
$$
\begin{aligned}
f(x, y) - f(x_0, y_0) \geq 0 \ \text{ près de } (x_0, y_0) &\implies \text{minimum local} \\[4pt]
f(x, y) - f(x_0, y_0) \leq 0 \ \text{ près de } (x_0, y_0) &\implies \text{maximum local}
\end{aligned}
$$
Si $\det H = 0$, on étudie directement le signe de la différence. Si elle prend les deux signes dans *tout* voisinage du point, il s’agit d’un point selle. Il suffit de trouver deux courbes passant par ce point le long desquelles la différence est de signes opposés.
:::

:::formula{#weierstrass-metodo-compatto titolo="Théorème des bornes atteintes et extrema absolus"}
$$
K \ \text{compact}, \ f \ \text{continue sur } K
\implies
f \ \text{atteint son maximum et son minimum sur } K
$$
Un sous-ensemble de $\mathbb{R}^n$ est compact s’il est fermé et borné. On examine les points critiques intérieurs, les points intérieurs où certaines dérivées partielles de $f$ n’existent pas et les extrema de la restriction au bord, sommets compris. On compare les valeurs de $f$ en ces points pour trouver le maximum et le minimum.
:::

:::formula{#studio-della-frontiera titolo="Restriction à la frontière"}
$$
g(t) = f(x_0 + r\cos t,\; y_0 + r\sin t),
\qquad
t \in [0, 2\pi]
$$
On restreint $f$ au cercle de centre $(x_0, y_0)$ et de rayon $r$. Sur le segment $y = c$ avec $x \in [a, b]$, la restriction est $g(x) = f(x, c)$. On l’étudie sur $[a, b]$ en incluant les deux extrémités parmi les points à examiner.
:::

:::formula{#moltiplicatori-di-lagrange titolo="Multiplicateurs de Lagrange avec une contrainte"}
$$
\begin{cases}
f_x(x, y) = \lambda\, g_x(x, y) \\[4pt]
f_y(x, y) = \lambda\, g_y(x, y) \\[4pt]
g(x, y) = 0
\end{cases}
$$
On suppose $f$ et $g$ de classe $C^1$. Si $(x_0, y_0)$ est un point d’extremum sous contrainte avec $\nabla g(x_0, y_0) \neq (0, 0)$, il existe $\lambda$ tel que $(x_0, y_0, \lambda)$ vérifie le système. Si l’ensemble défini par la contrainte est compact, on compare les valeurs de $f$ aux solutions du système et aux points de la contrainte où $\nabla g = (0, 0)$.
:::

:::formula{#moltiplicatori-due-vincoli titolo="Multiplicateurs de Lagrange avec deux contraintes"}
$$
\begin{cases}
\nabla f(x, y, z) = \lambda\, \nabla g(x, y, z) + \mu\, \nabla h(x, y, z) \\[4pt]
g(x, y, z) = 0 \\[4pt]
h(x, y, z) = 0
\end{cases}
$$
La méthode vaut pour $f$, $g$ et $h$ de classe $C^1$ aux points où $\nabla g$ et $\nabla h$ sont linéairement indépendants. Le système comporte cinq équations d’inconnues $x$, $y$, $z$, $\lambda$ et $\mu$.
:::

:::formula{#quadrato-della-distanza titolo="Distance d’un point"}
$$
d^2 = (x - x_0)^2 + (y - y_0)^2 + (z - z_0)^2
$$
La fonction racine carrée étant croissante, la distance et son carré atteignent leur maximum et leur minimum aux mêmes points. Dans les problèmes de distance minimale on optimise donc $d^2$, qui ne contient pas la racine.
:::

:::attenzione
Les points de la contrainte où $\nabla g = (0, 0)$ ne figurent pas parmi les solutions du système de Lagrange. Sous la contrainte $g(x, y) = y^3 - x^2 = 0$, la fonction $f(x, y) = y$ admet un minimum à l’origine puisque $y = x^{\frac{2}{3}} \geq 0$ sur la contrainte. À l’origine, le système impose $(0, 1) = \lambda\,(0, 0)$, ce qui est impossible. Il faut donc ajouter ce point aux candidats.
:::

## Courbes, longueur et intégrales curvilignes

Les définitions et les preuves sont présentées au chapitre [Courbes et intégrales curvilignes](/fr/analisi-2/curve-e-integrali-di-linea/teoria).

:::formula{#curva-regolare titolo="Courbe régulière et vecteur tangent unitaire"}
$$
\gamma'(t) = \bigl(x'(t),\, y'(t),\, z'(t)\bigr) \neq \mathbf{0},
\qquad
T(t) = \frac{\gamma'(t)}{\lVert \gamma'(t) \rVert}
$$
La courbe $\gamma : [a, b] \to \mathbb{R}^n$ est régulière si elle est de classe $C^1$ et si $\gamma'(t) \neq \mathbf{0}$ pour tout $t \in (a, b)$. Elle est régulière par morceaux si elle est continue et régulière sur chaque intervalle d’une subdivision de $[a, b]$.
:::

:::formula{#retta-tangente-curva titolo="Tangente à une courbe paramétrée"}
$$
r(s) = \gamma(t_0) + s\, \gamma'(t_0),
\qquad
s \in \mathbb{R}
$$
Cette formule vaut aux points où $\gamma'(t_0) \neq \mathbf{0}$. Pour une courbe plane avec $x'(t_0) \neq 0$, la pente de la tangente vaut $\dfrac{y'(t_0)}{x'(t_0)}$.
:::

:::formula{#formula-della-lunghezza titolo="Longueur d’une courbe"}
$$
L(\gamma) = \int_a^b \lVert \gamma'(t) \rVert \, dt = \int_a^b \sqrt{x'(t)^2 + y'(t)^2 + z'(t)^2} \, dt
$$
La formule vaut pour une courbe $\gamma$ régulière. Dans le plan, le terme $z'(t)^2$ disparaît. Si un même arc est parcouru plusieurs fois, sa longueur est comptée à chaque passage. Pour une courbe simple, on obtient la longueur de sa trace.
:::

:::formula{#lunghezza-grafico-polare titolo="Longueur d’un graphe et d’une courbe en coordonnées polaires"}
$$
L = \int_a^b \sqrt{1 + f'(x)^2} \, dx,
\qquad
L = \int_{\theta_1}^{\theta_2} \sqrt{\rho(\theta)^2 + \rho'(\theta)^2} \, d\theta
$$
La première formule concerne le graphe de $f$ de classe $C^1$ sur $[a, b]$. La seconde vaut pour la courbe $\rho = \rho(\theta)$, soit $\gamma(\theta) = \bigl(\rho(\theta)\cos\theta,\, \rho(\theta)\sin\theta\bigr)$, avec $\rho$ de classe $C^1$.
:::

:::formula{#ascissa-curvilinea titolo="Abscisse curviligne"}
$$
s(t) = \int_a^t \lVert \gamma'(\tau) \rVert \, d\tau,
\qquad
ds = \lVert \gamma'(t) \rVert \, dt
$$
Pour $\gamma$ régulière, la fonction $s$ est strictement croissante et envoie $[a, b]$ sur $[0, L(\gamma)]$. La quantité $ds$ est l’élément de longueur des intégrales curvilignes.
:::

:::formula{#parametrizzazioni-curve titolo="Paramétrisations usuelles"}
$$
\begin{aligned}
\text{segment de } P \text{ à } Q \qquad & \gamma(t) = P + t\,(Q - P), \quad t \in [0, 1] \\[4pt]
\text{cercle} \qquad & \gamma(t) = (x_0 + r\cos t,\; y_0 + r\sin t), \quad t \in [0, 2\pi] \\[4pt]
\text{ellipse} \qquad & \gamma(t) = (a\cos t,\; b\sin t), \quad t \in [0, 2\pi] \\[4pt]
\text{hélice} \qquad & \gamma(t) = (\cos t,\; \sin t,\; t), \quad \lVert \gamma'(t) \rVert = \sqrt{2}
\end{aligned}
$$
Le cercle et l’ellipse sont parcourus dans le sens antihoraire lorsque $t$ augmente ; le cercle a $\lVert \gamma'(t) \rVert = r$.
:::

:::formula{#integrale-prima-specie titolo="Intégrale curviligne de première espèce"}
$$
\int_\gamma f \, ds = \int_a^b f(\gamma(t))\, \lVert \gamma'(t) \rVert \, dt
$$
La formule suppose $\gamma$ régulière et $f$ continue sur la trace. Pour une courbe régulière par morceaux, on additionne les contributions de chaque morceau. La valeur ne dépend ni du paramétrage ni du sens de parcours. Pour $f = 1$, on obtient la longueur.
:::

:::formula{#massa-baricentro-filo titolo="Masse et centre de masse d’un fil"}
$$
m = \int_\gamma \delta \, ds,
\qquad
\bar{x} = \frac{1}{m} \int_\gamma x\, \delta \, ds,
\qquad
\bar{y} = \frac{1}{m} \int_\gamma y\, \delta \, ds
$$
La masse linéique $\delta \geq 0$ est continue sur la trace ; dans l’espace $\bar{z}$ est ajouté. Pour un fil homogène $\bar{x} = \dfrac{1}{L} \displaystyle\int_\gamma x \, ds$ ; si le fil est homogène et que la trace est symétrique par rapport à une droite, le centre de masse appartient à cette droite.
:::

:::formula{#integrale-seconda-specie titolo="Intégrale curviligne de seconde espèce"}
$$
\int_\gamma F \cdot d\gamma = \int_a^b F(\gamma(t)) \cdot \gamma'(t) \, dt
= \int_a^b \bigl( F_1(\gamma(t))\, x'(t) + F_2(\gamma(t))\, y'(t) \bigr) \, dt
$$
La formule suppose $\gamma$ régulière et $F = (F_1, F_2)$ continu sur la trace. Dans l’espace, on ajoute $F_3(\gamma(t))\, z'(t)$. En notation différentielle, l’intégrale s’écrit $\displaystyle\int_\gamma F_1 \, dx + F_2 \, dy$. Si $F$ est un champ de forces, elle représente le travail.
:::

:::formula{#orientazione-integrali-linea titolo="Intégrales curvilignes et orientation"}
$$
\int_{-\gamma} f \, ds = \int_\gamma f \, ds,
\qquad
\int_{-\gamma} F \cdot d\gamma = -\int_\gamma F \cdot d\gamma
$$
La courbe parcourue en sens inverse est $(-\gamma)(t) = \gamma(a + b - t)$ avec $t \in [a, b]$. L’intégrale de seconde espèce dépend donc du sens de parcours indiqué dans l’exercice.
:::

## Champs conservatifs, potentiel et théorème de Green

Les énoncés et leurs démonstrations sont dans le chapitre [Champs de vecteurs et théorème de Green](/fr/analisi-2/campi-vettoriali/teoria).

:::formula{#campo-conservativo titolo="Champ conservatif et potentiel"}
$$
\nabla U = F,
\qquad
U_x = F_1, \quad U_y = F_2, \quad U_z = F_3
$$
Le champ $F$ est continu sur un ouvert connexe $A$ et le potentiel $U$ est de classe $C^1$ sur $A$ ; dans le plan, la troisième égalité est absente. Deux potentiels du même champ sur $A$ diffèrent par une constante.
:::

:::formula{#lavoro-campo-conservativo titolo="Travail d’un champ conservatif"}
$$
\int_\gamma F \cdot d\gamma = U(Q) - U(P),
\qquad
\oint_\gamma F \cdot d\gamma = 0 \ \text{ si } \gamma \text{ est fermée}
$$
La formule vaut pour $F = \nabla U$ sur $A$ et pour toute courbe $\gamma$ régulière par morceaux dans $A$ reliant $P$ à $Q$. Si la circulation de $F$ le long d’une courbe fermée contenue dans $A$ est non nulle, $F$ n’est donc pas conservatif sur $A$.
:::

:::formula{#campo-irrotazionale titolo="Champ irrotationnel"}
$$
\frac{\partial F_1}{\partial y} = \frac{\partial F_2}{\partial x} \ \text{ dans } A,
\qquad
\operatorname{rot} F = (0, 0, 0) \ \text{ dans } A \subseteq \mathbb{R}^3
$$
Pour $F$ de classe $C^1$, cette condition est *nécessaire* pour que $F$ soit conservatif. Si les dérivées croisées diffèrent, le champ n’est donc pas conservatif.
:::

:::formula{#criterio-campi-conservativi titolo="Critère pour les champs conservatifs"}
$$
\begin{cases}
F \ \text{de classe } C^1 \text{ et irrotationnel sur } A \\[4pt]
A \ \text{simplement connexe}
\end{cases}
\implies
F \ \text{est conservatif sur } A
$$
Les espaces $\mathbb{R}^2$ et $\mathbb{R}^3$, les ensembles convexes, les demi-plans et $\mathbb{R}^3$ privé d’un point sont simplement connexes. En revanche, $\mathbb{R}^2 \setminus \{(0, 0)\}$, les couronnes circulaires et $\mathbb{R}^3$ privé d’une droite ne le sont pas.
:::

:::formula{#potenziale-integrazione-successiva titolo="Détermination du potentiel par intégrations successives"}
$$
U(x, y) = \int F_1(x, y) \, dx + c(y),
\qquad
c'(y) = F_2(x, y) - \frac{\partial}{\partial y} \int F_1(x, y) \, dx
$$
On calcule une primitive par rapport à $x$ en maintenant $y$ fixe. Si le champ est conservatif, le second membre de l’équation en $c'(y)$ ne dépend que de $y$. En intégrant par rapport à $y$, on obtient $c(y)$ à une constante près.
:::

:::formula{#potenziale-spezzata titolo="Calcul du potentiel par le travail le long d’une ligne polygonale"}
$$
U(x, y) = \int_{x_0}^{x} F_1(t, y_0) \, dt + \int_{y_0}^{y} F_2(x, t) \, dt
$$
$$
U(x, y, z) = \int_{x_0}^{x} F_1(t, y_0, z_0) \, dt + \int_{y_0}^{y} F_2(x, t, z_0) \, dt + \int_{z_0}^{z} F_3(x, y, t) \, dt
$$
Ces relations sont valables pour $F$ conservatif sur un ensemble ouvert contenant le chemin polygonal de $(x_0, y_0)$ à $(x, y)$ avec des côtés parallèles aux axes, dans l’espace de $(x_0, y_0, z_0)$ à $(x, y, z)$. Souvent, le point de départ est l’origine.
:::

:::formula{#teorema-di-green titolo="Théorème de Green"}
$$
\oint_{\partial D} F_1 \, dx + F_2 \, dy
= \iint_D \left( \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right) dx \, dy
$$
Il faut que $D$ soit un domaine régulier de bord $\partial D$ régulier par morceaux et orienté positivement, et que $F = (F_1, F_2)$ soit de classe $C^1$ sur un ouvert contenant $D$. Le bord est orienté positivement si le parcours laisse $D$ à gauche. On parcourt le contour extérieur dans le sens antihoraire et le bord des trous dans le sens horaire.
:::

:::formula{#area-con-green titolo="Calcul d’une aire par la formule de Green"}
$$
\operatorname{area}(D)
= \oint_{\partial D} x \, dy
= -\oint_{\partial D} y \, dx
= \frac{1}{2} \oint_{\partial D} (x \, dy - y \, dx)
$$
Ces formules valent pour un domaine régulier $D$ dont le bord est orienté positivement. Pour l’ellipse $r(t) = (a\cos t,\, b\sin t)$, $t \in [0, 2\pi]$, la troisième formule donne $\pi a b$.
:::

:::attenzione
Un champ irrotationnel sur un ensemble ouvert qui n’est pas simplement connexe peut ne pas être conservatif. Le champ $F(x, y) = \left( \dfrac{-y}{x^2 + y^2},\, \dfrac{x}{x^2 + y^2} \right)$ est irrotationnel sur $\mathbb{R}^2 \setminus \{(0, 0)\}$, mais sa circulation le long du cercle unitaire parcouru dans le sens antihoraire est égale à $2\pi$. Par conséquent, le champ n’est pas conservatif sur $\mathbb{R}^2 \setminus \{(0, 0)\}$ ; sur le demi-plan $x > 0$, un potentiel est $\arctan \dfrac{y}{x}$.
:::

## Intégrales doubles et triples et formules de réduction

Les preuves et les exemples sont présentés au chapitre [Intégrales doubles et triples](/fr/analisi-2/integrali-doppi-e-tripli/teoria).

:::formula{#teorema-di-fubini titolo="Théorème de Fubini sur un rectangle"}
$$
\iint_{[a, b] \times [c, d]} f(x, y)\, dx\, dy
= \int_a^b \left( \int_c^d f(x, y)\, dy \right) dx
= \int_c^d \left( \int_a^b f(x, y)\, dx \right) dy
$$
Le théorème suppose $f$ continue sur le rectangle. Les deux ordres d’intégration donnent la même valeur.
:::

:::formula{#variabili-separate titolo="Fonctions à variables séparées"}
$$
\iint_{[a, b] \times [c, d]} g(x)\, h(y)\, dx\, dy
= \left( \int_a^b g(x)\, dx \right) \left( \int_c^d h(y)\, dy \right)
$$
La formule suppose $g$ continue sur $[a, b]$ et $h$ continue sur $[c, d]$. Elle ne s’applique *que* sur un rectangle. Le résultat analogue vaut pour trois facteurs sur un pavé droit.
:::

:::formula{#riduzione-domini-normali titolo="Formules de réduction sur les domaines simples"}
$$
D = \left\{ (x, y) :
\begin{cases}
a \leq x \leq b \\
g_1(x) \leq y \leq g_2(x)
\end{cases}
\right\}
\implies
\iint_D f\, dx\, dy = \int_a^b \left( \int_{g_1(x)}^{g_2(x)} f(x, y)\, dy \right) dx
$$
$$
D = \left\{ (x, y) :
\begin{cases}
c \leq y \leq d \\
h_1(y) \leq x \leq h_2(y)
\end{cases}
\right\}
\implies
\iint_D f\, dx\, dy = \int_c^d \left( \int_{h_1(y)}^{h_2(y)} f(x, y)\, dx \right) dy
$$
Ces formules supposent $f$ continue sur $D$ et les fonctions $g_1 \leq g_2$ et $h_1 \leq h_2$ continues. La variable extérieure parcourt un intervalle fixe.
:::

:::formula{#scambio-ordine titolo="Inversion de l’ordre d’intégration"}
$$
\int_0^1 \left( \int_x^1 f(x, y)\, dy \right) dx
= \int_0^1 \left( \int_0^y f(x, y)\, dx \right) dy
$$
Les deux formulations décrivent le même triangle avec les sommets $(0, 0)$, $(0, 1)$, $(1, 1)$, normal par rapport aux deux axes. Dans le cas général, on dessine le domaine et on le décrit par rapport à l’autre axe.
:::

:::formula{#proprieta-integrale titolo="Linéarité, additivité et monotonicité"}
$$
\iint_{D_1 \cup D_2} f = \iint_{D_1} f + \iint_{D_2} f,
\qquad
\left| \iint_D f \right| \leq \iint_D |f|
$$
L’additivité vaut si $D_1$ et $D_2$ n’ont pas de points intérieurs communs. L’intégrale est linéaire, et si $f \leq g$ sur $D$ alors $\displaystyle\iint_D f \leq \iint_D g$.
:::

:::formula{#simmetrie titolo="Symétries du domaine"}
$$
f(-x, y) = -f(x, y) \implies \iint_D f \, dx\, dy = 0,
\qquad
f(-x, y) = f(x, y) \implies \iint_D f \, dx\, dy = 2 \iint_{D^+} f \, dx\, dy
$$
On suppose $f$ continue sur $D$, domaine symétrique par rapport à l’axe $y$. On note $D^+$ la partie de $D$ où $x \geq 0$. En échangeant $x$ et $y$, on obtient les formules pour la symétrie par rapport à l’axe $x$. Dans les intégrales triples, on raisonne de même pour les plans de coordonnées.
:::

:::formula{#integrazione-per-fili titolo="Intégration le long des verticales"}
$$
\iiint_E f\, dx\, dy\, dz
= \iint_D \left( \int_{\alpha(x, y)}^{\beta(x, y)} f(x, y, z)\, dz \right) dx\, dy
$$
La formule vaut pour $E = \{ (x, y, z) : (x, y) \in D, \ \alpha(x, y) \leq z \leq \beta(x, y) \}$, avec $\alpha \leq \beta$ continue sur $D$ et $f$ continue sur $E$. Elle sert à intégrer sur les solides compris entre deux graphes.
:::

:::formula{#integrazione-per-strati titolo="Intégration par tranches"}
$$
\iiint_E f\, dx\, dy\, dz = \int_a^b \left( \iint_{E_z} f(x, y, z)\, dx\, dy \right) dz,
\qquad
\iiint_E g(z)\, dx\, dy\, dz = \int_a^b g(z)\, \operatorname{Area}(E_z)\, dz
$$
Ces formules valent pour $E$ entre les plans $z = a$ et $z = b$, où $E_z$ est la section à la hauteur $z$ et les intégrandes sont continus. La seconde est utile lorsque la fonction ne dépend que de $z$.
:::

## Changements de variables et jacobien

Les formules sont expliquées, avec les preuves et les exemples, dans le chapitre [Intégrales doubles et triples](/fr/analisi-2/integrali-doppi-e-tripli/teoria).

:::formula{#cambiamento-di-variabili titolo="Changement de variables"}
$$
\iint_D f(x, y)\, dx\, dy
= \iint_{D'} f\bigl( x(u, v),\, y(u, v) \bigr)\, |J(u, v)|\, du\, dv,
\qquad
J = \det
\begin{pmatrix}
\dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[10pt]
\dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v}
\end{pmatrix}
$$
On suppose $\Phi(u, v) = \bigl(x(u, v), y(u, v)\bigr)$ de classe $C^1$, injective à l’intérieur de $D'$, avec $J \neq 0$ à l’intérieur de $D'$, $D = \Phi(D')$ et $f$ continue sur $D$. Dans une intégrale triple, $J$ est le déterminant de la matrice $3 \times 3$ des dérivées partielles.
:::

:::formula{#jacobiano-inverso titolo="Jacobien de la transformation inverse"}
$$
\det \frac{\partial(x, y)}{\partial(u, v)} = \frac{1}{\det \dfrac{\partial(u, v)}{\partial(x, y)}}
$$
Cette formule s’applique lorsque les nouvelles variables sont données par $u = u(x, y)$ et $v = v(x, y)$ et que le déterminant au dénominateur est non nul. Pour $u = xy$ et $v = \dfrac{y}{x}$ dans le premier quadrant, on obtient $dx\, dy = \dfrac{du\, dv}{2v}$.
:::

:::formula{#trasformazioni-lineari titolo="Transformations linéaires"}
$$
u = a_1 x + b_1 y,
\quad
v = a_2 x + b_2 y
\implies
dx\, dy = \frac{du\, dv}{|a_1 b_2 - a_2 b_1|}
$$
Cette propriété est valable pour $a_1 b_2 - a_2 b_1 \neq 0$. Un parallélogramme avec des côtés sur les droites où $u$ ou $v$ est constant devient un rectangle dans le plan $uv$.
:::

:::formula{#coordinate-polari titolo="Coordonnées polaires"}
$$
x = \rho \cos\theta,
\qquad
y = \rho \sin\theta,
\qquad
dx\, dy = \rho \, d\rho\, d\theta
$$
Ces formules valent pour $\rho \geq 0$ et $\theta \in [0, 2\pi)$, avec $x^2 + y^2 = \rho^2$. Le disque centré à l’origine de rayon $R$ est décrit par $0 \leq \rho \leq R$, $0 \leq \theta \leq 2\pi$. La couronne de rayons $R_1 < R_2$ correspond à $R_1 \leq \rho \leq R_2$. En prenant pour centre $(x_0, y_0)$, on écrit $x = x_0 + \rho\cos\theta$ et $y = y_0 + \rho\sin\theta$, avec le même jacobien.
:::

:::formula{#coordinate-ellittiche titolo="Coordonnées elliptiques"}
$$
x = a \rho \cos\theta,
\qquad
y = b \rho \sin\theta,
\qquad
dx\, dy = a b \rho \, d\rho\, d\theta
$$
Ces formules valent pour $a, b > 0$, $\rho \geq 0$ et $\theta \in [0, 2\pi)$. L’ellipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} \leq 1$ devient $0 \leq \rho \leq 1$, $0 \leq \theta \leq 2\pi$, et son aire vaut $\pi a b$.
:::

:::formula{#coordinate-cilindriche titolo="Coordonnées cylindriques"}
$$
x = \rho \cos\theta,
\qquad
y = \rho \sin\theta,
\qquad
z = z,
\qquad
dx\, dy\, dz = \rho \, d\rho\, d\theta\, dz
$$
Ces formules valent pour $\rho \geq 0$ et $\theta \in [0, 2\pi)$. Elles sont utiles pour les solides dont l’axe $z$ est un axe de symétrie. Le cylindre $x^2 + y^2 \leq R^2$, $0 \leq z \leq h$ devient un pavé droit et le cône $z = \sqrt{x^2 + y^2}$ a pour équation $z = \rho$.
:::

:::formula{#coordinate-sferiche titolo="Coordonnées sphériques"}
$$
x = r \sin\varphi \cos\theta,
\quad
y = r \sin\varphi \sin\theta,
\quad
z = r \cos\varphi,
\qquad
dx\, dy\, dz = r^2 \sin\varphi \, dr\, d\varphi\, d\theta
$$
Ces formules valent pour $r \geq 0$, avec $\varphi \in [0, \pi]$ la colatitude mesurée depuis le demi-axe positif $z$ et $\theta \in [0, 2\pi)$, où $x^2 + y^2 + z^2 = r^2$. La boule de rayon $R$ est décrite par $0 \leq r \leq R$, $0 \leq \varphi \leq \pi$, $0 \leq \theta \leq 2\pi$. Pour la demi-boule où $z \geq 0$, on a $0 \leq \varphi \leq \dfrac{\pi}{2}$.
:::

:::attenzione
En coordonnées polaires, l’élément d’aire contient le facteur $\rho$ du jacobien. Pour le disque de rayon $R$, on a $\displaystyle\int_0^{2\pi} \int_0^R \rho \, d\rho \, d\theta = \pi R^2$. Sans le facteur $\rho$, on obtiendrait $2\pi R$, la longueur du cercle.
:::

## Aires, volumes, masses et centres de masse

Les définitions et les exemples de calcul sont présentés au chapitre [Intégrales doubles et triples](/fr/analisi-2/integrali-doppi-e-tripli/teoria).

:::formula{#area-e-volume titolo="Aire et volume exprimés par des intégrales"}
$$
\operatorname{Area}(D) = \iint_D dx\, dy,
\qquad
\operatorname{Vol}(E) = \iiint_E dx\, dy\, dz,
\qquad
\operatorname{Vol} = \iint_D \bigl( f(x, y) - g(x, y) \bigr)\, dx\, dy
$$
La troisième formule donne le volume du solide compris entre les graphes de $g$ et $f$ sur $D$, pour deux fonctions continues vérifiant $g \leq f$. Si $g = 0$ et $f \geq 0$, on obtient le volume sous le graphe de $f$.
:::

:::formula{#massa-baricentro-lamina titolo="Masse et centre de masse d’une plaque"}
$$
m = \iint_D \delta \, dx\, dy,
\qquad
\bar{x} = \frac{1}{m} \iint_D x\, \delta \, dx\, dy,
\qquad
\bar{y} = \frac{1}{m} \iint_D y\, \delta \, dx\, dy
$$
La masse surfacique $\delta(x, y) \geq 0$ est continue sur $D$. Pour une plaque homogène, le facteur $\delta$ se simplifie et $\bar{x} = \dfrac{1}{\operatorname{Area}(D)} \displaystyle\iint_D x\, dx\, dy$. Si la plaque est homogène et si $D$ est symétrique par rapport à une droite, le centre de masse se situe sur cette droite.
:::

:::formula{#massa-baricentro-solido titolo="Masse et centre de masse d’un solide"}
$$
m = \iiint_E \delta \, dx\, dy\, dz,
\qquad
\bar{z} = \frac{1}{m} \iiint_E z\, \delta \, dx\, dy\, dz
$$
La densité $\delta(x, y, z) \geq 0$ est continue sur $E$ ; les coordonnées $\bar{x}$ et $\bar{y}$ sont écrites de la même manière avec $x$ et $y$ à la place de $z$.
:::

:::formula{#volumi-notevoli titolo="Volumes usuels"}
| Solide | Volume |
| --- | --- |
| boule de rayon $R$ | $\dfrac{4}{3} \pi R^3$ |
| cylindre de rayon $R$ et hauteur $h$ | $\pi R^2 h$ |
| cône de rayon $R$ et hauteur $h$ | $\dfrac{1}{3} \pi R^2 h$ |
| ellipsoïde avec des demi-axes $a$, $b$, $c$ | $\dfrac{4}{3} \pi a b c$ |
| $x^2 + y^2 \leq z \leq h$ | $\dfrac{1}{2} \pi h^2$ |

Les valeurs sont obtenues avec des coordonnées sphériques et cylindriques, avec intégration par tranches et, pour l’ellipsoïde, avec la transformation $x = a u$, $y = b v$, $z = c w$, dont le jacobien est $abc$.
:::

## Surfaces et intégrales de surface

Les preuves sont dans le chapitre [Surfaces, flux et théorèmes de Gauss et Stokes](/fr/analisi-2/superfici-e-flussi/teoria).

:::formula{#vettore-normale titolo="Vecteur normal et surface régulière"}
$$
\mathbf{N}(u, v) = \mathbf{r}_u(u, v) \wedge \mathbf{r}_v(u, v),
\qquad
\mathbf{n} = \frac{\mathbf{N}}{\lVert \mathbf{N} \rVert}
$$
Ces relations sont valables pour $\mathbf{r} : D \to \mathbb{R}^3$ de la classe $C^1$. La surface est régulière si $\mathbf{r}$ est injective aux points intérieurs de $D$ et $\mathbf{N} \neq \mathbf{0}$ aux points intérieurs de $D$.
:::

:::formula{#prodotto-vettoriale titolo="Produit vectoriel"}
$$
\mathbf{r}_u \wedge \mathbf{r}_v =
\begin{vmatrix}
\mathbf{i} & \mathbf{j} & \mathbf{k} \\[4pt]
x_u & y_u & z_u \\[4pt]
x_v & y_v & z_v
\end{vmatrix}
= \bigl( y_u z_v - z_u y_v,\;\; z_u x_v - x_u z_v,\;\; x_u y_v - y_u x_v \bigr)
$$
Le vecteur obtenu est orthogonal à $\mathbf{r}_u$ et à $\mathbf{r}_v$. Sa norme est l’aire du parallélogramme construit sur ces deux vecteurs.
:::

:::formula{#piano-tangente-superficie titolo="Plan tangent à une surface paramétrée"}
$$
N_1\, (x - x_0) + N_2\, (y - y_0) + N_3\, (z - z_0) = 0
$$
La formule vaut au point $P_0 = \mathbf{r}(u_0, v_0) = (x_0, y_0, z_0)$, avec $(u_0, v_0)$ intérieur à $D$ et $\mathbf{N}(u_0, v_0) = (N_1, N_2, N_3) \neq \mathbf{0}$.
:::

:::formula{#superficie-cartesiana titolo="Surface définie par une équation cartésienne"}
$$
\mathbf{r}(x, y) = \bigl( x,\, y,\, f(x, y) \bigr),
\qquad
\mathbf{N} = \bigl( -f_x,\, -f_y,\, 1 \bigr),
\qquad
\lVert \mathbf{N} \rVert = \sqrt{1 + f_x^2 + f_y^2}
$$
La formule suppose $f$ de classe $C^1$ sur $D$. La surface est régulière et $\mathbf{N}$ est dirigé vers le haut.
:::

:::formula{#sfera-e-cilindro titolo="Paramétrisations de la sphère et du cylindre"}
$$
\begin{aligned}
\mathbf{r}(\varphi, \theta) &= \bigl( R \sin\varphi \cos\theta,\; R \sin\varphi \sin\theta,\; R \cos\varphi \bigr),
\qquad \lVert \mathbf{N} \rVert = R^2 \sin\varphi \\[6pt]
\mathbf{r}(\theta, t) &= \bigl( R \cos\theta,\; R \sin\theta,\; t \bigr),
\qquad \mathbf{N} = (R\cos\theta,\; R\sin\theta,\; 0)
\end{aligned}
$$
Pour la sphère de rayon $R$, on a $(\varphi, \theta) \in [0, \pi] \times [0, 2\pi]$ et le vecteur $\mathbf{N} = \mathbf{r}_\varphi \wedge \mathbf{r}_\theta = R \sin\varphi \; \mathbf{r}(\varphi, \theta)$ est dirigé vers l’extérieur. Pour le cylindre $x^2 + y^2 = R^2$, on a $(\theta, t) \in [0, 2\pi] \times [0, h]$ et $\mathbf{N} = \mathbf{r}_\theta \wedge \mathbf{r}_t$ est également dirigé vers l’extérieur.
:::

:::formula{#area-di-una-superficie titolo="Aire d’une surface"}
$$
\operatorname{Area}(\Sigma) = \iint_D \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv,
\qquad
d\sigma = \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv
$$
La formule vaut pour une surface $\Sigma = \mathbf{r}(D)$ régulière et le résultat ne dépend pas du paramétrage. La quantité $d\sigma$ est l’élément d’aire.
:::

:::formula{#area-superficie-cartesiana titolo="Aire d’une surface définie par une équation cartésienne"}
$$
\operatorname{Area}(\Sigma) = \iint_D \sqrt{1 + f_x^2 + f_y^2} \; dx \, dy
$$
La formule s’applique au graphe de $f$ de classe $C^1$ sur $D$. Pour le paraboloïde $z = x^2 + y^2$ sur le disque unité, on obtient $\dfrac{\pi}{6} \bigl( 5\sqrt{5} - 1 \bigr)$.
:::

:::formula{#area-superficie-di-rotazione titolo="Aire d’une surface de révolution"}
$$
\operatorname{Area}(\Sigma) = 2\pi \int_a^b g(t) \, \sqrt{g'(t)^2 + h'(t)^2} \; dt
$$
On obtient $\Sigma$ en faisant tourner d’un tour complet autour de l’axe $z$ la courbe régulière $x = g(t)$, $z = h(t)$, $t \in [a, b]$ du demi-plan $y = 0$, avec $g \geq 0$ et $g$, $h$ de classe $C^1$.
:::

:::formula{#aree-notevoli titolo="Aires usuelles"}
| Surface | Aire |
| --- | --- |
| sphère de rayon $R$ | $4 \pi R^2$ |
| calotte sphérique de hauteur $h$ | $2 \pi R h$ |
| surface latérale du cylindre | $2 \pi R h$ |
| surface latérale du cône | $\pi R \sqrt{R^2 + h^2}$ |

$R$ est le rayon de la sphère, du cylindre et de la base du cône, $h$ la hauteur de la calotte, du cylindre et du cône.
:::

:::formula{#integrale-di-superficie titolo="Intégrale de surface"}
$$
\iint_\Sigma f \, d\sigma = \iint_D f\bigl( \mathbf{r}(u, v) \bigr) \, \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv
$$
On suppose $\Sigma = \mathbf{r}(D)$ régulière et $f$ continue sur $\Sigma$. Pour $f = 1$, on obtient l’aire. Si $f$ est une masse surfacique, l’intégrale donne la masse de la surface.
:::

## Flux, divergence et rotationnel, théorèmes de Gauss et de Stokes

Les énoncés et les preuves des théorèmes sont au chapitre [Surfaces, flux et théorèmes de Gauss et Stokes](/fr/analisi-2/superfici-e-flussi/teoria).

:::formula{#flusso titolo="Flux d’un champ de vecteurs"}
$$
\Phi_\Sigma(\mathbf{F}) = \iint_\Sigma \mathbf{F} \cdot \mathbf{n} \; d\sigma
= \iint_D \mathbf{F}\bigl( \mathbf{r}(u, v) \bigr) \cdot \bigl( \mathbf{r}_u \wedge \mathbf{r}_v \bigr) \, du \, dv
$$
La formule suppose $\Sigma$ régulière, orientée par $\mathbf{n}$, et $\mathbf{F}$ continu sur un ouvert contenant $\Sigma$. La seconde égalité vaut lorsque $\mathbf{r}_u \wedge \mathbf{r}_v$ est de même sens que $\mathbf{n}$. Inverser l’orientation change le signe du flux.
:::

:::formula{#flusso-superficie-cartesiana titolo="Flux à travers une surface définie par une équation cartésienne"}
$$
\Phi_\Sigma(\mathbf{F}) = \iint_D \bigl( -F_1\, f_x - F_2\, f_y + F_3 \bigr) \, dx \, dy
$$
On considère le graphe de $f$ de classe $C^1$ sur $D$ orienté vers le haut. Les composantes de $\mathbf{F}$ sont évaluées en $(x, y, f(x, y))$. Une orientation vers le bas inverse le signe du flux.
:::

:::formula{#divergenza titolo="Divergence"}
$$
\operatorname{div} \mathbf{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z}
$$
Elle est définie pour $\mathbf{F}$ de la classe $C^1$. Le champ est solénoïdal si $\operatorname{div} \mathbf{F} = 0$ ; pour $\mathbf{F} = (x, y, z)$, on a $\operatorname{div} \mathbf{F} = 3$.
:::

:::formula{#rotore titolo="Rotationnel"}
$$
\operatorname{rot} \mathbf{F} =
\begin{vmatrix}
\mathbf{i} & \mathbf{j} & \mathbf{k} \\[4pt]
\dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt]
F_1 & F_2 & F_3
\end{vmatrix}
=
\left( \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z},\;
\frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x},\;
\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right)
$$
Le rotationnel est défini pour $\mathbf{F}$ de classe $C^1$. Pour un champ plan $(F_1, F_2, 0)$ de composantes indépendantes de $z$, seule la troisième composante subsiste.
:::

:::formula{#proprieta-divergenza-rotore titolo="Identités relatives à la divergence et au rotationnel"}
$$
\operatorname{rot} (\nabla f) = \mathbf{0},
\qquad
\operatorname{div} (\operatorname{rot} \mathbf{F}) = 0
$$
Ces identités valent pour $f$ et $\mathbf{F}$ de classe $C^2$ sur un ouvert de $\mathbb{R}^3$. Tout champ de gradient est donc irrotationnel et tout rotationnel est solénoïdal.
:::

:::formula{#teorema-della-divergenza titolo="Théorème de la divergence (Gauss)"}
$$
\iint_{\partial V} \mathbf{F} \cdot \mathbf{n} \; d\sigma
= \iiint_V \operatorname{div} \mathbf{F} \; dx \, dy \, dz
$$
Le théorème suppose que $V$ est un domaine régulier de l’espace dont le bord est orienté par la normale unitaire **extérieure** et que $\mathbf{F}$ est de classe $C^1$ sur un ouvert contenant $V$. Pour $\mathbf{F} = (x, y, z)$, le flux sortant vaut $3 \operatorname{Vol}(V)$.
:::

:::formula{#chiusura-superficie titolo="Flux à travers une surface ouverte"}
$$
\Phi_\Sigma(\mathbf{F}) = \iiint_V \operatorname{div} \mathbf{F} \; dx \, dy \, dz - \Phi_{\Sigma'}(\mathbf{F})
$$
Cette formule vaut si la surface auxiliaire $\Sigma'$ ferme $\Sigma$, autrement dit si $\Sigma \cup \Sigma'$ est le bord du domaine régulier $V$ et si les deux normales sont dirigées vers l’extérieur de $V$. En général, $\Sigma'$ est un disque plan.
:::

:::formula{#teorema-di-stokes titolo="Théorème de Stokes"}
$$
\oint_{\partial\Sigma} \mathbf{F} \cdot d\mathbf{r}
= \iint_\Sigma \operatorname{rot} \mathbf{F} \cdot \mathbf{n} \; d\sigma
$$
On suppose $\Sigma$ régulière et orientée, de bord $\partial\Sigma$ fermé, régulier par morceaux et orienté de façon compatible, et $\mathbf{F}$ de classe $C^1$ sur un ouvert contenant $\Sigma$. Un observateur orienté selon $\mathbf{n}$ qui parcourt le bord doit avoir la surface à sa gauche. Pour un graphe orienté vers le haut, le bord se parcourt dans le sens antihoraire vu de dessus.
:::

## Suites et séries de fonctions

Les preuves et les contre-exemples sont dans le chapitre [Suites et séries de fonctions](/fr/analisi-2/successioni-e-serie-di-funzioni/teoria).

:::formula{#convergenza-puntuale titolo="Convergence simple"}
$$
\lim_{n \to +\infty} f_n(x) = f(x) \qquad \text{pour tout } x \in A
$$
La limite est calculée pour $x$ fixe, avec les méthodes pour les limites des suites, en distinguant les cas lorsque l’expression l’exige. La fonction $f$ est la limite candidate à la convergence uniforme.
:::

:::formula{#criterio-del-sup titolo="Convergence uniforme et critère de la borne supérieure"}
$$
f_n \to f \ \text{uniformément sur } A
\iff
M_n = \sup_{x \in A} |f_n(x) - f(x)| \xrightarrow[n \to +\infty]{} 0
$$
La valeur $M_n$ est généralement trouvée en étudiant la dérivée de $f_n - f$ sur $A$. La convergence uniforme implique la convergence simple. Le résultat dépend de l’ensemble $A$.
:::

:::formula{#continuita-limite-uniforme titolo="Continuité de la limite uniforme"}
$$
f_n \ \text{continues sur } A, \ f_n \to f \ \text{uniformément sur } A
\implies
f \ \text{continue sur } A
$$
Par conséquent, si la limite simple des fonctions continues est discontinue, la convergence n’est pas uniforme.
:::

:::formula{#scambio-limite-integrale titolo="Passage à la limite sous le signe intégral"}
$$
\lim_{n \to +\infty} \int_a^b f_n(x)\,dx = \int_a^b f(x)\,dx,
\qquad
\left| \int_a^b f_n - \int_a^b f \right| \leq (b - a)\, M_n
$$
La formule suppose les fonctions $f_n$ continues sur $[a, b]$ et $f_n \to f$ uniformément sur $[a, b]$.
:::

:::formula{#derivazione-per-successioni titolo="Dérivation des suites de fonctions"}
$$
\begin{cases}
f_n(x_0) \ \text{converge pour au moins un } x_0 \in [a, b] \\[4pt]
f_n' \to g \ \text{uniformément sur } [a, b]
\end{cases}
\implies
\left( \lim_{n \to +\infty} f_n \right)' = \lim_{n \to +\infty} f_n'
$$
Le théorème s’applique pour $f_n \in C^1([a, b])$. Sous ces hypothèses, $f_n$ converge uniformément sur $[a, b]$ vers une fonction $f$ de classe $C^1$ avec $f' = g$.
:::

:::formula{#convergenza-uniforme-serie titolo="Séries de fonctions, sommes partielles et restes"}
$$
s_N(x) = \sum_{n=1}^{N} f_n(x),
\qquad
\sup_{x \in A} \left| \sum_{n = N+1}^{\infty} f_n(x) \right| \xrightarrow[N \to +\infty]{} 0
$$
La série converge simplement en $x$ si la série numérique $\sum f_n(x)$ converge. La condition sur le reste est équivalente à une convergence uniforme sur $A$.
:::

:::formula{#criterio-di-weierstrass titolo="Convergence normale et critère de Weierstrass"}
$$
\begin{cases}
|f_n(x)| \leq M_n \ \text{ pour tout } x \in A \\[4pt]
\displaystyle\sum_{n=1}^{\infty} M_n \ \text{ converge}
\end{cases}
\implies
\sum_{n=1}^{\infty} f_n \ \text{converge normalement, donc uniformément, sur } A
$$
Le majorant le plus précis est $M_n = \sup_A |f_n|$. On a les implications suivantes, convergence normale $\implies$ convergence uniforme $\implies$ convergence simple. La convergence normale implique aussi la convergence absolue en tout point de $A$.
:::

:::formula{#serie-di-confronto titolo="Séries numériques de comparaison"}
$$
\sum_{n=1}^{\infty} \frac{1}{n^p} \ \text{converge} \iff p > 1,
\qquad
\sum_{n=0}^{\infty} q^n = \frac{1}{1 - q} \ \text{ pour } |q| < 1
$$
Ces séries servent souvent de référence pour étudier la suite $M_n$ dans le critère de convergence normale.
:::

:::formula{#resto-di-leibniz titolo="Reste d’une série alternée"}
$$
\left| \sum_{n=1}^{\infty} (-1)^n a_n - \sum_{n=1}^{N} (-1)^n a_n \right| \leq a_{N+1}
$$
Le résultat vaut pour $(a_n)$ décroissante avec $a_n \to 0$. Si $a_n = a_n(x)$ et $\sup_A a_{N+1}(x) \to 0$, la série converge uniformément sur $A$, même si la convergence n’est pas normale.
:::

:::formula{#teoremi-termine-a-termine titolo="Continuité, intégration et dérivation terme à terme"}
$$
\int_a^b \sum_{n=1}^{\infty} f_n(x)\,dx = \sum_{n=1}^{\infty} \int_a^b f_n(x)\,dx,
\qquad
\left( \sum_{n=1}^{\infty} f_n \right)' = \sum_{n=1}^{\infty} f_n'
$$
Si les fonctions $f_n$ sont continues et si la série converge uniformément sur $[a, b]$, sa somme est continue et la première égalité est valable. La seconde vaut pour $f_n \in C^1([a, b])$ si $\sum f_n(x_0)$ converge en au moins un point et si $\sum f_n'$ converge uniformément sur $[a, b]$, souvent grâce à la convergence normale.
:::

:::attenzione
La convergence simple ne préserve pas la continuité. Les fonctions $f_n(x) = x^n$ sont continues sur $[0, 1]$ et convergent point par point vers la fonction égale à $0$ sur $[0, 1)$ et à $1$ sur $x = 1$, qui est discontinue. Sur $[0, 1)$ on a $\sup x^n = 1$ pour chaque $n$, donc la convergence n’est pas uniforme ; sur $[0, a]$ avec $0 < a < 1$ on a $M_n = a^n \to 0$ et la convergence est uniforme.
:::

## Séries entières et rayon de convergence

Les preuves des théorèmes sur le rayon sont dans le chapitre [Séries entières et séries de Taylor](/fr/analisi-2/serie-di-potenze/teoria).

:::formula{#teorema-del-raggio titolo="Rayon et ensemble de convergence"}
$$
\begin{aligned}
|x - x_0| < R &\implies \sum_{n=0}^{\infty} a_n (x - x_0)^n \ \text{Convergence absolue} \\[4pt]
|x - x_0| > R &\implies \sum_{n=0}^{\infty} a_n (x - x_0)^n \ \text{ne converge pas}
\end{aligned}
$$
$$
(x_0 - R,\; x_0 + R) \subseteq E \subseteq [x_0 - R,\; x_0 + R]
$$
Le rayon $R \in [0, +\infty]$ existe pour toute série entière. Les inclusions relatives à l’ensemble de convergence $E$ sont valables pour $0 < R < +\infty$. Aux points $x_0 \pm R$, le théorème ne donne aucune information et les deux séries numériques sont étudiées séparément.
:::

:::formula{#calcolo-raggio-rapporto titolo="Rayon par le critère de d’Alembert"}
$$
\lim_{n \to \infty} \frac{|a_{n+1}|}{|a_n|} = \ell
\implies
R = \frac{1}{\ell}
$$
Cette formule est valable pour $a_n \neq 0$ et $\ell \in [0, +\infty]$, avec $R = +\infty$ si $\ell = 0$ et $R = 0$ si $\ell = +\infty$. Pour $\displaystyle\sum \frac{x^n}{n!}$, on a $\ell = 0$, donc $R = +\infty$.
:::

:::formula{#calcolo-raggio-radice titolo="Rayon par le critère de Cauchy"}
$$
\lim_{n \to \infty} \sqrt[n]{|a_n|} = \ell
\implies
R = \frac{1}{\ell}
$$
On adopte les mêmes conventions que pour le critère de d’Alembert. Ce critère est utile lorsque $a_n$ est une puissance $n$-ième. Pour $a_n = \left( \dfrac{n}{2n + 1} \right)^{n}$, on a $\ell = \dfrac{1}{2}$, donc $R = 2$.
:::

:::formula{#serie-lacunari titolo="Série lacunaire"}
$$
\sum_{n=0}^{\infty} a_n x^{kn} = \sum_{n=0}^{\infty} a_n t^n,
\qquad
t = x^k,
\qquad
R = \sqrt[k]{R_t}
$$
$R$ est le rayon de la série en $x$, $R_t$ celui de la série en $t$ et $k \geq 2$ est un entier. Les critères du quotient et de la racine appliqués aux coefficients ne s’appliquent pas à la série $x$, qui a une infinité de coefficients nuls. Pour $\displaystyle\sum \frac{x^{2n}}{4^n}$, on a $R_t = 4$, donc $R = 2$.
:::

:::formula{#comportamento-agli-estremi titolo="Comportement aux extrémités de l’intervalle"}
$$
\begin{aligned}
\sum_{n=1}^{\infty} x^n: &\quad E = (-1, 1) \\[4pt]
\sum_{n=1}^{\infty} \frac{x^n}{n}: &\quad E = [-1, 1) \\[4pt]
\sum_{n=1}^{\infty} \frac{x^n}{n^2}: &\quad E = [-1, 1]
\end{aligned}
$$
Les trois séries ont un rayon $1$. En $x = x_0 \pm R$, on étudie la série numérique à l’aide du critère de comparaison, du critère de comparaison par passage à la limite et du critère des séries alternées.
:::

:::formula{#proprieta-della-somma titolo="Propriétés de la somme"}
$$
f(x) = \sum_{n=0}^{\infty} a_n (x - x_0)^n \ \text{ est continue sur } (x_0 - R,\; x_0 + R)
$$
Cette propriété vaut pour $R > 0$ car, pour *tout* $0 < r < R$, la série converge normalement sur $[x_0 - r, x_0 + r]$. Si $R < +\infty$ et si la série converge en $x_0 + R$, le théorème d’Abel donne $\displaystyle\lim_{x \to (x_0 + R)^-} f(x) = \sum_{n=0}^{\infty} a_n R^n$. Il en va de même en $x_0 - R$.
:::

:::formula{#derivazione-integrazione-potenze titolo="Dérivation et intégration terme à terme"}
$$
f'(x) = \sum_{n=1}^{\infty} n\, a_n (x - x_0)^{n-1},
\qquad
\int_{x_0}^{x} f(t)\, dt = \sum_{n=0}^{\infty} \frac{a_n}{n + 1} (x - x_0)^{n+1}
$$
Ces relations sont valables pour chaque $x \in (x_0 - R,\, x_0 + R)$ avec $R > 0$. Les deux séries ont le même rayon $R$ que la série originale, et $f$ est de classe $C^\infty$ sur l’intervalle ouvert.
:::

## Développements en série de Taylor

Les séries de Taylor et leur validité sont traitées dans le chapitre [Séries entières et séries de Taylor](/fr/analisi-2/serie-di-potenze/teoria).

:::formula{#serie-di-taylor titolo="Série de Taylor et unicité du développement"}
$$
\sum_{n=0}^{\infty} \frac{f^{(n)}(x_0)}{n!} (x - x_0)^n,
\qquad
f(x) = \sum_{n=0}^{\infty} a_n (x - x_0)^n \implies a_n = \frac{f^{(n)}(x_0)}{n!}
$$
La série est définie pour $f$ de classe $C^\infty$ au voisinage de $x_0$. Pour $x_0 = 0$, on parle de série de Maclaurin. L’implication vaut si le développement est valable sur un intervalle $(x_0 - \delta, x_0 + \delta)$ avec $\delta > 0$. Tout développement issu de développements connus coïncide donc avec la série de Taylor de la fonction.
:::

:::formula{#criterio-di-sviluppabilita titolo="Critère de représentation par une série de Taylor"}
$$
|f^{(n)}(x)| \leq M L^n \ \text{ pour tout } n \text{ et chaque } x \in I
\implies
f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(x_0)}{n!} (x - x_0)^n \ \text{ sur } I
$$
Le critère s’applique à $f$ de classe $C^\infty$ sur l’intervalle $I$ centré en $x_0$, avec les constantes $M, L > 0$. Le développement est valable *si et seulement si* le reste $f(x) - T_n(x)$ tend vers $0$ lorsque $n \to \infty$.
:::

:::formula{#sviluppi-esponenziale-seno-coseno titolo="Exponentielle, sinus et cosinus"}
$$
\begin{aligned}
e^x &= \sum_{n=0}^{\infty} \frac{x^n}{n!} = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots \\[6pt]
\sin x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n+1}}{(2n+1)!} = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots \\[6pt]
\cos x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n}}{(2n)!} = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots
\end{aligned}
$$
Ces trois développements valent pour tout $x \in \mathbb{R}$.
:::

:::formula{#sviluppi-serie-geometrica titolo="Série géométrique et développements associés"}
$$
\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n,
\qquad
\frac{1}{1 + x} = \sum_{n=0}^{\infty} (-1)^n x^n,
\qquad
\frac{1}{1 + x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}
$$
Ces trois développements valent pour $-1 < x < 1$.
:::

:::formula{#sviluppi-logaritmo-arcotangente titolo="Logarithme et arctangente"}
$$
\begin{aligned}
\ln(1 + x) &= \sum_{n=1}^{\infty} \frac{(-1)^{n+1} \, x^n}{n} && -1 < x \leq 1 \\[6pt]
-\ln(1 - x) &= \sum_{n=1}^{\infty} \frac{x^n}{n} && -1 \leq x < 1 \\[6pt]
\arctan x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n+1}}{2n+1} && -1 \leq x \leq 1 \\[6pt]
\ln \frac{1 + x}{1 - x} &= 2 \sum_{n=0}^{\infty} \frac{x^{2n+1}}{2n+1} && -1 < x < 1
\end{aligned}
$$
L’inclusion des bornes découle du théorème d’Abel. En particulier, $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \ln 2$ et $\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n}{2n+1} = \frac{\pi}{4}$.
:::

:::formula{#serie-binomiale titolo="Séries binomiales"}
$$
(1 + x)^{\alpha} = \sum_{n=0}^{\infty} \binom{\alpha}{n} x^n,
\qquad
\binom{\alpha}{n} = \frac{\alpha (\alpha - 1) \cdots (\alpha - n + 1)}{n!},
\qquad
\binom{\alpha}{0} = 1
$$
$$
\sqrt{1 + x} = 1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16} - \cdots,
\qquad
\frac{1}{\sqrt{1 + x}} = 1 - \frac{x}{2} + \frac{3x^2}{8} - \frac{5x^3}{16} + \cdots
$$
Ce développement vaut pour $-1 < x < 1$ et $\alpha \in \mathbb{R}$. Pour $\alpha \in \mathbb{N}$, la somme est finie et coïncide avec la formule du binôme, valable pour tout $x$.
:::

:::formula{#sviluppi-per-sostituzione titolo="Développement par substitution"}
$$
g(t) = \sum_{n=0}^{\infty} a_n t^n \ \text{ pour } |t| < R
\implies
g(c\,x^k) = \sum_{n=0}^{\infty} a_n c^n x^{kn} \ \text{ pour } |c\, x^k| < R
$$
La formule vaut pour $c \neq 0$ et un entier $k \geq 1$. On impose à l’expression substituée la condition de validité du développement initial. Par exemple, $e^{-x^2} = \displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{n!}$ pour tout $x \in \mathbb{R}$.
:::

:::formula{#sviluppi-centrati titolo="Développements centrés en un point autre que l’origine"}
$$
\begin{aligned}
e^x &= \sum_{n=0}^{\infty} \frac{e^{x_0}}{n!} (x - x_0)^n && x \in \mathbb{R} \\[6pt]
\frac{1}{x} &= \sum_{n=0}^{\infty} \frac{(-1)^n}{x_0^{n+1}} (x - x_0)^n && |x - x_0| < x_0 \\[6pt]
\ln x &= \ln x_0 + \sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n\, x_0^n} (x - x_0)^n && 0 < x \leq 2 x_0
\end{aligned}
$$
Les deux derniers développements valent pour $x_0 > 0$. On les déduit des développements en $0$ en posant $t = \dfrac{x - x_0}{x_0}$ ou, pour l’exponentielle, en utilisant $t = x - x_0$.
:::

:::formula{#somme-serie-numeriche titolo="Sommes obtenues par dérivation"}
$$
\sum_{n=1}^{\infty} n\, x^{n-1} = \frac{1}{(1 - x)^2},
\qquad
\sum_{n=1}^{\infty} n\, x^{n} = \frac{x}{(1 - x)^2},
\qquad
\sum_{n=1}^{\infty} n^2 x^{n} = \frac{x (1 + x)}{(1 - x)^3}
$$
Les formules valent pour $-1 < x < 1$. Pour sommer une série numérique de cette forme, on remplace $x$ par la valeur voulue. Pour $x = \dfrac{1}{2}$, on obtient $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2^n} = 2$ et $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{2^n} = 6$.
:::

## Séries de Fourier

Les preuves et les exemples sont présentés au chapitre [Séries de Fourier](/fr/analisi-2/serie-di-fourier/teoria).

:::formula{#coefficienti-di-fourier titolo="Coefficients de Fourier et séries de Fourier"}
$$
a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \cos(nx)\, dx \quad (n \geq 0),
\qquad
b_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \sin(nx)\, dx \quad (n \geq 1)
$$
$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr)
$$
Ces formules valent pour $f$ de période $2\pi$, intégrable sur $[-\pi, \pi]$. Le terme $\dfrac{a_0}{2}$ est la moyenne de $f$ sur une période ; l’intégrale peut être calculée sur n’importe quel intervalle de longueur $2\pi$.
:::

:::formula{#serie-di-coseni-e-di-seni titolo="Fonctions paires et fonctions impaires"}
$$
\begin{aligned}
f \ \text{paire} &\implies b_n = 0, \quad a_n = \frac{2}{\pi} \int_0^{\pi} f(x) \cos(nx)\, dx \\[6pt]
f \ \text{impaire} &\implies a_n = 0, \quad b_n = \frac{2}{\pi} \int_0^{\pi} f(x) \sin(nx)\, dx
\end{aligned}
$$
Pour une fonction paire, la série ne contient que des cosinus. Pour une fonction impaire, elle ne contient que des sinus. Si $f$ est modifiée en un nombre fini de points, les coefficients restent les mêmes.
:::

:::formula{#ortogonalita titolo="Orthogonalité du système trigonométrique"}
$$
\begin{gathered}
\int_{-\pi}^{\pi} \cos(nx) \cos(mx)\, dx = \int_{-\pi}^{\pi} \sin(nx) \sin(mx)\, dx = 0 \quad (n \neq m) \\[6pt]
\int_{-\pi}^{\pi} \cos^2(nx)\, dx = \int_{-\pi}^{\pi} \sin^2(nx)\, dx = \pi,
\qquad
\int_{-\pi}^{\pi} \sin(nx) \cos(mx)\, dx = 0
\end{gathered}
$$
Ces relations sont valables pour chaque paire d’entiers $n, m \geq 1$ ; en outre $\displaystyle\int_{-\pi}^{\pi} \cos(nx)\, dx = \int_{-\pi}^{\pi} \sin(nx)\, dx = 0$.
:::

:::formula{#integrali-coefficienti titolo="Intégrales usuelles dans le calcul des coefficients"}
$$
\begin{aligned}
\int x \cos(nx)\, dx &= \frac{x \sin(nx)}{n} + \frac{\cos(nx)}{n^2} + c \\[6pt]
\int x \sin(nx)\, dx &= -\frac{x \cos(nx)}{n} + \frac{\sin(nx)}{n^2} + c \\[6pt]
\cos(n\pi) &= (-1)^n, \qquad \sin(n\pi) = 0
\end{aligned}
$$
On obtient ces primitives par intégration par parties pour un entier $n \geq 1$. Les valeurs en $n\pi$ valent pour tout entier $n$.
:::

:::formula{#convergenza-puntuale-fourier titolo="Convergence simple"}
$$
\frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr) = \frac{f(x^+) + f(x^-)}{2}
$$
La formule vaut en tout $x \in \mathbb{R}$ pour $f$ de période $2\pi$, régulière par morceaux. Aux points de continuité, la somme vaut $f(x)$. En un point de saut, elle est la moyenne des limites latérales. Pour le prolongement périodique d’une fonction donnée sur $[-\pi, \pi)$, les sauts peuvent se situer en $\pm\pi$.
:::

:::formula{#convergenza-uniforme-fourier titolo="Convergence uniforme"}
$$
\sum_{n=1}^{\infty} \bigl( |a_n| + |b_n| \bigr) \ \text{converge},
\qquad
|a_n \cos(nx) + b_n \sin(nx)| \leq |a_n| + |b_n|
$$
On suppose $f$ de période $2\pi$, **continue sur** $\mathbb{R}$ et régulière par morceaux. D’après le critère de Weierstrass, la série converge normalement, donc uniformément, vers $f$ sur $\mathbb{R}$. Pour une fonction donnée sur $[-\pi, \pi]$, la continuité du prolongement exige $f(-\pi) = f(\pi)$.
:::

:::formula{#uguaglianza-di-parseval titolo="Identité de Parseval"}
$$
\frac{1}{\pi} \int_{-\pi}^{\pi} f(x)^2\, dx
= \frac{a_0^2}{2} + \sum_{n=1}^{\infty} \bigl( a_n^2 + b_n^2 \bigr)
$$
L’identité vaut pour $f$ de période $2\pi$ dont le carré est intégrable sur $[-\pi, \pi]$. Elle permet de sommer des séries numériques faisant intervenir les carrés des coefficients.
:::

:::formula{#periodo-generico titolo="Période 2L"}
$$
a_n = \frac{1}{L} \int_{-L}^{L} f(x) \cos\!\left( \frac{n\pi x}{L} \right) dx,
\qquad
b_n = \frac{1}{L} \int_{-L}^{L} f(x) \sin\!\left( \frac{n\pi x}{L} \right) dx
$$
$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \left( a_n \cos\!\left( \frac{n\pi x}{L} \right) + b_n \sin\!\left( \frac{n\pi x}{L} \right) \right)
$$
Ces formules valent pour $f$ de période $2L$, avec $L > 0$, intégrable sur $[-L, L]$. Les théorèmes de convergence et les formules pour des fonctions paires et impaires restent valables ; dans l’identité de Parseval, le premier membre devient $\dfrac{1}{L} \displaystyle\int_{-L}^{L} f(x)^2\, dx$.
:::

:::formula{#sviluppi-fourier-notevoli titolo="Développements de Fourier usuels"}
$$
\begin{aligned}
x &\sim \sum_{n=1}^{\infty} \frac{2\,(-1)^{n+1}}{n} \sin(nx) && x \in [-\pi, \pi) \\[6pt]
x^2 &\sim \frac{\pi^2}{3} + \sum_{n=1}^{\infty} \frac{4\,(-1)^{n}}{n^2} \cos(nx) && x \in [-\pi, \pi] \\[6pt]
|x| &\sim \frac{\pi}{2} - \frac{4}{\pi} \sum_{k=0}^{\infty} \frac{\cos\bigl((2k+1)x\bigr)}{(2k+1)^2} && x \in [-\pi, \pi] \\[6pt]
q(x) &\sim \frac{4}{\pi} \sum_{k=0}^{\infty} \frac{\sin\bigl((2k+1)x\bigr)}{2k+1} && x \in [-\pi, \pi)
\end{aligned}
$$
Les développements concernent les prolongements de période $2\pi$ des fonctions indiquées. À la dernière ligne, $q$ est le signal carré qui vaut $-1$ sur $[-\pi, 0)$ et $1$ sur $[0, \pi)$. Ses coefficients sont $b_n = \dfrac{2\bigl(1 - (-1)^n\bigr)}{n\pi}$.
:::

:::formula{#somme-con-fourier titolo="Sommes de séries numériques"}
$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6},
\qquad
\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^2} = \frac{\pi^2}{12},
\qquad
\sum_{k=0}^{\infty} \frac{1}{(2k+1)^2} = \frac{\pi^2}{8},
\qquad
\sum_{n=1}^{\infty} \frac{1}{n^4} = \frac{\pi^4}{90}
$$
Les trois premières sommes découlent de la convergence simple des développements de $x^2$ en $x = \pi$ et en $x = 0$ et de celui de $|x|$ en $x = 0$. La quatrième découle de l’identité de Parseval appliquée à $x^2$.
:::

:::attenzione
Si $f$ présente un saut, sa série de Fourier ne converge pas uniformément sur $\mathbb{R}$. En effet, les sommes partielles sont continues et toute limite uniforme de fonctions continues est continue. Pour le prolongement de $f(x) = x$ à partir de $[-\pi, \pi)$, les limites latérales en $x = \pi$ valent $\pi$ et $-\pi$. La série converge donc en $x = \pi$ vers leur moyenne $0$. La convergence est seulement simple.
:::
