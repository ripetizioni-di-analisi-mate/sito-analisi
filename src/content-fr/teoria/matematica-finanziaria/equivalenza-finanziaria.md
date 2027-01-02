---
titolo: "Équivalence financière et évaluation des flux de trésorerie"
sommario: "Évaluer des flux de trésorerie à différentes dates, remplacer des dettes par des paiements équivalents et comparer des échéanciers pour une loi de capitalisation donnée."
---

## Montants, dates de paiement et date d’équivalence

:::definizione{#valore-finanziario titolo="Valeur d’une suite de flux de trésorerie"}
Un paiement est caractérisé par son montant et la date à laquelle il intervient. Une **suite de flux certains** est une liste de couples $(t_k,C_k)$ dans lesquels $t_k$ désigne la date de paiement et $C_k$ le montant. Toutes les dates sont mesurées dans la même unité à partir d’une origine des temps précisée. Du point de vue du parti qui valorise le flux, $C_k>0$ représente un reçu et $C_k<0$ une dépense. Le fait de passer du point de vue de l’emprunteur aux signes de tous les transferts entre les deux prêteurs est inversé.

Soit $i>-1$ le taux effectif constant par unité de temps, $q=1+i$ le facteur de capitalisation d’une période et $v=q^{-1}$ le facteur d’actualisation correspondant. Le **date d’équivalence** $\tau$ est la date à laquelle tous les montants sont évalués. La valeur du flux à cette date est

$$
V(\tau)=\sum_{k=1}^{n} C_k q^{\tau-t_k}.
$$

L’exposant $\tau-t_k$ est la différence signée entre les dates. Pour $t_k<\tau$, le paiement est accumulé, pour $t_k>\tau$, il est actualisé et pour $t_k=\tau$, sa valeur est inchangée. Les montants qui en résultent peuvent être ajoutés parce qu’ils sont tous évalués à la même date.
:::

:::esempio{titolo="Date d’équivalence entre un encaissement et un décaissement"}
Une entreprise reçoit $100$ euros après un an et paie $121$ euros après trois ans. La date de référence est la fin de la deuxième année et le taux annuel effectif est $10\%$. Du point de vue de l’entreprise, cela donne

$$
\begin{aligned}
V(2)&=100q^{2-1}-121q^{2-3}\\[6pt]
    &=100\cdot1.1-\frac{121}{1.1}=0.
\end{aligned}
$$

::grafico{xmin=0 xmax=4 ymin=-175 ymax=175 nomi="t,C" vettori="1,0,1,100,100;3,0,3,-121,−121" punti="2,0,pieno" titolo="Le flux initial a un afflux de 100 euros au temps 1 et un écoulement de 121 euros au temps 3. Le point de l’axe temporel marque la date d’équivalence."}

Une valeur de zéro signifie que le reçu au moment $1$, s’il est investi jusqu’au moment $3$, suffit pour couvrir le paiement. Les deux événements sont séparés de deux ans, donc la valeur finale accumulée est de $100q^2=121$ euros.
:::

:::osservazione
L’évaluation est linéaire dans les montants de paiement. Si une créance de $250$ euros et une facture de $40$ euros sont dues à la même date, le montant net à cette date est de $210$ euros. Elles peuvent être combinées avant de modifier la date d’évaluation, car leurs exposants sont les mêmes. Si la créance est exigible avant la facture, les deux facteurs diffèrent et les montants doivent être évalués séparément.
:::

## Équivalence et changement de date d’évaluation

::::teorema{#equivalenza titolo="Équivalence en intérêts composés"}
Deux échéanciers de paiement sont **financièrement équivalents** en vertu d’une loi de capitalisation donnée à une date donnée si leurs valeurs à cette date sont égales. Sous intérêt composé à taux constant $i>-1$, deux tableaux équivalents à la date $\tau$ sont équivalents à chaque date $\sigma$. L’ordre de leurs valeurs est également préservé.

:::dimostrazione
Le fait de passer de la date d’évaluation de $\tau$ à $\sigma$ multiplie la valeur de chaque paiement par le même facteur positif $q^{\sigma-\tau}$. En effet,

$$
C_k q^{\sigma-t_k}=q^{\sigma-\tau}C_kq^{\tau-t_k}.
$$

Le résumé sur $k$ donne $V(\sigma)=q^{\sigma-\tau}V(\tau)$. Ainsi, pour la différence entre deux annexes $A$ et $B$, nous avons

$$
V_A(\sigma)-V_B(\sigma)=q^{\sigma-\tau}\bigl(V_A(\tau)-V_B(\tau)\bigr).
$$

Le facteur est positif, donc la différence a le même signe aux deux dates. En particulier, si elle est zéro à une date, elle est zéro à deux.
:::
::::

:::esempio{titolo="Choix d’une date qui simplifie le calcul"}
Comparer un paiement de $1000$ euros aujourd’hui avec un paiement de $1210$ euros en deux ans à des intérêts $10\%$ composés annuellement. Avec la fin de l’année deux comme date d’équivalence, le premier paiement vaut $1000q^2=1210$ euros et le second est déjà évalué à $1210$ euros. A la date intermédiaire, chacun d’eux vaut $1100$ euros. Choisir une des dates de paiement existantes, car la date de focalisation laisse au moins un montant qui ne nécessite aucun ajustement.
:::

:::attenzione
L’indépendance de la date d’évaluation exige une loi de capitalisation multiplicative. Considérer l’intérêt simple à $10\%$ par année, avec le facteur $1+i(t-s)$ entre les dates $s$ et $t$. Un paiement de $100$ euros aujourd’hui et un paiement de $120$ euros en deux ans valent chacun $120$ euros au temps $2$. À l’époque $1$, la première vaut $110$ euros et la seconde $\dfrac{120}{1.1}\approx109.09$ euros. Les résultats diffèrent parce que $1.1^2=1.21$, alors que le facteur d’intérêt simple de deux ans est $1.2$.

::grafico{f="100*(1+0.1*x)" curve="t,120/(1+0.1*(2-t)),0,2" xmin=0 xmax=2.3 ymin=94 ymax=124 nomi="t,euro" legenda="100(1+0.1t);\dfrac{120}{1+0.1(2-t)}" punti="0,100,pieno;2,120,pieno;1,110,pieno;1,109.09,vuoto" segmenti="1,94,1,110" titolo="Valeurs à l’époque $t$, à 10% d’intérêt simple, de 100 euros disponibles aujourd’hui et 120 euros dus à l’époque 2. Les courbes se rencontrent aux $t=0$ et $t=2$. À $t=1$, les valeurs sont de 110 euros et 109,09 euros."}
:::

:::osservazione
L’équivalence à un taux donné n’implique pas une équivalence à un autre taux. Un paiement de $1210$ euros en deux ans et un paiement de $1000$ euros aujourd’hui ont la même valeur à $10\%$. A $5\%$, le premier paiement a une valeur actuelle de $\dfrac{1210}{1.05^2}\approx1097.51$ euros. La deuxième reste de la valeur de $1000$ euros car sa date de paiement est la date d’évaluation. Le changement de date à taux fixe multiplie chaque terme par le même facteur. Le changement de taux affecte chaque terme différemment selon la date de paiement.
:::

## Remplacement de dettes et détermination de paiements inconnus

:::definizione{#capitale-unico titolo="Paiement unique équivalent"}
Ici, un calendrier de la dette utilise des montants positifs pour représenter les sommes dues. Si nous utilisons des flux de trésorerie signés du point de vue de l’emprunteur, chaque montant a le signe opposé, y compris le paiement de remplacement. Sous intérêt composé à taux constant $i>-1$, un seul paiement $X$ à une date déterminée $T$ est équivalent aux dettes $(t_k,C_k)$ si

$$
X=\sum_{k=1}^{n}C_k q^{T-t_k}.
$$

L’équation évalue les montants directement à la date $T$. Si un versement est versé plus tôt, sa valeur doit être accumulée à $T$ et soustraite de la valeur des dettes à cette date.
:::

:::esempio{titolo="Solde après un paiement partiel"}
Une dette de $1210$ euros est due en deux ans. L’emprunteur paie $500$ euros après un an et reporte le solde $X$ à la troisième année. À l’intérêt $10\%$ à capitalisation annuelle, l’équation à la date d’échéance initiale est la suivante :

$$
\begin{aligned}
1210&=500q+Xq^{-1}\\[6pt]
X&=q(1210-500q)\\[6pt]
 &=1.1(1210-550)=726.
\end{aligned}
$$

A la fin de l’année deux, le paiement partiel vaut $550$ euros, donc le capital restant dû est $660$ euros. Un an plus tard, ce solde vaut $726$ euros. A la date initiale, le programme original vaut $1210q^{-2}=1000$ euros. Le nouveau calendrier a la même valeur, puisque sa valeur actuelle est de $500q^{-1}+726q^{-3}=1000$ euros.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=4.6 ymin=-2.6 ymax=0.45 linee="-0.2,0 4.2,0;0,-0.07 0,0.07;1,-0.07 1,0.07;2,-0.07 2,0.07;3,-0.07 3,0.07;4,-0.07 4,0.07;-0.2,-1.7 4.2,-1.7;0,-1.77 0,-1.63;1,-1.77 1,-1.63;2,-1.77 2,-1.63;3,-1.77 3,-1.63;4,-1.77 4,-1.63" vettori="4.1,0,4.45,0;4.1,-1.7,4.45,-1.7;2,0,2,-1.21,1210;1,-1.7,1,-2.2,500;3,-1.7,3,-2.426,726" unicolore=1 etichette="4.3,0.15,t;-0.05,0.15,0;0.95,0.15,1;1.95,0.15,2;2.95,0.15,3;3.95,0.15,4;4.3,-1.55,t;-0.05,-1.55,0;0.95,-1.55,1;1.95,-1.55,2;2.95,-1.55,3;3.95,-1.55,4" titolo="Les flèches descendantes indiquent les paiements de l’emprunteur en euros. Le délai supérieur indique le paiement initial de 1210 euros au moment 2. Le calendrier inférieur montre les paiements de remplacement de 500 euros aux temps 1 et 726 euros au temps 3."}
:::

:::osservazione
Si les paiements de remplacement sont $a_1X,\ldots,a_mX$ à la date $s_1,\ldots,s_m$, avec les coefficients spécifiés $a_j>0$, le $X$ inconnu peut être calculé. L’écriture de $V_{\mathrm{dettes}}(0)$ pour la valeur actuelle de l’horaire original donne

$$
X=\frac{V_{\mathrm{dettes}}(0)}
{\sum_{j=1}^{m} a_j q^{-s_j}}.
$$

Pour deux paiements égaux, les coefficients sont tous les deux de $1$. Si le deuxième paiement doit être le double du premier, leurs coefficients sont respectivement $1$ et $2$. Une telle condition est nécessaire pour déterminer les deux quantités individuelles à partir d’une seule équation de valeur.
:::

:::esempio{titolo="Évaluation d’un échéancier de versements proportionnels"}
Une dette de $310$ euros due au moment $1$ est remplacée par deux paiements. Le premier, au temps $0$, est $X$ et le second, au temps $2$, est $2X$. À l’intérêt $10\%$ à capitalisation annuelle, l’équation de la valeur au moment $1$ est $310=qX+2q^{-1}X$. Le coefficient de $X$ est $\dfrac{321}{110}$, donc le premier paiement est $\dfrac{34100}{321}\approx106.23$ euros et le second est deux fois plus exact que la valeur. Dans les contrats qui précisent des montants au cent le plus proche, toute différence d’arrondi est réglée dans le paiement final.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=3.6 ymin=-2.9 ymax=0.45 linee="-0.2,0 3.2,0;0,-0.07 0,0.07;1,-0.07 1,0.07;2,-0.07 2,0.07;3,-0.07 3,0.07;-0.2,-1.6 3.2,-1.6;0,-1.67 0,-1.53;1,-1.67 1,-1.53;2,-1.67 2,-1.53;3,-1.67 3,-1.53" vettori="3.1,0,3.45,0;3.1,-1.6,3.45,-1.6;1,0,1,-1.24,310;0,-1.6,0,-2.025,X;2,-1.6,2,-2.45,2X" unicolore=1 etichette="3.3,0.15,t;-0.05,0.15,0;0.95,0.15,1;1.95,0.15,2;2.95,0.15,3;3.3,-1.45,t;-0.05,-1.45,0;0.95,-1.45,1;1.95,-1.45,2;2.95,-1.45,3" titolo="Les flèches descendantes indiquent les paiements de l’emprunteur. Le calendrier supérieur montre la dette de 310 euros au moment 1. Le calendrier inférieur indique les paiements de $X$ aux temps 0 et $2X$ au temps 2, où $X\approx106.23$ euros."}
:::

## Recherche de l’échéance commune

:::definizione{#scadenza-comune titolo="Date d’échéance équivalente pour un montant donné"}
Soit $X>0$ le paiement de remplacement spécifié et $V>0$ la valeur actuelle de l’horaire en cours de remplacement. Sous intérêt composé à taux constant $i>-1$, le **échéance commune** est un temps $T$ pour lequel $Xq^{-T}=V$. Si $i\ne0$, prendre des logarithmes dans $q^T=\dfrac{X}{V}$ donne

$$
T=\frac{\log\!\left(\frac{X}{V}\right)}{\log q}.
$$

Depuis $\log q\ne0$, la solution réelle est unique. Pour $i>0$, la condition $T\ge0$ est équivalente à $X\ge V$. Pour $-1<i<0$, la condition devient $X\le V$ parce que $\log q$ est négatif. Pour $i=0$ chaque date d’échéance est équivalente si $X=V$, alors que si $X\ne V$ il n’y a pas de date d’échéance équivalente.
:::

:::esempio{titolo="Détermination d’une échéance à partir de puissances connues"}
La valeur actuelle d’un échéancier de paiement est de $400$ euros. Le montant de remplacement convenu est de $576$ euros et le taux d’intérêt annuel composé est de $20\%$. Depuis $\dfrac{576}{400}=1.44=1.2^2$, un paiement de $576$ euros est équivalent à la fin de l’année deux.

::grafico{f="576*1.2^(-x);400" xmin=0 xmax=4.2 ymin=200 ymax=600 nomi="T,euro" legenda="576\cdot1.2^{-T};V=400" punti="2,400,pieno" segmenti="2,200,2,400" titolo="Valeur actuelle d’un paiement de 576 euros en fonction de la date d’échéance $T$, avec des intérêts composés de 20%. La courbe traverse le niveau $V=400$ à $T=2$."}

Le rapport entre le montant convenu et la valeur actuelle est le facteur de capitalisation requis. Si le contrat ne permet que des échéances d’une année entière, une solution entre deux anniversaires ne satisfait pas cette restriction. Le paiement peut plutôt être recalculé pour une date admissible.
:::

## Échéance moyenne équivalente

:::definizione{#scadenza-media titolo="Échéance de la somme des montants nominaux"}
Soit $C_k>0$ les montants dans un échéancier de paiement et $t_k\ge0$ les dates d’échéance. Le **échéance moyenne équivalente** est la date d’échéance équivalente lorsque la somme des montants nominaux $S=\sum_k C_k$ est choisie comme paiement de remplacement. Sous intérêt composé à taux constant $i>-1$, avec $i\ne0$, nous avons

$$
q^{-T}=\sum_{k=1}^{n}w_k q^{-t_k},
\qquad w_k=\frac{C_k}{S}.
$$

Les poids $w_k$ sont positifs et s’additionnent à un. Nous calculons donc la moyenne pondérée des facteurs d’actualisation et nous trouvons la date avec ce facteur.
:::

::::teorema{titolo="Position de l’échéance moyenne"}
Si tous les montants sont positifs et $i\ne0$, la date d’échéance moyenne équivalente sous intérêts composés se situe entre la première et la dernière date d’échéance. Si au moins deux dates diffèrent, le temps équivalent se situe strictement à l’intérieur de l’intervalle.

:::dimostrazione
Le facteur $q^{-T}$ est une moyenne pondérée des facteurs $q^{-t_k}$, donc il se situe entre leur minimum et maximum. Si les dates diffèrent, les deux inégalités sont strictes parce que tout poids est positif. Depuis $q\ne1$, la fonction $t\mapsto q^{-t}$ est strictement monotone et jumele les facteurs intermédiaires avec exactement les dates intermédiaires.
:::
::::

:::esempio{titolo="Comparaison avec la moyenne arithmétique"}
Remplacer $100$ euros aujourd’hui et $100$ euros en deux ans par $200$ euros à la date d’échéance moyenne. À l’intérêt composé $10\%$, $q^{-T}=\dfrac{1+q^{-2}}{2}=\dfrac{221}{242}$. Cela donne $T=\dfrac{\log\!\left(\frac{242}{221}\right)}{\log(1.1)}\approx0.9524$ ans. En cas de escompte commercial à $10\%$, la valeur actuelle est à la place de $100+100(1-0.1\cdot2)=180$ euros. L’équation $200(1-0.1T)=180$ donne $T=1$ année.

::grafico{f="1.1^(-x)" xmin=-0.15 xmax=2.3 ymin=0.78 ymax=1.04 nomi="t,facteur" legenda="1.1^{-t}" segmenti="0,1,2,0.82645;0.9524,0.78,0.9524,0.91322;1,0.78,1,0.91322" punti="0,1,pieno;2,0.82645,pieno;1,0.91322,vuoto;0.9524,0.91322,pieno" etichette="0.84,0.795,T;1.03,0.795,1" titolo="La corde relie les facteurs d’actualisation aux deux dates d’échéance. Son point médian est la coordonnée verticale $\dfrac{221}{242}$ et la coordonnée horizontale 1. La courbe atteint la même hauteur à $T\approx0.9524$."}
:::

:::osservazione
Dans le cas d’une escompte commercial à un taux $d\ne0$, avec des facteurs d’actualisation positifs à partir du moment zéro, la valeur au moment zéro d’un montant $S$ dû au moment $T$ est $S(1-dT)$. L’équation à $\sum_k C_k(1-dt_k)$ annule les montants nominaux et le facteur $d$. Cela donne la moyenne arithmétique pondérée $\bar t=\sum_k w_k t_k$. Dans le cas des intérêts composés, la même moyenne est obtenue dans la limite de $i\to0$. Pour voir cela, définissez $z=\log q$ et observez que la fonction $-\log\!\left(\sum_k w_k e^{-zt_k}\right)$ est zéro à $z=0$ et a dérivée $\bar t$ là. Le rapport de cette fonction à $z$ tend donc à $\bar t$.
:::

:::osservazione
En ce qui concerne les intérêts composés à un taux positif, si au moins deux dates d’échéance diffèrent, la date d’échéance moyenne équivalente précède la moyenne arithmétique pondérée des dates. La fonction $t\mapsto q^{-t}$ est strictement convexe car son seconde dérivée est $(\log q)^2q^{-t}>0$. L’inégalité de Jensen donne $q^{-\bar t}<\sum_k w_kq^{-t_k}=q^{-T}$. Comme le facteur d’actualisation diminue, il en résulte que $T<\bar t$. Ceci explique la direction de la différence dans l’exemple avec deux paiements de $100$ euros. La moyenne arithmétique pondérée demeure une bonne approximation lorsque le taux est proche de zéro.
:::

:::attenzione
Les dates d’échéance n’ont fixé la date moyenne d’échéance que lorsque les pondérations sont positives. Considérer un reçu de $200$ euros aujourd’hui et une dépense de $100$ euros en un an. Leur somme signée est de $100$ euros. A $10\%$, le flux a une valeur actuelle de $200-\dfrac{100}{1.1}\approx109.09$ euros. Un paiement unique de $100$ euros dont la valeur actuelle est supérieure à $100$ doit précéder le délai zéro. Les dépenses ont un poids négatif, de sorte que la moyenne pondérée des facteurs peut se situer en dehors de l’image des facteurs initiaux.
:::

## Taux effectifs variables selon la période

:::definizione{#tassi-variabili titolo="Produit des facteurs de capitalisation périodiques"}
Considérer une séquence de dates entières. Soit $i_h>-1$ le taux effectif pour la période allant de $h-1$ à $h$, et que $q_h=1+i_h$ soit son facteur de capitalisation. Entre les dates entières $s<t$, le facteur global est

$$
r(s,t)=\prod_{h=s+1}^{t}q_h.
$$

Le premier facteur est $q_{s+1}$ parce que le capital est disponible à la fin de la période $s$. Pour actualiser un montant de la date $t$ à la date antérieure $s$, diviser par le même produit. Un dépôt intermédiaire ne rapporte d’intérêt que dans les périodes suivant la date de dépôt.
:::

:::esempio{titolo="Versement supplémentaire sur un compte"}
Un compte commence par $1000$ euros. Un autre $200$ euros est déposé à la fin de la première année. Les taux effectifs pour les deux premières années sont respectivement de $5\%$ et $10\%$. Immédiatement avant le dépôt, le solde est de $1050$ euros, donc immédiatement après, il est de $1250$ euros. A la fin de l’année deux, le solde est de $1250\cdot1.1=1375$ euros. Nous pouvons également calculer les deux montants séparément. Le capital initial atteint $1000\cdot1.05\cdot1.1=1155$ euros, tandis que le dépôt au moment $1$ atteint $200\cdot1.1=220$ euros.

::grafico{curve="t,1000*1.05^t,0,1;t,1250*1.1^(t-1),1,2" xmin=0 xmax=2.3 ymin=900 ymax=1400 nomi="t,euro" legenda="\text{Première année, }5\%;\text{Deuxième année, }10\%" punti="0,1000,pieno;1,1050,vuoto;1,1250,pieno;2,1375,pieno" segmenti="1,1050,1,1250" titolo="Solde des comptes. Le segment vertical du temps 1 représente le dépôt de 200 euros qui fait passer le solde de 1050 à 1250 euros. A la fin de l’année deux, le solde est de 1375 euros."}
:::

:::osservazione
Sans dépôts intermédiaires, l’ordre des facteurs laisse leur produit inchangé. Dans l’exemple de compte, inverser les taux fait le dépôt supplémentaire gagner $5\%$, de sorte que sa valeur finale devient $210$ euros. Le capital initial continue de croître à $1155$ euros, donc le solde de clôture tombe à $1365$ euros. Le taux annuel constant équivalent à un produit de facteurs $n$ est obtenu en augmentant le produit à la puissance $\dfrac{1}{n}$ et en le soustrayant.
:::

## Facteurs de capitalisation entre deux dates

:::definizione{#leggi-due-variabili titolo="Loi de capitalisation à deux dates"}
Le **facteur de capitalisation** $r(s,t)>0$ est la valeur au moment $t$ d’un euro disponible au moment $s\le t$. Nous supposons que $r(t,t)=1$. La loi est multiplicative si, pour chaque $s\le t\le u$,

$$
r(s,u)=r(s,t)r(t,u).
$$

Cela indique que le déplacement direct de $s$ à $u$ donne la même valeur que le déplacement en deux étapes. Contrairement au facteur $q^{t-s}$ sous intérêt composé à taux constant, une loi à deux dates peut attribuer différents facteurs à des intervalles de durée égale.
:::

::::teorema{titolo="Représentation à l’aide d’un compte de solde initial unitaire"}
Soit $r$ une loi de capitalisation positive avec $r(t,t)=1$ pour les dates $t\ge0$. La loi est multiplicative si et seulement s’il y a une fonction positive $a(t)$ avec $a(0)=1$ telle que $r(s,t)=\dfrac{a(t)}{a(s)}$ pour $s\le t$.

:::dimostrazione
Si la loi est multiplicative, définissez $a(t)=r(0,t)$. La multiplication donne $a(t)=a(s)r(s,t)$. Depuis $a(s)>0$, diviser par $a(s)$ donne le rapport requis. Inversement, si la représentation est maintenue, le produit $r(s,t)r(t,u)$ est égal à $\dfrac{a(t)}{a(s)}\dfrac{a(u)}{a(t)}=\dfrac{a(u)}{a(s)}=r(s,u)$.
:::
::::

:::esempio{titolo="Évaluation avec une loi de capitalisation variable dans le temps"}
Supposons que $a(1)=1.05$, $a(2)=1.155$ et $a(3)=1.21275$. La valeur au temps $2$ de $210$ euros reçue au temps $1$ et $315$ euros reçue au temps $3$ est

$$
210\frac{a(2)}{a(1)}+315\frac{a(2)}{a(3)}
=210\cdot1.1+\frac{315}{1.05}=531.
$$

Lorsqu’un montant $C$ dû au moment où $t$ est évalué à la date de référence, sa contribution contient le facteur $a(\tau)$. Chaque paiement dans le tableau partage ce facteur. Par conséquent, la valeur de l’annexe est $V(\tau)=a(\tau)\sum_k\dfrac{C_k}{a(t_k)}$ et un changement de date d’évaluation préserve l’équivalence même lorsque les taux varient, à condition que la loi soit multiplicative.
:::

:::richiamo{titolo="Taux instantané d’intérêt déterministe"}
Si $\delta(t)$ est le taux instantané d’intérêt et est intégrable sur les intervalles considérés, le facteur de $s$ à $t$ est $r(s,t)=\exp\!\left(\int_s^t\delta(u)\,\mathrm du\right)$. L’additivité de l’intégrale sur les intervalles adjacents implique la multiplication des facteurs. Si la force est $\delta_1$ pendant un an et $\delta_2$ pour l’année suivante, le facteur de deux ans est $e^{\delta_1+\delta_2}$.
:::

:::osservazione
Compte tenu des facteurs d’actualisation $v(0,s)=a(s)^{-1}$ et $v(0,t)=a(t)^{-1}$ à partir du moment zéro, la valeur au moment $s$ d’un euro disponible au moment $t$ est $\dfrac{v(0,t)}{v(0,s)}$. Par exemple, si $v(0,1)=0.96$ et $v(0,3)=0.864$, un euro à la fois $3$ vaut $0.9$ euros à la fois $1$. En effet, $0.9$ euros à la fois $1$ et un euro à la fois $3$ valent chacun $0.864$ euros aujourd’hui. Le chapitre sur la structure des termes utilise ces ratios pour calculer les facteurs à l’avance.
:::

## Comparaison de deux échéanciers

:::definizione{#confronto-operazioni titolo="Comparaison à une date commune"}
Pour comparer deux annexes, prenez la perspective d’une même partie, appliquez la même loi de capitalisation et la même valeur à la même date. Un emprunteur qui choisit entre deux filières, qui ne comprennent que des paiements, peut exprimer les deux coûts comme des montants positifs. Le calendrier avec le coût actuel le plus bas est moins cher. Si les flux de trésorerie de l’emprunteur sont signés, le calendrier moins coûteux a la valeur algébrique plus élevée parce que les dépenses sont négatives.
:::

:::esempio{titolo="Taux d’équivalence de deux paiements"}
Un fournisseur demande $500$ euros aujourd’hui ou $550$ euros en un an. Avec des intérêts de $10\%$ composés annuellement, le paiement différé vaut aujourd’hui $550q^{-1}=500$ euros, de sorte que les deux horaires sont équivalents. À $5\%$, le paiement différé vaut environ $523.81$ euros et les frais de paiement immédiat sont moins élevés. À $15\%$, le paiement différé vaut environ $478.26$ euros et coûte moins que le paiement immédiat. Le taux de rentabilité dépend du ratio des deux montants, alors que le coût actuel du paiement différé diminue à mesure que le taux augmente.

::grafico{f="550/(1+x/100);500" xmin=0 xmax=20 ymin=400 ymax=600 nomi="i,euro" legenda="\dfrac{550}{1+i};500" punti="10,500,pieno;5,523.81,vuoto;15,478.26,vuoto" segmenti="10,400,10,500" titolo="Le coût actuel d’un paiement différé de 550 euros, le taux annuel $i$ variant, le taux étant indiqué en pourcentage sur l’axe horizontal. La deuxième droite donne le coût du paiement immédiat. Les droites se rencontrent à 10%."}
:::

:::osservazione
Si un barème comprend des frais immédiats ou une dépense à une date ultérieure, le coût entre dans l’évaluation à la date où il se produit. Dans l’exemple du fournisseur, l’ajout d’une taxe initiale de $20$ euros au paiement différé fait passer son coût actuel de $500$ à $520$ euros au taux de $10\%$. La comparaison des coûts comprend donc des flux de trésorerie supplémentaires à leurs propres dates. Le chapitre sur l’évaluation des investissements applique la même méthode d’évaluation aux projets avec des dépenses et des recettes.
:::
