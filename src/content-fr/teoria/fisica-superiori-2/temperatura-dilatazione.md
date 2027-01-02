---
titolo: "Température et dilatation thermique"
sommario: "Étudier l’équilibre thermique, convertir une température d’une échelle à une autre et lire un thermomètre. Calculer la dilatation linéique, surfacique ou volumique d’un corps."
---

## Équilibre thermique

:::definizione{#equilibrio titolo="Comparaison des états thermiques"}
La **température** d’un corps est la grandeur qui indique à quel point ce corps est chaud ou froid. On la mesure à l’aide d’un thermomètre. La **Chaleur** est l’énergie transférée d’un corps à un autre en raison d’une différence de température. Elle se mesure en joules ($\mathrm J$).

Deux corps échangent de la chaleur s’ils sont en contact ou séparés par une paroi qui laisse passer la chaleur, par exemple une tôle métallique. Une paroi qui ne laisse pas passer la chaleur est dite **isolante**. Un système est **isolé** lorsqu’il n’échange pas d’énergie avec son environnement. Si deux corps d’un système isolé ont initialement des températures différentes, la chaleur passe d’elle-même, c’est-à-dire **spontanément**, du corps le plus chaud au corps le plus froid. Les deux corps sont en **équilibre thermique** lorsque le transfert de chaleur net cesse et que leurs températures sont égales. Deux corps séparés par une paroi isolante n’échangent pas de chaleur, même si leurs températures sont différentes. Dans ce cas, l’absence de transfert ne suffit donc pas à établir l’égalité des températures.

Le **principe zéro de la thermodynamique** énonce que si deux corps sont chacun en équilibre thermique avec un même troisième corps, ils sont en équilibre thermique entre eux. En pratique, le troisième corps est un thermomètre. Si un thermomètre indique $36\,{}^\circ\mathrm C$ dans une tasse puis la même valeur dans une bouteille, la tasse et la bouteille sont donc à la même température, même sans avoir été mises en contact.

Le corps dont on mesure la température s’appelle l’**échantillon**. La lecture du thermomètre est la température de l’échantillon lorsque deux conditions sont réunies. Le thermomètre a atteint l’équilibre avec l’échantillon. De plus, le thermomètre échange si peu de chaleur que la température de l’échantillon reste presque inchangée. Cela se produit si la **Capacité thermique** du thermomètre, c’est-à-dire l’énergie nécessaire pour le réchauffer d’un degré, est faible par rapport à celui de l’échantillon. Un **capteur** très lourd et froid, c’est un thermomètre électronique, immergé dans une petite gouttette, prend une quantité appréciable de chaleur de la gouttette. Il refroidit donc la gouttelette et lit la température finale de la gouttelette et du capteur ensemble.
:::

:::esempio{titolo="L’indication se rapproche d’une valeur constante"}
Un capteur initialement à $20\,{}^\circ\mathrm C$ est immergé dans un réservoir tenu à $40\,{}^\circ\mathrm C$. Après quelques secondes, il lit $35\,{}^\circ\mathrm C$. La différence entre la température du réservoir et celle du capteur est toujours de $5$ degrés, c’est-à-dire de $5\,\mathrm K$ (le kelvin, $\mathrm K$, est l’unité de température du Système international d’unités, et une différence d’un degré Celsius égale un kelvin). Le capteur est plus froid que le réservoir, donc il reçoit toujours de l’énergie et sa lecture continue de monter. Si le réservoir reste à température constante, la lecture idéale se rapproche de $40\,{}^\circ\mathrm C$.

Dans le graphique, la lecture commence à $20\,{}^\circ\mathrm C$, augmente de plus en plus lentement et s’approche de la droite $40\,{}^\circ\mathrm C$. La valeur du réservoir est enregistrée lorsque la lecture cesse de changer.

::grafico{f="40-20*exp(-x/4)" punti="0,20,pieno" xmin=0 xmax=24 ymin=15 ymax=45 nomi="t (s),T (°C)" asintoti="y=40" titolo="Un cours possible de la lecture. La droite à 40 °C indique la température du réservoir."}
:::

:::osservazione
La température décrit l’état thermique d’un corps et est mesurée en kelvins. La chaleur décrit un transfert d’énergie et est mesurée en joules. Un petit morceau de métal chaud transfère la chaleur dans une casserole d’eau tiède même s’il contient beaucoup moins de matière, car la direction du transfert dépend seulement des températures.

L’**énergie interne** d’un corps est l’énergie totale des particules qui le composent. Elle dépend de la température, mais aussi de la masse et du matériau. Un bain et une tasse d’eau à $40\,{}^\circ\mathrm C$ sont en équilibre thermique, mais le bain a une énergie interne beaucoup plus grande, car il contient beaucoup plus de particules. Le calcul de la quantité d’énergie transférée nécessite donc d’autres informations, telles que les masses et les capacités thermiques.
:::

## Degrés Celsius et kelvins<span id="celsius-et-kelvin"></span>

:::definizione{#scale titolo="Température absolue"}
Sur le zéro **Échelle Celsius** est la température de la glace de fusion et $100\,{}^\circ\mathrm C$ est approximativement la température de l’eau bouillante, à la pression atmosphérique. Sur l’échelle **Échelle absolue** ou Kelvin, l’unité est la **kelvin** ($\mathrm K$) et zéro est **zéro absolu**, c’est-à-dire la température la plus basse possible. Aucun corps n’a une température plus basse, donc une température dans les kelvins n’est jamais négative.

Soit $t_C$ indique la valeur numérique de la température sur l’échelle Celsius, exprimée en degrés Celsius, et $T$ sa valeur sur l’échelle absolue, exprimée en kelvins. La lettre $C$ écrite sous la droite, appelée **sous-titre**, fait référence à l’échelle Celsius. Les conversions entre valeurs numériques sont
$$
T=t_C+273.15,\qquad t_C=T-273.15.
$$
La constante $273.15$ est la distance entre les deux zéros. Par exemple, $0\,{}^\circ\mathrm C$ correspond à $273.15\,\mathrm K$, alors que $0\,\mathrm K$ correspond à $-273.15\,{}^\circ\mathrm C$. Les températures absolues sont écrites avec le symbole $\mathrm K$ sans signe de degré, comme dans $300\,\mathrm K$.
:::

::::teorema{#intervalli titolo="Équivalence des intervalles de température"}
Le **changement de température** est la température finale moins la température initiale, $\Delta T=T_f-T_i$. La lettre grecque $\Delta$ (capital *delta*) indique un changement, et les sous-titres $i$ et $f$ représentent la valeur initiale et la valeur finale. Si $\Delta T>0$ le corps se réchauffe, si $\Delta T<0$ il se refroidit.

Une augmentation d’un degré Celsius est une augmentation d’un kelvin. Par conséquent, pour calculer $\Delta T$, nous pouvons soustraire les deux valeurs en degrés Celsius ou les deux valeurs en kelvins, à condition que les deux soient sur la même échelle. Par exemple, un changement de $-8\,{}^\circ\mathrm C$ à $12\,{}^\circ\mathrm C$ est $12-(-8)=20\,\mathrm K$.

Dans le graphique de $T$ contre $t_C$, les points marqués sont $20$ à l’horizontale et $20$ à l’horizontale. La droite a donc **pente** $1$ (la pente est l’augmentation verticale divisée par l’augmentation horizontale) et répond à l’axe vertical à $273.15\,\mathrm K$.

:::dimostrazione
Écrire les deux températures dans les kelvins en utilisant la formule de conversion et soustraire-les :
$$
\begin{aligned}
\Delta T&=(t_{C,f}+273.15)-(t_{C,i}+273.15)\\[6pt]
        &=t_{C,f}-t_{C,i}.
\end{aligned}
$$
Le nombre $273.15$ apparaît une fois avec un signe plus et une fois avec un signe moins, donc les termes constants annulent. L’équivalence s’applique donc aux intervalles, alors que les valeurs numériques de la même température diffèrent de $273.15$.
:::
::::

::grafico{f="x+273.15" punti="-20,253.15,pieno;0,273.15,pieno;20,293.15,pieno" xmin=-30 xmax=30 ymin=240 ymax=308 nomi="t_C (°C),T (K)" titolo="Les points marqués sont espacés de 20 unités le long des deux axes. L’interception verticale est de 273,15 K."}

:::attenzione
Un rapport de température n’a de signification physique que si des valeurs absolues sont utilisées. Le passage de $10\,{}^\circ\mathrm C$ à $20\,{}^\circ\mathrm C$ augmente la température de $10\,\mathrm K$. Le rapport $\dfrac{20}{10}=2$ suggère que la température a doublé. Dans les kelvins, les deux températures sont $283.15\,\mathrm K$ et $293.15\,\mathrm K$, et le rapport des deux valeurs absolues est $\dfrac{293.15}{283.15}\simeq1.035$ (le symbole $\simeq$ est «approximativement égal à»). La température absolue augmente donc d’environ $3.5\%$.
:::

:::esempio{#taratura-termometro titolo="Étalonnage d’un capteur avec deux références"}
À **étalonné** un instrument signifie associer la valeur réelle à chacune de ses lectures, en utilisant des échantillons dont la température est connue. Un capteur retourne une valeur $r$ en **Divisions d’échelle**, qui est en marque sur son échelle. Entre deux températures de référence, supposons que la lecture suit la relation affine $r=at_C+b$. Le graphique d’une relation **Affine** est une droite, dans laquelle $a$ est la pente, c’est-à-dire les divisions supplémentaires par degré, et $b$ est le terme constant, c’est-à-dire la lecture à $0\,{}^\circ\mathrm C$. Pour déterminer $a$ et $b$, laissez le capteur atteindre l’équilibre dans chaque bain, puis enregistrez la température et la lecture en tant que paire.

| Bain ou échantillon | Température (°C) | Lecture (dip.) |
| --- | ---: | ---: |
| Référence à froid | 0 | 6 |
| Référence à chaud | 100 | 86 |
| Échantillon | à trouver | 46 |

La référence à froid est $0\,{}^\circ\mathrm C$. Substituer $t_C=0$ dans la relation donne $r=b$, donc $b=6$. Entre les deux références, la lecture augmente de divisions $86-6=80$ tandis que la température augmente de degrés $100$, donc de divisions $a=\dfrac{80}{100}=0.80$ par degré. Pour trouver la température de l’échantillon, soustrayez d’abord le terme constant de la lecture de l’échantillon et divisez-le par la pente.
$$
t_C=\dfrac{46-6}{0.80}=50.
$$
L’échantillon est à $50\,{}^\circ\mathrm C$. La valeur de $r$ est à mi-chemin entre $6$ et $86$, de sorte que le point correspondant se situe à mi-chemin entre les deux températures de référence. Une troisième mesure à une température connue, prise dans l’intervalle, vérifie si l’instrument suit réellement une droite.

Prendre une différence de lectures supprime $b$ et conserve le facteur $a$. Un changement de division $\Delta r$ correspond donc à $\Delta T=\dfrac{\Delta r}{a}$. Pour la même raison, une **erreur zéro**, qui déplace toutes les lectures de la même quantité, ne change pas les différences. Si un thermomètre lit toujours $2\,{}^\circ\mathrm C$ au-dessus de la valeur réelle, les valeurs $14\,{}^\circ\mathrm C$ et $23\,{}^\circ\mathrm C$ correspondent toujours à une augmentation réelle de $9\,\mathrm K$. Pour corriger une seule lecture, d’autre part, l’erreur est supprimée, de sorte que la vraie température est $14-2=12\,{}^\circ\mathrm C$.
::grafico{f="0.8*x+6" xmin=-7 xmax=108 ymin=0 ymax=95 punti="0,6,pieno;50,46,pieno;100,86,pieno" segmenti="0,46,50,46;50,0,50,46" nomi="t_C (°C),r (div.)" titolo="La lecture de 46 est à mi-chemin entre les références et correspond à 50 °C"}
:::

## Dilatation linéaire

:::teorema{#lineare titolo="La variation de la longueur"}
Lorsqu’un corps se réchauffe, ses dimensions augmentent habituellement. Ce phénomène s’appelle **dilatation thermique**. Considérer une tige **non entraînés**, c’est-à-dire une tige dont les extrémités ne sont pas fixées, c’est-à-dire **uniforme**, qui est faite du même matériau à chaque point, et qui a la même température tout au long. Soit $L_0$ indiquer sa longueur initiale (l’inscription $0$ indique la valeur initiale) et $\Delta T$ la variation de température. Pour les petites déformations, c’est-à-dire lorsque la tige change de longueur par une petite fraction, et pour un coefficient d’expansion $\alpha$ qui est approximativement constant sur l’intervalle, le changement de longueur $\Delta L=L-L_0$ est
$$
\Delta L\simeq\alpha L_0\Delta T,\qquad L\simeq L_0(1+\alpha\Delta T).
$$
La lettre grecque $\alpha$ (*alpha*) est le **coefficient d’expansion linéaire** du matériel. L’extension est donc **directement proportionnel** à la fois à $L_0$ et à $\Delta T$, c’est-à-dire double si $L_0$ double ou si $\Delta T$ double.

Le **changement relatif** $\dfrac{\Delta L}{L_0}$ est le changement divisé par la longueur initiale. La division de la formule par $L_0$ donne $\dfrac{\Delta L}{L_0}\simeq\alpha\Delta T$, donc le coefficient $\alpha$ est la variation relative de la longueur par kelvin. Le changement relatif n’a pas d’unité, car il s’agit d’un rapport de deux longueurs. Par conséquent, l’unité de $\alpha$ est $\mathrm{K^{-1}}$, qui est lue «kelvin à moins un» et signifie «par kelvin».

Si $\alpha>0$, qui est le cas le plus courant, le refroidissement donne $\Delta T<0$ et produit une contraction, avec $\Delta L<0$. Certains matériaux ont du $\alpha<0$ dans certaines gammes de températures, et dans ces gammes le réchauffement les rend plus courts. Si les extrémités sont fixées, la **contrainte**, c’est-à-dire tout ce qui empêche le mouvement, s’oppose à l’expansion et les forces internes se lèvent dans la tige. L’équation donne alors le changement que la tige non contrainte montrerait à la même température.
:::

:::esempio{titolo="Trouver le coefficient à partir de deux mesures"}
En $20\,{}^\circ\mathrm C$ la tige mesure $1.0000\,\mathrm m$. À $70\,{}^\circ\mathrm C$, elle mesure $1.0006\,\mathrm m$. Par conséquent, $\Delta T=70-20=50\,\mathrm K$ et $\Delta L=1.0006-1.0000=0.0006\,\mathrm m$. La division de l’expansion fractionnelle par l’intervalle de température donne
$$
\alpha\simeq \frac{0.0006\,\mathrm m}{1.0000\,\mathrm m\cdot50\,\mathrm K}
=1.2\cdot10^{-5}\,\mathrm{K^{-1}}.
$$
Dans le graphique $\Delta L$, on trouve des millimètres. La droite passe par l’origine et par le point $A$, dont les coordonnées sont $50\,\mathrm K$ et $0.6\,\mathrm{mm}$, de sorte que sa pente est $\dfrac{0.6}{50}=0.012\,\mathrm{mm}$ par kelvin. Cette pente est égale à $\alpha L_0$, donc $\alpha$ est obtenu en divisant la pente par la longueur initiale exprimée en millimètres, $\dfrac{0.012}{1000}=1.2\cdot10^{-5}\,\mathrm{K^{-1}}$.

Si l’instrument ne résout que des millimètres entiers, c’est-à-dire qu’il a des divisions d’un millimètre, les deux longueurs sont séparées par moins d’une division à échelle et l’instrument ne peut pas les distinguer. Pour estimer le coefficient avec précision, l’expérience peut utiliser une tige plus longue, qui s’étend davantage, ou un dispositif qui résout les changements plus petits.

::grafico{f="0.012*x" punti="50,0.6,pieno,A" xmin=-14 xmax=56 ymin=-0.2 ymax=0.9 nomi="ΔT (K),ΔL (mm)" titolo="La pente est de 0,012 mm par kelvin. Diviser-le par la longueur initiale en millimètres pour obtenir le coefficient."}
:::

:::esempio{#tratti-temperature titolo="Une tige avec deux zones de température"}
Une tige libre est constituée de deux sections du même matériau, avec $\alpha=2\cdot10^{-5}\,\mathrm{K^{-1}}$, placé **en série**, qui est l’une après l’autre le long de la même droite. La première section est longue $0.60\,\mathrm m$ et se réchauffe uniformément par $40\,\mathrm K$. La seconde est longue $1.40\,\mathrm m$ et se réchauffe par $10\,\mathrm K$. Dans ce modèle, la région de transition entre les deux sections est négligée. La longueur totale est la somme des longueurs des sections, de sorte que l’extension totale est la somme de leurs extensions individuelles. La factorialisation du facteur commun $\alpha$ donne
$$
\begin{aligned}
\Delta L
&\simeq \alpha\big[(0.60\,\mathrm m)(40\,\mathrm K)
                 +(1.40\,\mathrm m)(10\,\mathrm K)\big]\\[6pt]
&=0.00076\,\mathrm m=0.76\,\mathrm{mm}.
\end{aligned}
$$
La somme $(0.60)(40)+(1.40)(10)$ est égale à $24+14=38\,\mathrm{m\,K}$. La division de la longueur totale de $2.00\,\mathrm m$ donne une augmentation moyenne de la température pondérée de $19\,\mathrm K$, c’est-à-dire une moyenne dans laquelle chaque section compte en proportion de sa longueur. Les deux sections ont des longueurs différentes, de sorte que la moyenne simple de $40$ et $10\,\mathrm K$, qui est $25\,\mathrm K$, leur donnerait un poids égal et surestimerait l’extension, ce qui l’amènerait à $1.00\,\mathrm{mm}$.
::grafico{linee="0,40 0.6,40;0.6,10 2,10" segmenti="0.6,0,0.6,40" punti="0,40,pieno;2,10,pieno" xmin=0 xmax=2.2 ymin=0 ymax=47 nomi="x (m),ΔT (K)" etichette="0.06,43,Section 1;0.95,14,Section 2;0.56,2.5,0.60 m" titolo="La section plus chaude est également plus courte. La moyenne tient compte de la longueur de chaque section"}
:::

:::esempio{#coefficiente-intervallo titolo="Comparaison de deux intervalles pour le même matériau"}
Une tige libre est $2.00\,\mathrm m$ longue à $20\,{}^\circ\mathrm C$ et s’étend par $0.40\,\mathrm{mm}$ entre $20$ et $40\,{}^\circ\mathrm C$. Entre $40$ et $80\,{}^\circ\mathrm C$ il s’étend par un autre $0.96\,\mathrm{mm}$. La **pente moyenne** sur un intervalle est l’extension divisée par la hausse de température. En se référant aux deux changements à la même longueur initiale, la pente moyenne est de $\dfrac{0.40}{20}=0.020\,\mathrm{mm/K}$ dans le premier intervalle et de $\dfrac{0.96}{40}=0.024\,\mathrm{mm/K}$ dans le second. La division par $2000\,\mathrm{mm}$ donne des coefficients moyens de $1.0\cdot10^{-5}\,\mathrm{K^{-1}}$ et $1.2\cdot10^{-5}\,\mathrm{K^{-1}}$.

Les deux augmentations ajoutent à $1.36\,\mathrm{mm}$. L’extension de la première pente sur tout $60\,\mathrm K$ donnerait $0.020\cdot60=1.20\,\mathrm{mm}$. La différence de $0.16\,\mathrm{mm}$ est comparée à l’**incertitude** des mesures, c’est la plus grande erreur que l’instrument puisse faire. Si cette différence est appréciable par rapport à l’incertitude, les données exigent des pentes différentes pour les deux intervalles. De même, si les points mesurés de $\Delta L$ contre $\Delta T$ forment une courbe, un seul coefficient ne décrit que bien les intervalles étroits. Une pente moyenne déterminée à partir de deux points décrit l’intervalle entre ces points. L’utiliser ailleurs nécessite de vérifier que le matériau se comporte de la même façon. Si le capteur de déplacement a une erreur zéro, l’extension est la lecture finale moins la lecture initiale.
:::

:::osservazione{#variazione-relativa titolo="De la variation relative à une variation mesurée"}
Deux barres libres du même matériau, soumises à la même variation de température, partagent la variation relative $\alpha\Delta T$. Multiplier par la longueur initiale convertit la fraction en un changement réel. Par exemple, un changement relatif de $0.1\%$, c’est-à-dire $0.001$, donne $0.001\cdot0.50\,\mathrm m=0.50\,\mathrm{mm}$ pour $0.50\,\mathrm m$, et $2.00\,\mathrm{mm}$ pour $2.00\,\mathrm m$. Le rapport des extensions est $\dfrac{2.00}{0.50}=4$, ce qui correspond au rapport des longueurs. Le pourcentage dépend donc uniquement du matériau et de $\Delta T$, et non des dimensions de l’échantillon.
:::

## Un exemple de dilatation

:::esempio{#esempio titolo="Une tige métallique"}
Une tige de longueur $2.00\,\mathrm m$ non contrainte a $\alpha=12\cdot10^{-6}\,\mathrm{K^{-1}}$ et est chauffée par $50\,\mathrm K$. Comme la longueur initiale est en mètres, le produit donne un changement de mètres. Pour le comparer à la largeur d’un **écart d’expansion**, c’est-à-dire l’espace laissé libre entre la tige et un obstacle, nous l’exprimons également en millimètres, en multipliant par $1000$.
$$
\begin{aligned}
\Delta L&\simeq(12\cdot10^{-6})\cdot2.00\cdot50\,\mathrm m\\[6pt]
        &=0.0012\,\mathrm m=1.2\,\mathrm{mm},\\[6pt]
L&\simeq2.0012\,\mathrm m.
\end{aligned}
$$
La droite du graphique a la pente $\alpha L_0=12\cdot10^{-6}\cdot2000\,\mathrm{mm}=0.024\,\mathrm{mm}$ par kelvin. Le point de droite a la coordonnée horizontale $50\,\mathrm K$ et la coordonnée verticale $1.2\,\mathrm{mm}$. L’extension de la droite à $\Delta T=-25\,\mathrm K$, c’est-à-dire au refroidissement par $25\,\mathrm K$, donne $\Delta L=-0.6\,\mathrm{mm}$, c’est-à-dire une contraction de $0.6\,\mathrm{mm}$. Les points au-dessus de l’axe horizontal indiquent une extension, les points au-dessous d’elle une contraction. L’estimation se situe dans la plage sur laquelle le $\alpha$ du matériau est approximativement constant.

::grafico{f="0.024*x" punti="50,1.2,pieno; -25,-0.6,pieno" xmin=-40 xmax=65 ymin=-1 ymax=2 nomi="ΔT (K),ΔL (mm)" titolo="Pour la tige de l’exemple, la position relative à l’origine indique une expansion ou une contraction."}
:::

:::esempio{titolo="Comparer la dilatation au jeu disponible"}
Si la même tige a un écart $0.96\,\mathrm{mm}$ devant une extrémité et que l’autre extrémité reste fixe, l’écart se ferme lorsque l’extension est égale à sa largeur, c’est-à-dire lorsque $\Delta L=0.96\,\mathrm{mm}$. La pente du graphique est $0.024\,\mathrm{mm/K}$. L’écart se réduit donc à $\Delta T\simeq\dfrac{0.96}{0.024}\,\mathrm K=40\,\mathrm K$. Au-delà de ce changement, la tige touche l’obstacle et n’est plus libre, donc le modèle d’expansion libre cesse de s’appliquer.
:::

:::esempio{#giunto-due-barre titolo="Un espace qui se réduit par les deux côtés"}
Deux tiges **collinéaire**, c’est-à-dire des tiges situées le long d’une même droite, ne sont fixées qu’à leurs extrémités extérieures. Un espace de $1.60\,\mathrm{mm}$ sépare leurs extrémités intérieures. La tige gauche est $1.50\,\mathrm m$ longue avec $\alpha_s=2.0\cdot10^{-5}\,\mathrm{K^{-1}}$. La bonne tige est $1.00\,\mathrm m$ longue avec $\alpha_d=1.0\cdot10^{-5}\,\mathrm{K^{-1}}$. Si les deux sont chauds par $\Delta T$, chacun s’étend vers l’autre pendant que l’écart est ouvert. Pour chaque kelvin, la tige gauche avance par $2.0\cdot10^{-5}\cdot1500\,\mathrm{mm}=0.030\,\mathrm{mm}$ et la tige droite par $1.0\cdot10^{-5}\cdot1000\,\mathrm{mm}=0.010\,\mathrm{mm}$. La somme des deux déplacements est donc $0.040\,\mathrm{mm}$ par kelvin, ce qui est la réduction de l’écart pour chaque kelvin. La fin du premier contact lorsque le rétrécissement est égal à la largeur initiale, c’est-à-dire à
$$
\Delta T\simeq\dfrac{1.60\,\mathrm{mm}}{0.040\,\mathrm{mm/K}}=40\,\mathrm K.
$$
A cette température, la tige gauche avance par $0.030\cdot40=1.20\,\mathrm{mm}$ et la tige droite par $0.010\cdot40=0.40\,\mathrm{mm}$. Le point de contact est donc plus proche du côté droit de l’écart initial. Dans le graphique, la largeur de l’écart tombe le long d’une droite à zéro, qu’il atteint à $40\,\mathrm K$. Après contact, le modèle décrit seulement comment les tiges se développeraient si libre. Trouver les forces nécessite des données sur les tiges et leurs contraintes.
::grafico{linee="0,1.6 40,0" xmin=0 xmax=45 ymin=0 ymax=2 punti="0,1.6,pieno;40,0,pieno" segmenti="20,0,20,0.8" nomi="ΔT (K),ouverture (mm)" titolo="Le segment tracé se termine au premier contact entre les deux extrémités de la tige"}
:::

## Aires, volumes et trous

::::teorema{#volume titolo="Dilatation d’un solide isotrope"}
Un solide est **isotrope** lorsqu’il se développe par le même facteur dans chaque direction. Poser $\varepsilon=\alpha\Delta T$ (la lettre grecque $\varepsilon$ est en lecture *epsilon*), $\varepsilon$ est le changement relatif de chaque longueur, et chaque longueur est multipliée par environ $1+\varepsilon$. La surface initiale $A_0$ et le volume initial $V_0$ changent en première approximation selon
$$
\Delta A\simeq2\alpha A_0\Delta T,\qquad
\Delta V\simeq3\alpha V_0\Delta T.
$$
Le nombre $2\alpha$ est appelé le coefficient d’expansion de la zone. Le nombre $3\alpha$ est appelé **coefficient d’expansion du volume** et est indiqué par $\beta$ (*bêta*), donc pour un solide isotrope $\beta\simeq3\alpha$ et $\alpha\simeq\dfrac{\beta}{3}$. Pour $\alpha=2.0\cdot10^{-5}\,\mathrm{K^{-1}}$, le coefficient de surface est $4.0\cdot10^{-5}\,\mathrm{K^{-1}}$ et $\beta\simeq6.0\cdot10^{-5}\,\mathrm{K^{-1}}$.

Ces équations nécessitent $|\varepsilon|\ll1$, c’est-à-dire la **valeur absolue** de $\varepsilon$, sa valeur sans signe, doit être beaucoup plus petite que $1$. Dans le graphique des changements relatifs par rapport à $\varepsilon$, la droite de volume a la pente $3$ et augmente plus rapidement que la droite de surface, qui a la pente $2$.

:::dimostrazione
Considérer un rectangle de la zone $A_0$. Les deux côtés du rectangle sont multipliés par $1+\varepsilon$, de sorte que la zone est multipliée par $(1+\varepsilon)^2$. La variation de la surface fractionnée est donc
$$
(1+\varepsilon)^2-1=1+2\varepsilon+\varepsilon^2-1=2\varepsilon+\varepsilon^2.
$$
Le produit des trois dimensions d’un bloc rectangulaire est multiplié par $(1+\varepsilon)^3=1+3\varepsilon+3\varepsilon^2+\varepsilon^3$, donc il change à la place par $(1+\varepsilon)^3-1=3\varepsilon+3\varepsilon^2+\varepsilon^3$. Pour les petites déformations, les termes quadratique et cubique sont négligeables par rapport aux termes linéaires. Par exemple, avec $\varepsilon=0.001$ nous avons $\varepsilon^2=0.000001$. En conservant seulement les termes avec $\varepsilon$ à la première puissance, c’est-à-dire **à la première commande**, il laisse $2\varepsilon$ et $3\varepsilon$. Les facteurs $2$ et $3$ correspondent au nombre d’orientations qui contribuent au produit, deux pour la surface et trois pour le volume.
:::
::::

::grafico{f="2*x;3*x" xmin=0 xmax=0.006 ymin=0 ymax=0.021 nomi="ε,ΔA/A₀ ou ΔV/V₀" legenda="\Delta A/A_0 = 2\varepsilon;\Delta V/V_0 = 3\varepsilon" titolo="Dans le modèle de faible déformation, le changement de volume fractionnaire augmente plus rapidement que le changement de surface fractionnelle."}

:::esempio{#foro titolo="Un trou se dilate aussi"}
Un trou circulaire a un diamètre $20\,\mathrm{mm}$ dans une plaque en aluminium non contrainte, c’est-à-dire une plaque sans contraintes. Avec $\alpha=2.4\cdot10^{-5}\,\mathrm{K^{-1}}$ et $\Delta T=50\,\mathrm K$, son diamètre augmente de $2.4\cdot10^{-5}\cdot20\cdot50\,\mathrm{mm}=0.024\,\mathrm{mm}$. Toutes les distances entre les points de la jante sont multipliées par le même facteur $1+\varepsilon$, de sorte que la distance entre deux points diamétralement opposés augmente et le trou devient plus large. On peut imaginer remplir le trou avec un disque fabriqué à partir du même matériau et appliquer le modèle d’expansion libre sur le disque, car le bord du disque coïncide avec le bord du trou.

Pour la même raison, le trou garde sa forme. Un trou elliptique reste une ellipse aux mêmes proportions. Lorsque la plaque est chauffée, une épingle qui s’insère à peine dans le trou passe donc plus facilement.
:::

:::osservazione{#direzioni-distinte titolo="Quand deux directions changent différemment"}
Le facteur $2$ dans l’expansion de la zone s’applique lorsque les changements relatifs dans les deux directions sont égaux. Dans un **cristal**, les atomes sont disposés en rangées régulières, et dans certains cristaux l’expansion diffère selon les directions. Si un rectangle aligné sur deux directions dans un cristal pousse par une fraction $\varepsilon_x$ le long d’un côté et $\varepsilon_y$ le long de l’autre, sa surface change selon
$$
\dfrac{\Delta A}{A_0}=(1+\varepsilon_x)(1+\varepsilon_y)-1
=\varepsilon_x+\varepsilon_y+\varepsilon_x\varepsilon_y .
$$
Pour $\varepsilon_x=0.002$ et $\varepsilon_y=0.001$, le résultat est $1.002\cdot1.001-1=0.003002$. Pour la première commande, il s’agit de $\varepsilon_x+\varepsilon_y=0.003$, ou $0.3\%$. La différence entre les deux résultats est le produit des deux petites augmentations relatives, $0.002\cdot0.001=0.000002$.

Si une direction était contrainte de rester à une longueur fixe, sa contribution serait nulle. Par exemple, un bloc rectangulaire qui s’étend par la fraction $\varepsilon$ dans une seule direction, les deux autres fixes, change son volume par la fraction $\varepsilon$. Par conséquent, les contraintes permises sont utilisées et, lorsque les directions diffèrent, chaque côté est considéré séparément.
:::

## Liquides et dilatation apparente

:::osservazione{#apparente titolo="Le récipient se dilate lui aussi"}
Un liquide prend la forme de son contenant, donc pour un liquide on étudie seulement le changement de volume et on utilise le coefficient d’expansion de volume $\beta$. À pression constante et sur un intervalle dans lequel $\beta$ est approximativement constant, le modèle est $\Delta V\simeq\beta V_0\Delta T$. **Pression** est la force que le liquide éprouve par unité de surface, et ici il reste à la pression atmosphérique.

Le conteneur a un **Marque**, qui est une droite sur son mur, et la **capacité jusqu’à la marque** est le volume interne sous cette droite. Supposons que le liquide remplisse initialement un volume $V_0$ jusqu’à la marque et que le récipient et le liquide subissent la même variation de température. Le liquide augmente de $\beta_{\mathrm{liq}}V_0\Delta T$. Le conteneur s’étend aussi, de sorte que la capacité jusqu’à la marque change aussi, par $\beta_{\mathrm{rec}}V_0\Delta T$. Les sous-titres «liq» et «rec» représentent le liquide et le conteneur (du *bénéficiaire* italien). Si le conteneur est libre de se développer, la différence entre le volume liquide et la capacité jusqu’à la marque, exprimée en volume jusqu’à la première commande, est appelée l’**expansion apparente** :
$$
\Delta V_{\mathrm{app}}\simeq
(\beta_{\mathrm{liq}}-\beta_{\mathrm{rec}})V_0\Delta T.
$$
Nous soustrayez les changements parce que le niveau de référence dans les déplacements de conteneurs. La différence $\beta_{\mathrm{liq}}-\beta_{\mathrm{rec}}$ est appelée coefficient apparent $\beta_{\mathrm{app}}$. Pour un contenant isotrope avec coefficient linéaire $\alpha_{\mathrm{rec}}$ nous avons $\beta_{\mathrm{rec}}\simeq3\alpha_{\mathrm{rec}}$.

Si les deux coefficients sont égaux, le niveau indiqué ne varie pas, même lorsque les volumes changent. Si $\beta_{\mathrm{rec}}$ est supérieur à $\beta_{\mathrm{liq}}$, le niveau de liquide tombe sous la marque. Dans un thermomètre liquide $\beta_{\mathrm{liq}}$ est plus grand que $\beta_{\mathrm{rec}}$, de sorte que l’expansion apparente est positive et la colonne monte lorsque le thermomètre se réchauffe.
:::

:::esempio{titolo="Un liquide dans un récipient gradué"}
Pour $V_0=200\,\mathrm{mL}$, $\Delta T=40\,\mathrm K$, $\beta_{\mathrm{liq}}=7\cdot10^{-4}\,\mathrm{K^{-1}}$ et $\beta_{\mathrm{rec}}=3\cdot10^{-5}\,\mathrm{K^{-1}}$, nous calculons les deux changements et leur différence.
$$
\begin{aligned}
\Delta V_{\mathrm{liq}}&\simeq(7\cdot10^{-4})\cdot200\cdot40\,\mathrm{mL}=5.6\,\mathrm{mL}\\[6pt]
\Delta V_{\mathrm{rec}}&\simeq(3\cdot10^{-5})\cdot200\cdot40\,\mathrm{mL}=0.24\,\mathrm{mL}\\[6pt]
\Delta V_{\mathrm{app}}&\simeq(5.6-0.24)\,\mathrm{mL}=5.36\,\mathrm{mL}.
\end{aligned}
$$
Le liquide se développe par $5.6\,\mathrm{mL}$. Le conteneur s’étend de $0.24\,\mathrm{mL}$ jusqu’à sa marque d’origine. La différence observée est donc de $5.36\,\mathrm{mL}$. Le graphique montre le vrai changement du liquide, le changement du conteneur et le changement apparent comme trois droites à travers l’origine avec différentes pentes. À $40\,\mathrm K$, le segment vertical entre le point liquide et le point conteneur mesure l’expansion apparente.

::grafico{f="0.14*x;0.006*x;0.134*x" punti="40,5.6,pieno;40,0.24,pieno" segmenti="40,0.24,40,5.6" xmin=0 xmax=48 ymin=-1.05 ymax=7 nomi=",ΔV (mL)" etichette="42,-.85,ΔT (K)" legenda="\mathrm{liquide};\text{récipient};\mathrm{apparent}" titolo="À 40 K, les changements sont de 5,6 mL pour le liquide et de 0,24 mL pour le contenant. La courbe d’expansion apparente donne leur différence."}
:::

:::esempio{#trabocco titolo="Lorsque le liquide atteint le bord du récipient"}
Un contenant a une capacité initiale de $102\,\mathrm{mL}$ jusqu’à la **bord**, qui est jusqu’à son bord supérieur, et contient $100\,\mathrm{mL}$ de liquide. Il y a donc $2\,\mathrm{mL}$ d’espace de rechange. Après avoir réchauffé $40\,\mathrm K$, sa capacité augmente de $0.40\,\mathrm{mL}$ et devient $102.40\,\mathrm{mL}$. Le liquide se développerait de $3.60\,\mathrm{mL}$, de sorte qu’à cette température il occuperait $103.60\,\mathrm{mL}$ si tout restait dans le contenant. Le volume qui **débordement**, autrement dit qui déborde du récipient, mesuré à la température finale, vaut donc $103.60-102.40=1.20\,\mathrm{mL}$.

Les deux volumes sont comparés directement à la température finale, car la capacité initiale jusqu’à la jante et le volume initial du liquide diffèrent. Le même calcul peut commencer à partir de la capacité de réserve initiale de $2\,\mathrm{mL}$. Pour atteindre la jante, le liquide doit remplir cet espace et un autre $0.40\,\mathrm{mL}$ créé par l’expansion du conteneur, c’est-à-dire $2.40\,\mathrm{mL}$ en tout. Sur les $3.60\,\mathrm{mL}$ de dilatation libre du liquide, $3.60-2.40=1.20\,\mathrm{mL}$ débordent du récipient. Les droites du graphique augmentent par $0.09$ et par $0.01\,\mathrm{mL}$ par kelvin, donc ils se rencontrent après $\dfrac{2}{0.09-0.01}=25\,\mathrm K$, à $102.25\,\mathrm{mL}$, et à partir de là sur les débordements liquides.
::grafico{f="100+0.09*x;102+0.01*x" xmin=0 xmax=46 ymin=99 ymax=105 punti="25,102.25,pieno;40,103.6,pieno;40,102.4,pieno" segmenti="40,102.4,40,103.6" nomi="ΔT (K),V (mL)" legenda="\text{liquide sans perte};\text{capacité jusqu’au bord}" titolo="Au point d’intersection, le liquide atteint le bord pour la première fois. À 40 K, la différence verticale est de 1,20 mL"}
:::

:::attenzione{#acqua-anomala titolo="L’intervalle de 0 à 4 °C"}
À la pression atmosphérique, l’eau liquide se contracte lorsqu’elle est chauffée de $0\,{}^\circ\mathrm C$ à environ $4\,{}^\circ\mathrm C$, c’est-à-dire son volume diminue. **Masse volumique** est la masse divisée par volume, $\rho=\dfrac mV$ (la lettre grecque $\rho$ est lue *kh*). La masse restant constante et le volume diminue, la masse volumique augmente. Au-dessus de $4\,{}^\circ\mathrm C$ l’eau se développe et la densité diminue à nouveau à mesure que la température augmente. A environ $4\,{}^\circ\mathrm C$, le volume d’une masse fixe d’eau est donc à son minimum et la masse volumique à son maximum. Un seul coefficient de constante positive ne peut décrire les deux plages.
:::

:::osservazione{#modello-acqua titolo="Choix de l’intervalle pour un coefficient"}
Pour l’eau liquide à pression atmosphérique, le volume diminue de $1$ à $3\,{}^\circ\mathrm C$, de sorte qu’un coefficient estimé sur cet intervalle est négatif. De $5$ à $8\,{}^\circ\mathrm C$ le volume augmente et le coefficient estimé est positif. La mesure des paramètres d’un intervalle qui croise $4\,{}^\circ\mathrm C$ ne donne que le changement global. Par exemple, le volume à $2\,{}^\circ\mathrm C$ et celui à $6\,{}^\circ\mathrm C$ se révèlent presque égaux, même si entre les deux températures le volume tombe d’abord et augmente ensuite. Une mesure intermédiaire près de $4\,{}^\circ\mathrm C$, révèle plutôt l’inversion. Dans le graphique, l’axe vertical n’a pas d’échelle numérique. La courbe tombe à son minimum à $4\,{}^\circ\mathrm C$ puis reprend, et les deux pentes montrent seulement comment le signe du changement de volume diffère.
::grafico{assi=0 unicolore=1 curve="t,(t-4)^2/5+1.1,0,8" xmin=-1 xmax=9 ymin=0 ymax=6 vettori="0,0.6,8.7,0.6,;0,0.6,0,5.4," punti="4,1.1,pieno" segmenti="4,.6,4,1.1" etichette="4.1,.34,4 °C;5.35,.33,température;0.17,5.2,volume" titolo="Volume qualitatif d’une masse fixe d’eau liquide à la pression atmosphérique"}
:::
