---
titolo: "Équations du premier degré"
sommario: "Choix de l’inconnue et mise en équation d’un problème. Détermination des valeurs admissibles et réduction à une forme simple par transformations équivalentes."
---

## Inconnue, ensemble de définition et transformations équivalentes

:::definizione{titolo="Équations et ensembles de solutions"}
Une **équation** est une égalité entre deux expressions contenant une lettre, généralement $x$, qui signifie qu’un nombre est trouvé. Cette lettre s’appelle la **inconnu**. L’expression à gauche du signe $=$ est le **côté** gauche et celle à droite est la partie droite. Dans $2x+3=11$ le côté gauche est $2x+3$ et le côté droit est $11$. La notation $2x$ signifie le produit $2\cdot x$.

Une **solution** est un nombre qui, substitué à $x$, donne aux deux côtés la même valeur. Le nombre $4$ est une solution de $2x+3=11$, car $2\cdot4+3=11$. Résoudre une équation signifie trouver toutes ses solutions. Ils forment l’**ensemble de solution**, écrit $S$. Pour l’équation ci-dessus, nous écrivons $S=\{4\}$. Si aucun nombre n’est une solution, nous écrivons $S=\varnothing$, où $\varnothing$ est le symbole du ensemble vide.

Une équation est **linéaire** (ou du premier degré) lorsque, une fois les calculs effectués, l’inconnu n’apparaît qu’un nombre multiplié, comme dans $2x+3=11$. Une équation linéaire ne contient pas $x^2$.

Avant de résoudre, nous spécifions l’**ensemble de définition** $D$, l’ensemble de valeurs dans lequel nous cherchons une solution et pour lequel les deux membres sont définis, c’est-à-dire, peut être calculé. La notation $x\in D$ se lit comme suit : « $x$ appartient à $D$ ». Le symbole $\mathbb R$ désigne l’ensemble des nombres réels, c’est-à-dire tous les nombres qui ont une place sur la droite graduée : les nombres entiers, les fractions et les nombres tels que $\sqrt2$. Par exemple, si $D=\mathbb R$, la valeur $\dfrac52$ résout $2x=5$, parce que $2\cdot\dfrac52=5$. Si seuls les entiers sont autorisés, la même équation n’a pas de solution, car $\dfrac52=2.5$ n’est pas un entier.
:::

::::teorema{#equivalenza titolo="Transformations réversibles"}
Deux équations sont **équivalent** si elles ont la même solution. Par exemple, $2x+3=11$ et $2x=8$ sont équivalents, car chacun a le nombre $4$ comme seule solution. Nous écrivons $2x+3=11\iff2x=8$, où le symbole $\iff$ est lu « si et seulement si ».

Dans un domaine fixe, une équation est transformée en équivalent d’une manière à deux, appelée **principes d’équivalence**.

- Premier principe : nous ajoutons la même expression aux deux côtés, à condition qu’elle soit définie dans tout ce domaine. Soustraire une expression est la même que d’ajouter son contraire, c’est-à-dire la même expression avec son signe changé : l’opposé de $3$ est $-3$.
- Deuxième principe : nous multiplions les deux côtés par le même nombre non nul. La division par $2$ est la même que la multiplication par $\dfrac12$.
:::dimostrazione
Écrire $H(x)$ pour l’expression qui est ajoutée et $c$ pour le nombre que nous multiplions par, avec $c\ne0$. Pour chaque $x\in D$, ajouter $H(x)$ à deux nombres égaux donne deux nombres égaux, donc ajouter $H(x)$ aux deux côtés préserve l’égalité. L’opération inverse soustrait $H(x)$. De même, le fait de multiplier les deux côtés par $c\ne0$ préserve l’égalité et de diviser par $c$ inverse l’étape.

Chaque transformation fonctionne dans les deux sens. Si les deux côtés étaient égaux à un peu $x$ après la transformation, l’étape inverse les rendrait égaux avant lui aussi. Ainsi, la transformation préserve également les valeurs auxquelles les deux côtés diffèrent, et les deux équations ont les mêmes solutions.
:::
::::

:::esempio{titolo="Effectuer la même opération sur les deux plateaux"}
Un équilibre à deux pans est le niveau lorsque les poids des deux pans sont égaux. Dans le diagramme, le plateau gauche porte deux boîtes identiques, marquées ensemble comme $2x$, et un poids de trois unités. Le plateau de droite porte onze unités. Le poids $x$ d’une boîte satisfait donc $2x+3=11$.

Nous enlevons trois unités de chaque poêle. Deux boîtes restent d’un côté et huit unités de l’autre, soit $2x=8$. La réduction des deux poids donne $x=4$, et en effet $2\cdot4+3=11$.

Enlever trois unités d’une seule casserole aurait perturbé l’équilibre, car les unités $8$ resteraient à gauche et $11$ à droite.

::grafico{xmin=-5.2 xmax=5.2 ymin=-0.45 ymax=3.75 assi=0 uguale=1 poligoni="0,1.48 -0.75,0 0.75,0;-4.2,1.28 -1.1,1.28 -1.28,1.04 -4.02,1.04;1.1,1.28 4.2,1.28 4.02,1.04 1.28,1.04;-3.92,1.28 -2.37,1.28 -2.37,2.01 -3.92,2.01;-2.16,1.28 -1.42,1.28 -1.42,1.82 -2.16,1.82;2.04,1.28 3.33,1.28 3.33,2.15 2.04,2.15" linee="-2.65,2.85 2.65,2.85;-2.65,2.85 -4.2,1.28;-2.65,2.85 -1.1,1.28;2.65,2.85 1.1,1.28;2.65,2.85 4.2,1.28;0,1.48 0,2.85" etichette="-3.35,1.54,2x;-1.98,1.46,3;2.48,1.57,11" titolo="La balance représente l’équation 2x + 3 = 11"}
:::

:::attenzione{titolo="Une étape qui perd des solutions"}
Un produit est nul quand au moins un de ses facteurs est nul. L’équation $x(x-2)=0$ a donc deux solutions : $x=0$, ce qui fait le premier facteur zéro, et $x=2$, ce qui fait le deuxième facteur zéro.

Dans $x(x-2)=0$, nous ne pouvons diviser par $x$ que lorsque $x\ne0$, car la division par zéro n’est pas définie. Après la division, nous serions laissés avec $x-2=0$, ce qui donne seulement $x=2$. L’équation originale a également la solution $x=0$. Pour le récupérer, nous vérifions le cas qui a été exclu avant de diviser.

De même, la multiplication d’une équation par zéro donne $0=0$ quel que soit son côté. $2x=5$ et $2x=7$ mènent à la même égalité $0=0$, de sorte que l’étape ne peut pas être inversée.
:::

:::osservazione{titolo="Le domaine fait partie de l’équation"}
La seule solution de $x=0$ est le nombre $0$. L’ajout de $\dfrac1x$ aux deux côtés donne

$$
x+\frac1x=\frac1x.
$$

La fraction $\dfrac1x$ n’est pas définie à $x=0$, car nous ne pouvons pas diviser par zéro. La nouvelle équation est donc définie uniquement pour $x\ne0$, et la valeur qui a résolu l’équation originale est maintenant exclue. Les deux équations ne sont pas équivalentes.

Une expression définie dans le domaine, comme $x-1$, ne pose aucun problème de ce genre. L’ajout de $x-1$ aux deux côtés de $x=0$ donne $2x-1=x-1$, et la soustraction de $x-1$ nous renvoie à $x=0$.
:::

## Forme standard et interprétation graphique

::::teorema{#lineari titolo="Réduction d’une équation à ax = b"}
Dans $5x+1$ le nombre $5$, qui multiplie l’inconnu, est le **coefficient** de $x$. Le nombre $1$, qui n’est pas multiplié par $x$, est le **terme constant**. Une expression de ce genre s’appelle **linéaire**.

Dans l’équation $5x+1=2x+7$, nous soustrayez $2x$ et $1$ des deux côtés et obtenons $3x=6$. Ici $3=5-2$ et $6=7-1$. La division par $3$ donne $x=2$, et en effet $5\cdot2+1=11$ et $2\cdot2+7=11$.

Avec des lettres, les quatre nombres sont écrits $\alpha$, $\beta$, $\gamma$, $\delta$ (les lettres grecques lisent alpha, bêta, gamma, delta). Une équation avec les côtés $\alpha x+\beta$ et $\gamma x+\delta$ se réduit à $ax=b$, où $a=\alpha-\gamma$ et $b=\delta-\beta$. La forme $ax=b$ est la **forme type** de l’équation. Si $a\ne0$, le seul candidat est $x=\dfrac ba$. Un candidat est la valeur produite par les calculs avant que le domaine n’ait été vérifié. C’est une solution si elle appartient au domaine.
:::dimostrazione
Soustraire $\gamma x$ et $\beta$ des deux côtés.

$$
\begin{aligned}
\alpha x+\beta&=\gamma x+\delta\\[6pt]
\alpha x-\gamma x+\beta&=\delta\\[6pt]
\alpha x-\gamma x&=\delta-\beta\\[6pt]
(\alpha-\gamma)x&=\delta-\beta.
\end{aligned}
$$

Dans la dernière droite $x$ a été pris en compte, ce qui donne $ax=b$. Lorsque la division $a\ne0$ par $a$ est autorisée par le deuxième principe d’équivalence et donne une seule équation $x=\dfrac ba$. Chaque étape conserve la solution. La formule couvre également $b=0$, qui donne $x=0$ si le coefficient est non nul.
:::
::::

:::esempio{titolo="Coordonnées verticales égales à l’intersection"}
Considérer $3x-2=x+4$. La soustraction de $x$ des deux côtés laisse $2x-2=4$. L’ajout de $2$ aux deux côtés laisse $2x=6$, donc $x=3$. La vérification dans l’équation originale donne $3\cdot3-2=7$ et $3+4=7$.

Dans le plan de coordonnées, chaque point comporte deux coordonnées : l’**abscisse** $x$, lue sur l’axe horizontal, et l’**ordonnée** $y$, lue sur l’axe vertical. Les graphiques de $y=3x-2$ et $y=x+4$ sont deux droites droites. Chaque point de chaque droite a comme coordonnées verticales la valeur du côté correspondant calculée à la coordonnée horizontale.

Les deux droites se croisent au point $P$ avec les coordonnées $(3,7)$. La coordonnée horizontale $3$ est la solution, et la coordonnée verticale $7$ est la valeur commune des deux côtés. Dans le diagramme, les deux segments commençant par $P$ atteignent les axes de $3$ et de $7$.

::grafico{f="3*x-2;x+4" xmin=-1 xmax=6 ymin=-4 ymax=15 punti="3,7,pieno,P" segmenti="3,0,3,7;0,7,3,7" titolo="En P la coordonnée horizontale est la solution et la coordonnée verticale est la valeur commune"}
:::

## Parenthèses et signes

:::esempio{#parentesi titolo="Développer le membre qui contient un facteur négatif"}
Par la propriété distributive, un nombre qui multiplie une somme multiplie chaque terme de la somme : $2(x+1)=2\cdot x+2\cdot1=2x+2$.

Pour résoudre $-3(2x-5)+4=2(x+1)+1$, le facteur $-3$ est distribué à $2x$ et à $-5$. Le produit avec $-5$ est positif, car le produit de deux nombres négatifs est positif : $(-3)\cdot(-5)=+15$. Sur la droite, le $2$ de l’extension est combiné avec la constante $1$.

$$
\begin{aligned}
-3(2x-5)+4&=2(x+1)+1\\[6pt]
-6x+15+4&=2x+2+1\\[6pt]
-6x+19&=2x+3\\[6pt]
16&=8x\\[6pt]
x&=2.
\end{aligned}
$$

La quatrième droite ajoute $6x$ et soustrait $3$ des deux côtés.

Lorsque $x=2$ est substitué dans l’équation originale, l’expression $2x-5$ est $-1$, et le côté gauche est $-3\cdot(-1)+4=7$. Sur la droite, $x+1$ est $3$ et la valeur est $2\cdot3+1=7$.

Dans les graphiques de $y=-6x+19$ et $y=2x+3$, le coefficient de $x$ est appelé **pente** de la droite. Avec une pente positive, la coordonnée verticale augmente avec la $x$ et avec une pente négative elle diminue. À gauche de l’intersection, le graphique du côté gauche est plus élevé parce que sa pente est négative et que l’autre droite a une pente positive. Par exemple, à $x=0$ les deux membres sont $19$ et $3$. À droite de l’intersection, l’ordre est inversé, et à $x=3$, il s’agit de $1$ et $9$.

::grafico{f="-6*x+19;2*x+3" xmin=-0.2 xmax=4.2 ymin=-6 ymax=20 punti="2,7,pieno" titolo="Les deux côtés ont la même valeur à x = 2 et l’ordre de commutation à travers ce point"}
:::

:::osservazione{titolo="Garder un groupe intact"}
Dans $4(x-3)=2(x-3)+10$, l’expression $x-3$ apparaît des deux côtés et est traitée comme un seul groupe. La soustraction de $2(x-3)$ des deux côtés laisse $2(x-3)=10$, car quatre groupes moins deux font deux groupes. La division par $2$ donne $x-3=5$, et l’ajout de $3$ donne $x=8$.

L’expansion des deux produits conduit à la même réponse, car $4x-12=2x-6+10$ donne $2x=16$. Dans la première méthode, les produits $4\cdot(-3)$ et $2\cdot(-3)$ n’apparaissent pas, il n’y a donc pas deux signes négatifs à vérifier dans les extensions.
:::

:::esempio{titolo="Soustraire toute l’expression entre parenthèses"}
Dans $11-[2(x+1)-3(x-2)]=17$, les crochets contiennent un groupe qui est soustrait dans son ensemble de $11$. Appeler la valeur de ce groupe $G$. L’équation devient $11-G=17$. La soustraction de $11$ des deux côtés donne $-G=6$, et le multiplicateur par $-1$ donne $G=-6$.

Élargir le groupe donne

$$
G=2x+2-3x+6=8-x,
$$

où $+6$ est le produit $(-3)\cdot(-2)$. Donc $8-x=-6$. La soustraction de $8$ donne $-x=-14$, et le multiplicateur par $-1$ donne $x=14$.

Pour vérifier, $2(x+1)$ est égal à $2\cdot15=30$ et $3(x-2)$ est égal à $3\cdot12=36$. Le groupe est égal à $30-36=-6$, donc il est négatif. Soustraire un nombre négatif est le même que d’ajouter son contraire : $11-(-6)=11+6=17$. Soustraire le groupe augmente donc la valeur de départ $11$ à $17$. Comme $G=-6$ a été écrit en premier, le signe du groupe est connu avant que $x$ ne soit calculé.
:::

## Dénominateurs et conditions d’existence<span id="dénominateurs-et-restrictions-de-domaine"></span>

::::teorema{#frazioni titolo="Éliminer les dénominateurs"}
Dans une fraction, le **numérateur** est le nombre, ou l’expression, au-dessus de la droite, et le **dénominateur** est celui au-dessous de la droite. Dans $\dfrac{x-1}{4}$, le numérateur est $x-1$ et le dénominateur est $4$. Un **fréquent multiple** de deux dénominateurs est un nombre divisible par les deux : $12$ et $24$ sont des multiples communs de $4$ et $6$. Le plus petit d’entre eux, ici $12$, est le **moins fréquent multiple**, abrégé en PPCM.

Nous pouvons multiplier les deux côtés par un multiple commun des dénominateurs quand il est défini et non nul à chaque $x$ dans le domaine original. Le résultat est une équation équivalente dans le même domaine, dans laquelle les fractions n’apparaissent plus.

Une équation avec l’inconnu dans un dénominateur est appelée une **équation rationnelle**. Une fraction avec le dénominateur zéro n’est pas définie. C’est pourquoi, dans une équation rationnelle, les valeurs de $x$ qui font un dénominateur zéro sont exclues du domaine. Les conditions qui les excluent, comme $x\ne-1$, sont les **restrictions de domaine**. Le domaine fait de tous les nombres réels sauf $-1$ est écrit $D=\mathbb R\setminus\{-1\}$.
:::dimostrazione
Ecrivez le multiple commun comme $M(x)$. À chaque valeur autorisée, $M(x)$ est un nombre non nul. La division par $M(x)$ inverse donc la multiplication par $M(x)$, comme dans le second principe d’équivalence. Pour les dénominateurs numériques, tout multiple commun positif fera. Pour les dénominateurs contenant l’inconnu, les valeurs qui les font zéro sont exclues en premier, et ces restrictions sont maintenues même après avoir multiplié les fractions.
:::
::::

:::esempio{titolo="Multiplier chaque terme"}
Dans $\dfrac{x-1}{4}-\dfrac{x+2}{6}=1$, les dénominateurs sont $4$ et $6$, et leur multiple le moins commun est $12$. Le facteur $12$ multiplie chaque terme de l’équation, y compris le terme $1$ à droite.

Comme $12\div4=3$ et $12\div6=2$, les deux fractions deviennent $3(x-1)$ et $2(x+2)$.

$$
\begin{aligned}
3(x-1)-2(x+2)&=12\\[6pt]
3x-3-2x-4&=12\\[6pt]
x-7&=12\\[6pt]
x&=19.
\end{aligned}
$$

Le signe moins devant la deuxième fraction s’applique aux deux termes de $2(x+2)$.

La vérification de l’équation originale avec $x=19$ donne $\dfrac{18}{4}-\dfrac{21}{6}=\dfrac92-\dfrac72=\dfrac22=1$.
:::

:::esempio{titolo="Une solution admissible et une valeur interdite"}
Dans $\dfrac{x-3}{x+1}=\dfrac13$, le dénominateur $x+1$ est nul à $x=-1$. Nous excluons $x=-1$ à la fois, donc le domaine est $D=\mathbb R\setminus\{-1\}$. Multiplier par le multiple commun $3(x+1)$ annule $x+1$ à gauche et $3$ à droite.

$$
\begin{aligned}
3(x-3)&=x+1\\[6pt]
3x-9&=x+1\\[6pt]
2x&=10\\[6pt]
x&=5.
\end{aligned}
$$

La troisième droite soustrait $x$ et ajoute $9$ des deux côtés. Le candidat $5$ est différent de $-1$, donc il appartient au domaine, et la substitution donne $\dfrac{5-3}{5+1}=\dfrac26=\dfrac13$. Le diagramme montre les deux valeurs sur la droite graduée.

::grafico{xmin=-3 xmax=7 ymin=-0.7 ymax=0.75 uguale=1 assi=0 vettori="-2.75,0,6.61,0" punti="-1,0,vuoto;5,0,pieno" etichette="-1.15,-0.34,−1;4.88,-0.34,5;6.7,0.13,x" titolo="Le cercle ouvert marque la valeur exclue et le point rempli marque la solution"}
:::

:::attenzione{titolo="Simplifier préserve le domaine original"}
Dans $\dfrac{x-3}{x-3}=0$, le dénominateur est nul à $x=3$, donc le domaine exclut $x=3$. A chaque autre valeur, la fraction divise un nombre non nul par elle-même, donc elle équivaut à $1$ pour chaque $x$ autorisé. Comme $1\ne0$, aucune valeur dans le domaine ne fait les deux côtés égaux. L’équation n’a donc pas de solution et $S=\varnothing$. Une équation sans solution est également appelée **impossible**.

Multiplier la même équation par $x-3$ donne $x-3=0$ et le candidat $x=3$, que le domaine exclut.

Le diagramme montre le côté gauche, c’est-à-dire la droite horizontale $y=1$ avec un point manquant à $x=3$, et le côté droit comme la droite $y=0$.

::grafico{f="1;0" xmin=-1 xmax=6 ymin=-0.75 ymax=1.85 punti="3,1,vuoto" titolo="Le côté gauche est égal à 1 sauf à x = 3 et n’a jamais atteint la hauteur zéro"}
:::

:::esempio{titolo="Produit en croix dans une proportion"}
Un **pourcentage** est une égalité entre deux rapports, c’est-à-dire entre deux fractions. La notation $x:4=8:2$ a la même signification que $\dfrac x4=\dfrac82$.

Dans $\dfrac{x}{x+2}=\dfrac34$, le dénominateur variable nécessite $x\ne-2$. Multiplier les deux côtés par $4(x+2)$ donne $4x=3(x+2)$, car $x+2$ annule à gauche et $4$ annule à droite. L’expansion donne $4x=3x+6$, et la soustraction $3x$ donne $x=6$. Cette étape est réversible dans le domaine autorisé, donc $x=6$ est le seul candidat. La vérification $\dfrac6{6+2}=\dfrac68=\dfrac34$ permet de vérifier que l’expression est définie, car le dénominateur $8$ est non nul et que les côtés sont égaux.

Le terme multiplication croisée décrit ce que produit cette multiplication, dans laquelle le numérateur de chaque fraction est multiplié par le dénominateur de l’autre. L’étape est justifiée une fois que les zéros des dénominateurs ont été exclus, car c’est seulement alors que le facteur $4(x+2)$ est non nul.
:::

## Une seule solution, aucune solution ou une identité

::::teorema{#classificazione titolo="Les trois résultats de la réduction"}
Trois équations déjà sous forme réduite montrent les trois résultats.

- $2x=6$ a la solution unique $x=3$. Une équation avec exactement une solution est appelée **déterminée**.
- $0x=5$ n’a pas de solution, car $0x$ est nul pour chaque $x$ et $0\ne5$. Une équation sans solutions s’appelle **impossible**.
- $0x=0$ est vrai pour chaque $x$. Une égalité qui est vraie à chaque valeur du domaine est appelée une **identité**.

En général, après des transformations équivalentes dans le domaine $D$, la forme $ax=b$ a au plus une solution si $a\ne0$. Si $a=0$ et $b\ne0$, il n’y a pas de solution. Si $a=b=0$, chaque élément de $D$ est une solution, l’équation est donc une identité dans $D$.
:::dimostrazione
Dans le premier cas, le seul candidat est $\dfrac ba$, qui résout l’équation s’il appartient à $D$. Si elle n’appartient pas à $D$, il n’y a pas de solutions. Lorsque $a=0$, le produit à gauche est zéro pour chaque $x$. Donc l’égalité $0=b$ est toujours fausse si $b\ne0$ et toujours vrai si $b=0$. L’équivalence ramène ces résultats à l’équation originale, qui a les mêmes solutions que la forme réduite.
:::
::::

:::esempio{titolo="Droites parallèles distinctes ou confondues"}
Dans $2(x+1)=2x+3$, l’expansion du côté gauche est $2x+2$. Les deux côtés ont le coefficient $2$ mais des termes constants différents. La soustraction de $2x$ laisse $2=3$, ce qui est faux, donc l’équation est impossible. Les droites correspondantes $y=2x+2$ et $y=2x+3$ ont la même pente et sont parallèles. Ils restent une unité à part verticale, parce que $(2x+3)-(2x+2)=1$ pour chaque $x$. Dans le premier diagramme, les points marqués ont la coordonnées horizontale $0$, où les côtés sont égaux à $2$ et $3$.

Dans $2(x+1)=2x+2$, le côté droit est égal à l’expansion de la gauche. Soustraire $2x+2$ laisse $0=0$, donc l’équation est une identité. Les droites coïncident, de sorte que les deux côtés ont la même valeur à chaque coordonnée horizontale. Dans le deuxième diagramme, les points marqués ont les coordonnées horizontales $-1$, $0$ et $1$, où les deux membres sont égaux à $0$, $2$ et $4$.

::grafico{f="2*x+2;2*x+3" xmin=-3.2 xmax=3 ymin=-4.5 ymax=8.8 punti="0,2,pieno;0,3,pieno" titolo="Les deux côtés d’une équation sans solution donnent des droites parallèles"}

::grafico{f="2*x+2" xmin=-3.2 xmax=3 ymin=-4.5 ymax=8.8 punti="-1,0,pieno;0,2,pieno;1,4,pieno" titolo="Dans une identité, une seule droite représente les deux membres"}
:::

:::osservazione{titolo="Deux solutions distinctes pour une équation à deux membres affines"}
Supposons qu’une égalité entre deux côtés linéaires tienne à deux valeurs différentes de $x$. La différence entre le côté gauche et le côté droit a la forme $ax-b$, et l’égalité tient exactement quand cette différence est zéro. La différence s’annule donc à deux points. L’affaire $a\ne0$ n’admettrait qu’un zéro, à savoir $x=\dfrac ba$. Donc $a=0$. La différence se réduit alors à $-b$, et comme il y a au moins une solution, nous devons aussi avoir $b=0$. L’égalité est une identité dans son domaine.

L’hypothèse que les côtés sont linéaires est nécessaire. L’équation $x^2=x$ contient $x^2$ et se maintient à $x=0$ et $x=1$, parce que $0^2=0$ et $1^2=1$. Ce n’est pas une identité, car chez $x=2$, nous obtenons $4\ne2$.
:::

## Équations avec un paramètre

:::esempio{#parametri titolo="Commencer par la valeur qui annule le coefficient"}
Un **paramètre** est une lettre qui représente un nombre fixe mais non spécifié.

Dans $mx+4=2x+1$, l’inconnu est $x$ et $m$ est un nombre fixe dont nous voulons étudier l’effet. La soustraction $2x$ et $4$ des deux côtés donne $mx-2x=-3$. La mise en mémoire de $x$ donne la forme réduite $(m-2)x=-3$. Le coefficient de $x$ est $m-2$, et il est nul lorsque $m=2$.

- Si $m=2$, nous obtenons $0x=-3$, sans solution.
- Si $m\ne2$, nous nous divisons par $m-2$ et la seule solution est $x=\dfrac{-3}{m-2}$.

Par exemple, si $m=1$, le coefficient est $-1$ et $-x=-3$ donne $x=3$. Les deux côtés originaux sont égaux à $1\cdot3+4=7$ et $2\cdot3+1=7$. La division par $m-2$ au début nous empêcherait de classer le cas $m=2$, car la division n’est autorisée que lorsque $m\ne2$.
:::

:::esempio{titolo="Un cas particulier où chaque valeur est une solution"}
Dans $(m-2)x=m-2$, le coefficient et le terme constant s’annulent à $m=2$. Cela donne $0x=0$ et chaque nombre réel résout l’équation. Si $m\ne2$, nous pouvons diviser par $m-2$ et obtenir $x=1$. Substituer $1$ donne $m-2$ des deux côtés pour chaque $m$, donc $x=1$ est une solution pour toute valeur du paramètre. La solution est unique seulement lorsque $m\ne2$.
:::

:::esempio{titolo="Choisir le paramètre qui donne une solution prescrite"}
Nous cherchons $m$ pour que $x=2$ résout $(m+1)x=3m-1$. Substituant la valeur prescrite, le côté gauche devient $(m+1)\cdot2=2m+2$. L’équation à résoudre devient $2m+2=3m-1$, dans laquelle la lettre à trouver est $m$. Soustraire $2m$ et ajouter $1$ des deux côtés donne $3=m$, c’est-à-dire $m=3$.

Avec ce paramètre, l’équation originale est $4x=8$, dont la seule solution est $x=2$. Pour le paramètre $m=-1$, nous obtenons $0x=-4$, sans solution.

A chaque étape, on ne trouve qu’une seule lettre. Dans la première substitution, $x$ est connu et $m$ est recherché. Dans le dernier contrôle $m$ est connu et $x$ est recherché.
:::

## Modélisation et contrôle des conditions du problème

:::esempio{#problemi titolo="Une solution algébrique doit être possible dans le contexte"}
Le **modèle** d’un problème est l’équation qui translaté ses données.

Un atelier facture $8$ euros pour s’inscrire et $3$ euros pour chaque activité. Si $n$ est le nombre d’activités, le coût est de $8+3n$ euros. Le nombre d’activités est $0$, $1$, $2$, $3$ et ainsi de suite, donc le domaine se compose des entiers non négatifs. Avec un total de $26$ euros, l’équation est $8+3n=26$. Soustraire $8$ donne $3n=18$, donc $n=6$. La vérification est $8+3\cdot6=26$.

Avec un total de $25$ euros, la même formule donne $3n=17$, c’est-à-dire $n=\dfrac{17}{3}$. C’est entre $5$ et $6$, parce que $3\cdot5=15$ et $3\cdot6=18$, mais seules des activités entières peuvent être achetées. Cinq activités coûtent $8+15=23$ euros et six coûts $26$ euros, donc il n’y a aucun moyen de dépenser exactement $25$ euros.

Dans le diagramme, l’axe horizontal indique $n$ et l’axe vertical indique le coût $C$. Les points remplis sont les coûts des activités $4$, $5$, $6$ et $7$. Le segment en hauteur $25$ répond à la droite au point ouvert, dont la coordonnée horizontale est $\dfrac{17}{3}$.

::grafico{xmin=3.25 xmax=7.55 ymin=17.2 ymax=32 assi=0 linee="3.65,18.25 7.3,18.25;3.65,18.25 3.65,31.25;3.65,18.95 7.25,29.75;4,18.12 4,18.38;5,18.12 5,18.38;6,18.12 6,18.38;7,18.12 7,18.38" segmenti="3.65,25,7.25,25" punti="4,20,pieno;5,23,pieno;6,26,pieno;7,29,pieno;5.666666667,25,vuoto" etichette="3.32,24.91,25;3.52,31.36,C;7.36,18.3,n;3.94,17.62,4;4.94,17.62,5;5.94,17.62,6;6.94,17.62,7" titolo="La droite pour le coût atteint 25 entre deux nombres autorisés"}
:::

:::esempio{titolo="Entiers consécutifs et parité"}
Deux entiers sont consécutifs lorsque le second est obtenu à partir du premier en ajoutant $1$, comme $9$ et $10$. Si $n$ est le plus petit de deux entiers consécutifs, l’autre est $n+1$ et leur somme est $n+(n+1)=2n+1$. Le fait d’exiger une somme de $19$ donne $2n+1=19$, donc $2n=18$ et $n=9$. Les entiers sont $9$ et $10$.

Une somme de $20$ donnerait $2n=19$, c’est-à-dire $n=\dfrac{19}{2}$, qui n’est pas un entier. Plus généralement, pour l’entier $n$ le nombre $2n$ est pair, car il est deux fois un entier. L’ajout de $1$ à un nombre pair donne un nombre impair, donc $2n+1$ est toujours impair. On peut donc exclure une somme paire avant même de résoudre le problème.
:::

:::esempio{titolo="La moyenne dans une équation"}
La **moyenne** de plusieurs nombres est leur somme divisée par le nombre de nombres qu’ils sont. La moyenne de trois nombres est $8$ et les deux premiers sont $5$ et $9$. Si $x$ est le troisième, l’équation est $\dfrac{5+9+x}{3}=8$. Multiplier par $3$ donne $14+x=24$, donc $x=10$. La vérification est $\dfrac{5+9+10}{3}=\dfrac{24}{3}=8$.
:::

:::esempio{titolo="Vérification lorsqu’un modèle est valide"}
Deux conteneurs contiennent initialement $3$ et $15$ litres. La première reçoit $2$ litres par minute et la seconde perd $1$ litres par minute. Alors que les deux flux continuent, après $t$ minutes, les volumes sont $3+2t$ et $15-t$. Les volumes sont égaux lorsque $3+2t=15-t$. Ajouter $t$ et soustraire $3$ donne $3t=12$, donc $t=4$. Les deux volumes sont de $3+2\cdot4=11$ litres et $15-4=11$ litres.

Si le premier contenant a une capacité de $10$ litres, il est plein lorsque $3+2t=10$, c’est-à-dire à $t=\dfrac72$. Son afflux s’arrête à cet instant, et à partir de là, l’expression $3+2t$ ne donne plus son volume. $t=4$ est alors en dehors de l’intervalle dans lequel les deux expressions s’appliquent, parce que $4>\dfrac72$.
:::

## Isoler une variable dans une formule

:::esempio{#formule titolo="Calculer la longueur d’un côté à partir du périmètre"}
Réorganiser une formule signifie isoler une autre lettre dans une formule connue, avec les mêmes étapes utilisées pour résoudre une équation.

Le périmètre $P$ d’un rectangle de largeur $b$ et de hauteur $h$ satisfait $P=2b+2h$. Si $P$ et $b$ sont connus, l’inconnu est $h$. Nous soustrayez $2b$ des deux côtés et nous diviseons par $2$.

$$
2h=P-2b,\qquad h=\frac P2-b.
$$

La moitié du périmètre, $\dfrac P2$, est appelée demi-périmètre et est la somme d’une largeur et d’une hauteur. Avec $P=30\,\mathrm{cm}$ et $b=6\,\mathrm{cm}$, le demi-périmètre est $15\,\mathrm{cm}$ et cela donne $h=15-6=9\,\mathrm{cm}$. Le périmètre calculé des deux côtés est de $2(6+9)=30$ centimètres.

Le modèle nécessite $b>0$ et $P>2b$, car la hauteur doit être positive. Si $P=2b$, la formule donne une hauteur de zéro, qui ne peut décrire un rectangle.

::grafico{xmin=-1.5 xmax=7.45 ymin=-1.03 ymax=10.28 uguale=1 assi=0 poligoni="0,0 6,0 6,9 0,9" etichette="2.8,-0.58,b;-0.75,4.4,h;2.29,9.45,6 cm;6.3,4.4,9 cm" titolo="Le demi-périmètre est la largeur plus la hauteur"}
:::

:::esempio{titolo="Trouver le temps d’une mesure"}
Un réservoir contient $V_0$ litres lorsqu’un robinet est ouvert. Le symbole $V_0$ est lu « V nought » et indique le volume initial. Le **débit** $q$ est le nombre de litres qui entrent chaque minute. Alors que le débit constant $q$ continue, $qt$ litres entrent en $t$ minutes et le volume au temps $t$ est $V=V_0+qt$, avec $t$ en minutes et $q$ en litres par minute. La différence $V-V_0$ mesure l’eau ajoutée. La soustraction de $V_0$ des deux côtés donne $V-V_0=qt$. Si $q>0$, nous nous divisons par $q$ et le temps nécessaire pour atteindre le volume $V$ est

$$
t=\frac{V-V_0}{q}.
$$

Pour $V_0=5$, $q=3$ et $V=17$, l’eau ajoutée est $17-5=12$ litres. Nous avons $t=\dfrac{12}{3}=4$ minutes et le chèque est $5+3\cdot4=17$. La division du volume final par le débit donnerait $\dfrac{17}{3}$ minutes, ce qui représente le temps nécessaire pour remplir le réservoir vide.

Si $q=0$, le volume reste à $V_0$ à chaque instant. Un volume différent de $V_0$ est inaccessible, tandis que le volume $V_0$ se produit à chaque instant et ne détermine donc pas un temps unique.
:::

:::osservazione{titolo="Variations proportionnelles"}
Dans $V=V_0+qt$, le rapport $\dfrac Vt$ dépend de $t$ si $V_0\ne0$. Avec $V_0=5$ et $q=3$, le rapport est égal à $8$ à $t=1$ et $\dfrac{11}{2}$ à $t=2$. Nous utilisons plutôt la différence entre deux mesures $V_1$ et $V_2$ faites aux moments $t_1$ et $t_2$. Les deux formules sont $V_1=V_0+qt_1$ et $V_2=V_0+qt_2$. La soustraction du premier du second élimine le terme $V_0$ et donne $V_2-V_1=q(t_2-t_1)$. Si les temps diffèrent, nous nous scindés par $t_2-t_1$, et la variation du volume divisée par le temps écoulé donne le débit $q$. Par exemple, une augmentation de $9$ litres en $3$ minutes signifie $\dfrac93=3$ litres par minute, quel que soit le volume initial. Le changement de volume est donc directement proportionnel au temps écoulé, c’est-à-dire que leur rapport est constant.

Une fois le débit connu, l’une ou l’autre mesure donne le volume initial, par exemple $V_0=V_1-qt_1$.
:::
