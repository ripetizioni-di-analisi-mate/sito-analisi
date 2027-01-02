---
titolo: "Capitalisation, annuités et amortissement"
sommario: "Étudier les intérêts simples et composés ainsi que la capitalisation continue. Comparer les montants à une même date à l’aide de la valeur actuelle et des taux équivalents, calculer des annuités et construire des tableaux d’amortissement. Évaluer les investissements à l’aide de la VAN et du TRI."
---

## Intérêts simples et intérêts composés

:::definizione{#capitale-montante titolo="Capital initial, intérêts et valeur acquise"}
Un prêteur qui avance aujourd’hui un **capital initial** de $C$ reçoit après $t$ ans une somme plus élevée, la **valeur acquise** $M$. La différence $I = M - C$ représente l’**intérêt**, qui rémunère la renonciation temporaire à disposer de la somme prêtée. Le **taux d’intérêt annuel** $i$ est l’intérêt produit en un an par un placement initial de $1$ euro. Il peut s’exprimer sous forme décimale ou en pourcentage. Par exemple, $i = 0{,}05$ est le même que $i = 5\%$. Le **facteur de capitalisation** est le rapport $\dfrac{M}{C}$. Il représente la valeur à la date $t$ de $1$ euro placé aujourd’hui. La règle qui l’exprime en fonction de $t$ est la **loi de capitalisation**. Les deux modèles usuels se distinguent par la manière dont ils prennent en compte les intérêts déjà acquis.
:::

:::definizione{#interesse-semplice titolo="Intérêts simples"}
À **intérêts simples**, l’intérêt est proportionnel au capital initial et à la durée, soit $I = C\,i\,t$. La valeur acquise est donc
$$
M = C\,(1 + i\,t), \qquad t \geq 0 .
$$
Les intérêts acquis ne produisent pas eux-mêmes d’intérêts. Le capital initial produit donc chaque année le même montant d’intérêts, soit $C\,i$. La valeur acquise est donc une fonction linéaire du temps, avec la pente $C\,i$. Les intérêts simples sont utilisés pour les transactions de moins d’un an. Un investissement de $2000$ euros à $4\%$ pour $3$ ans gagne $2000 \cdot 0{,}04 \cdot 3 = 240$ euros, donc la valeur acquise est de $2240$ euros ; pour $9$ mois on fixe $t = \dfrac{9}{12} = \dfrac{3}{4}$ et l’intérêt est $60$ euros.
:::

:::definizione{#interesse-composto titolo="Intérêts composés"}
Dans la **intérêts composés**, les intérêts gagnés à la fin de chaque année sont ajoutés au capital et gagnent des intérêts les années suivantes. À la fin de chaque année, la valeur acquise est donc multipliée par $1 + i$, et après $n$ ans, elle équivaut à $C\,(1 + i)^{n}$, c’est-à-dire le terme d’une suite géométrique avec un rapport commun $1 + i$. La formule s’étend à chaque fois que $t \geq 0$ :
$$
M = C\,(1 + i)^{t} .
$$
La valeur acquise est une fonction exponentielle du temps. Avec $C = 2000$ euros et $i = 4\%$, après $3$ ans on a $M = 2000 \cdot 1{,}04^{3} = 2249{,}73$ euros, c’est-à-dire $9{,}73$ euros de plus que sous simple intérêt, et la différence est due aux intérêts gagnés par les intérêts des deux premières années.

::grafico{f="1000*1.1^x+0*sqrt(x);1000*(1+0.1*x)+0*sqrt(x)" punti="1,1100,pieno" xmin=-1 xmax=5 ymin=-200 ymax=1800 nomi="t,M" legenda="M = 1000 \cdot 1{,}1^{t};M = 1000\,(1 + 0{,}1\,t)" titolo="Valeur acquise de $1000$ euros à $10\%$ par an sous intérêts composés et simples : les deux valeurs acquises coïncident pour $t = 1$"}

:::

:::teorema{#confronto-regimi titolo="Comparaison des intérêts simples et composés"}
Soit $i > 0$. Alors
$$
\begin{cases}
(1 + i)^{t} < 1 + i\,t & \text{si } 0 < t < 1 , \\[4pt]
(1 + i)^{t} > 1 + i\,t & \text{si } t > 1 ,
\end{cases}
$$
et les deux facteurs d’accumulation coïncident pour $t = 0$ et pour $t = 1$. Le résultat découle de la convexité de la fonction exponentielle, couverte dans le sujet sur le croquis de courbe et l’optimisation ; en effet, le graphique de $(1 + i)^{t}$ se trouve sous la droite à travers les points avec les coordonnées horizontales $0$ et $1$ entre ces points et au-dessus de lui en dehors de cet intervalle. Pour des durées inférieures à un an, l’intérêt simple donne donc la plus grande valeur acquise. Avec $1000$ euros à $10\%$ pour six mois on obtient $1050$ euros sous simple intérêt et $1000 \cdot \sqrt{1{,}1} \approx 1048{,}81$ euros sous intérêt composé.
:::

## Valeur actuelle et escompte

:::definizione{#valore-attuale titolo="Valeur actuelle"}
La **valeur actuelle** $V$ d’un montant $M$ disponible dans $t$ ans est le capital qui, placé aujourd’hui, donne la valeur acquise $M$ après une durée $t$. On l’obtient en isolant $C$ dans la formule de la valeur acquise.
$$
V = M\,(1 + i)^{-t} \quad \text{(intérêts composés)},
\qquad
V = \frac{M}{1 + i\,t} \quad \text{(intérêts simples)} .
$$
La conversion de $M$ en $V$ s’appelle **actualisation**. Le nombre $v = \dfrac{1}{1 + i}$ est le **facteur d’actualisation** annuel et donne $V = M\,v^{t}$. La valeur actuelle sert à comparer les montants disponibles à différentes dates, en les exprimant tous à la date actuelle. Au taux d’intérêt composé de $3\%$, $5000$ euros disponibles en $4$ ans sont d’une valeur de $5000 \cdot 1{,}03^{-4} \approx 4442{,}44$ euros aujourd’hui. Comme $0 < v < 1$, la valeur actuelle diminue quand l’échéance s’éloigne et tend vers $0$ lorsque $t \to +\infty$.

::grafico{f="1000*1.05^(-x)+0*sqrt(x);1000*1.1^(-x)+0*sqrt(x)" xmin=-4 xmax=36 ymin=-125 ymax=1125 nomi="t,V" legenda="V = 1000 \cdot 1{,}05^{-t};V = 1000 \cdot 1{,}1^{-t}" titolo="Valeur actuelle de $1000$ euros disponible en $t$ ans, à $5\%$ et à $10\%$ : un taux plus élevé correspond à une valeur actuelle inférieure"}

:::

:::definizione{#sconto titolo="Escompte et taux d’escompte"}
Le **escompte** est la différence $D = M - V$ entre le montant à l’échéance et sa valeur actuelle ; il est l’intérêt du point de vue du parti qui paie le plus tôt possible. Le **taux d’escompte annuel** $d$ est le montant de l’escompte sur $1$ euro exigible dans un an, donc
$$
d = 1 - v = 1 - \frac{1}{1 + i} = \frac{i}{1 + i} .
$$
Avec l’**escompte commercial**, qui s’applique aux opérations de courte durée, l’escompte est proportionnel au montant et à la durée. On a $D = M\,d\,t$, donc
$$
V = M\,(1 - d\,t), \qquad 0 \leq t < \frac{1}{d} .
$$
La restriction sur $t$ maintient la valeur actuelle positive. Une facture de change pour $5000$ euros arrivant à échéance en $9$ mois, actualisée aujourd’hui au taux commercial $d = 4\%$, donne une valeur actuelle de $5000 \left( 1 - 0{,}04 \cdot \dfrac{3}{4} \right) = 4850$ euros. Avec l’escompte rationnel, c’est-à-dire l’actualisation à intérêts simples, au taux $i = 4\%$, on obtiendrait en revanche $\dfrac{5000}{1{,}03} \approx 4854{,}37$ euros.
:::

:::teorema{#tempo-e-tasso titolo="Temps et taux inconnus"}
Sous intérêt composé, étant donné $C$, $M$ avec $M > C > 0$ et le taux $i > 0$, le temps nécessaire pour que $C$ devienne $M$ est
$$
t = \frac{\ln \dfrac{M}{C}}{\ln(1 + i)} ;
$$
$C$, $M$ et $t > 0$, le taux correspondant est
$$
i = \left( \frac{M}{C} \right)^{\frac{1}{t}} - 1 .
$$
Les formules suivent de $(1 + i)^{t} = \dfrac{M}{C}$, en prenant le logarithme des deux côtés dans le premier cas et la racine $t$-th dans le second, comme dans le sujet sur les fonctions réelles et les modèles économiques. Par exemple, $1000$ euros à $4\%$ deviennent $1500$ euros après $t = \dfrac{\ln 1{,}5}{\ln 1{,}04} \approx 10{,}34$ ans, et un investissement qui augmente sur $2$ ans de $1000$ à $1210$ euros gagne le taux $\sqrt{1{,}21} - 1 = 10\%$.
:::

## Taux équivalents et taux nominal

:::definizione{#tassi-equivalenti titolo="Taux équivalents"}
L’année est divisée en périodes égales de $k$ (par exemple $k = 2$ pour les périodes de six mois, $k = 4$ pour les trimestres, $k = 12$ pour les mois). Le taux périodique $i_k$ est de **équivalent** au taux annuel $i$ si un capital investi pendant un an produit la même valeur acquise dans les deux cas, c’est-à-dire si :
$$
(1 + i_k)^{k} = 1 + i .
$$
Autrement dit, capitaliser $k$ fois par an au taux $i_k$ revient à capitaliser une seule fois au taux $i$. Le fait de résoudre donne les formules de conversion
$$
i_k = (1 + i)^{\frac{1}{k}} - 1,
\qquad
i = (1 + i_k)^{k} - 1 .
$$
Le taux annuel de $8{,}16\%$ est équivalent au taux semestriel $i_2 = \sqrt{1{,}0816} - 1 = 4\%$. Le taux mensuel équivalent à $6\%$ par année est de $1{,}06^{\frac{1}{12}} - 1 \approx 0{,}487\%$, un peu moins de $\dfrac{6\%}{12} = 0{,}5\%$. En cas d’intérêt simple, les taux équivalents sont proportionnels, $i_k = \dfrac{i}{k}$, parce que la valeur acquise est linéaire dans le temps.
:::

:::definizione{#tasso-nominale titolo="Taux nominal avec k capitalisations par an"}
Le **taux nominal annuel** avec capitalisation $k$ fois par an vaut $j_k = k\,i_k$, soit le taux périodique multiplié par le nombre de périodes. C’est le taux indiqué dans le contrat (TAN en terminologie italienne). Le taux annuel effectif équivalent $i$ (TAE en terminologie italienne) est
$$
i = \left( 1 + \frac{j_k}{k} \right)^{k} - 1 .
$$
Puisque l’expansion de $\left( 1 + \dfrac{j_k}{k} \right)^{k}$ par le théorème binôme contient, outre $1 + j_k$, d’autres termes positifs, pour $k \geq 2$, le taux effectif est supérieur au taux nominal. Un compte dont le taux nominal est de $12\%$ mensuel composé applique un taux de $1\%$ par mois, de sorte que le taux effectif est de $1{,}01^{12} - 1 \approx 12{,}68\%$. Un taux nominal de $8\%$ composé trimestriel correspond au taux effectif $1{,}02^{4} - 1 \approx 8{,}24\%$.
:::

## Capitalisation continue

:::richiamo{titolo="Limites usuelles"}
Pour chaque nombre réel $r$
$$
\lim_{x \to +\infty} \left( 1 + \frac{r}{x} \right)^{x} = e^{r} .
$$
:::

::::teorema{#capitalizzazione-continua titolo="Capitalisation continue"}
Soit $\delta > 0$ un taux nominal annuel avec capitalisation $k$ fois par an au taux périodique $\dfrac{\delta}{k}$. Lorsque $k$ augmente, la valeur acquise par un capital $C$ au bout de $t$ ans tend vers
$$
M = C\,e^{\delta t} .
$$
Cette loi s’appelle **capitalisation continue**, et $\delta$ est la **force d’intérêt**. La capitalisation continue est équivalente à une capitalisation à intérêts composés au taux annuel $i$ lorsque $e^{\delta} = 1 + i$, c’est-à-dire
$$
\delta = \ln(1 + i),
\qquad
i = e^{\delta} - 1 .
$$
Au taux nominal annuel de $12\%$, la valeur acquise après un an vaut $1120$ euros pour un capital initial de $1000$ euros avec une seule capitalisation. Le même capital atteint $1126{,}83$ euros avec une capitalisation mensuelle et $1000\,e^{0{,}12} \approx 1127{,}50$ euros avec une capitalisation continue. Un taux annuel de $5\%$ correspond à une force d’intérêt de $\delta = \ln 1{,}05 \approx 4{,}879\%$. Les modèles théoriques utilisent la capitalisation continue, car $e^{\delta t}$ est facile à dériver et à intégrer. C’est le cas du calcul de la valeur actuelle d’un flux continu de trésorerie étudié dans le chapitre sur le calcul intégral et ses applications économiques.

::grafico{punti="1,1120,pieno;2,1123.6,pieno;3,1124.864,pieno;4,1125.509,pieno;5,1125.882,pieno;6,1126.162,pieno;7,1126.351,pieno;8,1126.493,pieno;9,1126.603,pieno;10,1126.691,pieno;11,1126.763,pieno;12,1126.825,pieno" asintoti="y=1127.497" xmin=-2 xmax=14 ymin=1116 ymax=1130 nomi="k,M" titolo="Valeur acquise après un an de $1000$ euros au taux nominal de $12\%$ multiplié par $k$ : les valeurs augmentent avec $k$ et approchent $1000\,e^{0{,}12} \approx 1127{,}50$ euros"}

:::dimostrazione
L’idée est d’écrire la valeur acquise après $t$ ans comme une puissance d’une expression à laquelle s’applique la limite standard. Après $t$ ans il y a des périodes $k\,t$, donc la valeur acquise est
$$
C \left( 1 + \frac{\delta}{k} \right)^{k t} = C \left[ \left( 1 + \frac{\delta}{k} \right)^{k} \right]^{t} .
$$
Par la limite standard avec $r = \delta$, l’expression entre crochets tend vers $e^{\delta}$ comme $k \to +\infty$, et la fonction $y \mapsto y^{t}$ est continue, de sorte que la valeur acquise tend vers $C\,(e^{\delta})^{t} = C\,e^{\delta t}$. L’équivalence avec le taux annuel $i$ exige que les deux valeurs acquises après une année coïncident, c’est-à-dire $e^{\delta} = 1 + i$ ; en prenant le logarithme donne $\delta = \ln(1 + i)$, puis $e^{\delta t} = (1 + i)^{t}$ pour chaque $t$.
:::
::::

## Équivalence financière et échéance moyenne

:::definizione{#equivalenza-finanziaria titolo="Équivalence financière"}
Deux montants, $C_1$ disponibles aux moments $t_1$ et $C_2$ disponibles au moment $t_2$, sont **financièrement équivalents** au taux $i$, sous intérêt composé, s’ils ont la même valeur actuelle :
$$
C_1\,(1 + i)^{-t_1} = C_2\,(1 + i)^{-t_2} .
$$
Plus généralement, deux ensembles de flux sont équivalents si les sommes de leurs valeurs actuelles sont égales. L’équivalence permet de remplacer un plan de paiement par un autre sans avantage pour l’une ou l’autre des parties. À $5\%$, $1000$ euros en un an sont équivalents à $1050$ euros en deux ans, parce que $1000 \cdot 1{,}05^{-1} = 1050 \cdot 1{,}05^{-2}$.
:::

::::teorema{#equivalenza-data titolo="Indépendance de la date d’évaluation"}
En vertu des intérêts composés, si deux séries de montants ont la même valeur à une date d’évaluation $\tau$, ils ont la même valeur à toute autre date.

Pour cette raison, l’équivalence peut être définie avec la seule valeur actuelle, et dans les problèmes on peut choisir la date de comparaison la plus pratique, par exemple la date d’échéance du dernier paiement, et éviter les exposants négatifs.

:::dimostrazione
Ramener tous les montants d’une date à une autre revient à les multiplier par un même facteur. La valeur à $\tau$ d’un montant $C_h$ disponible au moment $t_h$ est $C_h\,(1 + i)^{\tau - t_h}$, tant pour $t_h \leq \tau$ (valeur acquise) que pour $t_h > \tau$ (valeur actuelle). On a
$$
\sum_h C_h\,(1 + i)^{\tau' - t_h} = (1 + i)^{\tau' - \tau} \sum_h C_h\,(1 + i)^{\tau - t_h} ,
$$
Ainsi, la valeur à $\tau'$ de chaque ensemble est la valeur à $\tau$ multipliée par $(1 + i)^{\tau' - \tau}$. Si les valeurs à $\tau$ coïncident, les valeurs à $\tau'$ coïncident également.
:::
::::

:::attenzione
En vertu de l’équivalence d’intérêt simple *dépend* à la date choisie. Avec $10\%$ simple intérêt, $1000$ euros aujourd’hui et $1100$ euros en un an ont la même valeur à la date $1$, parce que $1000 \cdot (1 + 0{,}1) = 1100$. A la date $2$, au lieu de cela, le premier montant vaut $1000 \cdot (1 + 0{,}2) = 1200$ euros et le second $1100 \cdot (1 + 0{,}1) = 1210$ euros, de sorte que les deux montants ne sont plus équivalents.
:::

:::definizione{#scadenza-media titolo="Échéance moyenne"}
Soit $C_1, \dots, C_n$ des quantités positives disponibles aux moments $t_1, \dots, t_n$, avec le total $S = C_1 + \dots + C_n$. Le **échéance moyenne** est le moment $t^*$ où le paiement unique de $S$ est équivalent aux paiements initiaux. Sous intérêt composé, la condition est
$$
S\,(1 + i)^{-t^*} = \sum_{h=1}^{n} C_h\,(1 + i)^{-t_h} ,
$$
et prendre le logarithme donne
$$
t^* = \frac{\ln S - \ln \displaystyle\sum_{h=1}^{n} C_h\,(1 + i)^{-t_h}}{\ln(1 + i)} .
$$
Elle permet de remplacer plusieurs dettes par un versement unique de même montant total. Avec $2000$ euros dus en un an, $3000$ euros en trois ans et $i = 5\%$, la valeur actuelle des deux dettes est de $2000 \cdot 1{,}05^{-1} + 3000 \cdot 1{,}05^{-3} \approx 4496{,}27$ euros, donc
$$
t^* = \frac{\ln 5000 - \ln 4496{,}27}{\ln 1{,}05} \approx 2{,}18 \text{ ans} .
$$
:::

:::teorema{#scadenza-media-aritmetica titolo="Échéance moyenne en escompte commercial"}
Si les montants sont actualisés avec un rabais commercial à un taux $d$, avec tous les temps inférieurs à $\dfrac{1}{d}$, la date d’échéance moyenne est la moyenne arithmétique pondérée des délais de paiement, les montants étant des pondérations,
$$
t^* = \frac{C_1 t_1 + \dots + C_n t_n}{C_1 + \dots + C_n} ,
$$
et il ne dépend pas de $d$. En effet, la condition $S\,(1 - d\,t^*) = \sum_h C_h\,(1 - d\,t_h)$ se réduit à $S\,d\,t^* = d \sum_h C_h\,t_h$, parce que $S = \sum_h C_h$ et un divise par $S\,d$. Dans l’exemple précédent, la moyenne pondérée est de $\dfrac{2000 \cdot 1 + 3000 \cdot 3}{5000} = 2{,}2$ ans, une valeur proche de celle de la valeur sous intérêt composé, et la formule est souvent utilisée comme approximation.
:::

## Rentes

:::definizione{#rendita titolo="Rente"}
Une **rente** est une suite de montants, appelés **versements**, disponibles à intervalles réguliers. Ici, les paiements sont constants, égaux à $R$, et la période est celle à laquelle le taux $i$ se réfère. On distingue les rentes selon les critères suivants.

- une **rente à terme échu** si les paiements tombent à la fin de chaque période, ou une **rente à terme à échoir** s’ils tombent au début ;
- **immédiate** si la première période commence aujourd’hui, ou **différée** par période $p$ si elle commence en période $p$ ;
- une **rente temporaire** si elle comporte $n$ versements, ou une **rente perpétuelle** si les versements se poursuivent indéfiniment.

La **valeur actuelle** de la rente est la somme des valeurs actuelles des paiements. La **valeur acquise** est la somme de leurs valeurs à la fin de la dernière période. Le loyer payé au début de chaque mois est une rente payable. Les versements hypothécaires versés à la fin de chaque période constituent une rente à terme échu.
:::

:::richiamo{titolo="Somme des termes d’une suite géométrique"}
Si $q \neq 1$, alors $a_1 + a_1 q + \dots + a_1 q^{\,n-1} = a_1\,\dfrac{1 - q^{\,n}}{1 - q}$.
:::

::::teorema{#rendita-posticipata titolo="Rente immédiate à terme échu"}
Soit $i > 0$ et $n \geq 1$. La valeur actuelle et la valeur acquise d’une rente à terme échu non différée avec des paiements $n$ de $R$ sont
$$
V = R\,a_{\overline{n}|i},
\qquad
M = R\,s_{\overline{n}|i},
\qquad
\text{avec} \quad
a_{\overline{n}|i} = \frac{1 - (1 + i)^{-n}}{i},
\quad
s_{\overline{n}|i} = \frac{(1 + i)^{n} - 1}{i} .
$$
Les chiffres $a_{\overline{n}|i}$ et $s_{\overline{n}|i}$ (lire « $a$ angle $n$ au taux $i$) sont la valeur actuelle et la valeur acquise d’une rente avec des paiements de $1$, et $s_{\overline{n}|i} = (1 + i)^{n}\,a_{\overline{n}|i}$. Dix paiements de fin d’année de $1000$ euros à $4\%$ ont une valeur actuelle de $1000\,a_{\overline{10}|0{,}04} \approx 8110{,}90$ euros et une valeur acquise de $1000\,s_{\overline{10}|0{,}04} \approx 12\,006{,}11$ euros, comme dans l’exemple de dépôts périodiques dans le sujet sur les suites, progressions et séries.

::grafico{assi=0 uguale=1 linee="-0.4,0 6.2,0" vettori="1,0,1,1.4,R;2,0,2,1.4,R;3,0,3,1.4,R;4,0,4,1.4,R;5,0,5,1.4,R" unicolore=1 punti="0,0,pieno;5,0,pieno" etichette="0,-0.45,0;1,-0.45,1;2,-0.45,2;3,-0.45,3;4,-0.45,4;5,-0.45,n;0,0.45,V;5.4,0.35,M" xmin=-1 xmax=7 ymin=-1 ymax=2 titolo="Dans cette rente à terme échu non différée, les paiements $n$ de $R$ tombent à la fin des périodes $1, 2, \dots, n$. La valeur actuelle $V$ est mesurée au temps $0$ et la valeur acquise $M$ au temps $n$"}

:::dimostrazione
L’idée est de reconnaître la valeur actuelle comme la somme d’une suite géométrique. Le paiement effectué au temps $h$ vaut $R\,v^{h}$ aujourd’hui, avec $v = (1 + i)^{-1}$, donc
$$
V = R\,v + R\,v^{2} + \dots + R\,v^{n} .
$$
C’est la somme des termes $n$ d’une suite géométrique avec premier terme $R\,v$ et rapport commun $v \neq 1$, donc
$$
V = R\,v\,\frac{1 - v^{n}}{1 - v} = R\,\frac{1 - (1 + i)^{-n}}{i} ,
$$
parce que $1 - v = \dfrac{i}{1 + i}$ et donc $\dfrac{v}{1 - v} = \dfrac{1}{i}$. La valeur acquise est la valeur de $V$ portée au temps $n$, soit $M = V\,(1 + i)^{n} = R\,\dfrac{(1 + i)^{n} - 1}{i}$.
:::
::::

:::teorema{#rendita-anticipata titolo="Rente immédiate à terme à échoir"}
Selon les mêmes hypothèses, la rente non différée due avec des paiements $n$ de $R$ a une valeur actuelle et une valeur acquise
$$
V = R\,(1 + i)\,a_{\overline{n}|i},
\qquad
M = R\,(1 + i)\,s_{\overline{n}|i} .
$$
Chaque paiement est effectué une période plus tôt que dans la rente à terme échu, de sorte que chaque valeur doit être multipliée par $1 + i$. Les dix paiements de $1000$ euros à $4\%$ effectués au début de chaque année valent aujourd’hui $1{,}04 \cdot 8110{,}90 \approx 8435{,}33$ euros.
:::

:::teorema{#rendita-differita titolo="Rente différée"}
Une rente à terme échu avec des versements $n$ de $R$ différés par périodes $p$, avec le premier versement au moment $p + 1$, a valeur actuelle
$$
V = R\,(1 + i)^{-p}\,a_{\overline{n}|i} .
$$
Au moment $p$, la rente est une rente à terme échu non différée d’une valeur de $R\,a_{\overline{n}|i}$. Le facteur $(1 + i)^{-p}$ actualise ce montant à la date $0$. Les dix paiements de $1000$ euros à $4\%$ reportés de $2$ ans valent aujourd’hui $1{,}04^{-2} \cdot 8110{,}90 \approx 7498{,}98$ euros.

::grafico{assi=0 uguale=1 linee="-0.4,0 6.6,0" vettori="3,0,3,1.4,R;4,0,4,1.4,R;5,0,5,1.4,R;6,0,6,1.4,R" unicolore=1 punti="0,0,pieno;2,0,pieno" etichette="0,-0.45,0;1,-0.45,1;2,-0.45,p;3,-0.45,p + 1;6,-0.45,p + n;0,0.45,V;1,0.45,différé" segmenti="0,0.2,2,0.2" xmin=-1 xmax=7 ymin=-1 ymax=2 titolo="Dans cette rente à terme échu différée de périodes $p$, le premier paiement tombe au moment $p + 1$ et le dernier au moment $p + n$"}

:::

::::teorema{#rendita-perpetua titolo="Rente perpétuelle"}
Soit $i > 0$. Une perpétuité avec des paiements en fin de période de $R$ et une perpétuité due ont des valeurs actuelles
$$
V = \frac{R}{i}
\qquad \text{et} \qquad
V = \frac{R\,(1 + i)}{i} .
$$
Une perpétuité n’a pas de valeur acquise terminale car elle n’a pas de date de paiement finale. La valeur actuelle sert à évaluer un actif qui produit un revenu constant sans date de fin, comme un terrain loué. A $5\%$ un loyer annuel de $500$ euros payé à la fin de l’année vaut $\dfrac{500}{0{,}05} = 10\,000$ euros, et si elle est payée à l’avance, elle vaut $10\,500$ euros.

:::dimostrazione
La valeur actuelle de la durée de la rente avec les paiements de fin de période est la limite de $n \to +\infty$ de la valeur actuelle de la rente de $n$. Comme $0 < (1 + i)^{-1} < 1$, par la limite de la suite géométrique on a $(1 + i)^{-n} \to 0$, donc
$$
R\,a_{\overline{n}|i} = R\,\frac{1 - (1 + i)^{-n}}{i} \to \frac{R}{i} .
$$
C’est le même résultat que la série géométrique du sujet sur les suites, les progressions et les séries. Pour la durée du paiement, chaque paiement est effectué une période plus tôt, et une multiplie par $1 + i$.
:::
::::

:::esempio{titolo="Montant et nombre de versements"}
La formule $V = R\,a_{\overline{n}|i}$ relie quatre quantités, et l’une d’elles peut être trouvée des trois autres. Un prêt de $20\,000$ euros à rembourser en paiements de fin d’exercice $5$ à $3\%$ nécessite le paiement
$$
R = \frac{20\,000}{a_{\overline{5}|0{,}03}} = \frac{20\,000 \cdot 0{,}03}{1 - 1{,}03^{-5}} \approx 4367{,}09 \text{ euros} .
$$
Si le paiement est fixe, on obtient de $1 - (1 + i)^{-n} = \dfrac{V\,i}{R}$
$$
n = -\frac{\ln\left( 1 - \dfrac{V\,i}{R} \right)}{\ln(1 + i)} ,
$$
qui n’a de sens *que* si $R > V\,i$, c’est-à-dire si le paiement dépasse les intérêts de la première période ; sinon la dette ne diminue jamais. En général, $n$ n’est pas un entier, et il est arrondi au entier suivant en ajustant le dernier paiement.
:::

## Amortissement des prêts

:::definizione{#ammortamento titolo="Tableau d’amortissement"}
Un prêt de $S$ pris au moment $0$ au taux $i$ est **amorti** avec $n$ versements $R_1, \dots, R_n$ payés à la fin de chaque période. Chaque versement se divise en deux parties,
$$
R_k = Q_k + I_k ,
$$
où la **part des intérêts** $I_k = i\,S_{k-1}$ correspond aux intérêts de la période sur le capital restant dû, tandis que la **part du capital remboursé** $Q_k$ réduit la dette. Le **capital restant dû** après le paiement de l’acompte $k$ est $S_k = S_{k-1} - Q_k$, avec $S_0 = S$. Le remboursement intégral impose
$$
S_n = 0,
\qquad \text{c’est-à-dire} \qquad
Q_1 + Q_2 + \dots + Q_n = S .
$$
Le **tableau d’amortissement** est le tableau qui énumère, période par période, l’acompte, la part de capital, la partie d’intérêt et le solde impayé. Les deux horaires les plus utilisés sont l’amortissement français et l’amortissement italien.
:::

::::teorema{#debito-residuo titolo="Capital restant dû"}
Dans un calendrier d’amortissement, le solde impayé satisfait $S_k = (1 + i)\,S_{k-1} - R_k$, et après les versements $k$, il est égal à
$$
S_k = \sum_{h=k+1}^{n} R_h\,(1 + i)^{-(h - k)}
\qquad \text{(méthode prospective)} ,
$$
c’est-à-dire la valeur, au moment $k$, des versements qui restent à payer. En particulier, $S = S_0$ est la valeur actuelle de tous les versements, de sorte que le prêt et les versements sont équivalents sur le plan financier. Le solde restant est la somme à verser pour rembourser le prêt au plus tôt après le versement $k$.

:::dimostrazione
L’idée est de créer une relation entre deux soldes en souffrance consécutifs et de l’appliquer en arrière à partir de $S_n = 0$. Comme $Q_k = R_k - I_k = R_k - i\,S_{k-1}$, on a
$$
S_k = S_{k-1} - Q_k = S_{k-1} + i\,S_{k-1} - R_k = (1 + i)\,S_{k-1} - R_k .
$$
Il s’ensuit que $S_{k-1} = \dfrac{S_k + R_k}{1 + i}$. L’application de cette relation avec $k = n$ et $S_n = 0$ donne $S_{n-1} = R_n\,(1 + i)^{-1}$ ; l’application donne à nouveau $S_{n-2} = R_{n-1}\,(1 + i)^{-1} + R_n\,(1 + i)^{-2}$, et continuer à l’index $k$ donne la formule.
:::
::::

::::teorema{#ammortamento-francese titolo="Amortissement par annuités constantes, méthode française"}
En vertu de **Amortissement par annuités constantes, méthode française**, tous les paiements $n$ ont le même montant. Alors
$$
R = \frac{S}{a_{\overline{n}|i}},
\qquad
Q_1 = R - i\,S,
\qquad
Q_{k+1} = Q_k\,(1 + i),
\qquad
S_k = R\,a_{\overline{n-k}|i} .
$$
Les amortissements du capital forment une suite géométrique croissante de raison $1 + i$. Les intérêts diminuent, car le capital restant dû qui sert à les calculer diminue. C’est le calendrier utilisé pour les hypothèques avec paiements fixes. Avec $S = 3000$ euros, $n = 3$ et $i = 10\%$ l’acompte est de $R = \dfrac{3000}{a_{\overline{3}|0{,}1}} \approx 1206{,}34$ euros, et le calendrier est le suivant (montants en euros, arrondis au centime).

| $k$ | $R_k$ | $Q_k$ | $I_k$ | $S_k$ |
| --- | --- | --- | --- | --- |
| $0$ | | | | $3000{,}00$ |
| $1$ | $1206{,}34$ | $906{,}34$ | $300{,}00$ | $2093{,}66$ |
| $2$ | $1206{,}34$ | $996{,}98$ | $209{,}37$ | $1096{,}68$ |
| $3$ | $1206{,}34$ | $1096{,}68$ | $109{,}67$ | $0{,}00$ |

:::dimostrazione
Par le théorème sur le solde impayé, $S$ est la valeur actuelle des versements, qui forment une rente à terme échu non différée, donc $S = R\,a_{\overline{n}|i}$ et on obtient $R$. De la même façon, $S_k$ est la valeur au temps $k$ des autres versements $n - k$, c’est-à-dire $R\,a_{\overline{n-k}|i}$. Lors de la première échéance, le capital remboursé est égal au versement diminué des intérêts sur la dette initiale. Pour deux versements consécutifs, on a $R = Q_k + i\,S_{k-1} = Q_{k+1} + i\,S_k$ ; soustraction donne $Q_{k+1} - Q_k = i\,(S_{k-1} - S_k) = i\,Q_k$, donc $Q_{k+1} = Q_k\,(1 + i)$.
:::
::::

:::teorema{#ammortamento-italiano titolo="Amortissement constant du capital, méthode italienne"}
En vertu de la **Amortissement constant du capital, méthode italienne**, la part de capital de chaque paiement a le même montant. Alors
$$
Q = \frac{S}{n},
\qquad
S_k = S \left( 1 - \frac{k}{n} \right),
\qquad
I_k = i\,S\,\frac{n - k + 1}{n},
\qquad
R_k = \frac{S}{n} + I_k .
$$
Les formules découlent des définitions, car après $k$ les versements, la dette a diminué de $k$ parties égales. Les versements constituent une progression arithmétique décroissante avec la différence commune $-\dfrac{i\,S}{n}$, de sorte que les premiers versements sont plus élevés que ceux du calendrier français avec les mêmes données. Avec $S = 12\,000$ euros, $n = 4$ et $i = 5\%$, la part de capital est de $3000$ euros, et le calendrier est le suivant.

| $k$ | $R_k$ | $Q_k$ | $I_k$ | $S_k$ |
| --- | --- | --- | --- | --- |
| $0$ | | | | $12\,000$ |
| $1$ | $3600$ | $3000$ | $600$ | $9000$ |
| $2$ | $3450$ | $3000$ | $450$ | $6000$ |
| $3$ | $3300$ | $3000$ | $300$ | $3000$ |
| $4$ | $3150$ | $3000$ | $150$ | $0$ |

L’intérêt total est de $1500$ euros. Dans le tableau d’amortissement à la française, la dette diminue plus lentement au début, car les premiers remboursements de capital sont faibles. Le graphique montre que le capital restant dû demeure supérieur à celui du tableau à l’italienne.

::grafico{f="1000*(1-1.1^(-(10-x)))/(1-1.1^(-10))+0*sqrt(x*(10-x));1000*(1-x/10)+0*sqrt(x*(10-x))" punti="5,616.93,pieno;5,500,pieno" xmin=-2 xmax=12 ymin=-125 ymax=1125 nomi="k,S" legenda="\text{méthode française};\text{méthode italienne}" titolo="Solde en cours d’un prêt de $1000$ euros en versements $10$ à $10\%$ : après $5$ versements $616{,}93$ euros restent dans le programme français et $500$ euros dans le programme italien"}

:::

## Valeur actuelle nette et taux de rentabilité interne

:::definizione{#van titolo="Valeur actuelle nette"}
Un investissement est décrit par les flux de trésorerie $a_0, a_1, \dots, a_n$ à des moments $0, 1, \dots, n$, avec des sorties négatives et des entrées positives. La **valeur actuelle nette** (VAN) calculée au taux d’actualisation $i$ vaut
$$
\operatorname{VAN}(i) = \sum_{k=0}^{n} a_k\,(1 + i)^{-k} = a_0 + \frac{a_1}{1 + i} + \dots + \frac{a_n}{(1 + i)^{n}} .
$$
Le taux $i$ est le rendement des options disponibles, par exemple le taux auquel on peut investir dans une garantie sans risque. Selon le **critère de la VAN**, l’investissement est rentable si $\operatorname{VAN}(i) > 0$, car la valeur actuelle des encaissements dépasse celle des décaissements. Entre deux possibilités, on privilégie celle dont la VAN est la plus élevée. Un investissement qui coûte $1000$ euros et qui rapporte $400$ euros à la fin de chacune des trois années suivantes a, à $5\%$,
$$
\operatorname{VAN}(0{,}05) = -1000 + 400\,a_{\overline{3}|0{,}05} \approx 89{,}30 \text{ euros} ,
$$
donc il est intéressant comparé à l’investissement à $5\%$.
:::

:::definizione{#tir titolo="Taux de rentabilité interne"}
Le **taux de rentabilité interne** (TRI) d’un investissement est le taux $i^* > -1$ qui annule sa valeur actuelle nette.
$$
\operatorname{VAN}(i^*) = 0 .
$$
Au taux $i^*$ les entrées et sorties sont équivalentes financièrement, donc $i^*$ est le rendement de l’investissement lui-même. Selon le **critère du TRI**, un investissement est intéressant si son TRI dépasse le rendement des autres possibilités de placement. Avec seulement deux périodes, l’équation est quadratique dans le $v = (1 + i^*)^{-1}$ inconnu ; par exemple $-100 + 60\,v + 60\,v^{2} = 0$ donne $v = \dfrac{-3 + \sqrt{69}}{6} \approx 0{,}8844$, donc $i^* \approx 13{,}07\%$. En général, il n’existe pas de formule explicite pour résoudre cette équation. On calcule alors une valeur approchée du TRI.
:::

:::richiamo{titolo="Théorème des valeurs intermédiaires et existence de zéros"}
Soit $f$ une fonction continue sur l’intervalle fermé $[a, b]$, avec $f(a)$ et $f(b)$ du signe opposé. Ensuite, il existe au moins un point $c \in (a, b)$ tel que $f(c) = 0$.
:::

::::teorema{#esistenza-tir titolo="Existence et unicité du TRI"}
Considérer un investissement avec $a_0 < 0$, avec $a_k \geq 0$ pour $k = 1, \dots, n$ et pas tous zéro, et avec
$$
a_0 + a_1 + \dots + a_n > 0 .
$$
Ensuite, la fonction $\operatorname{VAN}(i)$ est continue et décroît strictement pour $i \geq 0$, et elle a un seul et même $i^* > 0$. De plus, $\operatorname{VAN}(i) > 0$ pour $0 \leq i < i^*$ et $\operatorname{VAN}(i) < 0$ pour $i > i^*$.

Pour un tel investissement, un décaissement initial est suivi uniquement d’encaissements dont le total le dépasse. Les deux critères conduisent donc à la même décision, car la VAN au taux $i$ est strictement positive *si et seulement si* $i < i^*$. On peut aussi approcher le TRI par la **méthode bisection**, car la VAN est continue et change de signe.

::grafico{f="-1000+400/(1+x/100)+400/(1+x/100)^2+400/(1+x/100)^3+0*sqrt(x)" punti="0,200,pieno;5,89.3,pieno;9.701,0,vuoto" segmenti="5,0,5,89.3" xmin=-4 xmax=36 ymin=-500 ymax=500 nomi="i,VAN" legenda="\operatorname{VAN}(i) = -1000 + 400\,a_{\overline{3}|i}" titolo="La VAN de l’investissement $(-1000, 400, 400, 400)$ décroît lorsque le taux augmente. Elle vaut $89{,}30$ euros pour $5\%$ et s’annule au TRI $i^* \approx 9{,}70\%$ (taux en pourcentage sur l’axe des abscisses)"}

:::dimostrazione
L’idée est d’appliquer le théorème de valeur intermédiaire pour les zéros sur un intervalle $[0, b]$ avec $b$ assez grand, et d’obtenir un caractère unique de la monotonicité. Chaque terme $a_k\,(1 + i)^{-k}$ est continu pour $i > -1$, donc $\operatorname{VAN}$ est continu. Pour $k \geq 1$ avec $a_k > 0$, le terme $a_k\,(1 + i)^{-k}$ est décroissante stricte, car $(1 + i)^{k}$ augmente, les termes avec $a_k = 0$ sont zéro. Au moins un $a_k$ est positif, donc $\operatorname{VAN}$ est décroissante stricte.

Pour $i = 0$ on a $\operatorname{VAN}(0) = a_0 + a_1 + \dots + a_n > 0$ par hypothèse. Comme $i \to +\infty$ chaque terme avec $k \geq 1$ tend vers $0$, donc $\operatorname{VAN}(i) \to a_0 < 0$, et par la définition de la limite il existe $b > 0$ avec $\operatorname{VAN}(b) < 0$. Le théorème de valeur intermédiaire pour zéros s’applique à la fonction $\operatorname{VAN}$ sur l’intervalle $[0, b]$, et garantit un zéro $i^* \in (0, b)$. Une fonction qui diminue strictement prend chaque valeur au plus une fois, de sorte que le zéro est unique, et le signe de $\operatorname{VAN}$ est positif avant $i^*$ et négatif après.
:::
::::

:::esempio{titolo="Calcul du TRI par dichotomie"}
Pour l’investissement $(-1000, 400, 400, 400)$, on obtient $\operatorname{VAN}(0) = 200 > 0$ et $\operatorname{VAN}(0{,}2) \approx -157{,}41 < 0$, donc le TRI appartient à $(0;\ 0{,}2)$. À chaque étape, on calcule la VAN au milieu de l’intervalle et on retient la moitié aux bornes de laquelle la VAN prend des valeurs de signes opposés.

| intervalle | milieu | VAN au milieu de l’intervalle | moitié retenue |
| --- | --- | --- | --- |
| $[0;\ 0{,}2]$ | $0{,}1$ | $-5{,}26$ | gauche |
| $[0;\ 0{,}1]$ | $0{,}05$ | $89{,}30$ | droite |
| $[0{,}05;\ 0{,}1]$ | $0{,}075$ | $40{,}21$ | droite |
| $[0{,}075;\ 0{,}1]$ | $0{,}0875$ | $17{,}05$ | droite |
| $[0{,}0875;\ 0{,}1]$ | $0{,}09375$ | $5{,}79$ | droite |

Après cinq étapes, le TRI appartient à $[0{,}09375;\ 0{,}1]$, intervalle de largeur $0{,}00625$. En poursuivant les calculs, on trouve $i^* \approx 9{,}70\%$. Chaque étape divise la largeur de l’intervalle par deux. Pour obtenir le TRI à $0{,}01\%$ près à partir d’un intervalle de largeur $0{,}2$, il suffit donc de $11$ étapes puisque $\dfrac{0{,}2}{2^{11}} < 0{,}0001$.
:::

:::attenzione
Si les flux de trésorerie changent plusieurs fois de signe, le TRI peut ne pas être unique. La transaction $(-10\,000,\ 26\,000,\ -16\,800)$ a
$$
\operatorname{VAN}(i) = -10\,000 + 26\,000\,v - 16\,800\,v^{2}, \qquad v = (1 + i)^{-1},
$$
qui s’annule pour $v = \dfrac{5}{6}$ et pour $v = \dfrac{5}{7}$, c’est-à-dire pour $i = 20\%$ et pour $i = 40\%$. Dans ce cas, le critère du TRI ne donne pas un rendement unique. On utilise donc le critère de la VAN.

::grafico{f="-10000+26000/(1+x/100)-16800/(1+x/100)^2+0*sqrt((x-10)*(50-x))" punti="20,0,vuoto;40,0,vuoto" xmin=0 xmax=50 ymin=-400 ymax=100 nomi="i,VAN" legenda="\operatorname{VAN}(i)" titolo="La VAN de la transaction $(-10\,000,\ 26\,000,\ -16\,800)$, avec le taux en pourcentage sur l’axe horizontal, s’annule pour $i = 20\%$ et pour $i = 40\%$"}

:::
