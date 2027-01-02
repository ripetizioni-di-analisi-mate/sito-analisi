---
titolo: "Puissances et fonctions exponentielles"
sommario: "Étudier les exposants et les courbes des fonctions exponentielles. Résoudre des équations et des inéquations pour modéliser des phénomènes de croissance ou de décroissance."
---

## Puissances à base positive

:::teorema{#potenze titolo="Exposants entiers, rationnels et réels"}
Pour une base positive $a$, la puissance $a^n$ pour un entier positif $n$ est le produit de facteurs $n$ égaux à $a$. Nous avons réglé $a^0=1$. Un exposant négatif donne la réciproque de la puissance avec l’exposant opposé, tandis qu’un exposant fractionnaire utilise une racine.
$$
a^{-u}=\frac1{a^u},
\qquad
a^{\frac mn}=\sqrt[n]{a^m}
\quad (m,n\in\mathbb Z,\; n>0).
$$
L’extension des puissances aux véritables exposants préserve les lois des exposants. Pour $u,v\in\mathbb R$,
$$
\begin{aligned}
a^u\cdot a^v&=a^{u+v},\\[4pt]
\frac{a^u}{a^v}&=a^{u-v},\\[4pt]
(a^u)^v&=a^{uv}.
\end{aligned}
$$
Le quotient est toujours défini parce que $a^v>0$. Ces lois aident à réécrire différents puissances en utilisant une base commune.
:::

:::esempio{titolo="Racine, puissance et inverse"}
Pour évaluer $16^{\frac34}$, prenez la quatrième racine de $16$ puis cubez-la. Pour évaluer $16^{-\frac34}$, prenez la réciprocité du résultat.
$$
\begin{aligned}
16^{\frac34}&=\left(\sqrt[4]{16}\right)^3=2^3=8,\\[4pt]
16^{-\frac34}&=\frac1{16^{\frac34}}=\frac18.
\end{aligned}
$$
L’écriture de $16=2^4$ donne le même résultat de $16^{-\frac34}=\left(2^4\right)^{-\frac34}=2^{-3}$. Le choix dépend de quelle base est plus facile à reconnaître.
:::

:::osservazione{titolo="Pourquoi un exposant fractionnaire peut être réduit"}
La définition de $a^{\frac mn}$ doit donner la même valeur si la fraction est écrite sous une forme équivalente. Soit $u=\sqrt[n]{a^m}$, qui est positif puisque $a>0$. Pour chaque entier $k>0$,
$$
u^{kn}=(u^n)^k=(a^m)^k=a^{km}.
$$
Étant donné que l’$u$ est positive, il s’agit de la racine $kn$ème de l’$a^{km}$. Cela justifie l’identité $a^{\frac mn}=a^{\frac{km}{kn}}$. Par exemple, $64^{\frac26}$ peut être lu en tant que $\sqrt[6]{64^2}$ ou $64^{\frac13}=\sqrt[3]{64}=4$.
:::

:::attenzione{titolo="Somme de puissances"}
Les exposants ajoutent quand les puissances avec la même base sont multipliés. En somme, on peut considérer une puissance commun comme un facteur. Par exemple, $2^x+2^{x+1}=2^x(1+2)=3\cdot2^x$. Avec $x=1$, la somme est $6$, alors que $2^{x+x+1}$ donnerait $8$.
:::

::::teorema{titolo="Bases inverses l’une de l’autre et signe de l’exposant"}
Si $a>0$ et $u\in\mathbb R$, alors $\left(\dfrac1a\right)^u=a^{-u}$. Cela permet de réécrire une puissance avec une base fractionnée en utilisant sa base réciproque. Par exemple, si $a=3$, nous pouvons étudier $\left(\dfrac13\right)^{2-x}$ par la fonction croissante $3^v$ une fois que nous avons trouvé le nouvel exposant $x-2$.

:::dimostrazione
Écrire $\dfrac1a=a^{-1}$ et utiliser la loi sur la puissance. Le produit des exposants est $(-1)u=-u$, donc le résultat est $a^{-u}$.
:::
::::

:::esempio{titolo="Exposant variable et argument au carré"}
Dans $y=2^x$, l’entrée est l’exposant. Dans $y=x^2$, l’entrée est la base. Les deux courbes passent par $(2,4)$ et $(4,16)$, mais elles se comportent différemment. À $x=3$, entre ces entrées, $2^3=8<9=3^2$. À $x=5$, $2^5=32>25=5^2$. Les intersections marquées sont des points où les hauteurs sont d’accord. Ils ne rendent pas les deux fonctions identiques.

::grafico{f="2^x;x^2" xmin=-0.15 xmax=5.3 ymin=-1 ymax=35 punti="2,4,pieno,A;4,16,pieno,B" legenda="2^x;x^2" titolo="Comparer la croissance de $2^x$ et $x^2$ aux mêmes entrées"}

:::

## Fonctions exponentielles et courbes représentatives

:::definizione{#funzione titolo="Une base strictement positive et différente de un"}
La **fonction exponentielle** avec la base $a>0$, $a\ne1$, est $f(x)=a^x$. L’exposant $x$ peut être n’importe quel nombre réel, donc le domaine est $\mathbb R$. Les valeurs de la fonction forment l’intervalle $(0,+\infty)$. Le graphique passe par $(0,1)$ parce que $a^0=1$ et par $(1,a)$ parce que $a^1=a$. Le deuxième point détermine la base lorsque le graphique est connu.
:::

::::teorema{#monotonia titolo="Monotonicité d’une fonction exponentielle"}
Si $a>1$, la fonction augmente strictement. Si $0<a<1$, il est décroissante stricte. Dans les deux cas, c’est **Un contre un**, donc chaque valeur qu’il prend correspond à un seul exposant.

:::dimostrazione
Soit $x_2>x_1$. Le rapport des valeurs de la fonction est $a^{x_2-x_1}$. L’exposant de ce rapport est positif, de sorte que le rapport dépasse $1$ lorsque $a>1$ et est inférieur à $1$ lorsque $0<a<1$. Comme $a^{x_1}>0$, cela signifie $a^{x_2}>a^{x_1}$ dans le premier cas et $a^{x_2}<a^{x_1}$ dans le second.
:::
::::

:::esempio{titolo="Courbes de fonctions exponentielles de bases inverses"}
Comme $\left(\dfrac12\right)^x=2^{-x}$, refléter le graphique avec la base $2$ dans l’axe $y$ pour obtenir le graphique avec la base $\dfrac12$. Le point $(2,4)$ de la fonction croissante correspond à $(-2,4)$ de la fonction décroissante. Les deux courbes ont l’axe $x$ comme une **asymptote horizontal**, chacune sur le côté où les valeurs de la fonction deviennent arbitrairement petites. Aucun des deux graphiques ne correspond à l’axe car les deux puissances sont positives pour chaque $x$.

::grafico{f="2^x;0.5^x" xmin=-4 xmax=4 ymin=-0.7 ymax=6.2 punti="-2,4;0,1;2,4" legenda="2^x;\left(\frac12\right)^x" titolo="Remplacer $x$ par $-x$ reflète le graphique à travers l’axe $y$"}

:::

:::osservazione{titolo="Base 1"}
La formule $f(x)=1^x=1$ est définie pour chaque $x$, mais donne une fonction constante. Par exemple, $1^x=1$ est vrai pour chaque $x$, alors que $1^x=2$ n’a pas de solution. Lorsque l’on équivalait à des puissances, la condition $a\ne1$ nous permet de conclure que les exposants sont d’accord.
:::

:::esempio{titolo="Lecture d’un facteur de croissance à partir de deux points"}
Une courbe de la forme $y=C a^x$, avec $C>0$ et $a>0$, passe par $(1,6)$ et $(3,54)$. La division des coordonnées élimine le facteur $C$ et laisse la puissance correspondant à la différence entre les coordonnées horizontales.
$$
\begin{aligned}
\frac{54}{6}&=\frac{Ca^3}{Ca^1}=a^2,\\[4pt]
a&=3,\\[4pt]
6&=C\cdot3,\qquad C=2.
\end{aligned}
$$
Les coordonnées horizontales sont séparées par deux unités. Le rapport $9$ entre les coordonnées est donc le facteur total sur deux étapes. Le facteur pour une étape est la racine carrée positive $3$. La fonction requise est $y=2\cdot3^x$.
:::

::::teorema{titolo="Comparaison de deux bases positives"}
Soit $a>b>0$. Pour $x>0$, nous avons $a^x>b^x$, tandis que pour $x<0$, nous avons $a^x<b^x$. En $x=0$ les deux donnent $a^0=b^0=1$. Cela compare les puissances avec le même exposant et les différentes bases.

:::dimostrazione
Comme $b^x>0$, comparez les puissances en comparant leur rapport avec $1$. Nous avons $\dfrac{a^x}{b^x}=\left(\dfrac ab\right)^x$, et la base du rapport est supérieure à $1$. Le rapport est supérieur à $1$ pour $x>0$, est inférieur à $1$ pour $x<0$, et correspond à $1$ pour $x=0$. Le multipliage par le dénominateur positif donne les comparaisons requises.
:::
::::

:::esempio{titolo="Puissances de deux et de trois"}
A $x=1$, les hauteurs sont $2$ et $3$. À $x=-1$, les réciproques sont $\dfrac12$ et $\dfrac13$, dans l’ordre opposé. Le seul point commun est $(0,1)$, puisque, à la même entrée non nulle, le rapport $\left(\dfrac32\right)^x$ diffère de $1$.

::grafico{f="2^x;3^x" xmin=-2.5 xmax=1.9 ymin=-0.35 ymax=7.8 punti="0,1,pieno,P;1,2;1,3" legenda="2^x;3^x" titolo="Le graphique de $3^x$ est au-dessus de celui de $2^x$ à droite de $P$ et au-dessous de sa gauche"}

:::

## Équations ayant une base commune

:::teorema{#equazioni titolo="Égalité des exposants"}
Soit $a>0$ et $a\ne1$. À chaque valeur de $x$ pour laquelle les deux exposants sont définis,
$$
a^{f(x)}=a^{g(x)} \quad\Longleftrightarrow\quad f(x)=g(x).
$$
L’injectivité justifie le passage de puissances égaux à des exposants égaux. Si les bases diffèrent mais peuvent être écrites en termes de base commune, réécrivez d’abord les puissances en utilisant les lois exposantes.
:::

:::esempio{titolo="Une base écrite comme une puissance de l’autre"}
Pour résoudre $4^{x-1}=8$, écrivez $4=2^2$ et $8=2^3$. La loi sur la puissance d’une puissance multiplie l’exposant $x-1$ par $2$.
$$
\begin{aligned}
\left(2^2\right)^{x-1}&=2^3,\\[4pt]
2^{2(x-1)}&=2^3,\\[4pt]
2x-2&=3,\\[4pt]
x&=\frac52.
\end{aligned}
$$
Cela est en accord avec l’équation originale, puisque $4^{\frac52-1}=4^{\frac32}=8$.
:::

:::esempio{titolo="Facteurs exponentiels"}
Pour résoudre $3^{x+1}-3^x=18$, écrivez $3^{x+1}=3\cdot3^x$. Les deux termes partagent alors un facteur commun.
$$
\begin{aligned}
3\cdot3^x-3^x&=18,\\[4pt]
(3-1)3^x&=18,\\[4pt]
3^x&=9=3^2.
\end{aligned}
$$
La comparaison des exposants donne $x=2$. Dans une équation comme $3^x=5$, où le côté droit n’est pas une puissance évidente, la solution est écrite $x=\log_3 5$.
:::

:::attenzione{titolo="Pour prendre le logarithme du membre de droite, il doit être strictement positif"}
L’équation $2^x=k$ est logique pour chaque nombre réel $k$. Pour le résoudre, vérifiez d’abord que $k$ se trouve dans l’image de l’exponentielle. Si $k>0$, il y a une solution, à savoir $\log_2 k$. Si $k\leq0$, la solution est vide. Par exemple, $2^x+3=1$ donnerait $2^x=-2$, impossible pour le vrai $x$. Aucun bouton logarithme n’est nécessaire pour reconnaître cette affaire.
:::

:::esempio{titolo="Un exposant avec un dénominateur"}
Pour résoudre $2^{\frac1{x-2}}=\dfrac12$, d’abord exclure $x=2$, où l’exposant n’est pas défini. Le seuil est $2^{-1}$. L’injectivité de $2^u$ donne
$$
\frac1{x-2}=-1
\quad\Longleftrightarrow\quad
1=-(x-2)
\quad\Longleftrightarrow\quad
x=1.
$$
L’étape est réversible parce que $x-2\ne0$ sur le domaine. Substituer $x=1$ donne l’exposant $-1$, vérifier la solution. Pour $x>2$, l’exposant est positif, de sorte que la branche se trouve au-dessus de la hauteur $1$ et ne peut pas répondre à la droite à $\dfrac12$. Les positions des deux branches donnent ainsi une vérification graphique.

::grafico{f="2^(1/(x-2));0.5" xmin=-0.5 xmax=4.5 ymin=-0.2 ymax=4.2 asintoti="x=2" punti="1,0.5,pieno,P;3,2" legenda="2^{\frac1{x-2}};\frac12" titolo="L’intersection $P$ se trouve sur la branche à gauche de l’entrée $2$ exclue"}

:::

## Inéquations de base supérieure à un

:::teorema{#crescenti titolo="Conserver le sens de l’inégalité"}
$a>1$ et $x$ dans le domaine commun, $a^{f(x)}>a^{g(x)}$ est équivalent à $f(x)>g(x)$. La même équivalence est valable pour $\geq$, $<$ ou $\leq$. Si un exposant contient un quotient ou une racine, le domaine de cette expression demeure une contrainte sur l’inégalité.
:::

:::esempio{titolo="Une racine dans l’exposant"}
Pour $3^{\sqrt{x-1}}\leq27$ nous avons besoin de $x-1\geq0$. Puisque $27=3^3$ et la base dépassent $1$, la direction est conservée lors de la comparaison des exposants.
$$
\begin{aligned}
3^{\sqrt{x-1}}\leq3^3
 &\quad\Longleftrightarrow\quad \sqrt{x-1}\leq3\\[4pt]
 &\quad\Longleftrightarrow\quad x-1\leq9
 \quad (x\geq1).
\end{aligned}
$$
Le passage au carré préserve la comparaison parce que les deux membres sont non négatifs. L’intersecting $x\leq10$ avec le domaine donne $[1,10]$. À $x=1$, l’exposant est zéro et la puissance est $1$, de sorte que le point final gauche appartient à la solution.
:::

:::esempio{titolo="Inéquation avec deux bases différentes"}
Pour comparer $4^x\leq 2^{3-x}$, réécrire $4^x$ dans la base $2$. Puisque les deux puissances qui en résultent ont une base supérieure à $1$, l’ordre des exposants est d’accord avec l’ordre des puissances.
$$
2^{2x}\leq2^{3-x}
\quad\Longleftrightarrow\quad
2x\leq3-x
\quad\Longleftrightarrow\quad
x\leq1.
$$
En $x=1$, les deux membres sont $4$. À $x=0$, ils sont respectivement $1$ et $8$. Ici, le côté droit $2^{3-x}$ diminue avec $x$ car son exposant diminue. La comparaison directe des exposants explique également cette différence.
:::

## Inéquations de base strictement comprise entre zéro et un

:::teorema{#decrescenti titolo="Inverser le sens de l’inégalité"}
$0<a<1$ et $x$ dans le domaine commun, $a^{f(x)}>a^{g(x)}$ est équivalent à $f(x)<g(x)$. La fonction diminue parce qu’un plus grand exposant donne une valeur plus petite de la puissance. L’égalité reste permise lorsque l’inégalité initiale n’est pas limitée.
:::

:::esempio{titolo="Un seuil de décroissance exponentielle"}
Considérer $\left(\dfrac12\right)^x\geq\dfrac18$. Comme $\dfrac18=\left(\dfrac12\right)^3$, la comparaison peut être faite entre des puissances ayant la même base.
$$
\left(\frac12\right)^x\geq
\left(\frac12\right)^3
\quad\Longleftrightarrow\quad x\leq3.
$$
L’égalité est au $x=3$. À $x=2$, la valeur est $\dfrac14$, qui dépasse le seuil, tandis que $x=4$ donne $\dfrac1{16}$, qui se trouve en dessous du seuil. Le graphique montre de quel côté de l’intersection la courbe se trouve au-dessus de la droite.

::grafico{f="0.5^x;0.125" xmin=-0.4 xmax=5.5 ymin=-0.2 ymax=1.2 punti="3,0.125,pieno,P" segmenti="3,0,3,0.125" legenda="\left(\frac12\right)^x;\frac18" titolo="La courbe se situe au-dessus du niveau $y=\dfrac18$ à gauche de $P$"}

:::

:::esempio{titolo="Une inéquation où le sens de l’inégalité change deux fois"}
Dans $\left(\dfrac12\right)^{4-2x}\geq\dfrac14$, le seuil est $\left(\dfrac12\right)^2$. La base fractionnelle inverse l’inégalité lors de la comparaison des exposants. Lorsque l’isolement $x$, division par son coefficient négatif inverse une seconde fois la direction.
$$
\begin{aligned}
4-2x&\leq 2,\\
-2x&\leq -2,\\
x&\geq 1.
\end{aligned}
$$
Le résultat est d’accord avec le graphique. Avec l’augmentation de $x$, l’exposant $4-2x$ diminue. Une base inférieure à $1$ donne une valeur plus élevée pour un plus petit exposant, donc la composition augmente. À $x=0$, la hauteur est $\dfrac1{16}$ et à $x=2$ elle est $1$. L’intersection est à $x=1$, inclus par l’inégalité.

::grafico{f="0.5^(4-2*x);0.25" xmin=-0.5 xmax=2.7 ymin=-0.1 ymax=1.9 punti="0,0.0625;1,0.25,pieno,P;2,1" legenda="\left(\frac12\right)^{4-2x};\frac14" titolo="La fonction augmente et atteint le seuil $\dfrac14$ à $P$"}

:::

## Changement de variable à l’aide d’une puissance strictement positive

:::teorema{#sostituzione titolo="Équations du second degré en une exponentielle"}
Comme $a^{2x}=(a^x)^2$, avec $a>0$ et $a\ne1$, une équation de la forme $a^{2x}-sa^x+p=0$ devient $u^2-su+p=0$ sous la substitution $u=a^x$. La contrainte $u>0$ vient de l’image de l’exponentielle. Gardez chaque racine positive, qui correspond à un $x$. Pour une inégalité de la même forme, il faut d’abord croiser les intervalles de $u$ avec $(0,+\infty)$ puis revenir à $x$ en utilisant la monotonicité.
:::

:::esempio{titolo="Une racine à écarter"}
Dans $4^x-2^x-2=0$, remplacer $u=2^x$ et facteur le quadratique.
$$
\begin{aligned}
u^2-u-2&=(u-2)(u+1)=0,\\[4pt]
u=2 &\Longrightarrow x=1.
\end{aligned}
$$
L’autre racine est $u=-1$. Jetez-le parce que $2^x$ est positif pour chaque $x$. Pour la même raison, dans une équation comme $4^x-8\cdot2^x=0$, jetez la racine $u=0$. Cela laisse $u=8$, ou $x=3$.
:::

:::esempio{titolo="Retour de la substitution à un intervalle de x"}
Résoudre $9^x-4\cdot3^x+3<0$. Avec $u=3^x>0$, nous obtenons $(u-1)(u-3)<0$. Le produit est négatif pour $1<u<3$ parce que le premier facteur est positif et le second est négatif sur cet intervalle.
$$
1<3^x<3
\quad\Longleftrightarrow\quad
3^0<3^x<3^1
\quad\Longleftrightarrow\quad
0<x<1.
$$
La dernière étape consiste à faire en sorte que l’exponentielle augmente. Les valeurs $1$ et $3$ sont des hauteurs sur $3^x$, donc nous trouvons les coordonnées horizontales qui produisent ces hauteurs. Les deux paramètres sont exclus parce qu’ils font le zéro quadratique.
:::

:::osservazione{titolo="Coefficients et nombre de solutions"}
Pour $4^x-c\cdot2^x+1=0$, compter les racines positives de $u^2-cu+1=0$. Le discriminant est $c^2-4$ et le produit des racines, quand réel, est $1$. Pour $c>2$, ils sont distincts, ont le même signe et la même somme à $c>0$, donc les deux sont positifs. Pour $c=2$, la racine répétée $u=1$ correspond à un seul $x$. Si $|c|<2$, les racines ne sont pas réelles. Si $c\leq-2$, leur somme est négative et leur produit *positif*, les deux sont négatifs, y compris le cas de la racine répétée $u=-1$.
:::

:::esempio{titolo="Retour à x avec une substitution décroissante"}
Considérer $4^{-x}-5\cdot2^{-x}+4\leq0$. Le paramètre $u=2^{-x}=\left(\dfrac12\right)^x$ donne $(u-1)(u-4)\leq0$. Donc $1\leq u\leq4$. Les deux paramètres sont positifs, donc ils appartiennent à l’image de la fonction de substitution.
$$
2^0\leq2^{-x}\leq2^2
\quad\Longleftrightarrow\quad
0\leq-x\leq2
\quad\Longleftrightarrow\quad
-2\leq x\leq0.
$$
La hauteur $1$ correspond à la valeur de l’entrée $0$, tandis que la hauteur $4$ correspond à $-2$. L’ordre des paramètres change parce que la substitution diminue. Par exemple, chez $x=-1$ nous obtenons $u=2$ et le produit $(2-1)(2-4)=-2$. En $x=1$ nous obtenons $u=\dfrac12$ et le produit est positif.

::grafico{f="4^(-x)-5*2^(-x)+4" xmin=-2.4 xmax=1.4 ymin=-3 ymax=8 punti="-2,0,pieno,A;0,0,pieno,B;-1,-2" legenda="4^{-x}-5\cdot2^{-x}+4" titolo="Le côté gauche est non positif entre $A$ et $B$, y compris les paramètres"}

:::

## Translations et changements d’échelle des courbes

:::teorema{#trasformazioni titolo="Effectuer une translation d’une courbe exponentielle"}
Soit $a>0$, $a\ne1$ et $h,k\in\mathbb R$. Le graphique de $f(x)=a^{x-h}+k$ provient du déplacement de $y=a^x$ par des unités $h$ horizontalement et $k$ verticalement. La translation envoie $(0,1)$ à $(h,1+k)$ et l’asymptote $y=0$ à $y=k$. L’image est de $(k,+\infty)$ car $a^{x-h}$ prend chaque valeur positive.
:::

:::esempio{titolo="Asymptote et intersections avec les axes après translation"}
Pour $f(x)=2^{x-1}-3$, le point de référence est $(1,-2)$ et l’asymptote est $y=-3$. Réglez $x=0$ et $y=0$ à leur tour pour trouver les deux interceptes.
$$
\begin{aligned}
f(0)&=2^{-1}-3=-\frac52,\\[4pt]
f(x)=0&\quad\Longleftrightarrow\quad 2^{x-1}=3\\[4pt]
 &\quad\Longleftrightarrow\quad x=1+\log_2 3.
\end{aligned}
$$
L’image est $(-3,+\infty)$, qui contient zéro, donc le graphique traverse l’axe $x$. Comme $2<3<4$, l’abscisse à l’origine a une coordination $x$ entre $2$ et $3$.

::grafico{f="2^(x-1)-3" xmin=-2 xmax=4 ymin=-4 ymax=4 asintoti="y=-3" punti="0,-2.5;1,-2;2.5849625,0" titolo="Le graphique de $f(x)=2^{x-1}-3$ se trouve au-dessus de $y=-3$"}

:::

:::osservazione{titolo="Un facteur négatif devant la puissance"}
Dans $f(x)=C a^{x-h}+k$ avec $C<0$, le terme $C a^{x-h}$ prend chaque valeur négative. L’image devient $(-\infty,k)$ et l’asymptote est toujours $y=k$. Le signe de $C$ inverse également la direction de changement de la courbe d’origine. Par exemple, $3-2^x$ est décroissante, a une image de $(-\infty,3)$ et passe par $(0,2)$.
:::

:::esempio{titolo="Un niveau que la courbe n’atteint jamais"}
Considérer $f(x)=5-3^x$. Pour voir s’il y a un point à la hauteur $L$, définissez $5-3^x=L$, donnant $3^x=5-L$. Une puissance de $3$ est positive pour chaque $x$, de sorte que le graphique atteint la hauteur $L$ exactement quand $L<5$.
$$
\begin{aligned}
L=4 &\quad\Longrightarrow\quad 3^x=1\quad\Longrightarrow\quad x=0,\\[4pt]
L=5 &\quad\Longrightarrow\quad 3^x=0.
\end{aligned}
$$
Le premier cas indique le point $(0,4)$. Dans la seconde, aucune véritable coordonnée horizontale ne satisfait l’équation. L’approche de l’asymptote ne met pas sa hauteur dans l’image.
:::

::::teorema{titolo="Ensemble des valeurs après une symétrie et une translation"}
Soit $a>0$, $a\ne1$, $C\ne0$ et $h,k\in\mathbb R$. L’image de $G(x)=C a^{x-h}+k$ est $(k,+\infty)$ si $C>0$ et $(-\infty,k)$ si $C<0$. La hauteur $k$ est hors de l’image dans les deux cas.

:::dimostrazione
Pour déterminer si la hauteur $y$ est atteinte, résolvez $a^{x-h}=\dfrac{y-k}{C}$. Puisque $a^u$ a une image de $(0,+\infty)$, une entrée existe exactement lorsque le rapport est positif. Avec $C>0$, cela nécessite $y>k$, et avec $C<0$, cela nécessite $y<k$. A $y=k$, le rapport est nul, en dehors de l’image de l’exponentielle.
:::
::::

:::esempio{titolo="Courbes situées de part et d’autre d’une même asymptote"}
Les fonctions $2+2^x$ et $2-2^x$ ont la même asymptote $y=2$. À la même entrée, les deux sont une distance $2^x$ de la droite, une au-dessus et une au-dessous. Le deuxième graphique est donc le reflet du premier à travers $y=2$. À $x=0$, les hauteurs sont $3$ et $1$, tandis qu’à $x=1$, elles sont $4$ et $0$.

::grafico{f="2+2^x;2-2^x" xmin=-3.5 xmax=2 ymin=-2.4 ymax=6.7 asintoti="y=2" punti="0,3;0,1;1,4;1,0" segmenti="1,0,1,4" legenda="2+2^x;2-2^x" titolo="Les deux courbes sont des reflets sur $y=2$"}

:::

## Croissance et décroissance

:::definizione{#modelli titolo="Un facteur de multiplication constant"}
Le modèle $N(t)=N_0q^t$ décrit une quantité avec la valeur initiale $N_0>0$ et le facteur $q>0$ par unité de temps. En effet, $N(0)=N_0$ et $N(t+1)=qN(t)$. Si la quantité augmente de $10\%$ par unité, la nouvelle valeur est la valeur précédente plus $10\%$ de celle-ci, donc $q=1{,}10$. Si elle tombe par $20\%$, $80\%$ reste, donc $q=0{,}80$. Chaque pourcentage est prélevé sur la valeur au début de cette étape.
:::

:::esempio{titolo="Deux réductions successives en pourcentage"}
Une quantité initiale de $200$ tombe de $20\%$ sur deux jours consécutifs. Après le premier jour, c’est $200\cdot0{,}80=160$. Après la seconde, c’est $160\cdot0{,}80=128$. Le rapport final/initiale est
$$
\frac{128}{200}=(0{,}80)^2=0{,}64.
$$
Cela laisse $64\%$ de la quantité initiale, pour une réduction totale de $36\%$. La deuxième diminution est des unités $32$ parce que la nouvelle valeur de référence est $160$.
:::

:::esempio{titolo="Demi-vie et temps de doublement"}
Si une quantité double toutes les unités $T>0$ du temps, alors les périodes $\dfrac tT$ se sont écoulées après les unités $t$, donc $N(t)=N_0\cdot2^{\frac tT}$. Pour une réduction de moitié sur le même intervalle, utilisez $N(t)=N_0\left(\dfrac12\right)^{\frac tT}$. Par exemple, à partir d’unités $80$ avec le doublement toutes les $3$ heures donne $80\cdot 2^{\frac63}=320$ après $6$ heures.
:::

:::esempio{titolo="Comparaison de la croissance linéaire et exponentielle"}
Deux quantités commencent toutes les deux à $100$. La première pousse par $20$ unités par jour. La seconde pousse par $20\%$ chaque jour. Avec $t$ indiquant le nombre de jours, les modèles sont respectivement $A(t)=100+20t$ et $B(t)=100(1{,}20)^t$.

| $t$ | $A(t)$ | $B(t)$ |
|---|---|---|
| $0$ | $100$ | $100$ |
| $1$ | $120$ | $120$ |
| $2$ | $140$ | $144$ |
| $3$ | $160$ | $172{,}8$ |

Le premier jour, les augmentations sont d’accord. Plus tard, le pourcentage s’applique à une quantité supérieure à $100$, de sorte que l’augmentation augmente. Dans le premier modèle, la différence $A(t+1)-A(t)$ reste à $20$. Dans le second, le ratio $B(t+1)$ à $B(t)$ reste à $1{,}20$. Ces propriétés aident à sélectionner un modèle en comparant les mesures à des moments également espacés.
:::

:::osservazione{titolo="Trouver le facteur sur une période plus courte"}
Un modèle avec un facteur mensuel constant va de $100$ à $121$ en deux mois. Pour trouver le facteur pendant un mois, résolvez $q^2=\dfrac{121}{100}$ et prenez la racine positive, $q=\dfrac{11}{10}$. L’augmentation mensuelle est donc de $10\%$. Pour un changement de $100$ à $81$ sur deux mois, la même méthode donne $q=\dfrac9{10}$, donc la quantité tombe de $10\%$ par mois. Dans ce deuxième cas, la perte d’unités $19$ se décompose en unités $10$ au premier mois et $9$ au deuxième.
:::

:::esempio{titolo="Refroidissement vers la température ambiante"}
Un verre commence à $80\,\mathrm{^\circ C}$ dans une chambre à $20\,\mathrm{^\circ C}$. Dans le modèle, la différence entre la température de la boisson et la température ambiante diminue de moitié toutes les $5$ minutes. La différence initiale est de $60\,\mathrm{^\circ C}$, donc après $t$ minutes le modèle donne
$$
T(t)-20=60\left(\frac12\right)^{\frac t5}.
$$
Après $5$ minutes, la différence est $30$ et la température est $50\,\mathrm{^\circ C}$. Après $10$ minutes, la différence est $15$ et la température est $35\,\mathrm{^\circ C}$. Le rapport entre les deux températures complètes n’est pas $\dfrac12$. La réduction de moitié ne s’applique qu’à leurs différences par rapport à la température ambiante. La valeur de $T$ reste au-dessus de $20\,\mathrm{^\circ C}$ et l’approche, donnant l’asymptote du modèle.

::grafico{f="20+60*0.5^(x/5)" xmin=-0.5 xmax=22 ymin=0 ymax=86 asintoti="y=20" nomi="t,T" punti="0,80;5,50,pieno,A;10,35,pieno,B" segmenti="5,20,5,50;10,20,10,35" legenda="20+60\left(\frac12\right)^{\frac{t}{5}}" titolo="Les distances au-dessus de $20$ à $A$ et $B$ sont $30$ et $15$, la moitié de l’autre"}

:::

:::esempio{titolo="Choisir un modèle à partir des ratios"}
Une mesure prend les valeurs $24$, $36$ et $54$ à intervalles de deux heures. Les deux rapports consécutifs sont tous les deux de $\dfrac32$, alors que les différences sont de $12$ et $18$. Un modèle exponentiel avec une période de deux heures qui reproduit les données est
$$
M(t)=24\left(\frac32\right)^{\frac t2}.
$$
L’évaluation de $M(1)$ signifie utiliser une demi-période. Le facteur horaire est $\sqrt{\dfrac32}$ et le modèle prédit $M(1)=24\sqrt{\dfrac32}$. La droite passant par les deux premiers points donnerait $30$ à une heure et se situerait en dessous du troisième point. Les lectures à intervalles égaux révèlent le facteur exponentiel. La valeur entre les lectures est une prédiction du modèle et dépend de l’application de la loi entre les temps d’échantillonnage.

::grafico{f="24*1.5^(x/2);24+6*x" xmin=-0.35 xmax=5.3 ymin=0 ymax=73 nomi="t,M" punti="0,24;2,36;4,54,pieno,P;4,48" legenda="24\left(\frac32\right)^{\frac{t}{2}};24+6t" titolo="À quatre heures, le modèle exponentiel correspond à la valeur mesurée $54$, tandis que la droite donne $48$"}

:::
