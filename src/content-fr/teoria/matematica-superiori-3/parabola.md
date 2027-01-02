---
titolo: "Paraboles et problèmes du second degré"
sommario: "Construire la parabole à partir du foyer et de la directrice. Déterminer le sommet, les intersections et les tangentes, puis résoudre des problèmes de recherche de maximum."
---

## Foyer, directrice et axe de symétrie

:::definizione{#fuoco titolo="Foyer et directrice"}
Une **Parabole** est l’ensemble de points dans le plan qui sont également loin d’un point fixe $F$, appelé le foyer, et une droite $d$, appelée la directrice. L’accent est mis sur la directrice. La distance entre $d$ et $d$ est mesurée le long de la perpendiculaire au point en question.

Lorsque $d$ est horizontal, la droite verticale passant par $F$ est l’axe de symétrie de la parabole. Écrire $h$ pour la coordination x de l’axe et $k$ pour la coordination y du sommet. Ensuite, le foyer peut être écrit sous la forme de $F(h,k+p)$ et la directrice sous la forme de $y=k-p$. Le nombre $p\ne 0$ est le déplacement vertical signé du sommet $V(h,k)$ vers le foyer. Sa valeur absolue est aussi la distance entre $V$ et la directrice.
:::

::::teorema{#equazione-distanze titolo="Dérivé de l’équation des distances"}
Avec $F(h,k+p)$ et $d:y=k-p$, l’équation de la parabole est
$$
(x-h)^2=4p(y-k).
$$
Comme $(x-h)^2\ge 0$, chaque point satisfait $y\ge k$ lorsque $p>0$ et $y\le k$ lorsque $p<0$. Sur l’axe $x=h$, nous obtenons $y=k$, donc le sommet est le seul point de la parabole sur cet axe.

:::dimostrazione
Pour un point $P(x,y)$, écrivez les deux distances et carréz-les. Les deux distances sont non négatives, donc l’égalité des carrés est équivalente à l’égalité initiale.
$$
\begin{aligned}
\sqrt{(x-h)^2+(y-k-p)^2}&=|y-k+p|\\[6pt]
(x-h)^2&=(y-k+p)^2-(y-k-p)^2\\[6pt]
&=4p(y-k).
\end{aligned}
$$
Substituer $x=h+s$ ou $x=h-s$ fait que le carré sur la gauche est égal à $s^2$. Les deux coordonnées x à la même distance de l’axe ont donc la même coordination y.
:::
::::

:::esempio{titolo="Du diagramme à l’équation"}
Soit $F(0,1)$ et $d:y=-1$. Le sommet est à mi-chemin entre $F$ et le point $D(0,-1)$ où l’axe rencontre la directrice, donc $V=(0,0)$ et $p=1$. L’équation est $x^2=4y$. Le point $P(2,1)$ est sur la courbe parce que $2^2=4\cdot 1$. Le segment horizontal $PF$ et la perpendiculaire de $P$ à la directrice ont tous deux une longueur $2$.

::grafico{f="x^2/4;-1" legenda="y=\dfrac{x^2}{4};y=-1" xmin=-4 xmax=5 ymin=-2 ymax=4.5 uguale=1 punti="0,1,pieno,F;0,0,pieno,V;0,-1,pieno,D;2,1,pieno,P;2,-1,pieno,H" segmenti="0,1,2,1;2,-1,2,1" titolo="Les distances PF et PH sont égales car P est sur la parabole"}
:::

:::esempio{titolo="La direction au-dessus de l’axe"}
Soit $F(1,-2)$ et $d:y=2$. L’axe est la droite verticale à travers le foyer, donc $x=1$. Il rencontre la directrice à $D(1,2)$. Le sommet est également loin de $F$ et $D$ le long de cet axe, de sorte que sa hauteur est la moyenne de $-2$ et $2$. Cela donne $V(1,0)$. Le paramètre $p$ est le déplacement signé du sommet vers le foyer, donc ici il est $-2$ et l’équation est $(x-1)^2=-8y$.

Pour vérifier la façon dont la parabole s’ouvre, trouvez un point à la hauteur du foyer. Poser $y=-2$ donne $(x-1)^2=16$, de sorte que les coordonnées x possibles sont $-3$ et $5$. Pour $P(5,-2)$, le segment horizontal à $F$ a une longueur $5-1=4$. Le segment vertical de $P$ à la directrice a une longueur $2-(-2)=4$. La courbe passe donc par $P$ du côté de la mise au point. La même équation exclut les hauteurs positives car pour $y>0$, son côté droit serait négatif.

::grafico{f="-(x-1)^2/8;2" legenda="y=-\dfrac{(x-1)^2}{8};y=2" xmin=-4 xmax=7 ymin=-4 ymax=3 uguale=1 segmenti="1,-2,5,-2;5,-2,5,2" punti="1,-2,pieno,F;1,0,pieno,V;1,2,pieno,D;5,-2,pieno,P;5,2,pieno,H; -3,-2" titolo="Le point focal est en dessous du sommet. Les deux segments de P au foyer et la directrice ont la longueur 4"}
:::

## Du trinôme du second degré à la forme canonique<span id="de-la-forme-quadratique-au-sommet"></span>

::::teorema{#vertice titolo="Mise sous forme canonique"}
Pour $y=ax^2+bx+c$ avec $a\ne 0$, le quadratique peut être écrit sous la forme de $a(x-h)^2+k$. Dans cette forme $V=(h,k)$ et l’axe de symétrie est $x=h$. Écrire $\Delta=b^2-4ac$ pour le discriminant. Alors
$$
h=-\frac{b}{2a},
\qquad
k=c-\frac{b^2}{4a}=-\frac{\Delta}{4a}.
$$
Le signe de $a$ indique la direction dans laquelle la parabole s’ouvre. Si $a>0$, la plus petite coordination y est $k$. Si $a<0$, la plus grande coordination y est $k$. Dans les deux cas, la valeur extrême se situe à $x=h$.

:::dimostrazione
Le facteur $a$ des termes en $x$ de sorte que le coefficient de $x^2$ à l’intérieur est $1$. Dans le carré $(x+u)^2$, le coefficient de $x$ est $2u$. Pour obtenir $\dfrac{b}{a}$, prenez $u=\dfrac{b}{2a}$.
$$
\begin{aligned}
ax^2+bx+c
&=a\left(x^2+\frac{b}{a}x\right)+c\\[6pt]
&=a\left[\left(x+\frac{b}{2a}\right)^2
-\left(\frac{b}{2a}\right)^2\right]+c\\[6pt]
&=a\left(x+\frac{b}{2a}\right)^2
+c-\frac{b^2}{4a}.
\end{aligned}
$$
Le carré est zéro seulement lorsque $x=-\dfrac{b}{2a}$. C’est donc le point où le quadratique atteint sa valeur extrême.
:::
::::

:::esempio{titolo="Une parabole à ouverture descendante"}
Pour $y=-2x^2+8x-5$, le facteur $-2$ est sur les termes de $x$ et ajouter $4$ pour former le carré. Soustraire la même quantité avant de distribuer le facteur $-2$.
$$
\begin{aligned}
y&=-2(x^2-4x)-5\\
 &=-2\bigl[(x-2)^2-4\bigr]-5\\
 &=-2(x-2)^2+3.
\end{aligned}
$$
Il s’ensuit que $V=(2,3)$. À la distance $1$ de l’axe, c’est-à-dire aux points $x=1$ et $x=3$, le terme $-2(x-2)^2$ est égal à $-2$ et les deux points ont la coordination y $1$. La même égalité est valable pour toute paire de coordonnées x symétriques. Comme $a=-2$, la forme focale-direction donne $p=\dfrac{1}{4a}=-\dfrac18$. L’accent est donc placé sous le sommet et la directrice au-dessus.

::grafico{f="-2*(x-2)^2+3" xmin=-0.5 xmax=4.5 ymin=-8 ymax=4.5 punti="1,1,pieno,A;2,3,pieno,V;3,1,pieno,B" asintoti="x=2" titolo="A et B ont la même ordonnée car leurs abscisses sont à une unité de l’axe de symétrie"}
:::

:::esempio{titolo="Même direction d’ouverture, différentes largeurs"}
Les paraboles $y=x^2$ et $y=4x^2$ ont tous deux un sommet à l’origine et s’ouvrent vers le haut. En hauteur $y=1$, la première rencontre la droite horizontale aux coordonnées x $-1$ et $1$. Pour la seconde, $4x^2=1$, de sorte que les coordonnées x sont $-\dfrac12$ et $\dfrac12$. À la même hauteur, le second accord est de moitié plus large. Le coefficient de $x^2$ est positif dans les deux équations. La différence d’ouverture vient de sa valeur absolue.
:::

:::osservazione
Dans $f(x)=a(x-h)^2+k$, la quantité $(x-h)^2$ est le carré de la distance par rapport à l’axe. À gauche de l’axe, cette distance diminue lorsque $x$ monte vers $h$. À droite, il augmente lorsque $x$ s’éloigne de $h$. Avec $a>0$ les coordonnées suivent le même patron, de sorte que la fonction diminue pour $x\le h$ et augmente pour $x\ge h$. Avec $a<0$, la multiplication par $a$ inverse la comparaison et donne la monotonicité opposée.

Par exemple, pour $f(x)=-3(x-4)^2+2$, les points aux coordonnées x $3$ et $5$ sont tous deux $1$ de l’axe. Leurs coordonnées sont $-1$ et $f(4)=2$. L’ordonnée augmente entre $3$ et $4$ et tombe entre $4$ et $5$. Les coordonnées égales aux paramètres de $[3,5]$ reflètent la symétrie, même si l’ordonnée varie à l’intérieur de l’intervalle. Cela aide à déterminer quand il suffit de comparer les paramètres et quand le sommet doit également être évalué.
:::

::::teorema{#punti-stessa-ordinata titolo="L’axe à partir de deux points à la même hauteur"}
Soit $f(x)=ax^2+bx+c$ avec $a\ne0$. Si $u$ et $v$ sont des coordonnées x distinctes et $f(u)=f(v)$, l’axe de symétrie est à $\dfrac{u+v}{2}$. Cela permet de localiser le sommet lorsqu’un graphique ou un tableau montre deux points à la même hauteur, même si les deux se trouvent sur l’axe des abscisses.

:::dimostrazione
Soustraire les deux valeurs de $f$ pour isoler le facteur $v-u$.
$$
\begin{aligned}
0 &= f(v)-f(u)\\
  &= a(v^2-u^2)+b(v-u)\\
  &= (v-u)\bigl(a(u+v)+b\bigr).
\end{aligned}
$$
Comme $v-u\ne0$, le deuxième facteur est zéro. Ainsi, $\dfrac{u+v}{2}=-\dfrac{b}{2a}$, qui est la coordination x de l’axe.
:::
::::

:::esempio{titolo="Trouver le coefficient quadratique à partir de trois valeurs"}
Supposons que $f(0)=f(4)=1$ et $f(2)=-3$. Les deux premières valeurs donnent l’axe $x=2$. Le troisième est l’ordonnée de l’axe lui-même, donc la forme la plus directe est $f(x)=a(x-2)^2-3$. La condition $f(0)=1$ donne $1=4a-3$, donc $a=1$. Substituer l’autre coordonnées x donne $f(4)=(4-2)^2-3=1$, selon les besoins. Les points $0$ et $4$ sont deux unités de l’axe. Dans la formule, le carré de cette distance est $4$, égal à la hausse de $-3$ à $1$.

::grafico{f="(x-2)^2-3;1" xmin=-1 xmax=5 ymin=-4.1 ymax=5.3 asintoti="x=2" punti="0,1,pieno,A;4,1,pieno,B;2,-3,pieno,V" titolo="L’axe passe par le milieu de la corde horizontale AB"}
:::

## Racines, intersections avec les axes et signe

:::teorema{#zeri titolo="Intersections avec les axes de coordonnées"}
Le graphique de $f(x)=ax^2+bx+c$, avec $a\ne 0$, correspond à l’axe des ordonnées à $(0,c)$ parce que $x=0$ y est. Les points sur l’axe des abscisses ont la coordination y zéro, de sorte que leurs coordonnées x sont les vraies solutions de $f(x)=0$.

- Si $\Delta>0$, le graphique correspond à l’axe des abscisses en deux points distincts. Si $x_1<x_2$ est leur coordonnées x, alors $f(x)=a(x-x_1)(x-x_2)$. Le signe de $f$ est d’accord avec celui de $a$ en dehors de $[x_1,x_2]$ et est opposé entre les racines.
- Si $\Delta=0$, le graphique touche l’axe des abscisses au sommet. Le quadratique est $a(x-h)^2$, donc il a le signe de $a$ pour chaque $x\ne h$.
- Si $\Delta<0$, le graphique se trouve entièrement au-dessus de l’axe des abscisses lorsque $a>0$ et entièrement au-dessous lorsque $a<0$. En effet, $k=-\dfrac{\Delta}{4a}$ a le même signe que $a$, et $a(x-h)^2$ a ce signe ou est zéro.
:::

:::esempio{titolo="Résoudre graphiquement une inéquation"}
Pour résoudre $x^2-4x+3\le 0$, facteur $x^2-4x+3=(x-1)(x-3)$ pour obtenir les racines $1$ et $3$. Pour $x<1$, les deux facteurs sont négatifs, donc le produit est positif. Pour $1<x<3$, les facteurs ont des signes opposés et le produit est négatif. Pour $x>3$, les deux facteurs sont positifs. Puisque l’inégalité inclut l’égalité, la solution est $[1,3]$.

La coordination x du sommet est le point médian des deux racines, à savoir $2$. La substitution de $x=2$ donne la coordination de y $-1$. Le diagramme montre les racines, le signe et la valeur minimale ensemble.

::grafico{f="x^2-4*x+3" xmin=-1 xmax=5 ymin=-2 ymax=8 punti="1,0;3,0;2,-1,pieno,V;0,3" titolo="Sur l’intervalle fermé [1, 3], la courbe se trouve sur l’axe des abscisses ou en dessous"}
:::

:::attenzione
L’équation $(x-2)^2=0$ a la solution unique $2$, qui est une double racine. Le graphique de $y=(x-2)^2$ touche l’axe à $(2,0)$. Puisque le carré est positif de chaque côté, le signe reste positif pour $x\ne2$.
:::

:::esempio{titolo="Compter les points d’intersection lorsque le paramètre varie"}
Considérer $f_q(x)=(x-1)^2+q$, avec $q$ réel. Le paramètre $q$ est l’ordonnée minimale de la parabole. Le déplacer vers le haut ou vers le bas change donc le nombre de zéros, tandis que l’axe reste $x=1$. Le fait de résoudre $f_q(x)=0$ donne $(x-1)^2=-q$. La distance par rapport à l’axe d’une solution dépend de $-q$.

- Si $q=-1$, la distance est $1$, donnant des coordonnées x $0$ et $2$. Entre eux, le carré est inférieur à $1$, donc $f_{-1}(x)<0$.
- Si $q=0$, la distance est zéro. Le seul point commun est $V(1,0)$ et l’axe des abscisses est tangent.
- Si $q=2$, le carré devrait être égal à $-2$. Le graphique reste au-dessus de l’axe et chaque coordonnée est au moins $2$.

L’expansion et le calcul du discriminant donnent les mêmes trois cas parce que $b=-2$, $a=1$ et $c=1+q$ donnent $\Delta=-4q$. La forme Sommet montre l’effet de la translation verticale directement.

::grafico{f="(x-1)^2-1;(x-1)^2;(x-1)^2+2" xmin=-2 xmax=4 ymin=-2.4 ymax=6.5 punti="0,0;2,0;1,0" titolo="Avec le même axe vertical, les courbes ont deux racines, un point de tangence ou aucune intersection avec l’axe des abscisses"}
:::

## Déterminer l’équation à partir des données de l’énoncé

:::teorema{#equazione titolo="Compte tenu du sommet et d’un point"}
Si une parabole avec un axe vertical a un sommet $V(h,k)$ et passe par $P(x_P,y_P)$ avec $x_P\ne h$, commencer par $y=a(x-h)^2+k$. Substituer le point donne
$$
a=\frac{y_P-k}{(x_P-h)^2}.
$$
Si $y_P=k$, le calcul donne $a=0$ et les données sont incompatibles avec une parabole avec un axe vertical. Si $x_P=h$, le point se trouve sur la parabole seulement quand il est le sommet. Dans ce cas, la condition point est déjà maintenue pour chaque $a\ne0$.
:::

:::esempio{titolo="Un sommet et un point"}
Soit $V=(1,-2)$ et $P=(3,6)$. Substituer les coordonnées du point donne
$$
\begin{aligned}
6&=a(3-1)^2-2\\
8&=4a\\
a&=2 .
\end{aligned}
$$
La parabole requise est $y=2(x-1)^2-2$. Le point $Q=(-1,6)$ se trouve à la même distance de l’axe $x=1$ et a donc la même coordination y que $P$. Pour vérifier que la courbe passe par $P$, remplacer pour obtenir $2\cdot 2^2-2=6$, selon les besoins.
:::

:::esempio{titolo="Trois points d’abscisses distinctes"}
Déterminer un graphique quadratique à travers $(0,1)$, $(1,0)$ et $(3,4)$. Comme trois points et aucun sommet sont donnés, commencez par $y=ax^2+bx+c$ et remplacez les trois paires de coordonnées.
$$
\begin{cases}
c=1\\
a+b+c=0\\
9a+3b+c=4
\end{cases}
\qquad\Longrightarrow\qquad
\begin{cases}
c=1\\
a+b=-1\\
3a+b=1 .
\end{cases}
$$
La soustraction de la deuxième équation dans le système à droite à partir du troisième donne $2a=2$, donc $a=1$ et $b=-2$. Le résultat est $y=x^2-2x+1$. Le coefficient $a$ est non nul, et les valeurs à $x=0,1,3$ sont respectivement de $1,0,4$.

En général, trois points avec des coordonnées x distinctes déterminent au plus un polynôme de degré au plus deux. Si deux polynômes de ce degré passaient par les mêmes points, leur différence aurait trois racines distinctes et devrait être le polynôme zéro. Si les trois points sont collinéaires, le polynôme obtenu a un degré au plus, de sorte que les données ne déterminent pas une parabole.
:::

:::esempio{titolo="Deux racines et un point d’ordonnée connue"}
Déterminer la parabole avec les racines $-1$ et $3$ par $P(1,4)$. Les racines fixent les facteurs $x+1$ et $x-3$. Il reste à trouver le coefficient qui étalonne les coordonnées verticales.
$$
\begin{aligned}
y&=a(x+1)(x-3),\\
4&=a(1+1)(1-3)=-4a,\\
a&=-1,\qquad y=-(x+1)(x-3).
\end{aligned}
$$
Puisque $1$ est le point médian entre les racines, $P$ est le sommet. Sa hauteur est positive et $a<0$, de sorte que la courbe est au-dessus de l’axe entre les racines et au-dessous de l’axe en dehors d’eux. Choisir $a=1$ préserverait les deux ordonnées à l’origine, mais à $x=1$, l’ordonnée serait $-4$. Le troisième point distingue deux paraboles avec les mêmes racines.

::grafico{f="-(x+1)*(x-3);(x+1)*(x-3)" xmin=-2.3 xmax=4.3 ymin=-6 ymax=6 punti="-1,0;3,0;1,4,pieno,P" titolo="Les deux paraboles passent par les racines données. La courbe à travers P s’ouvre vers le bas"}
:::

## Droites sécantes, tangentes ou sans point commun avec la parabole

::::teorema{#intersezioni titolo="Substitution dans le système"}
Pour trouver les points communs à la parabole $y=ax^2+bx+c$ et à la droite $y=mx+q$, définissez les deux expressions pour $y$ égales. Les coordonnées x sont donc les solutions de
$$
ax^2+(b-m)x+c-q=0.
$$
Le discriminant est $(b-m)^2-4a(c-q)$. Il est positif pour un séchant, zéro pour une tangente et négatif pour une droite qui manque la parabole. Cette classification s’applique à **droites non verticales**, pour lequel l’équation substituée est quadratique.

:::dimostrazione
Chaque solution $x$ donne un point commun $(x,mx+q)$. Si le discriminant est nul, la différence entre les coordonnées y de la parabole et les facteurs de droite comme $a(x-t)^2$, où $t$ est la double racine. La droite correspond au graphique à $t$, et la différence garde le même signe de chaque côté. C’est la condition de tangence pour une droite non verticale.
:::
::::

:::esempio{titolo="Un scant et son accord"}
Pour $y=x^2$ et $y=x+2$, nous avons
$$
\begin{aligned}
x^2&=x+2\\
x^2-x-2&=0\\
(x+1)(x-2)&=0 .
\end{aligned}
$$
Les coordonnées x sont $-1$ et $2$. Substituer dans la droite donne les points $A(-1,1)$ et $B(2,4)$. Le point médian de la corde $AB$ est $\left(\dfrac12,\dfrac52\right)$. Il est sur la droite parce que $\dfrac12+2=\dfrac52$. La parabole a la coordonnée y $\dfrac14$ à la même coordonnée x, de sorte que le point médian est au-dessus du graphique.

::grafico{f="x^2;x+2" xmin=-2.5 xmax=3.5 ymin=-1 ymax=8.5 punti="-1,1,pieno,A;2,4,pieno,B;0.5,2.5,pieno,M" titolo="La corde AB est portée par la sécante et son milieu M est situé au-dessus de la parabole"}
:::

:::attenzione
La droite verticale $x=1$ ne répond à $y=x^2$ qu’à $(1,1)$. La condition de double racine s’applique lorsque la droite a l’équation $y=mx+q$. Ici, la coordonnée x est déjà fixée à $1$, donc le système donne un seul point sans donner une tangente. La tangente à $(1,1)$ est $y=2x-1$.
:::

## Tangente en un point et tangentes passant par un point donné<span id="tangent-à-un-point-et-tangents-à-travers-un-point"></span>

::::teorema{#tangenti titolo="Condition d’existence d’une racine double"}
La tangente à $y=ax^2+bx+c$, $a\ne0$, au point avec $t$ coordonnées x, a l’équation
$$
y=(2at+b)x+c-at^2.
$$
Le numéro $t$ identifie le point où la droite touche la parabole. Pour trouver une tangente à travers un point donné $P$, gardez $t$ comme un inconnu et imposez la condition que la droite passe à travers $P$.

:::dimostrazione
Pour que $t$ soit une double racine, la différence entre la parabole et la droite $y=mx+q$ doit être égale à $a(x-t)^2$. L’équation des coefficients linéaires et constants donne
$$
\begin{aligned}
ax^2+(b-m)x+c-q&=a(x-t)^2\\
&=ax^2-2atx+at^2,\\[4pt]
\begin{cases}
b-m=-2at\\
c-q=at^2
\end{cases}
&\quad\Longrightarrow\quad
\begin{cases}
m=2at+b\\
q=c-at^2 .
\end{cases}
\end{aligned}
$$
Ces coefficients donnent la seule droite pour laquelle la différence a la double racine $t$.
:::
::::

:::esempio{titolo="Deux tangentes à travers un point extérieur"}
Pour la parabole $y=x^2$, la tangente à $(t,t^2)$ est $y=2tx-t^2$. Déterminer les tangents par $P(0,-4)$. Substituer $P$ donne $-4=-t^2$, donc $t=2$ ou $t=-2$. Les deux droites sont $y=4x-4$ et $y=-4x-4$.

Pour la première droite, la différence $x^2-(4x-4)$ est $(x-2)^2$. Pour la seconde, c’est $(x+2)^2$. Les doubles intersections sont donc respectivement $(2,4)$ et $(-2,4)$. Le point $P$ se trouve sur les deux droites parce qu’elles ont toutes deux l’intercepte y $-4$.

::grafico{f="x^2;4*x-4;-4*x-4" xmin=-4 xmax=4 ymin=-5.5 ymax=8.5 punti="0,-4,pieno,P;2,4,pieno,A;-2,4,pieno,B" titolo="Les tangents à travers P touchent la parabole à A et B"}
:::

:::osservazione
Pour une tangente parallèle à une droite donnée, la pente $m$ est déjà connue. Déterminer $t$ à partir de $2at+b=m$. Par exemple, une tangente horizontale a $m=0$, donc $t=-\dfrac{b}{2a}$. Le point de tangence est le sommet et la droite a l’équation $y=k$.
:::

::::teorema{#corda-tangente-parallela titolo="Un accord et sa tangente parallèle"}
Soit $f(x)=ax^2+bx+c$ avec $a\ne0$. La tangente parallèle à la corde joignant les points à des coordonnées x distinctes touche $u$ et $v$ à $t=\dfrac{u+v}{2}$. La tangente passe par $(t,f(t))$, alors que le point médian de la corde a généralement une coordonnée différente.

:::dimostrazione
Diviser le changement d’ordonnées par $v-u$ pour obtenir la pente de la corde.
$$
\begin{aligned}
m_{\mathrm{corde}}&=\frac{f(v)-f(u)}{v-u}\\[4pt]
&=\frac{(v-u)\bigl(a(v+u)+b\bigr)}{v-u}\\[4pt]
&=a(v+u)+b.
\end{aligned}
$$
La pente de la tangente à $t$ est $2at+b$. Comme les deux droites sont parallèles, leurs pentes sont égales. La soustraction de $b$ et la division par $2a$ donnent la moyenne des deux coordonnées x.
:::
::::

:::esempio{titolo="La tangente parallèle à une corde en pente"}
Sur $f(x)=x^2+1$, les points aux coordonnées x $0$ et $4$ sont $A(0,1)$ et $B(4,17)$. L’accord a la pente $\dfrac{17-1}{4-0}=4$ et se trouve sur $y=4x+1$. La tangente parallèle touche $x=2$. Comme $f(2)=5$, la tangente est $y=4(x-2)+5=4x-3$. L’accord a une fréquence $9$ à $x=2$. Les deux droites ont la même pente, de sorte que leurs coordonnées diffèrent par $4$ à chaque coordonnées x. Pour vérifier la tangence, $x^2+1-(4x-3)=(x-2)^2$, qui est zéro seulement au point de contact.

::grafico{f="x^2+1;4*x+1;4*x-3" xmin=-1 xmax=5 ymin=-4.5 ymax=20 punti="0,1,pieno,A;4,17,pieno,B;2,5,pieno,T;2,9,pieno,M" segmenti="2,5,2,9" titolo="Le point de tangence T a la même coordination x que la corde mi-point M. Les droites sont parallèles"}
:::

:::osservazione
Pour compter les tangents par $P(u,v)$, remplacer ce point par la formule de la tangente par $t$. En utilisant $f$ pour le quadratique, la condition peut être écrite comme un carré.
$$
\begin{aligned}
v&=(2at+b)u+c-at^2\\
 &=f(u)-a(t-u)^2,\\[3pt]
(t-u)^2&=\frac{f(u)-v}{a}.
\end{aligned}
$$
Le signe du dernier côté droit détermine le nombre de points de tangence. S’il est positif, il y a deux valeurs de $t$, donc deux droites de pentes différentes. Si elle est zéro, $P$ se trouve sur la parabole et la tangente y touche. Si elle est négative, il n’y a pas de vraies tangentes à travers $P$. Par exemple, pour $f(x)=4-x^2$ et $P(0,5)$, le rapport est $\dfrac{4-5}{-1}=1$, donc $t=\pm1$. Le coefficient quadratique est négatif, donc dans ce cas le point donnant deux tangents est au-dessus de la courbe à la même coordonnée x. Les deux droites sont $y=5+2x$ et $y=5-2x$.
:::

## Paraboles à axe horizontal

:::definizione{#orizzontale titolo="Échange des coordonnées"}
Une parabole avec un axe horizontal a une équation
$$
x=a(y-k)^2+h,\qquad a\ne0.
$$
Le sommet est $V(h,k)$ et l’axe est l’équation $y=k$. Le carré est zéro lorsque $y=k$, donc pour $a>0$, la plus petite coordonnée x est $h$ et la parabole s’ouvre à droite. Pour $a<0$, la plus grande coordination x est $h$ et la parabole s’ouvre à gauche.

La réécriture $(y-k)^2=4p(x-h)$ donne $p=\dfrac{1}{4a}$. Le déplacement du sommet vers le foyer est maintenant horizontal. Le foyer est $F(h+p,k)$ et la directrice est $x=h-p$.
:::

:::esempio{titolo="Une abscisse et deux ordonnées"}
Pour $x=(y-1)^2-2$, le sommet est $(-2,1)$. Le paramètre $x=2$ donne $(y-1)^2=4$, donc $y=1\pm2$. La droite verticale $x=2$ répond donc à la parabole aux points $(2,-1)$ et $(2,3)$. Les deux points sont à la distance $2$ de l’axe $y=1$.

La courbe est le graphique de $x$ en fonction de $y$. Une seule coordonnée x peut cependant correspondre à deux coordonnées y, comme le montre la droite verticale à travers les deux points. Le graphique d’une fonction $y=f(x)$ attribue exactement une coordination y à chaque coordination x dans son domaine.

::grafico{curve="(t-1)^2-2,t,-2,4.3" legenda="x=(y-1)^2-2" xmin=-3.5 xmax=6 ymin=-2.5 ymax=4.5 asintoti="y=1" segmenti="2,-1,2,3" punti="-2,1,pieno,V;2,-1,pieno,A;2,3,pieno,B" titolo="A et B ont la même coordination x et sont symétriques environ y = 1"}
:::

:::esempio{titolo="Les branches supérieures et inférieures d’une parabole horizontale"}
Considérer $x=5-2(y-1)^2$. Le sommet est $(5,1)$ et le graphique se trouve à gauche de la droite verticale à travers elle. Pour exprimer l’ordonnée en fonction de la coordonnée x, isolez d’abord le carré.
$$
\begin{aligned}
(y-1)^2 &= \frac{5-x}{2},\\[4pt]
y_+(x) &= 1+\sqrt{\frac{5-x}{2}},\\[4pt]
y_-(x) &= 1-\sqrt{\frac{5-x}{2}} .
\end{aligned}
$$
Les deux racines carrées nécessitent $x\le5$. La fonction $y_+$ décrit les points au-dessus de l’axe horizontal et $y_-$ les points ci-dessous. Pour $x<5$, ils donnent deux hauteurs distinctes, et pour $x=5$, ils donnent tous deux $1$. Lorsque $x=3$ les coordonnées sont $2$ et $0$, et la corde vertical a la longueur $2$. Le coefficient $2$ dans la racine carrée provient de la division qui isole le carré, donc il reste à l’intérieur de la racine après avoir remplacé $x$.

::grafico{curve="5-2*(t-1)^2,t,1,3.5;5-2*(t-1)^2,t,-1.5,1" legenda="y_+;y_-" xmin=-4 xmax=6 ymin=-1.6 ymax=3.6 segmenti="3,0,3,2;-4,1,5,1" punti="5,1,pieno,V;3,2,pieno,A;3,0,pieno,B" titolo="Les deux fonctions partagent le sommet V. L’accord vertical AB rejoint un point de chaque branche"}
:::

## Valeurs extrêmes sous contraintes

:::esempio{#massimi titolo="Zone d’un enclos contre un mur"}
Il y a $24\,\mathrm{m}$ de clôture pour trois côtés d’un rectangle. Le quatrième côté est contre un mur. Si $x$ est la longueur en mètres de chaque côté perpendiculaire à la paroi, le côté parallèle est $24-2x$. Les deux longueurs doivent être positives, donc $0<x<12$.
$$
\begin{aligned}
A(x)&=x(24-2x)\\
&=-2(x^2-12x)\\
&=-2\bigl[(x-6)^2-36\bigr]\\
&=72-2(x-6)^2 .
\end{aligned}
$$
Puisque le carré est non négatif, $A(x)\le72$. L’égalité est garantie pour $x=6$, qui se situe dans l’intervalle autorisé. Le côté parallèle au mur est long $12\,\mathrm{m}$ et la surface maximale est $72\,\mathrm{m}^2$. La contrainte utilise $x$ deux fois, de sorte que les dimensions qui maximisent l’aire sont dans un rapport de $2$ à $1$.

::grafico{f="72-2*(x-6)^2" xmin=0 xmax=12 ymin=0 ymax=85 punti="0,0,vuoto;6,72,pieno,V;12,0,vuoto" titolo="Le sommet appartient à l’intervalle admissible et donne une aire maximale de 72 mètres carrés"}
:::

:::esempio{titolo="Lorsque le sommet est en dehors de l’intervalle"}
Une arche est modélisée par $y=9-(x-3)^2$. La passerelle d’intérêt occupe seulement la section $4\le x\le 6$. Le sommet a $3$ en coordination x, à l’extérieur de cette section. Pour $4\le x\le 6$, la distance $x-3$ augmente de $1$ à $3$. Son carré augmente avec lui, donc $9-(x-3)^2$ diminue. En conséquence,
$$
y(4)=9-1^2=8,
\qquad
y(6)=9-3^2=0 .
$$
Sur la section spécifiée, le maximum est $8$ et le minimum est $0$. Le maximum du graphique complet serait $9$, mais ce point est à l’extérieur de la passerelle.
:::

:::esempio{titolo="Choisir un prix entier"}
Une école offre un atelier et peut fixer le prix du billet à un nombre entier d’euros de $4$ à $12$. Le nombre de billets prévu au prix $p$ est $30-2p$. Le revenu en euros est le prix multiplié par le nombre de billets, donc le modèle donne
$$
\begin{aligned}
R(p)&=30p-2p^2\\
    &=\frac{225}{2}-2\left(p-\frac{15}{2}\right)^2 .
\end{aligned}
$$
Pour les prix réels, le sommet aurait $\dfrac{15}{2}$ en coordonnées x, entre $7$ et $8$. Le prix doit cependant être un nombre entier. Pour maximiser $R$, trouvez le prix autorisé le plus proche de $\dfrac{15}{2}$. $7$ et $8$ sont à distance $\dfrac12$, donc ils donnent les mêmes revenus. Le calcul direct donne $R(7)=7\cdot16=112$ et $R(8)=8\cdot14=112$. Tous les autres prix autorisés sont plus éloignés du sommet et donnent moins de revenus. La restriction des prix à l’ensemble du nombre change à la fois la valeur maximale et le nombre de prix qui la produisent.
:::
