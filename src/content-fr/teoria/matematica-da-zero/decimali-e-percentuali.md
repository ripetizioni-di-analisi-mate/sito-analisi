---
titolo: "Nombres décimaux, proportions et pourcentages"
sommario: "Calculer avec les nombres décimaux, les arrondir et passer d’une fraction à son écriture décimale et inversement. Utiliser les rapports, les échelles et les proportions, reconnaître la proportionnalité directe ou inverse et calculer des pourcentages, des remises, des augmentations et des variations successives."
---

## Nombres décimaux

:::definizione{#numeri-decimali titolo="Nombres décimaux"}
Un **nombre décimal** peut s’écrire à l’aide d’une virgule, par exemple $3.58$. Les chiffres à gauche de la virgule forment la **partie entière** et ceux à droite la **partie décimale**. Dans la partie décimale, le premier chiffre indique les dixièmes, le deuxième les centièmes et le troisième les millièmes.
$$
0.1 = \frac{1}{10} ,
\qquad
0.01 = \frac{1}{100} ,
\qquad
0.001 = \frac{1}{1000} .
$$
En d’autres termes, chaque endroit à droite a un dixième de la valeur de la place précédente, tout comme avec ceux, des dizaines et des centaines dans les nombres naturels. Par exemple,
$$
3.58 = 3 + \frac{5}{10} + \frac{8}{100} ,
$$
c’est-à-dire les $3$, les $5$ dixièmes et les $8$ centièmes. L’ajout de zéros à la fin de la partie fractionnaire ne modifie pas le nombre, donc $2.5 = 2.50 = 2.500$. Les décimales représentent des quantités qui se situent entre deux nombres naturels, comme un prix de $2.50$ euros ou une longueur de $1.75$ mètres.

::grafico{assi=0 uguale=1 linee="-0.6,0 10.8,0;10.4,0.2 10.8,0 10.4,-0.2;0,-0.3 0,0.3;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.25 5,0.25;6,-0.15 6,0.15;7,-0.15 7,0.15;8,-0.15 8,0.15;9,-0.15 9,0.15;10,-0.3 10,0.3" punti="3,0,pieno;7.5,0,pieno" etichette="-0.15,-0.9,0;4.55,-0.9,0.5;9.85,-0.9,1;2.65,0.6,0.3;6.95,0.6,0.75" xmin=-1 xmax=11 ymin=-1.4 ymax=1.3 titolo="Le segment de $0$ à $1$ est divisé en dix parties égales. Le nombre $0.3$ se situe à la troisième graduation après zéro et $0.75$ à mi-chemin entre $0.7$ et $0.8$"}

:::

:::teorema{#confronto-decimali titolo="Comparer des nombres décimaux"}
De deux nombres décimaux, le plus grand est celui qui a la plus grande partie entière. Si les parties entières sont égales, comparer les chiffres des dixièmes. Si les chiffres des dixièmes sont aussi égaux, comparer ceux des centièmes, et ainsi de suite de gauche à droite. Par exemple, $4.2 > 3.9$ parce que $4 > 3$. On a aussi $2.48 < 2.5$ car les parties entières sont égales et les chiffres des dixièmes sont respectivement $4$ et $5$. Cette règle permet de classer les nombres décimaux et de les placer sur la droite graduée.
:::

:::attenzione
Un nombre qui possède davantage de chiffres après la virgule peut être inférieur à un nombre qui en possède moins. Par exemple, $0.65 < 0.7$ même si $65$ est plus grand que $7$. En écrivant $0.7 = 0.70$, on obtient le même nombre de décimales pour les deux nombres. Il suffit alors de comparer $65$ centièmes à $70$ centièmes.
:::

## Calculer avec des nombres décimaux

:::teorema{#addizione-sottrazione-decimali titolo="Addition et soustraction"}
Pour additionner ou soustraire deux nombres décimaux, les écrire l’un sous l’autre en alignant les virgules pour que les dixièmes se trouvent sous les dixièmes et les centièmes sous les centièmes. Remplissez les endroits vides avec des zéros. Effectuer ensuite l’opération comme pour des entiers naturels et placer la virgule dans la même colonne. Par exemple,
$$
\begin{array}{r}
12.50 \\
+\ \ 3.47 \\
\hline
15.97
\end{array}
\qquad\qquad
\begin{array}{r}
8.00 \\
-\ \ 2.35 \\
\hline
5.65
\end{array}
$$
En alignant les virgules, on additionne des chiffres de même rang, comme on le fait pour les dizaines.
:::

:::richiamo{titolo="Multiplication de fractions"}
Si $b \neq 0$ et $d \neq 0$, alors $\dfrac{a}{b} \cdot \dfrac{c}{d} = \dfrac{a \cdot c}{b \cdot d}$.
:::

::::teorema{#moltiplicazione-decimali titolo="Multiplication"}
Pour multiplier deux nombres décimaux, commencer par les multiplier sans tenir compte des virgules. Le nombre de décimales dans le produit est le nombre total de décimales dans les deux facteurs. Par exemple,
$$
2.4 \cdot 0.15 = 0.360 = 0.36 ,
$$
parce que $24 \cdot 15 = 360$ et les facteurs ont $1 + 2 = 3$ décimales dans tous. De même, $0.4 \cdot 0.3 = 0.12$ parce que $4 \cdot 3 = 12$ et deux décimales sont nécessaires.

:::dimostrazione
Écrire chaque facteur en fraction avec le dénominateur $10$, $100$ ou $1000$. Pour le premier exemple,
$$
2.4 \cdot 0.15 = \frac{24}{10} \cdot \frac{15}{100} = \frac{24 \cdot 15}{10 \cdot 100} = \frac{360}{1000} = 0.360 .
$$
Le dénominateur $1000$ a trois zéros, un pour la décimale en $2.4$ et deux pour la décimale en $0.15$. Le résultat a donc trois décimales.
:::
::::

:::teorema{#moltiplicazione-divisione-per-10 titolo="Multiplication et division par 10, 100 et 1 000"}
Multiplier un nombre par $10$, $100$ ou $1000$ revient à déplacer la virgule d’un, de deux ou de trois rangs vers la droite. La diviser par $10$, $100$ ou $1000$ déplace le point un, deux ou trois endroits à gauche. Ajouter des zéros où les chiffres sont manquants. Par exemple,
$$
3.25 \cdot 100 = 325 ,
\qquad
0.6 \cdot 1000 = 600 ,
\qquad
\frac{47}{1000} = 0.047 .
$$
La règle découle de la multiplication décimale parce que $3.25 \cdot 100 = \dfrac{325}{100} \cdot 100 = 325$. Il peut également être utilisé pour convertir des unités de mesure. Par exemple, les $1.8$ mètres sont des $1.8 \cdot 100 = 180$ centimètres.
:::

:::richiamo{titolo="Invariance du quotient"}
Si $b \neq 0$ et $k \neq 0$, alors $\dfrac{a}{b} = \dfrac{a \cdot k}{b \cdot k}$.
:::

:::teorema{#divisione-decimali titolo="Division"}
Pour diviser une décimale par une autre, multipliez le dividende et le diviseur par $10$, $100$ ou $1000$, selon les besoins, afin de faire du diviseur un nombre naturel. Alors, exécutez la division. Le quotient reste le même par la propriété invariance de la division. Par exemple,
$$
\frac{7.5}{0.25} = \frac{7.5 \cdot 100}{0.25 \cdot 100} = \frac{750}{25} = 30 ,
\qquad
\frac{1.2}{0.4} = \frac{12}{4} = 3 .
$$
Dans le deuxième exemple, le dividende et le diviseur ont été multipliés par $10$.
:::

:::osservazione{#moltiplicare-per-numeri-minori-di-uno titolo="Multiplier par un nombre inférieur à 1"}
Lorsqu’un nombre positif est multiplié par une décimale entre $0$ et $1$, le résultat est inférieur au nombre original. Par exemple, $8 \cdot 0.5 = 4$ parce que multiplier par $0.5 = \dfrac{1}{2}$ signifie prendre la moitié. Lorsqu’un nombre positif est divisé par une décimale entre $0$ et $1$, le résultat est *plus*. Par exemple, $\dfrac{8}{0.5} = \dfrac{80}{5} = 16$ parce que $8$ contient des moitiés de $16$.
:::

## Arrondi

:::definizione{#arrotondamento titolo="Arrondi"}
À **ronde** un nombre au dixième, centième ou un autre endroit le plus proche doit le remplacer par le nombre le plus proche dont les chiffres se terminent à cet endroit. Regardez le chiffre immédiatement à droite de l’endroit d’arrondi.

- Si le chiffre suivant est $0$, $1$, $2$, $3$ ou $4$, le chiffre de l’endroit d’arrondi reste le même.
- Si le chiffre suivant est $5$, $6$, $7$, $8$ ou $9$, le chiffre de la place d’arrondi augmente de $1$.

Dans les deux cas, déposez les chiffres restants. Par exemple, $2.64$ tourne à $2.6$ au dixième le plus proche parce que le centième chiffre est $4$, tandis que $3.85$ tourne à $3.9$ parce que le centième chiffre est $5$. Le nombre $3.85$ se situe à mi-chemin entre $3.8$ et $3.9$, et la règle le tourne à $3.9$. Nous tournons quand un résultat a plus de chiffres que nécessaire pour son utilisation prévue. Par exemple, un prix de $12.347$ euros arrondi au centième le plus proche est de $12.35$ euros.

::grafico{assi=0 uguale=1 linee="-0.6,0 10.8,0;10.4,0.2 10.8,0 10.4,-0.2;0,-0.3 0,0.3;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.25 5,0.25;6,-0.15 6,0.15;7,-0.15 7,0.15;8,-0.15 8,0.15;9,-0.15 9,0.15;10,-0.3 10,0.3" punti="4,0,pieno" segmenti="0,0.6,4,0.6;4,1.3,10,1.3" etichette="-0.7,-0.9,2.60;3.3,-0.9,2.64;9.3,-0.9,2.70;1.4,0.8,0.04;6.4,1.5,0.06" xmin=-1 xmax=11 ymin=-1.4 ymax=2 titolo="Le nombre $2.64$ est $0.04$ loin de $2.6$ et $0.06$ loin de $2.7$, donc il tourne à $2.6$ au dixième le plus proche"}

:::

:::esempio{titolo="Arrondi avec retenue"}
Le nombre $7.96$ tourne à $8.0$ au dixième le plus proche. Son centième chiffre est $6$, de sorte que les $9$ dixièmes deviennent $10$ dixièmes, ou une unité supplémentaire entière. Le nombre $0.4982$ tourne à $0.50$ au centième le plus proche pour la même raison. Le zéro final montre que le nombre a été arrondi au centième le plus proche.
:::

## Fractions et nombres décimaux

:::definizione{#da-frazione-a-decimale titolo="Écriture décimale d’une fraction"}
Une fraction est le quotient de son numérateur et de son dénominateur, comme on l’a vu dans le chapitre sur les fractions. Par conséquent, la division du numérateur par le dénominateur donne la décimale correspondant à la fraction. Par exemple, $\dfrac{3}{4} = 0.75$ parce que $3$ divisé par $4$ donne $0.75$, et $\dfrac{9}{5} = 1.8$. La division a deux résultats possibles.

- À un moment donné, le reste est $0$ et la division se termine. Le résultat est appelé un **écriture décimale finie**, tel que $0.75$.
- Le reste n’égale jamais $0$, et au-delà d’un certain point, les mêmes chiffres répètent. Le résultat est appelé un **écriture décimale périodique**.

Par exemple, $\dfrac{1}{3} = 0.333\ldots$, où le chiffre $3$ se répète indéfiniment. Le groupe de chiffres qui se répète est appelé **répéter le bloc**. Une barre est tirée dessus, donc $\dfrac{1}{3} = 0.\overline{3}$.
:::

:::definizione{#decimali-periodici titolo="Développements décimaux périodiques simples ou mixtes"}
Une écriture décimale périodique est **pure** si la période commence immédiatement après la virgule, comme dans $0.\overline{3}$ ou $2.\overline{18}$. Elle est **mélangé** si des chiffres s’intercalent entre la virgule et la période. Ces chiffres forment la **partie non répétitive**. Par exemple,
$$
\frac{7}{6} = 1.1666\ldots = 1.1\overline{6} ,
$$
où la partie entière est $1$, la partie non répétitive est $1$ et le bloc répétitif est $6$. Cette distinction aide à écrire la fraction correspondant à une décimale répétée.
:::

:::teorema{#decimali-limitati-periodici titolo="Quand le développement décimal est-il fini ?"}
Considérer une fraction en termes les plus bas. Si le dénominateur n’a pas d’autres facteurs premiers que $2$ et $5$, l’écriture décimale est finie. Sinon, ça se répète. Par exemple, $\dfrac{7}{20}$ donne une décimale de fin parce que $20 = 2^2 \cdot 5$, et en effet $\dfrac{7}{20} = 0.35$. En revanche, $\dfrac{5}{12}$ donne une décimale répétée parce que $12 = 2^2 \cdot 3$ contient le facteur $3$, et en effet $\dfrac{5}{12} = 0.41\overline{6}$.

La règle découle du fait que $10 = 2 \cdot 5$. Lorsque le dénominateur ne contient que les facteurs $2$ et $5$, la fraction peut être écrite comme une fraction équivalente avec le dénominateur $10$, $100$ ou $1000$. Par exemple, $\dfrac{7}{20} = \dfrac{7 \cdot 5}{20 \cdot 5} = \dfrac{35}{100}$. Avec un autre facteur de premier ordre dans le dénominateur, comme $3$, c’est impossible parce que les nombres $10$, $100$, $1000, \ldots$ n’ont que $2$ et $5$ comme facteurs de premier ordre.
:::

:::teorema{#frazione-decimale-limitato titolo="Écrire un nombre décimal sous forme de fraction"}
À une écriture décimale finie correspond une fraction dont le numérateur est le nombre écrit sans virgule et le dénominateur est $1$ suivi d’autant de zéros qu’il y a de chiffres après la virgule. La fraction est ensuite réduite à des termes plus bas. Par exemple,
$$
0.35 = \frac{35}{100} = \frac{7}{20} ,
\qquad
2.4 = \frac{24}{10} = \frac{12}{5} .
$$
La règle suit les valeurs de place des chiffres parce que $0.35$ est $35$ centièmes et $2.4$ est $24$ dixièmes.
:::

::::teorema{#frazione-generatrice titolo="Passer d’une écriture décimale périodique à une fraction"}
Chaque décimale répétée peut être écrite sous la forme d’une **fraction équivalente** selon la procédure suivante.

- Pour le numérateur, écrivez le nombre sans point décimal jusqu’à la fin du premier bloc répétitif, puis soustrayez le nombre formé par les chiffres avant le bloc.
- Pour le dénominateur, écrivez un $9$ pour chaque chiffre dans le bloc répétitif, suivi d’un $0$ pour chaque chiffre dans la partie non répétitive.

Par exemple,
$$
0.\overline{45} = \frac{45}{99} = \frac{5}{11} ,
\qquad
1.2\overline{3} = \frac{123 - 12}{90} = \frac{111}{90} = \frac{37}{30} .
$$
Les fractions équivalentes permettent de calculer avec des écritures décimales périodiques, impossibles à écrire intégralement en colonnes puisqu’elles comportent une infinité de chiffres. Par exemple, $0.\overline{3} + 0.\overline{6} = \dfrac{3}{9} + \dfrac{6}{9} = 1$.

:::dimostrazione
Soit $x = 0.\overline{45}$, c’est-à-dire $x = 0.4545\ldots$. Le bloc répétitif a deux chiffres, donc nous multiplions par $100$ pour déplacer la virgule deux places.
$$
100 \cdot x = 45.4545\ldots
$$
Les nombres $100 \cdot x$ et $x$ ont la même partie fractionnelle. Par conséquent, soustraire $x$ de $100 \cdot x$ annule les chiffres fractionnaires et laisse $99 \cdot x = 45$, c’est-à-dire $x = \dfrac{45}{99}$.

Pour $x = 1.2\overline{3}$, c’est-à-dire $x = 1.2333\ldots$, déplacez d’abord la décimale au-delà de la partie non répétitive et passez ensuite au-delà du bloc répétitif.
$$
10 \cdot x = 12.333\ldots ,
\qquad
100 \cdot x = 123.333\ldots
$$
Ces deux nombres ont la même partie fractionnelle, donc $100 \cdot x - 10 \cdot x = 123 - 12$, c’est-à-dire $90 \cdot x = 111$. Il s’ensuit que $x = \dfrac{111}{90}$, précisément la fraction donnée par la règle.
:::
::::

:::osservazione{#numeri-razionali-decimali titolo="Nombre décimal et nombre rationnel"}
Chaque fraction donne une décimale de fin ou de répétition, et chaque décimale de fin ou de répétition égale une fraction. Par conséquent, les nombres rationnels $\mathbb{Q}$, introduits dans le chapitre sur les fractions, sont précisément les décimales de fin et de répétition. Par exemple, $0.125 = \dfrac{1}{8}$ et $0.\overline{1} = \dfrac{1}{9}$ sont des nombres rationnels. Le chapitre sur les puissances et les racines introduit un nombre, $\sqrt{2}$, qui a infiniment beaucoup de décimales sans bloc répétitif.
:::

## Rapports et échelles

:::definizione{#rapporto titolo="Rapport"}
Le **rapport** de deux nombres $a$ et $b$, avec $b \neq 0$, est le quotient $\dfrac{a}{b}$, également écrit $a : b$. Un rapport indique combien de fois le deuxième nombre correspond au premier, ou quelle fraction du second représente le premier. Par exemple, dans un groupe d’adultes $12$ et d’enfants $8$, le rapport entre les adultes et les enfants est de
$$
\frac{12}{8} = \frac{3}{2} ,
$$
signifie qu’il y a $3$ adultes pour chaque enfant $2$. Un ratio peut être simplifié comme une fraction.

::grafico{assi=0 uguale=1 punti="0,1.2,pieno;1,1.2,pieno;2,1.2,pieno;0.5,0,vuoto;1.5,0,vuoto;4,1.2,pieno;5,1.2,pieno;6,1.2,pieno;4.5,0,vuoto;5.5,0,vuoto;8,1.2,pieno;9,1.2,pieno;10,1.2,pieno;8.5,0,vuoto;9.5,0,vuoto;12,1.2,pieno;13,1.2,pieno;14,1.2,pieno;12.5,0,vuoto;13.5,0,vuoto" segmenti="3,-0.5,3,1.7;7,-0.5,7,1.7;11,-0.5,11,1.7" etichette="-3.4,1.2,adultes;-3.4,0,Enfants" xmin=-3.6 xmax=15 ymin=-0.8 ymax=2 titolo="Les adultes $12$ (points solides) et les enfants $8$ (points ouverts) forment des groupes égaux $4$, chacun avec les adultes $3$ et les enfants $2$, de sorte que le rapport des adultes aux enfants est de $\dfrac{3}{2}$"}

Si les quantités sont de même nature, comme deux longueurs, elles doivent d’abord être exprimées dans la même unité. Le rapport entre $30$ cm et $2$ m est de $\dfrac{30}{200} = \dfrac{3}{20}$ car $2$ m est de $200$ cm. Si les quantités sont de différents types, leur rapport est une nouvelle quantité. Par exemple, voyager à $150$ km en $2$ heures donne $\dfrac{150}{2} = 75$ kilomètres par heure, la vitesse moyenne.
:::

:::definizione{#scala titolo="Échelle d’une carte"}
L’**échelle** d’une carte ou d’un dessin est le rapport d’une longueur sur le dessin à la longueur réelle correspondante. Une échelle de $1 : 50\,000$ signifie que $1$ cm sur la carte représente $50\,000$ cm sur le sol. Comme $1$ m $= 100$ cm, nous avons
$$
50\,000 \text{ cm} = \frac{50\,000}{100} \text{ m} = 500 \text{ m} .
$$
Deux villes qui sont à $6$ cm de distance sur la carte sont donc à $6 \cdot 500 = 3000$ m de distance, ou $3$ km. L’échelle peut être utilisée pour trouver des distances réelles par rapport aux distances mesurées sur la carte, et vice versa.

::grafico{assi=0 uguale=1 linee="-0.3,1.5 6.6,1.5;-0.3,0 6.6,0;0,1.35 0,1.65;1,1.35 1,1.65;2,1.35 2,1.65;3,1.35 3,1.65;4,1.35 4,1.65;5,1.35 5,1.65;6,1.35 6,1.65;0,-0.15 0,0.15;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.15 5,0.15;6,-0.15 6,0.15" punti="0,1.5,pieno;6,1.5,pieno;0,0,pieno;6,0,pieno" segmenti="0,0.2,0,1.3;6,0.2,6,1.3" etichette="-0.1,2.1,0;0.9,2.1,1;1.9,2.1,2;2.9,2.1,3;3.9,2.1,4;4.9,2.1,5;5.7,2.1,6 cm;-0.2,-0.75,0;1.8,-0.75,1;3.8,-0.75,2;5.6,-0.75,3 km;-2.9,1.5,carte;-2.9,0,distance réelle" xmin=-3.2 xmax=7.2 ymin=-1.3 ymax=2.6 titolo="A une échelle de $1 : 50\,000$, chaque centimètre sur la carte représente $500$ m au sol, de sorte que le $6$ cm entre les deux villes correspond à $3$ km"}
:::

## Proportions

:::definizione{#proporzione titolo="Proportion"}
Un **pourcentage** est une égalité entre deux rapports,
$$
a : b = c : d ,
$$
lire « $a$ est à $b$ comme $c$ est à $d$ », avec $b \neq 0$ et $d \neq 0$. Les nombres $a$ et $d$ sont appelés **extrêmes**, et les nombres $b$ et $c$ sont appelés **signifie**. Par exemple, $2 : 3 = 8 : 12$ est une proportion parce que $\dfrac{2}{3}$ et $\dfrac{8}{12}$ sont des fractions équivalentes. Les extrêmes sont $2$ et $12$, et les moyens sont $3$ et $8$.
:::

::::teorema{#proprieta-fondamentale titolo="Égalité des produits en croix"}
Dans toute proportion, le produit des moyens est égal au produit des extrêmes.
$$
a : b = c : d
\qquad \text{si et seulement si} \qquad
a \cdot d = b \cdot c .
$$
En effet, dans la proportion $2 : 3 = 8 : 12$ nous avons $2 \cdot 12 = 24$ et $3 \cdot 8 = 24$. La propriété peut être utilisée pour vérifier si quatre nombres forment une proportion. Par exemple, $3 : 5 = 9 : 16$ n’est *pas* une proportion parce que $3 \cdot 16 = 48$ et $5 \cdot 9 = 45$.

:::dimostrazione
La proportion signifie que $\dfrac{a}{b} = \dfrac{c}{d}$. Multiplier les deux côtés par $b \cdot d$. Sur la gauche, le facteur $b$ s’annule, laissant $a \cdot d$. Sur la droite, le facteur $d$ s’annule, laissant $c \cdot b$. Par conséquent, $a \cdot d = b \cdot c$. En utilisant les nombres dans l’exemple, multiplier $\dfrac{2}{3} = \dfrac{8}{12}$ par $3 \cdot 12 = 36$ donne $2 \cdot 12 = 8 \cdot 3$, c’est-à-dire $24 = 24$. Inversement, si $a \cdot d = b \cdot c$, diviser les deux côtés par $b \cdot d$ donne $\dfrac{a}{b} = \dfrac{c}{d}$ à nouveau.
:::
::::

:::teorema{#termine-incognito titolo="Trouver le terme inconnu d’une proportion"}
Si un terme d’une proportion est inconnu, indiquez-le par $x$ et utilisez la propriété du produit en croix pour la trouver.

- Une moyenne inconnue est égale au produit des extrêmes divisé par l’autre moyenne.
- Un extrême inconnu est égal au produit des moyens divisés par l’autre extrême.

Par exemple, dans la proportion $4 : 10 = x : 25$, le terme $x$ est une moyenne, donc
$$
x = \frac{4 \cdot 25}{10} = \frac{100}{10} = 10 .
$$
En effet, la propriété du produit en croix donne $4 \cdot 25 = 10 \cdot x$ et diviser les deux côtés par $10$ donne $x = \dfrac{4 \cdot 25}{10}$. Dans la proportion $1.5 : 2 = 6 : x$ le terme $x$ est un extrême, donc
$$
x = \frac{2 \cdot 6}{1.5} = \frac{12}{1.5} = \frac{120}{15} = 8 .
$$
:::

## Grandeurs directement ou inversement proportionnelles

:::definizione{#direttamente-proporzionali titolo="Grandeurs directement proportionnelles"}
Deux quantités $x$ et $y$ sont **directement proportionnel** si leur rapport $\dfrac{y}{x}$ est toujours le même nombre $k$, appelé la **constante de proportionnalité**. Puis $y = k \cdot x$, et quand $x$ double ou triple, $y$ double ou triple également. Par exemple, si un ordinateur portable coûte $2$ euros, le coût $y$ des ordinateurs portables $x$ est $y = 2 \cdot x$.

| nombre de carnets $x$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- |
| Coût $y$ en euros | $2$ | $4$ | $6$ | $8$ |

Dans chaque colonne, le rapport est $\dfrac{y}{x} = 2$. Dans le plan cartésien, les points de la table sont situés sur une droite à travers l’origine.

::grafico{f="2*x+0*sqrt(x)" punti="1,2,pieno;2,4,pieno;3,6,pieno;4,8,pieno" segmenti="3,0,3,6;0,6,3,6" xmin=-1 xmax=6 ymin=-2 ymax=12 nomi="x,y" legenda="y = 2x" titolo="Les points donnant le coût $y$ de $x$ cahiers à $2$ euros chacun se trouvent sur une droite à travers l’origine parce que $\dfrac{y}{x} = 2$ à chaque point"}

:::

:::attenzione
Deux quantités peuvent augmenter ensemble sans être directement proportionnelles. Un taxi facture $3$ euros au début d’un voyage et $1$ euros par kilomètre. Un trajet de $2$ km coûte $3 + 2 = 5$ euros, et un trajet de $4$ km coûte $3 + 4 = 7$ euros. La distance double, mais le tarif va de $5$ à $7$ euros et ne double pas. En effet, les rapports $\dfrac{5}{2}$ et $\dfrac{7}{4}$ diffèrent.
:::

:::definizione{#inversamente-proporzionali titolo="Grandeurs inversement proportionnelles"}
Deux quantités $x$ et $y$ sont **inversement proportionnelle** si leur produit $x \cdot y$ est toujours le même nombre $k$. Puis $y = \dfrac{k}{x}$, et quand $x$ double, $y$ est réduit de moitié. Par exemple, pour un trajet de $120$ km, la durée $y$ en heures et la vitesse $x$ en kilomètres par heure sont liées par la relation $x \cdot y = 120$.

| vitesse $x$ en kilomètres par heure | $30$ | $40$ | $60$ | $120$ |
| --- | --- | --- | --- | --- |
| durée $y$ en heures | $4$ | $3$ | $2$ | $1$ |

Dans chaque colonne, le produit est $120$. Les points de la table sont situés sur une courbe appelée branche d’une **hyperbole**, qui s’approche des axes sans les toucher.

::grafico{f="120/x+0*sqrt(x)" punti="30,4,pieno;40,3,pieno;60,2,pieno;120,1,pieno" xmin=-20 xmax=180 ymin=-1 ymax=8 nomi="x,y" legenda="y = \dfrac{120}{x}" titolo="Les points donnant le temps $y$ nécessaire pour parcourir $120$ km à la vitesse $x$ se trouvent sur une branche d’une hyperbole parce que $x \cdot y = 120$ à chaque point"}

:::

:::osservazione{#regola-del-tre titolo="Règle de trois"}
Lorsque deux quantités sont proportionnelles et qu’une paire de valeurs et une troisième valeur sont connues, la quatrième valeur peut être trouvée en utilisant une proportion. Cette méthode est appelée la **de trois**.

- Pour des quantités directement proportionnelles, $3$ kg d’oranges coûtent $4.50$ euros, de sorte que le coût $x$ de $5$ kg satisfait $3 : 4.50 = 5 : x$. Cela donne $x = \dfrac{4.50 \cdot 5}{3} = \dfrac{22.50}{3} = 7.50$ euros.
- Pour des quantités inversement proportionnelles, les amis $4$ ont réparti une dépense et payé $15$ euros chacun, donc avec $6$ amis chaque part $x$ satisfait $6 \cdot x = 4 \cdot 15$ parce que le total est le même. Cela donne $x = \dfrac{60}{6} = 10$ euros.

Le type de proportionnalité peut être déterminé en observant ce qui arrive à une quantité lorsque l’autre double. Avec plus d’amis, la part de chaque personne diminue, de sorte que les deux quantités sont inversement proportionnelles.
:::

## Pourcentages

:::definizione{#percentuale titolo="Pourcentage"}
Un **Pourcentage** est une fraction avec le dénominateur $100$, écrit avec le symbole $\%$ et lu « pour cent ».
$$
25\% = \frac{25}{100} = 0.25 ,
\qquad
5\% = \frac{5}{100} = 0.05 ,
\qquad
150\% = \frac{150}{100} = 1.5 .
$$
En d’autres termes, $25\%$ signifie $25$ parties de $100$. Les pourcentages peuvent être utilisés pour comparer les quantités prélevées sur différents totaux, car chaque total est traité comme divisé en parties $100$. Certains pourcentages correspondent à des fractions simples, comme $50\% = \dfrac{1}{2}$, $25\% = \dfrac{1}{4}$, $20\% = \dfrac{1}{5}$ et $10\% = \dfrac{1}{10}$.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,5 0,5" linee="0,0 10,0 10,10 0,10 0,0" segmenti="1,0,1,10;2,0,2,10;3,0,3,10;4,0,4,10;5,0,5,10;6,0,6,10;7,0,7,10;8,0,8,10;9,0,9,10;0,1,10,1;0,2,10,2;0,3,10,3;0,4,10,4;0,5,10,5;0,6,10,6;0,7,10,7;0,8,10,8;0,9,10,9" xmin=-0.5 xmax=10.5 ymin=-0.5 ymax=10.5 titolo="Le carré est divisé en $100$ égal petits carrés. Les carrés ombrés $25$ composent $25\%$ de l’ensemble du carré, c’est-à-dire $\dfrac{25}{100} = \dfrac{1}{4}$"}

:::

:::teorema{#percentuale-di-un-numero titolo="Pourcentage d’un nombre"}
Pour trouver $p\%$ d’un nombre $N$, multipliez $N$ par la fraction $\dfrac{p}{100}$.
$$
\frac{p}{100} \cdot N .
$$
Par exemple, $15\%$ de $80$ est $\dfrac{15}{100} \cdot 80 = \dfrac{1200}{100} = 12$. Multiplier par la décimale, donnant $0.15 \cdot 80 = 12$. Pour trouver $10\%$ d’un nombre, déplacez la virgule à un endroit à gauche, donc $10\%$ de $345$ est $34.5$. Prendre $20\%$ donne deux fois ce montant, ou $69$.
:::

:::osservazione{#tre-problemi-percentuali titolo="Part, pourcentage et total"}
Un calcul en pourcentage comprend trois chiffres, le $N$, le $p\%$ en pourcentage et la partie $P$. Ils satisfont à la proportion
$$
P : N = p : 100 ,
$$
parce que la partie est au total comme $p$ est à $100$. Compte tenu de deux des trois nombres, trouver le troisième en résolvant le terme inconnu de la proportion.

- Pour trouver la partie, $30\%$ de $250$ est $P = \dfrac{30 \cdot 250}{100} = 75$.
- Pour trouver le pourcentage, $18$ sur $72$ est $p\%$ avec $p = \dfrac{18 \cdot 100}{72} = 25$, c’est-à-dire $25\%$.
- Pour trouver le total, si $12$ est $40\%$ d’un nombre $N$, alors $N = \dfrac{12 \cdot 100}{40} = 30$.
:::

## Réductions, augmentations et variations successives en pourcentage

:::richiamo{titolo="Distributivité"}
Pour les trois nombres $a$, $b$ et $c$, nous avons $a \cdot b + a \cdot c = a \cdot (b + c)$.
:::

:::teorema{#aumenti-e-sconti titolo="Augmentations et réductions en pourcentage"}
Une augmentation de $p\%$ multiplie la valeur $V$ par $1 + \dfrac{p}{100}$, et une réduction de $p\%$ multiplie la valeur par $1 - \dfrac{p}{100}$.
$$
V \cdot \left( 1 + \frac{p}{100} \right) ,
\qquad
V \cdot \left( 1 - \frac{p}{100} \right) .
$$
Le nombre par lequel la valeur est multipliée est appelé le **multiplicateur**. Par exemple, un prix de $80$ euros augmenté de $15\%$ devient $80 \cdot 1.15 = 92$ euros, et un prix de $45$ euros actualisé de $20\%$ devient $45 \cdot 0.8 = 36$ euros.

La règle découle de la propriété distributive. Augmenter $80$ par $15\%$ signifie ajouter à $80$ un montant égal à $15\%$ de $80$, c’est-à-dire calculer $80 + 0.15 \cdot 80$. Comme $80 = 80 \cdot 1$, la propriété distributive donne $80 \cdot (1 + 0.15) = 80 \cdot 1.15$ pour cette somme. Le même raisonnement s’applique à une remise, avec soustraction au lieu d’addition.
:::

:::esempio{titolo="Du prix réduit au prix initial"}
Une paire de chaussures à prix réduit de $20\%$ coûte $64$ euros. Le prix réduit est le prix d’origine $V$ multiplié par $0.8$, donc $V \cdot 0.8 = 64$. Par conséquent, la division par le multiplicateur donne le prix initial.
$$
V = \frac{64}{0.8} = \frac{640}{8} = 80 \text{ euros} .
$$
Le résultat est correct car $20\%$ de $80$ est $16$ et $80 - 16 = 64$.
:::

:::definizione{#variazione-percentuale titolo="Variation en pourcentage"}
Lorsqu’une quantité passe d’une valeur initiale $V_1$, différente de $0$, à une valeur finale $V_2$, sa **Variation en pourcentage** est
$$
\frac{V_2 - V_1}{V_1} \cdot 100 .
$$
La différence est divisée par la valeur *initiale*. Le résultat est positif pour une augmentation et négatif pour une diminution. Par exemple, une facture qui passe de $40$ à $46$ euros augmente de $15\%$ parce que $\dfrac{6}{40} \cdot 100 = 15$. Un prix qui tombe de $64$ à $48$ euros a un pourcentage de variation de $-25\%$ parce que $\dfrac{-16}{64} \cdot 100 = -25$, donc le prix diminue de $25\%$.
:::

:::teorema{#percentuali-successive titolo="Variations successives en pourcentage"}
Lorsqu’une valeur subit deux changements successifs en pourcentage, multipliez la valeur originale par les deux multiplicateurs pour trouver la valeur finale. Ceci est dû au fait que la deuxième modification s’applique à la valeur obtenue après la première modification. Par exemple, un prix de $100$ euros actualisé d’abord par $20\%$ puis par $10\%$ devient
$$
100 \cdot 0.8 \cdot 0.9 = 80 \cdot 0.9 = 72 \text{ euros} .
$$
Le multiplicateur global est $0.8 \cdot 0.9 = 0.72$, donc la réduction globale est $28\%$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,5 0,5;3,0 5,0 5,4 3,4;6,0 8,0 8,3.6 6,3.6" linee="-0.5,0 8.5,0" etichette="0.3,5.3,100 €;3.45,4.3,80 €;6.45,3.9,72 €;0.4,-0.7,début;3.4,-0.7,− 20%;6.4,-0.7,− 10%" xmin=-1 xmax=9 ymin=-1.3 ymax=6.2 titolo="Une réduction de $20\%$ réduit $100$ euros à $80$ euros. La prochaine réduction de $10\%$ s’applique à $80$ euros et porte le prix à $72$ euros"}

:::

:::attenzione
Les changements successifs en pourcentage ne peuvent pas être ajoutés. Dans l’exemple avec deux remises, la somme $20\% + 10\% = 30\%$ donnerait un prix final de $70$ euros. Le prix réel est de $72$ euros parce que la réduction $10\%$ s’applique à $80$ euros et s’élève à $8$ euros. Pour la même raison, une augmentation et une réduction du même pourcentage ne s’annulent pas. Par exemple, $100$ euros augmenté de $10\%$ devient $110$ euros, et après une réduction de $10\%$ le prix est $110 \cdot 0.9 = 99$ euros.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,5 0,5;3,0 5,0 5,5.5 3,5.5;6,0 8,0 8,4.95 6,4.95" linee="-0.5,0 8.5,0" segmenti="-0.5,5,8.5,5" etichette="0.3,5.4,100 €;3.3,5.9,110 €;6.45,5.35,99 €;0.4,-0.7,début;3.4,-0.7,+ 10%;6.4,-0.7,− 10%" xmin=-1 xmax=9 ymin=-1.3 ymax=6.6 titolo="L’augmentation de $10\%$ élève $100$ euros à $110$ euros. La réduction $10\%$ s’applique à $110$ euros et porte le prix à $99$ euros, en dessous de la droite en tirets à $100$ euros"}
:::
