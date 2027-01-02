---
titolo: "Valeur actuelle nette, taux de rentabilité interne et comparaison des investissements"
sommario: "Calculer la valeur actuelle nette et le taux de rentabilité interne pour comparer plusieurs projets. Déterminer le coût effectif d’un emprunt et le délai de récupération du capital investi."
---

## Valeur actuelle nette

:::definizione{#van titolo="Valeur actuelle nette"}
Un projet entraîne des décaissements et génère des encaissements à des dates différentes. Pour exprimer le solde en euros à la date initiale, actualiser chaque flux à la date $0$ au même taux d’évaluation.

Soit $C_0>0$ la dépense initiale à la date $0$. Noter le flux de trésorerie au moment $t_k>0$ par $F_k$, positif pour un reçu et négatif pour un paiement. Si $i>-1$ est le taux effectif pour l’unité de temps utilisée pour mesurer les $t_k$, définissez $q=1+i$ et $v=q^{-1}$. La **valeur actuelle nette** est
$$
\operatorname{VAN}(i)=-C_0+\sum_{k=1}^n F_kv^{t_k}.
$$
Le terme $-C_0$ est déjà en temps-$0$ euros. Le facteur $v^{t_k}$ exprime également le flux de trésorerie dû à $t_k$ en temps-$0$ euros, de sorte que la somme mesure l’excédent de la valeur actuelle des recettes sur celle des paiements.
:::

:::esempio{titolo="Deux encaissements après une dépense initiale"}
Un investissement coûte $100\,\mathrm{EUR}$ aujourd’hui et paie $60\,\mathrm{EUR}$ à la fin de chacune des deux prochaines années. À un taux annuel effectif de $10\%$, le premier reçu vaut $\dfrac{60}{1.1}\,\mathrm{EUR}$ aujourd’hui et le second vaut $\dfrac{60}{1.1^2}\,\mathrm{EUR}$. La dépense initiale entre à son montant total, donc
$$
\begin{aligned}
\operatorname{VAN}(0.10)
&=-100+\frac{60}{1.1}+\frac{60}{1.1^2}\\[6pt]
&\approx 4.13\,\mathrm{EUR}.
\end{aligned}
$$
Les deux recettes ont le même montant nominal. La seconde arrive un an plus tard, donc sa valeur actuelle est plus faible. La somme des recettes actualisées dépasse les dépenses d’environ $4.13\,\mathrm{EUR}$.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=3 ymin=-1.3 ymax=0.95 linee="-0.3,0 2.55,0;2.43,0.06 2.55,0 2.43,-0.06;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04" vettori="0,0,0,-1;1,0,1,0.6;2,0,2,0.6" etichette="-0.22,-1.12,100;0.88,0.72,60;1.88,0.72,60;0.1,0.12,0;1.1,-0.15,1;2.1,-0.15,2;2.75,-0.03,t" titolo="Flux de trésorerie des investissements en euros, avec $t$ en années. La flèche vers le bas est la dépense de $100$ au temps $0$. Les flèches vers le haut sont des reçus de $60$ aux fois $1$ et $2$."}
:::

:::osservazione
Si l’alternative consiste à renoncer au projet et que le taux $i$ mesure le coût d’opportunité des fonds dans le modèle, le **Règla VAN** donne trois résultats possibles.

- Si $\operatorname{VAN}(i)>0$, le projet crée une valeur supplémentaire par rapport à l’alternative.
- Si $\operatorname{VAN}(i)=0$, la valeur des recettes compense exactement la valeur des paiements au taux donné.
- Si $\operatorname{VAN}(i)<0$, les reçus sont inférieurs aux paiements.

Si les reçus valent $1000\,\mathrm{EUR}$ aujourd’hui au taux donné et que le prix d’achat est le seul coût, $1000\,\mathrm{EUR}$ est le prix à l’équilibre. La réduction du prix par $40\,\mathrm{EUR}$ augmente la valeur de la VAN par $40\,\mathrm{EUR}$ car le prix est un flux de trésorerie time-$0$.
:::

:::esempio{titolo="Recette et coût à la même date"}
Une machine coûte $600\,\mathrm{EUR}$ aujourd’hui. Après un an, il génère des revenus de $500\,\mathrm{EUR}$ et nécessite un entretien coûtant $60\,\mathrm{EUR}$. A la fin de la deuxième année, il est vendu pour $242\,\mathrm{EUR}$. Les deux premiers montants futurs tombent à la même date, de sorte que le flux de trésorerie net de la première année est de $500-60=440\,\mathrm{EUR}$. Au taux annuel de $10\%$,
$$
\operatorname{VAN}(0.10)
=-600+\frac{440}{1.1}+\frac{242}{1.1^2}
=-600+400+200=0.
$$
Le produit de la vente contribue à la valeur du projet parce qu’il s’agit d’un reçu en espèces futur. Si elles étaient reçues un an plus tôt, leur taux d’actualisation serait différent du taux de deuxième année.
:::

## Taux de rentabilité interne

:::definizione{#tir titolo="Taux de rentabilité interne"}
Dans un calcul de la VAN, le taux est indiqué. La valeur de la VAN égale à zéro détermine également le taux auquel les flux de trésorerie futurs sont équivalents aux dépenses initiales.

Un taux $i^*>-1$ est un **taux de rentabilité interne**, ou TRI, si $\operatorname{VAN}(i^*)=0$. Le taux est exprimé par unité de temps dans laquelle les dates sont mesurées. Pour une dépense initiale $C_0>0$ et un seul reçu $M>0$ après les périodes $T>0$, l’équation du seuil de rentabilité donne
$$
\begin{aligned}
C_0&=M(1+i^*)^{-T},\\[6pt]
(1+i^*)^T&=\frac{M}{C_0},\\[6pt]
i^*&=\left(\frac{M}{C_0}\right)^{\frac{1}{T}}-1.
\end{aligned}
$$
Le rapport $\dfrac{M}{C_0}$ est le facteur de croissance pour l’intervalle complet. L’augmentation de ce facteur à la puissance $\dfrac{1}{T}$ donne le facteur de croissance correspondant pour une unité de temps.
:::

:::esempio{titolo="D’un rendement sur deux ans à un taux annuel"}
Une dépense de $1000\,\mathrm{EUR}$ est suivie d’un reçu unique de $1210\,\mathrm{EUR}$ au moment $2$, mesuré en années. Le facteur de deux ans est $1.21$. Depuis $1.1^2=1.21$, le taux annuel est $10\%$. Le remplacer par l’équation du seuil de rentabilité donne $\dfrac{1210}{1.1^2}=1000$.

Le gain total est de $21\%$ de la dépense. Un investissement hypothétique en croissance au taux composé équivalent rapporte $100\,\mathrm{EUR}$ la première année et $110\,\mathrm{EUR}$ la seconde parce que l’intérêt de la deuxième année est calculé sur $1100\,\mathrm{EUR}$. L’investissement réel fait un seul paiement à la fin de la deuxième année.
:::

:::osservazione
Pour les dates de paiement entier, la substitution $v=(1+i)^{-1}$ transforme l’équation TRI en polynôme dans $v$. Les racines pertinentes sont les valeurs réelles $v>0$ parce que $1+i>0$. Chacun donne un taux $i=v^{-1}-1$.

Pour les flux de trésorerie $(-300,165,181.5)$ aux dates $0,1,2$, l’équation est $-300+165v+181.5v^2=0$. Avec $v=\dfrac{10}{11}$, le premier mandat est $150$ et le second mandat est également $150$, donnant $i^*=10\%$. En plus de vérifier l’algèbre, la substitution vérifie l’équivalence en termes de trésorerie.
:::

## Unicité pour les investissements conventionnels

::::teorema{#unicita-tir titolo="Existence et unicité du TRI d’un investissement conventionnel"}
Soit $C_0>0$ et supposez $F_k\geq 0$ pour chaque $k$, avec au moins un $F_k>0$. Supposons que toutes les fois $t_k$ sont positives. La VAN est continu et diminue strictement sur $(-1,+\infty)$ et possède exactement un TRI $i^*$.

- Si $\sum_k F_k>C_0$, alors $i^*>0$.
- Si $\sum_k F_k=C_0$, alors $i^*=0$.
- Si $\sum_k F_k<C_0$, alors $-1<i^*<0$.

De plus, à un taux donné $i>-1$, La VAN est positive précisément lorsque $i<i^*$. Dans ce cas, la comparaison du TRI avec le taux d’évaluation détermine le signe de la VAN.

::grafico{f="-300+165/(1+x/100)+181.5/(1+x/100)^2" xmin=-40 xmax=160 ymin=-400 ymax=600 asintoti="y=-300" punti="0,46.5,pieno;10,0,pieno" etichette="17,70,i* = 10%" nomi="i,VAN" legenda="\operatorname{VAN}(i)" titolo="VAN en euros pour une dépense de $300$ euros et des recettes de $165$ et $181.5$ euros aux dates $1$ et $2$, avec $i$ en points de pourcentage. La fonction diminue, égale $46.5$ euros à $i=0$, s’annule à l’TRI unique $i^*=10\%$, et s’approche de $-300$ euros comme $i\to+\infty$."}

:::dimostrazione
Chaque reçu positif perd sa valeur actuelle à mesure que le taux augmente. En ce qui concerne $i$, la dérivée est formellement :
$$
\operatorname{VAN}'(i)
=-\sum_{k=1}^n t_kF_k(1+i)^{-t_k-1}<0.
$$
Au moins un terme de la somme est strictement négatif, et les autres sont non positifs, donc la dérivée est négative dans tout le domaine. Comme $i\to-1^+$, le facteur d’actualisation pour tout reçu positif approche $+\infty$, et donc la VAN approche également $+\infty$. Comme $i\to+\infty$, les valeurs actuelles des recettes ont tendance à zéro, de sorte que la VAN a tendance à $-C_0$. Le théorème de valeur intermédiaire donne une racine, et la monotonicité stricte le rend unique. La comparaison avec $\operatorname{VAN}(0)=\sum_kF_k-C_0$ détermine le signe de la racine.
:::
::::

:::esempio{titolo="Recherche d’une racine par dichotomie"}
Un investissement coûte $260\,\mathrm{EUR}$ et paie $150\,\mathrm{EUR}$ à la fin de chacune des deux prochaines années. À zéro, son VAN est $40\,\mathrm{EUR}$. En $20\%$, c’est $-260+125+\dfrac{625}{6}<0$, donc l’TRI unique se situe entre $0\%$ et $20\%$.

Le point médian est $10\%$. À ce taux, la VAN est $-260+\dfrac{150}{1.1}+\dfrac{150}{1.1^2}\approx0.33\,\mathrm{EUR}$. Comme elle est positive et que la VAN diminue, conservez l’intervalle de $10\%$ à $20\%$. Chaque itération réduit de moitié la largeur de l’intervalle. La recherche se termine lorsque les deux critères conviennent de la précision requise.

::grafico{f="-260+150/(1+x/100)+150/(1+x/100)^2" xmin=0 xmax=20 ymin=-40 ymax=60 punti="0,40,pieno;10,0.33,pieno;20,-30.83,pieno" segmenti="10,-40,10,60;20,-40,20,60" nomi="i,VAN" legenda="\operatorname{VAN}(i)" titolo="VAN en euros pour le projet $260$-euro avec deux recettes de $150$ euros, avec $i$ en points de pourcentage. VAN est de $40$ euros à $i=0$, environ $0.33$ euros à $i=10\%$, et environ $-30.83$ euros à $i=20\%$. Les droites en tirets marquent l’intervalle retenu après la première étape."}
:::

## Flux de trésorerie à plusieurs changements de signe

:::attenzione{#tir-multipli titolo="Cas de TRI multiples ou d’absence de TRI"}
Un gros entretien ou un coût d’arrêt peut suivre un reçu. Dans ce cas, l’actualisation d’une sortie future donne un terme qui augmente à mesure que le taux augmente. Il faut donc vérifier la monotonicité du flux de trésorerie particulier.

Pour les flux de trésorerie $-100$, $230$ et $-132$ aux moments $0$, $1$ et $2$, l’équation est
$$
-100+230v-132v^2=-(11v-10)(12v-10)=0.
$$
Les deux racines sont $v=\dfrac{10}{11}$ et $v=\dfrac{5}{6}$, toutes deux positives. Les taux correspondants sont donc $10\%$ et $20\%$. À un taux zéro, la VAN est $-2\,\mathrm{EUR}$ malgré les deux TRI positifs.

Pour les flux de trésorerie $(-100,180,-100)$, l’équation donne
$$
-100+180v-100v^2=-100(v-0.9)^2-19<0.
$$
La VAN est toujours négative et il n’existe aucun TRI. Les deux exemples ont deux changements de signe, de sorte que le nombre de changements de signe ne détermine pas à lui seul le nombre de racines admissibles.
:::

::grafico{f="-100+230/(1+x)-132/(1+x)^2" xmin=0 xmax=0.31 ymin=-2.2 ymax=0.45 punti="0.1,0;0.2,0" etichette="0.105,-0.5,10%;0.205,-0.5,20%" nomi="i,VAN" legenda="\operatorname{VAN}(i)" titolo="VAN d’une suite de flux admettant deux TRI"}

:::osservazione
Pour le flux de trésorerie $(-100,230,-132)$, le produit $-(11v-10)(12v-10)$ est positif lorsque $v$ se situe entre $\dfrac{5}{6}$ et $\dfrac{10}{11}$. Puisque $i=v^{-1}-1$ diminue à mesure que $v>0$ augmente, La VAN est positive précisément pour $10\%<i<20\%$.

Une double racine donne un autre résultat possible. Pour $(-100,220,-121)$, nous avons $\operatorname{VAN}(i)=-(11v-10)^2$. Il n’y a qu’un seul TRI, $10\%$, mais La VAN est négative des deux côtés. Un taux qui fait VAN zéro est un taux de rentabilité. Un changement de signe est une propriété distincte, déterminée en examinant la fonction de chaque côté.
:::

## Comparaison de projets mutuellement exclusifs

:::definizione{#confronto-progetti titolo="VAN différentielle"}
Deux projets sont mutuellement exclusifs si au plus un peut être entrepris. Une comparaison nécessite un taux d’évaluation commun, une date de référence commune et des hypothèses cohérentes concernant les flux de trésorerie futurs. Si l’un ou l’autre projet est réalisable avec les ressources disponibles, celui qui a la VAN la plus élevée est préféré, en tenant compte de la possibilité d’entreprendre ni l’un ni l’autre.

Noter les projets par $A$ et $B$. Pour construire les flux de trésorerie différentiels $B-A$, soustrayez le flux de trésorerie de $A$ de celui de $B$ à chaque date. Par linéarité de l’actualisation,
$$
\operatorname{VAN}_{B-A}(i)
=\operatorname{VAN}_B(i)-\operatorname{VAN}_A(i).
$$
Le résultat mesure la valeur supplémentaire des offres $B$ sur $A$. Si $B$ nécessite l’augmentation des dépenses initiales, le flux de trésorerie temps-$0$ de $B-A$ est négatif et représente le capital supplémentaire requis.
:::

:::esempio{titolo="Rendement en pourcentage et valeur en euros"}
Le projet $A$ coûte $100\,\mathrm{EUR}$ aujourd’hui et paie $130\,\mathrm{EUR}$ en un an. Le projet $B$ coûte $500\,\mathrm{EUR}$ et paie $600\,\mathrm{EUR}$ à la même date. Leurs TRI sont respectivement $30\%$ et $20\%$. Au taux d’évaluation de $10\%$, leurs valeurs actuelles nettes sont
$$
\begin{aligned}
\operatorname{VAN}_A&=-100+\frac{130}{1.1}=\frac{200}{11},\\[6pt]
\operatorname{VAN}_B&=-500+\frac{600}{1.1}=\frac{500}{11}.
\end{aligned}
$$
La VAN de $B$ est plus élevé que $\dfrac{300}{11}\,\mathrm{EUR}$. Passer de $A$ à $B$ coûte $400\,\mathrm{EUR}$ aujourd’hui et génère un $470\,\mathrm{EUR}$ supplémentaire en un an. Le rendement de l’investissement supplémentaire est de $17.5\%$, au-dessus du taux d’évaluation. La comparaison progressive explique pourquoi $B$ est préféré à $10\%$.

::grafico{f="-100+130/(1+x/100);-500+600/(1+x/100)" xmin=0 xmax=45 ymin=-100 ymax=100 punti="10,18.18,pieno;10,45.45,pieno;17.5,10.64,vuoto;20,0,pieno;30,0,pieno" segmenti="10,0,10,45.45" nomi="i,VAN" legenda="\operatorname{VAN}_A(i);\operatorname{VAN}_B(i)" titolo="VAN en euros des projets $A$ et $B$ en fonction de $i$, en points de pourcentage. Les zéros sont les TRI, $30\%$ pour $A$ et $20\%$ pour $B$. Les courbes se croisent à $i=17.5\%$ (cercle ouvert). Au $10\%$, le projet $B$ a la valeur VAN la plus élevée."}
:::

:::osservazione
Un projet plus court peut permettre le remplacement, un investissement différent ou une période sans autres flux de trésorerie. Si une machine dure deux ans mais que le service est nécessaire pour quatre, une comparaison avec une machine de quatre ans doit expliquer ce qui se passe à partir de l’année trois. Si le remplacement a lieu dans les mêmes conditions, la VAN du deuxième cycle est actualisée de la date de remplacement à l’heure $0$. Pour les projets disponibles une seule fois, ne comprend que les flux de trésorerie effectivement attendus à la fin de chaque projet ou après, comme le produit de la vente finale. Le choix de l’horizon dépend du problème économique.

Par exemple, une machine de deux ans a une VAN de $110\,\mathrm{EUR}$ par cycle, mesuré à la date d’achat pour ce cycle. Une machine de quatre ans a une VAN de $205\,\mathrm{EUR}$. Si le taux annuel est de $10\%$ et que la machine de deux ans est remplacée dans les mêmes conditions après deux ans, la valeur actualisée nette des deux cycles est de
$$
110+\frac{110}{1.1^2}\approx200.91\,\mathrm{EUR}.
$$
Le $110\,\mathrm{EUR}$ du deuxième cycle exprime ses flux de trésorerie nets en euros-$2$. La division par $1.1^2$ exprime ce solde en euros de la date initiale, de sorte qu’il peut être ajouté au VAN du premier cycle. Ensemble, les deux cycles ont une VAN inférieur à celui de la machine de quatre ans, même si les valeurs calculées séparément au début de leurs cycles respectifs sont de $220\,\mathrm{EUR}$.
:::

## Taux d’indifférence

:::definizione{#tasso-soglia titolo="Taux d’indifférence entre deux projets"}
Un **taux d’indifférence** est une valeur $i>-1$ telle que $\operatorname{VAN}_B(i)=\operatorname{VAN}_A(i)$. Il est trouvé en réglant $\operatorname{VAN}_{B-A}(i)$ égal à zéro. Si les flux de trésorerie supplémentaires comprennent une dépense initiale et des recettes futures non négatives, au moins une d’entre elles est positive, le théorème unique s’applique à $B-A$. Dans ce cas, le taux de conversion $B$ est inférieur à la valeur VAN plus élevée et, au-dessus, le taux de conversion est inférieur à la valeur VAN.

Ce résultat classe les deux projets. Pour décider si le projet préféré crée de la valeur, sa VAN doit également être comparée à la VAN de l’option d’entreprendre non plus.
:::

:::esempio{titolo="Coûts identiques et encaissements à des dates différentes"}
Deux projets ont le même coût initial. Le projet $A$ paie $110\,\mathrm{EUR}$ en un an et le projet $B$ paie $121$ en deux ans. Au taux de croisement,
$$
\begin{aligned}
\frac{110}{q}&=\frac{121}{q^2},\\[6pt]
q&=\frac{121}{110}=1.1.
\end{aligned}
$$
Depuis $q>0$, la différence $\dfrac{121-110q}{q^2}$ a le même signe que $121-110q$. $B$ a donc la valeur VAN supérieure pour $i<10\%$, tandis que $A$ a la valeur VAN supérieure pour $i>10\%$. La dépense initiale n’annule que parce que c’est la même chose pour les deux projets.

::grafico{f="110/(1+x/100);121/(1+x/100)^2" xmin=0 xmax=20 ymin=80 ymax=125 punti="10,100,pieno" segmenti="10,80,10,100" nomi="i,euro" legenda="\dfrac{110}{1+i};\dfrac{121}{(1+i)^2}" titolo="Présenter les valeurs en euros des recettes des $A$ et $B$, avec $i$ en points de pourcentage. Les courbes se croisent à $i=10\%$, où les deux recettes valent $100$ euros. La courbe pour $B$ est plus élevée à gauche et plus basse à droite."}
:::

:::osservazione
Même si $A$ et $B$ sont des placements conventionnels, la soustraction de leurs flux de trésorerie peut produire des recettes et des sorties à plusieurs dates. Les flux de trésorerie différentiels peuvent donc avoir plusieurs taux de crossover. Pour classer les projets dans ce cas, examiner le signe de la différence de VAN dans l’intervalle contenant le taux donné. Si les flux de trésorerie coïncident à chaque date, la différence en VAN est identiquement nulle et chaque taux admissible donne la même valeur.
:::

## Coût effectif d’un emprunt

:::definizione{#taeg titolo="Taux effectif des flux de l’emprunteur"}
Un emprunteur reçoit le capital $C$ et paie immédiatement les frais $S$, avec $C-S>0$. Aux dates $t_k>0$ l’emprunteur paie des montants $R_k\geq 0$, au moins un d’entre eux positif. Du point de vue de l’emprunteur, le premier flux de trésorerie est positif et les paiements subséquents sont négatifs. Le **taux effectif des flux de trésorerie** est le taux auquel la VAN est zéro, il satisfait donc
$$
C-S=\sum_{k=1}^n R_k(1+i)^{-t_k}.
$$
Multiplier tous les flux de trésorerie par $-1$ laisse les zéros de la VAN inchangés. Le flux résultant a une dépense initiale suivie de reçus, de sorte que le théorème unique garantit exactement un taux dans le domaine $i>-1$.
:::

:::esempio{titolo="Frais payés à la date de mise à disposition des fonds"}
Le contrat précise un montant capital de $1050\,\mathrm{EUR}$, des frais initiaux de $50\,\mathrm{EUR}$, et un remboursement de $1100\,\mathrm{EUR}$ en un an. L’emprunteur a $1000\,\mathrm{EUR}$ disponible initialement, donc $1000=\dfrac{1100}{1+i}$ et $i=10\%$. Si l’on considère la totalité du capital nominal $1050\,\mathrm{EUR}$ comme le montant disponible, on obtient un taux inférieur, car le remboursement serait comparé à un montant initial plus élevé.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.7 xmax=2.1 ymin=-1.4 ymax=1.25 linee="-0.3,0 1.65,0;1.53,0.06 1.65,0 1.53,-0.06;0,-0.04 0,0.04;1,-0.04 1,0.04" vettori="0,0,0,1;1,0,1,-1.1" etichette="-0.3,1.08,1000;0.7,-1.25,1100;0.1,-0.15,0;1.1,0.12,1;1.85,-0.03,t" titolo="Les flux de trésorerie de l’emprunteur en euros, avec $t$ en années. La flèche vers le haut est la quantité disponible, $1000=1050-50$, au moment $0$. La flèche descendante est le remboursement de $1100$ au moment $1$."}
:::

:::osservazione
Si les dates sont mesurées en mois, la racine $i_m$ est un taux mensuel. Le taux annuel effectif équivalent est de $(1+i_m)^{12}-1$ car une année comprend douze applications du facteur mensuel. Les frais payés avec un versement sont ajoutés au paiement de cette date. Les frais initiaux sont déduits du capital reçu.

Ce calcul donne le coût des flux de trésorerie spécifiés dans le problème. La détermination du taux annuel de redevance en pourcentage (TAEG en Italie) pour un produit réel nécessite les composantes de coût et les conventions de calendrier applicables à ce produit.
:::

## Délai de récupération actualisé

:::definizione{#recupero-attualizzato titolo="Récupération du capital à des échéances discrètes après actualisation"}
Soit $C_0>0$ le coût initial et $F_k\geq0$ les reçus aux dates ordonnées $0<t_1<\cdots<t_n$. À un taux donné $i>-1$, que $S_m$ indique la valeur actuelle des premiers reçus $m$. Le **délai de récupération actualisé** se termine à la première date $t_m$ de telle sorte que
$$
S_m=\sum_{k=1}^m F_k(1+i)^{-t_k}\geq C_0.
$$
Les accroissements de $S_m$ étant positifs ou nuls, le cumul reste au moins égal au coût après la première date de récupération. Si $S_n<C_0$, il n’y a pas de récupération dans l’horizon du projet. L’égalité exacte à la date $t_m$ suffit pour que la mise soit récupérée.
:::

:::esempio{titolo="Délais de récupération simple et actualisé"}
Un projet coûte $105\,\mathrm{EUR}$ et paie $55\,\mathrm{EUR}$ à la fin de la première année, $55$ à la fin de la deuxième année et $44$ à la fin de la troisième année. La somme non actualisée des deux premiers encaissements vaut $110\,\mathrm{EUR}$, donc la récupération simple intervient au cours de la deuxième année.

Au taux de $10\%$ les deux premiers reçus valent $50+\dfrac{500}{11}\approx95.45\,\mathrm{EUR}$ en valeur actuelle. Le troisième vaut $\dfrac{44}{1.1^3}\approx33.06\,\mathrm{EUR}$. Le total cumulatif dépasse $105\,\mathrm{EUR}$ dans la troisième année, donc la récupération actualisée a lieu à cette date. Avant la troisième date de paiement, seuls les deux premiers reçus sont disponibles.

::grafico{f="105" xmin=0 xmax=3.5 ymin=0 ymax=200 punti="1,50,pieno;2,95.45,pieno;3,128.51,pieno;1,55,vuoto;2,110,vuoto;3,154,vuoto" nomi="t,euro" legenda="C_0=105" titolo="Recettes cumulées en euros aux dates $1$, $2$ et $3$. Les points ouverts indiquent les totaux nominaux $55$, $110$ et $154$. Les points remplis indiquent les totaux actualisés à $10\%$, environ $50$, $95.45$ et $128.51$. Les points ouverts se situent d’abord au-dessus de la droite de coût au moment $2$ et les points remplis au moment $3$."}
:::

:::attenzione
Deux projets peuvent rembourser à la même date et ont des VAN différents. Au taux annuel de $10\%$, deux projets qui coûtent $100\,\mathrm{EUR}$ chacun et paient $110\,\mathrm{EUR}$ après un an recouvrent tous les deux leur coût initial au cours de la première année. Si le deuxième projet paie également $121\,\mathrm{EUR}$ en deuxième année, sa VAN est $100\,\mathrm{EUR}$, alors que la VAN du premier projet est zéro.

Si les paiements sont dus après que les recettes cumulatives couvrent d’abord le coût, le montant net cumulatif peut retomber sous le coût initial. Il faut donc distinguer le premier passage de la reprise permanente. Lorsque les flux interviennent à des dates discrètes, situer la récupération de la mise entre deux dates nécessite aussi une hypothèse sur le calendrier des paiements pendant cet intervalle.
:::
