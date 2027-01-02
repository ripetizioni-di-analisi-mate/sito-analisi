---
titolo: "Régimes d’intérêts et taux équivalents"
sommario: "Calculer le capital initial, la valeur acquise et la valeur actuelle. Comparer des taux exprimés pour des périodes de durées différentes."
---

## Capital, intérêt et durée

:::definizione{#semplice titolo="Intérêts simples"}
Une opération financière élémentaire consiste à échanger un capital initial $C>0$ contre une somme payable à une date ultérieure. Cette somme est la **valeur acquise** $M$. La différence $I=M-C$ représente les intérêts acquis. Le terme $t\geq 0$ est mesuré dans la même unité de temps que la vitesse $i$. Si le taux est annuel, six mois sont $\dfrac{1}{2}$ d’une année.

En vertu de la norme **intérêt simple**, les intérêts gagnés dans chaque unité de temps sont de la norme $Ci$. Puisque le capital sur lequel l’intérêt est calculé demeure $C$ tout au long de la période, l’intérêt total augmente proportionnellement à $t$. Il s’ensuit que
$$
I=Cit,\qquad M=C+I=C(1+it).
$$
La quantité $1+it$ est le facteur de capitalisation. Lorsque $C>0$, nous supposons que $1+it>0$ est positif. La même formule peut être utilisée pour trouver une quantité manquante, comme le capital nécessaire pour atteindre une valeur acquise donnée.
:::

:::esempio{titolo="Durée en mois et taux annuel"}
Un dépôt de $2000\,\mathrm{EUR}$ rapporte des intérêts simples à $4\%$ par année pendant neuf mois. La durée en années est de $\dfrac{9}{12}=\dfrac{3}{4}$, donc le taux appliqué au dépôt sur la durée est de $3\%$. Cela donne
$$
I=2000\cdot 0.04\cdot\frac{3}{4}=60\,\mathrm{EUR},
\qquad M=2060\,\mathrm{EUR}.
$$
Chaque mois, le dépôt rapporte un douzième de l’intérêt annuel de $80\,\mathrm{EUR}$. L’ajout des neuf montants mensuels donne également $60\,\mathrm{EUR}$.

::grafico{curve="t,2000+80*t,0,3.3" xmin=-0.4 xmax=3.3 ymin=1800 ymax=2300 nomi="t,M" legenda="M(t)=2000\,(1+0.04\,t)" punti="0,2000,pieno;0.75,2060,pieno" segmenti="0.75,1800,0.75,2060;0,2060,0.75,2060" etichette="0.82,2030,2060" titolo="Valeur acquise en euros d’un dépôt de $2000$ euros à $4\%$ simple intérêt annuel, en fonction du terme $t$ en années. A $t=\dfrac{3}{4}$, la valeur acquise est de $2060$ euros."}
:::

:::osservazione
Si la durée est donnée en jours, la fraction de l’année dépend de la convention de la journée-compte du contrat. Sous Réel/365 Fixé, le nombre réel de jours est divisé par $365$. Dans la rubrique Réel/360, le même nombre de jours est divisé par $360$. La convention 30/360 modifie également le numérateur car elle compte les jours selon les règles basées sur trente jours mois. Une « base 360 jours » spécifie le dénominateur. Le contrat doit également indiquer comment compter les jours dans le numérateur.

Pour les jours réels $36$, la fraction de l’année réelle/360 est $\dfrac{36}{360}=\dfrac{1}{10}$. À l’intérêt annuel simple de $5\%$, un capital de $8000\,\mathrm{EUR}$ rapporte donc $40\,\mathrm{EUR}$ en intérêts. Sur une base fixe réelle/365, la fraction de l’année serait $\dfrac{36}{365}$ et l’intérêt serait inférieur parce que le même numérateur est divisé par un dénominateur plus grand.
:::

:::esempio{titolo="Effet de la convention de décompte des jours à dates identiques"}
Un dépôt de $6000\,\mathrm{EUR}$ rapporte $6\%$ simple intérêt annuel du 1er octobre au 1er février. Il y a $123$ jours entre les deux dates. Sous la rubrique Réel/360, la fraction de l’année est $\dfrac{123}{360}$. Moins de 30/360, quatre mois à compter du premier jour du mois sont comptés comme $120$ jours. Les montants d’intérêt sont les suivants :
$$
\begin{aligned}
I_{\mathrm{réel}}
&=6000\cdot0.06\cdot\frac{123}{360}
=123\,\mathrm{EUR}\\[6pt]
I_{\mathrm{30/360}}
&=6000\cdot0.06\cdot\frac{120}{360}
=120\,\mathrm{EUR}.
\end{aligned}
$$
Le dénominateur est le même dans les deux calculs. La différence de $3\,\mathrm{EUR}$ provient des trois jours supplémentaires du compte réel, chacun valant un euro.
:::

:::esempio{titolo="Taux implicite et durée nécessaire pour atteindre un objectif"}
De $M-C=Cit$ nous obtenons $i=\dfrac{M-C}{Ct}$ pour $t>0$. Si $2400\,\mathrm{EUR}$ devient $2460\,\mathrm{EUR}$ en six mois, le retour de six mois est $\dfrac{60}{2400}=2.5\%$. Six mois est un demi-an, donc le taux annuel simple est $5\%$.

Si le taux $i>0$ est donné, nous pouvons trouver le temps nécessaire pour atteindre une valeur acquise $M\geq C$. Le terme est $t=\dfrac{M-C}{Ci}$. Dans ce calcul, $Ci$ est l’intérêt gagné en un an lorsque $i$ est annuel. La division des intérêts requis par les intérêts annuels donne directement la durée en années.
:::

## Intérêts composés

:::definizione{#composto titolo="Intérêts composés"}
En vertu de la norme **intérêt composé**, le capital à la fin d’une période comprend les intérêts qui viennent d’être gagnés. Au cours de la période suivante, le taux s’applique donc au nouveau solde. Si $i>-1$ est le taux effectif par période, alors $q=1+i$ est le facteur de capitalisation pour cette période.

Pour les périodes entières de $n$ la valeur acquise est $M=Cq^n$. Selon la convention exponentielle, la même loi s’applique à chaque terme réel $t\geq 0$. Le facteur d’actualisation d’une période est $v=q^{-1}$. Par conséquent, le capital qui atteint $M$ à maturité est donné par
$$
M=Cq^t,\qquad C=Mv^t .
$$
Ces deux équations décrivent la même transaction à ses deux dates. Pour passer de la date initiale à l’échéance, multipliez par $q^t$. Pour revenir à la date initiale, utilisez la réciprocité de ce facteur.
:::

:::esempio{titolo="Intérêts sur deux périodes"}
Un dépôt de $1000\,\mathrm{EUR}$ rapporte des intérêts de $10\%$ composés annuellement. À la fin de la première année, sa valeur acquise est $1100\,\mathrm{EUR}$. Dans la deuxième année, l’intérêt est $10\%$ de $1100\,\mathrm{EUR}$, ce qui donne $110\,\mathrm{EUR}$. La valeur acquise finale est $1210\,\mathrm{EUR}$. Le $10\,\mathrm{EUR}$ supplémentaire au-dessus du $200\,\mathrm{EUR}$ payable sous intérêt simple est l’intérêt gagné sur le $100\,\mathrm{EUR}$ de la première année.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=2.8 ymin=-1.3 ymax=1.55 linee="-0.2,0 2.45,0" vettori="2,0,2,1.21,+1210;0,0,0,-1,−1000;2.4,0,2.65,0" etichette="-0.14,-0.17,0;0.92,-0.17,1;1.92,-0.17,2;2.7,-0.12,t" segmenti="1,-0.06,1,0.06" titolo="Le calendrier du exposant, en années. La flèche descendante montre la sortie de $1000$ euros au moment $0$. La flèche vers le haut montre l’entrée de $1210$ euros au moment $2$."}
:::

:::osservazione
Le rapport $\dfrac{M}{C}$ est le facteur de capitalisation observé à terme. Si $t>0$, prendre la racine de l’ordre $t$ donne le facteur d’une période. Si le taux est connu et non nul, prendre logarithmes amène l’exposant inconnu vers le bas comme un multiplicateur. Donc
$$
i=\left(\frac{M}{C}\right)^{\frac{1}{t}}-1,
\qquad
t=\frac{\log\left(\frac{M}{C}\right)}{\log(1+i)}.
$$
Dans la formule pour le terme, le numérateur et le dénominateur doivent avoir le même signe pour $t>0$. Lorsque $-1<i<0$, la valeur acquise diminue, de sorte que le rapport $\dfrac{M}{C}$ se situe en $(0,1)$ pour chaque terme positif.
:::

:::esempio{titolo="Calcul de la durée à partir d’une puissance"}
Un capital de $2500\,\mathrm{EUR}$ atteint $3025\,\mathrm{EUR}$ à l’intérêt $10\%$ à capitalisation annuelle. Le ratio des deux montants est de $1.21=1.1^2$. Puisque la fonction $t\mapsto 1.1^t$ est en pleine augmentation, le seul terme qui produit ce rapport est $2$ ans.
:::

:::osservazione
Pour un $i>0$, les facteurs de capitalisation simples et composés sont d’accord avec $t=0$ et $t=1$. Pour $0<t<1$, la courbe d’intérêt composé est strictement convexe et se trouve sous le segment de ligne reliant ces deux points. Pour $t>1$, il se trouve au-dessus de l’extension de la même droite. La comparaison dépend donc de la question de savoir si l’échéance tombe avant ou après la fin d’une période.

::grafico{f="1+0.2*x;1.2^x" xmin=0 xmax=4.1 ymin=0 ymax=2.25 nomi="t,facteur" legenda="\text{Simple};\text{Composé}" punti="0,1,pieno;1,1.2,pieno" etichette="2.85,1.91,Composé;3.15,1.55,Simple" titolo="Facteurs de capitalisation à intérêts simples et composés au taux annuel de 20 %"}
:::

:::esempio{titolo="Même taux annoncé pour des périodes entières et des fractions de période"}
Un dépôt gagne un taux annuel effectif de $21\%$ en vertu de la convention exponentielle. Le facteur de six mois est $\sqrt{1.21}=1.1$, donc $5000\,\mathrm{EUR}$ devient $5500\,\mathrm{EUR}$. Un contrat qui applique un intérêt simple à des fractions d’une année aurait plutôt un facteur de six mois de $1+0.21\cdot\dfrac{1}{2}=1.105$. Le taux annuel détermine la valeur acquise à un an. La convention sur les périodes fractionnées détermine quel facteur utiliser pour une échéance dans l’année.
:::

## Escompte commercial

:::definizione{#sconto-commerciale titolo="Valeur actuelle en escompte commercial"}
Une garantie promet un paiement futur $M>0$. L’actualisation avant échéance signifie que la valeur actuelle $V$ est aujourd’hui reçue. La différence $D=M-V$ constitue l’escompte. En vertu de **escompte commercial**, avec un taux d’actualisation $d\geq 0$ par unité de temps, l’actualisation est proportionnelle à la fois au paiement futur et à la durée $t$. Ainsi
$$
D=Mdt,\qquad V=M(1-dt).
$$
La condition $dt<1$ garantit que $V$ est positif. Le coefficient $1-dt$ est le facteur d’actualisation commercial pour le terme $t$.
:::

:::esempio{titolo="Escompte d’une créance avant son échéance"}
Une créance de $5000\,\mathrm{EUR}$ est due dans six mois et est actualisée à un taux d’actualisation commercial de $6\%$ par année. Depuis $t=\dfrac{1}{2}$, l’actualisation pour le terme réel est $3\%$ de la valeur d’échéance. Cela donne
$$
D=5000\cdot0.06\cdot\frac{1}{2}=150\,\mathrm{EUR},
\qquad V=4850\,\mathrm{EUR}.
$$
Le ratio $\dfrac{150}{5000}$ mesure l’escompte relatif au paiement futur. Le ratio $\dfrac{150}{4850}$ mesure le coût de l’avance par rapport au montant reçu aujourd’hui. Les deux ratios utilisent la même différence en euros, avec des bases différentes pour la comparaison.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=7.4 ymin=-3.4 ymax=3.5 linee="-0.4,0 6.6,0" vettori="6,0,6,3,+5000;0,0,0,-2.91,−4850;6.5,0,7,0" etichette="-0.28,-0.4,0;5.85,-0.4,6;6.85,-0.4,mois" segmenti="1,-0.08,1,0.08;2,-0.08,2,0.08;3,-0.08,3,0.08;4,-0.08,4,0.08;5,-0.08,5,0.08" titolo="Flux de trésorerie de la banque qui escompte la créance. À l’époque $0$ il paie $4850$ euros (une flèche vers le bas). Six mois plus tard, elle reçoit $5000$ euros (une flèche vers le haut)."}
:::

:::attenzione
Avec $d=25\%$ par an et $t=4$ ans, nous obtenons $dt=1$ et donc $V=0$. À plus long terme, la valeur actuelle d’un paiement futur positif serait négative. La restriction $dt<1$ précise exactement les termes admissibles à ce taux.
:::

## Escompte rationnel et comparaison des avances

:::definizione{#sconto-razionale titolo="Valeur actuelle en escompte rationnel"}
En vertu de **escompte rationnel**, la valeur actuelle est le capital qui augmenterait pour le paiement futur $M>0$ si investi à simple intérêt jusqu’à l’échéance. Avec un taux d’intérêt $i$ par unité de temps, un terme $t\geq 0$ et $1+it>0$, nous résolvons $M=V(1+it)$ pour obtenir
$$
V=\frac{M}{1+it},\qquad
D=M-V=\frac{Mit}{1+it}.
$$
On peut aussi écrire l’escompte sous la forme $D=Vit$. Le montant sur lequel les intérêts sont calculés est donc la valeur actuelle.
:::

:::esempio{titolo="Comparaison des deux méthodes pour un même taux annoncé"}
Pour une créance de $1100\,\mathrm{EUR}$ due en un an, une remise rationnelle à $10\%$ donne une valeur actuelle de $1000\,\mathrm{EUR}$. La escompte commercial à $10\%$ donne une valeur actuelle de $990\,\mathrm{EUR}$. Dans le premier cas, l’escompte représente $10\%$ de $1000\,\mathrm{EUR}$ et dans le second, $10\%$ de $1100\,\mathrm{EUR}$. C’est pourquoi la valeur actuelle de l’escompte rationnel est plus élevée.

::grafico{f="100*(1-0.1*x);100/(1+0.1*x)" xmin=0 xmax=11 ymin=0 ymax=100 nomi="t,V (%)" legenda="\text{Commercial};\text{Rationnel}" punti="1,90,pieno;1,90.909,pieno;10,0,pieno;10,50,pieno" titolo="Valeur actuelle en pourcentage de la valeur d’échéance, à $10\%$ par année, avec $t$ en années. La droite de l’escompte commercial $100\,(1-0.1\,t)$ s’annule en $t=10$. La courbe de l’escompte rationnel $\dfrac{100}{1+0.1\,t}$ reste positive et prend en $t=10$ la valeur $50$."}
:::

:::osservazione
Un taux d’actualisation commercial $d$ et un taux d’intérêt simple $i$ sont équivalents pour un terme $t>0$ s’ils donnent la même valeur actuelle pour une valeur d’échéance donnée. En égalant les facteurs d’actualisation et en isolant le taux cherché, on obtient
$$
1-dt=\frac{1}{1+it},
\qquad
d=\frac{i}{1+it},
\qquad
i=\frac{d}{1-dt}.
$$
L’apparition de $t$ dans les formules de conversion montre que l’équivalence dépend du terme. Pour un montant à recevoir de six mois à des intérêts annuels simples de $10\%$, le taux d’actualisation commercial annuel équivalent est de $\dfrac{0.10}{1.05}$, ou environ $9.52\%$. Pour un an à recevoir au même taux d’intérêt simple, il s’agit de $\dfrac{0.10}{1.10}$, ou environ $9.09\%$.
:::

:::osservazione
L’équivalence des deux remises peut également être comprise en termes de montant de la remise en euros. Si les deux contrats donnent la même valeur actuelle, $D=M-V$ est la même dans chaque cas. Pour un terme $t>0$ nous avons donc $Mdt=Vit$, qui donne $d=i\dfrac{V}{M}$. Lorsque $i>0$, la valeur actuelle de l’escompte rationnel est inférieure à la valeur future, le taux d’escompte commercial équivalent est donc inférieur. Cette relation explique comment les avances cotées à des taux différents peuvent avoir le même coût en euros.
:::

## Taux effectifs équivalents

::::teorema{#tassi-equivalenti titolo="Taux équivalents à intérêts composés"}
Deux taux sont de **équivalents** si, appliqués sur leurs périodes respectives, ils produisent la même valeur acquise à partir du même capital à la même échéance. Soit $i>-1$ le taux annuel effectif et $i_m>-1$ le taux effectif par sous-période, avec $m\geq 1$ sous-périodes égales par année. Sous intérêts composés, les taux sont équivalents si et seulement si
$$
1+i=(1+i_m)^m .
$$
Le taux équivalent par sous-période est donc $i_m=(1+i)^{\dfrac{1}{m}}-1$. Cette conversion nous permet d’utiliser un taux mensuel pour un paiement mensuel et un taux annuel pour un paiement annuel tout en préservant la même loi de capitalisation.

:::dimostrazione
Exprimer la valeur acquise d’un an du même capital en utilisant chaque unité de temps. Le taux annuel s’applique une fois, donc la valeur acquise est $C(1+i)$. Le taux de sous-période est appliqué $m$ fois, donc la valeur acquise est $C(1+i_m)^m$. Depuis $C>0$, les valeurs acquises sont égales exactement quand les facteurs sont égaux. Les deux facteurs sont positifs, de sorte que la racine positive de l’ordre $m$ détermine une valeur unique de $i_m$. Le fait d’élever les deux facteurs annuels à la même puissance donne des valeurs acquises identiques pour chaque terme autorisé par la convention exponentielle.
:::
::::

:::esempio{titolo="Du taux semestriel au taux annuel"}
Un dépôt gagne un taux effectif de $5\%$ tous les six mois. Un an contient deux périodes de six mois, donc le facteur annuel est $1.05^2=1.1025$. Le taux annuel équivalent est de $10.25\%$. L’ajout des deux montants d’intérêt de six mois sur le capital initial donnerait $10\%$. La différence de $0.25$ points de pourcentage représente l’intérêt de la deuxième moitié de l’année sur les intérêts gagnés dans la première.
:::

:::osservazione
Pour convertir directement d’un taux trimestriel effectif $i_4$ en un taux mensuel $i_{12}$, nous pouvons choisir un quart comme terme commun. Depuis un quart contient trois mois, $1+i_4=(1+i_{12})^3$. L’équation des facteurs annuels donne la même équation, puisque les deux côtés seraient portés à la quatrième puissance. Le choix du terme commun réduit ainsi le nombre de calculs.
:::

## Taux nominaux et taux effectifs

:::definizione{#tasso-nominale titolo="Taux nominal annuel à capitalisation périodique"}
Le **taux annuel nominal convertible $m$ fois par an** est $j^{(m)}=mi_m$, où $i_m$ est le taux effectif appliqué dans chacune des sous-périodes $m$ de l’année. Si $1+\dfrac{j^{(m)}}{m}>0$, le taux d’intérêt annuel composé effectif est donné par
$$
i_m=\frac{j^{(m)}}{m},
\qquad
i=\left(1+\frac{j^{(m)}}{m}\right)^m-1.
$$
La première formule indique le taux appliqué pour chaque sous-période. Le deuxième compte pour le nombre de fois que le facteur correspondant est appliqué au cours de l’année.
:::

:::esempio{titolo="Même taux annoncé pour deux fréquences de capitalisation"}
Un taux annuel nominal de $12\%$ composé mensuellement correspond à un taux mensuel effectif de $1\%$, de sorte que le taux annuel effectif est d’environ $12.6825\%$. Au même taux nominal composé trimestriellement, le taux trimestriel est de $3\%$ et le taux annuel effectif est de $1.03^4-1$, ou environ $12.5509\%$. Pour un taux nominal positif donné, plus souvent, les intérêts de crédits se sont accrus plus tôt et le facteur de capitalisation annuel augmente.
:::

:::osservazione
Compte tenu du taux annuel effectif, le taux nominal correspondant convertible $m$ fois par an se trouve en deux étapes. D’abord, trouver le taux effectif par sous-période en prenant la racine, puis le multiplier par $m$. Ainsi
$$
j^{(m)}=m\left[(1+i)^{\frac{1}{m}}-1\right].
$$
Pour $i=21\%$ et $m=2$, le facteur de six mois est $\sqrt{1.21}=1.1$. Le taux annuel nominal convertible deux fois par an est $20\%$. En comparant les contrats avec différentes fréquences de capitalisation, nous pouvons comparer leurs taux nominaux en trouvant d’abord les taux effectifs respectifs pour une durée commune.
:::

:::osservazione
Pour un taux annuel nominal fixe $j>0$, envisager une augmentation de $m$ à $2m$ conversions par an sur une seule sous-période du premier contrat. Le premier contrat utilise le facteur $1+\dfrac{j}{m}$. La deuxième divise la sous-période en deux et applique le facteur $1+\dfrac{j}{2m}$ à chaque moitié. Le facteur total pour la sous-période initiale est
$$
\left(1+\frac{j}{2m}\right)^2=1+\frac{j}{m}+\frac{j^2}{4m^2}.
$$
Le terme supplémentaire est positif. L’augmentation des deux facteurs à la puissance $m$ préserve l’avantage du second contrat dans la valeur acquise d’un an. Cette comparaison tient compte du taux nominal fixé pour mesurer l’effet de la fréquence de capitalisation.

::grafico{xmin=0 xmax=13 ymin=118 ymax=128.6 nomi="m,euro" punti="1,120,pieno;2,123.6,pieno;3,124.864,pieno;4,125.509,pieno;6,126.162,pieno;12,126.825,pieno" asintoti="y=127.497" titolo="Intérêts annuels sur $1000$ euros à un taux annuel nominal $j=12\%$ convertible $m$ fois par an, donnés par $1000\left[\left(1+\dfrac{0.12}{m}\right)^m-1\right]$. Les valeurs augmentent avec $m$ et restent en dessous de $1000\,(e^{0.12}-1)\approx127.50$ euros, montré par la droite en tirets."}
:::

:::attenzione
Un taux annuel nominal de $12\%$ composé mensuellement et un taux annuel effectif de $12\%$ donnent des valeurs acquises d’un an différentes. Dans le premier cas, $1000\,\mathrm{EUR}$ devient $1000\cdot1.01^{12}\,\mathrm{EUR}$, ou environ $1126.83\,\mathrm{EUR}$. Dans la seconde, il devient $1120\,\mathrm{EUR}$. Pour une durée de six mois, le premier contrat applique le facteur $1.01$ mensuel six fois. Sous la convention exponentielle, la seconde utilise la racine carrée du facteur annuel $1.12$.
:::

## Taux instantané d’intérêt

:::definizione{#capitalizzazione-continua titolo="Taux instantané d’intérêt et capitalisation continue"}
Soit $r(t)>0$ le facteur de capitalisation du temps zéro au temps $t$, avec $r(0)=1$. Si $r$ est différentiable, le **taux instantané d’intérêt** $\delta(t)$ est le taux de croissance relatif instantané de la valeur acquise, donné par
$$
\delta(t)=\frac{r'(t)}{r(t)}.
$$
Le numérateur mesure la variation du facteur de capitalisation par unité de temps. Le dénominateur exprime cette variation par rapport à la valeur atteinte en même temps. Si $\delta$ est continu, l’identité $\delta(t)=(\log r)'(t)$ donne
$$
r(t)=\exp\left(\int_0^t\delta(u)\,du\right),
$$
où $u$ est la variable d’intégration. L’exposant est l’intégrale du taux instantané d’intérêt sur le terme réel.
:::

:::esempio{titolo="Taux instantané constant et taux annuel effectif"}
Avec une taux instantané d’intérêt annuelle constante $\delta$, le facteur de capitalisation sur les années $t$ est $e^{\delta t}$. En un an, le facteur est $e^\delta$, donc le taux annuel effectif équivalent est $i=e^\delta-1$. Pour $\delta=0.05$, le taux effectif est d’environ $5.1271\%$. Deux ans plus tard, le même capital $1000\,\mathrm{EUR}$ vaut $1000e^{0.10}\,\mathrm{EUR}$, soit environ $1105.17\,\mathrm{EUR}$. Inversement, un taux annuel effectif $i>-1$ donne une force constante équivalente $\delta=\log(1+i)$.
:::

:::esempio{titolo="Taux instantané d’intérêt croissant avec le temps"}
Considérer $\delta(u)=0.02+0.01u$ avec $u$ mesuré en années. Au cours des deux premières années, l’intégrale est
$$
\int_0^2 (0.02+0.01u)\,du
=0.02\cdot 2 + \frac{0.01}{2}\cdot 2^2
=0.06.
$$
Le facteur de capitalisation est $e^{0.06}$. Le taux instantané d’intérêt annuel moyen sur les deux années est de $\dfrac{0.06}{2}=0.03$. La valeur finale $\delta(2)=0.04$ mesure la croissance relative à la fin de la deuxième année. L’utilisation de cette valeur pour l’intervalle entier surestimerait la valeur acquise.

::grafico{f="2+x" area="2+x;0;0;2" xmin=0 xmax=2.6 ymin=0 ymax=5 nomi="u,δ (%)" legenda="100\,\delta(u)=2+u" punti="0,2,pieno;2,4,pieno" titolo="Taux instantané d’intérêt $\delta(u)=0.02+0.01u$ exprimée en points de pourcentage, avec $u$ en années. L’aire ombragée entre $0$ et $2$ est de $6$ points de pourcentage, ou $0.06$, et donne l’exposant du facteur de capitalisation de deux ans."}
:::

## Multiplicativité et réinvestissement

::::teorema{#scindibilita titolo="Lois de capitalisation multiplicatives et homogènes dans le temps"}
Une loi de capitalisation est **homogène dans le temps** si son facteur dépend uniquement de la durée du terme et reste inchangé lorsque les deux dates de la transaction changent du même montant. Soit $r(t)>0$ une loi de capitalisation homogène dans le temps, continue pour $t\geq0$, avec $r(0)=1$. La loi est **multiplicative** si, pour tous les $s,t\geq0$,
$$
r(s+t)=r(s)r(t).
$$
Selon ces hypothèses, la multiplicabilité équivaut à l’existence d’une constante réelle $\delta$ telle que $r(t)=e^{\delta t}$. En vertu de l’intérêt composé à taux constant, investir directement sur deux intervalles consécutifs donne donc le même montant final que réinvestir la valeur acquise entière à la date intermédiaire.

:::dimostrazione
Prendre des logarithmes transforme la multiplication des facteurs en ajout. En posant $g(t)=\log r(t)$, la multiplicabilité devient $g(s+t)=g(s)+g(t)$. L’application de l’identité $n$ fois donne $g(nu)=ng(u)$ pour chaque entier $n\geq1$ et chaque $u\geq0$. En particulier, $g(1)=n g\left(\dfrac{1}{n}\right)$. Pour les entiers $m\geq0$, il s’ensuit que
$$
g\left(\frac{m}{n}\right)
=m g\left(\frac{1}{n}\right)
=\frac{m}{n}g(1).
$$
Par continuité, l’identité tient pour chaque $t\geq0$ réel, car chaque nombre est la limite d’une séquence de nombres rationnels non négatifs. Ainsi, $r(t)=e^{tg(1)}$. Inversement, si $r(t)=e^{\delta t}$, alors $e^{\delta(s+t)}=e^{\delta s}e^{\delta t}$, la loi est multiplicative.
:::
::::

:::esempio{titolo="Renouvellement d’un dépôt à intérêts simples"}
Avec un intérêt annuel simple de $10\%$, un investissement direct pendant deux ans a un facteur de capitalisation $1.2$. Renouveler le dépôt après un an et réinvestir la valeur acquise donne $1.1^2=1.21$. En général, pour deux termes $s,t>0$ le produit des facteurs d’intérêt simple contient un terme supplémentaire, puisque
$$
(1+is)(1+it)=1+i(s+t)+i^2st.
$$
Lorsque $i\neq0$, le terme $i^2st$ est positif. Les deux valeurs acquises diffèrent même si le taux d’intérêt et le capital initial sont les mêmes. Lorsque $i=0$, les deux facteurs sont égaux à $1$.
:::

:::osservazione
Si le taux instantané d’intérêt dépend de la date, le facteur entre les dates $a$ et $b$, avec $0\leq a\leq b$, est $r(a,b)=\exp\left(\int_a^b\delta(u)\,du\right)$. Pour une date intermédiaire $c$ nous avons $r(a,b)=r(a,c)r(c,b)$, puisque l’intégrale est additive sur les deux intervalles adjacents. Le facteur pour le deuxième intervalle doit être calculé entre $c$ et $b$. Avec $\delta(u)=0.02+0.01u$, l’exposant de $0$ à $1$ est $0.025$, alors que de $1$ à $2$ il est $0.035$. Les intervalles sont également longs, mais leurs facteurs dépendent de leurs dates.
:::
