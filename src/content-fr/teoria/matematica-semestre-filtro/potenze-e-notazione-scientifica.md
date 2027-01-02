---
titolo: "Puissances, racines et notation scientifique"
sommario: "Calculer avec des exposants entiers ou fractionnaires, exprimer des mesures en notation scientifique et vérifier l’ordre de grandeur et la précision des résultats."
---

## Puissances à exposants entiers

:::definizione{#potenze titolo="Base, exposant et signe"}
Une **puissance** d’exposant entier strictement positif est une écriture abrégée d’un produit de facteurs identiques. Dans $a^n$, le réel $a$ est la base et l’entier strictement positif $n$ indique le nombre de facteurs égaux à $a$. Par exemple, $4^3=4\cdot4\cdot4=64$. Cette notation permet d’identifier les facteurs avant des calculer. Dans une formule contenant deux facteurs égaux à une vitesse $v$, le produit $v\cdot v$ devient $v^2$.

Lorsque la base est négative, les parenthèses indiquent que le signe s’applique à chaque facteur. Dans $(-3)^2=(-3)(-3)=9$, les deux facteurs sont négatifs. Dans $(-3)^3=(-3)(-3)(-3)=-27$ un facteur négatif reste après que deux ont été appariés. Si la base est négative, la puissance est positive pour un exposant pair et négative pour un exposant impair. Les graphiques des $y=x^2$ et $y=x^3$ illustrent ces signes. À $x=-2$, le premier graphique a une coordonnée verticale de $4$ et le second une coordonnée verticale de $-8$.

::grafico{f="x^2;x^3" xmin=-2.5 xmax=2.5 ymin=-10 ymax=10 punti="-2,4;-2,-8;2,4;2,8" titolo="Le carré a la même valeur à $2$ et $-2$. Le cube change de signe."}

:::

:::attenzione
Dans $-3^2$, l’exposant s’applique à $3$. Le résultat est donc $-(3^2)=-9$. Dans $(-3)^2$, la base est $-3$ et le résultat est $9$. Les parenthèses préservent cette distinction même lorsque la base provient d’une mesure ou d’un calcul intermédiaire.
:::

:::definizione{#esponente-negativo titolo="Exposant nul et inverses"}
Pour une base $a\ne0$, définir $a^0=1$. Si $n$ est un entier positif, définissez $a^{-n}=\dfrac{1}{a^n}$. La réciproque est le nombre qui donne un lorsqu’il est multiplié par $a^n$. Ainsi, $5^{-2}=\dfrac{1}{25}$ et $(-5)^{-2}=\dfrac{1}{25}$. Lorsque la base est zéro, chaque puissance avec un exposant entier positif est zéro. La définition d’une base réciproque nécessite une base non nulle, étant donné que le dénominateur doit être non nulle. La convention pour un exposant zéro s’applique également ici aux bases non nul.

Les puissances d’une base fixe forment une séquence. Chaque étape vers l’exposant suivant multiplie la valeur par la base. Pour la base 2, les valeurs des exposants $-2$, $-1$, $0$, $1$ et $2$ sont respectivement $\dfrac{1}{4}$, $\dfrac{1}{2}$, $1$, $2$ et $4$. Travaillant en arrière de $2^0=1$, divisez par deux à chaque étape. Ceci explique pourquoi une puissance de dix avec un exposant négatif est une fraction positive entre zéro et un.

::grafico{f="2^x" xmin=-2.75 xmax=2.65 ymin=-0.5 ymax=6 punti="-2,0.25;-1,0.5;0,1;1,2;2,4" nomi="n,2ⁿ" legenda="y=2^n" titolo="Les points de la courbe dont les abscisses sont entières donnent les puissances de deux à exposant entier."}

:::

:::esempio{titolo="Interprétation d’une mesure avec un signe négatif"}
Un objet a un déplacement $\Delta x=-2\,\mathrm{m}$ le long d’un axe orienté, où $\Delta x$ signifie position finale moins position initiale. Le signe négatif donne la direction. Si une formule appelle le carré du déplacement, carrér la valeur numérique et l’unité.
$$
\begin{aligned}
(\Delta x)^2 &=(-2\,\mathrm{m})^2\\[6pt]
&=(-2)^2\cdot\mathrm{m^2}\\[6pt]
&=4\,\mathrm{m^2}.
\end{aligned}
$$
L’unité carrée nous indique le genre de quantité que représente le résultat. Le déplacement est une longueur signée. Sa place est une quantité non négative exprimée en mètres carrés. Dans le calcul inverse, prendre la racine carrée donne la valeur absolue du déplacement, de sorte que le signe original est nécessaire pour récupérer sa direction.
:::

## Produits, quotients et puissances de puissances

::::teorema{#proprieta titolo="Propriétés des puissances de même base"}
Pour toute base réelle $a\ne0$ et entiers $m$ et $n$,
$$
\begin{aligned}
a^m a^n &= a^{m+n},\\[6pt]
\frac{a^m}{a^n} &= a^{m-n},\\[6pt]
(a^m)^n &= a^{mn}.
\end{aligned}
$$
La multiplication combine des facteurs, la division annule des facteurs et augmente la puissance à une puissance répète des groupes de facteurs. Ces trois opérations nous permettent de travailler séparément avec les exposants et les coefficients.

:::dimostrazione
Pour les exposants positifs, le produit $a^m a^n$ contient des copies $m$ de $a$ suivies d’autres copies $n$, donnant des copies $m+n$ de $a$. Le même raisonnement s’applique à $(a^m)^n$, qui contient des groupes $n$ de facteurs $m$, ce qui donne des facteurs $mn$. Pour diviser $a^m$ par $a^n$, multiplier par $a^{-n}$. La définition d’un exposant négatif nous permet d’annuler une paire $a\cdot a^{-1}$ à la fois, puisque chaque paire est égale à une. Ainsi, les facteurs $m-n$ demeurent s’il y a plus de facteurs de $a$. S’il y a plus de facteurs de $a^{-1}$, le résultat est la réciproque de la puissance correspondante de la base. Le même nombre, en utilisant des réciproques, étend la règle du produit aux exposants négatifs. Lorsqu’on élève une puissance à une autre puissance, un exposant extérieur négatif conduit à prendre l’inverse du produit déjà calculé en changeant le signe de son exposant. Quand un exposant est zéro, utilisez $a^0=1$.
:::

::::

:::esempio{titolo="Quotient de puissances à exposants négatifs"}
Considérer le quotient avec le numérateur $10^{-4}$ et le dénominateur $10^{-7}$. Les deux exposants sont négatifs, mais le dénominateur est plus petit que le numérateur. Le quotient doit donc être plus grand qu’un.
$$
\begin{aligned}
\frac{10^{-4}}{10^{-7}}
&=10^{-4-(-7)}\\[6pt]
&=10^3.
\end{aligned}
$$
Le résultat est d’accord avec la comparaison initiale. Les parenthèses dans l’exposant montrent quel nombre est soustrait.
:::

:::osservazione{#basi-diverse titolo="Puissances de produits et de quotients"}
Pour $a,b\ne0$ et un entier $n$, nous avons $(ab)^n=a^nb^n$ et $\left(\dfrac{a}{b}\right)^n=\dfrac{a^n}{b^n}$. Pour un exposant positif, il suffit de réorganiser les facteurs. Pour un exposant négatif, prendre la réciproque de la puissance positive correspondante. Par exemple,
$$
\begin{aligned}
(2\cdot5)^3 &= 2^3\cdot5^3\\[6pt]
&=8\cdot125\\[6pt]
&=1000.
\end{aligned}
$$
Un exposant commun permet de combiner des puissances avec différentes bases. Par exemple, $3^4\cdot2^4=(3\cdot2)^4=6^4$. Si les exposants diffèrent, la factorisation des bases peut donner une base commune. En $4^3\cdot2^{-4}$, puisque $4=2^2$, le produit est égal à $2^6\cdot2^{-4}=2^2$. Le résultat peut également être vérifié en divisant $64$ par $16$.
:::

:::esempio{titolo="Puissances d’une longueur mesurée"}
Un cube avec la longueur de bord $\ell=2\cdot10^{-3}\,\mathrm{m}$ a volume $V=\ell^3$. Le coefficient numérique, la puissance de dix, et l’unité apparaissent tous dans chacun des trois facteurs égaux. Par conséquent
$$
\begin{aligned}
V &=\bigl(2\cdot10^{-3}\,\mathrm{m}\bigr)^3\\[6pt]
&=2^3\cdot\bigl(10^{-3}\bigr)^3\,\mathrm{m^3}\\[6pt]
&=8\cdot10^{-9}\,\mathrm{m^3}.
\end{aligned}
$$
L’exposant de dix est multiplié par trois parce que la même puissance apparaît dans les trois facteurs. Si le bord était dix fois plus long, le volume serait mille fois plus grand, puisque le facteur de dix apparaîtrait dans chacune des trois longueurs de bord multipliées. Ce contrôle du rapport des volumes confirme le changement de trois dans l’exposant.
:::

:::attenzione
L’ajout de puissances avec la même base nécessite une étape différente de leur multiplication. Par exemple, $10^2+10^3=100+1000=1100$, alors que $10^5=100000$. On peut prendre en compte une puissance commun. Dans ce cas, $10^2+10^3=10^2(1+10)$, donc le calcul combine deux coefficients sur la même échelle. Avec une base différente, comme dans $2^3+2^4$, la somme est $2^3(1+2)=24$.
:::

## Notation scientifique et normalisation

:::definizione{#scientifica titolo="Coefficient et exposant de la puissance de dix"}
Chaque nombre réel positif peut être écrit en **notation scientifique** dans la forme $a\cdot10^n$, où $n$ est un entier et $1\le a<10$. Le nombre $a$ est le coefficient et $n$ l’exposant de dix. Pour un nombre négatif, normaliser la valeur absolue et placer un signe moins avant le produit. Écrire zéro comme $0$.

Normalisation revient à choisir la paire unique de puissances consécutifs de dix pour lesquels
$$
10^n\le x<10^{n+1}.
$$
En effet, diviser les trois parties de l’inégalité par le nombre positif $10^n$ donne $1\le\dfrac{x}{10^n}<10$. Le quotient est donc le coefficient requis. Par exemple, $4600$ est au moins $1000$ et inférieur à $10000$. Ainsi, $n=3$, et diviser $4600$ par $1000$ donne $a=4.6$. Ce même intervalle comprend $1000$ et s’arrête en deçà de $10000$, qui appartient à l’intervalle suivant.

::grafico{xmin=-0.5 xmax=11.4 ymin=-1.7 ymax=3 punti="1,1.2,pieno;10,1.2,vuoto" linee="1,1.2 10,1.2" segmenti="1,0,1,1.2;10,0,10,1.2" etichette="1,2.05,10³;10,2.05,10⁴;5.5,1.9,n = 3" titolo="Une unité sur l’axe horizontal représente $1000$. L’intervalle pour l’exposant $n=3$ comprend $10^3$ et s’arrête en deçà de $10^4$."}

:::

:::esempio{titolo="Nombres inférieurs à un et signe d’une mesure"}
Considérer $x=0.00038$. Comme $10^{-4}=0.0001$ et $10^{-3}=0.001$, nous avons $10^{-4}\le x<10^{-3}$. Le coefficient est donc de
$$
\begin{aligned}
a &= \frac{0.00038}{0.0001}\\[6pt]
&=3.8.
\end{aligned}
$$
Ainsi, $0.00038=3.8\cdot10^{-4}$. Pour vérifier le résultat, multipliez le coefficient par la réciproque de $10^4$, c’est-à-dire, divisez-le par $10000$.

Un changement de position de $-0.00038\,\mathrm{m}$ peut être écrit sous la forme de $-3.8\cdot10^{-4}\,\mathrm{m}$. Le signe moins indique la direction du changement par rapport à l’axe choisi. L’exposant $-4$ indique l’échelle de puissance de dix de sa valeur absolue. Une seule mesure peut donc contenir les deux signes, chacun ayant un rôle distinct.
:::

:::osservazione{#confronto-scientifico titolo="Comparer des valeurs à la même échelle"}
Pour comparer deux nombres positifs sous forme normalisée, comparez d’abord leurs exposants. Si les exposants sont égaux, comparez les coefficients. Par exemple, $9.8\cdot10^{-6}$ est inférieur à $1.2\cdot10^{-5}$ car la première valeur appartient à l’intervalle se terminant à $10^{-5}$ et la seconde à l’intervalle commençant à $10^{-5}$. L’expression des deux valeurs en unités de $10^{-6}$ donne respectivement $9.8$ et $12$, confirmant la comparaison.
:::

:::esempio{titolo="Identification des échelles dans un tableau"}
Un tableau énumère deux quantités d’une substance, $0.0000024\,\mathrm{mol}$ et $0.000017\,\mathrm{mol}$, respectivement. Pour la première, le nombre de fois multiplié par $10^6$ donne $2.4$, donc la forme normalisée est $2.4\cdot10^{-6}\,\mathrm{mol}$. Pour la seconde, le nombre de fois multiplié par $10^5$ donne $1.7\cdot10^{-5}\,\mathrm{mol}$. On peut également trouver le facteur par lequel les montants diffèrent. Lorsqu’ils sont exprimés en multiples de $10^{-6}$, leurs coefficients sont de $2.4$ et $17$, de sorte que le rapport entre le deuxième montant et le premier est entre sept et huit. Un exposant plus grand par un indique un déplacement vers le prochain intervalle de puissance de dix. Les coefficients sont également nécessaires pour déterminer si le deuxième montant est dix fois le premier.
:::

## Opérations sur les coefficients et les exposants

:::osservazione{#operazioni titolo="Produits et quotients en notation scientifique"}
Pour multiplier deux nombres dans la notation scientifique, multipliez les coefficients et ajoutez les exposants. Pour diviser, diviser les coefficients et soustraire l’exposant du dénominateur de celui du numérateur. Vérifier le coefficient résultant et normaliser si nécessaire. Pour une mesure de composé, combiner également les unités.

Par exemple, une solution homogène contient $4.0\cdot10^{-2}\,\mathrm{g/L}$ de soluté. Dans $6.0\cdot10^{-3}\,\mathrm{L}$ de la solution, la masse du soluté est
$$
\begin{aligned}
m &= (4.0\cdot10^{-2}\,\mathrm{g/L})
      (6.0\cdot10^{-3}\,\mathrm{L})\\[6pt]
  &= 24\cdot10^{-5}\,\mathrm{g}\\[6pt]
  &= 2.4\cdot10^{-4}\,\mathrm{g}.
\end{aligned}
$$
Les litres s’annulent, laissant une unité de masse. Puisque le coefficient intermédiaire $24$ est égal à $2.4\cdot10$, l’exposant augmente de $-5$ à $-4$.
:::

::::teorema{#esponente-del-prodotto titolo="Exposant d’un produit ou d’un quotient après normalisation"}
Soient $x=a\cdot10^m$ et $y=b\cdot10^n$ soient deux nombres positifs dans la notation scientifique, avec $1\le a<10$ et $1\le b<10$. Les expressions suivantes sont alors maintenues, et dans chacune d’elles le coefficient est d’au moins $1$ et inférieur à $10$.

- Si $ab<10$, alors $xy=ab\cdot10^{m+n}$.
- Si $ab\ge10$, alors $xy=\dfrac{ab}{10}\cdot10^{m+n+1}$.
- Si $a\ge b$, alors $\dfrac{x}{y}=\dfrac{a}{b}\cdot10^{m-n}$.
- Si $a<b$, alors $\dfrac{x}{y}=\dfrac{10a}{b}\cdot10^{m-n-1}$.

Ainsi, après multiplication ou division, la normalisation change l’exposant par au plus un. Par exemple, dans $(3\cdot10^4)(4\cdot10^{-2})$, nous avons $ab=12\ge10$, donc l’exposant du résultat est $4-2+1=3$ et le produit est $1.2\cdot10^3$.

:::dimostrazione
Utiliser les inégalités qui définissent les coefficients pour lier leur produit et leur quotient. Comme $1\le a<10$ et $1\le b<10$, multiplier les côtés correspondants des inégalités entre nombres positifs donne $1\le ab<100$. Si $ab<10$, le coefficient $ab$ est déjà normalisé. Si $10\le ab<100$, divisé par $10$, donne $1\le\dfrac{ab}{10}<10$. Le facteur de $10$ sorti du coefficient est absorbé dans la puissance de dix, dont l’exposant devient $m+n+1$.

Pour le quotient, $a\ge1$ et $b<10$ impliquent $\dfrac{a}{b}>\dfrac{1}{10}$, tandis que $a<10$ et $b\ge1$ impliquent $\dfrac{a}{b}<10$. Si $a\ge b$, alors $\dfrac{a}{b}\ge1$ et le coefficient sont normalisés. Si $a<b$, alors $\dfrac{1}{10}<\dfrac{a}{b}<1$, donc $1<\dfrac{10a}{b}<10$. Le facteur supplémentaire de $10$ dans le coefficient est compensé par l’utilisation de l’exposant $m-n-1$.
:::

::::

:::esempio{titolo="Normalisation pour un coefficient inférieur à un"}
Considérer le quotient de $2\cdot10^{-6}$ et $8\cdot10^{-4}$.
$$
\begin{aligned}
\frac{2\cdot10^{-6}}{8\cdot10^{-4}}
&=\frac{2}{8}\cdot10^{-6-(-4)}\\[6pt]
&=0.25\cdot10^{-2}\\[6pt]
&=2.5\cdot10^{-3}.
\end{aligned}
$$
Le fait de multiplier le coefficient $0.25$ par dix donne $2.5$. Pour préserver la valeur du produit, divisez la puissance de dix sur dix.
:::

:::osservazione{#somma-scala-comune titolo="Sommes et différences avec un exposant commun"}
En somme ou en différence, la puissance de dix sert d’unité de comptage. Exprimer les termes en utilisant la même puissance, puis ajouter ou soustraire leurs coefficients. Choisir le plus petit des exposants évite souvent d’introduire des décimales supplémentaires dans les calculs à la main.

Par exemple, $2\cdot10^{-3}=20\cdot10^{-4}$. Lorsque cela est ajouté à $7\cdot10^{-4}$, le premier terme contribue aux unités $20$ sur l’échelle $10^{-4}$ et le second contribue à $7$.
$$
\begin{aligned}
2\cdot10^{-3}+7\cdot10^{-4}
&=(20+7)\cdot10^{-4}\\[6pt]
&=27\cdot10^{-4}\\[6pt]
&=2.7\cdot10^{-3}.
\end{aligned}
$$

::grafico{xmin=-2 xmax=30 ymin=-1.2 ymax=5 punti="0,2;20,2;27,2" vettori="0,2,20,2;20,2,27,2" segmenti="20,0,20,2;27,0,27,2" etichette="10,3,20 unités;23.5,3,7 unités;20.15,0.55,20;27.15,0.55,27" titolo="Les deux termes sont 20 et 7 unités sur la même échelle, $10^{-4}$."}

Dans une différence, le chiffre d’entrée peut annuler, donc recalculer l’exposant après avoir soustrait les coefficients. Par exemple, $3.14\cdot10^5-3.11\cdot10^5=0.03\cdot10^5=3\cdot10^3$. L’exposant du résultat est deux de moins que celui des termes originaux, qui ont été écrits avec l’exposant cinq. L’écriture avec un même exposant permet de voir quels chiffres s’annulent.
:::

:::esempio{titolo="Différence entre deux valeurs de masse"}
Deux lectures ont des valeurs exactes $m_1=7.10\cdot10^{-3}\,\mathrm{g}$ et $m_2=6.85\cdot10^{-3}\,\mathrm{g}$. Déterminer combien la deuxième lecture est plus petite que la première. Les exposants sont déjà égaux, donc soustrayez les coefficients directement.
$$
\begin{aligned}
m_1-m_2
&=(7.10-6.85)\cdot10^{-3}\,\mathrm{g}\\[6pt]
&=0.25\cdot10^{-3}\,\mathrm{g}\\[6pt]
&=2.5\cdot10^{-4}\,\mathrm{g}.
\end{aligned}
$$
La différence est positive parce que la première lecture est plus grande. Pour vérifier, ajouter la différence à $m_2$. Exprimé en unités de $10^{-3}\,\mathrm{g}$, la somme est de $6.85+0.25=7.10$, le coefficient de la première lecture.
:::

## Racines et exposants fractionnaires

:::definizione{#radici titolo="Racines carrées et valeur absolue"}
Pour $x\ge0$, la **racine carrée** $\sqrt{x}$ est le nombre réel non négatif dont le carré est égal à $x$. Par exemple, $\sqrt{49}=7$. L’équation $y^2=49$ a deux solutions, $7$ et $-7$. La notation $\sqrt{49}$ indique la solution non négative.

Pour chaque $a$, nous avons $\sqrt{a^2}=|a|$. En effet, $|a|$ est non négatif et son carré est $a^2$. Par exemple, $\sqrt{(-6)^2}=6$. Sur le graphique de $y=x^2$, les points avec coordonnées verticales $9$ ont des coordonnées horizontales $-3$ et $3$. La définition de la racine carrée sélectionne $3$. Ce choix s’applique lors du calcul d’une longueur à partir d’une aire ou d’une vitesse à partir d’une énergie.

::grafico{f="x^2;9" xmin=-3.9 xmax=3.9 ymin=0 ymax=10 punti="-3,9,pieno,A;3,9,pieno,B" segmenti="-3,0,-3,9;3,0,3,9" titolo="Les deux points ont la coordonnées verticale $9$. La racine carrée $\sqrt{9}$ est la coordonnée horizontale positive, $3$."}

:::

:::definizione{#radici-e-potenze-frazionarie titolo="Racines d’indice pair ou impair"}
Pour un indice entier $q\ge2$, la racine $\sqrt[q]{x}$ est un nombre dont la puissance avec l’exposant $q$ est égale à $x$. Pour $q$ pair, on impose $x\ge0$ et on choisit la racine positive ou nulle. Pour $q$ impair, tout réel possède une unique racine réelle du même signe que le radicande. Par exemple, $\sqrt[3]{-27}=-3$, puisque $(-3)^3=-27$.

Pour $x>0$, un entier $p$, et $q\ge2$, nous avons $x^{\frac{p}{q}}=\left(\sqrt[q]{x}\right)^p$. Nous pouvons donc prendre la racine d’abord et ensuite la porter à une puissance. Par exemple, $16^{\frac{3}{4}}=\left(\sqrt[4]{16}\right)^3=2^3=8$. Si le numérateur est négatif, prenez la réciproque du résultat pour la puissance positive, donc $16^{-\frac{3}{4}}=\dfrac{1}{8}$.

:::

::::teorema{#radice-prodotto titolo="Racine d’un produit"}
Soit $a\ge0$ et $b\ge0$, et soit $q\ge2$ un entier. Alors
$$
\sqrt[q]{ab}=\sqrt[q]{a}\,\sqrt[q]{b}.
$$
Si l’indice $q$ est impair, l’égalité est valable pour deux nombres réels $a$ et $b$. Cette propriété permet de séparer le coefficient de la puissance de dix lorsqu’il prend une racine d’un nombre dans la notation scientifique. Par exemple, $\sqrt{4\cdot10^{-6}}=\sqrt{4}\,\sqrt{10^{-6}}=2\cdot10^{-3}$, parce que $\left(10^{-3}\right)^2=10^{-6}$.

:::dimostrazione
Nous vérifions que le côté droit possède les deux propriétés qui définissent la racine $q$ème de $ab$. Par la règle de puissance pour les produits,
$$
\left(\sqrt[q]{a}\,\sqrt[q]{b}\right)^q=\left(\sqrt[q]{a}\right)^q\left(\sqrt[q]{b}\right)^q=ab.
$$
Si $a\ge0$ et $b\ge0$, les deux racines sont non négatives, leur produit est donc non négatif. Ainsi $\sqrt[q]{a}\,\sqrt[q]{b}$ est le nombre non négatif dont $q$ème puissance égale $ab$, à savoir $\sqrt[q]{ab}$. Si $q$ est impair, la racine réelle de $ab$ est unique. C’est le seul nombre dont la puissance $q$ est égale à $ab$, de sorte que le calcul précédent suffit sans aucune restriction de signe.
:::

::::

:::attenzione
La racine d’une somme diffère généralement de la somme des racines. Par exemple, $\sqrt{9+16}=\sqrt{25}=5$, alors que $\sqrt{9}+\sqrt{16}=3+4=7$. Par conséquent, dans $\sqrt{2.5\cdot10^{-7}+1.1\cdot10^{-7}}$, d’abord ajouter les deux termes sous le radical et puis prendre la racine.
:::

:::esempio{titolo="Racine carrée d’une puissance de dix d’exposant impair"}
Considérer $\sqrt{3.6\cdot10^{-5}}$. Pour prendre la racine carrée de la puissance de dix, réécrire le radicande avec un exposant pair.
$$
\begin{aligned}
\sqrt{3.6\cdot10^{-5}}
&=\sqrt{36\cdot10^{-6}}\\[6pt]
&=\sqrt{36}\,\sqrt{10^{-6}}\\[6pt]
&=6\cdot10^{-3}.
\end{aligned}
$$
Le passage de $3.6$ à $36$ est compensé par la diminution de l’exposant par un. Le coefficient $36$ a une racine carrée entière, et l’exposant $-6$ est divisible par deux. Pour vérifier le résultat, calculez $\left(6\cdot10^{-3}\right)^2=36\cdot10^{-6}=3.6\cdot10^{-5}$.
:::

:::osservazione{#esponente-della-radice titolo="Factorisation du radicande"}
Si $x=a\cdot10^n$ avec $a>0$ et $n$ est un multiple de l’indice $q$, alors $\sqrt[q]{x}=\sqrt[q]{a}\cdot10^{\frac{n}{q}}$. En effet, élever le produit à la puissance $q$ donne $a\cdot10^n$. La même factorisation est valable pour $a<0$ si l’indice $q$ est impair. Par exemple, dans $\sqrt[3]{-64\cdot10^{-9}}$, nous obtenons $\sqrt[3]{-64}=-4$, et la division de l’exposant $-9$ par l’index trois donne $-3$. La racine est donc $-4\cdot10^{-3}$.

Si $n$ n’est pas un multiple de $q$, nous pouvons choisir un exposant différent et compenser en ajustant le coefficient. Pour prendre la racine cubique de $2.7\cdot10^{-5}$, réécrire le radicande comme $27\cdot10^{-6}$. L’exposant $-6$ est un multiple de trois, et la racine cubique de $27$ est trois. Ainsi, le résultat est $3\cdot10^{-2}$.
:::

## Estimations et ordres de grandeur

:::definizione{#stime titolo="Estimation d’un résultat"}
Un **Montant estimatif** est une valeur approximative obtenue à partir de données arrondies ou de limites simples. Il peut être utilisé pour vérifier l’échelle d’un résultat avant de faire le calcul exact. Par exemple, le rapport $\dfrac{5.8\cdot10^6}{2.1\cdot10^3}$ est proche de $\dfrac{6}{2}\cdot10^3=3\cdot10^3$. Deux inégalités peuvent également être utilisées pour vérifier la taille du quotient. Le numérateur se situe entre $5\cdot10^6$ et $6\cdot10^6$, et le dénominateur se situe entre $2\cdot10^3$ et $2.5\cdot10^3$. Toutes les valeurs sont positives. La division de la borne inférieure pour le numérateur par la borne supérieure pour le dénominateur donne $2\cdot10^3$. La division de la borne supérieure du numérateur par la borne inférieure du dénominateur donne $3\cdot10^3$. Le quotient exact se situe donc entre ces valeurs.

Les estimations sont également utiles pour trouver une racine à la main. Comme $4^2=16$ et $5^2=25$, $\sqrt{20}$ se situe entre $4$ et $5$. Aussi, $4.5^2=20.25$, donc $\sqrt{20}<4.5$. De même, $\sqrt{20\cdot10^{-8}}$ se situe entre $4\cdot10^{-4}$ et $4.5\cdot10^{-4}$.
:::

:::definizione{#ordini-di-grandezza titolo="Puissance de dix la plus proche sur une échelle multiplicative"}
Ici, l’**ordre de grandeur** d’un nombre positif est la puissance de dix plus proches à elle sur une échelle multiplicative. Si $x=a\cdot10^n$ est normalisé, les deux puissances de comparaison sont $10^n$ et $10^{n+1}$. Le facteur entre $10^n$ et $x$ est $a$. Le facteur entre $x$ et $10^{n+1}$ est $\dfrac{10}{a}$. Nous choisissons donc la puissance associée au facteur plus petit.

Les facteurs sont égaux lorsque $a^2=10$, c’est-à-dire lorsque $a=\sqrt{10}\approx3.16$. Pour $a<\sqrt{10}$, la puissance la plus proche est $10^n$. Pour $a>\sqrt{10}$, c’est $10^{n+1}$. Si les facteurs sont égaux, les deux puissances sont également éloignés à l’échelle multiplicative. Par exemple, $2\cdot10^4$ est deux fois $10^4$ et un cinquième de $10^5$. Son ordre de grandeur est donc $10^4$. Pour $8\cdot10^4$, les facteurs sont $8$ et $1.25$, donc $10^5$ est plus proche.

::grafico{f="x;10/x" xmin=0 xmax=8.4 ymin=0 ymax=9 punti="3.16227766,3.16227766,pieno" segmenti="3.16227766,0,3.16227766,3.16227766" nomi="a,facteur" legenda="a;\dfrac{10}{a}" titolo="Les deux facteurs $a$ et $\dfrac{10}{a}$ sont égaux lorsque $a=\sqrt{10}$."}

:::

:::esempio{titolo="Estimation d’un produit de grandeurs mesurées"}
Un petit objet a une masse $7.9\cdot10^{-4}\,\mathrm{kg}$ et une accélération de norme $4.2\cdot10^2\,\mathrm{m/s^2}$. Pour estimer l’intensité de la résultante des forces, utiliser les coefficients huit et quatre. Le produit approximatif est :
$$
(8\cdot10^{-4})(4\cdot10^2)\,\mathrm{N}
=32\cdot10^{-2}\,\mathrm{N}
=3.2\cdot10^{-1}\,\mathrm{N}.
$$
Le résultat est de l’ordre de quelques dixièmes d’un newton. Plusieurs nouvelles tonnes seraient à peu près dix fois plus nombreuses que cette estimation. Le calcul du coefficient intermédiaire donne exactement $7.9\cdot4.2=33.18$. Ainsi, l’échelle peut être vérifiée avant même de décider combien de chiffres à déclarer.
:::

## Chiffres significatifs et arrondi

:::definizione{#cifre-significative titolo="Chiffres significatifs dans une mesure"}
Dans une mesure exprimée en décimale, le **chiffres significatifs** commence au premier chiffre non nul. Les zéros avant ce chiffre localisent la décimale. Zéro entre les chiffres non nuls. Les zéros de piste après la décimale comptent également lorsqu’ils indiquent la précision indiquée de la mesure.

Par exemple, $0.00450\,\mathrm{m}$ peut être écrit sous la forme de $4.50\cdot10^{-3}\,\mathrm{m}$ et comporte trois chiffres significatifs. L’écriture de $4.5\cdot10^{-3}\,\mathrm{m}$ donne la même valeur numérique avec deux chiffres significatifs. Lorsqu’un nombre entier tel que $4500$ représente une mesure, la notation scientifique distingue $4.5\cdot10^3$ de $4.500\cdot10^3$. Un nombre exact d’objets $4500$ a une signification différente d’une mesure arrondie.
:::

:::osservazione{#arrotondamenti titolo="Précision des sommes, produits et quotients"}
Une convention commune d’arrondi s’applique aux calculs avec des données mesurées. Pour les sommes et les différences, arrondir à la valeur la plus grossière des derniers chiffres significatifs des mesures en cours de combinaison. Par exemple, ajouter $2.46\,\mathrm{m}$ et $1.3\,\mathrm{m}$ donne $3.76\,\mathrm{m}$ avant d’arrondir. La deuxième mesure est donnée au dixième le plus proche, alors écrivez $3.8\,\mathrm{m}$.

Pour les produits et les quotients, le résultat a généralement autant de chiffres significatifs que la mesure avec le moins. Par exemple, diviser $12.0\,\mathrm{m}$ par $3.5\,\mathrm{s}$ donne environ $3.42857\,\mathrm{m/s}$. Le temps a deux chiffres significatifs, donc le résultat conventionnel est $3.4\,\mathrm{m/s}$. Un facteur exact, tel que $100$ dans la relation entre les mètres et les centimètres, laisse la précision inchangée. Gardez les chiffres intermédiaires jusqu’au résultat final, car l’arrondi trop tôt peut changer le dernier chiffre signalé.

Pour arrondir un nombre positif, regardez le premier chiffre à être laissé tomber. Si elle est inférieure à cinq, laisser le dernier chiffre conservé inchangé. Si elle est supérieure à cinq ou si elle est cinq suivie d’au moins un chiffre non nul, augmenter le dernier chiffre retenu d’un seul. Un cas à mi-parcours précis exige une convention. Dans les exercices suivants, quand un nombre positif est à mi-chemin entre deux valeurs, choisissez la plus grande.
:::

:::esempio{titolo="Arrondi qui modifie la puissance de dix"}
Rapport $9.96\cdot10^{-3}\,\mathrm{m}$ à deux chiffres significatifs. Conservez d’abord les neuf à la place et les neuf à la dixième place du coefficient. Puisque le premier chiffre est de six, ajoutez un dixième à $9.9$. Cela donne $10$ sur l’échelle originale, donc normaliser le coefficient à nouveau. Le résultat est donc $1.0\cdot10^{-2}\,\mathrm{m}$. Le zéro du coefficient est le deuxième chiffre significatif. L’écriture de $1\cdot10^{-2}\,\mathrm{m}$ perdrait l’indication de la précision requise.
:::

:::osservazione
Lorsque deux mesures espacées sont soustraites, les chiffres d’entrée peuvent être annulés. Par exemple, deux masses données au centième de gramme le plus proche, $7.86\,\mathrm{g}$ et $7.61\,\mathrm{g}$, diffèrent par $0.25\,\mathrm{g}$. Les deux mesures ont trois chiffres significatifs. Leur différence est encore donnée au centième le plus proche, mais a deux chiffres significatifs parce qu’il est inférieur à un gramme. Dans ce cas, la décimale retenue indique la précision de la soustraction.
:::

## Applications aux mesures et aux formules

:::esempio{titolo="Déduire la masse de la concentration et du volume"}
Dans une solution homogène, la concentration de masse est $c_m=\dfrac{m}{V}$, où $m$ est la masse du soluté et $V$ le volume de la solution. Si $c_m=3.20\cdot10^{-2}\,\mathrm{g/L}$ et $V=2.5\cdot10^{-3}\,\mathrm{L}$, trouvez la masse en multipliant la concentration par le volume.
$$
\begin{aligned}
m &= c_m V\\[6pt]
  &= (3.20\cdot2.5)\cdot10^{-2+(-3)}\,\mathrm{g}\\[6pt]
  &= 8.0\cdot10^{-5}\,\mathrm{g}.
\end{aligned}
$$
La concentration compte trois chiffres significatifs et le volume en compte deux. Le résultat est donc donné à deux chiffres significatifs. L’estimation des coefficients $3$ et $3$ donne $9\cdot10^{-5}\,\mathrm{g}$, en accord avec l’échelle du résultat. Les deux contrôles répondent à des questions différentes. Annuler les litres vérifie l’unité, et le produit approximatif vérifie la taille du résultat numérique.
:::

:::esempio{titolo="Calculer la vitesse à partir de l’énergie cinétique et de la masse"}
Pour un objet de masse $m>0$, l’énergie cinétique est $E_c=\dfrac{1}{2}mv^2$, où $v$ est la vitesse. Considérer les données $E_c=9.0\cdot10^{-4}\,\mathrm{J}$ et $m=2.0\cdot10^{-1}\,\mathrm{kg}$. Isoler le carré de la vitesse avant de prendre la racine carrée.
$$
\begin{aligned}
v^2 &= \frac{2E_c}{m}\\[6pt]
&= \frac{2\cdot9.0}{2.0}\cdot10^{-4-(-1)}\,\mathrm{J/kg}\\[6pt]
&=9.0\cdot10^{-3}\,\mathrm{m^2/s^2},\\[6pt]
v &=\sqrt{9.0\cdot10^{-3}}\,\mathrm{m/s}\\[6pt]
&\approx9.5\cdot10^{-2}\,\mathrm{m/s}.
\end{aligned}
$$
Un joule est un kilogramme par mètre carré divisé par un deuxième carré, donc le rapport $\mathrm{J/kg}$ a des unités de $\mathrm{m^2/s^2}$. Prendre la racine carrée donne $\mathrm{m/s}$. La valeur de $v^2$ est légèrement inférieure à $10^{-2}\,\mathrm{m^2/s^2}$, donc $v$ doit être légèrement inférieure à $10^{-1}\,\mathrm{m/s}$. Cette estimation confirme l’échelle avant d’arrondir à deux chiffres significatifs.
:::
