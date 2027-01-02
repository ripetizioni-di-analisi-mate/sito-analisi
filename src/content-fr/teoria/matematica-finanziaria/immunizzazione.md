---
titolo: "Immunisation et gestion du risque de taux d’intérêt"
sommario: "Utiliser la valeur actuelle, la duration et la convexité pour couvrir des engagements futurs et mesurer l’effet d’une variation des taux d’intérêt."
---

## Actif et passif

:::definizione{#valore-netto titolo="Valeurs actuelles et excédent"}
Un portefeuille destiné à financer des engagements futurs comporte des **actifs**, qui génèrent des encaissements, et des **engagements**, qui imposent des décaissements. Évaluer ces deux séries de flux à la même date et selon la même convention d’actualisation. Dans le modèle de ce chapitre, les montants sont certains et les échéances, exprimées en années depuis la date d’évaluation, sont fixées. Le facteur d’actualisation pour la date $t$ est $e^{-\delta t}$, où $\delta$ est le taux instantané d’intérêt annuel, commun à toutes les échéances.

Si $a_k>0$ est un reçu au moment $t_k$ et $\ell_j>0$ un paiement au moment $u_j$, les valeurs actuelles sont
$$
\begin{aligned}
A(\delta)&=\sum_k a_k e^{-\delta t_k},\\[6pt]
L(\delta)&=\sum_j \ell_j e^{-\delta u_j}.
\end{aligned}
$$

Le **excédent** est $S(\delta)=A(\delta)-L(\delta)$. Un excédent positif signifie que les actifs dépassent les passifs en valeur actuelle au taux instantané d’intérêt donné. Si $\delta_0$ est la force de référence des intérêts et $S(\delta_0)=0$, le portefeuille couvre exactement la valeur actuelle des obligations de cette force. L’évaluation de $S$ à une autre taux instantané d’intérêt montre à quel point la couverture tient bon lorsque les taux changent.
:::

:::esempio{titolo="Valeurs égales à une date commune"}
Un passif nécessite un paiement de $1210\,\mathrm{EUR}$ au moment $2$. Le taux instantané d’intérêt annuel est de $\delta_0=\log(1.1)$, donc le taux annuel effectif est de $10\%$. La valeur actuelle est $1210(1.1)^{-2}=1000\,\mathrm{EUR}$. Une obligation qui paie $1100\,\mathrm{EUR}$ au moment $1$ vaut également $1000\,\mathrm{EUR}$. La couverture est exacte à $\delta_0$, et le reçu précède le paiement de la dette. Pour remplir l’obligation au moment $2$, le produit de l’obligation doit être réinvesti pendant un an.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=3.6 ymin=-1.65 ymax=1.5 linee="-0.2,0 3.3,0" vettori="1,0,1,1.1;2,0,2,-1.21" unicolore=1 punti="0,0,pieno" etichette="1,1.3,1100;2,-1.45,1210;0,-0.22,0;1,-0.22,1;2,0.22,2;3.3,-0.22,t" legenda=0 titolo="Un reçu de $1100$ euros au moment $1$ (flèche vers le haut) et un paiement de $1210$ euros au moment $2$ (flèche vers le bas). Au taux annuel effectif de $10\%$, tous deux valent $1000$ euros au moment $0$."}
:::

:::osservazione
Les **taux instantané d’intérêt** $\delta$ et les **taux annuel effectif** $i$ satisfont aux critères $1+i=e^\delta$. Si $\delta$ change, le nouveau facteur d’actualisation pour l’échéance $t$ est l’ancien facteur multiplié par $e^{-ht}$, où $h$ est le changement du taux instantané d’intérêt. Si $i$ change, utilisez le rapport $\left(\dfrac{1+i_0}{1+i_0+\Delta i}\right)^t$, où $i_0$ est le taux initial et $\Delta i$ son changement. Les deux ratios coïncident avec $\Delta i=(1+i_0)(e^h-1)$. Le choix du paramètre détermine donc la signification de la dérivée et de l’unité utilisée pour mesurer le choc.
:::

## Ajustement des durations de l’actif et du passif<span id="égalisation-des-durations"></span>

::::teorema{#duration-matching titolo="Annulation de la sensibilité de l’excédent au premier ordre"}
Considérons comme positifs certains flux de trésorerie des deux côtés du bilan. À un taux d’intérêt commun $\delta$, **Duration de Macaulay** est la moyenne des temps de paiement pondérés par les valeurs actuelles. Pour les actifs,
$$
D_A(\delta)=\frac{\sum_k t_k a_k e^{-\delta t_k}}{A(\delta)}.
$$
La duration du passif $D_L$ est calculée à l’aide des dates $u_j$ et des montants $\ell_j$. En ce qui concerne le taux instantané d’intérêt, les dérivées de valeur actuelle satisfont
$$
S'(\delta)=-A(\delta)D_A(\delta)+L(\delta)D_L(\delta).
$$
Si $A(\delta_0)=L(\delta_0)>0$, alors $S'(\delta_0)=0$ si et seulement si $D_A(\delta_0)=D_L(\delta_0)$. Les deux parités fixent l’excédent initial et éliminent le terme linéaire dans son expansion.

:::dimostrazione
Le taux change ensemble à toutes les échéances, de sorte que chaque terme de la somme peut être différencié par rapport à la même variable. La dérivée de $a_k e^{-\delta t_k}$ est $-t_k a_k e^{-\delta t_k}$. En sommant les termes et en mettant $A$ en facteur, on obtient $A'=-AD_A$. De même, $L'=-LD_L$, qui donne l’expression de $S'$. Si les deux valeurs actuelles coïncident, alors $S'=L(D_L-D_A)$. Depuis $L>0$, ce produit est zéro précisément lorsque les durations correspondent.
:::
::::

:::esempio{titolo="Valeurs initiales égales et sensibilités différentes"}
Au taux instantané d’intérêt initial, un actif vaut $1000\,\mathrm{EUR}$ et a une duration d’un an. Un passif de valeur égale a une duration de deux ans. La dérivée de l’excédent par rapport au taux instantané d’intérêt est
$$
-1000\cdot1+1000\cdot2=1000.
$$
Pour une augmentation du taux instantané d’intérêt de $0.001\,\mathrm{year}^{-1}$, le terme linéaire est $1\,\mathrm{EUR}$. Les deux côtés tombent en valeur. Pour la première commande, le passif diminue davantage parce que les flux de trésorerie qui déterminent sa valeur sont plus importants à l’avenir.

::grafico{f="1000*exp(-x);1000*exp(-2*x)" xmin=-0.32 xmax=0.32 ymin=0 ymax=2000 nomi="h,euro" punti="0,1000,pieno" legenda="A=1000e^{-h};L=1000e^{-2h}" titolo="Présenter les valeurs après un changement de $h$ dans le taux instantané d’intérêt. En $h=0$ les deux courbes ont une valeur de $1000$ euros, avec des pistes $-1000$ pour l’actif et $-2000$ pour le passif."}
:::

:::osservazione
Si le paramètre commun est le taux effectif $i>-1$, la valeur $A(i)$ est calculée à l’aide des facteurs $(1+i)^{-t_k}$. La différenciation donne $A'(i)=-A(i)D_A(i)(1+i)^{-1}$. Le **duration modifiée** par rapport à $i$ est le rapport $\dfrac{D_A(i)}{1+i}$. La comparaison des dérivées nécessite des durations calculées au même taux commun. Si $i$ est un taux semestriel, les échéances sont mesurées en demi-années et la dérivée est pris par rapport au taux semestriel.
:::

## Portefeuille de deux obligations zéro-coupon

::::teorema{#portafoglio-due-titoli titolo="Montants à investir dans les deux obligations"}
Un **obligation zéro-coupon** effectue un paiement unique à l’échéance, de sorte que sa duration équivaut à son temps d’échéance. Soit $T_1<T_2$ la maturité des deux obligations disponibles et $X_1,X_2$ les montants investis aujourd’hui. L’objectif est de couvrir un passif avec la valeur actuelle $L_0>0$ et la duration $D_L$ au taux instantané d’intérêt initial. La valeur et les conditions de duration donnent au système
$$
\begin{cases}
X_1+X_2=L_0,\\
T_1X_1+T_2X_2=D_LL_0.
\end{cases}
$$
Le système a une solution unique. Le paramètre $w_r=\dfrac{X_r}{L_0}$ pour $r=1,2$ donne
$$
w_1=\frac{T_2-D_L}{T_2-T_1},\qquad
w_2=\frac{D_L-T_1}{T_2-T_1}.
$$
Les deux poids sont non négatifs précisément lorsque $T_1\leq D_L\leq T_2$. Si la duration du passif est égale à l’un ou l’autre des critères, tous les capitaux sont investis dans l’obligation arrivant à échéance à ce critère.

:::dimostrazione
Multiplier la première équation par $T_1$ et soustraire le résultat de la seconde. Cela donne $(T_2-T_1)X_2=(D_L-T_1)L_0$. Depuis $T_2-T_1>0$, la valeur de $X_2$ est unique, et $X_1=L_0-X_2$. La division par $L_0$ donne les poids. Leurs signes dépendent des numérateurs parce que les deux dénominateurs sont positifs.
:::
::::

:::esempio{titolo="Des sommes investies aux montants remboursés"}
Un passif a une valeur actuelle de $1200\,\mathrm{EUR}$ et une duration de $3$ ans. Les obligations disponibles arrivent à échéance en $2$ et $6$ ans. Le poids de l’obligation de maturité la plus longue vaut $\dfrac{3-2}{6-2}=\dfrac14$. Les montants investis sont donc $900\,\mathrm{EUR}$ et $300\,\mathrm{EUR}$. Si le taux annuel effectif est $10\%$, le premier paiement de remboursement de la première obligation est $900(1.1)^2=1089\,\mathrm{EUR}$. Le remboursement de la deuxième obligation vaut $300(1.1)^6\,\mathrm{EUR}$. L’actualisation de chaque paiement sur son propre terme recouvre les montants investis. Les équations de duration utilisent ces valeurs parce qu’elles sont des valeurs à une date commune.
:::

:::osservazione
Avec $T_1=2$, $T_2=6$ et $D_L=7$, la solution est $w_1=-\dfrac14$ et $w_2=\dfrac54$. Cette solution algébrique exige une position courte dans la plus courte obligation et l’investissement du produit dans la plus longue obligation. Sa faisabilité dépend des métiers autorisés. Si seuls les achats sont autorisés, une duration de sept ans se situe en dehors de la fourchette possible avec ces deux obligations.

::grafico{f="(6-x)/4;(x-2)/4" xmin=0 xmax=8.4 ymin=-0.6 ymax=1.75 nomi="D,w" segmenti="2,-0.5,2,1.5;6,-0.5,6,1.5" punti="3,0.75,pieno;3,0.25,pieno;7,-0.25,vuoto;7,1.25,vuoto" legenda="w_1=\dfrac{6-D_L}{4};w_2=\dfrac{D_L-2}{4}" titolo="Poids des obligations arrivant à échéance en $2$ et en $6$ en fonction de la duration du passif $D_L$ portée en abscisse. Les deux poids sont non négatifs entre les deux droites pointillées. Les points remplis correspondent à $D_L=3$ et les points ouverts à $D_L=7$."}
:::

## Convexité et dispersion des dates de paiement

:::definizione{#convexity-matching titolo="Sensibilité au second ordre"}
**Convexité** en ce qui concerne le taux instantané d’intérêt $\delta$ est le deuxième dérivée de la valeur divisée par la valeur elle-même. Pour les actifs, la différenciation des flux de trésorerie actualisés une deuxième fois donne
$$
C_A(\delta)=\frac{A''(\delta)}{A(\delta)}
           =\frac{\sum_k t_k^2a_ke^{-\delta t_k}}{A(\delta)}.
$$
Il s’agit de la moyenne pondérée des temps carrés au paiement et elle est mesurée en années au carré. Le rapport $C_L(\delta)=\dfrac{L''(\delta)}{L(\delta)}$ est calculé de la même manière. L’égalité des valeurs actuelles au taux instantané d’intérêt initial donne
$$
S''(\delta_0)=L_0(C_A(\delta_0)-C_L(\delta_0)).
$$
L’effet du second ordre dépend donc de l’**écart de convexité** entre actifs et passifs, multiplié par leur valeur actualisée commune.
:::

:::esempio{titolo="Portefeuilles de même échéance moyenne"}
Un passif payable entièrement au moment $3$ a une valeur actuelle $1000\,\mathrm{EUR}$. Un portefeuille investit $500\,\mathrm{EUR}$ au moment zéro dans chacune des deux obligations zéro-coupon arrivant à échéance aux moments $1$ et $5$. La duration de l’actif est de $\dfrac{1+5}{2}=3$ ans. Les convexités sont
$$
C_A=\frac{1^2+5^2}{2}=13\,\mathrm{ans}^2,\qquad
C_L=3^2=9\,\mathrm{ans}^2.
$$
Le deuxième dérivée de l’excédent relatif au taux instantané d’intérêt est $1000(13-9)=4000$. Le passif n’a qu’une date de paiement, donc la variation de ses délais de paiement est nulle. Pour l’actif, l’écart est de $13-3^2=4\,\mathrm{ans}^2$. En général, la convexité est égale à la variance plus le carré de la duration. Avec des durations égales, comparer les convexités revient donc à comparer la dispersion des dates de paiement.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=6.6 ymin=-2.5 ymax=1.5 linee="-0.2,0 6.3,0" vettori="1,0,1,1;5,0,5,1;3,0,3,-2" unicolore=1 punti="0,0,pieno" etichette="1,1.25,500;5,1.25,500;3,-2.25,1000;0,-0.22,0;1,-0.22,1;3,0.22,3;5,-0.22,5;6.3,-0.22,t" legenda=0 titolo="Valeurs actuelles au temps $0$, en euros. Les paiements d’actifs se produisent aux adresses $1$ et $5$ (flèches vers le haut) et le paiement de passif à $3$ (flèche vers le bas). Le délai de paiement moyen est de $3$ des deux côtés."}
:::

:::osservazione
Lorsqu’on distingue $i$ par rapport à $\delta$, le deuxième dérivée du facteur $(1+i)^{-t}$ est $t(t+1)(1+i)^{-t-2}$. La convexité par rapport à $i$ est donc $\dfrac{C+D}{(1+i)^2}$, où $C$ et $D$ sont calculés avec des pondérations de valeur actuelle au même taux. Si les valeurs et la duration de l’actif et du passif coïncident, la différence de convexité par rapport à $i$ a le même signe que la différence par rapport à $\delta$. Le terme supplémentaire linéaire dans $D$ annule dans la différence.
:::

## Conditions de Redington

::::teorema{#redington titolo="Minimum local de l’excédent"}
Soit $S$ deux fois continuellement différentiable dans un voisinage de la force de référence d’intérêt $\delta_0$. Si les conditions suivantes sont réunies simultanément,
$$
\begin{cases}
S(\delta_0)=0,\\
S'(\delta_0)=0,\\
S''(\delta_0)>0,
\end{cases}
$$
alors $\delta_0$ est un minimum local strict de $S$. Il existe donc un intervalle autour de $\delta_0$ dans lequel l’excédent est positif pour chaque changement parallèle non nul du taux instantané d’intérêt. À partir des flux de trésorerie, vérifiez la valeur initiale, puis la duration, puis la convexité. Avec des valeurs et des durations correspondantes, la condition stricte est équivalente à $C_A>C_L$.

:::dimostrazione
Élargir l’excédent d’une série Taylor autour de $\delta_0$ pour identifier le premier terme qui peut déterminer son signe. Si $h$ est le changement du taux instantané d’intérêt, alors
$$
S(\delta_0+h)=\frac12 S''(\delta_0)h^2+o(h^2).
$$
Le reste divisé par $h^2$ tend vers zéro. Depuis $S''(\delta_0)>0$, il y a un voisinage dans lequel la valeur absolue du reste est inférieure à $\dfrac14 S''(\delta_0)h^2$. Pour $h\ne0$ dans ce voisinage, il s’ensuit que $S(\delta_0+h)>0$.
:::
::::

:::esempio{titolo="Excédent après deux chocs de sens opposés"}
Revoir le portefeuille avec des valeurs actuelles de $500\,\mathrm{EUR}$ aux moments $1$ et $5$ et un passif avec une valeur actuelle de $1000\,\mathrm{EUR}$ payable au moment $3$. Pour un changement $h$ du taux instantané d’intérêt initial, chaque valeur actuelle est multipliée par le rapport du nouveau facteur d’actualisation à l’ancien. Donc
$$
S(\delta_0+h)=500e^{-h}+500e^{-5h}-1000e^{-3h}.
$$
Le terme quadratique est $2000h^2$. Un déplacement de $0.01\,\mathrm{year}^{-1}$ dans l’une ou l’autre direction donne une estimation de $0.20\,\mathrm{EUR}$. Dans ce cas, l’exclusion de $500e^{-3h}$ et l’utilisation de l’inégalité $e^{2h}+e^{-2h}\geq2$ donnent le signe exact. La possibilité pour chaque $h\ne0$ découle du schéma particulier des flux de trésorerie.
:::

::grafico{f="500*exp(-x)+500*exp(-5*x)-1000*exp(-3*x);2000*x^2" xmin=-0.12 xmax=0.12 ymin=-6 ymax=49 nomi="h,euro" etichette="-0.111,-4.2,−0.1;0.093,-4.2,0.1" segmenti="-0.1,-0.7,-0.1,0.7;0.1,-0.7,0.1,0.7" legenda="S(\delta_0+h);2000h^2" punti="0,0,pieno" titolo="Excédent exact et approximation quadratique pour une variation parallèle des taux instantanés"}

:::attenzione
Si les convexités sont égales, le signe doit encore être déterminé. Au taux instantané d’intérêt initial, supposons que les actifs ont des valeurs actuelles de $3$ euros pour un paiement au moment $1$ et $1$ euros pour un paiement au moment $3$. Les passifs ont des valeurs actuelles de $1$ euros pour un paiement au moment $0$ et $3$ euros pour un paiement au moment $2$. Les deux totaux sont de $4$ euros, les deux montants pondérés en valeur des délais de paiement sont de $6$ et les deux montants correspondants des temps carrés sont de $12$. Pourtant, l’excédent est $(e^{-h}-1)^3$ et change de signe en croisant $h=0$. Une fois les deux premiers dérivées disparus, un terme cubique reste.

::grafico{f="(exp(-x)-1)^3" xmin=-0.65 xmax=0.65 ymin=-0.2 ymax=0.65 nomi="h,euro" punti="0,0,pieno" segmenti="-0.5,-0.02,-0.5,0.02;0.5,-0.02,0.5,0.02;-0.02,0.5,0.02,0.5" etichette="-0.5,-0.06,−0.5;0.5,0.05,0.5;-0.08,0.5,0.5" legenda="S(\delta_0+h)=(e^{-h}-1)^3" titolo="Excédent avec valeurs, durations et convexités correspondantes. Elle est positive pour $h<0$ et négative pour $h>0$, et a un point d’inflexion avec une tangente horizontale à $h=0$."}
:::

## Prix et réinvestissement à l’horizon de placement

::::teorema{#rischio-reinvestimento titolo="Sensibilité de la valeur à la date cible"}
Soit $c_k>0$ les montants d’un portefeuille de certains flux de trésorerie payables à des moments $t_k$. Considérons un horizon $H$. Supposons qu’un choc immédiat porte le taux instantané d’intérêt au niveau constant $\delta$ et qu’il s’y maintienne pour toutes les opérations d’actualisation et de réinvestissement. La valeur à la date cible est
$$
W_H(\delta)=\sum_k c_ke^{\delta(H-t_k)}.
$$
Les flux de trésorerie reçus avant $H$ sont réinvestis à l’horizon, et les flux de trésorerie ultérieurs sont évalués à $H$. Un flux de trésorerie se produisant exactement au moment où $H$ entre à son montant nominal. Si $D$ est la duration des flux de trésorerie à la date initiale, alors $W_H'=(H-D)W_H$. Au taux instantané d’intérêt initial, la sensibilité de premier ordre est nulle précisément lorsque $D=H$.

:::dimostrazione
Pour un paiement avant $H$, l’exposant $\delta(H-t_k)$ représente l’accumulation. Pour un paiement ultérieur, il représente une remise. L’inclusion de $e^{\delta H}$ sur la somme donne $W_H=e^{\delta H}V$, où $V$ est la valeur actuelle des flux de trésorerie. La différenciation du produit et l’utilisation de $V'=-VD$ donne $W_H'=e^{\delta H}(HV-VD)=(H-D)W_H$. Depuis $W_H>0$, le signe dépend de $H-D$.
:::
::::

:::esempio{titolo="Deux flux de part et d’autre de l’horizon de placement"}
Avec une taux instantané d’intérêt initial de zéro, un portefeuille paie $400\,\mathrm{EUR}$ en un an et $400\,\mathrm{EUR}$ en trois ans. Pour $H=2$, sa valeur d’horizon est $W_2(\delta)=400e^\delta+400e^{-\delta}$. Le premier terme augmente avec la force des intérêts parce qu’il décrit le réinvestissement du premier paiement. La deuxième baisse parce qu’au moment $2$ le paiement au moment $3$ est actualisé. Au taux instantané d’intérêt initial, les deux contributions à la dérivée sont $400$ et $-400$, de sorte que la sensibilité du premier ordre s’annule.

::grafico{f="400*exp(x);400*exp(-x);400*exp(x)+400*exp(-x)" xmin=-0.55 xmax=0.55 ymin=0 ymax=1000 nomi="δ,euro" punti="0,800,pieno" segmenti="-0.5,-20,-0.5,20;0.5,-20,0.5,20" etichette="-0.5,-55,−0.5;0.5,-55,0.5" legenda="400e^{\delta};400e^{-\delta};W_2(\delta)" titolo="Valeur au moment $2$ des deux paiements de remboursement en fonction du taux instantané d’intérêt $\delta$. La valeur acquise du premier paiement augmente, la valeur du second diminue, et leur somme $W_2$ atteint son minimum de $800$ euros à $\delta=0$."}
:::

:::osservazione
La valeur Horizon décrit le produit d’une stratégie qui peut réinvestir les recettes et vendre les obligations restantes à des prix basés sur la même courbe plate. Si les taux de réinvestissement réels varient le long du chemin, ils doivent également être précisés. Un montant déjà disponible à $H$ n’est pas affecté par la force des intérêts utilisée pour déplacer les flux de trésorerie entre différentes dates.
:::

## Rééquilibrage à une nouvelle date d’évaluation

:::definizione{#riequilibrio titolo="Valeurs mises à jour et durées résiduelles"}
Réévaluer le portefeuille à une date $s>0$. Les paiements déjà réglés abandonnent le calcul. Les reçus antérieurs comptent dans la mesure où ils sont encore détenus, par exemple en espèces au moment $s$. Actualiser les paiements futurs aux dates initiales $t_k>s$ en utilisant les durées résiduelles $t_k-s$ et la courbe observée à la date $s$. **Rééquilibrage** modifie les fonds pour atteindre les valeurs cibles et les sensibilités à la nouvelle date. Dans la pratique, mettez d’abord à jour les valeurs des positions actuelles, puis déterminez les nouvelles cibles et les différences à acheter ou à vendre.
:::

:::esempio{titolo="Calcul du coût de rééquilibrage"}
Au moment $1$, les obligations en cours à couvrir ont une valeur actuelle de $840\,\mathrm{EUR}$ et une duration de $3$ ans. Les obligations disponibles ont encore des années $1$ et $5$. Pour égaler les durations, il faut des pondérations égales. On vise donc $420\,\mathrm{EUR}$ pour chaque obligation. Les postes existants valent $350\,\mathrm{EUR}$ et $460\,\mathrm{EUR}$. Achetez $70\,\mathrm{EUR}$ de la plus courte obligation et vendez $40\,\mathrm{EUR}$ de la plus longue. Sans argent ou autre produit disponible, la différence de $30\,\mathrm{EUR}$ est le nouveau capital requis. Les métiers peuvent redistribuer la duration, tandis que la modification du total investi nécessite un transfert de fonds.
:::

:::osservazione
Supposons que la force des intérêts demeure constante entre deux évaluations, qu’aucun paiement ne soit dû et que les avoirs ne changent pas. Chaque valeur actuelle restante est la valeur précédente multipliée par $e^{\delta s}$. Les poids restent les mêmes et toutes les durations baissent de $s$ ans. Dans ces conditions, la correspondance en valeurs et durations est préservée. Après un paiement ou un changement de courbe, les pondérations doivent être recalculées à partir des positions actualisées. Le temps écoulé jusqu’à l’échéance du passif est également mesuré à partir de la nouvelle date, de sorte que la comparaison utilise une origine temporelle commune.
:::

## Adossement des flux et chocs sur la courbe des taux

:::definizione{#limiti-immunizzazione titolo="Adossement des flux par date de paiement"}
**Correspondance des flux de trésorerie** signifie que, à chaque date, les recettes du portefeuille sont égales aux paiements dus à cette date. Si les flux de trésorerie sont certains et que les deux parties utilisent les mêmes facteurs d’actualisation, les termes excédentaires annulent la date par date pour toute courbe. Le jumelage fournit également les liquidités nécessaires aux dates de paiement contractuelles. Pour une seule obligation dans ce modèle, une obligation zéro-coupon avec le même montant de remboursement et l’échéance donne une correspondance exacte.
:::

:::esempio{titolo="Variation limitée à une échéance"}
À la force de référence des intérêts, supposons que chaque paiement de portefeuille aux moments $1$ et $5$ ait une valeur de $500\,\mathrm{EUR}$ nulle dans le temps. Le passif est dû au moment $3$ et vaut $1000\,\mathrm{EUR}$ à la même date d’évaluation. Si le facteur d’actualisation d’un an diminue de $2\%$ en termes relatifs alors que les autres facteurs restent les mêmes, le premier reçu devient la valeur de $490\,\mathrm{EUR}$. Le nouvel excédent est $490+500-1000=-10\,\mathrm{EUR}$. La variation ne touche qu’une échéance. Le calcul point par point porte donc sur un choc différent des déplacements parallèles étudiés par Redington.
:::

:::osservazione
Une façon de décrire les déplacements non parallèles consiste à spécifier une taux instantané d’intérêt au comptant $\delta_t$ distincte pour chaque échéance $t$. La valeur actuelle du flux de trésorerie net $N_t$ au moment $t$ est $N_te^{-\delta_t t}$. Si seulement $\delta_t$ change, la dérivée du surplus relatif à cette taux instantané d’intérêt est $-tN_te^{-\delta_t t}$. Si $N_t=0$ à chaque date, toutes ces sensibilités sont nulles. Dans le cas de la seule correspondance de duration, la somme des sensibilités pour un poste commun peut être nulle même lorsque les échéances individuelles ont des sensibilités non nulles.
:::

:::attenzione
L’étendue de la couverture dépend des flux de trésorerie et de la façon dont les taux sont supposés changer. La positivité locale de l’excédent s’applique aux chocs suffisamment petits. Pour un choc fini spécifié, déterminer le signe en escompteant les flux de trésorerie avec la courbe réelle décalée. Un portefeuille d’obligations dont les paiements de remboursement sont incertains exige également des hypothèses concernant les flux de trésorerie, car les calculs de duration et de convexité utilisés ici supposent des paiements fixes.
:::
