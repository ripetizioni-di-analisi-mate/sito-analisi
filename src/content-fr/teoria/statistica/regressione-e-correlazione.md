---
titolo: "Régression linéaire et corrélation"
sommario: "Ajuster une droite par la méthode des moindres carrés à partir de données appariées. Étudier les résidus et la corrélation et construire des intervalles pour la pente, la réponse moyenne et la prédiction d’une nouvelle observation."
---

Dans un atelier, on relève pour cinq pièces l’épaisseur du matériau en millimètres et le temps de découpe en secondes. À partir de ces données, on cherche à déterminer de combien de secondes le temps de découpe augmente en moyenne par millimètre d’épaisseur supplémentaire et quel temps prévoir pour une épaisseur donnée. Ce chapitre détermine la droite qui passe au plus près des points de coordonnées (épaisseur, temps). Pour les cinq pièces de l’exemple suivi tout au long du chapitre, cette droite a pour équation $\hat y=1.3+0.9x$. Chaque millimètre supplémentaire augmente donc le temps de découpe de $0.9$ secondes en moyenne. On calcule ensuite deux nombres qui indiquent à quel point les observations se rapprochent de cette droite, le coefficient de détermination $R^2=0.81$ et le coefficient de corrélation $r=0.9$.

Les cinq pièces constituent un échantillon. Cinq autres pièces donneraient une pente différente de $0.9$. La seconde partie du chapitre traite donc des questions d’inférence statistique. On construit un intervalle pour la pente dans la population, puis on teste si les données suffisent pour conclure que le temps dépend réellement de l’épaisseur. Enfin, on détermine l’intervalle dans lequel le temps de découpe d’une nouvelle pièce se situera avec une probabilité donnée.

Le chapitre utilise la moyenne et l’écart type du chapitre 2. La pente calculée à partir des données correspond à la pente $\dfrac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)}$ de la droite de régression pour deux variables aléatoires, et la corrélation $r$ correspond au coefficient $\rho$, tous deux observés au chapitre 7. La partie sur l’inférence utilise la loi normale du chapitre 6, les lois du khi-deux et de Student du chapitre 8, les intervalles de confiance du chapitre 10 et les tests du chapitre 11. C’est le dernier chapitre du cours, et il s’applique à une ligne les outils que les chapitres 8 à 11 construits pour une seule moyenne.

## Données appariées et nuages de points

:::definizione{#dati titolo="Données appariées"}
Dans un atelier, l’épaisseur du matériau et le temps nécessaire pour le couper sont enregistrés pour chaque pièce. Chaque pièce fournit donc deux mesures, et les données de ce type sont appelées **données appariées**. Soit $(x_i,y_i)$ indique la paire observée sur l’unité $i$, avec $i=1,\ldots,n$ ; pour la pièce $i$, $x_i$ est l’épaisseur et $y_i$ le temps.

Le **régression** de $y$ sur $x$ recherche une fonction de $x$, dans ce chapitre une ligne, qui donne la valeur moyenne de $y$ pour chaque valeur de $x$. Dans l’atelier, la ligne donne le temps moyen de coupe pour chaque épaisseur. La variable $x$, à partir de laquelle nous commençons, est appelée le prédicteur ; la variable $y$, que nous voulons prédire, est appelée la réponse. Dans l’exemple, le prédicteur est l’épaisseur et la réponse est le temps.

Dans un **scatterplot**, chaque paire est représentée par un point dans le plan, avec $x_i$ sur l’axe horizontal et $y_i$ sur l’axe vertical. Il y a une association positive entre $x$ et $y$ lorsque les coordonnées verticales ont tendance à augmenter au fur et à mesure que nous passons à travers les points de gauche à droite ; il y a une association négative lorsqu’elles ont tendance à diminuer. La spreadplot est utilisée pour trois vérifications avant tout calcul.

- Si les points se trouvent autour d’une ligne, une ligne décrit bien comment la réponse varie en moyenne.
- S’ils se trouvent autour d’une courbe, une ligne décrit mal la relation.
- Si la hauteur du nuage point est similaire à toutes les valeurs prédictives, la propagation de la réponse autour de sa moyenne est approximativement constante.
:::

:::esempio{titolo="Lecture de cinq observations"}
Pour les paires $(1,2)$, $(2,3)$, $(3,5)$, $(4,4)$ et $(5,6)$, la dernière réponse est plus élevée que la première, donc l’association est positive. Entre $x=3$ et $x=4$ la réponse tombe de $5$ à $4$, donc l’augmentation tient pour les points dans leur ensemble et non pour chaque paire de points voisins. Une ligne décrit la tendance moyenne et laisse une distance verticale à chaque observation.

::grafico{xmin=-0.4 xmax=6 ymin=-0.5 ymax=7.5 punti="1,2;2,3;3,5;4,4;5,6" titolo="Nuage de points des cinq couples observés"}
:::

:::attenzione
Trier les deux colonnes séparément les mesures de différentes unités. Par exemple, les paires $(1,5)$, $(2,3)$ et $(3,1)$ montrent une relation décroissante. Le tri des coordonnées verticales donne $(1,1)$, $(2,3)$ et $(3,5)$, et l’association devient de plus en plus forte. Les moyennes et les variances des colonnes individuelles sont inchangées car chaque colonne contient les mêmes nombres. Seule la façon dont ces numéros sont appariés a changé.
:::

:::definizione{#somme-centrate titolo="Sommes centrées"}
Pour les cinq observations de l’exemple, les moyennes sont $\bar x=\dfrac{1+2+3+4+5}{5}=3$ et $\bar y=\dfrac{2+3+5+4+6}{5}=4$. La soustraction des moyens donne les écarts
$$
\begin{aligned}
x_i-\bar x&\colon\ -2,\ -1,\ 0,\ 1,\ 2,\\[6pt]
y_i-\bar y&\colon\ -2,\ -1,\ 1,\ 0,\ 2.
\end{aligned}
$$
La somme des écarts carrés des valeurs prédictives est $4+1+0+1+4=10$, et la même pour les réponses. La somme des produits des écarts, paire par paire, est $4+1+0+0+4=9$.

En général, laissez $\bar x$ et $\bar y$ indiquer les moyennes des coordonnées horizontales et verticales, et appelez les différences $x_i-\bar x$ et $y_i-\bar y$ déviations centrées. Définir le **des sommes centrées**
$$
\begin{aligned}
S_{xx}&=\sum_{i=1}^n(x_i-\bar x)^2,\\[6pt]
S_{yy}&=\sum_{i=1}^n(y_i-\bar y)^2,\\[6pt]
S_{xy}&=\sum_{i=1}^n(x_i-\bar x)(y_i-\bar y).
\end{aligned}
$$
Pour les cinq observations, $S_{xx}=S_{yy}=10$ et $S_{xy}=9$.

Les deux premières sommes mesurent l’écart de chaque variable autour de sa moyenne : divisée par $n-1$, elles donnent les variances corrigées du chapitre 2. Dans le troisième cas, deux écarts du même signe contribuent à un terme positif, tandis que les signes opposés donnent un terme négatif. Par conséquent, $S_{xy}>0$ lorsque les paires avec les deux mesures au-dessus de la moyenne ou les deux au-dessous prédominent, comme cela se produit dans une association positive. Divisé par $n-1$, $S_{xy}$ donne la covariance de l’échantillon, qui est égale à $\dfrac{9}{4}=2.25$ pour les cinq observations. Les trois sommes sont utilisées pour calculer la pente de la ligne, le coefficient $R^2$ et la corrélation $r$ du présent chapitre.

::grafico{xmin=-2.7 xmax=2.7 ymin=-2.7 ymax=2.7 nomi="u,v" punti="-2,-2;-1,-1;0,1;1,0;2,2" titolo="Emplacement des déviations centrées u et v. À ces trois points des axes, les écarts ont le même signe et contribuent 4, 1 et 4."}
:::

:::osservazione
Compte tenu des totaux $\sum_i x_i$, $\sum_i y_i$ et $\sum_i x_i y_i$, on peut calculer $S_{xy}$ sans écrire les écarts, en utilisant la formule
$$
S_{xy}=\sum_{i=1}^n x_i y_i-n\bar x\bar y.
$$
La formule suivante est utilisée en élargissant le produit et en utilisant les méthodes $\sum_i x_i=n\bar x$ et $\sum_i y_i=n\bar y$ :
$$
\begin{aligned}
S_{xy}&=\sum_i x_iy_i-\bar y\sum_i x_i-\bar x\sum_i y_i+n\bar x\bar y\\[6pt]
&=\sum_i x_iy_i-n\bar x\bar y-n\bar x\bar y+n\bar x\bar y\\[6pt]
&=\sum_i x_iy_i-n\bar x\bar y.
\end{aligned}
$$
Pour les cinq observations, $\sum_i x_iy_i=2+6+15+16+30=69$, donc $S_{xy}=69-5\cdot3\cdot4=9$. Le paramètre $y_i=x_i$ donne $S_{xx}=\sum_i x_i^2-n\bar x^2$.

Lorsque les mesures sont très grandes et rapprochées, le calcul des écarts est plus sûr. Pour les valeurs prédictives $1\,000\,001$, $1\,000\,002$ et $1\,000\,003$, les nombres $\sum_i x_i^2=3\,000\,012\,000\,014$ et $n\bar x^2=3\,000\,012\,000\,012$ deviennent égaux sur une calculatrice à dix chiffres, ce qui donne donc $S_{xx}=0$, alors que les écarts $-1$, $0$, $1$ donnent $S_{xx}=2$.
:::

## Droite des moindres carrés

:::definizione{#criterio-minimi-quadrati titolo="Le critère des moindres carrés"}
Considérer la ligne $y=1+x$ pour les cinq observations. Aux valeurs prédictives $1,2,3,4,5$ la ligne donne les valeurs $2,3,4,5,6$, alors que les réponses observées sont $2,3,5,4,6$. Les écarts verticaux, c’est-à-dire la réponse observée moins la valeur de la ligne, sont $0$, $0$, $1$, $-1$, $0$, et la somme de leurs carrés est $2$. Une autre ligne donne une somme différente, et nous cherchons la ligne pour laquelle cette somme est la plus petite possible.

En général, pour la ligne $a+bx$, écrivez $a$ pour l’ordonnée à l’origine et $b$ pour la pente. À la valeur de prédiction $i$, la ligne donne $a+bx_i$, de sorte que l’écart vertical par rapport à l’observation est $y_i-a-bx_i$. Le critère **moins de carrés** choisit $a$ et $b$ pour minimiser la somme
$$
Q(a,b)=\sum_{i=1}^n(y_i-a-bx_i)^2.
$$
Le passage au carré donne des contributions positives par rapport aux écarts de signes opposés : deux écarts $-2$ et $2$ contribuent $4+4=8$, tandis que leur somme sans carrés serait $0$.

L’écart est mesuré verticalement, c’est-à-dire le long de la réponse. Si l’on échange le prédicteur et la réponse, les écarts deviennent horizontaux et le problème de minimisation change, de sorte que la ligne trouvée change aussi.
:::

::::teorema{#retta titolo="Droite des moindres carrés avec terme constant"}
Considérer les paires de $n\ge 2$ avec $S_{xx}>0$, c’est-à-dire avec au moins deux valeurs prédictives différentes. Le minimum de $Q(a,b)$ est unique et se produit à
$$
b=\frac{S_{xy}}{S_{xx}},
\qquad
a=\bar y-b\bar x.
$$
Écrire $\hat y(x)=a+bx$ (lire « y hat ») pour la **Valeur adaptée** à toute valeur de prédicteur $x$, c’est-à-dire la valeur que la ligne ajustée donne à cette valeur de prédicteur. La ligne passe par le point des moyens $(\bar x,\bar y)$ parce que le remplacement de $\bar x$ donne $\hat y(\bar x)=\bar y-b\bar x+b\bar x=\bar y$.

:::dimostrazione
L’idée est d’écrire $Q$ comme la somme d’un terme contenant l’ordonnée à l’origine et un polynôme quadratique dans la seule pente. Chaque écart se divise comme suit :
$$
y_i-a-bx_i=\big[(y_i-\bar y)-b(x_i-\bar x)\big]+(\bar y-a-b\bar x).
$$
La première partie est nulle sur $i$, car $\sum_i(y_i-\bar y)=n\bar y-n\bar y=0$ et de la même manière $\sum_i(x_i-\bar x)=0$. La deuxième partie ne dépend pas de $i$. Élargir le carré et résumer sur $i$, le terme croisé est égal à $2(\bar y-a-b\bar x)$ fois la somme de la première partie, donc il est zéro. Ce qui reste est
$$
\begin{aligned}
Q(a,b)&=\sum_i\big[(y_i-\bar y)-b(x_i-\bar x)\big]^2+n(\bar y-a-b\bar x)^2\\[6pt]
&=S_{yy}-2bS_{xy}+b^2S_{xx}+n(\bar y-a-b\bar x)^2.
\end{aligned}
$$
Le terme $n(\bar y-a-b\bar x)^2$ est non négatif et n’est nul que pour $a=\bar y-b\bar x$. Le $S_{xx}b^2-2S_{xy}b+S_{yy}$ quadrimatique a le coefficient $S_{xx}>0$ de tête, donc c’est une parabole à ouverture ascendante avec un minimum unique au sommet $b=\dfrac{S_{xy}}{S_{xx}}$. Par conséquent, $Q$ est plus petit lorsque le quadratique est à son sommet et, en même temps, le premier terme est zéro, c’est-à-dire pour la paire dans l’énoncé. Pour toute autre paire, soit le quadratique dépasse son minimum, soit le premier terme est positif, donc le minimum est unique.

Le point minimum satisfait à deux équations utilisées pour étudier les résidus. Avec la pente fixée, $Q$ est un quadratique dans l’ordonnée à l’origine, et au minimum sa dérivée par rapport à $a$ est zéro ; avec l’ordonnée à l’origine fixée, les mêmes positions pour la dérivée par rapport à $b$. Les dérivées calculés en tenant l’autre lettre fixée sont $-2\sum_i(y_i-a-bx_i)$ et $-2\sum_i x_i(y_i-a-bx_i)$. Les deux conditions sont appelées les **équations normales** :
$$
\begin{cases}
\sum_i(y_i-a-bx_i)=0,\\
\sum_i x_i(y_i-a-bx_i)=0.
\end{cases}
$$
:::
::::

:::esempio{titolo="Pente, ordonnée à l’origine et unités"}
Pour les cinq observations avec $\bar x=3$, $\bar y=4$, $S_{xx}=10$ et $S_{xy}=9$, nous obtenons
$$
\begin{aligned}
b&=\frac{9}{10}=0.9,\\[6pt]
a&=4-0.9\cdot3=1.3,\\[6pt]
\hat y(x)&=1.3+0.9x.
\end{aligned}
$$
Si $x$ est mesuré en millimètres et $y$ en secondes, la pente est mesurée en secondes par millimètre : un millimètre d’épaisseur supplémentaire correspond à un temps estimé plus long que $0.9\,\mathrm{s}$. L’ordonnée à l’origine est mesurée en secondes et est la valeur ajustée à $x=0$, c’est-à-dire $1.3\,\mathrm{s}$. Les épaisseurs observées, cependant, varient de $1$ à $5\,\mathrm{mm}$, de sorte que $1.3\,\mathrm{s}$ est le temps de coupe d’un morceau d’épaisseur zéro seulement si la ligne reste valide jusqu’à $x=0$, en dehors des valeurs prédictives observées.
:::

:::osservazione
Dans la régression de $x$ sur $y$, le prédicteur devient $y$, donc la pente est $\dfrac{S_{xy}}{S_{yy}}$, si $S_{yy}>0$. Par exemple, avec $S_{xx}=20$, $S_{yy}=45$ et $S_{xy}=18$, les deux pentes sont
$$
\frac{S_{xy}}{S_{xx}}=\frac{18}{20}=0.9,\qquad \frac{S_{xy}}{S_{yy}}=\frac{18}{45}=0.4.
$$
Le fait de résoudre la ligne de $y$ sur $x$ pour $x$ donnerait plutôt la pente $\dfrac{1}{0.9}\approx1.11$, qui diffère de $0.4$. La différence reflète les écarts qui sont minimisés. Dans la régression de $y$ sur $x$, nous mesurons les écarts en $y$ à $x$ fixe ; dans la régression de $x$ sur $y$, nous mesurons les écarts en $x$ à $y$ fixe.
:::

## Résidus et qualité de l’ajustement

:::definizione{#residui titolo="Valeurs ajustées et résidus"}
La **Valeur adaptée** à l’observation du prédicteur $i$ est $\hat y_i=a+bx_i$. La **résiduel** est la différence $e_i=y_i-\hat y_i$ entre la réponse observée et la valeur ajustée. Il est positif lorsque le point observé est au-dessus de la ligne et négatif lorsqu’il est au-dessous.

La première équation normale est $\sum_i(y_i-a-bx_i)=0$, c’est-à-dire $\sum_i e_i=0$ ; la seconde est $\sum_i x_i e_i=0$. La première donne $\sum_i\hat y_i=\sum_i y_i-\sum_i e_i=\sum_i y_i$, de sorte que la moyenne des valeurs ajustées est égale à la moyenne $\bar y$ des réponses observées. Les deux sommes zéro vérifient également les calculs : si les résidus calculés ne se résument pas à zéro, la ligne contient une erreur.
:::

:::esempio{titolo="Écart vertical à la droite"}
Pour la ligne $\hat y(x)=1.3+0.9x$, la valeur ajustée à $4$ est $1.3+3.6=4.9$. La réponse observée est $4$, donc le résidu est $4-4.9=-0.9$. À $3$, la valeur ajustée est $4$ et la réponse observée est $5$, de sorte que le résidu est égal à $1$. Les segments en tirets de la figure représentent ces deux différences verticales.

Pour les cinq observations, les valeurs ajustées sont $2.2$, $3.1$, $4$, $4.9$, $5.8$, et les valeurs résiduelles sont $-0.2$, $-0.1$, $1$, $-0.9$, $0.2$. Leur somme est $0$, et aussi $\sum_i x_ie_i=-0.2-0.2+3-3.6+1=0$. La somme des résidus carrés est inférieure de $0.04+0.01+1+0.81+0.04=1.9$ à la valeur $2$ de la ligne $y=1+x$.

::grafico{f="1.3+0.9*x" xmin=-0.4 xmax=6 ymin=-0.5 ymax=7.5 punti="1,2;2,3;3,5;4,4;5,6" segmenti="3,4,3,5;4,4,4,4.9" legenda="\hat y=1.3+0.9x" titolo="Écarts de ligne et de verticale aux valeurs prédictives 3 et 4"}
:::

::::teorema{#scomposizione-regressione titolo="Décomposition de la variabilité"}
Pour les cinq observations, la ligne horizontale $y=\bar y=4$, qui donne à chaque pièce le temps moyen, laisse des déviations avec la somme des carrés $S_{yy}=10$. La ligne la moins carrée laisse des résidus avec la somme des carrés $1.9$. La différence $10-1.9=8.1$ est la partie de la variabilité que la ligne attribue au changement d’épaisseur.

Pour une droite des moindres carrés avec terme constant et $S_{xx}>0$, posons
- $SST=\sum_i(y_i-\bar y)^2=S_{yy}$ indique la somme totale des carrés ;
- $SSR=\sum_i(\hat y_i-\bar y)^2$ indique la somme de régression des carrés ;
- $SSE=\sum_i e_i^2$ indique la somme résiduelle (erreur) des carrés.

Alors
$$
SST=SSR+SSE,\qquad SSR=b^2S_{xx}.
$$
Pour les cinq observations, $SSR=0.9^2\cdot10=8.1$ et $10=8.1+1.9$.

:::dimostrazione
Comme $a=\bar y-b\bar x$, la valeur ajustée peut être écrite $\hat y_i=\bar y+b(x_i-\bar x)$, donc $\hat y_i-\bar y=b(x_i-\bar x)$. Le passage au carré et le summing donnent $SSR=b^2S_{xx}$.

Chaque déviation par rapport à la moyenne peut être écrite sous la forme de $y_i-\bar y=(\hat y_i-\bar y)+e_i$. L’élargissement du carré et le sommement sur $i$ donne $SSR$, $SSE$ et le terme croisé $2\sum_i(\hat y_i-\bar y)e_i$. Substituant $\hat y_i-\bar y=b(x_i-\bar x)$, le terme croisé est
$$
2b\left(\sum_i x_i e_i-\bar x\sum_i e_i\right)=0,
$$
parce que les deux sommes disparaissent par les équations normales. Par conséquent, il ne reste que $SSR$ et $SSE$.
:::
::::

:::definizione{#coefficiente-determinazione titolo="Coefficient de détermination"}
Pour les cinq observations, la somme totale des carrés est $SST=10$, et la ligne en attribue $SSR=8.1$ à l’épaisseur, c’est-à-dire une fraction $\dfrac{8.1}{10}=0.81$.

Si $SST>0$, le **coefficient de détermination** est
$$
R^2=\frac{SSR}{SST}=1-\frac{SSE}{SST}.
$$
Avec une interceptation et un ajustement des moindres carrés, $SSR$ et $SSE$ sont non négatifs et ajoutent jusqu’à $SST$, donc $R^2$ se trouve dans $[0,1]$. La valeur $R^2=1$ se produit lorsque tous les résidus sont nuls, c’est-à-dire lorsque les points sont situés sur une ligne ; la valeur $R^2=0$ se produit lorsque $b=0$ et la ligne des moindres carrés sont horizontaux.

La condition $SST>0$ exclut le cas où toutes les réponses sont égales. Si toutes les réponses sont égales à $5$, alors $SST=0$ et le rapport ont un dénominateur zéro, même si la ligne horizontale $y=5$ passe par chaque point.
:::

:::attenzione
La valeur $0.81$ est une fraction d’une somme de carrés, et elle ne dit pas combien de prédictions se rapprochent des observations. Pour les cinq observations, les résidus sont $-0.2$, $-0.1$, $1$, $-0.9$, $0.2$, de sorte que les valeurs ajustées dans la moitié du temps observé sont $3$ sur $5$, c’est-à-dire $60\%$. Ce pourcentage est obtenu en comptant les résidus qui atteignent le seuil ; $R^2$ ne le fournit pas.
:::

## Corrélation de Pearson

:::definizione{#pearson titolo="Coefficient de corrélation de Pearson"}
La somme $S_{xy}$ dépend des unités de mesure. Pour les cinq observations, $S_{xy}=9$ avec l’épaisseur en millimètres ; avec l’épaisseur en centimètres, les écarts des valeurs prédictives sont divisés par $10$ et $S_{xy}=0.9$, même si les morceaux sont les mêmes. Pour obtenir un nombre qui ne dépend pas des unités, divisez $S_{xy}$ par $\sqrt{S_{xx}S_{yy}}$, qui change avec les unités de la même manière : en millimètres $\dfrac{9}{\sqrt{10\cdot10}}=0.9$, en centimètres $\dfrac{0.9}{\sqrt{0.1\cdot10}}=0.9$.

Lorsque $S_{xx}>0$ et $S_{yy}>0$, l’**échantillon coefficient de corrélation Pearson** est
$$
r=\frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}.
$$
Le nombre $r$ est un nombre pur, sans unités. Son signe est celui de $S_{xy}$, donc il est d’accord avec le signe de la pente de la ligne de $y$ sur $x$. La régression attribue des rôles distincts à la réponse et au prédicteur, alors que la formule de $r$ ne change pas lorsque $x$ et $y$ sont échangés. Le coefficient $r$ calculé à partir de données correspond au coefficient $\rho$ défini au chapitre 7 pour deux variables aléatoires.

Le théorème suivant montre que $-1\le r\le1$ et que $|r|=1$ lorsque les points sont sur une ligne. Une valeur de $r$ proche de $1$ ne dit pas laquelle des deux variables affecte l’autre. Dans les données recueillies sans fixer le prédicteur, $x$ et $y$ augmentent ensemble même lorsque ni l’autre ni l’autre ne sont affectés et que les deux dépendent d’une troisième variable.
:::

::::teorema{#pearson-determinazione titolo="Corrélation et coefficient de détermination"}
Pour les données avec $S_{xx}>0$ et $S_{yy}>0$, la régression linéaire simple avec une intercepte donne $R^2=r^2$. Il s’ensuit que $|r|\le 1$ et
$$
|S_{xy}|\le\sqrt{S_{xx}S_{yy}}.
$$
Deux ensembles de données avec $r=0.9$ et $r=-0.9$ ont tous deux $R^2=0.81$, car $R^2$ est un carré ; seul le signe de $r$ indique si la ligne monte ou tombe.

:::dimostrazione
Par le théorème sur la variabilité de décomposition, $SSR=b^2S_{xx}$, et en outre $SST=S_{yy}$. Substituer $b=\dfrac{S_{xy}}{S_{xx}}$ à la formule de $R^2$ donne
$$
R^2=\frac{b^2S_{xx}}{S_{yy}}
=\frac{S_{xy}^2}{S_{xx}^2}\cdot\frac{S_{xx}}{S_{yy}}
=\frac{S_{xy}^2}{S_{xx}S_{yy}}
=r^2.
$$
Comme $R^2\le 1$, nous avons $r^2\le1$, c’est-à-dire $|r|\le 1$ ; le fait de multiplier $|r|\le1$ par $\sqrt{S_{xx}S_{yy}}>0$ donne l’inégalité pour $|S_{xy}|$. Si $|r|=1$, alors $R^2=1$ et $SSE=0$, tous les résidus sont nuls et les points sont exactement sur la ligne.
:::
::::

:::osservazione
L’ajout d’une constante à toutes les valeurs prédictives, par exemple de $x$ à $x+100$, augmente également leur moyenne de $100$, de sorte que les écarts par rapport à la moyenne sont inchangés et $r$ inchangés. Multiplier les valeurs de l’indicateur par une constante positive $c$ multiplie les écarts et $S_{xy}$ par $c$, tandis que $S_{xx}$ est multiplié par $c^2$. Le dénominateur $\sqrt{S_{xx}S_{yy}}$ est donc multiplié par $c$, et le facteur s’annule dans le rapport. Pour $c<0$, le dénominateur est multiplié par $|c|=-c$ et le numérateur par $c$, donc le signe de $r$ se retourne. La conversion des compteurs en centimètres multiplie les valeurs prédictives par $100$ : elle laisse $r$ inchangé et divise la pente par $100$, ce qui devient un changement par centimètre.
:::

:::osservazione
Normaliser une variable signifie soustraire sa moyenne et la diviser par l’écart type corrigé de l’échantillon du chapitre 2, $s_x=\sqrt{\dfrac{S_{xx}}{n-1}}$. Les valeurs prédictives normalisées $u_i=\dfrac{x_i-\bar x}{s_x}$ ont une moyenne de zéro et de somme des carrés $\dfrac{S_{xx}}{s_x^2}=n-1$ ; il en va de même pour les réponses normalisées $v_i$. Dans la régression de $v$ sur $u$, l’ordonnée à l’origine est donc nulle parce que les deux moyennes sont nulles et la pente est
$$
\frac{\sum_i u_iv_i}{\sum_i u_i^2}=\frac{\dfrac{S_{xy}}{s_xs_y}}{n-1}.
$$
Le dénominateur de Pearson calculé sur les variables normalisées est $\sqrt{(n-1)(n-1)}=n-1$, le même que pour la pente, de sorte que la pente normalisée est $r$. Si $r=0.6$, une augmentation d’un écart type dans le prédicteur correspond à une augmentation des écarts types $0.6$ dans la réponse adaptée.
:::

:::attenzione
Les trois points $(-1,1)$, $(0,0)$ et $(1,1)$ ont $\bar x=0$ et $\bar y=\dfrac23$, donc $S_{xy}=(-1)\cdot\dfrac13+0+1\cdot\dfrac13=0$ et $r=0$. Le prédicteur détermine toujours la réponse par $y=x^2$. Un coefficient zéro indique qu’il n’y a pas d’association linéaire, c’est-à-dire que la ligne des moindres carrés est horizontale ; reconnaître une relation courbe nécessite la dispersion. Comme $b=0$, la ligne la moins carrée est la ligne horizontale $\hat y=\bar y=\dfrac23$.

::grafico{f="x^2;2/3" xmin=-1.8 xmax=1.8 ymin=-0.4 ymax=2.2 punti="-1,1;0,0;1,1" legenda="y=x^2;\hat y=\frac{2}{3}" titolo="Les trois points sont situés sur la parabole $y=x^2$, mais la ligne la moins carrée est horizontale et $r=0$."}
:::

## Modèle linéaire et inférence sur la pente

:::definizione{#modello-lineare titolo="Modèle linéaire avec erreurs indépendantes"}
Si l’atelier coupe trois pièces de la même épaisseur, $3\,\mathrm{mm}$, les temps ne sont pas égaux : par exemple $4.1$, $3.8$ et $4.4$ secondes. À l’épaisseur fixe, le temps est donc une variable aléatoire qui varie autour d’un temps moyen ; le temps moyen change avec l’épaisseur. L’épaisseur, par contre, est choisie avant la coupe et n’est pas aléatoire : les valeurs prédictives sont censées être fixées.

Dans le **modèle linéaire simple** avec des valeurs prédictives fixes, les nombres $x_1,\ldots,x_n$ sont connus et la réponse $Y_i$ est une variable aléatoire qui satisfait
$$
Y_i=\alpha+\beta x_i+\varepsilon_i.
$$
Les paramètres $\alpha$ et $\beta$ (lisez alpha et bêta) sont l’ordonnée à l’origine et la pente de la ligne de réponse moyenne de la population, qui est inconnue. L’erreur $\varepsilon_i$ (lisez epsilon) est l’écart de $Y_i$ par rapport à cette ligne moyenne. Les erreurs ont une moyenne zéro, donc $E[Y_i]=\alpha+\beta x_i$ : la ligne $\alpha+\beta x$ donne le temps moyen pour chaque épaisseur. Les procédures de cette section supposent en outre que les erreurs sont indépendantes et toutes ont la même variance $\sigma^2>0$ ($\sigma$ est lu sigma).

Le modèle et la ligne calculée sont liés de la même manière que les paramètres et les statistiques du chapitre 1. Les paramètres $\alpha$ et $\beta$ sont fixes et inconnus ; $a$ et $b$ sont calculés à partir de l’échantillon et sont leurs estimations. De la même façon, l’erreur $\varepsilon_i$ est inconnue car elle dépend de la ligne vraie, alors que le $e_i$ résiduel est calculé après avoir ajusté la ligne aux données.

Si, en outre, les erreurs ont la loi normale $N(0,\sigma^2)$ du chapitre 6, les statistiques dans cette section suivent exactement la loi de Student du chapitre 8, et les intervalles et les tests ont exactement le niveau indiqué.
:::

:::teorema{#inferenza titolo="Erreur type et test d’hypothèse sur la pente"}
Dans le modèle de prédicteur fixe avec erreurs indépendantes $N(0,\sigma^2)$, $n>2$ et $S_{xx}>0$, la variance d’erreur est estimée par **variance résiduelle**
$$
s_e^2=\frac{SSE}{n-2},
$$
et sa racine carrée $s_e$ est appelée l’écart type résiduel. Le diviseur est $n-2$, et non $n$, parce que les résidus satisfont aux deux équations normales $\sum_ie_i=0$ et $\sum_ix_ie_i=0$ ; par exemple, avec cinq observations, une fois que trois résidus sont connus, les deux autres suivent les deux équations. Par conséquent, les résidus $n-2$ restent libres, appelés degrés de liberté, comme les écarts de $n-1$ par rapport à la moyenne du chapitre 8. Pour les cinq observations, $s_e^2=\dfrac{1.9}{3}$ et $s_e\approx0.796$.

L’**erreur type** estimé de la pente, c’est-à-dire l’estimation de l’écart type de $b$, qui change d’un échantillon à l’autre, est
$$
SE(b)=\frac{s_e}{\sqrt{S_{xx}}}.
$$
Pour les cinq observations, $SE(b)=\dfrac{0.796}{\sqrt{10}}\approx0.252$. Pour les mêmes valeurs de prédicteur $s_e$, qui sont plus réparties, donnent un $S_{xx}$ plus grand et donc une pente plus précise.

Dans ce théorème $b$, $s_e$ et $SE(b)$ indiquent les quantités calculées à partir d’un échantillon qui reste à observer, et sont donc des variables aléatoires. Selon l’hypothèse nulle $H_0\colon\beta=\beta_0$, la statistique
$$
T=\frac{b-\beta_0}{SE(b)}
$$
a la distribution $t_{n-2}$, T de Student avec $n-2$ degrés de liberté. Le niveau de signification est écrit ici sous la forme de $\gamma$ (lisez gamma), car la lettre $\alpha$, utilisée pour le niveau des chapitres 10 et 11, est déjà l’ordonnée à l’origine du modèle. Écrire $t_{\nu,p}$ pour le quantile de l’ordre $p$ de la loi de Student avec $\nu$ degrés de liberté. Avec l’alternative à deux faces $H_1\colon\beta\ne\beta_0$, rejeter $H_0$ si
$$
|T|\ge t_{n-2,1-\frac{\gamma}{2}}.
$$
Le cas le plus fréquent est $\beta_0=0$. L’hypothèse $\beta=0$ indique que la réponse moyenne est la même pour chaque $x$ ; si elle est rejetée, les données indiquent que la réponse moyenne change linéairement avec $x$. Pour les cinq observations, $T=\dfrac{0.9}{0.252}\approx3.57$ et, au niveau $\gamma=0.05$, $t_{3,0.975}\approx3.182$ ; puisque $3.57\ge3.182$, $\beta=0$ est rejeté.

Un intervalle de confiance avec le niveau de confiance $1-\gamma$ pour $\beta$ est
$$
b\pm t_{n-2,1-\frac{\gamma}{2}}SE(b).
$$
Pour les cinq observations, à $95\%$, $0.9\pm3.182\cdot0.252$ donne environ $[0.10;\,1.70]$. La demi-largeur est proportionnelle à $SE(b)$, donc, au même niveau de confiance, réduire de moitié l’erreur standard.
:::

:::osservazione
Écrire $B$ pour la pente comme une variable aléatoire, c’est-à-dire $B=\dfrac{\sum_i(x_i-\bar x)Y_i}{S_{xx}}$ ; en effet $\sum_i(x_i-\bar x)(Y_i-\bar Y)=\sum_i(x_i-\bar x)Y_i$, parce que $\bar Y\sum_i(x_i-\bar x)=0$. Le modèle $Y_i=\alpha+\beta x_i+\varepsilon_i$ est remplacé par trois contributions.
- L’ordonnée à l’origine donne $\alpha\sum_i(x_i-\bar x)=0$.
- La pente donne $\beta\sum_i(x_i-\bar x)x_i=\beta S_{xx}$, parce que $\sum_i(x_i-\bar x)x_i=\sum_i(x_i-\bar x)(x_i-\bar x)$.
- Les erreurs donnent $\sum_i(x_i-\bar x)\varepsilon_i$.

Par conséquent
$$
B=\beta+\frac{\sum_i (x_i-\bar x)\varepsilon_i}{S_{xx}}.
$$
Les erreurs ont un zéro moyen, donc $E[B]=\beta$. Les erreurs sont indépendantes de la variance $\sigma^2$, donc, par la formule de la variance d’une combinaison linéaire au chapitre 7, le numérateur aléatoire a la variance $\sigma^2\sum_i(x_i-\bar x)^2=\sigma^2S_{xx}$ et la pente a la variance $\dfrac{\sigma^2S_{xx}}{S_{xx}^2}=\dfrac{\sigma^2}{S_{xx}}$. Avec des erreurs normales, $B$ est normal car il s’agit d’une combinaison linéaire de variables normales indépendantes, et $Z=\dfrac{B-\beta}{\dfrac{\sigma}{\sqrt{S_{xx}}}}$ est normale standard.

On peut aussi prouver que $V=\dfrac{SSE}{\sigma^2}$ a une loi du khi-deux avec $n-2$ degrés de liberté et est indépendant de $B$. La preuve utilise la même décomposition du vecteur d’observations dans des directions perpendiculaires qui donne la distribution de la variance de l’échantillon au chapitre 8; ici nous utilisons le résultat. Selon la définition de la répartition des élèves au chapitre 8, le rapport
$$
\frac{Z}{\sqrt{\dfrac{V}{n-2}}}=\frac{\dfrac{B-\beta}{\dfrac{\sigma}{\sqrt{S_{xx}}}}}{\dfrac{s_e}{\sigma}}=\frac{B-\beta}{\dfrac{s_e}{\sqrt{S_{xx}}}}
$$
a la distribution $t_{n-2}$, parce que $\sqrt{\dfrac{V}{n-2}}=\sqrt{\dfrac{SSE}{\sigma^2(n-2)}}=\dfrac{s_e}{\sigma}$. Avec $\beta=\beta_0$, le rapport est la statistique $T$ du théorème.
:::

:::esempio{titolo="Tester une valeur supposée de la pente"}
Avec $n=11$, $b=1.8$ et $SE(b)=0.3$, envisager $H_0\colon\beta=1.2$ contre une alternative à deux faces au niveau $5\%$. La statistique observée est la suivante :
$$
T=\frac{1.8-1.2}{0.3}=2.
$$
Les degrés de liberté sont $11-2=9$. Comme $|T|=2<2.262=t_{9,0.975}$, l’essai ne rejette pas $H_0$. Avec le même quantile, l’intervalle $95\%$ est $1.8\pm2.262\cdot0.3=1.8\pm0.6786$, c’est-à-dire $[1.1214;\,2.4786]$. La valeur $1.2$ se situe dans l’intervalle, conformément à l’essai à deux faces au même niveau, comme le prédit le lien entre les essais à deux faces et les intervalles de confiance vus au chapitre 11.

::grafico{f="0.388035*(1+x^2/9)^(-5)" area="0.388035*(1+x^2/9)^(-5);0;-4.6;-2.262|0.388035*(1+x^2/9)^(-5);0;2.262;4.6" punti="2,0.0617,pieno,T" segmenti="2,0,2,0.0617" xmin=-4.6 xmax=4.8 ymin=-0.035 ymax=0.45 nomi="t,f" legenda="t_9" titolo="Densité de la loi de Student à $9$ degrés de liberté. Les queues ombragées au-delà de $\pm 2.262$ forment la région de rejet au niveau $5\%$. La valeur observée $T=2$ se situe entre les seuils."}
:::

:::osservazione
Les solutions de rechange unilatérales sont traitées comme au chapitre 11. Pour l’hypothèse alternative unilatérale à gauche $H_1\colon\beta<\beta_0$, rejeter l’hypothèse nulle si $T\le t_{n-2,\gamma}$. Pour l’alternative $H_1\colon\beta>\beta_0$ à queue supérieure, rejeter si $T\ge t_{n-2,1-\gamma}$.

De la même façon, comme au chapitre 10, la limite de confiance supérieure avec le niveau $1-\gamma$ pour $\beta$ est $b+t_{n-2,1-\gamma}SE(b)$ et la limite inférieure est $b-t_{n-2,1-\gamma}SE(b)$. Dans l’exemple, avec $t_{9,0.95}\approx1.833$, la limite supérieure de $95\%$ est $1.8+1.833\cdot0.3\approx2.35$.

Dans l’exemple avec $T=2$ et $9$ degrés de liberté, la valeur $p$ à deux faces est d’environ $0.077$, alors que la valeur de l’alternative à queue supérieure est d’environ $0.038$, la moitié de la taille. Au niveau $5\%$, le test à queue supérieure rejette donc $H_0$, car $0.038<0.05$, alors que le test à deux faces ne le rejette pas, parce que $0.077>0.05$. La différence se produit parce que l’essai à deux faces compte également des écarts de même ampleur dans la direction opposée comme preuve contre $H_0$. La direction de l’alternative fait partie de la question et est fixée avant de voir le signe de l’estimation.
:::

## Réponse moyenne et prédiction individuelle

:::teorema{#previsione titolo="Intervalles pour la réponse moyenne et une nouvelle observation"}
Dans l’atelier, pour les pièces d’épaisseur $x_0=4\,\mathrm{mm}$, nous voulons connaître le temps moyen de coupe, et l’intervalle dans lequel le temps de la prochaine pièce de cette épaisseur va tomber. Les deux estimations commencent à partir de la valeur ajustée $1.3+0.9\cdot4=4.9$ secondes, mais le deuxième intervalle est plus large, car le temps d’une seule pièce varie autour de la moyenne.

Supposons le modèle normal avec des erreurs indépendantes, variance commune, $n>2$ et $S_{xx}>0$. À une valeur prédictrice fixe $x_0$, la valeur ajustée est $\hat y_0=a+bx_0$. Écrire $h_0$ pour le terme
$$
h_0=\frac1n+\frac{(x_0-\bar x)^2}{S_{xx}},
$$
qui est le plus petit, égal à $\dfrac1n$, à $x_0=\bar x$ et augmente avec la distance de $x_0$ par rapport à la valeur prédictrice moyenne. L’intervalle avec le niveau de confiance $1-\gamma$ pour le **réponse moyenne** $\alpha+\beta x_0$ est
$$
\hat y_0\pm t_{n-2,1-\frac{\gamma}{2}}s_e\sqrt{h_0}.
$$
Pour une nouvelle observation $Y_0$, indépendante de l’échantillon et avec la même variance d’erreur, l’**intervalle de prévision** avec le niveau $1-\gamma$ est
$$
\hat y_0\pm t_{n-2,1-\frac{\gamma}{2}}s_e\sqrt{1+h_0}.
$$
Le centre est le même parce que la nouvelle erreur a un zéro moyen. La marge de prédiction est plus large parce qu’elle contient également la variance de l’erreur de cette seule observation, représentée par le terme $1$ sous la racine carrée.

Si $x_0$ se trouve en dehors de la plage des valeurs prédictives observées, en utilisant la ligne, on appelle **extrapolation**. Dans ce cas, les données ne montrent pas si la relation reste linéaire jusqu’à $x_0$, de sorte que les intervalles ne sont valables que si la ligne reste valide jusqu’à ce point.
:::

:::osservazione
Comme $a=\bar y-b\bar x$, l’estimation de la réponse moyenne peut être écrite $\hat y_0=\bar y+b(x_0-\bar x)$. Dans le modèle, avec $\bar Y$ la moyenne des réponses aléatoires, les erreurs entrent $\bar Y$ avec les coefficients $\dfrac1n$ et $B$ avec les coefficients $\dfrac{x_i-\bar x}{S_{xx}}$. La covariance du chapitre 7 est linéaire dans chaque variable, et deux erreurs différentes sont indépendantes, de sorte que leur covariance est nulle, alors que chaque erreur a une variance $\sigma^2$. Par conséquent
$$
\operatorname{Cov}(\bar Y,B)=\sigma^2\sum_i\frac1n\cdot\frac{x_i-\bar x}{S_{xx}}=\frac{\sigma^2}{nS_{xx}}\sum_i(x_i-\bar x)=0.
$$
Par la formule pour la variance d’une combinaison linéaire, avec la covariance zéro, les variances ajoutent :
$$
\operatorname{Var}\big(\bar Y+B(x_0-\bar x)\big)=\frac{\sigma^2}{n}+(x_0-\bar x)^2\frac{\sigma^2}{S_{xx}}=\sigma^2h_0.
$$
Pour la nouvelle réponse, nous considérons la différence $Y_0-\hat Y_0$. L’erreur de $Y_0$ a la variance $\sigma^2$ et est indépendante de l’échantillon, donc la variance de la différence est $\sigma^2+\sigma^2h_0=\sigma^2(1+h_0)$. Le remplacement de $\sigma$ par $s_e$ et le quantile normal par le quantile étudiant donnent les deux intervalles. La marge de la moyenne est la plus faible à $x_0=\bar x$, où la contribution de pente $(x_0-\bar x)^2\dfrac{\sigma^2}{S_{xx}}$ disparaît.
:::

:::esempio{titolo="Une bande pour la réponse moyenne dans l’exemple en cinq points"}
Pour les cinq observations avec $\hat y(x)=1.3+0.9x$, nous avons $SSE=1.9$, donc
$$
s_e^2=\frac{1.9}{5-2}=\frac{19}{30},\qquad s_e\approx0.796.
$$
Avec $t_{3,0.975}\approx3.182$, la marge $95\%$ pour la réponse moyenne à la valeur prédictrice $x_0$ est de
$$
3.182\cdot0.796\sqrt{\frac15+\frac{(x_0-3)^2}{10}}.
$$
À $x_0=3$ l’expression sous la racine carrée est $\dfrac15$ et la marge est d’environ $1.13$. Aux $x_0=0$ et $x_0=6$, l’expression est $\dfrac15+\dfrac{9}{10}=\dfrac{11}{10}$, donc la marge augmente à environ $2.66$. Comme $x_0$ varie, les paramètres d’intervalle tracent deux branches d’une hyperbole, les plus proches ensemble au centre des données.

::grafico{f="1.3+0.9*x" area="1.3+0.9*x+2.5323*sqrt(0.2+(x-3)^2/10);1.3+0.9*x-2.5323*sqrt(0.2+(x-3)^2/10);0;6" punti="1,2;2,3;3,5;4,4;5,6" segmenti="3,0,3,4" xmin=-0.4 xmax=6.4 ymin=-1.8 ymax=10 legenda="\hat y=1.3+0.9x" titolo="Bande de confiance numérique $95\%$ pour la réponse moyenne. Sa largeur est la plus petite à la valeur moyenne de l’indicateur $\bar x=3$."}
:::

:::esempio{titolo="Deux marges pour une même valeur de x"}
Soit $n=16$, $s_e=2$ et $\hat y(\bar x)=20$. Pour $x_0=\bar x$, nous avons $h_0=\dfrac1{16}$. Les erreurs types estimées sont donc
$$
\begin{aligned}
SE_{\mathrm{moyenne}}&=2\sqrt{\frac1{16}}=\frac12,\\[6pt]
SE_{\mathrm{prév}}&=2\sqrt{1+\frac1{16}}=\frac{\sqrt{17}}2.
\end{aligned}
$$
Au niveau $95\%$, les deux sont multipliés par $t_{14,0.975}\approx2.145$, avec $16-2=14$ degrés de liberté. La première marge est d’environ $1.073$ et la seconde de $4.422$. La moyenne est donc estimée avec une marge d’environ $1$, alors qu’une seule nouvelle réponse nécessite une marge d’environ quatre fois plus large.

::grafico{assi=0 xmin=14 xmax=26 ymin=0 ymax=3 linee="18.927,2 21.073,2;15.578,1 24.422,1" punti="18.927,2;21.073,2;15.578,1;24.422,1;20,2;20,1" segmenti="20,0.7,20,2.3" etichette="18.4,2.3,M;15.3,1.3,P;20.1,2.5,20" titolo="Les intervalles de 95 % à la même valeur prédictrice. M indique la réponse moyenne et P la prédiction individuelle. La ligne verticale en tirets marque leur centre commun, 20."}
:::

:::attenzione
Le niveau de confiance est la fréquence avec laquelle la procédure couvre la valeur cible lorsque l’échantillonnage est répété dans les mêmes conditions. Pour la réponse moyenne, la valeur à couvrir est le paramètre fixe $\alpha+\beta x_0$. Pour la prédiction, chaque répétition inclut une nouvelle réponse aléatoire indépendante. L’intervalle pour la moyenne est trop étroit pour une réponse individuelle. Dans l’exemple précédent, si l’écart type d’erreur était exactement $2$ et la moyenne exactement $20$, une nouvelle réponse serait hors $20\pm1.073$ avec une probabilité d’environ $0.59$, bien plus que la $5\%$ indiquée.
:::

## Diagnostic et limites du modèle

:::definizione{#diagnostica titolo="Graphiques des résidus"}
Le modèle linéaire suppose que la réponse moyenne est une ligne et que les erreurs ont une variance constante et sont indépendantes. Les résidus sont utilisés pour vérifier ces hypothèses après avoir ajusté la ligne. Un **graphique des résidus** place le $e_i$ résiduel sur l’axe vertical et $x_i$ ou la valeur ajustée $\hat y_i$ sur l’axe horizontal. Si les hypothèses sont retenues, les points forment une bande horizontale de hauteur constante autour de zéro, sans motif. Trois modèles indiquent un problème.

- Les résidus positifs aux extrêmes et négatifs au milieu, ou à l’inverse, indiquent que la réponse moyenne suit une courbe : la ligne laisse une variation systématique.
- Une bande verticale qui s’élargit de gauche à droite indique que la variance d’erreur augmente avec $x$.
- Si les observations ont un ordre de temps, les résidus sont également tracés à l’encontre de cet ordre. De longues séries du même signe, par exemple six résidus positifs dans une rangée suivie de six négatifs, indiquent qu’une erreur importante tend à être suivie d’une erreur du même signe, de sorte que les erreurs ne sont pas indépendantes.
:::

:::esempio{titolo="Les résidus peuvent être nuls en montrant un motif incurvé"}
Aux valeurs prédictives $1,2,3,4,5$, les résidus observés sont $2,-1,-2,-1,2$. Leur somme est $2-1-2-1+2=0$, et leur somme pondérée par les valeurs prédictives est $2-2-6-4+10=0$. Les équations normales sont donc satisfaites. La courbe montre néanmoins des résidus positifs aux extrêmes et des résidus négatifs au milieu. Ce modèle indique une réponse moyenne convexe, comme une parabole à ouverture vers le haut, que la ligne ne capture que partiellement.

::grafico{f="0" xmin=-0.4 xmax=6 ymin=-2.8 ymax=2.8 nomi="x,e" punti="1,2;2,-1;3,-2;4,-1;5,2" legenda="e=0" titolo="Résidus supérieurs à zéro aux extrêmes et inférieurs à zéro au milieu"}
:::

:::definizione{#leva titolo="Influence et effet de levier"}
Dans un modèle avec une ordonnée à l’origine, le **levier** de l’observation $i$ est
$$
h_i=\frac1n+\frac{(x_i-\bar x)^2}{S_{xx}}.
$$
La valeur $h_i$ est égale au terme $h_0$ des intervalles pour la réponse moyenne, calculée à $x_0=x_i$, et dépend uniquement de la distance horizontale de la valeur prédictrice du centre des données. Pour les cinq observations, avec $\bar x=3$ et $S_{xx}=10$, les leviers sont $0.6$, $0.3$, $0.2$, $0.3$, $0.6$ : les valeurs prédictives extrêmes ont trois fois le levier de la valeur centrale.

Le levier mesure à quel point la valeur ajustée à $x_i$ suit la réponse $y_i$. Si seule la réponse $y_i$ change, d’un montant $\Delta$, la valeur ajustée $\hat y_i$ change de $h_i\Delta$. Avec le levier $0.6$, augmenter l’observation à la valeur prédictrice $5$ par $1$ augmente sa valeur ajustée par $0.6$ ; avec le levier $0.2$, à la valeur prédictrice $3$, il augmente seulement par $0.2$.

Une observation est **influence** si elle change sensiblement la ligne adaptée, comme dans l’exemple suivant. Un effet de levier élevé rend possible une forte influence, surtout lorsque le point s’écarte de la tendance des autres observations. Si, d’autre part, le point extrême se trouve exactement sur la ligne déterminée par les autres points, l’ajouter laisse l’ajustement inchangé : les paires $(1,2)$, $(2,3)$, $(3,4)$, $(4,5)$ et $(10,11)$ se trouvent toutes sur la ligne $y=1+x$, qui reste la ligne la moins carrée.
:::

:::esempio{titolo="Un point à fort effet de levier sur la tendance initiale"}
Les paires $(1,2)$, $(2,3)$, $(3,4)$ et $(4,5)$ se trouvent sur la ligne $y=1+x$ avec la pente $1$. Ajouter le point $(10,4)$, bien que la ligne originale prédise $11$ à cette valeur prédictrice. Pour les cinq paires, $\bar x=\dfrac{20}{5}=4$ et $\bar y=\dfrac{18}{5}$. En outre $\sum_i x_i^2=1+4+9+16+100=130$ et $\sum_i x_iy_i=2+6+12+20+40=80$, donc les sommes centrées sont
$$
\begin{aligned}
S_{xx}&=130-5\cdot4^2=50,\\[6pt]
S_{xy}&=80-5\cdot4\cdot\frac{18}{5}=8,
\end{aligned}
$$
et la nouvelle pente est $b=\dfrac{8}{50}=0.16$. Le levier du point ajouté est
$$
h=\frac15+\frac{(10-4)^2}{50}=\frac{23}{25}=0.92.
$$
Changer la réponse du point ajouté par $\Delta$ change donc sa valeur ajustée par $0.92\,\Delta$ : la ligne passe presque par ce point. La valeur ajustée à $x=10$ est $2.96+0.16\cdot10=4.56$, à la distance $0.56$ de l’observation. L’ajout de ce seul point réduit la pente de $1$ à $0.16$.

::grafico{f="1+x;2.96+0.16*x" xmin=-0.5 xmax=11 ymin=-0.5 ymax=12.5 punti="1,2;2,3;3,4;4,5;10,4" segmenti="10,4,10,11" legenda="y=1+x;\hat y=2.96+0.16x" titolo="Le point $(10,4)$ a un effet de levier $0.92$. Sa distance verticale par rapport à la ligne d’origine est $7$ et sa distance par rapport à la ligne en tirets reformulée n’est que $0.56$."}
:::

:::osservazione
Les leviers s’élèvent à $2$. En effet, les termes constants $n$ $\dfrac1n$ sum à $1$, tandis que les numérateurs $(x_i-\bar x)^2$ sum à $S_{xx}$, donc les seconds termes sum à $\dfrac{S_{xx}}{S_{xx}}=1$. Pour les cinq observations, $0.6+0.3+0.2+0.3+0.6=2$. Le levier moyen est donc $\dfrac2n$.

La propriété $\Delta\hat y_i=h_i\Delta$ découle de l’expression $\hat y_i=\bar y+b(x_i-\bar x)$. Changer $y_i$ par $\Delta$ augmente $\bar y$ par $\dfrac{\Delta}{n}$ et augmente $S_{xy}$ par $(x_i-\bar x)\Delta$, donc il change $b$ par $\dfrac{(x_i-\bar x)\Delta}{S_{xx}}$. La variation globale de $\hat y_i$ est donc de
$$
\frac{\Delta}{n}+\frac{(x_i-\bar x)\Delta}{S_{xx}}(x_i-\bar x)=h_i\Delta.
$$
:::

:::attenzione
Une grande valeur de $R^2$ indique que la ligne est proche des données observées, et ne dit rien sur la relation en dehors des valeurs prédictives observées. L’extrapolation exige également que la forme linéaire demeure valide en dehors de la plage des valeurs prédictives dans l’échantillon. Par exemple, une ligne $\hat y=500-6x$ qui décrit bien la demande quotidienne d’un service aux prix $x$ entre $10$ et $20$ euros, avec des valeurs entre $440$ et $380$, donne à $100$ euros la demande $500-600=-100$, ce qui est impossible. Les intervalles du théorème sur la réponse moyenne ne mesurent que l’incertitude due à l’échantillon, en supposant que le modèle linéaire se maintient également à la nouvelle valeur prédictrice.

Une interprétation causale, c’est-à-dire l’énoncé selon lequel la modification de $x$ modifie $y$, nécessite également des renseignements supplémentaires. Dans les données d’observation, la valeur de $x$ n’est pas fixée par celui qui recueille les données, comme l’épaisseur des pièces est, mais est enregistrée comme elle se produit. Pour les voyages d’une entreprise de transport, par exemple, le temps de déplacement et la consommation de carburant augmentent ensemble parce que les deux dépendent de la distance parcourue. La corrélation entre le temps et la consommation de carburant ne permet pas de déterminer le rôle de cette troisième variable.
:::

## Corrélation des rangs

:::definizione{#spearman titolo="Coefficient de corrélation des rangs de Spearman"}
Le **rank** d’une valeur est sa position dans l’ordre croissant des valeurs de la même variable : pour les valeurs $7$, $3$, $9$, les rangs sont $2$, $1$, $3$. Lorsque plusieurs valeurs sont égales, c’est-à-dire liées, chacune reçoit la moyenne des postes qu’elle occupe : pour $3$, $5$, $5$, $8$, les deux valeurs $5$ occupent les postes $2$ et $3$ et les deux reçoivent le rang $\dfrac{2+3}{2}=2.5$.

**Coefficient de corrélation des rangs de Spearman** $r_S$ est la corrélation de Pearson calculée à partir des rangs des deux variables, en préservant chaque paire. Le coefficient est défini lorsque les deux ensembles de rangs présentent une variance positive, c’est-à-dire que ni les valeurs prédictives ni les réponses ne sont toutes égales. Il est égal à $1$ lorsque les deux variables sont ordonnées de la même manière et à $-1$ lorsque l’ordre de l’une est l’inverse de l’ordre de l’autre. Le coefficient mesure donc l’accord entre les deux ordres, même lorsque la relation est courbée : pour $(1,1)$, $(2,4)$, $(3,9)$, la corrélation de Pearson est d’environ $0.990$, alors que $r_S=1$. Comme il utilise uniquement l’ordre, il s’applique également aux données ordinales du chapitre 1, telles que les cotes insuffisantes, adéquates, excellentes codées avec les rangs $1$, $2$, $3$.
:::

:::esempio{titolo="Rangs en cas d’ex æquo"}
Pour $x=(10,20,20,40)$, les rangs sont $(1,2.5,2.5,4)$ parce que les deux valeurs moyennes se partagent la deuxième et la troisième place. Pour $y=(8,4,6,2)$, les rangs sont $(4,2,3,1)$. Les deux rangs moyens valent $2.5$. Les écarts entre les rangs et la moyenne sont de $(-1.5,0,0,1.5)$ pour $x$ et de $(1.5,-0.5,0.5,-1.5)$ pour $y$. Les sommes centrées de carrés sont $2.25+0+0+2.25=4.5$ et $2.25+0.25+0.25+2.25=5$, et la somme de produits centrés est $-2.25+0+0-2.25=-4.5$. Par conséquent
$$
r_S=\frac{-4.5}{\sqrt{4.5\cdot 5}}=-\sqrt{0.9}\approx-0.949.
$$
La valeur est proche de $-1$ parce que l’augmentation des rangs de $x$ correspond principalement à la diminution des rangs de $y$.
:::

:::osservazione
Une transformation en pleine augmentation, comme le logarithme des temps positifs, préserve l’ordre et les liens, ce qui laisse les rangs inchangés et le coefficient de Spearman. La corrélation de Pearson, par contre, change, car les distances entre les valeurs changent. Pour les temps $1$, $10$, $100$ jumelés avec les réponses $1$, $2$, $3$, la corrélation de Pearson est d’environ $0.904$ ; avec les logarithmes de base-$10$ des temps, $0$, $1$, $2$, les points sont sur une ligne et il est égal à $1$. Le coefficient de Spearman est égal à $1$ dans les deux cas. Une transformation strictement décroissante appliquée à une seule des deux variables inverse les positions, ce qui change le signe du coefficient de Spearman.
:::
