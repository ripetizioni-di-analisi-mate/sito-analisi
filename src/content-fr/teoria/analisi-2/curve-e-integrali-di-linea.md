---
titolo: "Courbes et intégrales curvilignes"
sommario: "Courbes paramétrées dans le plan et dans l’espace, régularité, vecteur tangent, longueur et abscisse curviligne. Intégrales curvilignes des deux espèces et applications au calcul de la masse, du centre de masse et du travail."
---

## Courbes paramétrées

:::definizione{#curva-parametrica titolo="Courbe paramétrée et support"}
Une **courbe paramétrique** est une fonction continue $\gamma : [a, b] \to \mathbb{R}^2$ (courbe plane) ou $\gamma : [a, b] \to \mathbb{R}^3$ (courbe espace). Dans les composants on écrit $\gamma(t) = (x(t), y(t))$ ou $\gamma(t) = (x(t), y(t), z(t))$ ; la variable $t$ est appelée le paramètre. Le **trace** de $\gamma$ est l’image $\gamma([a, b])$, c’est-à-dire l’ensemble des points traversés. La courbe est la *fonction*, pas l’ensemble de points : la paramétrisation contient également la direction et la loi par laquelle la trace est traversée, et pour cette raison deux courbes différentes peuvent avoir la même trace. Toutes les intégrales de ce chapitre sont calculées à partir d’une paramétrisation.
:::

:::esempio{titolo="Un même support pour plusieurs paramétrages"}
Les courbes
$$
\gamma(t) = (\cos t, \sin t), \quad t \in [0, 2\pi],
\qquad
\delta(t) = (\cos 2t, \sin 2t), \quad t \in [0, \pi],
$$
avoir le **même trace**, le cercle de l’unité, traversé dans le sens antihoraire à partir du point $(1, 0)$. La seconde le traverse en deux temps, donc avec deux fois la vitesse.

::grafico{xmin=-2.5 xmax=2.5 ymin=-1.5 ymax=2.5 uguale=1 curve="cos(t),sin(t),0,6.29" vettori="1,0,1,2,δ′(0);1,0,1,1,γ′(0)" punti="1,0" titolo="Cercle unité. Au point $(1, 0)$, le vecteur vitesse de $\delta$ est le double de celui de $\gamma$"}

:::

:::definizione{#curva-semplice-chiusa titolo="Courbes simples et courbes fermées"}
Une courbe $\gamma : [a, b] \to \mathbb{R}^n$ est **fermé** si $\gamma(a) = \gamma(b)$, c’est-à-dire si le point final coïncide avec le point initial. C’est **simple** si elle ne passe pas deux fois par le même point, c’est-à-dire si $\gamma$ est injective sur $[a, b]$ ; pour une courbe fermée, l’injectivité est nécessaire sur $[a, b)$, puisque la coïncidence des paramètres fait partie de la définition. Le cercle $(\cos t, \sin t)$ sur $[0, 2\pi]$ est fermé et simple. Des courbes fermées simples lient les régions du plan et apparaissent dans le chapitre sur le théorème de Green.

::grafico{xmin=-5 xmax=5 ymin=-1.8 ymax=2.2 uguale=1 curve="-3.2+1.1*cos(t),1.1*sin(t),0,6.29;t-0.1,0.9*sin(2.5*t),-1,1;3.2+1.4*sin(t),1.1*sin(2*t),0,6.29" punti="-1.1,-0.539;0.9,0.539" etichette="-4.6,1.6,fermée et simple;-1.7,1.6,non fermée;1.8,1.6,fermée, non simple" titolo="Une courbe simple fermée, une courbe non fermée et une courbe fermée qui passe deux fois par le même point"}

:::

:::osservazione
Le graphique d’une fonction $f : [a, b] \to \mathbb{R}$ est la trace de la courbe $\gamma(t) = (t, f(t))$, appelée **Courbe cartésienne**. Chaque résultat sur les courbes paramétriques s’applique donc aussi aux graphiques ; pour les courbes cartésiennes, les formules du chapitre prennent une forme plus simple, car $x'(t) = 1$.
:::

## Courbes régulières et vecteur tangent

:::definizione{#curva-regolare titolo="Courbe régulière"}
Une courbe $\gamma : [a, b] \to \mathbb{R}^n$ est **régulière** si elle est de classe $C^1$ et $\gamma'(t) \neq \mathbf{0}$ pour *chaque* $t \in (a, b)$, où
$$
\gamma'(t) = (x'(t), y'(t)) \qquad \text{ou} \qquad \gamma'(t) = (x'(t), y'(t), z'(t)).
$$
Si $\gamma(t)$ est la position d’un point au temps $t$, le vecteur $\gamma'(t)$ est sa vitesse. La condition $\gamma'(t) \neq \mathbf{0}$ garantit qu’à chaque point la courbe a une direction de mouvement bien définie, d’où une ligne tangente ; c’est cette condition qui rend possible la construction des intégrales curvilignes.
:::

:::definizione{#vettore-tangente titolo="Vecteur tangent et droite tangente"}
Soit $\gamma$ régulier et laissez $t_0 \in (a, b)$. Le vecteur $\gamma'(t_0)$ est appelé **vecteur tangent** à $\gamma$ à $\gamma(t_0)$ ; le **vecteur tangent unitaire** est
$$
T(t_0) = \frac{\gamma'(t_0)}{\lVert \gamma'(t_0) \rVert}.
$$
La courbe **droite tangente** à la courbe au point $\gamma(t_0)$ est la droite passant par $\gamma(t_0)$ avec la direction $\gamma'(t_0)$, avec équation paramétrique
$$
r(s) = \gamma(t_0) + s\, \gamma'(t_0), \qquad s \in \mathbb{R}.
$$
Le vecteur tangent de l’unité indique la direction et l’orientation du voyage ; il apparaît dans la relation entre les deux types d’intégrales curvilignes.

::grafico{xmin=-3 xmax=3.5 ymin=-1.5 ymax=2.2 uguale=1 curve="2*cos(t),sin(t),0,6.29;1.414-1.414*t,0.707+0.707*t,-1.2,1.6" vettori="1.414,0.707,0,1.414,γ′(t₀)" punti="1.414,0.707,pieno,γ(t₀)" titolo="Ellipse $\gamma(t) = (2\cos t, \sin t)$ avec le vecteur tangent et la tangente au point $\gamma(t_0)$, pour $t_0 = \dfrac{\pi}{4}$"}

:::

:::esempio{titolo="L’hélice circulaire"}
La courbe $\gamma(t) = (\cos t, \sin t, t)$, $t \in [0, 2\pi]$, est l’hélice circulaire : sa projection sur le plan $xy$ traverse le cercle de l’unité tandis que la hauteur augmente linéairement. Depuis
$$
\gamma'(t) = (-\sin t, \cos t, 1), \qquad \lVert \gamma'(t) \rVert = \sqrt{\sin^2 t + \cos^2 t + 1} = \sqrt{2},
$$
le vecteur tangent n’est *jamais* zéro, d’où la courbe est **régulière**. La norme constante du vecteur de vitesse fait de l’hélice un exemple récurrent dans les exercices sur les longueurs et les intégrales curvilignes.
:::

:::definizione{#curva-regolare-a-tratti titolo="Courbe régulière par morceaux"}
Une courbe continue $\gamma : [a, b] \to \mathbb{R}^n$ est **régulière** s’il existe une partition $a = t_0 < t_1 < \dots < t_k = b$ de telle sorte que la restriction de $\gamma$ à chaque intervalle $[t_{i-1}, t_i]$ soit régulière. Les chemins polygonaux, formés par des segments consécutifs, et les concaténations d’arcs de courbes régulières sont réguliers dans le sens des pièces. Les intégrales de longueur et de ligne d’une courbe régulière à la pièce sont calculées par **ajouter les contributions** des différentes pièces ; aux points de jonction, la courbe peut avoir un coin.
:::

:::esempio{titolo="Un point de rebroussement"}
La courbe $\gamma(t) = (t^2, t^3)$, $t \in [-1, 1]$, a $\gamma'(t) = (2t, 3t^2)$, qui s’annule pour $t = 0$. La courbe **n’est pas régulière** sur $[-1, 1]$, mais c’est **régulière**, avec la partition dans les deux intervalles $[-1, 0]$ et $[0, 1]$. La trace a une point de rebroussement à l’origine : la courbe atteint l’origine le long de la branche avec $y < 0$ se déplaçant à gauche, puisque $x'(t) = 2t < 0$ pour $t < 0$, et part le long de la branche avec $y > 0$ se déplaçant à droite, avec un renversement de la direction horizontale du mouvement.

::grafico{xmin=-0.8 xmax=1.8 ymin=-1.2 ymax=1.2 uguale=1 curve="t^2,t^3,-1,1" vettori="0.72,-0.61,0.38,-0.18;0.72,0.61,1.06,1.05" punti="0,0;1,-1,pieno,γ(−1);1,1,pieno,γ(1)" titolo="Sur la courbe $\gamma(t) = (t^2, t^3)$, le vecteur vitesse s’annule pour $t = 0$. La courbe présente un point de rebroussement à l’origine"}

:::

:::attenzione
La disparition de $\gamma'$ à un point ne signifie *pas* que la trace a un point singulier là. La courbe $\gamma(t) = (t^3, t^3)$, $t \in [-1, 1]$, a $\gamma'(0) = (0, 0)$, mais sa trace est le segment de la droite $y = x$ entre $(-1, -1)$ et $(1, 1)$, qui n’a pas de coins : le même segment est la trace de la courbe régulière $\delta(t) = (t, t)$. La régularité est une **propriété de la paramétrisation**, pas de la trace.
:::

## Courbes équivalentes et orientation

:::definizione{#curve-equivalenti titolo="Courbes équivalentes"}
Deux courbes régulières $\gamma : [a, b] \to \mathbb{R}^n$ et $\delta : [c, d] \to \mathbb{R}^n$ sont **équivalent** s’il existe une fonction $\varphi : [c, d] \to [a, b]$ de classe $C^1$, bijectif et avec $\varphi'(u) \neq 0$ pour chaque $u$, de sorte que
$$
\delta(u) = \gamma(\varphi(u)) \qquad \text{pour tout } u \in [c, d].
$$
La fonction $\varphi$ est appelée **changement de paramètre** et la courbe $\delta$ **reparamétrisation** de $\gamma$. Deux courbes équivalentes ont la même trace, traversées par des lois différentes. La notion sert à donner un sens aux intégrales curviligness : les quantités géométriques et physiques du chapitre, telles que la longueur et la masse, ne dépendent *pas* de la paramétrisation choisie, et cette indépendance doit être vérifiée.
:::

:::definizione{#orientazione titolo="Orientation et courbe parcourue en sens inverse"}
Puisque $\varphi'$ est continu et jamais zéro sur un intervalle, son signe est constant. Si $\varphi' > 0$, les deux courbes équivalentes traversent la trace dans la même direction et sont dites avoir la **même orientation** ; si $\varphi' < 0$, elles la traversent dans des directions opposées. La **courbe inversée** de $\gamma : [a, b] \to \mathbb{R}^n$ est
$$
-\gamma(t) = \gamma(a + b - t), \qquad t \in [a, b],
$$
qui traverse la même trace du point final au point initial. L’orientation est *sans objet* pour les intégrales de la première espèce et détermine le signe de celles de la seconde espèce.

::grafico{xmin=-1.8 xmax=1.8 ymin=-0.5 ymax=1.8 uguale=1 curve="cos(t),sin(t),0,3.1416" vettori="0.707,0.707,0,1.414,γ′;0.707,0.707,1.414,0,(−γ)′" punti="1,0,pieno,γ(a);-1,0,pieno,γ(b)" titolo="Une courbe parcourue dans les deux sens. Le support est le même, les vecteurs tangents sont de sens opposés"}

:::

## Longueur d’une courbe

:::definizione{#lunghezza-di-una-curva titolo="Longueur d’une courbe"}
Soit $\gamma : [a, b] \to \mathbb{R}^n$ une courbe. À chaque partition $a = t_0 < t_1 < \dots < t_k = b$ on associe le chemin polygonal avec les sommets $\gamma(t_0), \gamma(t_1), \dots, \gamma(t_k)$, dont la longueur est la somme des longueurs des segments. La courbe est dite **rectifié** si l’ensemble des longueurs de ces lignes polygonales est majoré. Dans ce cas, sa **longueur** $L(\gamma)$ est la borne supérieure de cet ensemble. La définition formalise l’idée d’approcher la courbe avec des chemins polygonaux toujours plus fins ; pour le calcul réel on utilise la formule de longueur.

::grafico{xmin=-0.5 xmax=4 ymin=-0.5 ymax=3.6 uguale=1 curve="3*cos(t),3*sin(t),0,1.5708" segmenti="3,0,2.598,1.5;2.598,1.5,1.5,2.598;1.5,2.598,0,3" punti="3,0,pieno,γ(t₀);2.598,1.5,pieno,γ(t₁);1.5,2.598,pieno,γ(t₂);0,3,pieno,γ(t₃)" titolo="Un arc de cercle et une ligne polygonale inscrite. La longueur de l’arc est la borne supérieure des longueurs de ces lignes polygonales"}

:::

:::teorema{#formula-della-lunghezza titolo="Formule de la longueur d’une courbe"}
Si $\gamma : [a, b] \to \mathbb{R}^n$ est régulier par pièce, alors $\gamma$ est **rectifié** et
$$
L(\gamma) = \int_a^b \lVert \gamma'(t) \rVert \, dt ,
$$
c’est-à-dire en composants,
$$
L(\gamma) = \int_a^b \sqrt{x'(t)^2 + y'(t)^2} \, dt
\qquad \text{ou} \qquad
L(\gamma) = \int_a^b \sqrt{x'(t)^2 + y'(t)^2 + z'(t)^2} \, dt .
$$
Pour une courbe cartésienne $\gamma(t) = (t, f(t))$, $t \in [a, b]$, la formule devient
$$
L(\gamma) = \int_a^b \sqrt{1 + f'(t)^2} \, dt .
$$
La preuve compare la longueur des chemins polygonaux inscrits à l’intégrale de la vitesse, et nous nous référons aux manuels standard pour elle. La formule dit que la longueur est l’**intégrale de l’ampleur de la vitesse**, en accord avec l’interprétation cinématique : la distance parcourue équivaut à l’intégrale de la vitesse.
:::

:::esempio{titolo="Circonférence du cercle"}
Pour le cercle de rayon $r$, $\gamma(t) = (r \cos t, r \sin t)$ avec $t \in [0, 2\pi]$, on a $\gamma'(t) = (-r \sin t, r \cos t)$, donc $\lVert \gamma'(t) \rVert = r$ et
$$
L(\gamma) = \int_0^{2\pi} r \, dt = 2\pi r ,
$$
en accord avec la géométrie élémentaire.
:::

::::teorema{#invarianza-della-lunghezza titolo="Invariance de la longueur par reparamétrage"}
Si $\gamma$ et $\delta$ sont des courbes régulières équivalentes, alors $L(\gamma) = L(\delta)$. La longueur est donc une **propriété géométrique** de la courbe, indépendamment de la paramétrisation et de la direction de déplacement, et il peut être calculé avec la paramétrisation la plus pratique.

:::dimostrazione
Soit $\delta(u) = \gamma(\varphi(u))$ avec $\varphi : [c, d] \to [a, b]$ changer de paramètre et $\varphi' > 0$. Par la **dérivation d’une fonction composée** $\delta'(u) = \gamma'(\varphi(u))\, \varphi'(u)$, donc $\lVert \delta'(u) \rVert = \lVert \gamma'(\varphi(u)) \rVert\, \varphi'(u)$. Avec la substitution $t = \varphi(u)$, $dt = \varphi'(u)\, du$, on obtient
$$
L(\delta) = \int_c^d \lVert \gamma'(\varphi(u)) \rVert\, \varphi'(u) \, du
= \int_a^b \lVert \gamma'(t) \rVert \, dt = L(\gamma).
$$
Dans le cas $\varphi' < 0$ on a $\lVert \delta'(u) \rVert = -\lVert \gamma'(\varphi(u)) \rVert\, \varphi'(u)$ et la même substitution échange les limites d’intégration, donc les deux signes moins annulent et le **la conclusion ne change pas**.
:::
::::

:::attenzione
La formule mesure la **distance parcourue** le long de la courbe paramétrée, et *non* la longueur de la trace. La courbe $\gamma(t) = (\cos t, \sin t)$ sur $[0, 4\pi]$ traverse le cercle de l’unité deux fois et la formule renvoie $4\pi$, deux fois la longueur de la trace. L’égalité entre les deux quantités est garantie pour **courbes simples**.
:::

## Abscisse curviligne

:::definizione{#ascissa-curvilinea titolo="Abscisse curviligne"}
Soit $\gamma : [a, b] \to \mathbb{R}^n$ régulier. La fonction **abscisse curviligne** est
$$
s(t) = \int_a^t \lVert \gamma'(\tau) \rVert \, d\tau , \qquad t \in [a, b],
$$
c’est-à-dire la longueur de l’arc traversé depuis le temps initial jusqu’au temps $t$. Par le théorème fondamental du calcul $s'(t) = \lVert \gamma'(t) \rVert > 0$, $s$ est donc strictement croissant et inversible de $[a, b]$ à $[0, L(\gamma)]$. La reparamétrisation $\tilde{\gamma}(s) = \gamma(t(s))$, où $t(s)$ est l’inverse, est appelée **paramétrisation de la longueur de l’arc** et a une vitesse de norme constante égale à $1$ : le paramètre coïncide avec la distance parcourue le long de la courbe. L’expression $ds = \lVert \gamma'(t) \rVert \, dt$ est l’**élément de longueur** et donne son nom au symbole $ds$ en intégrales curvilignes.
:::

:::esempio
Pour le cercle de rayon $r$, $\gamma(t) = (r\cos t, r\sin t)$, on a $\lVert \gamma'(t) \rVert = r$, donc $s(t) = rt$ et $t(s) = \dfrac{s}{r}$. La paramétrisation de la longueur de l’arc est
$$
\tilde{\gamma}(s) = \left( r\cos \frac{s}{r},\; r\sin \frac{s}{r} \right), \qquad s \in [0, 2\pi r],
$$
et en effet $\lVert \tilde{\gamma}'(s) \rVert = 1$ pour *chaque* $s$.
:::

## Intégrales curvilignes de première espèce

:::definizione{#integrale-prima-specie titolo="Intégrale curviligne de première espèce"}
Soit $\gamma : [a, b] \to \mathbb{R}^n$ une courbe régulière et $f$ une fonction scalaire continue sur la trace de $\gamma$. La **ligne intégrale du premier type** de $f$ le long de $\gamma$ est
$$
\int_\gamma f \, ds = \int_a^b f(\gamma(t))\, \lVert \gamma'(t) \rVert \, dt .
$$
Si $\gamma$ est régulier, l’intégrale est la somme des intégrales sur les pièces individuelles. Le calcul suit toujours le même schéma : on remplace les composants de la paramétrisation dans la fonction, calcule $\lVert \gamma'(t) \rVert$ et intègre dans $t$. Pour $f = 1$, l’intégrale renvoie la longueur de la courbe. Avec le même changement de variable utilisé pour la longueur on vérifie que l’intégrale **ne dépend pas de la paramétrisation** choisie parmi les équivalents.
:::

:::esempio
Nous calculons $\displaystyle\int_\gamma y \, ds$ sur le segment $\gamma(t) = (t, 2t)$, $t \in [0, 1]$, qui rejoint l’origine au point $(1, 2)$. Comme $\gamma'(t) = (1, 2)$ et $\lVert \gamma'(t) \rVert = \sqrt{5}$, on obtient
$$
\int_\gamma y \, ds = \int_0^1 2t \cdot \sqrt{5} \, dt = \sqrt{5}.
$$
:::

:::definizione{#massa-e-baricentro titolo="Masse et centre de masse d’un fil"}
Un fil de matériau est décrit par une courbe régulière $\gamma$ à la pièce avec une densité linéaire $\delta(P) \geq 0$, continue sur la trace. La **masse** du fil est
$$
m = \int_\gamma \delta \, ds ,
$$
et le **centre de masse** est le point $G = (\bar{x}, \bar{y})$ avec les coordonnées
$$
\bar{x} = \frac{1}{m} \int_\gamma x\, \delta \, ds , \qquad
\bar{y} = \frac{1}{m} \int_\gamma y\, \delta \, ds ,
$$
avec la troisième coordonnée analogue pour les courbes d’espace. Si le fil est homogène, c’est-à-dire que $\delta$ est constant, la densité s’annule et les coordonnées deviennent $\bar{x} = \dfrac{1}{L} \displaystyle\int_\gamma x \, ds$, avec $L$ la longueur de la courbe. Le centre de masse d’un fil n’appartient *pas* en général à la trace : pour un demi-cercle homogène il se trouve sur l’axe de symétrie, à l’intérieur de l’arc.

::grafico{xmin=-1.6 xmax=1.6 ymin=-0.4 ymax=1.4 uguale=1 curve="cos(t),sin(t),0,3.1416" punti="0,0.6366,pieno,G" titolo="Demi-cercle homogène. Le centre de masse $G$ se situe sur l’axe de symétrie, en dehors de l’arc"}

:::

:::osservazione
Les Symétries simplifient le calcul du centre de masse. Si la trace d’un fil homogène est symétrique par rapport à une droite, le centre de la masse **appartient à cette droite**, puisque dans l’intégrale les contributions symétriques de la coordonnée orthogonale à la droite s’annulent. Dans les exercices, il est pratique d’identifier les symétries avant de mettre en place les intégrales.
:::

## Intégrales curvilignes de seconde espèce

:::definizione{#campo-vettoriale titolo="Champ de vecteurs"}
Un **champ de vecteurs** sur $A \subseteq \mathbb{R}^2$ est une fonction $F : A \to \mathbb{R}^2$, $F(x, y) = \bigl( F_1(x, y),\, F_2(x, y) \bigr)$, qui assigne un vecteur à chaque point ; dans l’espace, le champ comporte trois composantes. Le champ est continu (ou de classe $C^1$) si ses composants le sont. L’exemple physique de référence est un champ de force : à chaque point de l’espace, une force agit en fonction du point, comme le champ gravitationnel.
:::

:::definizione{#integrale-seconda-specie titolo="Intégrale curviligne de seconde espèce et travail"}
Soit $\gamma : [a, b] \to \mathbb{R}^n$ une courbe régulière et $F$ un champ vectoriel continu sur la trace de $\gamma$. La **ligne intégrale du second type** de $F$ le long de $\gamma$ est
$$
\int_\gamma F \cdot d\gamma = \int_a^b F(\gamma(t)) \cdot \gamma'(t) \, dt ,
$$
où le point indique le produit scalaire ; dans le plan, l’intégrande est $F_1(\gamma(t))\, x'(t) + F_2(\gamma(t))\, y'(t)$. Pour une courbe régulière à la pièce, les contributions des morceaux sont ajoutées. Si $F$ est un champ de force, l’intégrale est le **travail** fait par le champ sur le point qui voyage le long de la courbe : à chaque instant *seulement* la composante de la force dans la direction du mouvement compte, et en effet l’intégrande est le produit scalaire de la force et de la vitesse.
:::

:::definizione{#forma-differenziale titolo="Notation à l’aide des formes différentielles"}
L’expression $\omega = F_1 \, dx + F_2 \, dy$ est appelée **forme différentielle** associée au champ $F = (F_1, F_2)$, et l’intégrale du second genre est également écrite
$$
\int_\gamma F_1 \, dx + F_2 \, dy = \int_a^b \bigl( F_1(\gamma(t))\, x'(t) + F_2(\gamma(t))\, y'(t) \bigr) \, dt ,
$$
avec le terme supplémentaire $F_3\, dz$ dans l’espace. La notation rappelle la règle de calcul, puisque $dx$ est remplacé par $x'(t)\, dt$ et $dy$ par $y'(t)\, dt$. C’est la notation utilisée dans **Théorème de Green** et dans l’étude de **formes exacts**, pour laquelle nous nous référons aux chapitres suivants.
:::

:::esempio
Nous calculons le travail du champ $F(x, y) = (y, x)$ le long du segment $\gamma(t) = (t, t)$, $t \in [0, 1]$. Comme $\gamma'(t) = (1, 1)$ et $F(\gamma(t)) = (t, t)$, on obtient
$$
\int_\gamma F \cdot d\gamma = \int_0^1 (t \cdot 1 + t \cdot 1) \, dt = \int_0^1 2t \, dt = 1 .
$$
:::

:::osservazione
Les deux types d’intégrales sont liés par le **vecteur tangent unitaire**. Comme $\gamma'(t) = \lVert \gamma'(t) \rVert \, T(t)$, on a
$$
\int_\gamma F \cdot d\gamma = \int_a^b \bigl( F(\gamma(t)) \cdot T(t) \bigr) \lVert \gamma'(t) \rVert \, dt = \int_\gamma (F \cdot T) \, ds ,
$$
d’où l’intégrale de la seconde espèce est l’intégrale de la première sorte de **composant tangentiel** du champ. La dépendance à la direction de voyage entre par $T$, qui change de signe avec l’orientation.

::grafico{xmin=-1 xmax=3 ymin=-0.4 ymax=3.4 uguale=1 curve="t,t^2,-0.6,1.8" vettori="1,1,0,2,F;1,1,2,3,γ′(1);1,1,1.2,1.4" segmenti="0,2,1.2,1.4" punti="1,1" titolo="Le champ $F(x, y) = (-y, x)$ au point $(1, 1)$ de la parabole $\gamma(t) = (t, t^2)$. Dans l’intégrale de seconde espèce, seule intervient la projection de $F$ sur la direction tangente, en gris"}

:::

## Orientation et signe des intégrales

:::osservazione{#orientazione-e-segno titolo="Effet d’un changement d’orientation"}
Les deux types de mesures intégrales répondent différemment à un changement d’orientation.

- L’intégrale de la première espèce est **invariant** sous reparamétrisations, même avec un changement de direction : l’intégrande contient la norme $\lVert \gamma'(t) \rVert$, qui n’est pas affectée par le signe de $\varphi'$, et le même changement de variable vu pour la longueur s’applique. En particulier $\displaystyle\int_{-\gamma} f \, ds = \int_\gamma f \, ds$ : la masse d’un fil ne dépend pas de la direction dans laquelle il est traversé.
- L’intégrale du second type **changement de signe** sur la courbe inversée : l’intégrande contient le vecteur $\gamma'(t)$, qui est inversé avec la direction de déplacement, donc $\displaystyle\int_{-\gamma} F \cdot d\gamma = -\int_\gamma F \cdot d\gamma$. Le travail effectué par le champ le long du chemin inversé est négatif du travail effectué le long du chemin avancé.

Pour cette raison, une partie intégrante du second type est attribuée sur une **courbe orientée** : l’énoncé de l’exercice spécifie la direction, par exemple en indiquant le point initial et le point final ou la direction dans le sens antihoraire sur une courbe fermée.
:::
