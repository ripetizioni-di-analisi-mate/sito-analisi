---
titolo: "Caractéristiques géométriques des sections, centres de gravité et moments quadratiques"
sommario: "Calculer l’aire, les moments statiques, le centre de gravité et les moments quadratiques des sections de poutres, y compris les sections composées ou évidées. Déterminer les axes principaux et les moments quadratiques principaux."
---

## Surfaces planes et moments statiques

:::definizione{#figura-piana titolo="Section droite et surface plane"}
La **section droite** d’une poutre est la région occupée par la matière dans un plan de coupe perpendiculaire à l’axe de la poutre. Pour en étudier les propriétés géométriques, on assimile la section à une figure plane, notée $A$, en utilisant le même symbole que pour son aire. On choisit dans ce plan deux axes cartésiens $x$ et $y$, puis on décompose la région en éléments d’aire $dA$ suffisamment petits pour être repérés par leurs seules positions $(x, y)$.

Les quantités étudiées ici dépendent uniquement de la forme et des dimensions de la section. La liaison avec la géométrie de masse provient de l’analogie avec une plaque homogène, dans laquelle la masse de chaque partie est proportionnelle à sa surface. Les longueurs sont mesurées en $\mathrm{cm}$ (ou $\mathrm{mm}$), et les surfaces en $\mathrm{cm^2}$.
:::

:::richiamo{titolo="Intégrale définie"}
Pour une fonction $f$ continue sur $[a, b]$, l’intégrale $\displaystyle\int_a^b f(t)\,dt$ est la limite des sommes $\sum_k f(t_k)\,\Delta t_k$ puisque les largeurs des intervalles $\Delta t_k$ tendent à zéro. Si $F$ est une primitive de $f$, alors $\displaystyle\int_a^b f(t)\,dt = F(b) - F(a)$. Voir le chapitre sur le calcul intégral dans l’analyse mathématique 1.
:::

:::definizione{#momento-statico titolo="Moment statique d’une surface"}
Le **moments statiques** de la figure $A$ autour des axes $x$ et $y$ sont
$$
S_x = \int_A y\,dA ,
\qquad
S_y = \int_A x\,dA ,
$$
et sont mesurées en $\mathrm{cm^3}$. Chaque élément contribue à sa surface multipliée par sa distance signée de l’axe. Pour $S_x$, la coordonnée pertinente est l’ordonnée $y$, qui est la distance de l’axe $x$. Les éléments situés sur les côtés opposés de l’axe apportent des signes opposés, de sorte qu’un moment statique peut être positif, négatif ou nul. Le moment statique est **additif** : lorsqu’une région est divisée en parties non superposées, son moment statique est la somme des moments statiques des parties.

Lorsque l’intégrande ne dépend que de $y$, diviser la région en bandes minces parallèles à l’axe $x$. La bande à hauteur $y$ a la largeur $b(y)$ et la hauteur $dy$, donnant la surface $dA = b(y)\,dy$. L’intégrale de l’aire devient alors une intégrale dans une variable. Pour un rectangle de base $b$ et de hauteur $h$ avec sa base sur l’axe $x$, la largeur est constante, donc
$$
S_x = \int_0^h y\,b\,dy = \frac{b h^2}{2} .
$$
Pour un rectangle de largeur $6\,\mathrm{cm}$ et de hauteur $10\,\mathrm{cm}$, cela donne $S_x = 300\,\mathrm{cm^3}$. Le moment statique sert à localiser le centre de gravité et, dans la mécanique des matériaux, à calculer les contraintes de cisaillement dues à un effort tranchant transversale.

::struttura{poligoni="1,1 7,0.5 8.6,3.6 6,6.2 2,5.6" punti="5.5,3.2,dA;0,0,O" tratteggi="5.5,3.2 5.5,0;5.5,3.2 0,3.2" frecce="0,0,10,0,x;0,0,0,7.6,y" etichette="5.85,1.5,y;2.6,3.55,x" riferimento=0 titolo="Un élément d’aire $dA$ à $(x, y)$ contribue à $S_x$ par $y\,dA$ et à $S_y$ par $x\,dA$"}

:::

## Centre de gravité

:::definizione{#baricentro titolo="Centre de gravité"}
Le **centre de gravité** d’une aire plane est le point $G$ avec coordonnées
$$
x_G = \frac{S_y}{A} ,
\qquad
y_G = \frac{S_x}{A} .
$$
En d’autres termes, toute la surface peut être concentrée à $G$ sans changer ses moments statiques, puisque $S_x = A\,y_G$ et $S_y = A\,x_G$. Pour un rectangle de base $6\,\mathrm{cm}$ et de hauteur $10\,\mathrm{cm}$ avec un sommet à l’origine et ses côtés le long des axes, $S_y = 180\,\mathrm{cm^3}$ et $S_x = 300\,\mathrm{cm^3}$, donnant $G = (3, 5)\,\mathrm{cm}$, le centre du rectangle. Les axes passant par $G$ parallèles à $x$ et $y$ sont appelés **axes passant par le centre de gravité** et sont désignés par $x_G$ et $y_G$.
:::

::::teorema{#momento-statico-baricentro titolo="Moment statique par rapport à un axe passant par le centre de gravité"}
Soit $r$ soit une droite dans le plan d’une figure et $d_G$ la distance signée de son centre de gravité de $r$. Alors le moment statique autour de $r$ est
$$
S_r = A\,d_G .
$$
En particulier, le moment statique d’une droite passant par $G$ est zéro, et toute droite à propos de laquelle le moment statique est zéro passe par $G$. Cela donne un contrôle immédiat sur un centre de gravité calculé : les moments statiques des surfaces de composantes autour de l’axe passant par le centre de gravité calculé doivent être nuls.

:::dimostrazione
Choisir des coordonnées avec l’axe $x$ sur la droite $r$ et avec des distances positives correspondant à $y > 0$. La distance signée entre $G$ et $r$ est alors $d_G = y_G$, et la définition du centre de gravité donne $S_r = S_x = A\,y_G = A\,d_G$. Si $r$ passe par $G$, alors $d_G = 0$, donc $S_r = 0$. Inversement, si $S_r = 0$, alors $A\,d_G = 0$. Comme $A > 0$, il s’ensuit que $d_G = 0$, donc $G$ se trouve sur $r$.
:::
::::

::::teorema{#simmetria-baricentro titolo="Centre de gravité d’une surface symétrique"}
Si une surface plane a un axe de symétrie, son centre de gravité se trouve sur cet axe. Si elle a deux axes de symétrie, leur intersection est le centre de gravité. Ainsi, le centre de gravité d’un rectangle, d’un cercle, d’un annulaire ou d’une section I avec des brides égales est son centre. Pour une section en T ou une section canal, il suffit de calculer une seule coordonnée centre de gravité.

:::dimostrazione
Prendre l’axe $y$ le long de l’axe de symétrie. Pour chaque élément $dA$ à $(x, y)$, la symétrie fournit un élément de surface égale à $(-x, y)$. Leur contribution à $S_y$ est de $x\,dA$ et $-x\,dA$, ce qui vaut zéro, donc $S_y = 0$. Ainsi, $x_G = \dfrac{S_y}{A} = 0$ et $G$ se trouvent sur l’axe $y$. Avec deux axes de symétrie $G$ se trouve sur les deux et doit donc être leur intersection.
:::
::::

::::teorema{#baricentro-per-composizione titolo="Centre de gravité d’une surface composée"}
Diviser la région en parties non superposées $A_1, \ldots, A_n$ et soit $(x_i, y_i)$ être le centre de gravité de la partie $A_i$. Alors
$$
x_G = \frac{\sum_i A_i\,x_i}{\sum_i A_i} ,
\qquad
y_G = \frac{\sum_i A_i\,y_i}{\sum_i A_i} .
$$
Traiter un trou comme une partie avec une aire négative. La région restante est la surface solide moins le trou, donc soustraire à la fois la surface et le moment statique du trou. Cette formule donne le centre de gravité d’une section composée de rectangles sans intégration.

:::dimostrazione
Par additivité du moment statique, $S_x = \sum_i S_{x,i}$, et la définition du centre de gravité appliqué à chaque partie donne $S_{x,i} = A_i\,y_i$. La superficie totale est de $A = \sum_i A_i$, donc $y_G = \dfrac{S_x}{A} = \dfrac{\sum_i A_i\,y_i}{\sum_i A_i}$. Pour $x_G$ le même argument utilise $S_y$. Si la région est $A_1$ avec un trou $A_2$ enlevé, la région solide complète est l’union de la région restante et du trou. Nous obtenons donc les moments statiques de la région avec le trou en soustrayant ceux de $A_2$ de ceux de $A_1$.
:::
::::

:::esempio{titolo="Centre de gravité d’une section en T"}
La section en T indiquée est constituée d’une bride mesurant $8 \times 2\,\mathrm{cm}$ et d’une bande mesurant $2 \times 8\,\mathrm{cm}$. L’axe $y$ est un axe de symétrie, donc $x_G = 0$. En prenant l’axe $x$ le long du bord inférieur, le réseau a la surface $16\,\mathrm{cm^2}$ et le centre de gravité à la hauteur $4\,\mathrm{cm}$, tandis que la bride a la surface $16\,\mathrm{cm^2}$ et le centre de gravité à la hauteur $9\,\mathrm{cm}$. Par conséquent
$$
y_G = \frac{16 \cdot 4 + 16 \cdot 9}{16 + 16}\,\mathrm{cm} = \frac{208}{32}\,\mathrm{cm} = 6.5\,\mathrm{cm} .
$$
En vérification, les moments statiques des deux parties de l’axe $x_G$ sont $16 \cdot (4 - 6.5) = -40\,\mathrm{cm^3}$ et $16 \cdot (9 - 6.5) = 40\,\mathrm{cm^3}$, et ils se résument à zéro.

::struttura{poligoni="-1,0 1,0 1,8 4,8 4,10 -4,10 -4,8 -1,8" punti="0,6.5,G,baricentro" tratteggi="-5.5,6.5 5.5,6.5" frecce="-5.5,0,6,0,x;0,-0.6,0,11.6,y" etichette="6.1,6.8,x_G" quote="-4 10,4 10,8 cm,-1.9;-1 0,1 0,2 cm,1.1;4 0,4 10,10 cm,1.3;-4 8,-4 10,2 cm,-0.8" riferimento=0 titolo="Section en T avec axe de symétrie $y$. Le centre de gravité $G$ est une distance $y_G = 6.5\,\mathrm{cm}$ au-dessus du bord inférieur."}

:::

::::teorema{#baricentri-notevoli titolo="Centres de gravité d’un triangle et d’un demi-disque"}
- Le centre de gravité d’un triangle se trouve un tiers de l’altitude correspondante de chaque côté, à l’intersection des médianes. Pour un triangle droit avec les jambes $b$ et $h$ le long des axes $x$ et $y$ et son angle droit à l’origine, $G = \left( \dfrac{b}{3}, \dfrac{h}{3} \right)$.
- Le centre de gravité d’un demi-cercle de rayon $r$ se trouve sur son axe de symétrie, à une distance de $\dfrac{4r}{3\pi}$ de son diamètre.

Pour un triangle droit avec des jambes de longueur $6\,\mathrm{cm}$ le long de $x$ et $9\,\mathrm{cm}$ le long de $y$, le centre de gravité est $G = (2, 3)\,\mathrm{cm}$. Pour un demi-cercle de rayon $6\,\mathrm{cm}$, le centre de gravité se situe à $\dfrac{8}{\pi}\,\mathrm{cm} = 2.55\,\mathrm{cm}$ du diamètre. Ces résultats s’appliquent aux sections composites contenant des parties triangulaires ou semi-circulaires.

::struttura{poligoni="0,0 6,0 2,9" frecce="0,0,8,0,x;0,0,0,10.4,y" tratteggi="0.89,4 4.22,4;0.8,3.6 4.4,3.6;-0.6,3 6.6,3" punti="2.67,3,G,baricentro" etichette="2.55,4.35,b(y);4.9,3.85,dy" quote="0 0,6 0,b,0.8;6 0,6 9,h,1" riferimento=0 titolo="La bande à la hauteur $y$ a la largeur $b(y) = b\left(1 - \dfrac{y}{h}\right)$. Le centre de gravité est une distance $\dfrac{h}{3}$ de la base"}

:::dimostrazione
Placez la base $b$ du triangle sur l’axe $x$, avec le sommet opposé à la hauteur $h$. La bande à hauteur $y$ est parallèle à la base, et des triangles similaires donnent sa largeur comme $b(y) = b\left(1 - \dfrac{y}{h}\right)$. Donc
$$
S_x = \int_0^h y\,b\left(1 - \frac{y}{h}\right) dy = b\left( \frac{h^2}{2} - \frac{h^2}{3} \right) = \frac{b h^2}{6} ,
\qquad
y_G = \frac{S_x}{A} = \frac{\dfrac{b h^2}{6}}{\dfrac{b h}{2}} = \frac{h}{3} .
$$
Le même calcul s’applique lorsque l’un des trois côtés est pris comme base. Placez le diamètre du demi-cercle sur l’axe $x$ avec le centre à l’origine. La bande à la hauteur $y$ a la largeur $2\sqrt{r^2 - y^2}$, donc
$$
S_x = \int_0^r 2y\sqrt{r^2 - y^2}\,dy = \left[ -\frac{2}{3}\,(r^2 - y^2)^{\frac{3}{2}} \right]_0^r = \frac{2r^3}{3} ,
\qquad
y_G = \frac{\dfrac{2r^3}{3}}{\dfrac{\pi r^2}{2}} = \frac{4r}{3\pi} .
$$
:::
::::

## Moments quadratiques

Le centre de gravité indique la position moyenne d’une surface. Les moments quadratiques mesurent la distance entre cette surface et un axe.

:::definizione{#momenti-d-inerzia titolo="Moments quadratiques sur les axes, produit de l’inertie et du moment polaire"}
Les **moments quadratiques** autour des axes $x$ et $y$, les **produit d’inertie** et les **moment quadratique polaire** autour de l’origine $O$ sont
$$
I_x = \int_A y^2\,dA ,
\qquad
I_y = \int_A x^2\,dA ,
\qquad
I_{xy} = \int_A x y\,dA ,
\qquad
I_p = \int_A (x^2 + y^2)\,dA = I_x + I_y ,
$$
et sont mesurées en $\mathrm{cm^4}$. Dans $I_p$ l’intégrande contient le carré de la distance $\sqrt{x^2 + y^2}$ de chaque élément de $O$. Les moments $I_x$, $I_y$ et $I_p$ sont toujours positifs car leurs entiers sont carrés. Le produit de l’inertie peut avoir l’un ou l’autre signe. Comme les moments statiques, toutes ces grandeurs sont additives.

Le moment quadratique augmente car plus de surface est loin de l’axe parce que chaque élément est pondéré par le carré de sa distance. Dans la mécanique des matériaux, la rigidité de flexion d’une poutre est proportionnelle au moment quadratique de sa section autour de l’axe passant par le centre de gravité autour duquel la section tourne. C’est pourquoi, dans les poutres en acier à profil en I, les semelles concentrent une grande partie de l’aire de la section, loin de cet axe. Pour un rectangle de base $b$ et de hauteur $h$ avec sa base sur l’axe $x$, des bandes horizontales donnent
$$
I_x = \int_0^h y^2\,b\,dy = \frac{b h^3}{3} .
$$
:::

::::teorema{#centrifugo-simmetria titolo="Produit d’inertie et symétrie"}
Si l’un des axes $x$ et $y$ est un axe de symétrie, $I_{xy} = 0$. Ainsi, pour les sections en T, les sections en I et les canaux, chacun ayant un axe de symétrie, le produit d’inertie autour des axes passant par le centre de gravité parallèles à leurs côtés est nul. Pour les sections L et Z sans axes de symétrie, il doit être calculé.

:::dimostrazione
Supposons que l’axe $y$ soit un axe de symétrie. Pour chaque élément $dA$ à $(x, y)$, il y a un élément de surface égale au point symétrique $(-x, y)$. Leurs contributions à $I_{xy}$ sont $x y\,dA$ et $-x y\,dA$. Ces montants sont nuls, donnant $I_{xy} = 0$. Si $x$ est l’axe de symétrie, échangez $x$ et $y$.
:::
::::

:::attenzione
Le produit de l’inertie dépend de la paire d’axes. Un rectangle peut avoir un produit d’inertie non nul sur les axes qui ne sont pas des axes de symétrie. Pour un rectangle de base $b$ et de hauteur $h$ avec un sommet à l’origine et les côtés le long des axes positifs, la bande à hauteur $y$ s’étend de $x = 0$ à $x = b$, de sorte que
$$
I_{xy} = \int_0^h y \left( \int_0^b x\,dx \right) dy = \frac{b^2}{2} \cdot \frac{h^2}{2} = \frac{b^2 h^2}{4} > 0 .
$$
:::

## Théorème de Huygens-Steiner

Le théorème suivant rapporte le moment quadratique autour d’un axe arbitraire à celui autour de l’axe passant par le centre de gravité parallèle, qui est connu pour les formes élémentaires.

::::teorema{#huygens-steiner titolo="Théorème de Huygens-Steiner"}
Soit $G = (x_G, y_G)$ soit le centre de gravité d’une région de la surface $A$, et que $x_G$ et $y_G$ soient les axes passant par le centre de gravité parallèles aux axes $x$ et $y$. Alors
$$
I_x = I_{x_G} + A\,y_G^2 ,
\qquad
I_y = I_{y_G} + A\,x_G^2 ,
\qquad
I_{xy} = I_{x_G y_G} + A\,x_G\,y_G .
$$
Le moment quadratique autour d’un axe correspond donc au moment quadratique autour de l’axe passant par le centre de gravité parallèle plus la surface multipliée par le carré de la distance entre les axes. Parmi tous les axes parallèles à une direction donnée, l’axe passant par le centre de gravité donne le plus petit moment quadratique. Les coordonnées $x_G$ et $y_G$ dans le terme axe parallèle pour le produit d’inertie sont signées. Pour un rectangle de base $12\,\mathrm{cm}$ et de hauteur $20\,\mathrm{cm}$, le moment autour de la base est $I_x = 8000 + 240 \cdot 10^2 = 32\,000\,\mathrm{cm^4}$, ce qui équivaut à $\dfrac{b h^3}{3}$.

::struttura{poligoni="1,2 5,2 5,8 1,8" punti="3,5,G,baricentro" tratteggi="-0.5,5 7,5" frecce="-0.5,0,7.5,0,x" etichette="7.4,5.3,x_G" quote="6 0,6 5,y_G,0.8" riferimento=0 titolo="Les axes $x$ et $x_G$ sont parallèles et une distance $y_G$ à l’écart, donc $I_x = I_{x_G} + A\,y_G^2$"}

:::dimostrazione
Écrire les coordonnées de chaque élément sous les noms $x = x_G + u$ et $y = y_G + v$, où $(u, v)$ est les coordonnées relatives aux axes passant par le centre de gravité. Alors
$$
I_x = \int_A (y_G + v)^2\,dA = y_G^2 \int_A dA + 2y_G \int_A v\,dA + \int_A v^2\,dA .
$$
Le premier terme est $A\,y_G^2$ et le dernier est $I_{x_G}$. L’intégrale $\displaystyle\int_A v\,dA$ est le moment statique de l’axe passant par le centre de gravité $x_G$. Ce moment statique disparaît par le théorème sur les moments statiques sur les axes passant par le centre de gravité, donc $I_x = I_{x_G} + A\,y_G^2$. Pour $I_y$, le même calcul utilise $u$. Pour le produit de l’inertie,
$$
I_{xy} = \int_A (x_G + u)(y_G + v)\,dA = A\,x_G\,y_G + x_G \int_A v\,dA + y_G \int_A u\,dA + \int_A u v\,dA ,
$$
et les deux intégrales centrales disparaissent parce qu’elles sont les moments statiques sur les axes passant par le centre de gravité. Cela laisse $I_{xy} = I_{x_G y_G} + A\,x_G\,y_G$.
:::
::::

:::attenzione
Le théorème relie un axe arbitraire à son axe passant par le centre de gravité parallèle. Pour se déplacer entre deux axes parallèles, aucun d’eux ne passe par $G$, utiliser l’axe passant par le centre de gravité comme étape intermédiaire. Pour un rectangle de base $b$ et de hauteur $h$, le moment quadratique sur son bord supérieur est $\dfrac{b h^3}{3}$, égal au moment quadratique sur sa base. L’ajout de $A h^2$ au moment de la base donnerait la valeur incorrecte $\dfrac{4 b h^3}{3}$.
:::

## Moments quadratiques des formes élémentaires

::::teorema{#momenti-notevoli titolo="Moments quadratiques d’un rectangle, triangle, cercle et annulaire"}
Les moments quadratiques suivants se rapportent aux axes passant par le centre de gravité indiqués.

- Rectangle de base $b$ (long $x$) et hauteur $h$ : $I_{x_G} = \dfrac{b h^3}{12}$, $I_{y_G} = \dfrac{h b^3}{12}$, $I_{x_G y_G} = 0$. À propos de la base, $I = \dfrac{b h^3}{3}$.
- Triangle de la base $b$ et de la hauteur $h$ : le moment quadratique autour de l’axe passant par le centre de gravité parallèle à la base est $I = \dfrac{b h^3}{36}$ et autour de la base il est $I = \dfrac{b h^3}{12}$. Pour un triangle droit avec la jambe $b$ parallèle à $x$, la jambe $h$ parallèle à $y$ et l’angle droit en bas à gauche, $I_{x_G y_G} = -\dfrac{b^2 h^2}{72}$.
- Disque de rayon $r$, $I_{x_G} = I_{y_G} = \dfrac{\pi r^4}{4}$, de moment polaire $I_p = \dfrac{\pi r^4}{2}$ par rapport à son centre.
- Annulus avec rayons $R$ et $r < R$ : $I_{x_G} = I_{y_G} = \dfrac{\pi (R^4 - r^4)}{4}$.

Un rectangle de base $12\,\mathrm{cm}$ et de hauteur $20\,\mathrm{cm}$ a $I_{x_G} = \dfrac{12 \cdot 20^3}{12} = 8000\,\mathrm{cm^4}$ et $I_{y_G} = \dfrac{20 \cdot 12^3}{12} = 2880\,\mathrm{cm^4}$. La même section est presque trois fois plus raide lorsqu’elle est courbée autour de l’axe parallèle à son côté plus court. Un annulaire avec radii $6\,\mathrm{cm}$ et $5\,\mathrm{cm}$ a $I_{x_G} = \dfrac{\pi (1296 - 625)}{4} = 527\,\mathrm{cm^4}$ et la surface $34.6\,\mathrm{cm^2}$, alors qu’un cercle solide de la même aire, avec le rayon $3.32\,\mathrm{cm}$, a $I_{x_G} = 95\,\mathrm{cm^4}$.

::struttura{poligoni="0,0 4,0 4,6 0,6;9,0 13,0 9,6" cerchi="19,3,2.2;26.5,3,2.2;26.5,3,1.6,foro" punti="2,3,G,baricentro;10.33,2,G,baricentro;19,3,G,baricentro;26.5,3,G,baricentro" frecce="-0.6,3,5,3,x_G;2,-0.6,2,7.2,y_G;8.4,2,14,2,x_G;10.33,-0.6,10.33,7.2,y_G;16.3,3,21.9,3,x_G;19,0.3,19,6.2,y_G;23.8,3,29.4,3,x_G;26.5,0.3,26.5,6.2,y_G" quote="0 0,4 0,b,0.8;0 0,0 6,h,-0.8;9 0,13 0,b,0.8;9 0,9 6,h,-0.8" riferimento=0 titolo="Rectangle, triangle droit, cercle et annulaire avec axes passant par le centre de gravité parallèles aux axes $x$ et $y$"}

:::dimostrazione
Pour le rectangle désigné par les axes passant par le centre de gravité, la bande à la hauteur $y$ a la largeur $b$, donc $I_{x_G} = \displaystyle\int_{-\frac{h}{2}}^{\frac{h}{2}} y^2\,b\,dy = \dfrac{b h^3}{12}$. L’interchangeant $b$ et $h$ donne $I_{y_G}$, et le théorème sur le produit de l’inertie et de la symétrie donne $I_{x_G y_G} = 0$. Par le **Théorème de Huygens-Steiner**, le moment quadratique de la base est $I = \dfrac{b h^3}{12} + b h \left( \dfrac{h}{2} \right)^2 = \dfrac{b h^3}{3}$.

Pour un triangle avec sa base sur l’axe $x$, la bande à hauteur $y$ a la largeur $b\left(1 - \dfrac{y}{h}\right)$. Par conséquent
$$
I_{\text{base}} = \int_0^h y^2\,b\left(1 - \frac{y}{h}\right) dy = b\left( \frac{h^3}{3} - \frac{h^3}{4} \right) = \frac{b h^3}{12} .
$$
Le centre de gravité est une distance $\dfrac{h}{3}$ de la base, de sorte que le théorème de Huygens-Steiner donne $I = \dfrac{b h^3}{12} - \dfrac{b h}{2} \cdot \dfrac{h^2}{9} = \dfrac{b h^3}{36}$. Pour un triangle droit avec son angle droit à l’origine et ses jambes le long des axes positifs, la bande à la hauteur $y$ s’étend de $x = 0$ à $x = b\left(1 - \dfrac{y}{h}\right)$. Par conséquent
$$
I_{xy} = \int_0^h y\,\frac{b^2}{2}\left(1 - \frac{y}{h}\right)^2 dy = \frac{b^2}{2}\left( \frac{h^2}{2} - \frac{2h^2}{3} + \frac{h^2}{4} \right) = \frac{b^2 h^2}{24} ;
$$
le centre de gravité est $\left( \dfrac{b}{3}, \dfrac{h}{3} \right)$, et le théorème de Huygens-Steiner donne $I_{x_G y_G} = \dfrac{b^2 h^2}{24} - \dfrac{b h}{2} \cdot \dfrac{b}{3} \cdot \dfrac{h}{3} = -\dfrac{b^2 h^2}{72}$.

Pour le cercle, calculez d’abord le moment polaire en divisant la région en minces anneaux de rayon $\rho$, épaisseur $d\rho$ et surface $2\pi\rho\,d\rho$. Tous les points de chaque anneau sont à une distance $\rho$ du centre :
$$
I_p = \int_0^r \rho^2 \cdot 2\pi\rho\,d\rho = \frac{\pi r^4}{2} .
$$
Le cercle est symétrique à peu près tous les diamètres, donc $I_{x_G} = I_{y_G}$. Comme $I_{x_G} + I_{y_G} = I_p$, chaque moment est $\dfrac{\pi r^4}{4}$. L’annulaire est constitué du cercle de rayon $R$ avec le cercle concentrique de rayon $r$, donc son moment quadratique est la différence entre les deux.
:::
::::

## Sections composées en T, en L, en I et en U

La plupart des sections de traverse peuvent être divisées en rectangles. La même procédure s’applique à chaque forme.

:::osservazione{#sezioni-composte titolo="Méthode de calcul pour les sections composées"}
Pour calculer le centre de gravité et le moment quadratique centroïdal d’une section composite, utilisez les étapes suivantes.

1. Diviser la section en aires élémentaires non couvertes $A_i$. Traiter les trous comme des aires négatives.
2. Utiliser n’importe quel axe de symétrie, puis déterminer le centre de gravité $G$ de la formule pour le centre de gravité d’une surface composite.
3. Pour chaque partie, écrivez ses moments sur ses propres axes passant par le centre de gravité et utilisez le théorème de Huygens-Steiner pour les transférer aux axes passant par le centre de gravité $x_G$ et $y_G$ de toute la section, en utilisant les décalages $y_i - y_G$ et $x_i - x_G$.
4. Ajouter les contributions des parties constituantes, en soustrayant les contributions des trous.

Les décalages de l’étape 3 sont mesurés à partir du centre de gravité de la section entière. Leurs signes ne comptent que dans le produit de l’inertie.
:::

:::esempio{titolo="Moments quadratiques d’une section en T"}
Pour la section T dans l’exemple de centre de gravité, avec $y_G = 6.5\,\mathrm{cm}$, le centre de gravité à bride est une distance $9 - 6.5 = 2.5\,\mathrm{cm}$ de l’axe $x_G$ et le centre de gravité web est une distance $4 - 6.5 = -2.5\,\mathrm{cm}$ de celui-ci. Par conséquent
$$
\begin{aligned}
I_{x_G} &= \left( \frac{8 \cdot 2^3}{12} + 16 \cdot 2.5^2 \right) + \left( \frac{2 \cdot 8^3}{12} + 16 \cdot 2.5^2 \right) \\[6pt]
&= (5.33 + 100) + (85.33 + 100) = 290.67\,\mathrm{cm^4} ,
\end{aligned}
$$
alors que pour $y_G$, qui passe par les centres de gravité des deux parties, les termes de l’axe parallèle disparaissent :
$$
I_{y_G} = \frac{2 \cdot 8^3}{12} + \frac{8 \cdot 2^3}{12} = 85.33 + 5.33 = 90.67\,\mathrm{cm^4} .
$$
:::

:::esempio{titolo="Section en I obtenue par différence de rectangles"}
Une section I de hauteur $16\,\mathrm{cm}$ avec des brides mesurant $8 \times 2\,\mathrm{cm}$ et épaisseur de bande $2\,\mathrm{cm}$ a deux axes de symétrie, donc $G$ est son centre. À propos de $x_G$, la section peut être traitée comme le rectangle complet $8 \times 16\,\mathrm{cm}$ moins les deux vides rectangulaires mesurant $3 \times 12\,\mathrm{cm}$ de chaque côté de la toile. Leurs centres de gravité sont situés sur l’axe $x_G$. Donc
$$
I_{x_G} = \frac{8 \cdot 16^3}{12} - 2 \cdot \frac{3 \cdot 12^3}{12} = 2730.67 - 864 = 1866.67\,\mathrm{cm^4} .
$$
Pour $y_G$, les centres de gravité des vides rectangulaires sont hors de l’axe, il est donc plus simple d’ajouter les trois parties solides, chacune avec son centre de gravité sur $y_G$ :
$$
I_{y_G} = 2 \cdot \frac{2 \cdot 8^3}{12} + \frac{12 \cdot 2^3}{12} = 170.67 + 8 = 178.67\,\mathrm{cm^4} .
$$
:::

:::esempio{titolo="Section en L"}
La section L montrée est constituée d’un rectangle horizontal de mesure $10 \times 2\,\mathrm{cm}$ avec centre de gravité $(5, 1)$ et d’un rectangle vertical de mesure $2 \times 10\,\mathrm{cm}$ avec centre de gravité $(1, 7)$. Les deux ont l’aire $20\,\mathrm{cm^2}$. Par conséquent
$$
x_G = \frac{20 \cdot 5 + 20 \cdot 1}{40} = 3\,\mathrm{cm} ,
\qquad
y_G = \frac{20 \cdot 1 + 20 \cdot 7}{40} = 4\,\mathrm{cm} .
$$
Les décalages des centres de gravité de composants de $G$ sont $(2, -3)\,\mathrm{cm}$ et $(-2, 3)\,\mathrm{cm}$, et chaque rectangle a un produit d’inertie zéro sur ses propres axes passant par le centre de gravité. Donc
$$
\begin{aligned}
I_{x_G} &= \left( \frac{10 \cdot 2^3}{12} + 20 \cdot 3^2 \right) + \left( \frac{2 \cdot 10^3}{12} + 20 \cdot 3^2 \right) = \frac{1600}{3}\,\mathrm{cm^4} = 533.33\,\mathrm{cm^4} , \\[6pt]
I_{y_G} &= \left( \frac{2 \cdot 10^3}{12} + 20 \cdot 2^2 \right) + \left( \frac{10 \cdot 2^3}{12} + 20 \cdot 2^2 \right) = \frac{1000}{3}\,\mathrm{cm^4} = 333.33\,\mathrm{cm^4} , \\[6pt]
I_{x_G y_G} &= 20 \cdot 2 \cdot (-3) + 20 \cdot (-2) \cdot 3 = -240\,\mathrm{cm^4} .
\end{aligned}
$$
Le produit de l’inertie est négatif car la majeure partie de la surface se trouve dans les deuxième et quatrième quadrants des axes passant par le centre de gravité.

::struttura{poligoni="0,0 10,0 10,2 2,2 2,12 0,12" punti="3,4,G,baricentro" tratteggi="-1,4 11.5,4;3,-1 3,13.5" frecce="0,0,12.5,0,x;0,0,0,14,y" etichette="12,4.3,x_G;3.4,13.6,y_G" quote="0 0,10 0,10 cm,0.9;0 0,0 12,12 cm,-0.9;10 0,10 2,2 cm,0.8;0 12,2 12,2 cm,-0.8" riferimento=0 titolo="Coupe en L avec axe centre de gravité $G = (3, 4)\,\mathrm{cm}$ et axe passant par le centre de gravité $x_G$ et $y_G$"}

:::

## Rotation des axes

:::richiamo{titolo="Formules de l’angle double"}
Pour chaque angle $\alpha$, les identités $\cos^2\alpha = \dfrac{1 + \cos 2\alpha}{2}$, $\sin^2\alpha = \dfrac{1 - \cos 2\alpha}{2}$ et $2\sin\alpha\cos\alpha = \sin 2\alpha$ tiennent. Voir le chapitre sur les fonctions trigonométriques dans le cours préparatoire.
:::

::::teorema{#rotazione-degli-assi titolo="Moments quadratiques après rotation des axes"}
Soient $\xi$ et $\eta$ soient des axes ayant la même origine que $x$ et $y$, tournés dans le sens antihoraire à travers un angle $\alpha$. Alors
$$
\begin{aligned}
I_\xi &= \frac{I_x + I_y}{2} + \frac{I_x - I_y}{2}\cos 2\alpha - I_{xy}\sin 2\alpha , \\[6pt]
I_\eta &= \frac{I_x + I_y}{2} - \frac{I_x - I_y}{2}\cos 2\alpha + I_{xy}\sin 2\alpha , \\[6pt]
I_{\xi\eta} &= \frac{I_x - I_y}{2}\sin 2\alpha + I_{xy}\cos 2\alpha .
\end{aligned}
$$
L’ajout des deux premières équations donne $I_\xi + I_\eta = I_x + I_y$. La somme des moments quadratiques autour de deux axes perpendiculaires est indépendante de la rotation car c’est le moment polaire autour de l’origine. Les formules donnent le moment quadratique sur un axe incliné sans répéter les intégrations. Pour un carré de côté $a$ avec des axes passant par le centre de gravité parallèles à ses côtés, $I_x = I_y = \dfrac{a^4}{12}$ et $I_{xy} = 0$, donnant $I_\xi = \dfrac{a^4}{12}$ pour chaque $\alpha$.

::struttura{poligoni="-3,-2 2.5,-2.6 4,0.5 2,3.2 -2.2,2.4" punti="0,0,O" frecce="0,0,5.5,0,x;0,0,0,5,y;0,0,4.76,2.75,ξ;0,0,-2.5,4.33,η" linee="1.6,0 1.6,0.08 1.59,0.17 1.58,0.25 1.57,0.33 1.55,0.41 1.52,0.49 1.49,0.57 1.46,0.65 1.43,0.73 1.39,0.8" etichette="1.95,0.45,α" riferimento=0 titolo="Les axes $\xi$ et $\eta$ sont tournés dans le sens antihoraire à travers $\alpha$ depuis les axes $x$ et $y$"}

:::dimostrazione
Les coordonnées d’un élément orienté vers les axes pivotants sont :
$$
\xi = x\cos\alpha + y\sin\alpha ,
\qquad
\eta = -x\sin\alpha + y\cos\alpha .
$$
Le moment quadratique autour de l’axe $\xi$ est l’intégrale de la distance carrée de cet axe, à savoir $\eta^2$ :
$$
I_\xi = \int_A (-x\sin\alpha + y\cos\alpha)^2\,dA = I_x\cos^2\alpha + I_y\sin^2\alpha - 2 I_{xy}\sin\alpha\cos\alpha .
$$
Les identités à double angle donnent la première formule. De même, $I_\eta = \displaystyle\int_A \xi^2\,dA = I_x\sin^2\alpha + I_y\cos^2\alpha + 2 I_{xy}\sin\alpha\cos\alpha$, et enfin
$$
I_{\xi\eta} = \int_A \xi\,\eta\,dA = (I_x - I_y)\sin\alpha\cos\alpha + I_{xy}(\cos^2\alpha - \sin^2\alpha) ,
$$
qui donne la troisième formule après application des identités à double angle.
:::
::::

## Axes principaux et moments quadratiques principaux

:::definizione{#assi-principali titolo="Axes principaux"}
Deux axes perpendiculaires $\xi$ et $\eta$ sont **axes principaux** si le produit d’inertie autour d’eux est zéro, $I_{\xi\eta} = 0$. Les axes principaux à travers le centre de gravité sont appelés **principaux axes passant par le centre de gravité**. Les moments quadratiques correspondants de la surface sont le **moments quadratiques principaux**, indiqué par $I_\xi$ et $I_\eta$, ou par $I_1 \geq I_2$. Par le théorème sur les produits d’inertie et de symétrie, tout axe de symétrie et l’axe perpendiculaire à lui forment une paire d’axes principaux. Pour les sections en T, les sections en I et les canaux, les axes passant par le centre de gravité principaux sont donc $x_G$ et $y_G$.
:::

::::teorema{#momenti-principali titolo="Directions des axes principaux et valeurs des moments principaux"}
Supposons que $I_x$, $I_y$ et $I_{xy}$ soient connus pour deux axes perpendiculaires à travers un point $O$, avec $I_x \neq I_y$. Les axes principaux à travers $O$ sont tournés par rapport à $x$ et $y$ par un angle $\alpha_0$ satisfaisant
$$
\tan 2\alpha_0 = -\frac{2 I_{xy}}{I_x - I_y} ,
$$
et les moments principaux sont
$$
I_{1,2} = \frac{I_x + I_y}{2} \pm \sqrt{\left( \frac{I_x - I_y}{2} \right)^2 + I_{xy}^2} .
$$
Lorsque l’orientation de l’axe passant par $O$ varie, $I_1$ et $I_2$ sont les valeurs maximale et minimale du moment quadratique. Si $I_x = I_y$ et $I_{xy} \neq 0$, les axes principaux sont les bisecteurs d’angle, $\alpha_0 = 45^\circ$. Si $I_x = I_y$ et $I_{xy} = 0$, chaque paire d’axes perpendiculaires à travers $O$ est principale. Pour trouver l’axe qui a le moment $I_1$, calculez $I_\xi$ en utilisant $\alpha = \alpha_0$ dans la formule de rotation.

:::dimostrazione
Par les formules de rotation par axe, la condition $I_{\xi\eta} = 0$ peut être écrite $\dfrac{I_x - I_y}{2}\sin 2\alpha + I_{xy}\cos 2\alpha = 0$, ce qui pour $I_x \neq I_y$ donne la formule pour $\tan 2\alpha_0$. La différenciation de la formule pour $I_\xi$ donne
$$
\frac{dI_\xi}{d\alpha} = -(I_x - I_y)\sin 2\alpha - 2 I_{xy}\cos 2\alpha = -2 I_{\xi\eta} ,
$$
$I_\xi$ atteint donc son maximum et son minimum précisément dans les directions pour lesquelles $I_{\xi\eta} = 0$. Définit les valeurs $C = \dfrac{I_x + I_y}{2}$ et $D = \dfrac{I_x - I_y}{2}$. Les formules de rotation donnent
$$
(I_\xi - C)^2 + I_{\xi\eta}^2 = (D\cos 2\alpha - I_{xy}\sin 2\alpha)^2 + (D\sin 2\alpha + I_{xy}\cos 2\alpha)^2 = D^2 + I_{xy}^2 ,
$$
parce que les termes croisés annulent. Lorsque $I_{\xi\eta} = 0$, il s’ensuit que $I_\xi = C \pm \sqrt{D^2 + I_{xy}^2}$.
:::
::::

:::esempio{titolo="Axes principaux de la section en L"}
Pour la section L de l’exemple précédent, $I_{x_G} = 533.33\,\mathrm{cm^4}$, $I_{y_G} = 333.33\,\mathrm{cm^4}$ et $I_{x_G y_G} = -240\,\mathrm{cm^4}$. Par conséquent, $C = 433.33\,\mathrm{cm^4}$, $D = 100\,\mathrm{cm^4}$ et
$$
\sqrt{D^2 + I_{x_G y_G}^2} = \sqrt{100^2 + 240^2} = 260\,\mathrm{cm^4} ,
\qquad
I_1 = 693.33\,\mathrm{cm^4} ,
\qquad
I_2 = 173.33\,\mathrm{cm^4} .
$$
La direction est spécifiée par $\tan 2\alpha_0 = \dfrac{480}{200} = \dfrac{12}{5}$, donc $2\alpha_0 = 67.38^\circ$ et $\alpha_0 = 33.69^\circ$. Avec $\cos 2\alpha_0 = \dfrac{5}{13}$ et $\sin 2\alpha_0 = \dfrac{12}{13}$, la formule de rotation donne $I_\xi = 433.33 + 100 \cdot \dfrac{5}{13} + 240 \cdot \dfrac{12}{13} = 693.33\,\mathrm{cm^4}$. L’axe $\xi$ incliné à $33.69^\circ$ est donc l’axe du moment quadratique maximal. La somme $I_1 + I_2 = 866.67\,\mathrm{cm^4}$ est égale à $I_{x_G} + I_{y_G}$.

::struttura{poligoni="0,0 10,0 10,2 2,2 2,12 0,12" punti="3,4,G,baricentro" tratteggi="-1,4 11,4;3,-1 3,13;-1.16,1.23 3,4;5.77,-0.16 3,4" frecce="3,4,8.82,7.88,ξ;3,4,-0.69,9.53,η" linee="5,4 5,4.12 4.99,4.23 4.97,4.35 4.94,4.47 4.91,4.58 4.88,4.69 4.83,4.8 4.78,4.91 4.73,5.01 4.66,5.11" etichette="5.6,4.55,α_0;11.4,4.3,x_G;3.4,13.2,y_G" riferimento=0 titolo="Les axes passant par le centre de gravité principaux $\xi$ et $\eta$ de la section L sont tournés par $\alpha_0 = 33.69^\circ$ par rapport aux axes $x_G$ et $y_G$"}

:::

## Cercle de Mohr des moments quadratiques

::::teorema{#cerchio-di-mohr titolo="Cercle de Mohr des moments quadratiques"}
Dans un plan avec un moment quadratique sur l’axe horizontal et un produit d’inertie sur l’axe vertical, associer chaque axe $\xi$ tourné par $\alpha$ de $x$ au point $P(\alpha) = (I_\xi, I_{\xi\eta})$. Comme $\alpha$ varie, $P(\alpha)$ trace un cercle avec le centre $\left( \dfrac{I_x + I_y}{2}, 0 \right)$ et le rayon $\sqrt{\left( \dfrac{I_x - I_y}{2} \right)^2 + I_{xy}^2}$, appelé **Le cercle de Mohr**. Les relations suivantes existent également :

- l’axe $x$ correspond à $X = (I_x, I_{xy})$ et l’axe $y$ à la diamétralement opposée au point $Y = (I_y, -I_{xy})$ ;
- si les axes tournent dans le sens antihoraire par $\alpha$, le point se déplace dans le sens antihoraire par $2\alpha$ sur le cercle ;
- les intersections avec l’axe horizontal donnent les moments principaux $I_1$ et $I_2$.

Le cercle représente les formules de rotation graphiquement. Emplacement $X$ et $Y$. Le centre est le point médian de $XY$, et le rayon est la distance du centre à $X$. Les moments principaux peuvent être lus à partir de l’axe horizontal. L’angle central entre $X$ et $(I_1, 0)$ est le double de l’angle par lequel l’axe $x$ doit tourner pour devenir l’axe du moment quadratique maximal. Certains textes indiquent $-I_{\xi\eta}$ verticalement. Avec cette convention, la direction de rotation sur le cercle est inversée.

::struttura{linee="6.93,0 6.92,0.23 6.89,0.45 6.84,0.67 6.78,0.89 6.69,1.1 6.58,1.3 6.46,1.49 6.33,1.67 6.17,1.84 6,1.99 5.82,2.13 5.63,2.25 5.43,2.36 5.22,2.44 5.01,2.51 4.78,2.56 4.56,2.59 4.33,2.6 4.11,2.59 3.88,2.56 3.66,2.51 3.44,2.44 3.23,2.36 3.03,2.25 2.84,2.13 2.66,1.99 2.49,1.84 2.34,1.67 2.2,1.49 2.08,1.3 1.98,1.1 1.89,0.89 1.82,0.67 1.77,0.45 1.74,0.23 1.73,0 1.74,-0.23 1.77,-0.45 1.82,-0.67 1.89,-0.89 1.98,-1.1 2.08,-1.3 2.2,-1.49 2.34,-1.67 2.49,-1.84 2.66,-1.99 2.84,-2.13 3.03,-2.25 3.23,-2.36 3.44,-2.44 3.66,-2.51 3.88,-2.56 4.11,-2.59 4.33,-2.6 4.56,-2.59 4.78,-2.56 5.01,-2.51 5.22,-2.44 5.43,-2.36 5.63,-2.25 5.82,-2.13 6,-1.99 6.17,-1.84 6.33,-1.67 6.46,-1.49 6.58,-1.3 6.69,-1.1 6.78,-0.89 6.84,-0.67 6.89,-0.45 6.92,-0.23 6.93,0;4.64,-0.74 4.71,-0.7 4.78,-0.66 4.84,-0.62 4.9,-0.56 4.95,-0.51 5,-0.44 5.04,-0.38 5.07,-0.31 5.1,-0.23 5.12,-0.16 5.13,-0.08 5.13,0" frecce="0,0,8,0,I;0,-3.2,0,3.3,I_ξη" tratteggi="5.33,-2.4 3.33,2.4;5.33,-2.4 5.33,0;3.33,2.4 3.33,0" punti="5.33,-2.4,X;3.33,2.4,Y;4.33,0,C;6.93,0,I_1;1.73,0,I_2" etichette="5.55,-0.75,2α_0" riferimento=0 titolo="Le cercle de Mohr pour la section L : $X = (I_{x_G}, I_{x_G y_G})$ et $Y = (I_{y_G}, -I_{x_G y_G})$, avec le centre $C$ à la coordonnée horizontale $\dfrac{I_{x_G} + I_{y_G}}{2}$"}

:::dimostrazione
Définit les valeurs $C = \dfrac{I_x + I_y}{2}$ et $D = \dfrac{I_x - I_y}{2}$. Les formules de rotation de l’axe donnent
$$
\begin{cases}
I_\xi - C = D\cos 2\alpha - I_{xy}\sin 2\alpha \\[4pt]
I_{\xi\eta} = D\sin 2\alpha + I_{xy}\cos 2\alpha
\end{cases}
$$
Ainsi, le vecteur $(I_\xi - C, I_{\xi\eta})$ est le vecteur $(D, I_{xy})$ tourné dans le sens antihoraire à travers $2\alpha$. Comme une rotation préserve la longueur, $P(\alpha)$ est toujours une distance $\sqrt{D^2 + I_{xy}^2}$ de $(C, 0)$. Le paramètre $\alpha = 0$ donne $X = (I_x, I_{xy})$. Pour $\alpha = 90^\circ$ le vecteur $(D, I_{xy})$ tourne par $180^\circ$, donnant $Y = (I_y, -I_{xy})$. Les points avec une coordonnée verticale zéro correspondent aux axes principaux, et leurs coordonnées horizontales sont $C \pm \sqrt{D^2 + I_{xy}^2}$.
:::
::::

## Rayons de giration et ellipse centrale d’inertie<span id="radis-de-gyration-et-ellipse-dinertie-centroïdale"></span>

:::definizione{#raggi-d-inerzia titolo="Rayons de giration"}
Le **rayon de giration** d’une aire plane autour d’un axe $r$ est la longueur
$$
\rho_r = \sqrt{\frac{I_r}{A}} ,
\qquad\text{c’est-à-dire}\qquad
I_r = A\,\rho_r^2 .
$$
C’est la distance par rapport à l’axe où toute la surface pourrait être concentrée pour donner le même moment quadratique. Pour les axes $x$ et $y$, les rayons sont écrits $\rho_x$ et $\rho_y$, et pour les axes principaux, $\rho_\xi$ et $\rho_\eta$. Pour un rectangle de hauteur $h$, $\rho_{x_G} = \sqrt{\dfrac{b h^3}{12\,b h}} = \dfrac{h}{2\sqrt{3}}$, et lorsque $h = 20\,\mathrm{cm}$ donne $\rho_{x_G} = 5.77\,\mathrm{cm}$. Le plus petit rayon de giration d’une section entre dans le rapport de sensibilité des éléments de compression dans l’étude du flambement dans la mécanique des matériaux.
:::

:::osservazione{#ellisse-centrale titolo="Ellipse centrale d’inertie"}
L’**ellipse d’inertie centroïdale** est centré sur le centre de gravité $G$ et a ses axes le long des axes passant par le centre de gravité principaux $\xi$ et $\eta$. Sa semi-axe le long de $\xi$ est $\rho_\eta$ et sa semi-axe le long de $\eta$ est $\rho_\xi$ :
$$
\frac{\xi^2}{\rho_\eta^2} + \frac{\eta^2}{\rho_\xi^2} = 1 .
$$
Pour toute droite $r$ à $G$, la distance entre $r$ et l’ellipse parallèle à $r$ est égale au rayon de giration $\rho_r$, donc $I_r = A\,\rho_r^2$. L’ellipse représente donc tous les moments quadratiques centroïdaux. Il est allongé dans la direction où l’aire de la section est plus étendue. Pour le rectangle $12 \times 20\,\mathrm{cm}$, les semi-axes sont $\rho_{y_G} = 3.46\,\mathrm{cm}$ le long du côté court et $\rho_{x_G} = 5.77\,\mathrm{cm}$ le long du côté long.

::struttura{poligoni="-6,-10 6,-10 6,10 -6,10" tratteggi="3.46,0 3.45,0.5 3.41,1 3.35,1.49 3.26,1.97 3.14,2.44 3,2.89 2.84,3.31 2.65,3.71 2.45,4.08 2.23,4.42 1.99,4.73 1.73,5 1.46,5.23 1.18,5.43 0.9,5.58 0.6,5.69 0.3,5.75 0,5.77 -0.3,5.75 -0.6,5.69 -0.9,5.58 -1.18,5.43 -1.46,5.23 -1.73,5 -1.99,4.73 -2.23,4.42 -2.45,4.08 -2.65,3.71 -2.84,3.31 -3,2.89 -3.14,2.44 -3.26,1.97 -3.35,1.49 -3.41,1 -3.45,0.5 -3.46,0 -3.45,-0.5 -3.41,-1 -3.35,-1.49 -3.26,-1.97 -3.14,-2.44 -3,-2.89 -2.84,-3.31 -2.65,-3.71 -2.45,-4.08 -2.23,-4.42 -1.99,-4.73 -1.73,-5 -1.46,-5.23 -1.18,-5.43 -0.9,-5.58 -0.6,-5.69 -0.3,-5.75 0,-5.77 0.3,-5.75 0.6,-5.69 0.9,-5.58 1.18,-5.43 1.46,-5.23 1.73,-5 1.99,-4.73 2.23,-4.42 2.45,-4.08 2.65,-3.71 2.84,-3.31 3,-2.89 3.14,-2.44 3.26,-1.97 3.35,-1.49 3.41,-1 3.45,-0.5 3.46,0" frecce="-6.7,0,8.5,0,x_G;0,-10.5,0,12.5,y_G" punti="0,0,G,baricentro" quote="0 0,3.46 0,ρ_y,7;0 0,0 5.77,ρ_x,-4.5;-6 -10,6 -10,12 cm,0.9;-6 -10,-6 10,20 cm,-1.2" riferimento=0 titolo="Ellipse d’inertie Centroidal du rectangle $12 \times 20\,\mathrm{cm}$, avec des semi-axes $\rho_{y_G}$ le long de $x_G$ et $\rho_{x_G}$ le long de $y_G$"}

:::
