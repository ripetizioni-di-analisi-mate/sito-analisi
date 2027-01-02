---
titolo: "Unités de mesure et conversions"
sommario: "Lire les unités, convertir des mesures exprimées en unités simples ou composées et vérifier l’homogénéité des formules de physique."
---

## Grandeurs, mesures et unités

:::definizione{#grandezze titolo="Grandeur physique, valeur numérique et unité"}
Une **grandeur physique** est une propriété mesurable, comme la longueur d’un tube à essai ou la masse d’un échantillon. Une **unité** est la référence à laquelle on compare cette grandeur. Dans l’expression $\ell=2\,\mathrm{m}$, le symbole $\ell$ désigne la longueur, $2$ est la valeur numérique et $\mathrm{m}$ le symbole du mètre. La même longueur peut être écrite comme $200\,\mathrm{cm}$. Un centimètre est le centième d’un mètre, il faut donc cent fois plus de centimètres pour représenter la même longueur.

Le **Système international d’unités** (SI) établit des normes communes. Dans les exercices du présent chapitre, nous utilisons le mètre pour la longueur, le kilogramme pour la masse, le deuxième pour le temps, et la mole pour la quantité de substance. D’autres unités sont dérivées de celles-ci. Le mètre par seconde exprime une longueur divisée par un temps. Le mètre cube exprime le produit de trois longueurs.
:::

:::esempio{titolo="Longueurs d’addition mesurées en différentes unités"}
Deux sections consécutives d’un tube mesurent $1.8\,\mathrm{m}$ et $45\,\mathrm{cm}$. Déterminer la longueur totale en mètres. Comme un centimètre est le centième d’un mètre, la deuxième section mesure $0.45\,\mathrm{m}$.
$$
\begin{aligned}
45\,\mathrm{cm}&=45\cdot10^{-2}\,\mathrm{m}\\[6pt]
&=0.45\,\mathrm{m}\\[6pt]
\ell_{\mathrm{tot}}&=1.8\,\mathrm{m}+0.45\,\mathrm{m}\\[6pt]
&=2.25\,\mathrm{m}.
\end{aligned}
$$
Les longueurs peuvent également être ajoutées en centimètres. La première section mesure $180\,\mathrm{cm}$, donc le total est $225\,\mathrm{cm}$. Les deux résultats sont équivalents. La conversion d’une forme à l’autre permet de vérifier le calcul.
:::

:::osservazione{titolo="Choix d’une unité pour un calcul"}
Avant de mettre en place un problème, identifiez l’unité requise pour le résultat. Pour trouver la distance parcourue à une vitesse exprimée en mètres par seconde, utilisez un temps en secondes pour obtenir des mètres directement. Lors du calcul d’une concentration en moles par litre, il est pratique d’exprimer le volume en litres. Dans chaque cas, l’unité du résultat est issue des opérations effectuées sur les unités des quantités données.

La notation est sensible aux cas. Le symbole $\mathrm{m}$ représente le mètre lorsqu’il est utilisé comme unité et le préfixe milli lorsqu’il précède une unité, comme dans $\mathrm{mL}$. Le symbole $\mathrm{L}$ représente le litre. Dans une formule, la lettre italique $m$ peut représenter la masse. Le contexte et le type de hauteur utilisé pour le symbole de l’unité le distinguent du symbole de la quantité.
:::

:::esempio{titolo="Distances identiques mesurées avec des précisions différentes"}
Une règle marquée en centimètres donne $\ell=2.00\,\mathrm{m}$, une mesure exprimée au centimètre le plus proche. Une deuxième lecture, exprimée en $2.0\,\mathrm{m}$, est donnée au décimètre le plus proche. Les valeurs centrales sont d’accord, mais les précisions diffèrent. Pour les rapporter en centimètres tout en préservant cette distinction, écrivez respectivement $2.00\cdot10^2\,\mathrm{cm}$ et $2.0\cdot10^2\,\mathrm{cm}$. Les puissances de dix montrent le changement d’unité, et les chiffres qui précèdent la puissance conservent les informations sur la mesure. Dans les problèmes impliquant des données idéalisées, lorsque la précision expérimentale est hors de la portée du problème, la valeur numérique peut être traitée comme exacte.
:::

## Préfixes et facteurs de conversion

:::definizione{#prefissi titolo="Préfixes décimaux"}
Un **préfixe** multiplie l’unité à laquelle il est attaché par une puissance de dix. Le symbole $\mathrm{k}$ du préfixe kilo indique $10^3$. Les préfixes déc et centi, avec les symboles $\mathrm{d}$ et $\mathrm{c}$, indiquent respectivement $10^{-1}$ et $10^{-2}$. Milli, micro et nano, avec les symboles $\mathrm{m}$, $\mu$ et $\mathrm{n}$, indiquent $10^{-3}$, $10^{-6}$ et $10^{-9}$. Par exemple, $1\,\mu\mathrm{m}$ est égal à $10^{-6}\,\mathrm{m}$, et $1\,\mathrm{nm}$ est égal à $10^{-9}\,\mathrm{m}$. Sur l’échelle ci-dessous, une différence de trois dans l’exposant correspond à un facteur de mille.

::grafico{assi=0 uguale=1 xmin=-10.5 xmax=4.7 ymin=-1.6 ymax=1.6 vettori="-10,0,4,0" linee="-9,-0.2 -9,0.2;-6,-0.2 -6,0.2;-3,-0.2 -3,0.2;0,-0.2 0,0.2;3,-0.2 3,0.2" etichette="-9,0.7,nm;-6,0.7,µm;-3,0.7,mm;0,0.7,m;3,0.7,km;-9,-0.65,−9;-6,-0.65,−6;-3,-0.65,−3;0,-0.65,0;3,-0.65,3" titolo="L’axe horizontal montre l’exposant de la puissance de dix par rapport au mètre."}
:::

:::definizione{#fattori-conversione titolo="Rapport de mesures équivalentes"}
Un **facteur de conversion** est le rapport entre deux façons équivalentes d’exprimer la même quantité. Comme $1\,\mathrm{m}=100\,\mathrm{cm}$, les deux ratios suivants sont égaux à un.
$$
\frac{1\,\mathrm{m}}{100\,\mathrm{cm}}=1,
\qquad
\frac{100\,\mathrm{cm}}{1\,\mathrm{m}}=1.
$$
Multiplier une mesure par l’un ou l’autre ratio préserve sa valeur physique. La façon d’écrire le rapport dépend de l’unité de départ. Pour convertir une longueur exprimée en centimètres, mettez les centimètres dans le dénominateur du rapport de façon à annuler les centimètres dans la mesure. Les mètres restent dans le numérateur et sont l’unité du résultat.
:::

:::esempio{titolo="Des micromètres aux nanomètres"}
Une fibre a un diamètre $2.4\,\mu\mathrm{m}$. Puisque les deux préfixes correspondent à $10^{-6}$ et $10^{-9}$, un micromètre équivaut à $10^3$ nanomètres.
$$
\begin{aligned}
d&=2.4\,\mu\mathrm{m}\cdot
\frac{10^3\,\mathrm{nm}}{1\,\mu\mathrm{m}}\\[6pt]
&=2400\,\mathrm{nm}.
\end{aligned}
$$
Le nanomètre est la plus petite unité, donc plus de nanomètres sont nécessaires pour exprimer le diamètre. Cette comparaison permet de vérifier rapidement la direction de la conversion. La conversion de $2400\,\mathrm{nm}$ en mètres donne $2.4\cdot10^{-6}\,\mathrm{m}$, la même valeur en mètres que la mesure originale.
:::

:::attenzione
Les facteurs représentés par les préfixes sont exacts. La précision d’une mesure est encore déterminée par l’instrument. Une longueur mesurée comme $2.4\,\mu\mathrm{m}$ conserve deux chiffres significatifs après conversion. L’écriture de $2.4\cdot10^3\,\mathrm{nm}$ rend cela explicite. L’expression $2400\,\mathrm{nm}$ donne la même valeur, mais ses zéros de fuite seuls laissent la précision ambiguë.
:::

:::osservazione{titolo="Conversions avec changement d’origine"}
Des facteurs multiples s’appliquent aux unités qui diffèrent par un facteur d’échelle. En convertissant une lecture de température de degrés Celsius en kelvins, le point zéro change aussi. Si $t_{\mathrm{C}}$ est la valeur numérique en degrés Celsius et $T_{\mathrm{K}}$ est la valeur numérique en kelvins, alors $T_{\mathrm{K}}=t_{\mathrm{C}}+273.15$. Par exemple, $20\,{}^\circ\mathrm{C}$ correspond à $293.15\,\mathrm{K}$. Pour une différence de température, le terme constant s’annule lorsque les deux valeurs sont soustraites. Passer de $20$ à $35\,{}^\circ\mathrm{C}$ donne un changement de $15\,\mathrm{K}$. Les problèmes de gaz utilisent la température absolue, de sorte que la valeur à substituer dans ces calculs est celle des kelvins.
:::

## Aires, volumes et capacités

:::osservazione{#aree-volumi titolo="Facteur de conversion des longueurs élevé au carré ou au cube"}
La surface d’un rectangle est le produit de sa base et de sa hauteur. Si les deux sont exprimés en centimètres, le résultat est en centimètres carrés. Pour convertir en mètres carrés, chaque longueur introduit un facteur de $10^{-2}$. Le facteur global est donc $10^{-4}$. Le volume d’une boîte rectangulaire comporte trois longueurs, donc le facteur global est $10^{-6}$.
$$
\begin{aligned}
1\,\mathrm{cm^2}&=(10^{-2}\,\mathrm{m})^2
=10^{-4}\,\mathrm{m^2}\\[6pt]
1\,\mathrm{cm^3}&=(10^{-2}\,\mathrm{m})^3
=10^{-6}\,\mathrm{m^3}.
\end{aligned}
$$
Le carré de la figure a une longueur du côté $1\,\mathrm{dm}$. Chaque côté s’étend sur dix intervalles d’un centimètre, de sorte que la grille contient des petits carrés $10\cdot10$. Un cube de même longueur du côté contient dix couches de ce type empilées l’une sur l’autre, d’une épaisseur d’un centimètre. Le cube contient donc mille petits cubes, chacun d’un volume de centimètre cube.

::grafico{uguale=1 xmin=-1 xmax=12.5 ymin=-1 ymax=12.5 nomi="x,y (cm)" linee="0,0 10,0 10,10 0,10 0,0" segmenti="1,0,1,10;2,0,2,10;3,0,3,10;4,0,4,10;5,0,5,10;6,0,6,10;7,0,7,10;8,0,8,10;9,0,9,10;0,1,10,1;0,2,10,2;0,3,10,3;0,4,10,4;0,5,10,5;0,6,10,6;0,7,10,7;0,8,10,8;0,9,10,9" poligoni="0,0 1,0 1,1 0,1" titolo="Les distances sur les deux axes sont en centimètres. Le carré de la surface $1\,\mathrm{dm^2}$ contient une centaine de petits carrés de la surface $1\,\mathrm{cm^2}$."}

::grafico{assi=0 uguale=1 xmin=-0.9 xmax=6.6 ymin=-0.7 ymax=5.3 linee="0,0 4,0 4,4 0,4 0,0;4,0 5.2,0.8 5.2,4.8 1.2,4.8 0,4;4,4 5.2,4.8;0,0.4 4,0.4 5.2,1.2" poligoni="0,0 4,0 4,0.4 0,0.4;4,0 5.2,0.8 5.2,1.2 4,0.4" etichette="2,-0.35,10 cm;5.65,2.85,10 cm" titolo="La bande ombragée représente une couche du cube. La couche a une surface de base $100\,\mathrm{cm^2}$ et une épaisseur $1\,\mathrm{cm}$."}
:::

:::definizione{#litri titolo="Litres, millilitres et unités de volume"}
Un **Litre** est égal à un décimètre cube. Comme un décimètre est égal à $10^{-1}\,\mathrm{m}$, un litre est égal à $10^{-3}\,\mathrm{m^3}$. Un millilitre est un millième de litre et équivaut à $10^{-6}\,\mathrm{m^3}$. C’est aussi le volume d’un centimètre cube.
$$
1\,\mathrm{L}=1\,\mathrm{dm^3}=10^{-3}\,\mathrm{m^3},
\qquad
1\,\mathrm{mL}=1\,\mathrm{cm^3}.
$$
Le litre est accepté pour utilisation avec l’IS. Il est pratique en laboratoire et dans les problèmes impliquant des solutions. Le mètre cube est pratique dans les formules où les longueurs sont exprimées en mètres.
:::

:::esempio{titolo="Volume d’un conteneur en millilitres"}
Un conteneur rectangulaire a des dimensions internes $8\,\mathrm{cm}$, $5\,\mathrm{cm}$ et $3\,\mathrm{cm}$. Son volume interne est
$$
V=8\cdot5\cdot3\,\mathrm{cm^3}=120\,\mathrm{cm^3}.
$$
Chaque centimètre cube correspond à un millilitre, donc la capacité est $120\,\mathrm{mL}$. En mètres cubes, le même volume est $1.20\cdot10^{-4}\,\mathrm{m^3}$. Les dimensions internes sont utilisées parce que la capacité se réfère à l’espace disponible pour le liquide. L’épaisseur des parois est exclue du calcul.
:::

:::esempio{titolo="Aire d’une figure dont les côtés sont exprimés dans des unités différentes"}
Une plaque rectangulaire a la base $0.4\,\mathrm{m}$ et la hauteur $50\,\mathrm{cm}$. Pour calculer l’aire en mètres carrés, exprimer les deux côtés en mètres. Comme $50\,\mathrm{cm}=0.50\,\mathrm{m}$, l’aire est $0.20\,\mathrm{m^2}$. Sinon, convertissez le premier côté en centimètres. Les côtés sont alors $40\,\mathrm{cm}$ et $50\,\mathrm{cm}$, et l’aire est $2000\,\mathrm{cm^2}$. Puisque un mètre carré contient dix mille centimètres carrés, $2000\,\mathrm{cm^2}$ égale à nouveau $0.20\,\mathrm{m^2}$. Ces deux méthodes illustrent la différence entre la conversion de chaque longueur et la conversion de la surface après le calcul.
:::

::::teorema{#potenze-unita titolo="Conversion d’une unité élevée à une puissance"}
Soient $u$ et $u'$ soient deux unités pour la même quantité, reliées par $1\,u=k\,u'$ avec $k>0$. Ensuite, pour chaque entier positif $n$,
$$
1\,u^n=k^n\,u'^n.
$$
Le cas $n=2$ s’applique aux aires et $n=3$ aux volumes. Par exemple, puisque $1\,\mathrm{mm}=10^{-3}\,\mathrm{m}$, nous avons $1\,\mathrm{mm^3}=(10^{-3})^3\,\mathrm{m^3}=10^{-9}\,\mathrm{m^3}$. Une baisse du volume $50\,\mathrm{mm^3}$ occupe donc $50\cdot10^{-9}\,\mathrm{m^3}=5\cdot10^{-8}\,\mathrm{m^3}$. Avec $n=3$ et $k=10$, nous obtenons également $1\,\mathrm{m^3}=10^3\,\mathrm{dm^3}=10^3\,\mathrm{L}$.

:::dimostrazione
Le symbole $u^n$ indique le produit des facteurs $n$, chacun étant égal à $u$. Substituer l’égalité $1\,u=k\,u'$ à chaque facteur donne
$$
1\,u^n=\underbrace{(k\,u')\cdot(k\,u')\cdots(k\,u')}_{n\ \text{Facteurs}}.
$$
La multiplication est commutative et associative, de sorte que les facteurs numériques et les unités peuvent être regroupés séparément. Le produit des nombres est $k^n$ et le produit des unités est $u'^n$, donc $1\,u^n=k^n\,u'^n$.
:::
::::

## Vitesse, masse volumique et débit

:::osservazione{#composte titolo="Conversion d’un quotient d’unités"}
Pour un mouvement dans une seule direction, la vitesse moyenne est le déplacement dans cette direction divisé par le temps écoulé. La masse volumique moyenne est divisée par le volume occupé. Le débit volumique moyen est le volume passant par une section transversale divisée par l’intervalle de temps. Dans les trois cas, l’unité a un numérateur et un dénominateur.

Pour changer d’unité au dénominateur, écrire le facteur de conversion de sorte que l’unité initiale du dénominateur se simplifie. Pour une vitesse en kilomètres par heure, multipliez par $1000\,\mathrm{m}$ divisé par $1\,\mathrm{km}$ et par $1\,\mathrm{h}$ divisé par $3600\,\mathrm{s}$. Les kilomètres et les heures s’annulent.
$$
\begin{aligned}
36\,\mathrm{km/h}
&=36\,\frac{\mathrm{km}}{\mathrm{h}}\cdot
\frac{1000\,\mathrm{m}}{1\,\mathrm{km}}\cdot
\frac{1\,\mathrm{h}}{3600\,\mathrm{s}}\\[6pt]
&=10\,\mathrm{m/s}.
\end{aligned}
$$
À une vitesse donnée, la distance parcourue en une heure est supérieure à la distance parcourue en une seconde. Les mètres sont cependant plus petits que les kilomètres. La valeur numérique finale dépend des deux facteurs, de sorte que la comparaison des unités de temps seule est insuffisante.
:::

:::esempio{titolo="Masse volumique pour une masse en grammes et un volume en millilitres"}
Un échantillon homogène de volume $30\,\mathrm{mL}$ a une masse $24\,\mathrm{g}$. Calculer d’abord sa masse volumique en grammes par centimètre cube, puisque $30\,\mathrm{mL}=30\,\mathrm{cm^3}$.
$$
\begin{aligned}
\rho&=\frac{24\,\mathrm{g}}{30\,\mathrm{cm^3}}\\[6pt]
&=0.8\,\mathrm{g/cm^3}\\[6pt]
&=0.8\cdot\frac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}}
=800\,\mathrm{kg/m^3}.
\end{aligned}
$$
Le rapport a la même signification si les deux mesures sont exprimées en kilogrammes et en mètres cubes dès le départ. Pour les échantillons de la même substance homogène dans les mêmes conditions, la masse et le volume sont directement proportionnels. La pente de la figure est le rapport de masse en grammes au volume en millilitres.

::grafico{f="0.8*x" xmin=0 xmax=51 ymin=0 ymax=46 nomi=",m (g)" punti="30,24" segmenti="0,24,30,24;30,0,30,24" etichette="48.9,-3.7,V;32,22,24 g" titolo="Le volume $V$ est en millilitres. Le point à $V=30\,\mathrm{mL}$ correspond à une masse de $24\,\mathrm{g}$. La pente donne la masse volumique."}
:::

:::esempio{titolo="Débit moyen déduit du volume recueilli"}
Dans $20\,\mathrm{s}$, un contenant collecte $500\,\mathrm{mL}$ de liquide. Le débit moyen est calculé sur le même intervalle de collecte.
$$
\begin{aligned}
Q&=\frac{500\cdot10^{-6}\,\mathrm{m^3}}{20\,\mathrm{s}}\\[6pt]
&=2.5\cdot10^{-5}\,\mathrm{m^3/s}.
\end{aligned}
$$
Le volume total et le temps de collecte sont suffisants pour trouver la moyenne. Pour déterminer si le débit était constant, nous devons savoir combien de liquide a traversé chaque sous-intervalle. La conversion des unités préserve la signification de la moyenne même lorsque le débit varie.
:::

:::osservazione{titolo="Quotients avec différentes unités de temps"}
Une valeur en mètres par minute peut être convertie en centimètres par seconde en multipliant par cent et en divisant par soixante. Par exemple, le mouvement à $3\,\mathrm{m/min}$ correspond à $300\,\mathrm{cm}$ par minute, ou $5\,\mathrm{cm/s}$. La même procédure s’applique à un débit en litres par minute. Un débit de $6\,\mathrm{L/min}$ est équivalent à $0.1\,\mathrm{L/s}$, ou $10^{-4}\,\mathrm{m^3/s}$. Le fait de maintenir une étape intermédiaire en litres par seconde permet de distinguer la conversion du temps de la conversion du volume.
:::

## Concentrations massique et molaire

:::definizione{#concentrazione titolo="Quantité de soluté par unité de volume final de solution"}
Une solution contient un ou plusieurs solutés dispersés dans un solvant. La **concentration massique** d’un soluté est le rapport de sa masse $m_{\mathrm{s}}$ au volume final $V$ de la solution. La **concentration molaire** est le rapport entre la quantité de substance $n$ du soluté et le même volume. Dans ces exercices, nous indiquons les deux concentrations par $c_m$ et $c$.
$$
c_m=\frac{m_{\mathrm{s}}}{V},
\qquad
c=\frac{n}{V}.
$$
Avec une masse en grammes, une quantité de substance dans les moles et un volume en litres, les unités respectives sont des grammes par litre et des moles par litre. Le volume se réfère à la solution entière après préparation. Le volume initial du solvant est une quantité différente et ne détermine pas en soi le volume final.
:::

:::esempio{titolo="Des grammes de soluté aux moles par litre"}
Une solution contient $6\,\mathrm{g}$ d’un soluté avec une masse molaire $\mathcal{M}=60\,\mathrm{g/mol}$ et a un volume final de $500\,\mathrm{mL}$. La masse molaire est la masse d’une mole d’une substance. La division de la masse par $\mathcal{M}$ donne $n$. Le volume doit être exprimé en litres pour obtenir la concentration dans les unités requises.
$$
\begin{aligned}
n&=\frac{6\,\mathrm{g}}{60\,\mathrm{g/mol}}=0.10\,\mathrm{mol}\\[6pt]
V&=500\,\mathrm{mL}=0.50\,\mathrm{L}\\[6pt]
c&=\frac{0.10\,\mathrm{mol}}{0.50\,\mathrm{L}}
=0.20\,\mathrm{mol/L}\\[6pt]
c_m&=\frac{6\,\mathrm{g}}{0.50\,\mathrm{L}}=12\,\mathrm{g/L}.
\end{aligned}
$$
Le calcul confirme la relation $c_m=\mathcal{M}c$. Multiplier les unités $\mathrm{g/mol}$ et $\mathrm{mol/L}$ laisse $\mathrm{g/L}$. Par conséquent, à une concentration de masse donnée, la concentration molaire dépend de la masse molaire du soluté.
:::

:::osservazione{titolo="Concentration massique et masse volumique de la solution"}
La concentration massique et la masse volumique peuvent être exprimées en grammes par litre. Le numérateur du premier ne contient que la masse du soluté en question. Le numérateur du second contient la masse totale de la solution. Par exemple, si un litre de solution a une masse $1020\,\mathrm{g}$ et contient $25\,\mathrm{g}$ de soluté, sa masse volumique est de $1020\,\mathrm{g/L}$ et sa concentration en masse est de $25\,\mathrm{g/L}$. L’unité montre que les deux sont des rapports masse/volume. Pour distinguer les deux quantités, indiquer la masse mesurée.
:::

## Dilutions et conservation du soluté

:::osservazione{#diluizione titolo="Quantité de soluté avant et après dilution"}
Dans une dilution, le solvant est ajouté à un échantillon. Si tous les sols considérés restent en solution et que leur quantité de substance est conservée, le montant initial $n_1=c_1V_1$ correspond au montant final $n_2=c_2V_2$. Les symboles $c_1$ et $V_1$ indiquent la concentration et le volume de l’échantillon initial. Les symboles $c_2$ et $V_2$ se réfèrent à la solution finale.
$$
c_1V_1=c_2V_2,
\qquad
c_2=c_1\frac{V_1}{V_2}.
$$
Le rapport des volumes est sans dimension lorsque les deux volumes sont exprimés dans la même unité. Si la concentration initiale est donnée en moles par litre, ce rapport peut encore être calculé avec les deux volumes en millilitres. Pour trouver la quantité de substance en multipliant la concentration et le volume, cependant, convertir le volume en litres.

Le chiffre indique un montant fixe de soluté $n=0.040\,\mathrm{mol}$ à des volumes différents. Passer de $0.10$ à $0.20\,\mathrm{L}$ réduit de moitié la concentration car le volume double.

::grafico{curve="t,0.04/t,0.05,0.47" xmin=0 xmax=0.52 ymin=-0.07 ymax=0.9 nomi="V,c (mol/L)" punti="0.1,0.4;0.2,0.2" segmenti="0.1,0,0.1,0.4;0,0.4,0.1,0.4;0.2,0,0.2,0.2;0,0.2,0.2,0.2" etichette="0.075,-0.055,0.10;0.175,-0.055,0.20;0.108,0.437,0.40;0.211,0.233,0.20" titolo="Le volume $V$ est en litres. Pour une quantité fixe de soluté, le produit $cV$ reste égal à $0.040\,\mathrm{mol}$."}
:::

:::esempio{titolo="Deux dilutions successives"}
Prendre $20\,\mathrm{mL}$ à une concentration de $0.80\,\mathrm{mol/L}$ et diluer jusqu’à $80\,\mathrm{mL}$. Ensuite, prenez $15\,\mathrm{mL}$ de la solution résultante et diluez ce deuxième échantillon à $60\,\mathrm{mL}$. À chaque étape, le soluté dans l’échantillon est conservé.
$$
\begin{aligned}
c_2&=0.80\,\mathrm{mol/L}\cdot\frac{20}{80}
=0.20\,\mathrm{mol/L}\\[6pt]
c_3&=0.20\,\mathrm{mol/L}\cdot\frac{15}{60}
=0.050\,\mathrm{mol/L}.
\end{aligned}
$$
Chaque dilution réduit la concentration à un quart de sa valeur précédente. Le produit des deux facteurs est un seizième, donc la concentration finale est un seizième de la concentration initiale. Le deuxième calcul utilise le $15\,\mathrm{mL}$ effectivement pris comme volume initial. Le $80\,\mathrm{mL}$ est utilisé uniquement pour trouver la concentration de la première solution diluée.
:::

:::attenzione
La phrase « diluer à $100\,\mathrm{mL}$ » spécifie le volume final de la solution. Un échantillon de $20\,\mathrm{mL}$ dilué à $100\,\mathrm{mL}$ a un cinquième de sa concentration initiale. Si l’on ajoute $100\,\mathrm{mL}$ de solvant et que l’on suppose que les volumes sont additifs, le volume final est $120\,\mathrm{mL}$ et le rapport devient un sixième. Lorsque des volumes de liquides sont ajoutés, l’additivité doit être une hypothèse du modèle.
:::

## Analyse dimensionnelle des formules

:::osservazione{#dimensioni titolo="Dimensions des produits, des quotients et des sommes"}
La dimension d’une quantité décrit sa nature physique indépendamment de l’unité choisie. Nous écrivons $M$ pour la dimension de la masse, $L$ pour la longueur et $T$ pour le temps. Le symbole $[X]$ indique la dimension de la quantité $X$. Si $v$ est une vitesse et $a$ une accélération, le rapport longueur/temps donne $[v]=LT^{-1}$. Le rapport d’un changement de vitesse à un intervalle de temps donne $[a]=LT^{-2}$.

Dans un produit, multipliez les dimensions des facteurs. Dans un quotient, divisez les dimensions. Les quantités ne peuvent être ajoutées que si les termes ont la même dimension. Avant d’ajouter leurs valeurs numériques, les exprimer en unités compatibles. Par exemple, un déplacement d’un mètre peut être ajouté à un déplacement de cinquante centimètres après que les deux ont été exprimés dans la même unité.
:::

:::esempio{titolo="Vérification de la formule de déplacement"}
Pour un mouvement le long d’une droite à accélération constante, le déplacement $s$ pendant un intervalle de temps $t$ est $s=v_0t+\dfrac12at^2$, où $v_0$ est la vitesse initiale. Le nombre $\dfrac12$ est sans dimension. Vérifier les termes séparément.
$$
\begin{aligned}
[v_0t]&=LT^{-1}\cdot T=L\\[6pt]
\left[\frac12at^2\right]&=LT^{-2}\cdot T^2=L.
\end{aligned}
$$
Les deux termes sont des longueurs. Pour voir le rôle du carré, considérez un objet avec $v_0=0$ et $a=2\,\mathrm{m/s^2}$. À $t=3\,\mathrm{s}$, le déplacement est $9\,\mathrm{m}$. La relation quadratique signifie que le doublement du temps à la même accélération quadruple le déplacement.

::grafico{f="x^2" xmin=0 xmax=4.7 ymin=0 ymax=21 nomi="t,s (m)" punti="1,1;2,4;3,9;4,16" segmenti="2,0,2,4;4,0,4,16" titolo="Le temps $t$ est en secondes. En partant du repos avec l’accélération $2\,\mathrm{m/s^2}$, augmentant le temps de deux à quatre secondes, le déplacement est quadruple."}
:::

:::attenzione
La cohérence dimensionnelle est une condition nécessaire. Deux formules avec des coefficients numériques différents peuvent passer le même contrôle. Par exemple, les côtés droit de $s=at^2$ et $s=\dfrac12at^2$ ont tous deux une dimension $L$. Pour le mouvement à partir du repos à une accélération constante, le coefficient est $\dfrac12$. Il découle de l’équation du mouvement et ne peut être déterminé par une seule analyse dimensionnelle.
:::

:::esempio{titolo="Dimension de la raideur d’un ressort"}
Dans le modèle linéaire du ressort, l’intensité de la force de rappel $F$ et la valeur absolue de l’allongement $\ell$ vérifient $F=k\ell$. La quantité $k$ indique la constante du ressort. La force a la dimension $MLT^{-2}$ car elle est le produit de la masse et de l’accélération. L’équation donne
$$
[k]=\frac{[F]}{[\ell]}=\frac{MLT^{-2}}{L}=MT^{-2}.
$$
Une unité pour $k$ est le newton par mètre. Comme $1\,\mathrm{N}=1\,\mathrm{kg\,m/s^2}$, diviser un newton par un mètre donne un kilogramme par seconde au carré. Le calcul à l’aide d’unités SI confirme le résultat dimensionnel.
:::

:::esempio{titolo="Pression et force par unité de surface"}
Une force de norme $F$ agit perpendiculairement à une surface de l’aire $A$. La pression moyenne est de $p=\dfrac{F}{A}$. Comme $[F]=MLT^{-2}$ et $[A]=L^2$, il s’ensuit que $[p]=ML^{-1}T^{-2}$. Un pascal est donc un newton par mètre carré. Par exemple, une force de $12\,\mathrm{N}$ sur une aire de $6\,\mathrm{cm^2}$ exerce une pression moyenne de $20\,000\,\mathrm{Pa}$. Cette valeur est obtenue en divisant $12$ par $6\cdot10^{-4}$ car le facteur de conversion de surface doit être appliqué avant la division. La dimension de la pression est également celle de $\rho gh$, avec masse volumique $\rho$, accélération $g$, et différence de hauteur $h$. En effet, $ML^{-3}\cdot LT^{-2}\cdot L=ML^{-1}T^{-2}$. Cette égalité explique pourquoi une augmentation de pression hydrostatique peut être ajoutée à une pression initiale.
:::

## Grandeurs intensives et extensives

:::definizione{#intensive-estensive titolo="Effet de la quantité de matériel"}
Une quantité est **étendue** si elle est additive sur des sous-systèmes disjoints. Lorsque deux parties du même matériau sont combinées, la masse totale est la somme de leurs masses. La quantité d’un soluté particulier est un additif si le soluté est conservé pendant le mélange. Une quantité est **intensive** si sa valeur reste la même lorsqu’une partie de la même substance homogène est prise dans les mêmes conditions. La masse volumique d’un échantillon homogène en équilibre à température fixe en est un exemple.

Pour un échantillon homogène de masse $m$ et de volume $V$, une partie occupant une fraction $f$ du volume a une masse $fm$. La masse volumique de la portion est
$$
\rho_{\mathrm{portion}}=\frac{fm}{fV}=\frac{m}{V}=\rho,
\qquad 0<f\leq 1.
$$
La masse et le volume de la portion changent dans la même proportion. Leur rapport conserve sa valeur. La concentration se comporte de la même manière lorsqu’une partie d’une solution homogène est prise.
:::

:::esempio{titolo="Prise d’un échantillon et comparaison des concentrations"}
Une solution homogène de volume $300\,\mathrm{mL}$ contient $0.12\,\mathrm{mol}$ de soluté. Un échantillon de $75\,\mathrm{mL}$ représente le quart du volume. Puisque le soluté est distribué uniformément, l’échantillon contient un quart de la quantité initiale, ou $0.030\,\mathrm{mol}$.
$$
\begin{aligned}
c_{\mathrm{solution}}
&=\frac{0.12\,\mathrm{mol}}{0.300\,\mathrm{L}}
=0.40\,\mathrm{mol/L}\\[6pt]
c_{\mathrm{échantillon}}
&=\frac{0.030\,\mathrm{mol}}{0.075\,\mathrm{L}}
=0.40\,\mathrm{mol/L}.
\end{aligned}
$$
Les points de la figure sont sur la même droite. Le rapport entre la coordonnée verticale et la coordonnée horizontale est la pente et représente la concentration dans les deux parties.

::grafico{f="0.4*x" xmin=0 xmax=0.4 ymin=-0.014 ymax=0.17 nomi="V,n (mol)" punti="0.075,0.03;0.3,0.12" segmenti="0.075,0,0.075,0.03;0.3,0,0.3,0.12" etichette="0.052,-0.011,0.075;0.281,-0.011,0.300;0.083,0.023,0.030;0.307,0.109,0.120" titolo="Le volume $V$ est en litres. Lorsqu’un échantillon est prélevé sur une solution homogène, le volume et la quantité de soluté diminuent dans la même proportion."}
:::

:::osservazione{titolo="Mélange de solutions et pondération par le volume"}
Lorsque deux solutions du même soluté sont mélangées et que le volume final est connu, trouvez la concentration finale en divisant la quantité totale de soluté par ce volume. Si les volumes sont additifs et que le soluté est conservé, la formule est
$$
c_{\mathrm{final}}=\frac{c_1V_1+c_2V_2}{V_1+V_2}.
$$
Il s’agit d’une moyenne pondérée des deux concentrations. Une plus grande partie contribue donc davantage au résultat. Le mélange de $100\,\mathrm{mL}$ à $0.20\,\mathrm{mol/L}$ avec $300\,\mathrm{mL}$ à $0.60\,\mathrm{mol/L}$ donne $0.020\,\mathrm{mol}+0.180\,\mathrm{mol}=0.200\,\mathrm{mol}$ de soluté. Le volume final est $0.400\,\mathrm{L}$ et la concentration est $0.50\,\mathrm{mol/L}$. La valeur se situe entre les concentrations initiales et est plus proche de la concentration de la plus grande partie.
:::

::::teorema{#miscela-compresa titolo="La concentration du mélange est comprise entre les concentrations initiales"}
Deux solutions du même soluté ont des volumes $V_1>0$ et $V_2>0$ et des concentrations $c_1\leq c_2$. Si les solutions sont mélangées, les volumes sont additifs et le soluté est conservé, la concentration finale satisfait
$$
c_1\leq c_{\mathrm{final}}\leq c_2,
\qquad
\frac{c_{\mathrm{final}}-c_1}{c_2-c_{\mathrm{final}}}=\frac{V_2}{V_1}\quad (c_1<c_2).
$$
Ce résultat permet de vérifier les calculs du mélange. Une valeur en dehors de l’intervalle $[c_1,c_2]$ indique une erreur dans les quantités de soluté ou les volumes. Le mélange de $100\,\mathrm{mL}$ à $0.20\,\mathrm{mol/L}$ avec $300\,\mathrm{mL}$ à $0.60\,\mathrm{mol/L}$ donne $0.50\,\mathrm{mol/L}$. Les différences par rapport aux concentrations initiales sont de $0.30$ et $0.10\,\mathrm{mol/L}$. Leur rapport $3$ est égal à $\dfrac{300}{100}$.

:::dimostrazione
Soustraire $c_1$ de la concentration finale, en exprimant $c_1$ avec le dénominateur $V_1+V_2$.
$$
\begin{aligned}
c_{\mathrm{final}}-c_1
&=\frac{c_1V_1+c_2V_2-c_1(V_1+V_2)}{V_1+V_2}\\[6pt]
&=\frac{V_2\,(c_2-c_1)}{V_1+V_2}.
\end{aligned}
$$
Les volumes sont positifs et $c_2-c_1\geq0$, donc la différence est supérieure ou égale à zéro et $c_{\mathrm{final}}\geq c_1$. La même procédure donne
$$
c_2-c_{\mathrm{final}}=\frac{V_1\,(c_2-c_1)}{V_1+V_2}\geq0,
$$
donc $c_{\mathrm{final}}\leq c_2$. Si $c_1<c_2$, le rapport des deux différences est $\dfrac{V_2}{V_1}$ parce que le facteur $\dfrac{c_2-c_1}{V_1+V_2}$ s’annule. Il s’ensuit que la concentration finale est plus proche de la concentration de la solution avec le volume plus important.
:::
::::
