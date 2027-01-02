---
titolo: "Entiers relatifs et règle des signes"
sommario: "Découvrir les usages des entiers relatifs, les placer sur une droite graduée et les comparer. Appliquer la règle des signes pour effectuer les quatre opérations, calculer des puissances et évaluer des expressions."
---

## Nombres relatifs

:::definizione{#numeri-relativi titolo="Entier relatif"}
Dans l’ensemble des entiers naturels $0, 1, 2, 3, \ldots$, la soustraction $3 - 5$ est impossible car on ne peut pas retirer d’un groupe de $3$ objets un total de $5$ objets. Pourtant, de nombreuses grandeurs, comme la température, peuvent prendre des valeurs inférieures à zéro. On utilise les nombres relatifs pour les décrire.

Un **entier relatif** non nul est un entier naturel non nul précédé du signe $+$ ou du signe $-$. Zéro est aussi un entier relatif. Les nombres de signe $+$ sont dits strictement positifs, ceux de signe $-$ strictement négatifs. Zéro n’a pas de signe. Un entier relatif indique à la fois la distance à un niveau de référence et le côté où l’on se situe.

L’ensemble des entiers relatifs se note $\mathbb{Z}$
$$
\mathbb{Z} = \{ \ldots, -3, -2, -1, 0, +1, +2, +3, \ldots \} .
$$
Le nombre $+5$ est lu comme « plus cinq » et le nombre $-5$ comme « moins cinq ». Le signe $+$ sur un nombre positif est habituellement omis, de sorte que $+5$ et $5$ indiquent le même nombre. Pour cette raison, les nombres naturels $\mathbb{N}$ sont un sous-ensemble des entiers $\mathbb{Z}$.
:::

:::esempio{titolo="Températures, bilans, élévations et planchers"}
- Une température de $4$ degrés au-dessous de zéro est écrite comme $-4$ °C, et une température de $12$ degrés au-dessus de zéro est écrite comme $+12$ °C.
- Le **solde** d’un compte de contrôle est le montant de l’argent dans le compte. Avec $200$ euros dans le compte, le solde est de $+200$ euros. Si $250$ euros sont payés sur le compte, une dette de $50$ euros reste, et le solde devient $-50$ euros.
- Le **élévation** d’un point est sa hauteur par rapport au niveau de la mer. Le sommet d’une colline de $300$ m de haut a une hauteur de $+300$ m, et un plongeur nageant de $15$ m sous la surface de la mer est à une hauteur de $-15$ m.
- Dans un immeuble, le rez-de-chaussée est le rez-de-chaussée $0$. Les étages au-dessus sont $+1$, $+2$, $+3$, et les niveaux du sous-sol, comme le garage, sont $-1$, $-2$.

::grafico{assi=0 uguale=1 linee="-6.7,0 13.9,0;13.55,0.16 13.9,0 13.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.12 10,0.12;11,-0.12 11,0.12;12,-0.12 12,0.12;13,-0.12 13,0.12" punti="-4,0,pieno;12,0,pieno" etichette="-6.26,-0.6,−6;-4.26,-0.6,−4;-2.26,-0.6,−2;-0.1,-0.6,0;1.9,-0.6,+2;3.9,-0.6,+4;5.9,-0.6,+6;7.9,-0.6,+8;9.9,-0.6,+10;11.9,-0.6,+12;-5.0,0.65,−4 °C;10.9,0.65,+12 °C" xmin=-7 xmax=14.2 ymin=-1 ymax=1.4 titolo="Les températures $-4$ °C et $+12$ °C sur la droite graduée. La première est à gauche de zéro et la seconde à droite"}

Dans tous ces cas, zéro est le niveau de référence, et le signe indique quel côté de zéro nous sommes.
:::

## La droite graduée

:::definizione{#retta-orientata titolo="Droite graduée"}
Les entiers peuvent être représentés par des points sur une droite. Nous choisissons un point sur la droite qui correspond à $0$ et qui s’appelle **origine**. Nous choisissons ensuite une direction, indiquée par une flèche, et une longueur pour servir d’unité de mesure. Une droite avec ces trois fonctionnalités est appelée une **droite de nombre**.

À partir de l’origine, nous dessinons des graduations, chacune d’elles étant extraite de la marque précédente. Dans la direction de la flèche, à droite de zéro, sont les nombres positifs $+1, +2, +3, \ldots$. De l’autre côté, à gauche de zéro, sont les nombres négatifs $-1, -2, -3, \ldots$. Par exemple, le nombre $-4$ correspond au point $4$ à gauche de zéro.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="-4,0,pieno;-1,0,pieno;2,0,pieno" etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Sur la droite graduée, les nombres positifs se trouvent à droite de zéro et les nombres négatifs à gauche. Les points marqués correspondent aux points $-4$, $-1$ et $+2$"}

Chaque entier correspond à un point sur la droite graduée, de sorte que la droite nous donne un moyen de comparer, d’ajouter et de soustraire des entiers. Un thermomètre est une droite verticale de nombres avec les nombres positifs vers le haut.
:::

## Valeur absolue et contraires

:::definizione{#valore-assoluto titolo="Valeur absolue"}
La **valeur absolue** d’un entier est le nombre écrit sans son signe. Nous le décrivons en écrivant le nombre entre deux barres verticales :
$$
|-7| = 7 ,
\qquad
|+7| = 7 ,
\qquad
|0| = 0 .
$$
Sur la droite graduée, la valeur absolue d’un nombre est sa **distance de zéro**, mesurée en unités. Par exemple, $-7$ et $+7$ sont tous les deux des unités $7$ de zéro, donc ils ont la même valeur absolue. La valeur absolue est utilisée dans toutes les règles pour le calcul avec entiers, parce que pour chaque opération nous calculons avec les valeurs absolues et ensuite nous déterminons le signe du résultat.
:::

:::definizione{#concordi-discordi titolo="Nombres de même signe ou de signes contraires"}
Deux entiers non nuls ont **comme des signes** si leurs signes sont les mêmes et **Contrairement aux signes** si leurs signes sont différents. Par exemple, $-3$ et $-8$ ont des signes similaires parce que les deux sont négatifs. Les chiffres $+3$ et $-8$, par contre, ont des signes différents. Les règles d’addition et de multiplication distinguent ces deux cas.
:::

:::definizione{#numeri-opposti titolo="Nombres opposés"}
Deux entiers sont appelés **opposés** s’ils ont la même valeur absolue et des signes différents. Par exemple, le contraire de $+4$ est $-4$, et le contraire de $-9$ est $+9$. Le contraire de $0$ est $0$ lui-même. Sur la droite graduée, deux contraires sont la même distance de zéro, l’un à droite et l’autre à gauche.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="-4,0,pieno;4,0,pieno" segmenti="-4,0.45,0,0.45;0,0.45,4,0.45" etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-2.45,0.62,4 unités;1.55,0.62,4 unités" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Les nombres $-4$ et $+4$ sont opposés parce qu’ils sont tous les deux $4$ unités de zéro, sur les côtés opposés"}

Nous indiquons le contraire d’un nombre en encadrant le nombre entre parenthèses et en écrivant un signe $-$ devant. Par exemple, $-(+4)$ indique le contraire de $+4$ et égale $-4$, tandis que $-(-9)$ indique le contraire de $-9$ et égale $+9$. Les opposites sont utilisés en soustraction parce que soustraire un entier équivaut à ajouter son contraire.
:::

## Comparaison des entiers relatifs

:::teorema{#confronto titolo="Comparaison des entiers relatifs"}
Parmi deux entiers, le plus grand se trouve **plus à droite** sur la droite graduée. Trois règles s’ensuivent.

- Chaque nombre positif est supérieur à zéro et zéro est supérieur à chaque nombre négatif. Par exemple, $+2 > 0$ et $0 > -6$, donc $+2 > -6$ aussi.
- Parmi deux nombres positifs, le plus grand a la plus grande valeur absolue. Par exemple, $+8 > +3$.
- Parmi deux nombres négatifs, le plus grand a la valeur absolue *plus petite*. Par exemple, $-2 > -5$ parce que $|-2| = 2$ est inférieur à $|-5| = 5$.

Le symbole $>$ est lu comme « est plus grand que » et le symbole $<$ comme « est moins que ». Nous pouvons utiliser des comparaisons pour mettre des entiers en ordre, comme les basses températures quotidiennes pendant une semaine ou les soldes de plusieurs comptes.
:::

:::esempio{titolo="Deux matins d’hiver"}
Un matin, le thermomètre lit $-5$ °C, et le lendemain matin, il lit $-2$ °C. Le nombre $-2$ se trouve à droite de $-5$ sur la droite graduée, donc $-2 > -5$, et le deuxième matin est plus chaud que le premier.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="-5,0,pieno;-2,0,pieno" vettori="-5,0.5,-2.1,0.5" unicolore=1 etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-4.6,0.7,à droite" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Le nombre $-2$ se trouve à droite de $-5$, donc $-2 > -5$, même si $|-2| < |-5|$"}

Pour mettre les nombres $+3$, $-7$, $0$, $-1$, $+5$ dans **ordre croissant**, c’est-à-dire, du moins au plus grand, nous commençons par le nombre le plus à gauche de la droite :
$$
-7 < -1 < 0 < +3 < +5 .
$$
:::

:::attenzione
Parmi deux nombres négatifs, celui avec la plus grande valeur absolue est le nombre *plus petite*. Par exemple, $-10 < -1$ même si $10 > 1$. En effet, un solde de $-10$ euros correspond à une dette de $10$ euros, qui est plus grande que la dette de $1$ euros indiquée par un solde de $-1$ euros.
:::

## Addition

:::teorema{#addizione titolo="Addition des entiers relatifs"}
Il y a deux cas où l’on ajoute deux entiers non nuls.

- Si les nombres ont **comme des signes**, la somme a le même signe que les deux nombres, et sa valeur absolue est la somme de leurs valeurs absolues. Par exemple, $(+3) + (+4) = +7$ et $(-3) + (-4) = -7$.
- Si les nombres ont **Contrairement aux signes** et des valeurs absolues différentes, la somme a le signe du nombre avec la plus grande valeur absolue, et sa valeur absolue est la différence entre les valeurs absolues plus grandes et plus petites. Par exemple, $(+5) + (-8) = -3$ parce que $8 - 5 = 3$ et le nombre avec la plus grande valeur absolue est $-8$.

Si l’un des addendes est $0$, la somme est égale à l’autre addende, comme dans $(-6) + 0 = -6$. La somme de deux contraires est $0$, comme dans $(+9) + (-9) = 0$.

Sur la droite graduée, ajouter un nombre positif signifie se déplacer à droite, et ajouter un nombre négatif signifie se déplacer à gauche. La valeur absolue nous indique combien d’unités à déplacer. Pour calculer $(+5) + (-8)$, nous commençons à $+5$ et nous déplaçons les unités $8$ à gauche. Les premières unités $5$ nous emmènent à $0$, et les autres $3$ nous emmènent à $-3$.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="5,0,pieno;-3,0,pieno" vettori="5,0.45,-2.9,0.45" unicolore=1 etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-0.6,0.65,8 unités à gauche" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Pour calculer $(+5) + (-8)$, nous commençons à $+5$ et nous déplaçons les unités $8$ vers la gauche, atteignant $-3$"}
:::

:::osservazione{#parentesi-e-segni titolo="Entiers relatifs et parenthèses"}
Lorsqu’un entier suit un symbole d’opération, nous le retenons entre parenthèses pour garder les deux signes séparés. Nous écrivons donc $(+5) + (-8)$ et $3 \cdot (-2)$. Le premier nombre d’une expression peut aussi être écrit sans parenthèses, donc $(+5) + (-8)$ peut aussi être écrit comme $5 + (-8)$.
:::

:::esempio{titolo="Une chute de température"}
À $6$ le matin, la température est de $-3$ °C, et au cours des deux heures suivantes, elle tombe un autre degré $4$. Une chute de $4$ degrés correspond à l’ajout de $-4$, donc la nouvelle température est donnée par la somme
$$
(-3) + (-4) = -7 .
$$
Les deux nombres ont le même signe, donc nous ajoutons leurs valeurs absolues, $3 + 4 = 7$, et gardons le signe $-$. À $8$ la température est donc de $-7$ °C.

::grafico{assi=0 uguale=1 linee="-8.7,0 4.9,0;4.55,0.16 4.9,0 4.55,-0.16;-8,-0.12 -8,0.12;-7,-0.12 -7,0.12;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12" punti="-3,0,pieno;-7,0,pieno" vettori="-3,0.45,-6.9,0.45" unicolore=1 etichette="-8.26,-0.6,−8;-7.26,-0.6,−7;-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;-6.3,0.65,4 unités à gauche" xmin=-9 xmax=5.2 ymin=-1 ymax=1.2 titolo="Pour calculer $(-3) + (-4)$, nous commençons à $-3$ et nous déplaçons les unités $4$ vers la gauche, atteignant $-7$"}
:::

:::teorema{#proprieta-addizione titolo="Propriétés de l’addition"}
Les propriétés d’addition pour les nombres naturels tiennent également pour les entiers.

- **Commutativité** : modifier l’ordre des additifs laisse la somme inchangée. Par exemple, $(-7) + (+2) = -5$ et aussi $(+2) + (-7) = -5$.
- **Associativité** : Dans une somme de trois addendes ou plus, nous pouvons ajouter n’importe lequel deux addendes en premier, et la somme reste la même.

Par ces propriétés, en somme avec de nombreux addendes, nous pouvons ajouter tous les nombres positifs d’abord, puis tous les nombres négatifs :
$$
(+3) + (-5) + (+4) + (-6) = (+7) + (-11) = -4 .
$$
Les nombres positifs donnent $3 + 4 = 7$ et les nombres négatifs donnent $-(5 + 6) = -11$. Puisque $+7$ et $-11$ ont des signes opposés, la somme est $-4$.
:::

## Soustraction et sommes algébriques

::::teorema{#sottrazione titolo="Soustraction des entiers relatifs"}
Pour soustraire deux entiers, nous ajoutons le **opposé** du deuxième nombre au premier. Par exemple,
$$
(+3) - (-5) = (+3) + (+5) = +8 ,
\qquad
(-2) - (+6) = (-2) + (-6) = -8 .
$$
Avec cette règle, chaque soustraction devient un ajout. La différence de deux entiers est donc toujours un entier, même lorsque le premier est inférieur au second. Par exemple, $3 - 5 = 3 + (-5) = -2$.

:::dimostrazione
Un exemple explique la règle. Comme pour les nombres naturels, la différence $(+3) - (-5)$ est le nombre qui, lorsqu’il est ajouté à $-5$, donne $+3$. Par exemple, $9 - 4 = 5$ parce que $4 + 5 = 9$.

Sur la droite graduée, nous commençons à $-5$ et cherchons le déplacement qui nous mène à $+3$. Nous déplaçons les unités $5$ à droite pour atteindre $0$, et une autre unité $3$ pour atteindre $+3$. Le déplacement est donc des unités $8$ à droite, ce qui donne $(-5) + (+8) = +3$, donc la différence $(+3) - (-5)$ égale $+8$.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="-5,0,pieno;3,0,pieno" vettori="-5,0.45,2.9,0.45" unicolore=1 etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-2.8,0.65,8 unités à droite" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Le déplacement de $-5$ à $+3$ est $8$ unités à droite, avec $5$ unités pour atteindre $0$ et un autre $3$ pour atteindre $+3$"}

Nous obtenons le même nombre si nous commençons par $+3$ et ajoutons le contraire de $-5$, parce que $(+3) + (+5) = +8$.
:::
::::

:::esempio{titolo="Un plongeur monte"}
Un plongeur est à une hauteur de $-12$ m et monte à une hauteur de $-3$ m. Le déplacement est la différence entre les élévations finales et initiales :
$$
(-3) - (-12) = (-3) + (+12) = +9 .
$$
Le résultat est positif, donc le plongeur a augmenté de $9$ m.
:::

:::definizione{#somma-algebrica titolo="Somme algébrique"}
Comme la soustraction d’un nombre équivaut à ajouter son contraire, une séquence d’additions et de soustractions d’entiers peut être écrite comme une liste de nombres relatifs sans parenthèses. Ceci s’appelle une **somme algébrique**, et les nombres dans ce **termes**. Nous utilisons quatre égalités pour supprimer les parenthèses :
$$
+(+3) = +3 ,
\qquad
+(-3) = -3 ,
\qquad
-(+3) = -3 ,
\qquad
-(-3) = +3 .
$$
Avec un signe $+$ devant, le nombre garde son signe. Avec un signe $-$ devant, son signe change. Par exemple,
$$
7 - (-2) + (-5) - (+1) = 7 + 2 - 5 - 1 = 3 .
$$
Nous pouvons évaluer la somme algébrique de gauche à droite, ou ajouter les termes positifs ensemble et les termes négatifs ensemble. Dans cet exemple, les termes positifs donnent $7 + 2 = 9$, les termes négatifs donnent $-5 - 1 = -6$, et $9 - 6 = 3$.
:::

:::teorema{#meno-davanti-alla-parentesi titolo="Un signe moins avant une somme algébrique"}
Quand un signe $-$ précède une somme algébrique entre parenthèses, nous enlevons les parenthèses et changeons le signe de *chaque* terme dans l’expression. Quand un signe $+$ précède la somme, nous supprimons les parenthèses et chaque terme garde son signe. Par exemple,
$$
10 - (4 - 9) = 10 - 4 + 9 = 15 .
$$
On obtient le même résultat en évaluant d’abord l’expression $4 - 9 = -5$ et ensuite la différence $10 - (-5) = 10 + 5 = 15$. La règle nous permet de supprimer les parenthèses d’une somme algébrique sans évaluer d’abord l’expression intérieure.
:::

## Multiplication, division et règle des signes

:::richiamo{titolo="Distributivité"}
Le produit d’un nombre et d’une somme correspond à la somme des produits de ce nombre et de chaque addenda. Par exemple, $3 \cdot (2 + 5) = 3 \cdot 2 + 3 \cdot 5$.
:::

::::teorema{#regola-dei-segni titolo="Règle des signes"}
La valeur absolue du produit de deux entiers non nuls est le produit de leurs valeurs absolues. Le signe du produit est déterminé par la **règle des signes** :

- le produit de deux nombres avec **comme des signes** est positif ;
- le produit de deux nombres avec **Contrairement aux signes** est négatif.

Le tableau suivant résume la règle. La colonne de gauche indique le signe du premier facteur, et la ligne supérieure indique le signe du second facteur :
$$
\begin{array}{c|cc}
\cdot & + & - \\ \hline
+ & + & - \\
- & - & +
\end{array}
$$
Par exemple, $(+3) \cdot (+4) = +12$ et $(-3) \cdot (-4) = +12$, alors que $(+3) \cdot (-4) = -12$ et $(-3) \cdot (+4) = -12$. Si un facteur est $0$, le produit est $0$. Par exemple, $(-5) \cdot 0 = 0$.

:::dimostrazione
Nous pouvons expliquer la règle en examinant quelques produits dans les cas impliquant un nombre négatif.

La multiplication par un nombre positif est répétée, tout comme avec des nombres naturels. Par conséquent,
$$
(+3) \cdot (-2) = (-2) + (-2) + (-2) = -6 .
$$
Par la propriété commutative, $(-2) \cdot (+3) = -6$ aussi. Ainsi, le produit de deux nombres avec des signes opposés est négatif.

Pour le produit $(-3) \cdot (-2)$, nous exigeons que la propriété distributive continue à tenir pour les entiers. Puisque $(+2) + (-2) = 0$ et chaque nombre multiplié par $0$ donne $0$, nous avons
$$
(-3) \cdot [(+2) + (-2)] = (-3) \cdot 0 = 0 .
$$
Par la propriété distributive, ce même produit est égal à
$$
(-3) \cdot (+2) + (-3) \cdot (-2) = -6 + (-3) \cdot (-2) .
$$
Cette somme est donc égale à $0$. Par conséquent, $(-3) \cdot (-2)$ est le nombre qui, lorsqu’il est ajouté à $-6$, donne $0$. C’est donc le contraire de $-6$, et il est égal à $+6$. Le produit de deux nombres négatifs est donc positif.
:::
::::

:::osservazione{#moltiplicare-per-meno-uno titolo="Multiplication par moins un"}
Multiplier un nombre par $-1$ donne son contraire. Par exemple, $(-1) \cdot (+3) = -3$ et $(-1) \cdot (-3) = +3$. Sur la droite graduée, le nombre multiplié par $-1$ prend chaque nombre à sa réflexion à travers zéro.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="3,0,pieno;-3,0,pieno" segmenti="-3,0.45,3,0.45" etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-1.9,0.65,(−1) · (+3) = −3" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Multiplier $+3$ par $-1$ donne son contraire $-3$, qui est la réflexion de $+3$ sur zéro sur la droite graduée"}

Multiplier deux fois par $-1$ nous ramène au nombre de départ, ce qui est une autre façon de voir que $(-1) \cdot (-1) = +1$.
:::

:::teorema{#prodotto-di-piu-fattori titolo="Produits de plusieurs facteurs"}
Dans un produit de plusieurs facteurs non nuls, la valeur absolue est le produit de leurs valeurs absolues, et le signe dépend du nombre de facteurs négatifs :

- s’il existe un nombre **pair** de facteurs négatifs, le produit est positif ;
- s’il y a un nombre **impair** de facteurs négatifs, le produit est négatif.

Par exemple, $(-2) \cdot (+5) \cdot (-3) = +30$ parce que deux facteurs sont négatifs. La règle suit en appliquant la règle des signes deux facteurs à la fois. Dans le produit $(-1) \cdot (-2) \cdot (-3) \cdot (+4)$ nous obtenons $(-1) \cdot (-2) = +2$, puis $(+2) \cdot (-3) = -6$, et enfin $(-6) \cdot (+4) = -24$. Trois facteurs sont négatifs, donc le produit est négatif.
:::

:::teorema{#divisione titolo="Division des entiers relatifs"}
Le quotient de deux entiers, avec un diviseur non nul, est le nombre qui donne le dividende lorsqu’il est multiplié par le diviseur. Par exemple, $(-12) : (+3) = -4$ parce que $(-4) \cdot (+3) = -12$. Pour cette raison, le signe d’un quotient suit la même règle de signes qu’un produit :

- le quotient de deux nombres avec **comme des signes** est positif, comme dans $(-20) : (-5) = +4$ ;
- le quotient de deux nombres avec **Contrairement aux signes** est négatif, comme dans $(+18) : (-6) = -3$.

La valeur absolue du quotient est le quotient des valeurs absolues. Ce chapitre ne tient compte que des divisions qui donnent un résultat entier. Une division comme $(+7) : (-2)$ donne un nombre qui n’est pas un entier. Ces chiffres sont étudiés dans le chapitre sur les fractions.
:::

:::attenzione
La division par zéro n’est pas non plus définie pour les entiers. Par exemple, $(-6) : 0$ n’est pas défini car aucun nombre multiplié par $0$ ne donne $-6$. En revanche, $0 : (-6) = 0$ parce que $0 \cdot (-6) = 0$.
:::

## Puissances des entiers relatifs

:::teorema{#potenze-di-numeri-relativi titolo="Signe d’une puissance"}
Une puissance, telle que définie dans le chapitre sur les nombres naturels, est un produit de facteurs tous égaux à la base. Par exemple, $(-2)^3 = (-2) \cdot (-2) \cdot (-2)$. La valeur absolue d’une puissance est la puissance correspondante de la valeur absolue de la base. Pour le signe, la règle pour un produit de plusieurs facteurs donne trois cas :

- une puissance avec une base positive est positive ;
- une puissance de base négative et d’exposant **pair** est positive car elle comporte un nombre pair de facteurs négatifs,
- une puissance de base négative et d’exposant **impair** est négative car elle comporte un nombre impair de facteurs négatifs.

Par exemple,
$$
(-2)^1 = -2 ,
\qquad
(-2)^2 = +4 ,
\qquad
(-2)^3 = -8 ,
\qquad
(-2)^4 = +16 .
$$
D’après la même règle, $(-1)^{10} = +1$ car $10$ est pair, et $(-1)^{7} = -1$ car $7$ est impair. Le signe d’une puissance dépend donc uniquement du signe de la base et de la parité de l’exposant.

::grafico{assi=0 uguale=1 linee="-9.4,0 17.4,0;17.05,0.16 17.4,0 17.05,-0.16;-8,-0.2 -8,0.2;-6,-0.2 -6,0.2;-4,-0.2 -4,0.2;-2,-0.2 -2,0.2;0,-0.3 0,0.3;2,-0.2 2,0.2;4,-0.2 4,0.2;6,-0.2 6,0.2;8,-0.2 8,0.2;10,-0.2 10,0.2;12,-0.2 12,0.2;14,-0.2 14,0.2;16,-0.2 16,0.2" punti="-2,0,pieno;4,0,pieno;-8,0,pieno;16,0,pieno" etichette="-0.3,-0.9,0;-2.3,-0.9,−2;3.7,-0.9,+4;-8.3,-0.9,−8;15.55,-0.9,+16;-3.6,0.8,(−2)¹;2.4,0.8,(−2)²;-9.6,0.8,(−2)³;14.4,0.8,(−2)⁴" xmin=-10 xmax=18.2 ymin=-1.5 ymax=1.8 titolo="Les puissances de $-2$ avec les exposants $1$, $2$, $3$ et $4$ se trouvent alternativement à droite et à gauche de zéro"}
:::

:::attenzione{#meno-davanti-alla-potenza}
Les expressions $-2^2$ et $(-2)^2$ représentent des nombres différents. Dans $(-2)^2$, la base est $-2$, donc $(-2)^2 = (-2) \cdot (-2) = +4$. Dans $-2^2$, la base est $2$ et le signe $-$ devant indique le contraire de la puissance, donc $-2^2 = -(2 \cdot 2) = -4$. De même, $-3^2 = -9$, alors que $(-3)^2 = +9$.

Avec un exposant impair, en revanche, les deux nombres sont égaux car $-2^3 = -8$ et aussi $(-2)^3 = -8$.
:::

## Expressions avec des entiers relatifs

:::richiamo{titolo="Priorités opératoires"}
Dans une expression, nous évaluons d’abord les puissances, puis nous multiplions et nous divisons dans l’ordre dans lequel les opérations apparaissent de gauche à droite, et finalement nous ajoutons et nous soustrayez. Si des symboles de regroupement sont présents, nous évaluons les expressions entre parenthèses d’abord, puis celles entre parenthèses, et enfin celles en appareillage.
:::

:::definizione{#espressioni titolo="Expressions avec des entiers relatifs"}
Une **expression avec entiers** est une séquence d’entiers liés par des signes d’opération et des symboles de regroupement. Pour l’évaluer, nous utilisons le même ordre d’opérations que pour les nombres naturels, en appliquant la règle correspondante des signes à chaque étape. Par exemple,
$$
\begin{aligned}
(-3) \cdot (+4) - (-10) : (+2)
&= -12 - (-5) \\[6pt]
&= -12 + 5 \\[6pt]
&= -7 .
\end{aligned}
$$
Nous nous multiplions et nous nous divisons avant de soustraire. Le produit $(-3) \cdot (+4)$ a des facteurs avec des signes opposés et égale $-12$. Le quotient $(-10) : (+2)$ implique également des nombres avec des signes opposés et égale $-5$. Enfin, soustraire $-5$ devient ajouter $+5$.
:::

:::esempio{titolo="Une expression avec trois types de symboles de regroupement"}
$$
\begin{aligned}
& \{ [ (-2)^3 + 5 ] \cdot (-4) - (-3)^2 \} : (-3) \\[6pt]
={} & \{ [ -8 + 5 ] \cdot (-4) - 9 \} : (-3) \\[6pt]
={} & \{ (-3) \cdot (-4) - 9 \} : (-3) \\[6pt]
={} & \{ 12 - 9 \} : (-3) \\[6pt]
={} & (+3) : (-3) \\[6pt]
={} & -1
\end{aligned}
$$
D’abord, nous évaluons les puissances. L’exposant de la base $-2$ est impair, donc $(-2)^3 = -8$. La base $-3$ a un exposant pair, donc $(-3)^2 = +9$, et le signe $-$ avant $(-3)^2$ donne $-9$. Ensuite, $-8 + 5 = -3$ parce que les chiffres ont des signes opposés et $8 - 5 = 3$. Le produit $(-3) \cdot (-4)$ a des facteurs avec le même signe et égale $+12$, puis $12 - 9 = 3$. Enfin, le quotient $(+3) : (-3)$ implique des nombres avec des signes opposés, de sorte que l’expression est égale à $-1$.
:::
