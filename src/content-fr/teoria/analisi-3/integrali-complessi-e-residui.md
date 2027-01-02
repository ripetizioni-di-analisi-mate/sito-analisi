---
titolo: "Théorème de Cauchy, séries de Laurent et résidus"
sommario: "Intégration le long de chemins orientés, théorème et formule intégrale de Cauchy. Séries de Laurent, singularités et calcul d’intégrales réelles par la méthode des résidus."
---

## Intégration le long d’un chemin

:::definizione{#integrale-complesso titolo="Intégrales de contour et orientation"}
Pour un chemin $C^1$ $\gamma:[a,b]\to\mathbb C$ et une fonction $f$ continue sur son image, nous définissons
$$
\int_\gamma f(z)\,dz=\int_a^b f(\gamma(t))\gamma'(t)\,dt.
$$
La modification des limites de la paramétrisation modifie le signe de l’intégrale. L’estimation $\left|\int_\gamma f\,dz\right|\le L(\gamma)\max_\gamma|f|$ est maintenue. Pour $\gamma(t)=a+re^{it}$ avec $0\le t\le2\pi$, nous avons $dz=ire^{it}dt$ et $\int_\gamma\dfrac{dz}{z-a}=2\pi i$. L’orientation est dans le sens antihoraire.
:::

:::esempio{titolo="Un segment et un demi-cercle de mêmes extrémités"}
Pour $f(z)=\overline z$, comparez le segment dirigé de $-1$ à $1$ avec le demi-cercle supérieur dirigé du même point initial au même point terminal. Sur le segment, $\overline z=z=x$, donc l’intégrale est $\int_{-1}^1 x\,dx=0$. Paramétriser le demi-cercle par $z=e^{it}$, laissant $t$ diminuer de $\pi$ à zéro. Ici $\overline z=e^{-it}$ et $dz=ie^{it}\,dt$, donc leur produit est $i\,dt$ et l’intégrale est $-i\pi$. Ainsi, les paramètres ne déterminent pas à eux seuls l’intégrale lorsque la fonction n’a aucun primitive sur le domaine contenant les deux chemins.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.6 xmax=1.6 ymin=-0.8 ymax=1.5 curve="cos(t),sin(t),0,3.141592653589793" linee="-1,0 1,0" vettori="-0.6,0,0.45,0;-0.22,0.98,0.23,0.98" punti="-1,0,pieno;1,0,pieno" titolo="Un segment et un demi-cercle supérieur orientés de $-1$ vers $1$. L’angle décroît le long du second chemin"}
:::

:::osservazione
Dans l’estimation de la longueur, le maximum est pris le long du chemin. Sur le cercle $|z|=R$ avec $R>1$, l’inégalité de triangle inverse donne $|z-1|\ge R-1$. Par conséquent, le module de l’intégrale de $\dfrac1{(z-1)^2}$ est au plus $\dfrac{2\pi R}{(R-1)^2}$. Cette limite tend vers zéro à mesure que $R$ augmente, même si la longueur de la courbe augmente également. Ces deux effets doivent être pesés l’un contre l’autre lorsqu’un arc est utilisé pour fermer un segment réel.
:::

:::esempio{titolo="Parcours répété d’un même cercle"}
Soit $\gamma(t)=1+2e^{3it}$ avec $0\le t\le2\pi$. Son image est le cercle centré sur un avec rayon deux. L’argument de $\gamma(t)-1$ augmente de $6\pi$, donc le chemin fait trois virages dans le sens antihoraire. Dans l’intégrale de $\dfrac1{z-1}$, le facteur exponentiel de $\gamma'(t)$ annule celui du dénominateur. Nous obtenons
$$
\int_\gamma \frac{dz}{z-1}
=\int_0^{2\pi} \frac{6i e^{3it}}{2e^{3it}}\,dt
=6\pi i .
$$
Une fois, le même cercle donne $2\pi i$. Ainsi, dans cet exemple, l’intégrale dépend à la fois de l’orientation et du nombre de fois que le cercle est traversé.
:::

## Primitives et théorème de Cauchy

:::teorema{#cauchy titolo="Primitives et théorème de Cauchy"}
Si $F'=f$ sur un ensemble ouvert contenant le chemin, la règle de chaîne et le théorème fondamental du calcul pour les variables réelles donnent
$$
\int_\gamma f\,dz=F(\gamma(b))-F(\gamma(a)).
$$
Par conséquent, l’intégrale autour d’un chemin fermé est zéro. Si $f$ est holomorphique sur un ensemble ouvert simplement connecté $\Omega$, **Le théorème de Cauchy** dit que l’intégrale autour de chaque chemin fermé dans $\Omega$ s’annule. Il s’ensuit qu’une primitive existe. Correction de $z_*$ et définition de $F(z)$ comme l’intégrale de $z_*$ à $z$. La disparition de toutes les intégrales autour de chemins fermés rend cette valeur indépendante de la voie. Le résultat local sous-jacent au théorème est le lemme triangle de Goursat.

Pour $f(z)=z^2$, une primitive est $\dfrac{z^3}3$. Pour $\dfrac1z$ sur le plan perforé, l’intégrale autour du cercle unitaire est égale à $2\pi i$. Le domaine n’est pas simplement connecté.
:::

::::teorema{#lemma-goursat titolo="Lemme de Goursat pour un triangle"}
Soit $T$ un triangle fermé contenu dans un ensemble ouvert sur lequel $f$ est holomorphe. Sur la limite orientée positivement, $\displaystyle\int_{\partial T}f(z)\,dz=0$. Le lemme implique que les intégrales s’annulent autour des frontières polygonales qui enferment les régions triangulables dans l’ensemble ouvert, parce que chaque bord intérieur est traversé deux fois avec des orientations opposées.

:::dimostrazione
L’idée est de comparer l’intégrale de la frontière avec les intégrales autour successivement de triangles plus petits et d’utiliser la différenciation à leur point commun. Rejoindre les points médians des côtés divise $T$ en quatre triangles. Les intégrales le long des bords intérieurs annulent, de sorte que les quatre intégrales de bordure s’ajoutent à l’intégrale originale. Au moins l’un d’eux a donc un module au moins un quart du module de l’intégrale originale. La répétition du choix donne une suite de triangles fermés imbriqués $T_n$ avec des diamètres égaux à $2^{-n}$ fois le diamètre d’origine. Les triangles partagent un point $z_*$, et leurs périmètres se rétrécissent par le même facteur $2^{-n}$.

Près de $z_*$, le module de la différence entre $f$ et son approximation de l’affine est au maximum $\varepsilon|z-z_*|$ pour chaque $\varepsilon>0$, à condition que le point soit suffisamment proche. La partie affine a une primitive polynôme, donc son intégrale autour d’une frontière fermée est zéro. Soient $D$ et $L$ soient respectivement le diamètre et le périmètre de $T$. Pour une taille de $n$ suffisante, l’estimation de la longueur donne
$$
4^{-n}\left|\int_{\partial T}f(z)\,dz\right|
\le \left|\int_{\partial T_n}f(z)\,dz\right|
\le \varepsilon DL\,4^{-n}.
$$
Après avoir annulé le facteur commun, nous pouvons laisser $\varepsilon$ avoir tendance à zéro. L’intégrale originale s’annule donc.
:::
::::

:::osservazione
Une courbe fermée peut se trouver entièrement dans un domaine sans que son intérieur soit contenu dans le domaine. Dans le plan perforé, comparez le cercle $|z|=1$ avec le cercle de rayon $\dfrac12$ centré sur $2$. La première contient l’origine, et l’intégrale de $\dfrac1z$ est égale à $2\pi i$. La seconde contient un disque sur lequel l’intégrande est holomorphe, de sorte que l’intégrale est zéro. L’emplacement du point exclu explique la différence, même si la fonction est holomorphe près des deux courbes.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.6 xmax=3 ymin=-1.5 ymax=1.5 curve="cos(t),sin(t),0,6.283185307179586;2+0.5*cos(t),0.5*sin(t),0,6.283185307179586" punti="0,0,vuoto,0;2,0,pieno,2" titolo="Dans le plan privé d’un point, la courbe de gauche entoure le point exclu. La courbe de droite délimite un disque contenu dans le domaine"}
:::

## Formule intégrale de Cauchy et conséquences

::::teorema{#formula-cauchy titolo="Formule intégrale de Cauchy"}
Soit $\gamma$ une courbe $C^1$ simple, fermée, orientée positivement, dans le sens des pièces. Si $f$ est holomorphe sur un ensemble ouvert contenant la courbe et son intérieur, alors pour chaque point intérieur $a$ et entier $n\ge0$ nous avons
$$
\int_\gamma\frac{f(z)}{(z-a)^{n+1}}\,dz=\frac{2\pi i}{n!}f^{(n)}(a).
$$
Pour $n=0$, la formule suit en soustrayant $f(a)$ et en appliquant le théorème de Cauchy. La différenciation par rapport à $a$ donne les autres cas. Pour $f(z)=e^{2z}$ sur $|z|=1$, l’intégrale de $\dfrac{e^{2z}}{z^3}$ est égale à $4\pi i$.

Pour un disque fermé avec centre $a$ et rayon $R>0$ contenu dans le domaine de l’holomorphie, **Estimations de Cauchy** donne $|f^{(n)}(a)|\le\dfrac{n!M_R}{R^n}$, où $M_R=\max_{|z-a|=R}|f(z)|$. Une fonction entière bornée est constante, car pour $n=1$, la liaison a tendance à zéro comme $R\to\infty$. Voici le théorème de Liouville.

:::dimostrazione
Pour $n=0$, écrivez $f(z)=f(a)+(z-a)g(z)$. La définition de la dérivée montre que $g$ est limité près de $a$. Puisque $g$ est holomorphe loin de $a$, le contour peut être déformé en un petit cercle centré sur $a$. Une coupe qui rejoint les deux frontières nous permet d’appliquer le théorème de Cauchy à la région de fente. Les contributions des côtés opposés de la coupe annulent. Le module de l’intégrale de $g$ est limité par la longueur de ce cercle fois une liaison supérieure uniforme pour $|g|$. Laisser le rayon se rétrécir à zéro montre que l’intégrale s’annule. Le terme restant est $f(a)$ fois l’intégrale de $\dfrac1{z-a}$, qui vaut $2\pi i$ sur chaque contour simple orienté positivement enserrant $a$. Cette valeur suit en déformant le contour en un petit cercle centré sur $a$. Pour différencier en ce qui concerne $a$, nous pouvons restreindre $a$ à un disque à l’intérieur de la courbe. La distance positive par rapport au contour donne des limites uniformes sur les dérivées du noyau le long du chemin.
:::
::::

:::teorema{#identita-massimo titolo="Théorème d’identité et principe du maximum du module"}
Sur un domaine connecté, deux fonctions holomorphiques qui s’accordent sur un ensemble avec un point d’accumulation dans le domaine s’accordent partout. Le module d’une fonction holomorphique non constante sur un domaine connecté n’a pas de maximum local. Ces résultats découlent de l’expansion locale de Taylor et de la formule intégrale de Cauchy.

Si une fonction est holomorphique sur un voisinage d’un disque fermé, son module maximal est donc atteint à la limite. Le point d’accumulation dans le théorème d’identité doit se trouver à l’intérieur du domaine. Les zéros ne s’accumulant qu’à un point de frontière sont insuffisants.
:::

:::esempio{titolo="Influence de la position du point sur la formule"}
Considérer l’intégrale de $\dfrac{z^2+1}{z-a}$ autour du cercle orienté positivement $|z|=2$. Pour $a=1$, le numérateur est holomorphe sur tout le disque et le point se trouve à l’intérieur, donc la formule de Cauchy donne $2\pi i(1^2+1)=4\pi i$. Pour $a=3$, le quotient lui-même est holomorphe sur le disque, donc l’intégrale est zéro. Pour $a=2$, la formule ne s’applique pas parce que le dénominateur s’annule sur le chemin. Pour distinguer les trois cas, comparez la distance du point du centre avec le rayon avant d’évaluer le numérateur.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.6 xmax=3.7 ymin=-2.6 ymax=2.6 curve="2*cos(t),2*sin(t),0,6.283185307179586" punti="1,0,pieno,1;2,0,vuoto,2;3,0,pieno,3" titolo="Les points $1$, $2$ et $3$ se trouvent respectivement à l’intérieur, sur et à l’extérieur de $|z|=2$,"}
:::


:::esempio{titolo="Inégalités de Cauchy et croissance linéaire"}
Soit $f$ entier, et supposez que $|f(z)|\le A+B|z|$ tient pour chaque $z$, avec $A,B\ge0$. Sur un cercle avec centre $a$ et rayon $R$, nous avons $|z|\le |a|+R$, donc les estimations de Cauchy donnent
$$
|f''(a)|\le \frac{2\big(A+B|a|+BR\big)}{R^2}.
$$
Le centre $a$ reste fixe, et le rayon peut croître sans être lié parce que la fonction est entière. Le côté droit a tendance à zéro, donc $f''(a)=0$ à chaque point. Il s’ensuit que $f'$ est constant et $f(z)=c_0+c_1z$. Nous appliquons ici l’estimation au seconde dérivée, car le maximum sur le cercle peut croître linéairement avec le rayon.
:::

:::esempio{titolo="Maximum du module et ensembles de niveau d’une puissance"}
Pour $f(z)=z^2$, nous avons $|f(z)|=|z|^2$. Ainsi, les points du même module ont des images du même module. Sur le disque $|z|\le2$, le maximum est $4$, atteint sur l’ensemble du cercle de bordure, tandis que le module est plus petit à l’intérieur. Le principe du module maximal exclut un maximum intérieur même pour une fonction holomorphique non constante avec des ensembles de niveaux de forme différente. Il suffit donc de chercher le maximum sur la limite du disque.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.7 xmax=2.7 ymin=-2.7 ymax=2.7 curve="2*cos(t),2*sin(t),0,6.283185307179586;cos(t),sin(t),0,6.283185307179586" etichette="1.05,1.85,|f| = 4;0.45,0.86,|f| = 1" titolo="Les ensembles de niveaux du module de $z^2$ à rayon un et deux montrent comment le module varie avec la distance par rapport à l’origine"}
:::

## Développements de Taylor et de Laurent

::::teorema{#laurent titolo="Série de Laurent"}
Si $f$ est holomorphe sur l’annulaire $r<|z-a|<R$, il a l’expansion unique
$$
f(z)=\sum_{n=-\infty}^{\infty}c_n(z-a)^n,\qquad
c_n=\frac1{2\pi i}\int_{|\zeta-a|=\rho}\frac{f(\zeta)}{(\zeta-a)^{n+1}}\,d\zeta,
$$
où $r<\rho<R$ et le cercle sont orientés positivement. Les deux parties de la série convergent uniformément sur des sous-ensembles compacts de l’annulaire. Dans un disque d’holomorphie, les coefficients des puissances négatives s’annulent et $c_n=\dfrac{f^{(n)}(a)}{n!}$, donnant l’expansion Taylor.

Pour $0<|z|<2$,
$$
\frac1{z(z-2)}=-\frac1{2z}\frac1{1-\frac z2}
=-\sum_{n=0}^{\infty}\frac{z^{n-1}}{2^{n+1}}.
$$
Pour $|z|>2$, nous élargissons plutôt les puissances de $\dfrac2z$. Chaque expansion doit spécifier son propre annulaire de convergence.

:::dimostrazione
L’idée est d’appliquer la formule de Cauchy entre deux cercles et d’étendre le noyau différemment sur chacun. Fixez un point $z$ de l’annulaire et choisir deux rayons $\rho_-$ et $\rho_+$ avec $r<\rho_-<|z-a|<\rho_+<R$. Noter par $\gamma_-$ et $\gamma_+$ les deux cercles centrés sur $a$, tous deux orientés dans le sens antihoraire. Le point $z$ se trouve entre les deux cercles. Enlever un petit disque centré sur $z$. Joindre les deux limites intérieures à la limite extérieure par deux coupes disjointes, de sorte que le théorème de Cauchy s’applique à la région de fente. Les contributions des deux côtés de chaque coupe annulent. Sur le petit cercle centré à $z$, appliquer la formule de Cauchy. Cela donne
$$
f(z)=\frac1{2\pi i}\int_{\gamma_+}\frac{f(\zeta)}{\zeta-z}\,d\zeta
-\frac1{2\pi i}\int_{\gamma_-}\frac{f(\zeta)}{\zeta-z}\,d\zeta.
$$
Le signe moins devant la deuxième intégrale explique l’orientation dans le sens horaire de la frontière intérieure de la région. Sur la limite extérieure, le rapport $\dfrac{z-a}{\zeta-a}$ a un module inférieur à un, de sorte que la série géométrique pour le noyau donne des puissances non négatives de $z-a$. Sur la limite intérieure, le rapport avec le module inférieur à un est $\dfrac{\zeta-a}{z-a}$. Là, le noyau se développe comme
$$
\frac1{\zeta-z}
=-\sum_{k=0}^{\infty}\frac{(\zeta-a)^k}{(z-a)^{k+1}},
$$
où le signe moins annule le signe de la contribution de la frontière intérieure. Cela donne les puissances négatifs de $z-a$. Si les deux rayons supportent un sous-annulus compact entier, les modules des deux rapports ont une borne supérieure commune strictement inférieure à un. Cela justifie l’intégration par terme et la convergence uniforme sur les sous-ensembles compacts.

Les intégrales de coefficient ont les mêmes valeurs sur chaque cercle intermédiaire, par le théorème de Cauchy appliqué entre deux de ces cercles. Pour montrer l’unicité, commencez par toute expansion convergent uniformément sur des sous-ensembles compacts. Multiplier par $(z-a)^{-n-1}$ et intégrer sur un cercle intermédiaire isole le terme de degré $n$, car chaque autre puissance a zéro intégral. Cela donne la même formule pour $c_n$.
:::
::::

:::osservazione
Dans une expansion Laurent, le centre et les singularités déterminent les rayons pertinents. Pour la fonction $\dfrac1{z(z-2)}$, le centre à zéro est un pôle, et le deuxième pôle est à la distance deux. Pour $0<|z|<2$, la série utilise le rapport $\dfrac z2$, qui a un module inférieur à un. Pour $|z|>2$, réécrire la fonction sous la forme de $z^{-2}\big(1-\dfrac2z\big)^{-1}$. La série résultante commence par $z^{-2}$ et ne contient que des puissances négatifs. Ainsi, le coefficient de $z^{-1}$ est nul dans l’expansion extérieure, alors que dans l’expansion locale autour du premier pôle il est égal à $-\dfrac12$. Pour trouver un résidu, utilisez l’expansion sur un disque perforé dont le centre est la seule singularité exclue.

::grafico{uguale=1 nomi="Re,Im" xmin=-3.5 xmax=3.8 ymin=-3.4 ymax=3.4 curve="2*cos(t),2*sin(t),0,6.283185307179586;cos(t),sin(t),0,6.283185307179586;3*cos(t),3*sin(t),0,6.283185307179586" punti="0,0,vuoto,0;2,0,vuoto,2" titolo="Les cercles de rayons un et trois sont dans deux couronnes distinctes séparées par le pôle $z=2$"}
:::

## Singularités et résidus

:::definizione{#singolarita titolo="Singularités isolées et résidus"}
Si $f$ est holomorphe sur un disque perforé centré sur $a$, la série Laurent classe la singularité.

- Si tous les coefficients de puissance négative s’annulent, la singularité est amovible.
- S’il y a finiement beaucoup de termes avec des puissances négatives et que la puissance la plus basse est $-m$, la singularité est un pôle d’ordre $m$.
- Si de nombreux puissances négatifs se produisent, la singularité est essentielle.

Le **résidu** est $c_{-1}$. À un simple pôle de $\dfrac gh$, où $g,h$ sont holomorphes, $h(a)=0$, $h'(a)\ne0$ et $g(a)\ne0$, nous avons $\operatorname{Res}(\dfrac gh,a)=\dfrac{g(a)}{h'(a)}$. Pour un pôle de l’ordre $m$,
$$
\operatorname{Res}(f,a)=\frac1{(m-1)!}
\left[\frac{d^{m-1}}{dz^{m-1}}\big((z-a)^mf(z)\big)\right]_{z=a}.
$$
À zéro, $\dfrac{\sin z}z$ a une singularité amovible, $\dfrac1{z^3}$ a un triple pôle avec zéro résidu, et $e^{\frac1z}$ a une singularité essentielle avec $1$. Pour $e^{\frac az}$, la série $\sum_{n=0}^\infty\dfrac{a^n}{n!z^n}$ montre que lorsque $a\ne0$, la singularité est essentielle et que le résidu est $a$.
:::

:::esempio{titolo="Une singularité isolée et un point d’accumulation"}
Zéro est une singularité essentielle isolée de $e^{\frac1z}$, qui est holomorphe sur chaque disque perforé centré à zéro. Pour $\dfrac1{\sin\bigl(\dfrac1z\bigr)}$, cependant, le domaine exclut non seulement zéro mais aussi tous les points $z_k=\dfrac1{k\pi}$ avec $k\ne0$. Chaque point est un simple poteau. En effet, la dérivée du dénominateur est $-\dfrac{\cos\bigl(\dfrac1z\bigr)}{z^2}$, et sa valeur à $z_k$ est non nulle. Puisque les pôles s’accumulent à l’origine, il n’y a pas de disque perforé environ zéro sur lequel la fonction est holomorphique. La classification Laurent sur disque perforé s’applique aux pôles individuels. A zéro, la singularité n’est pas isolée.

::grafico{uguale=1 nomi="Re,Im" xmin=-0.55 xmax=0.55 ymin=-0.24 ymax=0.24 punti="-0.31831,0,vuoto;-0.15915,0,vuoto;-0.10610,0,vuoto;-0.07958,0,vuoto;0,0,vuoto;0.07958,0,vuoto;0.10610,0,vuoto;0.15915,0,vuoto;0.31831,0,vuoto" titolo="Les premiers pôles de $\dfrac{1}{\sin\bigl(\dfrac1z\bigr)}$, d’abscisses réelles $\dfrac1{k\pi}$, se rapprochent de l’origine des deux côtés"}
:::

:::attenzione
Un résidu zéro donne des informations sur un seul coefficient. Par exemple, l’expansion
$$
e^{\frac1{z^2}}=\sum_{k=0}^{\infty}\frac{z^{-2k}}{k!}
$$
contient une infinité de puissances d’exposant pair négatif. Zéro est donc une singularité essentielle. La puissance $z^{-1}$ est absente, et le résidu est nul. Ainsi, l’intégrale autour d’un cercle centré à zéro s’annule, même si l’intégrande a une singularité essentielle à l’intérieur.
:::

## Théorème des résidus et intégrales réelles

::::teorema{#residui titolo="Théorème des résidus"}
Soit $\gamma$ une courbe $C^1$ simple, fermée, orientée positivement, dans le sens des pièces. Si $f$ est holomorphe sur un voisinage de la courbe et de son intérieur, sauf à des singularités intérieures finiement isolées $a_j$, alors
$$
\int_\gamma f(z)\,dz=2\pi i\sum_j\operatorname{Res}(f,a_j).
$$
Les singularités doivent se trouver hors du chemin. Le renversement de l’orientation change le signe. La formule remplace l’intégration le long du contour par des calculs locaux aux points singuliers. Par exemple, pour $f(z)=z^{-1}$ sur le cercle d’unités orienté positivement, seul le résidu $1$ à zéro est nécessaire.

:::dimostrazione
Enlever les petits disques disjoints autour des singularités. Joindre leurs cercles de frontières à la limite extérieure par des coupes et appliquer le théorème de Cauchy à la région de fente. Chaque coupe est traversée deux fois dans des directions opposées et contribue à zéro. L’intégrale externe est donc égale à la somme des intégrales le long des petits cercles orientés positivement. Dans les expansions Laurent, le seul monomical avec intégrale non nul est $(z-a_j)^{-1}$, ce qui donne $2\pi i$. Ainsi, seuls les résidus contribuent.
:::
::::

:::esempio{titolo="Intégration d’une fraction rationnelle sur la droite réelle"}
Pour $a>0$ et $R>a$, intégrer $\dfrac1{z^2+a^2}$ le long du segment de $-R$ à $R$ et le demi-cercle supérieur dans le sens antihoraire. Le pôle intérieur $ia$ a un résidu $\dfrac1{2ia}$. L’intégrale le long de l’arc a un module au plus $\dfrac{\pi R}{R^2-a^2}$, qui tend vers zéro. Donc
$$
\int_{-\infty}^{\infty}\frac{dx}{x^2+a^2}=\frac\pi a.
$$
Pour un facteur $e^{ibz}$, le signe de $b$ détermine le demi-plan dans lequel l’exponentielle reste bornée. Le rejet de l’arc nécessite une estimation, par exemple du lemme de Jordanie quand ses hypothèses le tiennent. Un poteau sur le chemin empêche l’application directe du théorème. Pour une véritable intégrale, on peut plutôt étudier la valeur principale quand elle existe.
:::

:::osservazione
Dans le théorème des résidus, la limite de la région avec les disques enlevés consiste en le contour extérieur orienté positivement et les petits cercles dans le sens horaire. Par conséquent, l’intégrale extérieure moins la somme des intégrales internes orientées positivement est zéro. Les singularités en dehors de la courbe ne contribuent pas. Par exemple, pour $f(z)=\dfrac1{(z-1)(z+1)(z-4)}$ sur la courbe orientée positivement $|z|=2$, seuls les pôles $1$ et $-1$ entrent dans le calcul. Leurs résidus sont respectivement $-\dfrac16$ et $\dfrac1{10}$. La somme est $-\dfrac1{15}$, donc l’intégrale est $-\dfrac{2\pi i}{15}$.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.7 xmax=4.8 ymin=-2.5 ymax=2.5 curve="2*cos(t),2*sin(t),0,6.283185307179586;-1+0.28*cos(t),0.28*sin(t),0,6.283185307179586;1+0.28*cos(t),0.28*sin(t),0,6.283185307179586" punti="-1,0,vuoto,−1;1,0,vuoto,1;4,0,vuoto,4" titolo="Les petits disques isolent les pôles intérieurs. Le pôle $4$ est extérieur à la région d’intégration"}
:::

:::esempio{titolo="Choix du demi-plan pour une intégrale oscillante"}
Pour $\dfrac{e^{iz}}{z^2+1}$, fermez le segment réel dans le demi-plan supérieur parce que $|e^{iz}|=e^{-\operatorname{Im}z}\le1$ quand $\operatorname{Im}z\ge0$. Sur l’arc du rayon $R>1$, le module du dénominateur est d’au moins $R^2-1$. La liaison résultante sur l’intégrale de l’arc est $\dfrac{\pi R}{R^2-1}$, qui tend vers zéro. Le seul pôle intérieur est $i$, et son résidu est $\dfrac{e^{-1}}{2i}$. Par impair, le terme sinus s’intègre à zéro sur la droite réelle, de sorte que la véritable intégrale de $\dfrac{\cos x}{x^2+1}$ sur $\mathbb R$ est $\pi e^{-1}$. Pour $e^{-iz}$, on utiliserait le demi-plan inférieur, ce qui explique le renversement de l’orientation.

::grafico{uguale=1 nomi="Re,Im" xmin=-3.4 xmax=3.4 ymin=-1.6 ymax=3.4 curve="3*cos(t),3*sin(t),0,3.141592653589793" linee="-3,0 3,0" vettori="-0.65,0,0.65,0;0.45,2.96,-0.45,2.96" punti="0,1,vuoto,i;0,-1,vuoto,−i" titolo="Le contour orienté positivement dans le demi-plan supérieur entoure le pôle $i$ et exclut le pôle $-i$"}
:::

## Dénombrement des zéros

::::teorema{#argomento-rouche titolo="Principe de l’argument et théorème de Rouché"}
Soit $\gamma$ une courbe $C^1$ simple, fermée, orientée positivement, dans le sens des pièces. Si $f$ est méromorphique sur un voisinage de la courbe et de son intérieur et n’a pas de zéros ou de pôles sur la courbe, alors
$$
\frac1{2\pi i}\int_\gamma\frac{f'}f\,dz=N-P,
$$
où les zéros et les pôles sont comptés avec multiplicité. Si $f,g$ est holomorphique sur un voisinage de la courbe et son intérieur et $|g|<|f|$ sur la courbe, **Le théorème de Rouché** donne le même nombre de zéros intérieurs pour $f$ et $f+g$.

Sur $|z|=2$, nous avons $|z+1|\le3<8=|z^3|$. $z^3+z+1$ a donc trois zéros dans le disque, sans avoir besoin de calculer les racines.

:::dimostrazione
Pour prouver le théorème de Rouché, appliquer le principe de l’argument à $F_t=f+tg$ avec $0\le t\le1$. Sur le contour, nous avons $|F_t|\ge |f|-|g|$, et la différence a un minimum positif car elle est continue sur la courbe compacte. Ainsi, chaque fonction $F_t$ reste non nulle sur le contour. Le quotient $\dfrac{F_t'}{F_t}$ est continu le long du chemin et varie en continu avec $t$, y compris près des paramètres de l’intervalle. Son intégrale divisée par $2\pi i$ est donc une fonction continue de $t$. Puisque $F_t$ est holomorphique, le principe de l’argument identifie cette valeur avec le nombre de zéros intérieurs, comptés avec multiplicité. Une fonction continue, évaluée en entier sur un intervalle, est constante. Ses valeurs aux valeurs $t=0$ et $t=1$ sont donc en accord et comptent les zéros de $f$ et $f+g$, respectivement.
:::
::::


:::osservazione
Dans le principe de l’argument, un zéro de l’ordre $m$ peut être écrit localement sous la forme de $f(z)=(z-a)^m h(z)$, où $h(a)\ne0$. Cette factorisation donne $\dfrac{f'}f=\dfrac{m}{z-a}+\dfrac{h'}h$. Le deuxième terme est holomorphe près de $a$ et le premier a un résidu $m$. Pour un pôle de l’ordre $m$, l’exposant est $-m$, donc le résidu est $-m$. La formule comptant les zéros et les pôles est donc issue du théorème des résidus. Géométriquement, l’image de $\gamma$ sous $f$ fait tourner $N-P$ signé autour de zéro.
:::

:::esempio{titolo="Comparaison des fonctions sur le contour dans le théorème de Rouché"}
Pour le polynôme $z^3+z+1$, fixer un point $z$ avec $|z|=2$. La valeur $z^3$ a module $8$, et la perturbation $z+1$ a module au plus $3$. Pendant la transition de $z^3$ à $z^3+z+1$, le segment tracé par $z^3+t(z+1)$ pour $0\le t\le1$ reste éloigné de l’origine. Cela se maintient uniformément sur l’ensemble du cercle, de sorte que le nombre de remontages de la courbe d’image ne change pas pendant la déformation. La courbe $z^3$ tourne trois fois autour de son cercle. Le polynôme a donc trois zéros intérieurs, comptés avec multiplicité.

::grafico{uguale=1 nomi="Re,Im" xmin=-3.4 xmax=12.3 ymin=-4.7 ymax=4.7 curve="8+3*cos(t),3*sin(t),0,6.283185307179586" punti="0,0,pieno,0;8,0,pieno,8;11,0,pieno,11" vettori="8,0,10.7,0" titolo="Dans le plan d’image, pour le point de contour $z=2$, la perturbation déplace $z^3=8$ dans le disque du rayon $3$, ce qui exclut l’origine"}
:::

::::teorema{#media-sul-cerchio titolo="Propriété de la moyenne sur un cercle"}
Si $f$ est holomorphe sur un voisinage du disque fermé avec le centre $a$ et le rayon $r$, alors $f(a)$ est la moyenne des valeurs de $f$ sur le cercle. Cette identité est une preuve du principe du module maximal local. Pour $f(z)=z^2$ et $a=0$, la moyenne est zéro parce que l’image du cercle fait deux tours complets autour de zéro.

:::dimostrazione
Dans la formule de Cauchy pour $n=0$, utilisez la paramétrisation $z=a+re^{it}$. Le facteur $re^{it}$ se produit à la fois dans $dz$ et dans le dénominateur et annule. Cela donne
$$
f(a)=\frac1{2\pi}\int_0^{2\pi} f(a+re^{it})\,dt .
$$
Supposons que $|f|$ ait un maximum local à $a$ et que $f(a)\ne0$. Multiplier $f$ par un nombre complexe de modules un rend $f(a)$ réel et positif. Sur chaque cercle suffisamment petit, la partie réelle de chaque valeur limite est au maximum $f(a)$, mais la moyenne de ces parties réelles est exactement $f(a)$. Par continuité, la partie réelle doit donc égaler $f(a)$ à chaque point du cercle. Le module est aussi au plus $f(a)$, donc la partie imaginaire est zéro. L’application de cet argument à chaque rayon suffisamment petit montre que $f$ est constant dans un voisinage. Si $f(a)=0$, le maximum local force déjà $f$ à s’annuler dans un voisinage.
:::
::::
