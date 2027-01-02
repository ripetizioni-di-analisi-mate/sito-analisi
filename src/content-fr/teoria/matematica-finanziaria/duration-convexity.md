---
titolo: "Duration, convexité et sensibilité des prix"
sommario: "Calculer la duration de Macaulay et estimer l’effet d’une variation des taux de rendement sur le prix d’une obligation et la valeur d’un portefeuille."
---

## Duration de Macaulay et moyenne pondérée des échéances<span id="échéances-pondérées-par-la-valeur-actuelle-des-versements"></span>

:::definizione{#duration-macaulay titolo="Duration de Macaulay"}
Considérons une obligation dont les paiements certains $C_k>0$ interviennent aux dates $t_k\geq 0$, exprimées en années à compter de la date d’évaluation. Soit $y>-1$ le taux de rendement annuel effectif utilisé pour actualiser tous les flux de trésorerie. Le facteur d’actualisation à un an vaut $v=(1+y)^{-1}$. La valeur actuelle du paiement $k$ vaut $A_k=C_kv^{t_k}$ et le prix de l’obligation vaut $P(y)=\sum_k A_k$. La **Duration de Macaulay**, notée $D$, est la moyenne des dates de paiement pondérées par la part de chaque paiement actualisé dans le prix.

$$
\begin{aligned}
w_k&=\frac{A_k}{P(y)},\\[6pt]
D(y)&=\sum_k t_kw_k=\frac{\sum_k t_k C_kv^{t_k}}{P(y)}.
\end{aligned}
$$

Les poids sont positifs et leur somme vaut un. La duration s’exprime donc en années et se situe entre la première et la dernière échéance. Un paiement qui représente une part importante du prix pèse aussi fortement dans le calcul de l’échéance moyenne. Les pondérations sont basées sur les valeurs actuelles, car tous les montants doivent être exprimés à la date d’évaluation.
:::

:::esempio{titolo="De l’échéancier à la duration"}
Une obligation paie $55\,\mathrm{EUR}$ en un an et $121\,\mathrm{EUR}$ en deux ans. Pour un rendement annuel effectif de $10\%$, les valeurs actuelles sont

$$
A_1=\frac{55}{1.1}=50\,\mathrm{EUR},
\qquad
A_2=\frac{121}{1.1^2}=100\,\mathrm{EUR}.
$$

Le prix est $150\,\mathrm{EUR}$, donc les deux parts du prix sont $\dfrac13$ et $\dfrac23$. La duration est $1\cdot\dfrac13+2\cdot\dfrac23=\dfrac53\,\mathrm{ans}$. L’obligation arrive à échéance dans deux ans. Son délai moyen pondéré de paiement est inférieur à deux ans, car le premier paiement contribue également au prix.

::grafico{xmin=0 xmax=2.6 ymin=0 ymax=150 nomi="t,euro" vettori="1,0,1,55,55;2,0,2,121,121" unicolore=1 punti="1,50,pieno,50;2,100,pieno,100;1.6667,0,pieno,D" legenda=0 titolo="Les flèches indiquent les montants payés aux moments $1$ et $2$. Les points remplis montrent leurs valeurs actuelles à $10\%$. Le point $D$ de l’axe temporel marque la duration, $\dfrac{5}{3}\,\mathrm{ans}$."}
:::

:::osservazione
Deux obligations ayant les mêmes dates de paiement peuvent avoir des durations différentes. Pour les dates $1$ et $2$ avec les valeurs actuelles respectives de $100$ et $100\,\mathrm{EUR}$, la duration est de $1.5\,\mathrm{ans}$. Si la première valeur actuelle diminue de $40\,\mathrm{EUR}$ et que la seconde hausse du même montant, le prix reste à $200\,\mathrm{EUR}$ et la duration augmente à $1.7\,\mathrm{ans}$. À un prix fixe, augmenter le poids du paiement ultérieur augmente la moyenne.
:::

:::osservazione
Les poids changent à mesure que le rendement change. Si deux flux de trésorerie sont dus à $t_1<t_2$, le rapport entre la valeur actuelle du paiement ultérieur et celle du paiement antérieur est de $\dfrac{C_2}{C_1}(1+y)^{-(t_2-t_1)}$. Avec l’augmentation de $y$, le ratio diminue parce que $t_2-t_1>0$. Le paiement ultérieur représente alors une part plus faible du prix, donc la duration de Macaulay diminue. Avec un seul flux de trésorerie, son poids est toujours un, et la duration reste égale au temps jusqu’à l’échéance.

::grafico{f="(55/(1+x/100)+242/(1+x/100)^2)/(55/(1+x/100)+121/(1+x/100)^2)" xmin=0 xmax=100 ymin=0 ymax=2.5 nomi="y,D" asintoti="y=1;y=2" punti="10,1.6667,pieno" legenda="D(y)" titolo="Duration d’une obligation qui paie $55\,\mathrm{EUR}$ aux temps $1$ et $121\,\mathrm{EUR}$ au temps $2$, avec le rendement $y$ en points de pourcentage. La courbe diminue et reste entre la première et la dernière date de paiement. À $10\%$, la duration est $\dfrac{5}{3}$."}
:::

:::osservazione
Le calcul de deux flux de trésorerie s’étend à tout nombre limité de paiements positifs. Différencier le numérateur et le dénominateur du poids $w_k=\dfrac{A_k}{P(y)}$ en utilisant la règle du quotient. Depuis $A'_k=-t_k \dfrac{A_k}{1+y}$ et $P'=-\dfrac{D P}{1+y}$, cela donne

$$
w'_k=\frac{D-t_k}{1+y}w_k.
$$

Un paiement dû avant la duration prend du poids à mesure que le rendement augmente. Un paiement dû après la duration perd du poids. Le produit dérivée du délai de paiement moyen pondéré est donc

$$
\begin{aligned}
D'(y)&=\frac{D^2-\sum_k w_k t_k^2}{1+y}\\[6pt]
&=-\frac{\sum_k w_k(t_k-D)^2}{1+y}.
\end{aligned}
$$

La somme du numérateur mesure la dispersion des temps de paiement autour de la duration. Il est nul si tous les paiements tombent à la même date, et positif si au moins deux dates diffèrent. La duration diminue donc strictement dans le rendement de tout flux de trésorerie avec plus d’une date de paiement distincte. Ce résultat concerne la moyenne pondérée, tous les poids étant recalculés au même rendement.
:::

## Duration modifiée

::::teorema{#duration-modificata titolo="Dérivée du prix et duration modifiée"}
Si les flux de trésorerie sont fixes et positifs, les échéances sont exprimées en années et au moins un paiement est à l’avenir. Le prix $P(y)$ est dérivable pour $y>-1$. **Duration modifiée** en ce qui concerne le rendement annuel effectif $y$ est le négatif de la dérivée de prix divisé par le prix lui-même.

$$
D_{\mathrm{mod}}(y)=-\frac{P'(y)}{P(y)}=\frac{D(y)}{1+y}.
$$

La dérivée mesure la variation en euros par unité de variation du rendement. La division du prix donne le changement relatif, permettant des comparaisons entre les obligations à prix différents. Depuis $P'(y)<0$, un rendement plus élevé réduit le prix.

::grafico{f="100*1.05/(1+x/100);100*(1.05/(1+x/100))^5" xmin=0 xmax=10 ymin=50 ymax=150 nomi="y,P" punti="5,100,pieno" legenda="T=1;T=5" titolo="Prix en euros de deux obligations zéro-coupon arrivant à échéance à $1$ et $5\,\mathrm{ans}$, en fonction du rendement $y$ en points de pourcentage. Les deux valent $100\,\mathrm{EUR}$ à un rendement de $5\%$. À leur point commun, la courbe de $T=5$ est plus raide parce que les sensibilités respectives sont $D_{\mathrm{mod}}=\dfrac{5}{1.05}$ et $\dfrac{1}{1.05}$."}

:::dimostrazione
Différencier la somme des valeurs actuelles en tenant les paiements et les dates fixées. Pour chaque flux de trésorerie,

$$
\frac{\mathrm d}{\mathrm dy}\bigl[C_k(1+y)^{-t_k}\bigr]
=-\frac{t_k}{1+y}\,C_k(1+y)^{-t_k}.
$$

Tous les termes contiennent le facteur $-\dfrac{1}{1+y}$. L’injecter laisse la somme des valeurs actuelles pondérée par leur temps de paiement. La division de cette somme par $P(y)$ donne $D(y)$.
:::
::::

:::esempio{titolo="Capitalisation semestrielle"}
Une obligation effectue son seul paiement après trois demi-années, donc sa duration de Macaulay est $1.5\,\mathrm{ans}$. Son rendement effectif semestriel est de $2\%$. Si $j$ est le rendement annuel nominal composé semestriellement, alors $j=4\%$ et le prix est proportionnel à $\left(1+\dfrac{j}{2}\right)^{-3}$. Sa sensibilité relative à $j$ est

$$
D_{\mathrm{mod},j}
=\frac{3}{2(1+0.02)}
=\frac{1.5}{1.02}\approx 1.4706.
$$

En ce qui concerne le taux semestriel $i=\dfrac{j}{2}$, la sensibilité relative est de $\dfrac{3}{1.02}$ parce qu’un changement numérique donné dans $i$ correspond à un changement deux fois plus grand dans $j$. L’unité de temps pour la moyenne et la variable de différenciation doivent être spécifiées.
:::

:::osservazione
Si un rendement annuel effectif passe de $10\%$ à $11\%$, la variation absolue est de $\Delta y=0.01$, ou un point de pourcentage, équivalant à cent points de base. Le rendement a augmenté de $10\%$ par rapport à sa valeur de départ parce que $\dfrac{0.01}{0.10}=0.10$. L’approximation des prix fondée sur les dérivées utilise la différence absolue, $0.01$.
:::

## Convexité

::::teorema{#convexity titolo="Courbure du prix en fonction du rendement"}
**Convexité** en ce qui concerne le rendement annuel effectif $y$ est le deuxième dérivée du prix divisé par le prix. Pour les flux de trésorerie positifs fixes aux moments $t_k\geq 0$, avec au moins un paiement futur,

$$
\mathcal C(y)
=\frac{P''(y)}{P(y)}
=\frac{\sum_k t_k(t_k+1)w_k}{(1+y)^2}>0.
$$

La courbe des prix est strictement convexe, donc elle se trouve au-dessus de sa tangente loin du point de tangence. Même une obligation avec un seul paiement montre cette différence parce que le facteur d’actualisation est une fonction non linéaire du rendement.

::grafico{f="88/(1+x/100)+145.2/(1+x/100)^2;200-320/110*(x-10)" xmin=0 xmax=30 ymin=140 ymax=240 nomi="y,P" punti="10,200,pieno" legenda="P(y);\text{Droite tangente}" titolo="Prix en euros en fonction du rendement $y$ en points de pourcentage pour une obligation qui paie $88\,\mathrm{EUR}$ aux temps $1$ et $145.20\,\mathrm{EUR}$ au temps $2$. La tangente est tirée au rendement $10\%$, où $P=200\,\mathrm{EUR}$. La courbe se situe au-dessus de la tangente des deux côtés."}

:::dimostrazione
Différencier une deuxième fois la valeur actuelle de chaque paiement. La différenciation de $(1+y)^{-t_k-1}$ introduit le facteur $-t_k-1$, donc le seconde dérivée du terme est $t_k(t_k+1)C_k(1+y)^{-t_k-2}$. La division de la somme par $P(y)$ transforme la valeur actuelle de chaque paiement en son poids $w_k$. Au moins un $t_k$ est positif, de sorte que le numérateur de la formule pondérée est strictement positif.
:::
::::

:::esempio{titolo="Convexité pour deux flux actualisés"}
À un rendement annuel effectif de $10\%$, deux flux de trésorerie aux moments $1$ et $2$ contribuent $80$ et $120\,\mathrm{EUR}$ au prix. La moyenne pondérée des facteurs $t_k(t_k+1)$ est de $2\cdot 0.4+6\cdot 0.6=4.4$. Après division par $1.1^2$, la convexité est $\dfrac{4.4}{1.21}\approx 3.6364$. Le deuxième paiement représente $60\%$ du prix et contribue $3.6$ sur $4.4$ dans le numérateur. Le seconde dérivée donne plus de poids aux échéances éloignées parce que les facteurs croissent quadratiquement avec le temps.
:::

:::attenzione
La convexité dépend du paramètre utilisé pour exprimer le rendement. Si le taux instantané d’intérêt $\delta=\log(1+y)$ est utilisée, chaque valeur actuelle est $C_k e^{-\delta t_k}$. Avec cette variable, les deux dérivées normalisés, avec leurs signes habituels, donnent $\sum_k w_k t_k$ et $\sum_k w_k t_k^2$. Par exemple, une obligation zéro-coupon de deux ans a une convexité $4$ en ce qui concerne $\delta$ et $\dfrac{6}{(1+y)^2}$ en ce qui concerne $y$. Ils décrivent le même prix exprimé en deux variables différentes.
:::

## Variations du prix au premier ordre

:::definizione{#sensibilita-prezzo titolo="Variations relatives, variations en euros et DV01"}
À la performance initiale $y$, envisager un changement $\Delta y$ tel que $y+\Delta y>-1$. Définit $\Delta P=P(y+\Delta y)-P(y)$. Le même mouvement a deux estimations de premier ordre.

$$
\begin{aligned}
\frac{\Delta P}{P(y)}&\approx -D_{\mathrm{mod}}(y)\Delta y,\\[6pt]
\Delta P&\approx -P(y)D_{\mathrm{mod}}(y)\Delta y.
\end{aligned}
$$

La première exprime le changement en fraction du prix et la seconde en euros. Dans ce chapitre, **DV01** est le montant positif de la perte estimée pour une augmentation d’un point de base, à savoir $P(y)D_{\mathrm{mod}}(y)10^{-4}$. La perte exacte pour un point de base est obtenue en révaluant tous les flux de trésorerie au rendement $y+10^{-4}$.
:::

:::esempio{titolo="Des points de base aux euros"}
Une obligation vaut $1200\,\mathrm{EUR}$ et a une duration modifiée $4.5$. Son DV01 est $1200\cdot 4.5\cdot10^{-4}=0.54\,\mathrm{EUR}$ par point de base. Une baisse de points de base $25$ correspond à $\Delta y=-0.0025$. Substituer dans l’expression linéaire donne un changement relatif de $+0.01125$ et un changement absolu de $+13.50\,\mathrm{EUR}$. Le signe positif indique une augmentation des prix.
:::

:::osservazione
La duration modifiée classe les sensibilités en pourcentage, tandis que DV01 représente également le montant investi. Une obligation de valeur $1000\,\mathrm{EUR}$ avec duration modifiée $6$ a un DV01 de $0.60\,\mathrm{EUR}$. Une obligation de valeur $3000\,\mathrm{EUR}$ avec duration modifiée $3$ a un DV01 de $0.90\,\mathrm{EUR}$. Pour le même changement de rendement, le premier a le pourcentage plus élevé de variation des prix. La deuxième a le plus grand changement en euros parce que sa valeur de départ est plus grande.
:::

## Variations au second ordre

::::teorema{#taylor-prezzo titolo="Approximation par la duration et la convexité"}
Avec des paiements fixes et un rendement annuel effectif $y>-1$, le prix est trois fois différentiable dans un voisinage de $y$. Pour $\Delta y$ proche de zéro, l’expansion de deuxième ordre de Taylor donne

$$
\frac{\Delta P}{P(y)}
=-D_{\mathrm{mod}}(y)\Delta y
+\frac{\mathcal C(y)}{2}(\Delta y)^2
+O\bigl((\Delta y)^3\bigr).
$$

Le terme $O\bigl((\Delta y)^3\bigr)$ désigne un reste dont la valeur absolue est limitée par un temps constant $|\Delta y|^3$ dans un voisinage de zéro. Avec des flux de trésorerie positifs, la correction quadratique est positive pour un changement dans les deux sens. Pour deux déplacements admissibles de signe opposé et de taille égale, la convexité stricte donne $P(y-h)+P(y+h)>2P(y)$ pour $h>0$. Ainsi, le gain de la diminution du rendement dépasse la perte de l’augmentation du rendement.

:::dimostrazione
Appliquer le théorème de Taylor sur $P$ à $y$. Soustraire $P(y)$ et diviser par le prix initial. Les coefficients des termes de premier et de deuxième ordre deviennent respectivement $-D_{\mathrm{mod}}(y)$ et $\dfrac{\mathcal C(y)}{2}$. Le troisième dérivée est continu et limité sur un petit intervalle fermé autour de $y$, donc le reste a l’ordre indiqué.
:::
::::

:::esempio{titolo="Comparaison avec le nouveau prix exact"}
Une obligation à deux ans verse $110.25\,\mathrm{EUR}$ à l’échéance. A un rendement de $5\%$ le prix est $100\,\mathrm{EUR}$. Si le rendement atteint $9\%$, le décalage est $\Delta y=0.04$. Le prix de première commande est estimé à $100\bigl(1-\dfrac{2}{1.05}\cdot 0.04\bigr)\approx92.38\,\mathrm{EUR}$. La convexité est $\dfrac{6}{1.05^2}$, et le terme quadratique ajoute environ $0.435\,\mathrm{EUR}$. L’estimation de la deuxième commande est d’environ $92.82\,\mathrm{EUR}$ et le prix exact est $\dfrac{110.25}{1.09^2}\approx92.80\,\mathrm{EUR}$. Avant d’arrondir, le prix exact et l’estimation de la seconde commande diffèrent d’environ $0.021\,\mathrm{EUR}$.
:::

::grafico{f="110.25/(1.05+x/100)^2-100;-200/1.05*x/100;100*(-2/1.05*x/100+3/1.05^2*(x/100)^2)" xmin=-16 xmax=16 ymin=-32 ymax=44 nomi="h,ΔP" legenda="\text{Changement exact};\text{Premier ordre};\text{Deuxième ordre}" titolo="Obligation zéro-coupon de deux ans avec un rendement initial de $5\%$. Le changement $h$ est en points de pourcentage et le prix change $\Delta P$ en euros."}

:::osservazione
La suppression du quart de la durée du poste réduit le quart de la taille initiale du poste quadratique. Pour comparer les estimations numériquement, calculez l’erreur en euros en soustrayant le prix exact de l’estimation. Le graphique montre la variation des rendements en points de pourcentage sur l’axe horizontal et la variation des prix en euros sur l’axe vertical. Les trois courbes passent par le point pour un déplacement zéro et ont la même pente là. La courbe de prix exacte et l’approximation du second ordre ont également la même courbure locale. La formule de convexité donne une estimation locale. Pour un grand changement, le remorquage exact explique également des termes de plus grande ordre.
:::

## Portefeuilles

::::teorema{#duration-portafoglio titolo="Pondérations en valeur de marché et sensibilité du portefeuille"}
Soit $x_j\geq0$ la participation et $P_j(s)>0$ les prix des obligations individuelles lorsque les rendements varient selon un paramètre commun $s$. Un exemple est un déplacement parallèle $s$, exprimé en décimale et ajouté à chaque rendement initial. Soit $V(s)=\sum_j x_jP_j(s)>0$ la valeur du portefeuille. Les sensibilités normalisées en ce qui concerne $s$ se combinent avec le **pondérations en valeur de marché** $\omega_j=\dfrac{x_jP_j(s)}{V(s)}$.

$$
\begin{aligned}
D_{\mathrm{mod},V}&=\sum_j\omega_jD_{\mathrm{mod},j},\\[6pt]
\mathcal C_V&=\sum_j\omega_j\mathcal C_j.
\end{aligned}
$$

En particulier, le portefeuille DV01 est la somme de la position DV01. Le poids d’une obligation dépend du nombre d’unités détenues et de son prix unitaire. Même les avoirs égaux de deux obligations peuvent avoir des poids différents.

:::dimostrazione
Les exploitations sont fixes, donc $V'=\sum_j x_jP_j'$ et $V''=\sum_j x_jP_j''$. La division par $V$ et le fait de multiplier chaque somme par $\dfrac{P_j}{P_j}$ donnent les poids $\omega_j$. La formule DV01 suit en multipliant la duration modifiée du portefeuille par $V\cdot 10^{-4}$.
:::
::::

:::esempio{titolo="Quantités égales et valeurs de marché différentes"}
Un portefeuille détient une unité d’une obligation de valeur $300\,\mathrm{EUR}$ avec une duration modifiée $2$ et une unité d’une obligation de valeur $700\,\mathrm{EUR}$ avec une duration modifiée $5$. Pour un changement de rendement commun, la duration modifiée du portefeuille est $0.3\cdot2+0.7\cdot5=4.1$. Son DV01 est $0.41\,\mathrm{EUR}$. Pour une augmentation de $20$ points de base, la perte estimée est de $8.20\,\mathrm{EUR}$. L’ajout de $300\cdot 2\cdot0.002=1.20$ et $700\cdot 5\cdot0.002=7\,\mathrm{EUR}$ donne la même perte.
:::

:::attenzione
Si les variations de rendement diffèrent, le changement de premier ordre est $\Delta V\approx-\sum_j x_jP_jD_{\mathrm{mod},j}\Delta y_j$. Une obligation avec le prix $300\,\mathrm{EUR}$ et la duration modifiée $2$ perd environ $6\,\mathrm{EUR}$ si son rendement augmente d’un point de pourcentage. Une autre obligation, avec le prix $600\,\mathrm{EUR}$ et la duration modifiée $2$, gagne environ $6\,\mathrm{EUR}$ si son rendement diminue d’un demi-point de pourcentage. Les changements de premier ordre ont été compensés même si les deux durations sont positives. La vaccination étudie les conditions dans lesquelles les variations des valeurs de l’actif et du passif sont compensées par des hypothèses précises sur les variations des rendements.
:::

## Obligations zéro-coupon et rentes

:::teorema{#duration-zcb titolo="Sensibilité d’un paiement unique"}
Une obligation zéro-coupon, ZCB abrégée, effectue un paiement unique positif $C$ au moment $T>0$. Parce que son prix entier est attribuable au paiement à $T$, sa duration de Macaulay est $D=T$. À un rendement annuel effectif $y>-1$, les identités suivantes sont

$$
D_{\mathrm{mod}}=\frac{T}{1+y},
\qquad
\mathcal C=\frac{T(T+1)}{(1+y)^2}.
$$

La première identité découle du rapport entre le produit dérivée du prix et le prix. La différenciation de $C(1+y)^{-T}$ donne la seconde. Le montant $C$ annule les ratios, de sorte que les deux mesures relatives dépendent de $T$ et $y$.
:::

:::esempio{titolo="Une obligation à coupons et une obligation zéro-coupon"}
Deux obligations arrivent à échéance dans trois ans. La première est une obligation zéro-coupon. Sa duration de Macaulay vaut donc $3\,\mathrm{ans}$. Pour le second, les paiements aux moments $1$, $2$ et $3$ représentent respectivement $0.1$, $0.1$ et $0.8$ de la valeur actuelle. Sa duration est $0.1+0.2+2.4=2.7\,\mathrm{ans}$. À la même échéance, la duration modifiée de l’obligation à coupon est également plus faible, car le diviseur $1+y$ est le même pour les deux obligations.

::grafico{xmin=0 xmax=3.6 ymin=0 ymax=1.2 nomi="t,poids" vettori="1,0,1,0.1,10%;2,0,2,0.1,10%;3,0,3,0.8,80%" unicolore=1 punti="2.7,0,pieno,D" legenda=0 titolo="Parts de la valeur actuelle de l’obligation de coupon attribuables aux paiements aux taux $1$, $2$ et $3$. Sa duration de $2.7\,\mathrm{ans}$ est plus courte que le temps jusqu’à l’échéance. Pour l’obligation zéro-coupon, tout le poids se concentre à la date $3$."}
:::

:::osservazione
Pour une rente perpétuelle à versements annuels constants $R>0$ à terme échu, de taux de rendement $y>0$, le prix vaut $P(y)=\dfrac R y$. Son première dérivée est $-\dfrac R {y^2}$ et son seconde dérivée est $\dfrac{2R}{y^3}$. Par conséquent, $D_{\mathrm{mod}}=\dfrac1y$, $D=\dfrac{1+y}{y}$ et $\mathcal C=\dfrac{2}{y^2}$. Avec $y=5\%$, la duration de Macaulay est $21\,\mathrm{ans}$. La moyenne est limitée parce que les valeurs actuelles des paiements éloignés diminuent géométriquement.

::grafico{f="(1+x/100)/(x/100)" xmin=0 xmax=20 ymin=0 ymax=50 nomi="y,D" asintoti="y=1" punti="5,21,pieno" legenda="D=\dfrac{1+y}{y}" titolo="Duration de Macao d’une perpétuité payable en arrérages, avec un rendement $y$ en points de pourcentage. La duration de $5\%$ est de $21\,\mathrm{ans}$. À mesure que le rendement augmente, la duration approche $1$, la date du premier paiement."}
:::

## Vérifier la sensibilité à l’aide des dérivées

:::definizione{#derivate-prezzo titolo="Différences finies centrées"}
Compte tenu des prix à trois rendements à proximité, les dérivées peuvent être estimés sans calculer les poids individuels. Soit $h>0$ un incrément de rendement exprimé en décimale, et supposez $y-h>-1$. Les **différences finies centrées** sont

$$
\begin{aligned}
P'(y)&\approx\frac{P(y+h)-P(y-h)}{2h},\\[6pt]
P''(y)&\approx\frac{P(y+h)-2P(y)+P(y-h)}{h^2}.
\end{aligned}
$$

Lorsque les prix sont augmentés environ $y$, les termes constants et de commande uniforme annulent dans la différence. Le terme linéaire annule dans la somme, et soustrayant deux fois $P(y)$ supprime également le terme constant. Le dénominateur $2h$ est la distance entre les deux rendements extérieurs.

::grafico{f="5/(x/100)" xmin=2 xmax=8 ymin=0 ymax=200 nomi="y,P" punti="3,166.67,pieno;5,100,pieno;7,71.43,pieno;5,119.05,vuoto" segmenti="3,166.67,7,71.43;5,100,5,119.05" legenda="P(y)=\dfrac{5}{y}" titolo="Perpétuité avec paiement $5\,\mathrm{EUR}$ et rendement $y$ en points de pourcentage. Les prix sont indiqués aux rendements $3\%$, $5\%$ et $7\%$ ($h=0.02$). La pente de la corde estime $P'$. Son point médian, à $119.05\,\mathrm{EUR}$, est au-dessus du prix central de $100\,\mathrm{EUR}$, et la distance entre eux est de la moitié de $P(y+h)-2P(y)+P(y-h)$."}
:::

:::esempio{titolo="Estimation de la sensibilité à partir de trois prix"}
Au rendement initial de $4\%$ une obligation vaut $100\,\mathrm{EUR}$. À $3.9\%$, il vaut $100.402\,\mathrm{EUR}$, et à $4.1\%$, il vaut $99.602\,\mathrm{EUR}$. Utiliser $h=0.001$ donne

$$
\begin{aligned}
P'(y)&\approx \frac{99.602-100.402}{0.002}=-400,\\[6pt]
P''(y)&\approx \frac{99.602-200+100.402}{0.001^2}=4000.
\end{aligned}
$$

La division par le prix initial donne une duration modifiée d’environ $4$ et une convexité d’environ $40$. La première différence reflète la direction de la variation des prix. La seconde compare le prix central à la moyenne des deux prix extérieurs, qui est plus élevée parce que la courbe des prix est convexe.
:::

:::attenzione
Si les prix sont arrondis, une étape plus petite peut donner une estimation plus faible. L’arrondi des trois prix exemples au cent le plus proche donne $100.40$, $100.00$ et $99.60\,\mathrm{EUR}$. La deuxième différence devient zéro parce que l’arrondi élimine la différence de quatre millièmes. La mesure de la courbure nécessite des prix cotés avec suffisamment de précision pour la taille choisie.
:::
