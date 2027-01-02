---
titolo: "Équations et mise en équation de problèmes"
sommario: "Manipuler des expressions algébriques et résoudre des équations du premier ou du second degré, des systèmes de deux équations et des inéquations du premier degré. Mettre en équation des problèmes sur les nombres, les âges, les héritages, les pièces de monnaie et les prix."
---

## Expressions algébriques

:::definizione{#espressione-letterale titolo="Expression algébrique"}
Une **expression algébrique** utilise des lettres pour représenter des nombres. Chaque lettre représente un nombre, et le nombre de lettres par substitution donne la **valeur de l’expression**. Pour $a = 4$ et $b = -1$, la valeur de $3a + 2b$ est
$$
3 \cdot 4 + 2 \cdot (-1) = 12 - 2 = 10 .
$$
Les expressions algébriques utilisent une formule pour un calcul qui est répété avec des nombres différents. Le coût des billets $n$ à $8$ euros chacun, avec un forfait de $2$ euros, est de $8n + 2$ euros. Pour $n = 5$, le coût est de $42$ euros.
:::

:::definizione{#monomi titolo="Monômes et termes semblables"}
Un **monôme** est un nombre, appelé coefficient, multiplié par des variables portées à des puissances entières non négatives. Dans $-5a^2b$, le coefficient est $-5$ et la partie variable est $a^2b$. Deux monômes sont **termes semblables** s’ils ont la même partie variable.

- Pour ajouter des termes similaires, conservez la même partie variable et ajoutez les coefficients, comme dans $3x^2 + 5x^2 = 8x^2$. Les monômes $3x^2$ et $5x$ sont des termes différents, leur somme reste donc $3x^2 + 5x$.
- Pour multiplier deux monômes, multipliez leurs coefficients et ajoutez les exposants de chaque variable, comme dans $(2a^2b) \cdot (3ab^3) = 6a^3b^4$.

La règle de l’exposant découle de la définition d’une puissance parce que $a^2 \cdot a = a \cdot a \cdot a = a^3$.
:::

:::definizione{#polinomi titolo="Polynômes et produits de polynômes"}
Un **polynôme** est une somme de monômes, comme $2x^2 - 3x + 1$. Pour le simplifier, ajoutez ensemble des monômes avec la même partie variable. Ceci est appelé combiner comme des termes. Pour multiplier deux polynômes, utilisez la **distributivité**, multipliant chaque terme du premier par chaque terme du second.
$$
\begin{aligned}
(x + 3)(2x - 1) &= 2x^2 - x + 6x - 3 \\[6pt]
&= 2x^2 + 5x - 3 .
\end{aligned}
$$
Un signe moins avant qu’une expression ne renverse le signe de chaque terme, donc $5x - (2x - 4) = 5x - 2x + 4 = 3x + 4$. Ces calculs nous aident à mettre une équation dans sa forme la plus simple avant de la résoudre.
:::

:::attenzione
Le signe moins avant $x - 3$ change les signes des *deux* termes, donc $7 - (x - 3) = 10 - x$. Changer seulement le signe du premier terme donne $7 - x - 3 = 4 - x$, une expression différente. En effet, à $x = 1$ la première expression est égale à $9$ et la seconde à $3$.
:::

## Identités remarquables

:::teorema{#prodotti-notevoli titolo="Identités remarquables"}
Pour deux numéros $a$ et $b$, les identités suivantes sont retenues.
$$
\begin{aligned}
(a + b)^2 &= a^2 + 2ab + b^2 , \\[6pt]
(a - b)^2 &= a^2 - 2ab + b^2 , \\[6pt]
(a + b)(a - b) &= a^2 - b^2 .
\end{aligned}
$$
Ils suivent en élargissant chaque produit avec la propriété distributive. Par exemple, $(a + b)(a + b) = a^2 + ab + ba + b^2$, et les deux termes $ab$ et $ba$ se combinent pour donner **double du produit**, $2ab$. Les formules raccourcissent les calculs algébriques et peuvent aussi simplifier l’arithmétique mentale.
$$
103^2 = (100 + 3)^2 = 10\,000 + 600 + 9 = 10\,609 ,
$$
$$
51 \cdot 49 = (50 + 1)(50 - 1) = 2500 - 1 = 2499 .
$$

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3;3,3 5,3 5,5 3,5" linee="0,0 5,0 5,5 0,5 0,0;3,0 3,5;0,3 5,3" etichette="1.25,1.35,a²;3.75,3.85,b²;3.7,1.35,ab;1.2,3.85,ab;1.4,-0.55,a;3.9,-0.55,b;-0.6,1.35,a;-0.6,3.85,b" xmin=-1 xmax=6 ymin=-1 ymax=6 titolo="Le carré avec la longueur du côté $a + b$ se compose des carrés $a^2$ et $b^2$ et deux rectangles de la surface $ab$, donc $(a + b)^2 = a^2 + 2ab + b^2$. Lorsque $a = 3$ et $b = 2$, les zones des quatre pièces sont $9$, $4$, $6$ et $6$, avec la somme $25 = 5^2$"}

:::

:::attenzione
Le carré d’une somme n’est *pas* la somme des carrés. Avec $a = 3$ et $b = 2$, nous avons $(3 + 2)^2 = 25$, alors que $3^2 + 2^2 = 13$. La différence, $12$, est le double du produit, $2 \cdot 3 \cdot 2$. Le choix $a^2 + b^2$ apparaît souvent dans les quiz pour tester cette erreur.
:::

:::osservazione{#scomposizione titolo="Facteurs communs et factorisation"}
Lire de droite à gauche, ces formules nous permettent d’écrire un polynôme comme produit, ou **facteur** il.

- **Facteurs communs** prend le facteur partagé par chaque terme en dehors des parenthèses, comme dans $4x^2 + 6x = 2x\,(2x + 3)$.
- La différence de deux carrés est le produit de la somme et de la différence de leurs bases, comme dans $x^2 - 9 = (x + 3)(x - 3)$.
- Un trinôme composé de deux carrés et deux fois le produit de leurs bases est le carré d’un binomial, comme dans $x^2 - 10x + 25 = (x - 5)^2$.

Factoring aide à résoudre les équations du second degré avec un terme manquant et de simplifier les expressions rationnelles. Par exemple, pour $x \neq 3$, nous avons $\dfrac{x^2 - 9}{x - 3} = x + 3$.
:::

## Équations du premier degré

:::definizione{#equazione titolo="Équations et solutions"}
Une **équation** indique que deux expressions impliquant un nombre inconnu sont égales. Le nombre à trouver, appelé **inconnue**, est habituellement indiqué par $x$. Une **solution** est une valeur de l’inconnu qui rend l’équation vraie. Résoudre l’équation signifie trouver toutes ses solutions. Le nombre $4$ est une solution de $2x + 3 = 11$ parce que $2 \cdot 4 + 3 = 11$, alors que $3$ n’est pas parce que $2 \cdot 3 + 3 = 9$. Substituer une valeur pour voir si l’équation tient est appelé vérifier la solution. Cela peut également aider à identifier le bon choix sur un quiz.
:::

:::teorema{#principi-di-equivalenza titolo="Propriétés de l’égalité"}
Deux équations sont **équivalent** si elles ont les mêmes solutions. Les deux opérations suivantes transforment une équation en une équation équivalente.

- Premièrement, ajouter le même nombre ou expression aux deux côtés, ou le soustraire des deux côtés. Il s’ensuit que vous pouvez **déplacer un terme sur le signe égal** en changeant son signe.
- Deuxièmement, multipliez ou divisez les deux côtés par le même nombre non nul.

Ces règles le maintiennent parce que l’application de la même opération à deux quantités égales préserve l’égalité. Pour résoudre $5x - 7 = 2x + 8$, déplacez les termes contenant $x$ à gauche et les constantes à droite. Cela donne $3x = 15$. La division par $3$ donne $x = 5$.

::grafico{f="5*x-7;2*x+8" punti="5,18,pieno" segmenti="5,0,5,18" xmin=-1 xmax=8 ymin=-10 ymax=40 legenda="y = 5x - 7;y = 2x + 8" titolo="Les deux côtés de $5x - 7 = 2x + 8$ sont égaux lorsque les lignes se croisent, à $x = 5$, où les deux sont égales à $18$"}

:::

:::teorema{#equazione-primo-grado titolo="Résoudre une équation du premier degré"}
Dans une équation linéaire, l’inconnu ne se produit qu’à la puissance $1$. Pour le résoudre, effacez les dénominateurs numériques en multipliant chaque terme par leur multiple le moins commun. Élargir les produits, déplacer les termes contenant $x$ d’un côté et les constantes de l’autre, et combiner les termes similaires. Cela donne la forme $a\,x = b$, avec trois cas à considérer.

- Si $a \neq 0$, l’équation a une **solution unique**, $x = \dfrac{b}{a}$.
- Si $a = 0$ et $b \neq 0$, l’équation a **aucune solution** parce que $0 \cdot x = b$ est faux pour chaque valeur de $x$. Par exemple, $2x + 1 = 2x + 5$ réduit à $0 \cdot x = 4$.
- Si $a = 0$ et $b = 0$, l’équation est une **identité** et chaque nombre est une solution. Par exemple, $2\,(x + 1) = 2x + 2$ réduit à $0 \cdot x = 0$.

::grafico{f="2*x+1;2*x+5" xmin=-4 xmax=4 ymin=-8 ymax=12 legenda="y = 2x + 1;y = 2x + 5" titolo="Les graphiques des deux côtés de $2x + 1 = 2x + 5$ sont des lignes parallèles distinctes, donc ils n’ont pas de point commun et l’équation n’a pas de solution"}
:::

:::esempio{titolo="Équation comportant des dénominateurs"}
Pour résoudre
$$
\frac{x}{2} + \frac{x + 1}{3} = 7
$$
multiplier chaque terme par $6$, le multiple le moins commun de $2$ et $3$, pour obtenir
$$
\begin{aligned}
3x + 2\,(x + 1) &= 42 \\[6pt]
5x + 2 &= 42 \\[6pt]
5x &= 40 \\[6pt]
x &= 8 .
\end{aligned}
$$
La vérification donne $\dfrac{8}{2} + \dfrac{9}{3} = 4 + 3 = 7$, donc la solution est correcte. Le côté droit $7$ devient également $42$ parce que chaque terme est multiplié par $6$, y compris les termes sans dénominateur écrit.
:::

## De l’énoncé à l’équation

:::osservazione{#impostare-un-problema titolo="Mise en équation d’un problème"}
Un problème de mot avec un inconnu peut être résolu en quatre étapes.

1. Soit $x$ représente la quantité recherchée ou une quantité à partir de laquelle on peut la trouver directement.
2. Écrire les autres quantités dans le problème en termes de $x$.
3. Écrire une équation pour l’énoncé qui relie les quantités.
4. Résoudre l’équation et vérifier que le résultat a un sens dans son contexte. Par exemple, un nombre de personnes ou de pièces doit être un nombre entier non négatif, et un âge ne peut pas être négatif. Si le problème exige une quantité strictement positive, il faut également exclure zéro.

Par exemple, si un nombre plus trois fois ce nombre est égal à $48$, écrivez $x + 3x = 48$, donc $4x = 48$ et $x = 12$.
:::

:::esempio{#traduzione-del-testo titolo="Traduire des formulations courantes en expressions algébriques"}
Les phrases suivantes se produisent fréquemment dans les problèmes de mots.

- Deux fois un nombre, trois fois le nombre, et la moitié le nombre sont $2x$, $3x$ et $\dfrac{x}{2}$. Un nombre augmenté de $5$ est $x + 5$.
- La mention « $a$ dépasse $b$ par $7$ » devient $a = b + 7$, et « $a$ est trois fois $b$ » devient $a = 3b$.
- Trois numéros naturels consécutifs sont $x$, $x + 1$ et $x + 2$. Deux entiers pairs consécutifs s’écrivent $2n$ et $2n + 2$, et deux entiers impairs consécutifs $2n + 1$ et $2n + 3$.

Si la somme de trois entiers consécutifs est $72$, nous avons $x + (x + 1) + (x + 2) = 72$, ou $3x + 3 = 72$, donc $x = 23$ et les entiers sont $23$, $24$, et $25$.
:::

:::esempio{#problemi-sulle-eta titolo="Problèmes d’âge"}
Après $n$ ans, chaque âge de personne a augmenté de $n$, de sorte que la différence entre deux âges de personnes reste la même. Un père a $40$ ans et son fils est $10$. Pour trouver combien d’années il sera avant que le père ait deux fois plus d’âge que son fils, que $x$ soit le nombre d’années et d’écrire
$$
40 + x = 2\,(10 + x)
\iff
40 + x = 20 + 2x
\iff
x = 20 .
$$
Dans $20$ ans, le père sera $60$ et le fils $30$, et la différence d’âge sera toujours $30$ ans. Pour une question sur le passé demandant « combien d’années il y a », soustrayez $x$ des deux âges.
:::

:::esempio{#problemi-di-ripartizione titolo="Héritages et partages"}
Trois frères et sœurs partagent un héritage de $72\,000$ euros. La première reçoit deux fois la deuxième part de frères et sœurs, et la troisième reçoit $8000$ euros de plus que la seconde. Soit $x$ la deuxième part des frères et sœurs parce que les autres actions peuvent être exprimées en termes de celle-ci. L’équation est
$$
2x + x + (x + 8000) = 72\,000
\iff
4x = 64\,000
\iff
x = 16\,000 .
$$
Les actions sont $32\,000$, $16\,000$ et $24\,000$ euros, et leur somme est $72\,000$. Lorsque les actions sont données en fractions du total, utilisez le total comme inconnu. Si le premier frère reçoit $\dfrac{1}{3}$ de l’héritage, le second reçoit $\dfrac{1}{4}$, et le troisième reçoit le reste $25\,000$ euros, la troisième fraction de frère et soeur du total est $1 - \dfrac{1}{3} - \dfrac{1}{4} = \dfrac{5}{12}$, donc le total est $25\,000 \cdot \dfrac{12}{5} = 60\,000$ euros.
:::

:::esempio{#problemi-con-le-monete titolo="Pièces de monnaie et prix unitaires"}
Une banque de porc contient des pièces de monnaie $30$ en valeurs de $1$-euro et $2$-euro, pour une valeur totale de $42$ euros. Si $x$ est le nombre de pièces de $2$-euro, le nombre de pièces de $1$-euro est $30 - x$. La valeur de chaque groupe est le nombre de pièces multiplié par la valeur par pièce, donc
$$
2x + 1 \cdot (30 - x) = 42
\iff
x + 30 = 42
\iff
x = 12 .
$$
Le nombre de pièces de $2$-euro est de $12$, et le nombre de pièces de $1$-euro est de $18$. En effet, $24 + 18 = 42$. La même configuration fonctionne pour les billets vendus à deux prix différents et les marchandises vendues à différents prix unitaires.
:::

## Systèmes de deux équations linéaires

:::definizione{#sistema-lineare titolo="Deux équations à deux inconnues"}
Lorsqu’un problème a deux quantités inconnues et donne deux éléments d’information, écrivez un **système**, une paire d’équations qui doivent être maintenues simultanément.
$$
\begin{cases}
x + y = 10 \\
x - y = 2
\end{cases}
$$
Une **solution** du système est une paire ordonnée $(x, y)$ qui satisfait aux *deux* équations. Ici, la solution est $x = 6$, $y = 4$, car $6 + 4 = 10$ et $6 - 4 = 2$. La paire $x = 7$, $y = 3$ satisfait à la première équation mais pas à la seconde, donc ce n’est pas une solution. Dans le plan de coordonnées, chaque équation linéaire en $x$ et $y$ représente une ligne, et la solution de ce système est le point où les lignes se rencontrent.

::grafico{f="10-x;x-2" punti="6,4,pieno" segmenti="6,0,6,4;0,4,6,4" xmin=-2 xmax=12 ymin=-4 ymax=12 legenda="x + y = 10;x - y = 2" titolo="Les lignes $x + y = 10$ et $x - y = 2$ se croisent à $(6, 4)$, la solution du système"}

:::

:::teorema{#metodo-di-sostituzione titolo="Substitution"}
Résoudre une équation pour un inconnu et substituez l’expression résultante à l’autre équation, laissant une équation dans un inconnu. Dans le système
$$
\begin{cases}
y = 2x - 1 \\
3x + y = 14
\end{cases}
$$
la première équation donne déjà $y$. La substitution dans la seconde donne $3x + 2x - 1 = 14$, ou $5x = 15$, donc $x = 3$ et $y = 2 \cdot 3 - 1 = 5$. La méthode fonctionne parce que la première équation indique que $y$ et $2x - 1$ sont le même nombre et peuvent donc être substitués l’un à l’autre. C’est la méthode la plus rapide lorsqu’un inconnu a le coefficient $1$.
:::

:::teorema{#metodo-di-riduzione titolo="Élimination"}
Ajouter ou soustraire les côtés correspondants des équations, en les multipliant d’abord par des nombres appropriés si nécessaire de sorte qu’un inconnu ait des coefficients égaux ou opposés. Dans le système
$$
\begin{cases}
2x + 3y = 13 \\
2x - y = 1
\end{cases}
$$
les coefficients de $x$ sont égaux, donc en soustrayant la deuxième équation de la première donne $4y = 12$, ou $y = 3$. Substituer en $2x - y = 1$ donne $2x = 4$, ou $x = 2$. La méthode fonctionne parce que l’addition de quantités égales à quantités égales donne des résultats égaux.
:::

:::osservazione{#sistemi-impossibili titolo="Systèmes incompatibles et systèmes à équations dépendantes"}
Lorsque l’élimination annule les deux inconnus, il y a deux possibilités.

- Une fausse déclaration comme $0 = 2$ signifie que le système est **incompatible**. Dans le système formé par $x + y = 3$ et $2x + 2y = 10$, la division de la seconde équation par $2$ donne $x + y = 5$, ce qui contredit la première. Les deux lignes sont parallèles et n’ont pas de point commun.
- Une déclaration qui est toujours vraie, comme $0 = 0$, signifie que le système est **dépendant** et a infiniment de solutions. Dans le système formé par $x + y = 3$ et $2x + 2y = 6$, la deuxième équation est la première multipliée par $2$, et les deux lignes coïncident.

::grafico{f="3-x;5-x" xmin=-1 xmax=7 ymin=-3 ymax=7 legenda="x + y = 3;x + y = 5" titolo="Les lignes $x + y = 3$ et $x + y = 5$ sont parallèles et distinctes, donc le système n’a pas de solution"}

:::

:::esempio{#problemi-con-due-incognite titolo="Problèmes à deux inconnues"}
Un soir, un théâtre vend des billets $40$, certains au prix plein de $12$ euros et d’autres au prix réduit de $8$ euros, en prenant en $412$ euros. Si $x$ est le nombre de billets à prix plein et $y$ le nombre de billets à prix réduit, le nombre de billets et le total des reçus donnent le système
$$
\begin{cases}
x + y = 40 \\
12x + 8y = 412
\end{cases}
$$
La multiplication de la première équation par $8$ donne $8x + 8y = 320$. Soustrayant cela de la seconde donne $4x = 92$, ou $x = 23$. Il y a donc des billets à prix plein $23$ et des billets à prix réduit $17$. En effet, $12 \cdot 23 + 8 \cdot 17 = 276 + 136 = 412$. Le même problème peut également être résolu en utilisant un inconnu en écrivant $40 - x$ à la place de $y$, comme dans le problème de la pièce.
:::

## Équations du second degré

:::definizione{#equazione-secondo-grado titolo="Équation du second degré"}
Une **équation du second degré** peut être écrit dans la forme
$$
a x^2 + b x + c = 0 , \qquad a \neq 0 .
$$
Le nombre $\Delta = b^2 - 4ac$ est le **discriminant**. Son signe détermine le nombre de racines réelles. Pour $x^2 - 5x + 6 = 0$, nous avons $a = 1$, $b = -5$, $c = 6$ et $\Delta = 25 - 24 = 1$. Pour lire les coefficients, déplacez d’abord tous les termes à gauche. Par exemple, $x^2 = 3x + 4$ devient $x^2 - 3x - 4 = 0$, avec $b = -3$ et $c = -4$.
:::

:::teorema{#formula-risolutiva titolo="Formule de résolution d’une équation du second degré"}
Les racines réelles de $a x^2 + b x + c = 0$, quand elles existent, sont
$$
x = \frac{-b \pm \sqrt{\Delta}}{2a} .
$$

- Si $\Delta > 0$, il y a deux racines réelles distinctes.
- Si $\Delta = 0$, les deux racines coïncident et sont égales à $x = -\dfrac{b}{2a}$.
- Si $\Delta < 0$, il n’y a pas de vraies racines parce qu’un nombre négatif n’a pas de vraie racine carrée.

La formule suit en complétant le carré à gauche, en utilisant les formules de produit spécial. Pour $x^2 - 5x + 6 = 0$, le discriminant est $\Delta = 1$, donc $x = \dfrac{5 \pm 1}{2}$, ou $x_1 = 2$ et $x_2 = 3$. Les racines sont les coordonnées horizontales des points où la parabole $y = ax^2 + bx + c$ rencontre l’axe $x$.

::grafico{f="x^2-5*x+6" punti="2,0,pieno;3,0,pieno" xmin=-1 xmax=6 ymin=-2 ymax=12 legenda="y = x^2 - 5x + 6" titolo="La parabole $y = x^2 - 5x + 6$ répond à l’axe $x$ aux $x = 2$ et $x = 3$, les racines de l’équation, parce que $\Delta = 1 > 0$"}

::grafico{f="x^2-4*x+4;x^2-4*x+5" punti="2,0,pieno" xmin=-1 xmax=5 ymin=-2 ymax=10 legenda="y = x^2 - 4x + 4;y = x^2 - 4x + 5" titolo="Pour $x^2 - 4x + 4 = 0$, le discriminant est $\Delta = 0$ et la parabole touche l’axe $x$ seulement à $x = 2$. Pour $x^2 - 4x + 5 = 0$, le discriminant est $\Delta = -4 < 0$ et la parabole ne correspond pas à l’axe $x$."}

:::

:::teorema{#equazioni-incomplete titolo="Équations du second degré incomplètes"}
Lorsque $b = 0$ ou $c = 0$, l’équation peut être résolue sans la formule de résolution du second degré.

- Si $b = 0$, l’équation est $a x^2 + c = 0$, donc $x^2 = -\dfrac{c}{a}$. De $x^2 - 49 = 0$ nous obtenons $x^2 = 49$, $x = 7$ ou $x = -7$. Par contre, $x^2 + 4 = 0$ n’a pas de vraies racines parce qu’un carré n’est jamais négatif.
- Si $c = 0$, exceptez $x$ pour obtenir $x\,(ax + b) = 0$. Un produit est nul si et seulement si au moins un facteur est nul, donc $x = 0$ ou $x = -\dfrac{b}{a}$. De $3x^2 - 12x = 0$ nous obtenons $3x\,(x - 4) = 0$, $x = 0$ ou $x = 4$.

La règle utilisée dans le deuxième cas est la **règle du produit nul**. Il s’applique à toute équation écrite comme un produit égal à zéro. Par exemple, $(x - 2)(x + 5) = 0$ a des racines $x = 2$ et $x = -5$.
:::

:::attenzione
La division des deux côtés de $3x^2 = 12x$ par $x$ donne $x = 4$ et perd la solution $x = 0$ car la division par $x$ nécessite $x \neq 0$.
:::

:::teorema{#somma-e-prodotto titolo="Somme et produit des racines"}
Si $\Delta \geq 0$, les racines $x_1$ et $x_2$ de $a x^2 + b x + c = 0$ satisfont
$$
x_1 + x_2 = -\frac{b}{a} ,
\qquad
x_1 \cdot x_2 = \frac{c}{a} .
$$
Ces identités découlent de la formule de résolution du second degré. En somme, les deux termes contenant $\sqrt{\Delta}$ ont des signes opposés et annulent. Dans le produit, l’identité de la différence de carrés donne $\dfrac{b^2 - \Delta}{4a^2} = \dfrac{4ac}{4a^2} = \dfrac{c}{a}$. Les identités ont deux usages.

- Ils donnent la somme ou le produit des racines sans résoudre l’équation. Pour $2x^2 - 6x + 1 = 0$, qui a $\Delta = 28 > 0$, la somme des racines est $3$ et leur produit est $\dfrac{1}{2}$.
- Quand $a = 1$, ils peuvent aider à trouver les racines mentalement. Pour $x^2 - 7x + 12 = 0$, recherchez deux numéros avec la somme $7$ et le produit $12$, à savoir $3$ et $4$.

Inversement, deux nombres avec la somme $s$ et le produit $p$ sont les racines de $x^2 - s\,x + p = 0$.
:::

:::esempio{#problemi-di-secondo-grado titolo="Problèmes conduisant à une équation du second degré"}
Un rectangle a un périmètre $34\ \text{m}$ et une aire $60\ \text{m}^2$. Deux côtés adjacents ajoutent jusqu’à la moitié du périmètre, donc si l’un a la longueur $x$, l’autre a la longueur $17 - x$. L’aire donne l’équation
$$
\begin{aligned}
x\,(17 - x) &= 60 \\[6pt]
x^2 - 17x + 60 &= 0 .
\end{aligned}
$$
Le discriminant est $\Delta = 289 - 240 = 49$, donc $x = \dfrac{17 \pm 7}{2}$, donnant $x = 12$ ou $x = 5$. Les deux solutions décrivent le même rectangle, dont les côtés sont $12\ \text{m}$ et $5\ \text{m}$. Lorsque l’inconnu est une longueur, un âge ou un nombre d’objets, jetez les solutions négatives. Si le produit de deux nombres naturels consécutifs est $132$, alors $x\,(x + 1) = 132$ ou $x^2 + x - 132 = 0$, avec les racines $11$ et $-12$. La valeur valide est $11$, et les deux nombres sont $11$ et $12$.
:::

## Inéquations du premier degré

:::definizione{#disequazione titolo="Inégalité"}
Une **inégalité** compare deux expressions contenant un inconnu en utilisant l’un des symboles $<$, $>$, $\leq$ ou $\geq$. Les solutions d’une inégalité linéaire sont généralement tous les nombres au-dessus ou en dessous d’une valeur fixe. Par exemple, $2x - 6 > 0$ détient des nombres supérieurs à $3$. Substituer $x = 4$ donne $2 > 0$, ce qui est vrai, tandis que $x = 1$ donne $-4 > 0$, ce qui est faux. Les inégalités peuvent répondre à des questions telles que « Combien d’articles faut-il ? » et « Quelle est la plus grande valeur admissible ? »

::grafico{f="2*x-6" area="2*x-6;0;3;8" punti="3,0,vuoto" xmin=-2 xmax=8 ymin=-9 ymax=12 legenda="y = 2x - 6" titolo="La ligne $y = 2x - 6$ se trouve au-dessus de l’axe $x$ pour $x > 3$, de sorte que les solutions de $2x - 6 > 0$ sont toutes des nombres supérieurs à $3$"}

:::

:::teorema{#principi-disequazioni titolo="Règles de résolution des inéquations"}
Les règles pour résoudre les inégalités sont les mêmes que pour les équations, avec un changement à la deuxième règle.

- L’ajout ou la soustraction du même nombre des deux côtés préserve la direction de l’inégalité.
- Multiplier ou diviser les deux côtés par un nombre *positif* préserve la direction de l’inégalité.
- Multiplier ou diviser les deux côtés par un nombre *négatif* **s’inverse** le signe d’inégalité, de sorte que $<$ devient $>$ et $\leq$ devient $\geq$.

La troisième règle tient parce que changer les signes de deux nombres inverse leur ordre. Par exemple, $2 < 5$, alors que $-2 > -5$. Pour résoudre $5 - 2x \geq 11$, déplacez $5$ de l’autre côté pour obtenir $-2x \geq 6$. La division par $-2$ inverse l’inégalité, donnant $x \leq -3$.
:::

:::esempio{#problemi-con-disequazioni titolo="Comparaison de coûts"}
Une salle de gym coûte $8$ euros par visite. Il offre également une adhésion qui coûte $50$ euros plus $3$ euros par visite. Pour les visites $n$, l’adhésion coûte moins que le paiement par visite si
$$
50 + 3n < 8n
\iff
50 < 5n
\iff
n > 10 .
$$
Lors des visites $10$, les deux plans coûtent $80$ euros, de sorte que l’adhésion coûte moins cher à partir de $11$ visites. Lorsque le problème demande le nombre minimum de visites, choisissez le plus petit entier qui satisfait l’inégalité et vérifiez la valeur limite séparément.
:::

## Raccourcis pour les QCM

:::osservazione{#verifica-delle-opzioni titolo="Vérifier les réponses proposées"}
Lors d’un test à choix multiples, la solution est parmi les choix de réponse. Vous pouvez souvent le trouver en remplaçant les choix dans le problème sans résoudre l’équation. Un père a $36$ ans et son fils est $8$. Pour trouver combien d’années il faudra pour que le père ait trois fois plus d’âge que son fils, testez les choix $3$, $4$, $5$, $6$ et $8$.

- Dans $4$ ans, le père sera $40$ et le fils $12$. Puisque $3 \cdot 12 = 36$ diffère de $40$, exclure $4$.
- Dans $6$ ans, le père sera $42$ et le fils $14$. Comme $3 \cdot 14 = 42$, la réponse est $6$.

Pour un système, le bon choix satisfait *toutes* les équations. Une paire qui ne satisfait qu’une seule équation apparaît souvent parmi les choix incorrects, donc vérifiez chaque condition dans le problème. Si les choix sont en ordre croissant et que la différence entre les deux côtés est en augmentation ou décroissante stricte, essayez d’abord la valeur moyenne. Le signe de la différence et la direction dans laquelle elle change montrent de quel côté à rechercher et peuvent exclure deux choix à la fois.
:::

:::osservazione{#controlli-rapidi titolo="Raccourcis et vérifications"}
Quelques observations peuvent raccourcir le calcul et exclure les choix sans travailler à chaque étape.

- La somme d’un nombre impair d’entiers consécutifs équivaut au nombre entier moyen multiplié par le nombre d’entiers. Si trois entiers consécutifs sont de $72$, le milieu est de $\dfrac{72}{3} = 24$.
- Si $x + y = s$ et $x - y = d$, ajouter et soustraire les équations donne $x = \dfrac{s + d}{2}$ et $y = \dfrac{s - d}{2}$. Par conséquent, deux nombres avec la somme $40$ et la différence $12$ sont $26$ et $14$.
- Un nombre de personnes ou de pièces est un entier non négatif. Il est positif si le problème nécessite au moins une personne ou une pièce de monnaie. Un enfant est plus jeune que le parent et, lorsque plusieurs héritiers reçoivent des parts positives, chaque part est inférieure au total. Éliminer immédiatement les choix qui violent ces contraintes.

Les choix incorrects donnent souvent un résultat intermédiaire, comme lorsque $3x = 15$ est lu comme $x = 15$, ou la valeur de l’autre inconnu.
:::
