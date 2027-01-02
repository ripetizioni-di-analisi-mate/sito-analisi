---
titolo: "Mesure et intégrale de Lebesgue"
sommario: "Mesurabilité, fonctions étagées et intégrale de Lebesgue. Théorème de convergence monotone, lemme de Fatou, convergence dominée et théorèmes de Tonelli et de Fubini."
---

## Tribus et mesures

:::definizione{#misura titolo="Espace mesuré"}
Un sigma-algèbre $\mathcal A$ sur $X$ contient $X$ et est fermé sous les compléments et les réunions comptables. Une **mesure** est une fonction $\mu:\mathcal A\to[0,+\infty]$ telle que $\mu(\varnothing)=0$ et
$$
\mu\left(\bigcup_{n=1}^{\infty}E_n\right)=\sum_{n=1}^{\infty}\mu(E_n)
$$
pour les ensembles mesurables disjoints. Le triple $(X,\mathcal A,\mu)$ est un espace de mesure. La monotonicité et la subadditivité sont présentes. Une propriété détient presque partout si les exceptions se trouvent dans un ensemble mesurable de mesure zéro. La mesure de comptage attribue chaque ensemble son nombre d’éléments, de sorte que les intégrales deviennent des sommes.
:::

:::osservazione
Le sigma-algèbre spécifie quels sous-ensembles peuvent être mesurés. La fermeture sous les compléments et les réunions comptables donne également la fermeture sous les intersections comptables. Par exemple, supposons que $E_n$ décrit l’événement qu’une valeur dépasse un seuil à l’étape $n$. L’événement qui se produit infiniment souvent est $\bigcap_{k=1}^\infty\bigcup_{n\ge k}E_n$. Les deux propriétés de fermeture d’un sigma-algèbre garantissent que cet ensemble est également mesurable.

Une additivité comptabilisation s’applique à une famille disjointe. Si les ensembles se chevauchent, remplacez-les d’abord par les nouvelles pièces successives $E_1$, $E_2\setminus E_1$, $E_3\setminus(E_1\cup E_2)$, et ainsi de suite. La réunion est inchangé et chaque point n’est compté qu’une seule fois.
:::

:::esempio{titolo="Mesure définie sur les éléments d’une partition"}
Soit $X=\{1,2,3,4,5,6\}$ et considérez les blocs $A=\{1,2\}$, $B=\{3\}$ et $C=\{4,5,6\}$. La famille de tous les réunions de ces blocs est un sigma-algèbre. Le complément d’un réunion est l’union des blocs laissés à l’écart, et tout réunion comptant choisit au plus trois blocs. L’attribution des masses de blocs $\dfrac14$, $\dfrac13$ et $\dfrac5{12}$, respectivement, donne une mesure de la masse totale. La mesure de $A\cup C$ est $\dfrac14+\dfrac5{12}=\dfrac23$. Le ensemble $\{1,3\}$ n’appartient pas à la sigma-algèbre car il ne contient qu’une partie du bloc $A$. Pour mesurer un sous-ensemble dans cet espace, il faut d’abord déterminer si c’est une union des blocs disponibles. Avec la sigma-algèbre de tous les sous-ensembles, on pourrait plutôt attribuer des masses séparées aux singletons.
:::

:::esempio{titolo="Deux intervalles qui se chevauchent"}
Les intervalles $[0,3]$ et $[2,4]$ ont des mesures $3$ et $2$. Leur partie commune $[2,3]$ a la mesure $1$. Nous pouvons ajouter la mesure de $[0,3]$ à celle de la nouvelle partie $(3,4]$. La mesure de la réunion est donc $4$. Il s’agit de la même valeur obtenue en soustrayant la mesure de l’intersection de la somme des deux mesures.

::grafico{linee="0,1 3,1;2,2 4,2;0,3 4,3" segmenti="0,0,0,3;2,0,2,2;3,0,3,3;4,0,4,3" etichette="1,1.25,A;2.7,2.25,B;1.7,3.25,A ∪ B" xmin=-0.5 xmax=4.6 ymin=-0.3 ymax=3.8 titolo="Les projections des segments montrent les paramètres de $A=[0,3]$, $B=[2,4]$ et leur union."}

:::

## Mesure de Lebesgue

:::definizione{#lebesgue titolo="Mesure extérieure et mesurabilité"}
Pour $E\subseteq\mathbb R$, définir
$$
m^*(E)=\inf\left\{\sum_n|I_n|:E\subseteq\bigcup_n I_n,\ I_n\text{ intervalles ouverts}\right\}.
$$
Un ensemble $E$ est mesurable par Lebesgue si, pour chaque $A\subseteq\mathbb R$, nous avons $m^*(A)=m^*(A\cap E)+m^*(A\setminus E)$. Restricté aux ensembles mesurables, $m=m^*$ est une mesure complète. Chaque sous-ensemble d’un ensemble nul est lui-même mesurable et a une mesure zéro.

La mesure d’un intervalle est égale à sa longueur. Les Singletons ont la mesure zéro, donc chaque ensemble de nombres a la mesure zéro. En particulier, $\mathbb Q\cap[0,1]$ a mesuré zéro malgré sa densité. Dans $\mathbb R^d$, les constructions utilisent des couvertures par rectangles.
:::

:::esempio{titolo="Un ensemble dense de mesure nulle"}
Énumérer les rationnels dans $[0,1]$ comme $q_1,q_2,\ldots$. Fixez $\varepsilon>0$ et entourez $q_k$ avec un intervalle ouvert de longueur $\varepsilon 2^{-k}$. La couverture résultante contient tous les rationnels dans l’intervalle et a la longueur totale $\varepsilon$. La définition de la mesure extérieure donne $m^*(\mathbb Q\cap[0,1])\le\varepsilon$. Comme cette limite est fixée pour chaque $\varepsilon>0$, la mesure est zéro. La densité signifie que chaque sous-intervalle contient un rationnel. L’estimation de la couverture concerne la somme des longueurs attribuées à toutes les rationalités.

::grafico{linee="0.2,1 0.8,1;0.05,2 0.35,2;0.725,3 0.875,3" punti="0.5,1,pieno;0.2,2,pieno;0.8,3,pieno" etichette="0.51,1.28,q₁;0.22,2.28,q₂;0.8,3.28,q₃" xmin=-0.15 xmax=1.15 ymin=-0.1 ymax=3.65 titolo="Les trois premiers intervalles autour des rationnels énumérés. Leurs largeurs diminuent, et la couverture continue à travers tous les indices."}

:::

:::osservazione
Pour une suite croissante d’ensembles mesurables, la mesure de leur union est la limite de leurs mesures. Pour cela, écrivez l’union comme l’union disjointe du premier ensemble et les incréments successifs. Une suite décroissante a la continuité correspondante par rapport à la précédente, à condition que le premier ensemble ait une mesure finie. En effet, appliquer le cas croissant aux compléments par rapport au premier ensemble. La finité nous permet de soustraire les mesures. Pour les intervalles $(n,+\infty)$, chaque mesure est infinie et l’intersection est vide.
:::

:::esempio{titolo="Un ensemble de mesure nulle obtenu en retirant les tiers médians ouverts"}
Commencez par $C_0=[0,1]$. Au premier pas, retirez le tiers médian ouvert et conservez les deux intervalles fermés restants. Répétez cette opération sur chaque intervalle à chaque étape. Après les étapes $n$, le ensemble $C_n$ est l’union disjointe des intervalles $2^n$ de longueur $3^{-n}$, donc $m(C_n)=\left(\dfrac23\right)^n$. Les ensembles diminuent et $m(C_0)=1$. La continuité de la valeur ci-dessus donne donc la mesure zéro pour leur intersection $C=\bigcap_n C_n$. Chaque point de $C$ peut être décrit en choisissant l’intervalle gauche ou droit à chaque étape. Chaque suite infinie de choix détermine un point, car les intervalles sont fermés et nichés et leurs longueurs ont tendance à zéro. Deux suites qui diffèrent d’abord à une étape donnent des points distincts, puisque les deux intervalles choisis à cette étape sont disjoints. L’ensemble a donc autant de points qu’il y a des suites binaires infinies, même si elle a une mesure zéro.
:::

## Fonctions mesurables et fonctions étagées

:::definizione{#semplici titolo="Mesurabilité et intégration des fonctions étagées"}
Une fonction $f$ réelle est mesurable si $\{x:f(x)>t\}\in\mathcal A$ pour chaque $t\in\mathbb R$. Les fonctions continues sur $\mathbb R$ sont mesurables par Borel, et les limites ponctuelles préservent la mesurabilité. Une fonction simple est une somme finie $s=\sum_{j=1}^k a_j\mathbf1_{E_j}$, où les ensembles sont mesurables et disjoints par paire. Pour $a_j\ge0$,
$$
\int s\,d\mu=\sum_{j=1}^k a_j\mu(E_j),
$$
avec la convention $0\cdot\infty=0$. Par exemple, $2\mathbf1_{[0,1]}+3\mathbf1_{(1,3]}$ possède une $2+6=8$ intégrale. Chaque fonction mesurable non négative est la limite ponctuelle d’une suite croissante de fonctions simples non négatives.
:::

:::esempio{titolo="Ensembles de niveau et approximation par défaut"}
Pour $f(x)=x$ sur $[0,1)$, l’ensemble où $f>\dfrac12$ est la partie à droite de $\dfrac12$. Son complément dans le domaine se compose des points où $f\le\dfrac12$. Partitionner l’image en étapes de largeur $\dfrac14$. Cela donne quatre groupes. Attribuer à chaque point le paramètre inférieur de la bande contenant sa valeur de fonction. La fonction simple résultante prend les valeurs $0$, $\dfrac14$, $\dfrac12$ et $\dfrac34$ sur quatre intervalles de mesure égale. Son intégrale est donc $\dfrac38$.

::grafico{curve="t,t,0,1" punti="1,1,vuoto" linee="0,0 0.25,0;0.25,0.25 0.5,0.25;0.5,0.5 0.75,0.5;0.75,0.75 1,0.75" segmenti="0.25,0,0.25,0.25;0.5,0,0.5,0.5;0.75,0,0.75,0.75" xmin=-0.1 xmax=1.12 ymin=-0.1 ymax=1.15 titolo="Étapes de hauteur un quart sous $f(x)=x$ sur $[0,1)$. Chaque hauteur est le paramètre inférieur de la bande correspondante."}

Pour une fonction mesurable non négative, la même construction se déroule à plusieurs fois de $2^{-n}$ et tronque au-dessus du niveau $n$. Les préimages des bandes sont mesurables. Avec l’augmentation de $n$, le niveau de troncation augmente et chaque étape est divisée en deux. Les approximations restent en dessous de la fonction et augmentent à sa valeur à chaque point.
:::

:::osservazione
Pour vérifier la mesurabilité, il suffit de vérifier les seuils rationnels. En effet, si $f(x)>t$, il y a un $q$ rationnel strictement entre $t$ et $f(x)$. À l’inverse, $f(x)>q>t$ implique $f(x)>t$. Par conséquent
$$
\{f>t\}=\bigcup_{\substack{q\in\mathbb Q\\q>t}}\{f>q\}.
$$
La réunion de droite est à prendre en compte. Le même critère explique pourquoi la borne supérieure d’une suite de fonctions mesurables est mesurable. Sa valeur dépasse $t$ précisément quand au moins une valeur de la suite dépasse $t$. Le niveau correspondant est donc l’union des ensembles $\{f_n>t\}$. La conclusion est toujours la suivante si la borne supérieure prend l’infini valeur. L’appliquer aux négatifs des fonctions donne une mesurabilité d’infima. En particulier, l’infima des queues d’une suite mesurable est mesurable. Ils peuvent donc être intégrés, et le théorème de convergence monotone peut leur être appliqué dans la preuve du lemme de Fatou.
:::

## L’intégrale de Lebesgue

:::definizione{#integrale-lebesgue titolo="Intégrale d’une fonction mesurable"}
Pour un $f\ge0$ mesurable, définissez
$$
\int f\,d\mu=\sup\left\{\int s\,d\mu:0\le s\le f,\ s\text{ simple}\right\}.
$$
Pour $f$, écrire $f=f^+-f^-$, où $f^+=\max(f,0)$ et $f^-=\max(-f,0)$. L’intégrale est définie si au moins une des deux intégrales est finie. La fonction est **Intègrable** si $\int|f|<\infty$, dans quel cas $\int f=\int f^+-\int f^-$. Pour les fonctions à valeur complexe, intégrer séparément les parties réelles et imaginaires.

Deux fonctions mesurables qui conviennent presque partout ont la même intégrale chaque fois qu’elle est définie. Ainsi, $\int_0^1\mathbf1_{\mathbb Q}\,dm=0$. Pour une fonction intégrée à Riemann sur un intervalle compact, l’intégrale de Lebesgue est en accord avec l’intégrale de Riemann. Une intégrale impropre qui converge uniquement sous condition ne donne pas l’intégrabilité absolue requise pour $L^1$.
:::

:::esempio{titolo="Aire algébrique et intégrale de la valeur absolue"}
Pour $f(x)=x-1$ sur $[0,2]$, la partie positive est égale à $x-1$ à droite de $1$, tandis que la partie négative est égale à $1-x$ à gauche. Les deux zones sont égales à $\dfrac12$. L’intégrale de $f$ est leur différence et égale zéro. L’intégrale de $|f|$ est leur somme et égale une. C’est cette somme qui détermine l’intégrité.

::grafico{f="x-1" area="0;x-1;0;1|x-1;0;1;2" punti="1,0,pieno" xmin=-0.2 xmax=2.2 ymin=-1.3 ymax=1.3 titolo="Les deux zones sont égales à $\dfrac12$. L’aire de gauche contribue négativement à l’intégrale de $f$."}

:::

:::attenzione
Pour $f(x)=\dfrac1x$ sur $(-1,1)$, la valeur principale symétrique est zéro. Cependant, les parties positives et négatives sont toutes deux $+\infty$. La différence entre ces deux infinités est indéterminée, de sorte que l’intégrale de $f$ de Lebesgue n’est pas définie. La valeur principale relie les deux seuils d’intégration, tandis que la définition de l’intégrale traite les deux parties séparément.
:::

:::esempio{titolo="Comparaison du comportement près d’une singularité et à l’infini"}
Considérer $x^{-\alpha}$ pour $x>0$, avec $\alpha$ réel. La fonction est continue sur chaque intervalle fermé contenu dans la demi-droite positive. Près de zéro, d’abord intégrer sur $[\varepsilon,1]$ avec $0<\varepsilon<1$. Pour $\alpha\ne1$ le résultat est $\dfrac{1-\varepsilon^{1-\alpha}}{1-\alpha}$. Si $\alpha<1$, la puissance de $\varepsilon$ tend vers zéro et l’intégrale égale $\dfrac1{1-\alpha}$. Si $\alpha>1$, la même expression tend vers l’infini. Pour $\alpha=1$, l’intégrale tronquée est égale à $-\log\varepsilon$ et diverge, la coupure ayant tendance à zéro. Pour la queue, intégrer sur $[1,R]$ à la place. Pour $\alpha\ne1$, nous obtenons $\dfrac{R^{1-\alpha}-1}{1-\alpha}$, qui a la limite finie $\dfrac1{\alpha-1}$ précisément quand $\alpha>1$. Pour $\alpha=1$, nous obtenons $\log R$. Dans les deux cas, l’intégrande est non négatif, de sorte que les limites des intégrales tronquées donnent l’intégrale de Lebesgue par convergence monotone. Les deux conditions d’intégration sont incompatibles, de sorte que l’intégrale sur toute la demi-droite est infinie pour chaque $\alpha$.
:::

## Convergence monotone et lemme de Fatou

::::teorema{#convergenza-monotona titolo="Convergence monotone"}
Soit les $f_n$ et $f$ être mesurables. Si $0\le f_n\le f_{n+1}$ et $f_n\to f$ sont presque partout, alors
$$
\int f\,d\mu=\lim_n\int f_n\,d\mu,
$$
même si la valeur est infinie. Il s’ensuit que l’intégration peut être échangée avec la somme pour des fonctions non négatives.

:::dimostrazione
La monotonicité donne $\lim\int f_n\le\int f$. Pour une simpla fonction $0\le s\le f$ et $0<c<1$, les ensembles $E_n=\{f_n\ge cs\}$ augmentent et couvrent $\{s>0\}$ jusqu’à un ensemble nul. Par conséquent, $\int f_n\ge c\int_{E_n}s\to c\int s$. Prendre la borne supérieure sur $s$, puis soit $c$ tendre à $1$.
:::
::::

::::teorema{#fatou titolo="Lemme de Fatou"}
Soit $(f_n)$ une suite de fonctions mesurables non négatives. Alors
$$
\int\liminf_n f_n\,d\mu\le\liminf_n\int f_n\,d\mu.
$$
Le lemme limite l’intégrale de la borne inférieure même lorsqu’il n’y a pas de majorant intégrable. Pour $f_n=n\mathbf1_{(0,\frac1n)}$, la limite est zéro presque partout et les intégrales sont égales à $1$, donc l’inégalité est stricte.

:::dimostrazione
Rapprocher la limite inférieure par l’infima des queues. Pour chaque $n$, laissez $h_n=\inf_{k\ge n} f_k$. La fonction $h_n$ est mesurable car elle est la borne inférieure d’une famille de fonctions mesurables. De plus, $0\le h_n\le h_{n+1}$ et, par définition, $h_n\to\liminf_n f_n$ pointent. Le **théorème de convergence monotone** s’applique donc au $(h_n)$.

Pour chaque $k\ge n$, nous avons $h_n\le f_k$, donc $\int h_n\,d\mu\le\int f_k\,d\mu$. Prendre la borne inférieure sur tous ces indices et puis la limite dans $n$ donne
$$
\begin{aligned}
\int\liminf_n f_n\,d\mu
&=\lim_{n\to\infty}\int h_n\,d\mu \\
&\le\lim_{n\to\infty}\inf_{k\ge n}\int f_k\,d\mu \\
&=\liminf_n\int f_n\,d\mu.
\end{aligned}
$$
:::
::::

:::esempio{titolo="Troncatures croissantes sans majorant intégrable"}
Sur $(0,1)$, laissez $f_n(x)=\min(n,\dfrac1x)$. Chaque $f_n$ a finie intégrale et la suite augmente point par point à $\dfrac1x$. Séparer la partie constante de la partie où la fonction égale $\dfrac1x$ donne
$$
\int_0^1 f_n(x)\,dx
=\int_0^{\frac1n}n\,dx+\int_{\frac1n}^1\dfrac{dx}{x}
=1+\log n.
$$
La limite est infinie, comme prédit par la convergence monotone. Le théorème s’applique parce que les fonctions sont non négatives et augmentent à chaque point. Ses hypothèses permettent l’absence d’un majorant intégrable.

::grafico{f="min(2,1/x);min(4,1/x);min(8,1/x)" punti="0.5,2,pieno;0.25,4,pieno;0.125,8,pieno" xmin=0.005 xmax=1 ymin=0 ymax=9 legenda="f_2;f_4;f_8" titolo="Avec l’augmentation de $n$, le niveau de troncation augmente. L’aire devient infiniment $1+\log n$."}

:::

:::osservazione
Dans les rectangles de l’exemple du lemme de Fatou, le support se rétrécit pendant que la hauteur grandit. Le produit de la base et de la hauteur reste un. Pour chaque $x>0$, l’index au-delà duquel le support exclut $x$ dépend du point, de sorte que la limite point par point est zéro même si chaque intégrale est égale à un.

::grafico{linee="0,2 0.5,2 0.5,0;0,4 0.25,4 0.25,0;0,8 0.125,8 0.125,0" etichette="0.49,2.4,n = 2;0.27,4.38,n = 4;0.18,8.3,n = 8" xmin=-0.05 xmax=0.65 ymin=-0.2 ymax=9.1 titolo="Les rectangles de la suite illustrant le lemme de Fatou ont tous une aire $1$. Leurs supports se rétrécissent vers $0$."}

:::

:::esempio{titolo="Une somme de fonctions en escalier de hauteurs croissantes"}
Pour chaque entier positif $k$, laissez $I_k=(2^{-k},2^{1-k}]$. Ces intervalles disjoints couvrent $(0,1]$. Définit $f(x)=k$ lorsque $x\in I_k$. La fonction est mesurable et se développe sans limite puisque $x$ approche de zéro à partir de la droite. La somme partielle $s_N=\sum_{k=1}^N k\mathbf1_{I_k}$ est nulle sur les intervalles omis, de sorte que $s_N$ augmente point par point à $f$. Puisque chaque intervalle a une longueur $2^{-k}$,
$$
\int_0^1s_N\,dm=\sum_{k=1}^N \frac{k}{2^k}
=2-\frac{N+2}{2^N}.
$$
La dernière égalité suit par l’induction. La propriété est vraie pour $N=1$, et passant de $N$ à $N+1$ ajoute $\dfrac{N+1}{2^{N+1}}$ sur les deux côtés. Puisque $\dfrac{N+2}{2^N}$ tend vers zéro, la convergence monotone donne une intégrale de deux. Dans cet exemple, les largeurs de rétrécissement des intervalles compensent les hauteurs de croissance.
:::

## Convergence dominée

::::teorema{#dominata titolo="Convergence dominée"}
Soit les $f_n$ et $f$ être mesurables. Si $f_n\to f$ existe presque partout et il existe $g\in L^1(\mu)$ de telle sorte que $|f_n|\le g$ presque partout pour chaque $n$, alors $f\in L^1(\mu)$ et
$$
\int|f_n-f|\,d\mu\to0,\qquad \int f_n\,d\mu\to\int f\,d\mu.
$$
Pour $f_n(x)=\dfrac{e^{-x}}{1+\dfrac{x}{n}}$ sur $(0,\infty)$, la fonction dominante $e^{-x}$ est intégrable et coïncide avec la limite. Le théorème donne donc la limite des intégrales sans nous obliger à intégrer chaque quotient.

:::dimostrazione
Appliquer le lemme de Fatou à la différence entre une borne supérieure intégrable et l’erreur. En dehors de l’union des ensembles exceptionnels, toutes les limites et convergences ponctuelles tiennent, donc $|f|\le g$ tient aussi là. La fonction limite et chaque terme de la suite sont donc intégrables. L’inégalité triangle donne $0\le |f_n-f|\le 2g$ presque partout. D’où les fonctions $2g-|f_n-f|$ sont mesurables, non négatives presque partout, et convergent vers $2g$ presque partout. Nous pouvons les redéfinir sur un ensemble nul commun avant d’appliquer **Lemme de Fatou**, qui donne
$$
\begin{aligned}
\int 2g\,d\mu
&\le\liminf_n\int (2g-|f_n-f|)\,d\mu \\
&=\int 2g\,d\mu-\limsup_n\int|f_n-f|\,d\mu.
\end{aligned}
$$
Puisque $\int 2g\,d\mu$ est fini, il s’ensuit que $\limsup_n\int|f_n-f|\,d\mu\le0$. Les intégrales d’erreur sont non négatives et ont donc tendance à zéro. Enfin, $\left|\int f_n\,d\mu-\int f\,d\mu\right|\le\int|f_n-f|\,d\mu$, de sorte que les intégrales des fonctions convergent aussi bien.
:::
::::

:::esempio{titolo="Choix d’une fonction dominante sur une demi-droite"}
Pour vérifier la domination dans cet exemple, observez que le dénominateur est au moins un pour chaque $n$ et chaque $x>0$. L’exponentiel est donc une borne supérieure indépendante de l’indice. Comme $\int_0^\infty e^{-x}\,dx=1$, la fonction dominante est intégrable sur le domaine en question. Pour chaque $x$, $\dfrac xn$ fixe a tendance à zéro. Le théorème donne la limite sans intégrer le quotient séparément pour chaque $n$.

::grafico{f="exp(-x);exp(-x)/(1+x);exp(-x)/(1+x/4)" xmin=0 xmax=5 ymin=0 ymax=1.12 legenda="e^{-x};f_1;f_4" titolo="La courbe de $e^{-x}$ majore à la fois $f_1$ et $f_4$ et coïncide avec la limite simple."}

Lorsqu’une fonction a une singularité ou que son domaine n’est pas borné, différentes limites peuvent être utilisées sur différentes parties du domaine. Par exemple, pour $f_n(x)=\dfrac{1}{(1+x^2)(1+\dfrac{x}{n})}$ sur $(0,\infty)$, prendre la fonction dominante égale à $1$ sur $(0,1]$ et $x^{-2}$ sur $(1,\infty)$. Les deux pièces sont intégrables et la limite pointue est $\dfrac1{1+x^2}$. La limite des intégrales est donc $\dfrac{\pi}{2}$.
:::

:::osservazione
La convergence de la norme $L^1$ limite l’erreur absolue, de sorte que les contributions positives et négatives ne peuvent pas annuler avant que l’estimation soit faite. La limite pointue identifie la fonction limitative, et l’intégrabilité de $g$ rend la soustraction dans la preuve valide.

Une suite de translations comme $\mathbf1_{(n,n+1)}$ sur la droite réelle montre que prendre une limite et intégrer peut donner des résultats différents selon leur ordre, même lorsque la hauteur maximale reste fixe. La hauteur reste une et chaque intégrale égale une, mais le rectangle passe chaque point fixe au plus une fois, donc la limite est zéro. Une fonction dominante commune doit être au moins une sur tous ces intervalles et donc avoir une intégrale infinie.
:::

:::esempio{titolo="Changement de variable avant application du théorème de convergence dominée"}
Sur $(0,\infty)$, considérer $f_n(x)=\dfrac{ne^{-x}}{1+n^2x^2}$. Pour chaque $x>0$, la fonction tend vers zéro parce que le dénominateur croît quadratiquement dans $n$ tandis que le numérateur grandit linéairement. La substitution $u=nx$ donne
$$
\int_0^\infty f_n(x)\,dx
=\int_0^\infty \frac{e^{-\frac un}}{1+u^2}\,du .
$$
Pour $u$ fixe, l’intégrande à droite tend vers $\dfrac1{1+u^2}$. Cette même fonction est un majeur intégrable sur toute la demi-droite, puisque $e^{-\dfrac un}\le1$. La convergence dominée donne donc $\lim_n\int_0^\infty f_n\,dx=\dfrac{\pi}{2}$. Dans les coordonnées originales, la fonction limite a toutefois une valeur zéro intégrale. Le changement d’échelle révèle la contribution de valeurs de $x$ proches de zéro. Par exemple, l’intégrale de $f_n$ sur $(0,\dfrac1n)$ égale l’intégrale du nouvel entier sur $(0,1)$ et tend vers $\dfrac{\pi}{4}$. La limite positive de l’intégrale exclut un majeur intégrable commun dans la variable $x$.
:::

## Théorèmes de Tonelli et de Fubini

:::teorema{#fubini titolo="Intégration sur des espaces produits"}
Sur les espaces de mesure sigma-finite, le **théorème de Tonelli** assimile la double intégrale et les intégrales itérées pour des fonctions mesurables non négatives, même lorsque la valeur est infinie. Si $\int|f|<\infty$, **Le théorème de Fubini** donne des sections intégrables presque partout et
$$
\int_{X\times Y}f\,d(\mu\otimes\nu)
=\int_X\left(\int_Y f\,d\nu\right)d\mu
=\int_Y\left(\int_X f\,d\mu\right)d\nu.
$$
Pour $e^{-x-2y}$ sur le quadrant positif, le théorème de Tonelli permet de séparer les deux intégrales et donne $\dfrac12$. Pour une fonction qui change de signe, vérifiez d’abord l’intégrité absolue.
:::

:::esempio{titolo="Deux ordres d’intégration sur un même triangle"}
Intégrer $x$ sur le domaine $D=\{(x,y):0<y<x<1\}$. L’intégrande $x\mathbf1_D$ est mesurable et non négatif, donc le théorème de Tonelli permet l’un ou l’autre ordre. Pour $x$ fixe, la section verticale est $0<y<x$. Pour $y$ fixe, la section horizontale est $y<x<1$. Les deux ordres donnent la même valeur :
$$
\int_0^1\int_0^x x\,dy\,dx
=\int_0^1x^2\,dx=\dfrac13,
\qquad
\int_0^1\int_y^1 x\,dx\,dy
=\int_0^1\dfrac{1-y^2}{2}\,dy=\dfrac13.
$$

::grafico{poligoni="0,0 1,0 1,1" linee="0,0 1,1 1,0 0,0;0.7,0 0.7,0.7;0.3,0.3 1,0.3" xmin=-0.12 xmax=1.22 ymin=-0.12 ymax=1.16 uguale=1 titolo="Le triangle $D$ avec une section verticale à $x=\dfrac7{10}$ et une section horizontale à $y=\dfrac3{10}$."}

:::

:::attenzione
Pour comprendre pourquoi l’intégration absolue est importante, il faut considérer $a(i,j)=\mathbf1_{\{j=i\}}-\mathbf1_{\{j=i+1\}}$ sur des paires d’entiers positifs, en utilisant la mesure de comptage dans les deux variables. Le fait de résumer $j$ pour $i$ fixe donne zéro, puisque chaque ligne contient un $1$ et un $-1$. Le résumé sur $i$ pour $j$ fixe donne un quand $j=1$ et zéro quand $j\ge2$, puisque la première colonne manque de la contribution négative. Les deux sommes itérées donnent donc zéro et un. La somme de $|a(i,j)|$ est infinie, donc l’hypothèse du théorème de Fubini échoue.
:::

:::esempio{titolo="Calcul de l’intégrale à partir des mesures des ensembles de niveau"}
Soit $f(x)=\sqrt{x}$ sur $(0,4)$. Pour $x$ fixe, l’indicateur de la condition $0<t<f(x)$ fait partie intégrante de $t$ égal à $f(x)$. L’indicateur est mesurable et non négatif, donc le théorème de Tonelli nous permet d’intégrer d’abord en ce qui concerne $x$. Pour $0<t<2$, la condition $\sqrt{x}>t$ est équivalente à $t^2<x<4$. La section a donc la mesure $4-t^2$. Pour $t\ge2$, la section est vide. Il s’ensuit que
$$
\int_0^4\sqrt{x}\,dx
=\int_0^2 (4-t^2)\,dt
=\frac{16}{3}.
$$
Ce calcul exprime l’intégrale en termes de mesure de l’ensemble où la fonction dépasse chaque hauteur. La même construction s’applique à une fonction mesurable non négative sur un espace de mesure sigma-finite. Pour chaque hauteur $t$, la contribution est la mesure de $\{f>t\}$. La formule est utile lorsque ces mesures sont connues, même si $f$ prend ses valeurs sur des ensembles de forme irrégulière.
:::

## Intégrales dépendant d’un paramètre

::::teorema{#parametri titolo="Dérivation sous le signe intégral"}
Soit $I$ un intervalle ouvert. Supposons que $F(t,x)$ soit évalué en valeur réelle, mesurable en $x$ pour chaque $t$, et intégrable en $x$ pour une valeur $t_0$. Supposons également que $t\mapsto F(t,x)$ est différentiable sur $I$ pour chaque $x$ en dehors d’un ensemble NULL fixe. Enfin, supposons que sur chaque sous-intervalle compact de $I$ il y a une fonction intégrable dominant $|\partial_tF(t,x)|$ pour tous les paramètres du sous-intervalle simultanément, sauf sur un ensemble nul de valeurs de $x$. Alors
$$
\frac d{dt}\int F(t,x)\,d\mu(x)=\int\partial_tF(t,x)\,d\mu(x).
$$
Pour $t>0$, la différenciation de $\int_0^\infty e^{-tx}\,dx=\dfrac1t$ donne $\int_0^\infty xe^{-tx}\,dx=\dfrac1{t^2}$.

:::dimostrazione
Utiliser le majeur pour la dérivée pour lier les quotients de différence. Pour chaque $t\in I$, le segment qui rejoint $t_0$ et $t$ se trouve dans un $J$ compact sous-intervalle de $I$. L’application du **théorème des accroissements finis** dans $t$ donne $|F(t,x)-F(t_0,x)|\le |t-t_0|g_J(x)$ presque partout, où $g_J$ est le majeur intégrable sur cet intervalle compact. Puisque $F(t_0,\cdot)$ est intégrable, il en est de même pour $F(t,\cdot)$.

Fixez $t$ et choisir un intervalle compact $K\subset I$ contenant $t$ dans son intérieur. Pour un $h\ne0$ suffisamment petit, le segment de $t$ à $t+h$ se trouve dans $K$. Une seconde application du théorème moyen de valeur donne
$$
\left|\frac{F(t+h,x)-F(t,x)}{h}\right|\le g_K(x)
$$
presque partout, avec le même majorant pour tous ces incréments. Les quotients sont mesurables en $x$ et convergent presque partout en $\partial_tF(t,x)$ par différenciation. Appliquer **convergence dominée** sur chaque suite d’accroissements non nuls tendant à zéro. Les intégrales des quotients convergent vers l’intégrale de la dérivée partielle. Par conséquent, le taux d’accroissement de l’intégrale a une limite, et sa valeur est celle indiquée.
:::
::::

:::osservazione
La liaison avec la dérivée peut dépendre du voisinage du paramètre auquel on se différencie. Dans l’exemple exponentiel, corrigez $t_*>0$ et prenez $t$ entre $\dfrac{t_*}{2}$ et $\dfrac{3t_*}{2}$. Par le théorème des accroissements finis, $x e^{-\dfrac{t_*}{2}x}$ domine les quotients de différence. Cette limite s’applique avant de la prendre. Pour chaque $x$, le taux d’accroissement converge à $-xe^{-t_*x}$. La convergence dominée justifie donc l’écriture de la dérivée de l’intégrale comme intégrale de la dérivée.

::grafico{f="x*exp(-x/2);x*exp(-x);x*exp(-3*x/2)" xmin=0 xmax=9 ymin=0 ymax=0.84 legenda="xe^{-x/2};xe^{-x};xe^{-3x/2}" titolo="Pour $t$ entre $\dfrac12$ et $\dfrac32$, $xe^{-\dfrac x2}$ domine $|\partial_t e^{-tx}|$."}

Trouver une intégrale d’une primitive dans le paramètre nécessite aussi une valeur initiale. Définir $G(t)=\int_0^1\dfrac{\log(1+tx)}{x}\,dx$ pour $t>-1$. Sur un intervalle compact contenu dans $(-1,\infty)$, la dérivée de l’intégrande est $\dfrac1{1+tx}$ et est uniformément limitée sur $(0,1)$. $G'(t)=\dfrac{\log(1+t)}{t}$ pour $t\ne0$ et $G'(0)=1$. La valeur $G(0)=0$ donne alors $G(t)=\int_0^t\dfrac{\log(1+s)}{s}\,ds$, avec la fonction étendue par continuité à zéro.
:::

:::esempio{titolo="Différence de deux exponentielles divisée par la variable"}
Pour $t>0$, considérer
$$
H(t)=\int_0^\infty \frac{e^{-x}-e^{-tx}}{x}\,dx .
$$
L’intégrande est mesurable en $x$ et différenciable en $t$ pour chaque $x>0$. À $t=1$, il s’annule de façon identique et est donc intégrable pour au moins une valeur de paramètre. Sa dérivée par rapport à $t$ est $e^{-tx}$. Sur un intervalle compact $[a,b]\subset(0,\infty)$, la fonction $e^{-ax}$ domine la dérivée pour chaque $t$ et possède une $\dfrac1a$ intégrale. Les hypothèses de différenciation sous le signe intégral sont donc satisfaites, et
$$
H'(t)=\int_0^\infty e^{-tx}\,dx=\frac1t .
$$
L’intégration par rapport au paramètre entre $1$ et $t$ donne $H(t)=\log t$. Une valeur initiale à laquelle le numérateur s’annule permet d’appliquer directement le théorème à la différence. Séparer les exponentiels donnerait plutôt deux intégrales qui divergent près de zéro, puisque chaque numérateur tend à un.
:::
