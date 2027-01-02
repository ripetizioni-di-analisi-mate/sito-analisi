---
titolo: "Calculs, proportions et pourcentages"
sommario: "Utiliser les fractions, les rapports, les proportions et les variations en pourcentage pour comparer des quantités, des mesures et des concentrations."
---

## Fractions et quantité de référence

:::definizione{#frazioni titolo="Fraction"}
Pour deux entiers $a$ et $b$ avec $b>0$, la **fraction** $\dfrac{a}{b}$ représente le quotient de $a$ par $b$. Le dénominateur $b$ indique en combien de parts égales on partage l’unité. Le numérateur $a$ indique combien de ces pièces sont prises et donne leur signe. Par exemple, $\dfrac{3}{8}$ représente trois parties d’un huitième, tandis que $-\dfrac{3}{8}$ représente le nombre opposé.

L’ensemble peut être un litre, un intervalle de temps ou un échantillon entier. Si l’échantillon a une masse de $240\,\mathrm{g}$, chaque huitième a une masse de $30\,\mathrm{g}$. Par conséquent, les trois-huitièmes de l’échantillon ont une masse de $90\,\mathrm{g}$. La fraction elle-même n’a pas d’unités. Le multiplier par la masse de l’échantillon donne la masse de la portion.
:::

:::definizione{#equivalenza-frazioni titolo="Fractions équivalentes"}
Deux fractions sont **équivalent** si elles représentent le même nombre. Multiplier le numérateur et le dénominateur par le même entier positif $k$ donne
$$
\frac{a}{b}=\frac{ka}{kb}.
$$
Chaque partie est alors plus petite par un facteur de $k$, et le nombre de parties prises est plus grand par un facteur de $k$. Le nombre de pièces par fois la taille de chaque pièce reste le même. La même égalité nous permet de simplifier une fraction en divisant son numérateur et son dénominateur par un diviseur positif commun.

Par exemple, $\dfrac{8}{12}=\dfrac{2}{3}$, puisque $8=4\cdot2$ et $12=4\cdot3$. La deuxième fraction est en termes les plus bas parce que le seul diviseur positif commun à $2$ et $3$ est $1$. Une fraction en termes les plus bas est plus facile à comparer avec une fraction familière.
:::

:::esempio{titolo="Deux tiers et quatre sixièmes d’un même volume"}
Un conteneur gradué a une capacité de $600\,\mathrm{mL}$. Le remplir en deux tiers signifie prendre deux portions de $200\,\mathrm{mL}$. Si nous divisons la capacité en six, chaque partie est $100\,\mathrm{mL}$. Il faut ensuite quatre portions pour atteindre le même niveau.
$$
2\cdot200\,\mathrm{mL}=4\cdot100\,\mathrm{mL}=400\,\mathrm{mL}.
$$

::grafico{assi=0 uguale=1 xmin=-0.6 xmax=6.8 ymin=-0.3 ymax=3.4 poligoni="0,2 4,2 4,2.6 0,2.6;0,0.5 4,0.5 4,1.1 0,1.1" linee="0,2 6,2 6,2.6 0,2.6 0,2;2,2 2,2.6;4,2 4,2.6;0,0.5 6,0.5 6,1.1 0,1.1 0,0.5;1,0.5 1,1.1;2,0.5 2,1.1;3,0.5 3,1.1;4,0.5 4,1.1;5,0.5 5,1.1" etichette="2,3,Deux tiers;2,1.45,Quatre sixièmes" titolo="La même partie d’un conteneur de capacité $600\,\mathrm{mL}$ est montrée en utilisant des tiers puis des sixièmes."}
:::

## Comparaison de fractions

::::teorema{#confronto-frazioni titolo="Comparaison de fractions à dénominateurs positifs"}
Soient $\dfrac{a}{b}$ et $\dfrac{c}{d}$ soient deux fractions avec $b,d>0$. Alors
$$
\frac{a}{b}<\frac{c}{d}
\quad\Longleftrightarrow\quad
ad<bc.
$$
La même équivalence est valable pour les signes $=$ et $>$. La comparaison des produits permet de commander les fractions en utilisant uniquement des entiers.

:::dimostrazione
Réécrire les fractions avec le dénominateur commun $bd$. La première devient $\dfrac{ad}{bd}$ et la seconde $\dfrac{bc}{bd}$. Puisque $bd$ est positif, multiplier les deux membres de l’inégalité par $bd$ préserve leur ordre. L’opération inverse divise les deux côtés par $bd$, ce qui est également positif. Cela établit l’équivalence.
:::
::::

:::esempio{titolo="Sept dixièmes et deux tiers"}
Pour comparer $\dfrac{7}{10}$ avec $\dfrac{2}{3}$, nous pouvons exprimer les deux en trentièmes. Sept dixièmes, vingt et un trentièmes, et deux tiers, vingt trentièmes. Puisque vingt et un est plus de vingt,
$$
\frac{7}{10}=\frac{21}{30}>\frac{20}{30}=\frac{2}{3}.
$$
Les deux fractions diffèrent par un-trenteième. Si elles se réfèrent à deux échantillons de $300\,\mathrm{g}$ chacun, les parties correspondantes diffèrent par $10\,\mathrm{g}$.
:::

:::esempio{titolo="Fractions relatives"}
Les nombres augmentent à droite sur la droite graduée. Comme $\dfrac{5}{6}>\dfrac{2}{3}$, prendre les contraires inverse l’ordre. Nous pouvons vérifier la même comparaison en écrivant $-\dfrac{2}{3}=-\dfrac{4}{6}$ et en comparant les numérateurs $-5$ et $-4$. Le résultat est
$$
-\frac{5}{6}<-\frac{2}{3}<0<\frac{2}{3}<\frac{5}{6}.
$$
Cette commande est utile, par exemple, lorsqu’une position est exprimée en coordonnées négatives par rapport à une origine.

::grafico{assi=0 uguale=1 xmin=-1.23 xmax=1.42 ymin=-0.32 ymax=0.34 vettori="-1.13,0,1.21,0,x" punti="-0.833333333333,0;-0.666666666667,0;0,0;0.666666666667,0;0.833333333333,0" etichette="-0.88,0.14,A;-0.61,-0.16,B;0,-0.16,0;0.60,0.14,C;0.88,-0.16,D" titolo="Les points $A$, $B$, $C$ et $D$ représentent $-\dfrac{5}{6}$, $-\dfrac{2}{3}$, $\dfrac{2}{3}$ et $\dfrac{5}{6}$ sur la droite graduée."}
:::

:::attenzione{titolo="Influence de la quantité de référence sur la comparaison"}
La comparaison de deux fractions est insuffisante pour comparer les quantités qu’elles représentent si la référence entière change. Par exemple, $\dfrac{3}{4}$ d’un échantillon $80\,\mathrm{g}$ est égal à $60\,\mathrm{g}$, alors que $\dfrac{2}{3}$ d’un échantillon $120\,\mathrm{g}$ est égal à $80\,\mathrm{g}$. Ainsi, la première fraction est plus grande que la seconde, mais elle représente la plus petite quantité de ces échantillons.
:::

:::esempio{titolo="Comparer une fraction et un nombre décimal"}
L’échantillon A a une fraction massique de $\dfrac{3}{20}$ et l’échantillon B une fraction massique de $0.16$. Puisque $0.16$ est seize centièmes, nous pouvons écrire les deux fractions avec un dénominateur de cent. Cela donne $\dfrac{3}{20}=\dfrac{15}{100}<\dfrac{16}{100}$. L’échantillon B a la plus grande fraction de masse.

La différence entre les deux fractions est de $\dfrac{1}{100}$. Deux échantillons de $500\,\mathrm{g}$ chacun, un de chaque composition, contiennent donc des masses du composant qui diffèrent par $5\,\mathrm{g}$. Si les échantillons ont des masses différentes, multipliez d’abord chaque fraction par sa propre masse d’échantillon et trouvez ensuite la différence entre les masses de composants.
:::

## Sommes et différences<span id="montants-et-différences"></span>

:::definizione{#somma-frazioni titolo="Dénominateur commun"}
Pour ajouter ou soustraire des fractions, il faut compter des parties de taille égale. Pour les fractions avec dénominateurs positifs $b$ et $d$, un dénominateur commun est $bd$. Réécrire les deux fractions avec ce dénominateur donne
$$
\begin{aligned}
\frac{a}{b}+\frac{c}{d}&=\frac{ad+bc}{bd},\\[6pt]
\frac{a}{b}-\frac{c}{d}&=\frac{ad-bc}{bd}.
\end{aligned}
$$
Tout multiple commun des dénominateurs donne le même résultat. Le plus petit commun multiple réduit souvent le nombre d’étapes en réduisant le nombre de numérateurs intermédiaires.
:::

:::esempio{titolo="Un demi plus un tiers"}
Les deux parties se réfèrent au même ensemble. Puisque le plus petit commun multiple de $2$ et $3$ est $6$, la moitié est égale à trois-sixièmes et le tiers est égal à deux-sixièmes. Par conséquent,
$$
\begin{aligned}
\frac{1}{2}+\frac{1}{3}
&=\frac{3}{6}+\frac{2}{6}\\[6pt]
&=\frac{5}{6}.
\end{aligned}
$$
Si le tout est d’un litre, ajouter un tiers de litre à un demi-litre donne cinq sixièmes de litre. La somme est inférieure à un litre parce que la sixième partie reste vide.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=6.7 ymin=-0.5 ymax=1.9 poligoni="0,0 3,0 3,0.7 0,0.7;3,0 5,0 5,0.7 3,0.7" linee="0,0 6,0 6,0.7 0,0.7 0,0;1,0 1,0.7;2,0 2,0.7;3,0 3,0.7;4,0 4,0.7;5,0 5,0.7" etichette="1.4,1.05,La moitié;3.95,1.05,Un tiers;5.5,-0.25,Vide" titolo="Trois sixièmes et deux sixièmes occupent ensemble cinq des six parties égales."}
:::

:::esempio{titolo="Déplacements algébriques"}
Un curseur déplace $\dfrac{7}{10}\,\mathrm{m}$ sur une piste droite dans la direction positive, puis $\dfrac{3}{4}\,\mathrm{m}$ dans la direction opposée. Le déplacement net est la somme signée. Le dénominateur commun est $20$, donc
$$
\begin{aligned}
\Delta x
&=\left(\frac{7}{10}-\frac{3}{4}\right)\,\mathrm{m}\\[6pt]
&=\left(\frac{14}{20}-\frac{15}{20}\right)\,\mathrm{m}\\[6pt]
&=-\frac{1}{20}\,\mathrm{m}.
\end{aligned}
$$
Le signe négatif indique la direction du déplacement net. Pour trouver la distance parcourue, ajoutez les longueurs des deux segments. Dans cet exemple, la distance est $\dfrac{29}{20}\,\mathrm{m}$.
:::

:::osservazione{titolo="Simplification exacte et arrondi"}
Simplifier une fraction préserve sa valeur. L’arrondi d’une décimale change généralement sa valeur. Par exemple, $\dfrac{5}{12}$ est exactement égal à $\dfrac{10}{24}$, alors que $0.42$ est une approximation. Dans un calcul en plusieurs étapes, nous pouvons garder la valeur exacte jusqu’à la dernière droite. L’erreur d’arrondi ne concerne alors que le résultat exprimé avec le nombre requis de chiffres.
:::

:::attenzione{titolo="Additionner les parts et trouver la fraction du total"}
L’ajout de numérateurs et de dénominateurs séparément ne donne pas la somme de deux fractions. Par exemple, $\dfrac{1}{2}+\dfrac{1}{3}$ est égal à $\dfrac{5}{6}$, alors que $\dfrac{1+1}{2+3}=\dfrac{2}{5}$. La deuxième expression répond à une autre question. Si on prend une balle d’un groupe de deux et une d’un groupe de trois, on choisit deux balles sur cinq au total. Dans ce cas, nous comparons le nombre total sélectionné au nombre total disponible. Pour ajouter la moitié et le tiers du même tout, nous exprimons les deux parties en utilisant la même subdivision du tout.
:::

## Produits et quotients

:::definizione{#operazioni titolo="Produit et quotient de fractions"}
Pour $b,d>0$, le produit est
$$
\frac{a}{b}\cdot\frac{c}{d}=\frac{ac}{bd}.
$$
Si $c\ne0$ détient également, le quotient est
$$
\frac{a}{b}:\frac{c}{d}=\frac{a}{b}\cdot\frac{d}{c}=\frac{ad}{bc}.
$$
La **réciproque** de $\dfrac{c}{d}$ est $\dfrac{d}{c}$, puisque leur produit est $1$. La division demande quel nombre, lorsqu’il est multiplié par le diviseur, donne le dividende. Multiplier le dividende par la réciprocité donne précisément ce nombre.
:::

:::esempio{titolo="Une fraction d’une partie"}
Un plateau rectangulaire a une surface de $240\,\mathrm{cm^2}$. Une bande occupe les trois quarts de sa largeur. Les deux tiers de la hauteur de cette bande sont couverts. Comme la largeur et la hauteur du rectangle couvert sont les fractions indiquées des dimensions d’origine, sa surface est
$$
\begin{aligned}
A
&=\frac{3}{4}\cdot\frac{2}{3}\cdot240\,\mathrm{cm^2}\\[6pt]
&=\frac{1}{2}\cdot240\,\mathrm{cm^2}
=120\,\mathrm{cm^2}.
\end{aligned}
$$

::grafico{assi=0 uguale=1 xmin=-0.45 xmax=4.85 ymin=-0.45 ymax=3.65 poligoni="0,0 3,0 3,2 0,2" linee="0,0 4,0 4,3 0,3 0,0;1,0 1,3;2,0 2,3;3,0 3,3;0,1 4,1;0,2 4,2" etichette="1.45,3.28,Trois des quatre colonnes;1.44,0.45,Partie couverte" titolo="La partie couverte contient six des douze rectangles de surface égale."}
:::

:::esempio{titolo="Parts entières et reste"}
Un conteneur contient $\dfrac{3}{4}\,\mathrm{L}$. Chaque portion nécessite $\dfrac{1}{5}\,\mathrm{L}$. La division du volume disponible par le volume par portion donne
$$
\begin{aligned}
\frac{\frac{3}{4}\,\mathrm{L}}{\frac{1}{5}\,\mathrm{L}}
&=\frac{3}{4}\cdot5
=\frac{15}{4}.
\end{aligned}
$$
La valeur se situe entre $3$ et $4$, donc il y a trois parties entières. Pour trouver le reste, soustrayez le volume des trois parties du volume initial.
$$
\begin{aligned}
V_{\mathrm{reste}}
&=\left(\frac{3}{4}-3\cdot\frac{1}{5}\right)\,\mathrm{L}\\[6pt]
&=\left(\frac{15}{20}-\frac{12}{20}\right)\,\mathrm{L}
=\frac{3}{20}\,\mathrm{L}.
\end{aligned}
$$
Le rapport initial est sans dimension. Le reste est un volume, il est donc exprimé en litres.
:::

:::osservazione{titolo="Facteurs communs dans les produits"}
Dans un produit de fractions, un facteur commun à un numérateur et un dénominateur peut être annulé, même s’ils appartiennent à des fractions différentes. Par exemple,
$$
\begin{aligned}
\frac{14}{15}\cdot\frac{25}{21}
&=\frac{2\cdot7\cdot5\cdot5}{3\cdot5\cdot3\cdot7}\\[6pt]
&=\frac{2\cdot5}{3\cdot3}
=\frac{10}{9}.
\end{aligned}
$$
L’annulation est possible car le produit peut être écrit en une seule fraction. Sous cette forme, le numérateur et le dénominateur sont des produits. Factoring nous aide également à vérifier le résultat par estimation. Ici, le premier facteur est légèrement inférieur à $1$ et le second est proche de $1.2$. Comme prévu, le produit calculé se situe entre $1$ et $1.2$.
:::

## Rapports et proportions

:::definizione{#rapporto-unitario titolo="Rapport et taux unitaire"}
Le **rapport** d’une quantité $a$ à une quantité non nulle $b$ est écrit $\dfrac{a}{b}$. Si les deux ont la même unité et sont exprimés dans cette unité, elle annule. Par exemple, $\dfrac{50\,\mathrm{mL}}{200\,\mathrm{mL}}=\dfrac{1}{4}$ nous dit que $50\,\mathrm{mL}$ est un quart de $200\,\mathrm{mL}$.

Si les quantités sont de différents types, le rapport conserve une unité composée. Un objet se déplaçant uniformément sur $18\,\mathrm{m}$ dans $6\,\mathrm{s}$ a une vitesse $3\,\mathrm{m/s}$. Le nombre $3$ donne les mètres parcourus en une seconde. Comme la vitesse est constante, le fait de multiplier cette distance par unité de temps par la durée donne la distance parcourue sur l’intervalle.
:::

::::teorema{#proporzioni titolo="Égalité des produits en croix"}
Pour les nombres réels $a,b,c,d$ avec $b,d\ne0$, le **pourcentage** $\dfrac{a}{b}=\dfrac{c}{d}$ est équivalent à l’égalité $ad=bc$. Cette propriété nous permet de trouver un inconnu quand deux rapports décrivent la même relation.

:::dimostrazione
Multiplier les deux côtés de la proportion par $bd$ donne $ad$ à gauche et $bc$ à droite. Comme $b,d\ne0$, nous pouvons également diviser les deux côtés de $ad=bc$ par $bd$ pour récupérer la proportion. Les deux conditions sont donc équivalentes.
:::
::::

:::esempio{titolo="Deux échantillons d’une même solution"}
Une solution homogène contient $4\,\mathrm{g}$ de soluté dans $200\,\mathrm{mL}$. L’homogénéité garantit que le rapport masse-volume du soluté est le même dans chaque échantillon. Soit $m$ indiquer la masse du soluté dans $50\,\mathrm{mL}$. Alors
$$
\begin{aligned}
\frac{m}{50\,\mathrm{mL}}&=\frac{4\,\mathrm{g}}{200\,\mathrm{mL}},\\[6pt]
m&=4\,\mathrm{g}\cdot\frac{50\,\mathrm{mL}}{200\,\mathrm{mL}}
=1\,\mathrm{g}.
\end{aligned}
$$
L’échantillon a un quart du volume indiqué, donc il contient un quart de la masse du soluté. Le point avec la coordonnée horizontale $50$ et la coordonnée verticale $1$ se trouve sur la même droite que le point avec la coordonnée horizontale $200$ et la coordonnée verticale $4$.

::grafico{f="x/50" xmin=0 xmax=249.9 ymin=0 ymax=5.2 nomi="V,m" punti="50,1;200,4" segmenti="50,0,50,1;0,1,50,1;200,0,200,4;0,4,200,4" etichette="57,0.81,(50, 1);153,4.16,(200, 4)" legenda="m=\dfrac{V}{50}" titolo="Masse de soluté en grammes en fonction du volume de solution en millilitres"}
:::

:::attenzione{titolo="Un changement de rapport nécessite un modèle différent"}
Un rapport mesuré dans un seul cas ne permet pas d’établir que deux quantités sont directement proportionnelles. Par exemple, un capteur enregistre $5\,\mathrm{cm}$ à $t=0\,\mathrm{s}$ et $11\,\mathrm{cm}$ à $t=3\,\mathrm{s}$. Si la position augmente uniformément, l’augmentation est de $2\,\mathrm{cm}$ par seconde. Lorsque le temps double de $3$ à $6\,\mathrm{s}$, la position atteint $17\,\mathrm{cm}$ plutôt que $22\,\mathrm{cm}$. C’est le changement de position par rapport à $5\,\mathrm{cm}$ qui double.
:::

:::esempio{titolo="Proportionnalité directe et inverse"}
Un liquide occupe un volume de $12\,\mathrm{L}$. Si nous le divisons en six conteneurs identiques et les remplissons au même niveau, chacun détient $2\,\mathrm{L}$. Avec huit conteneurs, le volume par conteneur est $\dfrac{12}{8}\,\mathrm{L}=1.5\,\mathrm{L}$. Le nombre de conteneurs par volume reste constant. Le rapport de ces quantités change, donc la relation est inverse.

Inversement, si chaque contenant doit toujours contenir $2\,\mathrm{L}$, augmenter le nombre de contenants augmente le volume total. Le rapport volume total au nombre de conteneurs est alors toujours de $2\,\mathrm{L}$ par conteneur. Avant de définir une proportion, identifier la quantité que le problème contient.
:::

## Pourcentages et valeurs de référence

:::definizione{#percentuali titolo="Pourcentage et fraction de la valeur de référence"}
Le **Pourcentage** $p\%$ est le nombre $\dfrac{p}{100}$. Vu une base $B>0$, la partie correspondante est $A=\dfrac{p}{100}B$. Inversement, si la partie et la base sont connues, diviser la première par la seconde et exprimer le rapport en centièmes. La base est la quantité qui représente le total de référence.

Dans un mélange, le pourcentage de masse compare la masse d’un composant à la masse de l’ensemble du mélange. Dans une solution contenant un seul soluté et un seul solvant, la masse totale est la somme de leurs masses. Par conséquent, si les masses sont indiquées séparément, ajoutez-les avant de calculer le rapport.
:::

:::esempio{titolo="Une même masse de soluté pour deux masses totales différentes"}
Une solution $100\,\mathrm{g}$ et une solution $25\,\mathrm{g}$ contiennent chacune $5\,\mathrm{g}$ de soluté. Leurs fractions de masse sont
$$
\frac{5\,\mathrm{g}}{100\,\mathrm{g}}=\frac{5}{100}=5\%,
\qquad
\frac{5\,\mathrm{g}}{25\,\mathrm{g}}=\frac{20}{100}=20\%.
$$
Le soluté a la même masse dans les deux cas. La deuxième solution a un quart de la masse totale, donc sa fraction massique est quatre fois plus grande.

::grafico{assi=0 uguale=1 xmin=-5 xmax=106 ymin=-6 ymax=46 poligoni="0,28 5,28 5,34 0,34;0,8 5,8 5,14 0,14" linee="0,28 100,28 100,34 0,34 0,28;5,28 5,34;0,8 25,8 25,14 0,14 0,8;5,8 5,14" etichette="24,38,Total  100 g;27,11,Total  25 g;8,3,5 g de soluté en couleur" titolo="Sur une échelle commune, les portions ombragées ont des longueurs égales, tandis que les deux totaux ont des longueurs différentes."}
:::

:::esempio{titolo="Retrouver la quantité de référence à partir d’une partie"}
Dans une solution, $18\,\mathrm{g}$ du soluté représente $12\%$ en masse. Soit $B$ la masse totale. Le pourcentage donné signifie que douze centièmes de $B$ équivaut à $18\,\mathrm{g}$. Le facteur $\dfrac{12}{100}$ est positif, donc nous pouvons diviser par lui.
$$
\begin{aligned}
\frac{12}{100}B&=18\,\mathrm{g},\\[6pt]
B&=18\,\mathrm{g}\cdot\frac{100}{12}=150\,\mathrm{g}.
\end{aligned}
$$
La masse du solvant est de $150\,\mathrm{g}-18\,\mathrm{g}=132\,\mathrm{g}$ si la solution contient seulement le soluté et le solvant. Cette soustraction commence donc par la masse totale calculée.
:::

::::teorema{#frazione-dal-rapporto titolo="Fraction du total à partir du rapport de deux composantes"}
Un mélange binaire contient deux composantes avec des masses $a>0$ et $b>0$, dont le rapport est $\dfrac{a}{b}=\dfrac{h}{k}$ avec $h,k>0$. La fraction massique du premier composant est alors
$$
\frac{a}{a+b}=\frac{h}{h+k}.
$$
Ce résultat s’applique lorsqu’un problème donne le rapport soluté/solvant à la place de la composition. Par exemple, si le rapport soluté/solvant est $\dfrac{3}{17}$, le soluté représente $\dfrac{3}{3+17}=\dfrac{3}{20}$ de la masse totale, ou $15\%$.

:::dimostrazione
Exprimer la masse totale en $b$. La proportion donne $a=\dfrac{h}{k}\,b$, donc $a+b=\dfrac{h}{k}\,b+b=\dfrac{h+k}{k}\,b$. Le total est positif, donc diviser $a$ par $a+b$ donne
$$
\frac{a}{a+b}=\frac{\frac{h}{k}\,b}{\frac{h+k}{k}\,b}=\frac{h}{h+k}.
$$
Dans la dernière étape, les facteurs $b$ et $\dfrac{1}{k}$ ont été annulés. Les deux sont non nul.
:::
::::

:::attenzione{titolo="Rapport des composantes et fraction du total"}
Si le rapport masse solutée/masse solvant dans un mélange binaire est de $\dfrac{2}{3}$, la masse totale correspond à cinq parties. Le soluté représente donc $\dfrac{2}{5}=40\%$ du total. Le dénominateur de la fraction $\dfrac{2}{3}$ est la masse du solvant seul.
:::

:::osservazione{titolo="Pourcentages complémentaires et pourcentages supérieurs à cent"}
Si un matériau ne se compose que de deux matières, ses fractions massiques s’additionnent à $1$. Par conséquent, si la première substance représente $37\%$ de la masse totale, la deuxième représente $63\%$. On peut ajouter les pourcentages parce que leur dénominateur est la même masse totale.

Un pourcentage peut dépasser cent si la quantité comparée est supérieure à sa base. Par exemple, un échantillon $120\,\mathrm{g}$ a une masse égale à $150\%$ de la masse d’un échantillon $80\,\mathrm{g}$. Ici nous comparons les masses de deux objets différents. Lorsque l’on compare un composant à son propre mélange, la masse de la pièce est inférieure ou égale au total, de sorte que le pourcentage se situe entre zéro et cent.
:::

## Variations en pourcentage

:::definizione{#variazioni titolo="Variation relative et coefficient multiplicateur"}
Si $x_0>0$ est la valeur initiale et $x_1$ la valeur finale dans la même unité, le **changement relatif** est $r=\dfrac{x_1-x_0}{x_0}$. Exprimé en pourcentage, il est $(100r)\%$. Un signe positif indique une augmentation et un signe négatif une diminution. L’identité $x_1-x_0=rx_0$ donne $x_1=x_0(1+r)$. Le nombre $1+r$ est le facteur multiplicatif pour le changement.

Une augmentation de $p\%$ correspond à un facteur de $1+\dfrac{p}{100}$. Une diminution de $p\%$ correspond à un facteur de $1-\dfrac{p}{100}$. Ces facteurs multiplient la valeur de départ complète. Pour obtenir le changement seul, dans les unités de la quantité, multipliez la valeur de départ par $r$.
:::

:::esempio{titolo="Variations calculées sur des valeurs de référence successives"}
Un réservoir contient $100\,\mathrm{L}$. Le volume augmente de $20\%$ puis diminue de $20\%$ de la valeur atteinte. Le premier facteur est $\dfrac{6}{5}$ et le second est $\dfrac{4}{5}$. Comme le deuxième facteur s’applique à la valeur intermédiaire, le résultat est
$$
\begin{aligned}
V_1&=100\,\mathrm{L}\cdot\frac{6}{5}=120\,\mathrm{L},\\[6pt]
V_2&=120\,\mathrm{L}\cdot\frac{4}{5}=96\,\mathrm{L}.
\end{aligned}
$$
La deuxième étape soustrait $24\,\mathrm{L}$ parce que sa valeur de référence est $120\,\mathrm{L}$. La variation globale est de $\dfrac{96-100}{100}=-\dfrac{4}{100}$, donc le volume final est de $4\%$ inférieur au volume initial.

::grafico{assi=0 uguale=1 xmin=-0.65 xmax=3.55 ymin=-0.4 ymax=4.75 vettori="-0.2,0,3.35,0;-0.2,0,-0.2,4.55" unicolore=1 punti="0,2;1.4,4;2.8,1.6" linee="0,2 1.4,4 2.8,1.6" segmenti="-0.2,1,3.1,1;-0.2,2,3.1,2;-0.2,3,3.1,3;-0.2,4,3.1,4" etichette="-0.58,0,80;-0.58,1,90;-0.62,2,100;-0.62,3,110;-0.62,4,120;-0.18,4.61,V (L);-0.10,-0.27,Début;1.27,-0.27,Augmentation;2.52,-0.27,Diminution;2.94,1.58,96 L" titolo="L’échelle verticale commence à $80\,\mathrm{L}$. Les segments relient les trois volumes calculés."}
:::

::::teorema{#variazioni-successive titolo="Combiner deux variations en pourcentage"}
Une valeur initiale $x_0>0$ subit un changement relatif $r_1$, avec $r_1>-1$, puis un changement relatif $r_2$ basé sur la valeur atteinte. L’hypothèse $r_1>-1$ garantit que la valeur intermédiaire est positive et peut servir de base. La valeur finale est $x_2=x_0(1+r_1)(1+r_2)$ et la variation relative globale est de
$$
r=r_1+r_2+r_1r_2.
$$
Cette formule donne le changement global sans exiger la valeur initiale. Par exemple, une augmentation de $20\%$ suivie d’une diminution de $20\%$ donne $r=\dfrac{1}{5}-\dfrac{1}{5}-\dfrac{1}{25}=-\dfrac{4}{100}$, une diminution de $4\%$ pour toute valeur initiale. Lorsque $r_1$ et $r_2$ sont tous deux non nul, le terme $r_1r_2$ est non nul, donc le changement global diffère de la somme $r_1+r_2$.

:::dimostrazione
Appliquer la définition du facteur multiplicatif deux fois. La première étape donne $x_1=x_0(1+r_1)$, ce qui est positif parce que $x_0>0$ et $1+r_1>0$. La deuxième étape utilise $x_1$ comme base, donc $x_2=x_1(1+r_2)=x_0(1+r_1)(1+r_2)$. Comme $x_0>0$, diviser par $x_0$ donne
$$
\begin{aligned}
r&=\frac{x_2-x_0}{x_0}=(1+r_1)(1+r_2)-1\\[6pt]
&=1+r_1+r_2+r_1r_2-1\\[6pt]
&=r_1+r_2+r_1r_2.
\end{aligned}
$$
:::
::::

:::esempio{titolo="Baisse qui compense une hausse"}
Une mesure passe de $40$ à $50$. L’augmentation relative est de $\dfrac{50-40}{40}=\dfrac{1}{4}$, donc la hausse en pourcentage est de $25\%$. Pour revenir à $40$, nous devons soustraire $10$ à partir de $50$. La diminution relative est donc de $\dfrac{10}{50}=\dfrac{1}{5}$, ou $20\%$. En termes de facteurs, $\dfrac{5}{4}\cdot\dfrac{4}{5}=1$. Pour inverser un changement avec un facteur positif, le facteur suivant doit être sa réciprocité.
:::

:::osservazione{titolo="Points de pourcentage et variation relative"}
Si le pourcentage de masse augmente de $10\%$ à $12\%$, la différence est de deux **Pourcentage**. Par rapport à la valeur initiale, la variation de la fraction massique est de $\dfrac{12-10}{10}=\dfrac{1}{5}$, ou $20\%$. Les points de pourcentage expriment la différence entre les deux niveaux. Le pourcentage de variation exprime la différence en fraction du premier niveau.
:::

:::esempio{titolo="Retrouver la valeur avant une baisse"}
Après une perte de $15\%$, une masse est $68\,\mathrm{g}$. Puisque la valeur finale est $85\%$ de la valeur initiale, le facteur multiplicatif est $\dfrac{85}{100}$. La masse initiale est
$$
\begin{aligned}
m_0
&=68\,\mathrm{g}\cdot\frac{100}{85}\\[6pt]
&=80\,\mathrm{g}.
\end{aligned}
$$
Pour vérifier, utilisez la base d’origine. La prise de $15\%$ de $80\,\mathrm{g}$ donne $12\,\mathrm{g}$, et la soustraction de $80\,\mathrm{g}$ donne $68\,\mathrm{g}$. L’ajout de $15\%$ à $68\,\mathrm{g}$ donnerait plutôt $78.2\,\mathrm{g}$ car il utiliserait la valeur finale comme base.
:::

## Moyennes pondérées et composition

:::definizione{#media titolo="Moyenne pondérée"}
Pour deux valeurs $x_1,x_2$ données dans la même unité et deux poids positifs $w_1,w_2$ qui partagent une unité commune, la **moyenne pondérée** est
$$
\overline{x}=\frac{w_1x_1+w_2x_2}{w_1+w_2}.
$$
Le poids détermine la quantité de chaque valeur contribue au résultat. Si les poids sont égaux, le résultat est la moyenne arithmétique. Si une valeur a trois fois le poids de l’autre, elle contribue aux trois quarts du poids moyen. La moyenne a la même unité que les valeurs parce que l’unité commune des poids s’annule.
:::

:::esempio{titolo="Mélanger deux solutions"}
Mélanger $100\,\mathrm{mL}$ d’une solution à $2\,\mathrm{g/L}$ avec $300\,\mathrm{mL}$ d’une solution du même soluté à $6\,\mathrm{g/L}$. Supposons que les volumes sont additifs et que le soluté est conservé. Le rapport de volume est de $1$ à $3$. Par conséquent, le premier échantillon représente le quart du volume final et le deuxième, les trois quarts.
$$
\begin{aligned}
c_f
&=\frac{1}{4}\cdot2\,\mathrm{g/L}
  +\frac{3}{4}\cdot6\,\mathrm{g/L}\\[6pt]
&=5\,\mathrm{g/L}.
\end{aligned}
$$
La concentration finale est plus proche de $6\,\mathrm{g/L}$ car cet échantillon a le plus grand volume. On peut aussi ajouter les masses de solutés dans les deux échantillons. Leurs volumes en litres sont $0.1\,\mathrm{L}$ et $0.3\,\mathrm{L}$, de sorte que les masses solutées sont $0.2\,\mathrm{g}$ et $1.8\,\mathrm{g}$, respectivement. Le rapport $2\,\mathrm{g}$ à $0.4\,\mathrm{L}$ confirme le résultat.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=4.5 ymin=-0.6 ymax=2.15 poligoni="1,0 4,0 4,0.8 1,0.8" linee="0,0 4,0 4,0.8 0,0.8 0,0;1,0 1,0.8" etichette="0.48,1.17,100 mL;2.50,1.17,300 mL;0.48,0.39,2 g/L;2.50,0.39,6 g/L" titolo="Les largeurs représentent les volumes. La concentration plus élevée a trois fois le poids."}
:::

:::esempio{titolo="Déterminer la fraction volumique à partir d’un échantillon"}
Nous voulons $200\,\mathrm{mL}$ d’un mélange à $7\,\mathrm{g/L}$, en partant de deux solutions du même soluté à $4\,\mathrm{g/L}$ et $9\,\mathrm{g/L}$. Assumer les volumes d’additifs et la conservation du soluté. Soit $q$ la fraction du volume final fournie par la solution à $9\,\mathrm{g/L}$. La fraction restante est $1-q$. En exprimant les concentrations en grammes par litre, la moyenne pondérée donne
$$
\begin{aligned}
7&=4(1-q)+9q\\[6pt]
 &=4+5q,\\[6pt]
q&=\frac{7-4}{9-4}=\frac{3}{5}.
\end{aligned}
$$
Nous avons donc besoin de $\dfrac{3}{5}\cdot200\,\mathrm{mL}=120\,\mathrm{mL}$ de la deuxième solution et de $80\,\mathrm{mL}$ de la première. La fraction peut également être lue à partir de l’échelle de concentration. La cible est de trois unités au-dessus de la concentration inférieure dans un intervalle de cinq unités de large.
:::

::::teorema{#intervallo-medie titolo="Encadrement d’une moyenne pondérée"}
Soit $x_1\le x_2$ deux valeurs et $w_1,w_2$ deux poids positifs. La moyenne pondérée se situe dans l’intervalle entre $x_1$ et $x_2$. Si $x_1<x_2$, la moyenne se situe strictement entre les deux paramètres. Cette propriété exclut les résultats incompatibles avec les données du mélange.

:::dimostrazione
Soit $q=\dfrac{w_2}{w_1+w_2}$ indique le poids relatif de la deuxième valeur. Puisque les deux poids sont positifs, $0<q<1$. On peut écrire $\overline{x}=x_1+q(x_2-x_1)$. La différence $x_2-x_1$ est non négative, donc la multiplier par $q$ donne une valeur entre zéro et la différence elle-même. L’ajout de $x_1$ donne l’intervalle indiqué, avec des inégalités strictes si la différence est positive.
:::
::::

:::osservazione{titolo="Contrôle de la concentration requise"}
Compte tenu de deux solutions aux points $2\,\mathrm{g/L}$ et $7\,\mathrm{g/L}$, respectivement, un mélange contenant un volume positif de chacune a une concentration supérieure à $2\,\mathrm{g/L}$ et inférieure à $7\,\mathrm{g/L}$ selon les hypothèses du modèle. Pour obtenir exactement $7\,\mathrm{g/L}$, nous ne devons utiliser que le deuxième échantillon. Le volume total détermine la quantité de chaque échantillon nécessaire, tandis que la concentration cible détermine leur rapport.
:::

:::attenzione{titolo="Les poids dépendent de la grandeur conservée"}
Calculer le pourcentage de masse dans un mélange en pondérant les échantillons en masse. Calculer la concentration massique, exprimée en masse par unité de volume, en pondérant les échantillons en volume si les volumes sont additifs et si la masse solutée est conservée. La moyenne arithmétique des deux concentrations dans l’exemple serait $4\,\mathrm{g/L}$, donnant une valeur différente de $5\,\mathrm{g/L}$. Ce calcul attribuerait le même poids à des échantillons de volumes différents.
:::
