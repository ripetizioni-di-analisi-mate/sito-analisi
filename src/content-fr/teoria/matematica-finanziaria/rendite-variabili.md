---
titolo: "Rentes à termes variables, flux continus et plans d’épargne"
sommario: "Évaluer des versements irréguliers ou en progression arithmétique ou géométrique, des flux de trésorerie continus et des plans d’épargne."
---

## Évaluation de versements irréguliers

:::definizione{#rendita-generica titolo="Valeur d’une rente à termes variables"}
Une **rente à termes variables** est une suite de versements dont le montant peut varier d’une échéance à l’autre. On note $R_k$ le versement de rang $k$ et $t_k$ sa date d’échéance comptée à partir d’aujourd’hui. Si $i>-1$ est le taux effectif par unité de temps choisie, définissez $q=1+i$ et $v=q^{-1}$. Les **valeur actuelle** $V_0$ et les **valeur acquise** $M_T$ à une date $T\geq t_n$ sont
$$
V_0=\sum_{k=1}^n R_kv^{t_k},
\qquad
M_T=\sum_{k=1}^n R_kq^{T-t_k}.
$$
Pour chaque paiement, la durée d’actualisation va d’aujourd’hui à la date d’échéance. La période d’accumulation est l’heure entre la date d’échéance et la date finale. Depuis $q^{T-t_k}=q^Tv^{t_k}$, la valeur acquise est également $M_T=q^TV_0$. Cette relation permet de vérifier le résultat obtenu en accumulant chaque paiement directement à la date finale.
:::

:::esempio{titolo="Trois encaissements à des dates différentes"}
Un contrat paie $220$ euros en un an, $363$ euros en deux ans et $1331$ euros en trois ans. À un taux annuel effectif de $10\%$, les trois valeurs actuelles sont respectivement de $200$, $300$ et $1000$ euros. Par conséquent
$$
V_0=\frac{220}{1.1}+\frac{363}{1.1^2}
+\frac{1331}{1.1^3}=1500\,\mathrm{EUR}.
$$
Au moment $3$, le paiement final tombe à la date d’évaluation elle-même, de sorte qu’il entre la valeur acquise à son montant nominal. Les deux autres paiements gagnent des intérêts pendant deux ans et un an, respectivement. Cela donne $M_3=220\cdot1.1^2+363\cdot1.1+1331=1996.50\,\mathrm{EUR}$, le même montant obtenu à partir de $1500\cdot1.1^3$.

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=4.1 ymin=-0.45 ymax=2.35 linee="-0.3,0 3.5,0;3.38,0.06 3.5,0 3.38,-0.06;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04;3,-0.04 3,0.04" vettori="1,0,1,0.331;2,0,2,0.546;3,0,3,2.0" etichette="0.85,0.44,220;1.85,0.66,363;2.8,2.12,1331;-0.04,-0.2,0;0.96,-0.2,1;1.96,-0.2,2;2.96,-0.2,3;3.55,-0.03,t (années)" titolo="Recettes de $220$, $363$ et $1331$ euros aux moments $1$, $2$ et $3$. Les flèches ascendantes indiquent les reçus, et leur hauteur est proportionnelle aux montants."}

:::

:::attenzione
L’indice d’un paiement coïncide avec la date d’échéance qui lui est applicable seulement pour une rente immédiate avec des paiements d’une période à part. Si les recettes de $100$ et $110$ euros sont dues aujourd’hui et en un an, leur valeur actuelle à $10\%$ est de $100+100=200$ euros. Les traiter comme des paiements aux moments $1$ et $2$ ferait remonter la date d’évaluation d’une année complète et donnerait $\dfrac{200}{1.1}$ euros.
:::

## Versements en progression arithmétique

::::teorema{#progressione-aritmetica titolo="Versements augmentant d’un montant constant"}
Une rente avec des paiements $n\geq1$ en arrérages est **en progression arithmétique** si la différence $d$ entre des paiements consécutifs est constante. Puisque le premier paiement est $R_1$, le numéro de paiement $k$ est $R_k=R_1+(k-1)d$. Sa valeur actuelle peut être écrite comme
$$
V_0=R_1a_{\overline n|i}+dG_n(v),
\qquad
a_{\overline n|i}=\sum_{k=1}^n v^k,
\qquad
G_n(v)=\sum_{k=1}^n(k-1)v^k.
$$
Pour $v\ne1$, nous avons
$$
G_n(v)=\frac{v^2-nv^{n+1}+(n-1)v^{n+2}}{(1-v)^2}.
$$
Pour $i=0$, nous avons $v=1$, donc $G_n(1)=\dfrac{n(n-1)}{2}$ et $a_{\overline n|0}=n$. Cette décomposition montre la part de la valeur actuelle attribuable à la base commune $R_1$ et la part attribuable aux augmentations qui s’accumulent à partir du deuxième versement.

:::dimostrazione
Par linéarité de la somme, nous pouvons calculer $R_1$ à partir des termes constants et $d$ à partir des termes qui dépendent de $k$. Pour obtenir la formule pour $G_n(v)$, commencer par la somme géométrique finie $S_n(v)=\sum_{j=0}^{n-1}v^j=\dfrac{1-v^n}{1-v}$. La différenciation des termes par terme et la multiplication par $v^2$ donne
$$
\begin{aligned}
v^2 S_n'(v)
&=\sum_{j=1}^{n-1}jv^{j+1}=G_n(v)\\[6pt]
&=\frac{v^2(1-v^n)-nv^{n+1}(1-v)}{(1-v)^2}.
\end{aligned}
$$
L’élargissement du numérateur donne l’expression requise. Lorsque $v=1$, la somme définissant $G_n(v)$ contient les entiers de $0$ à $n-1$, la formule de la somme arithmétique s’applique.
:::
::::

:::esempio{titolo="Calcul du versement initial à partir de la valeur actuelle"}
Trois paiements annuels ont une valeur actuelle de $650$ euros à zéro intérêt. Chaque paiement après le premier dépasse le paiement précédent de $50$ euros. À zéro intérêt, la valeur actuelle est égale à la somme des montants, de sorte que
$$
650=R_1+(R_1+50)+(R_1+100)=3R_1+150.
$$
Le premier paiement est $\dfrac{500}{3}\,\mathrm{EUR}$ et le dernier est $\dfrac{800}{3}\,\mathrm{EUR}$. À un taux positif, nous trouverions le même inconnu en affacturant $R_1$ avec le coefficient $a_{\overline 3|i}$, puisque le montant de base apparaît une fois dans chaque paiement.
:::

:::osservazione
Si $d<0$, les paiements diminuent. Pour vérifier que tous les reçus sont non négatifs, il suffit de vérifier $R_1+(n-1)d\geq0$, puisque le dernier paiement est le plus petit. Cette condition est également utile pour la résolution de $n$. Par exemple, à partir de $240$ euros avec une diminution de $70$ euros par période, le quatrième paiement est de $30$ euros et le cinquième serait de $-40$ euros. Un calendrier composé entièrement de reçus peut donc durer au plus quatre dates de paiement avec ces paramètres.

::grafico{curve="t,240-70*(t-1),1,5" xmin=0 xmax=5.8 ymin=-80 ymax=320 nomi="k,euro" punti="1,240,pieno;2,170,pieno;3,100,pieno;4,30,pieno;5,-40,vuoto" segmenti="1,0,1,240;2,0,2,170;3,0,3,100;4,0,4,30;5,0,5,-40" etichette="1.12,262,240;2.12,192,170;3.12,122,100;4.12,52,30;5.15,-58,−40" legenda="R_k=240-70(k-1)" titolo="Une séquence de paiement arithmétique avec $R_1=240$ euros et $d=-70$ euros. Les cercles remplis marquent les quatre premiers paiements. Le cercle ouvert marque le cinquième, ce qui serait négatif."}

:::

:::esempio{titolo="Valeur d’une augmentation à partir de la deuxième année"}
Le prix d’une rente de deux ans dépend de deux paiements. La première est $200$ euros et la seconde $260$ euros. Au taux annuel de $10\%$, le contrat peut être divisé en une rente de deux paiements de $200$ euros et un reçu supplémentaire de $60$ euros au moment $2$. Par conséquent
$$
V_0=200(v+v^2)+60v^2.
$$
La différence $d=60$ n’apparaît qu’au moment $2$ car le premier paiement correspond déjà au montant de base. Si le deuxième reçu tombait à $140$ euros, nous remplacerions $d=-60$ dans la même formule. La valeur diminuerait de $120v^2$ euros, la valeur actuelle de la variation du deuxième paiement seulement.
:::

## Versements en progression géométrique

::::teorema{#progressione-geometrica titolo="Versements augmentant à taux constant"}
Supposons que les paiements $n\geq1$ en arrérages avec premier paiement $R_1$ suivent la règle $R_k=R_1(1+g)^{k-1}$, où $g>-1$. Le paramètre $g$ est le taux de variation effectif du paiement par période, et $i>-1$ est le taux d’intérêt effectif pour la même période. Le rapport des valeurs actuelles successives est $\rho=(1+g)v$. Les formules suivantes sont donc retenues.

- Si $i\ne g$, alors $V_0=\dfrac{R_1}{i-g}\left(1-\rho^n\right)$.
- Si $i=g$, alors $V_0=\dfrac{nR_1}{1+i}$.

Le numérateur utilise la quantité de *premier versement effectif*. Si le contrat spécifie aujourd’hui un montant de base et demande le premier ajustement avant paiement, le premier montant à escompter est la base multipliée par $1+g$.

:::dimostrazione
Comme le paiement $k$ a déjà fait l’objet d’ajustements $k-1$ et est dû en périodes $k$, sa valeur actuelle est
$$
R_1(1+g)^{k-1}v^k=R_1v\,\rho^{k-1}.
$$
Si $\rho\ne1$, la somme des termes $n$ est $R_1v\dfrac{1-\rho^n}{1-\rho}$. Depuis $1-\rho=(i-g)v$, cela donne la première formule. Si $\rho=1$, chaque terme est égal à $R_1v$ et la somme donne la deuxième formule.
:::
::::

:::esempio{titolo="Versements de même valeur actualisée"}
Un abonnement fournit quatre recettes annuelles, la première étant de $110$ euros en un an. Les montants augmentent de $10\%$ par an, et le taux d’évaluation est également de $10\%$. Les deux premières valeurs actuelles sont $\dfrac{110}{1.1}=100$ euros et $\dfrac{121}{1.1^2}=100$ euros. Le ratio $\rho$ est de $1$, donc chacun des deux autres paiements contribue également à $100$ euros et la valeur actuelle totale est de $400$ euros.
:::

:::osservazione
Si $i>g$, les valeurs actuelles diminuent parce que $\rho<1$, même lorsque les montants nominaux augmentent. Si $i<g$, les valeurs actuelles augmentent parce que $\rho>1$. Pour une rente de paiement positif, la valeur demeure positive dans les deux cas. Lorsque $i<g$, le dénominateur $i-g$ et le facteur $1-\rho^n$ sont tous deux négatifs, leur rapport est donc positif. Par exemple, avec $R_1=100$ euros, $g=10\%$ et $i=20\%$, le sixième paiement est de $100\cdot1.1^5=161.05$ euros et sa valeur actuelle est de $\dfrac{161.05}{1.2^6}\approx53.94$ euros.

::grafico{curve="t,100*1.1^(t-1),1,6;t,100*1.1^(t-1)/1.2^t,1,6" xmin=0 xmax=6.6 ymin=0 ymax=200 nomi="k,euro" punti="1,100,pieno;2,110,pieno;3,121,pieno;4,133.1,pieno;5,146.41,pieno;6,161.051,pieno;1,83.333,vuoto;2,76.389,vuoto;3,70.023,vuoto;4,64.188,vuoto;5,58.839,vuoto;6,53.936,vuoto" legenda="R_k=100\cdot1.1^{k-1};R_kv^k\ \text{avec}\ i=20\%" titolo="Les paiements augmentent à $10\%$ par période (cercles remplis) et leurs valeurs actuelles à $20\%$ (cercles ouverts). Depuis $\rho=\dfrac{1.1}{1.2}<1$, les valeurs actuelles diminuent même à mesure que les paiements augmentent."}

:::

:::esempio{titolo="Évaluation d’une rente différée"}
Une rente de trois versements donne son premier reçu de $121$ euros au moment $2$. Les paiements augmentent de $10\%$ par période et le taux d’évaluation est de $10\%$. Au moment $1$, les trois montants actualisés sont égaux et s’élèvent à $3\cdot\dfrac{121}{1.1}=330\,\mathrm{EUR}$. Temps $1$ est d’un an à partir d’aujourd’hui, donc la valeur actuelle est $\dfrac{330}{1.1}=300\,\mathrm{EUR}$. Les paiements sont reportés d’une période par rapport aux dates $1,2,3$, donc le facteur d’actualisation supplémentaire est $v$.
:::

## Rentes perpétuelles croissantes et différé

::::teorema{#perpetuita-crescente titolo="Valeur d’une rente perpétuelle croissante"}
Une perpétuité effectue son premier paiement $R_1>0$ au moment $1$ et ses paiements changent à un taux périodique $g>-1$. À un taux d’intérêt $i>-1$ la valeur actuelle est finie si et seulement si $i>g$. Quand cette condition est maintenue,
$$
V_0=\frac{R_1}{i-g}.
$$
La formule donne la valeur une période avant le premier paiement. Si le premier paiement est au moment $m+1$, où $m\geq0$ est un nombre entier de périodes, la valeur au moment $m$ est $\dfrac{R_1}{i-g}$ et la valeur au moment $0$ est $\dfrac{R_1v^m}{i-g}$.

:::dimostrazione
La valeur actuelle des premiers paiements $n$ est la somme des premiers termes $n$ d’une séquence géométrique avec un rapport commun $\rho=(1+g)v>0$. Si $i>g$, alors $0<\rho<1$ et $\rho^n$ ont tendance à zéro. La formule de rente finie converge donc à $\dfrac{R_1}{i-g}$. Si $i=g$, tous les paiements actualisés sont égaux à $R_1v>0$ et les sommes partielles augmentent sans engagement. Si $i<g$, les paiements actualisés augmentent et les sommes partielles divergent à nouveau.
:::
::::

:::esempio{titolo="Valeur actuelle et valeur résiduelle après un paiement"}
Une perpétuité paie $120$ euros en un an, les paiements augmentant de $2\%$ à chaque date ultérieure. À un taux de $6\%$ il vaut $\dfrac{120}{0.06-0.02}=3000\,\mathrm{EUR}$ aujourd’hui. Immédiatement après le premier reçu, le prochain paiement est de $122.40$ euros. La valeur des paiements restants au moment $1$ est donc $\dfrac{122.40}{0.04}=3060\,\mathrm{EUR}$. En effet, l’accumulation de la valeur initiale pour un an donne $3180$ euros, dont les $120$ euros déjà payés doivent être soustraits.
:::

:::attenzione
La condition $i>g$ s’applique à la rente perpétuelle car elle nécessite de sommer une infinité de valeurs actuelles. Si $i=g=5\%$ et le premier paiement est de $105$ euros, dix paiements valent $1000$ euros. Pour une perpétuité dans les mêmes conditions, les sommes partielles sont de $100n$ euros et augmentent sans engagement.

::grafico{f="3000*(1-(1.02/1.06)^x);100*x" xmin=0 xmax=54 ymin=0 ymax=6000 nomi="n,euro" asintoti="y=3000" legenda="i=6\%,\ g=2\%,\ R_1=120;i=g=5\%,\ R_1=105" titolo="Valeur actuelle des premiers paiements $n$ de deux durées de plus en plus longues. Avec $i>g$ les sommes partielles approchent $\dfrac{120}{0.04}=3000$ euros. Avec $i=g$, ils sont égaux à $100n$ euros et grandissent sans lien."}

:::

## Intensité des versements et taux instantané d’intérêt constant

:::definizione{#flussi-continui titolo="Intensité et valeur d’un flux de trésorerie continu"}
Une **intensité des versements** $c(t)$ indique le montant reçu par unité de temps, par exemple en euros par an. Sur un court intervalle de longueur $\Delta t$, le paiement est d’environ $c(t)\Delta t$. Pour un taux de paiement intégrable sur $[0,T]$ et une taux instantané d’intérêt constante $\delta$ exprimée dans la même unité de temps, nous avons
$$
V_0=\int_0^T c(t)e^{-\delta t}\,dt,
\qquad
M_T=\int_0^T c(t)e^{\delta(T-t)}\,dt.
$$
Prendre la limite des sommes sur de petits intervalles donne l’intégrale. Le facteur $e^{-\delta t}$ actualise le paiement à la date d’aujourd’hui, tandis que $e^{\delta(T-t)}$ le capitalise à la date finale. Puisque le deuxième facteur est égal au premier multiplié par $e^{\delta T}$, il s’ensuit que $M_T=e^{\delta T}V_0$.
:::

:::esempio{titolo="Versements continus à intensité constante"}
Si le taux de paiement est constant à $c$ euros par an, alors pour l’intégration $\delta\ne0$ donne
$$
V_0=\frac{c(1-e^{-\delta T})}{\delta},
\qquad
M_T=\frac{c(e^{\delta T}-1)}{\delta}.
$$
Lorsque $\delta=0$, le montant total est $cT$ aux deux dates parce que les facteurs financiers sont égaux à $1$. Avec $c=600\,\mathrm{EUR/an}$ et $T=2$ ans, le montant sans intérêt est de $1200$ euros. Si $\delta>0$, la valeur actuelle est inférieure à $1200$ euros parce que chaque euro futur est actualisé, tandis que la valeur acquise est plus élevée parce que les dépôts effectués avant $T$ gagnent des intérêts. Avec $\delta=0.05\,\mathrm{year}^{-1}$, les deux valeurs sont $V_0=12000\left(1-e^{-0.1}\right)\approx1141.95$ euros et $M_2=12000\left(e^{0.1}-1\right)\approx1262.05$ euros.

::grafico{f="600;600*exp(-0.05*x)" area="600*exp(-0.05*x);0;0;2" xmin=0 xmax=3 ymin=0 ymax=750 nomi="t,euro/anno" legenda="c=600;600e^{-0.05t}" titolo="Flux de versements au rythme constant de $600$ euros par an et flux actualisé avec $\delta=0.05$. La surface ombragée entre $0$ et $2$ donne la valeur actuelle de $V_0=12000\left(1-e^{-0.1}\right)$ euros."}

:::

:::osservazione
Un taux de paiement de $1200\,\mathrm{EUR/an}$ distribue $1200$ euros sur une année complète. Un paiement de $1200$ euros à la fin de l’exercice délivre le même montant à un instant. À la même taux instantané d’intérêt positive, le flux continu a une valeur actuelle plus élevée, car les montants reçus avant la fin de l’exercice sont actualisés pour moins de temps. Si le problème spécifie le taux annuel effectif $i$, la force constante d’intérêt à utiliser dans l’intégrale est $\delta=\log(1+i)$.
:::

:::esempio{titolo="Flux de trésorerie continu débutant dans un an"}
Un flux avec un taux de paiement constant $c$ commence au moment $1$ et se termine au moment $3$. Avec une taux instantané d’intérêt constante $\delta>0$, sa valeur au temps $1$ est $c\dfrac{1-e^{-2\delta}}{\delta}$ parce que le flux dure deux ans. Sa valeur actuelle est
$$
V_0=e^{-\delta}\frac{c(1-e^{-2\delta})}{\delta}.
$$
Les remises de facteur $e^{-\delta}$ à aujourd’hui la valeur entière calculée au moment $1$. En effet, l’intégration de $ce^{-\delta t}$ directement de $1$ à $3$ donne $\dfrac{c}{\delta}(e^{-\delta}-e^{-3\delta})$.
:::

## Intensité de versement à croissance exponentielle

::::teorema{#flussi-crescenti titolo="Évaluation d’un flux de versements à intensité exponentielle"}
Soit $c(t)=c_0e^{\gamma t}$, avec $c_0>0$ et une taux instantané d’intérêt constante $\delta$. Le taux de paiement initial $c_0$ est un montant par unité de temps, et $\gamma$ est son taux de croissance relatif instantané dans la même unité de temps. Pour les $T$ finis, la formule dépend de la façon dont le taux de croissance se compare au taux instantané d’intérêt.

- Si $\delta\ne\gamma$, alors $V_0=c_0\dfrac{1-e^{-(\delta-\gamma)T}}{\delta-\gamma}$.
- Si $\delta=\gamma$, alors $V_0=c_0T$.

Sur un horizon infini, la valeur actuelle est finie précisément quand $\delta>\gamma$. Dans ce cas, il est égal à $\dfrac{c_0}{\delta-\gamma}$.

:::dimostrazione
Multiplier le taux de paiement par le facteur d’actualisation donne $c_0e^{(\gamma-\delta)t}$. Si $\gamma\ne\delta$, une primitive est $\dfrac{c_0}{\gamma-\delta}e^{(\gamma-\delta)t}$, et l’évaluation de la différence aux paramètres donne la formule. Si $\gamma=\delta$, nous intégrons la constante $c_0$. Comme $T\to+\infty$, quand $\delta>\gamma$ l’exponentielle tend vers zéro et la formule a une limite finie. Lorsque $\delta\leq\gamma$, l’intégrande est toujours au moins $c_0>0$, de sorte que l’intégrale grandit sans lien.
:::
::::

:::esempio{titolo="Intensités de versement avant et après actualisation"}
Avec $c_0=100\,\mathrm{EUR/an}$, $\gamma=0.04\,\mathrm{year}^{-1}$ et $\delta=0.08\,\mathrm{year}^{-1}$, le taux de paiement non actualisé est $100e^{0.04t}$ et le taux de paiement actualisé est $100e^{-0.04t}$. La première augmente alors que la seconde diminue parce que le taux instantané d’intérêt dépasse le taux de croissance. Sur un horizon infini, la valeur actuelle est $\dfrac{100}{0.04}=2500\,\mathrm{EUR}$.

::grafico{f="100*exp(0.04*x);100*exp(-0.04*x)" xmin=0 xmax=10 ymin=0 ymax=160 nomi="t,euro/anno" legenda="100e^{0.04t};100e^{-0.04t}" titolo="Intensité de versement avant et après actualisation à la date zéro au taux instantané annuel de 0,08"}

:::

## Taux instantané d’intérêt variable dans le temps

:::definizione{#intensita-variabile titolo="Facteur d’actualisation entre deux dates"}
Si le taux instantané d’intérêt $\delta(u)$ est intégrable sur l’intervalle entre les dates $s\leq t$, le facteur de capitalisation entre ces dates est $\exp\!\left(\int_s^t\delta(u)\,du\right)$. Le **facteur d’actualisation** du temps $t$ du temps $s$ est sa réciproque,
$$
v(s,t)=\exp\left(-\int_s^t\delta(u)\,du\right).
$$
Un montant $C$ dû au moment $t$ vaut $Cv(s,t)$ au moment $s$. Pour les paiements continus de $s$ à $T$, chaque contribution $c(t)\,dt$ est pondérée par $v(s,t)$, donc la valeur est $\int_s^T c(t)v(s,t)\,dt$. Lorsque nous évaluons le flux à une date intermédiaire, l’intégrale de la force commence à cette même date.
:::

:::esempio{titolo="Deux niveaux successifs du taux instantané d’intérêt"}
Le taux instantané d’intérêt est $0.03\,\mathrm{year}^{-1}$ jusqu’au temps $2$ et $0.05\,\mathrm{year}^{-1}$ du temps $2$ au temps $5$. Un reçu de $1000$ euros au moment $5$ a la valeur suivante au moment $1$.
$$
1000\exp\bigl(-0.03\cdot1-0.05\cdot3\bigr)
=1000e^{-0.18}\,\mathrm{EUR}.
$$
De temps $1$ à temps $2$, un an passe à la première taux instantané d’intérêt. De temps $2$ à temps $5$, trois ans passent à la seconde. Les intégrales ajoutent, donc le facteur global est le produit des facteurs pour les deux intervalles.

::grafico{curve="t,t<1.999?0.03:(t<2.001?0/0:0.05),0,5.5" area="0.03;0;1;2|0.05;0;2;5" segmenti="2,0.03,2,0.05;5,0,5,0.05" etichette="0.25,0.034,δ = 0.03;3.2,0.054,δ = 0.05" xmin=-0.2 xmax=6 ymin=0 ymax=0.07 nomi="u,δ(u)" legenda=0 titolo="Une taux instantané d’intérêt de deux niveaux, dans $\mathrm{year}^{-1}$. L’aire ombragée entre $1$ et $5$ est égale à $0.03\cdot1+0.05\cdot3=0.18$. Son négatif est l’exposant du facteur d’actualisation $e^{-0.18}$."}

:::

:::osservazione
Si $\delta(u)=a+bu$ et le temps $u$ sont mesurés en années, $a$ est mesuré en $\mathrm{year}^{-1}$ et $b$ en $\mathrm{year}^{-2}$. L’intégrale de $0$ à $T$ est $aT+\dfrac{bT^2}{2}$. Il est sans dimension, comme un exposant doit l’être. Sur un intervalle $[s,t]$, la même intégrale est $a(t-s)+\dfrac{b(t^2-s^2)}{2}$, puisque la force au temps $s$ est déjà égale à $a+bs$.
:::

:::esempio{titolo="Actualisation d’un flux continu avec un taux instantané constant par morceaux"}
Un flux de paiement avec taux $100\,\mathrm{EUR/an}$ fonctionne pendant deux ans. Le taux instantané d’intérêt est nulle la première année et $\delta>0$ la seconde. Le premier intervalle contribue à hauteur de $100$ euros. Un reçu au moment $t\in[1,2]$ n’est actualisé que sur l’intervalle entre $1$ et $t$, donc son facteur d’actualisation est $e^{-\delta(t-1)}$. Le deuxième intervalle contribue à hauteur de $100\dfrac{1-e^{-\delta}}{\delta}$ euros. La valeur des intervalles assure séparément l’utilisation du facteur exponentiel approprié dans chacun d’eux.
:::

## Constitution d’un capital donné

:::definizione{#costituzione-capitale titolo="Équation d’un plan d’épargne"}
Un **plan d’épargne** spécifie les dépôts nécessaires pour atteindre une cible $K$ à un moment futur $n$. Soit $C_0$ le montant déposé aujourd’hui et $R_k$ les montants déposés aux moments $t_k\leq n$. Pour un taux effectif constant $i>-1$, la condition est
$$
K=C_0q^n+\sum_k R_kq^{n-t_k}.
$$
Chaque terme est évalué au moment $n$, donc un dépôt effectué à la date cible elle-même entre avec le facteur $1$. Pour $n$ dépôts annuels égaux de $R$ effectués en arrérages, ceci donne
$$
R=\frac{K-C_0q^n}{s_{\overline n|i}},
\qquad
s_{\overline n|i}=\sum_{j=0}^{n-1}q^j.
$$
La différence dans le numérateur est la partie de la cible à couvrir par les nouveaux dépôts. Si elle est nulle, le dépôt initial atteint la cible de son propre chef. Si elle est négative, un retrait ou un dépôt initial plus petit est nécessaire pour atteindre $K$ exactement parce que l’ajout de dépôts positifs augmenterait la valeur acquise.
:::

:::esempio{titolo="Versement complémentaire final"}
Un compte gagne $10\%$ par année. Les dépôts de $1000$ euros aujourd’hui et $500$ euros en un an sont prévus. L’objectif est de $2000$ euros à la fin de la deuxième année. À cette date, les dépôts prévus valent $1000\cdot1.1^2+500\cdot1.1=1760\,\mathrm{EUR}$. Un montant supplémentaire de $240$ euros doit donc être déposé à la date cible. Si le dépôt supplémentaire avait été effectué un an plus tôt, le montant serait de $\dfrac{240}{1.1}\,\mathrm{EUR}$ parce qu’il gagnerait un intérêt d’une année avant de couvrir le même déficit final.

::grafico{curve="t,t<0.999?1000*1.1^t:(t<1.001?0/0:(t<1.999?1600*1.1^(t-1):0/0)),0,2" segmenti="1,1100,1,1600;2,1760,2,2000" punti="0,1000,pieno;1,1100,vuoto;1,1600,pieno;2,1760,vuoto;2,2000,pieno" etichette="0.1,850,1000;1.06,1020,1100;0.68,1640,1600;1.8,1590,1760;1.65,2080,2000" xmin=-0.1 xmax=2.5 ymin=0 ymax=2500 nomi="t,euro" legenda=0 titolo="Solde du compte à $10\%$ avec des dépôts de $1000$ euros au temps $0$, $500$ euros au temps $1$ et $240$ euros au temps $2$. Les cercles ouverts montrent les soldes avant les dépôts et les cercles remplis les soldes immédiatement après."}

:::

:::osservazione
La valeur acquise peut être vérifiée en utilisant une récurrence. Si $B_k$ est le solde immédiatement après le dépôt au moment $k$, alors $B_k=qB_{k-1}+R_k$ avec $B_0=C_0$. Premièrement, les intérêts sont appliqués au solde investi au cours de la période. Le dépôt est ensuite ajouté. Dans le chapitre sur l’amortissement des prêts, le paiement à la fin de la période entre dans la récurrence du solde avec un signe négatif parce qu’il réduit le capital dû.
:::
