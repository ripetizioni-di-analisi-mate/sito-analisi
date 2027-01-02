---
titolo: "Amortissement des emprunts et capital restant dû"
sommario: "Construire un tableau d’amortissement, déterminer le capital restant dû et calculer la somme à verser pour solder un emprunt. Évaluer un prêt et en renégocier les conditions."
---

## Équations d’un tableau d’amortissement

:::definizione{#piano-ammortamento titolo="Échéances, capital remboursé et intérêts"}
À la mise en place du prêt, l’emprunteur reçoit le capital $D_0$. Aux dates $k=1,\ldots,n$, l’emprunteur verse les échéances $R_k$, chacune à la fin de la période correspondante. On note $D_k$ le capital restant dû immédiatement après le versement $k$ et $i$ le taux effectif par période. Supposons $i\geq 0$ et que le taux reste constant. Inscrivez $q=1+i$ pour le facteur de capitalisation d’une période et $v=q^{-1}$ pour le facteur d’actualisation correspondant.

Le **part d’intérêts** $I_k$ est la charge pour le capital de l’emprunteur qui utilise encore pendant la période $k$. Ce capital est $D_{k-1}$, donc $I_k=iD_{k-1}$. La partie de le versement qui réduit la dette est la **part de capital remboursé** $C_k=R_k-I_k$. Ces relations donnent

$$
\begin{aligned}
D_k &= D_{k-1}-C_k \\[6pt]
    &= qD_{k-1}-R_k.
\end{aligned}
$$

Le solde *avant* est $qD_{k-1}$ car il comprend les intérêts courus pendant la période. Le solde du paiement *après* est $D_k$. Cette distinction permet également de lire correctement un calendrier lorsqu’un versement comprend un paiement capital supplémentaire.
:::

:::esempio{titolo="Passage d’une ligne à la suivante"}
Un prêt de $1000\,\mathrm{EUR}$ porte un taux effectif de $5\%$ par période et a un premier versement de $300\,\mathrm{EUR}$. L’intérêt pour la première période est $0.05\cdot1000=50\,\mathrm{EUR}$. Le versement rembourse donc $300-50=250\,\mathrm{EUR}$ du capital et laisse un solde de $750\,\mathrm{EUR}$. Si le deuxième versement est également $300\,\mathrm{EUR}$, sa partie intérêt est $0.05\cdot750=37.50\,\mathrm{EUR}$. Sa part de capital est $262.50\,\mathrm{EUR}$ et le solde après le deuxième versement est $487.50\,\mathrm{EUR}$. Immédiatement avant le deuxième versement, le solde est de $787.50\,\mathrm{EUR}$ parce que les intérêts de la période ont déjà été courus.
:::

:::osservazione
Un prêt payé au moment où $n$ a $D_n=0$. Depuis $C_k=D_{k-1}-D_k$, la somme des principales parties annule tous les soldes intermédiaires et laisse $D_0-D_n=D_0$. La soustraction du montant initialement avancé du total des versements donne donc un intérêt total. Cette vérification comptable s’applique à toutes les annexes dans lesquelles les versements ne contiennent aucun frais.

Les montants affichés dans un tableau peuvent être arrondis au cent le plus proche, tandis que les calculs conservent leur précision initiale. Si les montants effectivement versés sont arrondis, les paiements arrondis doivent indiquer la récurrence du solde. Le dernier versement est déterminé à partir du solde immédiatement avant le paiement, en utilisant la convention d’arrondi applicable.
:::

:::attenzione
Si $R_k=I_k$, le paiement ne couvre que les intérêts et le solde reste constant. Si $R_k<I_k$ et le contrat ajoutent des intérêts impayés au solde du prêt, la part de capital est négative. Par exemple, avec un solde d’ouverture de $1000\,\mathrm{EUR}$, un taux de $5\%$ et un paiement de $40\,\mathrm{EUR}$, le solde augmente à $1010\,\mathrm{EUR}$ parce que $50\,\mathrm{EUR}$ en intérêts s’accumule et que seul $40\,\mathrm{EUR}$ est payé.
:::


:::osservazione
Au cours d’une **période initiale de différé d’amortissement**, chaque paiement couvre tous les intérêts courus à la date d’échéance et a une part du capital nulle. Le solde au moment de l’amortissement est donc égal au montant du prêt initial. Par exemple, pour un prêt de $2000\,\mathrm{EUR}$ à $5\%$ par année, une année initiale d’intérêt seulement nécessite un paiement de $100\,\mathrm{EUR}$ et laisse le solde à $2000\,\mathrm{EUR}$.
:::

## Amortissement à échéances constantes, méthode française

::::teorema{#francese titolo="Montant constant des échéances"}
Soit $D_0>0$ le capital d’un prêt à un taux effectif constant $i\geq 0$. Selon la méthode française, l’emprunteur effectue $n\geq 1$ des versements égaux en arrérages. Inscrivez $a_{\overline n|i}$ pour la valeur au moment zéro des paiements unitaires $n$ dus aux moments $1$ à $n$. Le versement et la séquence des parties principales satisfont

$$
R=\frac{D_0}{a_{\overline n|i}},\qquad C_{k+1}=qC_k\quad (1\leq k<n).
$$

La première formule détermine le paiement à partir des modalités du contrat. La seconde donne chaque part de capital de la précédente. Pour $i>0$, les parties principales augmentent et les parties d’intérêts diminuent du même montant. Pour $i=0$, le facteur de rente est $n$, donc chaque versement rembourse exactement $\dfrac{D_0}{n}$.

:::dimostrazione
Valeur des versements et du montant avancé à la même date. La valeur initiale des paiements est $R\sum_{k=1}^n v^k=R a_{\overline n|i}$. L’équation à $D_0$ donne la valeur de $R$. Depuis $D_k=D_{k-1}-C_k$, nous obtenons

$$
\begin{aligned}
C_{k+1}
  &= R-iD_k \\[6pt]
  &= R-iD_{k-1}+iC_k \\[6pt]
  &= qC_k.
\end{aligned}
$$

Les principales portions sont des multiples positifs de $D_0>0$ et sont toutes des multiples positifs de $C_1$. Par conséquent, $C_1>0$, et si $i>0$ le rapport commun $q>1$ fait les parties principales augmentent strictement. Puisque $I_k=R-C_k$ et $R$ sont constants, les parties d’intérêt sont décroissante stricte.
:::
::::

:::esempio{titolo="Échéancier de deux versements annuels"}
Soit $D_0=2100\,\mathrm{EUR}$, $i=10\%$ et $n=2$. La valeur actuelle d’un paiement unitaire à la fin de l’année 1 plus un paiement unitaire à la fin de l’année 2 est $\dfrac{1}{1.1}+\dfrac{1}{1.1^2}=\dfrac{210}{121}$. Le versement vaut donc $1210\,\mathrm{EUR}$. Le calendrier de remboursement, avec tous les montants en euros, est

| Versement | Solde d’ouverture | Intérêts | Montant du capital remboursé | Paiement | Solde de clôture |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 2100 | 210 | 1000 | 1210 | 1100 |
| 2 | 1100 | 110 | 1100 | 1210 | 0 |

Les intérêts tombent de $210$ à $110\,\mathrm{EUR}$ car les intérêts du deuxième versement ne sont imputés que sur le $1100\,\mathrm{EUR}$ toujours en circulation. Les principales parties s’additionnent à $2100\,\mathrm{EUR}$ et le solde final est nul.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 linee="-0.52,0 3.51,0;3.38,0.08 3.51,0 3.38,-0.08;0,-0.05 0,0.05;1.3,-0.05 1.3,0.05;2.6,-0.05 2.6,0.05" vettori="0,0,0,1.4,2100;1.3,0,1.3,-0.807,1210;2.6,0,2.6,-0.807,1210" etichette="-0.16,-0.22,0;1.14,-0.22,1;2.44,-0.22,2;3.55,-0.04,t" xmin=-0.78 xmax=3.86 ymin=-1.007 ymax=1.6 titolo="Les flux de trésorerie du prêt du point de vue de l’emprunteur, en euros. La flèche vers le haut représente le capital de $2100$ reçu au moment $0$. Les flèches dirigées vers le bas représentent les deux versements de $1210$ effectués aux dates $1$ et $2$. Temps $t$ est mesuré en années."}
:::

:::osservazione
Un paiement supplémentaire à l’échéance modifie l’équation de la valeur. Si à la fin de la période $n$ le dernier versement régulier $R$ est accompagné d’un montant supplémentaire $B$, alors

$$
D_0=R a_{\overline n|i}+Bv^n.
$$

Soustraire la valeur actuelle de $B$ du capital avant de la diviser par le facteur de rente. Par exemple, avec $D_0=2200\,\mathrm{EUR}$, $i=10\%$, $n=2$ et $B=1210\,\mathrm{EUR}$, le paiement supplémentaire a une valeur actuelle $1000\,\mathrm{EUR}$. Les deux versements réguliers couvrent la valeur actuelle restante de $1200\,\mathrm{EUR}$, donc chacun est $\dfrac{4840}{7}\,\mathrm{EUR}$, ou environ $691.43\,\mathrm{EUR}$. Le paiement total à la date finale est d’environ $1901.43\,\mathrm{EUR}$.
:::

:::esempio{titolo="Décomposition de trois échéances de même montant"}
Soit $D_0=3000\,\mathrm{EUR}$, $i=5\%$ et $n=3$. Le facteur de rente est
$$
a_{\overline 3|0.05}=\frac{1-1.05^{-3}}{0.05}\approx2.72325,
$$
donc le versement est $R=\dfrac{3000}{2.72325}\approx1101.63\,\mathrm{EUR}$. Les intérêts de première période s’accumulent sur le capital et sont égaux à $0.05\cdot3000=150\,\mathrm{EUR}$, de sorte que la part de capital du premier versement est $C_1\approx951.63\,\mathrm{EUR}$. La relation $C_{k+1}=1.05\,C_k$ donne $C_2\approx999.21\,\mathrm{EUR}$ et $C_3\approx1049.17\,\mathrm{EUR}$. Les parties d’intérêt sont les différences entre le versement et ses parties principales, environ $150$, $102.42$ et $52.46\,\mathrm{EUR}$. Le capital restant dû après le premier versement est donc de $3000-951.63=2048.37\,\mathrm{EUR}$.

::grafico{curve="t,1101.625694+0*t,1,3;t,951.625694*1.05^(t-1),1,3;t,1101.625694-951.625694*1.05^(t-1),1,3" xmin=0 xmax=3.6 ymin=0 ymax=1500 nomi="k,euro" punti="1,1101.63;2,1101.63;3,1101.63;1,951.63;2,999.21;3,1049.17;1,150;2,102.42;3,52.46" legenda="R;C_k;I_k" titolo="Installation, parties principales et parties d’intérêts dans un calendrier de paiement de niveau avec $D_0=3000$ euros, $i=5\%$ et $n=3$. Les principales portions augmentent d’un facteur de $1.05$, et à chaque date de paiement $C_k+I_k=R$."}
:::

## Amortissement constant du capital, méthode italienne

:::definizione{#italiano titolo="Part de capital constante"}
Selon la méthode italienne, chaque versement rembourse la même fraction du capital initial. Avec $n$ versements payés en arrérages et un taux effectif constant $i\geq 0$, nous avons $C_k=C=\dfrac{D_0}{n}$. Après les paiements $k$ l’emprunteur a remboursé $k$ parties égales du capital, donc

$$
D_k=D_0-kC,\qquad I_k=i[D_0-(k-1)C],\qquad R_k=C+I_k.
$$

Pour chaque période, le solde d’ouverture diminue de $C$. Avec $i>0$, le versement diminue donc de $iC$ chaque période. Les versements et les intérêts suivent les progressions arithmétiques. Comme la part de capital est connue, n’importe quelle ligne de l’horaire peut être calculée sans construire les lignes précédentes.
:::

:::esempio{titolo="Troisième échéance et total des intérêts"}
Pour les $D_0=3000\,\mathrm{EUR}$, $n=3$ et $i=5\%$, l’emprunteur rembourse $1000\,\mathrm{EUR}$ du capital à chaque date. Les soldes d’ouverture pour les trois périodes sont $3000$, $2000$ et $1000\,\mathrm{EUR}$, de sorte que les parties d’intérêt sont $150$, $100$ et $50\,\mathrm{EUR}$. Le troisième versement est $1050\,\mathrm{EUR}$ et l’intérêt total est $300\,\mathrm{EUR}$. En général, la moyenne du solde d’ouverture pour la première période, $D_0$, et pour la dernière période, $\dfrac{D_0}{n}$, est de $\dfrac{D_0(n+1)}{2n}$. Multiplier par les périodes $n$ et le taux $i$ donne

$$
\sum_{k=1}^n I_k=iD_0\frac{n+1}{2}.
$$

::grafico{curve="t,1200-50*t,1,3;t,1000+0*t,1,3;t,200-50*t,1,3" xmin=0 xmax=3.6 ymin=0 ymax=1500 nomi="k,euro" punti="1,1150;2,1100;3,1050;1,1000;2,1000;3,1000;1,150;2,100;3,50" legenda="R_k;C;I_k" titolo="Échéancier à amortissement constant pour $D_0=3000$ euros, $i=5\%$ et $n=3$. La part de capital reste à $1000$ euros, tandis que le versement et sa partie d’intérêt diminuent de $50$ euros par date de paiement."}
:::

:::osservazione
Compte tenu du même capital, du nombre de paiements et du taux positif, l’amortissement de principe égal rembourse plus de capital tôt dans le calendrier que l’amortissement de niveau lorsque $n>1$. En effet, la part de capital moyenne de la méthode de paiement de niveau est $C=\dfrac{D_0}{n}$, et les portions forment une séquence en pleine augmentation. Pour chaque $k<n$ la moyenne des premières parties principales de $k$ de cette annexe est donc inférieure à $C$. Avec l’amortissement constant, le capital restant dû après le versement $k$ est donc plus faible, de même que les intérêts calculés sur ce capital pendant la période suivante. Les deux prêts sont intégralement remboursés à la date finale.
:::

::grafico{curve="t,3000-1000*t,0,3;t,3000*(1.05^3-1.05^t)/(1.05^3-1),0,3" nomi="k,euro" xmin=-0.3 xmax=3.3 ymin=-400 ymax=3600 legenda="D_k\ \text{italien};D_k\ \text{français}" punti="0,3000;1,2000;2,1000;3,0;1,2048.3743,vuoto;2,1049.1673,vuoto" titolo="Solde après versement k, en euros, sur un prêt de 3000 euros à 5%. Les disques pleins représentent l’amortissement constant du capital et les cercles vides le remboursement à échéances constantes. Les horaires sont d’accord avec k = 0 et k = 3."}

## Remboursement par fonds d’amortissement, méthode américaine

:::definizione{#americano titolo="Remboursement à l’échéance et fonds d’amortissement"}
Sur un prêt à remboursement unique du capital ou *emprunt remboursable in fine*, l’emprunteur paie les intérêts $iD_0$ à chaque fin d’exercice et rembourse $D_0$ à l’échéance $n$. Le capital dû au prêteur reste à $D_0$ après chacun des premiers paiements $n-1$. À l’échéance, le prêteur reçoit à la fois les intérêts de la dernière période et le capital.

En vertu de la **méthode du fonds d’amortissement**, l’emprunteur effectue un dépôt distinct et constant $Q$ à la fin de chaque période pour accumuler le capital dû. Soit $j\geq0$ le taux effectif gagné par le fonds. Écrire $s_{\overline n|j}$ pour la valeur acquise des dépôts unitaires de $n$ faits en arrérages, le montant du dépôt est

$$
Q=\frac{D_0}{s_{\overline n|j}},\qquad
s_{\overline n|j}=\sum_{k=1}^n(1+j)^{n-k}.
$$

Le paiement au prêteur et le dépôt dans le fonds découlent de dispositions distinctes. Si les dépôts sont effectués comme prévu, le fonds fournit le remboursement intégral du capital au prêteur à l’échéance. Les dépenses périodiques de l’emprunteur sont alors de $iD_0+Q$, en comptant le capital transféré du fonds une seule fois.
:::

:::esempio{titolo="Intérêts de l’emprunt et rendement du fonds"}
Un capital de $2100\,\mathrm{EUR}$ doit être remboursé en deux ans. Le prêt coûte $5\%$ par année, de sorte que le prêteur reçoit $105\,\mathrm{EUR}$ en intérêts à chaque fin d’année. Le fonds gagne $10\%$ par année. Le premier dépôt rapporte des intérêts pendant un an, et le second entre dans le fonds à la date à laquelle le capital est nécessaire. Par conséquent, $Q(1.1+1)=2100\,\mathrm{EUR}$ et chaque dépôt est $1000\,\mathrm{EUR}$. Les dépenses de l’emprunteur sont de $1105\,\mathrm{EUR}$ par an. Après le premier paiement, le fonds détient $1000\,\mathrm{EUR}$, alors que le capital encore dû au prêteur est $2100\,\mathrm{EUR}$.

::grafico{curve="t,2100+0*t,0,2;t,1000*1.1^(t-1),1,2" segmenti="1,0,1,1000;2,1100,2,2100" punti="0,0;1,1000;2,2100;2,1100,vuoto" xmin=-0.2 xmax=2.5 ymin=0 ymax=2500 nomi="t,euro" legenda="\text{Le capital dû au prêteur};\text{Solde des fonds}" titolo="Le capital est dû au prêteur et le solde du fonds gagne $10\%$, en euros. Le fonds reçoit $1000$ euros par fois $1$ et $2$. Le cercle ouvert montre son solde de $1100$ euros immédiatement avant le deuxième dépôt."}
:::

:::osservazione
Si le fonds ne rapporte aucun intérêt, les dépôts s’additionnent simplement, donnant $Q=\dfrac{D_0}{n}$. Si le fonds et le prêt ont le même taux effectif positif $i$, le montant de la dépense périodique $iD_0+Q$ correspond au montant versé sur un prêt à la même échéance. En effet, $s_{\overline n|i}=q^n a_{\overline n|i}$ et $i\,s_{\overline n|i}=q^n-1$, donc

$$
iD_0+\frac{D_0}{s_{\overline n|i}}
=\frac{D_0q^n}{s_{\overline n|i}}
=\frac{D_0}{a_{\overline n|i}}.
$$

L’égalité s’applique aux dépenses périodiques de l’emprunteur. Les soldes dus au prêteur suivent des calendriers différents.
:::

## Capital restant dû

::::teorema{#debito-residuo titolo="Méthodes prospective et rétrospective"}
Soit $D_0$ le capital initial, $R_h$ les versements réels aux moments $h=1,\ldots,n$, et $i$ le taux contractuel constant par période. Supposons que le prêt soit remboursé au moment $n$. Immédiatement après le versement $k$ le capital restant dû est

$$
\begin{aligned}
D_k &= \sum_{h=k+1}^n R_h q^{k-h} \\[6pt]
    &= D_0q^k-\sum_{h=1}^k R_h q^{k-h}.
\end{aligned}
$$

La **méthode prospective** actualise à la date $k$ les seuls versements futurs. La **méthode rétrospective** accumule le capital initial et les paiements déjà effectués à cette même date, puis soustrait les paiements accumulés du capital accumulé. La méthode prospective est pratique lorsque peu de paiements demeurent. La méthode rétrospective est pratique lorsque le capital initial et les paiements anticipés sont connus.

:::dimostrazione
À la date initiale, le capital est égal à la valeur actuelle de tous les versements, donc $D_0=\sum_{h=1}^n R_hq^{-h}$. Multiplier par $q^k$ et séparer les paiements déjà effectués du reste donne

$$
D_0q^k=\sum_{h=1}^k R_hq^{k-h}+\sum_{h=k+1}^n R_hq^{k-h}.
$$

La soustraction de la première somme donne la formule rétrospective. La somme restante ne contient que des versements futurs. Chaque exposant $k-h$ est négatif et escompte son paiement à ce jour $k$, donc cette somme donne également la formule prospective.
:::
::::

:::esempio{titolo="Deux calculs à une même date"}
Pour un prêt de $2100\,\mathrm{EUR}$ à $10\%$ remboursé en deux tranches de $1210\,\mathrm{EUR}$, il ne reste qu’un seul paiement futur à escompter immédiatement après le premier versement. La méthode prospective donne $\dfrac{1210}{1.1}=1100\,\mathrm{EUR}$. La méthode rétrospective donne $2100\cdot1.1-1210=1100\,\mathrm{EUR}$. Le premier versement est soustrait dans le calcul rétrospectif parce qu’il vient d’être versé à la date d’évaluation. Pour un prêt de niveau avec $n-k$ paiements égaux restant, nous pouvons écrire $D_k=R a_{\overline{n-k}|i}$, où $a_{\overline 0|i}=0$.

::grafico{curve="t,t<1.002?2100*1.1^t:(t<1.004?0/0:1100*1.1^(t-1)),0,2" segmenti="1,2310,1,1100;2,1210,2,0" punti="0,2100;1,2310,vuoto;1,1100;2,1210,vuoto;2,0" etichette="1.06,2380,2310;1.06,1000,1100;2.06,1280,1210" xmin=-0.2 xmax=2.5 ymin=0 ymax=2500 nomi="t,euro" legenda=0 titolo="Solde d’un prêt de $2100$ euros à $10\%$ remboursé en deux versements de $1210$ euros. Entre les dates de paiement, le solde s’accumule des intérêts à $10\%$ par an. Les cercles ouverts montrent les soldes avant paiement, $2310$ et $1210$ euros, et les cercles remplis les soldes après paiement, $1100$ et $0$ euros."}
:::

## Remboursement anticipé

:::definizione{#estinzione-anticipata titolo="Montant du remboursement contractuel et valeur de marché"}
Dans le modèle sans frais supplémentaires, le remboursement du prêt immédiatement après le versement $k$ nécessite un paiement de $D_k$. Si le paiement se produit une fraction $\theta$ d’une période plus tard, avec $0<\theta<1$, et que le contrat utilise une interpolation exponentielle, le montant augmente à $D_kq^\theta$. Les frais supplémentaires indiqués dans le problème sont indiqués aux dates auxquelles ils sont exigibles.

La **valeur de marché de l’emprunt** est la valeur des autres versements actualisés au taux d’évaluation $j$. À la même date $k$ il est

$$
V_k(j)=\sum_{h=k+1}^n R_h(1+j)^{k-h},\qquad j>-1.
$$

Si $j=i$, cette valeur est égale à $D_k$. Si tous les autres versements sont positifs et qu’au moins un reste, la valeur tombe à mesure que $j$ augmente parce que chaque exposant $k-h$ est négatif. Les versements convenus sont les flux de trésorerie utilisés dans l’évaluation.
:::

:::esempio{titolo="Montant du solde à rembourser et prix de marché de l’emprunt"}
Immédiatement après un versement, le seul paiement restant est $1210\,\mathrm{EUR}$ dû en un an. Le taux contractuel est de $10\%$, donc le montant de la compensation à cette date est de $1100\,\mathrm{EUR}$ en l’absence de frais. Si le taux d’évaluation est $21\%$, la valeur marchande est $\dfrac{1210}{1.21}=1000\,\mathrm{EUR}$. Les deux calculs utilisent le même paiement et le même facteur d’actualisation pour chaque évaluation. Si le versement se fait immédiatement *avant* le versement courant, le paiement dû à cette date doit également être inclus.

::grafico{f="1210/(1+x/100)" xmin=0 xmax=32 ymin=0 ymax=1400 nomi="j,euro" punti="10,1100;21,1000" segmenti="10,0,10,1100;21,0,21,1000" etichette="11,1180,1100;22,1080,1000" legenda="V_k(j)" titolo="Valeur à la date $k$ du paiement unique restant de $1210$ euros, donnée par $V_k(j)=\dfrac{1210}{1+j}$. L’axe horizontal indique le taux $j$ en pourcentage. Au taux contractuel de $10\%$ la valeur est égale au capital restant dû de $1100$ euros. A $21\%$, il tombe à $1000$ euros."}
:::

## Flux de capital et flux d’intérêts

:::definizione{#usufrutto-nuda-proprieta titolo="Évaluation séparée des deux composantes"}
Pour un calendrier de remboursement donné, la **valeur des intérêts seuls (usufruit)** $U(j)$ est la valeur initiale des parties d’intérêt au taux d’évaluation effectif $j>-1$. La **valeur du capital seul (nue-propriété)** $N(j)$ est la valeur initiale des parties principales au même taux. Les deux composantes sont données par

$$
\begin{aligned}
U(j) &= \sum_{k=1}^n I_k(1+j)^{-k},\\[6pt]
N(j) &= \sum_{k=1}^n C_k(1+j)^{-k}.
\end{aligned}
$$

Utiliser le taux contractuel $i$ pour déterminer les composantes du calendrier d’amortissement et le taux d’évaluation $j$ pour les évaluer. Depuis $I_k+C_k=R_k$ dans chaque période, la valeur totale des versements est $U(j)+N(j)$. Pour $j=i$, cette somme est égale à $D_0$ par équivalence financière à la date initiale.
:::

:::esempio{titolo="Valeur des remboursements de capital d’un emprunt à amortissement constant"}
Pour un capital de $2000\,\mathrm{EUR}$ remboursé en deux parties égales, chaque partie est de $1000\,\mathrm{EUR}$. Si $j=10\%$, la valeur du capital est

$$
N(j)=\frac{1000}{1.1}+\frac{1000}{1.1^2}
=\frac{210000}{121}\,\mathrm{EUR}\approx1735.54\,\mathrm{EUR}.
$$

Si le taux contractuel est $5\%$, les parties d’intérêt aux mêmes dates sont $100$ et $50\,\mathrm{EUR}$. Leur valeur initiale à $10\%$ est d’environ $132.23\,\mathrm{EUR}$. Pour évaluer un échéancier à amortissement constant de $n$ versements, il suffit donc d’utiliser $N(j)=\dfrac{D_0}{n}a_{\overline n|j}$ pour la part de capital et d’actualiser la suite décroissante des paiements d’intérêts pour la part d’intérêts.
:::

## Modification du taux d’intérêt

:::definizione{#tasso-variabile titolo="Nouveau calcul de l’échéance à partir du capital restant dû"}
Supposons que immédiatement après le versement $k$, le taux passe de $i$ à $j\geq0$ et que l’échéance finale reste la même. Si tous les versements restants de $m=n-k$ doivent être égaux, utilisez $D_k$ comme capital d’un nouveau calendrier de paiement de niveau à la date $k$. Le nouveau versement et la première partie d’intérêt après le changement sont

$$
R_{\mathrm{nouveau}}=\frac{D_k}{a_{\overline m|j}},
\qquad I_{k+1}=jD_k.
$$

Les taux déjà appliqués restent en vigueur par l’intermédiaire de le versement $k$. Le nouveau taux s’applique aux périodes suivant le changement. Si le contrat prévoit une nouvelle remise à zéro, le solde restant à payer à chaque date de remise à zéro est le point de départ du prochain calcul.
:::

:::esempio{titolo="Changement de taux après un versement"}
Un emprunteur vient de régler l’échéance en cours et doit encore $1100\,\mathrm{EUR}$. Un paiement annuel reste à effectuer et le taux passe de $10\%$ à $5\%$. L’intérêt pour la dernière année est de $55\,\mathrm{EUR}$, donc le paiement restant unique est de $1155\,\mathrm{EUR}$. Comme la variation se produit après le versement actuel, ce versement a déjà été pris en compte dans le calcul du solde de $1100\,\mathrm{EUR}$.
:::

:::osservazione
La renégociation peut comprendre un paiement supplémentaire immédiat $X$ et une nouvelle période de $m$. Si $0\leq X<D_k$, le capital à refinancer est $D_k-X$. Le nouveau paiement en arrérages est $\dfrac{D_k-X}{a_{\overline m|j}}$. Si le versement est fixé à la place et que le nouveau terme est recherché, alors pour $j>0$ un terme fini n’est possible que si le paiement dépasse $j(D_k-X)$. Ce produit est l’intérêt de la première période. Lorsque le paiement est égal à ce montant, le solde reste constant. Lorsqu’il est plus petit, le solde augmente si les intérêts impayés sont capitalisés.
:::

:::esempio{titolo="Échéance inchangée et dernier versement réduit"}
Après un remboursement anticipé, le capital restant dû est de $1000\,\mathrm{EUR}$. Le taux pour les périodes restantes est $10\%$. Si l’emprunteur conserve le versement à $600\,\mathrm{EUR}$, le solde après la première période est $1000\cdot1.1-600=500\,\mathrm{EUR}$. Immédiatement avant le deuxième versement, le solde accumulé est de $550\,\mathrm{EUR}$, de sorte qu’un paiement plus petit à cette date rembourse le prêt. Si le solde accumulé dépassait encore le montant versé au titre des versements ordinaires, le calendrier serait maintenu pour une autre période. Les soldes successifs déterminent donc le nombre de versements complets et le montant de tout paiement final plus petit. Le calcul commence par le solde après ce versement supplémentaire car le capital remboursé à cette date ne produit plus d’intérêts.
:::
