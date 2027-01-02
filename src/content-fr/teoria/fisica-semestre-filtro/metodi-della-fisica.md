---
titolo: "Méthodes de la physique, grandeurs et vecteurs"
sommario: "Construire et vérifier un raisonnement physique à l’aide des conversions d’unités, des estimations, de l’analyse dimensionnelle, des graphiques, de la trigonométrie et du calcul vectoriel."
---
:::osservazione{#programma titolo="Programme de référence"}
Ce chapitre développe l’unité 1 du [programme MUR de physique pour 2026/2027](https://www.mur.gov.it/sites/default/files/2026-06/Syllabus_FISICA_%20finale%202026.pdf). Un résultat physique exige une valeur numérique, une unité et une signification. Les outils suivants permettent de préserver ces trois éléments à chaque étape.
:::
## 1. Mesurer une grandeur et choisir une unité

:::esempio{titolo="Nombre, unité et grandeur"}
Mesurer une longueur consiste à la comparer à une longueur de référence appelée unité. Le nombre « 2,4 » ne suffit pas à décrire l’épaisseur d’un échantillon car il ne précise pas s’il s’agit de millimètres ou de centimètres. L’expression $\ell=2.4\,\mathrm{cm}$ donne trois informations, la grandeur mesurée $\ell$, la valeur numérique $2.4$ et l’unité, le centimètre. La même longueur exprimée en mètres vaut $0.024\,\mathrm{m}$. L’échantillon est le même. L’unité ayant changé, la valeur numérique a changé.
:::

:::definizione{#grandezze titolo="Grandeurs physiques et Système international"}
Une **grandeur physique** est une propriété d’un objet ou d’un phénomène que l’on peut mesurer, c’est-à-dire exprimer au moyen d’un nombre et d’une unité. La longueur, la masse et le temps sont des grandeurs physiques. Le **Système international** d’unités (SI) est l’ensemble des unités utilisées dans le monde entier. Il comporte sept unités de base.

| Grandeur de base | Unité | Symbole |
| --- | --- | --- |
| Longueur | mètre | $\mathrm{m}$ |
| Masse | kilogramme | $\mathrm{kg}$ |
| Temps | deuxième | $\mathrm{s}$ |
| Courant électrique | ampère | $\mathrm{A}$ |
| Température thermodynamique | kelvin | $\mathrm{K}$ |
| Quantité de substance | Mole | $\mathrm{mol}$ |
| Intensité lumineuse | candelas | $\mathrm{cd}$ |

Toutes les autres unités sont obtenues en multipliant et en divisant les unités de base, et sont appelées **unités dérivées**. La vitesse est une longueur divisée par un temps, donc elle est mesurée en $\mathrm{m/s}$. Certaines unités dérivées ont leur propre nom : le newton pour la force, $\mathrm{N}=\mathrm{kg\,m/s^2}$, le joule pour l’énergie, $\mathrm{J}=\mathrm{N\,m}$, et le pascal pour la pression, $\mathrm{Pa}=\mathrm{N/m^2}$.
:::

:::osservazione{titolo="Définitions, mesures et signification des symboles"}
Chaque mesure a une **incertitude**, qui dépend de l’instrument. Un chronomètre qui montre des millièmes de seconde, actionné à la main, ne mesure pas avec une précision de millième, parce que le temps de réaction de la personne qui opère est environ deux dixièmes de seconde. Le nombre de chiffres indiqués et la qualité de la mesure sont donc deux choses différentes.

Trois points sur les symboles et les quantités.

- Les lettres majuscules et minuscules ont des significations différentes. Le symbole $\mathrm{m}$ indique le mètre et aussi le préfixe milli, tandis que $\mathrm{M}$ indique le préfixe méga.
- L’unité de base de la masse est le kilogramme et non le gramme.
- La masse et le poids sont différents. La masse est la quantité de matière dans un corps et est mesurée en kilogrammes. Le poids est la force avec laquelle la Terre attire le corps et est mesurée en newtons.
:::

## 2. Conversions, notation scientifique et estimations<span id="2-conversions-notations-scientifiques-et-estimations"></span>
:::definizione{#conversioni titolo="Changer d’unité sans modifier la grandeur"}
Pour changer d’unités, la quantité est multipliée par un **facteur de conversion**, c’est-à-dire une fraction avec la même quantité écrite en deux unités différentes dans le numérateur et le dénominateur. La fraction $\dfrac{1000\,\mathrm{m}}{1\,\mathrm{km}}$ est égale à 1, car 1000 mètres et 1 kilomètre sont de la même longueur. Le multipliage par 1 ne change pas la quantité. La conversion de $108\,\mathrm{km/h}$ en mètres par seconde nécessite deux facteurs, un pour la longueur et un pour le temps.
$$
108\,\dfrac{\mathrm{km}}{\mathrm{h}}
\dfrac{1000\,\mathrm{m}}{1\,\mathrm{km}}
\dfrac{1\,\mathrm{h}}{3600\,\mathrm{s}}
=30\,\mathrm{m/s}.
$$
Le facteur est écrit de sorte que l’unité à supprimer annule. Les kilomères sont dans le numérateur du datum, donc ils vont dans le dénominateur du facteur. Les heures sont dans le dénominateur du datum, donc elles vont dans le numérateur du facteur. Les mètres restent en haut et en bas de seconde, et le calcul est $\dfrac{108\cdot1000}{3600}=30$.
:::

:::esempio{titolo="Préfixes, puissances et débits"}
Un **préfixe** devant une unité le multiplie par une puissance de dix. Les plus courantes sont kilo (k, $10^3$), centi (c, $10^{-2}$), milli (m, $10^{-3}$), micro (μ, $10^{-6}$) et nano (n, $10^{-9}$). Lorsqu’une unité avec un préfixe est élevée à une puissance, le préfixe est élevé à la puissance aussi. Un centimètre carré est la surface d’un carré de côté $1\,\mathrm{cm}=10^{-2}\,\mathrm{m}$, de sorte que :
$$
1\,\mathrm{cm^2}=(10^{-2}\,\mathrm{m})^2=10^{-4}\,\mathrm{m^2},\qquad
1\,\mathrm{cm^3}=10^{-6}\,\mathrm{m^3}.
$$
Le litre est utilisé pour les volumes de liquides. Un litre est un décimètre cube, c’est-à-dire $10^{-3}\,\mathrm{m^3}$, et un millilitre est un centimètre cube. Un **débit** est un volume divisé par un temps, donc il nécessite deux conversions. Pour $4.8\,\mathrm{L/min}$, on remplace $1\,\mathrm{L}=10^{-3}\,\mathrm{m^3}$ et $1\,\mathrm{min}=60\,\mathrm{s}$, et obtient $\dfrac{4.8\cdot10^{-3}\,\mathrm{m^3}}{60\,\mathrm{s}}=8.0\cdot10^{-5}\,\mathrm{m^3/s}$.
:::

![Un centimètre le long de chaque bord donne un facteur de dix à moins six pour le volume en mètres cubes.](/figure/fisica-semestre-filtro/metodi-della-fisica/volume-fr.svg)

:::osservazione{titolo="Conversion d’unités de masse volumique"}
La **masse volumique** est la masse divisée par volume, de sorte que les deux unités sont converties. Pour $1.05\,\mathrm{g/cm^3}$, on remplace $1\,\mathrm{g}=10^{-3}\,\mathrm{kg}$ et $1\,\mathrm{cm^3}=10^{-6}\,\mathrm{m^3}$. Le résultat est $1.05\cdot\dfrac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}}=1.05\cdot10^{3}\,\mathrm{kg/m^3}=1050\,\mathrm{kg/m^3}$. Le nombre augmente de mille fois, car un mètre cube contient un million de centimètres cubes et un kilogramme contient un millier de grammes.
:::

:::definizione{#notazione titolo="Notation scientifique et ordre de grandeur"}
**Notation scientifique** écrit un nombre comme un produit $a\cdot10^n$, où $a$ se situe entre 1 et 10 ($1\le a<10$) et $n$ est un entier. Le numéro $0.00012$, par exemple, est écrit $1.2\cdot10^{-4}$. Il sert à écrire des très grands ou très petits nombres dans peu d’espace et à calculer plus rapidement. Dans un produit, les nombres $a$ sont multipliés et les exposants ajoutés. En somme, les deux termes sont d’abord portés au même puissance de dix.
$$
(3\cdot10^{-6})(4\cdot10^3)=1.2\cdot10^{-2},\qquad
3\cdot10^{-6}+4\cdot10^{-5}=4.3\cdot10^{-5}.
$$
Dans le deuxième calcul, $3\cdot10^{-6}$ a été réécrit sous la forme de $0.3\cdot10^{-5}$, et $0.3+4=4.3$.

L’**ordre de grandeur** d’un nombre est la puissance de dix plus proche. Pour le trouver, le numéro est écrit sous la forme de $a\cdot10^n$. Si $a$ est inférieur à $\sqrt{10}\simeq3.16$, l’ordre de grandeur est $10^n$, sinon il est $10^{n+1}$. Le seuil est $\sqrt{10}$ parce que c’est le nombre situé à mi-chemin entre 1 et 10 quand on procède par multiplication : $1\cdot\sqrt{10}=\sqrt{10}$ et $\sqrt{10}\cdot\sqrt{10}=10$. Certains textes utilisent 5 comme seuil, donc dans les exercices le critère est indiqué.
:::
![La limite entre deux ordres de grandeur consécutifs est leur moyenne géométrique.](/figure/fisica-semestre-filtro/metodi-della-fisica/orders-fr.svg)

:::osservazione{titolo="Estimations et chiffres significatifs"}
La longueur $6\cdot10^{-6}\,\mathrm{m}$ a un ordre de grandeur $10^{-5}\,\mathrm{m}$, parce que $6>3.16$. La longueur $2\cdot10^{-6}\,\mathrm{m}$ a un ordre de grandeur $10^{-6}\,\mathrm{m}$, parce que $2<3.16$. L’estimation de l’ordre de grandeur d’un résultat avant le calcul permet de repérer une erreur d’un facteur de mille, telle qu’une conversion oubliée.

Le **chiffres significatifs** d’un datum est les chiffres connus avec certitude plus le premier incertain. Le datum $2.40\,\mathrm{g}$ en a trois, le datum $0.050\,\mathrm{g}$ en a deux, car les zéros de tête indiquent seulement la position du point décimal. Le résultat d’une multiplication ou d’une division est écrit avec autant de chiffres significatifs que le datum qui a le plus peu. Dans les étapes intermédiaires, un chiffre supplémentaire est conservé et l’arrondi n’est effectué qu’à la fin.
:::

:::esempio{titolo="Un changement d’unité ne rend pas la mesure plus précise"}
Une balance indique $m=(2.40\pm0.05)\,\mathrm{g}$. Le nombre après le signe $\pm$ est l’**incertitude absolue**, et l’expression signifie que la masse se situe entre $2.35\,\mathrm{g}$ et $2.45\,\mathrm{g}$. Pour passer en kilogrammes, la valeur et l’incertitude sont multipliées par $10^{-3}$.
$$
m=(2.40\cdot10^{-3}\pm5\cdot10^{-5})\,\mathrm{kg}.
$$
L’**incertitude relative** est le rapport entre l’incertitude et la valeur, $\dfrac{0.05}{2.40}\simeq0.021$, soit environ 2 %. Il en est de même pour les deux unités, car le numérateur et le dénominateur ont été multipliés par le même facteur. Les changements d’unités ne rendent donc pas une mesure plus précise. Pour comparer deux mesures exprimées en unités différentes, les valeurs et les incertitudes sont apportées à la même unité.
:::

## 3. Vérifier les dimensions d’une formule avant le calcul numérique<span id="3-dimensions--vérifier-une-formule-avant-dinsérer-des-nombres"></span>

:::osservazione{titolo="Différence entre dimension et unité"}
La **dimension** d’une quantité indique le type de quantité qu’elle est, indépendamment de l’unité choisie. Une distance en mètres et une en kilomètres ont des unités différentes et la même dimension, la longueur. Les dimensions de base de la mécanique sont trois et sont écrites avec les lettres $M$ (masse), $L$ (longueur) et $T$ (temps). La dimension d’une quantité est écrite en mettant son symbole entre crochets. Une vitesse est une longueur divisée par un temps, donc $[v]=LT^{-1}$.
:::

:::osservazione{#dimensioni titolo="Homogénéité dimensionnelle"}
Une formule physique n’est correcte que si elle est **homogène**, c’est-à-dire si elle remplit deux conditions : les deux côtés de l’égalité ont la même dimension, et tous les termes d’une somme ont la même dimension. Ajouter une longueur et un temps n’a pas de sens. Le contrôle est effectué en remplaçant chaque quantité par sa dimension. Masse volumique $\rho$ est une masse divisée par un volume, donc $[\rho]=ML^{-3}$, et la pression $p$ est une force divisée par une aire, donc $[p]=ML^{-1}T^{-2}$. Le produit $\rho v^2$ a la dimension d’une pression :
$$
[v]=LT^{-1},\qquad [a]=LT^{-2},\qquad
[\rho v^2]=(ML^{-3})(L^2T^{-2})=ML^{-1}T^{-2}=[p].
$$
La vérification révèle des erreurs. Dans la formule $x=v_0t+at$, le terme $v_0t$ a une dimension $LT^{-1}\cdot T=L$, c’est-à-dire une longueur. Le terme $at$ a la dimension $LT^{-2}\cdot T=LT^{-1}$, c’est-à-dire une vitesse. Les deux termes ont des dimensions différentes, donc la formule est fausse. Avec $at^2$ en lieu et place de $at$, le second terme a la dimension $LT^{-2}\cdot T^2=L$ et la formule est homogène.
:::

:::osservazione{titolo="Limites de l’analyse dimensionnelle"}
Une formule homogène n’est pas nécessairement correcte, car les dimensions ne voient pas de coefficients numériques. Les formules $x=v_0t+at^2$ et $x=v_0t+\dfrac{at^2}{2}$ sont homogènes, et seule la seconde décrit le mouvement avec une accélération constante. Le contrôle dimensionnel permet donc de rejeter une mauvaise formule et ne prouve pas qu’une formule est correcte.

La même méthode donne l’unité d’une constante. Si une force est proportionnelle à la vitesse, $F=bv$, la constante est isolée, $b=\dfrac Fv$, et on obtient $[b]=\dfrac{MLT^{-2}}{LT^{-1}}=MT^{-1}$. L’unité de $b$ est donc $\mathrm{kg/s}$.

L’argument d’une fonction exponentielle, logarithme ou trigonométrique est toujours un nombre pur, c’est-à-dire sans dimension. Dans la fonction $\exp\!\left(-\dfrac{t}{\tau}\right)$, le temps $t$ est divisé par un autre temps $\tau$, et le rapport est un nombre pur. Dans le sinus et le cosinus, l’argument est un angle, et il faut savoir si la formule l’exige en degrés ou en radians.
:::

:::esempio{titolo="Déterminer les exposants sans supposer la valeur du coefficient"}
Les dimensions permettent également de trouver la forme d’une formule. On veut savoir comment le temps d’oscillation $t_c$ d’un pendule dépend de sa longueur $\ell$ et de l’accélération de la gravité $g$. On suppose que $t_c=C\,\ell^\alpha g^\beta$, avec $C$ un nombre pur et $\alpha$, $\beta$ exposants à trouver. La dimension de $\ell^\alpha g^\beta$ est $L^\alpha\cdot(LT^{-2})^\beta=L^{\alpha+\beta}T^{-2\beta}$. Elle doit être égale à celle d’un temps, $T$, c’est-à-dire $L^0T^1$. L’équation des exposants de $L$ et de $T$ donne :
$$
\alpha+\beta=0,\qquad-2\beta=1,
\qquad\alpha=\dfrac12,\quad\beta=-\dfrac12.
$$
La formule est donc $t_c=C\sqrt{\dfrac\ell g}$. Un pendule quatre fois plus long a le double du temps d’oscillation, parce que $\sqrt4=2$. La valeur de $C$ ne peut pas être obtenue à partir des dimensions. Il est obtenu à partir des lois de la mécanique, qui pour les petites oscillations donnent $C=2\pi$, ou d’une mesure. Le résultat ne tient aussi que si le temps dépend vraiment de $\ell$ et $g$ seuls.
:::

## 4. Grandeurs extensives et intensives dans les différentes parties d’un système<span id="4-pièces-dun-système--quantités-étendues-et-intensives"></span>
:::definizione{#estensive-intensive titolo="Effet du fractionnement d’un échantillon sur une grandeur"}
On distingue deux types de grandeurs décrivant un échantillon de matière selon leur évolution lorsqu’on considère une quantité plus grande de la même matière.

- Une grandeur **extensive** dépend de la quantité de matière. Lorsqu’on réunit deux échantillons, les valeurs de cette grandeur s’additionnent. La masse, le volume et l’énergie sont des grandeurs extensives.
- Une grandeur **intensive** ne dépend pas de la quantité de matière. La température, la pression et la masse volumique sont des grandeurs intensives. Un verre d’eau et une piscine à la même température ont des masses différentes et la même température.
:::

:::esempio{titolo="Division d’un échantillon homogène"}
Un bloc homogène de masse $m$ et de volume $V$ est découpé en quatre parties égales. Chaque partie a une masse $\dfrac m4$ et un volume $\dfrac V4$. La masse et le volume sont donc des grandeurs extensives. La masse volumique de chaque partie vaut $\rho=\dfrac{\dfrac m4}{\dfrac V4}=\dfrac mV$, comme celle du bloc entier. C’est donc une grandeur intensive. Le facteur 4 apparaît dans le numérateur et le dénominateur et s’annule. Pour la même raison, le rapport de deux quantités importantes est toujours une quantité intensive.
:::

![Pour le même matériau homogène, la masse et le volume augmentent avec une pente constante égale à la masse volumique.](/figure/fisica-semestre-filtro/metodi-della-fisica/density-fr.svg)

:::osservazione{titolo="État de la matière et mélanges"}
Lorsque deux échantillons égaux à la même température sont joints, la masse double et la température reste la même. Lorsque deux échantillons à des températures différentes sont joints, la température finale est intermédiaire et est calculée avec un bilan énergétique, décrit dans l’unité sur la thermodynamique. Une quantité intensive est donc une quantité qui ne dépend pas de la quantité, et sa valeur change quand même si l’état du système change.

La masse volumique d’un mélange est calculée en divisant la masse totale par le volume total. Par exemple, $100\,\mathrm{g}$ d’un liquide avec un volume $100\,\mathrm{cm^3}$ sont mélangés avec $80\,\mathrm{g}$ d’un autre liquide avec un volume $100\,\mathrm{cm^3}$. Si les volumes s’additionnent, la masse volumique du mélange est de $\dfrac{180\,\mathrm{g}}{200\,\mathrm{cm^3}}=0.90\,\mathrm{g/cm^3}$. Dans ce cas, il coïncide avec la moyenne des deux masses volumiques uniquement parce que les deux volumes sont égaux. Pour certaines paires de liquides, comme l’eau et l’alcool, le volume du mélange est légèrement inférieur à la somme des volumes. Dans les exercices, on suppose que les volumes s’additionnent, et cette hypothèse est énoncée.
:::

## 5. Transformation de formules, pentes et aires<span id="5-formules-pentes-et-aires-de-réaménagement"></span>
:::osservazione{#grafici titolo="Homogénéité des unités dans une relation physique"}
Une **formule inversée** est obtenu en isolant une autre quantité de la même formule. À partir de la masse volumique $\rho=\dfrac mV$ la masse est trouvée en multipliant les deux côtés par $V$, c’est-à-dire $m=\rho V$, puis le volume en divisant par $\rho$, c’est-à-dire $V=\dfrac m\rho$. La quantité est d’abord isolée par des lettres et les chiffres sont remplacés seulement à la fin, avec des unités mutuellement cohérentes.

De nombreuses lois physiques ont la forme $y=kx+b$, dont le graphique est une droite. Le nombre $k$ est la **pente** et indique la quantité de $y$ qui change lorsque $x$ augmente d’une unité. Il est calculé à partir de deux points de la droite avec $k=\dfrac{\Delta y}{\Delta x}$, où le symbole $\Delta$ indique une différence entre la valeur finale et la valeur initiale. Le nombre $b$ est l’**ordonnée à l’origine**, c’est-à-dire la valeur de $y$ lorsque $x=0$.
:::

:::esempio{titolo="Équations entre grandeurs et valeurs numériques"}
Un point se déplace selon la loi $x(t)=(2\,\mathrm{m/s})\,t+1\,\mathrm{m}$. La pente est $2\,\mathrm{m/s}$ et la vitesse. L’ordonnée à l’origine est $1\,\mathrm{m}$ et la position au temps $t=0$. Après $1\,\mathrm{s}$, la position est $3\,\mathrm{m}$ et après $2\,\mathrm{s}$, c’est $5\,\mathrm{m}$. Le temps a doublé et la position n’a pas doublé, donc $x$ et $t$ ne sont pas directement proportionnels. Deux quantités sont **directement proportionnel** seulement si la droite passe par l’origine, c’est-à-dire, si $b=0$. Les coefficients de la loi ont une unité, qui doit être écrite : la forme $x=2t+1$ sans unités ne dit pas si les temps sont en secondes ou en minutes.
:::

![Deux points de la droite représentant la position en fonction du temps indiquent un déplacement de six mètres en trois secondes. L’ordonnée à l’origine vaut un mètre.](/figure/fisica-semestre-filtro/metodi-della-fisica/position-fr.svg)

:::osservazione{titolo="Distinguer pente et aire"}
Deux informations différentes sont lues à partir d’un graphique, la pente et l’aire.

La **pente** est calculé avec les différences entre deux points, $\dfrac{\Delta y}{\Delta x}$, et non avec le rapport $\dfrac yx$ des coordonnées d’un seul point. Dans la figure précédente, les points $(0\,\mathrm{s};1\,\mathrm{m})$ et $(3\,\mathrm{s};7\,\mathrm{m})$ donnent $\dfrac{7-1}{3-0}=2\,\mathrm{m/s}$. Si le graphique est une courbe, le rapport des différences donne la pente moyenne sur l’intervalle, et la pente en un point est celle de la droite tangente à ce point.

L’**aire** entre le graphique et l’axe horizontal a comme unité le produit des unités des deux axes. Dans un graphique vitesse-temps, la pente a l’unité $\dfrac{\mathrm{m/s}}{\mathrm{s}}=\mathrm{m/s^2}$ et est l’accélération. L’aire a l’unité $\mathrm{m/s}\cdot\mathrm{s}=\mathrm{m}$ et est le déplacement. Il est calculé avec des rectangles où la vitesse est constante et avec des triangles ou des trapèzes où il varie linéairement. Une aire située en dessous de l’axe temporel correspond à une vitesse négative et est comptée avec un signe moins.
:::

![La vitesse positive pendant deux secondes suivie d’une vitesse négative pendant deux secondes donne des aires avec des signes opposés.](/figure/fisica-semestre-filtro/metodi-della-fisica/signed-area-fr.svg)

:::esempio{titolo="Déplacement, distance et durée"}
Un point se déplace à $3\,\mathrm{m/s}$ pour $2\,\mathrm{s}$ puis à $-1\,\mathrm{m/s}$ pour un autre $2\,\mathrm{s}$, c’est-à-dire, il revient. Les deux domaines sont $3\cdot2=6\,\mathrm{m}$ et $-1\cdot2=-2\,\mathrm{m}$. Le **déplacement** est la somme avec des signes, $6\,\mathrm{m}-2\,\mathrm{m}=4\,\mathrm{m}$, et indique la distance entre le point et le début. La **distance parcourue** est la somme sans signes, $6\,\mathrm{m}+2\,\mathrm{m}=8\,\mathrm{m}$. La vitesse moyenne est le déplacement divisé par le temps total, $\dfrac{4\,\mathrm{m}}{4\,\mathrm{s}}=1\,\mathrm{m/s}$.
:::

:::esempio{titolo="Inversion d’une relation de puissance et interprétation géométrique"}
Le volume d’une sphère de rayon $r$ est $V=\dfrac43\pi r^3$. Pour trouver le rayon du volume, $r^3$ est d’abord isolé, en multipliant les deux côtés par 3 et en divisant par $4\pi$, puis la racine du cube est prise.
$$
r^3=\dfrac{3V}{4\pi},\qquad r=\sqrt[3]{\dfrac{3V}{4\pi}}.
$$
Le contrôle dimensionnel confirme le résultat, car la racine cube d’un volume, $L^3$, est une longueur, $L$. Puisque le volume dépend du cube du rayon, si le rayon double le volume devient $2^3=8$ fois plus grand, et si le rayon double le volume devient un huitième. Une augmentation de 10% du rayon augmente donc le volume d’environ 33 %, parce que $1.1^3\simeq1.33$.
:::

## 6. Angles et fonctions trigonométriques
:::definizione{#trigonometria titolo="Sinus, cosinus, tangente et radians"}
Dans un triangle à angle droit, on considère l’un des deux angles aigus, $\theta$. Le côté qui fait face à l’angle droit est l’hypoténuse. De l’autre côté, l’un des faces $\theta$ (côté opposé) et l’autre est un côté de $\theta$ (côté adjacent). Trois ratios sont définis.

- Le **sinus** est le côté opposé divisé par l’hypoténuse.
- Le **cosinus** est le côté adjacent divisé par l’hypoténuse.
- La **tangente** est le côté opposé divisé par le côté adjacent.

Pour les angles supérieurs à $90^\circ$, on utilise le **cercle trigonométrique**, c’est-à-dire le cercle du rayon 1 centré à l’origine. L’angle $\theta$ est mesuré à partir de la demi-axe positive $x$, dans le sens antihoraire. Le point du cercle correspondant à $\theta$ a $\cos\theta$ comme abscisse et $\sin\theta$ comme coordonnée. Deux relations se tiennent.
$$
\sin^2\theta+\cos^2\theta=1,\qquad
\tan\theta=\dfrac{\sin\theta}{\cos\theta}\quad(\cos\theta\ne0).
$$
Les angles sont mesurés en degrés ou en **radians**. La mesure en radians est la longueur $s$ de l’arc divisée par le rayon $r$, soit $\theta=\dfrac sr$. La circonférence est de $2\pi r$ longue, donc un tour complet est de $\dfrac{2\pi r}{r}=2\pi\,\mathrm{rad}$, ce qui correspond à $360^\circ$.
:::
![Cercle d’unité avec un angle de cent vingt degrés : cosinus négatif et sinus positif.](/figure/fisica-semestre-filtro/metodi-della-fisica/circle-fr.svg)

:::osservazione{titolo="Conversion des angles et vérification des signes"}
Comme $360^\circ=2\pi\,\mathrm{rad}$, passer de degrés à radians on multiplie par $\dfrac{\pi}{180}$, et pour l’inverse on multiplie par $\dfrac{180}{\pi}$. Par exemple $60^\circ=60\cdot\dfrac{\pi}{180}=\dfrac{\pi}{3}\,\mathrm{rad}$. Le radian est un rapport de deux longueurs, donc c’est un nombre pur. La calculatrice a deux modes, degrés et radians, et l’ensemble doit correspondre au datum entré.

Les valeurs à retenir sont les suivantes.

| Angle | Sinus | Cosinus |
| --- | --- | --- |
| $30^\circ$ | $\dfrac12$ | $\dfrac{\sqrt3}{2}$ |
| $45^\circ$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt2}{2}$ |
| $60^\circ$ | $\dfrac{\sqrt3}{2}$ | $\dfrac12$ |

Le signe de sinus et de cosinus dépend du quadrant dans lequel l’angle tombe, car ce sont les coordonnées d’un point. Entre $90^\circ$ et $180^\circ$ le point a abscisse négative et l’ordonnée positive, de sorte que le cosinus est négative et la sinus positive, comme dans la figure. Entre $180^\circ$ et $270^\circ$ sont tous deux négatifs. La tangente a la même valeur pour deux angles différents de $180^\circ$. Lorsqu’un angle est trouvé à partir de sa tangente, le quadrant est donc vérifié à partir des signes de sinus et de cosinus.
:::

## 7. Vecteurs, composantes et addition
:::definizione{#componenti titolo="Informations portées par un scalaire et par un vecteur"}
Les grandeurs physiques sont de deux types.

- Un **scalaire** est complètement décrit par un nombre avec son unité. Masse, temps et température sont des écaillages.
- Un **vecteur** est décrit par trois éléments d’information : la **norme**, c’est-à-dire l’intensité, la **direction**, c’est-à-dire la droite le long de laquelle il agit, et le **sens**, c’est-à-dire l’une des deux voies le long de cette droite. Déplacement, vitesse et force sont des vecteurs. Il est dessiné comme une flèche et écrit comme une lettre avec une flèche au-dessus, $\vec a$. Sa norme est écrite $a$.

Dire qu’une force de $10\,\mathrm{N}$ agit sur un corps ne suffit pas, car l’effet dépend de l’endroit où la force pointe.

Pour les calculs, un vecteur est résolu en **composantes** sur deux axes perpendiculaires, $x$ et $y$. Le composant $a_x$ est la projection du vecteur sur l’axe $x$ et la composante $a_y$ est la projection sur l’axe $y$. Si $\theta$ est l’angle entre le vecteur et la demi-axe positive $x$, mesurée dans le sens antihoraire, le vecteur est l’hypoténuse d’un triangle à angle droit dont les deux autres côtés sont les composantes. Donc :
$$
a_x=a\cos\theta,\qquad a_y=a\sin\theta,\qquad
a=\sqrt{a_x^2+a_y^2}.
$$
La troisième formule est le théorème de Pythagore. Un vecteur de norme $10\,\mathrm{N}$ avec $\theta=30^\circ$, par exemple, a des composantes $a_x=10\cdot\dfrac{\sqrt3}{2}\simeq8.7\,\mathrm{N}$ et $a_y=10\cdot\dfrac12=5.0\,\mathrm{N}$. Les composantes ont la même unité que le vecteur. Un composant est négatif lorsque le vecteur pointe dans le sens négatif de cet axe. La norme est toujours positive ou nulle.
:::

:::osservazione{titolo="Choix des axes du repère"}
Les formules avec cosinus pour $x$ et sinus pour $y$ sont mesurées à partir de l’axe $x$. Si le problème donne l’angle par rapport à l’axe $y$, les rôles sont échangés : la composante $y$ est le côté adjacent à l’angle et est obtenu avec le cosinus, la composante $x$ est le côté opposé et est obtenu avec le sinus. Un dessin montre lequel des deux cas s’applique. Si les axes sont tournés, les composantes changent, tandis que le vecteur et sa norme restent les mêmes.
:::

:::definizione{#operazioni-vettori titolo="Addition, soustraction et multiplication par un scalaire"}
Deux vecteurs de même quantité, par exemple deux forces, sont ajoutés en ajoutant les composantes sur le même axe. La différence est calculée de la même manière, avec un signe moins.
$$
(\vec{a}\pm\vec{b})_x=a_x\pm b_x,\qquad
(\vec{a}\pm\vec{b})_y=a_y\pm b_y.
$$
Sur un dessin, la somme est construite avec la méthode **bout à bout**. Le premier vecteur est dessiné, puis le second est fait pour commencer à partir de la pointe du premier. Le vecteur de somme, appelé **résultante**, va de la queue du premier à l’extrémité du second. La différence $\vec{a}-\vec{b}$ est la somme de $\vec{a}$ et du vecteur opposé à $\vec{b}$, qui a la même norme et la même direction que $\vec b$ et le même sens opposé.
:::
![Ajout de deux déplacements et du vecteur résultant, en utilisant des coordonnées et des échelles communes.](/figure/fisica-semestre-filtro/metodi-della-fisica/addition-fr.svg)

:::esempio{titolo="Normes, directions et opérations possibles"}
Étant donné les $\vec{a}=(3;2)\,\mathrm{m}$ et $\vec{b}=(-1;4)\,\mathrm{m}$, la somme comprend les composantes $3+(-1)=2$ et $2+4=6$, c’est-à-dire $\vec a+\vec b=(2;6)\,\mathrm{m}$. Sa norme est $\sqrt{2^2+6^2}=\sqrt{40}\simeq6.3\,\mathrm{m}$. Les normes des deux vecteurs sont $\sqrt{13}\simeq3.6\,\mathrm{m}$ et $\sqrt{17}\simeq4.1\,\mathrm{m}$, et leur somme est $7.7\,\mathrm{m}$, qui diffère de $6.3\,\mathrm{m}$. La grandeur de la somme n’est égale à la somme des normes que si les deux vecteurs ont la même direction et le même sens. S’ils ont des sens opposés, il équivaut à la différence des normes, et dans les autres cas, il a une valeur intermédiaire. Si les deux vecteurs sont perpendiculaires, on détermine la norme de leur somme en appliquant le théorème de Pythagore à leurs normes.

Multiplier un vecteur par un nombre $c$ signifie multiplier tous ses composantes par $c$. La norme est multipliée par la valeur absolue de $c$, la direction reste la même et le sens est inversé si $c$ est négatif. Si le facteur est une quantité avec une unité, l’unité du résultat change aussi. La masse multipliée par accélération, par exemple, donne une force. La somme de deux vecteurs n’a de sens qu’entre des quantités du même type, de sorte qu’une force n’est pas ajoutée à un déplacement.
:::

## 8. Significations du produit scalaire et du produit vectoriel<span id="8-deux-produits-avec-des-significations-différentes"></span>
:::definizione{#prodotti-vettori titolo="Produit scalaire et produit vectoriel"}
Deux vecteurs sont multipliés ensemble de deux manières différentes, qui donnent des résultats de différents types.

Le **produit scalaire** donne un nombre en résultat. Il est écrit avec un point et calculé en multipliant les deux normes par le cosinus de l’angle $\theta$ entre les vecteurs. Le facteur $b\cos\theta$ est la projection de $\vec b$ le long de $\vec a$, de sorte que le produit scalaire mesure combien de points d’un vecteur le long de l’autre. Avec les composants, il est calculé en ajoutant les produits des composants correspondants.
$$
\vec{a}\cdot\vec{b}=ab\cos\theta=a_xb_x+a_yb_y+a_zb_z.
$$
Le **produit vectoriel** donne un vecteur en résultat. Il est écrit avec le symbole $\times$ et possède les propriétés suivantes.

- Sa norme est $ab\sin\theta$, égale à la surface du parallélogramme dont les côtés sont les deux vecteurs.
- Sa direction est perpendiculaire au plan contenant les deux vecteurs.
- Son sens est donné par la **règle de la main droite**. Le pouce pointe le long de $\vec a$ et les autres doigts le long de $\vec b$. Le produit $\vec a\times\vec b$ sort de la paume.

Avec les composants, il est calculé comme suit :
$$
\vec{a}\times\vec{b}=(a_yb_z-a_zb_y;\ a_zb_x-a_xb_z;\ a_xb_y-a_yb_x).
$$
:::
![Le produit scalaire permet de mesurer une projection. La norme du produit vectoriel est égale à l’aire du parallélogramme.](/figure/fisica-semestre-filtro/metodi-della-fisica/products-fr.svg)

:::osservazione{titolo="Signes, travail et moment d’une force"}
Le signe du produit scalaire dépend de le cosinus. Il est positif si l’angle entre les vecteurs est inférieur à $90^\circ$, zéro si les vecteurs sont perpendiculaires et négatifs si l’angle est supérieur à $90^\circ$. L’application principale est le **travail** d’une force constante, $W=\vec{F}\cdot\Delta\vec{r}=F\,\Delta r\cos\theta$, où $\Delta\vec r$ est le déplacement. Une force perpendiculaire au déplacement effectue un travail nul car $\cos90^\circ=0$. Le produit scalaire donne également l’angle entre deux vecteurs, avec $\cos\theta=\dfrac{\vec{a}\cdot\vec{b}}{ab}$.

Le produit vectoriel est zéro si les vecteurs sont parallèles, parce que $\sin0^\circ=0$, et est plus grand s’ils sont perpendiculaires. L’ordre des facteurs est important : les échanger inverse le sens, $\vec{b}\times\vec{a}=-\vec{a}\times\vec{b}$. Dans le produit scalaire, la commande ne fait aucune différence. Pour deux vecteurs dans le plan $xy$, le produit vecteur pointe le long de l’axe $z$ et égale $a_xb_y-a_yb_x$. Si ce nombre est positif, le vecteur sort de la page vers le spectateur, avec $x$ à droite et $y$ vers le haut.

La principale application est le **moment d’une force**, $\vec\tau=\vec{r}\times\vec{F}$, qui mesure l’aptitude d’une force à faire tourner un corps autour d’un point. Le vecteur $\vec r$ va du point de rotation au point où la force est appliquée. La norme est $rF\sin\theta=Fb$, où $b$ est le **bras de levier**, c’est-à-dire la distance entre le point de rotation et la droite sur laquelle la force agit. Une porte est poussée loin des charnières, car avec un bras de levier plus long la même force produit un moment plus grand.

Le travail et le moment sont à la fois le produit d’une force et d’une longueur et sont des quantités différentes. Le travail est un scalaire et est mesuré en joules. Le moment est un vecteur et est mesuré en $\mathrm{N\,m}$.
:::
