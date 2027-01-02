---
titolo: "Fonctions, courbes, exponentielles et logarithmes"
sommario: "Déterminer l’ensemble de définition et l’ensemble image d’une fonction, lire et transformer une courbe et étudier les fonctions composées ou réciproques. Construire des modèles exponentiels et résoudre des équations logarithmiques."
---

## Fonctions, tableaux et courbes

:::definizione{#funzione titolo="Fonction et images"}
Une **fonction** est une règle qui assigne l’élément *un et un seul* d’une cible définie à chaque élément d’un ensemble de démarrage. Par exemple, la règle « chaque nombre est assigné son double » est une fonction, et elle assigne $6$ au nombre $3$.

Le jeu de démarrage est appelé l’**ensemble de définition** et la cible défini le ensemble d’arrivée. La notation $f:A\to B$ désigne une fonction $f$ avec le domaine $A$ et le ensemble d’arrivée $B$, et $x\in A$ est lu « $x$ appartient à $A$ ». Un élément $x$ du domaine s’appelle un **entrée** ; l’élément que la fonction lui attribue est écrit $f(x)$, est lu « $f$ de $x$ » et est la **valeur** de la fonction à $x$. Selon le problème, $x$ représente un temps, une longueur ou un nombre sans unités. L’ensemble des nombres réels est indiqué par $\mathbb R$.

La règle est généralement une formule. Pour évaluer $f(x)=2x^2-1$ à $x=-3$, écrivez $-3$, entre parenthèses, à la place de chaque $x$ :
$$
f(-3)=2\cdot(-3)^2-1=2\cdot9-1=17 .
$$
Le carré s’applique à l’ensemble du numéro $-3$, signe inclus. De même, $f(2x)$ est trouvé en écrivant $2x$ à la place de chaque $x$ et égale $2\cdot(2x)^2-1=2\cdot4x^2-1=8x^2-1$.
:::

:::definizione{#immagine titolo="Ensemble image et représentation graphique"}
L’**ensemble image** d’une fonction $f$ est l’ensemble des valeurs prises par la fonction, c’est-à-dire les nombres $f(x)$ obtenus comme $x$ varient sur l’ensemble du domaine $A$. Il est écrit $f(A)$ et fait partie du ensemble d’arrivée. La valeur unique $f(x)$ est appelée l’image de $x$.

Par exemple, $f(x)=x^2$ a domaine et ensemble d’arrivée $\mathbb R$. Un carré est non négatif, c’est-à-dire supérieur ou égal à zéro, donc aucun nombre négatif n’est une valeur de $f$. Chaque nombre $y\ge0$ est une valeur de $f$, car $y=f(\sqrt y)$. La plage est donc l’intervalle $[0,+\infty)$. Dans un intervalle, un carré indique un paramètre inclus et un rond un exclu ; les symboles $+\infty$ et $-\infty$, « plus infini » et « moins infini », indiquent que l’intervalle continue sans fin à droite ou à gauche.

La **courbe** de $f$ est le jeu de points $(x,f(x))$ dans le plan cartésien. Le premier nombre de la paire est l’**abscisse** et est lu sur l’axe horizontal ; le second est l’**ordonnée** et est lu sur l’axe vertical. Pour lire $f(2)$, commencez par le point $2$ sur l’axe horizontal, déplacez-vous verticalement vers la courbe et lisez la coordonnée verticale. Une droite verticale correspond au graphique d’une fonction au plus une fois, car chaque entrée est assignée exactement une valeur.
:::

:::esempio{titolo="Informations fournies par un tableau"}
Un tableau définit une fonction en listant les entrées et les valeurs correspondantes.

| $x$ | $1$ | $2$ | $5$ |
|---|---|---|---|
| $f(x)$ | $4$ | $4$ | $7$ |

Le tableau donne $f(1)=4$ et $f(5)=7$, donc $f(1)+f(5)=4+7=11$. Les nombres $4$ et $7$ appartiennent à la gamme. La valeur $f(3)$ n’est pas spécifiée, car $3$ n’apparaît pas parmi les entrées ; elle ne peut être trouvée que si la question énonce une règle qui tient également pour $3$.

Les entrées $1$ et $2$ ont la même valeur $4$, mais chaque entrée a exactement une valeur, donc la table définit une fonction. Une fonction dans laquelle deux entrées différentes partagent une valeur est appelée *non injective*.

:::

:::esempio{titolo="Lire une valeur sur une courbe"}
Le graphique de $g(x)=2x-1$ est la droite de la figure. La valeur $g(2)=2\cdot2-1=3$ est également lue à partir du graphique. Le segment vertical en tirets s’élève du point $2$ sur l’axe horizontal jusqu’au point $(2,3)$ de la droite ; celui-ci joint ce point à l’axe vertical, où la coordonnée verticale $3$ est lue.

::grafico{f="2*x-1" xmin=-1 xmax=4 ymin=-3 ymax=7 punti="2,3" segmenti="2,0,2,3;0,3,2,3" titolo="Le point d’abscisse 2 a pour ordonnée 3."}
:::

:::esempio{#funzioni-a-tratti titolo="Lire la courbe d’une fonction définie par morceaux"}
Une **fonction définie par morceaux** utilise différentes formules sur différentes parties du domaine. À côté de chaque formule se trouve la condition pour laquelle $x$ cette formule est utilisée. Par exemple,
$$
p(x)=\begin{cases}
2x+1,&x<1,\\
3,&x\ge1.
\end{cases}
$$
Pour $x=0$, nous avons $0<1$, donc la première ligne est utilisée et $p(0)=2\cdot0+1=1$. Pour $x=1$, la condition $x\ge1$, qui comprend l’égalité, est satisfaite, donc $p(1)=3$.

Le graphique fait partie de la droite $y=2x+1$ à gauche de $1$ et d’une pièce horizontale à hauteur $3$ à partir de $1$, sur laquelle la fonction est définie et a la valeur constante $3$. Pour $x$ proche de $1$ à gauche, la première formule donne des valeurs proches de $2\cdot1+1=3$, de sorte que les deux pièces se joignent à $(1,3)$ sans sauter. Avec $4$ au lieu de $3$ dans la deuxième ligne, le graphique aurait un saut à $x=1$ et $p$ serait toujours une fonction, car chaque entrée aurait exactement une valeur.
:::

## Ensemble de définition et contraintes simultanées

:::definizione{#dominio titolo="Ensemble de définition naturel d’une expression"}
Lorsqu’une fonction est donnée par une formule et qu’aucun domaine n’est indiqué, son domaine est l’**ensemble de définition naturel**, c’est-à-dire l’ensemble des nombres réels $x$ pour lesquels chaque opération écrite dans la formule est définie. Trois opérations imposent une condition.

- Une fraction nécessite un dénominateur non nul ; par exemple $\dfrac1x$ est défini pour $x\ne0$.
- Une racine à indice pair nécessite un radicande non négatif. Le radicande est l’expression écrite sous le signe racine ; l’index est le petit nombre écrit au-dessus du signe et équivaut à $2$ pour une racine carrée.
- Un logarithme, $\log$ ou $\ln$ écrit et défini dans la section « Logarithmes et leurs équations », nécessite un argument strictement positif ; l’argument est l’expression dont le logarithme est calculé.

Un polynôme, c’est-à-dire une somme de puissances de $x$ multiplié par des nombres, comme $x^2-3x+2$, ne contient aucune de ces opérations, donc son domaine est $\mathbb R$. Une racine d’index impair est également définie pour les nombres négatifs ; par exemple $\sqrt[3]{-8}=-2$, parce que $(-2)^3=-8$.

Les conditions doivent être remplies ensemble, donc elles sont écrites comme un système. Le domaine est leur intersection, c’est-à-dire l’ensemble de $x$ satisfaisant tous. Quand une racine d’index pair est dans le dénominateur, le radicande doit être strictement positif, car la valeur zéro ferait le dénominateur zéro. Si la variable est un temps $t$ mesuré depuis le début d’une expérience, la condition $t\ge0$ est ajoutée.
:::

:::esempio{titolo="Présence d’une racine carrée et d’un dénominateur"}
La formule $f(x)=\dfrac{\sqrt{x-2}}{x-5}$ contient une racine carrée et une fraction, il y a donc deux conditions :
$$
\begin{cases}
x-2\ge0,\\
x-5\ne0.
\end{cases}
$$
La première signifie $x\ge2$ et la seconde $x\ne5$. Le domaine se compose des nombres à partir de $2$, à l’exception de $5$, et est écrit $D=[2,5)\cup(5,+\infty)$ ; le symbole $\cup$ est lu « union » et rejoint les deux intervalles. Le nombre $2$ est inclus, avec un support carré, parce que $f(2)=\dfrac{\sqrt0}{-3}=0$. Le nombre $5$ est exclu, avec des crochets ronds, parce qu’à $x=5$ le dénominateur est égal à $0$, même si la racine carrée est définie.
:::

:::esempio{titolo="Plusieurs conditions sur un même intervalle"}
Pour $g(x)=\dfrac{\ln x}{\sqrt{6-x}}$, l’argument du logarithme doit être positif et le radicande, qui est dans le dénominateur, doit être strictement positif :
$$
\begin{cases}
x>0,\\
6-x>0.
\end{cases}
$$
La seconde condition signifie $x<6$, donc le domaine est $0<x<6$.

Pour $h(x)=\ln\left(\dfrac{x-4}{x+2}\right)$, l’argument du logarithme est une fraction, positive lorsque le numérateur et le dénominateur ont le même signe. Le numérateur $x-4$ est positif pour $x>4$ et le dénominateur $x+2$ pour $x>-2$, de sorte que les chiffres $-2$ et $4$ séparent les signaux. Les deux termes sont négatifs pour $x<-2$, ont des signes opposés pour $-2<x<4$ et sont positifs pour $x>4$. Le domaine est donc $(-\infty,-2)\cup(4,+\infty)$.
:::

:::attenzione
Le domaine est déterminé à partir de la formule telle qu’écrite, avant de la simplifier. La fonction $\dfrac{x^2-4}{x-2}$ a le domaine $x\ne2$. Comme $x^2-4=(x-2)(x+2)$, pour $x\ne2$, le facteur $x-2$ s’annule et la fonction est égale à $x+2$. Son graphique est la droite $y=x+2$ avec le point $(2,4)$ enlevé. La fonction $x+2$, qui est également définie à $2$, est une fonction différente.
:::

## Zéros, signes et intersections

:::definizione{#zeri-segno titolo="Zéros et signe d’une fonction"}
Un **zéro** d’une fonction $f$ est un nombre $x_0$ dans le domaine auquel la fonction est nul, c’est-à-dire $f(x_0)=0$. Les zéros sont trouvés en résolvant $f(x)=0$ ; par exemple, $f(x)=2x-6$ a le zéro $x_0=3$, parce que $2\cdot3-6=0$. Les points de l’axe horizontal ont la coordonnées verticale $0$, de sorte que sur le graphique un zéro est la coordonnées horizontale d’un point où la courbe rencontre l’axe horizontal.

L’**ordonnée à l’origine** est le point où le graphique rencontre l’axe vertical. Les points de cet axe ont la coordination horizontale $0$, donc l’intersection est le point $(0,f(0))$ et il existe si $0$ appartient au domaine. Pour $f(x)=2x-6$, c’est le point $(0,-6)$.

Étudier le **signe** de $f$ signifie établir où $f(x)>0$ et où $f(x)<0$. La fonction est positive lorsque le graphique se trouve au-dessus de l’axe horizontal et négative lorsqu’il se trouve au-dessous.

Les zéros d’une fraction sont les zéros du numérateur qui appartiennent au domaine. La fonction $\dfrac{x(x-4)}{x-4}$ a le domaine $x\ne4$ ; le numérateur est nul à $0$ et à $4$, mais $4$ est exclu du domaine, donc le seul zéro est $0$. Une fraction est positive lorsque le numérateur et le dénominateur ont le même signe et négatif lorsqu’ils ont des signes opposés.
:::

:::esempio{titolo="Signe d’un trinôme sur une parabole"}
La fonction $f(x)=(x+2)(x-1)$, une fois le produit déployé, est le polynôme de deuxième degré $x^2+x-2$, dont le graphique est une courbe appelée une parabole. Un produit est nul quand l’un de ses facteurs est nul, de sorte que les zéros sont $x=-2$ et $x=1$. Pour $x<-2$, les deux facteurs sont négatifs et le produit est positif. Pour $-2<x<1$, le facteur $x+2$ est positif et $x-1$ est négatif, donc le produit est négatif ; par exemple $f(0)=2\cdot(-1)=-2$. Pour $x>1$, les deux facteurs sont positifs et le produit est positif.

L’inégalité $f(x)<0$ a donc la solution $-2<x<1$, et $f(x)\le0$ inclut également les deux zéros. L’intervalle $-1<x<0$ ne contient que des solutions, mais il en laisse d’autres, comme $x=0.5$, donc ce n’est pas la solution définie.

Dans la figure, les deux points marqués, $(-2,0)$ et $(1,0)$, correspondent aux zéros. La courbe se trouve sous l’axe horizontal entre les deux zéros et au-dessus à gauche de $-2$ et à droite de $1$.

::grafico{f="(x+2)*(x-1)" xmin=-4 xmax=3 ymin=-3 ymax=7 punti="-2,0;1,0" titolo="Entre les deux zéros, la parabole est située sous l’axe des abscisses."}
:::

:::definizione{#intersezioni titolo="Intersection de deux courbes"}
Un point **intersection** des graphiques de deux fonctions $f$ et $g$ est un point qui appartient aux deux. Là, les deux fonctions ont la même entrée et la même valeur, de sorte que les coordonnées horizontales des intersections sont les solutions de l’équation $f(x)=g(x)$ dans le domaine commun.

Avec $f(x)=x^2+1$ et $g(x)=4x-2$, l’équation est $x^2+1=4x-2$. Déplacer tous les termes vers la gauche donne $x^2-4x+3=0$, ou $(x-1)(x-3)=0$, donc $x=1$ ou $x=3$. La substitution des coordonnées horizontales en $g$ donne les coordonnées verticales $g(1)=4\cdot1-2=2$ et $g(3)=4\cdot3-2=10$, de sorte que les points d’intersection sont $(1,2)$ et $(3,10)$. Une question sur le point d’intersection est posée par une paire de chiffres.
:::

## Familles de fonctions élémentaires

:::definizione{#funzioni-elementari titolo="Droites, paraboles et valeur absolue"}
Une **fonction affine** a la forme $f(x)=mx+q$ et son graphique est une droite. Le nombre $m$ est la **pente**, c’est-à-dire le changement de $f(x)$ lorsque $x$ augmente de $1$ ; la droite augmente de gauche à droite si $m>0$ et tombe si $m<0$. Le nombre $q=f(0)$ est la valeur initiale, de sorte que la droite correspond à l’axe vertical à $(0,q)$.

Compte tenu de deux points $(x_1,y_1)$ et $(x_2,y_2)$ de la droite, avec $x_1\ne x_2$, la pente est la variation des coordonnées verticales divisée par la variation des coordonnées horizontales, $m=\dfrac{y_2-y_1}{x_2-x_1}$. Pour la droite à travers $(1,3)$ et $(4,9)$, ceci donne $m=\dfrac{9-3}{4-1}=\dfrac63=2$. **proportionnalité directe** $y=kx$ est le cas $q=0$, dans lequel la droite passe par l’origine $(0,0)$.

Une **Parabole** est le graphique d’un polynôme du deuxième degré. Dans la forme $f(x)=a(x-h)^2+k$, avec $a\ne0$, le point $(h,k)$ est le **sommet**, c’est-à-dire le point du graphique où la fonction prend sa valeur minimale ou maximale. En effet, $(x-h)^2$ est nul pour $x=h$ et est positif pour tous les autres $x$. Si $a>0$, une quantité non négative est ajoutée à $k$, $k$ est donc la valeur minimale ; si $a<0$, la quantité ajoutée est inférieure ou égale à zéro, $k$ est donc la valeur maximale. La droite verticale $x=h$ est l’axe de symétrie. Par exemple, $(x-2)^2+1$ a un sommet $(2,1)$ et une valeur minimale $1$.

La **valeur absolue** d’un nombre $u$, écrit $|u|$, est la distance de $u$ de zéro sur la droite graduée. Il satisfait $|u|=u$ si $u\ge0$ et $|u|=-u$ si $u<0$ ; par exemple $|5|=5$ et $|-5|=5$. Le graphique de $|x-h|+k$ se compose de deux rayons à partir du sommet $(h,k)$, avec la pente $-1$ à gauche et $1$ à droite. À la distance $d$ de la coordonnée horizontale $h$ du sommet, $|x-h|+k$ dépasse $k$ par $d$, alors que la parabole $(x-h)^2+k$ dépasse $k$ par $d^2$.
:::

:::definizione{#radici-reciproci titolo="Racines et proportionnalité inverse"}
La **racine carrée** $\sqrt x$ d’un nombre $x\ge0$ est le nombre non négatif dont le carré est $x$ ; par exemple $\sqrt9=3$. La fonction $y=\sqrt x$ a domaine et plage $[0,+\infty)$, est strictement croissante, c’est-à-dire, son graphique monte de gauche à droite, et passe par $(0,0)$, $(1,1)$ et $(4,2)$. Le cube racine $\sqrt[3]x$ est le nombre dont le cube est $x$, et la fonction $y=\sqrt[3]x$ a domaine et plage $\mathbb R$.

Deux quantités $x$ et $y$ sont en **proportionnalité inverse** lorsque leur produit est constant, $xy=k$ avec $k\ne0$, c’est-à-dire $y=\dfrac kx$ avec $x\ne0$. Pour $k=12$, les points $(2,6)$, $(3,4)$ et $(6,2)$ appartiennent au graphique, car dans chacun d’eux le produit des coordonnées est $12$. Pour $k>0$, les coordonnées ont le même signe, de sorte que le graphique a une branche dans le premier quadrant, où $x>0$ et $y>0$, et une dans le troisième, où $x<0$ et $y<0$.

Une droite **asymptote** est une droite que les points du graphique approchent de plus en plus lorsque $x$ ou $y$ devient très grand en valeur absolue. Les asymptotes de $y=\dfrac kx$ sont les deux axes, et la courbe ne les rejoint pas. Avec $k=12$, pour $x=0.01$, nous avons $y=1200$, un point proche de l’axe vertical ; pour $x=1200$, nous avons $y=0.01$, un point proche de l’axe horizontal.

Dans la fonction $y=\dfrac1{x-h}+k$, l’asymptote vertical est la droite $x=h$, où $h$ est le nombre exclu du domaine. L’asymptote horizontal est la droite $y=k$, car pour $x$ très grande en valeur absolue la fraction est proche de zéro et la fonction est proche de $k$. La figure montre $y=\dfrac1{x-2}-1$, c’est-à-dire le graphique de $y=\dfrac1x$ décalé les unités $2$ vers la droite et $1$ vers le bas ; les deux droites pointillées sont ses asymptotes $x=2$ et $y=-1$. La courbe a une branche à gauche et une à droite de la droite $x=2$ ; à $x=1$, elle est égale à $\dfrac1{-1}-1=-2$ et à $x=3$ elle est égale à $\dfrac11-1=0$.

::grafico{f="1/(x-2)-1" xmin=-3 xmax=7 ymin=-5 ymax=4 asintoti="x=2;y=-1" titolo="La translation déplace les asymptotes sur les droites x = 2 et y = -1."}
:::

:::esempio{titolo="Données et choix d’un modèle"}
Le type de fonction est reconnu à partir de la façon dont la question décrit le changement de la quantité.

- Une quantité commence à $6$ et augmente de $4$ unités chaque minute. L’augmentation est la même chaque minute, donc la fonction est affine avec la pente $4$. Après $t$ minutes, la quantité est égale à $6+4t$, et après $3$ minutes, elle est égale à $18$.
- Une quantité commence à $6$ et double chaque minute. Chaque minute est multipliée par $2$, donc après $n$ minutes elle est égale à $6\cdot2^n$, et après $3$ minutes elle est égale à $6\cdot8=48$. La variable $n$ est dans l’exposant, donc la fonction est de type exponentiel.
- Une route est longue de $12$ kilomètres. Le temps est le rapport distance/vitesse, donc à une vitesse de $v$ kilomètres par heure, avec $v>0$, le temps en heures est $\dfrac{12}{v}$. Temps et vitesse sont en proportionnalité inverse, et à $4$ kilomètres par heure le voyage prend $3$ heures.
:::

## Transformations et symétries

:::teorema{#trasformazioni titolo="Translations et changements d’échelle"}
Une **translation** est un déplacement de l’ensemble du graphique, sans déformation. Un changement d’échelle multiplie toutes les coordonnées verticales, ou toutes les coordonnées horizontales, par le même nombre. Si $(u,v)$ appartient au graphique de $f$, c’est-à-dire $v=f(u)$, alors les points suivants appartiennent aux graphiques transformés :

- $(u,v+k)$ pour $y=f(x)+k$, translation verticale par $k$, vers le haut si $k>0$ ;
- $(u+h,v)$ pour $y=f(x-h)$, translation horizontale par $h$, à droite si $h>0$ ;
- $(u,av)$ pour $y=af(x)$, dans lequel les coordonnées verticales sont multipliées par $a$ ;
- $\left(\dfrac{u}{b},v\right)$ pour $y=f(bx)$, avec $b\ne0$, dans lequel les coordonnées horizontales sont divisées par $b$.

Les opérations écrites à l’extérieur de $f$ changent les coordonnées verticales et celles écrites à l’intérieur de $f$ changent les coordonnées horizontales. En effet, la nouvella fonction prend la valeur $v$ lorsque l’expression à l’intérieur de $f$ équivaut à $u$ ; pour $y=f(x-h)$, cela nécessite $x-h=u$, c’est-à-dire $x=u+h$.

Par exemple, laissez $f(4)=-2$ et $g(x)=f(x+3)-1$. L’expression à l’intérieur de $f$ est égale à $4$ lorsque $x+3=4$, donc pour $x=1$. Puis $g(1)=f(4)-1=-2-1=-3$. Le point $(4,-2)$ du graphique de $f$ correspond au point $(1,-3)$ du graphique de $g$, trois unités plus à gauche et une unité plus à bas. Les deux opérations agissent sur des coordonnées différentes et les deux sont appliquées.
:::

:::esempio{titolo="Parabole obtenue par translation"}
La fonction $f(x)=(x-2)^2+1$ est obtenue à partir de $x^2$ en remplaçant $x$ par $x-2$ et en ajoutant $1$. Le graphique de $y=x^2$ est donc translaté par $2$ vers la droite et $1$ vers le haut. Le sommet $(0,0)$ se déplace vers le point $(2,1)$ et la valeur minimale passe de $0$ à $1$.

Poser $x=0$ donne $f(0)=(0-2)^2+1=5$, donc l’ordonnée à l’origine est le point $(0,5)$. La valeur minimale $1$ est la coordonnée verticale du sommet et la valeur $5$ est la coordonnée verticale de l’intersection ; les deux valeurs coïncident seulement lorsque le sommet se trouve sur l’axe vertical, comme dans $y=x^2$.

La figure marque le sommet $(0,0)$ de $y=x^2$, le sommet $(2,1)$ et l’ordonnée à l’origine $(0,5)$ de $y=(x-2)^2+1$.

::grafico{f="x^2;(x-2)^2+1" xmin=-2 xmax=5 ymin=-1 ymax=8 punti="0,0;2,1;0,5" titolo="Le sommet et l’ordonnée à l’origine permettent de distinguer les deux paraboles."}
:::

:::definizione{#parita titolo="Fonctions paires et impaires"}
Les deux propriétés suivantes comparent la valeur de la fonction à $x$ avec sa valeur au nombre $-x$ opposé sur un domaine symétrique à peu près zéro, c’est-à-dire un domaine qui contient $-x$ chaque fois qu’il contient $x$.

- Une fonction est **paire** si $f(-x)=f(x)$ pour tout $x$ de son domaine, autrement dit si elle prend la même valeur en deux points opposés. Son graphique est symétrique autour de l’axe vertical, c’est-à-dire, s’il contient $(x,y)$, il contient également $(-x,y)$.
- Une fonction est **impaire** si $f(-x)=-f(x)$ pour tout $x$ de son ensemble de définition. Autrement dit, deux nombres opposés ont des images opposées. Son graphique est symétrique sur l’origine, c’est-à-dire, s’il contient $(x,y)$, il contient également $(-x,-y)$.

Pour vérifier la propriété, remplacer $-x$ par la formule. Pour $f(x)=x^2+3$, on obtient $f(-x)=(-x)^2+3=x^2+3=f(x)$. La fonction est donc paire. Pour $f(x)=x^3-x$, on a $f(-x)=-x^3+x=-(x^3-x)=-f(x)$. La fonction est donc impaire. La fonction $|x|$ est également uniforme, et $\dfrac1x$ est impair sur le domaine $x\ne0$.

Si une fonction impair est définie à zéro, le paramètre $x=0$ donne $f(0)=-f(0)$, donc $2f(0)=0$ et $f(0)=0$.
:::

:::attenzione
La propriété doit être détenue pour *chaque* $x$ dans le domaine. Pour $f(x)=x^3-x$, nous avons $f(1)=0$ et $f(-1)=0$, donc les valeurs à $1$ et à $-1$ coïncident. Cependant, la fonction n’est pas uniforme, car $f(2)=6$ et $f(-2)=-6$.
:::

## Monotonie, extrema et ensemble image

:::definizione{#monotonia titolo="Fonctions croissantes et décroissantes"}
Une fonction est **strictement croissante** sur un intervalle lorsque, comme $x$ augmente dans cet intervalle, $f(x)$ augmente aussi, c’est-à-dire que le graphique augmente de gauche à droite. Dans les symboles, pour chaque paire de nombres $a$ et $b$ dans l’intervalle, $a<b$ implique $f(a)<f(b)$. C’est **strictement décroissante** quand, comme $x$ augmente, la valeur $f(x)$ diminue, c’est-à-dire $a<b$ implique $f(a)>f(b)$. Dans les deux cas, il est appelé **strictement monotone** sur cet intervalle.

Si l’égalité est également permise, $f(a)\le f(b)$, la fonction augmente au sens non strict. Une fonction constante augmente au sens non strict et non strictement. Dans le reste du chapitre, « augmenter » et « diminuer » sans autre mot signifie strictement augmenter et diminuer strictement.

Par exemple, $f(x)=(x-2)^2+1$ diminue sur $(-\infty,2]$ et augmente sur $[2,+\infty)$, car $(x-2)^2$ est le carré de la distance de $x$ de $2$, ce qui diminue jusqu’à $x$ atteint $2$ puis augmente. Les valeurs sont $f(0)=5$, $f(1)=2$, $f(2)=1$, $f(3)=2$, $f(4)=5$.

La monotonicité compare deux valeurs entre elles et ne détermine pas leur signe. La fonction $x-100$ augmente même là où elle est négative ; par exemple, à $x=1$, elle est égale à $-99$ et à $x=2$ elle est égale à $-98$, ce qui est supérieur à $-99$.
:::

:::definizione{#estremi titolo="Maximum et minimum"}
Le **minimum absolu** d’une fonction sur un domaine est la plus petite des valeurs que prend la fonction, c’est-à-dire un nombre $m=f(x_0)$ tel que $f(x)\ge m$ pour chaque $x$ dans le domaine. Le nombre $x_0$ auquel le minimum est atteint est appelé un point minimum. Le **maximum absolu** est le plus grand des valeurs. Maxima et les minima sont appelés *extrema*.

Pour $f(x)=(x-2)^2+1$ sur $\mathbb R$, le minimum absolu est $m=1$ et le point minimum est $x_0=2$. La réponse à « où est atteint le minimum ? » est $x=2$ ; la réponse à « quelle est la valeur minimale ? » est $1$.

L’extrema dépend du domaine. La même fonction sur l’intervalle $[3,5]$ augmente, car $[3,5]$ est contenu dans $[2,+\infty)$. Le minimum est donc atteint au point final gauche et égal à $f(3)=1+1=2$ ; le maximum est atteint au point final droit et égal à $f(5)=9+1=10$. Le sommet ne joue aucun rôle, car $2$ n’appartient pas à $[3,5]$. Le graphique monte sans rupture de la hauteur $2$ à la hauteur $10$, donc la fonction prend chaque valeur intermédiaire et la plage est $[2,10]$.
:::

:::definizione{#estremi-relativi titolo="Extrema relatifs et comparaison locale"}
Un **maximum relatif** est une valeur $f(x_0)$ supérieure ou égale aux valeurs prises par la fonction aux entrées du domaine proche de $x_0$. Un **minimum relatif** est une valeur inférieure ou égale à celle des entrées voisines. Pour un extrême relatif, la comparaison ne concerne qu’une région autour de $x_0$ ; pour un extrême absolu, elle concerne l’ensemble du domaine.

Par exemple, que le graphique d’une fonction soit la droite cassée, c’est-à-dire la droite constituée de segments consécutifs, joignant les points $(-2,5)$, $(0,2)$, $(1,4)$ et $(3,1)$. La valeur $4$, atteinte à $x=1$, est un maximum relatif, car le graphique monte jusqu’à $x=1$ et tombe immédiatement après ; le maximum absolu est plutôt $5$, atteint à $x=-2$. La valeur $2$, atteinte à $x=0$, est un minimum relatif, car le graphique descend à $x=0$ et augmente immédiatement après ; le minimum absolu est plutôt $1$, atteint à $x=3$. Un extrémum relatif à l’intérieur du domaine est reconnu en comparant les valeurs voisines des deux côtés ; le signe de la coordonnée verticale ne joue aucun rôle.
:::

:::esempio{titolo="Ensemble image et nombre de solutions"}
Le graphique de $f(x)=(x+2)^2-1$ est une parabole avec sommet $(-2,-1)$. Le carré $(x+2)^2$ prend toutes les valeurs non négatives, donc la plage est $[-1,+\infty)$.

Les solutions de $f(x)=k$ sont les coordonnées horizontales des points où la droite horizontale $y=k$ rencontre la parabole. L’équation $(x+2)^2-1=k$ est équivalente à $(x+2)^2=k+1$.

- Si $k>-1$, le côté droit est positif et il y a deux solutions. Pour $k=3$, nous avons $(x+2)^2=4$, donc $x+2=2$ ou $x+2=-2$, donnant $x=0$ ou $x=-4$.
- Si $k=-1$, nous avons $(x+2)^2=0$ et il y a exactement une solution, $x=-2$, la coordination horizontale du sommet.
- Si $k<-1$, la droite est négative, l’équation n’a donc pas de solution.

L’équation a des solutions exactement quand $k$ appartient à la plage. Le nombre de solutions est le nombre de ces points de rencontre, donc il est compté sur le graphique sans calculer les racines à chaque fois.
:::

## Exponentielles et modèles de croissance

:::definizione{#esponenziale titolo="Fonction exponentielle"}
Une **fonction exponentielle** a la variable $x$ dans l’exposant : $f(x)=a^x$. Le nombre $a$ est appelé **base** et satisfait $a>0$ et $a\ne1$. Pour $a=2$, nous obtenons le tableau suivant.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|
| $2^x$ | $\dfrac14$ | $\dfrac12$ | $1$ | $2$ | $4$ | $8$ |

Chaque fois que $x$ augmente de $1$, la valeur est multipliée par la base. Un exposant négatif indique la réciproque de la puissance avec l’exposant positif, donc $2^{-2}=\dfrac1{2^2}=\dfrac14$. Pour $a>1$, un exposant négatif donne donc une valeur entre zéro et un, ce qui est positif.

Les propriétés suivantes sont maintenues pour chaque base.

- Le domaine est $\mathbb R$ et la plage est $(0,+\infty)$. Toutes les valeurs sont positives, de sorte que les équations comme $a^x=0$ et $a^x=-3$ n’ont aucune solution.
- Nous avons $a^0=1$, donc le graphique passe par $(0,1)$.
- Si $a>1$ la fonction augmente strictement ; si $0<a<1$ elle diminue strictement.
- L’axe horizontal $y=0$ est un asymptote ; par exemple $2^{-10}=\dfrac1{1024}$ est proche de zéro.

Comme $a^{-x}=\left(\dfrac1a\right)^x$, la fonction avec base $\dfrac1a$ prend à $x$ la valeur que celle avec base $a$ prend à $-x$. Les deux graphiques sont donc symétriques autour de l’axe vertical. Dans la figure, la courbe $y=2^x$ monte de gauche à droite et la courbe $y=2^{-x}=\left(\dfrac12\right)^x$ tombe. Les deux courbes se rencontrent à $(0,1)$ et restent au-dessus de l’axe horizontal.

::grafico{f="2^x;2^(-x)" xmin=-3 xmax=3 ymin=-0.5 ymax=8 titolo="Deux bases inverses l’une de l’autre donnent des courbes symétriques par rapport à l’axe des ordonnées."}
:::

:::teorema{#equazioni-esponenziali titolo="Comparaison d’exponentielles"}
La fonction $a^x$ est strictement monotonique, donc elle attribue différentes valeurs à différents exposants. $a^u=a^v$ est donc équivalent à $u=v$. Pour résoudre une équation exponentielle, écrivez les deux côtés comme des puissances de la même base et assimilez les exposants. Dans l’équation $4^x=8$, la base commune est $2$. Nous avons $4^x=(2^2)^x=2^{2x}$ et $8=2^3$, donc l’équation devient $2^{2x}=2^3$. L’équation des exposants donne $2x=3$, donc $x=\dfrac32$.

Dans les inégalités, la direction dépend de la base.

- Si $a>1$, la fonction augmente et $a^u>a^v$ est équivalent à $u>v$.
- Si $0<a<1$, la fonction diminue et $a^u>a^v$ est équivalent à $u<v$, la direction étant inversée. Par exemple, $\left(\dfrac12\right)^x>\dfrac14=\left(\dfrac12\right)^2$ donne $x<2$.

Lorsque $a^{2x}$ et $a^x$ se produisent, définissez $u=a^x$. Ensuite, $a^{2x}=(a^x)^2=u^2$ et l’équation ne contient que $u$, avec la condition $u>0$. Dans l’équation $4^x-5\cdot2^x+4=0$, le paramètre $u=2^x$ donne $u^2-5u+4=0$, ou $(u-1)(u-4)=0$, donc $u=1$ ou $u=4$. De $2^x=1=2^0$ nous obtenons $x=0$, et de $2^x=4=2^2$ nous obtenons $x=2$.
:::

:::esempio{titolo="Variations successives en pourcentage et division par deux"}
Une quantité qui commence à $N_0$ et est multipliée par le même nombre $r>0$ à chaque intervalle de temps équivaut à $N_n=N_0r^n$ après les intervalles $n$.

Augmenter une quantité par $10\%$ signifie la multiplier par $1+\dfrac{10}{100}=1.1$. Une quantité qui équivaut à $200$ et qui croît de $10\%$ à chaque intervalle équivaut à $200\cdot1.1=220$ après le premier intervalle et à $220\cdot1.1=242$ après le second, en accord avec $200\cdot1.1^2=242$. La première augmentation est $20$ et la seconde est $22$, car la seconde est $10\%$ de la valeur qui a déjà augmenté.

Le **demi-vie** est l’intervalle de temps dans lequel une quantité est réduite à la moitié. Supposons qu’une masse de $160\,\mathrm g$ diminue de moitié toutes les $3$ heures. En $t$ heures, il y a des intervalles de réduction de moitié de $\dfrac t3$ et à chaque intervalle, la masse est multipliée par $\dfrac12$. Le modèle est $M(t)=160\left(\dfrac12\right)^{\frac t3}$, avec $t\ge0$ en heures et $M$ en grammes. Après $9$ heures, l’exposant est égal à $\dfrac93=3$ et $M(9)=160\cdot\dfrac18=20\,\mathrm g$. L’exposant compte les intervalles de $3$ heures, donc le temps est remplacé en heures.
:::

## Logarithmes et équations logarithmiques

:::definizione{#logaritmo titolo="Le logarithme comme exposant"}
Le **logarithme** à la base $a$ d’un nombre $b$ est l’exposant auquel $a$ est élevé pour obtenir $b$, et il est écrit $\log_a b$. Par exemple, $\log_2 8=3$, parce que $2^3=8$. Dans les symboles, $\log_a b=c$ est équivalent à $a^c=b$, et donc $a^{\log_a b}=b$.

La base satisfait $a>0$ et $a\ne1$. L’argument $b$ doit être positif, car les puissances $a^c$ sont tous positifs. Pour chaque base, nous avons $\log_a1=0$, parce que $a^0=1$, et $\log_a a=1$, parce que $a^1=a$.

Un logarithme est un exposant, donc c’est n’importe quel nombre réel, y compris un nombre négatif. Pour calculer $\log_3\dfrac1{27}$, écrire $\dfrac1{27}=\dfrac1{3^3}=3^{-3}$, donc $\log_3\dfrac1{27}=-3$. Avec une base supérieure à $1$, le logarithme est négatif pour les arguments entre $0$ et $1$.

La fonction logarithmique $y=\log_a x$ a le domaine $(0,+\infty)$ et la plage $\mathbb R$. C’est l’inverse de la fonction exponentielle avec la même base ; par exemple, l’exponentielle assigne $2^3=8$ à l’exposant $3$, et le logarithme attribue l’exposant $3$ à la valeur $8$. Comme l’exponentiel, il augmente strictement si $a>1$ et diminue strictement si $0<a<1$.

Le symbole $\ln$ indique le **logarithme népérien**, c’est-à-dire le logarithme dont la base est le nombre $e$, dont la valeur est approximativement $2.718$ ; depuis $e>1$, la fonction $\ln x$ augmente.
:::

:::teorema{#proprieta-logaritmi titolo="Propriétés des logarithmes"}
Soit $a>0$, $a\ne1$ et $u,v>0$. Le logarithme d’un produit est la somme des logarithmes, le logarithme d’un quotient est la différence des logarithmes, et l’exposant de l’argument se déplace devant le logarithme comme facteur :
$$
\log_a(uv)=\log_a u+\log_a v,\qquad
\log_a\frac uv=\log_a u-\log_a v,
$$
$$
\log_a(u^r)=r\log_a u.
$$
La propriété produit découle de la règle de puissance $a^p a^q=a^{p+q}$. Définit $p=\log_a u$ et $q=\log_a v$, c’est-à-dire $a^p=u$ et $a^q=v$. Puis $uv=a^{p+q}$, donc $\log_a(uv)=p+q$. Les deux autres propriétés suivent de la même manière les règles pour un quotient et pour une puissance d’une puissance.

Par exemple, $\log_2 6+\log_2\dfrac43=\log_2\left(6\cdot\dfrac43\right)=\log_2 8=3$.

La formule de changement de base exprime un logarithme à n’importe quelle base en termes de logarithmes naturels : $\log_a b=\dfrac{\ln b}{\ln a}$. Le dénominateur est non nul parce que $a\ne1$.

La fonction $\ln(x^2)$ est définie pour chaque $x\ne0$, car $x^2>0$. Comme $x^2=|x|^2$ et $|x|>0$, nous avons $\ln(x^2)=2\ln|x|$ pour chaque $x\ne0$. L’expression $2\ln x$ est définie uniquement pour $x>0$.
:::

:::attenzione
Il n’y a pas de propriété analogue pour le logarithme d’une somme ; par exemple $\log_2(4+4)=\log_28=3$, alors que $\log_24+\log_24=2+2=4$.

Lorsque deux logarithmes sont combinés en un seul, les conditions de positivité sur les deux arguments originaux demeurent. Le produit $x(x-2)$ est également positif pour $x=-2$, où il est égal à $8$, mais à $x=-2$, les logarithmes $\log_2x$ et $\log_2(x-2)$ ne sont pas définis.
:::

:::esempio{#equazioni-logaritmiche titolo="Résolution d’équations et vérification des conditions d’existence"}
Dans l’équation $\log_2x+\log_2(x-2)=3$, les deux arguments doivent être positifs, de sorte que $x>0$ et $x-2>0$, donnant $x>2$. Par la propriété du produit, l’équation devient $\log_2\big(x(x-2)\big)=3$ et, par la définition de logarithme, $x(x-2)=2^3=8$. Cela donne $x^2-2x-8=0$, ou $(x-4)(x+2)=0$, donc $x=4$ ou $x=-2$. Seul $4$ satisfait $x>2$, donc la solution est $x=4$. Comme un chèque, $\log_24+\log_22=2+1=3$.

Dans l’inégalité $\log_{\frac13}(x-1)>-1$ l’argument doit être positif, donc $x>1$. Comme $\left(\dfrac13\right)^{-1}=3$, nous avons $-1=\log_{\frac13}3$ et l’inégalité devient $\log_{\frac13}(x-1)>\log_{\frac13}3$. La base est inférieure à $1$, donc le logarithme diminue et, en passant aux arguments, la direction est inversée. Cela donne $x-1<3$, donc $x<4$. Les deux conditions $x>1$ et $x<4$ se maintiennent ensemble, donc la solution est $1<x<4$.
:::

## Composition et fonctions réciproques

:::definizione{#composizione titolo="Composée de deux fonctions et ensemble de définition"}
**Composer** deux fonctions signifie les appliquer l’une après l’autre, de sorte que la valeur produite par la première devient l’entrée de la seconde. La fonction qui applique $g$ d’abord puis $f$ est écrite $f\circ g$, est lue « $f$ composée avec $g$ » et est définie par $(f\circ g)(x)=f(g(x))$. Avec $f(x)=x^2$ et $g(x)=x+1$, pour $x=3$, nous avons $g(3)=4$ et $f(4)=16$, donc $(f\circ g)(3)=16$. Pour chaque $x$, $(f\circ g)(x)=(x+1)^2$.

L’ordre est important. Dans l’ordre contraire, nous avons $(g\circ f)(x)=g(x^2)=x^2+1$, et pour $x=3$, cela donne $10$. Les deux expressions sont égales lorsque $x^2+2x+1=x^2+1$, c’est-à-dire uniquement pour $x=0$.

Le domaine de $f\circ g$ est composé du $x$ dans le domaine de $g$ pour lequel la valeur $g(x)$ appartient au domaine de $f$. Avec $f(u)=\sqrt u$ et $g(x)=6-3x$, la fonction composite est $\sqrt{6-3x}$. La fonction $g$ est définie pour chaque $x$, alors que $f$ nécessite une entrée non négative, donc $6-3x\ge0$, donnant $x\le2$.

Dans la somme $f+g$ et dans le produit $fg$, $f(x)$ et $g(x)$ sont calculés à la même entrée $x$ et puis les deux valeurs sont ajoutées ou multipliées ; ces opérations sont différentes de la composition. Avec $f(x)=x^2$ et $g(x)=x+1$, nous avons $(f+g)(3)=9+4=13$, alors que $(f\circ g)(3)=16$.
:::

:::definizione{#inversa titolo="Injectivité et fonctions réciproques"}
Une fonction est **injective** si différentes entrées ont toujours des valeurs différentes. Une fonction strictement monotonique est injective.

Si $f$ est injective, chaque valeur $y$ dans la plage provient d’une entrée $x$. La **fonction réciproque**, écrit $f^{-1}$, attribue cette entrée à chaque $y$ dans la plage de $f$, c’est-à-dire $f^{-1}(y)=x$ est équivalent à $f(x)=y$. Le domaine de $f^{-1}$ est la gamme de $f$ et la gamme de $f^{-1}$ est le domaine de $f$.

Pour trouver l’inverse, écrivez $y=f(x)$ et résolvez pour $x$. Pour $f(x)=4x-1$, à partir de $y=4x-1$ nous obtenons $y+1=4x$ puis $x=\dfrac{y+1}{4}$. Donc $f^{-1}(y)=\dfrac{y+1}{4}$. Comme un chèque, $f(2)=7$ et $f^{-1}(7)=\dfrac{7+1}{4}=2$. La notation $f^{-1}$ indique la fonction réciproque ; la réciproque $\dfrac1{f(x)}$ est une opération différente. Comme $f(7)=4\cdot7-1=27$, nous avons $\dfrac1{f(7)}=\dfrac1{27}$, alors que $f^{-1}(7)=2$.

Si $(x,y)$ est un point du graphique de $f$, alors $(y,x)$ est un point du graphique de $f^{-1}$. Deux points avec leurs coordonnées échangées sont symétriques à propos de la droite $y=x$, de sorte que les graphiques de $f$ et $f^{-1}$ sont symétriques à propos de cette droite.
:::

:::esempio{titolo="Restreindre une fonction non injective"}
La fonction $f(x)=x^2$ sur $\mathbb R$ n’est pas injective, car $f(2)=f(-2)=4$. Pour obtenir une fonction avec un inverse, le domaine est **restreinte**, c’est-à-dire que la même formule est considérée sur une partie du domaine où la fonction est injective.

- Sur $[0,+\infty)$ la fonction $x^2$ est strictement croissante. De $y=x^2$ avec $x\ge0$ nous obtenons $x=\sqrt y$, donc l’inverse est la racine carrée.
- Sur $(-\infty,0]$, il est décroissante stricte. De $y=x^2$ avec $x\le0$ nous obtenons $x=-\sqrt y$ ; par exemple $f(-3)=9$ et $-\sqrt9=-3$.

Dans les deux cas, l’inverse a le domaine $[0,+\infty)$, qui est la plage de $x^2$. Le signe devant la racine dépend de la partie du domaine qui a été conservé.

La figure montre les courbes $y=x^2$ et $y=\sqrt x$ et la droite $y=x$, avec la même unité sur les deux axes. Les deux courbes sont symétriques sur la droite ; par exemple, $(2,4)$ appartient à $y=x^2$ et $(4,2)$ à $y=\sqrt x$.

::grafico{f="x^2;sqrt(x);x" uguale=1 xmin=0 xmax=4 ymin=0 ymax=4 titolo="Sur la demi-droite positive, la fonction carré et la fonction racine carrée sont réciproques l’une de l’autre."}
:::
