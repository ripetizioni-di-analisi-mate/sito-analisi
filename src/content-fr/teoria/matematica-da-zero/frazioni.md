---
titolo: "Fractions"
sommario: "Comprendre ce que représente une fraction, reconnaître des fractions équivalentes, les simplifier et les comparer. Effectuer les quatre opérations, calculer une fraction d’une quantité et évaluer des expressions contenant des nombres rationnels."
---

## Qu’est-ce qu’une fraction ?

:::definizione{#frazione titolo="Fraction"}
Une fraction représente une partie d’un tout, par exemple d’un gâteau, d’un rectangle ou d’une heure. La **fraction** $\dfrac{a}{b}$, avec $b \neq 0$, indique qu’on partage le tout en $b$ parts égales et qu’on en prend $a$. Le nombre situé sous la barre de fraction, $b$, est appelé le **dénominateur**. Il indique en combien de parts on partage le tout. Le nombre situé au-dessus de la barre, $a$, est appelé le **numérateur**. Il indique combien de parts on prend.

Par exemple, pour trouver $\dfrac{3}{5}$ d’un rectangle, nous divisons le rectangle en parties égales de $5$ et prenons $3$ d’entre eux.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,1.5 0,1.5" linee="0,0 5,0 5,1.5 0,1.5 0,0;1,0 1,1.5;2,0 2,1.5;3,0 3,1.5;4,0 4,1.5" xmin=-0.3 xmax=5.3 ymin=-0.3 ymax=1.8 titolo="Le rectangle est partagé en $5$ parts égales dont $3$ sont coloriées. La partie coloriée représente donc $\dfrac{3}{5}$ du rectangle"}

Chaque partie est $\dfrac{1}{5}$ du rectangle. Une fraction avec le numérateur $1$ est appelée une **fraction unitaire**, et la fraction $\dfrac{3}{5}$ se compose de trois parties de la taille $\dfrac{1}{5}$.
:::

:::esempio{titolo="Fractions quotidiennes"}
Un quart d’heure est $\dfrac{1}{4}$ d’heure. Une heure a $60$ minutes, et la diviser en parties égales $4$ donne des parties de $15$ minutes chacune, donc un quart d’heure dure $15$ minutes. Les trois quarts d’heure sont $\dfrac{3}{4}$ d’heure, ou $3$ parties de $15$ minutes chacune, pour un total de $45$ minutes.

Une pizza est coupée en tranches égales de $8$. Chaque tranche est $\dfrac{1}{8}$ de la pizza, et les tranches $5$ composent $\dfrac{5}{8}$ de la pizza.
:::

:::definizione{#frazione-come-quoziente titolo="Une fraction comme quotient"}
Une fraction représente également la division. La fraction $\dfrac{a}{b}$ est le résultat de $a : b$, de sorte que la barre de fractions a la même signification que le signe $:$. Par exemple, $\dfrac{12}{4} = 12 : 4 = 3$. Une division peut être écrite en fraction même si le résultat n’est pas un entier, donc $3 : 4$ peut être écrit en $\dfrac{3}{4}$.

Les deux interprétations donnent la même quantité. Si les pizzas identiques $3$ sont partagées entre les personnes $4$, chaque personne reçoit $3 : 4 = \dfrac{3}{4}$ d’une pizza. Le même résultat est obtenu en coupant chaque pizza en tranches $4$. Ainsi, chaque personne reçoit une tranche de chaque pizza $3$, c’est-à-dire $3$ tranches de $\dfrac{1}{4}$ d’une pizza. A partir de là, la division de deux nombres est généralement écrite en fraction.
:::

:::attenzione
Le dénominateur d’une fraction est toujours non nul. L’expression $\dfrac{5}{0}$ n’est pas définie car aucun nombre multiplié par $0$ ne donne $5$. Le numérateur peut toutefois être $0$, auquel cas la fraction est égale à $0$. Par exemple, $\dfrac{0}{7} = 0$ parce que $0 \cdot 7 = 0$.
:::

## Fractions propres, fractions impropres et fractions égales à un entier<span id="fractions-appropriées-fractions-inappropriées-et-fractions-égales-à-un-entier"></span>

:::definizione{#tipi-di-frazioni titolo="Fractions propres, fractions impropres et fractions égales à un entier"}
Les fractions sont classées en comparant le numérateur au dénominateur.

- Une fraction est **approprié** si son numérateur est inférieur à son dénominateur, comme dans $\dfrac{3}{5}$. Moins de parties sont prises que de l’ensemble, donc la fraction est inférieure à $1$.
- Une fraction est **inapproprié** si son numérateur est supérieur à son dénominateur, comme dans $\dfrac{7}{4}$. Plus de parties sont prises que de l’ensemble, donc la fraction est supérieure à $1$.
- Une fraction **égale un entier** si son numérateur est un multiple de son dénominateur, comme dans $\dfrac{8}{4}$ ou $\dfrac{5}{5}$. La division n’a pas de reste, donc la valeur de la fraction est un entier. Par exemple, $\dfrac{8}{4} = 2$ et $\dfrac{5}{5} = 1$.

Une fraction qui égale un entier et a un numérateur plus grand que son dénominateur est également impropre. La classification nous indique immédiatement si une fraction est inférieure à $1$, supérieure à $1$, ou égale à un entier.
:::

:::esempio{titolo="Une fraction impropre comme entier plus une fraction propre"}
La fraction $\dfrac{7}{4}$ est constituée de parties de $7$ de taille $\dfrac{1}{4}$. Quatre de ces pièces font un tout, donc
$$
\frac{7}{4} = \frac{4}{4} + \frac{3}{4} = 1 + \frac{3}{4} .
$$

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,1 0,1;5,0 8,0 8,1 5,1" linee="0,0 4,0 4,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;5,0 9,0 9,1 5,1 5,0;6,0 6,1;7,0 7,1;8,0 8,1" etichette="1.2,-0.5,4 quarts;6.2,-0.5,3 quarts" xmin=-0.3 xmax=9.3 ymin=-0.9 ymax=1.3 titolo="Sept quarts font un rectangle entier, c’est-à-dire $\dfrac{4}{4}$, plus $\dfrac{3}{4}$ d’un deuxième rectangle de même taille"}

Nous pouvons calculer cela en divisant par un reste. La division $7 : 4$ a le quotient $1$ et le reste $3$. Le quotient donne le nombre de entiers et le reste est le numérateur de la fraction restante. De même, $23 : 5$ a quotient $4$ et reste $3$, donc $\dfrac{23}{5} = 4 + \dfrac{3}{5}$, et le nombre $\dfrac{23}{5}$ se situe entre $4$ et $5$.
:::

:::osservazione{#frazioni-sulla-retta titolo="Fractions sur la droite graduée"}
Sur la droite nombre, le segment de $0$ à $1$ représente un tout. Pour marquer $\dfrac{3}{4}$, nous divisons ce segment en parties égales de $4$ et comptons des parties $3$ à partir de $0$. Pour marquer $\dfrac{7}{4}$, nous continuons à compter des parties de la taille $\dfrac{1}{4}$ au-delà de $1$ jusqu’à ce que nous atteignions $7$.

::grafico{assi=0 uguale=1 linee="-0.2,0 2.32,0;2.24,0.05 2.32,0 2.24,-0.05;0,-0.08 0,0.08;0.25,-0.045 0.25,0.045;0.5,-0.045 0.5,0.045;0.75,-0.045 0.75,0.045;1,-0.08 1,0.08;1.25,-0.045 1.25,0.045;1.5,-0.045 1.5,0.045;1.75,-0.045 1.75,0.045;2,-0.08 2,0.08" punti="0.75,0,pieno,A;1.75,0,pieno,B;2,0,pieno,C" etichette="-0.025,-0.24,0;0.975,-0.24,1;1.975,-0.24,2" xmin=-0.3 xmax=2.4 ymin=-0.35 ymax=0.3 titolo="Sur la droite graduée marquée en quatrièmes, $A = \dfrac{3}{4}$ se situe entre $0$ et $1$, $B = \dfrac{7}{4}$ se situe entre $1$ et $2$, et $C = \dfrac{8}{4} = 2$ est également marqué"}

Les fractions propres se situent donc entre $0$ et $1$, fractions impropres à droite de $1$, et fractions égales à des entiers aux marques de tic entiers.
:::

## Fractions équivalentes et simplification

:::definizione{#frazioni-equivalenti titolo="Fractions équivalentes"}
Deux fractions sont **équivalent** si elles représentent la même quantité, c’est-à-dire si elles ont la même valeur. Un signe égal est écrit entre des fractions équivalentes. Par exemple, la moitié d’une pizza est la même quantité que deux tranches d’une pizza coupées en quatre tranches égales, donc $\dfrac{1}{2} = \dfrac{2}{4}$.

Des fractions équivalentes nous permettent de changer le dénominateur d’une fraction sans changer sa valeur. C’est la base pour comparer, ajouter et soustraire des fractions.
:::

::::teorema{#proprieta-invariantiva titolo="Invariance de la valeur d’une fraction"}
Le fait de multiplier le numérateur et le dénominateur d’une fraction par le même nombre non nul donne une fraction équivalente. Il en va de même si nous divisons le numérateur et le dénominateur par le même diviseur commun. Pour $b \neq 0$ et $n \neq 0$ nous avons
$$
\frac{a}{b} = \frac{a \cdot n}{b \cdot n} .
$$
Par exemple,
$$
\frac{2}{3} = \frac{2 \cdot 2}{3 \cdot 2} = \frac{4}{6} ,
\qquad
\frac{10}{15} = \frac{10 : 5}{15 : 5} = \frac{2}{3} .
$$
En multipliant par $2$, par $3$, par $4$, et ainsi de suite, nous pouvons obtenir autant de fractions équivalentes que nous le voulons, comme dans $\dfrac{2}{3} = \dfrac{4}{6} = \dfrac{6}{9} = \dfrac{8}{12}$.

:::dimostrazione
Nous divisons un rectangle en parties égales de $3$ et en ombrons $2$, de sorte que la région ombragée est $\dfrac{2}{3}$ du rectangle. Ensuite, on coupe chaque partie en deux. Il y a maintenant des parties $3 \cdot 2 = 6$, dont $2 \cdot 2 = 4$ sont ombragées, mais la région ombragée reste la même. Par conséquent, $\dfrac{2}{3} = \dfrac{4}{6}$.

::grafico{assi=0 uguale=1 poligoni="0,1.6 4,1.6 4,2.6 0,2.6;0,0 4,0 4,1 0,1" linee="0,1.6 6,1.6 6,2.6 0,2.6 0,1.6;2,1.6 2,2.6;4,1.6 4,2.6;0,0 6,0 6,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;4,0 4,1;5,0 5,1" etichette="6.3,2.0,2 parts sur 3;6.3,0.4,4 parts sur 6" xmin=-0.3 xmax=9.2 ymin=-0.3 ymax=2.9 titolo="Couper chaque tiers en deux change $\dfrac{2}{3}$ du rectangle en $\dfrac{4}{6}$, et la région ombragée reste la même"}

Si chaque pièce est découpée en pièces égales $n$, le nombre de pièces et le nombre de pièces ombragées sont multipliés par $n$, alors que la région ombragée reste la même. La division du numérateur et du dénominateur par le même nombre inverse ce raisonnement en combinant les parties en groupes égaux.
:::
::::

:::definizione{#minimi-termini titolo="Simplification et fractions irréductibles"}
Pour **simplifier** une fraction signifie diviser le numérateur et le dénominateur par un diviseur commun supérieur à $1$. Par la propriété d’invariance, la fraction résultante est équivalente à la fraction originale et utilise des nombres plus petits. Une fraction est **en termes les plus bas** si le seul diviseur commun à son numérateur et à son dénominateur est $1$, autrement dit s’ils sont premiers entre eux.

Par exemple,
$$
\frac{18}{24} = \frac{18 : 2}{24 : 2} = \frac{9}{12} = \frac{9 : 3}{12 : 3} = \frac{3}{4} .
$$
Le seul diviseur commun de $3$ et $4$ est $1$, donc $\dfrac{3}{4}$ est en termes les plus bas. La fraction en termes les plus bas est la façon la plus simple d’écrire cette valeur, et les calculs avec elle sont plus courts.
:::

:::richiamo{titolo="Le plus grand diviseur commun"}
Le plus grand diviseur commun $\operatorname{PGCD}(a, b)$ est le plus grand nombre qui divise à la fois $a$ et $b$. Pour le déterminer, on décompose $a$ et $b$ en facteurs premiers et on multiplie les facteurs premiers communs, chacun affecté de son plus petit exposant.
:::

:::teorema{#semplificazione titolo="Rendre une fraction irréductible à l’aide du PGCD"}
La division du numérateur et du dénominateur par leur plus grand diviseur commun réduit la fraction à la valeur la plus basse en une seule étape. Après la division, il ne reste aucun facteur premier commun car le PGCD contient tous les facteurs communs.

Par exemple, $84 = 2^2 \cdot 3 \cdot 7$ et $126 = 2 \cdot 3^2 \cdot 7$, donc $\operatorname{PGCD}(84, 126) = 2 \cdot 3 \cdot 7 = 42$ et
$$
\frac{84}{126} = \frac{84 : 42}{126 : 42} = \frac{2}{3} .
$$
Cette méthode est utile lorsque les nombres sont grands et que leurs diviseurs communs ne sont pas immédiatement apparents. Avec de petits nombres, nous pouvons obtenir le même résultat en divisant plusieurs fois en succession, comme avec $\dfrac{18}{24}$.
:::

:::attenzione
Seuls les facteurs, les nombres multipliés, peuvent être annulés. Un nombre qui se produit en tant qu’additif au-dessus et au-dessous de la barre de fraction ne peut pas être supprimé. Par exemple, $\dfrac{2 + 3}{2 + 5} = \dfrac{5}{7}$, alors que la suppression des deux termes $2$ donnerait $\dfrac{3}{5}$, une valeur différente.
:::

## Comparaison des fractions

:::teorema{#confronto-stesso-denominatore titolo="Comparaison des fractions avec le même dénominateur ou le même numérateur"}
Parmi les deux fractions avec le même dénominateur, celle avec le numérateur le plus grand est plus grande. Les pièces sont de la même taille, donc la fraction qui prend plus d’entre elles est plus grande. Par exemple, $\dfrac{5}{8} > \dfrac{3}{8}$.

De deux fractions avec le même numérateur, celle avec le plus petit dénominateur est plus grande. Dans ce cas, l’ensemble est divisé en moins de parties, donc chaque partie est plus grande. Par exemple, $\dfrac{2}{3} > \dfrac{2}{5}$ parce qu’un tiers d’une pizza est plus grand qu’un cinquième.
:::

:::richiamo{titolo="Plus petit commun multiple"}
Le nombre plus petit commun multiple de $\operatorname{PPCM}(a, b)$ est le plus petit nombre non nul qui est un multiple de $a$ et de $b$. Pour le déterminer, on multiplie tous les facteurs premiers de $a$ ou de $b$, communs ou non, chacun élevé au plus grand des deux exposants.
:::

:::definizione{#minimo-comune-denominatore titolo="Plus petit dénominateur commun"}
Pour comparer, ajouter ou soustraire des fractions avec différents dénominateurs, nous les réécrivons en fractions équivalentes qui ont toutes le même dénominateur. Le plus petit dénominateur que nous pouvons utiliser est le plus petit commun multiple des dénominateurs et est appelé le **plus petit dénominateur commun**.

Nous utilisons la propriété d’invariance pour réécrire chaque fraction. Nous divisons le dénominateur commun par le dénominateur de la fraction et puis multiplions son numérateur et son dénominateur par le quotient. Pour $\dfrac{5}{6}$ et $\dfrac{3}{4}$, nous avons $\operatorname{PPCM}(6, 4) = 12$. Comme $12 : 6 = 2$ et $12 : 4 = 3$, nous obtenons
$$
\frac{5}{6} = \frac{5 \cdot 2}{6 \cdot 2} = \frac{10}{12} ,
\qquad
\frac{3}{4} = \frac{3 \cdot 3}{4 \cdot 3} = \frac{9}{12} .
$$
:::

:::teorema{#confronto-frazioni titolo="Comparaison des fractions avec différents dénominateurs"}
Pour comparer deux fractions avec des dénominateurs différents, nous les réécrivons avec leur plus petit dénominateur commun et nous comparons les numérateurs. Les fractions $\dfrac{5}{6}$ et $\dfrac{3}{4}$ deviennent $\dfrac{10}{12}$ et $\dfrac{9}{12}$, et $10 > 9$, donc $\dfrac{5}{6} > \dfrac{3}{4}$. La plus grande fraction se trouve plus loin à droite sur la droite graduée.

::grafico{assi=0 uguale=1 poligoni="0,1.6 10,1.6 10,2.6 0,2.6;0,0 9,0 9,1 0,1" linee="0,1.6 12,1.6 12,2.6 0,2.6 0,1.6;2,1.6 2,2.6;4,1.6 4,2.6;6,1.6 6,2.6;8,1.6 8,2.6;10,1.6 10,2.6;0,0 12,0 12,1 0,1 0,0;3,0 3,1;6,0 6,1;9,0 9,1" etichette="12.6,2.1,5 sixièmes = 10 sur 12;12.6,0.5,3 quarts = 9 sur 12" xmin=-0.3 xmax=22 ymin=-0.3 ymax=2.9 titolo="Avec le même ensemble divisé en pièces $12$, $\dfrac{5}{6}$ prend des pièces $10$ et $\dfrac{3}{4}$ prend $9$"}

Avec des dénominateurs positifs, nous pouvons aussi comparer le **produits transversaux** : $\dfrac{a}{b} > \dfrac{c}{d}$ lorsque $a \cdot d > b \cdot c$. La règle suit en comparant les fractions avec le dénominateur commun $b \cdot d$, parce que $\dfrac{a}{b} = \dfrac{a \cdot d}{b \cdot d}$ et $\dfrac{c}{d} = \dfrac{b \cdot c}{b \cdot d}$. Par exemple, $\dfrac{4}{7} > \dfrac{5}{9}$ parce que $4 \cdot 9 = 36$ est plus grand que $7 \cdot 5 = 35$.
:::

## Addition et soustraction

:::teorema{#addizione-sottrazione titolo="Addition et soustraction de fractions"}
Pour ajouter ou soustraire deux fractions avec le même dénominateur, nous effectuons l’opération sur les numérateurs et conservons le dénominateur :
$$
\frac{a}{b} + \frac{c}{b} = \frac{a + c}{b} ,
\qquad
\frac{a}{b} - \frac{c}{b} = \frac{a - c}{b} .
$$
Par exemple, $\dfrac{2}{7} + \dfrac{3}{7} = \dfrac{5}{7}$ parce que deux parties de la taille un septième plus trois parties de la taille un septième donnent cinq parties de la taille un septième.

Si les dénominateurs sont différents, nous réécrivons d’abord les fractions avec leur plus petit dénominateur commun. Les pièces sont alors de la même taille et peuvent être comptées ensemble. Par exemple,
$$
\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6} ,
\qquad
\frac{3}{4} - \frac{1}{6} = \frac{9}{12} - \frac{2}{12} = \frac{7}{12} .
$$

::grafico{assi=0 uguale=1 poligoni="0,2.4 3,2.4 3,3.2 0,3.2;0,1.2 2,1.2 2,2 0,2;0,0 5,0 5,0.8 0,0.8" linee="0,2.4 6,2.4 6,3.2 0,3.2 0,2.4;3,2.4 3,3.2;0,1.2 6,1.2 6,2 0,2 0,1.2;2,1.2 2,2;4,1.2 4,2;0,0 6,0 6,0.8 0,0.8 0,0;1,0 1,0.8;2,0 2,0.8;3,0 3,0.8;4,0 4,0.8;5,0 5,0.8" etichette="6.3,2.65,une moitié;6.3,1.45,un tiers;6.3,0.25,Cinq sixièmes" xmin=-0.3 xmax=9.3 ymin=-0.3 ymax=3.5 titolo="La moitié du rectangle est de $3$ sixièmes et un tiers de $2$ sixièmes, donc $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$"}

Un entier peut être écrit en fraction avec le dénominateur $1$. Par exemple, $2 = \dfrac{2}{1} = \dfrac{10}{5}$, et donc $2 - \dfrac{3}{5} = \dfrac{10}{5} - \dfrac{3}{5} = \dfrac{7}{5}$. Nous réduisons ensuite le résultat à des termes les plus bas si possible.
:::

:::attenzione
L’ajout de deux fractions ne signifie pas l’ajout de leurs numérateurs et de leurs dénominateurs séparément. Par exemple, $\dfrac{1}{3} + \dfrac{1}{3} = \dfrac{2}{3}$, alors que l’ajout des numérateurs et des dénominateurs séparément donnerait $\dfrac{2}{6} = \dfrac{1}{3}$, ce qui équivaut à un seul des deux additifs.
:::

:::richiamo{titolo="Règle des signes pour la division"}
Le quotient de deux entiers non nuls est positif s’ils ont le même signe et négatif s’ils ont des signes différents.
:::

:::teorema{#segno-frazione titolo="Le signe d’une fraction"}
Une fraction est le quotient de son numérateur et de son dénominateur, de sorte que son signe suit la règle des signes. Si le numérateur et le dénominateur ont des signes différents, la fraction est négative. S’ils ont le même signe, c’est positif. Le signe est écrit devant la fraction :
$$
\frac{-3}{4} = \frac{3}{-4} = -\frac{3}{4} ,
\qquad
\frac{-3}{-4} = \frac{3}{4} .
$$
Nous ajoutons et soustrayez les fractions signées comme nous faisons des entiers, après les avoir réécrits avec leur plus petit dénominateur commun. Par exemple,
$$
-\frac{3}{4} + \frac{5}{6} = -\frac{9}{12} + \frac{10}{12} = \frac{1}{12} .
$$
:::

## Multiplication, division et puissances

::::teorema{#moltiplicazione-frazioni titolo="Multiplication de fractions"}
Pour $b \neq 0$ et $d \neq 0$, le produit de deux fractions est la fraction dont le numérateur est le produit des numérateurs et dont le dénominateur est le produit des dénominateurs :
$$
\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d} .
$$
Multiplier par une fraction signifie prendre cette fraction d’une quantité, donc $\dfrac{2}{3} \cdot \dfrac{3}{4}$ est $\dfrac{2}{3}$ de $\dfrac{3}{4}$. Avant de multiplier, nous pouvons annuler un facteur commun du numérateur d’une fraction et du dénominateur de l’autre parce que le produit est une fraction unique avec tous ces facteurs au-dessus et au-dessous de la barre. Cette opération s’appelle **contre-annulation**. Par exemple, $6$ et $9$ sont divisibles par $3$, et $10$ et $25$ sont divisibles par $5$, donc
$$
\frac{6}{25} \cdot \frac{10}{9} = \frac{2 \cdot 2}{5 \cdot 3} = \frac{4}{15} .
$$
Pour multiplier un entier par une fraction, nous écrivons l’entier avec le dénominateur $1$. Par exemple, $3 \cdot \dfrac{2}{7} = \dfrac{3}{1} \cdot \dfrac{2}{7} = \dfrac{6}{7}$.

:::dimostrazione
Nous divisons un rectangle en colonnes égales $4$ et prenons $3$ d’entre elles, c’est-à-dire $\dfrac{3}{4}$ du rectangle. Ensuite, nous divisons le rectangle en lignes égales de $3$ et ombrons les lignes de $2$ dans les colonnes sélectionnées. La région ombragée est donc $\dfrac{2}{3}$ de $\dfrac{3}{4}$ du rectangle.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,2 0,2" linee="0,0 4,0 4,3 0,3 0,0;1,0 1,3;2,0 2,3;3,0 3,3;0,1 4,1;0,2 4,2" xmin=-0.3 xmax=4.3 ymin=-0.3 ymax=3.3 titolo="La prise de $\dfrac{2}{3}$ de $\dfrac{3}{4}$ du rectangle donne $2 \cdot 3 = 6$ petits carrés de $3 \cdot 4 = 12$, ou $\dfrac{6}{12} = \dfrac{1}{2}$ du rectangle"}

Le rectangle est constitué de carrés $3 \cdot 4 = 12$ égaux, le produit des dénominateurs. La région ombragée contient des carrés $2 \cdot 3 = 6$, le produit des numérateurs. Par conséquent, $\dfrac{2}{3} \cdot \dfrac{3}{4} = \dfrac{6}{12} = \dfrac{1}{2}$.
:::
::::

:::definizione{#reciproco titolo="Inverse d’une fraction"}
La **réciproque** d’une fraction $\dfrac{a}{b}$, avec $a \neq 0$ et $b \neq 0$, est la fraction $\dfrac{b}{a}$, obtenue en modifiant le numérateur et le dénominateur. Le produit d’une fraction et sa réciproque est égal à $1$ parce que $\dfrac{a}{b} \cdot \dfrac{b}{a} = \dfrac{a \cdot b}{b \cdot a}$ a le même numérateur et le même dénominateur.

Par exemple, la réciproque de $\dfrac{2}{5}$ est $\dfrac{5}{2}$, et la réciproque de $3 = \dfrac{3}{1}$ est $\dfrac{1}{3}$. La réciprocité d’un nombre négatif est négative. Par exemple, la réciproque de $-\dfrac{4}{7}$ est $-\dfrac{7}{4}$. Le nombre $0$ n’a pas de réciprocité car $\dfrac{1}{0}$ n’est pas défini. La réciproque est utilisée dans les fractions de division.
:::

::::teorema{#divisione-frazioni titolo="Division de fractions"}
Le quotient de deux fractions est trouvé en multipliant la première fraction par la réciproque de la seconde. Pour $b \neq 0$, $c \neq 0$ et $d \neq 0$, nous avons
$$
\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} .
$$
Par exemple,
$$
\frac{3}{4} : \frac{3}{8} = \frac{3}{4} \cdot \frac{8}{3} = 2 ,
\qquad
5 : \frac{1}{3} = 5 \cdot \frac{3}{1} = 15 .
$$
Le premier résultat nous dit que les trois quarts d’une pizza contient des portions de $2$ de trois huitièmes chacune. La deuxième nous dit que les pizzas $5$ contiennent $15$ tiers d’une pizza.

:::dimostrazione
Le quotient est le nombre qui, lorsqu’il est multiplié par le diviseur, donne le dividende. Par exemple, $12 : 4 = 3$ parce que $3 \cdot 4 = 12$. Le nombre $\dfrac{a}{b} \cdot \dfrac{d}{c}$ a cette propriété parce que le multiplier par le diviseur $\dfrac{c}{d}$ donne
$$
\left( \frac{a}{b} \cdot \frac{d}{c} \right) \cdot \frac{c}{d} = \frac{a}{b} \cdot \left( \frac{d}{c} \cdot \frac{c}{d} \right) = \frac{a}{b} \cdot 1 = \frac{a}{b} .
$$
La première étape utilise la propriété associative de la multiplication. La seconde utilise le fait que le produit d’une fraction et son réciproque est égal à $1$. Avec les nombres dans l’exemple, nous avons $2 \cdot \dfrac{3}{8} = \dfrac{6}{8} = \dfrac{3}{4}$, donc $\dfrac{3}{4} : \dfrac{3}{8} = 2$.
:::
::::

:::definizione{#potenza-di-una-frazione titolo="Puissance d’une fraction"}
Pour $b \neq 0$ et un nombre naturel $n \geq 1$, la puissance $\left( \dfrac{a}{b} \right)^n$ est le produit de facteurs $n$ égaux à $\dfrac{a}{b}$, tout comme pour les nombres naturels. D’après la règle de multiplication, on multiplie $n$ numérateurs égaux à $a$ et $n$ dénominateurs égaux à $b$, donc
$$
\left( \frac{a}{b} \right)^n = \frac{a^n}{b^n} .
$$
Par exemple, $\left( \dfrac{2}{3} \right)^2 = \dfrac{2}{3} \cdot \dfrac{2}{3} = \dfrac{4}{9}$. Pour une fraction négative, on applique la règle des puissances des entiers. Ainsi $\left( -\dfrac{1}{2} \right)^3 = -\dfrac{1}{8}$ car l’exposant est impair, et $\left( -\dfrac{1}{2} \right)^2 = \dfrac{1}{4}$ car il est pair. Les autres propriétés des puissances sont données dans le chapitre sur les puissances et les racines.
:::

:::attenzione
Lorsqu’un exposant s’applique à la fraction entière, nous enfermeons la fraction entre parenthèses. Sans parenthèses, l’exposant ne s’applique qu’au nombre sur lequel il est écrit. Par exemple, $\left( \dfrac{2}{3} \right)^2 = \dfrac{4}{9}$, alors que $\dfrac{2^2}{3} = \dfrac{4}{3}$.
:::

## Une fraction d’une quantité

:::definizione{#frazione-di-un-numero titolo="Une fraction d’une quantité"}
Trouver $\dfrac{a}{b}$ d’une quantité $N$ signifie diviser $N$ en $b$ parties égales et en prendre $a$. Le résultat est le produit $\dfrac{a}{b} \cdot N$, que nous calculons en deux étapes. La division $\dfrac{N}{b}$ donne la valeur d’une partie, et le multiplier par $a$ donne la quantité désirée.

Par exemple, nous pouvons trouver $\dfrac{2}{5}$ de $350$ euros comme suit. Une partie vaut $\dfrac{350}{5} = 70$ euros, et deux parties valent $70 \cdot 2 = 140$ euros. Une fraction propre d’une quantité est plus petite que cette quantité, et une fraction impropre est plus grande.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,1 0,1" linee="0,0 5,0 5,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;4,0 4,1" etichette="0.1,-0.55,2 parts = 140 euros;0.1,-1.15,5 parts = 350 euros" xmin=-0.3 xmax=11 ymin=-1.5 ymax=1.4 titolo="Les pièces $5$ valent $350$ euros en tout, et chaque partie vaut $70$ euros, de sorte que les pièces ombrées $2$ valent $140$ euros"}
:::

:::esempio{titolo="Une réduction exprimée en fraction"}
Une paire de chaussures coûte $80$ euros et est remise par $\dfrac{1}{5}$ de son prix. La réduction est de $\dfrac{80}{5} = 16$ euros, donc le montant payé est de $80 - 16 = 64$ euros.

Le même résultat suit en observant que la partie du prix qui est payée est la fraction restante, $1 - \dfrac{1}{5} = \dfrac{4}{5}$. Un cinquième de $80$ euros vaut $16$ euros, donc $\dfrac{4}{5}$ vaut $16 \cdot 4 = 64$ euros.
:::

:::teorema{#problema-inverso titolo="Retrouver le tout à partir d’une partie"}
Si nous connaissons la partie et voulons trouver l’ensemble, nous renversons les opérations. La division de la pièce par le numérateur donne la valeur d’une partie de la taille $\dfrac{1}{b}$. Nous multiplions alors cette valeur par le dénominateur. Ce calcul équivaut à diviser la partie par la fraction.

Par exemple, $\dfrac{2}{7}$ d’une route mesure $18$ km. Un septième de l’itinéraire mesure $\dfrac{18}{2} = 9$ km, de sorte que l’ensemble de l’itinéraire mesure $9 \cdot 7 = 63$ km. La fraction qui divise donne le même nombre parce que $18 : \dfrac{2}{7} = 18 \cdot \dfrac{7}{2} = 63$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,1 0,1" linee="0,0 7,0 7,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;4,0 4,1;5,0 5,1;6,0 6,1" etichette="0.2,-0.55,2 parts = 18 km;0.2,-1.15,7 parts = 63 km" xmin=-0.3 xmax=14 ymin=-1.5 ymax=1.4 titolo="Les parties ombragées $2$ mesurent $18$ km, chaque partie mesure $9$ km et l’itinéraire des parties $7$ mesure $63$ km"}
:::

:::esempio{titolo="Une fraction de ce qui reste"}
Dans un sac contenant $30$ kg de pommes de terre, $\dfrac{1}{3}$ est utilisé, puis $\dfrac{1}{4}$ de ce qui reste est utilisé. Après la première partie, $\dfrac{2}{3}$ du sac reste, c’est-à-dire $\dfrac{30}{3} \cdot 2 = 20$ kg. La deuxième partie est $\dfrac{1}{4}$ de $20$ kg, ou $5$ kg, donc $20 - 5 = 15$ kg reste à la fin.

Le calcul est le même en utilisant des fractions. Après la deuxième partie est retirée, $\dfrac{3}{4}$ de $\dfrac{2}{3}$ du sac reste, et $\dfrac{3}{4} \cdot \dfrac{2}{3} = \dfrac{6}{12} = \dfrac{1}{2}$. La moitié de $30$ kg est de $15$ kg.
:::

:::attenzione
Dans l’exemple de la pomme de terre, la deuxième fraction se réfère à ce qui reste plutôt qu’à l’ensemble du sac, de sorte que les deux fractions ne peuvent pas être ajoutées. L’ajout de ces sacs donnerait $\dfrac{1}{3} + \dfrac{1}{4} = \dfrac{7}{12}$ du sac, ou $17.5$ kg utilisé et $12.5$ kg restant, alors que le montant réel restant est $15$ kg.
:::

## Nombres rationnels et expressions numériques

:::definizione{#numeri-razionali titolo="Nombres rationnels"}
Un **nombre rationnel** est un nombre qui peut être écrit en fraction $\dfrac{a}{b}$, où $a$ et $b$ sont des entiers et $b \neq 0$. L’ensemble de nombres rationnels est indiqué par $\mathbb{Q}$. Les fractions équivalentes représentent le même nombre rationnel, de sorte que $\dfrac{1}{2}$, $\dfrac{2}{4}$ et $\dfrac{-3}{-6}$ sont trois façons d’écrire le même nombre.

Chaque entier est rationnel, puisque, par exemple, $5 = \dfrac{5}{1}$ et $-2 = \dfrac{-2}{1}$. Par conséquent, le ensemble $\mathbb{Q}$ contient le ensemble $\mathbb{Z}$ d’entiers, qui contient à son tour le ensemble $\mathbb{N}$ de nombres naturels. Dans $\mathbb{Q}$, la division par un nombre non nul donne toujours un nombre rationnel, alors que dans $\mathbb{Z}$, la division $3 : 4$ ne donne pas un entier.

Chaque nombre rationnel correspond à un point sur la droite graduée. Les chiffres négatifs se trouvent à gauche de $0$, et de deux chiffres plus le plus grand est plus loin à droite.

::grafico{assi=0 uguale=1 linee="-2.4,0 2.5,0;2.42,0.06 2.5,0 2.42,-0.06;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1" punti="-1.5,0,pieno,A;-0.6667,0,pieno,B;1.25,0,pieno,C" etichette="-2.08,-0.36,−2;-1.08,-0.36,−1;-0.03,-0.36,0;0.97,-0.36,1;1.97,-0.36,2" xmin=-2.6 xmax=2.6 ymin=-0.55 ymax=0.45 titolo="Les nombres rationnels $A = -\dfrac{3}{2}$, $B = -\dfrac{2}{3}$ et $C = \dfrac{5}{4}$ sur la droite graduée, donc $-\dfrac{3}{2} < -\dfrac{2}{3} < \dfrac{5}{4}$"}

:::

:::teorema{#espressioni-con-frazioni titolo="Expressions avec fractions"}
Les expressions avec des fractions suivent le même ordre d’opérations que les expressions avec des entiers. Nous évaluons d’abord les expressions entre parenthèses, puis entre parenthèses, et enfin entre les appareils. Dans une expression sans regroupement de symboles, nous évaluons d’abord les puissances, puis nous multiplions et nous diviseons dans l’ordre dans lequel les opérations apparaissent, et enfin nous ajoutons et soustrayez. Nous réduisons chaque résultat intermédiaire à des termes plus bas pour maintenir le nombre de résultats faibles.

Par exemple,
$$
\begin{aligned}
\left( \frac{1}{2} + \frac{1}{4} \right) \cdot \frac{8}{9} - \frac{1}{3}
&= \frac{3}{4} \cdot \frac{8}{9} - \frac{1}{3} \\[6pt]
&= \frac{2}{3} - \frac{1}{3} \\[6pt]
&= \frac{1}{3} .
\end{aligned}
$$
La somme entre parenthèses est $\dfrac{2}{4} + \dfrac{1}{4} = \dfrac{3}{4}$. Dans le produit $\dfrac{3}{4} \cdot \dfrac{8}{9}$, nous pouvons cross-annuler $3$ avec $9$ et $4$ avec $8$, donnant $\dfrac{1 \cdot 2}{1 \cdot 3} = \dfrac{2}{3}$.
:::

:::esempio{titolo="Une expression avec des puissances et des crochets"}
$$
\begin{aligned}
\left[ \left( \frac{2}{3} \right)^2 \cdot \frac{3}{2} - \frac{1}{6} \right] : \frac{5}{4}
&= \left[ \frac{4}{9} \cdot \frac{3}{2} - \frac{1}{6} \right] : \frac{5}{4} \\[6pt]
&= \left[ \frac{2}{3} - \frac{1}{6} \right] : \frac{5}{4} \\[6pt]
&= \frac{1}{2} : \frac{5}{4} \\[6pt]
&= \frac{1}{2} \cdot \frac{4}{5} = \frac{2}{5} .
\end{aligned}
$$
Dans les crochets, nous évaluons d’abord la puissance, $\left( \dfrac{2}{3} \right)^2 = \dfrac{4}{9}$, puis le produit $\dfrac{4}{9} \cdot \dfrac{3}{2} = \dfrac{12}{18} = \dfrac{2}{3}$, et enfin la différence $\dfrac{4}{6} - \dfrac{1}{6} = \dfrac{3}{6} = \dfrac{1}{2}$. La division par $\dfrac{5}{4}$ devient multipliée par son $\dfrac{4}{5}$ réciproque.
:::

:::attenzione
Nous effectuons des divisions consécutives de gauche à droite. Changer l’ordre change le résultat. Par exemple,
$$
\frac{1}{2} : \frac{1}{4} : 2 = 2 : 2 = 1 ,
$$
alors que la deuxième division donnerait $\dfrac{1}{2} : \dfrac{1}{8} = 4$.
:::
