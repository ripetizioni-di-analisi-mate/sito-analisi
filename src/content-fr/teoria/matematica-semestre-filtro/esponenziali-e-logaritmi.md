---
titolo: "Exponentielles, logarithmes et applications"
sommario: "Étudier les fonctions et les équations exponentielles et logarithmiques, puis les appliquer au calcul du pH, de l’intensité sonore et de la demi-vie."
---

## Croissance et décroissance exponentielles

:::definizione{#esponenziale titolo="Fonction exponentielle"}
Soit $a$ un réel strictement positif différent de un. La **fonction exponentielle** de base $a$ associe la valeur $a^x$ à tout exposant réel $x$. La base reste fixe comme l’exposant varie. Son domaine est $\mathbb R$ et sa image est $(0,+\infty)$. Comme $a^0=1$, le graphique passe par $(0,1)$.

L’augmentation de $x$ par un multiplie la valeur par $a$, puisque $a^{x+1}=a^x\cdot a$. Si $a>1$, la fonction augmente strictement. Si $0<a<1$, il est décroissante stricte. Dans les deux cas, l’axe horizontal est un asymptote. La courbe approche de zéro comme $x\to-\infty$ dans le premier cas et de $x\to+\infty$ dans le second.
:::

:::esempio{titolo="Puissances de deux et d’un demi"}
Pour $x=-1,0,1,2$, la fonction $y=2^x$ prend les valeurs $\dfrac12,1,2,4$, respectivement. Avec les mêmes exposants, la fonction $y=\left(\dfrac12\right)^x$ prend les valeurs $2,1,\dfrac12,\dfrac14$. La deuxième courbe est la réflexion de la première à travers l’axe vertical, puisque $\left(\dfrac12\right)^x=2^{-x}$. Un exposant négatif donne donc la réciproque de la puissance correspondant. Par exemple, le point $(1,2)$ de la première courbe correspond au point $(-1,2)$ de la seconde.

::grafico{f="2^x;2^(-x)" xmin=-3 xmax=3 ymin=-1 ymax=6 punti="-1,2;0,1;1,2" legenda="y=2^x;y=\left(\dfrac12\right)^x" titolo="Les deux courbes sont symétriques par rapport à l’axe vertical."}

:::

:::definizione{#fattore titolo="Facteur de variation par intervalle"}
Une séquence de mesures positives a un **facteur constant** $q>0$ si le rapport de chaque mesure à la précédente est toujours $q$ sur des intervalles de durée égale. Si la mesure initiale est $Q_0$, alors après les intervalles $n$, nous avons $Q_n=Q_0q^n$. Le facteur $q$ est sans dimension car il s’agit du rapport de deux valeurs de la même grandeur physique. Une augmentation de $12\%$ par intervalle correspond à $q=1.12$. Une diminution de $12\%$ correspond à $q=0.88$.
:::

:::esempio{titolo="Variations en pourcentage avec différentes valeurs de départ"}
Dans un modèle à facteur constant, un capteur perd $20\%$ de sa sensibilité pendant chaque intervalle de fonctionnement. Après le premier intervalle, $80\%$ de sa sensibilité initiale reste. La perte au cours du deuxième intervalle est de $20\%$ de la sensibilité déjà réduite. La fraction restante après deux intervalles est donc
$$
\frac{Q_2}{Q_0}
=\left(\frac45\right)^2
=\frac{16}{25}
=0.64.
$$
La perte globale est de $36\%$. Pour trouver le facteur sur deux intervalles, multipliez les deux facteurs, puisque le deuxième intervalle commence à la valeur atteinte à la fin du premier.
:::

:::osservazione{titolo="Interpolation entre mesures successives"}
Un facteur constant sur des intervalles entiers détermine la séquence des mesures à leurs paramètres. Pour l’utiliser à un moment intermédiaire, il faut supposer que le modèle exponentiel s’applique également aux nombres d’intervalles non entiers. Soit $\Delta t>0$ la durée d’un intervalle. Dans ce cas, nous écrivons $Q(t)=Q_0q^{\frac{t}{\Delta t}}$. Le rapport $\dfrac{t}{\Delta t}$ compte le nombre d’intervalles écoulés et est donc sans dimension. Si $Q_0=50$ et la quantité quadruples toutes les deux heures, le facteur sur une heure est $\sqrt4=2$. Le modèle continu prédit donc $100$ après une heure et $200$ après deux heures. Sans hypothèse sur la relation entre les mesures, les valeurs initiales et finales sont également en accord avec une tendance linéaire.
:::

## Logarithmes, domaine de définition et fonction réciproque

:::definizione{#logaritmo titolo="Logarithme de base a"}
Pour $a>0$, $a\ne1$ et $x>0$, le **logarithme** $\log_a x$ est l’exposant unique $u$ tel que $a^u=x$. La condition $x>0$ découle de l’ensemble des valeurs prises par la fonction exponentielle. La base $a$ spécifie quelle famille de puissances utiliser. L’argument $x$ donne le nombre à obtenir. Le résultat $u$ est l’exposant.

Par exemple, $\log_{10}1000=3$ puisque $10^3=1000$, alors que $\log_{10}(0.01)=-2$ puisque $10^{-2}=0.01$. La notation $\ln x$ indique le logarithme de base $e$, où $e\approx2.718$. Les deux notations, avec les bases dix et $e$, se produisent dans les applications. La base dix est pratique pour les échelles décimales. Base $e$ apparaît lorsqu’un modèle est écrit en utilisant la fonction exponentielle naturelle.
:::

:::esempio{titolo="Trouver l’exposant"}
Pour calculer $\log_4\left(\dfrac18\right)$, il aide à exprimer la base et l’argument comme des puissances de deux. Le paramètre $u$ égal au résultat donne
$$
\begin{aligned}
4^u &= \frac18,\\[6pt]
2^{2u} &= 2^{-3},\\[6pt]
u &= -\frac32.
\end{aligned}
$$
La base deux est plus grande qu’une, de sorte que l’égalité des puissances exige l’égalité de leurs exposants. Un résultat négatif est compatible avec un argument inférieur à un et une base supérieure à un.
:::

:::osservazione{#inverse titolo="Graphes de fonctions réciproques"}
Le passage de $y=a^x$ à $x=\log_a y$ échange la quantité donnée et l’inconnu. Ainsi, sur le graphique, un point $(x,y)$ sur la courbe exponentielle correspond au point $(y,x)$ sur la courbe logarithmique. Les deux graphiques sont des reflets l’un de l’autre à travers la droite $y=x$. Le point $(0,1)$ de la courbe exponentielle correspond au point $(1,0)$ de la courbe logarithmique. L’asymptote horizontal de la courbe exponentielle correspond à l’asymptote vertical $x=0$ de la courbe logarithmique.

::grafico{f="2^x;log(x)/log(2);x" xmin=-2 xmax=5 ymin=-2 ymax=5 uguale=1 punti="0,1;1,0;1,2;2,1" legenda="y=2^x;y=\log_2 x;y=x" titolo="La symétrie par rapport à la première bissectrice échange les coordonnées de chaque point."}

Pour $a>1$, le logarithme augmente. Il est négatif pour $0<x<1$, zéro pour $x=1$, et positif pour $x>1$. Pour $0<a<1$, le logarithme diminue, donc il est positif pour $0<x<1$ et négatif pour $x>1$. Par exemple, $\log_{\frac12}4=-2$ puisque $\left(\dfrac12\right)^{-2}=4$. Le signe doit donc être déterminé à partir de l’argument et de la base.
:::

:::attenzione{titolo="Arguments nuls ou négatifs"}
Sur les nombres réels, les logarithmes de zéro et de nombres négatifs ne sont pas définis. Par exemple, $\log_2(3-x)$ nécessite $3-x>0$, donc $x<3$. Pour $x=4$, l’argument est $-1$. Aucune puissance réelle de deux n’a cette valeur.
:::

:::esempio{titolo="Ordre des arguments lorsque la base est inférieure à un"}
Considérer l’inégalité $\log_{\frac12} x>2$. D’abord, il faut $x>0$. Comme $\left(\dfrac12\right)^2=\dfrac14$, le côté droit est $\log_{\frac12}\left(\dfrac14\right)$. La fonction logarithmique avec la base de la moitié est décroissante stricte. Sa valeur est donc supérieure à deux lorsque son argument est inférieur au quart. Les deux conditions qui doivent être réunies simultanément sont :
$$
\begin{cases}
x>0,\\
x<\frac14.
\end{cases}
$$
L’argument $\dfrac18$ se trouve dans cet intervalle et son logarithme est trois. La valeur $\dfrac12$ se trouve en dehors de l’intervalle et son logarithme en est un. Si la base était supérieure à une, les arguments seraient commandés dans la même direction que leurs logarithmes.
:::

## Propriétés des logarithmes et changement de base

::::teorema{#proprieta titolo="Logarithmes de produits, de quotients et de puissances"}
Pour $a>0$, $a\ne1$, $x>0$, $y>0$ et $r\in\mathbb R$, les identités suivantes sont
$$
\begin{aligned}
\log_a(xy)&=\log_a x+\log_a y,\\[6pt]
\log_a\left(\frac{x}{y}\right)&=\log_a x-\log_a y,\\[6pt]
\log_a(x^r)&=r\log_a x.
\end{aligned}
$$
Les trois identités transforment les opérations sur quantités positives en opérations sur exposants. Par exemple, dans la notation scientifique, ils nous permettent de séparer la contribution d’un coefficient de celle d’une puissance de dix.

:::dimostrazione
Exprimer les deux arguments comme des puissances d’une même base. Soit $u=\log_a x$ et $v=\log_a y$. Par définition, $x=a^u$ et $y=a^v$. Les règles de calcul sur les puissances donnent
$$
xy=a^{u+v},\qquad \frac{x}{y}=a^{u-v},\qquad x^r=a^{ur}.
$$
Pour chaque argument positif, le logarithme de base $a$ donne l’exposant de $a$ dans l’équation correspondante. Ainsi, les résultats, dans l’ordre, sont $u+v$, $u-v$ et $ur$.
:::
::::

:::esempio{titolo="Séparer le coefficient et l’ordre de grandeur"}
Soit $w=2\cdot10^{-3}$. Le coefficient $2$ se situe entre $1$ et $10$. Puisque le logarithme de base-dix augmente, $\log_{10}2$ se situe entre $0$ et $1$. Il s’ensuit que $\log_{10}w$ se situe entre $-3$ et $-2$. Pour un calcul numérique, nous obtenons $\log_{10}2\approx0.301$
$$
\begin{aligned}
\log_{10}w
&=\log_{10}2+\log_{10}(10^{-3})\\[6pt]
&\approx 0.301-3=-2.699.
\end{aligned}
$$
L’estimation se situe dans l’intervalle prévu. Cette estimation permet de détecter une erreur de signe avant d’utiliser le résultat dans un calcul ultérieur.
:::

:::osservazione{#cambio-base titolo="Changement de base"}
Soient $a$ et $b$ soient deux bases positives autres qu’une, et que $x>0$. Le paramètre $u=\log_a x$ donne $a^u=x$. Prendre le logarithme pour baser $b$ des deux côtés et utiliser la règle de puissance. Cela donne
$$
u\log_b a=\log_b x,\qquad
\log_a x=\frac{\log_b x}{\log_b a}.
$$
Comme $a\ne1$, le dénominateur est non nul. Par exemple,
$\log_8 4=\dfrac{\ln 4}{\ln 8}=\dfrac{2\ln 2}{3\ln 2}=\dfrac23$. La formule de changement de base nous permet également d’utiliser une base disponible sur une calculatrice, à condition d’utiliser la même base dans le numérateur et le dénominateur.
:::

::::teorema{#scambio-base titolo="Échanger la base et l’argument"}
Soient $a$ et $b$ soient deux nombres positifs autres qu’un. Alors
$$
\log_a b\cdot\log_b a=1,\qquad \log_a b=\frac{1}{\log_b a}.
$$
Cette relation est utile lorsque la base et l’argument d’un logarithme connu sont échangés. Par exemple, $\log_8 2=\dfrac{1}{\log_2 8}=\dfrac13$, puisque $\log_2 8=3$. De même, avec $\log_2 3\approx1.585$, nous obtenons $\log_3 2\approx0.631$.

:::dimostrazione
Appliquer la formule de changement de base à $\log_a b$, en choisissant $b$ comme nouvelle base. Comme $\log_b b=1$, nous obtenons
$$
\log_a b=\frac{\log_b b}{\log_b a}=\frac{1}{\log_b a}.
$$
Le dénominateur est non nul parce que $a\ne1$. Multiplier les deux côtés par $\log_b a$ donne la première égalité.
:::
::::

:::attenzione{titolo="Sommes à l’intérieur d’un logarithme"}
La règle du produit ne s’applique pas à une somme d’arguments. Par exemple, $\log_{10}(1+9)=1$, alors que $\log_{10}1+\log_{10}9=\log_{10}9<1$. La première expression appelle le logarithme de dix. La seconde est le logarithme du produit de un et neuf.
:::

:::esempio{titolo="Logarithme d’un rapport de mesures"}
Deux échantillons ont des masses $m_1=12\,\mathrm g$ et $m_2=3\,\mathrm g$. Nous voulons le logarithme de base de leur ratio. Comme les unités sont les mêmes, le rapport est le nombre quatre et son logarithme est deux. Pour effectuer le même calcul avec la deuxième masse exprimée en milligrammes, réécrire la première masse comme $12000\,\mathrm{mg}$. Le résultat est encore deux. En général, pour prendre le logarithme d’une quantité mesurée, nous prenons le logarithme de son rapport à une valeur de référence pour la même quantité. Cela rend le résultat indépendant du choix de l’unité, à condition que les deux valeurs soient converties.
:::

## Équations exponentielles et logarithmiques

:::osservazione{#equazioni titolo="Isoler la puissance"}
Pour $a>0$, $a\ne1$ et $b>0$, l’équation $a^x=b$ a la solution $x=\log_a b$. Si $b$ est une puissance reconnaissable de $a$, nous pouvons assimiler les exposants. Dans d’autres cas, un logarithme donne encore une solution exacte. Avant de prendre le logarithme, isoler la puissance, car l’argument doit être le rapport ou la quantité positive égale à cette puissance.
:::

:::esempio{titolo="Inconnue en exposant"}
Pour résoudre $3\cdot2^{x-1}=15$, divisez par trois et prenez le logarithme de base-deux. On a
$$
\begin{aligned}
2^{x-1}&=5,\\[6pt]
x-1&=\log_2 5,\\[6pt]
x&=1+\log_2 5.
\end{aligned}
$$
Comme $2^2<5<2^3$, nous obtenons $3<x<4$. Cet intervalle est compatible avec le problème initial car le côté gauche est égal à douze pour $x=3$ et à vingt-quatre pour $x=4$.

::grafico{f="3*2^(x-1);15" xmin=0 xmax=5 ymin=0 ymax=26 punti="3.321928,15" segmenti="3.321928,0,3.321928,15" legenda="y=3\cdot2^{x-1};y=15" titolo="L’abscisse du point d’intersection est la solution de l’équation."}

:::

:::esempio{titolo="Conditions simultanées sur les arguments"}
Pour résoudre $\log_2(x-2)+\log_2(x-4)=3$, les deux arguments doivent être positifs. Par conséquent, $x>2$ et $x>4$ doivent être conservés simultanément, de sorte que le domaine est $(4,+\infty)$. Sur ce domaine, la somme des logarithmes peut être écrite comme logarithme du produit. Il s’ensuit que
$$
\begin{aligned}
\log_2((x-2)(x-4))&=3,\\[6pt]
(x-2)(x-4)&=8,\\[6pt]
x^2-6x&=0,\\[6pt]
x(x-6)&=0.
\end{aligned}
$$
Les racines algébriques sont zéro et six. Seulement six appartiennent au domaine. En effet, pour $x=6$, les arguments sont quatre et deux, de sorte que leurs logarithmes sont deux et un, respectivement. Pour $x=0$, le produit est positif, mais les deux facteurs sont négatifs. C’est pourquoi la condition sur le produit seul ne décrit pas le domaine de l’équation originale.
:::

:::esempio{titolo="Valeur initiale et niveau d’équilibre"}
Pour $t\ge0$, une quantité mesurée en unités arbitraires suit le modèle $Q(t)=10+32e^{-kt}$, avec $k>0$. Si $Q(t)=18$, soustrayant le niveau d’équilibre de dix et divisant par trente-deux, donne $e^{-kt}=\dfrac14$. Par conséquent, $t=\dfrac{\ln 4}{k}$. La partie qui se désintègre exponentiellement est l’excédent au-dessus du niveau d’équilibre, à savoir $Q(t)-10$. Comme l’exponentielle est positive à chaque temps fini, le modèle donne des valeurs supérieures à dix. Avec l’augmentation du temps, la quantité approche un seuil de exactement dix. Nous pouvons établir cela avant de tenter un calcul avec des logarithmes.
:::

## pH et concentration

:::definizione{#ph titolo="pH et activité des ions hydrogène"}
Le **pH** est le négatif du logarithme de base de l’activité ionique de l’hydrogène. L’activité $a_{\mathrm{H^+}}>0$ est sans dimension. Dans les exercices impliquant des solutions aqueuses suffisamment diluées, approximativement idéales, nous utilisons le rapport de la concentration molaire $c=[\mathrm{H_3O^+}]$ à la concentration de référence $c^\circ=1\,\mathrm{mol/L}$. On a
$$
\mathrm{pH}=-\log_{10}a_{\mathrm{H^+}}
\approx -\log_{10}\left(\frac{c}{c^\circ}\right).
$$
La concentration a des unités, alors que le rapport $\dfrac{c}{c^\circ}$ est un nombre pur. Par exemple, si $c=10^{-3}\,\mathrm{mol/L}$, le rapport est $10^{-3}$ et le pH est d’environ trois. Le signe moins transforme l’exposant négatif de la puissance de dix en une valeur positive sur l’échelle de pH.
:::

:::esempio{titolo="Estimer la concentration à partir du pH"}
Dans une solution idéale diluée avec un pH de $5.30$, le logarithme de base de $\dfrac{c}{c^\circ}$ est d’environ $-5.30$. En supposant $\log_{10}2\approx0.30$, nous pouvons écrire
$$
\begin{aligned}
c &\approx 10^{-5.30}c^\circ\\[6pt]
&\approx \frac{10^{-5}}{2}c^\circ\\[6pt]
&=5\cdot10^{-6}\,\mathrm{mol/L}.
\end{aligned}
$$
La puissance de dix se divise en produit de $10^{-5}$ et $10^{-0.30}$. Le deuxième facteur est d’environ la moitié. La concentration résultante se situe donc entre $10^{-6}$ et $10^{-5}\,\mathrm{mol/L}$, comme prévu pour un pH compris entre cinq et six.
:::

:::osservazione{#confronto-ph titolo="Variation du pH et rapport des activités"}
Soit $a_1,a_2>0$ l’activité de deux solutions. Soustraire les deux valeurs de pH et utiliser le logarithme d’un quotient donne
$$
\begin{aligned}
\mathrm{pH}_2-\mathrm{pH}_1
&=-\log_{10}\left(\frac{a_2}{a_1}\right),\\[6pt]
\frac{a_2}{a_1}
&=10^{-(\mathrm{pH}_2-\mathrm{pH}_1)}.
\end{aligned}
$$
Si le pH passe de quatre à six, l’activité finale est le centième de l’activité initiale. Dans l’approximation de solution idéale diluée, le même rapport est à peu près le même pour les concentrations d’hydronium. Sur le graphique, la coordonnée horizontale est $z=\log_{10}\left(\dfrac{c}{c^\circ}\right)$. Chaque étape horizontale d’une unité correspond donc à un facteur de concentration de dix.

::grafico{f="-x" xmin=-8 xmax=0.8 ymin=0 ymax=8.7 nomi="z,pH" punti="-6,6;-4,4;-2,2" segmenti="-6,0,-6,6;-4,0,-4,4;-2,0,-2,2" legenda="\mathrm{pH}=-\log_{10}\left(\dfrac{c}{c^\circ}\right)" titolo="L’axe horizontal montre le logarithme de la concentration relative."}

:::

:::attenzione{titolo="Moyenne de valeurs de pH"}
La moyenne arithmétique des valeurs de pH diffère de la moyenne arithmétique des activités. Par exemple, les valeurs de pH de trois et de cinq correspondent aux activités des $10^{-3}$ et $10^{-5}$. Leur moyenne arithmétique est $5.05\cdot10^{-4}$, qui diffère de l’activité $10^{-4}$ correspondant à un pH de quatre. Le calcul du pH d’un mélange nécessite également des informations chimiques qui déterminent la concentration ou l’activité après mélange.
:::

:::esempio{titolo="Dilution à quantité de soluté constante"}
Dans un exercice idéalisé, une solution diluée d’un acide monoprotique fort est diluée de $20$ à $200\,\mathrm{mL}$ tandis que la quantité de soluté reste constante. Supposons une dissociation complète et une contribution négligeable de l’eau même après dilution. Comme le volume final est dix fois supérieur au volume initial, la concentration en hydronium tombe à un dixième de sa valeur initiale. Si le pH initial est de trois, nous obtenons
$$
\mathrm{pH}_{\mathrm f}\approx 3-\log_{10}\left(\frac1{10}\right)=4.
$$
Ici, les hypothèses sur la dissociation et l’eau nous permettent de trouver le facteur par lequel la concentration d’hydronium change directement du facteur de dilution. Dans d’autres exercices, le nouveau pH dépend également des équilibres chimiques, de sorte que le facteur de volume seul est insuffisant.
:::

## Intensité sonore et décibels

:::definizione{#decibel titolo="Niveau d’intensité sonore"}
Soit $I>0$ l’intensité sonore et $I_0>0$ l’intensité de référence, exprimée dans les mêmes unités. Le **niveau d’intensité sonore** est
$$
L=10\log_{10}\left(\frac{I}{I_0}\right)\,\mathrm{dB}.
$$
Lorsque $I$ est mesuré en $\mathrm{W/m^2}$, une référence conventionnelle est $I_0=10^{-12}\,\mathrm{W/m^2}$. Le rapport est sans dimension. Si $I=I_0$, le rapport est un et le niveau est zéro décibels. Si $I$ est en dessous de la référence, le niveau est négatif même si l’intensité est positive. Par exemple, $I=\dfrac{I_0}{10}$ correspond à $-10\,\mathrm{dB}$.
:::

:::esempio{titolo="Niveaux par rapport à la même référence"}
Soient $I_1$ et $I_2$ soient deux intensités et que $L_1=40\,\mathrm{dB}$ et $L_2=70\,\mathrm{dB}$ soient les niveaux mesurés par rapport au même $I_0$. La référence annule la différence des logarithmes. Cela donne
$$
\begin{aligned}
L_2-L_1
&=10\log_{10}\left(\frac{I_2}{I_1}\right)\,\mathrm{dB},\\[6pt]
30\,\mathrm{dB}
&=10\log_{10}\left(\frac{I_2}{I_1}\right)\,\mathrm{dB},\\[6pt]
\frac{I_2}{I_1}&=10^3.
\end{aligned}
$$
Une augmentation de trente décibels correspond donc à une augmentation de mille fois plus d’intensité. Si les niveaux étaient échangés, la différence serait négative et le rapport entre l’intensité finale et l’intensité initiale serait d’un millier.
:::

:::osservazione{#scala-sonora titolo="Échelle des rapports d’intensité"}
Poser $z=\log_{10}\left(\dfrac{I}{I_0}\right)$ donne un niveau en décibels de $10z$. Ainsi, deux intensités qui diffèrent par un facteur donné produisent la même différence de niveau, indépendamment des valeurs de départ. Passer de $I_0$ à $10I_0$ augmente le niveau de dix décibels. Passer de $100I_0$ à $1000I_0$ produit également une augmentation de dix décibels.

::grafico{f="10*x" xmin=-0.6 xmax=4.8 ymin=0 ymax=49 nomi="z,L (dB)" punti="0,0;1,10;2,20;3,30;4,40" segmenti="1,0,1,10;2,0,2,20;3,0,3,30;4,0,4,40" legenda="L=10z\,\mathrm{dB}" titolo="Lorsque z augmente d’une unité, l’intensité est multipliée par dix."}

:::

:::esempio{titolo="Ajout d’intensités"}
Supposons que deux sources incohérentes produisent chacune un niveau de $60\,\mathrm{dB}$ au point de mesure par rapport à la même référence. Dans ce modèle, les intensités s’ajoutent. Chacun est $I_0\,10^6$, donc l’intensité totale est $2I_0\,10^6$. Vu $\log_{10}2\approx0.301$, nous trouvons
$$
\begin{aligned}
L_{\mathrm{tot}}
&=10\log_{10}(2\cdot10^6)\,\mathrm{dB}\\[6pt]
&\approx 10(0.301+6)\,\mathrm{dB}\\[6pt]
&=63.01\,\mathrm{dB}.
\end{aligned}
$$
La contribution de la seconde source double l’intensité initiale et ajoute environ trois décibels. Les intensités s’ajoutent à l’hypothèse d’incohérence énoncée dans le problème.
:::

:::esempio{titolo="Distance et intensité sonore"}
Dans un modèle sans absorption ni réflexion, une source ponctuelle rayonne uniformément dans toutes les directions. L’intensité à la distance $r>0$ est proportionnelle à $\dfrac{1}{r^2}$. Si le point de mesure passe de $r_1$ à $r_2=2r_1$, le rapport des intensités est
$$
\begin{aligned}
\frac{I_2}{I_1}&=\left(\frac{r_1}{r_2}\right)^2=\frac14,\\[6pt]
\Delta L&=10\log_{10}\left(\frac14\right)\,\mathrm{dB}
=-20\log_{10}2\,\mathrm{dB}.
\end{aligned}
$$
Comme $\log_{10}2\approx0.301$, la diminution est d’environ $6.02\,\mathrm{dB}$. Le coefficient de vingt dans cette expression vient du carré de la distance. La formule originale pour le rapport d’intensité conserve le coefficient de dix.
:::

## Décroissance et demi-vie

:::definizione{#dimezzamento titolo="Demi-vie et décroissance exponentielle"}
Soit $N_0>0$ la quantité initiale, $t\ge0$ le temps écoulé et $k>0$ la constante de désintégration. Le modèle est $N(t)=N_0e^{-kt}$. La constante $k$ a des unités de temps inverse, donc le produit $kt$ est sans dimension. Le **demi-vie** $T_{\frac12}$ est le temps qu’il faut pour que la quantité tombe à la moitié de sa valeur. Prise du logarithme népérien du rapport $\dfrac{N(T_{\frac12})}{N_0}$ donne
$$
e^{-kT_{\frac12}}=\frac12,\qquad
T_{\frac12}=\frac{\ln 2}{k}.
$$
Le rapport $\dfrac{N(t+T_{\frac12})}{N(t)}=e^{-kT_{\frac12}}=\dfrac12$ est valable pour chaque $t\ge0$. La demi-vie est donc la même, même si nous commençons à chronométrer après l’instant initial.
:::

::::teorema{#frazione-residua titolo="Fraction restante après une durée donnée"}
Dans le modèle $N(t)=N_0e^{-kt}$, avec $N_0>0$, $k>0$ et la demi-vie $T_{\frac12}$, les valeurs suivantes sont retenues pour chaque $t\ge0$
$$
\frac{N(t)}{N_0}=\left(\frac12\right)^{\frac{t}{T_{\frac12}}}.
$$
Les comptes de l’exposant $\dfrac{t}{T_{\frac12}}$ se sont écoulés de moitié, y compris les demi-vies fractionnelles. Cette formule nous permet de résoudre un problème de désintégration directement à partir de $T_{\frac12}$, sans calculer $k$. Par exemple, avec $T_{\frac12}=4\,\mathrm h$, la fraction de la quantité initiale restant après $12\,\mathrm h$ est $\left(\dfrac12\right)^3=\dfrac18$, et après $2\,\mathrm h$, c’est $\left(\dfrac12\right)^{\frac12}=\dfrac{1}{\sqrt2}\approx0.71$.

:::dimostrazione
Express $k$ en termes de demi-vie et réécrire $e^{-kt}$ comme une puissance de la moitié. La relation $T_{\frac12}=\dfrac{\ln 2}{k}$ donne $k=\dfrac{\ln 2}{T_{\frac12}}$. Par conséquent
$$
\begin{aligned}
\frac{N(t)}{N_0}=e^{-kt}&=e^{-\frac{t}{T_{\frac12}}\ln 2}\\[6pt]
&=\left(e^{\ln 2}\right)^{-\frac{t}{T_{\frac12}}}\\[6pt]
&=2^{-\frac{t}{T_{\frac12}}}\\[6pt]
&=\left(\frac12\right)^{\frac{t}{T_{\frac12}}}.
\end{aligned}
$$
La deuxième étape utilise la règle pour une puissance élevé à une puissance. La troisième utilise l’égalité $e^{\ln 2}=2$, qui découle de la définition du logarithme népérien.
:::
::::

:::esempio{titolo="Quantité après intervalles de temps égaux"}
Avec une quantité initiale de $80\,\mathrm{mg}$ et une demi-vie de $3\,\mathrm{h}$, les quantités aux moments $0$, $3$, $6$ et $9\,\mathrm{h}$ sont respectivement $80$, $40$, $20$ et $10\,\mathrm{mg}$. Le montant perdu pendant chaque intervalle est la moitié du montant présent au début de l’exercice. Par conséquent, la perte absolue est de $40\,\mathrm{mg}$ dans le premier intervalle, de $20\,\mathrm{mg}$ dans le second et de $10\,\mathrm{mg}$ dans le troisième. Des intervalles égaux donnent des rapports égaux.

::grafico{curve="t,80*2^(-t/3),0,9.5" xmin=-0.4 xmax=9.5 ymin=0 ymax=94 nomi="t,N (mg)" punti="0,80;3,40;6,20;9,10" segmenti="3,0,3,40;6,0,6,20;9,0,9,10" legenda="N(t)=80\cdot2^{-\frac{t}{3\,\mathrm{h}}}\,\mathrm{mg}" titolo="Le temps t est exprimé en heures. Toutes les trois heures, la quantité restante est réduite de moitié."}

:::

:::esempio{titolo="Durée nécessaire pour atteindre une fraction donnée"}
Avec $T_{\frac12}=6\,\mathrm{h}$, le temps nécessaire pour que la quantité diminue à un cinquième de sa valeur initiale peut être trouvé à partir de
$$
\begin{aligned}
\left(\frac12\right)^{\frac{t}{6\,\mathrm{h}}}&=\frac15,\\[6pt]
-\frac{t}{6\,\mathrm{h}}\ln 2&=-\ln 5,\\[6pt]
t&=\frac{\ln 5}{\ln 2}\cdot6\,\mathrm{h}\approx13.93\,\mathrm{h}.
\end{aligned}
$$
Après deux demi-vies, un quart de la quantité initiale reste. Après trois, un huitième reste. Étant donné qu’un cinquième se situe entre un huitième et un quart, le temps calculé doit être compris entre douze et dix-huit heures.
:::

:::esempio{titolo="Déterminer la constante de décroissance à partir de deux mesures"}
Soit $N(2\,\mathrm{h})=90\,\mathrm{mg}$ et $N(6\,\mathrm{h})=30\,\mathrm{mg}$, et supposer la désintégration exponentielle. La division de la deuxième mesure par la première élimine l’inconnu $N_0$. Le temps à utiliser dans le rapport est l’intervalle entre les mesures, qui est de quatre heures. On a
$$
\begin{aligned}
e^{-k\cdot4\,\mathrm{h}}&=\frac{30}{90}=\frac13,\\[6pt]
k&=\frac{\ln 3}{4}\,\mathrm{h}^{-1},\\[6pt]
T_{\frac12}&=\frac{4\ln 2}{\ln 3}\,\mathrm{h}\approx2.52\,\mathrm{h}.
\end{aligned}
$$
La quantité tombe à un tiers de sa valeur en quatre heures, donc elle doit atteindre la moitié plus tôt. Après deux demi-vies, un quart resterait. Comme le tiers est supérieur au quart, deux demi-vies ensemble doivent durer plus de quatre heures.
:::

## Identification du modèle à partir d’un tableau

:::osservazione{#linearizzazione titolo="Rapports constants et graphique logarithmique"}
Si les mesures $Q(t)>0$ suivent $Q(t)=Q_0e^{\lambda t}$ avec $\lambda$ constant, alors
$$
\ln\left(\frac{Q(t)}{Q_0}\right)=\lambda t.
$$
Sur un graphique avec le temps sur l’axe horizontal et le logarithme du rapport sur l’axe vertical, le modèle donne donc une droite à travers l’origine. Sa pente $\lambda$ a des unités de temps inverse. Elle est positive lorsque la quantité augmente et négative quand elle diminue. Les mesures qui reposent sur une droite dans l’incertitude expérimentale sont compatibles avec cette loi sur l’intervalle observé.

La valeur numérique de la pente dépend de l’unité de temps. Par exemple, une pente de $-0.6\,\mathrm{h}^{-1}$ équivaut à $-0.01\,\mathrm{min}^{-1}$, car une heure contient soixante minutes. Après deux heures, le logarithme du rapport est $-0.6\cdot2=-1.2$. La même valeur est obtenue en multipliant $-0.01$ par cent vingt minutes.
:::

:::esempio{titolo="Distinguer différences et rapports"}
Dans le modèle A, les valeurs aux moments $0$, $1$ et $2$ sont $81$, $54$ et $36$. Les différences successives sont $-27$ et $-18$, alors que les deux rapports sont $\dfrac23$. Un modèle à facteur constant compatible avec ces trois points de données prédit $24$ au moment $3$. Dans le modèle B, les valeurs en même temps sont $81$, $66$ et $51$. Les deux différences sont de $-15$, alors que les ratios sont différents. Un modèle de différence constante prédit donc $36$ au moment $3$.

::grafico{f="81*(2/3)^x;81-15*x" xmin=-0.4 xmax=3.6 ymin=0 ymax=95 punti="0,81;1,54;2,36;3,24;1,66;2,51;3,36" legenda="y=81\left(\dfrac23\right)^x;y=81-15x" titolo="Pour des mesures également espacées, la courbe donne des rapports constants et la droite donne des différences constantes."}

Les deux modèles commencent à la même valeur, et les deux décrivent une diminution sur l’intervalle considéré. La valeur initiale et la direction du changement sont donc insuffisantes pour distinguer les deux lois. La comparaison des rapports et des différences tient également compte de la distance entre les mesures.
:::

:::esempio{titolo="Pente entre des mesures prises à intervalles inégaux"}
Trois mesures positives d’une quantité sont $4$, $12$ et $108$ à des moments de zéro, une heure et trois heures, respectivement. Les intervalles de temps sont de une et deux heures, donc les rapports consécutifs ne doivent pas être d’accord. Pour les comparer, calculez le changement de logarithme par unité de temps.
$$
\begin{aligned}
\lambda_1&=\frac{\ln\left(\frac{12}{4}\right)}{1\,\mathrm h}=\ln 3\,\mathrm h^{-1},\\[6pt]
\lambda_2&=\frac{\ln\left(\frac{108}{12}\right)}{2\,\mathrm h}=\frac{\ln 9}{2}\,\mathrm h^{-1}=\ln 3\,\mathrm h^{-1}.
\end{aligned}
$$
Les pentes sont égales. Les mesures sont conformes à un modèle dans lequel la quantité triple chaque heure. Le deuxième intervalle dure deux heures, donc le facteur est neuf. La comparaison directe des rapports attribuerait à tort l’effet des différentes longueurs d’intervalles à un changement de taux.
:::

:::osservazione{titolo="Comparaison avec une mesure ultérieure"}
Une pente estimée à partir de deux points donne un modèle qui passe par les deux. Une troisième mesure nous permet de vérifier la prédiction. Dans le modèle de l’exemple, la mesure prévue à deux heures est $36$. Si la mesure observée était $27$ avec une incertitude d’une unité, l’écart serait trop grand pour être attribué à cette incertitude. La droite sur le graphique logarithmique permet donc de comparer plusieurs mesures à une seule vitesse.
:::
