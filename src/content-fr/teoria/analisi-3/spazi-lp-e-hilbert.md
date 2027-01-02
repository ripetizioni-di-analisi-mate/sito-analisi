---
titolo: "Espaces Lᵖ et espaces de Hilbert"
sommario: "Normes intégrales, inégalité de Hölder et convergence dans Lᵖ. Produits scalaires, projections et bases orthonormées, théorème de représentation de Riesz et convergence faible."
---

## Espaces Lᵖ

:::definizione{#spazi-lp titolo="Normes intégrales et classes d’équivalence"}
Sur un espace de mesure, pour $1\le p<\infty$ définir
$$
L^p=\{f\text{ mesurables}:\int|f|^p\,d\mu<\infty\}\big/\sim,
\qquad \|f\|_p=\left(\int|f|^p\,d\mu\right)^{\frac1p},
$$
où $f\sim g$ désigne l’égalité presque partout. Les éléments de l’espace sont donc des classes de fonctions d’équivalence. Dans $L^\infty$, la norme est $\operatorname{ess\,sup}|f|$, qui ne tient pas compte des ensembles nuls.

Sur $(0,1)$, la fonction $x^{-\alpha}$ avec $\alpha>0$ appartient à $L^p$ précisément quand $\alpha p<1$. En effet, l’intégrale de $x^{-\alpha p}$ ne converge que dans ce cas.
:::

:::esempio{titolo="Un pic isolé et la borne supérieure essentielle"}
Sur $[0,1]$, définissez $f(x)=x$ pour $x\ne\dfrac12$ et $f(\dfrac12)=3$. L’ensemble où $|f|>1$ est un singleton et a donc la mesure zéro. Pour chaque $0\le a<1$, l’ensemble où $|f|>a$ contient l’intervalle $(a,1]$ et a donc une mesure positive. La borne supérieure essentiel est $1$, tandis que le maximum pointu est $3$. La classe de $f$ a la même norme que la classe de $x$ monomiale.

::grafico{linee="0,0 1,1" punti="0.5,0.5,vuoto;0.5,3,pieno;1,1,pieno" segmenti="0,1,1,1" xmin=-0.1 xmax=1.16 ymin=-0.1 ymax=3.4 titolo="Le point à la hauteur $3$ change le maximum point par point. Chaque niveau entre $0$ et $1$ est dépassé sur un ensemble de mesures positives."}

:::

:::osservazione
Pour $p<\infty$, l’égalité $\|f-g\|_p=0$ signifie que l’intégrale de $|f-g|^p$ est zéro. L’intégrande est non négatif, de sorte que chaque ensemble sur lequel il dépasse un seuil positif a une mesure zéro. L’union comptable des ensembles correspondant aux seuils $\dfrac1k$ contient tous les points où $f\ne g$. Par conséquent, la distance est zéro précisément lorsque les deux fonctions représentent la même classe d’équivalence.

La fonction de puissance singulière sur $(0,1)$ montre comment l’exposant $p$ détermine les pics qui sont intégrables. Pour $f(x)=x^{-\dfrac13}$, l’intégrande définissant $\|f\|_2^2$ pousse comme $x^{-\dfrac23}$ et l’aire proche de zéro est finie. L’intégrande définissant $\|f\|_3^3$ pousse à la place comme $x^{-1}$ et son aire diverge. Ainsi, $f\in L^2(0,1)$ mais $f\notin L^3(0,1)$.

::grafico{f="x^(-2/3);1/x" xmin=0.035 xmax=1.1 ymin=0 ymax=9 legenda="|f|^2;|f|^3" titolo="Les deux courbes augmentent lorsque la variable approche de zéro, mais à l’exposant critique $p=3$, la primitive logarithmique donne une intégrale divergente."}

:::

:::esempio{titolo="Une fonction à deux niveaux"}
Soit les ensembles de mesure $A$ et $B$ disjoints avec $\mu(A)=1$ et $\mu(B)=4$. La fonction $f=3\mathbf1_A-\mathbf1_B$ est égale à trois sur le premier ensemble et à moins un sur le second. Comme la norme utilise la valeur absolue, les deux contributions ajoutent. Cela donne $\|f\|_1=7$, alors que $\|f\|_2^2=9+4=13$. La norme borne supérieure essentielle est déterminée par la plus grande valeur absolue atteinte sur un ensemble de mesures positives, donc $\|f\|_\infty=3$. Les mesures de $A$ et $B$ entrent dans les normes d’exposant fini et déterminent quels niveaux contribuent au borne supérieure essentiel.
:::

:::attenzione
La condition $p\geq1$ est nécessaire pour l’inégalité du triangle. Pour $p=\dfrac12$, prenez deux fonctions d’indicateur $f$ et $g$ de ensembles disjoints de mesure un. L’expression $\left(\int |f|^{\frac12}\,d\mu\right)^2$ est égale à une pour chaque fonction. Pour leur somme, il est égal à quatre, puisque sa valeur absolue est une sur un ensemble de mesures deux. Ainsi, l’expression évaluée sur la somme dépasse la somme des deux valeurs individuelles. Avec un exposant inférieur à un, la même formule ne définit généralement pas une norme.
:::

## Inégalités de Hölder et de Minkowski

::::teorema{#holder titolo="Inégalités intégrales et complétude"}
Pour $f\in L^p$ et $g\in L^q$, avec $1\le p,q\le\infty$ et $\dfrac1p+\dfrac1q=1$, nous avons
$$
\int|fg|\,d\mu\le\|f\|_p\|g\|_q.
$$
Pour $p=q=2$, c’est l’inégalité de Cauchy-Schwarz. L’inégalité de Minkowski donne $\|f+g\|_p\le\|f\|_p+\|g\|_p$. Chaque $L^p$, pour $1\le p\le\infty$, est complet.

Par exemple, l’inégalité de Hölder garantit que le produit de deux éléments de $L^2$ est intégrable. L’exhaustivité garantit que la limite normale d’une suite de Cauchy appartient au même espace.

:::dimostrazione
Pour prouver l’inégalité de Hölder pour $1<p<\infty$, normaliser les facteurs de sorte que leurs puissances respectifs ont chacun une intégrale. Si $\|f\|_p$ ou $\|g\|_q$ est zéro, le facteur correspondant s’annule presque partout et l’égalité est maintenue. Sinon, laissez $a=\dfrac{|f|}{\|f\|_p}$ et $b=\dfrac{|g|}{\|g\|_q}$. Appliquer l’inégalité de Young et s’intégrer.
$$
\begin{aligned}
\int ab\,d\mu
&\le \int\left(\frac{a^p}{p}+\frac{b^q}{q}\right)d\mu \\[5pt]
&= \frac{1}{p}+\frac{1}{q} \\[5pt]
&=1.
\end{aligned}
$$
La multiplication par $\|f\|_p\|g\|_q$ donne l’estimation. Pour $p=1$ et $q=\infty$, intégrer l’inégalité $|fg|\le |f|\|g\|_\infty$, qui tient presque partout. L’affaire $p=\infty$ suit l’interchangeant $f$ et $g$. L’inégalité de Hölder produit l’inégalité de Minkowski en limitant les deux produits dans l’argument ci-dessous pour la norme d’une somme. Pour prouver l’exhaustivité, extraire une suite pour laquelle les normes des différences successives sont sommables.
:::
::::

:::esempio{titolo="Produits intégrables et exposants conjugués"}
Sur $(0,1)$, la fonction $x^{-\dfrac14}$ appartient à $L^2$ car son carré est $x^{-\dfrac12}$ et possède une intégrale $2$. La fonction $x$ appartient également à $L^2$ et a la norme $\dfrac1{\sqrt3}$. Cauchy–Schwarz donne donc $\int_0^1 x^{-\dfrac14}x\,dx\le\sqrt{\dfrac23}$. Le calcul direct donne $\dfrac47$. L’inégalité garantit que le produit de deux éléments de $L^2$ appartient à $L^1$, même lorsque nous estimons les deux normes sans connaître une primitive du produit.
:::

:::osservazione{titolo="Normalisation et cas d’égalité dans l’inégalité de Hölder"}
Pour les normes conjuguées $1<p,q<\infty$ et positives, la condition d’égalité dans l’inégalité de Hölder découle de l’inégalité de Young pour les facteurs normalisés $a=\dfrac{|f|}{\|f\|_p}$ et $b=\dfrac{|g|}{\|g\|_q}$. L’égalité dans le lien de bon sens tient lorsque $a^p=b^q$. Comme la différence entre les deux parties est non négative, l’égalité après l’intégration exige que cette différence disparaisse presque partout. Ainsi, lorsque les deux normes sont positives, l’inégalité de Hölder est une égalité précisément lorsque les deux puissances normalisées s’accordent presque partout. Sur $(0,1)$, pour $p=3$ et $q=\dfrac32$, prenez $f(x)=x$ et $g(x)=x^2$. Les deux puissances sont égaux à $x^3$ et l’intégrale du produit est $\dfrac14$, égale au produit des normes.
:::

:::osservazione
Soit $f,g\in L^p$ avec $1<p<\infty$. Comme $|f+g|^p\le 2^{p-1}(|f|^p+|g|^p)$, la somme appartient à $L^p$. Multiplier $|f+g|\le |f|+|g|$ par $|f+g|^{p-1}$ et intégrer. Appliquer l’inégalité de Hölder aux deux produits de droite. Le facteur commun a la norme $\big\||f+g|^{p-1}\big\|_q=\|f+g\|_p^{p-1}$ parce que $(p-1)q=p$. Si $\|f+g\|_p>0$, la division par ce facteur donne l’inégalité du triangle. Si la norme est zéro, l’inégalité découle de la non-négativité du côté droit.

Pour les vecteurs à deux composantes avec mesure de comptage, la boule unitaire pour la norme $L^p$ est un diamant pour $p=1$, un disque pour $p=2$ et un carré pour $p=\infty$. Les différentes boules unitaires expliquent pourquoi la même somme vectorielle peut avoir des longueurs différentes selon les normes.

::grafico{curve="cos(t),sin(t),0,6.283185307179586" linee="1,0 0,1 -1,0 0,-1 1,0;-1,-1 1,-1 1,1 -1,1 -1,-1" xmin=-1.28 xmax=1.28 ymin=-1.28 ymax=1.28 uguale=1 titolo="Frontières des boules unités dans $\mathbb R^2$. Le diamant correspond à $p=1$, le cercle à $p=2$, et le carré à $p=\infty$."}

:::

:::osservazione
Pour prouver l’exhaustivité, commencez par une suite Cauchy en $L^p$, avec $p<\infty$, et extraire les termes $g_k$ de telle sorte que $\|g_{k+1}-g_k\|_p\le 2^{-k}$. Par l’inégalité de Minkowski, les sommes partielles des différences absolues ont des normes uniformisées. L’application de la convergence monotone à leurs puissances $p$ montre que la somme infinie des différences absolues appartient également à $L^p$. Cette somme est donc finie presque partout, donc $g_k$ converge point par point en dehors d’un ensemble nul. Sa limite $g$ satisfait à $|g-g_k|\le\sum_{j\ge k}|g_{j+1}-g_j|$. Appliquer à nouveau l’inégalité de Minkowski aux sommes finies et passer à la limite donne $\|g-g_k\|_p\le\sum_{j\ge k}2^{-j}$. La suite entière converge en norme à la même limite parce qu’elle est Cauchy.

Pour $p=\infty$, les différences satisfont aux mêmes limites uniformes en dehors d’un ensemble nul pour chaque $k$. L’union de ces ensembles nuls a encore la mesure zéro. Sur son complément, les limites se tiennent simultanément et la subséquence converge uniformément. La limite définit une classe en $L^\infty$, et la suite converge dans la norme borne supérieure essentielle.
:::

## Inclusions et modes de convergence

::::teorema{#convergenze-lp titolo="Inclusions sur les espaces de mesure finie"}
Si $\mu(X)<\infty$ et $1\le p<q\le\infty$, alors
$$
L^q\subseteq L^p,\qquad
\|f\|_p\le\mu(X)^{\frac1p-\frac1q}\|f\|_q.
$$
Par exemple, sur un espace de mesure un, l’estimation donne $\|f\|_1\le \|f\|_2$. Sur les espaces de mesure infinies, cette inclusion n’a pas besoin de tenir.

Pour $p<\infty$, la convergence de la norme $L^p$ implique une convergence de mesure puisque $\mu\{|f_n-f|>\varepsilon\}\le\dfrac{\|f_n-f\|_p^p}{\varepsilon^p}$, et il y a une suite subséquemment convergente presque partout.

:::dimostrazione
Pour prouver l’inclusion, estimer l’intégrale de $|f|^p$. Pour $p<q<\infty$, appliquer l’inégalité de Hölder avec les exposants $\dfrac qp$ et $\dfrac q{q-p}$. La puissance requise du premier facteur $|f|^p$ est intégrable parce que $f\in L^q$, et la puissance requise de la constante $1$ est intégrable parce que $\mu(X)<\infty$. Il s’ensuit que
$$
\begin{aligned}
\int_X |f|^p\,d\mu
 &\le \left(\int_X |f|^q\,d\mu\right)^{\frac pq}
      \left(\int_X 1\,d\mu\right)^{1-\frac pq} \\[5pt]
 &=\|f\|_q^p\,\mu(X)^{1-\frac pq}.
\end{aligned}
$$
Le côté droit est fini, donc $f\in L^p$. La prise de la racine $p$ donne l’estimation standard. Pour $q=\infty$, intégrer l’inégalité $|f|^p\le\|f\|_\infty^p$ qui tient presque partout. L’inégalité de Markov donne une convergence en mesure. Pour obtenir une limite presque partout, sélectionnez une suite pour laquelle les mesures des ensembles exceptionnels sont sommables.
:::
::::

:::esempio{titolo="Rôle de la mesure totale dans la comparaison des normes"}
Sur $(0,2)$ avec la mesure de Lebesgue, la fonction constante $f=4$ a $\|f\|_1=8$ et $\|f\|_2=4\sqrt2$. Ici, la norme avec le plus petit exposant est plus grande. L’inégalité de Hölder donne $\|f\|_1\leq\sqrt2\|f\|_2$, et l’égalité montre que le facteur $\sqrt2$ est nécessaire pour une liaison valide pour chaque fonction. Si $\mu(X)$ est positif, nous pouvons diviser la mesure par $\mu(X)$. L’espace résultant a la mesure un, et le facteur dans l’estimation devient un. Avec la mesure normalisée, la comparaison se lit donc $\|f\|_p\leq\|f\|_q$.
:::

:::esempio{titolo="Suites présentant un phénomène de concentration"}
Pour $f_n=n^\alpha\mathbf1_{(0,\dfrac1n)}$,
$$
\|f_n\|_p^p=n^{\alpha p-1},\qquad
\|f_n\|_p=n^{\alpha-\frac1p}.
$$
Ainsi, la convergence à zéro dans $L^p$ tient si et seulement si $\alpha<\dfrac1p$. Pour $\alpha=\dfrac1p$, la norme reste $1$, alors que la limite pointue sur $(0,1)$ est zéro.
:::

:::osservazione
L’estimation de la convergence des mesures suit en intégrant $|f_n-f|^p$ sur l’ensemble où la différence absolue dépasse $\varepsilon$. Là, l’intégrande est au moins $\varepsilon^p$. Pour extraire une suite subséquemment convergente presque partout, choisissez les indices $n_k$ de telle sorte que la mesure de $\{|f_{n_k}-f|>2^{-k}\}$ soit inférieure à $2^{-k}$. L’union des ensembles avec $k\ge K$ a alors la mesure au plus $\sum_{k\ge K}2^{-k}$, qui tend vers zéro à mesure que $K$ augmente. Presque chaque point appartient à seulement finiement beaucoup de ces ensembles, donc la différence tend vers zéro à ce point.
:::

:::esempio{titolo="Indicatrices d’intervalles dyadiques"}
D’abord, listez les indicateurs des deux moitiés de $[0,1)$, puis les indicateurs des quatre trimestres, et ainsi de suite. Au niveau $k$, chaque intervalle a la mesure $2^{-k}$ et son indicateur a la norme $2^{-\dfrac kp}$, de sorte que la suite entière a tendance à zéro dans $L^p$ pour $p<\infty$. Chaque $x\in[0,1)$ se situe exactement dans un intervalle à chaque niveau. L’indicateur correspondant est égal à un là, tandis que les autres à ce niveau sont égaux à zéro. Ainsi, à chaque point, il y a infiniment beaucoup de zéros et infiniment beaucoup de zéros, donc il n’existe aucune limite ponctuelle.

::grafico{linee="0,1 0.5,1;0.5,1.25 1,1.25;0,2 0.25,2;0.25,2.2 0.5,2.2;0.5,2.4 0.75,2.4;0.75,2.6 1,2.6" segmenti="0.65,0,0.65,2.8" punti="0.65,1.25,pieno;0.65,2.4,pieno" etichette="0.7,0.46,x = 0.65" xmin=-0.12 xmax=1.2 ymin=-0.1 ymax=3.05 titolo="Les segments montrent les supports aux deux premiers niveaux. Le point fixe se trouve exactement dans un support à chaque niveau."}

:::

:::teorema{#stima-convergenza-misura titolo="Convergence en mesure pour des fonctions bornées"}
Soit $X$ avoir une mesure finie. Supposons que $f_n\to f$ soit mesuré et que $|f_n|$ et $|f|$ soient limités presque partout par la même constante $M$. Puis $f_n\to f$ en $L^p$ pour chaque $1\leq p<\infty$.

Pour estimer la norme, fixer un seuil $\varepsilon>0$. Sur l’ensemble où la différence absolue dépasse le seuil, utilisez la borne supérieure $2M$. Sur le complément, utilisez $\varepsilon$. Appelant le premier ensemble $E_n$, nous obtenons
$$
\|f_n-f\|_p^p\leq (2M)^p\mu(E_n)+\varepsilon^p\mu(X).
$$
Le premier terme tend vers zéro par convergence des mesures. Comme la mesure totale est finie, le deuxième terme peut être réduit en choisissant $\varepsilon$ suffisamment petit. Par exemple, sur $(0,1)$, la fonction $\mathbf1_{(0,\dfrac1n)}$ est limitée en valeur absolue par une et converge en mesure à zéro. Le calcul direct donne $\|f_n\|_p=n^{-\dfrac1p}$, confirmant la conclusion.
:::

:::attenzione
La finalité de la mesure sert à estimer la contribution en dessous du seuil. Sur $\mathbb R$, prenez $f_n=\dfrac1n\mathbf1_{(0,n)}$. Pour chaque seuil positif, l’ensemble où la valeur absolue dépasse est vide pour tous les $n$ suffisamment grands. Les fonctions convergent donc en mesure à zéro et sont uniformément bornées. Dans $L^1$, cependant, la base de la longueur $n$ décale la hauteur $\dfrac1n$, donc la norme reste une. Pour $p>1$, la norme est égale à $n^{\frac1p-1}$ et tend vers zéro.
:::

:::attenzione
Sur un domaine de mesure infini, les inclusions peuvent échouer dans les deux sens. Sur $(1,\infty)$, $x^{-\dfrac34}$ appartient à $L^2$ mais pas à $L^1$. Sur $(0,\infty)$, la fonction $x^{-\dfrac34}\mathbf1_{(0,1)}$ appartient à $L^1$ mais pas à $L^2$. Dans le premier cas, le comportement à l’infini est décisif. Dans la seconde, il est intégrable près de l’origine.
:::

## Espaces de Hilbert

:::definizione{#hilbert titolo="Produits scalaires et complétude"}
Un produit intérieur complexe est linéaire dans son premier argument, conjugué-linéaire dans son second, Hermitien, et positif défini. Il induit $\|x\|=\sqrt{\langle x,x\rangle}$. Un espace complet dans cette norme est un **Espace Hilbert**.

Dans $L^2$, nous définissons $\langle f,g\rangle=\int f\overline g\,d\mu$, et dans $\ell^2$, nous définissons $\langle x,y\rangle=\sum_nx_n\overline{y_n}$. L’inégalité de Cauchy–Schwarz est la même que l’identité parallélogramme.
$$
\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2.
$$
Ce dernier caractérise les normes qui proviennent d’un produit intérieur.
:::

:::esempio{titolo="Identité du parallélogramme et norme euclidienne"}
En $\mathbb R^2$ avec la norme euclidienne, prenez $u=(2,0)$ et $v=(1,2)$. Nous avons $\|u+v\|^2=13$ et $\|u-v\|^2=5$. Leur somme est $18$, ce qui équivaut à $2\|u\|^2+2\|v\|^2=2\cdot4+2\cdot5$. En effet, les deux diagonales du parallélogramme sont représentées par $u+v$ et $u-v$ jusqu’à l’orientation.

::grafico{vettori="0,0,2,0,u;0,0,1,2,v" linee="0,0 2,0 3,2 1,2 0,0;0,0 3,2;1,2 2,0" punti="3,2,pieno" xmin=-0.35 xmax=3.55 ymin=-0.42 ymax=2.52 uguale=1 titolo="Les diagonales sont représentées par $u+v$ et $u-v$. L’identité est liée à leur longueur carrée."}

Pour la norme $\ell^1$, prendre $u=(1,0)$ et $v=(0,1)$ donne $\|u+v\|_1^2+\|u-v\|_1^2=8$ et $2\|u\|_1^2+2\|v\|_1^2=4$ à la place. Comme chaque norme de produit intérieur satisfait à l’identité parallélogramme, cette norme ne peut pas provenir d’un produit intérieur.
:::

:::osservazione{titolo="Retrouver le produit scalaire à partir du carré de la norme"}
La norme d’un espace Hilbert détermine également son produit intérieur. Lorsque nous étendons les normes carrées de $\|u+v\|$ et $\|u-v\|$ et prenons la différence, les termes impliquant les normes carrées individuelles annulent. La différence qui reste est quatre fois la partie réelle de $\langle u,v\rangle$. Dans un espace réel, cela détermine le produit intérieur. Dans un espace complexe, le premier argument étant linéaire, $\langle u,iv\rangle=-i\langle u,v\rangle$. La partie réelle du deuxième produit intérieur est donc la partie imaginaire du premier. Donc
$$
\begin{aligned}
\operatorname{Re}\langle u,v\rangle
 &=\frac{\|u+v\|^2-\|u-v\|^2}{4},\\[6pt]
\operatorname{Im}\langle u,v\rangle
 &=\frac{\|u+iv\|^2-\|u-iv\|^2}{4}.
\end{aligned}
$$
Dans le cas $H=\mathbb C$, avec $u=1$ et $v=i$, les deux premières normes carrées sont les deux. Les deux autres sont zéro et quatre, puisque $iv=-1$. Les formules donnent $\langle 1,i\rangle=-i$, en accord avec la conjugaison dans le deuxième argument.
:::

## Projection orthogonale

::::teorema{#proiezione titolo="Meilleure approximation dans un sous-espace fermé"}
Si $M$ est un sous-espace linéaire fermé d’un espace Hilbert $H$, alors pour chaque $x\in H$, il existe un $p\in M$ unique minimisant $\|x-p\|$. Il est caractérisé par $x-p\perp M$. Pour une base orthonormale finie $(e_j)$ de $M$,
$$
P_Mx=\sum_j\langle x,e_j\rangle e_j.
$$

:::dimostrazione
L’identité parallélogramme montre qu’une suite minimisante est Cauchy. L’exhaustivité et la fermeture donnent une limite $p\in M$. Minimiser $\|x-p-ty\|^2$ pour $y\in M$ et $t$ réels, et aussi pour des valeurs purement imaginaires lorsque $H$ est complexe, donne orthogonalité. Enfin,
$$
\|x-y\|^2=\|x-p\|^2+\|p-y\|^2
$$
donne minimalité et unicité.
:::
::::

:::esempio{titolo="Approximation par une constante"}
Dans $L^2(0,1)$, la projection de $x$ sur les constantes est la moyenne $\dfrac12$. L’erreur au carré minimum est $\int_0^1(x-\dfrac12)^2\,dx=\dfrac1{12}$.
:::

:::esempio{titolo="Détermination de l’erreur minimale à partir du résidu"}
Dans $\mathbb R^2$, pour $x=(3,2)$ et $M=\operatorname{span}(1,0)$, nous avons $p=(3,0)$. Pour un autre candidat $q=(1,0)$, le segment de $x$ à $q$ est l’hypoténuse du triangle avec les côtés de l’angle droit $x-p$ et $p-q$. Sa longueur carrée est de $8$, tandis que le résidu orthogonal a une longueur carrée de $4$. L’identité pythagorienne isole l’erreur supplémentaire occasionnée par le déplacement dans le sous-espace.

::grafico{vettori="0,0,3,2,x" linee="1,0 3,0 3,2 1,0;2.78,0 2.78,0.22 3,0.22" punti="1,0,pieno,q;3,0,pieno,p" xmin=-0.2 xmax=3.65 ymin=-0.42 ymax=2.6 uguale=1 titolo="Le $x-p$ résiduel est orthogonal à $M$. Le segment en pente de $q$ à $x$ est plus long que le segment résiduel."}

Lorsqu’une fonction réelle $f\in L^2(a,b)$ est approximative par une constante, avec $a<b$, la condition d’orthogonalité est $\int_a^b(f-c)\,dx=0$. La meilleure constante est donc $\dfrac1{b-a}\int_a^b f(x)\,dx$. Les parties positives et négatives du résidu ont des intégrales égales. L’erreur carrée, cependant, intègre le carré du résiduel et est positive à moins que $f$ soit constante presque partout.

::grafico{f="x;0.5" area="0.5;x;0;0.5|x;0.5;0.5;1" punti="0.5,0.5,pieno" xmin=0 xmax=1.12 ymin=0 ymax=1.14 legenda="x;\frac12" titolo="Les zones de la $x-\dfrac12$ résiduelle sont annulées. L’intégrale du résidu carré est $\dfrac1{12}$."}

:::

:::osservazione
Dans la preuve du théorème de projection, laissez $d$ indiquer la borne inférieure des distances, et prendre deux termes $p_j,p_k$ d’une suite minimisante. Leur point médian se trouve également dans $M$ et sa distance de $x$ est au moins $d$. Par l’identité parallélogramme,
$$
\|p_j-p_k\|^2
=2\|x-p_j\|^2+2\|x-p_k\|^2-4\left\|x-\dfrac{p_j+p_k}{2}\right\|^2
\le 2\|x-p_j\|^2+2\|x-p_k\|^2-4d^2.
$$
Le côté droit a tendance à zéro. La suite converge en $H$, et sa limite appartient à $M$ parce que le sous-espace est fermé. La fermeture est nécessaire. Dans $\ell^2$, le sous-espace des suites finies supportées est dense, de sorte que la distance de $(2^{-n})_{n\ge1}$ est nulle. Le vecteur a infiniment beaucoup de composantes non nuls, cependant, donc aucune suite finie supportée atteint cette distance.
:::

:::esempio{titolo="Approximation affine à l’aide de générateurs non orthogonaux"}
Nous cherchons la projection de $x^2$ sur le sous-espace couvert par $1$ et $x$ dans $L^2(0,1)$. Le candidat a la forme $a+bx$. Les générateurs ont un produit intérieur $\dfrac12$, de sorte que leurs coefficients doivent être déterminés ensemble. Le résidu doit être orthogonal pour les deux générateurs. L’intégration du résidu et de son produit avec $x$ donne
$$
\begin{cases}
a+\dfrac b2=\dfrac13,\\[5pt]
\dfrac a2+\dfrac b3=\dfrac14.
\end{cases}
$$
La soustraction de la moitié de la première équation de la seconde donne $\dfrac b{12}=\dfrac1{12}$. Ainsi, $b=1$ et $a=-\dfrac16$. Le résidu est $r(x)=x^2-x+\dfrac16$. Puisque la projection se trouve dans le sous-espace et que le résidu est orthogonal à lui, la distance carrée est obtenue en soustrayant $\int_0^1(x-\dfrac16)^2\,dx=\dfrac7{36}$ de $\int_0^1x^4\,dx=\dfrac15$. Le résultat est $\|r\|_2^2=\dfrac1{180}$. D’autres générateurs donnent le même type de système, avec des entrées données par les produits intérieurs des fonctions choisies.
:::

## Bases orthonormées et identité de Parseval

:::richiamo{titolo="Projection sur un sous-espace fermé"}
Soit $H$ un espace Hilbert et $M$ un sous-espace linéaire fermé. Pour chaque $x\in H$ il existe un $p\in M$ unique tel que $x-p\perp M$.
:::

::::teorema{#basi-hilbert titolo="Inégalité de Bessel et identité de Parseval"}
Pour un système orthonormé $(e_n)$, l’inégalité de Bessel indique que $\sum_n|\langle x,e_n\rangle|^2\le\|x\|^2$. Si sa portée linéaire est dense, le système est une base orthonormale et
$$
x=\sum_n\langle x,e_n\rangle e_n\quad\text{en règle},\qquad
\|x\|^2=\sum_n|\langle x,e_n\rangle|^2.
$$
La deuxième égalité est l’identité de Parseval. Chaque espace séparable Hilbert a une base orthonormale finie ou infinie. Dans $L^2(-\pi,\pi)$, les fonctions $\dfrac{e^{inx}}{\sqrt{2\pi}}$ avec $n\in\mathbb Z$ forment une base orthonormale. Ainsi, les séries Fourier convergent en norme.

:::dimostrazione
Calculer la norme du résidu après avoir conservé finiement de nombreux coefficients. Le sous-espace $M_N$ éparpillé par $e_1,\ldots,e_N$ est fini et fermé, donc le théorème de projection s’applique. La projection est la somme des premiers coefficients $N$ multipliés par leurs vecteurs respectifs. Par orthonormalité, la norme carrée de cette somme est égale à la somme des valeurs absolues carrées des coefficients. Comme le résidu est orthogonal à $M_N$, l’identité pythagore donne
$$
\left\|x-\sum_{n=1}^N\langle x,e_n\rangle e_n\right\|^2
=\|x\|^2-\sum_{n=1}^N|\langle x,e_n\rangle|^2.
$$
Le membre de gauche est positif ou nul. Les sommes partielles des carrés des modules des coefficients sont donc majorées par $\|x\|^2$. Prendre la limite donne l’inégalité de Bessel. Si le système est complet, pour chaque $\varepsilon>0$, il existe une combinaison linéaire finie de ses vecteurs dont la distance de $x$ est inférieure à $\varepsilon$. Cette combinaison appartient à $M_N$ pour tous les $N$ suffisamment grands. Comme la projection minimise la distance, le résidu a tendance à zéro en norme. Passer à la limite de l’identité donne l’identité de Parseval.
:::
::::

:::esempio{titolo="Projection trigonométrique sur un seul mode"}
Dans $L^2(-\pi,\pi)$, considérer $f(t)=\cos t+\dfrac12\cos(2t)$. Les deux cosinus sont orthogonales et ont la norme carrée $\pi$. La projection sur le sous-espace couvert par $\cos t$ est $\cos t$. L’erreur au carré est $\dfrac{\pi}{4}$, contribuée par le second mode. Une fois que $\cos(2t)$ est ajouté au sous-espace, la projection égale la fonction elle-même.

::grafico{f="cos(x)+cos(2*x)/2;cos(x)" xmin=-3.15 xmax=3.15 ymin=-1.1 ymax=1.62 legenda="f;\cos x" titolo="La projection conserve la première harmonique. La différence est la seconde harmonique dont l’amplitude est $\dfrac12$."}

:::

:::esempio{titolo="Énergie conservée et erreur de troncature"}
Dans $\ell^2$, considérez la suite $u_n=2^{-n}$ pour $n\geq1$. Sa norme carrée est la somme de la série géométrique $\sum_{n\geq1}4^{-n}$ et égale $\dfrac13$. La projection sur les trois premiers vecteurs standard conserve les composantes $\dfrac12$, $\dfrac14$ et $\dfrac18$. Pour trouver la distance carrée, additionnez les carrés des composants de l’index $n=4$ vers l’avant. Le premier terme de la queue est $4^{-4}$ et le rapport commun est $\dfrac14$, donc la somme est $\dfrac1{192}$.

Dans cet exemple, l’erreur peut être calculée sans additionner la série entière. Après les premiers termes de $N$, la distance est $\dfrac{2^{-N}}{\sqrt3}$. Le maintien d’un composant de plus réduit de moitié la distance, puisque le premier composant omis est également réduit de moitié et que la queue reste géométrique. La même méthode de projection fonctionne pour des suites avec un taux de désintégration différent. Le taux d’approximation dépend alors de la somme des grandeurs carrées des coefficients omis.
:::

## Représentation de Riesz et convergence faible

::::teorema{#riesz-debole titolo="Formes linéaires et convergence faible"}
Soit $H$ un espace Hilbert au-dessus du champ scalaire $\mathbb K$. Pour chaque $\ell:H\to\mathbb K$ fonctionnel linéaire continu, il existe un $y\in H$ unique tel que $\ell(x)=\langle x,y\rangle$, et $\|\ell\|=\|y\|$. C’est le théorème de représentation Riesz. Pour $\ell(f)=\int_0^1f(x)x\,dx$, le vecteur représentant est $y(x)=x$ et la norme est $\dfrac1{\sqrt3}$.

Nous écrivons $x_n\rightharpoonup x$ si $\langle x_n,y\rangle\to\langle x,y\rangle$ pour chaque $y\in H$. Par l’inégalité de Bessel, une suite orthonormale converge faiblement à zéro malgré une norme constante $1$. La faible convergence avec $\|x_n\|\to\|x\|$ implique une convergence des normes, comme suit en élargissant le carré de $\|x_n-x\|$.

:::dimostrazione
Pour construire le vecteur représentant, isoler la composante orthogonal au noyau du fonctionnel. Si $\ell=0$, prenez $y=0$. Si $\ell\ne0$, choisissez $v$ de telle sorte que $\ell(v)\ne0$. Le noyau $K=\ker\ell$ est fermé par continuité, donc nous pouvons projeter $v$ sur $K$. Le $u=v-P_Kv$ résiduel est orthogonal à $K$ et satisfait à $\ell(u)=\ell(v)\ne0$.

Pour chaque $x$, le vecteur $x-\dfrac{\ell(x)}{\ell(u)}u$ appartient à $K$. Son produit intérieur avec $u$ s’annule donc, donnant
$$
\ell(x)=\frac{\ell(u)}{\|u\|^2}\langle x,u\rangle
       =\left\langle x,\frac{\overline{\ell(u)}}{\|u\|^2}u\right\rangle.
$$
La dernière étape utilise la conjugaison dans le deuxième argument. Si deux vecteurs représentent $\ell$, leur différence a zéro produit intérieur avec chaque $x$. Prendre la différence elle-même comme le vecteur test montre que sa norme est zéro. Le vecteur représentant est donc unique. Cauchy–Schwarz donne $\|\ell\|\le\|y\|$, et si $y\ne0$, le vecteur $\dfrac{y}{\|y\|}$ atteint l’égalité. Pour $y=0$, les deux normes sont zéro.
:::
::::

:::osservazione
Le théorème de représentation Riesz nous permet de calculer une norme opérateur à partir d’une norme vectorelle. Pour chaque vecteur d’unité $x$, Cauchy–Schwarz donne $|\ell(x)|\le\|y\|$. Si $y\ne0$, prendre $x=\dfrac{y}{\|y\|}$ donne l’égalité. Dans le cas complexe, la position de la conjugaison est importante. Avec la convention utilisée ici, le $f\mapsto\int f h$ fonctionnel représente le vecteur $\overline h$, tandis que le $f\mapsto\int f\overline h$ fonctionnel représente le vecteur $h$.
:::

:::esempio{titolo="Produit scalaire avec un vecteur test et norme"}
Dans $\ell^2$ choisissez $y=(1,\dfrac12,\dfrac13,\ldots)$, et laissez $e_n$ être le vecteur dont le seul composant non nul est un en position $n$. Puis $\langle e_n,y\rangle=\dfrac1n$. Pour tout vecteur d’essai $z\in\ell^2$, ses composantes $z_n$ ont tendance à zéro parce que leurs valeurs absolues carrées forment une série convergente. Par conséquent, $\langle e_n,z\rangle\to0$, donc $e_n$ converge faiblement à zéro. Pourtant, chaque $\|e_n\|$ est égal à un.

::grafico{punti="1,1,pieno;2,0.5,pieno;3,0.3333333333333333,pieno;4,0.25,pieno;5,0.2,pieno;6,0.1666666666666667,pieno;7,0.1428571428571429,pieno" asintoti="y=0" xmin=0 xmax=7.7 ymin=-0.08 ymax=1.13 nomi="n,valeur" titolo="Les premières valeurs du produit intérieur $\langle e_n,y\rangle=\dfrac1n$ pour le vecteur d’essai choisi. Les normes $\|e_n\|$ sont toutes $1$."}

Pour voir comment la convergence des normes complète la faible convergence, étendez $\|x_n-x\|^2=\|x_n\|^2+\|x\|^2-2\operatorname{Re}\langle x_n,x\rangle$. La convergence faible fait que le dernier produit intérieur tend vers $\|x\|^2$. Si les normes ont également tendance à $\|x\|$, la distance carrée a tendance à zéro.
:::

:::teorema{#norma-limite-debole titolo="Majoration de la norme d’une limite faible"}
Si $x_n\rightharpoonup x$ dans un espace Hilbert, alors $\|x\|\leq\liminf_n\|x_n\|$. Si $x=0$, la limite découle de la non-négativité de la norme. Pour $x\ne0$, utilisez le vecteur d’essai $\dfrac{x}{\|x\|}$. Les produits internes avec ce vecteur tendent vers $\|x\|$, et leurs valeurs absolues sont au plus $\|x_n\|$ par Cauchy–Schwarz. Prendre la limite inférieure donne la conclusion.

Par exemple, dans $\ell^2$, définissez $v_n=2e_1+3e_n$ pour $n\geq2$. Pour chaque vecteur d’essai fixe, la composante dans la direction $e_n$ apporte une contribution au produit intérieur qui tend vers zéro. La limite faible est donc $2e_1$. Les termes ont la norme $\sqrt{13}$ parce que leurs deux composants sont orthogonaux. En revanche, la limite est de norme deux. Ici, l’inégalité est stricte et la distance de $2e_1$ reste trois.
:::
