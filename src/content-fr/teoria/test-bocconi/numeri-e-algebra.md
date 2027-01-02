---
titolo: "Nombres, ensembles et algèbre"
sommario: "Manipuler les nombres réels et les ensembles, calculer des pourcentages, transformer des formules et résoudre des équations, des inéquations et des systèmes."
---

## Nombres réels, ordre et calcul

:::definizione{#numeri-reali titolo="Repérer des nombres sur la droite réelle"}
Les points sur la droite graduée représentent les **nombres réels**. Zéro est l’origine et les nombres augmentent à droite. La notation $a<b$ place $a$ à gauche de $b$. La même règle ordonne deux nombres négatifs. Par exemple, $-9<-4$ parce que $-9$ se trouve plus loin à gauche.

Un **intervalle** contient tous les nombres entre deux paramètres. L’intervalle $[a,b)$ inclut $a$ et exclut $b$, donc $x\in[a,b)$ est équivalent à $a\le x<b$. Un point final infini prend toujours une période ronde.
:::

:::osservazione{titolo="Calcul sur les nombres relatifs"}
L’ajout d’un nombre négatif déplace un point à gauche. La soustraction de $b$ équivaut à l’ajout de son $-b$ opposé. Par exemple, $2-(-5)=2+5=7$. En multipliant ou en divisant deux nombres non nuls, le résultat est positif si les signes correspondent et négatif s’ils sont opposés. Si l’un ou l’autre des facteurs est zéro, le produit est zéro. Un diviseur doit être non nul.

Dans l’exposentiation $-3^2+10$ a priorité sur le signe moins, de sorte que le résultat est $-9+10=1$. Dans $(-3)^2+10$, la base est $-3$, donc le résultat est $19$.
:::

:::definizione{titolo="Fractions et comparaisons"}
La fraction $\dfrac{a}{b}$ est le quotient de $a$ et $b$, avec $b\ne 0$. Le nombre de nombres et le dénominateur multipliés par le même nombre non nuls préservent le quotient. Cela nous permet d’utiliser un dénominateur commun pour ajouter ou comparer des fractions.

Si $b$ et $d$ sont positifs, comparer $\dfrac{a}{b}$ et $\dfrac{c}{d}$ est équivalent à comparer $ad$ et $bc$, car multiplier les deux nombres par $bd>0$ préserve leur ordre. Si les dénominateurs peuvent être négatifs, cela aide à déplacer tout signe moins vers le numérateur en premier.

La division par $\dfrac{c}{d}\ne 0$ équivaut à la multiplication par son $\dfrac{d}{c}$ réciproque. Le calcul $\dfrac{5}{6}\div\dfrac{10}{9}$ donne donc $\dfrac{5}{6}\cdot\dfrac{9}{10}=\dfrac34$.
:::

:::esempio{titolo="Comparer des fractions négatives"}
Pour comparer $-\dfrac{7}{12}$ et $-\dfrac{3}{5}$, utilisez le dénominateur commun $60$. Les deux fractions deviennent $-\dfrac{35}{60}$ et $-\dfrac{36}{60}$. Comme $-35>-36$, le nombre le plus élevé est $-\dfrac{7}{12}$.
:::

:::definizione{titolo="Valeur absolue et distance"}
La **valeur absolue** $|x|$ est la distance de $x$ par rapport à zéro. Il est égal à $x$ lorsque $x\ge 0$ et $-x$ lorsque $x<0$. La distance entre les points $x$ et $a$ est de $|x-a|$, donc $|4-(-2)|=6$.

Par exemple, $|x+1|\le 3$ décrit les points dont la distance de $-1$ est au maximum de $3$. Les paramètres sont $-1-3=-4$ et $-1+3=2$, tous deux inclus. Sur le graphique de $y=|x+1|$, la même condition détermine les hauteurs en dessous ou sur la droite $y=3$.

::grafico{f="abs(x+1);3" xmin=-6 xmax=4 ymin=-1 ymax=6 punti="-4,3;2,3" titolo="Les nombres x = -4 et x = 2 sont à distance 3 de -1"}
:::

## Rapports, pourcentages et unités

:::definizione{#rapporti-percentuali titolo="Rapports, proportions et valeurs de référence"}
Un **rapport** correspond à deux quantités. Si le concentré et l’eau sont dans le rapport $2:7$, il y a des parties d’eau $7$ pour chaque partie de concentré $2$. Il y a des parties $9$ au total, donc le concentré fait $\dfrac29$ du mélange. Le rapport concentration/eau est de $\dfrac27$.

Dans une **proportion**, deux ratios sont égaux. Si $4$ des ordinateurs portables identiques coûtent $7\,\mathrm{EUR}$, le prix unitaire est $\dfrac74\,\mathrm{EUR}$. Au même prix unitaire, les ordinateurs portables $10$ coûtent $10\cdot\dfrac74=17.50\,\mathrm{EUR}$. Le prix total est proportionnel au nombre de carnets car le coût par article reste constant.
:::

:::definizione{titolo="Pourcentages et variation relative"}
Un pourcentage $p\,\%$ d’une valeur de référence $B$ est $\dfrac{p}{100}B$. Si la valeur de référence est le prix d’origine, une augmentation de $p\,\%$ la multiplie par $1+\dfrac{p}{100}$. Une diminution de $p\,\%$, avec $0\le p\le 100$, utilise le facteur $1-\dfrac{p}{100}$.

Pour récupérer la valeur de référence de la valeur finale, diviser par le facteur, à condition qu’il ne soit pas nul. Lorsqu’une valeur initiale $B>0$ change à une valeur finale $F$, sa variation relative est $\dfrac{F-B}{B}$. Le signe indique si la valeur a augmenté ou diminué.
:::

:::esempio{titolo="Variations successives en pourcentage"}
Un prix de $80\,\mathrm{EUR}$ augmente de $25\,\%$, donc il devient $80\cdot 1.25=100\,\mathrm{EUR}$. Une réduction ultérieure de $20\,\%$ vaut $20\,\mathrm{EUR}$ car la valeur de référence est maintenant $100\,\mathrm{EUR}$. Le prix revient donc à $80\,\mathrm{EUR}$. Les deux changements correspondent à la multiplication des facteurs $1.25\cdot 0.8=1$.
:::

:::osservazione{titolo="Pourcentages et points de pourcentage"}
Si une action passe de $30\,\%$ à $36\,\%$, la différence est de $6$ **points de pourcentage**. L’augmentation relative de la part est de $\dfrac{36-30}{30}=\dfrac15=20\,\%$. Le deuxième calcul utilise la part initiale comme valeur de référence.
:::

:::definizione{titolo="Conversion d’unités"}
Le facteur de conversion de la longueur est carré pour les surfaces et cube pour les volumes. Comme $1\,\mathrm{m}=100\,\mathrm{cm}$, par exemple,
$$
\begin{aligned}
1\,\mathrm{m}^2 &= 10\,000\,\mathrm{cm}^2,\\[6pt]
1\,\mathrm{m}^3 &= 1\,000\,000\,\mathrm{cm}^3.
\end{aligned}
$$

Avec les unités composées, manipuler le numérateur et le dénominateur séparément. Comme $1\,\mathrm{km}=1\,000\,\mathrm{m}$ et $1\,\mathrm{h}=3\,600\,\mathrm{s}$, nous obtenons $54\,\mathrm{km/h}=\dfrac{54\cdot 1\,000}{3\,600}\,\mathrm{m/s}=15\,\mathrm{m/s}$.
:::

## Ensembles et diagrammes

:::definizione{#insiemi titolo="Appartenance et inclusion"}
Un **ensemble** est une collection d’éléments. La notation $x\in A$ indique que $x$ est un élément de $A$. Nous écrivons $A\subseteq B$ si chaque élément de $A$ appartient également à $B$. L’inclusion concerne deux ensembles, de sorte qu’un nombre et l’ensemble contenant juste ce nombre jouent des rôles différents. Si $A=\{1,4\}$, alors $1\in A$ et $\{1\}\subseteq A$.

Le jeu vide $\varnothing$ est un sous-ensemble de chaque jeu. Lorsque chacun des deux ensembles est un sous-ensemble de l’autre, ils ont les mêmes éléments et sont donc égaux.
:::

:::definizione{titolo="Réunion, intersection et complémentaire"}
La **réunion** $A\cup B$ contient les éléments qui appartiennent à au moins un des deux ensembles. L’**intersection** $A\cap B$ contient ceux qui appartiennent aux deux. Le complément de $A$ par rapport à un ensemble universel $U\supseteq A$ est $A^c=U\setminus A$ et se compose des éléments de $U$ à l’extérieur de $A$.

Pour un univers fini, nous pouvons compter dans quatre régions disjointes. Chaque élément est en $A$ seulement, en $B$, dans les deux ou dans aucun des deux. Puisque $\lvert A\rvert+\lvert B\rvert$ compte l’intersection deux fois, le nombre d’éléments dans l’union est $\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$.
:::

:::esempio{titolo="Passer d’une liste à un diagramme"}
Soit $U=\{1,2,3,4,5,6,7,8\}$, $A=\{1,3,4,8\}$ et $B=\{3,5,8\}$. Nous avons $A\cap B=\{3,8\}$ parce que $3$ et $8$ sont des éléments partagés. La réunion compte $4+3-2=5$ éléments. Les éléments qui n’appartiennent pas à la réunion sont donc $2$, $6$ et $7$.

::venn{tipo="due" nomi="A,B" ambiente="U" universo=1 zone="ab" elementi="a:1,4;ab:3,8;b:5;u:2,6,7" titolo="Les éléments 3 et 8 appartiennent à l’intersection de A et B"}
:::

:::definizione{titolo="Produit cartésien"}
Le **Produit cartésien** $A\times B$ se compose de paires ordonnées $(a,b)$ avec $a\in A$ et $b\in B$. Chaque élément de $A$ peut être jumelé à chaque élément de $B$, donc pour les ensembles finis $\lvert A\times B\rvert=\lvert A\rvert\,\lvert B\rvert$.

Par exemple, si $A=\{p,q\}$ et $B=\{1,2\}$, alors $A\times B=\{(p,1),(p,2),(q,1),(q,2)\}$. Dans $B\times A$, la première entrée de chaque paire est un nombre. L’ordre de la paire enregistre le rôle de chaque choix.
:::

:::osservazione{titolo="Complémentaire d’une réunion ou d’une intersection"}
Un élément de $U$ est hors de l’union s’il est hors des deux ensembles. Par conséquent, $(A\cup B)^c=A^c\cap B^c$. Un élément de $U$ est situé à l’extérieur de l’intersection s’il est situé à l’extérieur d’au moins un des ensembles. Donc $(A\cap B)^c=A^c\cup B^c$.
:::

## Polynômes et factorisation

:::definizione{#polinomi titolo="Termes semblables et opérations"}
Un polynôme dans $x$ est une somme finie de termes $ax^n$, où chaque coefficient $a$ est réel et chaque exposant $n$ est un entier non négatif. Les coefficients de termes avec la même puissance peuvent être ajoutés. Par exemple, $3x^2-5x+2x^2=5x^2-5x$.

Pour multiplier deux polynômes, la loi distributive associe chaque terme du premier à chaque terme du second. Par exemple, $(x-6)(x+2)=x^2+2x-6x-12=x^2-4x-12$. Les termes croisés déterminent le coefficient de $x$.
:::

:::definizione{titolo="Identités remarquables et facteurs communs"}
La loi distributive permet à la fois l’expansion et la factorisation. Par exemple, $12x^3-8x^2=4x^2(3x-2)$ parce que $4x^2$ divise les deux termes.

Voici les identités les plus utiles.
$$
\begin{aligned}
(a+b)^2 &= a^2+2ab+b^2,\\[6pt]
(a-b)^2 &= a^2-2ab+b^2,\\[6pt]
(a-b)(a+b) &= a^2-b^2.
\end{aligned}
$$
Les deux premiers suivent en multipliant deux binomiaux identiques. Dans la troisième identité, les termes croisés s’annulent. C’est comment reconnaître une différence de carrés comme $25x^2-9=(5x-3)(5x+3)$.
:::

:::esempio{titolo="Factoriser un trinôme du second degré unitaire"}
Supposons que nous voulions facteur $x^2-x-20$. Pour l’écrire sous la forme de $(x+r)(x+s)$, nous avons besoin de $r+s=-1$ et $rs=-20$. Les numéros $4$ et $-5$ répondent à ces conditions, donc
$$
x^2-x-20=(x+4)(x-5).
$$
La factorisation résout l’équation correspondante parce que le produit est zéro exactement quand $x=-4$ ou $x=5$.
:::

:::attenzione{titolo="Déterminer l’ensemble de définition avant de simplifier"}
La fraction $\dfrac{x^2-16}{x-4}$ est définie pour $x\ne 4$. Sur ce domaine, annuler le facteur $x-4$ donne $x+4$. L’expression originale reste indéfinie à $x=4$ même si $x+4$ y est égal à $8$. Les valeurs exclues proviennent du problème initial.
:::

:::osservazione{titolo="Divisibilité par un polynôme du premier degré"}
La division du polynôme $P(x)$ par $x-r$ donne un quotient $Q(x)$ et un reste constant $k$. Ainsi, $P(x)=(x-r)Q(x)+k$. Substituer $x=r$ donne $P(r)=k$. $P(x)$ est donc divisible par $x-r$ exactement quand $P(r)=0$. Par exemple, $P(x)=x^3-2x+1$ a le facteur $x-1$, parce que $P(1)=1-2+1=0$.
:::

## Puissances et racines

:::definizione{#potenze-radicali titolo="Exposants entiers"}
Pour un entier positif $n$, $a^n$ indique le produit de facteurs $n$ égal à $a$. Pour $a\ne0$, nous avons défini $a^0=1$ et $a^{-n}=\dfrac1{a^n}$. La base $0$ est autorisée avec des exposants entiers positifs.

Lorsque les expressions sont définies, les règles sont
$$
a^m a^n=a^{m+n},\qquad
\frac{a^m}{a^n}=a^{m-n},\qquad
(a^m)^n=a^{mn}.
$$
Le quotient nécessite $a\ne0$. Par exemple, $\dfrac{2^7}{2^4}=2^{7-4}=8$. Lorsqu’on additionne des puissances, aucune règle analogue ne permet d’additionner les exposants.
:::

:::definizione{titolo="Racines d’indice pair ou impair"}
La racine carrée $\sqrt{u}$ est définie pour $u\ge0$ et est le **nombre positif ou nul** dont le carré est $u$. Il s’ensuit que $\sqrt{x^2}=|x|$, y compris lorsque $x$ est négatif. Par exemple, $\sqrt{(-7)^2}=7$. L’équation $x^2=49$ a à la fois $7$ et $-7$ comme solutions.

Pour une racine d’indice impair, le radicande peut être n’importe quel nombre réel. Par exemple, $\sqrt[3]{-27}=-3$ parce que $(-3)^3=-27$. Pour $a>0$, la puissance rationnelle $a^{\frac{m}{n}}$ indique $\sqrt[n]{a^m}$, où $m$ est un entier et $n$ un entier positif.
:::

:::esempio{titolo="Radicaux semblables et conditions d’existence"}
Comme $72=36\cdot 2$ et $8=4\cdot 2$, nous avons
$$
\sqrt{72}-2\sqrt{8}
=6\sqrt{2}-4\sqrt{2}
=2\sqrt{2}.
$$

Pour la fraction $\dfrac{1}{\sqrt{2x-6}}$, le radicande doit être non négatif et le dénominateur non nul. Ensemble, ces conditions donnent $2x-6>0$, donc $x>3$.
:::

:::attenzione{titolo="Racine d’une somme"}
Pour $u,v\ge0$, le produit $\sqrt{u}\sqrt{v}$ est égal à $\sqrt{uv}$. Une racine carrée d’une somme suit une règle différente. Avec $u=9$ et $v=16$, nous avons $\sqrt{9+16}=5$, alors que $\sqrt9+\sqrt{16}=7$. La loi distributive s’applique à la multiplication par rapport à l’addition.
:::

:::esempio{titolo="Rendre un dénominateur rationnel"}
Comme $(\sqrt{11}+3)(\sqrt{11}-3)=11-9=2$,
$$
\frac{2}{\sqrt{11}+3}
=\frac{2(\sqrt{11}-3)}{(\sqrt{11}+3)(\sqrt{11}-3)}
=\sqrt{11}-3.
$$
L’expression $\sqrt{11}-3$ est le conjugué du dénominateur. Le fait de multiplier le numérateur et le dénominateur par le conjugué fait du nouveau dénominateur une différence de carrés.
:::

:::esempio{titolo="Équations avec une racine carrée"}
L’équation $\sqrt{u}=v$ nécessite $v\geq 0$ et $u=v^2$. Le passage au carré donne la deuxième condition, et la racine carrée prend des valeurs non négatives. Pour $\sqrt{5-x}=x-3$, cela donne $x\geq 3$ et $5-x=(x-3)^2$. La seconde condition est équivalente à $(x-1)(x-4)=0$. $x=4$ seulement satisfait $x\geq 3$, et les deux membres sont égaux à $1$.
:::

## Formules et équations

:::definizione{#formule-equazioni titolo="Équations équivalentes"}
Une **équation** est une égalité contenant un inconnu. Ses solutions sont les valeurs de l’inconnu qui rendent l’égalité vraie. L’ajout ou la soustraction de la même quantité des deux côtés préserve les solutions. La division par une quantité est valable partout où elle est non nulle. Si cela dépend d’un paramètre ou de l’inconnu, considérez séparément le cas où il est zéro.

Pour une équation $ax=b$ avec $a\ne0$, nous avons $x=\dfrac{b}{a}$. Si $a=0$, chaque nombre réel satisfait à l’équation lorsque $b=0$, et aucun ne satisfait à celle-ci lorsque $b\ne0$.
:::

:::esempio{titolo="Isoler une variable dans une formule"}
La relation $P=2(l+w)$ donne le périmètre d’un rectangle avec les côtés $l$ et $w$. La division par $2$ donne $\dfrac{P}{2}=l+w$, donc
$$
w=\frac{P}{2}-l.
$$
Si $P=42\,\mathrm{cm}$ et $l=13\,\mathrm{cm}$, nous obtenons $w=8\,\mathrm{cm}$. Dans le modèle géométrique, la largeur est positive, de sorte que les données doivent généralement satisfaire $P>2l$.
:::

:::esempio{titolo="Conditions à respecter lors de la transformation d’une formule"}
Dans le modèle $v=\dfrac{s}{t}$, avec $t>0$, $v$ est la distance parcourue $s$ divisée par le temps pris. Le multipliage par $t$ donne $s=vt$, qui est valable pour chaque choix admissible des quantités originales. Pour obtenir $t=\dfrac{s}{v}$ nous avons aussi besoin de $v\ne0$. Si $s=v=0$, la relation originale est valable pour chaque $t>0$. Les deux réarrangements exigent donc des conditions différentes.
:::

:::definizione{titolo="Équations du second degré"}
Une équation du second degré a la forme $ax^2+bx+c=0$ avec $a\ne0$. Son **Discriminant** est $\Delta=b^2-4ac$. Quand $\Delta>0$, il y a deux racines réelles distinctes. Quand $\Delta=0$, il y a une vraie racine répétée. Quand $\Delta<0$, il n’y a pas de vraies racines. Dans les deux premiers cas, nous utilisons
$$
x=\frac{-b\pm\sqrt{\Delta}}{2a}.
$$

La formule suivante est la suivante : en multipliant l’équation par $4a$ et en complétant le carré, qui donne $(2ax+b)^2=\Delta$. Un nombre réel au carré est non négatif, donc le signe de $\Delta$ détermine les trois cas.
:::

:::esempio{titolo="Choisir une racine et vérifier le résultat"}
Un rectangle a des côtés $x$ et $x+5$ en centimètres et une surface $36\,\mathrm{cm}^2$. Le modèle nécessite $x>0$, donc nous résolvons $x(x+5)=36$ dans cette condition. Les facteurs d’équation comme $(x+9)(x-4)=0$. Les racines sont $-9$ et $4$, donc la largeur est $4\,\mathrm{cm}$. L’autre côté est $9\,\mathrm{cm}$ et leur produit est $36\,\mathrm{cm}^2$.
:::

## Inéquations et valeur absolue

:::definizione{#disequazioni titolo="Ordre et changement du sens d’une inégalité"}
Une **inégalité** compare deux expressions en utilisant $<$, $\leq$, $>$ ou $\geq$. Ses solutions sont les valeurs de l’inconnu pour lequel la comparaison est vraie. L’ajout de la même quantité des deux côtés préserve la direction. Multiplier ou diviser par un nombre positif le préserve également. Un multiplicateur négatif ou un diviseur inverse la direction car il inverse l’ordre sur la droite graduée.

Par exemple, $5-3x>11$ est équivalent à $-3x>6$. La division par $-3$ donne donc $x<-2$.
:::

:::definizione{titolo="Signe d’un produit ou d’un quotient"}
Les zéros des facteurs divisent la droite graduée en intervalles. À chaque intervalle, les signes des facteurs déterminent le signe du produit. Pour un quotient, les zéros du dénominateur séparent également les intervalles et sont toujours exclus de la solution.

Un facteur $(x-a)^2$ est positif des deux côtés de $a$ et zéro à $a$, de sorte que son signe ne change pas entre les deux intervalles adjacents. Si l’inégalité comprend l’égalité, inclure les zéros du numérateur où le dénominateur est non nul.
:::

:::esempio{titolo="Signe d’un trinôme du second degré"}
Considérer $-x^2+3x+4\ge0$. Le quadratique est $-(x+1)(x-4)$, donc ses zéros sont $x=-1$ et $x=4$. Entre eux, $x+1$ est positif et $x-4$ est négatif. Le signe moins tête fait le quadratique positif. Sur les intervalles extérieurs, les deux facteurs ont le même signe, de sorte que le quadratique est négatif. La solution est $[-1,4]$, les deux zéros étant inclus.

::grafico{f="-x^2+3*x+4" xmin=-3 xmax=6 ymin=-10 ymax=8 punti="-1,0;4,0" titolo="Le trinôme est positif ou nul entre ses deux racines, bornes comprises"}
:::

:::definizione{titolo="Équations et inéquations avec valeur absolue"}
Pour $r>0$, l’équation $|u|=r$ est équivalente à $u=r$ ou $u=-r$. La condition $|u|\le r$ est équivalente à $-r\le u\le r$. Pour un intervalle extérieur, $|u|>r$ est équivalent à $u<-r$ ou $u>r$. L’intervalle intérieur collecte de petites distances de zéro. Les deux intervalles extérieurs contiennent de grandes distances.

Lorsque $r=0$, l’inégalité $|u|\le0$ tient exactement quand $u=0$. Pour un seuil négatif $r<0$, $|u|\le r$ est impossible et $|u|>r$ est maintenu dans tout le domaine. Lorsque les deux côtés contiennent l’inconnu, nous pouvons diviser le problème en cas selon le signe de l’expression à l’intérieur de chaque valeur absolue.
:::

:::esempio{titolo="Distance à une valeur de référence"}
Considérer $|2x-5|>3$. Dans le premier cas, $2x-5<-3$, donc $x<1$. Dans le deuxième cas, $2x-5>3$, donc $x>4$. La solution est $(-\infty,1)\cup(4,+\infty)$. Les paramètres correspondent à des distances exactement égales au seuil et sont exclus.
:::

## Systèmes à deux inconnues

:::definizione{#sistemi titolo="Couples solutions"}
Une solution de **système** est une paire ordonnée $(x,y)$ satisfaisant à chaque équation. La substitution isole un inconnu dans une équation et remplace son expression dans l’autre. L’élimination combine les équations pour annuler un inconnu. Si les deux équations d’un système linéaire à deux variables représentent des lignes, ses solutions sont les points partagés par les lignes. Les droites peuvent se rencontrer en un seul point, être distinctes et parallèles, ou coïncider.
:::

:::esempio{titolo="Éliminer une inconnue"}
Considérons
$$
\begin{cases}
3x+2y=17,\\
x-2y=3.
\end{cases}
$$
L’ajout des deux équations donne $4x=20$, donc $x=5$. La deuxième équation donne $5-2y=3$, donc $y=1$. Dans le premier, $3\cdot 5+2\cdot 1=17$, confirmant que $(5,1)$ satisfait aux deux équations.
:::

:::osservazione{titolo="Droites parallèles distinctes ou confondues"}
Les équations $2x+y=4$ et $4x+2y=9$ sont incohérentes, car le doublement de la première donne $4x+2y=8$. Si la constante à droite de la deuxième équation était $8$, la première, satisfaisant, impliquerait la seconde. Les solutions seraient toutes des paires de $(x,4-2x)$ comme $x$ varie.
:::

:::esempio{titolo="Système comportant une condition du second degré"}
Nous voulons les paires dont la somme est $7$ et dont le produit est $10$. L’équation $x+y=7$ donne $y=7-x$. La seconde condition $xy=10$ donne $x(7-x)=10$, ou $x^2-7x+10=0$. En factorisant, on obtient
$$
(x-2)(x-5)=0.
$$
Pour $x=2$, nous obtenons $y=5$. Pour $x=5$, nous obtenons $y=2$. Les deux paires satisfont à la somme et aux conditions du produit, donc la solution est $\{(2,5),(5,2)\}$.
:::

:::osservazione{titolo="Vérifier qu’un couple est solution"}
Dans un système non linéaire, la substitution produit souvent une équation du second degré. Son discriminant peut donner deux, une ou zéro possibilité pour la variable restante. Chaque candidat détermine une paire qui peut être vérifiée par rapport aux deux équations originales. La substitution exclut toute solution supplémentaire introduite par le passage au carré. Lorsque vous divisez par une expression contenant l’inconnu, vérifiez séparément les valeurs qui rendraient le diviseur zéro.
:::
