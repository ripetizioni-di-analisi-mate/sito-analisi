---
titolo: "Identités remarquables"
sommario: "Démonstration et utilisation des identités remarquables liées aux carrés et aux cubes pour reconnaître et transformer des expressions algébriques."
---

## Identités et égalités particulières

:::definizione{#identita titolo="Identités entre les expressions"}

Une **expression algébrique** est un écrit composé de chiffres, de lettres et d’opérations, comme $x(x+2)$ ou $x^2+2x$. Chaque lettre représente un **nombre réel**, c’est-à-dire un nombre quelconque : positif, négatif, ou zéro, entier, fraction ou décimale.

Une **identité** est une égalité entre deux expressions qui est vraie pour *chaque* valeur donnée aux lettres. Par exemple, $x(x+2)=x^2+2x$ est une identité. Pour $x=3$ les deux expressions sont égales à $3\cdot5=15$ et $9+6=15$. Pour $x=-1$, ils sont égaux à $(-1)\cdot1=-1$ et $1-2=-1$.

Ces contrôles ne couvrent que deux valeurs. L’égalité tient pour toutes les valeurs de $x$ à cause de la **droit de distribution** : multiplier un nombre par une somme, multiplier le nombre par chaque terme de la somme et ajouter les résultats. Dans les symboles, $x(x+2)=x\cdot x+x\cdot2=x^2+2x$.

- Le **termes** d’une somme est ce qui est ajouté. Les **Facteurs** sont les choses multipliées. Dans $x(x+2)$, les facteurs sont $x$ et $x+2$, et les termes de $x+2$ sont $x$ et $2$.
- Un **monôme** est un produit d’un nombre et de lettres, comme $4x^2$ ou $-12x$. Le numéro est le **coefficient** du monôme. Un monôme sans lettres, comme $9$, est appelé **terme constant**.
- Un **polynôme** est une somme de monômes, comme $4x^2-12x+9$. Un polynôme avec deux monômes est un **binôme** et un avec trois monômes est un **trinôme**.

Dans un polynomial, les lettres ne sont indiquées que par des sommes et des produits, de sorte que chaque lettre peut être donnée n’importe quelle valeur réelle. **Identités remarquables** sont des identités entre polynômes qui donnent le résultat de certaines multiplications très fréquentes, comme le carré d’un binomial, sans refaire le calcul à chaque fois.

Deux expressions liées par une identité peuvent se remplacer à l’intérieur d’une somme, d’un produit ou d’une formule. Comme ils ont la même valeur pour chaque valeur des lettres, le résultat du calcul reste le même.

:::

:::attenzione{titolo="Une valeur qui vérifie l’égalité et un contre-exemple"}

Les expressions $(x+2)^2$ et $x^2+4$ ont la même valeur pour $x=0$, car $(0+2)^2=4$ et $0^2+4=4$. Pour $x=1$, cependant, ils sont égaux à $(1+2)^2=9$ et $1^2+4=5$.

L’accord pour $x=0$ concerne une valeur unique. Un **contre-exemple** est une valeur des lettres pour lesquelles une égalité est fausse. La valeur $x=1$ est un contre-exemple, et un seul contre-exemple suffit pour conclure que $(x+2)^2=x^2+4$ n’est pas une identité.

La différence entre les deux valeurs trouvées pour $x=1$ est $9-5=4$, c’est-à-dire $2\cdot1\cdot2$. C’est la valeur du terme $2\cdot x\cdot2=4x$, qui apparaît dans $(x+2)^2=x^2+4x+4$ et qui manque dans $x^2+4$. Ce terme est le produit doublé dans le carré d’un binôme.

Dans le graphique, les deux courbes passent par le point avec $x=0$ et la hauteur $4$. À $x=1$ un segment vertical de longueur $4$ rejoint les hauteurs $9$ et $5$.

::grafico{f="(x+2)^2;x^2+4" xmin=-1.5 xmax=2.5 ymin=-1 ymax=21 punti="0,4,pieno;1,9,pieno;1,5,pieno" segmenti="1,5,1,9" titolo="Les courbes sont d’accord avec $x=0$ et ont des valeurs différentes avec $x=1$"}

:::

## Carré d’un binôme

::::teorema{#quadrati titolo="Carré d’une somme et d’une différence"}

Le carré d’un nombre est le nombre multiplié par lui-même, par exemple $13^2=13\cdot13=169$. Les deux identités suivantes sont valables pour tous les nombres réels $a$ et $b$. Dans les symboles ceci est écrit $a,b\in\mathbb R$, où $\mathbb R$ est l’ensemble des nombres réels et $\in$ est lu « appartient à ».

$$
\begin{aligned}
(a+b)^2&=a^2+2ab+b^2,\\[6pt]
(a-b)^2&=a^2-2ab+b^2.
\end{aligned}
$$

Pour **élargir** un produit ou une puissance signifie effectuer les multiplications jusqu’à ce qu’une somme de monômes soit obtenue. La somme obtenue est le **développement**. L’extension de $(a+b)^2$ contient les carrés $a^2$ et $b^2$ des deux termes et le **terme mixte** $2ab$, c’est-à-dire le terme contenant à la fois $a$ et $b$. Le terme mixte est le double du produit $ab$, et pour cette raison il est appelé le **produit doublé**.

Dans la seconde expansion, le terme mixte a un signe moins, car il ne contient le facteur $-b$ qu’une seule fois. Le carré $b^2$ a un signe plus dans les deux formules, parce que $(-b)^2=(-b)\cdot(-b)=b^2$.

:::dimostrazione

Par la définition d’un carré, $(a+b)^2=(a+b)(a+b)$. Par la loi distributive chaque terme du premier binôme est multiplié par chaque terme du second, qui donne quatre produits.

$$
\begin{aligned}
(a+b)^2&=(a+b)(a+b)\\[6pt]
&=a^2+ab+ba+b^2\\[6pt]
&=a^2+2ab+b^2.
\end{aligned}
$$

La dernière étape utilise la loi commutative de multiplication, $ab=ba$, donc $ab+ba=2ab$.

Puisque $-b$ est aussi un nombre réel, la formule qui vient de s’avérer s’applique à la somme $a+(-b)$, qui est égale à $a-b$.

$$
\begin{aligned}
(a-b)^2&=a^2+2\cdot a\cdot(-b)+(-b)^2\\[6pt]
&=a^2-2ab+b^2.
\end{aligned}
$$

:::

::::

:::esempio{titolo="Un carré divisé en quatre régions"}

Lorsque $a$ et $b$ sont positifs (dans les symboles $a,b>0$), les deux nombres sont lus comme longueurs. La surface d’un carré est son côté multiplié par lui-même, de sorte que le carré du côté $a+b$ a la surface $(a+b)^2$.

Chaque côté du carré est divisé en une partie de longueur $a$ et une partie de longueur $b$. Une droite verticale et une droite horizontale à travers les points de division forment quatre régions.

- Deux régions, aux coins opposés, sont des carrés de côtés $a$ et $b$. Leurs zones sont $a^2$ et $b^2$.
- Les deux autres régions sont des rectangles avec les côtés $a$ et $b$. Chacun a l’aire $ab$, donc ensemble ils ont l’aire $2ab$.

La aire de la grande place est la somme des quatre aires, c’est-à-dire $a^2+2ab+b^2$. Par exemple, avec $a=4$ et $b=2$, le côté est $6$ et l’aire est $6^2=36=16+8+8+4$.

Le chiffre exige des longueurs positives. La preuve par la loi distributive est également valable lorsque $a$ ou $b$ est zéro ou négatif.

::struttura{linee="0,0 6,0 6,6 0,6 0,0;4,0 4,6;0,4 6,4" poligoni="4,0 6,0 6,4 4,4;0,4 4,4 4,6 0,6" etichette="2,2,a²;5,2,ab;2,5,ab;5,5,b²;2,-0.65,a;5,-0.65,b;-0.65,2,a;-0.65,5,b" riferimento=0 titolo="Les deux rectangles ont la même aire"}

:::

:::esempio{titolo="Deux termes avec coefficients"}

Le binomial $2x-3$ est la somme des termes $2x$ et $-3$, chacun pris avec son propre signe. Dans la formule $(a+b)^2=a^2+2ab+b^2$, nous définissons donc $a=2x$ et $b=-3$.

- Le carré du premier terme est $(2x)^2=2x\cdot2x=4x^2$. Le coefficient $2$ est également au carré.
- Le produit doublé est $2\cdot2x\cdot(-3)=-12x$. Il est négatif car il ne contient le facteur négatif $-3$ qu’une seule fois.
- Le carré du deuxième terme est $(-3)^2=(-3)\cdot(-3)=9$. Elle est positive parce qu’elle contient le facteur négatif deux fois.

$$
(2x-3)^2=4x^2-12x+9.
$$

Pour $x=1$, le binôme est égal à $2\cdot1-3=-1$ et son carré est égal à $(-1)^2=1$. L’expansion donne la même valeur, $4-12+9=1$, et cela confirme les signes des trois termes.

:::

:::attenzione{titolo="Opposé d’un carré et carré d’un opposé"}

Le **opposé** d’un nombre est le nombre avec son signe changé : le contraire de $5$ est $-5$. Le binomial $3-x$ est le contraire de $x-3$, parce que $-(x-3)=-x+3=3-x$.

Les expressions $-(x-3)^2$ et $(3-x)^2$ indiquent deux calculs différents.

- Dans $-(x-3)^2$ le carré de $x-3$ est calculé d’abord et ensuite le signe du résultat est changé. Le résultat est le contraire d’un carré, qui est négatif ou zéro.
- Dans $(3-x)^2$ le contraire de $x-3$ est carré. Deux nombres opposés ont le même carré, donc $(3-x)^2=(x-3)^2$. Le résultat est positif ou nul.

Un nombre négatif ou zéro et un nombre positif ou zéro ne sont égaux que si les deux sont zéro. Les deux expressions ont donc la même valeur que pour $x=3$, où $x-3=0$, même si elles diffèrent par le signe de l’ensemble du carré. Une valeur qui laisse le binôme non nul donne deux résultats différents à la place. Pour $x=0$, la première expression est égale à $-(0-3)^2=-9$ et la seconde $(3-0)^2=9$, de sorte que les deux expressions ne sont pas liées par une identité.

:::

## Une somme multipliée par une différence

::::teorema{#somma-differenza titolo="Différence de deux carrés"}

Pour $a,b\in\mathbb R$, l’identité suivante est conservée.

$$
(a+b)(a-b)=a^2-b^2.
$$

Les deux facteurs ont le même premier terme $a$, tandis que les seconds termes $b$ et $-b$ sont opposés. Le produit est le carré du terme égal moins le carré du terme qui change signe. L’identité est également valable si les facteurs sont écrits dans l’ordre inverse, parce que $(a-b)(a+b)=(a+b)(a-b)$.

Lire de droite à gauche, l’identité transforme la différence de deux carrés en un produit, c’est-à-dire en sa **forme factorée**. Par exemple, $x^2-9=x^2-3^2=(x+3)(x-3)$.

:::dimostrazione

Par la loi distributive, chaque terme de $a+b$ est multiplié par chaque terme de $a-b$, qui donne quatre produits.

$$
\begin{aligned}
(a+b)(a-b)&=a^2-ab+ba-b^2\\[6pt]
&=a^2-b^2.
\end{aligned}
$$

Comme $ab=ba$, les produits mixtes $-ab$ et $+ba$ sont opposés, leur somme est donc nulle et $a^2$ et $-b^2$ restent.

:::

::::

:::esempio{titolo="De la forme en L à un rectangle"}

Un carré de côté $7$ a une surface $7^2=49$. Un carré de côté $2$, qui a une surface $2^2=4$, est enlevé de l’un de ses coins. Ce qui reste est une figure en L de l’aire $49-4=45$.

La figure en L se divise en deux rectangles.

- La première a les côtés $7$ et $7-2=5$, donc sa zone est $35$.
- La deuxième a les côtés $5$ et $2$, donc sa zone est $10$.

Le deuxième rectangle est pivoté et placé à côté du premier le long d’un côté de la longueur $5$. Les deux pièces forment un rectangle unique avec les côtés $7+2=9$ et $7-2=5$. Sa aire est de $9\cdot5=45$, égale à l’aire de la figure en L. Dans les symboles, $7^2-2^2=(7+2)(7-2)$.

La même coupe peut être faite avec deux longueurs $a$ et $b$, avec $a$ supérieur à $b$ et $b$ positif (en symboles $a>b>0$). Le résultat est $a^2-b^2=(a+b)(a-b)$.

::struttura{poligoni="0,0 7,0 7,5 0,5;0,5 5,5 5,7 0,7" tratteggi="5,5 7,5 7,7 5,7 5,5" etichette="3.5,2.5,35;2.5,6,10;3.5,-0.65,7;-0.65,2.5,5;6,6,4" riferimento=0 titolo="La région en tirets de l’aire $4$ est le carré enlevé"}

::struttura{poligoni="0,0 7,0 7,5 0,5;7,0 9,0 9,5 7,5" etichette="3.5,2.5,35;8,2.5,10;3.5,-0.6,7;8,-0.6,2;-0.65,2.5,5" riferimento=0 titolo="Les deux pièces forment un rectangle de l’aire $45$"}

:::

:::esempio{titolo="Termes entiers avec plusieurs lettres"}

Dans le produit $(3x+2y)(3x-2y)$ le terme qui est égal dans les deux facteurs est $3x$ et le terme qui change signe est $2y$. Nous avons donc défini $a=3x$ et $b=2y$. Chaque terme est carrément entier, coefficient inclus : $(3x)^2=9x^2$ et $(2y)^2=4y^2$.

$$
(3x+2y)(3x-2y)=9x^2-4y^2.
$$

Une vérification est obtenue avec des valeurs de $x$ et $y$ pour lesquelles $3x=2y$, par exemple $x=2$ et $y=3$. Le deuxième facteur est égal à $6-6=0$, donc le produit est nul. L’extension donne $9\cdot4-4\cdot9=36-36=0$. Le produit est zéro parce qu’un facteur est zéro, et l’expansion est zéro parce que les deux carrés sont égaux.

:::

## Cube d’un binôme

::::teorema{#cubi titolo="Les quatre termes du développement du cube"}

Le cube d’un nombre est le produit de trois facteurs égaux au nombre, par exemple $4^3=4\cdot4\cdot4=64$. Pour $a,b\in\mathbb R$, les identités suivantes sont conservées.

$$
\begin{aligned}
(a+b)^3&=a^3+3a^2b+3ab^2+b^3,\\[6pt]
(a-b)^3&=a^3-3a^2b+3ab^2-b^3.
\end{aligned}
$$

La deuxième formule est obtenue à partir de la première en écrivant $-b$ à la place de $b$, parce que $a-b=a+(-b)$. Les signes dépendent du nombre de fois que le facteur $-b$ apparaît dans chaque terme.

- Dans $3a^2b$ le facteur $b$ apparaît une fois, donc le terme devient $-3a^2b$.
- Dans $3ab^2$ le facteur $b$ apparaît deux fois. Comme $(-b)^2=b^2$, le terme reste $3ab^2$.
- Dans $b^3$ le facteur $b$ apparaît trois fois. Comme $(-b)\cdot(-b)\cdot(-b)=-b^3$, le terme devient $-b^3$.

Cette comparaison tient compte des signes de $a$ et $b$.

:::dimostrazione

Nous écrivons $(a+b)^3=(a+b)^2(a+b)$ et remplaçons $(a+b)^2$ par son extension. Par la loi distributive, les trois termes de l’expansion sont multipliés d’abord par $a$ puis par $b$. Enfin, les termes avec les mêmes lettres et les mêmes exposants sont ajoutés : $2a^2b+a^2b=3a^2b$ et $ab^2+2ab^2=3ab^2$.

$$
\begin{aligned}
(a+b)^3
&=(a^2+2ab+b^2)(a+b)\\[6pt]
&=a^3+2a^2b+ab^2\\[-1pt]
&\quad{}+a^2b+2ab^2+b^3\\[6pt]
&=a^3+3a^2b+3ab^2+b^3.
\end{aligned}
$$

L’écriture de $-b$ à la place de $b$ donne l’expansion de $(a-b)^3$.

:::

::::

:::esempio{titolo="De sections transversales aux volumes"}

Un cube de côté $4$ a un volume $4^3=64$. Nous écrivons $4=3+1$ et nous divisons chaque bord en une partie de la longueur $3$ et une partie de la longueur $1$.

Une **section transversale** du cube est la figure obtenue en le coupant avec un plan parallèle à une face, et c’est un carré de côté $4$. La figure montre une section transversale divisée en quatre régions de zones $9$, $3$, $3$ et $1$, comme dans le carré d’un binomial avec $a=3$ et $b=1$.

Le cube est composé de deux couches, l’une sur l’autre, d’épaisseur $3$ et d’épaisseur $1$, et chaque couche est divisée comme la section transversale. Le volume de chaque pièce est la surface de sa région multipliée par l’épaisseur de la couche.

- La couche d’épaisseur $3$ contient des morceaux de volume $9\cdot3=27$, $3\cdot3=9$, $3\cdot3=9$ et $1\cdot3=3$.
- La couche d’épaisseur $1$ contient des morceaux de volume $9$, $3$, $3$ et $1$.

Les huit pièces donnent $27+3\cdot9+3\cdot3+1=64$ en regroupant des volumes égaux. Avec $a=3$ et $b=1$, ces nombres sont $a^3=27$, $a^2b=9$, $ab^2=3$ et $b^3=1$.

Dans le produit $(a+b)(a+b)(a+b)$ chaque terme est formé en choisissant $a$ ou $b$ parmi chacun des trois facteurs. Pour $a^2b$, $b$ est choisi à partir d’un seul facteur, qui peut être choisi de manière $3$. Pour $ab^2$, $b$ est choisi à partir de deux facteurs, c’est-à-dire qu’un facteur est laissé de côté, et il peut aussi être choisi de manière $3$. Pour cette raison, les deux termes intermédiaires ont le même coefficient $3$.

::struttura{linee="0,0 4,0 4,4 0,4 0,0;3,0 3,4;0,3 4,3" poligoni="0,0 3,0 3,3 0,3;3,3 4,3 4,4 3,4" etichette="1.5,1.5,9;3.5,1.5,3;1.5,3.5,3;3.5,3.5,1;1.5,-0.46,3;3.5,-0.46,1" riferimento=0 titolo="Aires des sections à multiplier par l’épaisseur de la couche"}

:::

:::esempio{titolo="Pourquoi le terme linéaire du cube peut être positif"}

Pour étendre $(2x-3)^3$ nous utilisons la formule pour le cube d’une différence avec $a=2x$ et $b=3$.

$$
\begin{aligned}
(2x-3)^3
&=(2x)^3-3\cdot(2x)^2\cdot3+3\cdot2x\cdot3^2-3^3\\[6pt]
&=8x^3-36x^2+54x-27.
\end{aligned}
$$

Le terme $-36x^2$ contient deux facteurs $2x$ et un seul facteur $-3$, de sorte que son coefficient est négatif. Le **terme linéaire** est le terme de degré un, c’est-à-dire celui dans lequel $x$ apparaît sans exposant. Ici, il est $54x$, et il contient un facteur $2x$ et deux facteurs $-3$. Le produit $(-3)\cdot(-3)=9$ est positif, donc le coefficient $54$ est positif.

Le coefficient $54$ est positif, tandis que la valeur de $54x$ dépend de $x$. Pour $x=-1$, par exemple, le terme est égal à $54\cdot(-1)=-54$. Le signe du coefficient et le signe de la valeur du terme sont donc deux faits distincts.

:::

## Carré d’une somme de trois termes

::::teorema{#trinomio titolo="Trois carrés et trois termes qui sont deux fois un produit"}

Pour $a,b,c\in\mathbb R$, l’identité suivante est conservée.

$$
\begin{aligned}
(a+b+c)^2&=a^2+b^2+c^2\\[6pt]
&\quad{}+2ab+2ac+2bc.
\end{aligned}
$$

L’expansion contient le carré de chacun des trois termes et le produit doublé de chacune des trois paires : $a$ avec $b$, $a$ avec $c$, $b$ avec $c$. Chaque paire donne deux produits égaux, par exemple $ab$ et $ba$, dont la somme est $2ab$.

Si un terme est négatif, il entre avec son signe dans chacune des deux paires qui le contiennent.

:::dimostrazione

Nous traitons $a+b$ comme un seul terme. Le trinôme $a+b+c$ est alors la somme des deux termes $(a+b)$ et $c$, et la formule pour le carré d’un binôme s’applique à cette somme.

$$
\begin{aligned}
\bigl((a+b)+c\bigr)^2
&=(a+b)^2+2(a+b)c+c^2\\[6pt]
&=a^2+2ab+b^2+2ac+2bc+c^2.
\end{aligned}
$$

Dans la deuxième étape $(a+b)^2=a^2+2ab+b^2$ est élargi avec la même formule. Le produit $2(a+b)c$ est calculé avec la loi distributive et donne $2ac+2bc$.

:::

::::

:::esempio{titolo="Les neuf régions et les paires"}

Lorsque $a$, $b$ et $c$ sont positifs, chaque côté d’un carré de côté $a+b+c$ est divisé en trois parties de longueurs $a$, $b$ et $c$. Les droites tirées des points de division forment une grille de trois droites et trois colonnes, c’est-à-dire neuf régions.

Les trois régions le long de la diagonale qui commence au coin inférieur gauche sont des carrés des zones $a^2$, $b^2$ et $c^2$. Les six autres sont rectangles. Le rectangle avec les mêmes côtés est remplacé par la colonne du rectangle : par exemple, les rectangles des zones $bc$ et $cb$ sont en position de changement et donnent ensemble le produit doublé $2bc$.

Avec $a=3$, $b=2$ et $c=1$, le côté est $6$ et l’aire est $6^2=36$. Les trois carrés ont des surfaces $9$, $4$ et $1$, avec la somme $14$. Les paires de rectangles ont des zones $6$ et $6$, $3$ et $3$, $2$ et $2$, avec la somme $22$. Nous retrouvons $14+22=36$.

::struttura{linee="0,0 6,0 6,6 0,6 0,0;3,0 3,6;5,0 5,6;0,3 6,3;0,5 6,5" poligoni="0,0 3,0 3,3 0,3;3,3 5,3 5,5 3,5;5,5 6,5 6,6 5,6" etichette="1.5,1.5,9;4,1.5,6;5.5,1.5,3;1.5,4,6;4,4,4;5.5,4,2;1.5,5.5,3;4,5.5,2;5.5,5.5,1;1.5,-0.46,3;4,-0.46,2;5.5,-0.46,1" riferimento=0 titolo="Les régions symétriques ont la même aire"}

:::

:::esempio{titolo="Doubles produits comportant un terme négatif"}

Dans $(x-y+2)^2$, les trois termes, pris avec leurs signes, sont $x$, $-y$ et $2$.

- Les carrés sont $x^2$, $(-y)^2=y^2$ et $2^2=4$.
- La paire $x$ et $-y$ donne $2\cdot x\cdot(-y)=-2xy$.
- La paire $x$ et $2$ donne $2\cdot x\cdot2=4x$.
- La paire $-y$ et $2$ donne $2\cdot(-y)\cdot2=-4y$.

$$
(x-y+2)^2=x^2+y^2+4-2xy+4x-4y.
$$

Le résultat est vérifié en réglant $y=x$. Le côté gauche donne $(x-x+2)^2=2^2=4$. Sur le côté droit $4x-4x=0$ et $x^2+x^2-2x^2=0$, donc $4$ reste.

:::

## Reconnaître et compléter un carré

:::osservazione{#riconoscimento titolo="Vérifier le double produit"}

Un **carré parfait** est un polynôme égal au carré d’un autre polynôme.

Deux vérifications permettent de déterminer si un trinôme est le carré d’un binôme.

1. Recherchez deux termes dont les carrés sont le premier et le dernier terme du trinôme.
2. Calculer le produit doublé des deux termes trouvés et le comparer au terme moyen, signe inclus.

Dans $9x^2-24x+16$ le premier terme est $9x^2=(3x)^2$ et le dernier est $16=4^2$. $(-4)^2$ est également égal à $16$, donc le deuxième terme du binôme est $4$ ou $-4$. Le carré $16$ fixe sa **valeur absolue**, c’est-à-dire le nombre sans son signe. Le signe est obtenu à partir du terme moyen. Avec $3x$ comme premier terme, le produit doublé est $2\cdot3x\cdot4=24x$ si $4$ est pris et $2\cdot3x\cdot(-4)=-24x$ si $-4$ est pris. Le terme moyen du trinôme est $-24x$, donc le second terme est $-4$ et

$$
9x^2-24x+16=(3x-4)^2.
$$

:::

::::teorema{#coefficienti titolo="Comparaison des coefficients au degré 2"}

Un polynôme de degré 2 dans $x$ a la forme $Ax^2+Bx+C$, où les nombres réels $A$, $B$ et $C$ sont le coefficient de $x^2$, le coefficient de $x$ et le terme constant.

Deux polynômes $Ax^2+Bx+C$ et $A'x^2+B'x+C'$ ont la même valeur pour chaque $x$ si et seulement s’ils ont les mêmes coefficients, c’est-à-dire $A=A'$, $B=B'$ et $C=C'$. La phrase « **si et seulement si** » combine deux énoncés : si les coefficients sont égaux, les valeurs sont égales pour chaque $x$ ; si les valeurs sont égales pour chaque $x$, les coefficients sont égaux.

Par conséquent, si deux expansions ont le même terme en $x^2$ et le même terme constant, le contrôle du coefficient intermédiaire suffit pour établir qu’elles sont liées par une identité.

:::dimostrazione

Soustraire le deuxième polynôme du premier. La différence est la $ux^2+vx+w$ polynomiale, où $u=A-A'$, $v=B-B'$ et $w=C-C'$.

Supposons que les deux polynômes aient la même valeur pour chaque $x$. Ensuite, la différence est nul pour chaque $x$, en particulier pour $x=0$, $x=1$ et $x=-1$.

- Pour $x=0$, la différence est de $w$, donc $w=0$.
- Pour $x=1$, la différence est de $u+v+w$. Comme $w=0$, nous avons $u+v=0$.
- Pour $x=-1$, la différence est de $u-v+w$. Comme $w=0$, nous avons $u-v=0$.

L’ajout des parités $u+v=0$ et $u-v=0$ donne $2u=0$, donc $u=0$. Ensuite, $u+v=0$ donne $v=0$. Les trois nombres $u$, $v$ et $w$ sont zéro, donc $A=A'$, $B=B'$ et $C=C'$.

Inversement, si les coefficients correspondants sont égaux, la différence est nulle pour chaque $x$.

:::

::::

:::esempio{titolo="Le terme manquant et son signe"}

Nous cherchons le nombre $c$ pour lequel $4x^2-12x+c$ est le carré d’un binôme. Le premier terme est $4x^2=(2x)^2$, donc le binomial a la forme $2x+b$, avec $b$ à déterminer. Son expansion est

$$
(2x+b)^2=4x^2+4bx+b^2.
$$

Le coefficient de $x$ est $4b$ dans l’expansion et $-12$ dans le trinôme. L’égalité $4b=-12$ donne $b=-3$. Le terme constant est alors $c=b^2=(-3)^2=9$, et $4x^2-12x+9=(2x-3)^2$.

Le $4x^2-6x+9$ trinôme a le même premier terme et le même terme constant que $(2x-3)^2$, alors que le coefficient moyen est $-6$ au lieu de $-12$. Par comparaison des coefficients, les deux polynômes sont différents. En effet, pour $x=1$, ils sont égaux à $4-6+9=7$ et $(2-3)^2=1$.

Dans le graphique, les deux courbes partagent le point avec $x=0$ et la hauteur $9$, le terme constant, et à $x=1$, elles sont à la hauteur $1$ et $7$.

::grafico{f="(2*x-3)^2;4*x^2-6*x+9" xmin=-0.5 xmax=2.7 ymin=-1 ymax=23 punti="1,1,pieno;1,7,pieno;0,9,pieno" segmenti="1,1,1,7" titolo="Les valeurs sont d’accord avec $x=0$ et l’évaluation avec $x=1$ distingue les expressions"}

:::

:::esempio{titolo="Deux signes possibles pour le coefficient"}

Nous cherchons les valeurs de $p$ pour lesquelles $16x^2+px+25$ est le carré d’un binôme. Le premier terme est $16x^2=(4x)^2$, donc $4x$ est pris comme le premier terme du binôme. Le second terme a le carré $25$, donc il est égal à $5$ ou $-5$.

- Avec $5$ le produit doublé est $2\cdot4x\cdot5=40x$, donc $p=40$ et le trinôme est $(4x+5)^2$.
- Avec $-5$ le produit doublé est $2\cdot4x\cdot(-5)=-40x$, donc $p=-40$ et le trinôme est $(4x-5)^2$.

Si le problème ne demande qu’un carré parfait, les deux valeurs sont des solutions.

Une expression **disparition** pour une valeur de $x$ lorsqu’elle est nul pour cette valeur. Si le problème demande également que le carré s’annule pour une valeur positive de $x$, il ne reste que $p=-40$. Le binomial $4x-5$ s’annule quand $4x=5$, c’est-à-dire pour $x=\dfrac54$, ce qui est positif. Le binomial $4x+5$ s’annule quand $4x=-5$, c’est-à-dire pour $x=-\dfrac54$, ce qui est négatif.

Lorsque le terme constant du trinôme est zéro, il n’y a qu’un seul choix. Le deuxième terme du binomial a carré zéro, donc il est zéro, et le produit doublé est zéro aussi. Par exemple, $16x^2+px$ est un carré seulement pour $p=0$.

:::

## Différences d’aires et produits numériques

:::esempio{#applicazioni titolo="Interprétation du double produit"}

Un carré a côté $x$, avec $x$ positif (dans les symboles $x>0$), et la surface $x^2$. Si le côté pousse par $3$, le nouveau carré a côté $x+3$ et la surface $(x+3)^2$. Dans la figure, le nouveau carré est fait du carré original et de trois régions ajoutées :

- deux bandes rectangulaires avec côtés $3$ et $x$, chacune de la surface $3x$ ;
- un coin carré de côté $3$, de la surface $9$.

L’augmentation de l’aire est la somme des trois régions, soit $3x+3x+9=6x+9$. Le terme $6x$ est le produit double $2\cdot x\cdot3$.

::struttura{linee="0,0 5,0 5,5 0,5 0,0" poligoni="5,0 8,0 8,5 5,5;0,5 5,5 5,8 0,8;5,5 8,5 8,8 5,8" etichette="2.5,-0.55,x;6.5,-0.55,3;-0.65,2.5,x;-0.65,6.5,3;6.5,2.5,3x;2.5,6.5,3x;6.5,6.5,9" riferimento=0 titolo="Les trois régions s’ajoutent à l’augmentation de l’aire $6x+9$"}

Dans le calcul $(x+3)^2-x^2=x^2+6x+9-x^2$ les termes $x^2$ et $-x^2$ ajoutent à zéro, donc une expression de degré un reste, c’est-à-dire un sans $x^2$.

Le côté original est trouvé à partir de l’augmentation de l’aire. Avec une augmentation de $51$ le côté $x$ satisfait l’égalité $6x+9=51$. La soustraction $9$ donne $6x=42$, et la division par $6$ donne $x=7$. Dans la deuxième droite de la formule, la flèche $\Longrightarrow$ est lue « alors ».

$$
\begin{aligned}
(x+3)^2-x^2&=6x+9,\\[6pt]
6x+9=51&\ \Longrightarrow\ x=7.
\end{aligned}
$$

Pour $x=7$, la nouvelle zone est $10^2=100$ et l’ancienne zone est $7^2=49$. La différence est de $100-49=51$, égale à l’augmentation donnée.

:::

:::esempio{titolo="Calcul avec un point médian commun"}

La **moyenne** de deux nombres est leur somme divisée par $2$. Pour les facteurs du produit $103\cdot97$, la moyenne est $\dfrac{103+97}{2}=100$. Chaque facteur est à la distance $3$ de la moyenne, parce que $103=100+3$ et $97=100-3$. Le produit est ensuite calculé avec la formule de la différence de temps-somme.

$$
103\cdot97=(100+3)(100-3)=100^2-3^2=10000-9=9991.
$$

Les facteurs de $105\cdot95$ ont également la moyenne $100$, avec la distance $5$. Le produit est égal à $100^2-5^2=10000-25=9975$.

Avec la même moyenne, une plus grande distance correspond à un carré plus grand à soustraire, donc à un produit plus petit. Les deux produits peuvent donc être commandés sans les calculer : $105\cdot95$ est plus petit que $103\cdot97$ parce que $5$ est plus grand que $3$.

Le graphique montre le même fait avec la moyenne $10$. Les facteurs sont $10+d$ et $10-d$, où $d$ est la distance de la moyenne, et le produit est $P=100-d^2$. Pour $d=3$, nous avons $13\cdot7=91$. Pour $d=5$, nous avons $15\cdot5=75$. La courbe tombe lorsque $d$ augmente à partir de zéro (dans les symboles $d\geq0$, qui est lu « $d$ plus ou moins zéro »).

::grafico{f="100-x^2" xmin=-0.5 xmax=6.4 ymin=60 ymax=104 punti="3,91,pieno;5,75,pieno" nomi="d,P" legenda="P=100-d^2" titolo="Pour les facteurs $10+d$ et $10-d$, le produit tombe à mesure que $d\geq0$ augmente"}

:::

:::attenzione{titolo="Facteurs à différentes distances"}

La formule $(a+b)(a-b)=a^2-b^2$ exige que les deux facteurs soient à la même distance $b$ du nombre $a$. Dans $201\cdot198$, les facteurs sont à des distances $1$ et $2$ de $200$, parce que $201=200+1$ et $198=200-2$. Les distances sont différentes, donc le produit $(200+1)(200-2)$ est calculé avec la loi distributive.

Les quatre produits sont $200\cdot200=40000$, $200\cdot(-2)=-400$, $1\cdot200=200$ et $1\cdot(-2)=-2$. Les deux produits mixtes $-400$ et $200$ ont la somme $-200$, ce qui n’est pas zéro. Le résultat est donc $40000-200-2=39798$. Les produits mélangés ne s’ajoutent à zéro que lorsque les deux distances sont égales.

:::

:::esempio{titolo="Aire à périmètre fixé"}

Le **périmètre** d’un rectangle est la somme des longueurs de ses quatre côtés, c’est-à-dire deux fois la somme de deux côtés adjacents. Un rectangle du périmètre $80\,\mathrm{cm}$ a donc deux côtés adjacents qui ajoutent à $\dfrac{80}{2}=40\,\mathrm{cm}$. La moyenne des deux côtés est $20\,\mathrm{cm}$.

Soit $d$ la distance de chaque côté de la moyenne. Les côtés mesurent $20+d$ et $20-d$ centimètres. Les deux longueurs sont positives lorsque $d$ est entre $0$ et $20$, avec $20$ exclu (dans les symboles $0\le d<20$). La surface du rectangle est le produit des côtés.

$$
(20+d)(20-d)=20^2-d^2=400-d^2.
$$

L’aire, en $\mathrm{cm^2}$, est $400$ moins le carré $d^2$, qui est positif ou zéro. La surface maximale est donc $400\,\mathrm{cm^2}$, et elle est obtenue pour $d=0$, c’est-à-dire lorsque les deux côtés mesurent $20\,\mathrm{cm}$. Chaque autre rectangle avec le même périmètre a une aire plus petite, et la différence par rapport à $400\,\mathrm{cm^2}$ est exactement $d^2$.

Le calcul fonctionne aussi en sens inverse, de l’aire aux côtés. Si l’aire est $384\,\mathrm{cm^2}$, alors $400-d^2=384$ donne $d^2=400-384=16$. $d$ étant positif ou zéro, $d=4$. Les côtés mesurent $20-4=16\,\mathrm{cm}$ et $20+4=24\,\mathrm{cm}$. Leur somme est $40\,\mathrm{cm}$ et leur produit est $16\cdot24=384\,\mathrm{cm^2}$.

Une zone supérieure à $400\,\mathrm{cm^2}$ nécessiterait une valeur négative de $d^2$, alors que le carré d’un nombre réel est positif ou nul.

:::

## Ajouter et soustraire des carrés apparentés

:::osservazione{#confronto-quadrati titolo="Termes qui s’annulent"}

Les carrés des binomiaux $x+b$ et $x-b$ sont $x^2+2bx+b^2$ et $x^2-2bx+b^2$. Les termes $x^2$ et $b^2$ sont égaux dans les deux extensions, tandis que les termes mixtes $2bx$ et $-2bx$ sont opposés. Dans la différence, les termes égaux annulent et $2bx-(-2bx)=4bx$ reste. En somme, les termes mixtes annulent et $2x^2+2b^2$ reste.

$$
\begin{aligned}
(x+b)^2-(x-b)^2&=4bx,\\[6pt]
(x+b)^2+(x-b)^2&=2x^2+2b^2.
\end{aligned}
$$

La première formule est également obtenue avec une seule identité, la différence de carrés, comme produit de la somme des deux binomiaux et de leur différence. La somme est $(x+b)+(x-b)=2x$ et la différence est $(x+b)-(x-b)=2b$, donc le produit est $2x\cdot2b=4bx$.

Deux quantités sont **proportionnelle** lorsque l’une est égale à l’autre multipliée par un nombre fixe. Avec $b$ fixe, la différence $4bx$ est $x$ multipliée par $4b$, donc elle est proportionnelle à $x$. Pour $b=3$, la différence est $12x$, ce qui équivaut à $12$ pour $x=1$ et $24$, deux fois plus, pour $x=2$.

Pour $b=3$, la somme est $2x^2+18$. Sa valeur reste la même lorsque la valeur $-x$ opposée est écrite à la place de $x$, parce que $(-x)^2=x^2$. Pour $x=2$ et pour $x=-2$, la somme est égale à $2\cdot4+18=26$.

Dans le graphique, la courbe est la somme, les deux points étant en hauteur $26$ et le point en hauteur $18$ étant en hauteur $x=0$. La droite est la différence $12x$, qui est égale à $24$ à $x=2$.

::grafico{f="2*x^2+18;12*x" xmin=-3.5 xmax=3.5 ymin=-26 ymax=48 punti="-2,26,pieno;2,26,pieno;2,24,pieno;0,18,pieno" titolo="Pour $b=3$, la somme correspond à des valeurs opposées de $x$"}

:::

:::esempio{titolo="Récupération des carrés de leur somme et de leur différence"}

Les valeurs de la somme et de la différence des deux carrés sont indiquées : $(x+b)^2+(x-b)^2=50$ et $(x+b)^2-(x-b)^2=30$. Nous cherchons les valeurs des deux carrés.

- Ajouter les deux parités, $(x-b)^2$ et $-(x-b)^2$ ajouter à zéro. Le résultat est deux fois le premier carré : $2(x+b)^2=50+30=80$, donc $(x+b)^2=40$.
- La soustraction de la deuxième égalité de la première donne deux fois la deuxième place : $2(x-b)^2=50-30=20$, donc $(x-b)^2=10$.

Les deux carrés sont égaux à $40$ et $10$.

Le calcul donne les valeurs des carrés et laisse les signes des binomiaux indéterminés. Deux nombres opposés ont le même carré, donc $x+b$ est l’un des deux nombres opposés avec le carré $40$, et les mêmes tient pour $x-b$ avec le carré $10$.

:::
