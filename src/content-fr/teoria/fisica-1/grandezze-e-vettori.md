---
titolo: "Grandeurs physiques, unités et vecteurs"
sommario: "Mesure des grandeurs dans le Système international d’unités, contrôle des formules par analyse dimensionnelle et choix des chiffres significatifs. Calcul vectoriel appliqué aux déplacements, aux forces, au travail et aux moments des forces."
---

## Grandeurs physiques et mesure

:::definizione{#grandezza-fisica titolo="Grandeur physique"}
Une **grandeur physique** est une propriété mesurable d’un corps ou d’un phénomène. On la compare à une grandeur de même nature choisie comme **unité de mesure**. La mesure est le nombre qui indique combien de fois l’unité est contenue dans la grandeur. La valeur de la grandeur s’écrit comme le produit de ce nombre par l’unité.
$$
\ell = 2{,}5\,\mathrm{m}
\quad\text{signifie}\quad
\ell = 2{,}5 \cdot (1\,\mathrm{m}) .
$$
Le nombre dépend de l’unité choisie. Une même longueur vaut $2{,}5$ en mètres et $250$ en centimètres. C’est pourquoi, en physique, un résultat numérique n’est complet *que* s’il est accompagné de son unité de mesure.
:::

:::definizione{#grandezze-fondamentali-e-derivate titolo="Grandeurs de base et grandeurs dérivées"}
Les **grandeurs de base**, ou grandeurs fondamentales, sont un petit nombre de grandeurs choisies comme indépendantes. Chacune possède sa propre unité, définie indépendamment des autres. Les **grandeurs dérivées** sont définies à partir des grandeurs de base par une relation mathématique qui permet aussi d’obtenir leur unité. La vitesse moyenne est le rapport d’un déplacement à une durée, $v = \dfrac{\Delta x}{\Delta t}$. Elle s’exprime donc en mètres par seconde, $\mathrm{m/s}$. L’aire d’un rectangle est le produit de deux longueurs et s’exprime en $\mathrm{m^2}$.
:::

## Le Système international

:::definizione{#sistema-internazionale titolo="Système international d’unités"}
Le **Système international** (SI) fixe sept quantités de base et les unités correspondantes.

| Quantité | Unité | Symbole |
|---|---|---|
| longueur | compteur | $\mathrm{m}$ |
| masse | kilogramme | $\mathrm{kg}$ |
| temps | deuxième | $\mathrm{s}$ |
| courant électrique | Ampère | $\mathrm{A}$ |
| température thermodynamique | kelvin | $\mathrm{K}$ |
| quantité de substance | Mole | $\mathrm{mol}$ |
| intensité lumineuse | candelas | $\mathrm{cd}$ |

Comme 2019, chaque unité de base est définie en fixant la valeur exacte d’une constante de nature : la seconde par la fréquence d’une transition de l’atome de césium-133, le compteur par la vitesse de la lumière sous vide, $c = 299\,792\,458\,\mathrm{m/s}$, le kilogramme par la constante Planck. En mécanique, le compteur, le kilogramme et le second sont suffisants ; le kelvin et la mole apparaissent en thermodynamique.

Certaines unités dérivées ont un nom propre : le nouveauton pour la force, $1\,\mathrm{N} = 1\,\mathrm{kg\cdot m/s^2}$, le joule pour le travail et l’énergie, $1\,\mathrm{J} = 1\,\mathrm{N\cdot m}$, le watt pour la puissance, $1\,\mathrm{W} = 1\,\mathrm{J/s}$, et le pascal pour la pression, $1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}$. Chacun d’eux peut toujours être réécrit en termes d’unités de base ; par exemple $1\,\mathrm{J} = 1\,\mathrm{kg\cdot m^2/s^2}$.
:::

:::definizione{#multipli-e-sottomultipli titolo="Multiples et sous-multiples"}
Pour exprimer de très grandes ou très petites valeurs, un **préfixe** est placé devant le symbole de l’unité ; le préfixe multiplie l’unité par une puissance de dix.

| Préfixe | Symbole | Facteur |
|---|---|---|
| Téra | $\mathrm{T}$ | $10^{12}$ |
| Giga | $\mathrm{G}$ | $10^{9}$ |
| méga | $\mathrm{M}$ | $10^{6}$ |
| kilo | $\mathrm{k}$ | $10^{3}$ |
| Cti | $\mathrm{c}$ | $10^{-2}$ |
| milli | $\mathrm{m}$ | $10^{-3}$ |
| micro | $\mu$ | $10^{-6}$ |
| nano | $\mathrm{n}$ | $10^{-9}$ |
| Pico | $\mathrm{p}$ | $10^{-12}$ |

Le préfixe forme une unité unique avec le symbole, de sorte qu’un exposant s’applique également au préfixe : $1\,\mathrm{cm^2} = (10^{-2}\,\mathrm{m})^2 = 10^{-4}\,\mathrm{m^2}$ et $1\,\mathrm{cm^3} = 10^{-6}\,\mathrm{m^3}$. Pour la masse, les préfixes sont appliqués au gramme, puisque le kilogramme contient déjà le préfixe kilo : $1\,\mathrm{mg} = 10^{-3}\,\mathrm{g} = 10^{-6}\,\mathrm{kg}$.
:::

:::osservazione{#conversione-di-unita titolo="Conversion d’unités"}
Pour changer d’unités, chaque unité est remplacée par sa valeur dans la nouvelle unité et l’expression est simplifiée comme produit de nombres. Pour une vitesse de $90\,\mathrm{km/h}$, puisque $1\,\mathrm{km} = 1000\,\mathrm{m}$ et $1\,\mathrm{h} = 3600\,\mathrm{s}$, on obtient
$$
90\,\frac{\mathrm{km}}{\mathrm{h}} = 90 \cdot \frac{1000\,\mathrm{m}}{3600\,\mathrm{s}} = 25\,\mathrm{m/s} .
$$
Le rapport $\dfrac{3600}{1000}$ est égal à $3{,}6$, donc on va de $\mathrm{km/h}$ à $\mathrm{m/s}$ en divisant par $3{,}6$, et dans la direction opposée en multipliant par $3{,}6$. Lorsqu’une unité apparaît élevée à une puissance, le facteur de conversion doit être élevé à la même puissance ; une densité de $1\,\mathrm{g/cm^3}$ est donc
$$
1\,\frac{\mathrm{g}}{\mathrm{cm^3}} = \frac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}} = 10^{3}\,\mathrm{kg/m^3} .
$$
:::

## Analyse dimensionnelle

:::definizione{#dimensioni titolo="Dimensions d’une grandeur"}
Le **dimensions** d’une quantité indique comment elle dépend des quantités de base, indépendamment des unités choisies. En mécanique, la longueur est indiquée par $[L]$, la masse par $[M]$ et le temps par $[T]$, et les dimensions d’une quantité $G$ sont écrites $[G] = [L^{a} M^{b} T^{c}]$, avec des exposants obtenus à partir de la définition de $G$. Par exemple
$$
[v] = \frac{[L]}{[T]} = [L\,T^{-1}],
\qquad
[a] = [L\,T^{-2}],
\qquad
[F] = [m]\,[a] = [M\,L\,T^{-2}] .
$$
Une quantité avec tous les exposants égal à zéro est appelée **sans dimension**, et on écrit $[1]$. Les nombres purs, tels que $2$ ou $\pi$, sont sans dimension, et les angles sont aussi dans les radians, car un angle dans les radians est le rapport entre la longueur d’un arc et le rayon.
:::

:::teorema{#omogeneita-dimensionale titolo="Principe d’homogénéité dimensionnelle"}
C’est le principe que toute relation physique correcte doit satisfaire :

- les deux côtés d’une égalité ont les mêmes dimensions ;
- Seuls les termes ayant les mêmes dimensions sont ajoutés ou soustraits ;
- l’argument de fonctions telles que $\sin$, $\cos$, $\exp$ et $\ln$ est sans dimension.

Le principe découle de la définition de la mesure, car une égalité entre les quantités reste vraie dans le cas d’un changement d’unités *seulement si* chaque terme se transforme par le même facteur. L’argument de $\exp$ doit être sans dimension car $e^{x} = 1 + x + \dfrac{x^2}{2} + \dots$ ajoute des puissances différentes de $x$. Le principe est utilisé pour vérifier une formule avant de l’utiliser. Une formule qui n’est pas homogène est certainement fausse, alors qu’une formule homogène peut encore contenir un mauvais coefficient numérique. Dans la fonction de position $x = x_0 + v_0 t + \dfrac{1}{2} a t^2$ chaque terme a dimension $[L]$, puisque $[v_0 t] = [L\,T^{-1}]\,[T] = [L]$ et $[a t^2] = [L\,T^{-2}]\,[T^2] = [L]$.
:::

:::esempio{titolo="Période du pendule par analyse dimensionnelle"}
Supposons que la période $T$ des petites oscillations d’un pendule dépend seulement de la longueur $\ell$ de la corde, de la masse $m$ et de la $g$, sous la forme $T = k\,\ell^{\alpha} m^{\beta} g^{\gamma}$ sans dimension $k$. Les dimensions des deux côtés sont
$$
[T] = [L]^{\alpha}\,[M]^{\beta}\,[L\,T^{-2}]^{\gamma} = [L^{\alpha + \gamma}\, M^{\beta}\, T^{-2\gamma}] ,
$$
et l’équation des exposants de $[L]$, $[M]$ et $[T]$ donne le système
$$
\begin{cases}
\alpha + \gamma = 0 \\[4pt]
\beta = 0 \\[4pt]
-2\gamma = 1
\end{cases}
$$
donc $\gamma = -\dfrac{1}{2}$, $\alpha = \dfrac{1}{2}$, $\beta = 0$ et
$$
T = k\,\sqrt{\frac{\ell}{g}} .
$$
La période **ne dépend pas de la masse**. L’analyse dimensionnelle ne fournit pas la constante $k$, qui est égale à $2\pi$, comme cela est dérivé dans le sujet sur les oscillations et le mouvement harmonique.
:::

## Notation scientifique et chiffres significatifs

:::definizione{#notazione-scientifica titolo="Notation scientifique"}
Un nombre est écrit en **notation scientifique** lorsqu’il a la forme $a \cdot 10^{n}$, avec $1 \leq |a| < 10$ et $n$ un entier. La masse de la Terre est d’environ $5{,}97 \cdot 10^{24}\,\mathrm{kg}$, le rayon de l’atome d’hydrogène dans le modèle Bohr environ $5{,}3 \cdot 10^{-11}\,\mathrm{m}$. Dans cette forme, les produits et les quotients sont calculés en séparant les coefficients des puissances de dix :
$$
(3{,}0 \cdot 10^{8}) \cdot (2{,}0 \cdot 10^{-3}) = 6{,}0 \cdot 10^{5},
\qquad
\frac{6{,}0 \cdot 10^{5}}{1{,}5 \cdot 10^{2}} = 4{,}0 \cdot 10^{3} .
$$
:::

:::definizione{#cifre-significative titolo="Chiffres significatifs"}
Chaque mesure a une incertitude, et le nombre de chiffres avec lesquels une valeur est écrite indique sa précision. Le **chiffres significatifs** d’un nombre est tous les chiffres commençant par le premier chiffre non nul de la gauche ; les zéros de tête indiquent seulement la position du séparateur décimal. $0{,}00470$ a donc trois chiffres significatifs, à savoir $4$, $7$ et le zéro final, et $2{,}50\,\mathrm{kg}$ indique une précision au centième d’un kilogramme, alors que $2{,}5\,\mathrm{kg}$ au dixième. La notation scientifique élimine l’ambiguïté des zéros de fuite dans les entiers : $1{,}20 \cdot 10^{3}\,\mathrm{m}$ a trois chiffres significatifs, $1{,}2 \cdot 10^{3}\,\mathrm{m}$ en a deux.
:::

:::osservazione{#cifre-nei-calcoli titolo="Chiffres significatifs dans les calculs"}
Un résultat calculé a au maximum la précision des données, et deux règles pratiques sont utilisées pour les arrondir.

- Dans les produits et les quotients, le résultat a autant de chiffres significatifs que le datum avec le moins.
- En somme et en différences, le résultat a autant de décimales que le datum avec le moins.

Si une voiture couvre $125\,\mathrm{m}$ en $4{,}8\,\mathrm{s}$, la vitesse moyenne est de $\dfrac{125\,\mathrm{m}}{4{,}8\,\mathrm{s}} = 26{,}04\ldots\,\mathrm{m/s}$, et puisque $4{,}8$ a deux chiffres significatifs, le résultat est écrit $26\,\mathrm{m/s}$. Dans les étapes intermédiaires, au moins un chiffre supplémentaire est conservé et seul le résultat final est arrondi, de sorte que les erreurs d’arrondi ne s’accumulent pas.
:::

:::definizione{#ordine-di-grandezza titolo="Ordre de grandeur"}
L’**ordre de grandeur** d’un nombre positif est la puissance de dix plus proche du nombre sur l’échelle logarithmique. Une fois que le nombre est écrit sous $a \cdot 10^{n}$ avec $1 \leq a < 10$, l’ordre de grandeur est $10^{n}$ si $a < \sqrt{10} \approx 3{,}16$ et $10^{n+1}$ si $a \geq \sqrt{10}$. Un jour dure $24 \cdot 3600\,\mathrm{s} = 8{,}64 \cdot 10^{4}\,\mathrm{s}$, et depuis $8{,}64 > 3{,}16$, l’ordre de grandeur est $10^{5}\,\mathrm{s}$. Les estimations de l’ordre de grandeur servent à vérifier les résultats, car une valeur qui diffère de l’estimation par plusieurs ordres de grandeur signale une erreur dans le calcul ou dans les unités.
:::

## Grandeurs scalaires et vectorielles

:::definizione{#scalari-e-vettori titolo="Grandeurs scalaires et vectorielles"}
Une quantité **scalaire** est spécifiée par un nombre avec son unité, comme la masse, le temps, la température et l’énergie. Une quantité **vecteur** nécessite également une direction et un sens le long, et elle est représentée par un vecteur, c’est-à-dire par une flèche dont la longueur, à une échelle fixe, est la grandeur de la quantité. Les déplacements, la vitesse, l’accélération et la force sont des quantités vectorielles. On écrit $\vec{F}$ pour le vecteur et $F$ ou $|\vec{F}|$ pour sa **norme**, qui est un nombre non négatif avec l’unité de la quantité. Pour certaines quantités, le point d’application est également important : une force appliquée à un corps étendu a des effets de rotation différents selon le point, et ces effets sont décrits par le moment de la force. Pour la théorie géométrique des vecteurs, nous nous référons au sujet des vecteurs dans le plan et dans l’espace en Algèbre linéaire.
:::

:::definizione{#somma-di-vettori titolo="Somme de vecteurs"}
La **somme** $\vec{A} + \vec{B}$ est construit avec la règle de pointe à queue : $\vec{B}$ est tiré avec sa queue à l’extrémité de $\vec{A}$, et la somme va de la queue de $\vec{A}$ à l’extrémité de $\vec{B}$. Si les deux vecteurs sont appliqués au même point, la somme est la diagonale du parallélogramme qui les a comme côtés. En physique, la somme a une signification directe : deux déplacements successifs sont équivalents à leur déplacement total, et plusieurs forces appliquées à la même particule point sont équivalentes à leur **résultante**, qui est leur somme vectorielle. La norme de la somme satisfait $|\vec{A} + \vec{B}| \leq A + B$, avec l’égalité *uniquement* pour les vecteurs parallèles et pointent dans la même direction ; deux forces perpendiculaires de $3\,\mathrm{N}$ et $4\,\mathrm{N}$ ont un résultat de norme $5\,\mathrm{N}$.

::grafico{vettori="0,0,4,1,A;4,1,5,4,B;0,0,5,4,A + B;0,0,1,3,B" segmenti="1,3,5,4" xmin=-0.6 xmax=5.8 ymin=-0.6 ymax=4.6 uguale=1 titolo="Le déplacement $\vec{A}$ suivi de $\vec{B}$ est équivalent à $\vec{A} + \vec{B}$, qui est aussi la diagonale du parallélogramme avec les côtés $\vec{A}$ et $\vec{B}$"}

:::

:::definizione{#differenza-di-vettori titolo="Multiplication par un scalaire et soustraction"}
Le produit d’un nombre $k$ et d’un vecteur $\vec{A}$ est le vecteur $k\vec{A}$ avec norme $|k|\,A$, parallèle à $\vec{A}$, pointant dans la même direction si $k > 0$ et dans la direction opposée si $k < 0$. Lorsque $k$ est une quantité physique, le produit change également l’unité ; la quantité de mouvement $m\vec{v}$ est parallèle à la vitesse et pointe dans la même direction que la vitesse et est mesurée en $\mathrm{kg\cdot m/s}$. La **différence** est $\vec{A} - \vec{B} = \vec{A} + (-\vec{B})$, et avec les deux vecteurs appliqués au même point, $\vec{A} - \vec{B}$ va de la pointe de $\vec{B}$ à la pointe de $\vec{A}$. Pour cette raison, le déplacement entre les positions $\vec{r}_1$ et $\vec{r}_2$ est $\Delta\vec{r} = \vec{r}_2 - \vec{r}_1$. De la même façon, la variation de la vitesse $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$ est non nulle chaque fois que la vitesse change de direction, même si sa norme reste la même.

::grafico{vettori="0,0,1,3,r₁;0,0,4,1,r₂;1,3,4,1,Δr" punti="1,3,pieno;4,1,pieno" xmin=-0.6 xmax=4.8 ymin=-0.6 ymax=3.6 uguale=1 titolo="Le déplacement $\Delta\vec{r} = \vec{r}_2 - \vec{r}_1$ va de la position initiale à la position finale"}

:::

## Composantes cartésiennes et polaires

:::definizione{#componenti-cartesiane titolo="Composantes cartésiennes"}
Fixer un référentiel orthogonal cartésien $Oxyz$ et indiquer par $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$ les **vecteurs unitaires** des axes, c’est-à-dire les vecteurs sans dimension de norme $1$ orientés comme les axes. Chaque vecteur peut être écrit exactement d’une manière comme
$$
\vec{A} = A_x\,\hat{\imath} + A_y\,\hat{\jmath} + A_z\,\hat{k} ,
$$
et les nombres $A_x$, $A_y$, $A_z$, qui ont l’unité de $\vec{A}$, sont ses **Composantes cartésiennes** ; on écrit aussi $\vec{A} = (A_x, A_y, A_z)$. Le composant $A_x$ est la projection de $\vec{A}$ sur l’axe $x$, avec signe positif si les points de projection sont dans la même direction que l’axe et le signe négatif s’il est dans la direction opposée. Par le théorème de Pythagore, la norme est
$$
A = \sqrt{A_x^2 + A_y^2 + A_z^2} .
$$
Le vecteur unitaire d’un vecteur non nul est $\hat{u}_A = \dfrac{\vec{A}}{A}$, qui a une norme $1$ et est parallèle à $\vec{A}$ et pointe dans la même direction et permet d’écrire $\vec{A} = A\,\hat{u}_A$, séparant la norme de la direction.
:::

:::teorema{#componenti-polari titolo="Composantes cartésiennes et coordonnées polaires"}
Soit $\vec{A}$ soit un vecteur dans le plan $xy$ avec une norme $A$, et que $\theta$ soit l’angle qu’il forme avec l’axe $x$ positif, mesuré dans le sens antihoraire. Alors
$$
A_x = A\cos\theta,
\qquad
A_y = A\sin\theta ,
$$
et inversement
$$
A = \sqrt{A_x^2 + A_y^2},
\qquad
\tan\theta = \frac{A_y}{A_x} \quad (A_x \neq 0) .
$$
Les deux premières formules découlent de la définition de sinus et de cosinus sur le cercle unitaire, puisque l’extrémité de $\vec{A}$ appliquée à l’origine se trouve sur le cercle de rayon $A$ ; elles tiennent donc pour chaque $\theta$, y compris les X non-aiguës. La paire $(A, \theta)$ est la description **polaire** du vecteur, pratique lorsque les données sont une norme et un angle ; les composantes cartésiens sont pratiques pour l’ajouter. Pour $A = 5$ et $\cos\theta = \dfrac{4}{5}$, $\sin\theta = \dfrac{3}{5}$ on obtient $\vec{A} = (4, 3)$.

::grafico{vettori="0,0,4,3,A" segmenti="4,0,4,3;0,3,4,3" etichette="0.9,0.25,θ;1.5,-0.5,A cos θ;4.1,1.5,A sin θ" xmin=-0.6 xmax=5.4 ymin=-0.8 ymax=3.6 uguale=1 titolo="$\vec{A}$ a une norme $5$ et forme avec l’axe $x$ l’angle $\theta$ avec $\cos\theta = \dfrac{4}{5}$, donc $A_x = 4$ et $A_y = 3$"}

:::

:::attenzione
La fonction $\arctan$ retourne des angles entre $-90^\circ$ et $90^\circ$, donc elle ne donne l’angle de $\vec{A}$ *que* lorsque $A_x > 0$. Pour $\vec{A} = (-3, 4)$, on obtient $\arctan\left(-\dfrac{4}{3}\right) \approx -53{,}1^\circ$, qui est l’angle du vecteur $(3, -4)$ opposé. Puisque $\vec{A}$ se trouve dans le deuxième quadrant, son angle est obtenu en ajoutant $180^\circ$, c’est-à-dire $\theta \approx 126{,}9^\circ$.

::grafico{vettori="0,0,-3,4,A;0,0,3,-4,−A" segmenti="-3,0,-3,4" xmin=-4 xmax=4 ymin=-4.6 ymax=4.6 uguale=1 titolo="$\vec{A} = (-3, 4)$ forme avec l’axe $x$ l’angle $126{,}9^\circ$ ; l’angle $-53{,}1^\circ$ donné par l’arctangente est celui de $-\vec{A}$"}

:::

:::teorema{#operazioni-in-componenti titolo="Calcul à l’aide des composantes"}
Soit $\vec{A} = (A_x, A_y, A_z)$, $\vec{B} = (B_x, B_y, B_z)$ et soit $k$ un vrai nombre. Alors
$$
\vec{A} + \vec{B} = (A_x + B_x,\ A_y + B_y,\ A_z + B_z),
\qquad
k\vec{A} = (kA_x,\ kA_y,\ kA_z) .
$$
Les formules suivent en écrivant les vecteurs en termes de vecteurs unitaires et en recueillant $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$. Deux vecteurs sont égaux si et seulement s’ils ont les mêmes composantes, de sorte qu’une égalité entre les vecteurs dans le plan est équivalente à deux égalités entre nombres, un par axe. Le calcul du résultat de plusieurs forces est basé sur ceci : chaque force est résolue en composantes, les composantes $x$ et les composantes $y$ sont ajoutées séparément, et la norme et la direction sont obtenues à partir des composantes de la somme.
:::

:::esempio{titolo="Résultante de deux forces"}
Un point est actionné par $\vec{F}_1$ de norme $10\,\mathrm{N}$ à $30^\circ$ et $\vec{F}_2$ de norme $6{,}0\,\mathrm{N}$ à $120^\circ$. Les composantes sont $\vec{F}_1 = (8{,}66;\ 5{,}00)\,\mathrm{N}$ et $\vec{F}_2 = (-3{,}00;\ 5{,}20)\,\mathrm{N}$, donc
$$
\vec{R} = \vec{F}_1 + \vec{F}_2 = (5{,}66;\ 10{,}20)\,\mathrm{N},
\qquad
R = \sqrt{5{,}66^2 + 10{,}20^2}\,\mathrm{N} \approx 11{,}7\,\mathrm{N} .
$$
Comme $R_x > 0$, l’angle est $\theta = \arctan\dfrac{10{,}20}{5{,}66} \approx 61{,}0^\circ$. Les deux forces sont perpendiculaires, et en effet $R = \sqrt{10^2 + 6{,}0^2}\,\mathrm{N}$.

::grafico{vettori="0,0,8.66,5,F₁;0,0,-3,5.196,F₂;0,0,5.66,10.196,R" segmenti="8.66,5,5.66,10.196;-3,5.196,5.66,10.196" xmin=-4 xmax=10 ymin=-1 ymax=11 uguale=1 titolo="Le résultat $\vec{R}$ de $\vec{F}_1$ et $\vec{F}_2$ est la diagonale du parallélogramme construit sur les deux forces"}

:::

## Produit scalaire et travail

:::definizione{#prodotto-scalare titolo="Produit scalaire"}
Le **produit scalaire** de deux vecteurs $\vec{A}$ et $\vec{B}$ est le nombre
$$
\vec{A} \cdot \vec{B} = A B \cos\theta ,
$$
où $\theta \in [0^\circ, 180^\circ]$ est l’angle entre les deux vecteurs appliqués au même point. En composantes
$$
\vec{A} \cdot \vec{B} = A_x B_x + A_y B_y + A_z B_z ,
$$
une formule qui suit de la loi des cosinus et pour laquelle nous faisons référence au sujet sur les vecteurs dans le plan et dans l’espace en Algèbre linéaire. Le produit scalaire est positif pour les angles aigus, zéro pour les vecteurs perpendiculaires et négatif pour les angles obtus ; en outre $\vec{A} \cdot \vec{A} = A^2$. La comparaison des deux expressions donne l’angle entre deux vecteurs donnés en composantes, $\cos\theta = \dfrac{\vec{A} \cdot \vec{B}}{A B}$. L’unité du produit est le produit des unités, de sorte que le produit scalaire d’une force dans $\mathrm{N}$ et un déplacement dans $\mathrm{m}$ est mesuré dans $\mathrm{N\cdot m} = \mathrm{J}$.
:::

:::osservazione{#componente-lungo-una-direzione titolo="Composante suivant une direction"}
Si $\hat{u}$ est un vecteur unitaire et $\theta$ est l’angle entre $\vec{A}$ et $\hat{u}$, le nombre $\vec{A} \cdot \hat{u} = A\cos\theta$ est la **composante** de $\vec{A}$ dans la direction et le sens de $\hat{u}$ ; en particulier $A_x = \vec{A} \cdot \hat{\imath}$. Les axes sur lesquels un vecteur est résolu peuvent être choisis librement, à condition qu’ils soient perpendiculaires, et le choix adapté au problème simplifie les calculs. Sur un plan incliné à un angle $\alpha$, il est pratique de prendre un axe parallèle au plan et un perpendiculaire à celui-ci ; le poids de la norme $mg$ a alors une composante $mg\sin\alpha$ parallèle au plan, dirigé vers le bas, et une composante $mg\cos\alpha$ perpendiculaire au plan. L’utilisation de cette décomposition dans la dynamique est traitée dans le sujet des lois de Newton.

::grafico{curve="t,0.57735*t,0,6.5" vettori="3,2.5,3,0.1,P;3,2.5,1.961,1.9;3,2.5,4.039,0.7,P⊥" segmenti="0,0,6.5,0;1.961,1.9,3,0.1;4.039,0.7,3,0.1" etichette="1.1,0.2,α;1.55,2.2,P∥" xmin=-0.5 xmax=6.8 ymin=-0.6 ymax=4.2 uguale=1 titolo="Sur le plan incliné à $\alpha = 30^\circ$, le poids $\vec{P}$ est résolu en $P_{\parallel} = mg\sin\alpha$ le long du plan et $P_{\perp} = mg\cos\alpha$ perpendiculairement au plan."}

:::

:::definizione{#lavoro-di-una-forza-costante titolo="Travail d’une force constante"}
Si un corps subit un déplacement linéaire $\vec{s}$ alors qu’une force constante $\vec{F}$ agit sur lui, le **travail** est faite par la force
$$
L = \vec{F} \cdot \vec{s} = F s \cos\theta .
$$
Le travail dépend uniquement de la composante de la force le long du déplacement, $F\cos\theta$, tandis que la composante perpendiculaire au déplacement ne fonctionne pas. Le travail est positif (conduit) pour $\theta < 90^\circ$, zéro pour $\theta = 90^\circ$, négatif (résistant) pour $\theta > 90^\circ$. Pour cette raison, la force normale du plancher sur une caisse coulissant horizontalement ne fonctionne pas. Si la caisse est traînée pour $5{,}0\,\mathrm{m}$ avec une force de $40\,\mathrm{N}$ inclinée à $60^\circ$ vers l’horizontale, la force fait le travail $L = 40 \cdot 5{,}0 \cdot \cos 60^\circ\,\mathrm{J} = 1{,}0 \cdot 10^{2}\,\mathrm{J}$. Le travail des forces variables et son lien avec l’énergie sont étudiés dans le chapitre sur le travail et l’énergie.

::grafico{vettori="0,0,5,0,s;0,0,2,3.464,F" segmenti="2,3.464,2,0" etichette="0.35,0.3,θ;1.2,-0.45,F cos θ" xmin=-0.6 xmax=5.8 ymin=-0.8 ymax=4 uguale=1 titolo="Seul la composante $F\cos\theta$ de la force, parallèle au déplacement $\vec{s}$, fonctionne"}

:::

## Produit vectoriel et moment d’une force

:::definizione{#prodotto-vettoriale titolo="Produit vectoriel"}
Le **produit vectoriel** $\vec{A} \times \vec{B}$ de deux vecteurs dans l’espace est le vecteur qui a :

- norme $A B \sin\theta$, avec $\theta \in [0^\circ, 180^\circ]$ l’angle entre les deux vecteurs, égal à la surface du parallélogramme avec les côtés $\vec{A}$ et $\vec{B}$ ;
- direction perpendiculaire au plan contenant $\vec{A}$ et $\vec{B}$ ;
- sens donné par la **règle de droite** : avec le pouce le long de $\vec{A}$ et l’index le long de $\vec{B}$, les points du doigt moyen le long de $\vec{A} \times \vec{B}$.

Dans les composantes, le produit est calculé comme un déterminant symbolique :
$$
\begin{aligned}
\vec{A} \times \vec{B}
&= \begin{vmatrix} \hat{\imath} & \hat{\jmath} & \hat{k} \\ A_x & A_y & A_z \\ B_x & B_y & B_z \end{vmatrix} \\[6pt]
&= (A_y B_z - A_z B_y)\,\hat{\imath} + (A_z B_x - A_x B_z)\,\hat{\jmath} + (A_x B_y - A_y B_x)\,\hat{k} .
\end{aligned}
$$
De la formule, suivez les propriétés $\vec{B} \times \vec{A} = -\,\vec{A} \times \vec{B}$, $\vec{A} \times \vec{A} = \vec{0}$ et $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\hat{\jmath} \times \hat{k} = \hat{\imath}$, $\hat{k} \times \hat{\imath} = \hat{\jmath}$ ; pour l’équivalence entre la formule et la description géométrique, nous nous référons au sujet sur les vecteurs dans le plan et dans l’espace dans l’algèbre linéaire. L’ordre des facteurs est important, car l’échange inverse la direction du produit. Le produit est zéro pour les vecteurs parallèles et a une norme maximale, $AB$, pour les vecteurs perpendiculaires.
:::

:::definizione{#momento-di-una-forza titolo="Moment d’une force"}
Soit $\vec{F}$ soit une force appliquée au point $P$ et que $O$ soit un point fixe, appelé le **point de référence**. Le **moment d’une force** de $\vec{F}$ autour de $O$ est le vecteur
$$
\vec{\tau} = \vec{r} \times \vec{F},
\qquad
\vec{r} = \overrightarrow{OP} .
$$
Sa norme est $\tau = r F \sin\theta = F\,b$, où $b = r\sin\theta$ est le bras du levier, c’est-à-dire la distance de $O$ par rapport à la ligne d’action de la force. Le couple mesure l’effet de rotation de la force autour d’un axe passant par $O$ perpendiculairement au plan de $\vec{r}$ et $\vec{F}$. Comme $\tau = F\,b$, une force dont la ligne d’action passe par $O$ a un couple zéro, et pour la même force l’effet augmente avec le bras du levier, comme on le constate en ouvrant une porte en poussant près des charnières ou loin de celles-ci. Le couple est mesuré en $\mathrm{N\cdot m}$ ; l’unité coïncide avec celle du travail, mais le nom joule est évité pour le couple, parce que le couple est un vecteur et le travail est un scalaire. La dynamique des rotations est traitée dans le sujet sur la dynamique du corps rigide.

::grafico{vettori="0,0,4,0,r;4,0,5.5,2.598,F" segmenti="2.2,-3.118,5.8,3.118;0,0,3,-1.732" punti="0,0,pieno;4,0,pieno,P" etichette="1.1,-1.3,b;4.35,0.25,θ" xmin=-0.6 xmax=6.2 ymin=-3.4 ymax=3.4 uguale=1 titolo="Le bras de levier $b$ est la distance du point de référence $O$ par rapport à la ligne d’action de $\vec{F}$, donc $\tau = F\,b = r F \sin\theta$"}

:::

:::esempio{titolo="Composantes du moment d’une force"}
Une force $\vec{F} = (2{,}0\,\hat{\imath} + 3{,}0\,\hat{\jmath})\,\mathrm{N}$ est appliquée au point où la position $\vec{r} = (0{,}50\,\hat{\imath} - 0{,}20\,\hat{\jmath})\,\mathrm{m}$ est relative au point de référence. Les deux vecteurs se trouvent dans le plan $xy$, de sorte que le produit vectoriel n’a que la composante $z$ :
$$
\tau_z = x F_y - y F_x = 0{,}50 \cdot 3{,}0 - (-0{,}20) \cdot 2{,}0 = 1{,}9\,\mathrm{N\cdot m} .
$$
Par conséquent, $\vec{\tau} = 1{,}9\,\hat{k}\,\mathrm{N\cdot m}$. Le signe positif indique que la force tend à tourner le corps dans le sens antihoraire, comme le montre l’axe $z$ positif.
:::

## Dérivée d’un vecteur

:::richiamo{titolo="Dérivée"}
La dérivée d’une fonction $f$ à l’instant $t$ est la limite du taux d’accroissement, $\dfrac{df}{dt} = \displaystyle\lim_{\Delta t \to 0} \frac{f(t + \Delta t) - f(t)}{\Delta t}$, lorsqu’elle existe et est finie. Pour les règles de dérivation, nous nous référons au sujet du calcul différentiel dans l’analyse mathématique 1.
:::

:::definizione{#derivata-di-un-vettore titolo="Dérivée d’un vecteur"}
Soit $\vec{A}(t) = A_x(t)\,\hat{\imath} + A_y(t)\,\hat{\jmath} + A_z(t)\,\hat{k}$ un vecteur dépendant du temps. La **dérivée** de $\vec{A}$ est
$$
\frac{d\vec{A}}{dt}
= \lim_{\Delta t \to 0} \frac{\vec{A}(t + \Delta t) - \vec{A}(t)}{\Delta t}
= \frac{dA_x}{dt}\,\hat{\imath} + \frac{dA_y}{dt}\,\hat{\jmath} + \frac{dA_z}{dt}\,\hat{k} .
$$
La seconde égalité tient parce que les vecteurs unitaires d’un référentiel fixe sont constants, donc la limite est calculée composante par composante. La dérivée a l’unité de $\vec{A}$ divisée par la seconde. La principale application est la cinématique : si $\vec{r}(t)$ est la position d’un point, la vitesse est $\vec{v} = \dfrac{d\vec{r}}{dt}$ et l’accélération est $\vec{a} = \dfrac{d\vec{v}}{dt}$, comme on le voit dans les sujets sur la cinématique unidimensionnelle et en mouvement dans le plan. Le vecteur $\Delta\vec{r} = \vec{r}(t + \Delta t) - \vec{r}(t)$ est un accord de la trajectoire, et quand $\Delta t$ tend vers zéro sa direction tend à celle de la droite tangente. Par conséquent, la vitesse est **tangent à la trajectoire**.

::grafico{f="2*x - x^2/4" vettori="0,0,2,3,r(t);2,3,4,4,Δr;2,3,4,5,v" punti="2,3,pieno;4,4,pieno" xmin=-0.6 xmax=8.6 ymin=-0.6 ymax=5.6 uguale=1 titolo="L’accord $\Delta\vec{r}$ entre les positions aux instants $t$ et $t + \Delta t$ tend à la direction de la tangente, donc $\vec{v}$ est tangente à la trajectoire"}

:::

::::teorema{#regole-di-derivazione-vettori titolo="Règles de dérivation des vecteurs"}
Soient $\vec{A}(t)$ et $\vec{B}(t)$ vecteurs et $f(t)$ une fonction scalaire, tous différenciables. Alors

- $\dfrac{d}{dt}\big(\vec{A} + \vec{B}\big) = \dfrac{d\vec{A}}{dt} + \dfrac{d\vec{B}}{dt}$;
- $\dfrac{d}{dt}\big(f\vec{A}\big) = \dfrac{df}{dt}\,\vec{A} + f\,\dfrac{d\vec{A}}{dt}$;
- $\dfrac{d}{dt}\big(\vec{A} \cdot \vec{B}\big) = \dfrac{d\vec{A}}{dt} \cdot \vec{B} + \vec{A} \cdot \dfrac{d\vec{B}}{dt}$;
- $\dfrac{d}{dt}\big(\vec{A} \times \vec{B}\big) = \dfrac{d\vec{A}}{dt} \times \vec{B} + \vec{A} \times \dfrac{d\vec{B}}{dt}$, en gardant l’ordre des facteurs.

Ils sont les analogues de la règle du produit. Ils servent à différencier les quantités définies comme des produits : l’élan $m\vec{v}$, l’énergie cinétique $\dfrac{1}{2} m\,\vec{v} \cdot \vec{v}$, le moment cinétique $\vec{r} \times m\vec{v}$. Par exemple, à masse constante, $\dfrac{d}{dt}\left(\dfrac{1}{2} m\,\vec{v} \cdot \vec{v}\right) = m\,\vec{v} \cdot \vec{a}$.

:::dimostrazione
Les deux premières règles suivent en appliquant à chaque composant les règles de somme et de produit pour les fonctions scalaires. Pour le produit scalaire, $\vec{A} \cdot \vec{B} = A_x B_x + A_y B_y + A_z B_z$, et la différenciation de chaque terme avec la règle du produit donne
$$
\begin{aligned}
\frac{d}{dt}\big(\vec{A} \cdot \vec{B}\big)
&= \frac{dA_x}{dt} B_x + \frac{dA_y}{dt} B_y + \frac{dA_z}{dt} B_z + A_x \frac{dB_x}{dt} + A_y \frac{dB_y}{dt} + A_z \frac{dB_z}{dt} \\[6pt]
&= \frac{d\vec{A}}{dt} \cdot \vec{B} + \vec{A} \cdot \frac{d\vec{B}}{dt} .
\end{aligned}
$$
Pour le produit vectoriel, le raisonnement est le même : chaque composant, par exemple $A_y B_z - A_z B_y$, est une différence de produits, et la différenciation donne la composante correspondant de $\dfrac{d\vec{A}}{dt} \times \vec{B} + \vec{A} \times \dfrac{d\vec{B}}{dt}$.
:::
::::

::::teorema{#vettore-di-modulo-costante titolo="Dérivée d’un vecteur de norme constante"}
Soit $\vec{A}(t)$ soit un vecteur différent de norme constante. Puis à chaque instant
$$
\vec{A} \cdot \frac{d\vec{A}}{dt} = 0 ,
$$
c’est-à-dire que la dérivée est perpendiculaire à $\vec{A}$ ou à zéro. Un vecteur de norme constante ne peut changer que de direction, et son changement instantané est perpendiculaire à lui. Pour le vecteur $\hat{u}(\theta) = \cos\theta\,\hat{\imath} + \sin\theta\,\hat{\jmath}$ de l’unité, on a $\dfrac{d\hat{u}}{d\theta} = -\sin\theta\,\hat{\imath} + \cos\theta\,\hat{\jmath}$, qui est perpendiculaire à $\hat{u}$. En mouvement sur un cercle, le vecteur de position par rapport au centre a une norme constante, de sorte que la vitesse est perpendiculaire au rayon ; en mouvement circulaire uniforme, la vitesse a également une norme constante, de sorte que l’accélération est perpendiculaire à la vitesse, comme vu dans le sujet en mouvement dans le plan.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" vettori="0,0,1.732,1,r;1.732,1,0.982,2.299,v" punti="0,0,pieno" xmin=-2.6 xmax=2.6 ymin=-2.6 ymax=2.6 uguale=1 titolo="Sur le cercle, le vecteur de position $\vec{r}$ a une norme constante, donc $\vec{v} = \dfrac{d\vec{r}}{dt}$ est perpendiculaire à $\vec{r}$"}

:::dimostrazione
Puisque la norme est constante, $\vec{A} \cdot \vec{A} = A^2$ est constante et sa dérivée est nulle. Par la règle de différenciation pour le produit scalaire
$$
0 = \frac{d}{dt}\big(\vec{A} \cdot \vec{A}\big) = \frac{d\vec{A}}{dt} \cdot \vec{A} + \vec{A} \cdot \frac{d\vec{A}}{dt} = 2\,\vec{A} \cdot \frac{d\vec{A}}{dt} ,
$$
donc $\vec{A} \cdot \dfrac{d\vec{A}}{dt} = 0$.
:::
::::
