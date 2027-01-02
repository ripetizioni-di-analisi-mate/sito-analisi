---
titolo: "Intervalles de confiance et taille de l’échantillon"
sommario: "Construire des intervalles de confiance pour des moyennes, des proportions et des variances. Comparer des échantillons et déterminer la taille requise pour atteindre une précision donnée."
---

Au chapitre 9, on a utilisé la moyenne d’un échantillon pour estimer celle de la population. Si l’on pèse 36 articles d’une série de production et que leur masse moyenne est $70\,\mathrm{g}$, on estime la masse moyenne $\mu$ de l’ensemble des articles à $70\,\mathrm{g}$. Un autre groupe de 36 articles donnerait toutefois une moyenne différente. L’estimation ne coïncide donc avec $\mu$ que par hasard. Un intervalle de confiance ajoute une marge d’erreur à l’estimation. Si l’écart type des masses est $6\,\mathrm{g}$, les 36 articles donnent l’intervalle $[68.04,71.96]\,\mathrm{g}$. Appliquée à de nombreux échantillons différents, la méthode de construction de cet intervalle donne un intervalle contenant $\mu$ dans 95 cas sur 100.

Ce chapitre explique comment construire de tels intervalles pour une moyenne, une proportion, une variance et une différence de moyennes. Ils permettent par exemple de répondre à la question « Entre quelles valeurs se situe le pourcentage d’étudiants qui prennent le bus ? » Si 64 des 200 étudiants interrogés prennent le bus, l’estimation vaut $0.32$ et l’intervalle à $95\,\%$ s’étend approximativement de $0.26$ à $0.38$. La dernière section détermine combien de données il faut recueillir pour que la marge d’erreur ne dépasse pas une valeur fixée avant l’enquête, par exemple $0.03$.

Les calculs utilisent les résultats des chapitres précédents. Les distributions t normales, khi-deux et étudiants et leurs quantiles sont au chapitre 6. La répartition de la moyenne de l’échantillon, l’erreur type et le théorème central limite sont au chapitre 8. Le chapitre 11 utilise les mêmes calculs pour décider entre deux hypothèses concernant un paramètre, et le chapitre 12 construit des intervalles pour la pente d’une droite de régression et pour une nouvelle observation.

## Probabilité de couverture et intervalle observé

:::definizione{#confidenza titolo="Construction des intervalles de confiance"}
Une population normale présente un écart type $\sigma=6\,\mathrm{g}$ et une moyenne inconnue $\mu$. Peser 36 éléments, calculer la moyenne de l’échantillon $\bar X$ et prendre l’intervalle entre $\bar X-1.96$ et $\bar X+1.96$. Avant le pesage, $\bar X$ est une variable aléatoire, de sorte que les deux paramètres sont aussi aléatoires et changent d’un échantillon à l’autre. Le théorème de l’intervalle normal pour la moyenne montre que l’intervalle construit de cette façon contient $\mu$ avec la probabilité $0.95$, quelle que soit la valeur de $\mu$. Après la pesée, avec la moyenne observée $\bar x=70\,\mathrm{g}$, les paramètres deviennent les nombres $68.04$ et $71.96$.

En général, le paramètre inconnu est indiqué par $\theta$, lire thêta ; il peut être, par exemple, un $\mu$ moyen ou une proportion $p$. Un échantillon aléatoire donne deux statistiques $L$ et $U$, appelées les paramètres inférieurs et supérieurs. La probabilité que l’intervalle aléatoire $[L,U]$ contient $\theta$ est la **probabilité de couverture** à $\theta$. Une procédure a un niveau de confiance $1-\alpha$, où $\alpha$, lire alpha, est un nombre avec $0<\alpha<1$, si elle garantit
$$
P_\theta(L\leq\theta\leq U)\geq 1-\alpha
\qquad\text{pour tout }\theta.
$$
L’sous-script dans $P_\theta$ indique que la probabilité est calculée en supposant que le paramètre est égal à $\theta$. Dans l’exemple de pesée $\alpha=0.05$ et le niveau est $0.95$, c’est-à-dire $95\,\%$. L’intervalle produit par une procédure avec le niveau $1-\alpha$ est appelé un **intervalle de confiance** au niveau $1-\alpha$.

Si la probabilité de couverture est égale à $1-\alpha$ pour chaque $\theta$, la procédure a une couverture exacte égale au niveau. Pour d’autres procédures, la couverture dépasse le niveau à certaines valeurs de $\theta$, comme cela se produit pour l’intervalle binomial exact dans la section sur les proportions.

Pour un seul intervalle, le **indicateur de couverture** est égal à $1$ si l’intervalle contient $\theta$ et $0$ autrement. Avec $\theta=5$, l’intervalle $[4,6]$ a l’indicateur $1$ et l’intervalle $[5.5,7]$ a l’indicateur $0$. Avant la collecte des données, l’indicateur est une variable Bernoulli, comme au chapitre 5, et sa espérance est la probabilité de couverture. Si l’échantillonnage est répété plusieurs fois avec la même règle, la fraction des intervalles avec l’indicateur $1$ approche la probabilité de couverture, par la loi des grands nombres au chapitre 8. Pour une procédure avec une couverture exacte, le niveau $1-\alpha$ est donc la valeur approchée par la fraction d’intervalles qui contient le paramètre lorsque la même règle est appliquée à de nombreux échantillons.
:::

:::esempio{titolo="Couverture lors d’échantillonnages répétés"}
Un laboratoire mesure la concentration de la même solution dans des conditions contrôlées et répète la série de mesures $200$. Dans chaque série, il calcule un intervalle pour la concentration moyenne avec la même procédure $95\,\%$. Le nombre d’intervalles contenant la concentration moyenne est la somme des indicateurs de couverture $200$. Si les hypothèses de la procédure sont satisfaites et que la couverture est exacte, chaque indicateur a une espérance $0.95$, de sorte que par linéarité des attentes, le nombre d’intervalles prévu contenant la concentration moyenne est $200\cdot0.95=190$. Dans une séquence particulière de la série $200$, le nombre observé peut différer, par exemple $187$, car $190$ est le nombre moyen sur de nombreuses répétitions de la séquence entière. La couverture est donc un bien de la procédure, calculée selon ses hypothèses.
:::

:::esempio{titolo="Dix intervalles obtenus par la même méthode"}
Une population normale a $\mu=70\,\mathrm{g}$ et $\sigma=6\,\mathrm{g}$. Dix échantillons indépendants, chacun de $36$, en sont tirés. L’erreur type de la moyenne, c’est-à-dire l’écart type de $\bar X$ vu au chapitre 8, est $\dfrac{6}{\sqrt{36}}=1\,\mathrm{g}$. Chaque intervalle de $95\,\%$ a donc une demi-largeur, c’est-à-dire une distance du centre à chaque point d’arrêt, égale à $1.96\cdot1=1.96\,\mathrm{g}$. Les dix moyennes observées sont $69.2$, $70.8$, $71.1$, $68.6$, $70.3$, $72.3$, $69.7$, $70.5$, $68.9$ et $70.1\,\mathrm{g}$. Le sixième intervalle est $[70.34,74.26]\,\mathrm{g}$ et exclut $\mu$ parce que $72.3-1.96=70.34>70$. Les neuf autres intervalles contiennent $\mu$, donc neuf indicateurs de couverture sur dix sont égaux à $1$. Les centres varient d’un échantillon à l’autre, tandis que la demi-largeur reste la même car elle dépend uniquement de $\sigma$, $n$ et du niveau de confiance.

::grafico{assi=0 xmin=65.4 xmax=75.4 ymin=-1.3 ymax=11.6 linee="65.9,0 74.9,0;66,-0.15 66,0.15;68,-0.15 68,0.15;72,-0.15 72,0.15;74,-0.15 74,0.15;70,0 70,10.8;67.24,1 71.16,1;68.84,2 72.76,2;69.14,3 73.06,3;66.64,4 70.56,4;68.34,5 72.26,5;67.74,7 71.66,7;68.54,8 72.46,8;66.94,9 70.86,9;68.14,10 72.06,10" poligoni="70.34,5.82 74.26,5.82 74.26,6.18 70.34,6.18" punti="69.2,1;70.8,2;71.1,3;68.6,4;70.3,5;72.3,6;69.7,7;70.5,8;68.9,9;70.1,10" etichette="65.75,-0.7,66;67.75,-0.7,68;69.75,-0.7,70;71.75,-0.7,72;73.75,-0.7,74;70.25,11.2,μ = 70;72.6,6.75,exclut μ;74.5,-0.7,g" titolo="Chaque segment horizontal est un intervalle d’un échantillon, centré sur sa moyenne observée. Le segment souligné pour le sixième échantillon est le seul qui exclut $\mu=70$."}
:::

:::attenzione{titolo="Interpréter un intervalle observé"}
Supposons qu’un intervalle $95\,\%$ observé soit $[8,12]$ et que le paramètre population soit égal à $13$. Les paramètres sont maintenant des nombres fixes et l’événement $8\leq 13\leq 12$ est faux, donc il a probabilité $0$. Après l’observation, l’intervalle $[8,12]$ contient soit le paramètre, soit il ne contient pas, de sorte que l’instruction « le paramètre se trouve dans $[8,12]$ avec probabilité $0.95$ » est incorrecte.

La probabilité $0.95$ se réfère aux paramètres aléatoires $L$ et $U$ avant que les données ne soient recueillies. Ce qui peut être dit de l’intervalle $[8,12]$ est qu’il a été produit par une règle qui donne un intervalle contenant le paramètre dans $95\,\%$ des échantillons.

::grafico{assi=0 xmin=6.8 xmax=14.5 ymin=-0.88 ymax=0.9 linee="7.2,0 14.0,0;8,-0.16 8,0.15;12,-0.16 12,0.15" poligoni="8,-0.13 12,-0.13 12,0.13 8,0.13" punti="13,0" etichette="7.93,-0.42,8;11.87,-0.42,12;12.87,-0.42,13;8.8,0.46,intervalle observé;12.63,0.46,θ" titolo="Le segment souligné passe de 8 à 12. Le point θ = 13 représente le paramètre fixé et se situe à l’extérieur du segment."}
:::

:::definizione{#pivot titolo="Quantités pivotales et quantiles de la queue gauche"}
Dans l’exemple de pesée, avec $\sigma=6\,\mathrm{g}$ et $n=36$, considérer la quantité
$$
Z=\frac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}=\frac{\bar X-\mu}{1}.
$$
La quantité $Z$ contient les données, par l’intermédiaire de $\bar X$, et le paramètre inconnu $\mu$. Par le théorème « Moyenne et variance dans un échantillon normal » au chapitre 8, $Z$ a une loi normale centrée réduite quelle que soit la valeur de $\mu$. La probabilité $P(-1.96\leq Z\leq1.96)\approx0.95$ peut donc être calculée sans connaître $\mu$. La résolution des deux inégalités pour $\mu$ donne $\bar X-1.96\leq\mu\leq\bar X+1.96$, qui est la règle de pondération.

Une **Quantité pivotante** est une fonction de l’échantillon et le paramètre d’intérêt, tel que $Z$, dont la distribution est connue et ne dépend pas de paramètres inconnus.

Les probabilités pour le pivot sont exprimées par des quantiles définis au chapitre 6. Pour une distribution continue avec une fonction de répartition croissante, le quantile de l’ordre $p$ est la valeur avec la probabilité $p$ à sa gauche. Pour la norme normale, par exemple, le quantile de l’ordre $0.975$ est d’environ $1.96$, parce que $P(Z\leq1.96)\approx0.975$. Les symboles $z_p$, $t_{\nu,p}$ et $\chi^2_{\nu,p}$ indiquent les quantiles de l’ordre $p$ de la norme normale, les distributions t et khi-deux de l’étudiant, respectivement, les trois distributions définies au chapitre 6. Le symbole $\nu$, lu nu, donne les degrés de liberté pour les deux dernières distributions. Ces quantiles sont appelés **quantiles de la queue gauche** parce que $p$ est la probabilité à gauche.

Un intervalle à deux côtés comporte un point final de chaque côté de l’estimation. Pour construire une queue égale, prenez les quantiles des ordres $\dfrac{\alpha}{2}$ et $1-\dfrac{\alpha}{2}$, qui laissent la probabilité $\dfrac{\alpha}{2}$ à l’extérieur sur la gauche et $\dfrac{\alpha}{2}$ sur la droite. À $95\,\%$, $\alpha=0.05$ et les ordres sont $0.025$ et $0.975$. Le pivot tombe entre les deux quantiles avec la probabilité $1-\alpha$. Les probabilités sont lues à partir de la distribution du pivot ; la résolution des deux inégalités pour le paramètre donne les paramètres de l’intervalle. L’ordre des paramètres dépend de la forme du pivot. Dans l’intervalle pour la variance, par exemple, le quantile plus grand donne le paramètre le plus bas.
:::

:::osservazione
Un intervalle de confiance pour la moyenne concerne un nombre fixe, la population moyenne $\mu$. Un **intervalle de prévision**, par contre, est un intervalle qui contient, avec une probabilité spécifiée, une nouvelle observation de la population, par exemple la masse de l’élément suivant pesé. Il est construit au chapitre 12, sur la régression.

Avec des mesures indépendantes de l’écart type $6\,\mathrm{g}$ et $36$, la moyenne de l’échantillon est de l’écart type $1\,\mathrm{g}$ et l’intervalle $95\,\%$ de l’intervalle $\mu$ est de la moitié de la largeur $1.96\,\mathrm{g}$. Une nouvelle pondération de la même population présente toujours un écart type $6\,\mathrm{g}$. Même si $\mu=70\,\mathrm{g}$ était connu exactement, $95\,\%$ des nouveaux pesages tomberait entre $70-1.96\cdot6=58.24\,\mathrm{g}$ et $70+1.96\cdot6=81.76\,\mathrm{g}$, c’est-à-dire dans un intervalle de la moitié de la largeur $11.76\,\mathrm{g}$. Les paramètres de prédiction sont donc plus éloignés du centre que les paramètres de confiance pour la moyenne, parce que la variabilité d’une seule observation reste même lorsque $\mu$ est connu.
:::

## Estimer une moyenne lorsque l’écart type est connu

::::teorema{#media-nota titolo="Intervalle de confiance de la moyenne fondé sur la loi normale"}
Soit $X_1,\ldots,X_n$ des observations indépendantes avec la distribution $N(\mu,\sigma^2)$, où $n\geq1$ et l’écart type $\sigma>0$ sont connus. La moyenne empirique vaut $\bar X=\dfrac{1}{n}\sum_{i=1}^n X_i$. Écrire $z=z_{1-\frac{\alpha}{2}}$, l’intervalle
$$
\left[\bar X-z\frac{\sigma}{\sqrt n},\ \bar X+z\frac{\sigma}{\sqrt n}\right]
$$
a une couverture exacte $1-\alpha$ pour $\mu$. La quantité $\dfrac{\sigma}{\sqrt n}$ est l’**erreur type** de la moyenne. Le produit $z\dfrac{\sigma}{\sqrt n}$ est le **demi-largeur** de l’intervalle, également appelé le **marge** ; la largeur de l’intervalle est le double de la marge.

Le théorème s’applique lorsque l’écart type de population est connu, par exemple à partir des spécifications d’un instrument de mesure utilisé depuis longtemps. Lorsque $\sigma$ est inconnu, l’intervalle t de la section suivante est utilisé.

:::dimostrazione
Par le théorème « Moyenne et variance dans un échantillon normal » au chapitre 8, la moyenne des observations normales indépendantes a une loi normale avec la moyenne $\mu$ et la variance $\dfrac{\sigma^2}{n}$. Le pivot $Z=\dfrac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}$ a donc une loi normale centrée réduite. Comme la normale standard est symétrique environ $0$, le quantile de l’ordre $\dfrac{\alpha}{2}$ est $-z$, et
$$
P\!\left(-z\leq\frac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}\leq z\right)=1-\alpha.
$$
Le dénominateur $\dfrac{\sigma}{\sqrt n}$ est positif, donc multiplier les deux inégalités par $\dfrac{\sigma}{\sqrt n}$ garde leur direction et donne
$$
-z\frac{\sigma}{\sqrt n}\leq\bar X-\mu\leq z\frac{\sigma}{\sqrt n}.
$$
La soustraction de $\bar X$ des trois parties donne $-\bar X-z\dfrac{\sigma}{\sqrt n}\leq-\mu\leq-\bar X+z\dfrac{\sigma}{\sqrt n}$. Multiplier par $-1$ inverse les inégalités, d’où
$$
\bar X-z\frac{\sigma}{\sqrt n}\leq\mu\leq\bar X+z\frac{\sigma}{\sqrt n}.
$$
Cet événement est équivalent à celui impliquant le pivot, donc il a la même probabilité $1-\alpha$. Les autres preuves du chapitre résolvent les inégalités de la même manière.
:::
::::

:::esempio{titolo="Le quantile et les deux queues de la loi"}
Pour un niveau de confiance $95\,\%$, on a $\alpha=0.05$ et l’aire de chaque queue vaut $\dfrac{\alpha}{2}=0.025$. Le quantile positif est $z_{0.975}\approx1.96$. Avec $n=36$, $\bar x=70\,\mathrm{g}$ et $\sigma=6\,\mathrm{g}$, l’erreur standard est $\dfrac{6}{\sqrt{36}}=1\,\mathrm{g}$ et la marge est $1.96\,\mathrm{g}$, ce qui donne environ $[68.04,71.96]\,\mathrm{g}$. Dans la figure, $\varphi(z)$, lire phi de z, est la densité normale standard, indiquée par $f_Z$ au chapitre 6. Le $95\,\%$ central de la figure se réfère au pivot, qui est un nombre sans unités. Les bornes de l’intervalle s’expriment dans la même unité que la moyenne, ici le gramme.

::grafico{f="exp(-x*x/2)/sqrt(2*PI)" area="exp(-x*x/2)/sqrt(2*PI);0;-1.96;1.96" segmenti="-1.96,0,-1.96,0.05844;1.96,0,1.96,0.05844" etichette="-2.55,0.13,−1.96;2.06,0.108,1.96" xmin=-4 xmax=4 ymin=-0.04 ymax=0.48 nomi="z,y" legenda="\varphi(z)" titolo="La zone ombragée est d’environ 95 %. Les deux queues restantes ont chacune une superficie de 2,5 %."}

:::

:::osservazione
Considérer des observations indépendantes et réparties de façon identique, avec une variance connue finie, d’une population non normale. Dans ce cas, la même formule a une couverture asymptotique $1-\alpha$, c’est-à-dire que sa probabilité de couverture approche $1-\alpha$ à mesure que $n$ augmente. La raison en est le **théorème central limite** du chapitre 8, par lequel la distribution de $Z$ approche de la normale standard à mesure que $n$ grandit. Pour un $n$ fixe, la couverture n’est pas garantie, et sa distance par rapport au niveau dépend de la forme de la population. Avec une population fortement biaisée, comme les temps d’attente, ou avec des valeurs loin de la moyenne qui ont une probabilité non négligeable, un échantillon de quelques observations donne une couverture loin du niveau.
:::

:::esempio{titolo="Effet de la taille de l’échantillon sur la marge d’erreur"}
Avec $\sigma=10\,\mathrm{g}$, $z=1.96$ et $n=25$, l’erreur standard est $\dfrac{10}{5}=2\,\mathrm{g}$ et la demi-largeur est $1.96\cdot2=3.92\,\mathrm{g}$. Avec $n=100$ l’erreur standard est $\dfrac{10}{10}=1\,\mathrm{g}$ et la demi-largeur devient $1.96\,\mathrm{g}$. Quadrupling $n$ a réduit de moitié la demi-largeur, car il a doublé $\sqrt n$. Deux échantillons différents donnent des moyens différents observés, de sorte que les deux intervalles ont des centres différents ; la relation avec $\sqrt n$ ne concerne que la largeur, à un niveau de confiance fixe et l’écart type.

Pour le même échantillon d’observations $25$, le centre reste la moyenne observée et seulement les changements quantiles. En passant de $90\,\%$ à $95\,\%$, le quantile passe de $1.645$ à $1.96$, la demi-largeur de $1.645\cdot2=3.29\,\mathrm{g}$ à $3.92\,\mathrm{g}$, et l’intervalle s’élargit à peu près à la même moyenne.
:::

## Estimer une moyenne lorsque l’écart type est inconnu

::::teorema{#student titolo="Intervalle de Student pour la moyenne"}
Lorsque $\sigma$ est inconnu, il est remplacé dans le pivot par une estimation calculée à partir des données. Considérer un échantillon d’observations normales indépendantes de l’$n>1$ et réparties de façon identique, avec une variance positive inconnue. La variance de l’échantillon non biaisée est
$$
S^2=\frac{1}{n-1}\sum_{i=1}^{n}(X_i-\bar X)^2,
$$
et sa racine carrée $S$ estime l’écart type de population. Écrire $\nu=n-1$ et $q=t_{\nu,1-\frac{\alpha}{2}}$, un quantile de t de Student, l’intervalle $\left[\bar X-q\dfrac{S}{\sqrt n},\,\bar X+q\dfrac{S}{\sqrt n}\right]$ a la couverture exacte $1-\alpha$ pour $\mu$. La quantité $\dfrac{S}{\sqrt n}$ est l’erreur type estimée de la moyenne.

:::dimostrazione
Écrire la moyenne normalisée avec $S$ dans le dénominateur en tant que rapport de deux quantités avec des distributions connues. En règle générale, $Z=\dfrac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}$ est normal. Par le théorème "La statistique t et la variance de l’échantillon" dans le chapitre 8, $V=\dfrac{(n-1)S^2}{\sigma^2}$ a une loi du khi-deux avec $\nu$ degrés de liberté et est indépendant de $\bar X$, donc de $Z$. Au chapitre 6, la loi de Student avec $\nu$ degrés de liberté est définie comme la distribution de $\dfrac{Z}{\sqrt{\frac{V}{\nu}}}$ avec $Z$ et $V$ indépendants. Annuler $\sigma$ donne
$$
T=\frac{Z}{\sqrt{\frac{V}{\nu}}}
 =\frac{\bar X-\mu}{\frac{S}{\sqrt n}},
$$
qui a donc la loi de Student avec $\nu$ degrés de liberté et ne contient pas $\sigma$. Par la symétrie de la distribution t, $P(-q\leq T\leq q)=1-\alpha$. Les inégalités sont résolues pour $\mu$ comme dans la preuve de l’intervalle normal, avec $S$ en lieu et place de $\sigma$ et $q$ en lieu et place de $z$. L’événement $S=0$ a une probabilité zéro dans le modèle normal avec une variance positive.
:::
::::

:::esempio{titolo="Effet de l’estimation de la variabilité"}
Un échantillon normal de temps de traitement $9$ a une valeur moyenne $\bar x=18\,\mathrm{min}$ et un écart type d’échantillon $s=3\,\mathrm{min}$, calculés avec la correction des degrés de liberté. L’erreur standard estimée est $\dfrac{3}{\sqrt9}=1\,\mathrm{min}$ et $\nu=9-1=8$. Au niveau de confiance $95\,\%$, $t_{8,0.975}\approx2.306$, la marge est donc $2.306\,\mathrm{min}$ et l’intervalle est d’environ $[15.694,20.306]\,\mathrm{min}$. Avec la même erreur standard, le quantile $1.96$ normal donnerait l’intervalle $[16.04,19.96]\,\mathrm{min}$ plus étroit. Le t quantile est plus grand parce qu’il explique la variabilité supplémentaire de l’estimation de $\sigma$ par $s$.

::grafico{f="0.38669*(1+x*x/8)^(-4.5);exp(-x*x/2)/sqrt(2*PI)" area="0.38669*(1+x*x/8)^(-4.5);0;-2.306;2.306" segmenti="-2.306,0,-2.306,0.039;2.306,0,2.306,0.039;-1.96,0,-1.96,0.0584;1.96,0,1.96,0.0584" etichette="2.38,0.085,2.306;0.95,0.03,1.96" xmin=-4 xmax=4 ymin=-0.04 ymax=0.46 nomi="t,y" legenda="f_{t_8}(t);\varphi(t)" titolo="La zone ombragée sous la densité t avec $8$ degrés de liberté est égale à $0.95$ et se situe entre $-2.306$ et $2.306$. La densité normale en tirets a des queues plus minces et contient $95\,\%$ entre $-1.96$ et $1.96$."}
:::

:::osservazione
Les écarts $n$ $X_i-\bar X$ de la somme moyenne de l’échantillon à zéro, donc une fois que les écarts $n-1$ sont connus, le dernier est déterminé. Avec $n=3$, par exemple, si les deux premiers écarts sont $-2$ et $1$, le troisième est $1$. Dans la somme des écarts carrés, les valeurs de $n-1$ sont donc libres, et il y a $n-1$ degrés de liberté.

Avec l’augmentation de $\nu$, les quantités t s’approchent des quantités normales. Par exemple, $t_{8,0.975}\approx2.306$, $t_{30,0.975}\approx2.042$ et $z_{0.975}\approx1.96$.

Si la population n’est pas normale, la répartition exacte du pivot ne tient plus. Cependant, avec des observations indépendantes et réparties de façon identique et une variance finie positive, $S$ approche $\sigma$ à mesure que $n$ croît, et la distribution de la moyenne normalisée avec $S$ approche de la normale standard. La formule t donne alors une procédure approximative, avec une couverture proche du niveau pour le grand $n$.
:::

:::osservazione
La lettre $s$ indique la valeur observée de $S$. Compte tenu seulement de la somme des écarts carrés, obtenir $s$ en divisant d’abord la somme par $n-1$ puis en prenant la racine carrée. Par exemple, pour $n=10$ et une somme de $90\,\mathrm{mm}^2$, cela donne $s^2=\dfrac{90}{9}=10\,\mathrm{mm}^2$ et $s=\sqrt{10}\,\mathrm{mm}$. L’erreur standard estimée est donc $\dfrac{\sqrt{10}}{\sqrt{10}}=1\,\mathrm{mm}$. Deux divisions différentes apparaissent dans le calcul. Le diviseur $n-1=9$ sert à estimer la variance de la population, alors que la division par $\sqrt n=\sqrt{10}$ va de l’écart type d’une seule observation à la moyenne des observations $n$.
:::

## Proportions binomiales

:::definizione{#proporzione titolo="Intervalle de Wald et effectifs observés"}
Entrevue avec les étudiants de $200$ ; $64$ disent qu’ils prennent le bus. Chaque interview est un essai Bernoulli, comme au chapitre 5, avec succès « prend le bus ». Dans le cas général, envisager les procès indépendants de Bernoulli $n$, chacun avec une probabilité de succès $p$. Le nombre de réussites aléatoires $K$ a une loi binomiale, et la proportion d’échantillon est $\widehat p=\dfrac{K}{n}$, lire p chapeau. Dans l’exemple $\widehat p=\dfrac{64}{200}=0.32$.

Au chapitre 8, l’erreur standard de $\widehat p$ est $\sqrt{\dfrac{p(1-p)}{n}}$, qui contient la valeur inconnue $p$. La procédure **Mâchoires** estime l’erreur standard en remplaçant $p$ par $\widehat p$ et, avec $z=z_{1-\frac{\alpha}{2}}$, utilise l’intervalle
$$
\widehat p\ \pm\ z\sqrt{\frac{\widehat p(1-\widehat p)}{n}}.
$$
Dans l’exemple, l’erreur standard estimée est $\sqrt{\dfrac{0.32\cdot0.68}{200}}\approx0.0330$ et à $95\,\%$, la marge est d’environ $1.96\cdot0.0330\approx0.0647$, donc l’intervalle est d’environ $[0.255,0.385]$.

La probabilité de couverture de l’intervalle de Wald est approchée, car elle repose sur l’approximation de la loi binomiale par la loi normale étudiée au chapitre 8. Les chiffres observés des succès et des échecs aident à évaluer si l’approximation est plausible. La règle de base exige au moins dix succès et au moins dix échecs, et ne donne aucune garantie exacte sur la couverture. Dans l’exemple, il y a des succès $64$ et des échecs $136$, donc la règle est satisfaite.
:::

:::attenzione{titolo="Échantillons dont toutes les observations sont identiques"}
Dans les essais $12$, on peut observer zéro succès même lorsque la probabilité de succès est $0.10$ ; cela se produit avec la probabilité $0.9^{12}\approx0.28$. Pour ces données, l’intervalle Wald a centre $\widehat p=0$ et demi-largeur $z\sqrt{\dfrac{0\cdot1}{12}}=0$, et donne $[0,0]$. L’estimation nulle de la variabilité ne provient que de la valeur observée $\widehat p=0$. Dans le modèle binomial avec $p=0.10$, la variabilité est positive, et l’intervalle $[0,0]$ exclut la valeur réelle $0.10$.
:::

::::teorema{#wilson titolo="Intervalle de Wilson"}
L’intervalle Wald calcule l’erreur standard avec $\widehat p$, et avec $\widehat p=0$ il est nul. L’intervalle **C’est un bon exemple.** calcule l’erreur standard avec chaque valeur de $p$ à évaluer, et contient les valeurs $p\in[0,1]$ pour lesquelles
$$
\left|\widehat p-p\right|\leq z\sqrt{\frac{p(1-p)}{n}}.
$$
Pour le même modèle que l’intervalle Wald, ces valeurs forment l’intervalle avec les paramètres $c-h$ et $c+h$, où
$$
\begin{aligned}
c&=\frac{\widehat p+\frac{z^2}{2n}}{1+\frac{z^2}{n}},\\[6pt]
h&=\frac{z}{1+\frac{z^2}{n}}
\sqrt{\frac{\widehat p(1-\widehat p)}{n}+\frac{z^2}{4n^2}}.
\end{aligned}
$$
Le numérateur et le dénominateur multiple par $n$, la demi-largeur peut également être écrit $h=\dfrac{z}{n+z^2}\sqrt{n\widehat p(1-\widehat p)+\dfrac{z^2}{4}}$ et le centre $c=\dfrac{n\widehat p+z^2\cdot\frac12}{n+z^2}$. Le centre est donc la moyenne pondérée de la proportion observée et de $\dfrac12$, avec des poids $n$ et $z^2$, et se situe entre $\widehat p$ et $\dfrac12$. La couverture est toujours approximative.

:::dimostrazione
L’idée est de garder les valeurs de $p$ à partir desquelles la proportion observée est au plus des erreurs standard $z$, avec l’erreur standard calculée en utilisant la même $p$. Les deux côtés de l’état $\left|\widehat p-p\right|\leq z\sqrt{\dfrac{p(1-p)}{n}}$ sont non négatifs, donc l’quarelle donne une condition équivalente. Multiplier puis par $n>0$ donne
$$
n(\widehat p-p)^2\leq z^2p(1-p).
$$
L’élargissement des deux côtés et la collecte des puissances de $p$ donne
$$
(n+z^2)p^2-(2n\widehat p+z^2)p+n\widehat p^2\leq0.
$$
Le coefficient de $p^2$ est de $n+z^2>0$, donc l’inégalité tient entre les deux racines du polynôme. La moyenne des racines est $\dfrac{2n\widehat p+z^2}{2(n+z^2)}$, qui est égale à $c$ après avoir divisé le numérateur et le dénominateur par $n$. Le discriminant est $(2n\widehat p+z^2)^2-4(n+z^2)n\widehat p^2=z^4+4nz^2\widehat p(1-\widehat p)$, donc la moitié de la différence des racines est
$$
\frac{z\sqrt{z^2+4n\widehat p(1-\widehat p)}}{2(n+z^2)}
=\frac{z}{n+z^2}\sqrt{n\widehat p(1-\widehat p)+\frac{z^2}{4}},
$$
qui est $h$. L’inégalité quadratique est également définie aux points $p=0$ et $p=1$, de sorte que son ensemble de solutions donne l’intervalle aux points de référence aussi bien.
:::
::::

:::esempio{titolo="Borne supérieure en l’absence de succès"}
Avec $n=12$ et $\widehat p=0$, l’inégalité Wilson devient $(12+z^2)p^2-z^2p\leq0$, c’est-à-dire $p\big((12+z^2)p-z^2\big)\leq0$. Les racines sont $0$ et $\dfrac{z^2}{12+z^2}$ ; avec $z=1.96$, la seconde est $\dfrac{3.8416}{15.8416}\approx0.2425$. L’intervalle $95\,\%$ Wilson à deux côtés est donc d’environ $[0,0.2425]$, alors que l’intervalle Wald donne $[0,0]$.

L’**intervalle binomial exact** avec queues égales utilise la loi binomiale de $K$ directement, sans approximation normale. Compte tenu des succès observés dans $k$, le critère supérieur est la valeur de $p$ pour laquelle $P_p(K\leq k)=\dfrac{\alpha}{2}$ et le critère inférieur est la valeur de $p$ pour laquelle $P_p(K\geq k)=\dfrac{\alpha}{2}$ ; avec $k=0$, le critère inférieur est $0$. Avec zéro succès dans les essais $12$, le paramètre supérieur résout $(1-p)^{12}=0.025$, donc il est égal à $1-0.025^{\frac{1}{12}}\approx0.2646$, et l’intervalle exact $[0,0.2646]$ est plus large que l’intervalle Wilson. La discrétion de $K$, c’est-à-dire le fait que $K$ ne prend que des valeurs entières, rend impossible d’obtenir une couverture égale à $0.95$ pour chaque $p$. La construction exacte garantit donc une couverture au moins égale au niveau indiqué, et pour de nombreuses valeurs de $p$, la couverture est plus élevée.

::grafico{f="15.8416*x^2-3.8416*x" area="0;15.8416*x^2-3.8416*x;0;0.2425" punti="0,0;0.2425,0" etichette="0.25,-0.09,0.2425" xmin=-0.04 xmax=0.36 ymin=-0.3 ymax=0.6 nomi="p,y" legenda="(12+z^2)p^2-z^2p" titolo="Avec $z=1.96$, le polynôme $(12+z^2)p^2-z^2p$ est inférieur ou égal à zéro entre ses racines $0$ et environ $0.2425$. Les valeurs de $p$ dans la région ombragée forment l’intervalle Wilson."}
:::

:::osservazione
L’intervalle de Wald peut comprendre des valeurs inférieures ou égales à zéro. Avec les succès $n=50$ et $2$, par exemple, $\widehat p=0.04$ et l’intervalle de Wald $95\,\%$ est d’environ $[-0.014,0.094]$. En prenant son intersection avec $[0,1]$ donne $[0,0.094]$ et supprime les valeurs inadmissibles. La couverture reste la même pour chaque $p$ admissible, car pour un $p\in[0,1]$ fixe appartenant à l’intervalle d’origine est équivalent à l’appartenance à son intersection avec $[0,1]$. Pour la même raison, tout déficit de couverture demeure également. Ici, il y a des succès $2$, bien moins que les dix de la règle de base, donc le déficit est corrigé seulement en modifiant la construction. Avec les mêmes données, l’intervalle Wilson est d’environ $[0.011,0.135]$, déjà entièrement à l’intérieur de $[0,1]$.
:::

## Variance d’une population gaussienne

::::teorema{#varianza titolo="Intervalle de confiance de la variance fondé sur la loi du khi-deux"}
Pour un échantillon d’observations normales indépendantes de l’$n>1$ et réparties de façon identique avec une variance positive, laisser $a=\chi^2_{n-1,\frac{\alpha}{2}}$ et $b=\chi^2_{n-1,1-\frac{\alpha}{2}}$ indiquer les quantiles de queue inférieure de la loi du khi-deux avec $n-1$ degrés de liberté. L’intervalle
$$
\left[\frac{(n-1)S^2}{b},\ \frac{(n-1)S^2}{a}\right]
$$
a une couverture exacte $1-\alpha$ pour $\sigma^2$. La loi du khi-deux ne prend que des valeurs positives, de sorte que les deux quantiles sont positifs et les divisions sont possibles. Prendre la racine carrée de chaque paramètre pour obtenir l’intervalle pour $\sigma$, puisque la racine carrée augmente et préserve l’ordre.

:::dimostrazione
La variance de l’échantillon $S^2$ change d’un échantillon à l’autre. Par le théorème "La statistique t et la variance de l’échantillon" dans le chapitre 8, sous la normalité $Q=\dfrac{(n-1)S^2}{\sigma^2}$ a une loi du khi-deux avec $n-1$ degrés de liberté, qui ne dépend pas de $\sigma$ ; $Q$ est donc un pivot. Donc $P(a\leq Q\leq b)=1-\alpha$. Écrire $D=(n-1)S^2$ et multiplier par $\sigma^2>0$, les deux inégalités sont $a\sigma^2\leq D$ et $D\leq b\sigma^2$. Diviser par $a>0$, la première est équivalente à $\sigma^2\leq\dfrac{D}{a}$ ; diviser par $b>0$, la seconde est équivalente à $\sigma^2\geq\dfrac{D}{b}$. Le plus grand quantile $b$ apparaît donc dans le dénominateur du paramètre inférieur, car diviser $D$ par un nombre plus grand donne un nombre plus petit.
:::
::::

:::esempio{titolo="Ordonner les quantiles"}
Avec $n=7$, $s^2=4\,\mathrm{mm}^2$, et un niveau de confiance $90\,\%$, $D=(7-1)\cdot4=24\,\mathrm{mm}^2$ et $\alpha=0.10$. Les quantiles de la queue gauche de la loi du khi-deux à $6$ degrés de liberté sont $\chi^2_{6,0.05}\approx1.635$ et $\chi^2_{6,0.95}\approx12.592$. L’utilisation des quantiles arrondis donne un intervalle de variance d’environ $\left[\dfrac{24}{12.592},\dfrac{24}{1.635}\right]\approx[1.906,14.679]\,\mathrm{mm}^2$. Pour l’écart type, la prise de racines carrées donne environ $[1.38,3.83]\,\mathrm{mm}$. L’estimation $s^2=4$ n’est pas au centre de l’intervalle, car la région centrale de la loi du khi-deux est asymétrique, comme le montre la figure.

::grafico{f="x^2*exp(-x/2)/16" area="x^2*exp(-x/2)/16;0;1.635;12.592" segmenti="1.635,0,1.635,0.0738;12.592,0,12.592,0.0183" etichette="0.47,0.112,1.635;11.65,0.043,12.592" xmin=0 xmax=18 ymin=-0.012 ymax=0.17 nomi="q,y" legenda="f_{\chi^2_6}(q)" titolo="La zone ombragée est d’environ 90 % sous la loi du khi-deux avec six degrés de liberté."}

:::

:::osservazione
L’intervalle khi-deux utilise la distribution exacte de la variance de l’échantillon pour les observations normales. Le théorème central limite concerne la distribution de la moyenne de l’échantillon et ne dit rien sur la distribution de $\dfrac{(n-1)S^2}{\sigma^2}$. La variabilité de $S^2$ dépend de la forme de la population, en particulier de la probabilité que les valeurs soient éloignées de la moyenne. Si ces valeurs sont plus probables que dans la loi normale, la couverture de l’intervalle khi-deux reste inférieure au niveau même pour les grands $n$. À mesure que $n$ grandit, en fait, la couverture approche une valeur inférieure à $1-\alpha$.
:::

:::esempio{titolo="Effet d’un changement d’unité sur la dispersion"}
Un intervalle de variance exprimé en $\mathrm{cm}^2$ a des paramètres $0.04$ et $0.25$. Un écart de $1\,\mathrm{cm}$ équivaut à $10\,\mathrm{mm}$, donc son carré va de $1\,\mathrm{cm}^2$ à $100\,\mathrm{mm}^2$. Pour exprimer l’intervalle en $\mathrm{mm}^2$, multipliez donc les deux paramètres par $100$, ce qui donne $[4,25]\,\mathrm{mm}^2$. L’intervalle pour l’écart type est donc $[2,5]\,\mathrm{mm}$. Le changement d’unité ne modifie ni les degrés de liberté ni les quantiles de la loi du khi-deux.
:::

## Différence entre deux moyennes indépendantes

:::teorema{#due-medie titolo="Comparer des moyennes lorsque les variances sont connues"}
Deux échantillons indépendants de tailles $n_X$ et $n_Y$ sont observés dans des populations normales avec des moyennes $\mu_X,\mu_Y$ et des variances positives connues $\sigma_X^2,\sigma_Y^2$. La différence de l’échantillon $\bar X-\bar Y$ estime $\mu_X-\mu_Y$. Au chapitre 8, $\bar X$ a la variance $\dfrac{\sigma_X^2}{n_X}$ et $\bar Y$ a la variance $\dfrac{\sigma_Y^2}{n_Y}$ ; ces deux quantités sont la **contributions** des deux groupes à la variance de la différence. Les deux moyens sont indépendants, leur covariance est donc nulle et, par les propriétés de la variation au chapitre 7, la variation de la différence est la somme des contributions. L’erreur standard de la différence est
$$
e=\sqrt{\frac{\sigma_X^2}{n_X}+\frac{\sigma_Y^2}{n_Y}}.
$$
La différence entre deux variables normales indépendantes est normale. La standardisation comme pour une moyenne unique donne l’intervalle exact $[\bar X-\bar Y-ze,\,\bar X-\bar Y+ze]$, où $z=z_{1-\frac{\alpha}{2}}$.

Par exemple, avec $\sigma_X^2=20$, $n_X=5$, $\sigma_Y^2=9$ et $n_Y=9$, les contributions sont $\dfrac{20}{5}=4$ et $\dfrac99=1$, donc $e=\sqrt5\approx2.236$. La révision de l’ordre des groupes, c’est-à-dire l’estimation de $\mu_Y-\mu_X$, modifie les signes des deux paramètres et les échange ; l’intervalle $[1,5]$, par exemple, devient $[-5,-1]$.
:::

:::definizione{#welch titolo="Intervalle de Welch"}
Lorsque les deux variances sont inconnues, **Intervalle de Welch** est utilisé pour des échantillons indépendants provenant de populations normales ; il permet des variances inégales dans les deux populations. Soient $n_X,n_Y>1$ et $S_X^2,S_Y^2$ soient les variances de l’échantillon non biaisées. Noter $v_X=\dfrac{S_X^2}{n_X}$ et $v_Y=\dfrac{S_Y^2}{n_Y}$ les contributions estimées à la variance de la différence. Ensuite, utilisez
$$
\begin{aligned}
e_W&=\sqrt{v_X+v_Y},\\[6pt]
\nu_W&=\frac{(v_X+v_Y)^2}{
\frac{v_X^2}{n_X-1}+\frac{v_Y^2}{n_Y-1}}.
\end{aligned}
$$
La différence $\bar X-\bar Y$ est le centre et $t_{\nu_W,1-\frac{\alpha}{2}}e_W$ la demi-largeur. La distribution t avec $\nu_W$ degrés de liberté est approximative de la distribution du pivot, donc la couverture est approximative. Le nombre $\nu_W$ n’est généralement pas un entier, tandis que les tableaux ne énumèrent que des degrés entiers de liberté. Le t quantile diminue avec l’augmentation des degrés de liberté, de sorte que l’entier sous $\nu_W$ est utilisé, ce qui donne un quantile au moins aussi grand que celui avec $\nu_W$ et donc un intervalle qui n’est pas plus étroit. Avec $\nu_W=18.4$, par exemple, $\nu=18$ est utilisé, avec $t_{18,0.975}\approx2.101$, au lieu de $t_{19,0.975}\approx2.093$.
:::

:::esempio{titolo="Contributions égales à la variance"}
Deux échantillons indépendants de taille $10$ présentent des variances d’échantillons non biaisées $40$ et $40$. Chaque contribution est la variance de l’échantillon divisée par la taille de l’échantillon, de sorte que $v_X=v_Y=\dfrac{40}{10}=4$ et l’erreur type estimée sont $\sqrt{4+4}=\sqrt8$. La formule de Welch donne $\nu_W=\dfrac{(4+4)^2}{\frac{16}{9}+\frac{16}{9}}=\dfrac{64}{\frac{32}{9}}=18$. Si la différence observée est de $6$ et que le quantile $t_{18,0.975}$ est d’environ $2.101$, la marge est d’environ $2.101\cdot\sqrt8\approx5.943$. L’intervalle est donc d’environ $[0.057,11.943]$.
:::

:::osservazione
Considérer des échantillons indépendants provenant de populations normales ayant la même variance positive inconnue, et $n_X,n_Y>1$. Dans ce cas, les montants des écarts carrés des deux groupes sont regroupés, et la somme **variance commune estimée** est divisée par les degrés de liberté totaux $n_X+n_Y-2$ :
$$
S_C^2=\frac{(n_X-1)S_X^2+(n_Y-1)S_Y^2}{n_X+n_Y-2}.
$$
Par exemple, deux groupes de tailles $5$ et $7$ avec des variances d’échantillon $4$ et $9$ ont mis en commun la variance $\dfrac{4\cdot4+6\cdot9}{10}=7$. L’erreur standard estimée de la différence est $S_C\sqrt{\dfrac1{n_X}+\dfrac1{n_Y}}$, et le pivot de la différence a une distribution t avec $n_X+n_Y-2$ degrés de liberté. La distribution est exacte parce que, sous la normalité et avec une variance commune $\sigma^2$, la quantité $\dfrac{(n_X-1)S_X^2+(n_Y-1)S_Y^2}{\sigma^2}$ est la somme de deux variables khi-deux indépendantes, avec $n_X-1$ et $n_Y-1$ degrés de liberté, donc il a une loi du khi-deux avec $n_X+n_Y-2$ degrés de liberté, et il est indépendant des deux moyens. Lorsque les variances de population peuvent différer, l’intervalle de Welch est utilisé à la place.
:::

:::osservazione
À un niveau de confiance fixe, lorsque la taille des deux groupes peut être modifiée, l’erreur standard diminue davantage si le groupe avec la contribution plus importante est élargi. Considérer les contributions connues $4$ et $1$ dans l’exemple de comparaison des moyens avec des variances connues, avec l’erreur standard $\sqrt5\approx2.236$. Quadrupler le premier échantillon fait la première contribution $\dfrac44=1$, et la somme tombe de $5$ à $2$, de sorte que l’erreur standard devient $\sqrt2\approx1.414$. Quadrupling la seconde fait la deuxième contribution $\dfrac14=0.25$, et la somme tombe de $5$ à $4.25$, de sorte que l’erreur standard devient $\sqrt{4.25}\approx2.062$. Comparer les sommes des variances et puis prendre leurs racines carrées. La taille de l’échantillon ne suffit pas à déterminer quelle contribution est la plus grande, car le numérateur de chaque contribution contient aussi la variance.
:::

## Différences appariées

:::teorema{#appaiate titolo="Intervalle de Student pour des différences appariées"}
Lorsque les mêmes unités sont mesurées deux fois, par exemple avant et après un réglage, les deux mesures sur une unité ne sont pas indépendantes. Soit $(X_i,Y_i)$ des paires mutuellement indépendantes, et que $D_i=X_i-Y_i$ soit la différence pour la paire $i$. Si les différences $n>1$ ont la même loi normale avec variance positive, l’intervalle exact pour la moyenne de leur population est de
$$
\left[\bar D-t_{n-1,1-\frac{\alpha}{2}}\frac{S_D}{\sqrt n},
\ \bar D+t_{n-1,1-\frac{\alpha}{2}}\frac{S_D}{\sqrt n}\right].
$$
Ici, $\bar D$ est la moyenne de l’échantillon des différences et $S_D$ est leur écart type d’échantillon en utilisant la correction des degrés de liberté. Le résultat est l’intervalle t de la moyenne appliquée à l’échantillon de différences, car les unités analysées sont les différences $n$, une par paire.
:::

:::esempio{titolo="Comparer les mesures avant et après"}
Dans une usine, les mêmes quatre éléments sont mesurés avant et après un ajustement. Les différences, après moins avant, sont $1$, $2$, $3$ et $2\,\mathrm{mm}$. Leur moyenne est $2\,\mathrm{mm}$, les écarts par rapport à la moyenne sont $-1$, $0$, $1$ et $0\,\mathrm{mm}$, et la somme de leurs carrés est $2\,\mathrm{mm}^2$. Par conséquent, $s_D=\sqrt{\dfrac23}\,\mathrm{mm}$ et l’erreur standard est $\dfrac{s_D}{\sqrt4}=\sqrt{\dfrac16}\,\mathrm{mm}\approx0.408\,\mathrm{mm}$. En supposant que les différences sont normalement réparties et en utilisant $t_{3,0.975}\approx3.182$, la marge est d’environ $1.299\,\mathrm{mm}$ et l’intervalle est d’environ $[0.701,3.299]\,\mathrm{mm}$. Il y a quatre unités indépendantes parce que chaque article contribue à une différence.
:::

:::osservazione
Deux mesures sur la même unité ont généralement une covariance positive, car un élément plus épais que les autres avant le réglage reste plus épais après. La variance de la différence vaut
$$
\operatorname{Var}(X-Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)-2\operatorname{Cov}(X,Y).
$$
Avec $\operatorname{Var}(X)=25$, $\operatorname{Var}(Y)=16$ et $\operatorname{Cov}(X,Y)=18$, par exemple, cela donne $25+16-36=5$, alors que ignorer la covariance donnerait $41$. Le modèle d’échantillons indépendants fixe le dernier terme à zéro. Avec les données appariées, l’erreur standard calculée à partir des différences intègre déjà la covariance entre les mesures sur la même unité.
:::

:::attenzione{titolo="Vérifier l’appariement"}
Pour trois instruments, les valeurs initiales sont $10$, $13$ et $16$. Les valeurs finales dans le même ordre sont $12$, $14$ et $19$. Les différences observées sont de $2$, $1$ et $3$. En échangeant les deux dernières lectures finales, on obtient $2$, $6$ et $-2$. La différence moyenne est de $2$ dans les deux cas parce que les montants des lectures initiales et finales sont inchangés. La propagation des différences change cependant. Dans le premier cas, $s_D=1$ ; dans le second, les écarts sont $0$, $4$ et $-4$, donc $s_D^2=\dfrac{32}{2}=16$ et $s_D=4$. Avec $t_{2,0.975}\approx4.303$, la marge de l’intervalle apparié va d’environ $2.48$ à environ $9.94$.
:::

## Taille de l’échantillon et bornes unilatérales

:::definizione{#numerosita titolo="Taille de l’échantillon pour une marge d’erreur donnée"}
Avant de recueillir les données, choisissez la marge maximale acceptable $E>0$ et trouvez le nombre d’observations nécessaires. Lorsque l’écart type est connu, l’intervalle bi-face de la moyenne a la moitié de la largeur $z\dfrac{\sigma}{\sqrt n}$, donc résoudre $z\dfrac{\sigma}{\sqrt n}\leq E$ pour $n$. La plus petite taille de l’échantillon est
$$
n_{\min}=\left\lceil\left(\frac{z\sigma}{E}\right)^2\right\rceil,
$$
où $\lceil\cdot\rceil$ donne le plus petit entier supérieur ou égal à son argument.

Pour une proportion avec la marge Wald, utilisez $n\geq\dfrac{z^2p_*(1-p_*)}{E^2}$. La valeur $p_*$, lue p star, est la proportion choisie au stade de la conception, par exemple la proportion observée dans une étude pilote, c’est-à-dire dans un petit échantillon préliminaire. Sans données préliminaires, prenez $p_*=\dfrac12$, car $\dfrac12$ maximise le produit $p_*(1-p_*)$ et donne donc la plus grande marge ; la taille de l’échantillon qui en résulte correspond à la marge $E$, quelle que soit la proportion réelle. Avec $z=1.96$, $E=0.03$ et $p_*=\dfrac12$, cela donne $n\geq\dfrac{1.96^2\cdot0.25}{0.03^2}\approx1067.1$, donc les répondants $1068$ sont nécessaires. Le calcul fixe la largeur de l’intervalle de Wald ; la probabilité de couverture reste l’approximativement un de l’intervalle de Wald.

::grafico{f="x*(1-x)" punti="0.5,0.25" segmenti="0.5,0,0.5,0.25;0,0.25,0.5,0.25" etichette="0.56,0.272,maximum 0,25;0.44,-0.022,0.5" xmin=-0.12 xmax=1.18 ymin=-0.04 ymax=0.31 nomi="p*,y" legenda="p_*(1-p_*)" titolo="Le produit $p_*(1-p_*)$ est zéro à $0$ et $1$ et atteint sa valeur maximale $\dfrac14$ à $p_*=\dfrac12$."}
:::

:::esempio{titolo="Vérifier après arrondi"}
Pour $z=1.96$, $\sigma=5\,\mathrm{g}$ et $E=1.4\,\mathrm{g}$, nous avons $\left(\dfrac{1.96\cdot5}{1.4}\right)^2=7^2=49$. À $n=49$, la marge est $\dfrac{9.8}{7}=1.4\,\mathrm{g}$, exactement le maximum spécifié. Avec les mesures de $48$, $\sqrt{48}<7$, donc la marge $\dfrac{9.8}{\sqrt{48}}$ dépasse le maximum.

Quand la valeur théorique se situe entre deux entiers, arrondissez-vous. Avec $E=1.5\,\mathrm{g}$, par exemple, $\left(\dfrac{9.8}{1.5}\right)^2\approx42.68$, et $n=43$ est pris. La marge avec les mesures de $43$ est de $\dfrac{9.8}{\sqrt{43}}\approx1.494\,\mathrm{g}$, en dessous du maximum, alors que avec les mesures de $42$, elle serait d’environ $1.512\,\mathrm{g}$, au-dessus du maximum.

::grafico{assi=0 xmin=5.3 xmax=93 ymin=-0.4 ymax=4.4 unicolore=1 f="9.8/sqrt(x)" legenda="h=\dfrac{9.8}{\sqrt{n}}" vettori="5.7,0,91,0;5.7,0,5.7,4.28" segmenti="5.7,1.4,49,1.4;49,0,49,1.4" punti="49,1.4" etichette="47,-0.24,49;88,-0.24,n;7,4.19,h;13,1.57,E = 1.4" titolo="La courbe solide montre la marge. Le seuil est atteint à 49 mesures et est atteint pour toutes les tailles d’échantillons entiers plus grandes."}
:::

::::teorema{#unilateri titolo="Bornes inférieure et supérieure"}
Dans certains cas, une seule partie est importante, par exemple pour garantir que la moyenne dépasse une valeur minimale. Dans le même modèle normal pour une moyenne avec $\sigma$, le **majorant** à face unique avec niveau de confiance $1-\alpha$ est $U=\bar X+z_{1-\alpha}\dfrac{\sigma}{\sqrt n}$, ce qui donne le jeu de confiance $(-\infty,U]$. Le **minorant** est $L=\bar X-z_{1-\alpha}\dfrac{\sigma}{\sqrt n}$, ce qui donne le jeu de confiance $[L,+\infty)$. Un ensemble de confiance est un ensemble de valeurs de paramètre construit comme un intervalle de confiance ; ici, c’est une demi-ligne. Le quantile a ordre $1-\alpha$ parce que la probabilité $\alpha$ entière d’exclusion se situe d’un côté. Pour un échantillon normal avec variance inconnue, utiliser $S$ à la place de $\sigma$ et le t quantile de l’ordre $1-\alpha$.

:::dimostrazione
Considérer la borne supérieure. Diviser par $\dfrac{\sigma}{\sqrt n}>0$, l’événement $\mu\leq\bar X+z_{1-\alpha}\dfrac{\sigma}{\sqrt n}$ est équivalent à $\dfrac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}\geq-z_{1-\alpha}$, c’est-à-dire à $Z\geq-z_{1-\alpha}$ pour le pivot normal standard. Par la symétrie de la normale standard, $P(Z\geq-z_{1-\alpha})=P(Z\leq z_{1-\alpha})=1-\alpha$. Pour la borne inférieure, l’événement $\mu\geq L$ est équivalent de la même manière à $Z\leq z_{1-\alpha}$, qui a la probabilité $1-\alpha$.
:::
::::

:::esempio{titolo="Comparer la moyenne à un seuil minimal"}
Un service exige que la moyenne d’une population normale dépasse le seuil $48$. Avec $\bar x=52$, erreur standard $2$, et $z_{0.95}\approx1.645$, la borne inférieure de $95\,\%$ est $52-1.645\cdot2\approx48.71$. Le jeu de confiance $[48.71,+\infty)$ contient donc seulement des valeurs supérieures à $48$, et au niveau $95\,\%$, on conclut que la moyenne **dépasse le seuil**. Au chapitre 11, sur les tests d’hypothèse, la même comparaison devient un test unilatéral de la moyenne basée sur le même pivot.

::grafico{f="exp(-x*x/2)/sqrt(2*PI)" area="exp(-x*x/2)/sqrt(2*PI);0;-4;1.645" segmenti="1.645,0,1.645,0.1031" etichette="1.72,0.14,1.645;-0.9,0.17,0.95" xmin=-4 xmax=4 ymin=-0.04 ymax=0.46 nomi="z,y" legenda="\varphi(z)" titolo="Pour la borne inférieure, l’événement $\mu\geq L$ est équivalent à $Z\leq1.645$. La zone ombragée est $0.95$ et la $5\,\%$ exclue est entièrement dans la queue droite du pivot."}
:::

:::osservazione
Calculer, à partir du même échantillon normal avec écart type connu, une borne inférieure et une borne supérieure, chacune avec le niveau de confiance $95\,\%$. Avec les données de l’exemple de seuil, cela donne $L\approx48.71$ et $U=52+1.645\cdot2\approx55.29$. Les deux énoncés $\mu\geq L$ et $\mu\leq U$ se tiennent ensemble lorsque le pivot se situe entre $-z_{0.95}$ et $z_{0.95}$. La zone centrale entre ces deux quantiles est $90\,\%$, car $5\,\%$ est exclu de chaque côté, donc $[48.71,55.29]$ est un intervalle $90\,\%$ bi-face. Pour un intervalle $95\,\%$ bi-face, utilisez $z_{0.975}\approx1.96$.
:::
