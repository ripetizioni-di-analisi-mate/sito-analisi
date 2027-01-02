---
titolo: "Espaces de Banach et opérateurs linéaires"
sommario: "Complétude, norme d’opérateur, espaces duaux, points fixes et compacité. Théorème de Baire, principe de la borne uniforme, théorèmes de l’application ouverte et de Hahn-Banach."
---

## Espaces normés et complétude

:::definizione{#banach titolo="Espace de Banach"}
Une norme sur un espace vecteur réel ou complexe est non négative, s’annule seulement au vecteur nul, est absolument homogène, et satisfait l’inégalité du triangle. Une suite $(x_n)$ est Cauchy si, pour chaque $\varepsilon>0$, nous avons $\|x_n-x_m\|<\varepsilon$ pour tous suffisamment grands $n,m$. Un espace normalisé dans lequel chaque suite de Cauchy converge est un **Espace de Banach**.

Les espaces $\mathbb R^d$, $L^p$ pour $1\le p\le\infty$ et $C([a,b])$ avec la norme borne supérieure sont des espaces Banach. L’espace des polynômes avec la norme borne supérieure sur $[0,1]$ est incomplet. Les polynômes Taylor de la fonction exponentielle forment une suite de Cauchy mais convergent uniformément vers une fonction qui n’est pas un polynôme.
:::

:::esempio{titolo="Deux normes sur le plan"}
Dans le plan, la norme euclidienne de $(x,y)$ est sa distance par rapport à l’origine, tandis que la norme maximale est la plus grande des valeurs absolues de ses deux coordonnées. La boule de l’unité euclidienne est un disque. Pour la norme maximale, les conditions $|x|\le1$ et $|y|\le1$ décrivent un carré. Le vecteur $(1,1)$ a la norme maximale un et la norme euclidienne $\sqrt{2}$. En général,
$$
\|(x,y)\|_\infty\le\|(x,y)\|_2\le\sqrt{2}\|(x,y)\|_\infty.
$$
Une suite qui est Cauchy dans l’une ou l’autre norme est Cauchy dans l’autre, puisque chaque distance est limitée par un multiple fixe de l’autre. Les deux limites sont indépendantes de la suite, de sorte que l’exhaustivité se prolonge d’une norme à l’autre.

::grafico{curve="cos(t),sin(t),0,6.283185" linee="-1,-1 1,-1 1,1 -1,1 -1,-1" punti="1,1,pieno,P" uguale=1 xmin=-1.45 xmax=1.65 ymin=-1.45 ymax=1.55 titolo="Le disque euclidien est inscrit dans le carré qui représente la boule unité pour la norme du maximum"}
:::

:::esempio{titolo="Une suite de Cauchy dont la limite n’appartient pas à l’espace des polynômes"}
Soit $p_n(x)=\sum_{k=0}^n \dfrac{x^k}{k!}$ sur $[0,1]$. La différence entre deux sommes partielles est limitée par la queue correspondante de $\sum_k\dfrac{1}{k!}$, puisque $x^k\le1$ tout au long de l’intervalle. La limite tient à chaque point simultanément, de sorte que les sommes partielles sont Cauchy dans la norme borne supérieure. Leur limite dans l’espace plus grand $C([0,1])$ est $e^x$. Si la limite était un polynôme de degré $d$, sa dérivée de l’ordre $d+1$ s’annulerait à l’intérieur de l’intervalle, alors que la même dérivée de $e^x$ est à nouveau $e^x$. Cet exemple montre pourquoi il faut vérifier que la limite appartient à l’espace choisi avant d’appliquer un théorème d’existence.

::grafico{f="exp(x);1+x;1+x+x^2/2" xmin=0 xmax=1.1 ymin=-0.06 ymax=3.1 legenda="e^x;1+x;1+x+\dfrac{x^2}{2}" titolo="Les premières approximations polynomiales se rapprochent de $e^x$ sur tout l’intervalle $[0,1]$"}
:::

:::esempio{titolo="Troncatures d’une suite de carré sommable"}
Soit $c_{00}$ l’espace de suites avec seulement finiement beaucoup de coordonnées non nul, équipées de la norme $\ell^2$. Pour chaque entier positif $n$, considérez le vecteur $x^{(n)}$ dont les coordonnées sont $2^{-k}$ pour $1\le k\le n$ et zéro à tous les indices suivants. Si $m>n$, les deux vecteurs s’accordent par la coordination $n$, leur distance dépend donc uniquement de la queue. En particulier,
$$
\bigl\|x^{(m)}-x^{(n)}\bigr\|_2^2
=\sum_{k=n+1}^m 4^{-k}
\le\sum_{k=n+1}^{\infty}4^{-k}
=\frac{4^{-n}}3.
$$
La suite est Cauchy. La norme d’un vecteur limite la valeur absolue de chaque coordonnée. Ainsi, si la suite avait une limite dans $c_{00}$, sa coordonnées $k$ème serait la limite des coordonnées correspondantes des troncations et serait égale à $2^{-k}$. Le vecteur résultant appartient à $\ell^2$ parce que les carrés de ses coordonnées forment une série géométrique convergente. Il a infiniment beaucoup de coordonnées non nulles, cependant, de sorte que la suite Cauchy ne converge pas dans $c_{00}$. La même estimation de la queue montre que chaque vecteur de $\ell^2$ est la limite de ses troncations, en utilisant la convergence de la série de coordonnées carrées en lieu et place de la série géométrique.
:::

## Opérateurs linéaires continus

::::teorema{#operatori titolo="Opérateurs bornés et norme d’opérateur"}
Pour un opérateur linéaire $T:X\to Y$, continuité à zéro, continuité partout, et l’existence d’un $C$ constant tel que $\|Tx\|_Y\le C\|x\|_X$ sont équivalents. La norme de l’opérateur est
$$
\|T\|=\sup_{\|x\|\le1}\|Tx\|.
$$
Les opérateurs bornés forment l’espace $\mathcal L(X,Y)$, qui est complet si $Y$ est un espace Banach. Chaque fois que la composition est définie, $\|ST\|\le\|S\|\|T\|$.

Pour $Tf(x)=\int_0^x f(t)\,dt$ sur $C([0,1])$, nous avons $|Tf(x)|\le x\|f\|_\infty$, donc $\|T\|\le1$. La fonction $f=1$ atteint l’égalité, donnant $\|T\|=1$.

:::dimostrazione
L’homogénéité transforme une estimation locale à zéro en estimation globale. Si $T$ est continu à zéro, il existe $\delta>0$ de telle sorte que $\|Tv\|_Y<1$ chaque fois que $\|v\|_X<\delta$. Pour chaque $x\ne0$, le vecteur $v=\dfrac{\delta}{2\|x\|_X}x$ a la norme $\dfrac{\delta}{2}$. En conséquence,
$$
\begin{aligned}
\|Tx\|_Y
&=\frac{2\|x\|_X}{\delta}\|Tv\|_Y\\
&\le\frac{2}{\delta}\|x\|_X.
\end{aligned}
$$
Par linéarité, l’estimation se maintient également à zéro. Inversement, si une estimation globale est maintenue avec la constante $C$, alors $\|Tx-Ty\|_Y=\|T(x-y)\|_Y\le C\|x-y\|_X$. Cela donne une continuité à chaque point, en particulier à zéro.

Chaque constante admissible est au moins la borne supérieure sur la boule unitaire. Pour $x\ne0$, appliquer la borne supérieure lié à $\dfrac{x}{\|x\|_X}$ et utiliser l’homogénéité récupère l’estimation globale. La borne supérieure est donc la plus petite constante admissible.
:::
::::

:::esempio{titolo="Un majorant et une fonction qui l’atteint"}
Pour un multiplicateur continu $m$ sur $[0,1]$, l’opérateur $Tf=mf$ satisfait $\|Tf\|_\infty\le\|m\|_\infty\|f\|_\infty$. Pour déterminer la norme, il nous faut aussi une borne inférieure. La prise de $f=1$ donne exactement $Tf=m$, donc $\|T\|=\|m\|_\infty$. Pour $m(x)=x(1-x)$, remplir le carré donne
$$
x(1-x)=\frac{1}{4}-\left(x-\frac{1}{2}\right)^2.
$$
Le maximum est $\dfrac{1}{4}$ et est atteint à l’intérieur de l’intervalle. L’analyse des paramètres ne donnerait aucun résultat et ne ferait pas l’objet de l’amplification produite par l’opérateur.

::grafico{f="x*(1-x)" punti="0.5,0.25,pieno,M" segmenti="0.5,0,0.5,0.25" xmin=0 xmax=1 ymin=-0.04 ymax=0.33 titolo="Pour le multiplicateur $x(1-x)$, la norme est la hauteur du maximum"}
:::

:::osservazione
Pour voir pourquoi $\mathcal L(X,Y)$ est complet, prenez une suite d’opérateurs $(T_n)$ qui est Cauchy dans la norme de l’opérateur. Pour chaque $x$ fixe, l’estimation $\|(T_n-T_m)x\|\le\|T_n-T_m\|\|x\|$ fait de $(T_nx)$ une suite Cauchy dans $Y$. Définir $Tx$ comme sa limite. La limite respecte les combinaisons linéaires car chaque $T_n$ le fait. L’estimation qui tient pour tous les $m$ suffisamment grands passe à la limite quand $m$ tend vers l’infini, avec la même constante pour chaque $x$ dans la boule unitaire. Pour chaque $\varepsilon>0$ et tous les $n$ suffisamment grands, nous avons $\|(T-T_n)x\|\le\varepsilon\|x\|$. En prenant un tel indice donne $\|Tx\|\le(\|T_n\|+\varepsilon)\|x\|$, donc $T$ est limité. La même estimation donne $\|T-T_n\|\le\varepsilon$ et donc la convergence de la norme de l’opérateur. Cet argument utilise l’exhaustivité de l’espace cible $Y$.
:::

:::esempio{titolo="Norme matricielle induite par la norme du maximum"}
Dans le plan avec la norme maximale, considérez $T(x,y)=(2x-y,x+y)$. Si les deux coordonnées d’entrée ont une valeur absolue au plus, la première coordonnée d’entrée a une valeur absolue au plus trois et la seconde au plus deux. Par conséquent, l’image de chaque vecteur dans la boule unitaire a la norme au plus trois. Pour $(x,y)=(1,-1)$, la première coordonnée de sortie est égale à trois et la seconde égale zéro. Comme le vecteur de départ est de norme un, on obtient $\|T\|=3$.

Le même calcul donne la norme d’une matrice réelle lorsque le domaine et le ensemble d’arrivée portent la norme maximale. Dans chaque ligne, ajoutez les valeurs absolues des entrées, car chaque coordonnée d’entrée peut avoir une valeur absolue. La plus grande somme de rangées limite la norme de chaque image d’un vecteur dans la boule unitaire. Choisir une ligne atteignant le maximum et donner à chaque entrée de coordonner le signe de l’entrée correspondante dans cette ligne. Tous les produits de la rangée sont alors non négatifs, de sorte que la coordonnée de sortie correspondante atteint la borne supérieure.
:::

## Formes linéaires et espace dual

:::definizione{#duale titolo="Espace dual"}
Le **double espace** $X^*$ est composé des fonctions linéaires continues $\ell:X\to\mathbb K$, avec la norme $\|\ell\|=\sup_{\|x\|\le1}|\ell(x)|$. C’est toujours un espace Banach. Le $\ell(f)=f(t_0)$ fonctionnel sur $C([0,1])$ a la norme $1$. Dans $L^p$, les fonctions qui sont d’accord presque partout représentent le même élément, de sorte que l’évaluation des points n’est généralement pas bien définie.

Pour $\ell(f)=\int_0^1f(t)g(t)\,dt$ et $g\in L^q$ avec des exposants conjugués, l’inégalité de Hölder donne $|\ell(f)|\le\|f\|_p\|g\|_q$. Dans le cas réel, $1<p<\infty$, prendre une fonction proportionnelle à $\operatorname{sgn}(g)|g|^{q-1}$ donne l’égalité, donc $\|\ell\|=\|g\|_q$.
:::

:::esempio{titolo="Évaluations ponctuelles à coefficients de signes opposés"}
Sur $C([0,1])$, laissez $\ell(f)=f(0)-f(1)$. L’inégalité triangle donne $|\ell(f)|\le2\|f\|_\infty$. Une fonction constante a des valeurs égales aux deux paramètres et donne donc zéro ici. La limite est atteinte en choisissant $f(x)=1-2x$, qui reste entre $-1$ et $1$ et satisfait $f(0)=1$ et $f(1)=-1$. Donc $\|\ell\|=2$. Le signe du coefficient d’une évaluation ponctuelle détermine la valeur à attribuer à la fonction d’essai à ce moment.

::grafico{linee="0,1 1,-1" punti="0,1,pieno;1,-1,pieno" segmenti="0,1,1,1;0,-1,1,-1" xmin=-0.12 xmax=1.2 ymin=-1.35 ymax=1.35 titolo="La fonction $1-2x$ appartient à la boule unité et réalise le maximum de $f(0)-f(1)$"}
:::

:::esempio{titolo="Norme d’une forme linéaire intégrale sur deux espaces différents"}
Considérer $\ell(f)=\int_0^1 t f(t)\,dt$. Sur $L^2([0,1])$, l’inégalité de Cauchy–Schwarz donne une borne supérieure en termes de la norme L² du poids $t$. Sur $C([0,1])$ avec la norme borne supérieure, nous pouvons plutôt lier $|f(t)|$ par la norme de la fonction d’entrée tout au long de l’intervalle. Cela donne les estimations
$$
|\ell(f)|\le \frac{\|f\|_2}{\sqrt{3}},
\qquad
|\ell(f)|\le \frac{\|f\|_\infty}{2},
$$
dans leurs espaces respectifs. Pour la première, prenez $f(t)=\sqrt{3}\,t$, dont la norme L² est une et pour laquelle $\ell(f)=\dfrac{1}{\sqrt{3}}$. Pour la seconde, prenez $f=1$, dont la norme borne supérieure est une et pour laquelle $\ell(f)=\dfrac{1}{2}$. Ainsi, les deux limites sont les normes exactes du fonctionnel sur les espaces respectifs. Les vecteurs de test diffèrent parce que, dans le premier cas, l’égalité exige que l’entrée soit proportionnelle au poids, alors que dans le second cas, l’entrée d’une unité peut atteindre son maximum partout où le poids est positif.
:::

## Contractions et série de Neumann

::::teorema{#punto-fisso titolo="Théorème du point fixe de Banach"}
Soit $X$ un espace métrique complet non vide et $T:X\to X$ une contraction, ce qui signifie que $d(Tx,Ty)\le qd(x,y)$ avec $0\le q<1$. Il y a un point fixe unique $x_*$, et l’itération $x_{n+1}=Tx_n$ converge vers lui. Ils satisfont
$$
d(x_n,x_*)\le\frac{q^n}{1-q}d(x_1,x_0).
$$

:::dimostrazione
Nous estimons les distances entre les itérations successives afin de pouvoir utiliser l’intégralité de $X$. Pour chaque $k\ge0$, l’inégalité de contraction donne $d(x_{k+1},x_k)\le q^k d(x_1,x_0)$. Pour $m>n$, il s’ensuit que
$$
\begin{aligned}
d(x_m,x_n)
&\le\sum_{k=n}^{m-1} d(x_{k+1},x_k)\\
&\le d(x_1,x_0)\sum_{k=n}^{m-1}q^k\\
&\le\frac{q^n}{1-q}d(x_1,x_0).
\end{aligned}
$$
Comme $0\le q<1$, la borne supérieure tend vers zéro à mesure que $n$ augmente, et la suite est Cauchy. Soit $x_*$ sa limite dans $X$. La contraction est continue, donc $x_{n+1}=Tx_n$ converge aussi vers $Tx_*$. L’unicité de la limite donne $Tx_*=x_*$. Si $y_*$ est un autre point fixe, alors $(1-q)d(x_*,y_*)\le0$. La distance est donc zéro et les deux points coïncident. Enfin, laisser $m$ tend vers l’infini dans la borne supérieure pour $d(x_m,x_n)$ donne l’estimation indiquée.
:::
::::

::::teorema{#neumann titolo="Série de Neumann"}
Si $A\in\mathcal L(X)$, $X$ est un espace Banach, et $\|A\|<1$, alors
$$
(I-A)^{-1}=\sum_{n=0}^{\infty}A^n,\qquad
\|(I-A)^{-1}\|\le\frac{1}{1-\|A\|}.
$$
L’application de la somme à $b$ résout $x=Ax+b$. Par exemple, si $A=\dfrac{1}{2} I$, la solution est $2b$.

:::dimostrazione
Nous construisons l’inverse comme la limite standard opérateur des sommes partielles $S_N=\sum_{j=0}^{N}A^j$. L’inégalité de norme pour les produits donne $\|A^j\|\le\|A\|^j$ et, pour $M>N$,
$$
\begin{aligned}
\|S_M-S_N\|&\le\sum_{j=N+1}^M\|A\|^j\\
&\le\frac{\|A\|^{N+1}}{1-\|A\|}.
\end{aligned}
$$
La borne supérieure tend vers zéro parce que $\|A\|<1$, donc les sommes partielles forment une suite de Cauchy. L’espace $\mathcal L(X)$ est complet car $X$ est un espace Banach, donc la limite $S$ existe. Les identités
$$
(I-A)S_N=S_N(I-A)=I-A^{N+1}
$$
suivre par l’annulation des termes des degrés un à $N$. La multiplication par $I-A$ est continue dans la norme de l’opérateur, et $\|A^{N+1}\|\le\|A\|^{N+1}\to0$. Passer à la limite donne $(I-A)S=S(I-A)=I$. Enfin, l’estimation $\|S_N\|\le\sum_{j=0}^{N}\|A\|^j$ passe à la limite et donne la borne supérieure pour la norme de l’inverse.
:::
::::

:::esempio{titolo="Itérations, erreur et intervalle stable"}
Pour $T(x)=1+\dfrac{x}{2}$, nous pouvons travailler sur l’intervalle fermé $[0,3]$. L’image se situe entre $1$ et $\dfrac{5}{2}$, de sorte que chaque itération reste dans l’espace auquel le théorème s’applique. Le point fixe satisfait $x=1+\dfrac{x}{2}$ et est égal à $2$. Avec $x_0=0$, les trois premiers itérations sont $1$, $\dfrac{3}{2}$ et $\dfrac{7}{4}$. La soustraction de $2$ à la récurrence donne $x_{n+1}-2=\dfrac{1}{2}(x_n-2)$. L’erreur exacte dans ce cas est $2^{1-n}$. Si le point fixe n’était pas connu, un critère d’arrêt pratique utiliserait $d(x_n,x_*)\le \dfrac{q}{1-q}d(x_n,x_{n-1})$, puisque la prochaine étape a une longueur au plus $q$ fois la dernière augmentation observée.

::grafico{f="x;1+x/2" linee="0,0 0,1 1,1 1,1.5 1.5,1.5 1.5,1.75 1.75,1.75" punti="2,2,pieno,P" uguale=1 xmin=-0.2 xmax=2.6 ymin=-0.2 ymax=2.6 titolo="À chaque étape, lire $T(x_n)$ sur la droite puis revenir à la diagonale pour obtenir $x_{n+1}$"}
:::

:::esempio{titolo="Majoration du reste de la série de Neumann"}
Pour $A=\dfrac{1}{2} I$, les sommes partielles $\sum_{j=0}^N A^j$ sont des multiples de l’identité avec les coefficients $1$, $\dfrac{3}{2}$, $\dfrac{7}{4}$, $\dfrac{15}{8}$, et convergent vers $2I$. En général, $\|A^j\|\le\|A\|^j$, donc la queue après le terme de l’ordre $N$ a la norme au plus $\dfrac{\|A\|^{N+1}}{1-\|A\|}$. Cela limite l’erreur d’approcher l’opérateur inverse. Lorsque nous appliquons l’inverse à $b$ pour résoudre $x=Ax+b$, l’erreur dans la solution est limitée par la même estimation de queue multipliée par $\|b\|$. Le reste peut être plus petit si certaines puissances de $A$ s’annulent.

::grafico{punti="0,1,pieno;1,1.5,pieno;2,1.75,pieno;3,1.875,pieno;4,1.9375,pieno" asintoti="y=2" nomi="N,s" xmin=-0.4 xmax=4.8 ymin=-0.06 ymax=2.25 titolo="Les sommes partielles scalaires pour $A=\dfrac{1}{2}I$ convergent vers $2$"}
:::

:::esempio{titolo="Puissances d’un opérateur intégral et convergence de la série"}
Sur $C([0,1])$ avec la norme borne supérieure, laissez $Af(x)=\int_0^x f(t)\,dt$. La norme de $A$ est une. Pour estimer les puissances, écrivez $A^n$ pour la composition de $A$ avec elle-même $n$ fois. Commencez par $|Af(x)|\le x\|f\|_\infty$. Si la puissance de l’ordre $n$ satisfait la première inégalité ci-dessous, l’intégration donne l’estimation de la puissance suivant :
$$
|A^n f(x)|\le\frac{x^n}{n!}\|f\|_\infty,
\qquad
|A^{n+1} f(x)|
\le\int_0^x\frac{t^n}{n!}\|f\|_\infty\,dt
=\frac{x^{n+1}}{(n+1)!}\|f\|_\infty.
$$
La fonction constante que l’on donne l’égalité à chaque étape. En particulier, prendre $x=1$ donne $\|A^n\|=\dfrac{1}{n!}$. La série de normes convergent et l’espace opérateur est complet, de sorte que les sommes partielles convergent dans la norme opérateur. Multiplier chaque somme partielle par $I-A$ donne $I-A^{N+1}$. La limite est $I$ que nous multipliions à droite ou à gauche, donc la somme est l’inverse. L’appliquer à la fonction constante donne la solution $u(x)=\sum_{n=0}^\infty\dfrac{x^n}{n!}=e^x$ de $u=1+Au$. Les limites des puissances individuels expliquent pourquoi la série converge bien que la norme de $A$ soit égale à une.
:::

## Théorème de Baire et principe de la borne uniforme

::::teorema{#baire titolo="Théorème de Baire et théorème de Banach-Steinhaus"}
Dans un espace métrique complet, une union de ensembles fermés avec intérieur vide a un intérieur vide. Voici le théorème de catégorie Baire.

Si $X$ est un espace Banach, $Y$ est un espace normalisé, et $(T_\alpha)\subset\mathcal L(X,Y)$ est limité de façon ponctuelle, ce qui signifie que $\sup_\alpha\|T_\alpha x\|<\infty$ pour chaque $x$, puis $\sup_\alpha\|T_\alpha\|<\infty$. C’est le principe **uniformisation des limites**. Appliquer le théorème de catégorie Baire aux ensembles fermés $E_n=\{x:\sup_\alpha\|T_\alpha x\|\le n\}$. L’un d’eux contient une balle, et la linéarité donne alors une liaison sur la balle de l’unité entière.

Une suite faiblement convergente $(x_n)$ est la norme bornée. En effet, les fonctions d’évaluation $J(x_n)$, définies par $J(x_n)(\ell)=\ell(x_n)$ sur le double espace $X^*$, sont limitées de façon ponctuelle par une faible convergence. L’application du principe sur l’espace Banach $X^*$ donne un lien uniforme pour $\|J(x_n)\|$. Par le théorème Hahn-Banach, cette norme est égale à $\|x_n\|$. La limite pointue concerne chaque vecteur fixe séparément, tandis que la limite uniforme est maintenue sur la boule de l’unité entière.

:::dimostrazione
Pour prouver le théorème de catégorie Baire, nous construisons un point dans un ensemble ouvert non vide $U$ à l’extérieur de chaque ensemble fermé $F_n$ avec intérieur vide. Choisir une boule fermée $B_1$ de rayon positif au plus $\dfrac{1}{2}$ contenue dans $U\setminus F_1$. Une fois que $B_n$ a été choisi, son intérieur contient son centre et est donc non vide. Puisque $F_{n+1}$ a un intérieur vide, l’intérieur de $B_n$ contient un ensemble ouvert non vide disjoint de $F_{n+1}$. Dans cet ensemble, choisissez une balle fermée $B_{n+1}$ avec un rayon au plus $2^{-(n+1)}$. Les centres forment une suite de cauchy parce que ceux avec au moins $n$ appartiennent tous à $B_n$, dont le diamètre tend vers zéro. Par l’exhaustivité, ils convergent vers un point $x$ qui appartient à chaque $B_n$ parce que les boules sont fermées. Donc $x\in U$ et $x\notin F_n$ pour chaque $n$.

Pour prouver le principe uniforme de limité, appliquer le théorème de catégorie Baire aux ensembles $E_n$. Chaque $E_n$ est fermé car c’est l’intersection des ensembles fermés $\{x:\|T_\alpha x\|\le n\}$. La limite pointue donne $\bigcup_{n\ge1}E_n=X$, donc au moins un des ensembles $E_n$ a un intérieur non vide. Soit $B(x_0,r)\subseteq E_n$. Si $\|h\|<r$, $x_0$ et $x_0+h$ appartiennent à $E_n$, donc
$$
\begin{aligned}
\|T_\alpha h\|
&\le\|T_\alpha(x_0+h)\|+\|T_\alpha x_0\|\\
&\le2n .
\end{aligned}
$$
Pour tout vecteur $u$, le vecteur $h=\dfrac{r}{2}u$ satisfait $\|h\|<r$. Par linéarité, $\|T_\alpha u\|\le\dfrac{4n}{r}$, avec la même constante pour chaque indice $\alpha$ et chaque vecteur unitaire. Donc $\sup_\alpha\|T_\alpha\|\le\dfrac{4n}{r}$.

::grafico{uguale=1 curve="1.7*cos(t),1.7*sin(t),0,6.283185;0.55+0.95*cos(t),0.95*sin(t),0,6.283185;0.82+0.45*cos(t),0.45*sin(t),0,6.283185" punti="0,0,pieno;0.55,0,pieno;0.82,0,pieno" xmin=-2 xmax=2 ymin=-1.95 ymax=1.95 titolo="Trois boules fermées emboîtées. Chaque nouveau centre appartient à toutes les boules choisies précédemment"}
:::
::::

:::osservazione
Soit $(T_n)$ une suite d’opérateurs linéaires continus d’un espace Banach $X$ à un espace normalisé $Y$. Si $T_nx$ converge en $Y$ pour chaque $x\in X$, alors les images de chaque entrée fixe forment une suite bornée. Le principe de limité uniforme donne donc une constante commune $M$ de telle sorte que $\|T_nx\|\le M\|x\|$ pour chaque $n$. Le passage à la limite donne $\|Tx\|\le M\|x\|$, où $Tx$ est la limite des images. La linéarité passe à la limite sous addition et multiplication scalaire. L’opérateur limite est donc linéaire et continu.
:::

:::attenzione
La convergence de $T_nx$ pour chaque $x$ peut être maintenue même lorsque la distance normale de l’opérateur reste constante. Sur $\ell^2$, laissez $P_n$ indiquer la troncation aux premières coordonnées de $n$. Pour chaque $x$, nous avons
$$
\|x-P_nx\|_2^2=\sum_{k=n+1}^{\infty}|x_k|^2\longrightarrow0,
$$
parce que la série de coordonnées carrées converge. Cependant, le vecteur $e_{n+1}$ de l’unité, dont la seule coordonnée non nulle est celle en position $n+1$, est mapé à zéro par $P_n$. Son image par $I-P_n$ est encore de norme un. Puisque les coordonnées de rejet ne peuvent pas augmenter la norme, nous concluons que $\|I-P_n\|=1$ pour chaque $n$. L’entrée atteignant cette erreur change avec $n$, alors que la convergence ponctuelle concerne une entrée fixe.
:::

## Théorèmes de l’application ouverte, du graphe fermé et de Hahn-Banach

:::teorema{#teoremi-banach titolo="Théorèmes de l’application ouverte et du graphe fermé"}
Un opérateur linéaire de surjectif continu entre les espaces de Banach est ouvert. Si elle est également injective, son inverse est donc continu. Un opérateur linéaire $T:X\to Y$ défini sur tout un espace Banach $X$ et prenant des valeurs dans un espace Banach $Y$ est continu si et seulement si son graphique est fermé dans $X\times Y$. Les deux résultats proviennent du théorème de catégorie Baire.

Les hypothèses d’exhaustivité et le domaine de l’opérateur doivent être vérifiés. La différenciation $D:C^1([0,1])\to C([0,1])$ est limitée pour la norme $\|f\|_\infty+\|f'\|_\infty$ mais devient non limitée lorsque le domaine porte seulement la norme $\|f\|_\infty$. En effet, pour $f_n(x)=\sin(nx)$, nous avons $\|f_n\|_\infty\le1$ et $\|f_n'\|_\infty=n$.
:::

:::teorema{#hahn-banach titolo="Théorème de prolongement de Hahn-Banach"}
Si $M$ est un sous-espace d’un espace normalisé $X$ et $\ell:M\to\mathbb K$ est linéaire et continu, il a une extension continue $\widetilde\ell:X\to\mathbb K$ de la même norme. En particulier, pour chaque $x\ne0$, il existe $\ell\in X^*$ tel que $\|\ell\|=1$ et $\ell(x)=\|x\|$.

Commencez par le sous-espace couvert par $x$, définissez $\ell(\alpha x)=\alpha\|x\|$ là, et appliquer le théorème. Ainsi, les fonctions linéaires continues séparent les points de l’espace.
:::

:::attenzione
Considérer le même espace $C^1([0,1])$ avec deux normes différentes. L’espace avec la norme $\|f\|_\infty+\|f'\|_\infty$ est complet. Pour une suite de Cauchy, les fonctions et leurs dérivées ont des limites uniformes $f$ et $g$, respectivement. L’identité $f_n(x)-f_n(0)=\int_0^x f_n'(t)\,dt$ passe à la limite, donc $f'=g$. Avec la norme borne supérieure seule, l’espace est incomplet, comme on peut le voir en approchant $|x-\dfrac{1}{2}|$ avec $\sqrt{(x-\dfrac{1}{2})^2+n^{-2}}$. La carte d’identité du premier espace au second est continue et bijective, mais son inverse est non limitée. Les fonctions $\sin(nx)$ ont la norme borne supérieure au plus une et la norme au moins $n$ dans la première espace. Le théorème inversé borné exige également que le ensemble d’arrivée soit complet.
:::

:::esempio{titolo="Projection d’une boule ouverte"}
La projection $P(x,y)=x$ est continue et surjective de $\mathbb R^2$ à $\mathbb R$. L’image de la boule d’unité Euclidien ouverte est $(-1,1)$. En effet, $x^2+y^2<1$ implique $|x|<1$, et pour chaque $|x|<1$, le point $(x,0)$ est une préimage dans la balle. Plus généralement, le théorème de cartographie ouvert garantit que l’image de la boule d’unité contient un voisinage de zéro. Lorsque l’opérateur est également injecteur, cette inclusion équivaut à limiter la norme de la préimage en termes de la sortie donnée, et donc à la continuité de l’inverse. Pour vérifier que le graphique est fermé, on travaille dans l’espace produit. Si $x_n\to x$ et $Tx_n\to y$, la condition pour vérifier est $y=Tx$.

::grafico{curve="cos(t),sin(t),0,6.283185" linee="-1,0 1,0" punti="-1,0,vuoto;1,0,vuoto;0.55,0,pieno" segmenti="0.55,0,0.55,0.75" uguale=1 xmin=-1.45 xmax=1.55 ymin=-1.25 ymax=1.25 titolo="La projection horizontale du disque ouvert est l’intervalle ouvert $(-1,1)$"}
:::

:::esempio{titolo="Une forme linéaire de norme un sur la diagonale"}
Dans $\mathbb R^2$ avec la norme euclidienne, laissez $u=\dfrac{(1,1)}{\sqrt2}$ et laissez $M$ être la droite de $u$. Sur $M$, définissons $\ell(tu)=t$, de norme un. Une extension est $\widetilde\ell(x,y)=\dfrac{x+y}{\sqrt2}$. L’inégalité de Cauchy-Schwarz donne $|\widetilde\ell(v)|\le\|v\|_2$, avec égalité à $v=u$. La droite de niveau $\widetilde\ell(v)=1$ touche la boule de l’unité à $u$. Ce calcul utilise le produit intérieur sur le plan. Le théorème Hahn-Banach garantit une extension de conservation de la norme même si la norme ne provient pas d’un produit intérieur.

::grafico{curve="cos(t),sin(t),0,6.283185" f="x;sqrt(2)-x" vettori="0,0,0.707107,0.707107,u" uguale=1 xmin=-1.25 xmax=1.8 ymin=-1.25 ymax=1.8 titolo="La droite de niveau $x+y=\sqrt2$ est tangente au cercle unité au point de vecteur position $u$"}
:::

:::osservazione
Pour déduire le théorème du graphique fermé du théorème ouvert de la cartographie, considérez le graphique $G=\{(x,Tx):x\in X\}$ avec la norme de produit $\|(x,y)\|=\|x\|_X+\|y\|_Y$. L’espace produit est complet car une suite de Cauchy est Cauchy dans les deux coordonnées. Si $G$ est fermé, alors $G$ est aussi complet. La projection $P:G\to X$ donnée par $P(x,Tx)=x$ est continue, puisque la norme de la première coordonnée est au maximum la norme de la paire. Il est bijectif parce que chaque $x$ détermine exactement un point du graphique. Le théorème ouvert de la cartographie donne ensuite la continuité de $P^{-1}$. La gravité de l’inverse donne une borne supérieure pour $\|x\|_X+\|Tx\|_Y$ par un multiple de $\|x\|_X$, donc $T$ est continu. Inversement, si les paires $(x_n,Tx_n)$ convergent vers $(x,y)$ et $T$ sont continues, alors $Tx_n$ converge aussi vers $Tx$. L’unicité de la limite donne $y=Tx$, donc la paire appartient au graphique.
:::

:::esempio{titolo="Plusieurs prolongements de même norme"}
Sur $\mathbb R^2$ avec la norme $\|(x,y)\|_1=|x|+|y|$, prendre la $\ell(x,0)=x$ fonctionnelle sur l’axe horizontal. Chaque extension linéaire a la forme $\widetilde\ell_a(x,y)=x+ay$, où $a$ est la valeur attribuée au vecteur $(0,1)$. On a
$$
|x+ay|\le\max(1,|a|)(|x|+|y|).
$$
La valeur absolue de la fonction sur $(1,0)$ est une, et sur $(0,1)$ elle est $|a|$. Les deux sont des vecteurs unitaires, donc la norme de l’extension est exactement $\max(1,|a|)$. La norme originale est une et est conservée pour chaque $a\in[-1,1]$. Ainsi, dans cet exemple, la contrainte standard permet une image de valeurs sur le deuxième vecteur standard de base.
:::

## Opérateurs compacts et théorème d’Arzelà-Ascoli

:::definizione{#compatti titolo="Compacité et critère d’Arzelà-Ascoli"}
Un opérateur linéaire est **compact** s’il cartographie des ensembles limités à des ensembles relativement compacts. De même, les images de toute suite bornée ont une suite convergente. Les opérateurs à rang fini bouché sont compacts. L’identité sur un espace de Banach à dimension infinie n’est pas compacte.

Pour un espace métrique compact $K$, une famille de $C(K)$ est relativement compacte dans la norme borne supérieure si et seulement si elle est équicontinue et limitée de façon ponctuelle. C’est le **Arzelà–Théorome d’Ascoli**. L’opérateur $Tf(x)=\int_0^x f(t)\,dt$ mappera la boule unitaire à une famille de fonctions uniformément bornées avec la constante Lipschitz au plus $1$, donc il est compact. Sur $\ell^2$, un opérateur diagonal $(x_n)\mapsto(a_nx_n)$ est compact si et seulement si $a_n\to0$. Lorsque les coefficients ont tendance à zéro, ses troncations à rang fini l’approximent dans la norme de l’opérateur.
:::


:::esempio{titolo="La bornitude uniforme et l’équicontinuité sont deux conditions distinctes"}
La famille $f_n(x)=x^n$ sur $[0,1]$ est uniformément limitée par un. Si elle était relativement compacte, la suite aurait une suite de subséquence convergente uniforme. Chaque sous-suite a la même limite ponctuelle, zéro pour $x<1$ et une pour $x=1$. Cette limite est discontinue, alors qu’une limite uniforme de fonctions continues est continue. La famille n’est donc pas relativement compacte. Nous pouvons également localiser le point où l’équicontinuité échoue. En prenant $x_n=2^{-\dfrac{1}{n}}$, nous avons $x_n\to1$, mais $|f_n(1)-f_n(x_n)|=\dfrac{1}{2}$ pour chaque $n$.

::grafico{f="x;x^4;x^12" xmin=0 xmax=1 ymin=-0.12 ymax=1.14 titolo="Les fonctions $x$, $x^4$ et $x^{12}$ restent bornées en valeur absolue par un, mais la transition au voisinage de $1$ devient de plus en plus abrupte"}
:::

::::teorema{#diagonali-compatti titolo="Critère de compacité pour les opérateurs diagonaux"}
Soit $(a_n)$ une suite scalaire bornée et définissez $D:\ell^2\to\ell^2$ par $(Dx)_n=a_nx_n$. L’opérateur $D$ est compact si et seulement si $a_n\to0$. Par exemple, le choix $a_n=\dfrac{1}{n}$ donne un opérateur compact de norme un.

:::dimostrazione
Pour une suffisance suffisante, environ $D$ par les troncations $D_N$ qui conservent les premières coordonnées $N$ de $Dx$. Chaque $D_N$ est borné et a un rang fini, donc il est compact. Pour chaque $x\in\ell^2$, nous avons
$$
\|(D-D_N)x\|_2^2
=\sum_{n>N}|a_n|^2|x_n|^2
\le\left(\sup_{n>N}|a_n|\right)^2\|x\|_2^2.
$$
Pour $n>N$, nous avons également $\|(D-D_N)e_n\|_2=|a_n|$. Puisque les vecteurs $e_n$ sont de norme un, les deux estimations donnent $\|D-D_N\|=\sup_{n>N}|a_n|$. Si $a_n\to0$, le reste a tendance à zéro dans la norme de l’opérateur. L’image de la boule de l’unité sous $D$ est totalement bornée. Pour un rayon donné, on peut obtenir une couverture finie à partir d’une couverture finie de l’image sous une approximation $D_N$ suffisamment proche. Le ensemble d’arrivée $\ell^2$ est complet, donc la fermeture de l’image est compacte.

Par nécessité, si les coefficients n’ont pas tendance à zéro, il existe $\varepsilon>0$ et des indices distincts $n_k$ tels que $|a_{n_k}|\ge\varepsilon$. Les images de deux des vecteurs de base standard correspondants ont des coordonnées non nulles dans différentes positions, donc
$$
\|De_{n_k}-De_{n_j}\|_2
=\sqrt{|a_{n_k}|^2+|a_{n_j}|^2}
\ge\sqrt2\,\varepsilon\qquad(k\ne j).
$$
Les images n’ont pas de subséquence de cauchy, bien que tous les vecteurs d’entrée aient la norme un. Cela exclut la compacité.
:::
::::

:::esempio{titolo="Approximation d’un opérateur intégral par des opérateurs de rang fini"}
Reconsidérez encore $Tf(x)=\int_0^x f(t)\,dt$ sur $C([0,1])$. Pour un entier $N\ge1$, choisissez les nœuds $t_j=\dfrac{j}{N}$ avec $0\le j\le N$, et définissez $T_N f$ comme la fonction linéaire à la pièce qui correspond à $Tf$ aux nœuds. L’opérateur est linéaire parce que les valeurs nodales dépendent linéairement de $f$. Ses images appartiennent à l’espace fini-dimensionnel des fonctions linéaires à la pièce avec ces nœuds. Sur chaque intervalle entre les nœuds, la valeur interpolée est une combinaison convexe des valeurs de fin de mesure, donc $\|T_N f\|_\infty\le\|Tf\|_\infty$.

Pour $g=Tf$, nous avons $|g(x)-g(y)|\le\|f\|_\infty|x-y|$. Si $x=t_j+\dfrac{\theta}{N}$ avec $0\le\theta\le1$, alors
$$
\begin{aligned}
|Tf(x)-T_N f(x)|
&\le (1-\theta)|g(x)-g(t_j)|+\theta|g(x)-g(t_{j+1})|\\[6pt]
&\le\frac{2\theta(1-\theta)}{N}\|f\|_\infty
\le\frac{\|f\|_\infty}{2N}.
\end{aligned}
$$
L’estimation est uniforme tant au point que dans le choix de l’unité d’entrée. Par conséquent, $T_N$ converge vers $T$ dans la norme de l’opérateur. Chaque $T_N$ est compact car il est limité et a un rang fini. La limite standard est compacte car, pour chaque rayon positif aussi petit soit-il, l’image de la boule unitaire peut être recouverte par de nombreuses billes finies de ce rayon en utilisant une couverture finie pour une approximation suffisamment proche. L’exhaustivité du ensemble d’arrivée donne ensuite une compacité de la fermeture.
:::
