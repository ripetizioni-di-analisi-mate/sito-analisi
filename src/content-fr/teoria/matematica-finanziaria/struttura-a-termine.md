---
titolo: "Structure par terme des taux d’intérêt, taux à terme et arbitrage"
sommario: "Déduire du prix des obligations zéro-coupon la courbe des taux au comptant, les taux à terme et la valeur des flux de trésorerie qu’un portefeuille peut reproduire."
---

## Facteurs d’actualisation

:::definizione{#fattori-sconto titolo="Prix d’un euro payable à une date future"}
Prendre l’instant zéro comme date d’évaluation et exprimer les échéances en années. Le **facteur d’actualisation** $v(0,T)$ est le prix actuel d’un euro payable avec certitude à la date $T$. Par convention, $v(0,0)=1$. Si une obligation zéro-coupon verse $N>0$ euros à la date $T$ et que son prix vaut $P>0$, alors

$$
v(0,T)=\frac{P}{N}.
$$

Le facteur est un ratio de montants dans la même monnaie. Elle peut donc être multipliée par tout montant payable à la même date, à condition que le paiement soit également certain. La **structure par échéance** associe un facteur d’actualisation à chaque date. Un problème peut spécifier la courbe à seulement finiement de nombreuses dates, appelé *nœuds*.
:::

:::esempio{titolo="Prix en euros et facteurs d’actualisation par unité"}
Une obligation paie $250\,\mathrm{EUR}$ en deux ans et coûte $230$ aujourd’hui. Le facteur d’actualisation de deux ans est $\dfrac{230}{250}=0.92$. Deux obligations identiques paient $500\,\mathrm{EUR}$ à la même date, donc elles coûtent $2\cdot230=460\,\mathrm{EUR}$. L’actualisation du même paiement de deux ans donne directement $500\cdot0.92=460\,\mathrm{EUR}$. Le nombre d’obligations change avec le paiement promis. Le facteur reste le même car il se réfère toujours à un euro à recevoir en deux ans.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=3 ymin=-1.25 ymax=1.3 linee="-0.3,0 2.6,0;2.5,0.05 2.6,0 2.5,-0.05;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04" vettori="0,0,0,-0.92;2,0,2,1" etichette="0,-1.08,230;2,1.14,250;-0.12,0.12,0;1,-0.14,1;2.13,-0.14,2;2.75,0,t" titolo="Flux de trésorerie de l’acheteur de l’obligation zéro-coupon, en euros, avec le temps $t$ en années. La flèche vers le bas est la sortie de $230$ aujourd’hui, et la flèche vers le haut est la réception de $250$ au temps $2$. Le rapport $\dfrac{230}{250}=0.92$ donne le facteur d’actualisation $v(0,2)$."}

:::

:::attenzione
Un facteur d’actualisation positif satisfait $v(0,T)>0$. Une courbe avec $v(0,1)=0.98$ et $v(0,2)=0.99$ répond à cette condition même si le facteur augmente entre les années une et deux. Le taux à terme implicite sur cet intervalle est négatif. Pour pouvoir tirer parti de l’augmentation, il faut prévoir une hypothèse supplémentaire, par exemple la possibilité de transporter un euro de la première date à la seconde sans frais. Dans un modèle qui permet cette transaction, le paiement de $0.99\,\mathrm{EUR}$ aujourd’hui pour recevoir un euro au cours de la deuxième année coûterait plus que l’achat d’un euro payable au cours de la première année et le maintien pour une autre année.
:::

## Taux au comptant

:::definizione{#tassi-spot titolo="Taux annuel effectif au comptant"}
Le **taux au comptant** $s_T$ est le taux composé annuel équivalent pour une transaction qui commence aujourd’hui et se termine au moment $T>0$. La valeur actuelle d’un euro à payer à l’échéance est de $(1+s_T)^{-T}$, donc

$$
v(0,T)=(1+s_T)^{-T},
\qquad s_T=v(0,T)^{-\frac{1}{T}}-1.
$$

Le facteur de capitalisation $1+s_T$ est positif, donc $s_T>-1$. L’abonnement $T$ indique la date de paiement. L’exposant tient compte de la durée pendant laquelle le taux annuel s’applique. Le taux au comptant exprime en pourcentage annuel les mêmes informations que le facteur d’actualisation en tant que prix.
:::

:::esempio{titolo="Taux annuel et rendement sur deux ans"}
Un paiement de $121\,\mathrm{EUR}$ dû en deux ans coûte $100\,\mathrm{EUR}$. Le facteur de capitalisation de deux ans est $\dfrac{121}{100}=1.21$. Le facteur annuel est la racine carrée positive de $1.21$, donc il est égal à $1.1$ et le taux au comptant est de $10\%$. Le rendement total est de $21\%$ parce que le capital initial est multiplié par $1.1$ deux fois. Ainsi, la deuxième année rapporte également des intérêts sur les intérêts courus au cours de la première année.
:::

:::osservazione
Les taux de taches peuvent être constants, en augmentation ou en diminution d’une maturité à l’autre. Par exemple, si $s_1=s_2=5\%$, alors $v(0,2)=(1.05)^{-2}<v(0,1)=(1.05)^{-1}$. Une courbe plate des taux positifs donne donc des facteurs d’actualisation décroissants parce que la période d’actualisation devient plus longue. Le rendement à l’échéance d’une obligation à coupon, dont il est question dans le chapitre sur les obligations, est le taux unique qui reproduit un prix donné lorsque tous les flux de trésorerie de l’obligation sont actualisés à ce taux. Sa valeur dépend des coupons et du paiement de remboursement, car ces montants entrent dans l’équation de prix.

::grafico{f="1.05^(-x)" xmin=0 xmax=6 ymin=0 ymax=1.2 nomi="T,v" punti="0,1,pieno;1,0.9524,pieno;2,0.907,pieno" segmenti="1,0,1,0.9524;2,0,2,0.907" legenda="v(0,T)=1.05^{-T}" titolo="Facteurs d’actualisation à un taux de spot constant de $5\%$. Les facteurs diminuent avec la maturité $T$, mesurée en années. Par exemple, $v(0,1)=\dfrac{1}{1.05}\approx0.952$ et $v(0,2)=\dfrac{1}{1.05^2}\approx0.907$."}

:::

## Taux à terme

::::teorema{#tassi-forward titolo="Taux à terme implicite"}
Considérer deux dates satisfaisantes $0\le s<t$. Supposons des facteurs d’actualisation positifs, aucun coût de transaction, et la capacité d’acheter ou de vendre des obligations zéro-coupon à court avec une valeur nominale unitaire arrivant à échéance à l’une ou l’autre date. Le **taux à terme** $f_{s,t}$ annuel effectif convenu aujourd’hui pour un prêt de $s$ à $t$ avec une valeur zéro satisfait aujourd’hui

$$
1+f_{s,t}=\left(\frac{v(0,s)}{v(0,t)}\right)^{\frac{1}{t-s}}.
$$

La formule détermine aujourd’hui les termes implicites d’un échange entre deux dates futures. Par exemple, il permet une comparaison entre un prêt d’un an commençant immédiatement et un prêt d’un an commençant à la fin de l’année en cours.

:::dimostrazione
Utiliser des obligations zéro-coupon pour construire les deux flux de trésorerie du prêt. Le prêteur paie un euro au moment $s$ et reçoit $K$ au moment $t$, où $K=(1+f_{s,t})^{t-s}$. La vente à découvert aujourd’hui d’une obligation unitaire arrivant à échéance à la date $s$ reproduit le décaissement futur. Acheter des obligations unitaires $K$ qui arrivent à maturité à $t$ reproduit le reçu. Le coût initial total doit être de zéro, donc $Kv(0,t)-v(0,s)=0$. La division par $v(0,t)>0$ donne $K$. L’augmentation de ce facteur à la puissance $\dfrac{1}{t-s}$ l’annualise.
:::
::::

:::esempio{titolo="Taux implicite entre la fin de la première année et la fin de la troisième"}
Soit $v(0,1)=0.968$ et $v(0,3)=0.8$. Le facteur de capitalisation entre les deux dates est $\dfrac{0.968}{0.8}=1.21$. L’intervalle dure deux ans, donc le facteur annuel est $\sqrt{1.21}=1.1$ et $f_{1,3}=10\%$. Le même ratio compare les prix courants d’un euro payable à chaque date. En effet, $1.21\cdot0.8=0.968$, de sorte que la valeur actuelle du remboursement est égale à la valeur actuelle du capital prêté.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=4 ymin=-1.1 ymax=1.3 linee="-0.3,0 3.6,0;3.5,0.05 3.6,0 3.5,-0.05;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04;3,-0.04 3,0.04" vettori="1,0,1,-0.826;3,0,3,1" etichette="1,-0.97,100;3,1.14,121;-0.12,0.12,0;0.87,0.12,1;2,-0.14,2;2.87,-0.14,3;3.75,0,t" titolo="Les flux de trésorerie du prêteur sur un prêt à terme de $100$ euros de la première à la troisième année, avec le temps $t$ en années. Le prêteur paie $100$ au moment $1$ et reçoit $121$ au moment $3$. Les deux montants valent $96.8$ euros aujourd’hui parce que $100\cdot0.968=121\cdot0.8$."}

:::

:::osservazione
Soit la date intermédiaire satisfaire $s<u<t$. Le produit des rapports $\dfrac{v(0,s)}{v(0,u)}$ et $\dfrac{v(0,u)}{v(0,t)}$ est $\dfrac{v(0,s)}{v(0,t)}$. Les facteurs de capitalisation à terme se combinent donc par multiplication. Pour deux intervalles d’un an aux niveaux $5\%$ et $10\%$, le facteur de deux ans est $1.05\cdot1.10=1.155$. Le taux annuel équivalent est de $\sqrt{1.155}-1$. Les prix d’aujourd’hui déterminent le taux à terme. Le taux au comptant observé au moment $s$ peut être différent si les prix changent entre-temps.
:::

## Capitalisation continue

:::definizione{#forward-continuo titolo="Taux au comptant et taux à terme exprimés en taux instantanés constants équivalents"}
En capitalisation continue, le facteur d’actualisation au comptant est $v(0,T)=e^{-z(T)T}$, où $z(T)$ est le **taux au comptant en capitalisation continue** pour $T>0$. Entre deux dates $s<t$, écrivez le facteur de capitalisation comme $e^{\phi_{s,t}(t-s)}$, où $\phi_{s,t}$ est le **taux à terme moyen en capitalisation continue**. Prise de logarithmes donne

$$
\begin{aligned}
z(T)&=-\frac{\log v(0,T)}{T},\\[6pt]
\phi_{s,t}&=\frac{\log v(0,s)-\log v(0,t)}{t-s}.
\end{aligned}
$$

Ici $\log$ indique le logarithme népérien. Pour se convertir à un taux annuel effectif, il faut comparer les facteurs de capitalisation sur une année. Un taux en capitalisation continue $z$ correspond donc à $e^z-1$ avec un composé annuel.
:::

:::esempio{titolo="Échéances à taux au comptant différents en capitalisation continue"}
Supposons que les taux observés soient $z(1)=2\%$ et $z(3)=4\%$. Les logarithmes des deux facteurs d’actualisation sont $-0.02$ et $-0.12$. Le logarithme du facteur de capitalisation de la première à la troisième année est donc $0.12-0.02=0.10$. La division par le mandat de deux ans donne $\phi_{1,3}=5\%$. Pour vérifier le calcul, ajouter les facteurs de capitalisation logarithmique pour les premier et deuxième intervalles. En effet, $0.02+2\cdot0.05=0.12$.
:::

:::osservazione
Si $T\mapsto v(0,T)>0$ est dérivable, le taux à terme instantané **instantané** à la date $T$ vaut $g(T)=-\dfrac{\mathrm d}{\mathrm dT}\log v(0,T)$. C’est la limite du taux à terme moyen en capitalisation continue lorsque la durée de l’intervalle tend vers zéro. Si la dérivée est continu, le théorème fondamental du calcul donne $\log v(0,s)-\log v(0,t)=\int_s^t g(u)\,\mathrm du$. Le taux à terme moyen en capitalisation continue est donc la valeur moyenne de $g$ sur l’intervalle. Depuis $-\log v(0,T)=Tz(T)$, la différenciation de $z$ donne également $g(T)=z(T)+Tz'(T)$.
:::

::grafico{f="2+x;2+2*x" xmin=0 xmax=4.3 ymin=0 ymax=11.2 nomi="T,tasso (%)" legenda="z(T);g(T)" punti="2,4,pieno;2,6,pieno" titolo="Taux au comptant en capitalisation continue $z(T)=0.02+0.01T$ et taux à terme instantané $g(T)=0.02+0.02T$, avec $T$ en années et les taux en points de pourcentage en ordonnée. À l’année deux, les taux sont $4\%$ et $6\%$."}

## Construction de la courbe des taux par récurrence

::::teorema{#bootstrap titolo="Calcul successif des facteurs d’actualisation"}
Supposons que les facteurs $v(0,t_k)$ soient connus pour les premières échéances $n-1$. Soit $P$ le prix d’une obligation qui paie des montants $C_k$ aux dates $t_k$, où $0<t_1<\dots<t_n$ et le paiement final satisfont $C_n>0$. Le facteur manquant est

$$
v(0,t_n)=\frac{P-\sum_{k=1}^{n-1} C_kv(0,t_k)}{C_n}.
$$

La répétition de cette procédure pour une suite d’obligations porte le nom de **construction par récurrence**. Trouver un nouveau facteur nécessite une équation de prix dans laquelle son coefficient est non nul. Le paiement capital final et le coupon payable à la même date, inscrivez tous deux $C_n$.

:::dimostrazione
Le prix de l’obligation est la somme des valeurs actuelles des paiements. Soustraire de $P$ les contributions à partir de dates avec des facteurs connus. Cela laisse $C_n v(0,t_n)$ car $t_n$ est la seule date dont le paiement doit encore être évalué. La division par $C_n$ détermine une valeur unique pour le facteur manquant.
:::
::::

:::esempio{titolo="Construction d’une courbe à partir de deux obligations"}
Une obligation zéro-coupon d’un an avec un remboursement de $100\,\mathrm{EUR}$ coûte $96\,\mathrm{EUR}$, donc $v(0,1)=0.96$. Une obligation de deux ans paie un coupon annuel de $5\,\mathrm{EUR}$, rembourse $100\,\mathrm{EUR}$ à l’échéance et coûte $99.30\,\mathrm{EUR}$. Le premier coupon vaut $4.80\,\mathrm{EUR}$ aujourd’hui. Le paiement final de $105\,\mathrm{EUR}$ contribue donc $94.50\,\mathrm{EUR}$ au prix, et le deuxième facteur d’actualisation est

$$
v(0,2)=\frac{99.30-4.80}{105}=0.9.
$$

Si l’on dispose maintenant d’une obligation à trois ans qui verse des paiements chaque année, $0.96$ et $0.9$ permettent de déterminer les deux premières contributions. Le reste de la contribution détermine le facteur de troisième année.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=3 ymin=-1.2 ymax=1.3 linee="-0.3,0 2.6,0;2.5,0.05 2.6,0 2.5,-0.05;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04" vettori="0,0,0,-0.946;1,0,1,0.25;2,0,2,1" etichette="0,-1.1,99.30;1,0.36,5;2,1.14,105;-0.12,0.12,0;1.07,-0.14,1;2.07,-0.14,2;2.75,0,t" titolo="L’argent de l’acheteur est en euros, avec le temps $t$ en années. Son prix est $99.30$ aujourd’hui. Il paie un coupon de $5$ au moment $1$ et un coupon final et paiement de remboursement totalisant $105$ au moment $2$. La flèche de coupon n’est pas dessinée à l’échelle."}

:::

:::attenzione
Avec un paiement final positif, le placement de bottes exige que le prix de l’obligation dépasse la somme des contributions à partir de dates avec des facteurs connus. Supposons que $v(0,1)=0.96$ et une obligation paient $10\,\mathrm{EUR}$ en un an et $100\,\mathrm{EUR}$ en deux ans. Si son prix est $9\,\mathrm{EUR}$, le premier coupon seul vaut $9.60\,\mathrm{EUR}$ aujourd’hui. Cela donnerait $v(0,2)=-0.006$, qui est incompatible avec un prix positif pour un euro payable avec certitude à la deuxième date. Une obligation avec deux nouvelles échéances présente une difficulté différente. Une seule équation laisse deux facteurs inconnus, donc un autre prix indépendant ou une hypothèse sur la courbe est nécessaire.
:::

## Évaluation à partir de la courbe des taux au comptant

:::definizione{#prezzo-curva titolo="Évaluation d’une suite de flux certains"}
Soit $C_k$ le flux de trésorerie signé aux dates $t_k$. Un montant positif est un reçu du point de vue choisi. Si chaque date a un facteur d’actualisation et que les paiements peuvent être reproduits avec les obligations zéro-coupon correspondantes, la **valeur déduite de la courbe** est

$$
P=\sum_k C_kv(0,t_k).
$$

Le facteur pour chaque date s’applique au montant total dû à cette date. Deux flux avec le même total nominal peuvent donc avoir des valeurs différentes si les paiements tombent dans des années différentes.
:::

:::esempio{titolo="Calcul du prix d’une nouvelle obligation"}
Compte tenu des valeurs $v(0,1)=0.96$ et $v(0,2)=0.9$, une obligation paie $8\,\mathrm{EUR}$ la première année et $108\,\mathrm{EUR}$ la deuxième année. Le prix implicite de la courbe est

$$
\begin{aligned}
P&=8\cdot0.96+108\cdot0.9\\[6pt]
 &=7.68+97.20=104.88\,\mathrm{EUR}.
\end{aligned}
$$

Le déplacement de $4\,\mathrm{EUR}$ de l’année deux à l’année une augmente le prix de $4(0.96-0.9)=0.24\,\mathrm{EUR}$. L’effet dépend de la différence entre les facteurs, car le montant total du paiement est inchangé.
:::

:::osservazione
Un paiement peut tomber entre deux nœuds de la courbe. Si l’on interpole linéairement les logarithmes des facteurs d’actualisation, la moyenne des logarithmes au milieu de l’intervalle donne la moyenne géométrique des deux facteurs. Par exemple, entre $v(0,1)=0.96$ et $v(0,3)=0.864$, cette convention donne $v(0,2)=\sqrt{0.96\cdot0.864}$. L’interpolation linéaire des facteurs eux-mêmes donne la moyenne arithmétique $0.912$. Les deux méthodes reproduisent exactement les nœuds donnés. Le calcul d’un flux de trésorerie à une date intermédiaire nécessite de préciser la convention car la valeur dépend du facteur interpolé.
:::

:::esempio{titolo="Détermination du coupon qui donne un prix au pair"}
Une obligation avec la valeur nominale $100\,\mathrm{EUR}$ et le coupon annuel constant $c$ paie à la fin des années un et deux. Avec $v(0,1)=0.96$ et $v(0,2)=0.9$, le paiement capital final vaut $90\,\mathrm{EUR}$ aujourd’hui. Pour donner un prix de $100\,\mathrm{EUR}$, les deux coupons doivent donc contribuer $10\,\mathrm{EUR}$ en valeur actuelle. Depuis $0.96c+0.9c=10$, nous obtenons $c=\dfrac{10}{1.86}\approx 5.38\,\mathrm{EUR}$. C’est le coupon par coupon. La diviser par la valeur nominale donne un taux de coupon d’environ $5.38\%$. Chaque taux au comptant est obtenu séparément de son facteur d’actualisation. La première est à peu près $4.17\%$ et la seconde à peu près $5.41\%$. Le coupon résout une équation qui dépend des deux dates.

::grafico{f="5.376" xmin=0 xmax=2.7 ymin=0 ymax=7 nomi="T,tasso (%)" punti="1,4.167,pieno,s₁;2,5.409,pieno,s₂" segmenti="1,0,1,4.167;2,0,2,5.409;1,4.167,2,5.409" legenda="\text{taux du coupon au pair}\approx5.38\%" titolo="Taux de taches obtenus à partir des valeurs $v(0,1)=0.96$ et $v(0,2)=0.9$, en points de pourcentage. Ils sont $s_1\approx4.17\%$ et $s_2\approx5.41\%$. La droite horizontale est le taux de coupon de l’obligation à deux ans, qui se situe entre les deux taux au comptant."}

:::

:::osservazione
Si l’on interpole linéairement les logarithmes des facteurs d’actualisation entre deux échéances, le taux à terme moyen en capitalisation continue est constant sur tous les sous-intervalles entre ces deux nœuds. Le numérateur de la formule du taux à terme est la diminution d’une fonction affine. Il est donc proportionnel à la longueur du sous-intervalle. Cette interpolation correspond donc à une taux instantané d’intérêt constante entre les nœuds. Par exemple, si $v(0,1)=0.9$ et $v(0,3)=0.729$, le facteur de la deuxième année est $0.81$. Les deux ratios d’un an sont égaux à $\dfrac{10}{9}$. À partir du facteur d’actualisation à la première année, multipliez par le facteur d’actualisation d’un an de $0.9$ pour chacune des deux années suivantes pour obtenir le facteur d’actualisation à la troisième année.
:::

## Arbitrage

:::definizione{#arbitraggio titolo="Arbitrage avec des flux certains"}
Dans un modèle déterministe, un **arbitrage** est une stratégie réalisable avec un coût initial nul ou négatif, des flux de trésorerie non négatifs subséquents et au moins un gain strictement positif. Un coût initial négatif signifie que l’ouverture de la position génère un reçu. Pour élaborer la stratégie, il faut vérifier chaque date car une somme nominale positive des flux de trésorerie futurs peut encore inclure une dépense intermédiaire. Les métiers disponibles sont ceux qui sont autorisés par le modèle, y compris les ventes à découvert.
:::

:::esempio{titolo="Deux prix pour un même remboursement"}
Deux instruments paient chacun $100\,\mathrm{EUR}$ en un an, sans autres flux de trésorerie. Le premier coûte $96\,\mathrm{EUR}$ et le second $97\,\mathrm{EUR}$. Si la seconde peut être vendue à court au prix indiqué, la vente apporte $97\,\mathrm{EUR}$ initialement. L’achat du premier nécessite $96$, laissant un reçu immédiat de $1\,\mathrm{EUR}$. Dans un an, le premier instrument paie $100\,\mathrm{EUR}$, exactement le montant dû à la contrepartie à la vente. Le flux de trésorerie net futur est de zéro. Selon les hypothèses de marché déclarées, les deux prix violent donc la **loi du prix unique**.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=2.2 ymin=-0.78 ymax=0.82 linee="-0.4,0 1.8,0;1.72,0.035 1.8,0 1.72,-0.035;0,-0.03 0,0.03;1,-0.03 1,0.03" vettori="-0.1,0,-0.1,0.582;0.1,0,0.1,-0.576;0.9,0,0.9,0.6;1.1,0,1.1,-0.6" etichette="-0.2,0.68,97;0.04,-0.68,96;0.8,0.7,100;1.04,-0.7,100;-0.22,-0.09,0;0.97,0.09,1;1.9,0,t" titolo="Les flux de trésorerie de la stratégie en euros, avec le temps $t$ en années. Au moment $0$ la vente à découvert apporte $97$ et l’achat coûte $96$. Au moment où $1$ le paiement de remboursement de $100$ reçu est égal à $100$ due, ne laissant que la réception initiale de $1$ euro."}

:::

:::attenzione
La stratégie suppose que la vente et l’achat peuvent être exécutés aux prix indiqués. Avec un écart de soumission-demande, l’obligation à prix plus élevé pourrait se vendre pour $95\,\mathrm{EUR}$ tandis que l’obligation à prix plus bas coûte $96\,\mathrm{EUR}$ à acheter. Dans ce cas, le trade nécessite une dépense de $1\,\mathrm{EUR}$ et les flux de trésorerie annulent à l’échéance. L’arbitrage décrit exige donc que le produit de la vente dépasse le coût d’achat réel après commissions.
:::

## Réplication

::::teorema{#replicazione titolo="Évaluation d’un flux réplicable"}
Soit $b$ le vecteur de flux de trésorerie d’une obligation. Soit $A$ la matrice dont les colonnes contiennent les flux de trésorerie des instruments négociables aux mêmes dates. Si les positions signées $x_j$ sont réalisables et que le vecteur $x$ satisfait $Ax=b$, le portefeuille **reproduit** l’obligation. S’il n’y a pas d’arbitrage et que l’obligation elle-même peut être achetée ou vendue à découvert, son prix est $\sum_j x_jP_j$, où $P_j$ est le prix des instruments.

:::dimostrazione
L’obligation et le portefeuille produisent le même flux de trésorerie à chaque date. Si l’un coûte moins cher que l’autre, on pourrait acheter le moins cher et vendre le plus cher. Leurs flux de trésorerie futurs annuleraient, et la différence de prix générerait un reçu aujourd’hui. L’absence d’arbitrage exige donc des coûts initiaux égaux.
:::
::::

:::esempio{titolo="Réplication à l’aide d’une obligation à coupons"}
Un emprunt d’un an $A$ paie $100\,\mathrm{EUR}$ la première année et coûte $96\,\mathrm{EUR}$. L’obligation de deux ans $B$ paie $10\,\mathrm{EUR}$ la première année et $110\,\mathrm{EUR}$ la deuxième année et coûte $108.60\,\mathrm{EUR}$. L’objectif est de reproduire un flux de trésorerie de $60\,\mathrm{EUR}$ la première année et de $110\,\mathrm{EUR}$ la deuxième année. Le deuxième paiement nécessite une unité de $B$. Le premier paiement de $B$ couvre $10\,\mathrm{EUR}$, de sorte que la position de $A$ doit fournir le $50\,\mathrm{EUR}$ restant. Les exploitations et leurs coûts sont :

$$
\begin{aligned}
x_B&=\frac{110}{110}=1,\\[6pt]
x_A&=\frac{60-10x_B}{100}=0.5,\\[6pt]
P&=0.5\cdot96+108.60=156.60\,\mathrm{EUR}.
\end{aligned}
$$

Si l’objectif n’était de recevoir que $110\,\mathrm{EUR}$ au cours de la deuxième année, le coupon d’un an devrait être compensé par la vente d’unités $0.1$ de $A$ courtes. Une position négative représente cette position. En effet, le flux de trésorerie de l’année est $10-0.1\cdot100=0$.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=3 ymin=-1.2 ymax=1.3 linee="-0.3,0 2.6,0;2.5,0.05 2.6,0 2.5,-0.05;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04" vettori="0,0,0,-1;0.9,0,0.9,0.5;1.1,0,1.1,0.2;2,0,2,1" etichette="0,-1.12,156.60;0.62,0.62,50 de A;1.1,0.32,10 à partir de B;2,1.14,110 à B;-0.12,0.12,0;1,-0.14,1;2.07,-0.14,2;2.75,0,t" titolo="Réplique du portefeuille, en euros, avec le temps $t$ en années. Son coût est aujourd’hui de $156.60$. Au moment $1$ une demi-unité de $A$ paie $50$ et l’unité de $B$ paie $10$, pour un total de $60$. Au moment $2$, l’unité de $B$ paie $110$. Les flèches ne sont pas tirées à l’échelle."}

:::


:::osservazione
Lorsque deux portefeuilles différents reproduisent les mêmes flux de trésorerie, le système $Ax=b$ peut avoir plus d’une solution. Dans un marché sans arbitrage, chaque solution a le même coût. Sinon, l’achat du portefeuille moins cher et la vente de l’autre généreraient un reçu initial avec des flux de trésorerie futurs nuls. Par exemple, si deux instruments paient respectivement $100$ et $50\,\mathrm{EUR}$ à la même date, une unité du premier et deux du second produit le même paiement de remboursement. Un prix de $96\,\mathrm{EUR}$ pour le premier exige donc un prix de $48\,\mathrm{EUR}$ pour le second, à condition que la monnaie et la certitude de paiement soient les mêmes.
:::
