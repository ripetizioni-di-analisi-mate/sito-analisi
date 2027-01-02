---
titolo: "Potentiel électrique et énergie électrostatique"
sommario: "Caractère conservatif du champ électrostatique, énergie potentielle et potentiel électrique. Calcul du potentiel de charges ponctuelles et de distributions continues, déduction du champ et étude du mouvement des charges par conservation de l’énergie."
---

## Travail de la force électrique

Dans ce chapitre, les charges sources sont au repos dans un référentiel galiléen et le champ qu’elles créent est dit électrostatique.

:::richiamo{titolo="Intégrale curviligne d’un champ de vecteurs"}
Pour une courbe régulière $\gamma$ allant de $A$ à $B$ et un champ de vecteurs continu $\vec{F}$, l’intégrale curviligne $\displaystyle\int_\gamma \vec{F} \cdot d\vec{\ell}$ est la limite des sommes $\sum_i \vec{F}(P_i) \cdot \Delta\vec{\ell}_i$ sur les petits arcs qui composent la courbe. Si la courbe est fermée, on note l’intégrale $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{\ell}$ et on l’appelle **circulation**. Voir le chapitre d’Analyse II sur les courbes et les intégrales curvilignes.
:::

:::definizione{#lavoro-forza-elettrica titolo="Travail de la force électrique"}
Une charge d’essai $q_0$ se déplace le long d’une courbe $\gamma$ de $A$ à $B$ dans un champ électrostatique $\vec{E}$. Elle est soumise à la force $\vec{F} = q_0 \vec{E}$. Le **travail** de la force électrique est
$$
W_{A \to B} = \int_\gamma q_0\, \vec{E} \cdot d\vec{\ell} = q_0 \int_\gamma \vec{E} \cdot d\vec{\ell} .
$$
Dans ce sujet, l’oeuvre est indiquée par $W$, car la lettre $L$ est réservée à l’intronisation. Le travail est proportionnel à $q_0$, donc le rapport $\dfrac{W_{A \to B}}{q_0}$ dépend uniquement du champ et de la courbe. Dans un champ uniforme et le long d’un segment $\vec{s}$, la définition se réduit à $W = q_0\, \vec{E} \cdot \vec{s}$ ; par exemple, un proton qui déplace $2{,}0\,\mathrm{cm}$ dans la direction d’un champ uniforme de $5{,}0 \cdot 10^3\,\mathrm{N/C}$ reçoit l’oeuvre $1{,}60 \cdot 10^{-19} \cdot 5{,}0 \cdot 10^3 \cdot 0{,}020\,\mathrm{J} = 1{,}6 \cdot 10^{-17}\,\mathrm{J}$.
:::

::::teorema{#lavoro-campo-carica-puntiforme titolo="Travail dans le champ d’une charge ponctuelle"}
Soit $Q$ soit une charge ponctuelle au repos et que $q_0$ soit une charge d’essai allant d’un point $A$, à la distance $r_A$ de $Q$, à un point $B$, à la distance $r_B$, le long de toute courbe. Le travail effectué par la force électrique est
$$
W_{A \to B} = k Q q_0 \left( \frac{1}{r_A} - \frac{1}{r_B} \right) .
$$
Le travail dépend uniquement des distances initiales et finales, il est donc le même pour toutes les courbes reliant $A$ et $B$. Si les charges ont le même signe et que $q_0$ s’éloigne de $Q$, le travail est positif, car la force répulsive a son composant radial dans la même direction que le déplacement. Par exemple, avec $Q = 4{,}0\,\mathrm{nC}$, $q_0 = 1{,}0\,\mathrm{nC}$, $r_A = 2{,}0\,\mathrm{cm}$ et $r_B = 6{,}0\,\mathrm{cm}$, on obtient $W = 8{,}99 \cdot 10^9 \cdot 4{,}0 \cdot 10^{-18} \cdot (50 - 16{,}7)\,\mathrm{J} \approx 1{,}2 \cdot 10^{-6}\,\mathrm{J}$.

::grafico{assi=0 uguale=1 curve="(1.5+2*t-0.5*sin(pi*t))*cos(0.2618+0.8727*t+0.5*sin(pi*t)),(1.5+2*t-0.5*sin(pi*t))*sin(0.2618+0.8727*t+0.5*sin(pi*t)),0,1;3.5*cos(t),3.5*sin(t),0.2618,1.1345" linee="1.449,0.388 3.381,0.906" punti="0,0,pieno,+Q;1.449,0.388,pieno,A;1.479,3.172,pieno,B" etichette="0.35,2.3,γ₁;3.4,2.3,γ₂" xmin=-0.6 xmax=4.4 ymin=-0.5 ymax=4.4 legenda=0 titolo="Deux chemins de $A$ à $B$ dans le champ de $Q$. Sur $\gamma_2$, tout le travail provient du segment radial et le travail sur l’arc de cercle est nul. Sur $\gamma_1$, on obtient le même travail"}

:::dimostrazione
Le champ de $Q$ est $\vec{E} = \dfrac{kQ}{r^2}\,\hat{r}$, comme on le voit dans le sujet sur le champ électrique. Un déplacement infiniment simal $d\vec{\ell}$ le long de la courbe est décomposé en une partie le long de $\hat{r}$, de longueur signée $dr$, et une partie perpendiculaire à $\hat{r}$. Le champ est radial, donc la partie perpendiculaire ne donne aucune contribution et $\vec{E} \cdot d\vec{\ell} = \dfrac{kQ}{r^2}\,dr$. Par conséquent
$$
W_{A \to B} = q_0 \int_{r_A}^{r_B} \frac{kQ}{r^2}\,dr = k Q q_0 \left[ -\frac{1}{r} \right]_{r_A}^{r_B} = k Q q_0 \left( \frac{1}{r_A} - \frac{1}{r_B} \right) .
$$
Le résultat ne contient que $r_A$ et $r_B$, donc il ne dépend pas de la courbe.
:::
::::

## Caractère conservatif du champ électrostatique

::::teorema{#circuitazione-campo-elettrostatico titolo="Circulation du champ électrostatique"}
Le champ électrostatique $\vec{E}$ produit par tout système de charges au repos est **conservateur** : le travail effectué par la force électrique sur une charge d’essai entre deux points $A$ et $B$ est le même pour toutes les courbes qui les rejoignent. La circulation de $\vec{E}$ sur chaque courbe fermée $\gamma$ est nul,
$$
\oint_\gamma \vec{E} \cdot d\vec{\ell} = 0 .
$$
L’énergie potentielle électrique et le potentiel sont basés sur cette propriété. Une charge qui voyage le long d’une courbe fermée et retourne à son point de départ reçoit zéro travail total du champ électrostatique ; pour cette raison, un générateur est nécessaire pour faire un flux de courant dans un circuit fermé, comme le montre le sujet sur le courant électrique et les circuits à courant continu.

:::dimostrazione
Pour une charge ponctuelle on applique le théorème pour **travail dans le champ d’une charge ponctuelle**. Sur une courbe fermée, le point initial et le point final coïncident, donc $r_A = r_B$ et le travail est nul. Pour un système de charges $Q_1, \dots, Q_n$ le champ est la somme des champs $\vec{E}_i$ des charges individuelles, par le principe de la superposition, et la ligne intégrale est linéaire, donc
$$
\oint_\gamma \vec{E} \cdot d\vec{\ell} = \sum_{i=1}^{n} \oint_\gamma \vec{E}_i \cdot d\vec{\ell} = 0 .
$$
Pour une distribution continue, l’argument est le même, avec une intégrale sur la charge en lieu et place de la somme. Enfin, si $\gamma_1$ et $\gamma_2$ sont deux courbes de $A$ à $B$, la courbe fermée formée par $\gamma_1$ et par $\gamma_2$ traversé vers l’arrière a une circulation nulle ; de sorte que les intégrales de $\vec{E}$ le long de $\gamma_1$ et le long de $\gamma_2$ sont égales.
:::
::::

:::richiamo{titolo="Théorème de Stokes"}
Si $S$ est une surface orientée avec une limite $\partial S$ orientée de façon cohérente et $\vec{F}$ est un champ de classe $C^1$, alors $\displaystyle\oint_{\partial S} \vec{F} \cdot d\vec{\ell} = \iint_S (\nabla \times \vec{F}) \cdot \hat{n}\,dA$. Voir le chapitre d’Analyse II sur les surfaces, les flux et les théorèmes de Gauss et de Stokes.
:::

:::osservazione{#forma-locale-circuitazione titolo="Forme locale de la condition de circulation nulle"}
Par le théorème de Stokes, la circulation de $\vec{E}$ le long de la limite d’une surface est le flux de la boucle de $\vec{E}$ à travers la surface. La circulation est nulle le long de *chaque* courbe fermée, donc le flux de la boucle est nul à travers chaque surface, et donc
$$
\nabla \times \vec{E} = \vec{0}
$$
à chaque moment. La relation existe pour les champs produits par les charges au repos. En présence de champs magnétiques variables dans le temps, la circulation du champ électrique n’est pas nulle ; voir le sujet sur l’induction électromagnétique.
:::

## Énergie potentielle électrique

:::definizione{#energia-potenziale-elettrica titolo="Énergie potentielle électrique"}
Comme le champ électrostatique est prudent, une charge $q_0$ placée dans un champ électrostatique est assignée à une **énergie potentielle** $U$, une fonction de position, telle que pour chaque paire de points
$$
W_{A \to B} = U_A - U_B = -\Delta U .
$$
L’énergie potentielle est définie jusqu’à une constante additive, qui est fixée en choisissant le point où $U = 0$ ; pour les charges contenues dans une région délimitée on choisit généralement $U = 0$ à distance infinie. Il est mesuré en joules. Lorsque le champ fait un travail positif, l’énergie potentielle diminue, comme cela se produit pour le poids d’un corps qui descend (voir le sujet sur le travail et l’énergie).
:::

::::teorema{#energia-potenziale-due-cariche titolo="Énergie potentielle de deux charges ponctuelles"}
Deux charges ponctuelles $q_1$ et $q_2$ à distance $r$ ont l’énergie potentielle, choisie pour être nulle à distance infinie,
$$
U(r) = \frac{k\, q_1 q_2}{r} .
$$
Le signe de $U$ est le signe du produit $q_1 q_2$.

- Si les charges ont le même signe, $U > 0$ et $U$ diminuent à mesure que $r$ augmente ; un travail externe positif est nécessaire pour rapprocher les charges.
- Si les charges ont des signes opposés, $U < 0$ et $U$ augmentent vers $0$ à mesure que $r$ augmente ; le système est lié, et le travail externe $\dfrac{k\,|q_1 q_2|}{r}$ est nécessaire pour séparer les charges à distance infinie.

Par exemple, dans l’atome d’hydrogène, l’électron et le proton sont à peu près séparés par $5{,}3 \cdot 10^{-11}\,\mathrm{m}$, et l’énergie potentielle est $U = -\dfrac{8{,}99 \cdot 10^9 \cdot (1{,}60 \cdot 10^{-19})^2}{5{,}3 \cdot 10^{-11}}\,\mathrm{J} \approx -4{,}3 \cdot 10^{-18}\,\mathrm{J}$.

::grafico{f="1/x;-1/x" xmin=0 xmax=5 ymin=-3 ymax=3 nomi="r,U" legenda="q_1 q_2 > 0;q_1 q_2 < 0" titolo="Énergie potentielle de deux charges en fonction de la distance : positive et décroissante pour les charges du même signe, négative et croissante vers $0$ pour les charges du signe opposé"}

:::dimostrazione
Gardez $q_1$ fixe et considérer $q_2$ comme la charge d’essai. Par la formule pour le travail dans le champ d’une charge ponctuelle, lorsque $q_2$ va de la distance $r$ à la distance infinie, le champ de $q_1$ fait le travail $W_{r \to \infty} = k q_1 q_2 \left( \dfrac{1}{r} - 0 \right)$. Par la définition de l’énergie potentielle $W_{r \to \infty} = U(r) - U(\infty) = U(r)$, donc $U(r) = \dfrac{k q_1 q_2}{r}$.
:::
::::

## Potentiel électrique et différence de potentiel

:::definizione{#potenziale-elettrico titolo="Potentiel électrique"}
Le **potentiel électrique** en un point $P$ est l’énergie potentielle par charge unitaire d’une charge d’essai $q_0$ placée à $P$,
$$
V(P) = \frac{U(P)}{q_0} .
$$
Le potentiel dépend uniquement des charges de source et de la position de $P$, et il est mesuré en **VEHICULES**, $1\,\mathrm{V} = 1\,\mathrm{J/C}$. La différence de potentiel entre $B$ et $A$ est $\Delta V = V_B - V_A$, et le travail effectué par le champ sur une charge $q$ allant de $A$ à $B$ est
$$
W_{A \to B} = -q\, \Delta V = q\,(V_A - V_B) .
$$
Une charge positive laisse libre aller vers des potentiels plus faibles et une charge négative vers des potentiels plus élevés ; dans les deux cas, son énergie potentielle diminue. Par exemple, une charge de $3{,}0\,\mu\mathrm{C}$ qui va d’un point à $120\,\mathrm{V}$ à un point à $20\,\mathrm{V}$ reçoit du champ le travail $3{,}0 \cdot 10^{-6} \cdot 100\,\mathrm{J} = 3{,}0 \cdot 10^{-4}\,\mathrm{J}$.
:::

::::teorema{#differenza-di-potenziale-e-campo titolo="Différence de potentiel et champ électrique"}
Dans un champ électrostatique $\vec{E}$, pour chaque courbe $\gamma$ de $A$ à $B$, la relation suivante est maintenue :
$$
V_B - V_A = -\int_\gamma \vec{E} \cdot d\vec{\ell} .
$$
Le potentiel est donc obtenu à partir du champ avec une ligne intégrale, calculée le long de la courbe la plus pratique ; avec la référence à l’infini on a $V(P) = \displaystyle\int_P^{\infty} \vec{E} \cdot d\vec{\ell}$. La formule montre également que le champ peut être mesuré en volts par mètre, et en effet $1\,\mathrm{V/m} = 1\,\mathrm{J/(C \cdot m)} = 1\,\mathrm{N/C}$.

:::dimostrazione
Par la définition du travail effectué par la force électrique $W_{A \to B} = q_0 \displaystyle\int_\gamma \vec{E} \cdot d\vec{\ell}$, et par la définition du potentiel $W_{A \to B} = q_0\,(V_A - V_B)$. L’équation des deux expressions et la division par $q_0$ donnent la revendication. Le résultat ne dépend pas de $\gamma$, car la circulation du champ électrostatique est nulle.
:::
::::

::::teorema{#potenziale-campo-uniforme titolo="Différence de potentiel dans un champ uniforme"}
Dans un champ uniforme $\vec{E}$, pour deux points $A$ et $B$, la relation suivante est maintenue :
$$
V_B - V_A = -\vec{E} \cdot \overrightarrow{AB} = -E\, d ,
$$
où $d$ est la projection du déplacement de $A$ à $B$ vers la direction de $\vec{E}$, positive si elle est dans la même direction que le champ. Le potentiel diminue linéairement le long des lignes de champ et reste constant dans les directions perpendiculaires au champ. Par exemple, entre deux plaques parallèles planes, une distance $d = 5{,}0\,\mathrm{mm}$ séparée avec une différence de potentiel de $200\,\mathrm{V}$ le champ, uniforme si les effets de bord sont négligeables, est $E = \dfrac{\Delta V}{d} = 4{,}0 \cdot 10^4\,\mathrm{V/m}$.

::grafico{assi=0 uguale=1 linee="0,0 0,4.5;6,0 6,4.5" vettori="0.4,0.4,1.6,0.4;0.4,2.2,1.6,2.2,E;0.4,4,1.6,4;4.3,0.4,5.5,0.4;4.3,4,5.5,4" segmenti="1.5,1.2,4.5,3.4;1.5,1.2,4.5,1.2;4.5,1.2,4.5,3.4" punti="1.5,1.2,pieno,A;4.5,3.4,pieno,B" etichette="3,0.85,d;-0.35,2.25,+;6.3,2.25,−" xmin=-0.6 xmax=6.6 ymin=-0.3 ymax=4.8 titolo="Dans le champ uniforme entre deux plaques seulement la projection $d$ du déplacement $\overrightarrow{AB}$ sur la direction du champ est importante, et $V_B - V_A = -E d$"}

:::dimostrazione
Choisir comme courbe le segment de $A$ à $B$. Le champ est constant, donc il sort de l’intégrale et
$$
\int_{AB} \vec{E} \cdot d\vec{\ell} = \vec{E} \cdot \int_{AB} d\vec{\ell} = \vec{E} \cdot \overrightarrow{AB} = E\, d ,
$$
parce que le produit scalaire est la norme de $\vec{E}$ fois la projection de $\overrightarrow{AB}$ sur la direction du champ. La réclamation découle du théorème sur la différence de potentiel et le champ.
:::
::::

:::definizione{#elettronvolt titolo="Électronvolt"}
Le **électronique** est le travail que le champ effectue sur une charge $e$ lorsqu’il traverse une différence de potentiel de $1\,\mathrm{V}$ vers des potentiels plus faibles,
$$
1\,\mathrm{eV} = 1{,}60 \cdot 10^{-19}\,\mathrm{C} \cdot 1\,\mathrm{V} = 1{,}60 \cdot 10^{-19}\,\mathrm{J} .
$$
La volt électronique est une unité d’énergie, tandis que la volt est l’unité de potentiel. Il est utilisé pour les énergies des électrons, des ions et des noyaux, qui en joules sont de très petits nombres : un électrons accéléré du repos par une différence de potentiel de $2{,}0\,\mathrm{kV}$ acquiert l’énergie cinétique $2{,}0\,\mathrm{keV} = 3{,}2 \cdot 10^{-16}\,\mathrm{J}$, et l’énergie potentielle de l’atome d’hydrogène est d’environ $-27\,\mathrm{eV}$.
:::

## Potentiel créé par des charges ponctuelles

::::teorema{#potenziale-carica-puntiforme titolo="Potentiel d’une charge ponctuelle"}
Le potentiel d’une charge ponctuelle $Q$ à la distance $r$, avec $V = 0$ à distance infinie, est
$$
V(r) = \frac{kQ}{r} .
$$
Le potentiel a le signe d’$Q$ et sa valeur absolue diminue avec $\dfrac{1}{r}$, plus lentement que la norme du champ, qui diminue avec $\dfrac{1}{r^2}$. Par exemple, à $30\,\mathrm{cm}$ à partir d’une charge de $2{,}0\,\mathrm{nC}$, le potentiel est $V = \dfrac{8{,}99 \cdot 10^9 \cdot 2{,}0 \cdot 10^{-9}}{0{,}30}\,\mathrm{V} \approx 60\,\mathrm{V}$.

:::dimostrazione
Selon la formule pour l’énergie potentielle de deux charges ponctuelles, une charge d’essai $q_0$ à distance $r$ de $Q$ possède une énergie potentielle $U = \dfrac{kQq_0}{r}$. Par la définition de potentiel on divise par $q_0$ et obtient $V = \dfrac{kQ}{r}$.
:::
::::

::::teorema{#sovrapposizione-potenziale titolo="Potentiel créé par un système de charges"}
Le potentiel produit à un point $P$ par les charges ponctuelles $Q_1, \dots, Q_n$, à des distances $r_1, \dots, r_n$ de $P$, est la somme des potentiels des charges individuelles,
$$
V(P) = \sum_{i=1}^{n} \frac{k Q_i}{r_i} .
$$
La somme est une somme de scalaires, donc elle ne nécessite pas de décomposant des vecteurs en composantes, et pour cette raison le potentiel est plus facile à calculer que le champ. Au milieu entre deux charges $+q$ et $-q$, le potentiel est nul, car les deux termes sont opposés, tandis que le champ est non nul, parce que les deux champs ont la même direction. Le potentiel à un moment mesure le travail externe par charge unitaire nécessaire pour y apporter une charge lentement de l’infini, le champ mesure la force par charge unitaire à ce moment.

:::dimostrazione
Par le principe de la superposition, le champ est $\vec{E} = \sum_i \vec{E}_i$. Par la relation entre différence de potentiel et champ, avec la référence à l’infini,
$$
V(P) = \int_P^{\infty} \vec{E} \cdot d\vec{\ell} = \sum_{i=1}^{n} \int_P^{\infty} \vec{E}_i \cdot d\vec{\ell} = \sum_{i=1}^{n} \frac{k Q_i}{r_i} ,
$$
où la dernière étape utilise le potentiel d’une charge ponctuelle pour chaque terme.
:::
::::

::::teorema{#potenziale-dipolo titolo="Potentiel d’un dipôle à grande distance"}
Un dipôle est formé par les charges $+q$ et $-q$ à distance $d$, avec le moment dipôle $\vec{p}$ de norme $p = qd$, dirigé du négatif à la charge positive. A un point $P$ à distance $r$ du centre du dipôle, avec $r$ beaucoup plus grand que $d$, et de sorte que le segment du centre à $P$ rend l’angle $\theta$ avec $\vec{p}$, le potentiel est
$$
V \approx \frac{k\, p \cos\theta}{r^2} .
$$
Le potentiel est zéro sur le plan perpendiculaire au dipôle à travers son centre, où $\theta = 90^\circ$, et il diminue comme $\dfrac{1}{r^2}$, plus vite que celui d’une charge ponctuelle, car à grande distance les contributions des deux charges presque annuler.

::grafico{assi=0 uguale=1 linee="-1.13,-0.59 -1.23,-0.57 -1.32,-0.53 -1.40,-0.48 -1.47,-0.41 -1.53,-0.34 -1.57,-0.26 -1.61,-0.17 -1.63,-0.06 -1.63,0.06 -1.61,0.17 -1.57,0.27 -1.52,0.35 -1.46,0.42 -1.39,0.48 -1.32,0.53 -1.22,0.57 -1.12,0.59 -0.99,0.59 -0.88,0.57 -0.79,0.54 -0.71,0.49 -0.64,0.43 -0.58,0.36 -0.53,0.27 -0.49,0.18 -0.47,0.07 -0.47,-0.04 -0.49,-0.16 -0.52,-0.25 -0.57,-0.34 -0.62,-0.41 -0.69,-0.47 -0.77,-0.53 -0.86,-0.57 -0.96,-0.59 -1.09,-0.60 -1.13,-0.59;-1.24,-0.96 -1.40,-0.93 -1.55,-0.87 -1.67,-0.80 -1.78,-0.71 -1.88,-0.60 -1.96,-0.48 -2.02,-0.34 -2.06,-0.19 -2.08,-0.01 -2.07,0.17 -2.03,0.33 -1.96,0.47 -1.89,0.59 -1.79,0.70 -1.68,0.79 -1.56,0.87 -1.42,0.92 -1.25,0.96 -1.06,0.96 -0.90,0.93 -0.76,0.87 -0.64,0.79 -0.53,0.69 -0.44,0.58 -0.37,0.45 -0.32,0.31 -0.29,0.14 -0.28,-0.05 -0.30,-0.23 -0.34,-0.38 -0.41,-0.52 -0.49,-0.64 -0.58,-0.74 -0.69,-0.83 -0.83,-0.90 -0.98,-0.95 -1.16,-0.96 -1.24,-0.96;-1.47,-1.47 -1.72,-1.43 -1.94,-1.35 -2.13,-1.24 -2.30,-1.10 -2.44,-0.95 -2.56,-0.77 -2.66,-0.57 -2.73,-0.34 -2.77,-0.07 -2.75,0.22 -2.70,0.46 -2.61,0.68 -2.50,0.87 -2.37,1.03 -2.21,1.18 -2.03,1.30 -1.83,1.39 -1.59,1.46 -1.31,1.47 -1.06,1.43 -0.84,1.34 -0.66,1.23 -0.50,1.08 -0.38,0.91 -0.27,0.71 -0.20,0.48 -0.16,0.23 -0.15,-0.06 -0.17,-0.33 -0.23,-0.58 -0.31,-0.79 -0.42,-0.98 -0.56,-1.14 -0.73,-1.28 -0.92,-1.38 -1.15,-1.45 -1.43,-1.47 -1.47,-1.47;1.30,-1.47 1.58,-1.46 1.82,-1.40 2.03,-1.30 2.21,-1.18 2.36,-1.04 2.50,-0.87 2.61,-0.68 2.70,-0.47 2.75,-0.23 2.77,0.06 2.73,0.33 2.66,0.56 2.57,0.76 2.45,0.94 2.30,1.10 2.14,1.23 1.95,1.34 1.73,1.42 1.47,1.47 1.20,1.46 0.96,1.40 0.76,1.30 0.59,1.17 0.44,1.01 0.33,0.83 0.24,0.62 0.18,0.38 0.15,0.11 0.15,-0.18 0.19,-0.44 0.26,-0.67 0.36,-0.88 0.48,-1.06 0.63,-1.21 0.81,-1.33 1.02,-1.42 1.27,-1.47 1.30,-1.47;1.07,-0.96 1.26,-0.96 1.43,-0.92 1.57,-0.86 1.69,-0.78 1.80,-0.69 1.89,-0.58 1.97,-0.46 2.03,-0.32 2.07,-0.16 2.08,0.02 2.06,0.20 2.02,0.35 1.95,0.49 1.87,0.61 1.78,0.71 1.67,0.80 1.54,0.88 1.40,0.93 1.23,0.96 1.04,0.96 0.88,0.92 0.74,0.86 0.62,0.78 0.52,0.68 0.43,0.56 0.36,0.43 0.31,0.28 0.28,0.11 0.28,-0.08 0.30,-0.25 0.35,-0.40 0.42,-0.54 0.50,-0.66 0.60,-0.76 0.71,-0.84 0.85,-0.91 1.00,-0.95 1.07,-0.96;0.96,-0.59 1.09,-0.60 1.20,-0.58 1.30,-0.54 1.38,-0.49 1.45,-0.43 1.51,-0.37 1.56,-0.29 1.60,-0.20 1.63,-0.09 1.63,0.03 1.62,0.14 1.58,0.24 1.54,0.32 1.48,0.40 1.42,0.46 1.34,0.52 1.25,0.56 1.15,0.59 1.03,0.60 0.91,0.58 0.82,0.55 0.73,0.50 0.66,0.45 0.60,0.38 0.55,0.30 0.50,0.21 0.48,0.11 0.47,-0.01 0.48,-0.12 0.51,-0.22 0.55,-0.31 0.61,-0.39 0.67,-0.46 0.74,-0.51 0.83,-0.55 0.93,-0.59 0.96,-0.59" segmenti="0,-3,0,3" punti="1,0,pieno;-1,0,pieno" etichette="0.15,2.6,V = 0;0.85,0.18,+q;-1.2,0.18,−q" xmin=-4.5 xmax=4.5 ymin=-3 ymax=3 titolo="Droites équipotentielles d’un dipôle dans le plan contenant ce dipôle : courbes fermées autour de chaque charge, avec des potentiels opposés à des positions symétriques, et le plan de symétrie à un potentiel zéro"}

:::dimostrazione
Soient $r_+$ et $r_-$ soient les distances de $P$ par rapport aux charges $+q$ et $-q$. D’après la formule du potentiel créé par un système de charges,
$$
V = kq \left( \frac{1}{r_+} - \frac{1}{r_-} \right) = kq\, \frac{r_- - r_+}{r_+\, r_-} .
$$
Si $r$ est beaucoup plus grand que $d$, les segments de $P$ à deux charges sont presque parallèles ; la différence $r_- - r_+$ est approximativement la projection du segment de longueur $d$ sur la direction de $P$, c’est-à-dire $d\cos\theta$, et le produit $r_+ r_-$ est approximativement $r^2$. Substituer donne $V \approx \dfrac{kqd\cos\theta}{r^2} = \dfrac{kp\cos\theta}{r^2}$.
:::
::::

## Potentiel créé par des distributions continues de charge<span id="potentiel-de-distributions-continues"></span>

:::osservazione{#potenziale-distribuzione-continua titolo="Potentiel créé par une distribution continue"}
La distribution est divisée en éléments de charge $dq$, chaque assez petite pour être considérée comme ponctuelle ; l’élément à distance $r$ de $P$ donne la contribution $\dfrac{k\,dq}{r}$, et par la formule pour le potentiel d’un système de charges le potentiel total est la somme des contributions, qui dans la limite devient
$$
V(P) = k \int \frac{dq}{r} ,
$$
avec $dq = \lambda\, d\ell$ pour une distribution en droite, $dq = \sigma\, dA$ pour une distribution en surface et $dq = \rho\, d\tau$ pour une distribution en volume, où $d\tau$ est l’élément volume. L’intégrande est un scalaire, donc le calcul des composants nécessaires pour le champ est évité ; pour les multiples intégrales, voir le sujet sur les doubles et triples intégrales dans l’analyse mathématique 2. La formule suppose $V = 0$ à l’infini, et s’applique donc aux distributions contenues dans une région délimitée.
:::

::::teorema{#potenziale-anello titolo="Potentiel d’un anneau sur son axe"}
Un mince anneau de rayon $R$ porte la charge $Q$ uniformément répartie. En un point $P$ sur l’axe de l’anneau à la distance $x$ du centre, le potentiel est
$$
V(x) = \frac{kQ}{\sqrt{R^2 + x^2}} .
$$
Le potentiel est maximal au centre, où il est égal à $\dfrac{kQ}{R}$, et pour $x$ beaucoup plus grand que $R$, il tend vers $\dfrac{kQ}{|x|}$, le potentiel d’une charge ponctuelle. Par exemple, pour $R = 5{,}0\,\mathrm{cm}$ et $Q = 10\,\mathrm{nC}$, le potentiel au centre est $\dfrac{8{,}99 \cdot 10^9 \cdot 1{,}0 \cdot 10^{-8}}{0{,}050}\,\mathrm{V} \approx 1{,}8\,\mathrm{kV}$.

::grafico{assi=0 uguale=1 curve="0.35*cos(t),2*sin(t),0,6.29" linee="-1,0 5.6,0" segmenti="0,2,4,0;0,0,0,2" punti="0,2,pieno,dq;4,0,pieno,P;0,0,pieno" etichette="-0.45,1,R;2,-0.35,x;2.25,1.35,r" xmin=-1.2 xmax=5.8 ymin=-2.4 ymax=2.6 titolo="Chaque élément $dq$ de l’anneau est séparé de $P$ par la même distance $r = \sqrt{R^2 + x^2}$, de sorte que le potentiel de $P$ est $\dfrac{kQ}{r}$"}

:::dimostrazione
Par la formule pour le potentiel d’une distribution continue $V = k \displaystyle\int \frac{dq}{r}$. Chaque élément $dq$ de l’anneau est séparé de $P$ par la même distance $r = \sqrt{R^2 + x^2}$, par le théorème pythagore dans le triangle droit avec les jambes $R$ et $x$. Le dénominateur est constant et sort de l’intégrale, donc
$$
V = \frac{k}{\sqrt{R^2 + x^2}} \int dq = \frac{kQ}{\sqrt{R^2 + x^2}} .
$$
:::
::::

::::teorema{#potenziale-disco titolo="Potentiel d’un disque sur son axe"}
Un disque mince de rayon $R$ porte une charge répartie uniformément avec la densité de surface $\sigma$. En un point sur l’axe du disque à distance $x > 0$ du centre le potentiel est
$$
V(x) = \frac{\sigma}{2\varepsilon_0} \left( \sqrt{R^2 + x^2} - x \right) .
$$
Au centre du disque, le potentiel est égal à $\dfrac{\sigma R}{2\varepsilon_0}$. Pour $x$ beaucoup plus grand que $R$ on a $\sqrt{R^2 + x^2} - x = \dfrac{R^2}{\sqrt{R^2 + x^2} + x} \approx \dfrac{R^2}{2x}$, donc $V \approx \dfrac{\sigma \pi R^2}{4\pi\varepsilon_0\, x} = \dfrac{kQ}{x}$, avec $Q = \sigma \pi R^2$ la charge du disque, comme pour une charge ponctuelle.

:::dimostrazione
Le disque est divisé en anneaux concentriques de rayon $s$ et de largeur $ds$ ; l’anneau a une surface $2\pi s\, ds$ et charge $dq = 2\pi\sigma s\, ds$. Par la formule pour le potentiel d’un anneau sur son axe sa contribution est $\dfrac{k\, dq}{\sqrt{s^2 + x^2}}$, donc
$$
\begin{aligned}
V &= \int_0^R \frac{2\pi k \sigma\, s}{\sqrt{s^2 + x^2}}\, ds \\[6pt]
&= 2\pi k \sigma \left[ \sqrt{s^2 + x^2} \right]_0^R \\[6pt]
&= \frac{\sigma}{2\varepsilon_0} \left( \sqrt{R^2 + x^2} - x \right) ,
\end{aligned}
$$
où $2\pi k = \dfrac{2\pi}{4\pi\varepsilon_0} = \dfrac{1}{2\varepsilon_0}$ et $\sqrt{x^2} = x$ pour $x > 0$ ont été utilisés.
:::
::::

:::richiamo{titolo="Champ d’une distribution à symétrie sphérique"}
Pour une charge $Q$ distribuée avec symétrie sphérique dans une sphère de rayon $R$, le champ est radial et, à distance $r$ du centre, égale $E = \dfrac{kQ}{r^2}$ pour $r \geq R$. À l’intérieur, pour $r < R$, le champ est zéro si la charge est sur une mince coquille sphérique et égale $E = \dfrac{kQ\,r}{R^3}$ si la charge est répartie uniformément sur tout le volume (voir le sujet sur le flux électrique et la loi de Gauss).
:::

::::teorema{#potenziale-sfera titolo="Potentiel d’une sphère chargée"}
Une charge $Q$ est distribuée avec symétrie sphérique dans une sphère de rayon $R$. Dehors, pour $r \geq R$, le potentiel est celui d’une charge ponctuelle placée au centre, $V(r) = \dfrac{kQ}{r}$. À l’intérieur :

- pour une mince coque sphérique, le potentiel est constant, $V(r) = \dfrac{kQ}{R}$ ;
- pour une sphère chargée uniformément sur toute sa masse
$$
V(r) = \frac{kQ\,(3R^2 - r^2)}{2R^3} .
$$

Dans le second cas, le potentiel au centre est $\dfrac{3}{2}$ du potentiel à la surface. Dans les deux cas, $V$ est continu à $r = R$, alors que le champ de la coque est discontinu à la surface.

::grafico{f="x<1 ? (3-x^2)/2 : 1/x;x<1 ? x : 1/x^2" segmenti="1,0,1,1.5" etichette="1.05,1.62,R" xmin=0 xmax=4 ymin=0 ymax=1.8 nomi="r,V  E" legenda="V(r);E(r)" titolo="Potentiel et champ d’une sphère chargée uniformément, avec $R = 1$ et $\dfrac{kQ}{R} = 1$ et le champ en unités de $\dfrac{kQ}{R^2}$ : le potentiel a un maximum au centre, où le champ est zéro"}

:::dimostrazione
Le champ est radial, on s’intègre donc le long d’un rayon et, par la relation entre différence de potentiel et champ, $V(r) = \displaystyle\int_r^{\infty} E(s)\, ds$. Pour $r \geq R$, on a $V(r) = \displaystyle\int_r^{\infty} \frac{kQ}{s^2}\, ds = \frac{kQ}{r}$. Pour $r < R$, l’intégrale est divisée en $r = R$ :
$$
V(r) = V(R) + \int_r^R E(s)\, ds = \frac{kQ}{R} + \int_r^R E(s)\, ds .
$$
Pour la coque, le champ intérieur est zéro, donc $V(r) = \dfrac{kQ}{R}$. Pour la sphère uniformément chargée
$$
V(r) = \frac{kQ}{R} + \frac{kQ}{R^3} \cdot \frac{R^2 - r^2}{2} = \frac{kQ\,(3R^2 - r^2)}{2R^3} .
$$
:::
::::

::::teorema{#potenziale-filo-infinito titolo="Différence de potentiel dans le champ d’un fil infini"}
Un fil droit infini porte une charge répartie uniformément avec la densité linéaire $\lambda$. Pour deux points aux distances $r_A$ et $r_B$ du fil
$$
V_B - V_A = \frac{\lambda}{2\pi\varepsilon_0} \ln \frac{r_A}{r_B} .
$$
Le potentiel ne peut être mis à zéro à l’infini, car pour $r_B \to +\infty$, le logarithme diverge ; la charge du fil s’étend en effet à l’infini. On choisit ensuite $V = 0$ à une distance finie $r_0$, et obtient $V(r) = \dfrac{\lambda}{2\pi\varepsilon_0} \ln \dfrac{r_0}{r}$. Pour $\lambda = 10\,\mathrm{nC/m}$, la différence entre le potentiel à $1{,}0\,\mathrm{cm}$ et celui à $10\,\mathrm{cm}$ du fil est de $2k\lambda \ln 10 \approx 4{,}1 \cdot 10^2\,\mathrm{V}$.

:::dimostrazione
Par la loi de Gauss le champ du fil est radial et égal $E = \dfrac{\lambda}{2\pi\varepsilon_0\, r}$ (voir le sujet sur le flux électrique et la loi de Gauss). Intégration le long d’un rayon, par la relation entre différence de potentiel et champ
$$
V_B - V_A = -\int_{r_A}^{r_B} \frac{\lambda}{2\pi\varepsilon_0\, r}\, dr = -\frac{\lambda}{2\pi\varepsilon_0} \ln \frac{r_B}{r_A} = \frac{\lambda}{2\pi\varepsilon_0} \ln \frac{r_A}{r_B} .
$$
:::
::::

## Surfaces équipotentielles

:::definizione{#superfici-equipotenziali titolo="Surfaces équipotentielles"}
Une **surface équipotentielle** est l’ensemble de points où le potentiel a une valeur attribuée $V_0$, c’est-à-dire la surface avec l’équation $V(x, y, z) = V_0$. Pour une charge ponctuelle, les surfaces d’équipement sont des sphères concentriques avec la charge, pour un champ uniforme, elles sont des plans perpendiculaires au champ. Le travail effectué par le champ sur une charge se déplaçant entre deux points de la même surface d’équipement est nul, car $W = -q\,\Delta V$ et $\Delta V = 0$.

::grafico{assi=0 uguale=1 curve="cos(t),sin(t),0,6.29;1.5*cos(t),1.5*sin(t),0,6.29;3*cos(t),3*sin(t),0,6.29" vettori="0.3,0,3.7,0;0,0.3,0,3.7;-0.3,0,-3.7,0;0,-0.3,0,-3.7;0.21,0.21,2.62,2.62,E;-0.21,0.21,-2.62,2.62;-0.21,-0.21,-2.62,-2.62;0.21,-0.21,2.62,-2.62" punti="0,0,pieno,+Q" etichette="0.68,-1.02,V₁;0.62,-1.66,V₂;2.98,-1.1,V₃" xmin=-4 xmax=4 ymin=-4 ymax=4 legenda=0 titolo="Surfaces équipotentielles d’une charge positive avec des étapes de potentiel égales, $V_1 = 3V_3$ et $V_2 = 2V_3$ : les sphères s’écartent là où le champ est plus faible, et les lignes de champ les traversent perpendiculairement"}

:::

::::teorema{#campo-perpendicolare-equipotenziali titolo="Champ électrique et surfaces équipotentielles"}
À chaque point, le champ électrostatique est perpendiculaire à la surface équipotentielle par ce point et est dirigé vers des potentiels décroissants. Si deux surfaces d’équipement proches diffèrent par $\Delta V$ et sont séparées par une distance $\Delta s$, l’amplitude du champ entre eux est approximativement égale à
$$
E \approx \frac{|\Delta V|}{\Delta s} .
$$
Le champ est donc plus fort lorsque les surfaces d’équipement avec des étapes potentielles égales sont plus rapprochées. Les lignes de champ et les surfaces d’équipement sont regroupées : une fois qu’une famille est connue, l’autre est tirée perpendiculairement à elle.

:::dimostrazione
Par la relation entre la différence de potentiel et le champ, un déplacement infinisimal $d\vec{\ell}$ produit le changement $dV = -\vec{E} \cdot d\vec{\ell}$. Si $d\vec{\ell}$ est tangente à la surface équipotentielle, $dV = 0$ et donc $\vec{E} \cdot d\vec{\ell} = 0$ ; le champ est perpendiculaire à chaque direction tangente, c’est-à-dire à la surface. Si $d\vec{\ell}$ est dans la même direction que $\vec{E}$, $dV = -E\, d\ell < 0$, donc le potentiel diminue dans la direction du champ. Enfin, le long de la normale, les deux surfaces sont séparées par une distance $\Delta s$ et $|\Delta V| \approx E\, \Delta s$, d’où l’estimation de la norme suit.
:::
::::

## Champ électrique et opposé du gradient du potentiel

:::richiamo{titolo="Gradient"}
Le gradient d’une fonction différente $f(x, y, z)$ est le vecteur $\nabla f = \left( \dfrac{\partial f}{\partial x}, \dfrac{\partial f}{\partial y}, \dfrac{\partial f}{\partial z} \right)$, et la différence de $f$ est $df = \nabla f \cdot d\vec{r}$. Le gradient est perpendiculaire aux ensembles de niveaux de $f$ et indique des valeurs croissantes. Voir le sujet sur le calcul différentiel dans plusieurs variables dans l’analyse mathématique 2.
:::

::::teorema{#campo-gradiente-potenziale titolo="Champ électrique et opposé du gradient du potentiel"}
Si le potentiel $V$ est différentiable, le champ électrostatique est
$$
\vec{E} = -\nabla V , \qquad \text{c’est-à-dire} \qquad E_x = -\frac{\partial V}{\partial x} , \quad E_y = -\frac{\partial V}{\partial y} , \quad E_z = -\frac{\partial V}{\partial z} .
$$
Si $V$ dépend uniquement de la distance $r$ d’un centre, le champ est radial avec le composant $E_r = -\dfrac{dV}{dr}$. Le théorème permet d’abord de calculer le potentiel, qui est une somme de scalaires, puis le champ avec une différenciation. Par exemple, à partir du potentiel d’un anneau sur son axe on obtient
$$
E_x = -\frac{d}{dx}\, \frac{kQ}{\sqrt{R^2 + x^2}} = \frac{kQ\, x}{(R^2 + x^2)^{\frac{3}{2}}} ,
$$
qui est le champ de l’anneau dérivé par intégration dans le sujet sur le champ électrique.

:::dimostrazione
Par la relation entre différence de potentiel et champ, appliquée à un déplacement infinisimal $d\vec{r}$, le changement du potentiel est $dV = -\vec{E} \cdot d\vec{r}$. D’autre part, $V$ est différentiable, donc $dV = \nabla V \cdot d\vec{r}$. L’équateur donne $(\vec{E} + \nabla V) \cdot d\vec{r} = 0$ pour chaque $d\vec{r}$, et un vecteur dont le produit scalaire avec chaque vecteur est zéro est le vecteur nul ; donc $\vec{E} = -\nabla V$.
:::
::::

:::esempio{titolo="Champ déduit d’un potentiel donné"}
Dans une région dépourvue de charges, le potentiel est $V(x, y) = a\,(x^2 - y^2)$ avec $a = 40\,\mathrm{V/m^2}$. Par la formule pour le champ comme gradient du potentiel
$$
E_x = -\frac{\partial V}{\partial x} = -2ax , \qquad E_y = -\frac{\partial V}{\partial y} = 2ay .
$$
Au point avec les coordonnées $(1{,}0\,\mathrm{m};\ 0{,}50\,\mathrm{m})$ on a $\vec{E} = (-80\,\hat{\imath} + 40\,\hat{\jmath})\,\mathrm{V/m}$, avec la norme $\sqrt{80^2 + 40^2}\,\mathrm{V/m} \approx 89\,\mathrm{V/m}$. Les droites d’équipement $x^2 - y^2 = \text{constante}$ sont hyperboles, et le champ est perpendiculaire à eux à chaque point.
:::

## Énergie d’un système de charges

::::teorema{#energia-sistema-cariche titolo="Énergie électrostatique d’un système de charges"}
L’énergie potentielle électrostatique d’un système de charges ponctuelles $q_1, \dots, q_n$, avec $r_{ij}$ la distance entre $q_i$ et $q_j$, est la somme des contributions de toutes les paires, comptées une fois :
$$
U = \sum_{i < j} \frac{k\, q_i q_j}{r_{ij}} .
$$
Le nombre $U$ est le travail externe nécessaire pour assembler le système en apportant les charges un à la fois de l’infini, avec une vitesse négligeable ; $-U$ est le travail externe nécessaire pour les séparer à nouveau à des distances infinies. Par exemple, pour les charges $+q$, $+q$, $-q$ aux sommets d’un triangle équilatéral de côté $a$, il y a trois paires et $U = \dfrac{kq^2}{a}(1 - 1 - 1) = -\dfrac{kq^2}{a}$ ; avec $q = 1{,}0\,\mu\mathrm{C}$ et $a = 3{,}0\,\mathrm{cm}$ on obtient $U \approx -0{,}30\,\mathrm{J}$.

::grafico{assi=0 uguale=1 linee="0,0 4,0 2,3.464 0,0" punti="0,0,pieno,q₁;4,0,pieno,q₂;2,3.464,pieno,q₃" etichette="1.9,-0.4,r₁₂;0.55,1.85,r₁₃;3.05,1.85,r₂₃" xmin=-0.8 xmax=4.8 ymin=-0.8 ymax=4 titolo="Trois charges et les trois distances $r_{12}$, $r_{13}$, $r_{23}$ : l’énergie du système a un terme pour chaque paire"}

:::dimostrazione
Apportez $q_1$ de l’infini à sa position : il n’y a pas d’autres charges, donc il n’y a pas de champ et le travail externe est nul. Ensuite, apportez $q_2$ : la charge se déplace dans le champ de $q_1$, et le travail externe, en face du travail effectué par le champ parce que l’énergie cinétique reste nulle, est $q_2 V_1 = \dfrac{k q_1 q_2}{r_{12}}$, où $V_1$ est le potentiel de $q_1$ à la position finale de $q_2$. La charge $q_3$ se déplace dans le champ de $q_1$ et de $q_2$. D’après la formule du potentiel créé par un système de charges, le travail extérieur vaut $q_3 \left( \dfrac{k q_1}{r_{13}} + \dfrac{k q_2}{r_{23}} \right)$. En continuant, la charge $q_j$ contribue un terme pour chaque charge $q_i$ avec $i < j$ déjà présent, et la somme de toutes les œuvres est la revendication.
:::
::::

:::osservazione{#energia-come-somma-potenziali titolo="Énergie et somme des produits des charges par les potentiels"}
Si $V_i$ est le potentiel à la position de $q_i$ produit par toutes les charges *autres*, l’énergie du système peut être écrite
$$
U = \frac{1}{2} \sum_{i=1}^{n} q_i V_i .
$$
En effet, la somme $\sum_i q_i V_i$ contient chaque paire deux fois, une fois comme $q_i \dfrac{k q_j}{r_{ij}}$ et une fois comme $q_j \dfrac{k q_i}{r_{ij}}$, et le facteur $\dfrac{1}{2}$ ne compte qu’une seule fois. Pour une distribution continue, le système est assemblé en ajoutant peu à peu la charge. Pour une coque sphérique de rayon $R$ qui porte déjà la charge $q$, le potentiel à la surface est $\dfrac{kq}{R}$, et apporter la charge $dq$ de l’infini nécessite le travail $\dfrac{kq}{R}\,dq$ ; par conséquent, l’énergie d’une coque avec charge $Q$ est
$$
U = \int_0^Q \frac{kq}{R}\, dq = \frac{kQ^2}{2R} = \frac{1}{2} Q V .
$$
Pour l’énergie stockée dans les condensateurs et dans le champ électrique, voir le sujet sur les conducteurs, condensateurs et diélectriques.
:::

## Mouvement des charges et conservation de l’énergie

:::richiamo{titolo="Théorème de l’énergie cinétique"}
Le travail total des forces agissant sur une masse de points $m$ qui va de $A$ à $B$ équivaut au changement de son énergie cinétique, $W_{\text{tot}} = \dfrac{1}{2} m v_B^2 - \dfrac{1}{2} m v_A^2$ (voir le sujet sur le travail et l’énergie).
:::

::::teorema{#conservazione-energia-cariche titolo="Conservation de l’énergie pour une charge dans un champ électrostatique"}
Considérer une particule de masse $m$ et charger $q$ sous réserve de la force d’un champ électrostatique, avec un poids négligeable. Ensuite, la somme de l’énergie cinétique et de l’énergie potentielle électrique est conservée : pour deux points $A$ et $B$ de la trajectoire
$$
\frac{1}{2} m v_A^2 + q V_A = \frac{1}{2} m v_B^2 + q V_B .
$$
Une particule qui part du repos et traverse une différence de potentiel de valeur absolue $|\Delta V|$, dans la direction dans laquelle son énergie potentielle diminue, atteint la vitesse
$$
v = \sqrt{\frac{2\, |q|\, |\Delta V|}{m}} .
$$
Par exemple, un électron accéléré du repos jusqu’à $100\,\mathrm{V}$ atteint $v = \sqrt{\dfrac{2 \cdot 1{,}60 \cdot 10^{-19} \cdot 100}{9{,}11 \cdot 10^{-31}}}\,\mathrm{m/s} \approx 5{,}9 \cdot 10^6\,\mathrm{m/s}$. Le poids de l’électron, environ $9 \cdot 10^{-30}\,\mathrm{N}$, est négligeable par rapport aux forces électriques comme $eE \approx 1{,}6 \cdot 10^{-17}\,\mathrm{N}$ dans un champ de $100\,\mathrm{V/m}$.

:::dimostrazione
Par le théorème de l’énergie de travail, le travail effectué par la force électrique, qui est la seule force, égale le changement de l’énergie cinétique, $W_{A \to B} = \dfrac{1}{2} m v_B^2 - \dfrac{1}{2} m v_A^2$. Par la définition de $W_{A \to B} = q\,(V_A - V_B)$ potentiel. L’équation des deux expressions et la réorganisation donnent la revendication. Avec $v_A = 0$ on a $\dfrac{1}{2} m v_B^2 = q\,(V_A - V_B) = |q|\,|\Delta V|$, à partir de laquelle la formule pour la vitesse suit.
:::
::::

:::osservazione{#distanza-minima-avvicinamento titolo="Distance minimale d’approche"}
Une particule de charge $q$ et d’énergie cinétique $K_0$, très loin d’une charge fixe $Q$ du même signe, se déplace vers $Q$ le long de la droite qui les relie. La force est répulsive, donc la particule ralentit jusqu’à ce qu’elle s’arrête à la **distance d’approche la plus proche** $r_{\min}$ et se retourne. Par la conservation de l’énergie, avec $V = 0$ à l’infini,
$$
K_0 = \frac{k\, q Q}{r_{\min}} \quad\Longrightarrow\quad r_{\min} = \frac{k\, q Q}{K_0} .
$$
Pour une particule alpha, de charge $2e$, avec $K_0 = 5{,}0\,\mathrm{MeV}$, dirigée vers un noyau d’or de charge $79e$ considéré au repos parce qu’il est beaucoup plus massif, on obtient $r_{\min} = \dfrac{8{,}99 \cdot 10^9 \cdot 158 \cdot (1{,}60 \cdot 10^{-19})^2}{5{,}0 \cdot 10^6 \cdot 1{,}60 \cdot 10^{-19}}\,\mathrm{m} \approx 4{,}5 \cdot 10^{-14}\,\mathrm{m}$.

::grafico{f="2/x;1" punti="2,1,pieno" segmenti="2,0,2,1" etichette="2.4,0.2,r min;5.3,1.15,K₀" xmin=0 xmax=6 ymin=0 ymax=3 nomi="r,U" legenda="U(r) = \dfrac{kqQ}{r};K_0" titolo="La particule peut être seulement là où $U(r) \leq K_0$ : la droite avec l’ordonné $K_0$ répond à la courbe d’énergie potentielle au point de tournant $r_{\min}$"}

:::
