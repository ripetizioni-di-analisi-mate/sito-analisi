---
titolo: "Variables aléatoires et lois discrètes"
sommario: "De la fonction de masse au choix d’une loi de Bernoulli, binomiale, géométrique, de Poisson ou hypergéométrique."
---

Aux chapitres 3 et 4, on a calculé les probabilités d’événements tels que « l’article est défectueux ». Dans de nombreux problèmes, la grandeur étudiée est un nombre qui dépend de l’issue de l’expérience, par exemple le nombre d’articles défectueux dans un échantillon ou le nombre d’appels reçus par un standard en une heure. Un tel nombre s’appelle une variable aléatoire. Ce chapitre traite des variables aléatoires qui prennent des valeurs isolées, comme les effectifs $0,1,2,\ldots$. Pour chacune, on calcule la probabilité de chaque valeur, la moyenne et la dispersion autour de cette moyenne.

Supposons par exemple que les articles produits par une machine soient défectueux avec une probabilité $0.02$, indépendamment les uns des autres, et que l’on en contrôle 100. D’après la loi binomiale, la probabilité d’obtenir plus de 4 articles défectueux est d’environ $0.05$. Le nombre moyen d’articles défectueux est $100\cdot0.02=2$.

L’espérance et la variance reprennent les formules de la moyenne et de la variance du chapitre 2 en remplaçant les fréquences relatives par les probabilités. Le chapitre 6 traite des variables aléatoires qui prennent toutes les valeurs d’un intervalle, comme une durée. Le chapitre 7 calcule des probabilités faisant intervenir plusieurs variables aléatoires et démontre les règles sur les sommes présentées ici. La loi binomiale est rapportée au chapitre 8, car la proportion de succès dans un échantillon est un nombre binomial divisé par la taille de l’échantillon, et de là elle entre dans les estimations et les tests des chapitres 9 à 11.

## Valeurs possibles et fonction de masse

:::definizione{#variabile-discreta titolo="Variable aléatoire discrète"}
On lance deux pièces. Les quatre issues « face, face », « face, pile », « pile, face » et « pile, pile » ont chacune pour probabilité $\dfrac14$. En comptant le nombre de faces obtenues, on associe à ces issues les valeurs respectives $2$, $1$, $1$ et $0$.

Soit $\Omega$ l’espace échantillon d’une expérience, c’est-à-dire l’ensemble de ses résultats (chapitre 3). Une **variable aléatoire** $X$ est une règle qui attribue un nombre réel à chaque résultat dans $\Omega$. La variable aléatoire est **discret** lorsque les valeurs qu’elle prend avec la probabilité positive forment un ensemble fini ou comptable et que leurs probabilités sont de $1$. Un ensemble de nombres est un ensemble infini dont les éléments peuvent être listés l’un après l’autre, comme les nombres naturels $0,1,2,\ldots$ (chapitre 1).

Le **support** d’une loi discrète est l’ensemble des valeurs $S_X$ de probabilité strictement positive. Pour le nombre de faces obtenues, $S_X=\{0,1,2\}$.

Pour un nombre $x$, $\{X=x\}$ désigne l’événement formé de toutes les issues auxquelles $X$ attribue la valeur $x$. Dans l’exemple, $\{X=1\}$ contient les issues « face, pile » et « pile, face », donc $P(X=1)=\dfrac14+\dfrac14=\dfrac12$.
:::

:::definizione{#massa titolo="Fonction de masse"}
Pour le nombre $X$ de faces obtenues en deux lancers, $P(X=0)=\dfrac14$, $P(X=1)=\dfrac12$ et $P(X=2)=\dfrac14$. Toutes les autres probabilités relatives à $X$ se déduisent de ces trois valeurs. Par exemple, la probabilité d’obtenir au moins une fois face vaut $P(X=1)+P(X=2)=\dfrac34$.

La **fonction de masse** de $X$ attribue à chaque nombre réel $x$ la probabilité $p_X(x)=P(X=x)$. Les valeurs $p_X(x)$ sont appelées masses. En dehors du support, la masse est zéro ; dans l’exemple, $p_X(1.5)=0$. Les masses sont non négatives et se résument à $1$ sur le support.

Pour un ensemble de valeurs $A$, la probabilité que $X$ tombe dans $A$ est la somme des masses des valeurs dans $A$ :
$$
P(X\in A)=\sum_{x\in S_X\cap A}p_X(x).
$$
La formule tient parce que les événements $\{X=x\}$ pour des valeurs distinctes sont disjoints, donc leurs probabilités ajoutent.

La façon dont la probabilité totale $1$ est partagée entre les valeurs de $X$ est appelée la **loi de probabilité** de $X$ ; pour une variable aléatoire discrète, la distribution est donnée par la fonction de masse de probabilité. Les distributions les plus courantes ont des noms, et la notation $X\sim\ldots$, qui se lit comme suit : « $X$ a une distribution... », indique la distribution de $X$.
:::

:::esempio{titolo="Normaliser une loi de probabilité"}
Le nombre de défauts $X$ signalés par un compteur prend les valeurs $0$, $1$ et $3$ avec les masses $c$, $3c$ et $4c$, respectivement. Comme ce sont toutes les valeurs possibles, les trois masses se résument à $1$. Donc
$$
c+3c+4c=1,\qquad c=\frac18.
$$
La constante est positive, donc toutes les masses sont non négatives et la table est une fonction de masse de probabilité. Les valeurs $1$ et $3$ se trouvent dans $(0,3]$, donc $P(0<X\le 3)=\dfrac38+\dfrac48=\dfrac78$. Le paramètre ouvert exclut la masse à $0$, alors que le paramètre fermé inclut la masse à $3$.

::grafico{xmin=-0.7 xmax=3.8 ymin=-0.09 ymax=0.66 nomi="x,p_X(x)" legenda=0 linee="0,0 0,0.125;1,0 1,0.375;3,0 3,0.5" punti="0,0.125,pieno;1,0.375,pieno;3,0.5,pieno" etichette="0.16,0.17,⅛;1.16,0.42,⅜;3.13,0.545,½" titolo="Les masses à 1 et 3 contribuent à la probabilité de l’intervalle. La masse à 0 est exclue."}
:::

:::attenzione
Un tableau de nombres qui se résument à $1$ est une fonction de masse de probabilité seulement si chaque nombre est non négatif. Les nombres $-\dfrac14$, $\dfrac12$ et $\dfrac34$ sont des montants de $1$, mais la première est négative et donc pas une probabilité.

Si les masses dépendent d’un paramètre, le signe de chaque masse individuelle doit également être vérifié. Les masses $\dfrac{1+c}{2}$ et $\dfrac{1-c}{2}$ sont de $1$ pour chaque $c$, mais les deux sont non négatives seulement pour $-1\le c\le1$.
:::

## La fonction de répartition et ses sauts

:::definizione{#ripartizione-discreta titolo="Fonction de répartition"}
Pour le nombre $X$ de faces obtenues en deux lancers, la probabilité d’obtenir au plus une fois face vaut $P(X\le1)=\dfrac14+\dfrac12=\dfrac34$. De plus, $P(X\le1.5)=\dfrac34$ car aucune valeur n’est possible entre $1$ et $1.5$.

La **fonction de répartition** de $X$ est $F_X(t)=P(X\le t)$, où $t$ est n’importe quel seuil réel. Elle est obtenue en ajoutant les masses des valeurs qui ne dépassent pas le seuil. De plus, pour chaque $a<b$, l’événement $\{X\le b\}$ est l’union des deux événements disjoints $\{X\le a\}$ et $\{a<X\le b\}$, de sorte que la probabilité d’un intervalle est la différence de deux valeurs de la fonction de répartition :
$$
F_X(t)=\sum_{\substack{x\in S_X\\x\le t}}p_X(x),
\qquad P(a<X\le b)=F_X(b)-F_X(a).
$$

La fonction est non décroissante car, lorsque $t$ augmente, des valeurs avec une masse non négative sont ajoutées. La valeur que prend la fonction juste avant $t$, c’est-à-dire sa limite à gauche, est écrite $F_X(t^-)$ et égale la probabilité $P(X<t)$ des valeurs strictement inférieures à $t$. Alors
$$
p_X(t)=F_X(t)-F_X(t^-),
$$
c’est-à-dire que la masse à $t$ est la hauteur du saut de la fonction de répartition à $t$. Toutes les masses peuvent donc être récupérées de la fonction de répartition ; en effet, les tableaux des distributions les plus courantes énumèrent les valeurs de $F_X$.
:::

:::esempio{titolo="Lire une fonction de répartition"}
Soit $X$ le nombre de requêtes observées sur un court intervalle, avec des masses $\dfrac14$, $\dfrac12$ et $\dfrac14$ respectivement à $0$, $1$ et $2$. La fonction de répartition est égale à $0$ sous $0$, $\dfrac14$ de $0$ inclusive à $1$, $\dfrac34$ de $1$ inclusive à $2$ exclusive, et $1$ de $2$ vers le haut. En particulier, $F_X(1)=\dfrac34$ parce que la masse à $1$ est déjà incluse. Par comparaison, $F_X(1^-)=\dfrac14$. Le saut entre les deux niveaux est $\dfrac34-\dfrac14=\dfrac12$, égal à $P(X=1)$.

::grafico{linee="-1,0 0,0;0,0.25 1,0.25;1,0.75 2,0.75;2,1 3.2,1" punti="0,0,vuoto;0,0.25,pieno;1,0.25,vuoto;1,0.75,pieno;2,0.75,vuoto;2,1,pieno" xmin=-1 xmax=3.2 ymin=-0.15 ymax=1.2 nomi="t,F_X(t)" etichette="-0.25,0.25,¼;0.7,0.75,¾" legenda=0 titolo="Fonction de répartition présentant des sauts en 0, 1 et 2"}

La probabilité $P(1<X\le 2)$ est $F_X(2)-F_X(1)=1-\dfrac34=\dfrac14$. Inclure le paramètre inférieur donne à la place $P(1\le X\le 2)=F_X(2)-F_X(1^-)=1-\dfrac14=\dfrac34$. La différence entre les deux réponses est la masse à $1$.
:::

## Espérance, variance et transformations

:::definizione{#momenti titolo="Moments d’une variable aléatoire discrète"}
Pour le nombre $X$ de faces obtenues en deux lancers, la moyenne des valeurs $0$, $1$, $2$ pondérées par leurs probabilités est
$$
0\cdot\frac14+1\cdot\frac12+2\cdot\frac14=1.
$$
Il s’agit de la moyenne pondérée du chapitre 2, avec probabilités à la place des fréquences relatives.

La moyenne **espérance mathématique** $E[X]$, également appelée la moyenne de $X$, est cette moyenne pondérée :
$$
E[X]=\sum_{x\in S_X}x\,p_X(x).
$$
Lorsque le support est infini, la somme est une série, et l’espérance n’est définie que si la série converge absolument, c’est-à-dire si $\sum_{x\in S_X}|x|p_X(x)<\infty$. Si $X$ ne prend pas de valeurs négatives et que la série diverge, on définit $E[X]=+\infty$.

Pour une fonction $g$, l’espérance de $g(X)$ est calculée à partir du tableau pour $X$ en remplaçant chaque valeur $x$ par $g(x)$ :
$$
E[g(X)]=\sum_{x\in S_X}g(x)\,p_X(x),
$$
chaque fois que la somme converge absolument. Avec $g(x)=x^2$ cela donne $E[X^2]$ ; pour les deux pièces, $E[X^2]=0^2\cdot\dfrac14+1^2\cdot\dfrac12+2^2\cdot\dfrac14=\dfrac32$, qui diffère de $(E[X])^2=1$. Le numéro $E[X^k]$ est appelé le moment de l’ordre $k$ ; $E[X]$ est le premier moment et $E[X^2]$ le second.

Avec $g(x)=a+bx$ la formule précédente donne $E[a+bX]=a\sum_{x}p_X(x)+b\sum_{x}x\,p_X(x)=a+bE[X]$, parce que les masses se résument à $1$. De plus, pour deux variables aléatoires $X$ et $Y$ avec des espérances finies,
$$
E[X+Y]=E[X]+E[Y],
$$
même lorsque $X$ et $Y$ sont dépendantes. La démonstration figure au chapitre 7. Pour la somme des résultats de deux dés, par exemple, $E[X+Y]=3.5+3.5=7$ car chaque dé donne en moyenne $\dfrac{1+2+\cdots+6}{6}=3.5$. Cette propriété s’appelle la **linéarité** de l’espérance.

Soit $\mu=E[X]$ ; la lettre grecque $\mu$ est lue mu. Les écarts de $X$ par rapport à sa moyenne sont de $X-\mu$. Si $E[X^2]<\infty$, la **variance** de $X$ est la moyenne des écarts au carré :
$$
\operatorname{Var}(X)=E[(X-\mu)^2]=E[X^2]-\mu^2.
$$
La seconde expression suit en élargissant le carré, $(X-\mu)^2=X^2-2\mu X+\mu^2$, et en appliquant la linéarité : $E[X^2]-2\mu E[X]+\mu^2=E[X^2]-\mu^2$. Pour les deux pièces, les écarts sont $-1$, $0$, $1$, donc $\operatorname{Var}(X)=1\cdot\dfrac14+0\cdot\dfrac12+1\cdot\dfrac14=\dfrac12$, et la deuxième formule donne $\dfrac32-1=\dfrac12$. La racine carrée de la variance est appelée écart type et possède les mêmes unités que $X$ ; elle indique à quelle distance les valeurs de $X$ se situent généralement de la moyenne.

Deux variables aléatoires $X$ et $Y$ sont indépendantes lorsque, pour chaque paire de valeurs $x$ et $y$, les événements $\{X=x\}$ et $\{Y=y\}$ sont indépendants au sens du chapitre 4, c’est-à-dire $P(X=x,\,Y=y)=P(X=x)\,P(Y=y)$, où la virgule signifie que les deux événements se produisent. Les résultats de deux dés séparés sont indépendants. Plusieurs variables aléatoires $X_1,\ldots,X_n$ sont indépendantes lorsque, pour chaque choix de valeurs $x_1,\ldots,x_n$, les événements $\{X_1=x_1\},\ldots,\{X_n=x_n\}$ sont mutuellement indépendants (chapitre 4). Pour les variables aléatoires indépendantes avec des variances finies, la variance de la somme est la somme des variances, $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$ ; cela aussi est prouvé au chapitre 7.
:::

:::esempio{titolo="Espérance d’un gain"}
Un prix $X$ vaut $0\,\mathrm{EUR}$ avec probabilité $\dfrac12$, $4\,\mathrm{EUR}$ avec probabilité $\dfrac14$, et $8\,\mathrm{EUR}$ avec probabilité $\dfrac14$. En euros on obtient
$$
\begin{aligned}
E[X]&=0\cdot\frac12+4\cdot\frac14+8\cdot\frac14=3,\\[6pt]
E[X^2]&=0^2\cdot\frac12+4^2\cdot\frac14+8^2\cdot\frac14=20,\\[6pt]
\operatorname{Var}(X)&=20-3^2=11.
\end{aligned}
$$
La moyenne est de $3\,\mathrm{EUR}$ même si le prix réel ne prend que les trois montants déclarés. La variance est $11\,\mathrm{EUR}^2$ et l’écart type est $\sqrt{11}\approx3.32\,\mathrm{EUR}$. Avec un billet coûtant $3\,\mathrm{EUR}$, le gain net est $X-3$, et par linéarité le gain net attendu est $E[X]-3=0$. Le gain d’une seule pièce est plutôt $-3$, $1$ ou $5\,\mathrm{EUR}$, selon le résultat.

::grafico{xmin=-0.8 xmax=9.3 ymin=-0.07 ymax=0.66 nomi="x,p_X(x)" legenda=0 linee="0,0 0,0.5;4,0 4,0.25;8,0 8,0.25" punti="0,0.5,pieno;4,0.25,pieno;8,0.25,pieno" segmenti="3,0,3,0.56" etichette="3,0.61,E[X] = 3;0.35,0.54,½;4.35,0.29,¼;8.35,0.29,¼" titolo="Probabilités associées aux montants des gains en euros. La valeur moyenne $E[X]=3$ se situe entre les valeurs possibles $0$ et $4$ et n’est pas une valeur possible de $X$."}
:::

::::teorema{#momenti-affini titolo="Moments d’une transformation affine"}
Si les prix de l’exemple précédent sont doublés et que $1\,\mathrm{EUR}$ est ajouté, le nouveau prix $Y=1+2X$ vaut $1$, $9$ et $17\,\mathrm{EUR}$ avec probabilités $\dfrac12$, $\dfrac14$ et $\dfrac14$. Le calcul direct donne $E[Y]=7=1+2\cdot3$ et $E[Y^2]=93$, donc $\operatorname{Var}(Y)=93-49=44=2^2\cdot11$. La constante ajoutée ne change pas la variance, tandis que le facteur $2$ la multiplie par $4$.

En général, laissez $Y=a+bX$, où $a,b\in\mathbb R$. Si $X$ a une espérance finie, $E[Y]=a+bE[X]$. Si son deuxième moment est aussi fini, $\operatorname{Var}(Y)=b^2\operatorname{Var}(X)$.

:::dimostrazione
La formule de la moyenne est la linéarité de l’espérance. Par conséquent, l’écart de $Y$ par rapport à sa moyenne est de
$$
Y-E[Y]=a+bX-a-bE[X]=b(X-E[X]).
$$
Le passage au carré donne $(Y-E[Y])^2=b^2(X-E[X])^2$. La prise des espérances et le déplacement de la constante $b^2$ vers l’extérieur par linéarité donnent $\operatorname{Var}(Y)=b^2\operatorname{Var}(X)$.
:::

Le doublement des prix double donc l’écart type, qui est la racine carrée de la variance. Avec $a=0$ et $b=-1$, on obtient $\operatorname{Var}(-X)=\operatorname{Var}(X)$. Par conséquent, si $X$ et $Y$ sont indépendants, il en va de même pour $X$ et $-Y$, et $\operatorname{Var}(X-Y)=\operatorname{Var}(X)+\operatorname{Var}(-Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$ ; avec les variances $1$ et $4$, la différence a la variance $5$.
::::

## Épreuves de Bernoulli et loi binomiale<span id="épreuves-de-bernoulli-et-effectifs-de-loi-binomiale"></span>

:::definizione{#bernoulli titolo="Variables indicatrices et loi de Bernoulli"}
Lorsqu’on lance un dé, la variable aléatoire égale à $1$ si l’on obtient un $6$ et à $0$ sinon prend la valeur $1$ avec la probabilité $\dfrac16$ et la valeur $0$ avec la probabilité $\dfrac56$.

Pour un événement $A$ avec probabilité $p$, le **indicateur** $I_A$ est la variable aléatoire qui est égale à $1$ lorsque $A$ se produit et $0$ autrement ; c’est le même indicateur utilisé pour compter les données au chapitre 1. Ensuite, $I_A$ a la distribution **Bernoulli** avec le paramètre $p$, où $0\le p\le 1$, écrit $I_A\sim\operatorname{Bernoulli}(p)$. Son espérance vaut $E[I_A]=1\cdot p+0\cdot(1-p)=p$. Comme $0^2=0$ et $1^2=1$, nous avons $I_A^2=I_A$, donc $E[I_A^2]=p$ et
$$
E[I_A]=p,\qquad
\operatorname{Var}(I_A)=p-p^2=p(1-p).
$$
Pour l’obtention d’un $6$ avec le dé, $E[I_A]=\dfrac16$ et $\operatorname{Var}(I_A)=\dfrac5{36}$.

Les indicateurs expriment un nombre en somme. Si $A_i$ est l’événement où l’unité $i$ passe une inspection, le nombre d’unités qui passe est $I_{A_1}+\cdots+I_{A_n}$ : avec trois unités et résultats passent, échouent, passent, la somme est $1+0+1=2$. Par linéarité, le nombre prévu d’unités qui passent est $P(A_1)+\cdots+P(A_n)$ ; ce calcul donne la moyenne des lois binomiales et hypergéométriques.
:::

::::teorema{#binomiale titolo="Loi binomiale"}
On lance trois fois un dé et on compte le nombre de $6$ obtenus. On peut obtenir exactement un $6$ de trois façons, selon que le $6$ apparaît au premier, au deuxième ou au troisième lancer. Par indépendance des lancers, chaque suite a pour probabilité $\dfrac16\left(\dfrac56\right)^2=\dfrac{25}{216}$, donc la probabilité d’obtenir exactement un $6$ est $3\cdot\dfrac{25}{216}=\dfrac{25}{72}$.

Chaque répétition de l’expérience est appelée un essai, et le résultat étant compté (ici le $6$) est appelé un succès. En général, effectuer des essais indépendants $n\ge 1$, c’est-à-dire des essais dont les résultats sont mutuellement indépendants au sens du chapitre 4, chacun avec la même probabilité de succès $p$. Le nombre de succès $X$ a la distribution **binomiale** avec les paramètres $n$ et $p$, écrit $X\sim\operatorname{Bin}(n,p)$. Pour $0<p<1$,
$$
P(X=k)=\binom nk p^k(1-p)^{n-k},
\qquad k=0,\ldots,n,
$$
où $\binom nk$ est le coefficient binomial du chapitre 3, c’est-à-dire le nombre de façons de choisir $k$ objets parmi $n$. Son espérance vaut $np$ et sa variance $np(1-p)$. Si $p=0$ ou $p=1$, l’effectif est constant et vaut respectivement $0$ ou $n$. Les formules de la moyenne et de la variance restent valables. Pour les trois lancers du dé, la moyenne vaut $3\cdot\dfrac16=\dfrac12$.

:::dimostrazione
Corriger les positions $k$ des essais réussis. Par indépendance, la séquence avec succès dans ces positions et échecs ailleurs a probabilité $p^k(1-p)^{n-k}$. Il y a des choix de positions $\binom nk$ et ils donnent différentes séquences, c’est-à-dire des événements disjoints, donc la masse est le nombre de choix multiplié par la probabilité de chacun.

Soit $I_i$ l’indicateur de succès dans l’essai $i$, pour $i=1,\ldots,n$. Ensuite $X=I_1+\cdots+I_n$, et chaque $I_i$ est Bernoulli avec le paramètre $p$. Par linéarité de l’espérance, $E[X]=p+\cdots+p=np$. Les indicateurs sont indépendants parce que les essais sont ; pour les variables aléatoires indépendantes, la variance de la somme est la somme des variances, donc $\operatorname{Var}(X)=n\,p(1-p)$.
:::

Au chapitre 8, la proportion de succès $\dfrac Xn$ sera utilisée pour estimer $p$ lorsqu’elle est inconnue.
::::

:::esempio{titolo="D’un événement défini par un seuil à son contraire"}
On lance quatre dés indépendamment et on note $X$ le nombre de $6$ obtenus. Chaque épreuve a pour probabilité de succès $\dfrac16$, donc $X\sim\operatorname{Bin}\left(4,\dfrac16\right)$. Obtenir au moins un $6$ est l’événement contraire de « toutes les épreuves échouent », donc
$$
P(X\ge 1)=1-P(X=0)=1-\left(\frac56\right)^4.
$$
Numériquement, $P(X=0)=\dfrac{625}{1296}$, donc $P(X\ge1)=\dfrac{671}{1296}\approx0.518$.

Pour l’événement $X\ge2$, le complément est $X\le1$, qui contient les deux valeurs $0$ et $1$. Les deux masses $P(X=0)$ et $P(X=1)=4\cdot\dfrac16\left(\dfrac56\right)^3=\dfrac{500}{1296}$ sont donc soustraites de $1$, donnant $P(X\ge2)=\dfrac{171}{1296}\approx0.132$.

::grafico{xmin=-0.7 xmax=4.8 ymin=-0.06 ymax=0.6 nomi="k,P(X = k)" legenda=0 linee="0,0 0,0.482253;1,0 1,0.385802;2,0 2,0.115741;3,0 3,0.015432;4,0 4,0.000772" punti="0,0.482253,pieno;1,0.385802,pieno;2,0.115741,pieno;3,0.015432,pieno;4,0.000772,pieno" segmenti="0.5,0,0.5,0.52" etichette="2.4,0.47,X ≥ 1" titolo="Masses de probabilité de $\operatorname{Bin}\left(4,\dfrac16\right)$. Les chiffres à droite de la ligne correspondent à au moins un $6$. Ceux à gauche forment le complément."}
:::

:::attenzione
La formule binomiale exige que la probabilité de succès soit la même à chaque épreuve. Si deux essais indépendants ont des probabilités $\dfrac14$ et $\dfrac34$, la probabilité de deux succès est $\dfrac14\cdot\dfrac34=\dfrac{3}{16}$ et le nombre moyen de succès est $\dfrac14+\dfrac34=1$. Une variable aléatoire $\operatorname{Bin}\left(2,\dfrac12\right)$ a la même moyenne, $1$, mais la probabilité $\dfrac14$ de deux succès. Deux chefs d’accusation ayant la même moyenne ont donc, dans ce cas, des distributions différentes.
:::

## Temps d’attente du premier succès et de plusieurs succès<span id="temps-dattente-géométrique-et-attente-de-plusieurs-succès"></span>

:::definizione{#geometrica titolo="Loi géométrique"}
On lance un dé jusqu’à obtenir un $6$. Le premier $6$ apparaît au troisième lancer avec la probabilité $\left(\dfrac56\right)^2\dfrac16=\dfrac{25}{216}$, car les deux premiers lancers sont des échecs et le troisième est un succès. Il apparaît après le deuxième lancer avec la probabilité $\left(\dfrac56\right)^2=\dfrac{25}{36}$, car il suffit que les deux premiers lancers soient des échecs.

En général, répéter des essais indépendants avec une probabilité de succès constante $p$, où $0<p<1$. Soit $T$ le nombre d’essais sur lesquels le premier succès se produit, en comptant ce procès ; $T$ est appelé le temps d’attente pour le premier succès et a la distribution **géométrique** avec le paramètre $p$. Le paramètre $q=1-p$ donne
$$
P(T=k)=q^{k-1}p,\quad k=1,2,\ldots,
\qquad P(T>m)=q^m,\quad m=0,1,\ldots.
$$
L’événement $T=k$ nécessite des échecs $k-1$ suivis d’un succès. L’événement $T>m$ nécessite plutôt que tous les premiers essais $m$ échouent. La probabilité $P(T>m)$ est appelée l’**origine** de la distribution au-delà de $m$, car c’est la somme des masses de toutes les valeurs supérieures à $m$.

L’espérance vaut $E[T]=\dfrac1p$ et la variance $\operatorname{Var}(T)=\dfrac{1-p}{p^2}$. Pour le dé, le premier $6$ apparaît en moyenne au sixième lancer. Dans le cas $p=1$, exclu par hypothèse, chaque épreuve est un succès, donc $T=1$ avec certitude. Les formules donnent encore $E[T]=1$ et $\operatorname{Var}(T)=0$. La variable aléatoire $T-1$ compte uniquement les échecs avant le premier succès et commence à $0$.
:::

:::osservazione
Les formules pour la moyenne et la variance de la loi géométrique suivent des queues. Si $T$ est égal à $k$, les événements $\{T>m\}$ qui se produisent sont ceux avec $m=0,1,\ldots,k-1$, c’est-à-dire exactement $k$. $T$ est donc la somme des indicateurs des événements $\{T>m\}$, pour $m=0,1,2,\ldots$, et sa espérance est la somme des queues :
$$
E[T]=\sum_{m=0}^{\infty}P(T>m)=\sum_{m=0}^{\infty}q^m=\frac{1}{1-q}=\frac1p.
$$
La somme a infiniment de termes ; l’échange d’attente et de somme est permis parce que les termes sont non négatifs.

Pour la variance, la même idée est appliquée à $T(T-1)$. Si $T=k$, alors $k(k-1)=2\,(0+1+\cdots+(k-1))=2\sum_{m=0}^{k-1}m$, $T(T-1)$ est la somme des nombres $2m$ pour lesquels $T>m$, et
$$
E[T(T-1)]=2\sum_{m\ge0}m\,P(T>m)=2\sum_{m\ge0}m\,q^m.
$$
Soit $S=\sum_{m\ge0}m\,q^m$. Multiplier par $q$ donne $qS=\sum_{m\ge0}m\,q^{m+1}=\sum_{m\ge1}(m-1)q^m$, donc $S-qS=\sum_{m\ge1}q^m=\dfrac{q}{1-q}$. Comme $1-q=p$, il s’ensuit que $S=\dfrac{q}{p^2}$ et $E[T(T-1)]=\dfrac{2q}{p^2}$. Alors
$$
E[T^2]=E[T(T-1)]+E[T]=\frac{2q}{p^2}+\frac1p,
\qquad
\operatorname{Var}(T)=\frac{2q}{p^2}+\frac1p-\frac1{p^2}=\frac{2q+p-1}{p^2}=\frac{q}{p^2},
$$
parce que $p-1=-q$.
:::

:::esempio{titolo="Probabilité ponctuelle et probabilité de queue"}
Soit $T$ le numéro du premier essai de succès, avec $p=\dfrac14$. La probabilité que le premier succès se produise au quatrième essai est $\left(\dfrac34\right)^3\dfrac14=\dfrac{27}{256}\approx0.105$. La probabilité qu’elle se produise après le quatrième essai est la queue $\left(\dfrac34\right)^4=\dfrac{81}{256}\approx0.316$. Le quatrième essai réussit dans le premier calcul et échoue dans le second. Pour un succès par le quatrième essai, le complément donne $1-\left(\dfrac34\right)^4=\dfrac{175}{256}$.

::grafico{xmin=-0.6 xmax=9.5 ymin=-0.035 ymax=0.31 nomi="k,P(T = k)" legenda=0 linee="1,0 1,0.25;2,0 2,0.1875;3,0 3,0.140625;4,0 4,0.105469;5,0 5,0.079102;6,0 6,0.059326;7,0 7,0.044495;8,0 8,0.033371" punti="1,0.25,pieno;2,0.1875,pieno;3,0.140625,pieno;4,0.105469,pieno;5,0.079102,pieno;6,0.059326,pieno;7,0.044495,pieno;8,0.033371,pieno" segmenti="4.5,0,4.5,0.27" etichette="2.5,0.29,T ≤ 4;6.7,0.29,T > 4" titolo="Les huit premières masses de la loi géométrique avec $p=\dfrac14$. Les masses à droite de la ligne, se sont poursuivies indéfiniment, somme de $\left(\dfrac34\right)^4$."}
:::

::::teorema{#geometrica-memoria titolo="Absence de mémoire"}
On lance un dé jusqu’à obtenir un $6$ et les trois premiers lancers n’ont donné aucun $6$. Par indépendance, la probabilité que les deux lancers suivants ne donnent pas non plus de $6$ est $\left(\dfrac56\right)^2$, comme au départ pour les deux premiers lancers.

En général, laissez $T$ avoir une loi géométrique avec $0<p<1$. Pour les entiers $m,k\ge 0$, $P(T>m+k\mid T>m)=P(T>k)$. Étant donné que les premiers essais $m$ ont échoué, la probabilité d’attendre plus de $k$ d’autres essais est la même qu’avant le début des essais.

:::dimostrazione
Selon la définition de probabilité conditionnelle (chapitre 4), $P(T>m+k\mid T>m)=\dfrac{P(\{T>m+k\}\cap\{T>m\})}{P(T>m)}$, avec $P(T>m)=q^m>0$. Si les premiers essais $m+k$ ont échoué, le premier $m$ a échoué aussi, donc $\{T>m+k\}$ est contenu dans $\{T>m\}$ et l’intersection est $\{T>m+k\}$. Donc
$$
P(T>m+k\mid T>m)
=\frac{P(T>m+k)}{P(T>m)}
=\frac{q^{m+k}}{q^m}=q^k.
$$
:::

La loi exponentielle du chapitre 6 a la même propriété pour les temps d’attente mesurés en continu.
::::

:::definizione{#binomiale-negativa titolo="Temps d’attente du r-ième succès"}
On lance un dé jusqu’à avoir obtenu deux fois le résultat $6$. Le deuxième $6$ apparaît au quatrième lancer lorsque les trois premiers lancers donnent exactement un $6$, à l’une des $\binom31=3$ positions possibles, et que le quatrième lancer donne un $6$. La probabilité est $3\left(\dfrac16\right)^2\left(\dfrac56\right)^2=\dfrac{25}{432}$.

En général, que $T_r$ soit le numéro du procès sur lequel le succès $r$ se produit, avec $r\ge1$ corrigé. Dans les mêmes conditions que pour la loi géométrique, $T_r$ a une distribution **binomiale négative**. Pour $k\ge r$,
$$
P(T_r=k)=\binom{k-1}{r-1}p^r(1-p)^{k-r}.
$$
Il doit y avoir exactement des succès $r-1$ dans les premiers essais $k-1$, et le dernier essai doit réussir.

Le nombre d’épreuves $T_r$ est la somme de $r$ temps d’attente, du départ au premier succès, puis du premier au deuxième succès, et ainsi de suite. Les épreuves sont indépendantes et de même probabilité de succès $p$. Chaque temps d’attente suit donc une loi géométrique de paramètre $p$ et d’espérance $\dfrac1p$. Par linéarité de l’espérance, $E[T_r]=\dfrac rp$. Pour obtenir deux fois $6$ avec un dé, il faut en moyenne $12$ lancers. Lorsque $r=1$, on retrouve la loi géométrique.
:::

## La loi de Poisson

:::definizione{#poisson titolo="Fonction de masse de la loi de Poisson"}
Les appels à un standard arrivent un à la fois, et leur nombre en une heure n’a pas de maximum fixe. On modélise ce type de dénombrement par la loi de Poisson.

La **Loi de Poisson** avec le paramètre $\lambda>0$ (la lettre grecque $\lambda$ est lue lambda) attribue aux nombres $k=0,1,2,\ldots$ les masses
$$
P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}.
$$
C’est écrit $X\sim\operatorname{Pois}(\lambda)$. Puisque la série exponentielle donne $\sum_{k\ge 0}\dfrac{\lambda^k}{k!}=e^\lambda$, la somme des masses à $e^{-\lambda}e^{\lambda}=1$. Aussi, $E[X]=\operatorname{Var}(X)=\lambda$, donc le paramètre $\lambda$ est le nombre moyen d’arrivées dans l’intervalle considéré. Avec $\lambda=2$, par exemple, la probabilité de ne pas arriver est $e^{-2}\approx0.135$.

Le rapport de deux masses consécutives est $\dfrac{P(X=k+1)}{P(X=k)}=\dfrac{\lambda}{k+1}$, donc les masses augmentent aussi longtemps que $k+1<\lambda$ et diminuent ; si $\lambda$ est un entier, les valeurs $\lambda-1$ et $\lambda$ ont la même masse, qui est la plus grande. La loi de Poisson avec le paramètre $np$ est approximative de la loi binomiale $\operatorname{Bin}(n,p)$ lorsqu’il y a de nombreux essais et que $p$ est petit, par exemple $n=100$ et $p=0.02$ ; seule la loi de Poisson attribue cependant une masse positive à des nombres supérieurs à $n$.

Un **processus de Poisson homogène** avec le taux $r$ est un modèle d’arrivées qui se produisent un à la fois, avec deux propriétés.

- Le nombre d’arrivées dans un intervalle de longueur $t$ a une loi de Poisson avec le paramètre $rt$.
- Les nombres d’arrivées à intervalles disjoints, c’est-à-dire les intervalles sans étirement en commun, sont indépendants.

Le taux $r$ est donc le nombre moyen d’arrivées par unité de temps, et $r$ et $t$ doivent utiliser la même unité de temps. Par la deuxième propriété, savoir combien d’arrivées se sont produites en une heure ne change pas la répartition du nombre d’arrivées dans l’heure suivante.
:::

:::esempio{titolo="Changer la durée d’observation"}
Les demandes à un serveur arrivent selon un processus de Poisson homogène avec taux d’arrivée $6$ par heure. Dans $20\,\mathrm{min}$, ou $\dfrac13\,\mathrm{h}$, le paramètre est $6\cdot\dfrac13=2$. Si $X$ est le nombre dans ces vingt minutes,
$$
P(X\le 1)=P(X=0)+P(X=1)=e^{-2}+2e^{-2}=3e^{-2}\approx0.406.
$$
Un nombre d’au moins deux est l’événement complémentaire et a la probabilité $1-3e^{-2}\approx0.594$.

::grafico{xmin=-0.7 xmax=5.8 ymin=-0.045 ymax=0.37 nomi="k,p_X(k)" legenda=0 linee="0,0 0,0.135335;1,0 1,0.270671;2,0 2,0.270671;3,0 3,0.180447;4,0 4,0.090224;5,0 5,0.036089" punti="0,0.135335,pieno;1,0.270671,pieno;2,0.270671,pieno;3,0.180447,pieno;4,0.090224,pieno;5,0.036089,pieno" segmenti="1.5,0,1.5,0.3" etichette="0.67,0.327,jusqu’à 1;3.5,0.327,2 ou plus" titolo="Six premières probabilités de la loi de Poisson de paramètre 2. La ligne sépare les deux masses en somme de celles qui en sont complémentaires."}
:::

:::osservazione
La relation $P(X=k+1)=\dfrac{\lambda}{k+1}P(X=k)$ s’inspire du rapport des deux masses, puisque $\lambda^{k+1}=\lambda\cdot\lambda^k$ et $(k+1)!=(k+1)\,k!$. À partir de $P(X=0)=e^{-\lambda}$ et en multipliant chaque fois par $\dfrac{\lambda}{k+1}$ produit toutes les masses.

Si $\lambda=3$, le rapport est $3$ pour $k=0$ et $\dfrac32$ pour $k=1$, de sorte que les masses augmentent de $0$ à $2$. Pour $k=2$, le rapport est $1$, donc $P(X=2)=P(X=3)=\dfrac92e^{-3}\approx0.224$. Pour $k\ge3$, le rapport est inférieur à $1$ et les masses diminuent. Par conséquent, $P(X=2)$ et $P(X=3)$ sont les deux plus grandes masses.
:::

:::osservazione
Pour $n=100$ et $p=0.02$, la probabilité exacte de succès nuls est $0.98^{100}\approx0.1326$, alors que la loi de Poisson avec le paramètre $np=2$ donne $e^{-2}\approx0.1353$.

Fixez $\lambda>0$ et définissez $p_n=\dfrac{\lambda}{n}$, de sorte que la moyenne $np_n=\lambda$ reste la même que $n$ pousse. Pour tout $k$ fixé, la probabilité binomiale en $k$ tend vers la probabilité de Poisson lorsque $n\to\infty$, car ses deux facteurs ont les limites suivantes.
$$
\binom nk\left(\frac{\lambda}{n}\right)^k=\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\frac{\lambda^k}{k!}\longrightarrow\frac{\lambda^k}{k!},
\qquad
\left(1-\frac{\lambda}{n}\right)^{n-k}\longrightarrow e^{-\lambda}.
$$
La première limite est maintenue parce que chacun des rapports $k$ $\dfrac nn,\dfrac{n-1}n,\ldots$ tend vers $1$ ; la seconde est la limite standard pour l’exponentielle.

Pour les comptes de $0$ à $5$, les masses des deux distributions diffèrent de moins de $0.003$, mais les supports restent différents, car la loi binomiale avec $n=100$ a un support $\{0,1,\ldots,100\}$, alors que la loi de Poisson a tous les nombres naturels comme support.

::grafico{xmin=-0.7 xmax=5.8 ymin=-0.035 ymax=0.33 nomi="k,masse" legenda=0 linee="-0.1,0 -0.1,0.13262;0.9,0 0.9,0.270652;1.9,0 1.9,0.273414;2.9,0 2.9,0.182276;3.9,0 3.9,0.090208;4.9,0 4.9,0.035347" punti="-0.1,0.13262,pieno;0.9,0.270652,pieno;1.9,0.273414,pieno;2.9,0.182276,pieno;3.9,0.090208,pieno;4.9,0.035347,pieno;0.1,0.135335,vuoto;1.1,0.270671,vuoto;2.1,0.270671,vuoto;3.1,0.180447,vuoto;4.1,0.090224,vuoto;5.1,0.036089,vuoto" segmenti="0.1,0,0.1,0.135335;1.1,0,1.1,0.270671;2.1,0,2.1,0.270671;3.1,0,3.1,0.180447;4.1,0,4.1,0.090224;5.1,0,5.1,0.036089" titolo="Masses de $\operatorname{Bin}(100;\,0.02)$ (solide) et de la loi de Poisson avec $\lambda=2$ (en pointillése), pour $k$ de $0$ à $5$. Les différences sont inférieures à $0.003$."}
:::

::::teorema{#momenti-poisson titolo="Calcul des moments de la loi de Poisson"}
Soit $X$ une variable de loi de Poisson de paramètre $\lambda>0$. Son premier moment est $E[X]=\lambda$, et l’espérance du produit $X(X-1)$ est $\lambda^2$. Le produit $X(X-1)$ compte les paires ordonnées d’arrivées distinctes en une seule observation : avec les arrivées de $3$ il y a des paires de $3\cdot2=6$. Sa espérance donne le deuxième moment, et donc la variance.

:::dimostrazione
Dans le calcul de $E[X]$, le terme pour $k=0$ est zéro. Pour $k\ge1$, $\dfrac{k}{k!}=\dfrac{1}{(k-1)!}$ ; calculer $\lambda$ et déplacer l’indice en réglant $j=k-1$. Cela donne
$$
E[X]=e^{-\lambda}\sum_{k=1}^{\infty}\frac{k\lambda^k}{k!}
=\lambda e^{-\lambda}\sum_{j=0}^{\infty}\frac{\lambda^j}{j!}
=\lambda e^{-\lambda}e^{\lambda}=\lambda.
$$
Dans le calcul de $E[X(X-1)]$, les termes pour $k=0$ et $k=1$ sont zéro. Pour $k\ge2$, $\dfrac{k(k-1)}{k!}=\dfrac{1}{(k-2)!}$ ; facteurz $\lambda^2$ et déplacez l’indice en réglant $j=k-2$, de sorte que la même série multipliée par $\lambda^2 e^{-\lambda}$ donne $\lambda^2$. Comme $X^2=X(X-1)+X$, la linéarité donne $E[X^2]=\lambda^2+\lambda$, et enfin $\operatorname{Var}(X)=E[X^2]-(E[X])^2=\lambda^2+\lambda-\lambda^2=\lambda$.
:::

Pour un compte de Poisson avec la moyenne $4$, la variance est donc $4$ et l’écart type est $\sqrt4=2$. L’écart type est exprimé dans la même unité que le nombre, c’est-à-dire en nombre d’arrivées.
::::

## Échantillonnage sans remise

:::definizione{#ipergeometrica titolo="Loi hypergéométrique"}
À partir d’un lot de $10$ avec $3$ défectueux, $2$ est tiré sans remise, avec toutes les paires également probables. Il y a des paires de $\binom{10}2=45$ ; celles avec exactement un numéro d’article défectueux $\binom31\binom71=21$, parce que l’article défectueux est choisi à partir de $3$ et l’autre article à partir de $7$. La probabilité d’un élément défectueux est donc $\dfrac{21}{45}=\dfrac7{15}$, comme dans les tirages sans remise du chapitre 3.

En général, une population de $N\ge1$ contient des unités $R$ d’intérêt, avec $0\le R\le N$. Un sous-ensemble d’unités $n$ est sélectionné uniformément, avec $1\le n\le N$, c’est-à-dire que tous les sous-ensembles $\binom Nn$ d’unités $n$ ont la même probabilité. Le nombre $X$ d’unités d’intérêt dans l’échantillon a une distribution **hypergéométrique**. Pour
$$
\max(0,n-(N-R))\le k\le\min(n,R)
$$
sa fonction de masse est
$$
P(X=k)=\frac{\binom Rk\binom{N-R}{n-k}}{\binom Nn}.
$$
Choisir les unités $k$ d’intérêt parmi les unités $R$ disponibles et $n-k$ de l’autre $N-R$. Le dénominateur compte tous les échantillons également probables.

Les paramètres du soutien proviennent de la composition de la population. Nous avons $k\le n$ et $k\le R$, donc $k\le\min(n,R)$. Les autres unités $n-k$ de l’échantillon sont au plus les $N-R$ disponibles, donc $k\ge n-(N-R)$, et aussi $k\ge0$.
:::

:::esempio{titolo="Bornes du support et probabilité exacte"}
Un lot contient des articles non défectueux $7$ et des articles défectueux $3$. Tirer $8$ articles au hasard, de façon uniforme et sans remise. Noter $X$ le nombre d’articles défectueux tirés. Comme seuls les articles non défectueux $7$ sont disponibles, au moins un article tiré doit être défectueux. Comme il n’y a que des éléments défectueux $3$, le support de $X$ est $\{1,2,3\}$. La probabilité de dessiner exactement un élément défectueux est
$$
P(X=1)=\frac{\binom31\binom77}{\binom{10}8}
=\frac{3}{45}=\frac1{15}.
$$
Cet événement nécessite les sept éléments non défectueux, de sorte que les trois échantillons favorables diffèrent seulement dans lequel l’élément défectueux a été tiré. Le même argument de comptage donne $P(X=2)=P(X=3)=\dfrac{21}{45}=\dfrac7{15}$ parce que $\binom32\binom76=\binom33\binom75=21$.

::grafico{xmin=-0.6 xmax=4.3 ymin=-0.06 ymax=0.6 nomi="k,P(X = k)" legenda=0 linee="1,0 1,0.066667;2,0 2,0.466667;3,0 3,0.466667" punti="1,0.066667,pieno;2,0.466667,pieno;3,0.466667,pieno" etichette="1.3,0.11,1⁄15;2.3,0.51,7⁄15;3.3,0.51,7⁄15" titolo="Nombre d’objets défectueux parmi $8$ tirés de $7$ non défectueux et $3$ défectueux. La valeur $0$ a une masse zéro car il n’y a que des éléments non-défendeurs $7$."}
:::

:::osservazione
Soit $p=\dfrac RN$ la proportion d’unités d’intérêt dans la population ; puis $E[X]=np$. En effet, si les unités $n$ sont tirées une à la fois, l’unité en position $i$ est également susceptible d’être l’une des unités $N$, donc c’est une unité d’intérêt avec probabilité $p$. Le nombre est la somme des indicateurs de position $n$, et la linéarité de l’espérance donne $E[X]=np$ même si les indicateurs sont dépendants. Pour $N>1$,
$$
\operatorname{Var}(X)=np(1-p)\frac{N-n}{N-1}.
$$
Le facteur $\dfrac{N-n}{N-1}$ est appelé correction de population finie. Si $n=N$, le nombre est toujours $R$ ; en effet, le facteur est zéro et la variance est de même. Avec remise, les tirages sont indépendants. L’effectif suit donc une loi binomiale et sa variance vaut $np(1-p)$. Avec $N=10$, $R=3$ et $n=2$, la variance est $0.42\cdot\dfrac89=\dfrac{28}{75}\approx0.373$ sans remise et $0.42$ avec remise.
:::

::::teorema{#dipendenza-campionamento titolo="Dépendance lors d’un échantillonnage en population finie"}
A partir d’un lot d’articles $10$ avec des articles $3$ défectueux, deux articles sont tirés sans remise. La première est défectueuse avec la probabilité $\dfrac3{10}$ ; si elle est, les éléments défectueux $2$ restent parmi $9$, de sorte que les deux sont défectueux avec la probabilité $\dfrac3{10}\cdot\dfrac29=\dfrac1{15}\approx0.067$. Avec des tirages indépendants, la même probabilité serait $\left(\dfrac3{10}\right)^2=0.09$.

En général, que $X$ soit le nombre d’unités d’intérêt dans un échantillon uniforme prélevé sans remise, avec $N>1$. Soit $I_i$ l’indicateur que la position $i$ contient une unité d’intérêt. Pour deux positions distinctes, la probabilité que les deux indicateurs soient égaux à $1$ est de
$$
E[I_i I_j]=\frac{R(R-1)}{N(N-1)}.
$$
Chaque indicatrice a pour espérance $p=\dfrac RN$. L’écart entre cette probabilité conjointe et $p^2$ vaut donc $-\dfrac{p(1-p)}{N-1}$. La variance hypergéométrique $np(1-p)\dfrac{N-n}{N-1}$ découle de cette différence.

:::dimostrazione
Par symétrie des positions, il suffit de considérer les deux premiers tirages. La première appartient au groupe d’intérêt avec probabilité $\dfrac RN$. Si elle appartient à ce groupe et $R>0$, la probabilité que la seconde lui appartienne est $\dfrac{R-1}{N-1}$, puisque le nombre d’unités d’intérêt et le nombre total d’unités ont diminué d’une. Multiplier les probabilités donne la formule, qui tient aussi pour $R=0$ parce que les deux indicateurs sont toujours zéro. La différence par rapport à $p^2$ est de
$$
\frac RN\cdot\frac{R-1}{N-1}-\frac RN\cdot\frac RN
=\frac RN\cdot\frac{N(R-1)-R(N-1)}{N(N-1)}
=\frac RN\cdot\frac{R-N}{N(N-1)}
=-\frac{p(1-p)}{N-1},
$$
parce que $\dfrac{R-N}{N}=-(1-p)$.

Pour la variance, $X-np$ est la somme des écarts $I_i-p$, pour $i=1,\ldots,n$ et $\operatorname{Var}(X)=E[(X-np)^2]$. L’élargissement du carré de la somme donne $n$ termes individuels $(I_i-p)^2$ et $n(n-1)$ produits $(I_i-p)(I_j-p)$ pour des positions distinctes, comptés dans l’ordre. Chacun des termes a pour espérance $E[(I_i-p)^2]=\operatorname{Var}(I_i)=p(1-p)$. Chaque produit a pour espérance
$$
E[(I_i-p)(I_j-p)]=E[I_iI_j]-p\,E[I_j]-p\,E[I_i]+p^2=E[I_iI_j]-p^2=-\frac{p(1-p)}{N-1}.
$$
En ajoutant,
$$
\operatorname{Var}(X)=np(1-p)-\frac{n(n-1)p(1-p)}{N-1}=np(1-p)\left(1-\frac{n-1}{N-1}\right)=np(1-p)\frac{N-n}{N-1}.
$$
:::

Lorsque $0<R<N$, la dépendance est négative. Après le tirage d’une unité de la catégorie étudiée, la probabilité d’en tirer une autre diminue (de $\dfrac3{10}$ à $\dfrac29$ dans l’exemple). Après le tirage d’une unité de l’autre catégorie, elle augmente et passe à $\dfrac39$. Ces variations maintiennent la même probabilité $p$ à chaque position, mais rendent les effectifs extrêmes moins probables qu’avec des tirages indépendants de même probabilité $p$. Dans l’exemple, tirer deux pièces défectueuses est moins probable, tout comme n’en tirer aucune, avec $\dfrac7{10}\cdot\dfrac69=\dfrac7{15}\approx0.467$ contre $0.7^2=0.49$. Si une catégorie ne contient pas assez d’unités pour atteindre un effectif extrême, celui-ci est impossible sans remise. C’est le cas si l’on veut tirer zéro pièce défectueuse parmi $8$ pièces choisies dans un lot de $7$ pièces conformes et $3$ défectueuses.
::::

## Sommes de dénombrements et choix d’une loi

::::teorema{#somme titolo="Sommes de dénombrements indépendants"}
Le nombre de faces obtenues en trois lancers d’une pièce suit la loi $\operatorname{Bin}\left(3,\dfrac12\right)$. Le nombre de faces obtenues en cinq lancers supplémentaires suit la loi $\operatorname{Bin}\left(5,\dfrac12\right)$. Le total est le nombre de faces en huit lancers, qui suit la loi $\operatorname{Bin}\left(8,\dfrac12\right)$.

En général, si $X$ et $Y$ sont des variables binomiales aléatoires indépendantes avec la même probabilité de succès $p$ et les comptes d’essai $n$ et $m$, leur somme a la distribution $\operatorname{Bin}(n+m,p)$. S’il s’agit de variables indépendantes au hasard Poisson avec les paramètres $\lambda_1$ et $\lambda_2$, leur somme a la distribution $\operatorname{Pois}(\lambda_1+\lambda_2)$.

:::dimostrazione
Pour la première affirmation, puisque $X$ et $Y$ sont indépendants, la probabilité de chaque paire de valeurs $X=j$, $Y=i$ est le produit des deux masses (la distribution de la paire, appelée la loi conjointe, est l’objet du chapitre 7). Les mêmes probabilités découlent du fait que le nombre de succès est compté dans deux groupes disjoints d’essais $n$ et $m$, tous indépendants avec le même $p$, donc $X+Y$ a la distribution du nombre de succès dans les essais $n+m$.

Pour la seconde, l’événement $\{X+Y=k\}$ est l’union des événements disjoints $\{X=j,\,Y=k-j\}$, pour $j=0,\ldots,k$. Par indépendance, chacun a la probabilité $P(X=j)\,P(Y=k-j)$, donc
$$
\begin{aligned}
P(X+Y=k)
&=\sum_{j=0}^k e^{-\lambda_1}\frac{\lambda_1^j}{j!}\,e^{-\lambda_2}\frac{\lambda_2^{k-j}}{(k-j)!}\\[6pt]
&=e^{-(\lambda_1+\lambda_2)}\sum_{j=0}^k\frac{\lambda_1^j\lambda_2^{k-j}}{j!(k-j)!}\\[6pt]
&=\frac{e^{-(\lambda_1+\lambda_2)}}{k!}
\sum_{j=0}^k\binom kj\lambda_1^j\lambda_2^{k-j}\\[6pt]
&=e^{-(\lambda_1+\lambda_2)}\frac{(\lambda_1+\lambda_2)^k}{k!}.
\end{aligned}
$$
La troisième étape multiplie et divise par $k!$, en utilisant $\dfrac{k!}{j!(k-j)!}=\binom kj$. La dernière égalité est la formule du binôme de Newton pour la puissance d’une somme, $(a+b)^k=\sum_{j=0}^k\binom kj a^j b^{k-j}$, avec $a=\lambda_1$ et $b=\lambda_2$.
:::

Si deux ruisseaux indépendants produisent en moyenne deux et trois arrivées dans la même heure, respectivement, et que leurs dénombrements sont Poisson, le total horaire est Poisson avec le paramètre $2+3=5$. La probabilité d’une heure sans arrivées est donc $e^{-5}\approx0.0067$.
::::

:::osservazione
La linéarité, $E[X+Y]=E[X]+E[Y]$, est également valable pour les variables aléatoires dépendantes, alors que la règle $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$ exige l’indépendance. Avec dépendance, le terme $2\operatorname{Cov}(X,Y)$ est ajouté à la somme des variances, où $\operatorname{Cov}$ est la covariance du chapitre 7. Dans le cas extrême $Y=X$, la somme est $2X$ et, par la règle pour les transformations d’affines, $\operatorname{Var}(2X)=4\operatorname{Var}(X)$, deux fois $\operatorname{Var}(X)+\operatorname{Var}(X)$.
:::

:::esempio{titolo="Quatre questions sur une même inspection"}
Un inspecteur teste les appareils et appelle un succès.

- Le nombre de dispositifs passant entre les inspections indépendantes $10$, chacune avec la même probabilité de passer, a une loi binomiale.
- Le nombre d’inspections jusqu’au premier passage, dans les mêmes conditions, a une répartition géométrique.
- Le nombre de dispositifs non défectueux parmi $10$ sélectionnés sans remise par un lot avec un nombre connu de dispositifs non défectueux a une distribution hypergéométrique.
- Le nombre d’alertes enregistrées en une heure, si les arrivées forment un procédé de Poisson homogène, a une loi de Poisson.

Dans les quatre cas, la variable aléatoire est un comptage, tandis que le support et la procédure utilisés pour recueillir les données déterminent la distribution.
:::
