---
titolo: "Inéquations du premier degré"
sommario: "Résolution d’inéquations par transformations équivalentes et représentation des solutions par des intervalles. Applications à des problèmes de prix, de capacité et de nombres entiers."
---

Dans une inégalité linéaire, comme $2x+8>24$, la tâche consiste à trouver tous les nombres $x$ pour lesquels une expression est plus grande ou moins grande que l’autre. Ici la réponse est « tous les nombres supérieurs à $8$ », et elle est écrite comme un intervalle. Elle est résolue avec les transformations déjà utilisées pour les équations linéaires, et combiner les conditions qui se maintiennent ensemble sera utile pour les inégalités et les systèmes dans la deuxième année.

## Ordre et transformations équivalentes

::::teorema{#ordine titolo="Transformations qui préservent ou inversent l’ordre"}
Une **inégalité entre les nombres** est une comparaison de deux nombres, par exemple $3<5$. Les symboles $<$ (« moins que ») et $>$ (« plus que ») indiquent une comparaison **strict**, qui exclut l’égalité. Les symboles $\le$ (« inférieur ou égal à ») et $\ge$ (« supérieur ou égal à ») le permettent. Par exemple, $5<5$ est faux, alors que $5\le5$ est vrai.

Une **inégalité dans un inconnu** est une inégalité contenant une lettre $x$, appelée le **inconnu**, à la place d’un nombre qui n’est pas connu. Un exemple est $2x+8>24$. Les deux expressions de chaque côté du symbole sont les **côtés**, et la **direction** est la façon dont les points de symbole. Une **solution** est un nombre qui rend la comparaison vraie lorsqu’elle est mise en place à la place de $x$. Avec $x=9$ le résultat est $26>24$, ce qui est vrai, donc $9$ est une solution. Avec $x=7$ le résultat est $22>24$, ce qui est faux. La solution est indiquée par $S$. Les solutions sont recherchées dans un ensemble donné, l’**ensemble de définition**. Lorsque le texte ne le précise pas, le domaine est le ensemble $\mathbb R$ de **nombres réels**, c’est-à-dire les entiers, les fractions et tous les autres nombres décimaux.

Deux inégalités sont **équivalent** si elles ont la même solution. Le symbole $\iff$ entre deux inégalités est « est équivalent à ». Trois transformations conduisent d’une inégalité à une inégalité équivalente.

- L’ajout de la même expression aux deux côtés, ou la soustraction, préserve la direction. L’expression doit être définie dans tout le domaine, c’est-à-dire qu’elle doit avoir une valeur pour chaque nombre dans le domaine.
- La multiplication ou la division des deux côtés par la même constante positive préserve la direction. Une **constante** est un nombre qui ne dépend pas de $x$.
- Multiplier ou diviser les deux côtés par la même constante négative inverse la direction, c’est-à-dire que $<$ devient $>$ et $\le$ devient $\ge$, et vice versa. On le décrit également en disant que le signe de l’inégalité est inversé.

:::dimostrazione
Considérer la différence entre le côté droit et le côté gauche. Dire que $a<b$ est le même que dire que $b-a$ est positif.

Si le même nombre $d$ est ajouté aux deux côtés, la nouvelle différence est $(b+d)-(a+d)=b-a$. Il est resté le même, donc il est toujours positif et $a+d<b+d$.

Si les deux membres sont multipliés par le même nombre $k$, la nouvelle différence est $kb-ka=k(b-a)$, où $k$ a été pris comme facteur commun. Par la règle des signes, si $k>0$ le produit est positif, donc $ka<kb$ et la direction est préservée. Si $k<0$ le produit est négatif, donc $kb<ka$ et la direction est inversée.

Si les deux membres sont égaux, la différence est zéro et reste zéro après chaque opération. C’est pourquoi l’égalité permise par $\le$ et $\ge$ est également préservée.

Chaque transformation est annulée par son inverse, c’est-à-dire par l’ajout de $d$ en soustrayant $d$, et en multipliant par $k$ par le divisant par $k$, ce qui est défini parce que $k$ est non nul. La nouvelle inégalité ramène donc à l’origine, et les deux ont les mêmes solutions.
:::

::grafico{assi=0 xmin=-5.1 xmax=5.1 ymin=-1.8 ymax=1.77 vettori="-4.7,0.86,4.75,0.86;-4.7,-0.82,4.75,-0.82" punti="1,0.86,pieno;4,0.86,pieno;-1,-0.82,pieno;-4,-0.82,pieno" etichette="1,1.36,1;4,1.36,4;-1,-1.32,−1;-4,-1.32,−4;-2.9,1.36,Valeurs initiales;2.9,-1.32,Valeurs opposées" titolo="À partir de $1<4$, il s’ensuit que $-4<-1$. La plus grande valeur se déplace vers la gauche"}

Sur la droite graduée, le plus petit des deux nombres est celui qui se trouve plus loin à gauche. La droite inférieure montre les contraires de $1$ et $4$, obtenus en multipliant par $-1$. La plus petite est maintenant $-4$, donc la direction a été inversée.
::::

:::attenzione
Multiplier les deux côtés par zéro n’est pas une transformation équivalente. De $3<5$, ce qui est vrai, le résultat serait $0<0$, ce qui est faux. De $5\le3$, qui est faux, le résultat serait $0\le0$, qui est vrai. Après multiplication par zéro, l’inconnu disparaît, et la comparaison obtenue ne donne aucune information sur l’état initial.
:::

## Coefficient, borne et sens de l’inégalité

:::definizione{#coefficienti titolo="Déterminer la borne en isolant l’inconnue"}
Une inégalité est **linéaire**, ou **du premier degré**, lorsque $x$ n’apparaît que par un nombre, sans puissance comme $x^2$. Le nombre qui multiplie $x$ est son **coefficient**. **Termes similaires** sont les termes en $x$ pris ensemble et les nombres pris ensemble, et les collecter signifie les ajouter.

Déplacer tous les termes à gauche et collecter des termes semblables transforme une inégalité linéaire en une comparaison de $ax+b$ avec zéro, où $a$ et $b$ sont des nombres. Par exemple, soustraire $24$ des deux côtés transforme $2x+8>24$ en $2x-16>0$, avec $a=2$ et $b=-16$.

Si $a\ne0$, c’est-à-dire si $a$ est différent de zéro, la **Valeur limite** est le nombre $-\dfrac ba$, ce qui fait que $ax+b$ est nul et fait donc les deux côtés égaux. Dans l’exemple, la valeur limite est $-\dfrac{-16}{2}=8$. Il sépare les nombres qui sont des solutions des autres, et il est également appelé le **seuil**.

Pour trouver la solution, $x$ est isolé, c’est-à-dire que l’inégalité est transformée jusqu’à ce que $x$ se tienne seul d’un côté. La dernière étape est la division par le coefficient de $x$, qui préserve la direction si le coefficient est positif et l’inverse si le coefficient est négatif. De $2x>16$, diviser par $2$ donne $x>8$.

Le symbole d’inégalité détermine si la valeur limite est une solution. Avec $<$ et $>$, la valeur limite est exclue, et avec $\le$ et $\ge$ elle est incluse.
:::

:::esempio{titolo="Comparaison de deux expressions dans la même inconnue"}
La tâche est de trouver les nombres $x$ pour lesquels $2x+6>x+9$.

$$
\begin{aligned}
2x+6&>x+9,\\[6pt]
2x+6-x-6&>x+9-x-6,\\[6pt]
x&>3.
\end{aligned}
$$

L’expression $x+6$ a été soustraite des deux côtés, et la soustraction préserve la direction. À $x=3$, qui est la valeur limite, les deux membres sont égaux à $12$. À $x=4$, ils sont égaux à $14$ et $13$, et $14>13$ est vrai. À $x=2$, ils sont égaux à $10$ et $11$, et $10>11$ est faux.

::grafico{f="2*x+6;x+9" xmin=-0.4 xmax=6.3 ymin=4.9 ymax=20.2 nomi="x,y" legenda="y=2x+6;y=x+9" punti="3,12,pieno;4,14,pieno;4,13,pieno" segmenti="3,5,3,12;4,13,4,14" titolo="Les droites se rencontrent à $x=3$. À droite, la première expression est plus grande que la seconde"}

Chaque droite montre la valeur d’une des deux expressions. A droite de $3$ la droite $y=2x+6$ se trouve au-dessus de l’autre, ce qui correspond à $x>3$.

La tâche suivante consiste à trouver les nombres $x$ pour lesquels $-2x+1\le7$.

$$
\begin{aligned}
-2x+1&\le7,\\[6pt]
-2x&\le6,\\[6pt]
x&\ge-3.
\end{aligned}
$$

Le premier $1$ a été soustrait des deux côtés. Alors les deux côtés ont été divisés par $-2$, ce qui est négatif, donc $\le$ est devenu $\ge$. À $x=-3$ la gauche est égale à $7$, et $7\le7$ est vrai, donc la valeur limite est une solution. À $x=-4$, qui est inférieur à $-3$, le côté gauche est égal à $9$, et $9\le7$ est faux.
:::

::::teorema{#segno-lineare titolo="Le signe de part et d’autre de la borne"}
Le **signe** d’une expression indique si sa valeur est positive, négative ou nulle. Soit $r=-\dfrac ba$ la valeur limite de l’expression $ax+b$, avec $a\ne0$.

- Si $a$ est positif, $ax+b$ est négatif pour $x<r$, c’est-à-dire à gauche de la valeur limite, et positif pour $x>r$.
- Si $a$ est négatif, les deux signes changent.

Une fois la valeur limite trouvée, le signe est donc connu pour tous les nombres de chaque côté. Par exemple, $-2x+6$ a $a=-2$ et la valeur limite $r=3$, donc il est positif pour $x<3$ et négatif pour $x>3$.

:::dimostrazione
L’expression $ax+b$ est écrite comme un produit de deux facteurs dont les signes sont connus. La valeur limite fait l’expression zéro, c’est-à-dire $ar+b=0$, donc $b=-ar$. Substituer donne $ax+b=ax-ar=a(x-r)$. Le facteur $x-r$ est négatif pour $x<r$ et positif pour $x>r$. Par la règle des signes, si $a>0$ le produit $a(x-r)$ a le même signe que $x-r$, et si $a<0$ il a le signe opposé.
:::

| Signe de coefficient | $x<r$ | $x=r$ | $x>r$ |
| --- | --- | --- | --- |
| $a>0$ | $-$ | $0$ | $+$ |
| $a<0$ | $+$ | $0$ | $-$ |
::::

## Parenthèses et dénominateurs numériques<span id="termes-et-dénominateurs-numériques-groupés"></span>

:::esempio{#parentesi-e-frazioni titolo="Multiplier par un dénominateur commun positif"}
L’inégalité à résoudre est $\dfrac{-(2x-1)}3+\dfrac{x+5}6\ge1$. Le **plus faible fréquent multiple** (PPCM) des dénominateurs $3$ et $6$, c’est-à-dire le plus petit nombre divisible par les deux, est $6$. Multiplier les deux côtés par $6$, qui est positif, enlève les fractions et préserve la direction. Dans le premier terme $6:3=2$, le numérateur $-(2x-1)$ devient $-2(2x-1)$. Dans le second terme $6:6=1$ et le numérateur reste $x+5$.

$$
\begin{aligned}
-2(2x-1)+(x+5)&\ge6,\\[6pt]
-4x+2+x+5&\ge6,\\[6pt]
-3x+7&\ge6,\\[6pt]
-3x&\ge-1,\\[6pt]
x&\le\frac13.
\end{aligned}
$$

Dans la deuxième droite, les deux termes de $2x-1$ signe de changement parce qu’ils sont multipliés par le nombre négatif $-2$. Dans la troisième droite, des termes semblables ont été recueillis et dans la quatrième $7$ a été soustrait. Dans la dernière droite, les deux côtés ont été divisés par $-3$, ce qui est négatif, donc $\ge$ est devenu $\le$.

À $x=\dfrac13$ la somme originale est égale à $\dfrac19+\dfrac89=1$, donc la valeur limite est une solution.

Une autre approche ajoute les deux fractions en premier, donnant $\dfrac{7-3x}{6}\ge1$. Le dénominateur est positif, de sorte que la fraction est au moins $1$ lorsque le numérateur est au moins $6$, c’est-à-dire $7-3x\ge6$. C’est la troisième droite du calcul.
:::

:::osservazione
Une fraction avec un dénominateur négatif est réécrite en changeant le signe du numérateur et du dénominateur, parce que sa valeur reste alors la même. Par exemple, $\dfrac{3-2x}{-4}<2$ est équivalent à $\dfrac{2x-3}{4}<2$. Multiplier par $4$ donne $2x-3<8$. L’ajout de $3$ et la division par $2$ donnent $x<\dfrac{11}{2}$.

Une autre approche multiplie l’inégalité initiale par $-4$. La direction est inversée et le résultat est $3-2x>-8$. La soustraction $3$ donne $-2x>-11$. La division par $-2$ inverse une seconde fois la direction et donne à nouveau $x<\dfrac{11}{2}$. Deux retournements ramènent la direction à l’original.

À $x=\dfrac{11}{2}$ la fraction originale est égale à $\dfrac{-8}{-4}=2$. La comparaison $2<2$ est fausse, donc la valeur limite est exclue.
:::

:::esempio{#cambio-di-variabile titolo="Translater un intervalle par un changement de variable"}
La déclaration $3<10-2x\le7$ exige que $10-2x$ soit supérieur à $3$ et, en même temps, inférieur ou égal à $7$. Un **changement de variable** consiste à donner un nouveau nom à une expression. Ici $u=10-2x$, et l’exigence devient $3<u\le7$. De $u=10-2x$ il s’ensuit que $2x=10-u$, donc $x=\dfrac{10-u}{2}$.

- Pour $u=7$ le résultat est $x=\dfrac{10-7}{2}=\dfrac32$. La valeur $u=7$ est autorisée, donc $x=\dfrac32$ est incluse.
- Pour $u=3$ le résultat est $x=\dfrac{10-3}{2}=\dfrac72$. La valeur $u=3$ est exclue, donc $x=\dfrac72$ est exclue.

Lorsque $u$ augmente de $3$ à $7$, le numérateur $10-u$ diminue, de sorte que $x$ diminue de $\dfrac72$ à $\dfrac32$. C’est pourquoi l’ordre s’inverse. Les solutions sont les nombres avec $\dfrac32\le x<\dfrac72$, c’est-à-dire l’intervalle $\left[\dfrac32,\dfrac72\right)$, où $[$ marque un paramètre inclus et $)$ un paramètre exclu.

::grafico{assi=0 xmin=-0.7 xmax=8.2 ymin=-1.88 ymax=1.75 vettori="-0.25,0.88,7.9,0.88;-0.25,-0.84,7.9,-0.84" area="0.97;0.79;3;7|-0.75;-0.93;1.5;3.5" punti="3,0.88,vuoto;7,0.88,pieno;1.5,-0.84,pieno;3.5,-0.84,vuoto" etichette="0.36,1.31,u;3,1.31,3;7,1.31,7;0.36,-1.34,x;1.5,-1.34,3⁄2;3.5,-1.34,7⁄2" titolo="Le paramètre fermé pour $u$ devient le paramètre gauche pour $x$. Le point d’arrivée ouvert se déplace vers la droite"}

La droite supérieure montre les valeurs de $u$ et la droite inférieure les valeurs de $x$. Le cercle rempli, qui marque le point final inclus, est à droite pour $u$ et à gauche pour $x$.
:::

## Intervalles sur la droite réelle

:::definizione{#intervalli titolo="Bornes incluses ou exclues et intervalles non bornés"}
Sur la **droite graduée réel**, chaque point correspond à un nombre réel. Un **intervalle** est l’ensemble de tous les nombres réels entre deux nombres $a$ et $b$, avec $a<b$, appelé son **les paramètres**.

- $(a,b)$ contient les nombres $x$ avec $a<x<b$. Les paramètres sont exclus.
- $[a,b]$ contient les nombres $x$ avec $a\le x\le b$. Les paramètres sont inclus.
- $(a,b]$ contient les nombres $x$ avec $a<x\le b$. Seul $b$ est inclus. Dans $[a,b)$ seulement $a$ est inclus.

Un support carré marque un paramètre inclus, et un support rond marque un paramètre exclu. L’intervalle $(-1,2]$ contient, par exemple, $0$ et $2$, tandis que $-1$ et $3$ sont laissés de côté.

::grafico{assi=0 xmin=-2.8 xmax=4 ymin=-0.8 ymax=0.86 area="0.075;-0.075;-1;2" vettori="-2.45,0,3.65,0" punti="-1,0,vuoto;2,0,pieno" etichette="-1,-0.3,−1;2,-0.3,2;3.55,-0.3,x" titolo="L’intervalle $(-1,2]$ inclut $2$. Le cercle ouvert exclut $-1$"}

Un **demi-droite**, aussi appelé un rayon, est un intervalle qui n’a qu’un seul point d’arrêt et continue sans fin de l’autre côté. La condition $x\le-2$ est écrite $(-\infty,-2]$. Le symbole $\infty$ est lu « infini ». La notation $-\infty$ montre que l’intervalle s’étend vers la gauche sans première valeur. De même, $+\infty$ montre qu’il s’étend à droite, et $x>8$ est écrit $(8,+\infty)$ ou $(8,\infty)$. Un support rond est écrit à côté de $-\infty$ et $+\infty$, car ils ne sont pas des nombres et n’appartiennent pas à l’intervalle.

::grafico{assi=0 xmin=-6.2 xmax=1.9 ymin=-0.8 ymax=0.86 area="0.075;-0.075;-5.8;-2" vettori="-5.45,0,-5.98,0;-5.5,0,1.6,0" punti="-2,0,pieno" etichette="-2,-0.3,−2;1.5,-0.3,x" titolo="La partie en surbrillance comprend $-2$ et continue à gauche"}

Un ensemble contenant un seul numéro est écrit avec des accessoires, par exemple $\{2\}$. Il en résulte une liaison inférieure et une liaison supérieure coïncident et sont tous deux inclus, comme dans $x\ge2$ et $x\le2$. Si au moins une des deux comparaisons est stricte, comme dans $x>2$ et $x\le2$, aucun nombre ne satisfait les deux. Le ensemble sans éléments est appelé **ensemble vide** et est désigné par $\varnothing$.

Les **entiers** sont $\ldots,-2,-1,0,1,2,\ldots$ et leur ensemble est indiqué par $\mathbb Z$. La notation $x\in\mathbb Z$ se lit comme suit : « $x$ appartient à $\mathbb Z$ », tandis que $x\notin\mathbb Z$ se lit comme suit : « $x$ n’appartient pas à $\mathbb Z$ ». Les entiers avec $8<x\le14$ sont $9,10,11,12,13,14$. Il y en a $14-9+1=6$, car $14-9$ compte les étapes de $9$ à $14$ et $1$ est ajouté au nombre $9$.
:::

:::osservazione
Le **complément** d’un intervalle en $\mathbb R$ est l’ensemble des nombres réels qui n’appartiennent pas à l’intervalle. Le complément de $[-1,3)$ est $(-\infty,-1)\cup[3,+\infty)$. Le symbole $\cup$ est lu « union » et indique l’ensemble qui rassemble les nombres des deux demi-droites. Le paramètre $-1$ appartient à l’intervalle initial, donc il est exclu du complément. Le paramètre $3$ n’appartient pas à l’intervalle initial, il est donc inclus dans le complément. Chaque nombre réel appartient exactement à l’un des deux ensembles.

Le complément est également écrit $\mathbb R\setminus[-1,3)$, qui se lit comme suit : « $\mathbb R$ moins $[-1,3)$ ». Par exemple, $\mathbb R\setminus\{1\}$ est l’ensemble des nombres réels différents de $1$.
:::

## Conditions simultanées ou alternatives

::::teorema{#sistemi titolo="Intersection et réunion des ensembles de solutions"}
Soient $A$ et $B$ soient les ensembles de nombres qui satisfont à deux conditions, par exemple $A=[1,+\infty)$ pour $x\ge1$ et $B=(-\infty,4)$ pour $x<4$.

- L’**intersection** $A\cap B$ est l’ensemble des nombres qui appartiennent à la fois à $A$ et à $B$. Il contient les chiffres qui satisfont aux *deux* conditions.
- L’**Union européenne** $A\cup B$ est l’ensemble des nombres qui appartiennent à *au moins un* des $A$ et $B$. Il contient les numéros qui satisfont à au moins une condition.

Dans l’exemple, $2$ satisfait aux deux conditions et appartient à l’intersection. Le numéro $5$ ne satisfait que le premier, donc il appartient à l’union et non à l’intersection. Deux inégalités ou plus à satisfaire ensemble forment un **système**, et ses solutions sont l’intersection.

:::dimostrazione
Un nombre satisfait à la fois aux conditions lorsqu’il appartient à $A$ et à $B$, et c’est la définition de l’appartenance à $A\cap B$. Un nombre satisfait à au moins une condition lorsqu’il appartient à au moins une des deux catégories, $A$ et $B$, et c’est la définition de l’appartenance à $A\cup B$. Le même raisonnement s’applique à chaque paramètre.
:::
::::

:::esempio{titolo="Repérer les solutions communes sur trois droites graduées alignées"}
Les conditions $x\ge1$ et $x<4$ doivent être maintenues ensemble, de sorte que l’intersection $[1,+\infty)\cap(-\infty,4)=[1,4)$ est prise. Le paramètre $1$ satisfait $x\ge1$ et aussi $x<4$, donc il est inclus. Le critère $4$ satisfait à $x\ge1$ et ne satisfait pas à $x<4$, donc il est exclu.

::grafico{assi=0 xmin=-0.9 xmax=6.7 ymin=-0.55 ymax=3.4 vettori="-0.55,2.63,6.3,2.63;-0.55,1.57,6.3,1.57;-0.55,0.51,6.3,0.51" area="2.71;2.55;1;6.05|1.65;1.49;-0.5;4|0.59;0.43;1;4" punti="1,2.63,pieno;4,1.57,vuoto;1,0.51,pieno;4,0.51,vuoto" segmenti="1,0.51,1,2.63;4,0.51,4,1.57" etichette="1,0.07,1;4,0.07,4;2.5,0.93,Intersection" titolo="Les deux premières droites montrent les contraintes distinctes. Le troisième souligne leur partie commune"}

Un **double inégalité** est une courte façon d’écrire deux conditions simultanées. La déclaration $0\le4-2x<6$ nécessite $0\le4-2x$ et, en même temps, $4-2x<6$. Chaque opération est appliquée aux trois parties.

$$
\begin{aligned}
0\le4-2x&<6,\\[6pt]
-4\le-2x&<2,\\[6pt]
2\ge x&>-1.
\end{aligned}
$$

Le premier $4$ a été soustrait. Ensuite, les trois parties ont été divisées par $-2$, de sorte que les deux symboles ont été inversés. La dernière droite, écrite depuis la borne inférieure jusqu’à la borne supérieure, est $-1<x\le2$. À $x=2$ le résultat est $4-2x=0$, une valeur autorisée, donc $2$ est inclus. À $x=-1$ le résultat est $4-2x=6$, une valeur exclue, donc $-1$ est exclu.
:::

:::osservazione
Dans une intersection comme celle entre $x\ge1$ et $x<4$, une condition fixe la borne inférieure et l’autre la borne supérieure. Si la borne inférieure est supérieure à la borne supérieure, comme dans $x\ge5$ et $x<4$, aucun nombre ne satisfait aux deux conditions. Si les deux limites coïncident, cette valeur est cochée directement.

Par exemple, dans $[-2,1]\cap[1,4)$, les nombres inférieurs à $1$ sont exclus par le deuxième intervalle et les nombres supérieurs à $1$ par le premier. Le numéro $1$ appartient aux deux, donc l’intersection est $\{1\}$. Avec $[-2,1)$ à la place de $[-2,1]$, le nombre $1$ est également exclu et l’intersection est $\varnothing$.
:::

:::esempio{titolo="Solutions autorisées par au moins une condition"}
Le mot « ou » entre deux conditions exige au moins l’une d’entre elles, donc l’union est prise. Les conditions $x<-3$ ou $x\ge2$ donnent $(-\infty,-3)\cup[2,+\infty)$. Le nombre $0$ est exclu, car $0<-3$ et $0\ge2$ sont tous deux faux.

::grafico{assi=0 xmin=-6.2 xmax=5.3 ymin=-0.8 ymax=0.88 vettori="-5.42,0,-5.98,0;-5.5,0,4.95,0" area="0.075;-0.075;-5.8;-3|0.075;-0.075;2;4.72" punti="-3,0,vuoto;2,0,pieno" etichette="-3,-0.32,−3;2,-0.32,2;4.85,-0.32,x" titolo="La réunion contient deux demi-droites distinctes. Les valeurs entre $-3$ et $2$ sont exclues"}

Lorsque deux intervalles ont un point d’arrêt en commun, ce point d’arrêt appartient à l’union si au moins un des deux l’inclut. Dans $(-\infty,1)\cup[1,4)$ le nombre $1$ est inclus par le deuxième intervalle, de sorte que l’union est $(-\infty,4)$. Dans $(-\infty,1)\cup(1,+\infty)$ aucun des intervalles ne comprend $1$, donc l’union est $\mathbb R\setminus\{1\}$.
:::

## Coefficient nul et paramètres

:::osservazione{#casi titolo="Quand il ne reste que des constantes"}
Dans certaines inégalités, la collecte de termes similaires annule les termes de $x$. Une comparaison de deux nombres reste alors, vrai ou faux sans dépendre de $x$.

- De $2x+1<2x+4$, soustrayant $2x$ des deux côtés, il en reste $1<4$. La comparaison est vraie, donc chaque $x$ dans le domaine est une solution. L’inégalité est dite **toujours vrai** et, si le domaine est $\mathbb R$, la solution est écrite $S=\mathbb R$.
- De $3x+5\le3x+2$, soustrayant $3x$ laisse $5\le2$. La comparaison est fausse, donc pas de $x$ est une solution et $S=\varnothing$. L’inégalité est dite **impossible**.
- Si $0\le0$ reste la comparaison est vraie, alors que si $0<0$ reste, elle est fausse.

Dans ces cas, le coefficient de $x$ après collecte des termes est de $0$ et il n’y a pas de valeur limite. Le domaine original détermine encore quels sont les nombres qui sont des solutions. Si $x$ compte des objets, les solutions de $2x+1<2x+4$ ne sont que $0,1,2,\ldots$
:::

:::esempio{titolo="Un coefficient dont le signe doit être déterminé"}
Un **paramètre** est une lettre qui représente un nombre fixe mais non spécifié, et la solution dépend de sa valeur. Dans l’inégalité $a(x-2)\le0$ l’inconnu est $x$ et le paramètre est $a$. Pour isoler $x$, les deux membres sont divisés par $a$, et l’effet sur la direction dépend du signe de $a$.

- Si $a>0$, la division conserve la direction. Le résultat est $x-2\le0$, c’est-à-dire $x\le2$.
- Si $a<0$, la division inverse la direction. Le résultat est $x-2\ge0$, c’est-à-dire $x\ge2$.
- Si la division $a=0$ par $a$ n’est pas définie. L’inégalité est $0\cdot(x-2)\le0$, c’est-à-dire $0\le0$, donc chaque nombre réel est une solution.

Dans les trois cas, $x=2$ est une solution, car $a\cdot(2-2)=0$ et $0\le0$ est vrai. Avec la comparaison stricte $a(x-2)<0$, le cas $a=0$ laisserait $0<0$, ce qui est faux, et la solution serait vide.
:::

:::esempio{titolo="Trouver un paramètre qui rend la contrainte vraie pour chaque nombre réel"}
Une **contrainte** est une condition à remplir. La tâche consiste à trouver les valeurs du paramètre $b$ pour lequel la contrainte $(b-3)x\le3$ est vraie pour *chaque* nombre réel $x$.

Pour $b=3$ le côté gauche est $0\cdot x=0$ pour chaque $x$, et $0\le3$ est vrai. La valeur $b=3$ répond donc à la prescription.

Pour $b\ne3$, le nombre $b-3$ est non nul, et le choix est $x=\dfrac4{b-3}$. Avec ce $x$, le côté gauche est égal à $(b-3)\cdot\dfrac{4}{b-3}=4$, et $4\le3$ est faux. Par exemple, avec $b=5$ la contrainte est $2x\le3$ et le nombre choisi est $x=2$.

Un seul nombre $x$ qui fait la comparaison fausse suffit pour exclure cette valeur de $b$, car l’exigence concerne chaque $x$. La seule valeur qui satisfait à cette exigence est donc $b=3$.
:::

## Comparer deux tarifs

:::esempio{#confronto-di-tariffe titolo="Frais fixes, consommation et égalité des coûts"}
Pour imprimer des copies $n$, le forfait A facture un montant fixe de $5$ euros plus $3$ euros par copie, ce qui lui coûte $5+3n$ euros. Le plan B facture un montant fixe de $11$ euros plus $2$ euros par exemplaire, donc il coûte $11+2n$ euros. Le nombre $n$ compte des copies, donc c’est un entier positif.

La phrase « A coûte moins que B » se translaté par $5+3n<11+2n$. La soustraction de $5+2n$ des deux côtés donne $n<6$. Les nombres entiers positifs inférieurs à $6$ sont $1,2,3,4,5$, donc A coûte moins cher pour les commandes de un à cinq exemplaires.

::grafico{f="5+3*x;11+2*x" xmin=-0.5 xmax=9.7 ymin=3.2 ymax=34 nomi="n,C" legenda="A;B" punti="1,8,pieno;5,20,pieno;6,23,pieno;7,25,pieno" segmenti="6,3.5,6,23" titolo="Les deux plans coûtent 23 euros à six exemplaires. En dessous de ce point A est moins cher"}

L’axe horizontal indique le nombre d’exemplaires $n$ et l’axe vertical le coût $C$ en euros.

La valeur limite $n=6$ est le **point de rentabilité**, c’est-à-dire le nombre d’exemplaires auxquels les deux plans ont le même coût, $5+3\cdot6=11+2\cdot6=23$ euros. À $n=5$, A coûte $20$ euros et B coûte $21$ euros. À $n=7$, A coûte $26$ euros et B coûte $25$ euros. La charge fixe inférieure, $5$ euros contre $11$, fait un coût moindre pour les petites commandes. Chaque copie supplémentaire coûte $3$ euros avec A et $2$ avec B, donc l’avantage de A rétrécit de $1$ euros par copie, et au-delà de six copies B coûte moins.
:::

## Seuils et nombres entiers

:::esempio{#problemi titolo="Vérifier les maximums et les minimums dans les entiers"}
Lorsque l’inconnu compte des objets, l’inégalité est résolue sur les nombres réels et alors seules les solutions entières sont conservées. Dans le texte d’un problème, « au plus » correspond à $\le$, « au moins » à $\ge$, « plus que » à $>$ et « moins que » à $<$.

Un colis peut peser au maximum $41\,\mathrm{kg}$ (kilogrammes). Son emballage pèse $4\,\mathrm{kg}$ et chaque article pèse $3.5\,\mathrm{kg}$. Si $n$ est le nombre d’articles, le colis pèse $4+3.5n$ kilogrammes et il y a deux conditions.

$$
\begin{cases}
n\in\{0,1,2,\ldots\}\\
4+3.5n\le41
\end{cases}
$$

La soustraction $4$ donne $3.5n\le37$. La division par $3.5$ donne $n\le\dfrac{37}{3.5}=\dfrac{74}{7}$. Comme $7\cdot10=70$ et $7\cdot11=77$, ce nombre se situe entre $10$ et $11$. Au plus dix éléments sont donc en bon état. Avec dix articles, le colis pèse $39\,\mathrm{kg}$, et avec onze il pèse $42.5\,\mathrm{kg}$.

Une commande nécessite plus de crayons $20$ et au plus de crayons $36$, en paquets complets de $4$. Si $n$ est le nombre de paquets, la contrainte est $20<4n\le36$. La division des trois parties par $4$ donne $5<n\le9$. Puisque les paquets de nombres $n$ sont exactement $6,7,8,9$. Le minimum est de $6$, car cinq paquets contiennent exactement des crayons $20$. Le maximum est de $9$, car neuf paquets contiennent $36$.

::grafico{assi=0 xmin=3.2 xmax=10.8 ymin=-0.95 ymax=1.44 vettori="3.5,0,10.5,0" area="0.075;-0.075;5;9" punti="5,0,vuoto;6,0,pieno;7,0,pieno;8,0,pieno;9,0,pieno" etichette="5,-0.36,5;6,-0.36,6;7,-0.36,7;8,-0.36,8;9,-0.36,9;10.38,-0.36,n" titolo="L’intervalle surligné contient les solutions réelles. Les points remplis indiquent le nombre de paquets autorisé"}

Un maximum ou un minimum est vérifié en remplaçant le nombre entier trouvé et le nombre entier voisin. Lorsque la valeur limite est déjà un entier, le symbole d’inégalité détermine si elle est permise. Par exemple, $n<9$ permet au plus $8$, tandis que $n\le9$ permet également $9$. Lorsque la valeur limite n’est pas un entier et qu’un minimum est recherché, le premier entier autorisé est celui juste après. Pour avoir au moins des crayons $45$ la condition est $4n\ge45$, c’est-à-dire $n\ge11.25$, et le minimum est $12$.
:::

:::esempio{titolo="Vérifier un budget et une limite de capacité ensemble"}
Un atelier a besoin d’un groupe d’au moins quatre participants. L’atelier a six places. Le coût est un $6$ euros fixe plus $4$ euros par personne, et le **Budget**, qui est, la plus grande somme qui peut être dépensée, est $34$ euros. Si $n$ est le nombre de participants, les trois conditions sont réunies.

$$
\begin{cases}
n\ge4\\
n\le6\\
6+4n\le34
\end{cases}
$$

Dans la troisième condition, soustraire $6$ et diviser par $4$ donne $n\le7$. Chaque nombre qui satisfait $n\le6$ satisfait également $n\le7$, de sorte que la borne supérieure plus serrée est celle définie par le nombre de places. Il reste $4\le n\le6$, et les groupes autorisés ont quatre, cinq ou six personnes. Sept personnes coûteraient $6+4\cdot7=34$ euros et seraient dans le budget, mais elles auraient besoin d’une place supplémentaire.
:::

:::esempio{titolo="Compter les accroissements à partir du premier terme"}
Une activité récompense $5$ points au premier tour et, à chaque tour suivant, $3$ points de plus que dans le précédent. Les scores des premiers tours sont $5$, $8$, $11$, $14$. Une **augmentation** est une augmentation de $3$ points. Dans le second tour il y a un incrément, dans le troisième il y en a deux, et dans le tour $n$ il y a $n-1$, car le premier tour commence déjà à $5$. Le score au tour $n$, pour un entier $n$, est donc $5+3(n-1)$.

La phrase « le score dépasse $20$ » se translaté par $5+3(n-1)>20$.

$$
\begin{aligned}
5+3(n-1)&>20,\\[6pt]
3(n-1)&>15,\\[6pt]
n-1&>5,\\[6pt]
n&>6.
\end{aligned}
$$

La première $5$ a été soustraite, puis les deux côtés ont été divisés par $3$, et enfin $1$ a été ajouté. Le sixième tour donne $5+3\cdot5=20$ points, qui ne dépassent pas $20$. Le septième donne $23$, donc le septième est le premier tour qui satisfait la condition.
:::
