---
titolo: "Échantillonnage, loi des grands nombres et théorème central limite"
sommario: "Étudier les variations d’une statistique d’un échantillon à l’autre. Calculer des probabilités exactes, les approcher par la loi normale et établir des bornes supérieures."
---

Une entreprise mesure la longueur de $36$ pièces tirées au hasard dans une série de plusieurs milliers de pièces. Elle obtient une moyenne de $81.5\,\mathrm{mm}$. La longueur moyenne de l’ensemble des pièces produites est une autre valeur, que personne ne connaît. Avec $36$ autres pièces, on aurait obtenu une autre moyenne, par exemple $79.8\,\mathrm{mm}$. Ce chapitre étudie les variations de la moyenne d’un échantillon à l’autre. Par exemple, si la longueur des pièces a un écart type de $12\,\mathrm{mm}$, les moyennes des échantillons de $36$ pièces ont un écart type de $2\,\mathrm{mm}$. La probabilité qu’une de ces moyennes dépasse de plus de $4\,\mathrm{mm}$ la moyenne de toute la production est d’environ $0.0228$.

On utilise trois types d’outils. Le premier est la loi exacte de la moyenne, que l’on obtient lorsque les mesures individuelles suivent une loi normale. Le deuxième regroupe les inégalités de Markov et de Bienaymé-Tchebychev, qui permettent de majorer une probabilité à partir des seules valeurs de la moyenne et de la variance. Le troisième comprend deux théorèmes sur le comportement de la moyenne quand le nombre d’observations augmente, la loi des grands nombres et le théorème central limite. Le chapitre traite aussi des proportions, comme celle des pièces défectueuses dans un échantillon, et des échantillons tirés sans remise dans une population finie.

Ce chapitre ouvre la partie du cours consacrée à l’inférence statistique, qui consiste à passer de l’échantillon à l’ensemble de la population. Les notions de population, d’échantillon, de paramètre et de statistique ont été définies au chapitre 1, celles de moyenne et de variance d’une série de données au chapitre 2. Parmi les notions de probabilités, on utilisera les variables aléatoires et leurs lois (chapitres 5 et 6, en particulier la loi normale) ainsi que les règles de calcul de l’espérance et de la variance d’une somme (chapitre 7). Les résultats de ce chapitre serviront à évaluer la précision d’une estimation au chapitre 9, à construire des intervalles de confiance au chapitre 10 et à effectuer des tests d’hypothèses au chapitre 11.

## De l’échantillon à la statistique

:::definizione{#campione titolo="Échantillons aléatoires et statistiques"}
Tirez au hasard les étudiants $5$ les uns après les autres d’une grande université et mesurer leur hauteur. Avant le tirage, la hauteur du premier élève tiré est un nombre aléatoire. Ses valeurs possibles et leurs probabilités sont celles des hauteurs de tous les étudiants inscrits. Si $30\,\%$ des étudiants inscrits sont plus grands que $180\,\mathrm{cm}$, le premier élève tiré est plus grand que $180\,\mathrm{cm}$ avec la probabilité $0.3$, et les mêmes tient pour le second, le troisième, et ainsi de suite. Les probabilités concernant une seule observation coïncident donc avec les fréquences relatives de la population.

Avec les observations $n$, laissez $X_1,\ldots,X_n$ être des variables aléatoires avec la même distribution, où $X_i$ est la valeur de l’observation $i$. Les variables sont appelées indépendantes si, pour chaque choix de jeux $A_1,\ldots,A_n$,
$$
P(X_1\in A_1,\ldots,X_n\in A_n)=P(X_1\in A_1)\cdots P(X_n\in A_n).
$$
Pour $n=2$, il s’agit de la définition de l’indépendance d’une paire donnée au chapitre 7. Dans l’exemple, la probabilité que les cinq étudiants soient plus grands que $180\,\mathrm{cm}$ est de $0.3^5=0.00243$. Les variables indépendantes et ayant la même distribution sont appelées indépendantes et réparties de façon identique, abrégées i.i.d. ; la séquence $X_1,\ldots,X_n$ forme alors un **échantillon de variables indépendantes et de même loi** de taille $n$.

Un **statistique** est une fonction des données et constantes connues. La moyenne, le maximum et le nombre d’observations dépassant un seuil connu sont toutes des statistiques. La quantité $\bar X_n-\mu$, où $\bar X_n$ est la moyenne des observations et $\mu$ (lire mu) est la moyenne de population inconnue, n’est pas une statistique, parce que l’informatique nécessite $\mu$. Avant la collecte des données, les statistiques sont des variables aléatoires parce qu’elles prennent différentes valeurs dans le cadre d’un échantillonnage répété. Une fois les données recueillies, les nombres $x_1,\ldots,x_n$ forment une réalisation de l’échantillon et donnent la valeur observée de la statistique. Si les cinq hauteurs observées sont $172$, $181$, $168$, $185$ et $174\,\mathrm{cm}$, la moyenne observée est $\dfrac{880}{5}=176\,\mathrm{cm}$, le maximum est $185\,\mathrm{cm}$, et les observations $2$ sont supérieures à $180\,\mathrm{cm}$.

La distribution d’une statistique, appelée distribution par échantillonnage, donne la probabilité que la statistique tombe dans chaque ensemble de valeurs, en tenant compte de tous les échantillons possibles. Le reste du chapitre calcule cette répartition pour la moyenne et pour la proportion.
:::

:::esempio{titolo="Loi de la moyenne de deux épreuves"}
Deux mesures indépendantes prennent chacune les valeurs $0$ ou $1$ avec la même probabilité, comme les résultats de deux lancers d’une pièce où $1$ désigne face. Les quatre issues ordonnées sont équiprobables. La moyenne des deux mesures vaut $0$ pour $(0,0)$, $\dfrac12$ pour $(0,1)$ et $(1,0)$, et $1$ pour $(1,1)$. Sa loi attribue donc les probabilités $\dfrac14$, $\dfrac12$ et $\dfrac14$ à ces trois valeurs. Si l’échantillon observé est $(1,0)$, la moyenne observée est $\bar x=\dfrac12$.

::grafico{xmin=-0.27 xmax=1.35 ymin=-0.05 ymax=0.66 nomi="m,p" linee="0,0 0,0.25;0.5,0 0.5,0.5;1,0 1,0.25" punti="0,0.25;0.5,0.5;1,0.25" etichette="0.08,0.31,¼;0.5,0.56,½;1,0.31,¼;0.5,-0.035,½" titolo="La masse de probabilité à la moitié est deux fois plus grande que celle de deux résultats ordonnés qui donnent cette moyenne."}
:::

:::attenzione
Les observations peuvent avoir la même distribution et être toujours dépendantes. Soit $Y$ un indicateur qui égale $1$ avec la probabilité $\dfrac12$ et définisse $X_1=X_2=Y$. Chaque observation a la même distribution que dans l’exemple, mais la paire ne prend que les valeurs $(0,0)$ et $(1,1)$. La moyenne est alors égale à $Y$ et la variance est $\dfrac14$, alors que la moyenne de deux essais indépendants est $\dfrac18$. Les formules de ce chapitre pour la moyenne exigent donc l’indépendance.

La dépendance de ce genre se produit lorsque la même unité est mesurée plusieurs fois, ou dans l’échantillonnage en grappes, où des groupes d’unités, appelés grappes, sont tirés au hasard et chaque unité de chaque groupe sélectionné est mesurée. Les trois mesures d’épaisseur d’une seule tuile au chapitre 1 en sont un exemple : si la tuile est plus épaisse que la moyenne, les trois mesures ont tendance à être toutes élevées.
:::

## Moyenne empirique et erreur type

::::teorema{#media-campionaria titolo="Loi de la moyenne empirique"}
Dans l’exemple de deux essais, chaque mesure a une moyenne $\dfrac12$ et une variance $\dfrac14$. La moyenne des deux mesures est toujours de $\dfrac12$, alors que sa variance est de $\dfrac14\cdot\left(-\dfrac12\right)^2+\dfrac12\cdot0^2+\dfrac14\cdot\left(\dfrac12\right)^2=\dfrac18$, c’est-à-dire la moitié de la variance d’une mesure. Le théorème suivant indique qu’avec les observations indépendantes de $n$ la variance de la moyenne est la variance d’une mesure divisée par $n$.

Soit $X_1,\ldots,X_n$ un échantillon i.i.d. issu d’une loi de moyenne $\mu$ et de variance finie $\sigma^2$ (lire « sigma au carré »), où $\sigma$ est l’écart type des observations individuelles. La **moyenne d’échantillon** est $\bar X_n=\dfrac{1}{n}\sum_{i=1}^nX_i$. L’**erreur type** d’une statistique $T$ avec variance finie est l’écart type de sa distribution d’échantillonnage, indiqué par $SE(T)$. Écrire $E$ pour l’espérance et $\operatorname{Var}$ pour la variance d’une variable aléatoire (chapitre 5), pour la moyenne
$$
E[\bar X_n]=\mu,\qquad
\operatorname{Var}(\bar X_n)=\frac{\sigma^2}{n},\qquad
SE(\bar X_n)=\frac{\sigma}{\sqrt n}.
$$
La valeur $\sigma$ indique la distance entre les observations individuelles et $\mu$. La quantité $SE(\bar X_n)$ indique la distance entre les moyens d’échantillons de même taille et $\mu$, dans les mêmes unités que les données. Dans l’exemple de l’introduction, les longueurs des pièces individuelles ont $\sigma=12\,\mathrm{mm}$, tandis que les moyens des pièces $36$ ont une erreur standard $2\,\mathrm{mm}$. L’erreur type est la mesure de la précision d’une moyenne utilisée dans les chapitres 9, 10 et 11.

:::dimostrazione
Pour le centre de la distribution, utilisez la linéarité de l’espérance (chapitre 7). Chaque $X_i$ a pour espérance $\mu$, donc $E[\bar X_n]=\dfrac{n\mu}{n}=\mu$. Pour calculer la dispersion, utiliser l’indépendance. Les covariances entre les observations distinctes sont nulles, de sorte que la variance de la somme est la somme des variances (chapitre 7), c’est-à-dire $n\sigma^2$. Multiplier une variable par $\dfrac1n$ multiplie sa variance par $\dfrac1{n^2}$, de sorte que la variance de la moyenne est $\dfrac{n\sigma^2}{n^2}=\dfrac{\sigma^2}{n}$. Sa racine carrée est l’erreur standard.
:::
::::

:::esempio{titolo="Précision lors d’un nouvel échantillonnage"}
Les mesures individuelles ont un écart type $12\,\mathrm{mm}$. Pour un échantillon de mesures indépendantes de $36$, la moyenne a l’erreur standard $\dfrac{12}{\sqrt{36}}\,\mathrm{mm}=\dfrac{12}{6}\,\mathrm{mm}=2\,\mathrm{mm}$. Pour atteindre $1\,\mathrm{mm}$, il faut au moins mesurer $144$, car $\dfrac{12}{\sqrt n}\le1$ est équivalent à $\sqrt n\ge12$, c’est-à-dire à $n\ge144$. Comme $144=4\cdot36$, réduire de moitié l’erreur standard nécessite quatre fois plus d’observations si la population s’est répartie de façon identique.

::grafico{curve="t,12/sqrt(t),4,156" xmin=0 xmax=160 ymin=-0.3 ymax=6.6 nomi="n,SE" legenda="SE=\dfrac{12}{\sqrt n}" punti="36,2;144,1" segmenti="36,0,36,2;144,0,144,1" etichette="44,2.5,n = 36;144,1.5,n = 144" titolo="L’erreur standard $\dfrac{12}{\sqrt n}$ en millimètres est $2$ à $n=36$ et $1$ à $n=144$."}
:::

:::osservazione{titolo="Estimer l’erreur type"}
La formule $\dfrac{\sigma}{\sqrt n}$ contient l’écart type de population $\sigma$, qui est généralement inconnu. À sa place, pour $n\ge2$, l’écart type de l’échantillon $S$ est utilisé, c’est-à-dire la racine carrée de la variance corrigée de l’échantillon du chapitre 2 :
$$
S^2=\frac{1}{n-1}\sum_{i=1}^n(X_i-\bar X_n)^2.
$$
L’estimateur de l’erreur standard est $\dfrac{S}{\sqrt n}$. Si un échantillon de mesures $25$ donne $s=10\,\mathrm{mm}$, l’estimation est $\dfrac{10}{5}\,\mathrm{mm}=2\,\mathrm{mm}$. Un nouvel échantillon de même taille donne une valeur différente de $s$, par exemple $s=12\,\mathrm{mm}$, et donc l’estimation $2.4\,\mathrm{mm}$. L’estimation change avec les données, alors que l’erreur standard théorique est déterminée par $n$ et la population.
:::

:::osservazione{titolo="Précision en présence d’une composante d’erreur commune"}
Un instrument introduit la même erreur d’étalonnage aléatoire $B$ dans chaque mesure en session : si dans une session l’instrument lit $0.5\,\mathrm{mm}$ trop haut, toutes les mesures de cette session sortent $0.5\,\mathrm{mm}$ trop longtemps. Supposons que l’observation $i$ ait la forme $X_i=\mu+B+E_i$, où les erreurs $E_i$ sont indépendantes l’une de l’autre et de $B$. Si $\operatorname{Var}(B)=\tau^2$ ($\tau$ est lu tau) et que chaque $E_i$ a une variance $\sigma_E^2$, alors
$$
\operatorname{Var}(\bar X_n)=\tau^2+\frac{\sigma_E^2}{n}.
$$
En effet, la moyenne est $\mu+B+\bar E_n$, où $\bar E_n$ est la moyenne des erreurs $E_i$. Puisque $B$ et $\bar E_n$ sont indépendants, leurs variances s’ajoutent. La variance de $\bar E_n$ est égale à celle d’une erreur individuelle divisée par $n$, par le théorème précédent. Le même composant $B$, d’autre part, apparaît avec le coefficient un dans chaque moyenne, donc il conserve sa variance $\tau^2$.

Il s’ensuit que la variance de la moyenne reste au-dessus de $\tau^2$ si grande que $n$ devient : ajouter des mesures à une session réduit seulement la partie $\dfrac{\sigma_E^2}{n}$. Lorsque les séances sont répétées indépendamment, la composante calibration change d’une session à l’autre et contribue à la variation entre leurs moyens. Par exemple, avec $\tau=1$, $\sigma_E=4$ et $n=16$, la variance de la moyenne est $1+\dfrac{16}{16}=2$, et avec $n=1600$, c’est $1+\dfrac{16}{1600}=1.01$. Traiter toutes les mesures comme indépendantes donnerait $\dfrac{17}{16}$ pour $n=16$, car chaque mesure a une variance $1+16=17$. La valeur correcte $2$ est plus grande car deux mesures de la même session ont une covariance positive, égale à $\tau^2$.

::grafico{curve="t,1+16/t,1,48;t,17/t,1,48" xmin=-0.45 xmax=49 ymin=-0.22 ymax=6.8 nomi="n,V" legenda="1+\dfrac{16}{n};\dfrac{17}{n}" segmenti="16,0,16,2" punti="16,2;16,1.0625" asintoti="y=1" titolo="Avec une erreur commune, la variance de la moyenne tend à 1. Pour les mesures 16, il est égal à 2, alors que des mesures indépendantes avec la variance individuelle 17 donnent une variance de dix-sept seizièmes."}
:::

## Distributions d’échantillonnage exactes pour une population normale

::::teorema{#normale-campione titolo="Moyenne et variance d’un échantillon gaussien"}
Mesurer les parties $36$ dont la longueur est normalement répartie avec la moyenne $80\,\mathrm{mm}$ et l’écart type $12\,\mathrm{mm}$. Par le théorème précédent, la moyenne des pièces $36$ a centre $80\,\mathrm{mm}$ et erreur standard $2\,\mathrm{mm}$. Le théorème suivant ajoute que la moyenne est également normalement distribuée, de sorte que la probabilité qu’elle ne dépasse pas $83\,\mathrm{mm}$ est obtenue de la fonction de répartition de la loi normale centrée réduite, indiquée par $\Phi$ (lisez phi) et calculée avec le tableau du chapitre 6. Cette probabilité est égale à $\Phi\!\left(\dfrac{83-80}{2}\right)=\Phi(1.5)\approx0.9332$.

Rappelons au chapitre 6 que $X\sim N(\mu,\sigma^2)$ indique une variable avec une loi normale avec la moyenne $\mu$ et la variance $\sigma^2$, et que $N(0,1)$ est la loi normale centrée réduite. Si $X_1,\ldots,X_n$ est indépendant et que chacun a une distribution $N(\mu,\sigma^2)$ avec $\sigma>0$, alors
$$
\bar X_n\sim N\!\left(\mu,\frac{\sigma^2}{n}\right).
$$
En conséquence,
$$
P(\bar X_n\le a)=\Phi\!\left(\frac{a-\mu}{\dfrac{\sigma}{\sqrt n}}\right).
$$
Le dénominateur est l’erreur type de la moyenne. La formule donne la probabilité exacte pour chaque taille d’échantillon, même pour $n=4$. Le théorème central limite, plus loin dans le chapitre, donne plutôt une valeur approximative qui s’applique aux populations non normales lorsque $n$ est grande.

:::dimostrazione
Nous utilisons le fait suivant, qui est accepté sans preuve : si $Y_1,\ldots,Y_n$ sont des variables normales indépendantes et $a_1,\ldots,a_n$ sont des nombres réels, pas tous zéro, la combinaison linéaire $a_1Y_1+\cdots+a_nY_n$ est normalement distribuée. Pour deux termes, on peut vérifier cette valeur en évaluant l’intégrale de la formule de convolution du chapitre 7. Par exemple, si $Y_1\sim N(1,4)$ et $Y_2\sim N(2,9)$ sont indépendants, la somme $Y_1+Y_2$ a la distribution $N(3,13)$.

La moyenne de l’échantillon est une combinaison linéaire dans laquelle chaque coefficient est égal à $\dfrac1n$, de sorte qu’il est normalement distribué. Une loi normale est déterminée par sa moyenne et sa variance, qui par le théorème précédent sont les mêmes que $\mu$ et $\dfrac{\sigma^2}{n}$. La soustraction de $\mu$ et la division par $\dfrac{\sigma}{\sqrt n}$ donnent une variable normale standard, par la normalisation de la loi normale au chapitre 6. La formule pour $P(\bar X_n\le a)$ est la suivante.
:::
::::

:::osservazione{titolo="Quantiles de la queue gauche"}
Écrire $z_q$ pour le quantile normal standard de l’ordre $q\in(0,1)$, défini par $\Phi(z_q)=q$. Par exemple, $z_{0.95}\approx1.645$, parce que la loi normale centrée réduite laisse une zone de $0.95$ à gauche de $1.645$. Le quantile de l’ordre $q$ de la moyenne de l’échantillon normalement distribué est la valeur $x$ pour laquelle $P(\bar X_n\le x)=q$. Par le théorème précédent, cela signifie $\Phi\!\left(\dfrac{x-\mu}{\dfrac{\sigma}{\sqrt n}}\right)=q$, c’est-à-dire $\dfrac{x-\mu}{\dfrac{\sigma}{\sqrt n}}=z_q$, et donc
$$
x=\mu+z_q\frac{\sigma}{\sqrt n}.
$$
Par exemple, si $\mu=80$, $\sigma=12$ et $n=36$, le quantile de l’ordre $0.95$ est d’environ $83.29$ parce que $80+1.645\cdot2=83.29$. Si l’on répète l’échantillonnage, $5\,\%$ des moyennes d’échantillon dépassent ce seuil.
:::

:::teorema{#student-campione titolo="Statistique de Student et variance empirique"}
Lorsque $\sigma$ est inconnu, $\sigma$ est remplacé par l’écart type de l’échantillon $S$ dans la moyenne normalisée $\dfrac{\bar X_n-\mu}{\dfrac{\sigma}{\sqrt n}}$. Par exemple, avec neuf mesures, $\mu=16$, $\bar x=18$ et $s=6$, la valeur observée est $\dfrac{18-16}{\dfrac63}=1$. Le quotient résultant n’est plus normal, car le dénominateur change d’un échantillon à l’autre. Sa distribution est l’une des distributions du chapitre 6, rappelé ici.

- Si $Z_1,\ldots,Z_\nu$ est une variable normale indépendante, la somme $Z_1^2+\cdots+Z_\nu^2$ a une loi du khi-deux avec $\nu$ degrés de liberté, indiquée par $\chi^2_\nu$ ($\nu$ est lu nu, $\chi$ est lu chi).
- Si $Z\sim N(0,1)$ et $U\sim\chi^2_\nu$ sont indépendants, le quotient $\dfrac{Z}{\sqrt{\dfrac{U}{\nu}}}$ a une distribution Student t avec $\nu$ degrés de liberté, indiqué par $t_\nu$.

Selon les hypothèses de l’échantillon normal, pour $n\ge2$, la moyenne $\bar X_n$ et la variance de l’échantillon $S^2$ sont indépendantes, et
$$
\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1},
\qquad
\frac{\bar X_n-\mu}{\dfrac{S}{\sqrt n}}\sim t_{n-1}.
$$
Le nombre de degrés de liberté est $n-1$ parce que les écarts $n$ $X_i-\bar X_n$ sont nuls, puisque $\sum_{i=1}^n(X_i-\bar X_n)=\sum_{i=1}^nX_i-n\bar X_n=0$. Ainsi, une fois que les écarts $n-1$ sont connus, le dernier est déterminé. La preuve de la première distribution et de l’indépendance de $\bar X_n$ et $S^2$ utilise un changement de coordonnées dans l’espace des observations $n$, qui décompose le vecteur des observations standardisées le long de la direction $(1,\ldots,1)$ et des directions perpendiculaires ; il nécessite une algèbre linéaire et est omis ici.

La deuxième distribution découle de la première et de la définition de $t_\nu$. Set $Z=\dfrac{\bar X_n-\mu}{\dfrac{\sigma}{\sqrt n}}$, qui a la distribution $N(0,1)$ par le théorème précédent, et $U=\dfrac{(n-1)S^2}{\sigma^2}$, qui a la distribution $\chi^2_{n-1}$ et est indépendant de $Z$. Comme $\sqrt{\dfrac{U}{n-1}}=\dfrac{S}{\sigma}$, nous obtenons
$$
\frac{Z}{\sqrt{\dfrac{U}{n-1}}}
=\frac{\bar X_n-\mu}{\dfrac{\sigma}{\sqrt n}}\cdot\frac{\sigma}{S}
=\frac{\bar X_n-\mu}{\dfrac{S}{\sqrt n}},
$$
qui suit donc la loi $t_{n-1}$. Ces deux distributions servent à établir des intervalles pour la variance et pour la moyenne d’une population normale avec $\sigma$ inconnu (chapitre 10) et dans les tests sur la moyenne (chapitre 11).
:::

:::esempio{titolo="Degrés de liberté dans un échantillon de neuf mesures"}
Pour neuf observations normales indépendantes, la statistique $\dfrac{\bar X_9-\mu}{\dfrac{S}{3}}$ a la distribution $t_8$. Le nombre $8$ est aussi le nombre de degrés de liberté de $\dfrac{8S^2}{\sigma^2}$. Les écarts par rapport à l’échantillon représentent la somme moyenne à zéro, de sorte que les huit autres déterminent l’un d’eux : si huit écarts correspondent à $-3$, la neuvième correspond à $3$.

À zéro, la densité de $t_8$ est d’environ $0.387$, par rapport à $0.399$ pour la normale standard, et à $3$ elle est d’environ $0.013$, par rapport à $0.0044$. La distribution $t_8$ attribue donc plus de probabilité aux queues, car le dénominateur de la statistique utilise l’estimation $S$ à la place de $\sigma$, et dans les échantillons où $S$ s’avère petit, le quotient devient grand.

::grafico{f="0.386699*(1+x^2/8)^(-4.5);exp(-x^2/2)/sqrt(2*PI)" xmin=-4.2 xmax=4.2 ymin=-0.03 ymax=0.46 nomi="t,f" legenda="t_8;N(0,1)" titolo="Densités de $t_8$ et la normale standard. La densité $t_8$ est plus élevée dans les queues."}
:::

## Encadrer une probabilité à partir de la moyenne et de la variance

::::teorema{#markov titolo="L’inégalité de Markov"}
Un temps d’attente positif ou nul a pour moyenne $6\,\mathrm{min}$. Si plus de $25\,\%$ des attentes duraient au moins $24\,\mathrm{min}$, ces attentes seules contribueraient plus de $0.25\cdot24=6\,\mathrm{min}$ à la moyenne, et la moyenne dépasserait $6\,\mathrm{min}$, car les autres attentes ne sont pas négatives. Par conséquent, la probabilité d’une attente d’au moins $24\,\mathrm{min}$ est au plus $0.25$. Le même raisonnement s’applique à chaque variable non négative.

Soit $Y$ une variable aléatoire non négative avec une espérance finie. Pour chaque seuil $a>0$,
$$
P(Y\ge a)\le\frac{E[Y]}{a}.
$$
L’inégalité donne une borne supérieure pour la probabilité qu’une mesure atteigne ou dépasse un seuil en utilisant seulement son attente, sans connaître sa distribution.

:::dimostrazione
Soit $\mathbf 1_{\{Y\ge a\}}$ indique l’indicateur de l’événement $Y\ge a$, c’est-à-dire la variable qui est égale à $1$ si l’événement se produit et $0$ autrement. Sur l’événement, l’indicateur est égal à $1$ et $Y$ est au moins $a$. Hors de l’événement, l’indicateur est égal à $0$ et $Y$ non négatif. Dans les deux cas, $Y\ge a\mathbf 1_{\{Y\ge a\}}$. L’espérance préserve les inégalités, et l’espérance d’un indicateur est la probabilité de son événement, donc $E[Y]\ge aP(Y\ge a)$. Puisque $a$ est positif, nous pouvons diviser par $a$.
:::
::::

:::esempio{titolo="Temps d’attente moyen et longs délais"}
Un temps d’attente positif ou nul a pour moyenne $6\,\mathrm{min}$. La probabilité qu’il soit au moins $24\,\mathrm{min}$ est au plus $\dfrac{6}{24}=0.25$. Si les seuls temps d’attente possibles sont $0$ et $24\,\mathrm{min}$, et que la seconde a la probabilité $0.25$, la moyenne est $0.25\cdot24=6\,\mathrm{min}$ et la limite est atteinte. Avec une distribution différente ayant la même moyenne, la probabilité est plus faible : si l’attente est toujours exactement $6\,\mathrm{min}$, la probabilité d’atteindre $24\,\mathrm{min}$ est zéro.
:::

::::teorema{#chebyshev titolo="Inégalité de Bienaymé-Tchebychev"}
Une mesure a une moyenne $50$ et un écart type $3$, et sa distribution est inconnue. L’inégalité suivante indique qu’un écart par rapport à la moyenne d’au moins $6$, dans les deux sens, a une probabilité au plus $\dfrac{3^2}{6^2}=0.25$.

Soit $X$ une variable aléatoire avec la moyenne $\mu$ et la variance finie $\sigma^2$. Pour chaque $\varepsilon>0$ ($\varepsilon$ est lu en epsilon),
$$
P(|X-\mu|\ge\varepsilon)\le\frac{\sigma^2}{\varepsilon^2}.
$$
L’événement $|X-\mu|\ge\varepsilon$ comprend les deux queues au sujet du centre $\mu$, c’est-à-dire $X\le\mu-\varepsilon$ et $X\ge\mu+\varepsilon$. Si le seuil est $k\sigma$ avec $k>0$ et $\sigma>0$, la borne supérieure est $\dfrac{\sigma^2}{k^2\sigma^2}=\dfrac{1}{k^2}$ : pour $k=2$, comme dans l’exemple, il est égal à $0.25$.

:::dimostrazione
L’écart carré $Y=(X-\mu)^2$ est non négatif et a une espérance $\sigma^2$, selon la définition de la variance. L’événement $|X-\mu|\ge\varepsilon$ est équivalent à $Y\ge\varepsilon^2$, car le passage au carré conserve l’ordre de deux nombres non négatifs. L’application de l’inégalité de Markov à $Y$ avec le seuil $\varepsilon^2$ donne $P(Y\ge\varepsilon^2)\le\dfrac{\sigma^2}{\varepsilon^2}$.
:::
::::

:::esempio{titolo="Une borne de probabilité pour la moyenne empirique"}
Considérer les mesures de $16$ i.i.d. avec l’écart type $8\,\mathrm{g}$. La variance de leur moyenne est $\dfrac{64}{16}=4\,\mathrm{g}^2$. Ainsi, $P(|\bar X_{16}-\mu|\ge5)\le\dfrac4{25}=0.16$, le seuil étant mesuré en grammes. Prendre l’événement complémentaire donne $P(|\bar X_{16}-\mu|<5)\ge1-0.16=0.84$. Si le seuil est si petit que le rapport dépasse $1$, la seule borne supérieure que ce calcul donne est la limite générale $1$ : avec le seuil $1\,\mathrm{g}$, le rapport est $\dfrac41=4$, et une probabilité est au plus $1$ en tout cas.
:::

:::esempio{titolo="Quand atteint-on la borne de Bienaymé-Tchebychev ?"}
Une variable centrée $X$ prend des valeurs $-5$, $0$ et $5$ avec les probabilités respectives $0.08$, $0.84$ et $0.08$. Par symétrie, $E[X]=0$, et la variance est $E[X^2]=25\cdot0.16=4$. Au seuil $5$, l’événement $|X|\ge5$ a une probabilité $0.16$, ce qui équivaut à la limite $\dfrac4{25}$.

En considérant juste la queue $X\ge5$ donne la probabilité $0.08$. La limite de Chebyshev s’applique également à une seule queue, car $\{X\ge5\}\subseteq\{|X|\ge5\}$ et donc $P(X\ge5)\le P(|X|\ge5)\le0.16$. La moyenne et la variance ne déterminent pas à elles seules la probabilité d’une seule queue. La variable qui prend les valeurs $-\dfrac53$, $0$ et $5$ avec probabilités $0.36$, $0.52$ et $0.12$ a toujours la moyenne $0$ et la variance $4$, mais $P(X\ge5)=0.12$.

::grafico{xmin=-7 xmax=7 ymin=-0.06 ymax=1 nomi="x,p" linee="-5,0 -5,0.08;0,0 0,0.84;5,0 5,0.08" punti="-5,0.08;0,0.84;5,0.08" etichette="-5,0.15,0.08;0.9,0.84,0.84;5,0.15,0.08" titolo="Les deux queues $|X|\ge5$ ont la probabilité totale $0.16$, égale à la limite de Chebyshev $\dfrac{4}{25}$."}
:::

## Loi faible des grands nombres

::::teorema{#legge-grandi-numeri titolo="Convergence en probabilité de la moyenne empirique"}
Les mesures individuelles ont une variance $4$. La moyenne des mesures de $100$ a la variance $\dfrac{4}{100}=0.04$, et l’inégalité de Chebyshev avec la tolérance $0.5$ donne $P(|\bar X_{100}-\mu|\ge0.5)\le\dfrac{0.04}{0.25}=0.16$. Avec les mesures de $1000$, la liaison tombe à $\dfrac{0.004}{0.25}=0.016$. À mesure que le nombre de mesures augmente, la limite tend vers zéro pour chaque tolérance fixe.

Soit $X_1,X_2,\ldots$ une séquence de variables i.i.d. avec la moyenne $\mu$ et la variance finie $\sigma^2$. Ensuite, $\bar X_n$ converge en probabilité à $\mu$. C’est-à-dire pour chaque tolérance fixe $\varepsilon>0$,
$$
\lim_{n\to\infty}P(|\bar X_n-\mu|>\varepsilon)=0.
$$
À mesure que la taille de l’échantillon augmente, la probabilité que la moyenne de l’échantillon tombe en dehors de l’intervalle entre $\mu-\varepsilon$ et $\mu+\varepsilon$ devient aussi petite que désiré. Ce résultat s’appelle le **faible loi de grand nombre** ; le mot « faible » le distingue d’une déclaration plus forte sur la même moyenne, qui n’est pas couverte dans ce cours.

:::dimostrazione
Appliquer l’inégalité de Chebyshev à chaque moyenne d’échantillon. Sa distribution a centre $\mu$ et variance $\dfrac{\sigma^2}{n}$. Puisque l’événement $|\bar X_n-\mu|>\varepsilon$ est contenu dans l’événement $|\bar X_n-\mu|\ge\varepsilon$,
$$
0\le P(|\bar X_n-\mu|>\varepsilon)
\le\frac{\sigma^2}{n\varepsilon^2}.
$$
Avec $\varepsilon$ fixé, le dénominateur augmente avec $n$ et la borne supérieure tend vers zéro. Le théorème de compression pour les limites donne le résultat.
:::
::::

:::esempio{titolo="Fréquences relatives d’un résultat"}
Soit $X_i$ égaler $1$ si l’essai $i$ produit un résultat spécifié et $0$ autrement. Pour les essais indépendants avec probabilité de succès $p$, les indicateurs sont i.d. avec attente $p$ et variance $p(1-p)$, comme chaque variable Bernoulli (chapitre 5). Leur moyenne est la fréquence relative des succès et converge en probabilité à $p$. Si $p=0.4$ et $n=400$, la probabilité d’un écart d’au moins $0.1$ est au plus $\dfrac{0.4\cdot0.6}{400\cdot0.1^2}=\dfrac{0.24}{4}=0.06$. La liaison utilise uniquement les paramètres du modèle Bernoulli. Le résultat justifie la lecture de la probabilité d’un résultat comme sa fréquence relative sur un grand nombre d’essais répétés.

::grafico{curve="t,24/t,24,990" xmin=0 xmax=1000 ymin=-0.06 ymax=1.12 nomi="n,L" legenda="L=\dfrac{24}{n}" punti="400,0.06" segmenti="400,0,400,0.06" etichette="400,0.17,n = 400" titolo="La liaison de Chebyshev $\dfrac{0.4\cdot0.6}{n\cdot0.1^2}=\dfrac{24}{n}$ pour une déviation d’au moins $0.1$. À $n=400$, il est égal à $0.06$."}
:::

:::attenzione
Dans la loi faible, la tolérance est fixée avant que $n$ tende à l’infini. Si la tolérance diminue avec $n$, la probabilité n’a pas tendance à zéro. Par exemple, si les observations ont une distribution $N(0,1)$, alors $\bar X_n$ a une distribution $N\!\left(0,\dfrac1n\right)$ et un écart type $\dfrac{1}{\sqrt n}$. La prise de $\varepsilon_n=\dfrac{1}{\sqrt n}$ elle-même comme la tolérance donne $P(|\bar X_n|>\varepsilon_n)=P(|Z|>1)$ avec $Z=\sqrt n\,\bar X_n\sim N(0,1)$. La probabilité est égale à $2\bigl(1-\Phi(1)\bigr)\approx0.3173$ pour chaque $n$.
:::

## Théorème central limite

:::teorema{#tcl titolo="Convergence en loi de la moyenne empirique centrée réduite vers la loi normale"}
Le résultat du lancer d’un dé équilibré suit une loi uniforme sur les valeurs de $1$ à $6$, bien loin de la forme en cloche de la loi normale. La moyenne de deux dés vaut déjà $3.5$ avec la probabilité $\dfrac{6}{36}$ et $1$ avec la probabilité $\dfrac1{36}$. Les valeurs centrales sont donc les plus probables. À mesure que le nombre de dés augmente, la loi de la moyenne, centrée et divisée par son erreur type, se rapproche de la loi normale centrée réduite. Le théorème suivant indique qu’il en va de même pour toute loi de variance finie et strictement positive.

Soit $X_1,X_2,\ldots$ i.i.d. avec la moyenne $\mu$ et la variance $0<\sigma^2<\infty$. Définir la moyenne centrée réduite $Z_n=\dfrac{\bar X_n-\mu}{\dfrac{\sigma}{\sqrt n}}$. Puis pour chaque $z\in\mathbb R$,
$$
\lim_{n\to\infty}P(Z_n\le z)=\Phi(z).
$$
Cette convergence concerne les fonctions de distribution cumulative des variables $Z_n$. Lorsque les fonctions de distribution cumulative d’une séquence de variables convergent ainsi à celle d’une variable $Z$, la séquence est dite de **converger en loi** à $Z$ ; le théorème indique donc que $Z_n$ converge en distribution vers une variable normale standard.

Pour les grandes $n$, alors, $P(Z_n\le z)\approx\Phi(z)$, quelle que soit la distribution des observations individuelles, à condition qu’elles aient une variance finie et positive. Revenant à la moyenne, $\bar X_n$ a environ la distribution $N\!\left(\mu,\dfrac{\sigma^2}{n}\right)$. Les deux théorèmes de limite disent des choses différentes. La loi faible dit que $\bar X_n$ se concentre autour de $\mu$. Le théorème central limite indique comment les écarts $\bar X_n-\mu$, mesurés en erreurs standard, sont répartis : par exemple, la moyenne diffère de $\mu$ par plus de deux erreurs standard avec une probabilité proche de $2\bigl(1-\Phi(2)\bigr)\approx0.0455$, pour chaque grande $n$. Les intervalles de confiance et les tests pour les populations non normales des chapitres 10 et 11 sont fondés sur cette hypothèse.
:::

:::osservazione{titolo="Calculs par approximation normale"}
Lorsque $n$ est grand, la distribution de $\bar X_n$ est approximative de $N\!\left(\mu,\dfrac{\sigma^2}{n}\right)$. Le théorème ne dit pas de qui $n$ l’approximation est bonne : l’avertissement après l’exemple suivant montre un cas où $n=30$ n’est pas suffisant, et pour les comptes binomiaux la section sur les proportions donne une règle du pouce.

Pour la somme $T_n=\sum_{i=1}^nX_i=n\bar X_n$ le centre devient $n\mu$ et l’écart type devient $\sigma\sqrt n$. Les probabilités de la moyenne et de la somme sont les mêmes lorsque leurs seuils sont convertis en utilisant le même facteur $n$. Avec $n=64$, $\mu=5$ et $\sigma=2$, par exemple, l’événement $T_{64}>352$ coïncide avec $\bar X_{64}>\dfrac{352}{64}=5.5$, et les deux seuils normalisés sont égaux : $\dfrac{352-320}{16}=2$ et $\dfrac{5.5-5}{0.25}=2$. Pour un intervalle, normaliser les deux paramètres et soustraire la fonction de répartition au paramètre inférieur de sa valeur au paramètre supérieur.
:::

:::esempio{titolo="Un seuil de consommation totale"}
La consommation quotidienne d’énergie de chacun des appareils indépendants $64$ a la même distribution, avec la moyenne $5\,\mathrm{kWh}$ et l’écart type $2\,\mathrm{kWh}$. La consommation totale $T_{64}$ a une moyenne $64\cdot5=320\,\mathrm{kWh}$ et un écart type $2\sqrt{64}=16\,\mathrm{kWh}$. Le seuil de $352\,\mathrm{kWh}$ est deux erreurs standard au-dessus de la moyenne, car $\dfrac{352-320}{16}=2$. Le théorème central limite donne $P(T_{64}>352)\approx1-\Phi(2)\approx0.0228$.

::grafico{f="exp(-x^2/2)/sqrt(2*PI)" area="exp(-x^2/2)/sqrt(2*PI);0;2;3.9" segmenti="2,0,2,0.05399" xmin=-3.9 xmax=4 ymin=-0.035 ymax=0.46 nomi="z,f" legenda="N(0,1)" etichette="2.1,0.11,352 kWh;0.1,0.42,320 kWh" titolo="Le seuil $352\,\mathrm{kWh}$ correspond à $z=2$. La zone ombragée est d’environ $P(T_{64}>352)\approx0.0228$."}
:::

:::attenzione
Le théorème est asymptotique, c’est-à-dire qu’il décrit ce qui se passe quand $n$ tend vers l’infini, et il ne dit pas à partir de quelle taille de l’échantillon l’approximation est bonne. Par exemple, dans les essais $30$ Bernoulli avec $p=0.01$, le nombre de succès est nul avec la probabilité $0.99^{30}\approx0.7397$. La distribution place une masse substantielle en un seul point. La loi normale avec la même moyenne $0.3$ et l’écart type $\sqrt{0.297}\approx0.545$ attribue aux valeurs inférieures à $0.5$, c’est-à-dire plus près de $0$ que de $1$, la probabilité $\Phi\!\left(\dfrac{0.5-0.3}{0.545}\right)\approx0.643$, loin de la valeur exacte $0.7397$. Pour les probabilités de queue à une taille d’échantillon fixe, lorsque la loi binomiale est disponible, la valeur exacte est calculée.
:::

:::esempio{titolo="Comparaison avec une loi exacte asymétrique"}
Considérer les temps indépendants de $36$, répartis de façon exponentielle, avec une moyenne et un écart type égales à une minute, c’est-à-dire avec une vitesse $1$ par minute (chapitre 6). Le $T_{36}$ total a la moyenne $36\,\mathrm{min}$ et l’écart type $\sqrt{36}=6\,\mathrm{min}$. Le seuil $45$ est de $9$ minutes de la moyenne, c’est-à-dire des écarts types $\dfrac96=1.5$, de sorte que le théorème central limite donne $P(T_{36}>45)\approx1-\Phi(1.5)\approx0.0668$.

Dans ce cas, la répartition exacte du total est également connue. La somme des variables exponentielles indépendantes $n$ avec la vitesse $\lambda$ ($\lambda$ est lu lambda) a une distribution gamma avec la forme $n$ et la vitesse $\lambda$, la famille définie au chapitre 6. Pour $n=2$, cela peut être vérifié avec la formule de convolution du chapitre 7 : si $Y_1$ et $Y_2$ sont des variables exponentielles indépendantes avec le taux $\lambda$, la densité de la somme $Y_1+Y_2$ à un point $s>0$ est
$$
f_{Y_1+Y_2}(s)=\int_0^s\lambda e^{-\lambda x}\,\lambda e^{-\lambda(s-x)}\,dx=\lambda^2se^{-\lambda s},
$$
qui est la densité gamma avec la forme $2$ ; on ajoute ensuite un terme à la fois. La somme présente donc une distribution gamma exacte avec la forme $36$ et la vitesse $1$ par minute. La probabilité de la queue gamma est d’environ $0.0742$. Les probabilités approximatives et exactes diffèrent d’environ $0.0074$, car une somme finie de variables exponentielles reste biaisée, avec une queue droite plus longue que la gauche. Lorsque le modèle gamma est connu, la valeur exacte mesure l’erreur d’approximation : ici, la loi normale sous-estime la queue d’environ $10\,\%$.

::grafico{f="exp(35*log(x+1e-12)-x-92.1361756);exp(-((x-36)/6)^2/2)/(6*sqrt(2*PI))" area="exp(35*log(x)-x-92.1361756);0;45;60" segmenti="45,0,45,0.02018" xmin=0 xmax=60 ymin=-0.005 ymax=0.078 nomi="t,f" legenda="\text{loi gamma de paramètre de forme }36;N(36,36)" titolo="Densité exacte du total et son approximation normale. L’ombrage montre la partie visible de la queue supérieure, dont la probabilité exacte est $P(T_{36}>45)\approx0.0742$."}
:::

## Proportions et correction de continuité<span id="proportions-et-correction-de-la-continuité"></span>

:::teorema{#proporzioni titolo="Loi de la proportion observée"}
Inspectez les pièces $400$, chacune défectueuse avec la probabilité $0.2$ indépendamment des autres. Si $K$ est le nombre de pièces défectueuses trouvées, la fraction de pièces défectueuses dans l’échantillon est $\dfrac{K}{400}$ : avec $K=86$, elle est égale à $0.215$. Le théorème suivant indique que cette fraction a la moyenne $0.2$ et l’erreur standard $\sqrt{\dfrac{0.2\cdot0.8}{400}}=0.02$.

Soit $X_1,\ldots,X_n$ i.i.d. indicateurs de succès avec probabilité de succès $p$, c’est-à-dire variables Bernoulli (chapitre 5). Le nombre $K=\sum_{i=1}^nX_i$ a la loi binomiale $\operatorname{Bin}(n,p)$, et la **proportion observée** $\hat p=\dfrac{K}{n}$ ($\hat p$ est lu p chapeau) satisfait
$$
E[\hat p]=p,\qquad
\operatorname{Var}(\hat p)=\frac{p(1-p)}{n}.
$$
Ces formules sont tirées de celles de la moyenne de l’échantillon, car $\hat p$ est la moyenne des indicateurs et un indicateur a la moyenne $p$ et la variance $p(1-p)$. Si $0<p<1$, la variance $p(1-p)$ est positive et le théorème central limite s’applique. Une règle de base pour l’approximation normale du binomial exige que $np$ et $n(1-p)$ soient au moins $10$ : dans les exemples $np=80$ et $n(1-p)=320$. La proportion d’échantillon est la statistique avec laquelle le chapitre 9 estime une proportion de population, comme la fraction des parties défectueuses dans l’ensemble de la production.
:::

:::definizione{#correzione-continuita titolo="Correction de la continuité"}
Soit $K\sim\operatorname{Bin}(100,0.5)$, d’espérance $50$ et de variance $100\cdot0.5\cdot0.5=25$. La probabilité $P(K=50)$ est positive, alors qu’une loi normale attribue la probabilité zéro à chaque point. Dans l’histogramme de la loi binomiale chaque barre a la largeur $1$, est centré sur le nombre $k$, et a la hauteur $P(K=k)$, donc sa surface égale la masse à $k$. La masse à $50$ est donc représentée par la surface de la barre entre $49.5$ et $50.5$, et la densité normale est intégrée sur cet intervalle. De la même façon, les trois barres pour les nombres $49$, $50$ et $51$ couvrent l’intervalle de $48.5$ à $51.5$, sur lequel la densité normale avec la moyenne $50$ et la variance $25$ est intégrée.

Le nombre $K$ d’une loi binomiale prend des valeurs entières. Lorsque sa distribution est approximative par une variable normale $Y$ avec $np$ et la variance moyenne $np(1-p)$, la masse à $k$ est approximative par la zone sur l’intervalle $(k-0.5,k+0.5)$. Ce choix s’appelle le **correction de continuité**.

- Pour l’événement $a\le K\le b$, avec les paramètres entiers $a,b$, les seuils deviennent $a-0.5$ et $b+0.5$.
- Pour $K\ge k$, la queue supérieure commençant par $k-0.5$ est utilisée.
- Pour $K\le k$, on utilise la queue gauche délimitée par $k+0.5$.

Un événement avec une inégalité stricte est d’abord écrit comme un ensemble d’entiers. Par exemple, $K>72$ est équivalent à $K\ge73$, de sorte que la queue corrigée commence à $72.5$ ; de même, $K<65$ est équivalent à $K\le64$ et la queue inférieure se terminant à $64.5$ est utilisée.

::grafico{f="exp(-((x-50)/5)^2/2)/(5*sqrt(2*PI))" area="exp(-((x-50)/5)^2/2)/(5*sqrt(2*PI));0;48.5;51.5" linee="41.5,0 41.5,0.02229 42.5,0.02229 42.5,0;42.5,0 42.5,0.03007 43.5,0.03007 43.5,0;43.5,0 43.5,0.03895 44.5,0.03895 44.5,0;44.5,0 44.5,0.04847 45.5,0.04847 45.5,0;45.5,0 45.5,0.05796 46.5,0.05796 46.5,0;46.5,0 46.5,0.06659 47.5,0.06659 47.5,0;47.5,0 47.5,0.07353 48.5,0.07353 48.5,0;48.5,0 48.5,0.07803 49.5,0.07803 49.5,0;49.5,0 49.5,0.07959 50.5,0.07959 50.5,0;50.5,0 50.5,0.07803 51.5,0.07803 51.5,0;51.5,0 51.5,0.07353 52.5,0.07353 52.5,0;52.5,0 52.5,0.06659 53.5,0.06659 53.5,0;53.5,0 53.5,0.05796 54.5,0.05796 54.5,0;54.5,0 54.5,0.04847 55.5,0.04847 55.5,0;55.5,0 55.5,0.03895 56.5,0.03895 56.5,0;56.5,0 56.5,0.03007 57.5,0.03007 57.5,0;57.5,0 57.5,0.02229 58.5,0.02229 58.5,0" xmin=37.2 xmax=61 ymin=-0.006 ymax=0.095 nomi="k,p" legenda="N(50,25)" titolo="Histogramme de $\operatorname{Bin}(100,0.5)$ et densité normale. La surface ombragée de $48.5$ à $51.5$ est approximative de la masse totale aux nombres $49$, $50$ et $51$."}
:::

:::esempio{titolo="Aire sous la courbe normale correspondant à trois effectifs entiers"}
Soit $K\sim\operatorname{Bin}(100,0.5)$. L’événement $49\le K\le51$ contient trois entiers, de sorte que la densité de la variable normale d’approximation $Y\sim N(50,25)$ est intégrée de $48.5$ à $51.5$. Les seuils normalisés sont $\dfrac{48.5-50}{5}=-0.3$ et $\dfrac{51.5-50}{5}=0.3$. Cela donne
$$
P(49\le K\le51)
\approx \Phi(0.3)-\Phi(-0.3)
\approx 0.2358.
$$
La somme exacte des trois masses binomiales est d’environ $0.2356$. Le graphique montre la zone entre $-0.3$ et $0.3$ sur l’échelle normalisée, correspondant aux seuils $48.5$ et $51.5$ sur l’échelle de comptage.

::grafico{f="exp(-x^2/2)/sqrt(2*PI)" area="exp(-x^2/2)/sqrt(2*PI);0;-0.3;0.3" segmenti="-0.3,0,-0.3,0.38139;0.3,0,0.3,0.38139" xmin=-3.5 xmax=3.5 ymin=-0.04 ymax=0.46 nomi="z,f" legenda="N(0,1)" titolo="Superficie comprise entre −0,3 et 0,3 approximant la probabilité combinée de dénombrements 49, 50 et 51"}

:::

:::esempio{titolo="D’un pourcentage à une probabilité de queue pour un compte"}
Dans les essais indépendants $n=120$ avec probabilité de succès $p=0.55$, nous voulons approximer la probabilité que la proportion de succès dépasse $60\,\%$. La règle du pouce est satisfaite, car $np=66$ et $n(1-p)=54$ sont au moins $10$. L’événement $\hat p>0.60$ est équivalent à $K>0.60\cdot120$, c’est-à-dire à $K>72$. Puisque $K$ est un entier, le premier nombre possible dans le cas est $73$, de sorte que la densité normale approximative est intégrée de $72.5$ à droite. Sur l’échelle des proportions, ce seuil de correction est égal à la moitié d’une étape de la taille $\dfrac1{120}$.

La loi normale a la moyenne $66$ et l’écart type $\sqrt{120\cdot0.55\cdot0.45}=\sqrt{29.7}\approx5.45$. Cela donne
$$
P(K>72)\approx1-\Phi\!\left(\frac{72.5-66}{5.45}\right)\approx1-\Phi(1.19)\approx0.117.
$$
:::

## Échantillons aléatoires provenant de populations finies

::::teorema{#popolazione-finita titolo="Correction pour population finie"}
Une population prend les valeurs $2$, $4$ et $6$, de moyenne $4$ et de variance $\dfrac{4+0+4}{3}=\dfrac83$. Si l’on tire deux unités avec remise, c’est-à-dire en réintégrant l’unité déjà tirée, la moyenne de l’échantillon a pour variance $\dfrac{8}{3\cdot2}=\dfrac43$ d’après le théorème sur la moyenne d’échantillon. Pour deux unités distinctes, l’exemple « Loi exacte pour trois unités » ci-dessous donne une variance de $\dfrac23$, soit la moitié. Le théorème suivant quantifie cette réduction dans le cas général.

Soit $y_1,\ldots,y_N$ les valeurs d’une population finie avec $N\ge2$. Sa moyenne est $\mu_N=\dfrac1N\sum_{i=1}^Ny_i$ et sa variance de population est $\sigma_N^2=\dfrac1N\sum_{i=1}^N(y_i-\mu_N)^2$. Dans un échantillon aléatoire simple sans remise, défini au chapitre 1, tous les sous-ensembles d’unités $n$ avec $1\le n\le N$ sont également probables. Pour la moyenne de l’échantillon,
$$
E[\bar X_n]=\mu_N,
\qquad
\operatorname{Var}(\bar X_n)=\frac{\sigma_N^2}{n}\frac{N-n}{N-1}.
$$
La racine carrée de $\dfrac{N-n}{N-1}$ est le facteur de correction appliqué à l’erreur type obtenue sous des prélèvements indépendants de la même population. Le facteur est important lorsque l’échantillon représente une partie importante de la population. Si les étudiants $n=200$ sont tirés de $N=12000$, comme dans le chapitre 1, le facteur $\dfrac{11800}{11999}\approx0.983$ change la variance de moins de $2\,\%$.

:::dimostrazione
Considérer les tirages dans l’ordre et calculer la covariance entre deux positions distinctes. Chaque position échantillonne les valeurs de population de façon uniforme, donc elle a des attentes $\mu_N$ et la variance $\sigma_N^2$. L’écriture de $d_i=y_i-\mu_N$ donne $\sum_i d_i=0$. La somme des produits $d_id_j$ sur les paires commandées avec $i\ne j$ est le carré de la somme moins les carrés des termes individuels :
$$
\sum_{i\ne j}d_id_j=\Bigl(\sum_i d_i\Bigr)^2-\sum_i d_i^2=-\sum_i d_i^2=-N\sigma_N^2.
$$
Les paires d’unités distinctes ordonnées par $N(N-1)$ sont également probables, de sorte que la covariance est la moyenne des produits $d_id_j$ et égale $-\dfrac{N\sigma_N^2}{N(N-1)}=-\dfrac{\sigma_N^2}{N-1}$.

La variance de la somme de l’échantillon contient des variances de $n$ et des termes de covariance de $n(n-1)$ pour des postes distincts. Diviser par $n^2$ pour passer de la somme à la moyenne donne
$$
\begin{aligned}
\operatorname{Var}(\bar X_n)
&=\frac{1}{n^2}
\left(n\sigma_N^2-\frac{n(n-1)\sigma_N^2}{N-1}\right)\\[6pt]
&=\frac{\sigma_N^2}{n}\frac{N-n}{N-1}.
\end{aligned}
$$
:::
::::

:::esempio{titolo="Précision avec et sans remise"}
On tire $20$ unités parmi $81$, avec $\sigma_N^2=80$. Sans remise, la variance de la moyenne vaut $\dfrac{80}{20}\cdot\dfrac{81-20}{81-1}=4\cdot\dfrac{61}{80}=3.05$. Avec remise et indépendance, elle vaut $\dfrac{80}{20}=4$. Si l’on inclut les $81$ unités sans remise, le facteur vaut $\dfrac{81-81}{80}=0$ et l’erreur type est nulle car l’échantillon couvre toute la population.
:::

:::osservazione{titolo="Deux conventions de calcul de la variance d’une population"}
Si la variance est définie comme $S_N^2=\dfrac1{N-1}\sum_{i=1}^N(y_i-\mu_N)^2$, alors $S_N^2=\dfrac{N}{N-1}\sigma_N^2$, parce que la somme des écarts carrés est la même et seulement le diviseur change. Substituant $\sigma_N^2=\dfrac{N-1}{N}S_N^2$, la variance de la moyenne devient
$$
\frac{N-1}{N}\cdot\frac{S_N^2}{n}\cdot\frac{N-n}{N-1}=\frac{S_N^2}{n}\left(1-\frac nN\right).
$$
Pour une population d’indicateurs dont la proportion $p$ de valeurs est égale à $1$, la moyenne est $p$ et la variance avec le diviseur $N$ est $p(1-p)$, comme pour une variable Bernoulli. La formule de population finie s’applique donc aussi à la proportion d’échantillons dans le cadre de l’échantillonnage sans remise.
:::

:::esempio{titolo="Répartition exacte pour une population de trois unités"}
Une population contient les valeurs $2$, $4$ et $6$. Deux unités sont tirées sans remise. Les trois échantillons non ordonnés $\{2,4\}$, $\{2,6\}$ et $\{4,6\}$ sont également probables, avec les moyennes de l’échantillon $3$, $4$ et $5$. La moyenne de ces trois possibilités est $4$ et leur variance est $\dfrac{1+0+1}{3}=\dfrac23$. La variance de population initiale est de $\dfrac{4+0+4}{3}=\dfrac83$. La formule avec la correction de population finie donne
$$
\frac{\sigma_N^2}{n}\frac{N-n}{N-1}
=\frac{8}{3\cdot2}\cdot\frac12
=\frac23,
$$
en accord avec le décompte direct. Pour $n=1$, le facteur de correction est égal à $\dfrac{N-1}{N-1}=1$ car un seul tirage a la même distribution avec ou sans remise.
:::

:::esempio{titolo="Proportions dans un lot fini"}
Un lot contient des articles $20$, dont quatre défectueux. Trois éléments sont sélectionnés par simple échantillonnage aléatoire sans remise. Si $K$ compte des articles défectueux, la probabilité de trouver au moins un est un moins le rapport du nombre de triples contenant seulement des articles bons au nombre total de triples possibles. Avec les coefficients binomiaux du chapitre 3, ceci donne
$$
P(K\ge1)=1-\frac{\binom{16}{3}}{\binom{20}{3}}=1-\frac{560}{1140}\approx0.5088.
$$
Le dénombrement exact suit une distribution hypergéométrique (chapitre 5). Pour trouver la variance de la proportion $\hat p=\dfrac K3$, commencez plutôt par la variance de population des indicateurs, $0.2\cdot0.8=0.16$, qui donne $\operatorname{Var}(\hat p)=\dfrac{0.16}{3}\cdot\dfrac{17}{19}\approx0.0477$. La variation serait de $\dfrac{0.16}{3}\approx0.0533$ avec remise.
:::

## Choisir le modèle et le résultat

:::esempio{titolo="Le même seuil avec des informations différentes"}
Considérer les mesures indépendantes de $25$ avec la moyenne $50$ et l’écart type $10$. La moyenne de l’échantillon a centre $50$ et erreur standard $\dfrac{10}{5}=2$. Nous voulons la probabilité que la moyenne de l’échantillon diffère de son centre par au moins $4$.

- Avec seulement les moments, l’inégalité de Chebyshev donne la borne supérieure $\dfrac{2^2}{4^2}=0.25$. La limite est fixée pour chaque distribution avec la moyenne $50$ et l’écart type $10$.
- Si les mesures individuelles sont connues comme étant normales, la moyenne de l’échantillon a la distribution $N(50,4)$ et la même probabilité est exactement $2\bigl(1-\Phi(2)\bigr)\approx0.0455$.

Si la distribution des mesures individuelles est inconnue, la valeur $0.0455$ est une approximation donnée par le théorème central limite. Avec $n=25$, sa qualité dépend de la distribution des mesures individuelles, comme le montrent les avertissements sur les essais de Bernoulli et la comparaison avec la distribution gamma.
:::

:::osservazione{titolo="Seuils fixes et seuils centrés réduits"}
Pour une tolérance fixe, le doublement des moitiés de $n$ fait que Chebyshev est lié à la probabilité d’un écart de la moyenne. Avec $\sigma=10$ et la tolérance $4$, la limite est $\dfrac{100}{25\cdot16}=0.25$ pour $n=25$ et $\dfrac{100}{50\cdot16}=0.125$ pour $n=50$. Le seuil correspondant sur l’échelle normalisée augmente parce que l’erreur standard tombe : la tolérance $4$ équivaut à des erreurs standard $2$ pour $n=25$ et à environ des erreurs standard $2.83$ pour $n=50$, où l’erreur standard est $\dfrac{10}{\sqrt{50}}\approx1.41$.

Si le nombre d’erreurs standard est maintenu à la place, par exemple à $2$, la tolérance dans les unités originales devient $\dfrac{2\sigma}{\sqrt n}$, c’est-à-dire $4$ pour $n=25$ et $2$ pour $n=100$. Par le théorème central limite, la probabilité de dépasser cette tolérance approche alors $2\bigl(1-\Phi(2)\bigr)\approx0.0455$, pas zéro. La question de savoir si la tolérance est exprimée dans les unités d’origine ou dans les erreurs types détermine donc la probabilité qui est calculée.
:::

:::esempio{titolo="Sommes, moyennes et nombres de succès"}
Pour les composants $80$, on calcule une probabilité qui concerne soit leur poids total, soit le nombre de composants dépassant une limite de poids. Les deux questions nécessitent des modèles différents.

- Si la quantité observée est du poids et que les mesures sont i.d. avec l’écart type $\sigma$, la somme a l’erreur type $\sigma\sqrt{80}$.
- Si un indicateur est enregistré pour chaque composant, égal à $1$ lorsque le composant dépasse la limite, le nombre a une loi binomiale à condition que les indicateurs soient indépendants avec une probabilité commune.
- Si le lot est fini et que les unités sont sélectionnées sans remise, le modèle de population finie s’applique plutôt.

La formule applicable est donc identifiée à partir de deux éléments d’information : la quantité mesurée sur chaque unité et la façon dont les unités ont été sélectionnées.
:::
