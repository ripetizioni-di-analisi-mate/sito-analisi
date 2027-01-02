---
titolo: "Mesures, incertitudes et vecteurs"
sommario: "Convertir des unités, calculer une masse volumique, vérifier l’homogénéité d’une formule et encadrer une mesure. Déterminer les composantes d’un vecteur et calculer des produits de vecteurs."
---

## Grandeurs et unités

:::definizione{#unita titolo="Mesure d’une grandeur"}
Une **grandeur physique** est une propriété mesurable d’un corps, comme une longueur, une masse ou une durée, dont on peut reproduire la mesure en obtenant le même résultat. La mesurer consiste à la comparer à une **unité de mesure**, grandeur de même nature choisie comme référence. La notation $\ell=2.40\,\mathrm{m}$ signifie que la longueur $\ell$ vaut $2.40$ fois un mètre. La même longueur est $240\,\mathrm{cm}$, car un mètre contient $100$ centimètres. La valeur numérique change, mais le produit de cette valeur par l’unité décrit la même longueur.

Dans le **Système international** (SI), adopté dans le monde scientifique, les unités de longueur, de masse et de temps sont le mètre ($\mathrm m$), le kilogramme ($\mathrm{kg}$) et le second ($\mathrm s$). Une grandeur est dite **composée** lorsque son unité résulte d’une combinaison d’autres unités, comme l’aire en $\mathrm{m^2}$ ou la vitesse en $\mathrm{m/s}$. Pour changer d’unité, on applique le **facteur de conversion**, c’est-à-dire le nombre par lequel on multiplie, à chacune des unités qui la composent. Un centimètre carré est la surface d’un carré avec le côté $1\,\mathrm{cm}=10^{-2}\,\mathrm m$. L’aire d’un carré étant le produit de la longueur d’un côté par elle-même, le facteur apparaît deux fois.
$$
1\,\mathrm{cm^2}=(10^{-2}\,\mathrm m)^2=10^{-4}\,\mathrm{m^2}.
$$
Pour le centimètre cube, le côté apparaît trois fois, donc une troisième puissance est utilisée, donnant $1\,\mathrm{cm^3}=(10^{-2})^3\,\mathrm{m^3}=10^{-6}\,\mathrm{m^3}$. Le **litre** est le volume d’un cube avec $1\,\mathrm{dm}=10\,\mathrm{cm}$, donc $1\,\mathrm L=10^3\,\mathrm{cm^3}$.

Une vitesse en kilomètres par heure ($\mathrm{km/h}$) est une longueur en kilomètres divisée par une heure en heures. Pour convertir en mètres par seconde, $1\,\mathrm{km}=1000\,\mathrm{m}$ est remplacé par le numérateur et $1\,\mathrm{h}=3600\,\mathrm{s}$ par le dénominateur.
$$
1\,\mathrm{km/h}=\frac{1000\,\mathrm m}{3600\,\mathrm s}=\frac{5}{18}\,\mathrm{m/s}.
$$
Ainsi, la valeur de $\mathrm{km/h}$ est multipliée par $\dfrac{5}{18}$. Pour revenir de $\mathrm{m/s}$ à $\mathrm{km/h}$, un multiplie par la **réciproque** $\dfrac{18}{5}=3.6$. Par exemple $20\,\mathrm{m/s}=20\cdot3.6\,\mathrm{km/h}=72\,\mathrm{km/h}$, parce que $20\,\mathrm m$ toutes les secondes est l’équivalent de $72\,\mathrm{km}$ en une heure.
:::

:::esempio{#densita-grafico titolo="Masse volumique et graphique de la masse en fonction du volume"}
Un matériau est **homogène** lorsqu’il a la même composition dans chaque partie. Pour un matériau homogène, la masse $m$ est **directement proportionnel** au volume $V$, c’est-à-dire que le doublement du volume double également la masse, et le rapport $\dfrac mV$ reste constant. Ce rapport constant, le **coefficient de proportionnalité**, est la **masse volumique** $\rho$ (la lettre grecque « rho »).
$$
\rho=\frac mV.
$$
Avec $m=0.540\,\mathrm{kg}$ et $V=200\,\mathrm{cm^3}$, le volume est d’abord converti en mètres cubes, $V=200\cdot10^{-6}\,\mathrm{m^3}=2.00\cdot10^{-4}\,\mathrm{m^3}$, puis la division est effectuée.
$$
\rho=\frac{0.540\,\mathrm{kg}}{2.00\cdot10^{-4}\,\mathrm{m^3}}=2700\,\mathrm{kg/m^3}.
$$
Si la masse est exprimée en grammes et en volume en centimètres cubes, le même rapport est $\dfrac{540\,\mathrm g}{200\,\mathrm{cm^3}}=2.70\,\mathrm{g/cm^3}$. Les deux unités diffèrent par un facteur de $1000$, parce que $1\,\mathrm{g/cm^3}=\dfrac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}}=1000\,\mathrm{kg/m^3}$.

Dans le graphique, le volume $V$ est sur l’axe horizontal et la masse $m$ sur l’axe vertical, et chaque point est un échantillon du matériau. La **pente** de la droite est l’augmentation de $m$ divisée par l’augmentation correspondante de $V$, donc c’est exactement $\rho$, qui dans le chiffre est $2.7\,\mathrm{g/cm^3}$. Si le bilan pèse le matériau à l’intérieur d’un conteneur, il enregistre également la masse du conteneur, appelé **Tarie**, et la droite ne commence plus à l’origine. La **Intercepter**, c’est-à-dire la valeur de $m$ à $V=0$, est la tare, qui dans la figure est $100\,\mathrm g$. En un seul point, le rapport $\dfrac mV$ inclut également le conteneur, comme à $200\,\mathrm{cm^3}$, où $\dfrac{640}{200}=3.2\,\mathrm{g/cm^3}$. La pente entre deux points donne encore la masse volumique du matériau, parce que soustrayant les deux masses annule la tare commune, et $\dfrac{640-100}{200-0}=2.7\,\mathrm{g/cm^3}$.
:::

::grafico{f="2.7*x;2.7*x+100" xmin=0 xmax=220 ymin=0 ymax=720 nomi="V (cm³),m (g)" punti="0,100,pieno;200,540,pieno;200,640,pieno" legenda="\text{échantillon};\text{échantillon+récipient}" titolo="La tare de 100 g déplace la droite vers le haut tout en laissant sa pente inchangée."}

:::esempio{titolo="Masse volumique d’un mélange de deux liquides"}
Nous versons $80\,\mathrm{cm^3}$ d’un liquide avec densité $0.8\,\mathrm{g/cm^3}$ et $20\,\mathrm{cm^3}$ d’un liquide avec densité $1.2\,\mathrm{g/cm^3}$. Supposons qu’aucune masse ne soit perdue et que le volume final soit la somme des volumes versés. Les masses sont obtenues à partir de $m=\rho V$ et sont $0.8\cdot80\,\mathrm g=64\,\mathrm g$ et $1.2\cdot20\,\mathrm g=24\,\mathrm g$. Le mélange a donc la masse $m=88\,\mathrm g$ et le volume $V=100\,\mathrm{cm^3}$, ce qui donne
$$
\rho=\frac{88\,\mathrm g}{100\,\mathrm{cm^3}}=0.88\,\mathrm{g/cm^3}.
$$
Cette valeur est une **moyenne pondérée** des deux densités, dans lesquelles chacune compte en proportion de son volume. Le premier liquide occupe $\dfrac{80}{100}=\dfrac45$ du volume, de sorte que la densité finale est plus proche de sa densité que celle du second liquide. Si les deux volumes étaient égaux, le résultat serait leur **moyenne arithmétique** $\dfrac{0.8+1.2}{2}=1.0\,\mathrm{g/cm^3}$. Une valeur intermédiaire ne peut à elle seule distinguer un mélange d’un seul liquide de même densité.
:::

## Puissances de dix et vérification des formules

:::osservazione{#dimensioni titolo="Notation scientifique et dimensions"}
**Notation scientifique** écrit un nombre non nul dans la forme $a\cdot10^n$, où le **coefficient** $a$ satisfait $1\leq |a|<10$ et l’**exposant** $n$ est un entier. Par exemple $0.002=2\cdot10^{-3}$. Pour multiplier deux facteurs, les coefficients sont multipliés et les exposants ajoutés, parce que $10^p\cdot10^q=10^{p+q}$.
$$
(2.0\cdot10^{-3})(3.0\cdot10^5)=(2.0\cdot3.0)\cdot10^{-3+5}=6.0\cdot10^2.
$$
Dans une division, les coefficients sont divisés et les exposants soustraits. Pour une somme, les deux termes sont d’abord écrits avec la même puissance avant d’ajouter les coefficients.

Le **dimensions** d’une quantité indique sur quel **quantités fondamentales** il dépend. Ici, il s’agit de la longueur, de la masse et du temps, indiqués par $L$, $M$ et $T$, et les crochets sont lus comme suit : « dimension de ». Une vitesse est une longueur divisée par un temps et une accélération est une vitesse divisée par un temps, de sorte que
$$
[v]=\frac{L}{T}=LT^{-1},\qquad [a]=\frac{LT^{-1}}{T}=LT^{-2}.
$$
Le **Contrôle dimensionnel** utilise le fait que seules des quantités de même dimension peuvent être ajoutées. Dans le modèle $x=x_0+v_0t+\dfrac12 at^2$, $x$ est la position, $x_0$ la position initiale, $v_0$ la vitesse initiale (l’inscription $0$ indique l’instant initial) et $a$ l’accélération. Chaque **terme** de la somme a la dimension $L$, comme le montrent les calculs $[v_0t]=LT^{-1}\cdot T=L$ et $[at^2]=LT^{-2}\cdot T^2=L$. La vérification fonctionne également lorsque la formule contient des paramètres inconnus. Si $x=kt^2$, le produit $kt^2$ est une longueur, donc $[k]=LT^{-2}$, ce qui signifie que l’unité SI de $k$ est $\mathrm{m/s^2}$.

La pente d’un graphique est une augmentation verticale divisée par une augmentation horizontale, de sorte que son unité est l’unité de l’axe vertical divisée par celle de l’axe horizontal. Un graphique de $x$ en fonction de $t$ a une pente en $\mathrm{m/s}$, c’est-à-dire une vitesse. Un graphique vitesse-temps a plutôt une pente en $\dfrac{\mathrm{m/s}}{\mathrm s}=\mathrm{m/s^2}$, c’est-à-dire une accélération. La zone sous un graphique vitesse-temps est calculée comme hauteur temps base, donc son unité est $\mathrm{m/s}\cdot\mathrm{s}=\mathrm{m}$ et c’est une longueur.
:::

:::attenzione{titolo="Les limites de l’analyse dimensionnelle"}
Les dimensions excluent, par exemple, $x=x_0+v_0$ si $v_0$ est une vitesse, parce que cette formule ajoute une longueur et une vitesse. L’expression $x=x_0+at^2$, par contre, passe la vérification dimensionnelle, car $at^2$ est une longueur. Pour un départ à partir du repos avec accélération constante, le déplacement réel est $\dfrac12at^2$. Les unités sont d’accord dans les deux cas, de sorte que le coefficient numérique, $1$ ou $\dfrac12$, ne suit pas les dimensions et est déterminé par la loi physique.
:::

:::esempio{titolo="Aire algébrique et déplacement"}
En mouvement unidimensionnel, la vitesse tombe de $4\,\mathrm{m/s}$ à zéro pendant le premier $2\,\mathrm s$, puis atteint $-2\,\mathrm{m/s}$ à $3\,\mathrm s$. Le signe moins indique un mouvement dans la direction opposée. La pente constante est $\dfrac{-2-4}{3}\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}$. Le **déplacement** est le changement de position, la position finale moins la position initiale, et il correspond à la zone entre le graphique et l’axe temporel, avec un signe plus au-dessus de l’axe et un signe moins au-dessous. Les deux triangles donnent
$$
\frac{2\cdot4}{2}\,\mathrm m=+4\,\mathrm m,\qquad -\frac{1\cdot2}{2}\,\mathrm m=-1\,\mathrm m.
$$
L’ajout de ces signes donne le déplacement $(4-1)\,\mathrm m=3\,\mathrm m$. La position finale est la position initiale plus le déplacement. La **distance parcourue** est la longueur de l’ensemble du chemin, vers l’avant et vers l’arrière, de sorte que les normes des zones, c’est-à-dire leurs valeurs sans signe, sont ajoutées, donnant $(4+1)\,\mathrm m=5\,\mathrm m$.

::grafico{linee="0,4 3,-2" area="4-2*x;0;0;2|0;4-2*x;2;3" segmenti="3,0,3,-2" punti="0,4,pieno;2,0,pieno;3,-2,pieno" xmin=0 xmax=3.6 ymin=-3 ymax=5 nomi="t (s),v (m/s)" titolo="La section au-dessous de l’axe contribue à −1 m au déplacement."}
:::

## Mesures répétées et incertitude

:::definizione{#incertezze titolo="Valeur mesurée et intervalle d’incertitude"}
La notation $\ell=(12.4\pm0.1)\,\mathrm{cm}$ (lire « plus ou moins ») donne un **estimation centrale** de $12.4\,\mathrm{cm}$ et un intervalle de valeurs possibles de $12.4-0.1=12.3$ à $12.4+0.1=12.5\,\mathrm{cm}$. Le numéro $0.1\,\mathrm{cm}$ est l’**incertitude absolue** $\Delta\ell$ (la lettre grecque $\Delta$ est « delta ») et est exprimé dans les mêmes unités que la longueur. Sa valeur dépend de trois éléments.
- Le **Résolution** de l’instrument, c’est-à-dire le plus petit changement lisible.
- Le **étalonnage**, c’est-à-dire la façon dont l’instrument est ajusté par rapport à une référence connue.
- Le **Étendue** des mesures, c’est-à-dire combien de lectures répétées diffèrent les unes des autres.

L’incertitude est la marge utilisée pour déclarer le résultat, et elle peut être plus grande que la résolution.

Pour les lectures $x_1,x_2,\ldots,x_n$ de la même quantité, où le **sous-titre** indique les lectures $n$, l’estimation centrale est la **moyenne arithmétique** $\bar x$ (lire la « barre x »), c’est-à-dire la somme des lectures divisées par leur nombre.
$$
\bar x=\frac{x_1+x_2+\cdots+x_n}{n}.
$$
Si l’exercice utilise la **demi-fourchette**, la moitié de la distance entre la plus grande lecture $x_{\max}$ et la plus petite $x_{\min}$ est calculée, c’est-à-dire $\dfrac{x_{\max}-x_{\min}}2$. Le centre de l’intervalle entre les extrêmes, la **Moyenne**, est à la place $\dfrac{x_{\max}+x_{\min}}2$. Pour les lectures $10.0$, $10.0$ et $10.6\,\mathrm{cm}$,
$$
\bar x=\frac{10.0+10.0+10.6}{3}\,\mathrm{cm}=\frac{30.6}{3}\,\mathrm{cm}=10.2\,\mathrm{cm},\qquad \frac{10.6+10.0}{2}\,\mathrm{cm}=10.3\,\mathrm{cm}.
$$
Les deux estimations concordent lorsque la distribution des relevés est de **symétrique**, c’est-à-dire lorsque les relevés sont disposés de la même manière au-dessus et au-dessous du centre.

Pour couvrir chaque lecture avec un intervalle symétrique centré sur la moyenne, on utilise la plus grande des deux distances entre la moyenne et les extrêmes. Dans l’exemple, ces distances sont $10.2-10.0=0.2\,\mathrm{cm}$ et $10.6-10.2=0.4\,\mathrm{cm}$, donc la marge est $0.4\,\mathrm{cm}$. La demi-intervalle $\dfrac{10.6-10.0}{2}\,\mathrm{cm}=0.3\,\mathrm{cm}$ couvre chaque lecture lorsqu’elle est centrée sur le point médian des extrêmes, parce que l’intervalle $(10.3\pm0.3)\,\mathrm{cm}$ s’étend de $10.0$ à $10.6\,\mathrm{cm}$. La figure montre les mêmes valeurs en millimètres, avec la moyenne et le point médian dans les deux rangées supérieures.

::grafico{punti="100,1,pieno;100,2,pieno;106,1,pieno;102,3,pieno;103,4,pieno" etichette="102.16,3.1,Moyenne;103.16,4.1,Moyenne" xmin=99 xmax=107 ymin=0 ymax=5 nomi="ℓ (mm),ligne" titolo="Les deux points à 100 mm représentent deux lectures égales. Les deux estimations diffèrent de 1 mm."}

L’**incertitude relative** $\varepsilon$ (la lettre grecque « epsilon ») est l’incertitude absolue divisée par la valeur absolue de l’estimation centrale.
$$
\varepsilon=\frac{\Delta x}{|\bar x|}.
$$
C’est **sans dimension**, c’est-à-dire un nombre pur sans unité, parce que numérateur et dénominateur ont la même unité. Il est significatif pour une estimation centrale non nulle, car la division par zéro n’est pas possible. Pour une mesure $(20.0\pm0.2)\,\mathrm{cm}$, il s’agit de $\dfrac{0.2}{20.0}=0.010$, ou, en multipliant par $100$, $1.0\%$ (**Pourcentage d’incertitude**). Cette fraction sert à comparer les mesures à différentes échelles. L’incertitude est généralement arrondie à un ou deux **chiffres significatifs**, comptée à partir du premier chiffre non nul ($0.16$ en a deux). L’estimation centrale est écrite à la même décimale que le chiffre final de l’incertitude, comme dans $(18.00\pm0.16)\,\mathrm{cm}$ ou $(18.0\pm0.2)\,\mathrm{cm}$.
:::

:::esempio{#compatibilita titolo="Intervalles avec un point commun"}
Deux mesures sont **compatible** lorsque leurs intervalles ont au moins une valeur en commun. Les valeurs $(24.0\pm0.3)\,\mathrm{cm}$ et $(24.5\pm0.2)\,\mathrm{cm}$ ont les intervalles $[23.7;\,24.3]\,\mathrm{cm}$ et $[24.3;\,24.7]\,\mathrm{cm}$, où les crochets indiquent que les paramètres sont inclus. Les deux intervalles partagent la valeur $24.3\,\mathrm{cm}$. Dans le modèle d’intervalle, les deux mesures sont donc compatibles, même si leurs centres diffèrent. Le critère est équivalent à la comparaison de la séparation des centres, $24.5-24.0=0.5\,\mathrm{cm}$, avec la somme des incertitudes, $0.3+0.2=0.5\,\mathrm{cm}$, parce que les intervalles se touchent ou se chevauchent lorsque la séparation ne dépasse pas la somme. Si la procédure introduit la même erreur d’étalonnage dans toutes les lectures, même deux intervalles de chevauchement peuvent être déplacés de la valeur réelle.
:::

::grafico{linee="23.7,1 24.3,1;24.3,2 24.7,2" segmenti="24.3,0,24.3,2" punti="23.7,1,pieno;24.3,1,pieno;24.3,2,pieno;24.7,2,pieno" etichette="23.66,0.57,23.7;24.26,0.57,24.3;24.64,0.57,24.7" xmin=23.55 xmax=24.85 ymin=-0.25 ymax=2.8 nomi="ℓ (cm),lecture" titolo="Les segments n’ont qu’une valeur commune, 24,3 cm"}

:::esempio{titolo="Une lecture à charge nulle révèle le décalage"}
Une échelle fixe sans charge indique $3\,\mathrm g$ au lieu de zéro. Cette **décaissé** est une erreur **systématique**, la même chose pour chaque pesée. La même échelle indique $83\,\mathrm g$ pour un échantillon et $115\,\mathrm g$ pour un deuxième échantillon. Supposons que le décalage soit **additif**, c’est-à-dire qu’il ajoute à la masse réelle et constante sur cette plage de charge. Pour estimer les masses individuelles, $3\,\mathrm g$ est soustrait de chaque lecture.
$$
(83-3)\,\mathrm g=80\,\mathrm g,\qquad (115-3)\,\mathrm g=112\,\mathrm g.
$$
La différence de masse est toujours de $32\,\mathrm g$ lorsque les valeurs sont utilisées directement, de $(115-83)\,\mathrm g=32\,\mathrm g$, parce que le terme d’étalonnage commun apparaît dans les deux et annule dans la soustraction. La répétition de la pesée peut affiner l’estimation de la propagation, alors que la moyenne contient encore le décalage. L’estimation du décalage commun nécessite de comparer la lecture avec une masse de référence connue, ici zéro.
:::

## Propagation de l’incertitude

:::teorema{#propagazione titolo="Estimation au premier ordre dans le cas le plus défavorable"}
Lorsque seuls les intervalles de deux mesures $x=x_0\pm\Delta x$ et $y=y_0\pm\Delta y$ sont connus, avec les valeurs centrales $x_0$ et $y_0$, une marge conservatrice, c’est-à-dire la marge la plus défavorable, peut être calculée sans supposer que les erreurs annulent.

Dans la somme $z=x+y$, la plus grande variation de $x_0+y_0$ se produit pour deux erreurs du même signe, car la plus grande valeur est $(x_0+\Delta x)+(y_0+\Delta y)=(x_0+y_0)+(\Delta x+\Delta y)$. Dans la différence $x-y$, le cas extrême utilise plutôt des erreurs opposées, car la plus grande valeur est $(x_0+\Delta x)-(y_0-\Delta y)=(x_0-y_0)+(\Delta x+\Delta y)$. Dans les deux cas, la marge maximale est de $\Delta x+\Delta y$, ce qui ajoute les incertitudes absolues. Si les mesures utilisent le même calibrage et comportent des erreurs **corrélé**, c’est-à-dire des erreurs liées l’une à l’autre, la connaissance de ce lien peut réduire la marge effective. Par exemple, un décalage commun aux deux mesures annule la différence.

Pour un produit $A=xy$, chaque mesure est écrite comme valeur centrale plus une erreur, $x=x_0+\delta x$ et $y=y_0+\delta y$. La lettre $\delta$ (case inférieure « delta ») indique l’erreur réelle, dont la valeur absolue n’excède pas $\Delta x$ ou $\Delta y$. Élargir le produit donne
$$
A=x_0y_0+y_0\,\delta x+x_0\,\delta y+\delta x\,\delta y.
$$
Le terme $\delta x\,\delta y$ est le produit de deux petites erreurs, donc il est beaucoup plus petit que les autres. Il est appelé terme **deuxième ordre** et est négligé, c’est pourquoi l’estimation est appelée **premier ordre**. La marge relative estimée est la différence entre $A-x_0y_0$ et $|x_0y_0|$.
$$
\frac{\Delta A}{|A_0|}\simeq\frac{\Delta x}{|x_0|}+\frac{\Delta y}{|y_0|},
$$
où $A_0=x_0y_0$ et le symbole $\simeq$ sont lus « approximativement égal à ». Dans un produit, les incertitudes relatives s’ajoutent donc.

Pour un quotient $q=\dfrac{x}{y}$, avec $x_0\ne0$ et $|y_0|\gg\Delta y$ (le symbole $\gg$ est « beaucoup plus grand que »), les deux contributions relatives ajoutent dans l’estimation du premier ordre du pire cas. Pour les valeurs positives, le rapport augmente si le numérateur augmente ou si le dénominateur diminue, de sorte que le pire cas combine le numérateur le plus grand avec le plus petit dénominateur. Si l’intervalle du dénominateur comprend zéro, le rapport peut devenir aussi grand qu’on le veut et cette règle ne peut donner un intervalle fini.
:::

:::esempio{titolo="Estimer la masse volumique à partir des valeurs extrêmes"}
Soit $m=(200\pm2)\,\mathrm{g}$ et $V=(80\pm1)\,\mathrm{cm^3}$. Comme tous les paramètres sont positifs, la masse volumique est la plus petite avec la plus petite masse et le plus grand volume, et la plus grande avec la plus grande masse et le plus petit volume.
$$
\rho_{\min}=\frac{198}{81}\,\mathrm{g/cm^3}\simeq2.444\,\mathrm{g/cm^3},\qquad \rho_{\max}=\frac{202}{79}\,\mathrm{g/cm^3}\simeq2.557\,\mathrm{g/cm^3}.
$$
L’intervalle est d’environ $2.444$ à $2.557\,\mathrm{g/cm^3}$. L’estimation du premier ordre du pire cas commence par la valeur **nominal**, c’est-à-dire celle calculée à partir des valeurs centrales, $\dfrac{200}{80}\,\mathrm{g/cm^3}=2.50\,\mathrm{g/cm^3}$, et ajoute les incertitudes relatives.
$$
\frac{2}{200}+\frac{1}{80}=1\%+1.25\%=2.25\%.
$$
La marge est donc de $2.25\%$ de $2.50\,\mathrm{g/cm^3}$, environ $0.056\,\mathrm{g/cm^3}$. Les paramètres exacts se situent au-dessous de $0.056$ et au-dessus de $0.057\,\mathrm{g/cm^3}$ de la valeur nominale, une légère asymétrie que l’estimation du premier ordre néglige.

| Affaire | Masse (g) | Volume (cm³) | Densité (g/cm³) |
| --- | --- | --- | --- |
| Minimum | 198 | 81 | 2.444 |
| Nominal | 200 | 80 | 2.500 |
| Maximum | 202 | 79 | 2.557 |

Dans la figure, le rectangle contient toutes les paires possibles de volume et de masse.

::grafico{poligoni="79,198 81,198 81,202 79,202" punti="81,198,pieno;80,200,pieno;79,202,pieno" etichette="79.09,202.22,Maximum;80.46,197.58,Minimum" xmin=78.5 xmax=82 ymin=197 ymax=203 nomi="V (cm³),m (g)" titolo="Les extrêmes de densité se produisent aux coins opposés du rectangle de mesure."}
:::

:::esempio{titolo="Une petite différence entre deux longueurs"}
Deux marques ont des coordonnées le long d’un axe $(50.2\pm0.2)\,\mathrm{cm}$ et $(49.9\pm0.2)\,\mathrm{cm}$. Pour estimer la **distance signée**, c’est-à-dire la distance avec un signe indiquant la marque qui vient en premier, la seconde coordonnée est soustraite de la première. La valeur centrale est $(50.2-49.9)\,\mathrm{cm}=0.3\,\mathrm{cm}$. Si seulement les deux intervalles sont connus, le plus petit résultat possible vient de la plus petite première coordonnée et de la plus grande seconde, et le plus grand résultat de la plus grande première coordonnée et de la plus petite seconde.
$$
d_{\min}=(50.0-50.1)\,\mathrm{cm}=-0.1\,\mathrm{cm},\qquad d_{\max}=(50.4-49.7)\,\mathrm{cm}=0.7\,\mathrm{cm}.
$$
L’intervalle contient zéro, de sorte que les mesures ne permettent pas d’établir l’ordre des marques le long de l’axe. Chaque incertitude relative est inférieure à $1\%$, car $\dfrac{0.2}{49.9}\simeq0.4\%$. La différence $0.3\,\mathrm{cm}$, cependant, est comparable à la somme des incertitudes absolues, $0.4\,\mathrm{cm}$. Si les deux coordonnées partagent la même erreur additive d’origine, cette erreur s’annule dans la soustraction avant l’estimation de la marge restante.
:::

## Composantes d’un vecteur

:::definizione{#componenti titolo="Norme, direction et sens"}
Une quantité **scalaire** est décrite par un seul nombre avec son unité, telle qu’une masse ou un intervalle de temps. Le déplacement est un **vecteur** parce que la direction du mouvement est importante, et $5\,\mathrm m$ nord mène à un point différent de $5\,\mathrm m$ est. Un vecteur est représenté par une flèche.
- La **norme** est la longueur de la flèche et est écrit avec la lettre sans la flèche, $A$ pour le vecteur $\vec A$.
- La **direction** est la droite qui suit le mouvement.
- Le **sens** est le côté vers lequel la flèche pointe le long de cette droite.

Avec des axes cartésiens fixes perpendiculaires les uns aux autres, le vecteur est spécifié par ses deux **composantes** $A_x$ et $A_y$, c’est-à-dire par son **projections signées** sur les axes. La projection sur un axe est le segment entre les pieds perpendiculaires à l’axe tiré de la queue et de la tête, avec un signe plus s’il pointe dans la direction positive de l’axe et un signe moins autre. Pour un vecteur non nul, l’angle $\theta$ (la lettre grecque « theta ») est mesuré à partir de l’axe $x$ positif **dans le sens antihoraire**, c’est-à-dire en face des mains d’une horloge. Les composants sont les jambes d’un triangle droit avec hypoténuse $A$. Le cosinus d’un angle aigu est la jambe adjacente divisée par l’hypoténuse et la sinus est la jambe opposée divisée par l’hypoténuse, de sorte que les deux premières formules tiennent ; la troisième est le théorème de Pythagore.
$$
A_x=A\cos\theta,\qquad A_y=A\sin\theta,\qquad A=\sqrt{A_x^2+A_y^2}.
$$
Au-delà de $90^\circ$ sinus et cosinus peuvent être négatifs et donner le signe des composants, comme dans $\cos120^\circ=-\dfrac12$.

Les composants ont les mêmes unités que la norme. Un élément négatif pointe en face de la direction positive de son axe. Les signes des composants indiquent lequel des quatre **quadrants** pointe dans le sens antihoraire, numéroté en haut à droite. Si les composantes sont $-3\,\mathrm{m}$ et $4\,\mathrm{m}$, la norme est $\sqrt{(-3)^2+4^2}\,\mathrm m=\sqrt{25}\,\mathrm m=5\,\mathrm{m}$ et le vecteur pointe dans le deuxième quadrant. L’angle de référence aigu $\alpha$ (« alpha ») entre la flèche et l’axe $x$ satisfait à $\tan\alpha=\dfrac43$, où la tangente est la jambe opposée divisée par la jambe adjacente, de sorte que $\alpha\simeq53.1^\circ$. La flèche pointe à gauche, de sorte que l’angle de l’axe positif de $x$ est $180^\circ-\alpha$, environ $126.9^\circ$.

Un vecteur **gratuit** est spécifié uniquement par norme, direction et sens, de sorte que déplacer la queue de sa flèche sans changer sa longueur et son orientation laisse les composantes inchangés. Pour un déplacement de $P=(x_1,y_1)$ à $Q=(x_2,y_2)$, les coordonnées sont soustraites dans l’ordre final moins initial, donnant $\overrightarrow{PQ}=(x_2-x_1,\;y_2-y_1)$. Le déplacement inverse modifie les signes des deux composants. La norme reste la même.
:::

::grafico{vettori="0,0,-3,4,A" segmenti="-3,0,-3,4;0,4,-3,4" xmin=-5 xmax=4 ymin=-1 ymax=5.5 nomi="x (m),y (m)" uguale=1 titolo="Le vecteur a une composante horizontal négatif et une composante vertical positif."}

:::osservazione{#assi-ruotati titolo="Axes obtenus par rotation"}
Si la nouvelle axe $x'$ (lisez « x prime ») fait un angle $\phi$ (la lettre grecque « ph ») avec l’axe $x$ d’origine, mesuré dans le sens antihoraire, le nouveau composante horizontale est trouvé en projetant le vecteur sur $x'$. Par exemple, le vecteur $(5,0)\,\mathrm{N}$, où $\mathrm N$ est le newton, l’unité de force, a les composantes $(0,-5)\,\mathrm{N}$ après une rotation des axes dans le sens antihoraire $90^\circ$. En effet, $x'$ pointe le long de l’ancien $y$, perpendiculaire au vecteur, et $y'$ pointe en face de l’ancien $x$. Sa norme reste $5\,\mathrm{N}$. Pour un plan incliné, l’axe $x'$ est choisi parallèlement au plan, car un élément est alors parallèle à la **contrainte**, c’est-à-dire la surface sur laquelle le corps se déplace, et les calculs deviennent plus simples.

Un **vecteur unitaire** est un vecteur de norme $1$, qui indique seulement une direction et un sens. Les vecteurs unitaires des nouveaux axes ont des composantes $(\cos\phi,\sin\phi)$ et $(-\sin\phi,\cos\phi)$ dans les axes d’origine. La nouvelle projection est le **produit scalaire** du vecteur avec le vecteur unitaire, c’est-à-dire la somme des produits des composantes correspondants.

$$
\begin{aligned}
A_{x'}&=A_x\cos\phi+A_y\sin\phi\\[6pt]
A_{y'}&=-A_x\sin\phi+A_y\cos\phi.
\end{aligned}
$$

Une rotation des axes **dans le sens horaire** correspond à un angle négatif $\phi$. Pour $\phi=-90^\circ$, nous avons $\cos\phi=0$ et $\sin\phi=-1$, donc $A_{x'}=-A_y$ et $A_{y'}=A_x$. Par exemple, le vecteur $(5,-12)\,\mathrm N$ devient $(12,5)\,\mathrm N$.

Pour $\vec A=(0,5)\,\mathrm m$ et une rotation des axes avec $\cos\phi=\dfrac45$ et $\sin\phi=\dfrac35$, c’est-à-dire $\phi\simeq36.9^\circ$, les formules donnent
$$
A_{x'}=0\cdot\frac45+5\cdot\frac35=3\,\mathrm m,\qquad A_{y'}=-0\cdot\frac35+5\cdot\frac45=4\,\mathrm m.
$$
La figure montre les deux projections sur les axes inclinés.

::grafico{vettori="0,0,0,5,A" segmenti="0,5,2.4,1.8;0,5,-2.4,3.2" punti="2.4,1.8,pieno;-2.4,3.2,pieno" riferimento="0,0,36.8699,4.6,x′,y′" xmin=-4 xmax=5 ymin=-1 ymax=6 nomi="x (m),y (m)" uguale=1 titolo="Les guides en tirets sont perpendiculaires à leurs axes pivotants respectifs."}
:::

:::esempio{titolo="Changement d’axes dans le plan"}
Un vecteur $\vec A=(6,8)\,\mathrm m$ a une norme $\sqrt{6^2+8^2}\,\mathrm m=\sqrt{100}\,\mathrm m=10\,\mathrm m$. Les axes sont tournés dans le sens antihoraire $90^\circ$. La nouvelle direction positive $x'$ pointe le long de l’ancienne direction $y$, donc $A_{x'}=8\,\mathrm m$. La nouvelle direction positive $y'$ pointe en face de l’ancienne direction $x$, donc $A_{y'}=-6\,\mathrm m$. Les valeurs absolues des projections sont échangées, tandis que les signaux dépendent des directions des nouveaux axes. Pour vérifier le résultat on calcule $\sqrt{8^2+(-6)^2}\,\mathrm m=10\,\mathrm m$. La rotation de la flèche dans le sens antihoraire de $90^\circ$ avec les axes fixés donnerait plutôt les composants $(-8,6)\,\mathrm m$. Les deux opérations décrivent des situations géométriques différentes, car dans le premier les axes changent et dans le second le vecteur change.
:::

## Sommes et produits

:::teorema{#operazioni titolo="Opérations sur vecteurs"}
En outre **de la tête à la queue**, le deuxième déplacement commence là où se termine le premier. La **résultante** $\vec R=\vec A+\vec B$ s’étend de la queue de départ à la tête finale, et ses composantes sont trouvés en ajoutant l’axe par axe.
$$
R_x=A_x+B_x,\qquad R_y=A_y+B_y.
$$
Pour $\vec A=(3,1)\,\mathrm{m}$ et $\vec B=(-1,3)\,\mathrm{m}$, le résultat est $\vec R=(3-1,\;1+3)\,\mathrm m=(2,4)\,\mathrm{m}$, donc $R=\sqrt{2^2+4^2}\,\mathrm{m}=\sqrt{20}\,\mathrm{m}\simeq4.47\,\mathrm m$. La norme du résultat ne peut dépasser la somme des grandeurs, qui est la longueur du chemin le long des deux segments. La norme est égale à $A+B$ lorsque les vecteurs sont parallèles au même sens (**dans la même direction**), et elle est plus petite, égale à la différence des normes, lorsqu’ils sont parallèles aux sens opposés (**dans des directions opposées**).

Le **produit scalaire** de deux vecteurs est un nombre. Dans un plan **orthonormé**, c’est-à-dire avec des axes perpendiculaires et la même unité sur les deux, on calcule en multipliant les composantes sur le même axe et en ajoutant les produits, et il égale également le produit des normes et le cosinus de l’angle $\theta$ entre les deux vecteurs.
$$
\vec A\cdot\vec B=A_x B_x+A_y B_y=AB\cos\theta.
$$
Par exemple, les vecteurs $(-3,4)$ et $(4,3)$ de la deuxième figure ont le produit scalaire $(-3)\cdot4+4\cdot3=0$. Si $\vec B$ est non nul, diviser par $B$ donne la projection signée de $\vec A$ le long de $\vec B$, c’est-à-dire $A\cos\theta$. Pour les vecteurs non nuls, les normes sont positives, donc le signe du produit est celui de $\cos\theta$. Le produit est positif si l’angle compris est inférieur à $90^\circ$, zéro à un angle droit (vecteurs perpendiculaires) et négatif si l’angle est supérieur à $90^\circ$. Le vecteur nul a également un produit zéro point avec chaque vecteur, mais son angle avec une autre direction n’est pas défini. Le produit scalaire donne également la norme du résultat, parce que $R^2=\vec R\cdot\vec R=A^2+B^2+2\vec A\cdot\vec B=A^2+B^2+2AB\cos\theta$. Pour les vecteurs perpendiculaires, le dernier terme est zéro et le théorème de Pythagore est récupéré.

Dans un système **droitier**, avec $x$ à droite et $y$ vers le haut, l’axe $z$ sort de la page vers le spectateur. Dans le plan $xy$, le **produit vectoriel** $\vec A\times\vec B$ est un vecteur le long de $z$, avec un composant
$$
(\vec A\times\vec B)_z=A_x B_y-A_y B_x.
$$
La **règle de droite** détermine son orientation. Si les doigts de la main droite se croisent de $\vec A$ à $\vec B$, le pouce pointe le long du produit, de sorte que le composant est positif lorsque le virage de $\vec A$ à $\vec B$ est dans le sens antihoraire. La norme du produit est $AB|\sin\theta|$. Si les deux vecteurs représentent des longueurs, c’est la zone du parallélogramme qui a les deux vecteurs comme côtés. Ceci suit, car $B|\sin\theta|$ est la hauteur au-dessus de la base $A$. Le produit scalaire utilise la projection parallèle $B\cos\theta$. Le composant transversal $B\sin\theta$ apparaît dans le produit vectoriel et dans le calcul de **couple**, qui mesure l’effet de rotation de la force. Deux vecteurs parallèles ont un produit de croisement zéro, car pour eux $\sin\theta=0$.
:::

::grafico{vettori="0,0,3,1,A;3,1,2,4,B;0,0,2,4,R" xmin=-1 xmax=5 ymin=-1 ymax=5 nomi="x (m),y (m)" uguale=1 titolo="Le vecteur résultant relie l’origine à l’extrémité du dernier vecteur"}

::grafico{vettori="0,0,-3,4,A;0,0,4,3,B" xmin=-5 xmax=5 ymin=-1 ymax=5 uguale=1 titolo="Les vecteurs sont perpendiculaires parce que leur produit scalaire est zéro"}

:::esempio{#proiezione-orientata titolo="Projection et travail négatif"}
Le **travail** $W$ fait par une force constante pendant un déplacement est le produit scalaire $W=\vec F\cdot\vec s$. Il est mesuré en joules, avec $1\,\mathrm J=1\,\mathrm N\cdot\mathrm m$. Une force $\vec F=(-2,5)\,\mathrm{N}$ agit pendant un déplacement $\vec s=(3,0)\,\mathrm{m}$. Le produit scalaire est
$$
\vec F\cdot\vec s=(-2)\cdot3+5\cdot0=-6\,\mathrm{J}.
$$
Comme $s=3\,\mathrm m$, la projection de la force le long du déplacement est $\dfrac{\vec F\cdot\vec s}{s}=\dfrac{-6}{3}\,\mathrm N=-2\,\mathrm{N}$. La composante verticale peut affecter d’autres aspects du mouvement, mais ne contribue pas au travail ici parce qu’il n’y a pas de déplacement vertical. Le signe négatif indique que la force a une projection opposée au déplacement.

::grafico{vettori="0,0,-2,5,F;0,0,-2,0,Fₓ" segmenti="-2,0,-2,5" etichette="0.42,0.6,sens de s →" xmin=-3 xmax=4 ymin=-1 ymax=6 nomi="Fₓ (N),Fᵧ (N)" uguale=1 titolo="L’axe horizontal positif pointe le long de l’art. La projection de force pointe vers la gauche."}
:::

:::esempio{titolo="Aire et ordre des vecteurs"}
Pour $\vec A=(3,0)\,\mathrm m$ et $\vec B=(1,2)\,\mathrm m$,
$$
(\vec A\times\vec B)_z=(3\cdot2-0\cdot1)\,\mathrm{m^2}=+6\,\mathrm{m^2}.
$$
Le composant est positif parce que le virage de $\vec A$ à $\vec B$ est dans le sens antihoraire. La révision de l’ordre change le composant en $(\vec B\times\vec A)_z=(1\cdot0-2\cdot3)\,\mathrm{m^2}=-6\,\mathrm{m^2}$. La zone géométrique reste $6\,\mathrm{m^2}$, car elle utilise la norme et égale la base $3\,\mathrm m$ fois la hauteur $2\,\mathrm m$ dans la figure.

::grafico{poligoni="0,0 3,0 4,2 1,2" vettori="0,0,3,0,A;0,0,1,2,B" segmenti="1,0,1,2" xmin=-1 xmax=5 ymin=-1 ymax=3.8 nomi="x (m),y (m)" uguale=1 titolo="La base de 3 m et la hauteur de 2 m donnent une surface de 6 m²."}
:::
