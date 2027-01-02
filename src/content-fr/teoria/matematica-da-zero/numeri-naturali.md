---
titolo: "Entiers naturels et priorités de calcul"
sommario: "Écrire les entiers naturels en chiffres, nommer les termes des quatre opérations et effectuer une division euclidienne. Utiliser les propriétés des opérations, comprendre les puissances et respecter les priorités de calcul dans les expressions avec parenthèses."
---

## Entiers naturels et relation d’ordre

:::definizione{#numeri-naturali titolo="Entiers naturels"}
Les nombres qui servent à compter les objets s’appellent les **entiers naturels**. La première est zéro, ce qui indique qu’il n’y a pas d’objets. On poursuit le comptage en ajoutant une unité à chaque étape.
$$
0, \ 1, \ 2, \ 3, \ 4, \ 5, \ \ldots
$$
Les points indiquent que la liste continue pour toujours. L’ensemble de tous les entiers naturels se note $\mathbb{N}$.

Chaque nombre naturel a un **successeur**, obtenu en ajoutant $1$. Le successeur de $7$ est $8$, et le successeur de $99$ est $100$. Comme il est toujours possible d’ajouter $1$, il n’y a pas de nombre naturel plus grand. Chaque nombre naturel autre que $0$ a également un **prédécesseur**, obtenu en soustrayant $1$. Le prédécesseur de $40$ est $39$, alors que zéro n’a pas de prédécesseur parmi les nombres naturels.
:::

:::definizione{#ordine-numeri-naturali titolo="Ranger les entiers naturels"}
Compte tenu de deux nombres naturels différents, l’un des **plus petite** vient en premier lors du comptage de $0$, et l’autre est le **plus grande**. Nous écrivons $a < b$, lu comme « $a$ est inférieur à $b$ », ou $b > a$, lu comme « $b$ est supérieur à $a$ ». La pointe du symbole pointe toujours vers le nombre plus petit. Par exemple, $3 < 8$ et $15 > 11$.

Les symboles $\leq$ et $\geq$ sont lus en tant que « inférieur ou égal à » et « supérieur ou égal à ». L’expression $a \leq 5$ signifie que $a$ est inférieur à $5$ ou égal à $5$, de sorte que $a$ est l’un des nombres $0$, $1$, $2$, $3$, $4$, $5$.

Cette commande nous permet d’organiser une liste de nombres de plus petits à plus grands, comme nous le faisons avec les prix ou les scores. Les nombres $12$, $5$, $30$ et $9$, disposés dans l’ordre croissant, donnent $5 < 9 < 12 < 30$.
:::

:::definizione{#retta-dei-numeri titolo="La droite graduée"}
Les nombres naturels peuvent être représentés sur une droite. Choisir un point pour $0$ et un segment de ligne comme l’**unité de longueur**. À partir de $0$, marquez l’unité à droite autant de fois que nécessaire. La première étape atteint le point pour le nombre $1$, la seconde atteint le point pour $2$, et ainsi de suite. La flèche indique la direction dans laquelle les nombres augmentent.

Sur cette **droite de nombre**, le nombre le plus petit est toujours à gauche du plus grand. La distance entre les points pour deux nombres, mesurée en étapes, est la différence entre le nombre plus grand et le nombre plus petit.

::grafico{assi=0 uguale=1 linee="-0.4,0 10.8,0;10.5,0.18 10.8,0 10.5,-0.18;0,-0.12 0,0.12;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.12 10,0.12" punti="2,0,pieno;7,0,pieno" segmenti="2,0.45,7,0.45" etichette="-0.13,-0.55,0;0.87,-0.55,1;1.87,-0.55,2;2.87,-0.55,3;3.87,-0.55,4;4.87,-0.55,5;5.87,-0.55,6;6.87,-0.55,7;7.87,-0.55,8;8.87,-0.55,9;9.74,-0.55,10;3.7,0.65,5 pas" xmin=-0.8 xmax=11.2 ymin=-1 ymax=1.1 titolo="Sur la droite graduée, $2$ est à gauche de $7$, donc $2 < 7$. De $2$ à $7$ il y a des étapes $5$"}

:::

## Numération décimale de position

:::definizione{#sistema-decimale titolo="Le système décimal de position"}
Nous écrivons des nombres en utilisant dix symboles appelés **chiffres** :
$$
0, \ 1, \ 2, \ 3, \ 4, \ 5, \ 6, \ 7, \ 8, \ 9 .
$$
Dix font un *Dix*, dix dix font un *cent*, et dix centaines font un *en milliers*. Dans un nombre à plusieurs chiffres, le chiffre le plus droit compte ceux, le chiffre à gauche compte les dizaines, puis vient les centaines et les milliers. La valeur d’un chiffre dépend donc de sa position, c’est pourquoi le système est appelé système **valeur de place**. Il s’appelle **nombre décimal** parce que les unités sont regroupées en dizaines.

Dans le nombre $234$, le chiffre $2$ représente $2$ centaines, le chiffre $3$ représente $3$ dizaines, et le chiffre $4$ représente $4$
$$
234 = 200 + 30 + 4 .
$$

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,5 0,5;6,0 11,0 11,5 6,5;12,0 12.5,0 12.5,5 12,5;13,0 13.5,0 13.5,5 13,5;14,0 14.5,0 14.5,5 14,5;15.5,0 16,0 16,0.5 15.5,0.5;15.5,0.8 16,0.8 16,1.3 15.5,1.3;15.5,1.6 16,1.6 16,2.1 15.5,2.1;15.5,2.4 16,2.4 16,2.9 15.5,2.9" linee="0,0 5,0 5,5 0,5 0,0;0.5,0 0.5,5;1,0 1,5;1.5,0 1.5,5;2,0 2,5;2.5,0 2.5,5;3,0 3,5;3.5,0 3.5,5;4,0 4,5;4.5,0 4.5,5;0,0.5 5,0.5;0,1 5,1;0,1.5 5,1.5;0,2 5,2;0,2.5 5,2.5;0,3 5,3;0,3.5 5,3.5;0,4 5,4;0,4.5 5,4.5;6,0 11,0 11,5 6,5 6,0;6.5,0 6.5,5;7,0 7,5;7.5,0 7.5,5;8,0 8,5;8.5,0 8.5,5;9,0 9,5;9.5,0 9.5,5;10,0 10,5;10.5,0 10.5,5;6,0.5 11,0.5;6,1 11,1;6,1.5 11,1.5;6,2 11,2;6,2.5 11,2.5;6,3 11,3;6,3.5 11,3.5;6,4 11,4;6,4.5 11,4.5;12,0 12.5,0 12.5,5 12,5 12,0;12,0.5 12.5,0.5;12,1 12.5,1;12,1.5 12.5,1.5;12,2 12.5,2;12,2.5 12.5,2.5;12,3 12.5,3;12,3.5 12.5,3.5;12,4 12.5,4;12,4.5 12.5,4.5;13,0 13.5,0 13.5,5 13,5 13,0;13,0.5 13.5,0.5;13,1 13.5,1;13,1.5 13.5,1.5;13,2 13.5,2;13,2.5 13.5,2.5;13,3 13.5,3;13,3.5 13.5,3.5;13,4 13.5,4;13,4.5 13.5,4.5;14,0 14.5,0 14.5,5 14,5 14,0;14,0.5 14.5,0.5;14,1 14.5,1;14,1.5 14.5,1.5;14,2 14.5,2;14,2.5 14.5,2.5;14,3 14.5,3;14,3.5 14.5,3.5;14,4 14.5,4;14,4.5 14.5,4.5;15.5,0 16,0 16,0.5 15.5,0.5 15.5,0;15.5,0.8 16,0.8 16,1.3 15.5,1.3 15.5,0.8;15.5,1.6 16,1.6 16,2.1 15.5,2.1 15.5,1.6;15.5,2.4 16,2.4 16,2.9 15.5,2.9 15.5,2.4" etichette="1.2,-0.8,2 centaines;12.1,-0.8,3 dizaines;15.1,-0.8,4 unités" xmin=-0.5 xmax=17.5 ymin=-1.5 ymax=5.5 titolo="Le nombre $234$ se compose de $2$ centaines, $3$ dizaines, et $4$, c’est-à-dire $234 = 200 + 30 + 4$"}

Ainsi, seulement dix chiffres peuvent représenter n’importe quel nombre naturel, aussi grand soit-il.
:::

:::esempio{titolo="Lecture des chiffres d’un nombre"}
Le nombre $4\,256$ contient $4$ milliers, $2$ centaines, $5$ dizaines et $6$ ceux-ci :
$$
4\,256 = 4\,000 + 200 + 50 + 6 .
$$
Les nombres comportant plus de quatre chiffres sont écrits en utilisant un petit espace pour séparer les groupes de trois chiffres, en comptant à droite, comme dans $4\,256$ et $1\,250\,000$. L’espace rend le nombre plus facile à lire et ne change pas sa valeur.
:::

:::attenzione
Un zéro à l’intérieur d’un nombre indique qu’il n’y a pas de dizaines ou de centaines dans cette position, et il ne peut pas être laissé à l’écart. Le nombre $305$ a $3$ centaines, $0$ dizaines, et $5$ ceux, donc sa valeur est $300 + 5$. Le nombre $35$, par contre, a des dizaines et des $3$ et des $5$ et est égal à $30 + 5$, ce qui est beaucoup plus petit.
:::

:::osservazione{#confronto-numeri titolo="Comparaison des chiffres"}
La valeur de place nous permet de comparer deux nombres sans compter. Si les chiffres ont des nombres différents, celui qui a plus de chiffres est plus grand parce que, par exemple, chaque nombre à quatre chiffres est au moins $1\,000$, alors que chaque nombre à trois chiffres est au plus $999$. Si les deux chiffres ont le même nombre de chiffres, comparez les chiffres commençant à partir de la gauche. Le plus grand nombre est celui qui a le plus grand chiffre dans la première position où ils diffèrent. Par exemple, $3\,482 > 3\,429$ parce que les milliers et les centaines de chiffres correspondent et, à la place des dizaines, $8$ est plus grand que $2$.
:::

## Addition et soustraction

:::definizione{#addizione titolo="Addition"}
**Addition** combine deux quantités en une. Les nombres ajoutés sont appelés **additifs**, et le résultat est appelé **somme** :
$$
\underbrace{3}_{\text{ajouter}} + \underbrace{4}_{\text{ajouter}} = \underbrace{7}_{\text{somme}} .
$$
Sur la droite graduée, ajouter $4$ signifie déplacer les étapes $4$ à droite. La somme de deux nombres naturels est toujours un nombre naturel. Par exemple, s’il y a des pommes $3$ dans un panier et que $4$ est ajouté, il y a des pommes $3 + 4 = 7$ dans le panier.
:::

:::definizione{#sottrazione titolo="Soustraction"}
La soustraction est l’inverse de l’addition. Compte tenu de deux nombres $a$ et $b$ avec $a \geq b$, la différence $a - b$ est le nombre qui, lorsqu’on l’ajoute à $b$, donne $a$. Le premier nombre est appelé le **minuend**, le second le **Sous-traînée**, et le résultat la **différence** :
$$
\underbrace{7}_{\text{minuend}} - \underbrace{4}_{\text{Sous-traînée}} = \underbrace{3}_{\text{différence}} ,
\qquad
\text{car} \quad 4 + 3 = 7 .
$$
Sur la droite graduée, soustraire $4$ signifie déplacer $4$ étapes vers la gauche. La soustraction nous permet de prendre une quantité d’un autre et de trouver combien il manque. Si un livre a des pages $100$ et que $38$ a été lu, il reste des pages $100 - 38 = 62$ à lire, car $38 + 62 = 100$.

::grafico{assi=0 uguale=1 linee="-0.4,0 10.8,0;10.5,0.18 10.8,0 10.5,-0.18;0,-0.12 0,0.12;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.12 10,0.12" punti="3,0,pieno;7,0,pieno" vettori="3,0.5,7,0.5,+4;7,1.2,3,1.2,−4" etichette="-0.13,-0.55,0;0.87,-0.55,1;1.87,-0.55,2;2.87,-0.55,3;3.87,-0.55,4;4.87,-0.55,5;5.87,-0.55,6;6.87,-0.55,7;7.87,-0.55,8;8.87,-0.55,9;9.74,-0.55,10" xmin=-0.8 xmax=11.2 ymin=-1 ymax=1.8 titolo="À partir de $3$, nous atteignons $7$ en déplaçant les étapes $4$ vers la droite, donc $3 + 4 = 7$. De $7$ nous retournons à $3$ en déplaçant les étapes $4$ vers la gauche, donc $7 - 4 = 3$"}

:::

:::esempio{titolo="Vérifier une soustraction"}
La définition donne également la possibilité de vérifier le résultat, appelé un **vérification**. Nous calculons $52 - 17 = 35$. Pour vérifier le résultat, ajoutez la différence au sous-trahend. Cela donne $17 + 35 = 52$, le minuend. Si la somme n’avait pas été $52$, la soustraction aurait été incorrecte.
:::

:::attenzione
Dans les nombres naturels, la soustraction $a - b$ est possible *seulement si* $a \geq b$. Par exemple, $3 - 5$ n’est pas un nombre naturel car aucun nombre naturel ajouté à $5$ ne donne $3$. Les soustractions de ce type nécessitent des nombres négatifs, qui sont abordés dans le chapitre sur les entiers.
:::

## Multiplication et division

:::definizione{#moltiplicazione titolo="Multiplication"}
La **multiplication** est l’addition répétée d’additifs égaux. Le produit $3 \cdot 4$ indique la somme des additifs $3$ chacun égal à $4$ :
$$
3 \cdot 4 = 4 + 4 + 4 = 12 .
$$
Les nombres multipliés sont appelés **Facteurs**, et le résultat est appelé **produit**. Le signe de multiplication est le point $\cdot$, lu comme « times ». Multiplication nous permet de compter les objets disposés en groupes égaux, tels que les rangées $3$ de petits carrés $4$, ou les paquets $5$ de bouteilles $6$, qui contiennent des bouteilles $5 \cdot 6 = 30$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3 0,3" linee="0,0 4,0 4,3 0,3 0,0;1,0 1,3;2,0 2,3;3,0 3,3;0,1 4,1;0,2 4,2" etichette="4.4,1.3,3 lignes;1.1,-0.7,4 carreaux par rangée" xmin=-0.5 xmax=6.5 ymin=-1.2 ymax=3.4 titolo="Trois rangées de petits carrés $4$ contiennent des carrés $4 + 4 + 4 = 12$, donc $3 \cdot 4 = 12$"}

:::

:::definizione{#divisione titolo="Division"}
La division est l’inverse de la multiplication. Vu deux nombres $a$ et $b$ avec $b \neq 0$, le quotient $a : b$ est le nombre qui, lorsqu’il est multiplié par $b$, donne $a$. Le premier nombre est appelé le **dividende**, le second le **diviseur**, et le résultat le **quotient** :
$$
\underbrace{12}_{\text{dividende}} : \underbrace{3}_{\text{diviseur}} = \underbrace{4}_{\text{quotient}} ,
\qquad
\text{car} \quad 4 \cdot 3 = 12 .
$$
Le signe $:$ est lu comme « divisé par ». La division nous permet de diviser une quantité en parties égales. Si les morceaux de bonbons $12$ sont partagés également entre les enfants $3$, chacun reçoit $12 : 3 = 4$. Lorsque le quotient est un nombre naturel, comme dans ce cas, la division s’appelle **exact**.
:::

:::teorema{#divisione-con-resto titolo="Division euclidienne"}
La division des nombres naturels n’est pas toujours exacte. Par exemple, les morceaux de bonbons $17$ ne peuvent pas être partagés également entre les enfants $5$ car aucun nombre naturel multiplié par $5$ ne donne $17$. Dans ce cas, nous trouvons combien de fois le diviseur s’inscrit dans le dividende et combien il reste.

Étant donné deux nombres naturels $a$ et $b$ avec $b \neq 0$, il existe une paire unique de nombres naturels $q$ et $r$ de sorte que
$$
a = b \cdot q + r ,
\qquad
\text{avec } r < b .
$$
Le nombre $q$ est appelé **quotient**, et le nombre $r$ est appelé **restant**. Le reste est inférieur au diviseur parce que, s’il était égal ou supérieur au diviseur, le diviseur s’intégrerait encore une fois dans le dividende. La division est exacte lorsque le reste est $0$.

Pour $17 : 5$, nous avons $5 \cdot 3 = 15$ et $5 \cdot 4 = 20$. Le nombre $20$ dépasse $17$, donc $5$ s’adapte $3$ fois dans $17$ et le quotient est $3$. Le reste est $17 - 15 = 2$, ce qui est inférieur à $5$. Par conséquent
$$
17 = 5 \cdot 3 + 2 ,
$$
et chaque enfant reçoit des morceaux de bonbons $3$ avec $2$ laissés.

::grafico{assi=0 uguale=1 linee="-0.4,0 18.8,0;18.5,0.18 18.8,0 18.5,-0.18;0,-0.12 0,0.12;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.12 10,0.12;11,-0.12 11,0.12;12,-0.12 12,0.12;13,-0.12 13,0.12;14,-0.12 14,0.12;15,-0.12 15,0.12;16,-0.12 16,0.12;17,-0.12 17,0.12;18,-0.12 18,0.12" punti="17,0,pieno" vettori="0,0.6,5,0.6,5;5,0.6,10,0.6,5;10,0.6,15,0.6,5" unicolore=1 segmenti="15,0.6,17,0.6" etichette="-0.17,-0.55,0;4.83,-0.55,5;9.66,-0.55,10;14.66,-0.55,15;16.66,-0.55,17;15.2,1.25,reste 2" xmin=-1 xmax=19.5 ymin=-1.1 ymax=1.8 titolo="Diviser $17$ en groupes de $5$ donne des groupes $3$ avec des unités $2$ restantes, donc $17 = 5 \cdot 3 + 2$"}

:::

:::esempio{titolo="La division euclidienne au quotidien"}
Un groupe de personnes $58$ doit voyager dans des fourgonnettes avec des sièges $8$. Nous calculons $58 : 8$. Comme $8 \cdot 7 = 56$ et $8 \cdot 8 = 64$, le quotient est $7$ et le reste est $58 - 56 = 2$, donc
$$
58 = 8 \cdot 7 + 2 .
$$
Sept fourgonnettes sont pleines et il reste $2$. Il faut encore une camionnette pour ces deux personnes, donc le nombre total de camionnettes nécessaires est $8$. Selon la question, la réponse à un problème de ce genre est soit le quotient, soit le quotient plus $1$.
:::

## Propriétés des opérations

:::teorema{#proprieta-commutativa titolo="Commutativité"}
En outre, et la multiplication, modifier l’ordre des termes laisse le résultat inchangé. Pour tous les nombres naturels $a$ et $b$, nous avons
$$
a + b = b + a ,
\qquad
a \cdot b = b \cdot a .
$$
Par exemple, $3 + 4 = 4 + 3 = 7$ et $3 \cdot 4 = 4 \cdot 3 = 12$. Pour voir ceci pour la multiplication, considérez le rectangle de petits carrés par des lignes ou par des colonnes. Il a des lignes $3$ de carrés $4$, ou des colonnes $4$ de carrés $3$, donc $3 \cdot 4$ et $4 \cdot 3$ comptent les mêmes carrés. Cette propriété nous permet de choisir la commande la plus pratique. Nous pouvons calculer $2 \cdot 37$ comme $37 \cdot 2$, c’est-à-dire $37 + 37 = 74$.
:::

:::attenzione
La soustraction et la division ne sont pas commutatives. Par exemple, $8 - 2 = 6$, alors que $2 - 8$ n’est même pas un nombre naturel. De même, $8 : 2 = 4$, alors que $2 : 8$ n’est pas un nombre naturel.
:::

:::teorema{#proprieta-associativa titolo="Associativité"}
En somme de trois addendes ou plus, deux addendes adjacents peuvent être ajoutés ensemble et remplacés par leur somme sans changer le résultat. Il en va de même pour les facteurs présents dans un produit. Pour tous les nombres naturels $a$, $b$ et $c$, nous avons
$$
(a + b) + c = a + (b + c) ,
\qquad
(a \cdot b) \cdot c = a \cdot (b \cdot c) .
$$
Avec la propriété commutative, cette propriété nous permet de regrouper les termes de la manière la plus pratique pour l’arithmétique mentale. Par exemple,
$$
25 \cdot 7 \cdot 4 = 7 \cdot (25 \cdot 4) = 7 \cdot 100 = 700 ,
$$
où nous avons changé $25$ et $7$ puis calculé le produit $25 \cdot 4 = 100$.
:::

::::teorema{#proprieta-distributiva titolo="Distributivité"}
Pour multiplier un nombre par une somme, nous pouvons multiplier le nombre par chaque addende et ensuite ajouter les produits. Pour tous les nombres naturels $a$, $b$ et $c$, nous avons
$$
a \cdot (b + c) = a \cdot b + a \cdot c ,
$$
et quand $b \geq c$, nous avons aussi $a \cdot (b - c) = a \cdot b - a \cdot c$. La multiplication est censée distribuer sur l’addition et la soustraction.

Cette propriété peut être utilisée pour se multiplier mentalement en cassant un facteur en une somme ou une différence. Par exemple,
$$
7 \cdot 23 = 7 \cdot (20 + 3) = 140 + 21 = 161 ,
\qquad
6 \cdot 98 = 6 \cdot (100 - 2) = 600 - 12 = 588 .
$$
Lire de droite à gauche, la même égalité nous permet de faire de **facteur d’émission** un facteur commun, comme dans $17 \cdot 6 + 17 \cdot 4 = 17 \cdot (6 + 4) = 17 \cdot 10 = 170$. Dans l’algèbre, cette étape est appelée factorisation d’un facteur commun et est utilisée dans le chapitre sur la factorisation.

:::dimostrazione
Un rectangle de petits carrés illustre la propriété pour $3 \cdot (4 + 2)$. Le rectangle a des lignes $3$ et chaque ligne contient des carrés $4 + 2 = 6$, de sorte que le rectangle contient des carrés $3 \cdot 6 = 18$.

Maintenant, divisez le rectangle avec une droite verticale après les premières colonnes $4$. La partie de gauche a des rangées de carrés $3$ de $4$, ou de carrés $3 \cdot 4 = 12$, et la partie de droite a des rangées de carrés $3$ de $2$, ou de carrés $3 \cdot 2 = 6$. Les deux parties composent le rectangle entier, de sorte que le nombre de carrés est également $12 + 6 = 18$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3 0,3" linee="0,0 6,0 6,3 0,3 0,0;1,0 1,3;2,0 2,3;3,0 3,3;4,0 4,3;5,0 5,3;0,1 6,1;0,2 6,2;4,-0.3 4,3.3" etichette="1.2,3.4,3 · 4;4.5,3.4,3 · 2" xmin=-0.5 xmax=6.5 ymin=-0.6 ymax=4.1 titolo="Le rectangle avec les rangées $3$ de petits carrés $4 + 2$ contient des carrés $3 \cdot 4 + 3 \cdot 2 = 12 + 6 = 18$, donc $3 \cdot (4 + 2) = 3 \cdot 4 + 3 \cdot 2$"}

Les deux chiffres donnent le nombre de carrés dans le même rectangle, donc $3 \cdot (4 + 2) = 3 \cdot 4 + 3 \cdot 2$. Le même raisonnement s’applique à un rectangle avec des lignes $a$ de carrés $b + c$, pour n’importe quel nombre de lignes et de colonnes.
:::
::::

:::teorema{#elemento-neutro titolo="Élément neutre"}
Le nombre $0$ est l’**élément d’identité** pour l’addition, et le nombre $1$ est l’élément d’identité pour la multiplication. Cela signifie que pour chaque nombre naturel $a$,
$$
a + 0 = a ,
\qquad
a \cdot 1 = a .
$$
Ajouter des objets zéro laisse la quantité inchangée, et les groupes $a$ d’un objet contiennent des objets $a$. Par exemple, $45 + 0 = 45$ et $45 \cdot 1 = 45$. Nous avons également $a - 0 = a$ et $a : 1 = a$, comme dans $45 - 0 = 45$ et $45 : 1 = 45$.
:::

:::teorema{#zero-moltiplicazione-divisione titolo="Le zéro dans la multiplication et la division"}
- Pour chaque nombre naturel $a$, nous avons $a \cdot 0 = 0$ car les groupes $a$ d’objets zéro ne contiennent aucun objet. Par exemple, $8 \cdot 0 = 0$.
- Pour chaque nombre naturel $a \neq 0$, nous avons $0 : a = 0$ parce que $0 \cdot a = 0$. Si les morceaux de bonbons $0$ sont partagés également entre les enfants $5$, chaque enfant reçoit des morceaux $0$.
- La division $a : 0$ ne peut pas être exécutée. En d’autres termes, la division par zéro n’est pas définie. Si $a \neq 0$, aucun nombre multiplié par $0$ ne donne $a$ car chaque nombre multiplié par $0$ donne $0$. Par exemple, $5 : 0$ n’a pas de résultat. Si $a = 0$, chaque nombre multiplié par $0$ donne $0$, donc le quotient $0 : 0$ ne détermine pas un nombre unique.

Il découle de la première règle qu’un produit est $0$ si l’un de ses facteurs est $0$. Par exemple, $37 \cdot 0 \cdot 12 = 0$ sans autre calcul. De plus, un produit dont les facteurs sont tous différents de $0$ est différent de $0$, comme dans $3 \cdot 5 = 15$. Ensemble, ces deux règles forment le **Biens à produit nul**, qui est utilisé dans le chapitre sur la factorisation pour trouver les restrictions de domaine.
:::

## Puissances

:::definizione{#potenza titolo="Puissance"}
Une **puissance** est une façon courte d’écrire un produit de facteurs égaux. Si $a$ et $n$ sont des nombres naturels avec $n \geq 2$, la puissance $a^n$ est le produit de facteurs $n$ chacun égal à $a$ :
$$
a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ Facteurs}} .
$$
Le nombre $a$ est appelé **base**, et le nombre $n$, écrit plus petit et relevé au-dessus de la droite, est appelé **exposant**. L’exposant nous indique combien de fois la base apparaît comme un facteur. Nous avons également défini $a^1 = a$. Par exemple,
$$
2^3 = 2 \cdot 2 \cdot 2 = 8 ,
\qquad
5^2 = 5 \cdot 5 = 25 ,
\qquad
3^4 = 3 \cdot 3 \cdot 3 \cdot 3 = 81 .
$$
La puissance $2^3$ est lue comme « deux à la troisième puissance ». Une puissance avec l’exposant $2$ est également appelée *carré*, et une puissance avec l’exposant $3$ est appelée *cube*, car $a^2$ est le nombre de petits carrés dans un carré avec des petits carrés $a$ de chaque côté, et $a^3$ est le nombre de petits cubes dans un cube avec des petits cubes $a$ le long de chaque bord.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3;5,0 9,0 9,4 5,4" linee="0,0 3,0 3,3 0,3 0,0;1,0 1,3;2,0 2,3;0,1 3,1;0,2 3,2;5,0 9,0 9,4 5,4 5,0;6,0 6,4;7,0 7,4;8,0 8,4;5,1 9,1;5,2 9,2;5,3 9,3" etichette="0.6,-0.7,3² = 9;6.1,-0.7,4² = 16" xmin=-0.5 xmax=9.5 ymin=-1.3 ymax=4.4 titolo="Un carré avec des petits carrés $3$ de chaque côté contient des petits carrés $3^2 = 9$, et un avec $4$ de chaque côté contient $4^2 = 16$"}

::grafico{assi=0 uguale=1 poligoni="0,5.2 2,5.2 2,6.2 0,6.2;0,3.9000000000000004 4,3.9000000000000004 4,4.9 0,4.9;0,2.6 8,2.6 8,3.6 0,3.6;0,1.3 16,1.3 16,2.3 0,2.3;0,0.0 32,0.0 32,1.0 0,1.0" linee="0,5.2 2,5.2 2,6.2 0,6.2 0,5.2;1,5.2 1,6.2;0,3.9000000000000004 4,3.9000000000000004 4,4.9 0,4.9 0,3.9000000000000004;1,3.9000000000000004 1,4.9;2,3.9000000000000004 2,4.9;3,3.9000000000000004 3,4.9;0,2.6 8,2.6 8,3.6 0,3.6 0,2.6;1,2.6 1,3.6;2,2.6 2,3.6;3,2.6 3,3.6;4,2.6 4,3.6;5,2.6 5,3.6;6,2.6 6,3.6;7,2.6 7,3.6;0,1.3 16,1.3 16,2.3 0,2.3 0,1.3;1,1.3 1,2.3;2,1.3 2,2.3;3,1.3 3,2.3;4,1.3 4,2.3;5,1.3 5,2.3;6,1.3 6,2.3;7,1.3 7,2.3;8,1.3 8,2.3;9,1.3 9,2.3;10,1.3 10,2.3;11,1.3 11,2.3;12,1.3 12,2.3;13,1.3 13,2.3;14,1.3 14,2.3;15,1.3 15,2.3;0,0.0 32,0.0 32,1.0 0,1.0 0,0.0;1,0.0 1,1.0;2,0.0 2,1.0;3,0.0 3,1.0;4,0.0 4,1.0;5,0.0 5,1.0;6,0.0 6,1.0;7,0.0 7,1.0;8,0.0 8,1.0;9,0.0 9,1.0;10,0.0 10,1.0;11,0.0 11,1.0;12,0.0 12,1.0;13,0.0 13,1.0;14,0.0 14,1.0;15,0.0 15,1.0;16,0.0 16,1.0;17,0.0 17,1.0;18,0.0 18,1.0;19,0.0 19,1.0;20,0.0 20,1.0;21,0.0 21,1.0;22,0.0 22,1.0;23,0.0 23,1.0;24,0.0 24,1.0;25,0.0 25,1.0;26,0.0 26,1.0;27,0.0 27,1.0;28,0.0 28,1.0;29,0.0 29,1.0;30,0.0 30,1.0;31,0.0 31,1.0" etichette="2.8,5.5,2¹ = 2;4.8,4.2,2² = 4;8.8,2.9,2³ = 8;16.8,1.6,2⁴ = 16;32.8,0.3,2⁵ = 32" xmin=-0.5 xmax=42 ymin=-0.5 ymax=6.3 titolo="Chaque augmentation de $1$ dans l’exposant de $2$ double le nombre de carrés : $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, $2^4 = 16$, $2^5 = 32$"}

Les propriétés des puissances, l’exposant $0$ et les exposants négatifs sont couverts dans le chapitre sur les puissances et les racines.
:::

:::esempio{titolo="Puissances de 10, de 1 et de 0"}
- Une puissance de $10$ est écrite comme le chiffre $1$ suivi de autant de zéros que l’exposant indique. Par exemple, $10^2 = 10 \cdot 10 = 100$ et $10^4 = 10 \cdot 10 \cdot 10 \cdot 10 = 10\,000$.
- Chaque puissance avec la base $1$ est égale à $1$ parce que $1 \cdot 1 = 1$. Par exemple, $1^7 = 1$.
- Chaque puissance avec base $0$ et exposant au moins $1$ est égale à $0$ car un produit avec un facteur de $0$ est égal à $0$. Par exemple, $0^3 = 0$.

Les puissances de $10$ donnent une façon compacte d’écrire la valeur des chiffres dans un nombre. Par exemple, $4\,256 = 4 \cdot 10^3 + 2 \cdot 10^2 + 5 \cdot 10 + 6$.
:::

:::attenzione
L’exposant n’est pas un facteur. La puissance $2^3$ est égale à $2 \cdot 2 \cdot 2 = 8$, alors que $2 \cdot 3 = 6$. De même, $5^2 = 25$ est différent de $5 \cdot 2 = 10$.
:::

## Priorités opératoires

:::definizione{#espressione titolo="Expression numérique"}
Une **expression numérique** est une séquence de nombres liés par des signes d’opération, comme $20 - 2 \cdot 3^2 + 8 : 4$. Pour **calculer** l’expression, ou trouver sa **valeur**, signifie effectuer toutes les opérations jusqu’à ce qu’un seul nombre reste. Par exemple, l’expression $3 + 5$ a la valeur $8$.
:::

:::teorema{#ordine-delle-operazioni titolo="Priorités opératoires"}
Dans une expression sans parenthèses, les opérations sont effectuées dans cet ordre :

1. puissances ;
2. multiplication et division, dans l’ordre dans lequel elles apparaissent de gauche à droite ;
3. addition et soustraction, dans l’ordre dans lequel elles apparaissent de gauche à droite.

Cette règle est une convention. Tout le monde l’utilise, donc chaque expression a une valeur unique, la même pour quiconque l’évalue. Par exemple, dans l’expression $3 + 5 \cdot 2$, nous trouvons d’abord le produit, $5 \cdot 2 = 10$, puis ajoutons, donc la valeur est $3 + 10 = 13$. Dans l’expression suivante, nous évaluons d’abord la puissance $3^2 = 9$, puis la multiplication $2 \cdot 9 = 18$ et la division $8 : 4 = 2$, et enfin la soustraction et l’addition de gauche à droite :
$$
\begin{aligned}
20 - 2 \cdot 3^2 + 8 : 4
&= 20 - 2 \cdot 9 + 8 : 4 \\[6pt]
&= 20 - 18 + 2 \\[6pt]
&= 2 + 2 = 4 .
\end{aligned}
$$

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,1 0,1;4,0 9,0 9,2 4,2" linee="0,0 3,0 3,1 0,1 0,0;1,0 1,1;2,0 2,1;4,0 9,0 9,2 4,2 4,0;5,0 5,2;6,0 6,2;7,0 7,2;8,0 8,2;4,1 9,1" etichette="0.9,-0.7,3;5.2,-0.7,5 · 2 = 10" xmin=-0.5 xmax=9.5 ymin=-1.3 ymax=2.6 titolo="L’expression $3 + 5 \cdot 2$ compte $3$ petits carrés plus les groupes $5$ de petits carrés $2$ ou $3 + 10 = 13$ carrés"}
:::

:::attenzione
Les opérations au même niveau sont effectuées de gauche à droite, même si la seconde semble plus pratique. Par exemple, $24 : 4 \cdot 2 = 6 \cdot 2 = 12$. Multiplier $4 \cdot 2 = 8$ donnerait d’abord $24 : 8 = 3$, ce qui est incorrect. De même, $10 - 4 + 3 = 6 + 3 = 9$, alors que l’ajout d’abord donnerait $10 - 7 = 3$.
:::

## Expressions avec parenthèses, crochets et accolades

:::teorema{#espressioni-con-parentesi titolo="Expressions avec parenthèses, crochets et accolades"}
Les **symboles de regroupement** indique les opérations à effectuer en premier. On distingue trois types de délimiteurs, les parenthèses $(\ )$, les crochets $[\ ]$ et les accolades $\{\ \}$. Les parenthèses entrent entre crochets, et les crochets entrent entre crochets. Une expression avec des symboles de regroupement est évaluée comme suit :

1. évaluer les expressions à l’intérieur des parenthèses ;
2. évaluer les expressions entre crochets, qui ne contiennent plus de parenthèses ;
3. évaluer les expressions à l’intérieur des appareils ;
4. évaluer l’expression restante.

Suivez l’ordre des opérations dans chacune de ces expressions. Une fois qu’une expression à l’intérieur d’une paire de symboles de regroupement a été réduite à un seul nombre, les symboles peuvent être supprimés. Par exemple, $(3 + 5) \cdot 2 = 8 \cdot 2 = 16$, alors que sans parenthèses $3 + 5 \cdot 2 = 13$, les deux expressions ont des valeurs différentes.
:::

:::esempio{titolo="Une expression avec entre parenthèses, crochets et accessoires"}
Nous évaluons
$$
\{ 30 - [ 2 \cdot (7 - 3) + 6 ] : 7 \} \cdot 2 .
$$
Commencez par l’expression à l’intérieur des parenthèses, $7 - 3 = 4$. Dans l’expression $2 \cdot 4 + 6$, entre les crochets, d’abord trouver le produit, $2 \cdot 4 = 8$, puis la somme, $8 + 6 = 14$. Dans l’expression $30 - 14 : 7$, à l’intérieur des appareils, d’abord trouver le quotient, $14 : 7 = 2$, puis la différence, $30 - 2 = 28$. Enfin, multipliez par $2$ :
$$
\begin{aligned}
\{ 30 - [ 2 \cdot (7 - 3) + 6 ] : 7 \} \cdot 2
&= \{ 30 - [ 2 \cdot 4 + 6 ] : 7 \} \cdot 2 \\[6pt]
&= \{ 30 - 14 : 7 \} \cdot 2 \\[6pt]
&= \{ 30 - 2 \} \cdot 2 \\[6pt]
&= 28 \cdot 2 = 56 .
\end{aligned}
$$
:::

:::esempio{titolo="Une expression pour un achat"}
Dans un supermarché, un client achète des carnets $3$ à $2$ euros chacun et des stylos $2$ à $1$ euros chacun et paie avec une facture $20$-euro. Le coût total est de $3 \cdot 2 + 2 \cdot 1$ euros, et le changement est la différence entre $20$ euros et le coût total. Comme le coût total doit être soustrait, l’expression $3 \cdot 2 + 2 \cdot 1$ est entre parenthèses :
$$
20 - (3 \cdot 2 + 2 \cdot 1) = 20 - (6 + 2) = 20 - 8 = 12 .
$$
Le changement est donc de $12$ euros. Sans parenthèses, l’expression $20 - 3 \cdot 2 + 2 \cdot 1$ est égale à $20 - 6 + 2 = 16$ parce que le coût des stylos serait ajouté au lieu de soustraire.
:::

:::osservazione{#proprieta-ed-espressioni titolo="Utilisation des propriétés des opérations pour évaluer les expressions"}
Les propriétés des opérations peuvent parfois simplifier l’évaluation d’une expression, donnant le même résultat que l’ordre des opérations. Par exemple, dans l’expression $4 \cdot (25 + 3)$, nous pouvons d’abord calculer $25 + 3 = 28$ puis $4 \cdot 28 = 112$, ou nous pouvons appliquer la propriété distributive, $4 \cdot 25 + 4 \cdot 3 = 100 + 12 = 112$. Dans l’expression $36 + 58 + 64$, les propriétés commutatives et associatives nous permettent d’ajouter d’abord $36$ et $64$ pour obtenir $100$, puis de calculer $100 + 58 = 158$.
:::
