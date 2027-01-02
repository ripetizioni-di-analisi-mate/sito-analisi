---
titolo: "Équations, inéquations et systèmes"
sommario: "Résoudre les équations du premier et du second degré, celles qui s’y ramènent et les systèmes linéaires. Étudier les inéquations et traiter les équations et inéquations comportant des fractions, des radicaux ou des valeurs absolues."
---

## Équations du premier degré

:::definizione{#equazione-e-soluzione titolo="Équations et solutions"}
Une **équation** est une égalité entre deux expressions impliquant une lettre, appelée **inconnue** et généralement désignée par $x$. Nous cherchons les valeurs qui rendent l’égalité vraie. L’expression à gauche de $=$ est la **premier membre**, et l’expression à droite est la **second membre**. Une **solution** est un nombre qui rend les deux côtés égaux lorsqu’il est substitué à l’inconnu.

Le nombre $4$ est la solution de l’équation $3x - 5 = 7$, car $3 \cdot 4 - 5 = 7$. Le nombre $2$ n’est pas une solution, car $3 \cdot 2 - 5 = 1$, qui est différent de $7$. Résoudre une équation signifie trouver toutes ses solutions.
:::

:::teorema{#principi-di-equivalenza titolo="Principes d’équivalence"}
Deux équations sont **équivalentes** si elles ont les mêmes solutions. Pour résoudre une équation, utilisez deux règles pour la transformer en équations équivalentes successivement plus simples.

- **Première règle.** L’ajout ou la soustraction du même nombre ou de la même expression des deux côtés donne une équation équivalente.
- **Deuxième règle.** La multiplication ou la division des deux côtés par le même nombre non nul donne une équation équivalente.

Les deux règles fonctionnent parce que l’application de la même opération préserve l’égalité, et l’opération inverse récupère l’équation originale. La première règle explique pourquoi un terme change de signe lorsqu’il est déplacé de l’autre côté.
$$
\begin{aligned}
5x - 3 &= 2x + 9\\[6pt]
5x - 2x &= 9 + 3\\[6pt]
3x &= 12\\[6pt]
x &= 4
\end{aligned}
$$
Dans la deuxième étape, nous avons déplacé $2x$ à gauche sous $-2x$ et $-3$ à droite sous $+3$. Dans la dernière étape, nous avons divisé les deux côtés par $3$.
:::

:::definizione{#equazioni-di-primo-grado titolo="Équation du premier degré"}
Une équation d’**équation du premier degré**, ou de premier degré, peut être réduite à la forme $ax = b$, où $a$ et $b$ sont des nombres. Il y a trois cas.

- Si $a \neq 0$ (le symbole $\neq$ signifie « pas égal à »), l’équation a la solution unique $x = \dfrac{b}{a}$.
- Si $a = 0$ et $b \neq 0$, l’équation a **aucune solution** parce que $0 \cdot x$ est égal à $0$ pour chaque $x$.
- Si $a = 0$ et $b = 0$, l’équation est une **identité**, satisfait par chaque nombre réel.

L’équation $2(x + 1) = 2x + 5$ se réduit à $2x + 2 = 2x + 5$, ou $0 \cdot x = 3$, donc elle n’a pas de solution. L’équation $3(x - 2) = 3x - 6$ se réduit à $0 \cdot x = 0$, donc chaque nombre réel est une solution.
:::

:::esempio{titolo="Équation à coefficients fractionnaires"}
Pour effacer les dénominateurs numériques, multipliez les deux côtés par leur multiple le moins commun. Dans l’équation $\dfrac{x - 1}{2} - \dfrac{x + 2}{3} = 1$, le multiple le moins commun des dénominateurs est $6$.
$$
\begin{aligned}
3(x - 1) - 2(x + 2) &= 6\\[6pt]
3x - 3 - 2x - 4 &= 6\\[6pt]
x &= 13
\end{aligned}
$$
Le signe moins avant la deuxième fraction s’applique au numérateur $x + 2$, de sorte que le produit $-2(x + 2)$ est égal à $-2x - 4$. Substituer le retour confirme le résultat parce que $\dfrac{12}{2} - \dfrac{15}{3} = 6 - 5 = 1$.
:::

## Équations du second degré

:::definizione{#equazioni-di-secondo-grado titolo="Équation du second degré"}
Une **équation du second degré** peut être écrit dans la forme
$$
ax^2 + bx + c = 0, \qquad a \neq 0.
$$
Les nombres $a$, $b$ et $c$ sont les **coefficients**, et $c$ est également appelé le **terme constant**. Pour l’équation $3x^2 = 5x + 2$, nous avons $3x^2 - 5x - 2 = 0$, avec $a = 3$, $b = -5$ et $c = -2$. Une équation du second degré a au plus deux vraies solutions.
:::

:::teorema{#equazioni-pure-e-spurie titolo="Équations du second degré sans terme du premier degré ou sans terme constant"}
Si l’un des termes manque, nous pouvons résoudre l’équation sans la formule de résolution du second degré.

- Si $b = 0$, l’équation n’a pas de terme linéaire et prend la forme $ax^2 + c = 0$. Isoler $x^2$. Si le nombre de réponses est positif, les deux solutions sont opposées. Si elle est négative, il n’y a pas de vraies solutions car un carré ne peut pas être négatif.
- Si $c = 0$, l’équation n’a pas de terme constant et prend la forme $ax^2 + bx = 0$. La factorisation de $x$ donne $x(ax + b) = 0$. Un produit peut être zéro seulement si au moins un facteur est zéro, de sorte que les solutions sont $x = 0$ et $x = -\dfrac{b}{a}$.

L’équation $2x^2 - 50 = 0$ simplifie $x^2 = 25$, donc $x = \pm 5$. Nous lisons $x = \pm 5$ comme « $x$ égale plus ou moins $5$ », ce qui donne les deux solutions $x = 5$ et $x = -5$. L’équation $x^2 + 9 = 0$ n’a pas de vraies solutions car elle nécessite $x^2 = -9$. Pour l’équation $4x^2 + 6x = 0$ sans terme constant, écrire
$$
\begin{aligned}
4x^2 + 6x &= 0\\[6pt]
2x(2x + 3) &= 0\\[6pt]
x = 0 \;\vee\; x &= -\frac{3}{2}
\end{aligned}
$$
Le symbole $\vee$ signifie « ou ».
:::

:::attenzione
La division des deux côtés par $x$ perd la solution $x = 0$. L’équation $x^2 = 5x$ a des solutions $x = 0$ et $x = 5$, mais la division par $x$ ne donne que $x = 5$. La deuxième règle d’équivalence exige un diviseur non nul, et l’inconnu peut être nul.
:::

:::teorema{#formula-risolutiva titolo="Discriminant et formule de résolution d’une équation du second degré"}
Le **discriminant** de l’équation $ax^2 + bx + c = 0$ est le nombre
$$
\Delta = b^2 - 4ac,
$$
où $\Delta$ est la lettre capitale grecque delta. Le signe du discriminant détermine le nombre de solutions réelles.

- Si $\Delta > 0$, la formule de résolution du second degré $x = \dfrac{-b \pm \sqrt{\Delta}}{2a}$ donne deux solutions réelles distinctes.
- Si $\Delta = 0$, les deux solutions coïncident avec $x = -\dfrac{b}{2a}$.
- Si $\Delta < 0$, il n’y a pas de vraies solutions.

Multiplier l’équation par $4a$ et compléter le carré donne $(2ax + b)^2 = \Delta$. Un carré est non négatif, donc si $\Delta < 0$, aucun nombre réel ne satisfait l’égalité. Si $\Delta \geq 0$, nous obtenons $2ax + b = \pm\sqrt{\Delta}$, qui donne la formule.

Pour $3x^2 - 5x - 2 = 0$, nous calculons
$$
\begin{aligned}
\Delta &= (-5)^2 - 4 \cdot 3 \cdot (-2)\\[6pt]
&= 25 + 24 = 49\\[6pt]
x &= \frac{5 \pm 7}{6}
\end{aligned}
$$
Les solutions sont $x = \dfrac{12}{6} = 2$ et $x = \dfrac{-2}{6} = -\dfrac{1}{3}$. L’équation $4x^2 - 4x + 1 = 0$ a $\Delta = 16 - 16 = 0$ et une seule solution, $x = \dfrac{4}{8} = \dfrac{1}{2}$. L’équation $x^2 + 2x + 5 = 0$ a $\Delta = 4 - 20 = -16$, donc elle n’a pas de vraies solutions.
:::

:::teorema{#somma-e-prodotto titolo="Somme et produit des racines"}
Si $\Delta \geq 0$, les solutions $x_1$ et $x_2$ de l’équation $ax^2 + bx + c = 0$ satisfont aux identités
$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}.
$$
Lorsque nous ajoutons les deux expressions données par la formule de résolution du second degré, les termes contenant $\sqrt{\Delta}$ ont des signes opposés et annulent, laissant $\dfrac{-2b}{2a} = -\dfrac{b}{a}$.

Si $a = 1$, l’équation prend la forme $x^2 - sx + p = 0$, où $s$ est la somme et $p$ le produit des solutions. Pour $x^2 - 7x + 10 = 0$ nous avons besoin de deux nombres avec la somme $7$ et le produit $10$. Ce sont les $2$ et $5$, qui sont donc les solutions.

Les solutions donnent également la factorisation du trinôme, $ax^2 + bx + c = a(x - x_1)(x - x_2)$, utilisé dans le chapitre sur les polynômes. Par exemple, $3x^2 - 5x - 2 = 3(x - 2)\left(x + \dfrac{1}{3}\right) = (x - 2)(3x + 1)$.
:::

## Équations qui se ramènent au premier ou au second degré

:::teorema{#annullamento-del-prodotto titolo="Règle du produit nul"}
Un produit est nul si et seulement si au moins un de ses facteurs est nul. Pour deux expressions $A(x)$ et $B(x)$, cela signifie
$$
\begin{aligned}
&A(x) \cdot B(x) = 0\\[6pt]
&\Leftrightarrow\quad A(x) = 0 \;\vee\; B(x) = 0
\end{aligned}
$$
où la double flèche $\Leftrightarrow$ signifie « si et seulement si ». Pour l’équation $(x + 4)(2x - 3) = 0$, fixez chaque facteur à zéro.
$$
\begin{aligned}
&(x + 4)(2x - 3) = 0\\[6pt]
&\Rightarrow\quad x = -4 \;\vee\; x = \frac{3}{2}
\end{aligned}
$$
La seule flèche $\Rightarrow$ signifie « implique ». La déclaration à droite suit celle à gauche.

Cette règle aide à résoudre les équations polynômes de degré supérieur à deux. Déplacez tous les termes à gauche, facteurz le polynôme en utilisant les méthodes du chapitre sur les polynômes, puis définissez chaque facteur égal à zéro.
$$
\begin{aligned}
x^3 - 4x &= 0\\[6pt]
x(x - 2)(x + 2) &= 0\\[6pt]
x = 0 \;\vee\; x &= \pm 2
\end{aligned}
$$
Dans l’équation $x^3 - 3x^2 - x + 3 = 0$, nous calculons le polynôme par regroupement.
$$
\begin{aligned}
x^2(x - 3) - (x - 3) &= 0\\[6pt]
(x - 3)\left(x^2 - 1\right) &= 0\\[6pt]
x = 3 \;\vee\; x &= \pm 1
\end{aligned}
$$
:::

:::attenzione
La règle ne s’applique qu’aux produits égaux à zéro. L’équation $x(x - 2) = 8$ n’implique pas $x = 8$ car pour $x = 8$, le produit est égal à $8 \cdot 6 = 48$. Réécrire l’équation comme $x^2 - 2x - 8 = 0$ pour obtenir les solutions $x = 4$ et $x = -2$.
:::

:::definizione{#equazioni-biquadratiche titolo="Équation bicarrée"}
Une **équation bicarrée** prend la forme $ax^4 + bx^2 + c = 0$, avec $a \neq 0$, et ne contient que les puissances $x^4$ et $x^2$ et le terme constant. Comme $x^4 = \left(x^2\right)^2$, le choix $t = x^2$ donne l’équation du second degré $at^2 + bt + c = 0$ dans la variable $t$. Pour chaque solution $t$, résolvez $x^2 = t$, qui a des solutions réelles seulement si $t \geq 0$.

Pour $x^4 - 5x^2 + 4 = 0$ nous obtenons $t^2 - 5t + 4 = 0$ avec les solutions $t = 1$ et $t = 4$. De $x^2 = 1$ nous obtenons $x = \pm 1$, et de $x^2 = 4$ nous obtenons $x = \pm 2$, donnant quatre solutions au total. Pour $x^4 - 3x^2 - 4 = 0$ nous obtenons $t = 4$ et $t = -1$. Écarter $t = -1$, car $x^2 = -1$ n’a pas de solution réelle. Les autres solutions sont $x = \pm 2$.
:::

## Systèmes linéaires et mise en équations

:::definizione{#sistema-lineare titolo="Système de deux équations linéaires"}
Un **Système d’équations** est une collection d’équations que les mêmes valeurs des variables doivent satisfaire simultanément. Écrire les équations une sous l’autre et groupez-les avec un support. Le système est **linéaire** si chaque équation a un degré 1. Une **solution** d’un système en $x$ et $y$ est une paire ordonnée, écrite $(x; y)$, qui satisfait chaque équation.
$$
\begin{cases} x + y = 7\\ x - y = 3 \end{cases}
$$
La paire $(5; 2)$ est une solution car $5 + 2 = 7$ et $5 - 2 = 3$.
:::

:::teorema{#sostituzione-e-riduzione titolo="Méthodes de substitution et d’élimination"}
Dans la **méthode de substitution**, résoudre une équation pour une variable et substituer l’expression résultante à l’autre équation. Cela laisse une équation dans une variable unique.
$$
\begin{cases} y = 2x - 1\\ 3x + 2y = 12 \end{cases}
$$
Substituer $y = 2x - 1$ à la deuxième équation donne $3x + 2(2x - 1) = 12$, donc $7x = 14$ et $x = 2$. La première équation donne alors $y = 2 \cdot 2 - 1 = 3$, donc la solution est $(2; 3)$.

Dans la **méthode d’élimination**, multipliez d’abord chaque équation par un nombre approprié, puis ajoutez ou soustrayez les équations côte à côte pour éliminer une variable. L’ajout de quantités égales à des quantités égales préserve l’égalité.
$$
\begin{cases} 2x + 3y = 12\\ 4x - 3y = 6 \end{cases}
$$
Ajouter les côtés correspondants annule $3y$ et $-3y$, laissant $6x = 18$ ou $x = 3$. Substituer $x = 3$ à la première équation donne $6 + 3y = 12$, donc $y = 2$ et la solution est $(3; 2)$.
:::

::grafico{f="4-2*x/3;(4*x-6)/3" xmin=-1.5 xmax=7 ymin=-3 ymax=6 legenda=0 punti="3,2,pieno" segmenti="3,0,3,2;0,2,3,2" etichette="4.6,1.5,2x + 3y = 12;2.2,5.3,4x − 3y = 6;2.85,2.5,P" titolo="Les droites $2x + 3y = 12$ et $4x - 3y = 6$ se croisent à $P = (3; 2)$. Les coordonnées de $P$ résolvent le système"}

:::teorema{#numero-di-soluzioni-di-un-sistema titolo="Systèmes à solution unique, à une infinité de solutions ou sans solution"}
Un système linéaire de deux équations dans deux variables a soit **une solution**, **aucune solution** ou **une infinité de solutions**. Considérons le système
$$
\begin{cases} ax + by = c\\ a'x + b'y = c' \end{cases}
$$
où $a'$, $b'$ et $c'$ ne sont pas zéro. On peut distinguer les trois cas en comparant les ratios de coefficients.

| Rapport des coefficients | Système |
|---|---|
| ${\dfrac{a}{a'} \neq \dfrac{b}{b'}}$ | une solution |
| ${\dfrac{a}{a'} = \dfrac{b}{b'} \neq \dfrac{c}{c'}}$ | aucune solution |
| ${\dfrac{a}{a'} = \dfrac{b}{b'} = \dfrac{c}{c'}}$ | une infinité de solutions |

Le système composé de $x + y = 7$ et $x - y = 3$ a une solution unique car les rapports $\dfrac{1}{1}$ et $\dfrac{1}{-1}$ diffèrent. Le système composé de $x + 2y = 3$ et $2x + 4y = 10$ n’a pas de solution. Multiplier la première équation par $2$ donne $2x + 4y = 6$, ce qui contredit $2x + 4y = 10$. Le système composé de $x + 2y = 3$ et $2x + 4y = 6$ a infiniment de solutions. La deuxième équation est deux fois la première, donc ils ont exactement les mêmes solutions, toutes les paires satisfaisant $x = 3 - 2y$, comme $(3; 0)$ et $(1; 1)$.

Dans le plan cartésien, chaque équation linéaire en $x$ et $y$ représente une ligne droite, comme expliqué dans le chapitre sur la géométrie analytique. Les trois cas correspondent à des droites qui se croisent en un seul point, à des droites parallèles distinctes et à des droites coïncidantes.
:::

:::esempio{titolo="Traduire un problème par un système d’équations"}
Un cinéma vend des billets à prix plein pour $8$ euros et des billets à prix réduit pour $5$ euros. Un soir, il vend des billets $120$ pour un total de $810$ euros. Soient $x$ et $y$ soient respectivement le nombre de billets à prix plein et le nombre de billets à prix réduit. Chaque information donne une équation.
$$
\begin{cases} x + y = 120\\ 8x + 5y = 810 \end{cases}
$$
La première équation donne $y = 120 - x$. La substitution dans la seconde donne $8x + 5(120 - x) = 810$, ou $3x = 210$, donc $x = 70$ et $y = 50$. La vérification des recettes donne $8 \cdot 70 + 5 \cdot 50 = 560 + 250 = 810$ euros. Une solution à un problème de mot doit avoir un sens dans son contexte. Ici, les deux nombres sont des nombres entiers positifs.
:::

## Inéquations du premier et du second degré

:::definizione{#disequazioni-e-intervalli titolo="Inéquations et intervalles"}
Une **inégalité** compare deux expressions impliquant un inconnu. Les symboles sont $<$ (moins que), $>$ (plus que), $\leq$ (moins ou moins que) et $\geq$ (plus ou moins). Habituellement, il y a infiniment de solutions formant un ou plusieurs **intervalles** sur la droite réelle.

| Condition | Intervalle | Nombres qu’il contient |
|---|---|---|
| $2 < x \leq 5$ | $(2, 5]$ | Nombres $2$ à $5$, avec $2$ exclus et $5$ inclus |
| $x \geq 0$ | $[0, +\infty)$ | les nombres supérieurs ou égaux à $0$ |
| $x < 1 \;\vee\; x > 3$ | $(-\infty, 1) \cup (3, +\infty)$ | nombres inférieurs à $1$ et nombres supérieurs à $3$ |

Un support carré comprend un point final, tandis qu’un support rond l’exclut. Les symboles $+\infty$ et $-\infty$ signifient « l’infini positif » et « l’infini négatif ». Ils montrent que l’intervalle s’étend indéfiniment. Comme ce ne sont pas des chiffres réels, ils prennent toujours des crochets. Le symbole $\cup$ signifie « union » et combine les nombres appartenant à l’un ou l’autre intervalle.
:::

:::teorema{#disequazioni-di-primo-grado titolo="Inéquations du premier degré"}
Les règles d’équivalence pour les inégalités ressemblent à celles des équations, mais nous devons suivre la direction de l’inégalité.

- L’ajout ou la soustraction du même nombre des deux côtés préserve la direction.
- Multiplier ou diviser les deux côtés par un nombre *positif* préserve la direction.
- Multiplier ou diviser les deux côtés par un nombre *négatif* **inverse le sens de l’inégalité**.

On peut vérifier la troisième règle avec des chiffres. Nous avons $2 < 5$, et le fait de multiplier les deux côtés par $-1$ donne $-2 > -5$.
$$
\begin{aligned}
3 - 2x &\geq 7\\[6pt]
-2x &\geq 4\\[6pt]
x &\leq -2
\end{aligned}
$$
Dans la dernière étape, nous avons divisé les deux côtés par $-2$, donc nous avons inversé l’inégalité. La solution est l’intervalle $(-\infty, -2]$.
:::

:::teorema{#segno-del-trinomio titolo="Inéquations du second degré et signe d’un trinôme"}
Écrire une inégalité quadratique dans la forme $ax^2 + bx + c > 0$ ou la forme équivalente avec un autre signe d’inégalité. Le graphique de $y = ax^2 + bx + c$ est une **parabole**, comme il est discuté dans le chapitre sur la géométrie analytique, et il s’ouvre vers le haut lorsque $a > 0$. Les solutions de l’équation $ax^2 + bx + c = 0$ associée sont les coordonnées où la parabole traverse ou touche l’axe $x$. Le trinôme est positif lorsque la parabole se trouve au-dessus de l’axe $x$ et négatif lorsqu’elle se trouve en dessous. Pour $a > 0$, il y a trois cas.

- Si $\Delta > 0$ et les racines sont $x_1 < x_2$, le trinôme est positif pour $x < x_1 \;\vee\; x > x_2$ et négatif pour $x_1 < x < x_2$.
- Si $\Delta = 0$ et la seule racine est $x_1$, le trinôme est positif pour chaque $x \neq x_1$ et négatif pour aucune valeur de $x$.
- Si $\Delta < 0$, le trinôme est positif pour chaque $x$.

Lorsque $\Delta > 0$, le trinôme est positif **à l’extérieur** l’intervalle entre les racines et le **à l’intérieur** négatif il. Pour $\geq$ et $\leq$, nous incluons également les valeurs auxquelles le trinôme disparaît. Si $a < 0$, multipliez les deux côtés par $-1$ et inversez l’inégalité.

Le trinôme $x^2 - x - 6$ disparaît à $x = -2$ et $x = 3$. L’inégalité $x^2 - x - 6 > 0$ a des solutions $x < -2 \;\vee\; x > 3$, tandis que $x^2 - x - 6 \leq 0$ a des solutions $-2 \leq x \leq 3$.
:::

::grafico{f="x^2-x-6" xmin=-4.5 xmax=5.5 ymin=-7.5 ymax=7.5 punti="-2,0,pieno;3,0,pieno" etichette="-4.2,2.6,y > 0;3.9,2.6,y > 0;0.7,-3.6,y < 0" titolo="La parabole $y = x^2 - x - 6$ répond à l’axe $x$ aux niveaux $-2$ et $3$. Il se trouve au-dessus de l’axe pour $x < -2$ et $x > 3$ et au-dessous pour $-2 < x < 3$"}

:::esempio{titolo="Discriminant nul ou négatif et coefficient dominant négatif"}
- Le $x^2 - 4x + 4$ trinôme est le $(x - 2)^2$ carré qui disparaît à $x = 2$ et est positif pour tous les autres $x$. L’inégalité $x^2 - 4x + 4 > 0$ tient pour chaque $x \neq 2$, tandis que $x^2 - 4x + 4 \leq 0$ ne tient que pour $x = 2$.
- Le $x^2 + x + 1$ trinôme a $\Delta = 1 - 4 = -3$ et $a > 0$, donc il est positif pour chaque $x$. L’inégalité $x^2 + x + 1 < 0$ n’a pas de solution.
- L’inégalité $-x^2 + 4x - 3 > 0$ est équivalente à $x^2 - 4x + 3 < 0$. Le trinôme $x^2 - 4x + 3$ disparaît à $x = 1$ et $x = 3$, de sorte que les solutions sont $1 < x < 3$.
:::

:::attenzione
L’inégalité $x^2 > 9$ n’est pas équivalente à $x > 3$. Le nombre $-4$ est une solution car $(-4)^2 = 16 > 9$. L’écriture de $x^2 - 9 > 0$ et la prise des valeurs en dehors de l’intervalle entre les racines $-3$ et $3$ donnent $x < -3 \;\vee\; x > 3$.
:::

:::definizione{#sistemi-di-disequazioni titolo="Système d’inéquations"}
Les solutions d’un **système d’inéquations** sont les nombres qui satisfont à toutes les inégalités du système. Résoudre chaque inégalité séparément, puis prendre la partie commune des ensembles de solutions, appelés leur **intersection**.
$$
\begin{cases} 2x - 1 > 3\\ x + 4 \geq 3x - 6 \end{cases}
$$
La première inégalité donne $2x > 4$, ou $x > 2$. La seconde donne $-2x \geq -10$, ou $x \leq 5$. Les chiffres correspondant aux deux conditions forment l’intervalle $(2, 5]$.
:::

::grafico{assi=0 uguale=1 poligoni="2,-0.07 5,-0.07 5,0.07 2,0.07" linee="-0.8,0 7.8,0;7.55,0.15 7.8,0 7.55,-0.15;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1;2,1.5 7.6,1.5;-0.6,0.8 5,0.8" punti="2,1.5,vuoto;5,0.8,pieno;2,0,vuoto;5,0,pieno" etichette="-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;6.93,-0.5,7;-2.2,1.4,x > 2;-2.2,0.7,x ≤ 5" xmin=-2.5 xmax=8.2 ymin=-0.9 ymax=2 titolo="Solutions de $x > 2$ et $x \leq 5$ sur la droite réelle. Leur intersection est l’intervalle $(2, 5]$"}

## Équations et inéquations rationnelles

:::definizione{#equazioni-fratte titolo="Équations rationnelles et valeurs interdites"}
Une **équation rationnelle** a l’inconnu dans au moins un dénominateur. La division par zéro n’est pas définie, donc nous devons exclure toute valeur de $x$ qui fait n’importe quel dénominateur zéro. Les conditions qui excluent ces valeurs sont appelées **conditions d’existence**.

Après avoir enregistré les restrictions, multipliez les deux côtés par le dénominateur commun, qui est non nul pour chaque valeur admissible. Résoudre l’équation obtenue et éliminer les solutions qui ne respectent pas les conditions d’existence.
Pour $\dfrac{x + 4}{x - 2} = 3$ la restriction de domaine est $x \neq 2$.
$$
\begin{aligned}
x + 4 &= 3(x - 2)\\[6pt]
x + 4 &= 3x - 6\\[6pt]
x &= 5
\end{aligned}
$$
La valeur $x = 5$ satisfait à la restriction et est donc la solution. Pour $\dfrac{x^2}{x - 3} = \dfrac{9}{x - 3}$, la restriction est $x \neq 3$. Le multipliage par $x - 3$ donne $x^2 = 9$, ou $x = \pm 3$. On écarte $x = 3$. Il ne reste que la solution $x = -3$.
:::

:::teorema{#disequazioni-fratte titolo="Inéquations rationnelles et étude des signes"}
Pour écrire une inégalité rationnelle dans la forme $\dfrac{N(x)}{D(x)} > 0$ ou une forme similaire avec un autre signe d’inégalité, déplacer tous les termes à gauche et les combiner en une seule fraction. Une fraction est positive lorsque le numérateur et le dénominateur ont le même signe et négative lorsque leurs signes diffèrent. **Étude des signes** fait trois étapes.

1. Déterminer les valeurs de $x$ qui rendent le numérateur positif.
2. Déterminer les valeurs de $x$ qui rendent le dénominateur positif.
3. Enregistrez les signes dans un graphique et déterminer le signe de la fraction sur chaque intervalle.

Pour $\dfrac{x - 1}{x + 2} \geq 0$, le numérateur est positif lorsque $x > 1$ et le dénominateur est positif lorsque $x > -2$.

::grafico{assi=0 uguale=1 linee="-4,4 3.7,4;3.5,4.12 3.7,4 3.5,3.88;-2,3.92 -2,4.08;1,3.92 1,4.08;-5.7,1.6 3.7,1.6" segmenti="-2,4,-2,0.4;1,4,1,0.4" punti="1,3.1,pieno;-2,2.2,pieno;1,0.9,pieno;-2,0.9,vuoto" etichette="-2.2,4.3,−2;0.93,4.3,1;-5.6,3,x − 1;-5.6,2.1,x + 2;-5.6,0.8,fraction;-3.2,3,−;-0.6,3,−;2.3,3,+;-3.2,2.1,−;-0.6,2.1,+;2.3,2.1,+;-3.2,0.8,+;-0.6,0.8,−;2.3,0.8,+" xmin=-5.8 xmax=4 ymin=0.2 ymax=4.8 titolo="Signer le diagramme pour $\dfrac{x - 1}{x + 2}$. Les deux premières lignes montrent les signes du numérateur et du dénominateur. Le troisième indique le signe de la fraction, qui est zéro à $x = 1$ et non définie à $x = -2$"}

Le graphique montre que la fraction est positive pour $x < -2$ et $x > 1$. La fraction est zéro à $x = 1$, donc cette valeur est aussi une solution. Exclut $x = -2$ parce qu’il fait le dénominateur zéro. Les solutions sont $x < -2 \;\vee\; x \geq 1$.

Le même graphique donne le signe d’un produit de facteurs, de sorte que nous pouvons également l’utiliser pour des inégalités de plus haut degré sous forme factorielle.
:::

:::attenzione
Dans une inégalité rationnelle, nous ne pouvons pas simplement multiplier les deux côtés par le dénominateur. Son signe dépend de $x$ et détermine si l’inégalité s’inverse. Multiplier $\dfrac{1}{x} < 1$ par $x$ donnerait $x > 1$, mais $x = -1$ est aussi une solution parce que $\dfrac{1}{-1} = -1 < 1$. Le déplacement de tous les termes vers la gauche donne $\dfrac{1 - x}{x} < 0$, et l’analyse des signes donne les solutions $x < 0 \;\vee\; x > 1$.
:::

## Équations et inéquations avec des radicaux

:::definizione{#equazioni-irrazionali titolo="Équation avec un radical"}
Une **équation avec un radical** a l’inconnu sous un signe radical. Dans une équation de la forme $\sqrt{A(x)} = B(x)$, élever les deux membres au carré pour éliminer la racine carrée. L’équation $A(x) = B(x)^2$ qui en résulte peut avoir des solutions supplémentaires parce que les nombres opposés ont le même carré. Une racine carrée est positive ou nulle. Seules les solutions vérifiant $B(x) \geq 0$ sont donc admissibles.
$$
\sqrt{A(x)} = B(x) \;\Leftrightarrow\; \begin{cases} B(x) \geq 0\\ A(x) = B(x)^2 \end{cases}
$$
La condition $A(x) \geq 0$ se maintient alors automatiquement car $A(x)$ est égal à un carré. Au lieu de résoudre le système, nous pouvons vérifier chaque candidat en le substituant à l’équation originale.

Pour $\sqrt{2x + 5} = x + 1$, nous obtenons $2x + 5 = x^2 + 2x + 1$, en donnant $x^2 = 4$ et $x = \pm 2$. Pour $x = 2$ les deux membres sont égaux à $\sqrt{9} = 3$ et $2 + 1 = 3$, donc $x = 2$ est une solution. Pour $x = -2$, le premier membre vaut $\sqrt{1} = 1$ et le second vaut $-1$. Il faut donc écarter $x = -2$. Une équation comme $\sqrt{x + 4} = -3$ n’a pas de solution car le côté droit est négatif.
:::

:::teorema{#disequazioni-irrazionali titolo="Inéquations avec des radicaux"}
Le quating préserve l’ordre des nombres non négatifs. En d’autres termes, $0 \leq a < b$ implique $a^2 < b^2$. Pour les nombres négatifs, l’ordre s’inverse, comme le montrent $-3 < -2$ et $9 > 4$. Par conséquent, avant de délimiter les deux côtés d’une inégalité radicale, déterminer leurs signes.
$$
\sqrt{A(x)} < B(x) \;\Leftrightarrow\; \begin{cases} A(x) \geq 0\\ B(x) > 0\\ A(x) < B(x)^2 \end{cases}
$$
$$
\begin{aligned}
\sqrt{A(x)} > B(x) \;\Leftrightarrow\;\; &\begin{cases} B(x) < 0\\ A(x) \geq 0 \end{cases}\\[6pt]
\vee\;\; &\begin{cases} B(x) \geq 0\\ A(x) > B(x)^2 \end{cases}
\end{aligned}
$$
Dans la première équivalence, la racine carrée est définie pour $A(x) \geq 0$ et ne peut être strictement inférieure à $B(x)$ que si $B(x)$ est strictement positif. Dans la seconde, si $B(x)$ est strictement négatif, l’inéquation est vérifiée partout où la racine existe, car une racine carrée est positive ou nulle.

Pour $\sqrt{x + 3} < 3$ les conditions sont $x + 3 \geq 0$ et $x + 3 < 9$, de sorte que les solutions sont $-3 \leq x < 6$. Pour $\sqrt{x + 2} > x$, le premier système donne $-2 \leq x < 0$. Le deuxième système nécessite $x \geq 0$ et $x + 2 > x^2$, ou $x^2 - x - 2 < 0$, qui tient pour $-1 < x < 2$ et donne $0 \leq x < 2$. Prendre l’union des deux ensembles donne $-2 \leq x < 2$.
:::

## Équations et inéquations avec une valeur absolue

:::teorema{#equazioni-con-valore-assoluto titolo="Équations comportant des valeurs absolues"}
La valeur absolue $|a|$, définie dans le chapitre sur les nombres, est la distance de $a$ à zéro sur la droite réelle. Il est égal à $a$ si $a \geq 0$ et $-a$ si $a < 0$. Deux nombres ont une valeur absolue $k > 0$, à savoir $k$ et $-k$. Pour une expression $A(x)$ et un nombre $k$, il y a donc trois cas.

- Si $k > 0$, l’équation $|A(x)| = k$ est équivalente à $A(x) = k \;\vee\; A(x) = -k$.
- Si $k = 0$, l’équation est équivalente à $A(x) = 0$.
- Si $k < 0$, l’équation n’a pas de solution car une valeur absolue ne peut pas être négative.

Pour $|2x - 1| = 5$ résoudre $2x - 1 = 5$, qui donne $x = 3$, et $2x - 1 = -5$, qui donne $x = -2$.

Lorsque le côté droit contient également l’inconnu, ne considérer les deux cas dans la définition et n’accepter une solution que s’il satisfait à la condition de sa cause. Pour $|x - 2| = 2x - 1$ nous écrivons
$$
\begin{cases} x \geq 2\\ x - 2 = 2x - 1 \end{cases} \,\vee\, \begin{cases} x < 2\\ 2 - x = 2x - 1 \end{cases}
$$
Dans le premier système, l’équation donne $x = -1$, valeur qui ne vérifie pas $x \geq 2$ et qu’on doit donc écarter. Dans le deuxième système, l’équation donne $3x = 3$, ou $x = 1$, qui satisfait $x < 2$. La seule solution est $x = 1$.
:::

:::teorema{#disequazioni-con-valore-assoluto titolo="Inéquations avec valeur absolue"}
Soit $A$ indiquer une expression contenant l’inconnu. Pour un nombre $k > 0$, nous avons les équivalences
$$
\begin{aligned}
|A| < k \;&\Leftrightarrow\; -k < A < k\\[6pt]
|A| > k \;&\Leftrightarrow\; A < -k \;\vee\; A > k
\end{aligned}
$$
En effet, $|A|$ est la distance de $A$ à zéro. Cette distance est inférieure à $k$ pour les nombres entre $-k$ et $k$, et supérieure à $k$ pour les nombres en dehors de cet intervalle.

L’inégalité $|x - 1| < 3$ est équivalente à $-3 < x - 1 < 3$. L’ajout de $1$ aux trois parties donne $-2 < x < 4$. Les solutions sont les points sur la droite qui se trouvent moins que les unités $3$ du point $1$. L’inégalité $|x - 1| \geq 3$ a des solutions $x \leq -2 \;\vee\; x \geq 4$.

Si $k$ est négatif, la réponse découle du fait que les valeurs absolues ne sont pas négatives. L’inégalité $|x + 4| > -1$ est valable pour tous les $x$ et l’inégalité $|x + 4| < -1$ n’a pas de solution.
:::

::grafico{assi=0 uguale=1 poligoni="-2,-0.07 4,-0.07 4,0.07 -2,0.07" linee="-4.5,0 6.6,0;6.35,0.15 6.6,0 6.35,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-2,0,vuoto;4,0,vuoto;1,0,pieno" etichette="-4.12,-0.5,−4;-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;-1.4,0.45,distance 3;1.7,0.45,distance 3" xmin=-4.9 xmax=6.9 ymin=-0.9 ymax=0.9 titolo="Les solutions de $|x - 1| < 3$ sont inférieures à $3$ unités de $1$ et forment l’intervalle ouvert $(-2, 4)$"}

## Méthodes rapides pour les QCM

:::esempio{titolo="Vérifier les réponses par substitution"}
Pour les options numériques, remplacer chaque nombre dans l’équation. Pour $\sqrt{x + 12} = x$ avec les options $x = -3$ et $x = 4$, le choix $x = 4$ donne $\sqrt{16} = 4$ et $4$ sur les deux côtés, donc $4$ est une solution. Avec $x = -3$ le côté gauche est égal à $\sqrt{9} = 3$ et le côté droit est égal à $-3$, donc $-3$ n’est pas une solution. Dans les équations rationnelles et radicales, la substitution contrôle à la fois l’équation et ses restrictions de domaine.
:::

:::esempio{titolo="Tester une valeur dans une inéquation"}
Pour distinguer deux ensembles de solutions différents, choisissez un nombre appartenant à un seul d’entre eux. Pour $\dfrac{x - 5}{x + 1} < 0$, nous pouvons distinguer $-1 < x < 5$ de $x < -1 \;\vee\; x > 5$ en utilisant $x = 0$. À $x = 0$ la fraction est égale à $\dfrac{-5}{1} = -5$, ce qui est négatif, donc $x = 0$ est une solution et l’option correcte est $-1 < x < 5$.
:::

:::esempio{titolo="Bornes incluses et exclues"}
Si deux options diffèrent uniquement à un point d’arrêt, remplacer ce point d’arrêt. Dans $\dfrac{x - 5}{x + 1} \leq 0$, la valeur $x = 5$ fait le numérateur zéro et est donc une solution. La valeur $x = -1$ fait le dénominateur zéro et doit être exclue. La solution est $(-1, 5]$.
:::

:::esempio{titolo="Utiliser la somme et le produit des racines"}
Lorsque le coefficient de $x^2$ est $1$, deux chiffres résolvent l’équation si leur somme est $-b$ et leur produit est $c$. Pour $x^2 + 3x - 28 = 0$, les nombres $4$ et $-7$ ont la somme $-3$ et le produit $-28$, donc ce sont les solutions. La paire $-4$ et $7$ a le même produit mais une somme de $3$, donc elle échoue au test.
:::
