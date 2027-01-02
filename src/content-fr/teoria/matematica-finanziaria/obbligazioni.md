---
titolo: "Obligations, prix et rendements"
sommario: "Évaluer des obligations avec ou sans coupon, déterminer le taux de rendement actuariel à l’échéance, le coupon couru et le prix au pied du coupon, puis calculer le rendement réalisé sur la période de détention."
---

## Obligations zéro-coupon

:::definizione{#zero-coupon titolo="Prix et rendement d’une obligation zéro-coupon"}
Le prix d’une obligation est la somme versée par l’acheteur à la date de règlement. Le contrat précise les montants que le détenteur a le droit de percevoir et leurs dates de paiement. Une **obligation zéro-coupon**, abrégée ZCB, donne lieu à un seul versement futur. Soit $M>0$ sa valeur de remboursement, payable dans $T>0$ ans. À intérêts composés, au rendement annuel effectif $y>-1$ correspond le prix $P$ donné par

$$
P=\frac{M}{(1+y)^T}.
$$

Le facteur $(1+y)^T$ permet de capitaliser une somme entre aujourd’hui et l’échéance. Diviser par ce facteur permet d’actualiser le montant du remboursement à la date d’achat. Si le prix est connu et que $P>0$, on peut résoudre cette même équation pour déterminer $y$.

$$
1+y=\left(\frac{M}{P}\right)^{\frac{1}{T}},
\qquad
y=\left(\frac{M}{P}\right)^{\frac{1}{T}}-1.
$$

Le ratio $\dfrac{M}{P}$ est le facteur de croissance à terme. L’élever à la puissance $\dfrac{1}{T}$ exprime la même croissance sur une base annuelle. Lorsque $T$ est fractionnaire, la convention exponentielle s’applique.
:::

:::esempio{titolo="Rendement annuel et rendement total"}
Une obligation zéro-coupon achetée pour $800\,\mathrm{EUR}$ paie $968\,\mathrm{EUR}$ après deux ans. Le rapport $\dfrac{968}{800}$ est égal à $1.21$, donc le rendement total est $21\%$. Le facteur annuel est $\sqrt{1.21}=1.1$, ce qui donne un rendement annuel effectif de $10\%$. Le composé $800\,\mathrm{EUR}$ pendant deux ans à $10\%$ vérifie le résultat.

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=3.25 ymin=-1.2 ymax=1.25 linee="-0.3,0 2.55,0;0,-0.035 0,0.035;1,-0.035 1,0.035;2,-0.035 2,0.035" vettori="0,0,0,-0.826;2,0,2,1.0" etichette="-0.08,-0.976,800;1.92,1.09,968;0.04,0.07,0;1.04,-0.15,1;2.04,-0.15,2;2.6,-0.03,t (années)" titolo="Flux de trésorerie provenant de l’obligation de coupon zéro. L’acheteur paie aujourd’hui 800 euros et reçoit 968 euros en deux ans. Les flèches vers le haut indiquent les reçus et les flèches vers le bas indiquent les dépenses. Les montants sont en euros."}

:::

:::osservazione
La valeur nominale $N$ est la base contractuelle pour l’indication des coupons et des prix. La valeur de remboursement $M$ est le capital effectivement payé dans les flux de trésorerie. Si une obligation avec valeur nominale $1000\,\mathrm{EUR}$ se rachète à $102\%$ de valeur nominale, alors $M=1020\,\mathrm{EUR}$. Si elle est cotée à $96$ par $100$ de la valeur nominale, son prix est $960\,\mathrm{EUR}$. La formule de rendement utilise $1020$ et $960$, donc le résultat tient également compte de la prime de remboursement.
:::

:::attenzione
Une obligation zéro-coupon peut avoir un rendement négatif. Si elle coûte $1050\,\mathrm{EUR}$ et paie $1000\,\mathrm{EUR}$ en un an, son rendement est $\dfrac{1000}{1050}-1=-\dfrac{1}{21}$. Le signe dépend de la façon dont les dépenses initiales se comparent au montant reçu à l’échéance.
:::

## Obligations à coupons

:::definizione{titolo="Coupon, valeur nominale et montant du remboursement"}
Un **coupon** est un versement périodique spécifié dans le contrat. Pour une obligation à taux fixe avec un coupon par année, le montant est $C=Nr_c$, où $N$ est la valeur nominale et $r_c$ le taux de coupon annuel. À l’échéance, le porteur reçoit le dernier coupon et le remboursement du capital $M$. Par exemple, avec la valeur nominale $2000\,\mathrm{EUR}$, un taux de coupon annuel de $3\%$ et un paiement de remboursement de $2040\,\mathrm{EUR}$, l’entrée finale de trésorerie est $60+2040=2100\,\mathrm{EUR}$.
:::

::::teorema{#prezzo-obbligazione titolo="Prix égal à la valeur actuelle des paiements"}
Soit $n\geq1$ le nombre de coupons restants, chacun d’un montant $C\geq0$. Le règlement intervient juste après le détachement d’un coupon. Le prochain coupon sera versé dans une période. L’obligation donne droit au remboursement de $M>0$ en même temps qu’au dernier coupon. Pour un taux de rendement effectif par période $i>-1$, posons $q=1+i$ et $v=q^{-1}$. Le prix est

$$
P(i)=C a_{\overline n|i}+Mv^n,
\qquad
a_{\overline n|i}=\sum_{k=1}^{n}v^k.
$$

Le premier terme est le flux de coupons. La deuxième valeur du remboursement capital est la seule.

:::dimostrazione
L’équivalence financière à la date de règlement donne $\sum_{k=1}^{n-1} Cv^k+(C+M)v^n$. Le partage du reçu final en deux composantes donne $C\sum_{k=1}^{n}v^k+Mv^n$. Si $i\ne0$, la somme géométrique donne $a_{\overline n|i}=\dfrac{1-v^n}{i}$. Si $i=0$, chaque facteur d’actualisation $v^k$ est égal à un, donc $a_{\overline n|0}=n$.
:::
::::

:::esempio{titolo="Deux dates de paiement et un remboursement final"}
Une obligation paie $55\,\mathrm{EUR}$ en un an et $1155\,\mathrm{EUR}$ en deux ans, dont $1100\,\mathrm{EUR}$ est le remboursement capital. À un rendement annuel effectif de $10\%$, le premier coupon a une valeur actuelle de $50\,\mathrm{EUR}$. L’arrivée finale de fonds vaut $\dfrac{1155}{1.21}=\dfrac{10500}{11}\,\mathrm{EUR}$ aujourd’hui. Le prix est donc $\dfrac{11050}{11}\,\mathrm{EUR}$, ou environ $1004.55\,\mathrm{EUR}$. Les exposants diffèrent parce que les paiements arrivent à un an d’intervalle.
:::

:::osservazione
Si le montant des coupons diffère, chaque flux de trésorerie est actualisé à partir de sa propre date de paiement. Par exemple, les coupons de $30$ et $45\,\mathrm{EUR}$ avec un paiement de remboursement de $1000\,\mathrm{EUR}$ en plus du second coupon donnent $P=30v+1045v^2$. La formule de la rente de niveau s’applique aux versements égaux. Lorsqu’un taux au comptant distinct est utilisé pour chaque échéance, chaque flux de trésorerie a son propre facteur d’actualisation, comme dans le chapitre sur la structure des termes «taux d’intérêt».
:::

## Taux de rendement actuariel à l’échéance

:::definizione{#rendimento-scadenza titolo="Taux de rendement actuariel effectif à l’échéance"}
Le **taux de rendement actuariel effectif à l’échéance** est le taux de rentabilité interne de l’achat d’une obligation et de la réception de ses flux de trésorerie contractuels par remboursement. Il est communément appelé *taux de rendement actuariel à l’échéance* ou YTM. Soit $P_{\mathrm{obs}}>0$ le prix payé au règlement et $F_k>0$ les montants reçus aux dates de paiement restantes $t_k>0$, tous mesurés dans la même unité de temps. Le rendement $i$ par unité de temps satisfait

$$
P_{\mathrm{obs}}=\sum_{k=1}^{n}\frac{F_k}{(1+i)^{t_k}}.
$$

Les intrants sont le prix d’achat, les montants de paiement et leurs dates. Si le règlement se situe entre les dates de coupon, le prix comprend les intérêts courus et chaque fois est mesuré à partir du règlement.
:::

::::teorema{titolo="Existence et unicité du taux de rendement actuariel"}
Pour un prix positif et une séquence finie de recettes futures positives, l’équation YTM a exactement une solution $i>-1$. Par conséquent, un intervalle au-dessus duquel le prix théorique tombe du prix au-dessous du prix observé à au-dessous contient exactement le rendement recherché.

:::dimostrazione
Chaque terme $F_k(1+i)^{-t_k}$ est continu et diminue strictement pour $i>-1$ parce que $F_k>0$ et $t_k>0$. La somme a les mêmes propriétés. Comme $i$ tend vers $-1$ de la droite, chaque terme tend vers $+\infty$. Comme $i$ tend vers $+\infty$, chaque terme tend vers zéro. Le théorème de valeur intermédiaire garantit l’existence de chaque prix positif, et la monotonicité stricte garantit l’unicité.
:::
::::

:::esempio{titolo="Recherche du rendement par essais successifs"}
Une obligation coûte $900\,\mathrm{EUR}$ et paie $60\,\mathrm{EUR}$ en un an et $1060\,\mathrm{EUR}$ en deux ans. A un rendement annuel de $10\%$, le prix théorique est d’environ $930.58\,\mathrm{EUR}$. À $15\%$, il est d’environ $853.69\,\mathrm{EUR}$. Le prix observé se situe entre ces valeurs, de sorte que le YTM se situe entre $10\%$ et $15\%$. Bisection évalue le prix théorique au point médian. Si elle dépasse le prix observé, conserver la moitié avec des rendements plus élevés. Si elle tombe en dessous du prix observé, conserver la moitié avec des rendements plus faibles. Multiplier l’équation $900=\dfrac{60}{q}+\dfrac{1060}{q^2}$ par $q^2$, avec $q=1+i$, donne $900q^2-60q-1060=0$. Sa racine positive est $q=\dfrac{1+\sqrt{1061}}{30}$, donc le YTM est environ $11.91\%$.

::grafico{f="60/(1+x/100)+1060/(1+x/100)^2;900" xmin=0 xmax=20 ymin=760 ymax=1160 nomi="i,P" legenda="P(i);P_{\mathrm{obs}}=900" punti="10,930.58,vuoto;15,853.69,vuoto;11.91,900,pieno" segmenti="11.91,760,11.91,900" etichette="12.3,785,i ≈ 11.91" titolo="Prix théorique en euros par rapport au rendement annuel en pourcentage. L’intersection avec la droite de prix observée donne le YTM. Les cercles ouverts montrent les essais à 10% et 15%."}

:::

:::attenzione
Le **rendement courant** d’une obligation avec coupon annuel $C$ est le rapport $\dfrac{C}{P_{\mathrm{obs}}}$. Il mesure le revenu d’un coupon d’un an par rapport au prix. Pour une obligation qui coûte $800\,\mathrm{EUR}$ et paie un coupon de $40\,\mathrm{EUR}$ et un montant de remboursement de $840\,\mathrm{EUR}$ en un an, le rendement actuel est $5\%$. Le YTM est $\dfrac{880}{800}-1=10\%$ parce qu’il inclut également le gain en capital de $800$ à $840\,\mathrm{EUR}$.
:::

## Coupons versés plusieurs fois par an

:::definizione{#cedole-infrannuali titolo="Période du coupon et taux de rendement équivalent"}
Soit $m$ le nombre de coupons égaux par année, $N$ la valeur nominale et $r_c$ le taux de coupon annuel nominal. Chaque coupon est $C=\dfrac{Nr_c}{m}$. Remisez-le au rendement effectif $i$ pour une période de coupon. Si le rendement annuel effectif $y>-1$ est donné, le rendement par période découle de l’équivalence

$$
(1+i)^m=1+y,
\qquad
i=(1+y)^{\frac{1}{m}}-1.
$$

Si le rendement annuel nominal indiqué est convertible $m$ fois par an et indiqué par $j^{(m)}$, sa définition donne $i=\dfrac{j^{(m)}}{m}$. Dans la formule de tarification, le coupon et le rendement se rapportent à la même période, et l’exposant compte les périodes restant jusqu’au paiement.
:::

:::esempio{titolo="Évaluation avec deux coupons semestriels"}
Une obligation de valeur nominale $1000\,\mathrm{EUR}$ paie des coupons semestriels à un taux nominal annuel de $6\%$ et des rachats au pair en un an. Le rendement annuel effectif est de $10.25\%$, et le règlement survient immédiatement après le paiement d’un coupon. Chaque coupon est $\dfrac{1000\cdot0.06}{2}=30\,\mathrm{EUR}$. Depuis $1.1025=1.05^2$, le rendement semestriel est de $5\%$. Le prix est donc

$$
\begin{aligned}
P&=\frac{30}{1.05}+\frac{1030}{1.05^2}\\[6pt]
 &\approx962.81\,\mathrm{EUR}.
\end{aligned}
$$

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=3.25 ymin=-1.2 ymax=1.25 linee="-0.3,0 2.55,0;0,-0.035 0,0.035;1,-0.035 1,0.035;2,-0.035 2,0.035" vettori="0,0,0,-0.935;1,0,1,0.2;2,0,2,1.0" etichette="-0.16,-1.085,962.81;0.947,0.29,30;1.893,1.09,1030;0.04,0.07,0;1.04,-0.15,1;2.04,-0.15,2;2.6,-0.03,t (semestres)" titolo="Flux de trésorerie provenant de l’obligation à coupon semestriel, évalués à 5 % par semestre. Les flèches vers le haut montrent les reçus et les flèches vers le bas montrent les dépenses. Les montants sont en euros. Les longueurs des flèches ne sont pas à l’échelle."}

:::

:::osservazione
Un rendement semestriel de $5\%$ peut être cité comme un rendement annuel nominal de $10\%$ composé semestriellement ou un rendement annuel effectif de $10.25\%$. L’application des définitions respectives donne le même facteur d’une demi-année, $1.05$. Le taux nominal du coupon de l’obligation détermine toujours le montant de chaque coupon. Avec trois années restantes et un règlement au début de la période, six paiements semestriels demeurent. Pour une période de longueur irrégulière, les quantités et les intervalles de temps suivent la convention spécifiée dans le problème.
:::

## Prix au pied du coupon et prix coupon couru inclus

:::definizione{#corso-secco titolo="Prix de règlement et coupon couru"}
L’acheteur qui a droit au prochain coupon paie le **prix total** $P_{\mathrm{tq}}$, également appelé *prix coupon couru inclus*. La cotation de marché peut indiquer le **prix hors coupon couru** $P_{\mathrm{s}}$, appelé *prix au pied du coupon*. Selon la convention de décompte linéaire, pour un coupon $C$ dont la fraction de période écoulée vaut $\alpha$, le coupon couru $A$ vaut

$$
A=\alpha C,
\qquad
P_{\mathrm{tq}}=P_{\mathrm{s}}+A.
$$

Si l’énoncé précise le nombre de jours réels de la période, $\alpha$ est le rapport du nombre de jours écoulés depuis le dernier coupon à la date de règlement au nombre total de jours de la période. Les deux décomptes reposent sur la même convention. Pour obtenir le prix au pied du coupon, on soustrait du prix total la fraction du coupon courue selon cette convention.
:::

:::esempio{titolo="Du cours en pourcentage du nominal au montant à régler"}
Une obligation avec valeur nominale $2000\,\mathrm{EUR}$ a un prix au pied du coupon de $98.5$ par $100$ de valeur nominale. Le prochain coupon est $40\,\mathrm{EUR}$. Selon un nombre réel de jours, $45$ des jours $180$ de la période se sont écoulés au moment du règlement. Le prix au pied du coupon en euros est $98.5\cdot20=1970\,\mathrm{EUR}$, et les intérêts courus sont $40\cdot\dfrac{45}{180}=10\,\mathrm{EUR}$. L’acheteur paie $1980\,\mathrm{EUR}$. Dans le calcul YTM, il s’agit de la dépense initiale par rapport aux recettes restantes.
:::

:::osservazione
La valeur actuelle entre les coupons dépend du temps *restant* jusqu’au prochain paiement. Si le même jour est utilisé pour la comptabilité d’exercice et l’actualisation, le prochain flux de trésorerie est $1-\alpha$ périodes à l’extérieur. Pour les coupons réguliers, $t_k=k-\alpha$ pour le reste du paiement $k$. Le prix théorique sale est donc $q^{\alpha}\sum_{k=1}^{n}F_kv^k$. capitaliser la valeur observée juste après le coupon précédent sur $\alpha$ périodes, puisque l’obligation ne verse rien pendant cet intervalle. La soustraction des intérêts courus, calculée par la règle linéaire, donne alors le prix au pied du coupon.
:::

:::esempio{titolo="Prix coupon couru inclus et prix au pied du coupon entre deux paiements"}
Une obligation de valeur nominale $1000\,\mathrm{EUR}$ paie un coupon annuel de $50\,\mathrm{EUR}$ et comporte trois coupons restants immédiatement après un paiement de coupon. À un rendement annuel effectif de $4\%$ son prix à cette date est

$$
P_0=50\,a_{\overline 3|0.04}+\frac{1000}{1.04^3}\approx1027.75\,\mathrm{EUR}.
$$

Jusqu’au coupon suivant, l’obligation ne fait aucun paiement. Après une fraction $\alpha$ de la période, le prix coupon couru inclus est donc $P_{\mathrm{tq}}(\alpha)=1027.75\cdot1.04^{\alpha}$ et le prix au pied du coupon est $P_{\mathrm{s}}(\alpha)=P_{\mathrm{tq}}(\alpha)-50\alpha$. Au milieu, ils sont respectivement $P_{\mathrm{tq}}\approx1048.10\,\mathrm{EUR}$ et $P_{\mathrm{s}}\approx1023.10\,\mathrm{EUR}$. Immédiatement avant le paiement du coupon, le prix coupon couru inclus est environ $1068.86\,\mathrm{EUR}$, comprenant le coupon de $50\,\mathrm{EUR}$ et le prix $1018.86\,\mathrm{EUR}$ de l’obligation avec deux coupons restants. Immédiatement après paiement, le prix coupon couru inclus tombe à $1018.86\,\mathrm{EUR}$, qui est également le prix au pied du coupon à la fin de la période. Ainsi, à la date du coupon, le prix coupon couru inclus baisse par le montant du coupon alors que le prix au pied du coupon varie continuellement.

::grafico{curve="t,1027.7509*1.04^t,0,1;t,1027.7509*1.04^t-50*t,0,1" xmin=0 xmax=1.15 ymin=1000 ymax=1100 nomi="α,euro" legenda="P_{\mathrm{tq}}(\alpha);P_{\mathrm{s}}(\alpha)" punti="0,1027.75,pieno;1,1068.86,vuoto;1,1018.86,pieno" titolo="Évolution du prix coupon couru inclus et du prix au pied du coupon avant le prochain détachement pour une obligation de rendement annuel 4 % à laquelle il reste trois coupons de 50 euros"}
:::

:::attenzione
À une date de coupon, la propriété du coupon dû doit être précisée. Si le règlement intervient immédiatement après le paiement, le vendeur a déjà reçu ce coupon. L’acheteur paie un prix coupon couru inclus égal au prix au pied du coupon et reçoit les coupons suivants. Par exemple, si le seul paiement restant est $1050\,\mathrm{EUR}$ en un an, le prix à $5\%$ est $1000\,\mathrm{EUR}$. L’attribution du $50\,\mathrm{EUR}$ qui vient de payer à l’acheteur porterait également le prix à $1050\,\mathrm{EUR}$.
:::

## Relation entre prix et rendement

::::teorema{#tassi-prezzi titolo="Prix au-dessus du pair, au pair ou au-dessous du pair"}
Soit $N>0$ indique à la fois la valeur nominale et la valeur de remboursement, $C\geq0$ le coupon de niveau, $n\geq1$ le nombre de coupons restants et $i>-1$ le rendement par coupon. Valeur de l’obligation immédiatement après un paiement de coupon, avec le coupon suivant à une période. Alors

$$
P-N=(C-iN)a_{\overline n|i}.
$$

Le facteur $a_{\overline n|i}$ est positif. L’obligation se négocie donc au-dessus de pair si son taux de coupon par période $\dfrac{C}{N}$ dépasse $i$, au pair si les taux sont égaux, et au-dessous de pair si son taux de coupon est inférieur.

:::dimostrazione
Le paramètre $v=(1+i)^{-1}$ donne $iv^k=v^{k-1}-v^k$ pour chaque $k\geq1$. La sommation donne $ia_{\overline n|i}=1-v^n$, une identité qui détient également $i=0$. Substituer $Nv^n=N-Nia_{\overline n|i}$ dans l’expression des prix. La formule est calculée en fonction du facteur de rente.
:::
::::

:::esempio{titolo="Prime de prix et prime de remboursement"}
Une obligation avec valeur nominale $1000\,\mathrm{EUR}$ paie $60\,\mathrm{EUR}$ en un an et se rachète au pair à la même date. À un rendement de $5\%$, son prix dépasse la valeur nominale de $(60-50)\dfrac{1}{1.05}$, environ $9.52\,\mathrm{EUR}$. Si le paiement de remboursement est passé à $1021\,\mathrm{EUR}$, le prix augmenterait de la valeur actuelle du $21\,\mathrm{EUR}$ supplémentaire, qui est $20\,\mathrm{EUR}$.
:::

:::osservazione
Pour un montant de remboursement $M$ différent de la valeur nominale, la même identité donne $P-M=(C-iM)a_{\overline n|i}$. La comparaison avec $M$ dépend donc de $\dfrac{C}{M}$, alors qu’une comparaison avec $N$ doit également tenir compte de $M-N$. Par exemple, avec $N=1000$, $M=1050$, $C=20$, une date de paiement, et $i=5\%$, le prix $\dfrac{1070}{1.05}$ est au-dessus de la valeur nominale et au-dessous de la valeur de remboursement.
:::

:::esempio{titolo="Convergence du prix vers le pair"}
Deux obligations avec des valeurs de face et de remboursement de $1000\,\mathrm{EUR}$ chacune ont dix coupons annuels restants. Le premier paie $60\,\mathrm{EUR}$ par coupon et le second $40\,\mathrm{EUR}$. Les deux sont évalués à un rendement constant de $5\%$. Après les paiements de coupons $k$, les coupons $10-k$ restent, de sorte que la relation entre le prix et la valeur nominale donne $P=1000\pm10\,a_{\overline{10-k}|0.05}$, avec le signe plus pour la première obligation. Les prix d’aujourd’hui sont d’environ $1077.22$ et $922.78\,\mathrm{EUR}$. Après cinq ans $a_{\overline 5|0.05}\approx4.3295$, les prix respectifs sont donc d’environ $1043.29$ et $956.71\,\mathrm{EUR}$. Le facteur de rente diminue à mesure que le nombre de coupons restants diminue. Par conséquent, la prime et l’escompte diminuent après chaque paiement jusqu’à ce que seul le montant de remboursement de $1000\,\mathrm{EUR}$ reste à l’échéance.

::grafico{curve="t,1000+10*(1-1.05^(t-10))/0.05,0,10;t,1000-10*(1-1.05^(t-10))/0.05,0,10" xmin=0 xmax=10.8 ymin=900 ymax=1100 nomi="t,P" legenda="\text{coupon }60;\text{coupon }40" punti="0,1077.22,pieno;0,922.78,pieno;10,1000,pieno" asintoti="y=1000" titolo="Prix en euros immédiatement après chaque paiement de coupon à un rendement constant de 5%, avec t années passées sur dix. Les courbes relient les valeurs calculées sur les dates de coupon t = 0, 1,..., 10."}
:::

:::esempio{titolo="Courbe du prix pour des flux fixés"}
Une obligation de valeur nominale $1000\,\mathrm{EUR}$ paie $50\,\mathrm{EUR}$ à la fin de l’année une et $1050\,\mathrm{EUR}$ à la fin de l’année deux. Son rendement annuel effectif est de $i$. Au $5\%$, les obligations se négocient au pair. Comme les deux flux de trésorerie sont positifs, toute augmentation de $i$ réduit la valeur actuelle de chacun. La sensibilité des prix à ces changements est examinée dans le chapitre sur la duration et la convexité.

::grafico{f="50/(1+x/100)+1050/(1+x/100)^2" xmin=0 xmax=13 ymin=850 ymax=1150 nomi="i,P" punti="5,1000,pieno" etichette="5.8,1015,Au pair" legenda="P(i)" titolo="Prix en euros en fonction du rendement annuel en pourcentage pour une obligation à deux ans de l’échéance"}

:::

## Rendement sur la période de détention

:::definizione{#rendimento-periodo titolo="Rendement réalisé sur la période de détention"}
Le rendement réalisé mesure ce qu’un investissement a gagné entre l’achat et une date de fin choisie. Soit $P_0>0$ le prix d’achat sale, $P_H$ le prix de vente sale au temps $H$, et $W_H$ la valeur au temps $H$ des coupons reçus pendant la période de détention. Si l’obligation est vendue immédiatement après un paiement par coupon, ce coupon est inclus dans $W_H$ et le prix de vente ne couvre que les paiements ultérieurs. Le rendement total est de

$$
h=\frac{P_H+W_H-P_0}{P_0}.
$$

Si $H$ est mesuré en années et $P_H+W_H>0$, le rendement annuel effectif équivalent est $(1+h)^{\frac{1}{H}}-1$. Si l’obligation est détenue jusqu’au remboursement, utilisez le capital remboursé au lieu du prix de vente. Dans les deux cas, chaque reçu en espèces entre exactement une fois le calcul final.
:::

:::esempio{titolo="Prix de revente et rendement sur un an"}
Une obligation est achetée pour $980\,\mathrm{EUR}$ et vendue pour $970\,\mathrm{EUR}$ un an plus tard, immédiatement après la réception d’un coupon de $50\,\mathrm{EUR}$. À la fin de l’année, le titulaire a reçu $1020\,\mathrm{EUR}$. Le gain sur le prix d’achat est $40\,\mathrm{EUR}$, donc le rendement est $\dfrac{40}{980}=\dfrac{2}{49}$, environ $4.08\%$. Le coupon compense la baisse des prix et laisse un gain net.
:::

:::osservazione
Si un coupon est reçu avant la date de fin, sa contribution à la richesse finale dépend du réinvestissement. À un taux de réinvestissement annuel effectif $r>-1$, un coupon $C_k$ reçu au moment où $t_k$ contribue $C_k(1+r)^{H-t_k}$. Les coupons de détention en espèces correspondent à $r=0$. Si l’obligation est détenue jusqu’au remboursement et que tous les coupons intermédiaires sont réinvestis au YTM, le rendement annuel équivalent est égal au YTM. En effet, la multiplication aux deux membres de l’équation de prix par le facteur de capitalisation à la maturité donne précisément la richesse finale.
:::

:::esempio{titolo="Patrimoine final avec réinvestissement"}
Un emprunt d’obligations coûte $1000\,\mathrm{EUR}$, paie deux coupons annuels de $50\,\mathrm{EUR}$ et rembourse $1000\,\mathrm{EUR}$ au cours de la deuxième année. Son YTM est $5\%$. Si le premier coupon est réinvesti à $2\%$, il vaut $51\,\mathrm{EUR}$ dans la deuxième année. La richesse du terminal est $51+50+1000=1101\,\mathrm{EUR}$. Le rendement annuel réalisé est de $\sqrt{1.101}-1$, sous $5\%$ parce que $1.101<1.05^2$.

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=3.25 ymin=-1.2 ymax=1.25 linee="-0.3,0 2.55,0;0,-0.035 0,0.035;1,-0.035 1,0.035;2,-0.035 2,0.035" vettori="0,0,0,-0.952;1,0,1,0.2;2,0,2,1.0" segmenti="1,0.2,2,0.2" etichette="-0.107,-1.102,1000;0.947,0.29,50;1.893,1.09,1050;0.04,0.07,0;1.04,-0.15,1;2.04,-0.15,2;2.6,-0.03,t (années);1.3,0.26,51 à t = 2" titolo="L’obligation coûte 1 000 euros et paie 50 euros la première année et 1 050 euros la deuxième année. Réinvesti à 2%, le premier coupon vaut 51 euros en deuxième année. Les flèches vers le haut montrent les reçus et les flèches vers le bas montrent les dépenses. Les montants sont en euros. Les longueurs des flèches ne sont pas à l’échelle."}

:::

## Portefeuilles obligataires

:::definizione{#portafoglio-titoli titolo="Valeur et flux de trésorerie agrégés"}
Soit $x_j$ le nombre d’unités détenues par les obligations $j$ et $P_j$ le prix unitaire, toutes à la même date. La valeur de **portefeuille** est $\sum_j x_jP_j$. Le flux de trésorerie global à chaque date ultérieure est de $\sum_j x_j F_j(t)$, où $F_j(t)$ est le paiement par unité par obligation $j$ à cette date. La valeur de marché des sommes détenues à une date commune, tandis que le total des recettes de trésorerie dues à la même date. Cette distinction donne à la fois le montant investi et le calendrier de paiement, séparément.
:::

:::esempio{titolo="Des pondérations en valeur de marché aux quantités détenues"}
Un investissement de $4500\,\mathrm{EUR}$ est attribué à deux obligations zéro-coupon, $40\%$ au premier et $60\%$ au second. Le premier coûte $90\,\mathrm{EUR}$ par unité et rembourse $100\,\mathrm{EUR}$ en un an. Le deuxième coûte $75\,\mathrm{EUR}$ et rembourse $100\,\mathrm{EUR}$ en deux ans. Les avoirs sont des unités $\dfrac{1800}{90}=20$ de la première obligation et $\dfrac{2700}{75}=36$ de la seconde. Le portefeuille paie $2000\,\mathrm{EUR}$ la première année et $3600\,\mathrm{EUR}$ la deuxième année. Les parts des recettes de trésorerie diffèrent des pondérations de la valeur de marché, car les deux obligations ont des prix unitaires différents.

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=3.25 ymin=-1.2 ymax=1.25 linee="-0.3,0 2.55,0;0,-0.035 0,0.035;1,-0.035 1,0.035;2,-0.035 2,0.035" vettori="0,0,0,-1.0;1,0,1,0.444;2,0,2,0.8" etichette="-0.107,-1.15,4500;0.893,0.534,2000;1.893,0.89,3600;0.04,0.07,0;1.04,-0.15,1;2.04,-0.15,2;2.6,-0.03,t (années)" titolo="Flux de trésorerie agrégés du portefeuille détenant 20 unités d’une obligation zéro-coupon et 36 de l’autre. Les flèches vers le haut montrent les reçus et les flèches vers le bas montrent les dépenses. Les montants sont en euros."}

:::

:::osservazione
Si $h_j$ est le rendement réalisé sur l’obligation $j$ sur le même horizon et sous la même règle de réinvestissement de coupon, le rendement réalisé sur un portefeuille sans transactions intermédiaires est $\sum_j w_j h_j$. Son poids initial $w_j=\dfrac{x_j P_j}{\sum_k x_kP_k}$ est la part du capital investi dans les obligations $j$. En effet, l’obligation contribue à la variation de la richesse à hauteur de $x_jP_jh_j$ euros. La somme de ces variations par la valeur initiale donne la moyenne pondérée.
:::

:::attenzione
Le YTM de portefeuille est calculé en utilisant le prix total et le calendrier des recettes de trésorerie globales. Par exemple, supposons que deux obligations zéro-coupon coûtent $100\,\mathrm{EUR}$. L’un paie $100\,\mathrm{EUR}$ après un an et l’autre $144\,\mathrm{EUR}$ après deux ans. Leurs YTM individuels sont $0\%$ et $20\%$, avec une moyenne arithmétique de $10\%$. À ce taux, leur valeur actuelle globale est de $\dfrac{100}{1.1}+\dfrac{144}{1.21}\approx209.92\,\mathrm{EUR}$, supérieure au prix total de $200\,\mathrm{EUR}$. Puisque la valeur actuelle diminue à mesure que le taux augmente, le portefeuille YTM dépasse $10\%$.
:::
