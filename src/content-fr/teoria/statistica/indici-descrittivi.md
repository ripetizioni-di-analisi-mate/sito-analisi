---
titolo: "Indicateurs de position et de dispersion"
sommario: "Décrire et comparer des groupes d’observations à l’aide de la moyenne, de la médiane, des quantiles et des indicateurs de dispersion."
---

Au chapitre 1, on a résumé les données recueillies à l’aide de tableaux de fréquences et de graphiques. Ce chapitre les résume au moyen de quelques nombres appelés mesures ou indicateurs. Supposons par exemple que cinq patients attendent respectivement $5$, $10$, $15$, $20$ et $50$ minutes dans une clinique. Le temps d’attente moyen est de $\dfrac{5+10+15+20+50}{5}=20$ minutes. La médiane, valeur centrale de la liste ordonnée, est de $15$ minutes. L’écart entre l’attente la plus courte et la plus longue est de $50-5=45$ minutes.

La moyenne et la médiane sont des indicateurs de position, car chacune résume en un seul nombre une durée d’attente typique. L’écart de $45$ minutes est un indicateur de dispersion, car il mesure l’ampleur des différences entre les temps d’attente. La moyenne dépasse la médiane, car la seule attente de $50$ minutes augmente la somme. On étudie comment chaque indicateur varie lorsqu’une observation est éloignée des autres et comment calculer ces indicateurs à partir des tableaux de fréquences du chapitre 1. Ce chapitre définit aussi la variance et l’écart type, deux indicateurs de dispersion calculés à partir des écarts à la moyenne.

Dans les chapitres 5 et 6 sur les probabilités, ces notions conduisent à l’espérance et à la variance d’une variable aléatoire. Dans les chapitres 8 à 12 sur l’inférence, la moyenne $\bar x$ et l’écart type $s$ d’un échantillon servent à estimer la moyenne de l’ensemble de la population et à évaluer l’erreur de cette estimation. La propriété de la moyenne a prouvé dans ce chapitre, qu’elle minimise la somme des distances carrées des données, est le critère utilisé pour construire la droite de régression du chapitre 12.

## Moyenne arithmétique et moyenne pondérée

:::definizione{#media titolo="Moyenne arithmétique"}
Quatre rendez-vous à une clinique durent $20$, $25$, $35$ et $40$ minutes, $120$ minutes en tout. Si le temps total était réparti également entre les quatre nominations, chacune durerait $\dfrac{120}{4}=30$ minutes. Cette valeur est la moyenne arithmétique des quatre durées.

Dans les symboles, que $x_1,\ldots,x_n$ soit les observations $n\ge 1$ d’une variable quantitative (chapitre 1). La **moyenne arithmétique** $\bar x$, libellé « x bar », est la somme des observations divisée par leur nombre :
$$
\bar x=\frac{1}{n}\sum_{i=1}^n x_i.
$$
Le symbole $\sum_{i=1}^n x_i$ indique la somme $x_1+x_2+\cdots+x_n$.

La moyenne a les mêmes unités que les données. Multiplier par le nombre d’observations récupère le total, parce que $n\bar x=\sum_{i=1}^n x_i$, même lorsque les valeurs individuelles sont inconnues. Si tout ce qui est connu sur quatre nominations est qu’ils durent en moyenne $30\,\mathrm{min}$, leur durée totale est $4\cdot30=120\,\mathrm{min}$. Cette étape est utilisée pour combiner deux groupes et pour mettre à jour une moyenne.
:::

:::definizione{#media-ponderata titolo="Moyennes pondérées et fréquences"}
Un étudiant a marqué $24$ à un examen de crédit $6$ et $30$ à un examen de crédit $12$. L’examen de crédit $12$ compte deux fois plus, donc chaque grade est multiplié par ses crédits et la somme est divisée par le nombre total de crédits :
$$
\frac{6\cdot24+12\cdot30}{6+12}=\frac{144+360}{18}=28.
$$
La moyenne simple des deux grades, $\dfrac{24+30}{2}=27$, traite les deux examens comme s’ils portaient les mêmes crédits. Le nombre $28$ est une moyenne pondérée des grades, et les crédits sont les pondérations.

Dans les symboles, laissez $a_1,\ldots,a_k$ être des valeurs numériques avec des poids non négatifs $w_1,\ldots,w_k$ dont la somme est positive. La **moyenne pondérée** est
$$
\bar a_w=\frac{\sum_{j=1}^k w_j a_j}{\sum_{j=1}^k w_j}.
$$
Le dénominateur est la somme des poids, donc multiplier chaque poids par la même constante positive laisse la moyenne inchangée.

Lorsque $w_j$ est la fréquence absolue (chapitre 1) de la valeur $a_j$, le produit $w_ja_j$ est la somme des observations égale à $a_j$, et la somme des poids est le nombre d’observations. La moyenne calculée à partir du tableau de fréquence est donc égale à la moyenne des observations individuelles. Par exemple, les données $2,2,2,5$ ont la table « valeur $2$ avec la fréquence $3$, valeur $5$ avec la fréquence $1$ », et $\dfrac{3\cdot2+1\cdot5}{4}=2.75$ est également la moyenne $\dfrac{2+2+2+5}{4}$.
:::

:::esempio{titolo="Retrouver le total à partir des indicateurs de chaque groupe"}
Un laboratoire a mesuré une concentration moyenne de $12\,\mathrm{mg/L}$ dans dix tubes d’essai et de $16\,\mathrm{mg/L}$ dans trente autres tubes d’essai. Les groupes sont disjoints et les mesures sont dans les mêmes unités. La somme des mesures est $10\cdot12=120$ pour le premier groupe et $30\cdot16=480$ pour le second. La moyenne globale est donc de
$$
\bar x=\frac{120+480}{40}\,\mathrm{mg/L}=15\,\mathrm{mg/L}.
$$
Il s’agit de la moyenne pondérée des moyennes $12$ et $16$ avec des poids égaux aux tailles de groupe $10$ et $30$. Le résultat est plus proche de $16$ car le deuxième groupe a trois fois plus de tubes d’essai que le premier. La moyenne simple des deux groupes donnerait $14\,\mathrm{mg/L}$, car elle donnerait aux deux groupes le même poids.

::grafico{xmin=10.5 xmax=17.5 ymin=-0.7 ymax=35 nomi="x,n" poligoni="11.7,0 12.3,0 12.3,10 11.7,10;15.7,0 16.3,0 16.3,30 15.7,30" segmenti="15,0,15,30" etichette="11.85,12.1,10;15.85,32.2,30" titolo="Les barres représentent les deux groupes par leurs moyens et leurs dimensions. La ligne verticale à 15 marque la moyenne pondérée."}
:::

:::osservazione
Lorsque les observations sont regroupées en classes (chapitre 1), le nombre d’observations dans chaque classe est connu, mais les valeurs individuelles ne le sont pas. Chaque observation est ensuite remplacée par le point médian de sa classe, et la moyenne pondérée des points médians est calculée avec les fréquences comme poids ; le résultat est appelé la **moyenne approximative**. Pour six observations dans $[0,10)$ et quatre dans $[10,30)$, les points médians sont $5$ et $20$, et la moyenne approximative est $\dfrac{6\cdot5+4\cdot20}{10}=11$.

La moyenne réelle dépend de la façon dont les valeurs se trouvent dans les classes. Si les six observations de la première classe sont toutes égales à $0$ et que les quatre de la seconde sont toutes égales à $10$, la moyenne réelle est de $\dfrac{4\cdot10}{10}=4$, loin de $11$.

::grafico{xmin=-0.5 xmax=33 ymin=-0.07 ymax=0.78 nomi="x,densité" poligoni="0,0 10,0 10,0.6 0,0.6;10,0 30,0 30,0.2 10,0.2" linee="0,0.6 10,0.6 10,0;10,0.2 30,0.2 30,0" segmenti="11,0,11,0.7" punti="5,0,pieno;20,0,pieno" etichette="3.2,0.66,6 valeurs;17.2,0.26,4 valeurs;11.6,0.73,moyenne 11" titolo="L’histogramme des deux classes. Les hauteurs sont les densités de fréquence $\dfrac{6}{10}$ et $\dfrac{4}{20}$, et les zones sont les nombres $6$ et $4$. Les points de l’axe marquent les points médians $5$ et $20$. La ligne verticale marque la moyenne approximative $11$."}
:::

:::osservazione
Les paramètres de classe donnent deux limites sur la moyenne réelle. Un tableau fait état de trois fois en $[10,20)$ et de deux fois en $[20,25)$, en minutes. Chaque fois dans la première classe est au moins $10$ et moins de $20$, et chaque fois dans la seconde est au moins $20$ et moins de $25$. Par conséquent, le total des cinq fois est d’au moins $3\cdot10+2\cdot20=70$ minutes et strictement inférieur à $3\cdot20+2\cdot25=110$ minutes. Diviser par $5$, la moyenne est d’au moins $14\,\mathrm{min}$ et inférieure à $22\,\mathrm{min}$. La moyenne approximative calculée avec les points médians est $\dfrac{3\cdot15+2\cdot22.5}{5}=18\,\mathrm{min}$, le centre de cet intervalle.
:::

:::osservazione
Cinq fois ont la moyenne $30\,\mathrm{min}$, donc leur total est $150\,\mathrm{min}$. Une sixième fois de $42\,\mathrm{min}$ est ajoutée ; le total devient $192\,\mathrm{min}$ et la nouvelle moyenne est $\dfrac{192}{6}=32\,\mathrm{min}$.

Dans les symboles, si une valeur $u$ est ajoutée aux observations $n$ avec la moyenne $\bar x$, la nouvelle moyenne est $\dfrac{n\bar x+u}{n+1}$. La soustraction de la moyenne précédente donne
$$
\bar x_{\rm nuova}-\bar x=\frac{n\bar x+u-(n+1)\bar x}{n+1}=\frac{u-\bar x}{n+1}.
$$
La moyenne se déplace donc vers la nouvelle valeur, et le changement est plus petit plus le groupe original est grand ; dans l’exemple, il est $\dfrac{42-30}{6}=2\,\mathrm{min}$. Si au lieu de cela, le temps de $42\,\mathrm{min}$ remplace un temps enregistré de $36\,\mathrm{min}$, le groupe a encore cinq observations et le total augmente de $6\,\mathrm{min}$, donc la moyenne augmente de $\dfrac{42-36}{5}\,\mathrm{min}=1.2\,\mathrm{min}$. Lorsqu’une valeur est ajoutée, le dénominateur est $n+1$ ; lorsqu’une valeur est remplacée, il reste $n$.
:::

## Médiane, mode et quantiles

:::definizione{#quantili titolo="Médiane et quantiles empiriques"}
Sept étudiants prennent $12$, $30$, $8$, $25$, $15$, $40$ et $18$ minutes pour se rendre à l’université. Dans l’ordre croissant, les temps sont $8,12,15,18,25,30,40$. Le temps au milieu de la liste, $18$, a trois fois avant elle et trois après elle, et est la médiane des sept fois.

Dans les symboles, organiser les observations $n\ge1$ du plus petit au plus grand et indiquer par $x_{(k)}$ la valeur en position $k$ de la liste ordonnée. La position $k$ est appelée le rang de l’observation. Les valeurs répétées occupent des positions distinctes ; dans la liste $2,2,4$, par exemple, la valeur $2$ a rang $1$ et $2$. La **médiane** $\operatorname{Med}(x)$ est l’observation du milieu lorsque $n$ est impair et la moyenne des deux observations du milieu lorsque $n$ est pair. Ecrire $n=2m+1$ dans le premier cas et $n=2m$ dans le second,
$$
\begin{aligned}
\operatorname{Med}(x)&=x_{(m+1)} &&\text{si }n=2m+1,\\[6pt]
\operatorname{Med}(x)&=\frac{x_{(m)}+x_{(m+1)}}{2} &&\text{si }n=2m.
\end{aligned}
$$
Pour les sept fois $m=3$ et $\operatorname{Med}(x)=x_{(4)}=18$. Dans les deux cas, au moins la moitié des observations sont inférieures ou égales à la médiane, et au moins la moitié est supérieure ou égale à celle-ci.

De la même façon, on peut chercher une valeur qui a un quart des observations à ou en dessous. Un quart des sept fois correspond aux observations de $7\cdot0.25=1.75$. Jusqu’au grade $1$ il n’y a qu’une seule observation, moins de $1.75$ ; jusqu’au grade $2$ il y en a deux, ce qui est au moins $1.75$. La valeur requise est donc l’observation du grade $2$, à savoir $12$.

Le **quantile empirique** de l’ordre $p$, avec $0<p<1$, est l’observation $q_p$ du premier rang $k$ à laquelle la proportion $\dfrac kn$ des observations jusqu’à cette position atteint au moins $p$. La condition $\dfrac kn\ge p$ est équivalente à $k\ge np$, de sorte que le rang requis est le plus petit entier supérieur ou égal à $np$, indiqué par $\lceil np\rceil$ ; par exemple $\lceil1.75\rceil=2$ et $\lceil2\rceil=2$. Dans une formule,
$$
q_p=x_{(\lceil np\rceil)}.
$$
Cette règle est appelée **Règle de la classe supérieure**, ou arrondissant le rang, et c’est la règle utilisée tout au long de ce cours ; pour $p=0.5$, la médiane définie ci-dessus est utilisée à la place. Les ordres $0.25$ et $0.75$ donnent les premier et troisième quartiles, désignés par $Q_1$ et $Q_3$, qui, avec la médiane, divisent la liste ordonnée en quatre parties d’environ $\dfrac n4$ chacune. Le quantile $q_p$ est aussi appelé le percentile de l’ordre $100p$.

Les quartiles sont utilisés pour mesurer la propagation de la moitié médiane des données et pour dessiner la courbe de la boîte, plus tard dans ce chapitre. Quantités d’un retour aléatoire variable au chapitre 6 et dans les intervalles de confiance du chapitre 10.
:::

:::esempio{titolo="Rangs et fréquences cumulées"}
Les données commandées sont $2,2,4,5,7,7,8,10$, donc $n=8$. Le premier quartile a le rang $\lceil 8\cdot0.25\rceil=2$, donc $Q_1=x_{(2)}=2$. Le troisième quartile a le rang $\lceil8\cdot0.75\rceil=6$, donc $Q_3=x_{(6)}=7$. La médiane utilise les rangs $4$ et $5$, occupés par $5$ et $7$, donc $\operatorname{Med}(x)=\dfrac{5+7}{2}=6$.

Dans un tableau de fréquence, la fréquence absolue cumulative d’une valeur (chapitre 1) est le rang de la dernière copie de cette valeur. Le classement $6$ est donc trouvé en recherchant la première valeur dont le nombre cumulatif atteint au moins $6$. À la valeur $5$, le nombre cumulatif est $2+1+1=4$, alors qu’à la valeur $7$, il est $4+2=6$. Cela donne $Q_3=7$ sans écrire la liste complète.

Dans le graphique, l’axe horizontal montre le rang $k$ et l’axe vertical montre la valeur $x_{(k)}$ avec ce rang.

::grafico{xmin=-0.3 xmax=9 ymin=-0.6 ymax=11.6 nomi="k,xₖ" punti="1,2;2,2;3,4;4,5;5,7;6,7;7,8;8,10" segmenti="2,0,2,2;6,0,6,7" titolo="Les points montrent les valeurs en ordre de rang. Les lignes verticales des rangs 2 et 6 atteignent respectivement les premier et troisième quartiles."}
:::

:::attenzione
Les paquets logiciels utilisent des règles différentes pour les quantiles, et les résultats diffèrent lorsque $np$ n’est pas un entier. Pour les données $2,6,10,18,30$, la règle de la classe supérieure donne $Q_1=6$, parce que $\lceil5\cdot0.25\rceil=\lceil1.25\rceil=2$. Une autre règle courante utilise le rang $(n+1)p$ et, lorsqu’il n’est pas un entier, prend la valeur intermédiaire entre les deux observations voisines, une procédure appelée interpolation linéaire. Ici, $(5+1)\cdot0.25=1.5$ se situe à mi-chemin entre le premier et le deuxième rang, donc le quartile est $\dfrac{2+6}{2}=4$. Deux quartiles calculés avec des règles différentes ne sont donc pas comparables.
:::

:::definizione{#moda titolo="Mode"}
Dans un sondage sur les couleurs préférées, rouge, bleu et vert se produisent $5$, $5$ et $2$ fois, respectivement. Un **mode** est une catégorie ou une valeur avec la plus haute fréquence, donc dans cette enquête il y a deux modes, rouge et bleu. Le mode est la seule mesure de l’emplacement dans ce chapitre qui peut également être trouvé pour une variable catégorisée non ordonnée (chapitre 1), parce qu’il ne nécessite que le comptage des réponses.

Les données étant regroupées en classes de largeur inégale, on compare les densités de fréquence de l’histogramme (chapitre 1). Avec les temps d’attente $8$ en $[0,2)$ minutes et $12$ en $[2,8)$ minutes, la classe avec plus de temps d’attente est $[2,8)$, mais la densité de la première classe est $\dfrac82=4$ temps d’attente par minute et celle de la seconde est $\dfrac{12}{6}=2$ temps d’attente par minute. Le **Classe modale** est la classe avec la plus haute densité de fréquence, c’est-à-dire celle avec le rectangle le plus haut de l’histogramme ; ici, il est $[0,2)$.
:::

:::osservazione
Dans les données $1,2,4,4,4,4,6,9$, le troisième quartile a rang $\lceil8\cdot0.75\rceil=6$ et valeur $4$. Six observations sont inférieures ou égales à $4$, soit $75\,\%$ des huit, alors que seulement deux sont strictement inférieures à $4$, soit $25\,\%$. Les deux proportions sont très différentes parce que la valeur $4$ est répétée quatre fois.

Pour chaque quantile obtenu avec la règle de la classe supérieure, avec $k=\lceil np\rceil$, deux inégalités tiennent.

- La proportion d’observations inférieure ou égale à $q_p$ est d’au moins $p$, car les observations des rangs $1$ à $k$ sont inférieures ou égales à $x_{(k)}$ et $\dfrac kn\ge p$.
- La proportion d’observations strictement inférieures à $q_p$ est inférieure à $p$, parce que ces observations ont des rangs avant $k$, donc il y en a au plus $k-1$ et $k-1<np$ puisque $k$ est le plus petit entier supérieur ou égal à $np$.

Avec la fonction de distribution empirique du chapitre 1, les deux inégalités lisent $F_n(q_p)\ge p$ et $F_n(q_p^-)<p$, de sorte que le quantile est le point où le graphique de $F_n$ atteint ou saute au-delà du niveau $p$. L’énoncé « le troisième quartile a $75\,\%$ des observations ci-dessous » doit donc être interprété comme étant « au moins $75\,\%$ des observations sont inférieures ou égales à $Q_3$ ».

::grafico{xmin=-1 xmax=10.5 ymin=-0.08 ymax=1.16 nomi="x,Fₙ(x)" linee="-0.6,0 1,0;1,0.125 2,0.125;2,0.25 4,0.25;4,0.75 6,0.75;6,0.875 9,0.875;9,1 10,1" punti="1,0,vuoto;1,0.125,pieno;2,0.125,vuoto;2,0.25,pieno;4,0.25,vuoto;4,0.75,pieno;6,0.75,vuoto;6,0.875,pieno;9,0.875,vuoto;9,1,pieno" segmenti="-0.6,0.75,4,0.75;4,0,4,0.25" etichette="-0.95,0.79,0.75;-0.95,0.29,0.25" titolo="Fonction de distribution empirique de $1,2,4,4,4,4,6,9$. Le saut à $4$ va de $\dfrac{2}{8}$ à $\dfrac{6}{8}$ et atteint le niveau $\dfrac{3}{4}$, donc $Q_3=4$."}
:::

::::teorema{#centro-assoluto titolo="Minimiser la somme des écarts absolus"}
Trois maisons se tiennent le long d’une route droite, aux kilomètres $1$, $2$ et $9$. Avec un point de rencontre au kilomètre $2$, la médiane des trois données, la distance totale des trois maisons est de $1+0+7=8$ kilomètres. Au kilomètre $4$, la distance moyenne est de $3+2+5=10$ kilomètres.

Soit $x_1,\ldots,x_n$ de vraies observations, avec $n\ge1$. La somme des distances des observations d’un nombre $c$, à savoir $S(c)=\sum_i |x_i-c|$, est minimisée lorsque $c$ est la médiane. Si $n$ est pair, toute valeur comprise entre les deux observations centrales minimise la somme. Prendre leur moyenne pour médiane est donc une convention. Le théorème indique dans quel sens la médiane est un centre des données.

::grafico{f="abs(x-1)+abs(x-2)+abs(x-9)" xmin=-0.8 xmax=11 ymin=-1 ymax=23 nomi="c,S(c)" legenda=0 punti="2,8,pieno;4,10,pieno" segmenti="2,0,2,8;4,0,4,10" etichette="2.2,6.2,(2, 8);4.2,11.6,(4, 10)" titolo="Graphique de $S(c)=|1-c|+|2-c|+|9-c|$. La fonction est linéaire à la pièce et atteint son minimum $8$ à la médiane $c=2$. Au $c=4$ moyen, sa valeur est $10$."}

:::dimostrazione
Commandez les observations et joignez le plus petit avec le plus grand, le deuxième plus petit avec le deuxième plus grand, et ainsi de suite. Pour une paire $a\le b$, la somme $|a-c|+|b-c|$ est égale

- $(c-a)+(b-c)=b-a$ si $c\in[a,b]$ ;
- $(a-c)+(b-c)=b-a+2(a-c)$, qui est supérieur à $b-a$, si $c<a$ ;
- $(c-a)+(c-b)=b-a+2(c-b)$, qui est supérieur à $b-a$, si $c>b$.

La contribution de chaque paire est donc minimisée exactement quand $c$ se trouve dans l’intervalle $[a,b]$ de la paire. Les intervalles des paires sont imbriqués, c’est-à-dire que chacune contient le suivant, parce que le déplacement d’une paire à l’autre augmente l’observation de gauche et que l’observation de droite diminue. Ainsi, chaque $c$ dans l’intervalle de la paire la plus intérieure appartient à tous les intervalles et minimise toutes les contributions à la fois. Si $n$ est pair, il s’agit de l’intervalle entre les deux observations centrales. Si $n$ est impair, l’observation centrale reste seule. Sa contribution $|x_{(m+1)}-c|$ atteint son minimum $0$ en $c=x_{(m+1)}$. Pour les données $1,2,9$, la paire $(1,9)$ contribue au moins à $8$ et l’observation $2$ au moins à $0$, de sorte que le minimum de $S$ est $8$, à $c=2$.
:::
::::

## Variance descriptive et variance corrigée de l’échantillon

:::definizione{#varianza titolo="Variance et écart type"}
Les temps $4,4,4$ et $1,4,7$, en minutes, ont la même moyenne, $4$ minutes, mais seulement dans le deuxième groupe, ils diffèrent les uns des autres. Pour mesurer cette différence, calculez pour chaque observation son écart par rapport à la moyenne, $x_i-\bar x$, qui est positive si l’observation est au-dessus de la moyenne et négative si elle est au-dessous. Pour $1,4,7$, les écarts sont $-3$, $0$ et $3$.

Les écarts signés se résument toujours à zéro, parce que $\sum_i(x_i-\bar x)=\sum_i x_i-n\bar x$ et $\sum_i x_i=n\bar x$ par la définition de la moyenne. Leurs carrés, positifs ou nuls, sont plutôt résumés. Pour $1,4,7$, la somme est $9+0+9=18\,\mathrm{min^2}$ ; pour $4,4,4$, elle est $0$. En dénotant cette somme par $D$, nous définissons
$$
D=\sum_{i=1}^{n}(x_i-\bar x)^2,\qquad
v=\frac{D}{n},\qquad
s^2=\frac{D}{n-1}\quad(n>1).
$$

- La **variance descriptive** $v$ est la moyenne des écarts au carré ; pour $1,4,7$, il est égal à $\dfrac{18}{3}=6\,\mathrm{min^2}$. Il est utilisé lorsque seules les données collectées présentent un intérêt.
- La **variance empirique corrigée** $s^2$, lu « s au carré », divise la même somme par $n-1$ ; pour $1,4,7$, il est égal à $\dfrac{18}{2}=9\,\mathrm{min^2}$. Il est utilisé lorsque les données sont un échantillon (chapitre 1) et la répartition de l’ensemble de la population dont elles proviennent est intéressante.

Le diviseur $n-1$ se produit parce que la moyenne de la population est inconnue, de sorte que les écarts sont calculés à partir de la moyenne de l’échantillon $\bar x$. Par le théorème sur la réduction de la somme des écarts carrés, plus tard dans ce chapitre, la somme des distances carrées des données d’un nombre est plus petite quand ce nombre est $\bar x$. Ainsi, $D$ est inférieur ou égal à la même somme calculée à partir de la moyenne de la population. Si, par exemple, la population dont les temps $1,4,7$ sont venus avait une moyenne de $5$ minutes, cette somme serait de $16+1+4=21\,\mathrm{min^2}$, alors que $D=18\,\mathrm{min^2}$. La division par $n-1$ au lieu de $n$ donne une valeur plus grande, ce qui compense cette différence ; le chapitre 9 prouve que la compensation est exacte en moyenne sur tous les échantillons possibles.

Si les données sont celles de toutes les unités $N$ d’une population finie, la variance de la population est leur variance descriptive, avec le diviseur $N$.

La variance est mesurée dans le carré des unités des données, par exemple en minutes carrées. Sa racine carrée retourne aux unités des données et est appelée l’**écart type**. La racine carrée de $v$ est l’écart type descriptif, $s=\sqrt{s^2}$ est l’écart type de l’échantillon et la racine carrée de la variance de la population est l’écart type de la population. Pour $1,4,7$, nous obtenons $s=\sqrt9=3\,\mathrm{min}$. L’écart type renvoie dans les intervalles de confiance et les tests des chapitres 10 et 11.
:::

:::esempio{titolo="Deux diviseurs pour les mêmes carrés des écarts"}
Trois temps de traitement sont de $2,4,6$ minutes. Leur moyenne est $4\,\mathrm{min}$, donc les écarts sont $-2,0,2$ minutes et la somme de leurs carrés est $8\,\mathrm{min^2}$. Les deux variances sont
$$
v=\frac{8}{3}\,\mathrm{min^2},
\qquad
s^2=\frac{8}{2}\,\mathrm{min^2}=4\,\mathrm{min^2}.
$$
Les écarts types sont $\sqrt v=\sqrt{\dfrac83}\approx1.63\,\mathrm{min}$ et $s=2\,\mathrm{min}$.
:::

:::osservazione
Les données $2,2,2,5$ ont une moyenne $2.75$, comme on le voit avec la moyenne pondérée. L’écart $-0.75$ se produit trois fois et l’écart $2.25$ une fois, donc
$$
D=3\cdot(-0.75)^2+1\cdot2.25^2=1.6875+5.0625=6.75,
$$
qui donne $v=\dfrac{6.75}{4}=1.6875$ et $s^2=\dfrac{6.75}{3}=2.25$.

Dans un tableau de fréquence absolu, l’écart carré de la valeur $a_j$ se produit $n_j$ fois, donc $D=\sum_j n_j(a_j-\bar x)^2$. Avec les fréquences relatives $f_j=\dfrac{n_j}{n}$ cela donne $v=\sum_j f_j(a_j-\bar x)^2$ directement. Le diviseur pour $s^2$ est $n-1$, où $n$ est le nombre d’observations et non le nombre de lignes dans le tableau ; dans l’exemple, il y a deux lignes, quatre observations et le diviseur $3$.
:::

## Identités de calcul et changements d’échelle

::::teorema{#trasformazioni titolo="Déviations, identité de la variance et transformations"}
Pour les données $1,4,7$, la moyenne des carrés est $\dfrac{1+16+49}{3}=22$ et le carré de la moyenne est $16$ ; la différence $6$ est la variance descriptive trouvée avec les écarts. Multiplier les données par $2$ et ajouter $10$ donne $12,18,24$, avec la moyenne $18=10+2\cdot4$ et la variance descriptive $\dfrac{36+0+36}{3}=24=2^2\cdot6$.

Une transformation des données de la forme $y=a+bx$, avec des nombres réels $a$ et $b$, est appelée transformation d’affine ou changement d’affine. Le nombre $a$ déplace le zéro de l’échelle et le nombre $b$ change l’unité de mesure ; la conversion des degrés Celsius en degrés Fahrenheit, par exemple, est $y=32+\dfrac95x$.

Pour les observations réelles de $n\ge1$ avec la moyenne de $\bar x$,
$$
\sum_{i=1}^{n}(x_i-\bar x)=0,\qquad
v=\frac{1}{n}\sum_{i=1}^n x_i^2-\bar x^2.
$$
Si chaque observation est transformée selon $y_i=a+bx_i$ avec des constantes réelles $a,b$, alors
$$
\bar y=a+b\bar x,\qquad
v_y=b^2v_x,\qquad
s_y=|b|s_x\quad(n>1).
$$
L’identité impliquant des carrés donne $v$ de la moyenne et de la moyenne des carrés seuls, sans calculer les écarts un par un. Les règles de transformation donnent les mesures des données converties sans réécrire les données.

:::dimostrazione
Par la définition de la moyenne $\sum_i x_i=n\bar x$, donc $\sum_i(x_i-\bar x)=n\bar x-n\bar x=0$. Pour la variance, augmentez la somme du carré $(x_i-\bar x)^2=x_i^2-2\bar xx_i+\bar x^2$, sur $i$, et remplacez $\sum_i x_i=n\bar x$ à nouveau :
$$
\begin{aligned}
D
&=\sum_i x_i^2-2\bar x\sum_i x_i+n\bar x^2\\[6pt]
&=\sum_i x_i^2-2\bar x\cdot n\bar x+n\bar x^2\\[6pt]
&=\sum_i x_i^2-n\bar x^2.
\end{aligned}
$$
La division par $n$ donne la formule pour $v$. Pour les observations transformées $\bar y=\dfrac1n\sum_i(a+bx_i)=\dfrac{na+b\sum_i x_i}{n}=a+b\bar x$. Il s’ensuit que $y_i-\bar y=b(x_i-\bar x)$, de sorte que chaque écart carré est multiplié par $b^2$, et le même facteur multiplie $D$, $v$ et $s^2$. Comme $\sqrt{b^2}=|b|$, l’écart type est multiplié par $|b|$.
:::
::::

:::esempio{titolo="Déplacer l’origine et changer d’unité"}
Trois températures ont une moyenne de $20\,^\circ\mathrm{C}$ et un écart type d’échantillon de $5\,^\circ\mathrm{C}$. La conversion en Fahrenheit est $y=32+\dfrac{9}{5}x$. La nouvelle moyenne est $32+\dfrac95\cdot20=68\,^\circ\mathrm{F}$, et le nouvel écart type est $\dfrac95\cdot5=9\,^\circ\mathrm{F}$. La constante additive $32$ entre dans le calcul de la moyenne. Seul le facteur $\dfrac{9}{5}$ affecte l’écart type, car chaque écart est une différence entre deux températures, et dans une différence le déplacement du point zéro annule.
:::

:::osservazione
Si $b>0$, la transformation $y=a+bx$ conserve l’ordre des observations, chaque observation garde donc son rang. La médiane et les quantiles suivent donc la même transformation $a+bx$, et la différence $Q_3-Q_1$ entre le troisième et le premier quartile, appelée gamme interquartile, est multipliée par $b$. Si $b<0$, l’ordre est inversé, et l’observation du grade $n+1-k$ parmi les $x$ devient l’observation du grade $k$ parmi les $y$. On trouve ensuite un quantile en utilisant $y_{(k)}=a+bx_{(n+1-k)}$. La médiane se transforme toujours en $a+b\operatorname{Med}(x)$, car les deux valeurs moyennes changent de place et leur moyenne suit la même transformation.
:::

:::attenzione
Avec la règle de la classe supérieure, la réflexion $y=-x$ change l’écart interquartile $Q_3-Q_1$ mais laisse l’étendue, la différence entre les plus grandes et les plus petites observations, inchangée. Pour les données $0,1,2,10$, les premiers et troisièmes quartiles ont les rangs $\lceil4\cdot0.25\rceil=1$ et $\lceil4\cdot0.75\rceil=3$, donc ils sont égaux à $0$ et $2$, et l’écart interquartile est $2$. Après la réflexion, les observations ordonnées sont $-10,-2,-1,0$, et les mêmes rangs donnent les quartiles $-10$ et $-1$, avec l’écart interquartile $9$. La plage est $10$ avant et après.

La différence se produit parce que les rangs $1$ et $3$ ne sont pas symétriques dans une liste de quatre observations, puisque le rang symétrique à $1$ est $4$. Avant la réflexion l’observation loin des autres, $10$, a rang $4$ et se trouve à l’extérieur des deux quartiles ; après la réflexion, il devient $-10$, a rang $1$ et coïncide avec le premier quartile.
:::

:::osservazione
Les groupes $1,3$ et $7,9$ ont des moyennes $2$ et $8$, et la moyenne des quatre observations est $5$. Les montants des écarts carrés au sein des groupes sont $D_1=1+1=2$ et $D_2=1+1=2$. Pour les quatre observations, la somme des écarts carrés par rapport à $5$ est $16+4+4+16=40$, ce qui équivaut également à $2+2+2\cdot(2-5)^2+2\cdot(8-5)^2$.

Dans les symboles, supposons que deux groupes disjoints ont des tailles $n_1,n_2$, signifie $\bar x_1,\bar x_2$, et des sommes à l’intérieur du groupe des écarts au carré $D_1,D_2$, et que $\bar x$ soit la moyenne globale. La somme des écarts carrés autour de $\bar x$ est
$$
D=D_1+D_2+n_1(\bar x_1-\bar x)^2+n_2(\bar x_2-\bar x)^2.
$$
Pour le déduire, pour une observation dans le premier groupe, écrivez $x_i-\bar x=(x_i-\bar x_1)+(\bar x_1-\bar x)$ et additionnez les carrés sur le groupe :
$$
\sum_{i\in\text{Groupe 1}}(x_i-\bar x)^2=D_1+2(\bar x_1-\bar x)\sum_{i\in\text{Groupe 1}}(x_i-\bar x_1)+n_1(\bar x_1-\bar x)^2=D_1+n_1(\bar x_1-\bar x)^2.
$$
Le terme moyen est zéro parce que les écarts par rapport à la somme moyenne propre du groupe à zéro. Le même calcul est valable pour le deuxième groupe, et l’ajout des deux résultats donne la formule. L’écart global combine donc l’écart au sein des groupes et la distance entre les moyennes du groupe et la moyenne globale.
:::

::::teorema{#centro-quadratico titolo="Minimiser la somme des carrés des écarts"}
Pour les données $0,1,5$, dont la moyenne est $2$, la somme des distances carrées des données de $2$ est $4+1+9=14$. À partir de $1$, la médiane, la même somme est $1+0+16=17$.

Soit $x_1,\ldots,x_n$ de vraies observations avec $n\ge1$. Parmi tous les nombres réels $c$, la somme $\sum_i(x_i-c)^2$ est minimisée à $c=\bar x$. La moyenne est donc le centre des données lorsque les distances sont mesurées par leurs carrés, alors que sans carrés le centre est la médiane. Le théorème explique le diviseur $n-1$ de la variance corrigée de l’échantillon, et le même critère construit la droite de régression du chapitre 12.

::grafico{f="x^2+(x-1)^2+(x-5)^2" xmin=-0.8 xmax=5 ymin=-0.5 ymax=45 nomi="c,Q(c)" legenda=0 punti="2,14,pieno;1,17,pieno" segmenti="2,0,2,14;1,0,1,17" etichette="2.2,10,(2, 14);0.15,12.5,(1, 17)" titolo="Graphique de $Q(c)=c^2+(c-1)^2+(c-5)^2$ pour les observations $0,1,5$. Le sommet de la parabole se trouve à la moyenne $c=2$, où sa valeur est $D=14$. Au $c=1$ médian, sa valeur est $17$."}

:::dimostrazione
Écrire $x_i-c=(x_i-\bar x)+(\bar x-c)$ et agrandir le carré :
$$
\sum_i(x_i-c)^2=\sum_i(x_i-\bar x)^2+2(\bar x-c)\sum_i(x_i-\bar x)+n(\bar x-c)^2.
$$
Le terme moyen est zéro car $2(\bar x-c)$ ne dépend pas de $i$ et $\sum_i(x_i-\bar x)=0$. Cela donne
$$
\sum_i(x_i-c)^2=D+n(\bar x-c)^2.
$$
Le terme ajouté à $D$ est non négatif et disparaît seulement pour $c=\bar x$, ce qui est donc le minimisateur. La formule indique également combien la somme augmente lorsque le centre s’éloigne de la moyenne ; pour les données $0,1,5$ et le centre $1$, elle donne $14+3\cdot(2-1)^2=17$, la même valeur que celle trouvée en ajoutant $1+0+16$.
:::
::::

## Indicateurs absolus et relatifs de dispersion

:::definizione{#dispersione titolo="Gamme, interquartile et coefficient de variation"}
Les temps d’attente $5,10,15,20,50$ minutes de l’introduction s’étendent sur $50-5=45$ minutes. Les premiers et troisièmes quartiles ont les rangs $\lceil5\cdot0.25\rceil=2$ et $\lceil5\cdot0.75\rceil=4$, donc ils sont égaux à $10$ et $20$ minutes et sont séparés de $10$ minutes. Si la plus longue attente était de $100$ minutes, la première distance deviendrait de $95$ minutes et la seconde resterait de $10$.

L’**ensemble image** est la différence entre la plus grande et la plus petite observation. Le **interquartile** est la différence $\operatorname{EIQ}=Q_3-Q_1$. Environ la moitié médiane des données se situe entre $Q_1$ et $Q_3$, de sorte que l’écart interquartile mesure la propagation de la partie centrale. Les deux mesures ont les mêmes unités que les données. L’intervalle dépend uniquement des deux observations extrêmes, alors que l’intervalle interquartile dépend de deux observations de rang intermédiaire et ne change pas si seulement la valeur du maximum ou des changements minimums.

Un écart type de $8\,\mathrm{mL}$ est $4\,\%$ d’une capacité moyenne de $200\,\mathrm{mL}$ et $0.4\,\%$ d’une capacité moyenne de $2000\,\mathrm{mL}$. Le **coefficient de variation** est l’écart type divisé par la moyenne,
$$
\operatorname{CV}=\frac{s}{\bar x},
$$
où $s$ est l’écart type de l’échantillon ; pour une population entière, l’écart type de la population est utilisé. Le coefficient est sans dimension, est également écrit en pourcentage, et compare la répartition des groupes avec des moyens différents. Il est calculé pour les mesures sur une échelle de rapport (chapitre 1), dont le zéro indique l’absence de la quantité, et avec une moyenne positive ; avec un zéro conventionnel, le coefficient change lorsque le zéro est déplacé, comme l’exemple de température ci-dessous le montre.
:::

:::esempio{titolo="Comparer des processus de moyennes différentes"}
Deux lignes de production fabriquent des conteneurs ayant des capacités moyennes de $200\,\mathrm{mL}$ et $500\,\mathrm{mL}$, respectivement. Leurs écarts types d’échantillon sont $8\,\mathrm{mL}$ et $15\,\mathrm{mL}$. Leurs coefficients de variation sont :
$$
\operatorname{CV}_1=\frac{8}{200}=0.04,\qquad
\operatorname{CV}_2=\frac{15}{500}=0.03,
$$
c’est-à-dire $4\,\%$ et $3\,\%$. La deuxième ligne présente l’écart type plus important en millilitres, mais la première a la plus grande dispersion par rapport à sa propre moyenne. La conversion des capacités en litres divise le numérateur et le dénominateur de chaque rapport par $1000$, de sorte que les coefficients restent inchangés.
:::

:::attenzione
Le coefficient de variation dépend de la position du zéro de l’échelle. Les températures avec $20\,^\circ\mathrm{C}$ moyen et l’écart type $5\,^\circ\mathrm{C}$ donnent le rapport $\dfrac{5}{20}=0.25$. Chez les kelvins, les mêmes mesures ont une moyenne $293.15\,\mathrm{K}$ et un écart type $5\,\mathrm{K}$, car la conversion en kelvins ajoute $273.15$ à chaque observation et laisse les écarts inchangés. Le rapport devient donc $\dfrac{5}{293.15}\approx0.017$, même si les températures mesurées sont les mêmes.

Une moyenne proche de zéro rend également le coefficient instable. Avec $s=1$ et $0.1$ moyen, le coefficient est $10$ ; si la moyenne devient $0.2$, le coefficient tombe à $5$.
:::

## Boîtes à moustaches et observations hors des limites de Tukey

:::definizione{#boxplot titolo="Boîtes à moustaches et limites de Tukey"}
Un **case** résume une liste de données le long de l’axe de valeur avec ces éléments.

- Une boîte qui s’étend du premier au troisième quartile, avec une ligne intérieure à la médiane.
- Deux moustaches, c’est-à-dire deux segments qui partent des côtés de la boîte et se terminent à deux valeurs observées.
- Un point individuel pour chaque observation loin des autres.

La longueur du moustaches est déterminée par deux seuils, appelés clôtures, calculés selon la règle proposée par le statisticien John Tukey :
$$
L=Q_1-1.5\operatorname{EIQ},\qquad
U=Q_3+1.5\operatorname{EIQ}.
$$
Les clôtures sont des seuils de calcul et ne sont pas tirées. Le mousqueton inférieur s’étend jusqu’à la plus petite observation supérieure ou égale à $L$, et le mousqueton supérieur à la plus grande observation inférieure ou égale à $U$ ; une observation égale à une clôture est donc à l’intérieur. Les observations strictement en dehors de l’intervalle $[L,U]$ sont dessinées comme des points individuels et sont appelées **aberrations** selon la règle de Tukey.

Plusieurs parcelles de boîtes tracées sur la même échelle comparent plusieurs groupes.
:::

:::esempio{titolo="Des quartiles aux moustaches"}
Pour les observations $2,3,4,5,6,7,8,18$ nous avons $n=8$. Les quartiles ont les rangs $\lceil8\cdot0.25\rceil=2$ et $\lceil8\cdot0.75\rceil=6$, donc $Q_1=3$ et $Q_3=7$, et la médiane est $\dfrac{5+6}{2}=5.5$. Comme $\operatorname{EIQ}=4$ et $1.5\cdot4=6$, les clôtures sont $L=3-6=-3$ et $U=7+6=13$. L’observation $18$ dépasse la clôture supérieure, donc c’est un point aberrant. Les moustaches se terminent donc par $2$ et $8$, les observations les plus petites et les plus importantes à l’intérieur des clôtures. Le graphique montre la case de $3$ à $7$, la médiane de $5.5$, les moustaches atteignant $2$ et $8$, et le point individuel $18$.

::grafico{xmin=0 xmax=20 ymin=-0.6 ymax=1.7 nomi="x,y" poligoni="3,0.65 7,0.65 7,1.35 3,1.35" linee="3,0.65 7,0.65 7,1.35 3,1.35 3,0.65;2,1 3,1;7,1 8,1;2,0.86 2,1.14;8,0.86 8,1.14;5.5,0.65 5.5,1.35" punti="18,1,pieno" titolo="Valeurs observées sur l’axe des x."}
:::

:::osservazione
La longueur de la boîte est l’écart interquartile, et la position de la médiane dans la boîte montre comment la moitié médiane des données est disposée ; dans l’exemple précédent, la médiane $5.5$ est $2.5$ de $Q_1$ et $1.5$ de $Q_3$.

Un graphique de boîte ne conserve que quelques chiffres de la liste, donc différentes listes donnent le même graphique. Les listes $1,2,3,4,5$ et $1,2,3,3,3,4,5$ ont toutes deux $Q_1=2$, $3$, $Q_3=4$ médiane et les moustaches atteignant $1$ et $5$ ; la courbe ne montre donc pas le nombre d’observations.

Dans l’exemple précédent, le $18$ est soit une erreur d’enregistrement, soit une valeur réelle mais rare, et le fait de distinguer les deux cas nécessite de revenir à la façon dont l’observation a été recueillie.
:::

:::esempio{titolo="Comparer deux boîtes à moustaches"}
Deux départements produisent des lots mesurés dans les mêmes unités. Le premier ministère a $Q_1=12$, $14$ médian et $Q_3=18$. La seconde a $Q_1=16$, $18$ médiane et $Q_3=20$. La médiane du deuxième département est égale au troisième quartile du premier. Par conséquent, au moins la moitié des lots du deuxième ministère mesurent au moins $18$, alors que dans le premier ministère, au moins les trois quarts des lots mesurent au plus $18$. Les mesures du deuxième ministère sont donc orientées vers des valeurs plus élevées.

L’écart interquartile est $20-16=4$ dans le deuxième département et $18-12=6$ dans le premier, de sorte que la moitié médiane des mesures est moins répartie dans le second département. La comparaison des fourchettes exige également la plus petite et la plus grande observation de chaque ministère, y compris les valeurs aberrantes.

::grafico{xmin=0 xmax=23 ymin=-0.3 ymax=3.3 nomi="x,y" poligoni="12,0.6 18,0.6 18,1.4 12,1.4;16,1.9 20,1.9 20,2.7 16,2.7" linee="12,0.6 18,0.6 18,1.4 12,1.4 12,0.6;14,0.6 14,1.4;16,1.9 20,1.9 20,2.7 16,2.7 16,1.9;18,1.9 18,2.7" segmenti="18,1.4,18,1.9" etichette="2,1,service 1;2,2.3,service 2" titolo="Les cases pour les deux départements à l’échelle commune. Les moustaches sont omis parce que les extrêmes sont inconnus. La ligne en tirets relie le quartile supérieur du premier département à la médiane du second, les deux étant égaux à $18$."}
:::

## Centrage, réduction et forme d’une distribution

:::definizione{#standardizzazione titolo="Valeur centrée réduite"}
Dans un groupe de mesures avec la moyenne $70$ et l’écart type $6$, la mesure $58$ présente un écart $58-70=-12$ par rapport à la moyenne. Comme $\dfrac{-12}{6}=-2$, la mesure $58$ est deux écarts types en dessous de la moyenne, et le nombre $-2$ est son score standardisé.

Dans les symboles, pour un ensemble de données comportant des observations $n>1$ et un échantillon d’écart type $s>0$, le **score normalisé** de $x_i$ est
$$
z_i=\frac{x_i-\bar x}{s}.
$$
Le signe de $z_i$ indique de quel côté de la moyenne l’observation se trouve, et la valeur absolue $|z_i|$ indique combien d’écarts-types la sépare de la moyenne. Le score est sans dimension. Il sert à comparer les données mesurées à différentes échelles, comme dans l’exemple suivant, et au chapitre 6 à calculer les probabilités de la loi normale avec un seul tableau.

La formule inverse $x_i=\bar x+s z_i$ convertit un score normalisé à l’échelle des données ; avec la moyenne $70$ et l’écart type $6$, le score $z=1$ correspond à la valeur $76$. Si toutes les observations sont égales, $s=0$ et la division n’est pas définie.
:::

:::esempio{titolo="Comparaison de deux mesures"}
Un essai a une moyenne $64$ et un écart type $8$. Un score de $76$ est des écarts-types de $\dfrac{76-64}{8}=1.5$ au-dessus de la moyenne. Lors d’un deuxième test avec la moyenne $72$ et l’écart type $4$, un score de $78$ a la même valeur normalisée, parce que $\dfrac{78-72}{4}=1.5$.

La proportion des scores inférieurs dépend aussi de la forme de la répartition des scores, c’est-à-dire de la façon dont les scores sont disposés autour de la moyenne. Par exemple, les listes $-1,-1,2$ et $-2,1,1$ ont toutes deux une valeur moyenne $0$ et un écart type d’échantillon $\sqrt3$, de sorte que dans les deux valeurs, $0$ a un score normalisé $0$. Dans la première liste, la valeur $0$ comporte deux des trois observations ci-dessous, dans la deuxième seule.
:::

:::osservazione
Dans les données $1,2,2,3,22$, quatre observations se situent entre $1$ et $3$, tandis que l’observation $22$ se situe beaucoup plus loin à droite. La disposition des données le long de l’axe, c’est-à-dire où elles se regroupent, s’il y a des écarts entre les groupes de valeurs, et dans quelle direction elles s’étendent, est appelée la **forme de la distribution**. Une distribution a un **queue droite** quand certaines observations se trouvent beaucoup plus loin du centre vers des valeurs élevées que les autres vers des valeurs basses ; on dit aussi qu’elles sont biaisées vers la droite. Dans ces données, l’observation $22$ forme une queue droite et augmente la moyenne à $6$, alors que la médiane reste à $2$.

La normalisation est la variation de l’affine $z=-\dfrac{\bar x}{s}+\dfrac1s\,x$, avec un coefficient positif $b=\dfrac{1}{s}$. Par conséquent, par le théorème sur les transformations, il préserve l’ordre des données et transforme la moyenne en $0$ et l’écart type de l’échantillon en $1$. Il déplace l’axe et multiplie toutes les distances entre les données par le même nombre $\dfrac1s$, de sorte que la forme reste la même ; en particulier la queue reste à droite et les écarts entre les groupes de valeurs restent.
:::

:::osservazione
Les deux ensembles $2,3,4,5,6$ et $2,3,4,5,26$ diffèrent uniquement dans leur observation la plus importante. Les valeurs médianes et quartiles sont les observations des rangs $3$, $2$ et $4$, donc elles sont d’accord dans les deux ensembles et sont égales à $4$, $3$ et $5$. Les moyennes sont toutefois $4$ et $8$, et les écarts types de l’échantillon sont d’environ $1.58$ et $10.12$.

La médiane et l’intervalle interquartile dépendent uniquement des observations avec certains grades, de sorte qu’ils ne changent pas tant que la plus grande observation reste la plus grande. La moyenne et l’écart type utilisent les valeurs de toutes les observations, donc elles sont affectées par l’observation $26$, et la différence entre la moyenne et la médiane montre combien cette observation pèse.

::grafico{xmin=0 xmax=28 ymin=-0.2 ymax=3 nomi="x,y" punti="2,2;3,2;4,2;5,2;6,2;2,1;3,1;4,1;5,1;26,1" linee="4,1.7 4,2.3;8,0.7 8,1.3" segmenti="4,0.75,4,1.25" etichette="3.4,2.55,moyenne et médiane 4;8.4,1.5,moyenne 8;3.4,0.4,médiane 4" titolo="Les ensembles de données $2,3,4,5,6$ (en haut) et $2,3,4,5,26$ (en bas). Les lignes solides marquent les moyennes $4$ et $8$. La ligne en tirets marque la médiane $4$ du deuxième jeu."}
:::
