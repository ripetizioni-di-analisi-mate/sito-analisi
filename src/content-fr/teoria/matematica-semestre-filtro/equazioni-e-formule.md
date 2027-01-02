---
titolo: "Résolution d’équations et transformation de formules"
sommario: "Résoudre des équations et des systèmes, isoler une grandeur dans une formule de physique et vérifier que les résultats satisfont aux conditions du problème."
---

## Égalités et opérations qui préservent l’équivalence

:::definizione{#equivalenza titolo="Équation et ensemble des solutions"}
Une **équation** exprime l’égalité de deux expressions appelées ses *membres*. Les expressions dépendent d’une grandeur à déterminer. La lettre $x$ désigne l’**inconnue**. Une solution est une valeur admissible de $x$ qui rend les deux membres égaux lorsqu’on la substitue à l’inconnue. Deux équations sont équivalentes sur un domaine donné s’ils ont la même solution définie sur ce domaine. L’équivalence nous permet de remplacer une équation par une équation qui est plus facile à utiliser.
:::

::::teorema{#trasformazioni-equivalenti titolo="Opérations réversibles sur les deux membres"}
Sur un domaine où toutes les expressions sont définies, ajouter la même expression aux deux côtés ou la soustraire des deux côtés produit une équation équivalente. Il en va de même si les deux membres sont multipliés ou divisés par une expression qui n’est pas nulle dans tout le domaine. La première propriété nous permet de collecter les termes contenant l’inconnu d’un côté. La seconde permet d’isoler les dénominateurs inconnus ou clairs.

:::dimostrazione
Pour établir l’équivalence, appliquer l’opération inverse. Si $L$ et $R$ indiquent les deux côtés et que $u$ est défini sur le domaine, alors $L=R$ implique $L+u=R+u$. La soustraction de $u$ de la deuxième égalité récupère la première. Si $k\ne0$ dans tout le domaine, $L=R$ implique $kL=kR$. La division par $k$ récupère l’égalité originale. Pour la soustraction et la division, le même raisonnement s’applique aux opérations en ordre inverse.
:::
::::

:::esempio{titolo="Deux expressions de même valeur"}
Pour résoudre $4x+2=2x+8$, d’abord soustrayez $2x$ des deux côtés. Le terme contenant l’inconnu reste à gauche. Puis, soustrayez $2$ des deux côtés et divisez par le coefficient restant.
$$
\begin{aligned}
4x+2&=2x+8 \\[6pt]
2x+2&=8 \\[6pt]
2x&=6 \\[6pt]
x&=3 .
\end{aligned}
$$
À $x=3$, les deux membres sont égaux à $14$. Dans le plan de coordonnées, les graphiques des deux côtés sont des droites droites. Leur intersection a une coordonnée horizontale $3$ et une coordonnée verticale $14$, de sorte que la coordonnée horizontale de l’intersection est la solution de l’équation.

::grafico{f="4*x+2;2*x+8" xmin=-1 xmax=4 ymin=-2 ymax=18 punti="3,14,pieno" segmenti="3,0,3,14;0,14,3,14" titolo="Les deux membres sont égaux à $14$ lorsque $x=3$"}

:::

:::attenzione{titolo="Multiplication par un facteur qui peut s’annuler"}
$x=2$ implique $x(x-1)=2(x-1)$. La deuxième équation est également satisfaite lorsque $x=1$, car les deux côtés deviennent zéro. La multiplication par $x-1$ ne préserve donc l’équivalence que sur le domaine $x\ne1$.
:::

:::osservazione{titolo="Différence entre les deux membres"}
Pour tester une solution candidate, calculez la **résiduel** $L-R$, la différence entre les côtés gauche et droit. Pour l’équation $4x+2=2x+8$, le résidu est $2x-6$. À $x=2$, il est $-2$, donc le côté gauche est inférieur à la droite. À $x=4$, c’est $2$, donc le côté gauche est plus grand. À $x=3$, le résidu est nul. L’écriture d’une équation dans la forme $L-R=0$ nous permet de trouver les zéros d’une seule expression. Dans les demandes, les deux parties et leur différence sont exprimées dans les mêmes unités.
:::

## Équations du premier degré

:::definizione{#equazioni-lineari titolo="Coefficient de l’inconnue et terme constant"}
Après avoir étendu les produits et collecté des termes semblables, une équation linéaire dans $x$ peut être écrite comme $ax=b$. Le nombre $a$ est le coefficient de $x$, et $b$ est le terme constant. Lorsque $a\ne0$, l’équation a le degré 1. La valeur de $a$ détermine si nous pouvons diviser par le coefficient.

- Si $a\ne0$, divisez par $a$ pour obtenir la solution unique $x=\dfrac{b}{a}$.
- Si $a=0$ et $b=0$, l’égalité est garantie pour chaque $x$ dans le domaine. C’est une identité sur ce domaine.
- Si $a=0$ et $b\ne0$, l’égalité est fausse pour chaque $x$. La solution est vide.

Ces trois cas s’appliquent également lorsque les coefficients dépendent d’un paramètre, une quantité dont la valeur varie d’un problème à l’autre.
:::

:::esempio{titolo="Inconnue dans les deux membres"}
Pour résoudre $3(2x-1)=4x+9$, étendre le produit à gauche. Le facteur $3$ multiplie à la fois $2x$ et $-1$. Puis soustraire $4x$ des deux côtés et ajouter $3$ des deux côtés.
$$
\begin{aligned}
6x-3&=4x+9 \\[6pt]
2x-3&=9 \\[6pt]
2x&=12 \\[6pt]
x&=6 .
\end{aligned}
$$
Le coefficient restant est $2$, donc la division donne une seule valeur. À $x=6$, le côté gauche est égal à $3\cdot11=33$ et le côté droit est égal à $24+9=33$.
:::

:::esempio{titolo="Équation à paramètre"}
Considérer $k(x+1)=3x+k$, où $k$ est un nombre réel fixe. Étendre le produit et soustraire $k$ des deux côtés. Puis, collectez les termes en $x$.
$$
\begin{aligned}
kx+k&=3x+k \\[6pt]
(k-3)x&=0 .
\end{aligned}
$$
Lorsque $k\ne3$, le coefficient est non nul, la seule solution est donc $x=0$. Lorsque $k=3$, les deux côtés de la deuxième équation sont égaux à zéro pour chaque $x$. La formule $x=\dfrac{0}{k-3}$ ne s’applique que dans le premier cas.
:::

:::esempio{titolo="Déformation d’un ressort sous une charge initiale"}
Dans un modèle linéaire, la force mesurée est $F=F_0+kx$. La valeur donnée $F_0=5\,\mathrm{N}$ est la force à la déformation zéro, et $k=40\,\mathrm{N/m}$ est la constante du ressort. Pour une force mesurée de $25\,\mathrm{N}$, trouver la déformation $x$. La soustraction de la force initiale donne d’abord la partie proportionnelle à $x$.
$$
\begin{aligned}
kx&=F-F_0=20\,\mathrm{N} \\[6pt]
x&=\frac{20\,\mathrm{N}}{40\,\mathrm{N/m}}
  =0.5\,\mathrm{m}.
\end{aligned}
$$
Le terme $F_0$ est exprimé en newtons, donc il peut être soustrait de $F$. Substituer $x$ à la formule donne $5+40\cdot0.5=25$ newtons, tel que mesuré.
:::

## Transformation des formules et utilisation des unités

:::definizione{#inverse titolo="Exprimer une grandeur en fonction des autres"}
Une **formule réaménagée** exprime une quantité dans une relation en termes des autres. La quantité que nous voulons est l’inconnu, et les autres sont donnés. Par exemple, $\rho=\dfrac{m}{V}$ définit la masse volumique $\rho$ d’un échantillon avec la masse $m$ et le volume $V>0$. Le multipliage par $V$ donne la masse, $m=\rho V$. Si $\rho>0$, diviser cette dernière égalité par $\rho$, c’est $V=\dfrac{m}{\rho}$. Ainsi, la même relation permet de calculer l’une des trois quantités, selon les deux qui sont connues.
:::

:::esempio{titolo="Volume d’un échantillon"}
Un échantillon a une masse $20\,\mathrm{g}$ et une masse volumique $4\,\mathrm{g/cm^3}$. Déterminer son volume. Puisque la masse volumique est positive, nous pouvons utiliser la formule réaménagée pour $V$.
$$
\begin{aligned}
V&=\frac{m}{\rho} \\[6pt]
&=\frac{20\,\mathrm{g}}{4\,\mathrm{g/cm^3}} \\[6pt]
&=5\,\mathrm{cm^3}.
\end{aligned}
$$
Dans le quotient, les unités de masse s’annulent, laissant l’unité de volume. Pour vérifier le résultat, recalculer la masse en utilisant $m=\rho V$. Cela donne la valeur originale, $20\,\mathrm{g}$.

::grafico{f="4*x;20" xmin=0 xmax=8 ymin=0 ymax=31 nomi="V,m" legenda="m=4V;m=20" punti="5,20,pieno" segmenti="5,0,5,20" titolo="Avec $V$ en $\mathrm{cm^3}$ et $m$ en $\mathrm{g}$, le niveau $20\,\mathrm{g}$ correspond au volume $5\,\mathrm{cm^3}$"}

:::

:::esempio{titolo="Pression et force sur une surface"}
Une surface plane subit une pression uniforme $p=8\,\mathrm{kPa}$ à partir d’une force normale de norme $F$. La surface a une surface $A=250\,\mathrm{cm^2}$. Comme $p=\dfrac{F}{A}$ et $A>0$, le nombre de fois multiplié par l’aire donne $F=pA$. Pour exprimer le résultat en newtons, convertissez la pression en pascals et l’aire en mètres carrés.
$$
\begin{aligned}
p&=8\,000\,\mathrm{Pa} \\[6pt]
A&=250\cdot10^{-4}\,\mathrm{m^2}
   =0.025\,\mathrm{m^2} \\[6pt]
F&=8\,000\,\mathrm{Pa}\cdot0.025\,\mathrm{m^2}
   =200\,\mathrm{N}.
\end{aligned}
$$
La conversion de la surface utilise $10^{-4}$ parce que le rapport centimètres-mètres doit être carré. Pascals fois mètres carrés donne des newtons, comme prévu pour une force.
:::

:::osservazione{titolo="Vérification de l’homogénéité d’une formule après transformation"}
Les expressions $V=\dfrac{m}{\rho}$ et $V=m\rho$ donnent différentes unités. Si $m$ est en grammes et $\rho$ en grammes par centimètre cube, le produit a des unités de $\mathrm{g^2/cm^3}$, qui sont incompatibles avec le volume. Le quotient a des unités de $\mathrm{cm^3}$. La vérification des dimensions révèle donc qu’un produit et un quotient ont été échangés. Substituer les valeurs dans la relation originale contrôle également les facteurs numériques, qui peuvent changer sans affecter les unités.
:::

:::esempio{titolo="Quantité de matière déduite de la loi des gaz"}
Pour un gaz idéal, $pV=nRT$ indique la pression $p$, le volume $V$, la quantité de la substance $n$ et la température absolue $T$. Nous utilisons la valeur approximative $R=8.31\,\mathrm{J/(mol\,K)}$ pour la constante de gaz. Pour trouver $n$ quand $T>0$, nous pouvons diviser par le produit $RT$ parce qu’il est positif. Avec $p=83.1\,\mathrm{kPa}$, $V=0.030\,\mathrm{m^3}$ et $T=300\,\mathrm{K}$, nous obtenons
$$
\begin{aligned}
n&=\frac{pV}{RT} \\[6pt]
&=\frac{83\,100\cdot0.030\,\mathrm{J}}
        {8.31\cdot300\,\mathrm{J/mol}} \\[6pt]
&=1.0\,\mathrm{mol}.
\end{aligned}
$$
Le produit $pV$ a la dimension d’une énergie car le produit d’un pascal par un mètre cube vaut un joule. Le produit $RT$ est mesuré en joules par mole. Leur rapport a donc l’unité requise.
:::

## Produits et dénominateurs

:::osservazione{#parentesi titolo="Distributivité et dénominateurs communs"}
Pour étendre un produit, appliquer la propriété distributive à chaque terme de la somme. Par exemple, $-3(x-2)=-3x+6$, parce que $-3$ multiplie également $-2$. Dans une équation avec des fractions, déterminez d’abord le domaine, puis multipliez les deux côtés par un dénominateur commun. Le facteur choisi multiplie également les termes écrits sans fraction. Si les dénominateurs dépendent de $x$, les valeurs exclues du domaine restent exclues après simplification.
:::

:::esempio{titolo="Fractions avec dénominateurs numériques"}
Dans l’équation $\dfrac{x-2}{4}+\dfrac{x+1}{6}=3$, le nombre $12$ est un multiple commun de $4$ et $6$. Multiplier les deux côtés par $12$ donne une équation sans dénominateurs.
$$
\begin{aligned}
3(x-2)+2(x+1)&=36 \\[6pt]
3x-6+2x+2&=36 \\[6pt]
5x-4&=36 \\[6pt]
x&=8 .
\end{aligned}
$$
À $x=8$, les deux termes sont égaux à $\dfrac{3}{2}$, leur somme étant donc $3$. Le dénominateur commun est un nombre non nul, et l’équation est définie pour chaque $x$ réel.
:::

:::esempio{titolo="Facteur commun et valeur interdite"}
Dans l’équation $\dfrac{x^2-1}{x+1}=x-1$, le côté gauche est défini pour $x\ne-1$. Pour ces valeurs, le numérateur est facteur et le facteur $x+1$ est annulé.
$$
\frac{(x-1)(x+1)}{x+1}=x-1 .
$$
L’équation tient donc pour tous les nombres réels, sauf $-1$. À $x=-1$, le côté droit est égal à $-2$, alors que le côté gauche n’est pas défini. Le cercle ouvert distingue le graphique du quotient de la droite représentant son expression simplifiée.

::grafico{f="(x^2-1)/(x+1)" xmin=-4 xmax=4 ymin=-6 ymax=5 punti="-1,-2,vuoto" titolo="Le quotient est égal à $x-1$ où qu’il soit défini. Le point $(-1,-2)$ est exclu"}

:::

:::attenzione{titolo="Équation simplifiée et domaine initial"}
Pour résoudre $\dfrac{x+2}{x-1}=\dfrac{3}{x-1}$, requirez $x\ne1$ et multipliez par $x-1$. La nouvelle équation donne $x+2=3$, donc le seul candidat est $x=1$. Puisque le dénominateur initial est zéro à ce point, l’équation **n’a pas de solutions**. Le calcul après multiplication doit être interprété sur le domaine d’origine.
:::

:::esempio{titolo="Deux facteurs au dénominateur commun"}
Dans l’équation
$$
\frac{2}{x-1}+\frac{3}{x+1}=\frac{x+4}{x^2-1}
$$
le domaine exclut $x=1$ et $x=-1$. Comme $x^2-1=(x-1)(x+1)$, nous pouvons utiliser $x^2-1$ comme dénominateur commun pour les trois termes.
$$
\begin{aligned}
2(x+1)+3(x-1)&=x+4 \\[6pt]
5x-1&=x+4 \\[6pt]
4x&=5 .
\end{aligned}
$$
La solution est $x=\dfrac54$, qui appartient au domaine. Le facteur laissé dans le premier terme est $x+1$, puisque le dénominateur de ce terme contenait déjà $x-1$. Au deuxième terme, le facteur restant est $x-1$. Le terme à droite avait déjà le dénominateur commun complet, donc seul son numérateur reste.
:::

## Formules comportant des différences et des signes

:::definizione{#variazioni titolo="Valeur initiale, valeur finale et variation"}
La variation d’une quantité est sa valeur finale moins sa valeur initiale. Dans l’équation de calorimétrie $Q=mc(T_f-T_i)$, $T_f$ et $T_i$ sont les températures finales et initiales, $m$ est la masse, $c$ est la capacité thermique spécifique, et $Q$ est la chaleur échangée par l’échantillon. Nous supposons que $m>0$ et prenons $c>0$ pour être constants sur l’intervalle, sans changement de phase. Dans ce modèle, $Q$ est positif lorsque l’échantillon absorbe la chaleur et négatif lorsqu’il libère la chaleur. Comme $mc>0$, $Q$ a le même signe que la variation de température.
:::

:::esempio{titolo="Température finale après refroidissement"}
Un échantillon à $22\,^\circ\mathrm{C}$ libère $360\,\mathrm{J}$ et a une capacité thermique $mc=120\,\mathrm{J/K}$. D’abord diviser par $mc$ pour trouver le changement de température. Ajouter ensuite la température initiale.
$$
\begin{aligned}
T_f-T_i&=\frac{Q}{mc} \\[6pt]
&=\frac{-360\,\mathrm{J}}{120\,\mathrm{J/K}}
=-3\,\mathrm{K}.
\end{aligned}
$$
Un changement de $-3\,\mathrm{K}$ correspond à un changement de $-3\,^\circ\mathrm{C}$. La température finale est donc $19\,^\circ\mathrm{C}$. Dans le graphique, $d$ indique la valeur numérique de la différence $T_f-T_i$ en kelvins. Pour $d<0$, la chaleur échangée $Q$ est également négative.

::grafico{f="120*x" xmin=-4 xmax=4 ymin=-450 ymax=450 nomi="d,Q" legenda="Q=120d" punti="-3,-360,pieno" titolo="Un changement de $d=-3$ dans $\mathrm{K}$ correspond à $Q=-360\,\mathrm{J}$"}

:::

:::esempio{titolo="Retrouver la température initiale à partir de la température finale"}
Un échantillon avec une capacité thermique $mc=120\,\mathrm{J/K}$ atteint une température finale de $27\,^\circ\mathrm{C}$ après avoir absorbé $600\,\mathrm{J}$. La résolution de la relation $T_f-T_i=\dfrac{Q}{mc}$ pour $T_i$ donne
$$
T_i=T_f-\frac{Q}{mc}.
$$
Le quotient est $5\,\mathrm{K}$, donc la température initiale est $22\,^\circ\mathrm{C}$. Si $Q$ est positif, la température finale dépasse la température initiale. Cette comparaison vérifie le signe moins dans la formule réaménagée.
:::

:::osservazione{titolo="Conditions de détection de la masse"}
Si la masse $m$ est l’inconnue dans l’équation de calorimétrie, nous ne pouvons diviser par $c(T_f-T_i)$ que lorsque ce produit n’est pas zéro. Par exemple, un échantillon libère $900\,\mathrm{J}$ et sa température diminue de $5\,\mathrm{K}$. Si $c=600\,\mathrm{J/(kg\,K)}$, la masse est
$$
m=\frac{-900\,\mathrm{J}}{600\,\mathrm{J/(kg\,K)}\cdot(-5\,\mathrm{K})}
 =0.3\,\mathrm{kg}.
$$
Le rapport est positif parce que la chaleur et la température changent avec le même signe. Si la variation de température est nulle, la formule donne $Q=0$ pour chaque masse positive. Dans ce cas, chaque masse admissible satisfait à l’égalité lorsque $Q=0$. Si la valeur mesurée est $Q\ne0$, aucune masse ne satisfait au modèle avec ces données.
:::

## Équations du second degré et racines

::::teorema{#quadratiche titolo="Discriminant et formule de résolution"}
Soit les $a$, $b$ et $c$ être des nombres réels avec $a\ne0$. Pour l’équation $ax^2+bx+c=0$, définir le discriminant $\Delta=b^2-4ac$. Si $\Delta$ est non négatif, les solutions réelles sont données par
$$
x=\frac{-b\pm\sqrt{\Delta}}{2a}.
$$
Pour $\Delta>0$, il y a deux racines distinctes. Pour $\Delta=0$, les deux expressions coïncident et donnent une solution unique, appelée une double racine. Pour $\Delta<0$, la solution réelle est vide. Le discriminant nous dit donc combien de solutions il y a avant des calculer.

:::dimostrazione
Réécrire l’équation de façon à ce que son côté gauche soit carré. Multiplier par $4a$ et réorganiser les termes donne
$$
4a^2x^2+4abx=-4ac.
$$
L’ajout de $b^2$ aux deux côtés donne $(2ax+b)^2=b^2-4ac=\Delta$. Le carré d’un nombre réel est non négatif. Pour $\Delta\ge0$, nous avons $2ax+b=\pm\sqrt{\Delta}$, et nous pouvons diviser par $2a$ parce que $a\ne0$.
:::
::::

::::teorema{#annullamento-prodotto titolo="Règle du produit nul"}
Soit les $A$ et $B$ être des nombres réels. Le produit $AB$ est nul si et seulement si au moins un facteur est nul. Si le côté gauche d’une équation est écrit comme produit de facteurs linéaires et que le côté droit est nul, l’équation se réduit donc à une équation linéaire pour chaque facteur. Par exemple, $(x+5)(x-4)=0$ est équivalent à $x+5=0$ ou $x-4=0$, de sorte que les solutions sont $-5$ et $4$.

:::dimostrazione
Si $A=0$ ou $B=0$, le produit $AB$ est zéro car tout nombre multiplié par zéro donne zéro. À l’inverse, supposons que $AB=0$ et $A\ne0$. Comme $A\ne0$, la réciproque $\dfrac{1}{A}$ existe, et nous pouvons multiplier les deux côtés de $AB=0$ par elle. Cela donne $B=\dfrac{1}{A}\cdot0=0$, donc si le premier facteur est non nul, le second doit être zéro.
:::
::::

:::attenzione{titolo="Produit égal à un nombre non nul"}
La propriété ne s’applique qu’aux produits égaux à zéro. Dans l’équation $(x-1)(x-3)=3$, le fait de définir un facteur à la fois égal à $3$ donnerait $x=4$ et $x=6$. À $x=6$, le côté gauche est égal à $5\cdot3=15$, donc $6$ n’est pas une solution. Au lieu de cela, étendez le produit et déplacez $3$ sur le côté gauche.
$$
\begin{aligned}
x^2-4x+3-3&=0 \\[6pt]
x(x-4)&=0 .
\end{aligned}
$$
Les solutions sont $0$ et $4$. Pour les deux, le côté gauche original est égal à $3$.
:::

:::esempio{titolo="Deux racines sur une même parabole"}
Pour $x^2-5x+6=0$, nous avons $\Delta=(-5)^2-4\cdot1\cdot6=1$. La formule donne
$$
x_1=\frac{5-1}{2}=2,\qquad x_2=\frac{5+1}{2}=3 .
$$
Comme $(x-2)(x-3)=x^2-5x+6$, les mêmes valeurs peuvent être obtenues en fixant chaque facteur égal à zéro. Sur le graphique, les deux racines sont les coordonnées horizontales des points où la parabole rencontre l’axe $x$.

::grafico{f="x^2-5*x+6" xmin=0 xmax=5 ymin=-1 ymax=5 punti="2,0,pieno;3,0,pieno" titolo="La parabole a deux zéros, à $x=2$ et $x=3$"}

:::

:::attenzione{titolo="Racines carrées et recherche d’une grandeur élevée au carré"}
Le symbole $\sqrt{9}$ désigne $3$. L’équation $u^2=9$ a les deux solutions $u=3$ et $u=-3$, car le carré de chacune est $9$. Dans la formule $E_c=\dfrac12mv^2$, si $m>0$, $E_c\ge0$ et $v$ indiquent la *norme* de la vitesse, nous utilisons $v=\sqrt{\dfrac{2E_c}{m}}$. Avec $m=2\,\mathrm{kg}$ et $E_c=16\,\mathrm{J}$, la vitesse est $4\,\mathrm{m/s}$. La même énergie serait obtenue d’une composante de vitesse de $-4\,\mathrm{m/s}$ pour un mouvement linéaire le long d’un axe avec une direction positive spécifiée.
:::

:::esempio{titolo="Racine double et absence de racines réelles"}
Le trinôme $x^2-4x+4$ est le carré $(x-2)^2$. Il est zéro seulement à $x=2$, et son discriminant est en effet $16-16=0$. L’ajout de $1$ au terme constant donne l’équation
$$
(x-2)^2+1=0 .
$$
Pour chaque $x$, le côté gauche est au moins $1$, donc la solution est vide. Le discriminant du trinôme $x^2-4x+5$ est $16-20=-4$, en accord avec ce résultat. Dans les deux exemples, le minimum se produit à la même valeur $x=2$. Son ordonnée passe de zéro à un.
:::

## Systèmes de deux équations

:::definizione{#sistemi titolo="Conditions à satisfaire simultanément"}
Une solution de **système** de deux équations dans $x$ et $y$ est une paire ordonnée $(x,y)$ qui satisfait les deux. Dans la méthode de substitution, résoudre une équation pour l’un ou l’autre inconnu en termes de l’autre, puis utiliser cette expression dans la deuxième équation. Dans la méthode d’élimination, combiner les équations pour faire le coefficient d’un zéro inconnu. Garder la première équation et remplacer la seconde par la seconde moins un multiple de la première est une opération réversible. L’ajout du même multiple récupère l’équation originale.
:::

:::esempio{titolo="Élimination et intersection de deux droites"}
Résoudre le système
$$
\begin{cases}
x+y=7,\\
2x+y=10.
\end{cases}
$$
Gardez la première équation et soustraire son côté gauche du côté gauche de la seconde. Soustraire également les côtés droit correspondants. Cela donne $x=10-7=3$, donc $y=7-3=4$. La paire satisfait les parités $3+4=7$ et $2\cdot3+4=10$. Dans la figure, chaque droite se compose des paires qui satisfont à son équation. Le point $(3,4)$ se trouve sur les deux droites.

::grafico{f="7-x;10-2*x" xmin=-1 xmax=7 ymin=-2 ymax=12 punti="3,4,pieno" segmenti="3,0,3,4;0,4,3,4" titolo="L’intersection des droites donne la paire $(3,4)$"}

:::

:::esempio{titolo="Bilans de volume et de soluté"}
Deux solutions contenant le même soluté à des concentrations de $3\,\mathrm{g/L}$ et $9\,\mathrm{g/L}$ sont mélangées. Supposons que les volumes sont additifs et qu’aucun soluté n’est perdu. Le volume final est $0.8\,\mathrm{L}$ et la concentration finale est $6\,\mathrm{g/L}$, de sorte que la masse finale du soluté est $4.8\,\mathrm{g}$. Soient $x$ et $y$ soient les valeurs numériques des deux volumes en litres. Les deux soldes sont
$$
\begin{cases}
x+y=0.8,\\
3x+9y=4.8.
\end{cases}
$$
La soustraction de la première équation de la seconde donne $6y=4.8-2.4=2.4$. Ainsi, $y=0.4$ et $x=0.8-0.4=0.4$. Les deux volumes sont positifs, et la masse du soluté est de $3\cdot0.4+9\cdot0.4=4.8$ grammes.
:::

:::osservazione{titolo="Cohérence des données et droites parallèles"}
Si deux équations représentent des droites entres les deux, leur intersection donne une seule paire ordonnée. Les droites coïncidables donnent toutes les paires sur la même droite. Des droites parallèles distinctes donnent une solution vide. Par exemple, $x+y=5$ et $2x+2y=10$ expriment la même contrainte, car la seconde est deux fois la première. Si le côté droit de la deuxième équation est $12$, divisé par $2$, il donne $x+y=6$. Aucune paire ne peut avoir à la fois la somme $5$ et la somme $6$.
:::

:::osservazione{titolo="Concentrations possibles dans un mélange"}
Soit $C_1<C_2$ les concentrations des deux solutions initiales, $V_1$ et $V_2$ leurs volumes non négatifs, et $V=V_1+V_2>0$ le volume final. Si le soluté est conservé, la concentration finale $C$ satisfait $C_1V_1+C_2V_2=CV$. Substituer $V_1=V-V_2$ donne
$$
V_2=\frac{C-C_1}{C_2-C_1}\,V .
$$
Puisque $V_2$ se situe entre zéro et $V$, le rapport qui multiplie la différence de concentration se situe entre zéro et un. $C$ doit donc se trouver entre $C_1$ et $C_2$. Si les deux volumes sont positifs, la concentration finale se situe strictement entre les concentrations initiales. Si les concentrations initiales sont égales, le bilan soluté est le bilan en volume multiplié par leur concentration commune. Dans ce cas, les deux soldes déterminent le total, mais laissent les volumes individuels indéterminés, à condition que la concentration finale ait cette même valeur.
:::

:::esempio{titolo="Étalonnage à partir de deux mesures"}
La tension $U$ mesurée par un capteur sur une certaine image de température suit le modèle $U=aT+b$. Ici, $T$ et $U$ indiquent les valeurs numériques en degrés Celsius et volts, respectivement. À $20\,^\circ\mathrm{C}$, la lecture est $0.7\,\mathrm{V}$, et à $30\,^\circ\mathrm{C}$, c’est $0.9\,\mathrm{V}$. Ces deux mesures exigent que
$$
\begin{cases}
20a+b=0.7,\\
30a+b=0.9 .
\end{cases}
$$
La soustraction de la première équation de la seconde donne $10a=0.2$, donc $a=0.02$. La première équation donne alors $b=0.3$. Dans l’image d’étalonnage, à $T=23$, le modèle donne $U=0.02\cdot23+0.3=0.76$ ou $0.76\,\mathrm{V}$. La seconde mesure permet de distinguer le coefficient $a$ du terme constant $b$.
:::

## Domaine de définition et solutions physiquement admissibles

:::attenzione{#condizioni titolo="Conditions mathématiques et contraintes du modèle"}
Le domaine mathématique est constitué des valeurs pour lesquelles les expressions sont définies. Un dénominateur doit être non nul, et le radicande d’une racine carrée réelle doit être non négatif. Le modèle peut imposer d’autres conditions. Par exemple, un volume de liquide peut être limité par la capacité du conteneur, et le temps écoulé est supérieur ou égal à zéro. La résolution de l’équation et l’imposition de ces contraintes sont deux étapes distinctes.

Une opération qui n’est pas réversible peut introduire des candidats supplémentaires. Par exemple, le passage au carré des deux membres de $\sqrt{x+5}=x-1$ donne $x^2-3x-4=0$, donc $x=4$ ou $x=-1$. À $x=-1$, le côté gauche est égal à $2$ et le côté droit est égal à $-2$, de sorte que cette valeur est exclue. À $x=4$, les deux membres sont égaux à $3$. Dans ce cas, la condition $x-1\ge0$ aurait exclu $-1$ avant le calcul.
:::

:::richiamo{titolo="Règle du produit nul"}
Si $A$ et $B$ sont des nombres réels, alors $AB=0$ si et seulement si $A=0$ ou $B=0$.
:::

::::teorema{#quadrato-membri titolo="Élévation au carré de deux membres positifs ou nuls"}
Soient $L$ et $R$ deux nombres réels non négatifs. Ensuite, $L=R$ si et seulement si $L^2=R^2$. Ainsi, dans une équation impliquant une racine carrée, comme $\sqrt{x+5}=x-1$, les deux côtés doivent être non négatifs. Pour les valeurs correspondant à cette condition, le passage au carré donne une équation équivalente et ne présente aucun candidat supplémentaire.

:::dimostrazione
Si $L=R$, les carrés des deux nombres sont d’accord, donc $L^2=R^2$. À l’inverse, $L^2=R^2$ implique $L^2-R^2=0$, ou équivalent $(L-R)(L+R)=0$. Par la propriété de zéro produit, $L-R=0$ ou $L+R=0$. Dans le deuxième cas, la somme de deux nombres non négatifs est zéro, donc $L=R=0$. Dans les deux cas, $L=R$ est donc retenu.
:::
::::

:::esempio{titolo="Condition sur le membre de droite"}
Dans l’équation $\sqrt{x+5}=x-1$, le côté gauche est non négatif partout où il est défini. La condition $x-1\ge0$ rend également le côté droit non négatif et implique $x+5\ge6>0$, donc nous travaillons avec $x\ge1$. Dans cette région, l’équation est équivalente à $x+5=(x-1)^2$, ou $x^2-3x-4=0$. Parmi les deux racines $4$ et $-1$, seul $4$ satisfait $x\ge1$. Sans cette condition, la valeur $-1$ satisfait $L^2=R^2$ avec $L=2$ et $R=-2$, et le théorème ne s’applique pas parce que $R<0$.

::grafico{f="sqrt(x+5);x-1" xmin=-6 xmax=7 ymin=-4 ymax=6 punti="4,3,pieno;-1,2,vuoto;-1,-2,vuoto" segmenti="-1,-2,-1,2" titolo="Les courbes $y=\sqrt{x+5}$ et $y=x-1$ ne se rencontrent qu’à $(4,3)$. À $x=-1$, les deux membres sont égaux à $2$ et $-2$"}

:::

:::esempio{titolo="Temps de chute jusqu’au sol"}
Dans un modèle de mouvement vertical, la valeur numérique de la hauteur en mètres est $h(t)=8+6t-2t^2$, où $t$ est la valeur numérique du temps écoulé en secondes. Le modèle décrit le mouvement depuis le lancement jusqu’au premier contact avec le sol, donc nous cherchons une valeur $t\ge0$ avec $h(t)=0$. Diviser l’équation par $-2$ et factoriser le polynôme donne
$$
\begin{aligned}
t^2-3t-4&=0 \\[6pt]
(t-4)(t+1)&=0.
\end{aligned}
$$
Les racines algébriques sont $4$ et $-1$. Seul $4$ satisfait à la condition dans le temps écoulé. L’objet frappe donc le sol $4\,\mathrm{s}$ après le lancement. L’autre intersection appartient à une extension algébrique du graphique.

::grafico{f="8+6*x-2*x^2" xmin=-2 xmax=5 ymin=-6 ymax=14 nomi="t,h" legenda="h=8+6t-2t^2" punti="-1,0,vuoto;4,0,pieno" titolo="Avec $t$ en $\mathrm{s}$ et $h$ en $\mathrm{m}$, le zéro admissible est $t=4$"}

:::

:::osservazione{titolo="Vérification de la réponse dans le problème initial"}
Une fois qu’un résultat a été trouvé, il peut être remplacé dans la formule originale. Dans le modèle de hauteur, $h(4)=8+24-32=0$, de sorte que le temps trouvé satisfait à la condition d’atteindre le sol. Dans la formule de masse volumique, la substitution vérifie également la cohérence des unités. Dans un système d’équations de balance, le contrôle nécessite la récupération du volume total et de la masse du soluté. La vérification a donc la même structure que le problème d’origine et s’adresse à toutes les conditions qui définissent une solution.
:::

:::esempio{titolo="Volume et capacité du conteneur calculés"}
Pour dissoudre $0.04\,\mathrm{mol}$ du soluté et obtenir une concentration de $0.08\,\mathrm{mol/L}$, la relation $c=\dfrac{n}{V}$ nécessite un volume final de
$$
V=\frac{0.04\,\mathrm{mol}}{0.08\,\mathrm{mol/L}}
 =0.50\,\mathrm{L}.
$$
Le volume est positif et satisfait la relation mathématique. Cependant, un conteneur de capacité $0.35\,\mathrm{L}$ impose la condition $V\le0.35\,\mathrm{L}$. Comme le volume calculé dépasse cette limite, le contenant est trop petit pour préparer la solution avec les quantités données. La substitution dans la formule vérifie la concentration, tandis que la comparaison avec la capacité détermine si le résultat peut effectivement être atteint dans le problème.
:::
