---
titolo: "Équations du premier degré et mise en équation de problèmes"
sommario: "Vérifier une solution et résoudre des équations du premier degré, y compris avec des fractions ou une inconnue au dénominateur, par transformations équivalentes. Reconnaître une identité ou une équation sans solution, isoler une variable dans une formule et mettre un problème en équation."
---

## Égalités et équations

:::definizione{#uguaglianza-e-identita titolo="Égalité et identité"}
Une **égalité** est constituée de deux expressions séparées par le signe $=$. L’expression située à gauche du signe est le **membre de gauche** et celle située à droite est le membre de droite. Une égalité entre les nombres peut être vraie ou fausse. Par exemple, $3 + 4 = 7$ est vrai, alors que $2 \cdot 5 = 12$ est faux parce que $2 \cdot 5 = 10$.

Une égalité entre deux expressions littérales qui est vraie pour *toutes* les valeurs des lettres est appelée une **identité**. En d’autres termes, une identité reste vraie quels que soient les nombres par lesquels on remplace les lettres. Par exemple, $2\,(x + 1) = 2x + 2$ est une identité par la propriété distributive. Pour $x = 5$, les deux membres valent $12$, et pour $x = -3$, ils valent tous deux $-4$.
:::

:::definizione{#equazione titolo="Équation"}
Une **équation** est une égalité entre deux expressions impliquant un nombre inconnu. Le nombre inconnu est appelé **inconnu** et est habituellement indiqué par la lettre $x$. En d’autres termes, une équation est une égalité dans laquelle nous cherchons le nombre de remplacer $x$ pour rendre l’égalité vraie.

Dans l’équation $2x + 3 = 9$, le côté gauche est $2x + 3$ et le côté droit est $9$. Lorsque $x = 1$, le côté gauche est égal à $2 \cdot 1 + 3 = 5$, de sorte que l’égalité $5 = 9$ est fausse. Lorsque $x = 3$, le côté gauche est égal à $2 \cdot 3 + 3 = 9$, donc l’égalité $9 = 9$ est vraie.
:::

:::definizione{#soluzione-e-verifica titolo="Solution et vérification"}
Une **solution** d’une équation est un nombre qui rend l’égalité vraie lorsqu’il est substitué à l’inconnu. Pour **résoudre** une équation est de trouver toutes ses solutions. Tester une solution consiste au **contrôle**. Nous remplaçons le nombre dans les deux côtés, nous les évaluons et nous vérifions que les deux valeurs sont égales.

Pour l’équation $2x + 3 = 9$, le nombre $3$ est une solution parce que $2 \cdot 3 + 3 = 9$. Le nombre $4$ n’est pas une solution car $2 \cdot 4 + 3 = 11$ et $11$ diffèrent de $9$. Nous pouvons utiliser cette vérification pour vérifier le résultat à la fin de chaque exercice.
:::

:::esempio{titolo="Vérification d’une solution avec l’inconnu des deux côtés"}
Nous vérifions si $x = 3$ est une solution de l’équation $5x - 4 = 3x + 2$. Le côté gauche est égal à $5 \cdot 3 - 4 = 15 - 4 = 11$. La droite est égale à $3 \cdot 3 + 2 = 9 + 2 = 11$. Les deux valeurs sont égales, donc $x = 3$ est une solution.

Lorsque $x = 2$, le côté gauche est égal à $10 - 4 = 6$ et le côté droit est égal à $6 + 2 = 8$. Les deux valeurs diffèrent, donc $x = 2$ n’est pas une solution.
:::

## Principes d’équivalence

:::definizione{#equazioni-equivalenti titolo="Équations équivalentes"}
Deux équations sont **équivalent** si elles ont les mêmes solutions. Par exemple, $2x + 3 = 9$ et $x = 3$ sont équivalents parce que les deux ont le nombre $3$ comme seule solution.

Pour résoudre une équation, nous la transformons en une séquence d’équations équivalentes plus simples. Cela donne une forme comme $x = 3$, à partir duquel nous pouvons lire la solution. Les deux principes d’équivalence décrivent les transformations que nous pouvons utiliser.
:::

:::osservazione{#bilancia titolo="Une balance à deux plateaux"}
On peut penser à une équation comme une échelle avec deux pans en équilibre. La partie gauche représente le côté gauche et la partie droite représente le côté droit. Le solde correspond au signe $=$. Dans l’équation $2x + 3 = 9$, chaque boîte pèse $x$ kg et chaque petit carré pèse $1$ kg.

::grafico{assi=0 uguale=1 poligoni="-0.6,0 0.6,0 0,2;-6.6,2.5 -5.6,2.5 -5.6,3.5 -6.6,3.5;-5.45,2.5 -4.45,2.5 -4.45,3.5 -5.45,3.5" linee="-2,0 2,0;-5,2 5,2;-4.5,2 -4.5,2.5;4.5,2 4.5,2.5;-6.8,2.5 -2.2,2.5;2.2,2.5 6.8,2.5;-6.6,2.5 -5.6,2.5 -5.6,3.5 -6.6,3.5 -6.6,2.5;-5.45,2.5 -4.45,2.5 -4.45,3.5 -5.45,3.5 -5.45,2.5;-4.3,2.5 -3.7,2.5 -3.7,3.1 -4.3,3.1 -4.3,2.5;-3.6,2.5 -3,2.5 -3,3.1 -3.6,3.1 -3.6,2.5;-2.9,2.5 -2.3,2.5 -2.3,3.1 -2.9,3.1 -2.9,2.5;2.76,2.5 3.36,2.5 3.36,3.1 2.76,3.1 2.76,2.5;3.48,2.5 4.08,2.5 4.08,3.1 3.48,3.1 3.48,2.5;4.2,2.5 4.8,2.5 4.8,3.1 4.2,3.1 4.2,2.5;4.92,2.5 5.52,2.5 5.52,3.1 4.92,3.1 4.92,2.5;5.64,2.5 6.24,2.5 6.24,3.1 5.64,3.1 5.64,2.5;3.12,3.1 3.72,3.1 3.72,3.7 3.12,3.7 3.12,3.1;3.84,3.1 4.44,3.1 4.44,3.7 3.84,3.7 3.84,3.1;4.56,3.1 5.16,3.1 5.16,3.7 4.56,3.7 4.56,3.1;5.28,3.1 5.88,3.1 5.88,3.7 5.28,3.7 5.28,3.1" etichette="-6.22,2.82,x;-5.07,2.82,x" xmin=-7.5 xmax=7.5 ymin=-0.5 ymax=4.3 titolo="L’échelle est équilibrée et représente l’équation $2x + 3 = 9$. La boîte gauche contient des boîtes $2$ de poids $x$ et $3$ de poids $1$ kg chacune, et la boîte droite contient des poids $9$ de poids $1$ kg chacun"}

L’échelle reste équilibrée si nous faisons la même chose aux deux plateaux. Nous pouvons enlever les poids $3$ de $1$ kg chacun sur la gauche et $3$ sur la droite. Les deux cases restent sur la partie gauche et $6$ kg restent sur la droite, donc l’équation devient $2x = 6$.

::grafico{assi=0 uguale=1 poligoni="-0.6,0 0.6,0 0,2;-6.6,2.5 -5.6,2.5 -5.6,3.5 -6.6,3.5;-5.45,2.5 -4.45,2.5 -4.45,3.5 -5.45,3.5" linee="-2,0 2,0;-5,2 5,2;-4.5,2 -4.5,2.5;4.5,2 4.5,2.5;-6.8,2.5 -2.2,2.5;2.2,2.5 6.8,2.5;-6.6,2.5 -5.6,2.5 -5.6,3.5 -6.6,3.5 -6.6,2.5;-5.45,2.5 -4.45,2.5 -4.45,3.5 -5.45,3.5 -5.45,2.5;2.76,2.5 3.36,2.5 3.36,3.1 2.76,3.1 2.76,2.5;3.48,2.5 4.08,2.5 4.08,3.1 3.48,3.1 3.48,2.5;4.2,2.5 4.8,2.5 4.8,3.1 4.2,3.1 4.2,2.5;4.92,2.5 5.52,2.5 5.52,3.1 4.92,3.1 4.92,2.5;5.64,2.5 6.24,2.5 6.24,3.1 5.64,3.1 5.64,2.5;4.2,3.1 4.8,3.1 4.8,3.7 4.2,3.7 4.2,3.1" etichette="-6.22,2.82,x;-5.07,2.82,x" xmin=-7.5 xmax=7.5 ymin=-0.5 ymax=4.3 titolo="Après avoir retiré les poids $3$ de $1$ kg chacun des deux bacs, l’échelle reste équilibrée et représente l’équation $2x = 6$"}

Nous pouvons maintenant réduire de moitié le contenu des deux plateaux. Une boîte reste à gauche et $3$ kg à droite, donc chaque boîte pèse $3$ kg et la solution est $x = 3$.
:::

::::teorema{#primo-principio titolo="Premier principe d’équivalence"}
L’ajout ou la soustraction du même nombre, ou de la même expression impliquant $x$, des deux côtés d’une équation, donne une équation équivalente.

Nous pouvons utiliser ce principe pour éliminer un nombre d’un côté. Dans l’équation $x - 5 = 2$, ajouter $5$ aux deux côtés donne $x - 5 + 5 = 2 + 5$, c’est-à-dire $x = 7$.

:::dimostrazione
Considérer l’équation $x - 5 = 2$ et sa solution $x = 7$. Lorsque $x = 7$, les deux côtés ont la même valeur parce que $7 - 5 = 2$. L’ajout de $5$ à deux nombres égaux donne encore deux nombres égaux, donc $7$ est aussi une solution de $x - 5 + 5 = 2 + 5$. Ce raisonnement s’applique à toute solution et à tout nombre ajouté.

On peut aussi inverser l’opération parce que la soustraction de $5$ des deux côtés de la nouvelle équation donne l’équation originale. Par conséquent, chaque solution de la nouvelle équation résout également la première, et les deux équations sont équivalentes.
:::
::::

:::teorema{#regola-del-trasporto titolo="Règle de transposition"}
Dans une équation, nous pouvons déplacer un terme d’un côté à l’autre en changeant son signe. En d’autres termes, un terme change de signe lorsqu’il passe par le signe $=$.

La règle découle du premier principe. Dans l’équation $5x - 4 = 3x + 2$, nous ajoutons $4$ des deux côtés et soustrayez $3x$ des deux côtés :
$$
\begin{aligned}
5x - 4 + 4 - 3x &= 3x + 2 + 4 - 3x \\[6pt]
5x - 3x &= 2 + 4 \\[6pt]
2x &= 6 .
\end{aligned}
$$
Le terme $-4$ a disparu du côté gauche et apparaît comme $+4$ sur le côté droit. Le terme $3x$ a disparu du côté droit et apparaît comme $-3x$ à gauche. La règle nous permet d’écrire la deuxième droite directement, sans passer par la première.
:::

:::teorema{#secondo-principio titolo="Deuxième principe d’équivalence"}
La multiplication ou la division des deux côtés d’une équation par le même nombre *non nul* donne une équation équivalente.

Le principe est valable parce que le fait de multiplier deux nombres égaux par le même nombre donne encore deux nombres égaux. La division par ce nombre nous ramène ensuite à l’équation originale. Le principe nous permet d’éliminer le nombre de multiplier $x$. D’après l’équation $2x = 6$, diviser les deux côtés par $2$ donne $x = 3$.
:::

:::esempio{titolo="Quatre équations résolues en utilisant les principes"}
- Dans l’équation $x + 7 = 12$, nous soustrayez $7$ des deux côtés, donc $x = 12 - 7 = 5$.
- Dans l’équation $4x = 20$, nous divisons les deux côtés par $4$, donc $x = \dfrac{20}{4} = 5$.
- Dans l’équation $\dfrac{x}{2} = 6$, nous multiplions les deux côtés par $2$, donc $x = 12$.
- Dans l’équation $-3x = 12$, nous divisons les deux côtés par $-3$, donc $x = \dfrac{12}{-3} = -4$. La vérification donne $-3 \cdot (-4) = 12$ par la règle du signe.
:::

:::attenzione
Le fait de multiplier les deux côtés par zéro ne donne pas une équation équivalente. L’équation $x = 3$ ne contient qu’une seule solution, le nombre $3$. Multiplier par $0$ donne $0 \cdot x = 0 \cdot 3$, c’est-à-dire $0 = 0$, ce qui est vrai pour chaque $x$. Par exemple, $x = 5$ est une solution de la nouvelle équation, mais pas de la solution originale.
:::

## Équations polynomiales du premier degré

:::definizione{#equazione-primo-grado titolo="Équation polynomiale du premier degré"}
Une équation est appelée ici **polynôme** si l’inconnu n’apparaît dans aucun dénominateur. Une équation polynôme est **linéaire** si, après simplification, elle peut être écrite dans la forme
$$
a\,x = b ,
$$
où $a$ et $b$ sont des nombres. En d’autres termes, après simplification, $x$ n’est produit qu’avec l’exposant $1$.

Par exemple, $5\,(x - 2) = 2\,(x + 4) + 3$ est une équation polynôme linéaire. L’équation $(x + 3)^2 = x^2 + 21$ contient $x^2$ mais est aussi linéaire parce que le terme $x^2$ apparaît des deux côtés et peut être supprimé en utilisant le premier principe. L’équation $\dfrac{3}{x} = 1$, cependant, n’est pas polynôme parce que $x$ est dans le dénominateur.
:::

:::teorema{#risoluzione-equazione-intera titolo="Résoudre une équation polynomiale"}
Nous résolvons une équation polynôme linéaire en quatre étapes.

1. Élargir les produits en utilisant la propriété distributive et les identités de produits spéciales.
2. Utiliser la règle de transposition pour déplacer les termes contenant $x$ vers la gauche et les chiffres vers la droite.
3. Combinez des termes semblables pour obtenir la forme $a\,x = b$.
4. Si $a \neq 0$, divisez les deux côtés par $a$ en utilisant le deuxième principe pour obtenir $x = \dfrac{b}{a}$.

Par exemple, pour l’équation $7x - 5 = 4x + 10$, nous avons
$$
\begin{aligned}
7x - 4x &= 10 + 5 \\[6pt]
3x &= 15 \\[6pt]
x &= 5 .
\end{aligned}
$$
La vérification donne $7 \cdot 5 - 5 = 30$ et $4 \cdot 5 + 10 = 30$, donc l’équation a la solution $x = 5$.
:::

:::esempio{titolo="Une équation avec des produits"}
Nous résolvons $5\,(x - 2) = 2\,(x + 4) + 3$. Nous élargissons les produits en utilisant la propriété distributive et nous déplaçons les termes :
$$
\begin{aligned}
5x - 10 &= 2x + 8 + 3 \\[6pt]
5x - 2x &= 11 + 10 \\[6pt]
3x &= 21 \\[6pt]
x &= 7 .
\end{aligned}
$$
La vérification donne $5 \cdot (7 - 2) = 25$ sur le côté gauche et $2 \cdot (7 + 4) + 3 = 22 + 3 = 25$ sur le côté droit, de sorte que l’équation a la solution $x = 7$.
:::

:::esempio{titolo="Une équation avec une identité remarquable"}
Nous résolvons $(x + 3)^2 = x^2 + 21$. Le carré d’un binôme est $(x + 3)^2 = x^2 + 6x + 9$, comme nous l’avons vu dans le chapitre sur les monomes et les polynômes. Par conséquent
$$
\begin{aligned}
x^2 + 6x + 9 &= x^2 + 21 \\[6pt]
6x &= 21 - 9 \\[6pt]
6x &= 12 \\[6pt]
x &= 2 .
\end{aligned}
$$
Dans la deuxième étape, nous avons soustrait le terme $x^2$ des deux côtés en utilisant le premier principe. La vérification donne $(2 + 3)^2 = 25$ et $4 + 21 = 25$.
:::

:::esempio{titolo="Une solution négative ou fractionnaire"}
La solution peut être un nombre négatif ou une fraction. Nous résolvons $2x + 9 = 5x + 7$ :
$$
\begin{aligned}
2x - 5x &= 7 - 9 \\[6pt]
-3x &= -2 \\[6pt]
x &= \frac{-2}{-3} = \frac{2}{3} .
\end{aligned}
$$
Le quotient de deux nombres négatifs est positif par la règle des signes. La vérification donne $2 \cdot \dfrac{2}{3} + 9 = \dfrac{4}{3} + \dfrac{27}{3} = \dfrac{31}{3}$ et $5 \cdot \dfrac{2}{3} + 7 = \dfrac{10}{3} + \dfrac{21}{3} = \dfrac{31}{3}$.

::grafico{f="2*x+9;5*x+7" punti="0.6667,10.3333,pieno" segmenti="0.6667,0,0.6667,10.3333" xmin=-2 xmax=4 ymin=-4 ymax=28 legenda="y = 2x + 9;y = 5x + 7" titolo="Les droites $y = 2x + 9$ et $y = 5x + 7$ se croisent au point avec $\dfrac{2}{3}$ en coordonnées x, qui est la solution de l’équation"}

:::

:::attenzione
Un signe moins avant une expression change le signe de *chaque* terme de l’expression. Dans l’équation $12 - (x - 3) = 2x$, nous avons $-(x - 3) = -x + 3$, donc $12 - x + 3 = 2x$, c’est-à-dire $15 = 3x$ et $x = 5$. L’écriture de $12 - x - 3 = 2x$ donne plutôt $x = 3$, qui échoue la vérification parce que $12 - (3 - 3) = 12$ alors que $2 \cdot 3 = 6$.
:::

:::osservazione{#lettura-grafica titolo="Lecture graphique des solutions"}
Chaque côté d’une équation linéaire, comme $5x - 4$ ou $3x + 2$, peut être graphiquement représenté comme une ligne, comme décrit dans le chapitre sur le plan cartésien et les lignes. La solution est la valeur de $x$ où les deux droites se croisent parce que les deux côtés ont la même valeur à ce point.

::grafico{f="5*x-4;3*x+2" punti="3,11,pieno" segmenti="3,0,3,11" xmin=-1 xmax=6 ymin=-8 ymax=24 legenda="y = 5x - 4;y = 3x + 2" titolo="Les droites $y = 5x - 4$ et $y = 3x + 2$ se croisent à $(3, 11)$, de sorte que l’équation $5x - 4 = 3x + 2$ a la solution $x = 3$"}

:::

## Équations avec fractions

:::teorema{#equazioni-con-denominatori titolo="Éliminer les dénominateurs"}
Si une équation polynôme contient des fractions avec des dénominateurs numériques, multipliez *tous* les termes des deux côtés par le plus petit commun multiple des dénominateurs. Le plus petit commun multiple est non nul, donc par le second principe l’équation résultante est équivalente à l’original et ne contient plus de fractions.

Par exemple, dans l’équation
$$
\frac{x}{2} + \frac{x}{3} = 5
$$
le plus petit commun multiple des dénominateurs est $\operatorname{PPCM}(2, 3) = 6$. Comme $6 \cdot \dfrac{x}{2} = 3x$ et $6 \cdot \dfrac{x}{3} = 2x$, nous obtenons
$$
\begin{aligned}
3x + 2x &= 30 \\[6pt]
5x &= 30 \\[6pt]
x &= 6 .
\end{aligned}
$$
La vérification donne $\dfrac{6}{2} + \dfrac{6}{3} = 3 + 2 = 5$.
:::

:::esempio{titolo="Numérateurs à plusieurs termes"}
Nous résolvons
$$
\frac{x + 4}{3} - \frac{x - 1}{2} = 1 .
$$
Le plus petit commun multiple des dénominateurs est $6$. Après multiplication par $6$, le premier terme devient $2\,(x + 4)$ et le second devient $3\,(x - 1)$. Le facteur $3$ multiplie les deux termes du numérateur $x - 1$. Le signe moins avant la fraction change alors le signe des deux termes :
$$
\begin{aligned}
2\,(x + 4) - 3\,(x - 1) &= 6 \\[6pt]
2x + 8 - 3x + 3 &= 6 \\[6pt]
-x &= 6 - 11 \\[6pt]
-x &= -5 \\[6pt]
x &= 5 .
\end{aligned}
$$
La dernière étape suit en multipliant les deux côtés par $-1$. La vérification donne $\dfrac{9}{3} - \dfrac{4}{2} = 3 - 2 = 1$.
:::

:::attenzione
Le plus petit commun multiple multiplie aussi les termes sans dénominateurs. Dans l’équation $\dfrac{x}{2} + \dfrac{x}{3} = 5$, écrire $3x + 2x = 5$ donne $x = 1$. La vérification révèle l’erreur parce que $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$, qui diffère de $5$.
:::

## Équations à solution unique, équations sans solution et identités<span id="équations-conditionnelles-équations-incohérentes-et-identités"></span>

:::teorema{#tre-casi titolo="équations conditionnelles, équations incohérentes et identités"}
Après simplification, une équation linéaire prend la forme $a\,x = b$. Il y a trois cas.

- Si $a \neq 0$, l’équation est **conditionnelle**. Il a une solution unique, $x = \dfrac{b}{a}$.
- Si $a = 0$ et $b \neq 0$, l’équation est **Incohérence**. Nous avons $0 \cdot x = b$, et le côté gauche est égal à $0$ pour chaque $x$, donc il n’est jamais égal à $b$. L’équation n’a pas de solution.
- Si $a = 0$ et $b = 0$, l’équation est une **identité**. Nous avons $0 \cdot x = 0$, ce qui est vrai pour chaque $x$, donc chaque nombre est une solution. Dans ce cas, l’équation originale est une identité.

Par exemple, $4x = 8$ est conditionnel et possède la solution $x = 2$, l’équation $0 \cdot x = 7$ est incohérente, et l’équation $0 \cdot x = 0$ est une identité.
:::

:::esempio{titolo="Une équation sans solution"}
Nous résolvons $3\,(x + 2) - x = 2x + 1$ :
$$
\begin{aligned}
3x + 6 - x &= 2x + 1 \\[6pt]
2x + 6 &= 2x + 1 \\[6pt]
2x - 2x &= 1 - 6 \\[6pt]
0 \cdot x &= -5 .
\end{aligned}
$$
L’équation est **Incohérence**. Lorsque $x = 0$, le côté gauche est égal à $6$ et le côté droit est égal à $1$. Quand $x = 10$, ils sont égaux à $26$ et $21$. Le côté gauche dépasse toujours le côté droit par $5$.

::grafico{f="2*x+6;2*x+1" xmin=-4 xmax=4 ymin=-6 ymax=14 legenda="y = 2x + 6;y = 2x + 1" titolo="Les droites $y = 2x + 6$ et $y = 2x + 1$ sont parallèles et n’ont aucun point en commun, de sorte que l’équation $2x + 6 = 2x + 1$ est incohérente"}

:::

:::esempio{titolo="Une identité"}
Nous résolvons $4\,(x - 1) + 6 = 2\,(2x + 1)$ :
$$
\begin{aligned}
4x - 4 + 6 &= 4x + 2 \\[6pt]
4x + 2 &= 4x + 2 \\[6pt]
0 \cdot x &= 0 .
\end{aligned}
$$
L’équation est une **identité**, et chaque nombre est une solution. Pour $x = 1$, les deux membres valent $6$, et pour $x = -2$, ils valent tous deux $-6$.
:::

:::attenzione
Une équation avec la solution $x = 0$ est conditionnelle. Dans l’équation $3x + 4 = x + 4$, nous obtenons $2x = 0$, donc $x = \dfrac{0}{2} = 0$. La vérification donne $4 = 4$. Cette équation a la solution $0$, alors qu’une équation incohérente n’a pas de solution.
:::

## Équations rationnelles

:::definizione{#equazione-fratta titolo="Équation rationnelle"}
Une équation est appelée **rationnel** ici si l’inconnu apparaît dans au moins un dénominateur. Par exemple,
$$
\frac{3}{x} = \frac{1}{x - 2}
$$
est une équation rationnelle. Une fraction avec zéro dans son dénominateur n’est pas définie. Par conséquent, comme nous l’avons vu dans le chapitre sur la factorisation, nous écrivons les **restrictions de domaine**, c’est-à-dire les conditions qui rendent tous les dénominateurs non nuls. En d’autres termes, les restrictions de domaine nous indiquent quels nombres nous pouvons remplacer par $x$.
:::

:::teorema{#risoluzione-equazione-fratta titolo="Résoudre une équation rationnelle"}
Nous résolvons une équation rationnelle en quatre étapes.

1. Ecrivez les restrictions de domaine.
2. Multiplier les deux côtés par le plus petit commun multiple des dénominateurs, qui est non nul sous les restrictions de domaine. Cela donne une équation polynôme.
3. Résoudre l’équation polynôme.
4. Vérifier la solution en fonction des restrictions du domaine. Une solution qui fait un dénominateur zéro est **rejeté**, c’est-à-dire qu’elle est inadmissible.

Pour l’équation $\dfrac{3}{x} = \dfrac{1}{x - 2}$, les dénominateurs sont $x$ et $x - 2$, et les deux doivent être non nul :
$$
\begin{cases}
x \neq 0 \\
x \neq 2
\end{cases}
$$
Multiplier les deux côtés par $x\,(x - 2)$ donne
$$
\begin{aligned}
3\,(x - 2) &= x \\[6pt]
3x - 6 &= x \\[6pt]
2x &= 6 \\[6pt]
x &= 3 .
\end{aligned}
$$
Le nombre $3$ diffère de $0$ et de $2$, donc il est admissible. La vérification donne $\dfrac{3}{3} = 1$ et $\dfrac{1}{3 - 2} = 1$.

::grafico{assi=0 uguale=1 linee="-1.5,0 5.5,0;5.3,0.1 5.5,0 5.3,-0.1;-1,-0.08 -1,0.08;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08;3,-0.08 3,0.08;4,-0.08 4,0.08;5,-0.08 5,0.08" punti="0,0,vuoto;2,0,vuoto;3,0,pieno" etichette="-1.12,-0.4,−1;-0.05,-0.4,0;0.95,-0.4,1;1.95,-0.4,2;2.95,-0.4,3;3.95,-0.4,4;4.95,-0.4,5;5.45,0.25,x" xmin=-1.8 xmax=5.9 ymin=-0.7 ymax=0.5 titolo="Pour l’équation $\dfrac{3}{x} = \dfrac{1}{x - 2}$, les valeurs $x = 0$ et $x = 2$ sont exclues (cercles ouverts). La solution $x = 3$ (point solide) diffère des valeurs exclues et est donc admissible"}

:::

:::attenzione
La solution de l’équation polynôme peut être une valeur exclue. Dans l’équation $\dfrac{x}{x - 2} = \dfrac{2}{x - 2}$, la restriction de domaine est $x \neq 2$. Multiplier par $x - 2$ donne $x = 2$, qui est précisément la valeur exclue. Le fait de remplacer le nombre $2$ dans l’équation originale donne $\dfrac{2}{0}$, qui n’est pas défini. Nous rejetons donc la solution, et l’équation rationnelle est **Incohérence**.
:::

:::richiamo{titolo="Différence de deux carrés"}
Pour toutes les valeurs de $a$ et $b$, nous avons $a^2 - b^2 = (a + b)(a - b)$.
:::

:::esempio{titolo="Un dénominateur à prendre en compte"}
Nous résolvons
$$
\frac{1}{x - 1} + \frac{1}{x + 1} = \frac{6}{x^2 - 1} .
$$
Par la différence de carrés, $x^2 - 1 = (x - 1)(x + 1)$, de sorte que le plus petit commun multiple des dénominateurs est $(x - 1)(x + 1)$. Ce produit est zéro si l’un ou l’autre des facteurs est zéro, donc les restrictions de domaine sont
$$
\begin{cases}
x \neq 1 \\
x \neq -1
\end{cases}
$$
Lorsque nous multiplions les deux côtés par $(x - 1)(x + 1)$, le premier terme devient $x + 1$, le second devient $x - 1$, et le côté droit devient $6$ :
$$
\begin{aligned}
(x + 1) + (x - 1) &= 6 \\[6pt]
2x &= 6 \\[6pt]
x &= 3 .
\end{aligned}
$$
Le nombre $3$ satisfait aux restrictions de domaine, donc il est admissible. La vérification donne $\dfrac{1}{2} + \dfrac{1}{4} = \dfrac{3}{4}$ et $\dfrac{6}{8} = \dfrac{3}{4}$.
:::

## Isoler une variable dans une formule

:::definizione{#formule-inverse titolo="Isoler une variable dans une formule"}
Une formule est une égalité qui concerne plusieurs quantités. Par exemple, la vitesse moyenne $v$ sur un voyage est la distance parcourue $s$ divisée par le temps de voyage $t$ :
$$
v = \frac{s}{t} .
$$
Quand nous connaissons toutes les quantités sauf une, nous traitons la quantité manquante comme l’inconnue et nous résolvons pour elle en utilisant les principes d’équivalence. La formule résultante est appelée une **formule réaménagée**. En d’autres termes, une formule réaménagée donne directement la quantité désirée.

Multiplier les deux côtés par $t$, qui est non nul, donne $s = v \cdot t$. Nous divisons ensuite les deux côtés par $v$, avec $v \neq 0$, pour obtenir
$$
t = \frac{s}{v} .
$$
Un train voyage à $300$ km à une vitesse moyenne de $120$ km/h. Le temps de déplacement est de $t = \dfrac{300}{120} = \dfrac{5}{2}$ heures, c’est-à-dire $2$ heures et $30$ minutes.
:::

:::esempio{titolo="Hauteur d’un rectangle"}
La surface d’un rectangle avec base $b$ et hauteur $h$ est $A = b \cdot h$. La division des deux côtés par $b$, qui est non nulle, donne la formule réaménagée $h = \dfrac{A}{b}$. Un rectangle avec la surface $24$ cm² et la base $6$ cm a donc la hauteur $h = \dfrac{24}{6} = 4$ cm.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 6,4 0,4" linee="0,0 6,0 6,4 0,4 0,0" etichette="2.2,-0.7,b = 6 cm;6.3,1.9,h;2,1.9,A = 24 cm²" xmin=-1 xmax=8 ymin=-1.3 ymax=4.6 titolo="Le rectangle a la surface $A = 24$ cm² et la base $b = 6$ cm, donc sa hauteur est $h = \dfrac{24}{6} = 4$ cm"}

:::

:::esempio{titolo="Une formule avec un montant fixe"}
Un taxi facture $3$ euros au début d’un trajet plus $2$ euros par kilomètre. Le coût d’un trajet de $k$ kilomètres est de $C = 3 + 2k$. Pour isoler $k$, nous soustrayez $3$ des deux côtés pour obtenir $C - 3 = 2k$. Nous divisons ensuite les deux côtés par $2$ :
$$
k = \frac{C - 3}{2} .
$$
Un trajet de $19$ euros est donc long de $k = \dfrac{19 - 3}{2} = \dfrac{16}{2} = 8$ km. La vérification donne $3 + 2 \cdot 8 = 19$.
:::

## De l’énoncé à l’équation

:::osservazione{#impostare-un-problema titolo="Mise en équation d’un problème"}
De nombreux problèmes quotidiens peuvent être résolus par une équation linéaire. La procédure comporte cinq étapes.

1. Choisir l’inconnu. Habituellement, $x$ est la quantité que le problème demande ou une quantité dont les autres suivent directement. Indiquer ce que $x$ représente et donner son unité de mesure.
2. Exprimer les autres quantités dans le problème en termes de $x$.
3. Translater la phrase qui relie les quantités en une équation.
4. Résoudre l’équation.
5. Vérifier que la solution a du sens dans le problème et écrire la réponse dans une phrase. Un nombre de personnes ou d’objets est un nombre naturel, un âge est positif, et les prix et les longueurs sont positifs.

Par exemple, si trois fois un nombre plus $8$ équivaut à $35$, nous indiquons le nombre par $x$ et écrivons $3x + 8 = 35$. Par conséquent, $3x = 27$ et $x = 9$. La vérification donne $3 \cdot 9 + 8 = 35$.
:::

:::esempio{#traduzione-del-testo titolo="Traduire un énoncé en symboles"}
Certaines expressions se produisent fréquemment dans les problèmes de mots.

- Deux fois un nombre $x$, trois fois le nombre, et la moitié le nombre sont $2x$, $3x$ et $\dfrac{x}{2}$.
- Un nombre augmenté de $5$ est $x + 5$, et un nombre diminué de $4$ est $x - 4$.
- La phrase « Anna est $7$ ans de plus que Bruno » devient $A = B + 7$, et la phrase « Anna est trois fois plus vieille que Bruno » devient $A = 3B$.
- $30\%$ d’un nombre $x$ est $\dfrac{30}{100}\,x$, comme nous l’avons vu dans le chapitre sur les décimales et les pourcentages.
:::

:::esempio{#numeri-consecutivi titolo="Entiers consécutifs"}
Deux nombres naturels sont appelés **consécutive** si la seconde est la première augmentée de $1$, comme dans $15$ et $16$. Nous pouvons donc écrire trois nombres consécutifs comme $x$, $x + 1$ et $x + 2$.

Nous recherchons trois nombres consécutifs avec la somme $48$. L’équation est
$$
\begin{aligned}
x + (x + 1) + (x + 2) &= 48 \\[6pt]
3x + 3 &= 48 \\[6pt]
3x &= 45 \\[6pt]
x &= 15 .
\end{aligned}
$$
Les nombres sont $15$, $16$, $17$, et en effet $15 + 16 + 17 = 48$. Avec une somme de $50$, nous obtiendrions $3x = 47$, donc $x = \dfrac{47}{3}$, ce qui n’est pas un nombre naturel. Par conséquent, aucun nombre naturel de trois nombres consécutifs n’a de somme $50$.
:::

## Problèmes d’âge, de prix et de trajet

:::esempio{#problemi-eta titolo="Problèmes d’âge"}
Un père a $30$ ans et son fils est $6$. Nous cherchons le nombre d’années jusqu’à ce que le père ait trois fois plus d’âge que son fils. Soit $x$ le nombre d’années. Dans $x$ ans, le père sera $30 + x$ ans et son fils sera $6 + x$ parce que les deux âges augmentent de la même quantité. L’équation est
$$
\begin{aligned}
30 + x &= 3\,(6 + x) \\[6pt]
30 + x &= 18 + 3x \\[6pt]
30 - 18 &= 3x - x \\[6pt]
12 &= 2x \\[6pt]
x &= 6 .
\end{aligned}
$$
Dans $6$ ans, le père aura $36$ ans et son fils sera $12$ et en effet $36 = 3 \cdot 12$.
:::

:::esempio{#problemi-prezzi titolo="Problèmes de prix"}
Un groupe achète des billets de cinéma $12$ pour un total de $81$ euros. Un billet à prix plein coûte $8$ euros et un billet à prix réduit coûte $5$ euros. Soit $x$ le nombre de billets à prix plein, donc le nombre de billets à prix réduit est $12 - x$. Le coût de chaque type de billet est le nombre de billets multiplié par le prix d’un, donc
$$
\begin{aligned}
8x + 5\,(12 - x) &= 81 \\[6pt]
8x + 60 - 5x &= 81 \\[6pt]
3x &= 21 \\[6pt]
x &= 7 .
\end{aligned}
$$
Le nombre $7$ est un nombre naturel entre $0$ et $12$, donc la solution est logique. Il y a des billets à prix plein $7$ et des billets à prix réduit $5$. En effet, $56 + 25 = 81$. Choisir le nombre de billets à prix réduit comme l’inconnu donne une équation différente avec la même réponse.

Nous pouvons résoudre les problèmes de réduction par la même méthode. Après une réduction de $30\%$, une paire de chaussures coûte $56$ euros. Si $x$ est le prix d’origine, la réduction est $\dfrac{30}{100}\,x$ et le prix réduit est $x - \dfrac{30}{100}\,x = \dfrac{70}{100}\,x$. À partir de l’équation $\dfrac{70}{100}\,x = 56$, nous obtenons $x = 56 \cdot \dfrac{100}{70} = 80$ euros.
:::

:::esempio{#problemi-percorsi titolo="Problèmes de trajet"}
Deux villes A et B sont à $15$ km distantes. Anna laisse A à pied pour B à $4$ km/h. Parallèlement, Bruno quitte B en vélo pour A à $16$ km/h. Nous cherchons le temps jusqu’à ce qu’ils se rencontrent. Soit $x$ le temps en heures. Par la formule $s = v \cdot t$, en $x$ heures Anna voyage $4x$ km et Bruno voyage $16x$ km. Quand ils se rencontrent, la somme des distances parcourues est égale à la distance entre les villes, donc
$$
\begin{aligned}
4x + 16x &= 15 \\[6pt]
20x &= 15 \\[6pt]
x &= \frac{15}{20} = \frac{3}{4} .
\end{aligned}
$$
Ils se rencontrent après $\dfrac{3}{4}$ d’une heure, c’est-à-dire après $45$ minutes. Anna a parcouru $4 \cdot \dfrac{3}{4} = 3$ km et Bruno $16 \cdot \dfrac{3}{4} = 12$ km, et en effet $3 + 12 = 15$.

::grafico{assi=0 uguale=1 linee="0,0 15,0;0,-0.25 0,0.25;15,-0.25 15,0.25;3,-0.15 3,0.15" punti="0,0,pieno;15,0,pieno;3,0,pieno" vettori="0.3,1.3,2.6,1.3;14.7,1.3,4,1.3" etichette="-0.9,0.55,ville A;13.6,0.55,ville B;1.9,0.55,point de rencontre;0.9,-0.7,3 km;8.0,-0.7,12 km;0.4,1.65,4 km/h;10.2,1.65,16 km/h" xmin=-1.5 xmax=16.5 ymin=-1.3 ymax=2.2 titolo="Anna quitte A à $4$ km/h et Bruno quitte B à $16$ km/h. Après $\dfrac{3}{4}$ d’une heure, Anna a parcouru $3$ km et Bruno $12$ km, et ils se rencontrent"}

:::
