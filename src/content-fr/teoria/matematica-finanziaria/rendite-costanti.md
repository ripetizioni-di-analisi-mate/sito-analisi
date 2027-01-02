---
titolo: "Rentes à termes constants, rentes différées et rentes perpétuelles"
sommario: "Calculer la valeur actuelle et la valeur acquise d’une rente à terme à échoir ou à terme échu, avec ou sans différé. Déterminer le montant des versements, la durée de la rente ou le taux d’intérêt."
---

## Échéancier et rente à terme échu

:::definizione{titolo="Rente certaine à termes constants"}
Une **rente certaine à termes constants** est une suite de versements égaux effectués à des dates connues et régulièrement espacées. On note $R$ le montant de chaque versement et $n$ le nombre de versements si la suite est finie. L’intervalle entre deux versements consécutifs est la période de versement. Deux ans de dépôts trimestriels contiennent huit paiements lorsque le premier est effectué après trois mois et le dernier après vingt-quatre mois.

Soit $i>-1$ le taux d’intérêt composé effectif par période. Le **facteur de capitalisation** est $q=1+i$ et le **facteur d’actualisation** est $v=q^{-1}$. Si un paiement est dû au moment $t_k$ et évalué au moment $\tau$, les deux fois étant mesurés en périodes de paiement, sa contribution est $Rq^{\tau-t_k}$. Ainsi, la valeur de la rente totale à cette date est

$$
V(\tau)=\sum_{k=1}^n Rq^{\tau-t_k}.
$$

Si le paiement tombe après $\tau$, l’exposant est négatif et le paiement est actualisé. Si elle est déjà tombée due, l’exposant est positif et elle est accumulée. À la date de paiement elle-même, l’exposant est zéro, donc sa contribution est $R$. Cette somme correspond également à la date choisie pour deux paiements.
:::

:::esempio{titolo="Valeur de l’échéancier complet et valeur des paiements restants"}
Trois paiements annuels de $110$ euros sont dus à des moments $1,2,3$. À un taux de $10\%$, la valeur de l’horaire complet au moment $2$ est

$$
V(2)=110\cdot1.1+110+\frac{110}{1.1}=331\,\mathrm{EUR}.
$$

Au moment $2$, immédiatement après la réception du deuxième paiement, seul le paiement au moment $3$ reste à recevoir. Il vaut $100$ euros. La première somme correspond à la valeur de l’ensemble du contrat à la date choisie. La deuxième valeur ne couvre que les flux de trésorerie restant à recevoir. La même distinction se trouve dans le chapitre sur le solde des prêts en cours.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 linee="-0.35,0 3.7,0;3.57,0.08 3.7,0 3.57,-0.08;0,-0.05 0,0.05;1,-0.05 1,0.05;2,-0.05 2,0.05;3,-0.05 3,0.05" vettori="1,0,1,1;2,0,2,1;3,0,3,1" etichette="-0.039,-0.25,0;1.052,-0.25,1;2.052,-0.25,2;3.052,-0.25,3;3.76,-0.05,t;0.883,1.12,110;1.883,1.12,110;2.883,1.12,110" xmin=-0.6 xmax=4.25 ymin=-0.65 ymax=1.35 titolo="Paiements de $110$ euros aux moments $1$, $2$ et $3$, évalués au moment $\tau=2$. A $10\%$, le premier paiement vaut $121$ euros à cette époque, le deuxième $110$ euros et le troisième $100$ euros."}
:::

:::osservazione
Si le taux indiqué est un taux annuel effectif et que les paiements sont mensuels, la période de calcul est d’un mois. Inscrivez $i_a$ pour le taux annuel donné et déterminer le taux mensuel $i$ en exigeant $(1+i)^{12}=1+i_a$. Si au contraire un taux annuel nominal composé de $j^{(12)}$ mensuel est cité, le taux mensuel est $i=\dfrac{j^{(12)}}{12}$. Le chapitre sur les conventions d’intérêts explique les deux conversions. Une fois $i$ connu, la valeur de douze paiements mensuels peut être calculée à l’aide de $n=12$.
:::


::::teorema{#rendita-posticipata titolo="Valeur actuelle de versements constants à terme échu"}
Soit $n\geq1$ un entier et laissez $i>-1$. Une **rente à terme échu**, également appelée rente à terme échu, effectue son premier paiement une période après le temps zéro et son dernier au temps $n$. Sa valeur au temps zéro est

$$
V(0)=R a_{\overline n|i},\qquad
 a_{\overline n|i}=\sum_{k=1}^n v^k
=\frac{1-v^n}{i}\quad(i\neq0).
$$

Le facteur $a_{\overline n|i}$ est la valeur actuelle des paiements unitaires $n$. Pour $i=0$, chaque paiement unitaire vaut un, donc $a_{\overline n|0}=n$. Le facteur remplace la somme des valeurs individuelles actuelles par une seula multiplication.

:::dimostrazione
Soustraire de la somme la même séquence multipliée par $v$. Si $A=v+v^2+\cdots+v^n$, nous avons

$$
\begin{aligned}
A-vA &= (v+v^2+\cdots+v^n)-(v^2+v^3+\cdots+v^{n+1}) \\[6pt]
&=v-v^{n+1}.
\end{aligned}
$$

Pour $i\neq0$, nous avons $1-v=iv\neq0$. La division par $1-v$ donne $A=\dfrac{v(1-v^n)}{iv}=\dfrac{1-v^n}{i}$. Multiplier par $R$ récupère la valeur de l’agenda.
:::
::::

:::esempio{titolo="Valeur actuelle de deux paiements"}
Deux versements de $121$ euros sont dus en un an et deux ans, respectivement. Au taux annuel de $10\%$, la première contribue à $121\cdot\dfrac{10}{11}=110$ euros et la seconde $121\cdot\left(\dfrac{10}{11}\right)^2=100$ euros. La valeur actuelle est donc de $210$ euros. Le deuxième paiement a une valeur actuelle inférieure, car il est actualisé pour deux périodes. La comparaison des termes individuels permet de vérifier les exposants dans la formule.
:::

:::osservazione
Pour $R>0$ et $i>0$, chaque facteur $v^k$ est inférieur à un, donc $V(0)<nR$. Pour $-1<i<0$ nous avons $v>1$, donc $V(0)>nR$. Par exemple, à un taux périodique de $-20\%$ un paiement de $80$ euros dû en une période vaut aujourd’hui $100$ euros. La somme géométrique conserve son interprétation lorsque le taux est négatif. Dans ce cas, le numérateur et le dénominateur de $\dfrac{1-v^n}{i}$ sont à la fois négatifs, de sorte que le facteur est positif.
:::

## Rentes à terme à échoir

:::teorema{#rendita-anticipata titolo="Valeur actuelle après anticipation des versements d’une période"}
Soit $n\geq1$ un entier et laissez $i>-1$. Une **rente immédiate à terme à échoir** effectue des paiements par moments $0,1,\ldots,n-1$. Sa valeur actuelle est

$$
V(0)=R\ddot a_{\overline n|i},\qquad
\ddot a_{\overline n|i}=
\sum_{k=0}^{n-1}v^k=q a_{\overline n|i}.
$$

Chaque paiement est reçu une période plus tôt que le paiement correspondant en arrérages, de sorte que sa valeur actuelle est multipliée par $q$. Le premier paiement est déjà disponible au moment zéro et contribue $R$. Pour $i=0$, les deux facteurs sont égaux à $n$.
:::

:::esempio{titolo="Cas où le prix comprend le premier versement"}
Une rente due a trois versements de $288$ euros par fois $0,1,2$. Au taux de $20\%$, la valeur actuelle est de $288+240+200=728$ euros. Immédiatement après le paiement initial, les paiements aux moments $1$ et $2$ demeurent. Ensemble, ils valent $440$ euros. Si les trois paiements tombaient à des moments $1,2,3$, leur valeur serait de $\dfrac{728}{1.2}$ euros. Dans les deux comparaisons, nous commençons par les dates de paiement, de sorte que le paiement initial est compté exactement une fois.
:::

:::osservazione
Deux calendriers avec le même montant de paiement et la même durée contractuelle peuvent différer selon le moment d’une période. Trois paiements annuels effectués au début de chaque année sont dus aux dates $0,1,2$. Si elles sont faites à la fin de chaque année, elles sont dues aux dates $1,2,3$. À un taux positif, la première annexe a une valeur actuelle plus élevée parce que le rapport des deux valeurs est de $q>1$. Si le taux est négatif, le rapport est $q<1$ et la commande est inversée.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 linee="-0.35,2 3.7,2;3.57,2.08 3.7,2 3.57,1.92;0,1.95 0,2.05;1,1.95 1,2.05;2,1.95 2,2.05;3,1.95 3,2.05;-0.35,0 3.7,0;3.57,0.08 3.7,0 3.57,-0.08;0,-0.05 0,0.05;1,-0.05 1,0.05;2,-0.05 2,0.05;3,-0.05 3,0.05" vettori="0,2,0,3;1,2,1,3;2,2,2,3;1,0,1,1;2,0,2,1;3,0,3,1" etichette="0.06,1.75,0;1.06,1.75,1;2.06,1.75,2;2.955,1.75,3;3.76,1.95,t;-0.045,-0.25,0;1.06,-0.25,1;2.06,-0.25,2;3.06,-0.25,3;3.76,-0.05,t;-0.045,3.12,R;0.955,3.12,R;1.955,3.12,R;0.955,1.12,R;1.955,1.12,R;2.955,1.12,R;3.9,2.45,rente à terme à échoir;3.9,0.45,rente à terme échu" xmin=-0.6 xmax=5.0 ymin=-0.45 ymax=3.45 titolo="Trois versements égaux de $R$. En vertu de la rente payable, ils tombent aux moments $0$, $1$ et $2$, et en vertu de la rente à terme échu aux moments $1$, $2$ et $3$. Chaque paiement effectué au titre du premier calendrier est d’une période antérieure à celle de son contrepartie au titre du second, de sorte que le rapport de leurs valeurs actuelles est de $q$."}
:::

## Valeur acquise à l’échéance

::::teorema{#montante-rendita titolo="Valeur acquise de dépôts constants"}
Soit $n\geq1$ un entier et laissez $i>-1$. La **valeur acquise** au moment $n$, immédiatement après le paiement final d’une rente immédiate, est

$$
M=R s_{\overline n|i},\qquad
s_{\overline n|i}=\sum_{k=0}^{n-1}q^k
=\frac{q^n-1}{i}\quad(i\neq0).
$$

Pour $i=0$, nous avons $s_{\overline n|0}=n$. Le facteur $s_{\overline n|i}$ mesure le montant capitalisé par les paiements unitaires. Pour une rente due au même moment $n$, le facteur est $q s_{\overline n|i}$.

:::dimostrazione
Multiplier la valeur time-zero par $q^n$ pour la déplacer dans le temps $n$. Dans la somme, la contribution due au moment $k$ devient alors $Rq^{n-k}$. Comme $k$ fonctionne de $1$ à $n$, les exposants diminuent de $n-1$ à zéro. Donc

$$
s_{\overline n|i}=q^n a_{\overline n|i}=\frac{q^n-1}{i}\quad(i\neq0).
$$

Dans le cas d’une rente exigible, chaque dépôt demeure investi une période plus longue que le dépôt correspondant effectué en arrérages, de sorte que la valeur acquise est multipliée par un autre facteur de $q$.
:::
::::

:::esempio{titolo="Date du dernier dépôt et fin de la période de placement"}
Trois dépôts annuels de $100$ euros sont effectués à l’avance par moments $0,1,2$. À un taux annuel de $10\%$, la valeur acquise au moment $2$, immédiatement après le dernier dépôt, est de $121+110+100=331$ euros. Si les fonds restent investis jusqu’à $3$, la valeur acquise devient $331\cdot1.1=364.10$ euros. Ce dernier montant est égal à $100q s_{\overline 3|i}$. Les deux réponses diffèrent dans leurs dates d’évaluation, car la date du paiement final d’une rente est $n-1$.

::grafico{curve="t,t<1?100*1.1^t:(t<1.004?0/0:(t<2?210*1.1^(t-1):(t<2.004?0/0:331*1.1^(t-2)))),0,3" segmenti="1,110,1,210;2,231,2,331" punti="0,100;1,110,vuoto;1,210;2,231,vuoto;2,331;3,364.1" etichette="0.08,70,100;1.08,85,110;0.62,225,210;2.08,205,231;1.62,345,331;2.62,395,364.10" xmin=-0.2 xmax=3.5 ymin=0 ymax=400 nomi="t,euro" legenda=0 titolo="Solde comptable des dépôts de $100$ euros aux fois $0$, $1$ et $2$ à $10\%$ par an. Entre les dépôts, le solde augmente d’un facteur de $1.1$ par an. Les cercles ouverts montrent les soldes immédiatement avant les dépôts, et les cercles remplis immédiatement après. Au moment $2$ le solde est de $331$ euros, et au moment $3$ il est de $364.10$ euros."}
:::

## Différé

:::definizione{#rendita-differita titolo="Paiements différés et date de référence"}
Soit $m\geq0$ un entier. Une **rente à terme échu différée pour les périodes $m$** effectue des paiements par moments $m+1,\ldots,m+n$. Une période avant le premier paiement, c’est-à-dire au moment $m$, sa valeur est $R a_{\overline n|i}$. En actualisant ce montant sur $m$ périodes, on obtient la valeur actuelle, donc

$$
V(0)=v^m R a_{\overline n|i}.
$$

Une rente différée pour des périodes $m$ effectue plutôt des paiements aux moments $m,\ldots,m+n-1$ et a une valeur actuelle $v^m R\ddot a_{\overline n|i}$. Dans les deux cas, le facteur $v^m$ escompte la valeur de la rente mesurée au moment $m$ à zéro. La formule à utiliser dépend de la position du premier paiement par rapport à cette date de référence.

Si les dates de paiement restent les mêmes et que la date d’évaluation est $\tau$, multipliez la valeur temps-zéro par $q^\tau$. Par exemple, un calendrier avec des paiements aux moments $4,5,6$ vaut $vR a_{\overline3|i}$ au moment $2$. Le facteur de rente à terme échu donne sa valeur au moment $3$, donc il ne doit être actualisé qu’une seule période. Le report du délai zéro décrit le calendrier de paiement, tandis que l’exposant du facteur d’actualisation ou d’accumulation dépend également de la date d’évaluation choisie.
:::

:::esempio{titolo="Deux représentations d’un même échéancier"}
Trois paiements de niveau sont dus à des moments $3,4,5$. Les traiter comme une rente à terme échu évaluée au moment où $2$ donne $V(0)=v^2Ra_{\overline3|i}$. On peut aussi évaluer l’échéancier à la date $3$ et inclure immédiatement le versement initial, d’où $V(0)=v^3R\ddot a_{\overline3|i}$. Les résultats sont d’accord parce que $v^3\ddot a_{\overline3|i}=v^3 q a_{\overline3|i}=v^2 a_{\overline3|i}$.

::grafico{xmin=-0.5 xmax=6 ymin=-0.15 ymax=1.55 nomi="t,échéances" vettori="3,0,3,1,R;4,0,4,1,R;5,0,5,1,R" unicolore=1 punti="2,0,pieno" legenda=0 titolo="L’axe horizontal indique les dates. Les flèches unité-hauteur représentent des paiements égaux du montant R. Le paragraphe 2 indique la date de référence du facteur de rente à terme échu."}
:::

:::attenzione
Si le premier paiement tombe au moment $4$, une rente à terme échu est différée pour trois périodes. L’application du facteur $v^4$ à un seul versement unitaire en arriérés donnerait $v^4a_{\overline1|i}=v^5$. Cela vaut un paiement au moment $5$. L’exposant du premier facteur d’actualisation de la somme doit égaler le nombre de périodes entre le temps zéro et le premier paiement.
:::

## Rentes perpétuelles

::::teorema{#rendita-perpetua titolo="Valeur d’une rente perpétuelle à termes constants"}
Soit $R>0$. Une **rente perpétuelle** effectue le même paiement à intervalles réguliers pour un nombre illimité de périodes. Si $i>0$, la valeur de temps zéro d’une perpétuité avec son premier paiement au moment $1$ est

$$
V(0)=\sum_{k=1}^{\infty}Rv^k=\frac Ri.
$$

Si le premier paiement tombe au moment $0$, ajoutez le paiement initial $R$ à la valeur $\dfrac Ri$. Si le premier paiement tombe au moment $m+1$, la valeur actuelle est $v^m\dfrac Ri$. La formule $\dfrac Ri$ donne donc la valeur de la rente perpétuelle une période avant le premier paiement.

::grafico{f="(1-1.2^(-x))/0.2" xmin=0 xmax=21 ymin=0 ymax=6 nomi="n,a" asintoti="y=5" punti="1,0.8333;2,1.5278;5,2.9906;10,4.1925;20,4.8696" legenda=0 titolo="Le facteur $a_{\overline n|i}=\dfrac{1-v^n}{i}$ au taux $i=20\%$ en fonction du nombre de paiements $n$. Les points correspondent aux points $n=1$, $2$, $5$, $10$ et $20$. Le facteur augmente avec $n$ et tend vers $\dfrac{1}{i}=5$, valeur d’une rente perpétuelle à versements unitaires."}

:::dimostrazione
Commencez par les premiers paiements $n$, qui valent $R\dfrac{1-v^n}{i}$. L’hypothèse $i>0$ implique $0<v<1$, donc $v^n\to0$ comme $n\to\infty$. La limite des sommes partielles est $\dfrac Ri$. Si $i=0$, chaque terme est égal à $R$ et les sommes partielles augmentent sans lien. Si $-1<i<0$, chaque contribution dépasse $R$, les sommes partielles se différencient à nouveau de $+\infty$.
:::
::::

:::esempio{titolo="Rente perpétuelle différée"}
Une perpétuité paie $144$ euros par an à partir du moment $3$. A un taux annuel de $20\%$, sa valeur une période avant le premier paiement est de $\dfrac{144}{0.2}=720$ euros. C’est sa valeur au temps $2$, donc aujourd’hui elle vaut $720\cdot\left(\dfrac56\right)^2=500$ euros. Le montant peut être vérifié en suivant le capital investi. Cinq cents euros se développent à $720$ en deux ans et à partir de là gagne $144$ euros d’intérêt chaque année tout en laissant le capital intact.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 linee="-0.35,0 6.7,0;6.57,0.08 6.7,0 6.57,-0.08;0,-0.05 0,0.05;1,-0.05 1,0.05;2,-0.05 2,0.05;3,-0.05 3,0.05;4,-0.05 4,0.05;5,-0.05 5,0.05;6,-0.05 6,0.05" vettori="3,0,3,1;4,0,4,1;5,0,5,1;6,0,6,1" punti="0,0,pieno;2,0,pieno" etichette="-0.063,-0.25,0;0.937,-0.25,1;1.937,-0.25,2;3.084,-0.25,3;4.084,-0.25,4;5.084,-0.25,5;6.084,-0.25,6;6.76,-0.05,t;2.811,1.12,144;3.811,1.12,144;4.811,1.12,144;5.811,1.12,144;6.25,0.3,…;-0.45,0.45,V(0) = 500;1.55,0.45,V(2) = 720" xmin=-0.6 xmax=7.25 ymin=-0.65 ymax=1.35 titolo="Perpétuité de $144$ euros par an, avec premier paiement au moment $3$ et taux d’intérêt $20\%$. La formule $\dfrac{R}{i}$ donne $720$ euros au moment $2$. Une actualisation sur deux ans donne $500$ euros à la date $0$."}
:::

:::osservazione
Une perpétuité mesure également la valeur actuelle des paiements exclus d’un calendrier fini. Après les $n$ premiers versements d’une rente perpétuelle à terme échu, il reste les versements à partir de la date $n+1$. Ils valent $\dfrac Ri$ à la fois $n$, donc aujourd’hui ils valent $v^n\dfrac Ri$. La différence entre la rente perpétuelle complète et l’échéancier fini vaut exactement ce montant. Par exemple, si la perpétuité vaut $1200$ euros et $v^n=0.25$, les premiers paiements $n$ valent $1200-300=900$ euros. Cette formule recouvre la valeur actualisée finie du calendrier des paiements restants.
:::

## Calcul du montant des versements

:::definizione{#rata-incognita titolo="Versement équivalent à un capital initial ou à une valeur acquise donnée"}
Si un capital $C$ disponible aujourd’hui équivaut à des versements de niveau $n$ en arrérages, l’équation est $C=R a_{\overline n|i}$. Comme le facteur de rente est une somme de conditions positives, le paiement est déterminé uniquement par :

$$
R=\frac{C}{a_{\overline n|i}}.
$$

Pour accumuler un montant $M$ au moment $n$ par des dépôts en arrérages, l’équation est plutôt $M=R s_{\overline n|i}$, donc $R=\dfrac{M}{s_{\overline n|i}}$. La date à laquelle le capital est évalué détermine quel facteur apparaît dans le dénominateur. Si $i=0$, les deux facteurs sont égaux à $n$ et le paiement est le capital divisé par le nombre de dépôts.
:::

:::esempio{titolo="Versements réguliers et paiement final supplémentaire"}
Un capital de $310$ euros est remboursé avec deux versements égaux en fin d’année et un paiement final supplémentaire de $121$ euros à la deuxième date d’échéance. Le taux d’intérêt est de $10\%$. Le paiement final supplémentaire vaut $121\left(\dfrac{10}{11}\right)^2=100$ euros aujourd’hui. Les deux versements réguliers doivent couvrir le reste, s’élevant à $210$ euros. Depuis $a_{\overline2|i}=\dfrac{210}{121}$, chaque versement régulier est de $121$ euros. Le deuxième jour, le paiement total est de $242$ euros car il comprend à la fois le versement régulier et le montant supplémentaire.
:::

:::osservazione
Même lorsque le capital est donné en euros et en cents, le divisant par le facteur rente peut donner un paiement avec plus de deux décimales. Par exemple, à zéro intérêt trois paiements théoriquement identiques remboursent $100$ euros si chacun est $\dfrac{100}{3}$ euros. Deux paiements de $33.33$ euros laissent $33.34$ euros à payer à la date finale. À un taux non nul, les écarts d’arrondis sur les paiements anticipés sont reportés à la date finale en utilisant les facteurs de capitalisation. L’équation de la valeur est donc résolue en premier lieu par des chiffres exacts, et la convention d’arrondi pour les paiements effectifs est indiquée séparément.
:::

## Calcul de la durée

:::teorema{#durata-incognita titolo="Durée théorique et nombre d’échéances"}
Soit $C>0$, $R>0$ et $i>0$. Pour rembourser $C$ avec des paiements de niveau en arrérages, nous devons résoudre $C=R\dfrac{1-q^{-n}}i$. Une solution réelle positive et finie existe si et seulement si $C<\dfrac Ri$. En effet, l’isolant $q^{-n}$ donne $q^{-n}=1-\dfrac{Ci}{R}$, qui doit se trouver dans $(0,1)$. Dans ces conditions,

$$
n=-\frac{\log\left(1-\frac{Ci}{R}\right)}{\log q}.
$$

La formule donne un terme théorique. Si $n$ est un entier, il décrit un calendrier avec tous les paiements égaux. Si $n$ n’est pas un entier et que les paiements doivent tomber à intervalles réguliers, le versement régulier peut être effectué aux premières dates de $\lfloor n\rfloor$, suivi d’un paiement final plus petit à la date suivante. Si $R=Ci$, le paiement couvre exactement les intérêts d’une période et la dette reste constante. Si $R<Ci$, la dette après le premier paiement dépasse le capital initial. À un taux zéro, l’équation est $C=nR$.
:::

:::esempio{titolo="Remboursement du solde à l’échéance suivante"}
Un prêt de $150$ euros est remboursé par versements de $100$ euros à un taux annuel de $10\%$. Après un an, le solde avant paiement est de $165$ euros, donc $65$ euros reste après le premier paiement. À la deuxième date d’échéance, le montant requis pour rembourser le prêt est de $65\cdot1.1=71.50$ euros. Le terme théorique est entre un et deux ans parce que la valeur actuelle d’un versement est inférieure à $150$ euros et la valeur actuelle de deux est supérieure à $150$ euros. Le solde est accumulé pour une année complète parce que la deuxième date d’échéance est l’heure $2$.

::grafico{curve="t,t<1?150*1.1^t:(t<1.004?0/0:65*1.1^(t-1)),0,2" segmenti="1,165,1,65;2,71.5,2,0" punti="0,150;1,165,vuoto;1,65;2,71.5,vuoto;2,0" etichette="0.08,128,150;1.08,172,165;1.08,45,65;2.08,80,71.50" xmin=-0.2 xmax=2.6 ymin=0 ymax=200 nomi="t,euro" legenda=0 titolo="Un prêt de $150$ euros à $10\%$ avec des versements de $100$ euros. Le solde s’élève à $165$ euros, tombe à $65$ euros après le premier paiement, et au moment $2$ est $71.50$ euros, le montant final de la compensation. Les cercles ouverts montrent les soldes avant paiement."}
:::

## Calcul du taux d’intérêt

::::teorema{#tasso-rendita titolo="Existence et unicité du taux implicite"}
Soit $n\geq1$ un entier et laissez $R>0$. La valeur actuelle d’une rente immédiate en fonction du taux est

$$
V(i)=R\sum_{k=1}^{n}(1+i)^{-k},\qquad i>-1.
$$

Pour chaque prix $C>0$ il y a un taux unique $i>-1$ satisfaisant $V(i)=C$. Le taux est positif pour $C<nR$, zéro pour $C=nR$ et négatif pour $C>nR$. La comparaison du prix avec la somme des paiements nominaux établit le signe du taux avant toute recherche numérique.

:::dimostrazione
Chaque terme est continu et diminue strictement dans $i$ parce que sa dérivée est $-kR(1+i)^{-k-1}<0$. Par conséquent, la somme a les mêmes propriétés. Comme $i\to-1^+$, le facteur $(1+i)^{-1}$ diverge, donc $V(i)\to+\infty$. Comme $i\to+\infty$, chaque terme approche de zéro et la somme finie aussi. Par continuité, chaque prix positif est atteint au moins une fois, et la monotonicité stricte le rend unique. Enfin, $V(0)=nR$, qui donne les trois conditions pour le signe du taux.
:::
::::

:::esempio{titolo="Calcul du taux pour deux versements"}
Deux paiements annuels en arriérés de $169$ euros ont une valeur actuelle de $230$ euros. Si $v$ est le facteur d’actualisation d’un an, l’équation est $169(v+v^2)=230$. La valeur $v=\dfrac{10}{13}$ la satisfait parce que $169v=130$ et $169v^2=100$. Le taux est donc de $i=v^{-1}-1=30\%$. Avec plus de paiements on peut appliquer la bisection à la fonction $V(i)-C$. Si la valeur au point médian dépasse le prix, le taux requis est supérieur au point médian, car $V$ diminue. Si la valeur au point médian est inférieure au prix, la racine se situe dans la moitié contenant les taux inférieurs.
:::

:::osservazione
Pour une rente payable avec au moins deux paiements, la durée initiale $R$ est constante et les autres modalités diminuent à mesure que le taux augmente. La limite comme $i\to+\infty$ est $R$, donc l’équation a une solution finie unique pour chaque prix $C>R$. Si la rente due ne consiste qu’en un seul paiement, sa valeur est égale à $R$ à chaque taux. Selon le prix spécifié, l’équation se maintient alors pour tous les taux ou n’a aucune solution. Le taux est indéterminé lorsque $C=R$.
:::

:::esempio{titolo="Encadrement du taux recherché"}
Deux paiements en arriérés de $100$ euros ont un prix de $175$ euros. A $10\%$ leur valeur est d’environ $173.55$ euros, donc le taux requis est inférieur à $10\%$. À un taux zéro, ils valent $200$ euros, donc le taux requis se situe entre zéro et $10\%$. Le point médian est $5\%$, à quel taux leur valeur est d’environ $185.94$ euros. Une itération réduit l’intervalle à l’image de $5\%$ à $10\%$. La déclaration des paramètres de l’intervalle final avec l’estimation de la vitesse montre la précision atteinte.

::grafico{f="100/(1+x/100)+100/(1+x/100)^2;175" xmin=0 xmax=15 ymin=160 ymax=210 nomi="i,V" punti="0,200,vuoto;5,185.94,vuoto;10,173.55,vuoto;9.38,175,pieno" segmenti="9.38,160,9.38,175" etichette="0.4,203,200;5.3,189,185.94;10.3,169,173.55;7.4,163,i ≈ 9.38" legenda="V(i);C=175" titolo="Valeur actuelle de deux paiements en arriérés de $100$ euros en fonction du taux $i$, en pourcentage sur l’axe horizontal, avec un prix de $C=175$ euros. Les cercles ouverts montrent des essais aux $0\%$, $5\%$ et $10\%$. L’intersection donne le taux implicite, environ $9.38\%$."}
:::
