---
titolo: "Équations du second degré"
sommario: "Utiliser le discriminant, les formules de résolution et les relations de Viète. Tenir compte des conditions de définition et choisir les racines qui répondent au problème posé."
---

## Forme standard et signification des racines

:::definizione{#forma titolo="Coefficients et solutions"}
Une **équation du second degré** (une équation du second degré) est une équation dans laquelle le $x$ inconnu apparaît au carré et sans plus de puissance. Après les calculs, il se réduit toujours à **forme type**
$$
ax^2+bx+c=0\qquad\text{avec } a\ne0,
$$
où $a$, $b$, $c$ sont des nombres réels appelés **coefficients** :

- $a$ est le coefficient de $x^2$, également appelé le coefficient de tête ;
- $b$ est le coefficient de $x$, appelé coefficient linéaire ;
- $c$ est le terme constant, c’est-à-dire le nombre qui ne multiplie pas l’inconnu.

La condition $a\ne0$ est nécessaire parce que avec $a=0$, le terme $x^2$ disparaît et l’équation devient linéaire (premier degré). Le côté gauche $ax^2+bx+c$ est un polynôme de degré deux ; quand il a trois termes, il est également appelé un trinôme.

Pour identifier $a$, $b$ et $c$, étendre les produits, apporter tous les termes à gauche (à gauche du signe égal), et ajouter les termes du même degré. Le signe fait partie du coefficient : en $x^2-7=0$, nous avons $a=1$, $b=0$, $c=-7$. Un terme manquant a donc le coefficient zéro. Si les termes en $x^2$ annulent, le degré est déterminé après l’annulation. Par exemple, $(x+1)^2=x^2+3$ devient $x^2+2x+1=x^2+3$, c’est-à-dire $2x-2=0$, qui est linéaire.

Une vraie **racine** (ou solution) est une valeur de $x$ pour laquelle le polynôme est nul. Les solutions sont collectées dans le ensemble de solutions, écrit $S=\{\ldots\}$ ; s’il n’y en a pas, nous écrivons $S=\varnothing$ (le ensemble vide). Deux équations avec les mêmes solutions s’appellent **équivalent**, et entre elles nous écrivons le symbole $\iff$, lire « est équivalent à ». Si l’équation provient d’une fraction ou d’un problème dans lequel les mesures ont des contraintes, la valeur doit aussi appartenir au domaine original, c’est-à-dire à l’ensemble de valeurs de $x$ pour lequel l’équation de départ a un sens.
:::

:::esempio{titolo="Interpréter une équation comme l’intersection de deux courbes"}
Pour $x(x+1)=12$, étendre le produit et soustraire $12$ des deux côtés :
$$
x^2+x=12\iff x^2+x-12=0,
$$
avec $a=1$, $b=1$ et $c=-12$. Comme $(x+4)(x-3)=x^2+x-12$, les racines sont $-4$ et $3$ : en effet $(-4)\cdot(-3)=12$ et $3\cdot4=12$.

Pour un point du plan, la coordonnée horizontale est appelée la coordonnée $x$ et la coordonnée verticale la coordonnée $y$. Le graphique de $y=x^2+x$ est une courbe en U appelée **Parabole** ; le graphique de $y=12$ est une droite horizontale. Aux intersections, les coordonnées verticales sont égales à $12$ et les coordonnées horizontales de ces points sont $-4$ et $3$. L’équation réduite soustrait $12$ de chaque coordonnée verticale du premier graphique, de sorte qu’à ces mêmes points, le $x^2+x-12$ polynôme est nul. Les solutions peuvent donc aussi être lues comme les zéros du nouveau polynôme.

::grafico{f="x^2+x;12" legenda="y=x^2+x;y=12" xmin=-5 xmax=4 ymin=-2 ymax=17 punti="-4,12,pieno;3,12,pieno" segmenti="-4,0,-4,12;3,0,3,12" titolo="Les solutions −4 et 3 sont les abscisses des points d’intersection"}
:::

## Équations du second degré incomplètes<span id="quadratics-avec-un-terme-manquant"></span>

::::teorema{#incomplete titolo="Utilisation du terme manquant"}
Une équation du second degré avec un terme manquant peut être résolue sans la formule.

- Si $b=0$ (il n’y a pas de terme dans $x$), l’équation est appelée **pure**. De $ax^2+c=0$ nous obtenons $x^2=-\dfrac ca$.
- Si $c=0$ (il n’y a pas de terme constant), l’équation est appelée une équation **sans terme constant**. La factorisation de $x$ donne $x(ax+b)=0$.
:::dimostrazione
Une équation pure. Soustraire $c$ et diviser par $a$, qui est non nul, pour obtenir $x^2=-\dfrac ca$. Noter la droite par $u$. La racine carrée $\sqrt u$ d’un nombre $u>0$ est le nombre positif dont le carré est $u$.

- Si $u>0$, les racines sont $\sqrt u$ et $-\sqrt u$, car les deux carrés sont égaux à $u$. En bref, nous écrivons $x=\pm\sqrt u$ (« plus ou moins racine $u$ »).
- Si $u=0$, la seule valeur est zéro.
- Si $u<0$, il n’y a pas de vraies racines, parce que le carré d’un nombre réel n’est jamais négatif.

Équation sans terme constant. Par la **règle du produit nul**, un produit de nombres réels est zéro exactement quand au moins un facteur est zéro. Il ressort donc de $x(ax+b)=0$ que $x=0$ ou $ax+b=0$. La deuxième équation donne $ax=-b$, c’est-à-dire $x=-\dfrac ba$. Si $b=0$ aussi, les deux valeurs coïncident.
:::
::::

:::esempio{titolo="Racines opposées et vérification exacte"}
De $3x^2=18$, divisez par $3$ pour obtenir $x^2=6$, donc $x=\pm\sqrt6$. Les deux racines sont opposées, c’est-à-dire qu’elles ont la même valeur absolue et des signes différents ; la valeur absolue $|x|$ est la distance de $x$ de zéro. Comme $\sqrt{x^2}=|x|$, $x^2=6$ il s’ensuit que $|x|=\sqrt6$.

Pour trouver où ils se trouvent, comparez $6$ avec les carrés $2^2=4$ et $3^2=9$. Comme $4<6<9$, la valeur absolue de chaque racine est entre $2$ et $3$. Substituer l’une ou l’autre racine à l’équation originale donne $3(\pm\sqrt6)^2=3\cdot6=18$. Le signe moins donne la deuxième solution : sur le graphique, les deux points sont symétriques sur l’axe vertical. Une valeur arrondie telle que $2.45$ aide à placer les racines sur le graphique ; le contrôle exact utilise le radical $\sqrt6$.

::grafico{f="3*x^2;18" legenda="y=3x^2;y=18" xmin=-3.2 xmax=3.2 ymin=-2 ymax=24 punti="-2.449489743,18,pieno;2.449489743,18,pieno" titolo="Les coordonnées horizontales sont opposées et ont le même carré"}
:::

:::esempio{titolo="Garder zéro comme racine"}
Dans $3x^2+2x=0$ les deux termes partagent le facteur $x$. La factorisation de $x$ donne $x(3x+2)=0$. Par la propriété de produit zéro, $x=0$ ou $3x+2=0$, qui est $x=-\dfrac23$. Les racines distinctes sont donc $0$ et $-\dfrac23$.

La division par $x$ au début n’est valable que pour $x\ne0$, et le cas exclu est lui-même une solution ; par conséquent, la division ne donnerait que $-\dfrac23$. Le graphique de $y=3x^2+2x$ correspond à l’axe horizontal en deux points. À l’origine, le premier facteur $x$ est zéro ; au point où la coordonnée horizontale $-\dfrac23$ est établie, le deuxième facteur $3x+2$ est zéro.

::grafico{f="3*x^2+2*x" xmin=-1.4 xmax=0.7 ymin=-0.55 ymax=2.4 punti="-0.666666667,0,pieno;0,0,pieno" etichette="-0.79,-0.2,−2⁄3" titolo="La factorisation révèle les deux zéros"}
:::

## La formule de résolution du second degré

::::teorema{#formula titolo="Mise sous forme canonique"}
Soit $ax^2+bx+c=0$ avec $a\ne0$. Le numéro
$$
\Delta=b^2-4ac
$$
est appelé le **Discriminant** et est indiqué par la lettre grecque $\Delta$, lire « delta ». Si $\Delta\ge0$, les racines sont
$$
x_1=\frac{-b+\sqrt\Delta}{2a},\qquad x_2=\frac{-b-\sqrt\Delta}{2a},
$$
écrit ensemble comme $x=\dfrac{-b\pm\sqrt\Delta}{2a}$ (la **Formule quadrimatique**). Si $\Delta<0$, il n’y a pas de vraies racines.
:::dimostrazione
L’idée est de tourner le côté gauche dans le carré d’un binomial, en utilisant $(p+q)^2=p^2+2pq+q^2$.

Soustraire $c$ des deux côtés, multiplier par $4a$, puis ajouter $b^2$ des deux côtés :

$$
\begin{aligned}
ax^2+bx&=-c\\[6pt]
4a^2x^2+4abx&=-4ac\\[6pt]
4a^2x^2+4abx+b^2&=b^2-4ac.
\end{aligned}
$$

Le côté gauche est le carré de $2ax+b$, car $(2ax)^2=4a^2x^2$ et le produit double est $2\cdot2ax\cdot b=4abx$. Nous avons donc
$$
(2ax+b)^2=\Delta.
$$

La multiplication par $4a$ est annulée en divisant par $4a$, qui est non nulle, de sorte que les solutions ne changent pas. Un vrai carré n’est jamais négatif, donc avec $\Delta<0$ il n’y a pas de solutions. Si $\Delta\ge0$, le nombre $2ax+b$ est égal à $\sqrt\Delta$ ou $-\sqrt\Delta$. La soustraction $b$ donne $2ax=-b\pm\sqrt\Delta$, et la division par $2a$ donne la formule. Avec $\Delta=0$, les deux signes mènent à la même valeur.
:::
::::

:::esempio{titolo="Des racines exactes et leurs signes"}
Dans $3x^2-2x-2=0$, les coefficients sont $a=3$, $b=-2$, $c=-2$. Le discriminant est
$$
\Delta=(-2)^2-4\cdot3\cdot(-2)=4+24=28.
$$
Comme $28=4\cdot7$, nous avons $\sqrt{28}=2\sqrt7$, et la formule donne
$$
x=\frac{2\pm2\sqrt7}{6}=\frac{1\pm\sqrt7}{3},
$$
après avoir divisé le numérateur et le dénominateur par $2$. Le nombre $28$ n’est pas un carré parfait (le carré d’un entier), donc $\sqrt{28}$ est irrationnel et les racines sont laissées dans cette forme exacte. Comme $\sqrt7>1$, le numérateur $1+\sqrt7$ est positif et $1-\sqrt7$ est négatif, donc une racine est positive et l’autre négative.

Pour vérifier l’arithmétique, utilisez le carré rempli de la preuve, dans laquelle $2ax+b=6x-2$. Si $x=\dfrac{1\pm\sqrt7}{3}$, alors $6x-2=2(1\pm\sqrt7)-2=\pm2\sqrt7$, et dans les deux cas $(6x-2)^2=4\cdot7=28$.
:::

:::osservazione{titolo="Formule réduite lorsque le coefficient du terme du premier degré est pair"}
Si $b$ est pair, écrivez $b=2d$, donc $d$ est la moitié de $b$. Le discriminant devient
$$
\Delta=4d^2-4ac=4(d^2-ac).
$$
Lorsque $d^2-ac\ge0$, nous avons $\sqrt{4(d^2-ac)}=2\sqrt{d^2-ac}$, donc dans le numérateur de la formule le facteur $2$ apparaît à la fois dans $-2d$ et dans la racine. Annuler avec le $2$ dans $2a$ donne
$$
x=\frac{-d\pm\sqrt{d^2-ac}}{a}.
$$
Dans $2x^2+8x+6=0$ nous avons $d=4$. Cela donne $d^2-ac=16-12=4$, donc $x=\dfrac{-4\pm2}{2}$, à savoir $-1$ et $-3$. Le calcul direct, avec $\Delta=64-48=16$, donne les mêmes racines.
:::

## Discriminant, sommet et racine double

::::teorema{#discriminante titolo="Lecture du nombre d’intersections"}
Le signe du discriminant indique le nombre de racines réelles.

- avec $\Delta>0$ il y a deux racines réelles distinctes ;
- avec $\Delta=0$ il y a une racine distincte, $-\dfrac b{2a}$, qui est une racine **double** ;
- avec $\Delta<0$ aucune racine n’est réelle.

Une racine est double lorsque le polynôme contient deux fois le facteur qui la produit, comme $x-4$ dans $(x-4)^2$ ; nous disons aussi qu’il a deux **multiplicité**. Une racine produite par un seul facteur est appelée simple.
:::dimostrazione
Le graphique de $y=ax^2+bx+c$ est une parabole. Il s’ouvre vers le haut si $a>0$ et vers le bas si $a<0$. Son **sommet** est le point le plus bas (si $a>0$) ou le point le plus haut (si $a<0$), et la droite verticale à travers le sommet est l’**axe de symétrie**.

L’élargissement du carré montre que
$$
a\left(x+\frac b{2a}\right)^2-\frac{\Delta}{4a}=ax^2+bx+\frac{b^2}{4a}-\frac{b^2-4ac}{4a}=ax^2+bx+c.
$$
Le carré s’annule pour $x=-\dfrac b{2a}$, donc le sommet a pour abscisse $-\dfrac b{2a}$ et pour ordonnée $-\dfrac{\Delta}{4a}$.

- Lorsque $\Delta=0$, le polynôme est $a\left(x+\dfrac b{2a}\right)^2$, c’est-à-dire un multiple du carré d’un facteur linéaire.
- Lorsque $\Delta>0$, l’équation est équivalente à $\left(x+\dfrac b{2a}\right)^2=\dfrac{\Delta}{4a^2}$, avec un côté droit positif. Le nombre $x+\dfrac b{2a}$ est la distance signée de $x$ par rapport à l’axe de symétrie, de sorte qu’il y a deux coordonnées horizontales, l’une à droite et l’autre à gauche de l’axe à la même distance. C’est pourquoi l’axe se trouve à mi-chemin entre les deux racines, soit $-\dfrac b{2a}=\dfrac{x_1+x_2}{2}$.
- Si $\Delta<0$, le côté droit de $\dfrac{\Delta}{4a^2}$ est négatif, l’équation est donc impossible.
:::
::::

:::esempio{titolo="Déplacement du sommet en changeant la constante"}
Les polynômes $x^2-4x+5$, $x^2-4x+4$ et $x^2-4x+3$ diffèrent uniquement à terme constant et partagent le même axe $x=2$. Comme $(x-2)^2=x^2-4x+4$, compléter le carré donne
$$
(x-2)^2+1,\qquad (x-2)^2,\qquad (x-2)^2-1.
$$
Le carré $(x-2)^2$ est au moins nul, de sorte que la valeur minimale de chaque polynôme se trouve à $x=2$ et équivaut à $1$, $0$, $-1$ respectivement.

- Dans le premier cas, le minimum est positif et la parabole ne correspond pas à l’axe horizontal.
- Dans le deuxième cas, le sommet se trouve sur l’axe en $x=2$, qui est une racine double.
- Dans le troisième cas, le minimum est négatif et les zéros sont $1$ et $3$, parce que $(x-2)^2=1$ donne $x-2=\pm1$.

Les trois paraboles du graphique sont la même courbe déplacée vers le haut ou vers le bas (un déplacement vertical). Les trois résultats dépendent uniquement de la hauteur du sommet.

::grafico{f="(x-2)^2+1;(x-2)^2;(x-2)^2-1" legenda="y=(x-2)^2+1;y=(x-2)^2;y=(x-2)^2-1" xmin=-0.6 xmax=4.7 ymin=-1.8 ymax=5.1 punti="1,0,pieno;2,0,pieno;3,0,pieno" titolo="À axe fixé, l’ordonnée du sommet détermine le nombre de racines"}
:::

:::osservazione{titolo="Une parabole à ouverture descendante"}
Pour $-x^2-2x-3=0$, nous avons $a=-1$, $b=-2$, $c=-3$, et donc
$$
\Delta=(-2)^2-4\cdot(-1)\cdot(-3)=4-12=-8.
$$
Remplir le carré, $-x^2-2x-3=-(x^2+2x+1)-2=-(x+1)^2-2$. La courbe $y=-(x+1)^2-2$ s’ouvre vers le bas, parce que $a<0$ et a un maximum de $-2$ au sommet $V=(-1,-2)$. Il reste donc entièrement en dessous de l’axe horizontal. En général, si le discriminant est négatif, le trinôme garde le signe de $a$.

S’il y a deux racines distinctes, la distance entre leurs coordonnées horizontales est $\dfrac{\sqrt\Delta}{|a|}$. On obtient cette valeur en soustrayant les deux valeurs de la formule,
$$
\frac{-b+\sqrt\Delta}{2a}-\frac{-b-\sqrt\Delta}{2a}=\frac{2\sqrt\Delta}{2a}=\frac{\sqrt\Delta}{a},
$$
et en prenant la valeur absolue, ce qui rend la distance positive même lorsque $a<0$.

::grafico{f="-(x+1)^2-2" xmin=-3.8 xmax=1.8 ymin=-9.6 ymax=1.15 punti="-1,-2,pieno,V" titolo="Le maximum est de −2, de sorte que la parabole n’atteint pas l’axe horizontal"}
:::

:::osservazione{titolo="Le changement d’échelle laisse les racines en place"}
Multiplier tous les coefficients par un nombre $\lambda\ne0$ (une lettre grecque lisait « lambda »). Les solutions ne changent pas, car la division par $\lambda$ rend l’équation originale. La nouvelle discriminant est
$$
(\lambda b)^2-4(\lambda a)(\lambda c)=\lambda^2b^2-4\lambda^2ac=\lambda^2\Delta.
$$
Comme $\lambda^2>0$, le panneau reste le même.

Par exemple, $x^2-5x+4=0$ a un $25-16=9$ discriminant et des racines $1$ et $4$. Multiplier par $-2$ donne $-2x^2+10x-8=0$, avec $100-64=36=(-2)^2\cdot9$ discriminant. Les racines sont toujours $1$ et $4$ et leur distance est toujours $3$, car dans le second cas $\dfrac{\sqrt{36}}{|-2|}=\dfrac62=3$. La valeur du discriminant dépend donc de la forme choisie, tandis que son signe et la distance entre les zéros restent les mêmes.
:::

## Relations de Viète et construction d’une équation à partir de ses racines

::::teorema{#viete titolo="Somme, produit et factorisation"}
Soient $x_1$ et $x_2$ (lire « $x$ un » et « $x$ deux ») les racines réelles de $ax^2+bx+c=0$, en comptant deux fois une racine double. Puis, **Relations avec les pays tiers**, nommé d’après le mathématicien français François Viète :

$$
x_1+x_2=-\frac ba,\qquad x_1x_2=\frac ca.
$$

De plus, les facteurs polynomiaux sont $a(x-x_1)(x-x_2)$.
:::dimostrazione
Cas de deux racines distinctes. Considérer la différence entre $ax^2+bx+c$ et $a(x-x_1)(x-x_2)$. Les termes en $x^2$ égal $ax^2$ dans les deux et annuler, donc la différence a la forme $mx+q$. Il est zéro à $x_1$ et à $x_2$, car les deux polynômes s’annulent là. De $mx_1+q=0$ et $mx_2+q=0$, la soustraction donne $m(x_1-x_2)=0$. Comme $x_1\ne x_2$, il s’ensuit que $m=0$ et donc aussi $q=0$. La différence est donc nulle pour chaque $x$, et les deux polynômes coïncident.

C’est une double racine. Le carré complété avec $\Delta=0$ donne $ax^2+bx+c=a(x-x_1)^2$ avec $x_1=x_2=-\dfrac b{2a}$.

Dans les deux cas, étendre le produit :
$$
a(x-x_1)(x-x_2)=ax^2-a(x_1+x_2)x+ax_1x_2.
$$
La comparaison des coefficients de $x$ et des termes constants avec $ax^2+bx+c$ donne $b=-a(x_1+x_2)$ et $c=ax_1x_2$. La division par $a$ donne les deux relations.
:::
::::

:::esempio{titolo="Racines imposées et coefficient dominant"}
Nous voulons un polynôme quadratique avec des racines $-1$ et $3$. Par la factorisation $a(x-x_1)(x-x_2)$ nous avons besoin des facteurs $x+1$ et $x-3$. Un polynôme avec le coefficient $1$ de tête est appelé **et de la** : ici il est
$$
(x+1)(x-3)=x^2-3x+x-3=x^2-2x-3.
$$
Si le coefficient de tête doit être $2$, multiplier par $2$ : le trinôme requis est $2x^2-4x-6$. Les deux graphiques ont des coordonnées verticales différentes, car chaque coordonnée verticale de la seconde est doublée, mais ils ont les mêmes zéros. Les relations donnent la somme $2$ et le produit $-3$ dans les deux cas : en effet $-\dfrac{-4}{2}=2$ et $\dfrac{-6}{2}=-3$. Les ratios $-\dfrac ba$ et $\dfrac ca$ sont inchangés lorsque tous les coefficients sont multipliés par le même nombre non nul.

::grafico{f="(x+1)*(x-3);2*(x+1)*(x-3)" legenda="y=(x+1)(x-3);y=2(x+1)(x-3)" xmin=-2 xmax=4 ymin=-9 ymax=9 punti="-1,0,pieno;3,0,pieno" titolo="Le doublement de toutes les coordonnées verticales préserve les zéros"}
:::

:::esempio{titolo="Retrouver deux nombres à partir de leur somme et de leur produit"}
Nous recherchons deux numéros avec la somme $s$ et le produit $p$. Si les nombres sont $x_1$ et $x_2$, alors
$$
(t-x_1)(t-x_2)=t^2-(x_1+x_2)t+x_1x_2=t^2-st+p,
$$
donc les deux nombres sont les racines de $t^2-st+p=0$. Le discriminant $s^2-4p$ détermine s’il existe deux nombres réels avec ces valeurs.

- Pour $s=5$ et $p=7$, nous obtenons $25-28=-3<0$, donc aucune paire de ce genre n’existe.
- Pour $s=-7$ et $p=10$, nous obtenons $t^2+7t+10=(t+2)(t+5)$, et les deux nombres sont $-2$ et $-5$.

La somme des carrés peut également être trouvée sans trouver les valeurs individuelles. Comme $(x_1+x_2)^2=x_1^2+2x_1x_2+x_2^2$, nous avons $x_1^2+x_2^2=s^2-2p$, qui dans le second cas est $49-20=29$ ; en effet $4+25=29$. Lorsque $s^2=4p$ le discriminant est zéro et les deux nombres coïncident.
:::

:::esempio{titolo="Une racine connue détermine l’autre et un coefficient"}
Supposons que $3$ soit une racine de $2x^2+bx-24=0$. Le produit des racines est $\dfrac ca=\dfrac{-24}{2}=-12$, donc l’autre racine est $\dfrac{-12}{3}=-4$. Leur somme est $3+(-4)=-1$, donc $-\dfrac b2=-1$ et $b=2$.

Pour vérifier, remplacer $3$ par $2\cdot9+3b-24=0$, c’est-à-dire $3b=6$, ce qui donne le même coefficient $b=2$. Substituer $3$ détermine $b$, alors que la relation produit donne aussi l’autre racine sans utiliser la formule de résolution du second degré. Cette méthode se divise par la racine connue, donc elle exige que la racine soit non nulle.
:::

## Équations rationnelles et vérification des conditions de définition

::::teorema{#fratte titolo="Intersecter les candidats avec le domaine"}
Une équation est **rationnel** (fractionnelle) lorsque l’inconnu apparaît dans un dénominateur. Son domaine est constitué des valeurs de $x$ qui ne font pas de dénominateur zéro ; les exigences $x\ne\ldots$ sont appelées **restrictions de domaine**. Le domaine est écrit en supprimant les valeurs exclues de $\mathbb R$ (l’ensemble de nombres réels), par exemple $\mathbb R\setminus\{2\}$.

Après avoir exclu les zéros des dénominateurs, multipliez les deux côtés par un multiple commun des dénominateurs, qui est non nul dans le domaine. Les solutions de l’équation résultante sont appelées **candidats**. Les solutions ne sont que les candidats qui appartiennent au domaine original.
:::dimostrazione
Pour chaque $x$ dans le domaine, le multiple commun est non nul, donc diviser par lui rend l’équation de départ. Les deux équations sont donc équivalentes dans le domaine. En dehors du domaine, au moins un côté de l’équation originale n’est pas défini. Par conséquent, un candidat qui fait un dénominateur zéro n’est pas une solution, même s’il satisfait à l’équation sans fractions.
:::
::::

:::esempio{titolo="Un facteur commun laisse un point manquant"}
Dans $\dfrac{x^2-5x+6}{x-2}=0$, le dénominateur est zéro pour $x=2$, donc $x=2$ est exclu. Une fraction est nul lorsque le numérateur est nul et que le dénominateur n’est pas égal à zéro. Les facteurs de numérateur comme $(x-2)(x-3)$ et ses zéros sont $2$ et $3$. La première est exclue, donc seulement $x=3$ reste.

Pour $x\ne2$, le facteur $x-2$ s’annule et le côté gauche devient $x-3$. Le graphique est donc la droite $y=x-3$ sans le point avec la coordonnée horizontale $2$. Dans la figure, le point $(2,-1)$ est ouvert et le seul zéro autorisé est $(3,0)$. La vérification de l’équation originale donne $\dfrac{9-15+6}{3-2}=\dfrac01=0$.

::grafico{f="x-3" xmin=-0.6 xmax=5.4 ymin=-4 ymax=2.6 punti="2,-1,vuoto;3,0,pieno" titolo="La courbe du membre de gauche a un zéro et un point exclu"}
:::

:::esempio{titolo="Deux dénominateurs partagent un facteur"}
Dans l’équation $\dfrac{x+1}{x-2}=\dfrac{18}{(x-2)(x+1)}$, les valeurs $2$ et $-1$ sont exclues parce qu’elles font zéro des dénominateurs. Multiplier les deux côtés par $(x-2)(x+1)$, qui contient les deux dénominateurs :
$$
\begin{aligned}
(x+1)^2&=18\\[6pt]
x+1&=\pm\sqrt{18}=\pm3\sqrt2\\[6pt]
x&=-1\pm3\sqrt2.
\end{aligned}
$$
Ici $\sqrt{18}=\sqrt{9\cdot2}=3\sqrt2$. Ni la racine ni la racine ne sont $-1$, car à $-1$ le carré $(x+1)^2$ est nul et non à $18$. Ni $2$, car à $2$ le carré est égal à $9$. Les deux racines appartiennent donc au domaine. Puisque pour ces valeurs la multiplication est annulée par division, les deux racines satisfont également à l’équation originale.
:::

## Paramètres et conditions sur les racines

:::esempio{#parametri titolo="Distinguer une baisse de degré d’un discriminant zéro"}
Un **paramètre** est une lettre, ici $k$, qui représente un nombre fixe mais non donné ; nous étudions comment les solutions changent lorsque $k$ varie.

Dans $(k-1)x^2+x-1=0$, le coefficient de $x^2$ est $k-1$, ce qui est nul pour $k=1$. Avec $k=1$ nous obtenons $x-1=0$, une équation linéaire avec la solution $1$. Pour $k\ne1$, l’équation est quadratique avec $a=k-1$, $b=1$, $c=-1$, donc
$$
\Delta=1^2-4(k-1)(-1)=1+4(k-1)=4k-3.
$$

- Si $k<\dfrac34$, alors $\Delta<0$ et il n’y a pas de vraies racines.
- Si $k=\dfrac34$, le discriminant est zéro. L’équation est $-\dfrac14x^2+x-1=0$ ; en multipliant par $-4$, elle devient $x^2-4x+4=(x-2)^2=0$, avec la double racine $2$.
- Si $k>\dfrac34$ et $k\ne1$, il y a deux racines distinctes.

$k=1$ et $k=\dfrac34$ offrent une solution distincte, pour différentes raisons. Dans le premier cas, la parabole est devenue une droite ; dans le second, elle touche l’axe en un seul point, appelé point de tangence.
:::

:::esempio{titolo="Exiger deux racines positives distinctes"}
Dans $x^2-6x+k=0$ nous avons $a=1$, donc par Viete, la somme des racines est $6$ et le produit est $k$. Deux conditions sont nécessaires ensemble :
$$
\begin{cases}
\Delta=36-4k>0\\
k>0.
\end{cases}
$$
La première condition assure deux racines réelles distinctes et donne $4k<36$, c’est-à-dire $k<9$. Un produit positif $k$ force les racines à avoir le même signe, et la somme positive $6$ établit que ce signe est positif. Cela donne $0<k<9$, également écrit comme l’intervalle ouvert $(0,9)$.

Les paramètres sont exclus, car à $k=0$ une racine est nulle et à $k=9$ les racines coïncident. Pour $k<0$, les racines ont des signes opposés, car $36-4k>0$ et le produit est négatif. La figure montre les valeurs de $k$ sur une droite dirigée. Le segment entre $0$ et $9$ est le segment autorisé, et les deux cercles ouverts marquent les paramètres exclus.

::grafico{xmin=-1.4 xmax=10.6 ymin=-0.72 ymax=0.9 uguale=1 assi=0 vettori="-1.05,0,10.1,0" linee="0,0.28 9,0.28" segmenti="0,0,0,0.28;9,0,9,0.28" punti="0,0,vuoto;9,0,vuoto" etichette="-0.07,-0.33,0;8.93,-0.33,9;10.2,0.08,k" titolo="Les valeurs admissibles du paramètre sont strictement comprises entre 0 et 9"}
:::

:::esempio{titolo="Lorsque tous les coefficients s’annulent"}
Dans $(k-2)(x^2+x+1)=0$, prendre $k=2$ fait le zéro du côté gauche entier, puisqu’il devient $0\cdot(x^2+x+1)=0$. L’équation tient pour chaque nombre réel : une équation de ce genre est appelée une **identité**. Seulement si $k\ne2$ peut nous diviser par $k-2$ pour obtenir $x^2+x+1=0$, qui a discriminant $1-4=-3$ et aucune vraie racine. Par conséquent, allant de $k\ne2$ à $k=2$, l’équation va de aucune solution à infiniment de nombreuses solutions. La vérification du coefficient de $x^2$ avant le calcul du discriminant distingue le cas d’une identité de celui d’une double racine.
:::

## Applications et interprétation des solutions

:::esempio{#problemi titolo="Choix d’une mesure matériellement possible"}
Un rectangle a une surface $45\,\mathrm{cm}^2$ et une largeur $4\,\mathrm{cm}$ supérieure à sa hauteur. Si $h$ est la hauteur en centimètres, la largeur est $h+4$ et la surface donne $h(h+4)=45$. La forme standard et sa factorisation sont
$$
h^2+4h-45=0\iff(h-5)(h+9)=0.
$$
Les candidats sont $5$ et $-9$. Choisir $h=5$, car les côtés d’un rectangle sont positifs. La largeur est $5+4=9$ et le contrôle $5\cdot9=45$ récupère l’aire, comme dans le rectangle $9\,\mathrm{cm}$ par $5\,\mathrm{cm}$ dans la figure. Le candidat $-9$ est une racine de l’équation, mais il est hors du domaine du problème, c’est-à-dire les valeurs qu’une longueur peut prendre.

::grafico{assi=0 uguale=1 xmin=-1.14 xmax=10.25 ymin=-1 ymax=5.9 poligoni="0,0 9,0 9,5 0,5" linee="0,0 9,0 9,5 0,5 0,0" etichette="4.17,-0.53,9 cm;-0.85,2.35,5 cm" titolo="La hauteur et la largeur autorisées donnent une aire de 45 cm²"}
:::

:::esempio{titolo="Aire imposée pour un périmètre fixé"}
Un rectangle a un périmètre $28\,\mathrm{cm}$. Le **demi-périmètre**, c’est-à-dire la moitié du périmètre, est la somme de la largeur et de la hauteur : $14\,\mathrm{cm}$. Pour l’aire $48\,\mathrm{cm}^2$, les deux côtés doivent avoir la somme $14$ et le produit $48$, donc ils sont les racines de $t^2-14t+48=0$. Le discriminant est $196-192=4$, donc $t=\dfrac{14\pm2}{2}$ et les côtés sont $6$ et $8$, les deux positifs. Les changer ne change que quel côté est appelé la largeur.

Si l’aire requise est $50\,\mathrm{cm}^2$, le discriminant devient $196-200=-4$, donc aucune paire réelle ne satisfait aux deux conditions. En général, avec le demi-périmètre $s$ et la surface $A$, l’équation est $t^2-st+A=0$, et l’état $s^2-4A\ge0$ nécessite $A\le\dfrac{s^2}{4}$. A cette limite, les racines coïncident, de sorte que le rectangle de la plus grande zone au périmètre fixe est un carré. Avec $s=14$, la plus grande zone est $\dfrac{196}{4}=49\,\mathrm{cm}^2$.
:::

:::esempio{titolo="Une racine avant le début du modèle"}
Un modèle est une formule qui décrit un phénomène réel dans certaines limites. La hauteur d’un objet en mètres après $t$ secondes suit le modèle $h(t)=-t^2+6t+7$, valable depuis le lancement ($t=0$) jusqu’à ce que l’objet touche le sol. Pour trouver ce temps, résolvez $h(t)=0$. Depuis
$$
-(t-7)(t+1)=-(t^2-6t-7)=-t^2+6t+7,
$$
les candidats sont $-1$ et $7$. La première est avant le lancement, donc elle est hors du domaine du modèle ; la seconde donne un impact après $7$ secondes. Pour $0\le t<7$, le facteur $t-7$ est négatif et $t+1$ est positif, donc leur produit est négatif et $h(t)$, son contraire, est positif. $7$ est donc la première fois après le lancement lorsque l’objet atteint le sol.
:::
