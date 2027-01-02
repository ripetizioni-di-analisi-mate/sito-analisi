---
titolo: "Statistique descriptive et séries à deux variables"
sommario: "Passer des tableaux de fréquences à la régression à l’aide d’exemples résolus. Interpréter des données, comparer des séries et établir des prévisions."
---

## Données, fréquences et pourcentages

:::definizione{#frequenze titolo="Fréquence absolue et relative"}
Dans un sondage, chaque rangée représente une **unité statistique**, comme un étudiant, et chaque colonne enregistre une caractéristique. Le moyen de transport est une variable catégorique. Le nombre de trajets est des données quantitatives distinctes parce qu’elles sont comptées, tandis que leur durée est des données quantitatives continues parce qu’elles sont mesurées.

Pour une valeur ou une catégorie, la **fréquence absolue** $n_i$ compte les observations de la catégorie $i$. Si chaque observation appartient exactement à une catégorie et que les catégories couvrent toutes les données, les fréquences absolues s’additionnent au nombre total d’observations $N$. Lorsque $N>0$, la fréquence relative $f_i$ et la fréquence en pourcentage $p_i$ sont données par
$$
f_i=\frac{n_i}{N},\qquad p_i=100f_i\,\%,\qquad \sum_i f_i=1.
$$
Le dénominateur est le total pour le groupe décrit dans le tableau. Les pourcentages arrondis peuvent atteindre un peu plus ou moins de $100\,\%$.
:::

:::esempio{titolo="Comparaison de groupes de différentes tailles"}
Dans la classe A, $8$ sur $20$ les élèves font du vélo à l’école. Dans la classe B, $9$ sur $30$. Pour comparer la fréquence du cyclisme, comparez les deux proportions.
$$
\begin{aligned}
f_A&=\frac{8}{20}=\frac25=0{,}40,\\[4pt]
f_B&=\frac{9}{30}=\frac3{10}=0{,}30.
\end{aligned}
$$
La classe B compte un cycliste de plus, tandis que la proportion est de $10$ points de pourcentage plus élevée dans la classe A. Dans les deux classes, $17$ sur $50$ est le cycle $34\,\%$. Le dénominateur combiné tient compte des différentes tailles de classe.
:::

:::definizione{#cumulata titolo="Fréquences cumulées"}
Si la variable prend des valeurs ordonnées $v_1<\cdots<v_k$, la **fréquence cumulative** à $v_i$ est le nombre d’observations avec une valeur au plus $v_i$. Ajouter les fréquences de la première ligne jusqu’à la ligne $v_i$. La division par $N$ donne la proportion d’observations à ou en dessous du seuil.
:::

:::esempio{titolo="Lecture d’un seuil à partir d’un tableau"}
Le tableau résume le nombre d’absences enregistrées pour les étudiants de $20$ en un mois.

| Absences | Fréquence absolue | Fréquence cumulée |
| --- | --- | --- |
| $0$ | $5$ | $5$ |
| $1$ | $8$ | $13$ |
| $2$ | $4$ | $17$ |
| $3$ | $3$ | $20$ |

Au plus une absence a été enregistrée pour les étudiants de $13$, donc la proportion est de $\dfrac{13}{20}=65\,\%$. Les étudiants ayant plus d’une absence forment le groupe complémentaire, donc les étudiants $20-13=7$ ont eu deux ou trois absences.
:::

:::esempio{titolo="Fréquences cumulées sur un diagramme d’étape"}
Dans le tableau d’absence, un seuil entre $1$ et $2$ a la même fréquence cumulative que le seuil $1$. La prochaine observation comporte deux absences et n’est comptée que lorsque le seuil atteint $2$. À ce moment, le graphique passe de $13$ à $17$, donc le saut de taille $4$ récupère la fréquence absolue de deux absences. Au seuil $3$, le graphique atteint $20$ et reste constant parce que chaque élève a été compté. Pour une variable discrète, les sauts donnent donc les fréquences et les intervalles horizontaux montrent des intervalles de seuils auxquels aucune nouvelle observation n’est comptée.

::grafico{xmin=-0.7 xmax=4.05 ymin=-1.1 ymax=22.4 nomi="x,F" linee="-0.7,0 0,0;0,5 1,5;1,13 2,13;2,17 3,17;3,20 3.89,20" punti="0,0,vuoto;0,5,pieno;1,5,vuoto;1,13,pieno;2,13,vuoto;2,17,pieno;3,17,vuoto;3,20,pieno" etichette="1.44,14.4,13;2.48,18.35,17" titolo="À $x=2$ les élèves ayant deux absences entrent dans le compte et la fréquence cumulative augmente de $13$ à $17$."}

:::

## Graphiques pour les valeurs et les intervalles

:::osservazione{#grafici titolo="Barres pour les catégories et valeurs discrètes"}
Un **Tableau à barres** attribue une barre à chaque catégorie ou valeur discrète. Les barres sont séparées parce que différentes catégories occupent des positions distinctes. Pour une variable catégorique sans ordre naturel, les barres peuvent être réaménagées aussi longtemps que chaque étiquette reste avec sa fréquence.

Le tableau montre les absences énumérées dans le tableau. La comparaison des hauteurs de la barre donne le nombre le plus fréquent d’absences. La barre la plus haute correspond à une absence.

::grafico{xmin=-0.6 xmax=3.8 ymin=-0.7 ymax=9.4 nomi="x,étudiants" poligoni="-0.24,0 0.24,0 0.24,5 -0.24,5;0.76,0 1.24,0 1.24,8 0.76,8;1.76,0 2.24,0 2.24,4 1.76,4;2.76,0 3.24,0 3.24,3 2.76,3" titolo="L’axe horizontal indique le nombre d’absences. La barre pour une absence a des élèves de hauteur $8$."}

:::

:::definizione{#istogramma titolo="Histogramme et densité de fréquence"}
Lorsque les mesures sont regroupées en intervalles de largeur $w_i>0$, le rectangle pour chaque classe s’étend sur l’ensemble de son intervalle. La proportion d’observations dans une classe est proportionnelle à l’**aire** du rectangle. Pour rendre les zones égales aux fréquences absolues $n_i$, utilisez **densité de fréquence** $d_i$ pour les hauteurs.
$$
d_i=\frac{n_i}{w_i},\qquad w_i d_i=n_i.
$$
Les fréquences relatives peuvent également être utilisées à la place des fréquences absolues. La aire totale est alors $1$. Avec la convention $[a,b)$, une mesure égale à $b$ appartient à l’intervalle suivant, de sorte que chaque mesure est comptée une fois.
:::

:::esempio{titolo="Intervalles de différentes largeurs"}
Deux intervalles de durée contiennent des arrêts $12$ en $[0,4)$ et $18$ en $[4,13)$, respectivement. Le premier intervalle est de $4$ minutes de large et le second de $9$ minutes de large.
$$
\begin{aligned}
d_1&=\frac{12}{4}=3,\\[4pt]
d_2&=\frac{18}{9}=2.
\end{aligned}
$$
Le premier rectangle est plus grand car il contient plus d’arrêts par minute de largeur d’intervalle. Le deuxième rectangle a une plus grande surface car l’intervalle est suffisamment large pour contenir les arrêts $18$ à sa densité inférieure.

::grafico{xmin=-1 xmax=15 ymin=-0.35 ymax=4 nomi="min,masse volumique" poligoni="0,0 4,0 4,3 0,3;4,0 13,0 13,2 4,2" etichette="1.4,1.3,12;8,1.1,18;4,0.23,4" titolo="Les zones donnent les fréquences $12$ et $18$. Les deux classes se réunissent à $4$ minutes."}

:::

## Moyennes et coefficients de pondération

:::definizione{#media titolo="Moyenne arithmétique et calcul de la moyenne à partir des fréquences"}
La valeur **moyenne arithmétique** est la valeur obtenue en divisant la somme des observations en parties égales de $N$. Pour les observations numériques $x_1,\ldots,x_N$ avec $N>0$,
$$
\bar x=\frac{x_1+\cdots+x_N}{N}.
$$
Si le tableau énumère chaque valeur distincte $v_i$ une fois avec sa fréquence $n_i$, alors $v_i$ contribue $n_i v_i$ à la somme. Par conséquent
$$
\bar x=\frac{\sum_i n_i v_i}{\sum_i n_i}.
$$
La même idée combine deux groupes utilisant leurs moyens. Multiplier la moyenne de chaque groupe par sa taille, puisque ce produit donne la somme des observations dans ce groupe.
:::

:::esempio{titolo="Moyenne combinée pour deux groupes"}
Un groupe d’étudiants de $10$ obtient une moyenne de $8$ points. Un groupe d’étudiants de $20$ obtient une moyenne de $6$ points. D’abord récupérer les totaux, puis diviser.
$$
\begin{aligned}
S&=10\cdot 8+20\cdot 6=200,\\[4pt]
\bar x&=\frac{200}{30}=\frac{20}{3}.
\end{aligned}
$$
La moyenne combinée est plus proche de $6$ parce que le deuxième groupe compte deux fois plus d’étudiants. Les deux moyens contribueraient également si les groupes étaient de la même taille.
:::

:::attenzione
Lorsqu’un tableau ne donne que des intervalles de classe, les observations individuelles au sein de chaque classe sont inconnues. Remplacer les observations par leurs points médians de classe donne un **Montant estimatif**. Par exemple, deux mesures dans $[0,10)$ peuvent être $1$ et $3$, ou $7$ et $9$. Le point médian est $5$, alors que les moyens réels seraient $2$ et $8$.
:::

::::teorema{#bilancio-media titolo="La somme des écarts à la moyenne est nulle"}
Pour les observations $x_1,\ldots,x_N$ avec $N>0$, la moyenne est le seul nombre $m$ pour lequel les écarts signés $\sum_i(x_i-m)$ sont égaux à zéro. Cette propriété vérifie une moyenne calculée ou récupère une observation manquante lorsque le centre est connu.

:::dimostrazione
Le cumul des écarts soustrait $m$ une fois pour chaque observation, donc
$$
\sum_i(x_i-m)=\sum_i x_i-Nm=N(\bar x-m).
$$
Comme $N>0$, le produit est zéro exactement quand $m=\bar x$.
:::
::::

:::esempio{titolo="La moyenne comme point d’équilibre"}
Pour les données $2,3,7$, la moyenne est $4$ parce que les écarts $-2,-1,3$ s’ajoutent à zéro. L’observation $7$ équilibre les deux sous la moyenne même s’il n’y a qu’une seule observation à droite. La médiane est $3$, la deuxième position avec une observation de chaque côté. Pour trois observations, la moyenne et la médiane coïncident lorsque les deux paramètres se situent à des distances égales de la valeur médiane.

::grafico{xmin=-0.4 xmax=8.7 ymin=-0.4 ymax=3.5 nomi="x," punti="2,1;3,1;7,1" asintoti="x=4" segmenti="2,1.8,4,1.8;3,2.4,4,2.4;4,1.8,7,1.8" etichette="2.7,1.95,−2;3.22,2.56,−1;5.3,1.95,+3" titolo="Les écarts à la moyenne ont une somme nulle si l’on conserve le signe de chacun"}

:::

## Médiane, mode et quartiles

:::definizione{#mediana titolo="Position centrale et valeur la plus fréquente"}
La **médiane** est trouvé en mettant en ordre les observations numériques. Si $N$ est impair, il s’agit de l’observation de rang $\dfrac{N+1}{2}$. Si $N$ est pair, c’est la moyenne des observations dans les positions $\dfrac N2$ et $\dfrac N2+1$. Chaque observation compte pour une position, y compris des répétitions. Un **mode** est une valeur ou une catégorie avec la plus haute fréquence. Lorsque deux valeurs partagent la fréquence la plus élevée, les deux sont des modes.
:::

:::esempio{titolo="Lire la médiane à partir des fréquences cumulées"}
Dans une distribution des scores $12$, les valeurs $4$, $6$ et $9$ ont des fréquences $3$, $4$ et $5$, respectivement. Les trois premières positions contiennent $4$. Les positions quatre à sept contiennent $6$, de sorte que les sixième et septième observations sont toutes les deux $6$. La médiane est $6$. Le mode est $9$, puisque $5$ est la fréquence la plus élevée, même si plus de la moitié des observations sont au plus $6$.
:::

:::definizione{#quartili titolo="Quartiles et interquartile"}
**Quartiles** spécifie les positions dans les données commandées. Pour au moins deux observations, une convention enseignée dans les écoles prend $Q_1$ comme médiane de la moitié inférieure et $Q_3$ comme médiane de la moitié supérieure. Lorsque $N$ est impair, exclure la médiane globale des deux moitiés. La différence $Q_3-Q_1$ est la **interquartile**. Il mesure la distance entre les deux quartiles. Lorsque les quartiles sont déterminés par des positions intérieures, changer d’extrême sans modifier leurs positions laisse l’image interquartile inchangée.
:::

:::esempio{titolo="Une valeur extrême augmente la moyenne"}
Pour les observations ordonnées $2,3,4,5,6$, la médiane est $4$ et les quartiles sont $\dfrac52$ et $\dfrac{11}{2}$. Le remplacement de $6$ par $36$ laisse la médiane à $4$, car la même observation occupe la position médiane. La somme augmente de $30$, donc la moyenne augmente de $\dfrac{30}{5}=6$, de $4$ à $10$. La médiane décrit le centre par position, tandis que la moyenne reflète également la distance entre les valeurs extrêmes.
:::

:::esempio{titolo="Cinq positions dans un terrain de boîte"}
Considérer les observations triées $1,2,4,4,6,8,9,12$. Leur médiane est $\dfrac{4+6}{2}=5$. En utilisant les médianes des deux moitiés, on obtient $Q_1=\dfrac{2+4}{2}=3$ et $Q_3=\dfrac{8+9}{2}=\dfrac{17}{2}$. Placez ces trois valeurs sur un axe. Dans le cas le plus simple, les segments extérieurs s’étendent jusqu’au minimum $1$ et au maximum $12$. La boîte a la largeur $\dfrac{17}{2}-3=\dfrac{11}{2}$, l’image interquartile. Sa droite intérieure marque la médiane. En comparaison, l’image complète est $12-1=11$.

::grafico{xmin=-0.45 xmax=14 ymin=-0.5 ymax=2.7 nomi="x," poligoni="3,0.65 8.5,0.65 8.5,1.65 3,1.65" linee="1,1.15 3,1.15;8.5,1.15 12,1.15;1,0.88 1,1.43;12,0.88 12,1.43;5,0.65 5,1.65" etichette="2.8,1.96,Q_1;4.8,1.96,Me;8.3,1.96,Q_3" titolo="La boîte s’exécute de $3$ à $\dfrac{17}{2}$ et la droite à l’intérieur marque la médiane $5$."}

:::

:::attenzione
Pour un nombre impair de points de données, certaines conventions incluent l’observation centrale dans les deux moitiés ou l’interpolation entre les positions adjacentes. Pour $1,3,7,11,15$, à l’exclusion de $7$ donne $Q_1=2$ et $Q_3=13$. Y compris il donne $Q_1=3$ et $Q_3=11$. Une convention différente peut donc changer l’image interquartile aussi bien. Lorsqu’une méthode est spécifiée, appliquer de façon cohérente aux deux moitiés.
:::

## Étendue et unités de mesure

:::definizione{#varianza titolo="Variance et écart type d’une série"}
Deux groupes peuvent avoir la même moyenne tout en différant dans la mesure où leurs observations se situent du centre. L’**écart** de la moyenne est $x_i-\bar x$. Les écarts signés s’élèvent à zéro, donc prenez la moyenne de leurs carrés pour mesurer l’écart. Pour décrire les observations enregistrées $N$, utilisez
$$
\sigma^2=\frac1N\sum_i(x_i-\bar x)^2,\qquad \sigma=\sqrt{\sigma^2}.
$$
Pour une table de fréquence, multipliez chaque écart au carré par la fréquence $n_i$. Si les mesures sont en centimètres, la variance est mesurée en centimètres carrés et l’écart type en centimètres. Le diviseur $N$ est utilisé ici parce que la variance décrit les données observées.
:::

::::teorema{#formula-varianza titolo="Moyenne des carrés et carré de la moyenne"}
Pour $N>0$, la variance peut également être calculée à partir de
$$
\sigma^2=\frac{1}{N}\sum_i x_i^2-\bar x^2.
$$
Cette formule est pratique lorsque la somme des observations et la somme de leurs carrés sont déjà connus.

:::dimostrazione
Élargir le carré de chaque déviation. Comme $\sum_i x_i=N\bar x$, le terme croisé devient $-2\bar x^2$ après division par $N$.
$$
\begin{aligned}
\sigma^2
&=\frac{\sum_i x_i^2}{N}
-\frac{2\bar x\sum_i x_i}{N}+\bar x^2\\[5pt]
&=\frac{\sum_i x_i^2}{N}-2\bar x^2+\bar x^2\\[5pt]
&=\frac{\sum_i x_i^2}{N}-\bar x^2 .
\end{aligned}
$$
:::
::::

:::esempio{titolo="Même centre et différentes spreads"}
Les données $2,4,6$ et $3,4,5$ ont toutes deux une moyenne $4$. Leurs écarts carrés sont respectivement de $4,0,4$ et $1,0,1$, de sorte que
$$
\sigma_A^2=\frac83,\qquad \sigma_B^2=\frac23.
$$
La variance de A est quatre fois celle de B, tandis que le rapport de leurs écarts types est $\sqrt{4}=2$. La racine carrée renvoie la mesure de la propagation à l’échelle des observations.
:::

## Changements d’unité et transformations affines<span id="changements-dunités-et-transformations-daffines"></span>

::::teorema{#trasformazioni titolo="Effets d’une transformation de l’affine"}
Si chaque observation devient $y_i=ax_i+b$, avec $a,b\in\mathbb R$, alors
$$
\bar y=a\bar x+b,\qquad \sigma_y^2=a^2\sigma_x^2,\qquad
\sigma_y=|a|\sigma_x.
$$
Le terme $b$ déplace les observations et la moyenne par le même montant. Le facteur $a$ multiplie les écarts, et sa valeur absolue multiplie les distances.

:::dimostrazione
Ajouter les équations $N$ $y_i=ax_i+b$ et diviser par $N$ pour obtenir la formule pour $\bar y$. Soustraire cette moyenne de $y_i$ pour trouver la nouvelle déviation.
$$
\begin{aligned}
y_i-\bar y
&=(ax_i+b)-(a\bar x+b)\\
&=a(x_i-\bar x).
\end{aligned}
$$
L’écart carré contient le facteur $a^2$. Ce facteur est commun à toutes les observations et peut donc être pris en dehors de la moyenne. L’écart type contient donc le facteur $\sqrt{a^2}=|a|$.
:::
::::

:::esempio{titolo="Conversion en centimètres"}
Un ensemble de longueurs a la moyenne $2{,}4\,\mathrm{m}$ et l’écart type $0{,}15\,\mathrm{m}$. Les valeurs numériques en centimètres sont obtenues avec $a=100$ et $b=0$. La nouvelle moyenne est $240\,\mathrm{cm}$ et l’écart type est $15\,\mathrm{cm}$. La valeur numérique de la variance varie de $0{,}0225$ à $225$ parce que son facteur de conversion est $100^2$.
:::

## Paires, covariance et corrélation

:::definizione{#covarianza titolo="Covariance et nuages de points"}
Lorsque deux mesures sont prises pour chaque unité, comme les heures d’entraînement et la distance parcourue, les observations sont de **paires** $(x_i,y_i)$. Dans un graphique de dispersion, chaque paire est un point et les droites $x=\bar x$ et $y=\bar y$ divisent le plan en quatre régions. Le produit des écarts est positif lorsque les deux valeurs sont supérieures à leurs moyennes respectives ou que les deux sont inférieures. Elle est négative dans les deux autres régions.

La **covariance** est la moyenne de ces produits. Son signe indique quelle contribution est plus importante.
$$
\operatorname{cov}(x,y)
=\frac1N\sum_i (x_i-\bar x)(y_i-\bar y).
$$
Si $\sigma_x$ et $\sigma_y$ sont positifs, la covariance divisée par leur produit donne le **coefficient de corrélation linéaire** $r$.
$$
r=\frac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y},
\qquad -1\le r\le 1.
$$
Le dénominateur a les mêmes unités que la covariance, donc $r$ est sans dimension. Les valeurs de $|r|$ proches de $1$ indiquent des points proches d’une relation linéaire. Si une variable est constante, le dénominateur est zéro et $r$ n’est pas défini.
:::

:::esempio{titolo="Signes des produits des écarts"}
Pour les paires $(1,1)$, $(2,4)$ et $(3,4)$, les moyennes sont $\bar x=2$ et $\bar y=3$. Les produits des écarts sont
$$
(1-2)(1-3)=2,\qquad
(2-2)(4-3)=0,\qquad
(3-2)(4-3)=1.
$$
La covariance est $\dfrac{2+0+1}{3}=1$. Les premier et troisième points contribuent positivement parce que leurs écarts ont le même signe. Au deuxième point, l’écart horizontal est nul, de sorte que la contribution est nulle.

::grafico{xmin=-0.4 xmax=4.4 ymin=-0.4 ymax=5.3 punti="1,1;2,4;3,4" asintoti="x=2;y=3" titolo="Les droites en pointillés passent par les moyennes des deux variables"}

:::

::::teorema{#limiti-correlazione titolo="Pourquoi la corrélation entre -1 et 1"}
Les quantités $u_i=\dfrac{x_i-\bar x}{\sigma_x}$ et $v_i=\dfrac{y_i-\bar y}{\sigma_y}$ mesurent les écarts en unités d’écart type. Par définition, le carré moyen de $u_i$ et le carré moyen de $v_i$ sont tous les deux égaux à $1$. La moyenne des produits $u_iv_i$ est $r$.

:::dimostrazione
Le carré moyen de $u_i-v_i$ est $2-2r$, alors que celui de $u_i+v_i$ est $2+2r$. Les deux moyens sont non négatifs, donc $r\le1$ et $r\ge-1$. Si $r=1$, la première moyenne est zéro, ce qui donne $u_i=v_i$ pour chaque $i$. Si $r=-1$, la deuxième moyenne est zéro et $u_i=-v_i$. Dans les deux cas, les paires sont exactement sur une droite.
:::
::::

:::attenzione
Une corrélation de zéro concerne la composante linéaire. Les paires $(-2,4)$, $(-1,1)$, $(0,0)$, $(1,1)$ et $(2,4)$ satisfont toutes à $y=x^2$. La moyenne de $x$ est nulle et les contributions à la covariance aux coordonnées horizontales opposées s’annulent, donc $r=0$.

::grafico{xmin=-2.6 xmax=2.7 ymin=-0.6 ymax=5.3 punti="-2,4;-1,1;0,0;1,1;2,4" titolo="Les points satisfont à $y=x^2$ et ont une corrélation linéaire nulle."}

:::

## Régression linéaire et résidus

::::teorema{#regressione titolo="Droite de régression de y en x"}
La droite de régression utilise $x$ pour prédire $y$. Pour une paire $(x_i,y_i)$, la prédiction est $\hat y_i=mx_i+q$ et la **résiduel** est $e_i=y_i-\hat y_i$. Le critère des moindres carrés sélectionne la droite qui minimise la somme $\sum_i e_i^2$. Si $\sigma_x^2>0$, ses coefficients sont
$$
m=\frac{\operatorname{cov}(x,y)}{\sigma_x^2},\qquad
q=\bar y-m\bar x.
$$
L’équation de $q$ implique que la droite passe par le point des moyennes $(\bar x,\bar y)$.

:::dimostrazione
Pour une pente fixe $m$, recherchez la valeur de $q$ qui minimise les différences carrées entre $y_i-mx_i$ et $q$. Leur somme est réduite au minimum lorsque $q$ est égal à leur moyenne $\bar y-m\bar x$. En effet, pour les nombres $u_i$ avec la moyenne $\bar u$,
$$
\sum_i(u_i-q)^2=\sum_i(u_i-\bar u)^2+N(\bar u-q)^2 ,
$$
parce que le terme croisé contient $\sum_i(u_i-\bar u)=0$. La substitution de $q=\bar y-m\bar x$ donne le $(y_i-\bar y)-m(x_i-\bar x)$ résiduel. La moyenne de son carré est
$$
\sigma_y^2-2m\operatorname{cov}(x,y)+m^2\sigma_x^2 .
$$
Il s’agit d’une parabole dans $m$ avec un coefficient quadratique positif. Son sommet a une coordonnée horizontale $\dfrac{\operatorname{cov}(x,y)}{\sigma_x^2}$, ce qui donne le minimum.
:::
::::

:::esempio{titolo="Une prédiction et ses résidus"}
Retour aux paires $(1,1)$, $(2,4)$ et $(3,4)$. Ici $\sigma_x^2=\dfrac{1+0+1}{3}=\dfrac23$ et $\operatorname{cov}(x,y)=1$. Les coefficients et les résidus pour le point médian sont :
$$
\begin{aligned}
m&=\frac{1}{\dfrac23}=\frac32,\\[5pt]
q&=3-\frac32\cdot 2=0,\\[5pt]
e_2&=4-\frac32\cdot 2=1.
\end{aligned}
$$
À $x=2$, la droite prédit $3$, alors que la valeur observée est $4$. Le résidu est positif parce que le point se trouve à une unité au-dessus de la droite.

::grafico{f="1.5*x" xmin=-0.4 xmax=4.4 ymin=-0.4 ymax=5.5 punti="1,1;2,4;3,4" segmenti="2,3,2,4" titolo="Le segment vertical à $x=2$ mesure le $e_2=1$ résiduel."}

:::

## Interprétation du modèle

:::osservazione{#lettura titolo="L’étendue observée et les facteurs communs"}
Une prédiction pour une entrée entre les valeurs d’entrée les plus petites et les plus grandes observées est un **interpolation**. Une prédiction à l’extérieur de cette image est un **extrapolation**. Les deux utilisent la même équation, mais l’extrapolation suppose que la relation observée dépasse les données.

La covariance et la corrélation sont symétriques lorsque $x$ et $y$ sont échangés. La régression de $y$ sur $x$ minimise la somme des résidus verticaux carrés. Après avoir interchangé les variables, la nouvelle régression minimise la somme des résidus carrés le long de l’axe horizontal de la courbe d’origine.
:::

:::esempio{titolo="Prédiction à l’intérieur et au-delà des données"}
Une expérience hypothétique utilise des temps de chauffage entre $2$ et $8$ minutes. Un modèle linéaire prédit une augmentation de température de $3\,\mathrm{^\circ C}$ par minute. L’appliquer à $5$ minutes est une interpolation. A $40$ minutes, c’est l’extrapolation, puisque l’expérience se termine à $8$ minutes. Une limite physique ou un règlement automatique peut modifier la pente au-delà de l’image mesurée.
:::

:::esempio{titolo="Une nouvelle observation change la pente"}
Les points $(1,2)$, $(2,3)$ et $(3,4)$ se trouvent sur $y=x+1$, de sorte que la régression sur ces trois points a la pente $1$. Ajouter la paire $(8,0)$. La coordination moyenne des x est maintenant $\dfrac72$ et la coordination moyenne des y est $\dfrac94$. La moyenne des produits $x_iy_i$ est $\dfrac{2+6+12+0}{4}=5$. L’élargissement du produit des écarts montre que la covariance est la moyenne des produits moins le produit des moyens.

$$
\begin{aligned}
\operatorname{cov}(x,y)
&=5-\frac72\cdot\frac94=-\frac{23}{8},\\[4pt]
\sigma_x^2&=\frac{1+4+9+64}{4}-\left(\frac72\right)^2=\frac{29}{4},\\[4pt]
m&=\frac{-\dfrac{23}{8}}{\dfrac{29}{4}}=-\frac{23}{58},\\[4pt]
q&=\frac94+\frac{23}{58}\cdot\frac72=\frac{211}{58}.
\end{aligned}
$$

La nouvelle pente est négative. La coordonnée x $8$ est loin du groupe original et la coordonnée y correspondante est faible, de sorte que le produit de ses écarts est négatif et grand en valeur absolue. Avant d’interpréter la pente, il est donc utile de vérifier si une observation a un effet marqué et de déterminer comment elle a été mesurée.

::grafico{f="x+1;(-23*x+211)/58" xmin=-0.4 xmax=9 ymin=-0.55 ymax=6 punti="1,2;2,3;3,4;8,0,pieno,P" legenda="y=x+1;y=-\dfrac{23}{58}x+\dfrac{211}{58}" titolo="La trait plein correspond aux trois premiers points. La droite en tirets utilise également $P$."}

:::

:::attenzione
Une association observée seule laisse ouverte la question de la causalité. Un stand peut vendre plus de glaces les jours où plus de personnes visitent la piscine. Les journées plus chaudes peuvent augmenter à la fois les visites et les ventes, de sorte que les deux séries peuvent augmenter ensemble même si les visites n’ont aucun effet sur les décisions d’achat. L’évaluation de l’association exige de connaître le contexte dans lequel les données ont été recueillies.
:::

:::esempio{titolo="Résidus à motif reconnaissable"}
La droite de régression pour les points $(1,6)$, $(2,4)$, $(3,6)$ et $(4,12)$ est $\hat y=2x+2$. Leurs résidus sont $2,-2,-2,2$. Leur somme est nulle, et les pondérer par les coordonnées x donne également $1\cdot2+2(-2)+3(-2)+4\cdot2=0$. Les deux équations confirment l’équilibre vertical et l’équilibre associé à la pente. Dans la courbe résiduelle, cependant, les points extérieurs sont au-dessus de zéro et les deux points médians au-dessous. La réponse est sous-estimée aux extrémités et surestimée au milieu. Un tel modèle suggère de vérifier si un modèle incurvé décrit mieux la relation.

::grafico{xmin=-0.5 xmax=5 ymin=-3.5 ymax=3.75 nomi="x,résiduel" punti="1,2;2,-2;3,-2;4,2" segmenti="1,0,1,2;2,0,2,-2;3,0,3,-2;4,0,4,2" titolo="Les résidus positifs aux extrémités et négatifs au milieu annulent, mais montrent un schéma systématique."}

:::
