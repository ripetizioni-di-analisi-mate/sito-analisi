---
titolo: "Logarithmes, équations et inéquations"
sommario: "Partir de la définition du logarithme pour résoudre des équations, des inéquations et des problèmes de seuil."
---

## Définition et valeurs exactes

:::definizione{#definizione titolo="L’exposant que nous recherchons"}
Une puissance donne le nombre obtenu à partir de la base et de l’exposant. Lorsque la base et le résultat sont connus, le **logarithme** donne l’exposant. Soit $a>0$, $a\ne1$ et $b>0$. La notation $\log_a b$ indique le nombre réel unique $x$ tel que
$$
\log_a b=x \quad\Longleftrightarrow\quad a^x=b.
$$
Ici $a$ est la **base** et $b$ est l’**argumentation** du logarithme. La fonction exponentielle avec base $a$ prend chaque valeur strictement positive exactement une fois, de sorte que l’exposant requis existe et est unique. Par exemple, $2^3=8$, donc $\log_2 8=3$.
:::

:::esempio{titolo="Inverses et racines"}
Nous cherchons l’exposant de $3$ qui donne $\dfrac{1}{9}$. Comme $9=3^2$, prendre la réciproque inverse le signe de l’exposant. Une racine donne un exposant fractionnaire.
$$
\begin{aligned}
3^{-2}&=\frac{1}{9} &
&\Longrightarrow \log_3\dfrac{1}{9}=-2,\\[6pt]
16^{\frac34}&=\left(\sqrt[4]{16}\right)^3=8 &
&\Longrightarrow \log_{16}8=\frac34.
\end{aligned}
$$
Avec une base inférieure à $1$, une puissance avec un exposant positif peut donner un argument inférieur à $1$. Par exemple, $\left(\dfrac13\right)^{2}=\dfrac19$, donc $\log_{\frac13}\dfrac19=2$.
:::

:::osservazione{titolo="Valeurs spéciales"}
De $a^0=1$ et $a^1=a$ il s’ensuit que $\log_a1=0$ et $\log_a a=1$. Pour la base $e$, nous écrivons $\ln$, tandis que pour la base 10 nous pouvons écrire $\log_{10}$. Dans la base dix, $0{,}001=10^{-3}$, donc $\log_{10}(0{,}001)=-3$.
:::

:::esempio{titolo="Localiser une valeur entre deux exposants entiers"}
Pour localiser $\log_3 20$, trouvez deux puissances consécutives de $3$ de chaque côté de l’argument. Nous avons $3^2=9$ et $3^3=27$, donc
$$
3^2<20<3^3
\quad\Longleftrightarrow\quad
2<\log_3 20<3.
$$
La direction est conservée parce que la base dépasse $1$. Avec la base $\dfrac13$, le résultat est $-\log_3 20$ et se situe entre $-3$ et $-2$. En effet, $\left(\dfrac13\right)^{-3}=27$ et $\left(\dfrac13\right)^{-2}=9$. Cette comparaison localise le résultat même lorsque ni l’exposant entier ne donne l’argument exactement.

::grafico{f="3^x;20" xmin=0 xmax=3.3 ymin=-1 ymax=33 punti="2,9;2.72683303,20,pieno,P;3,27" segmenti="2,0,2,9;3,0,3,27" legenda="3^x;20" titolo="La coordination horizontale de $P$ se situe entre $2$ et $3$, puisque $20$ se situe entre $9$ et $27$"}

:::

## Lois des logarithmes

::::teorema{#proprieta titolo="Produit, quotient et puissance"}
Soit $a>0$, $a\ne1$, $u>0$, $v>0$ et $r\in\mathbb R$. Alors
$$
\begin{aligned}
\log_a(uv)&=\log_a u+\log_a v,\\[4pt]
\log_a\dfrac uv&=\log_a u-\log_a v,\\[4pt]
\log_a(u^r)&=r\log_a u.
\end{aligned}
$$
Ces lois combinent des sommes et des différences de logarithmes avec la même base en un seul logarithme.

:::dimostrazione
Écrire $u=a^s$ et $v=a^t$, avec $s=\log_a u$ et $t=\log_a v$. Pour trouver chaque logarithme, nous identifions l’exposant de base $a$ dans l’expression correspondante.
$$
uv=a^{s+t},\qquad
\frac{u}{v}=a^{s-t},\qquad
u^r=(a^s)^r=a^{sr}.
$$
La définition donne $s+t$, $s-t$ et $sr$, respectivement.
:::
::::

:::esempio{titolo="Choisir comment regrouper les termes"}
Dans $\log_2 6+\log_2 12-\log_2 9$, tous les arguments sont positifs et la base est la même. Nous pouvons donc combiner les deux premiers termes et ensuite soustraire le troisième.
$$
\begin{aligned}
\log_2 6+\log_2 12-\log_2 9
&=\log_2(6\cdot12)-\log_2 9\\[4pt]
&=\log_2\frac{72}{9}\\[4pt]
&=\log_2(2^3)=3.
\end{aligned}
$$
L’évaluation de chaque logarithme d’abord nécessiterait des approximations, alors que le quotient est reconnaissable comme une puissance exacte.
:::

:::attenzione{titolo="Une somme à l’intérieur d’un logarithme"}
La loi sur les produits exige un produit à l’intérieur du logarithme. Par exemple, $\log_2(2+6)=\log_2 8=3$, alors que $\log_2 2+\log_2 6=\log_2 12$. Les valeurs diffèrent parce que $8$ et $12$ sont distinctes et la fonction est un à un.
:::

:::esempio{titolo="Séparer les facteurs tout en préservant le domaine"}
Considérer $\ln\bigl((x-2)^2\bigr)$ pour $x\ne2$. Le carré est positif même lorsque $x-2<0$. Pour utiliser la loi sur la puissance dans l’ensemble du domaine, écrivez $(x-2)^2=|x-2|^2$.
$$
\ln\bigl((x-2)^2\bigr)=\ln\bigl(|x-2|^2\bigr)=2\ln|x-2|.
$$
La valeur absolue rend la base de la puissance à l’intérieur du logarithme positif. À $x=1$, le résultat est $2\ln1=0$. L’expression $\ln(x-2)$ seule serait indéfinie à ce même moment.
:::

:::esempio{titolo="Un facteur à l’origine d’une translation verticale"}
Pour $x>0$, remplacer l’argument $x$ par $4x$ ajoute la même quantité au logarithme de base-$2$ pour chaque $x$. Ceci est dû au fait que $4$ est une puissance de la base :
$$
\log_2(4x)=\log_2 4+\log_2 x=2+\log_2 x.
$$
Le deuxième graphique passe par $(1,2)$ parce que le graphique original passe par $(1,0)$. A $x=2$, les hauteurs sont $1$ et $3$. La distance verticale est toujours $2$. Avec l’argument $x+4$ à la place, l’augmentation est $\log_2\left(1+\dfrac4x\right)$ et dépend de l’entrée. Un multiplicateur constant est ce qui rend l’augmentation constante.

::grafico{f="log(x)/log(2);log(4*x)/log(2)" xmin=-0.35 xmax=5 ymin=-3.2 ymax=4.5 punti="1,0;1,2;2,1;2,3" segmenti="1,0,1,2;2,1,2,3" legenda="\log_2x;\log_2(4x)" titolo="Les segments aux coordonnées horizontales $1$ et $2$ ont tous deux une hauteur $2$"}

:::

## Changement de base

::::teorema{#base titolo="Rapport des logarithmes avec la même base"}
Soit $a,c>0$, $a\ne1$, $c\ne1$ et $b>0$. La **Formule de changement de base** exprime un logarithme à travers deux logarithmes dans la base $c$.
$$
\log_a b = \frac{\log_c b}{\log_c a}.
$$

:::dimostrazione
Réglez $x=\log_a b$, donc $a^x=b$. Les deux membres sont positifs, donc nous pouvons prendre leurs logarithmes dans la base $c$. La loi sur la puissance donne $x\log_c a=\log_c b$. Comme $a\ne1$, le facteur $\log_c a$ est non nul et nous pouvons le diviser.
:::
::::

:::esempio{titolo="Changement de base sans calculatrice"}
Puisque $4$ et $8$ sont des puissances de $2$, le choix de $c=2$ fait à la fois le numérateur et les entiers de dénominateur.
$$
\log_4 8=\frac{\log_2 8}{\log_2 4}=\frac32.
$$
La définition fournit un contrôle. En effet, $4^{\frac32}=(\sqrt4)^3=8$. Lorsqu’il n’y a pas de base commune évidente, le rapport $\dfrac{\ln b}{\ln a}$ donne une approximation avec une calculatrice.
:::

:::esempio{titolo="Comparaison des différentes bases"}
Pour le même argument, changer la base change le dénominateur de la formule de changement de base. Par exemple, pour comparer $\log_2 7$ et $\log_3 7$, écrivez les deux ratios
$$
\frac{\ln7}{\ln2}
\qquad\text{et}\qquad
\frac{\ln7}{\ln3}.
$$
Puisque $0<\ln2<\ln3$ et le numérateur sont positifs, le premier rapport est plus grand. Garder les mêmes bases et choisir un argument entre $0$ et $1$ rend le numérateur négatif et inverse l’ordre. Ceci explique pourquoi l’ordre des bases ne détermine pas à lui seul l’ordre des logarithmes.
:::

## Ensemble de définition

:::teorema{#dominio titolo="L’argument doit être positif"}
Pour une base fixe $a>0$ avec $a\ne1$, l’expression $\log_a f(x)$ est définie aux points où $f(x)$ existe et $f(x)>0$. Avec plus d’un logarithme, les conditions doivent être maintenues simultanément. Si la base $a(x)$ dépend également de $x$, ajoutez les contraintes $a(x)>0$ et $a(x)\ne1$. La condition de positivité s’applique à l’argument du logarithme, même si cet argument est un quotient ou un produit.
:::

:::esempio{titolo="Domaine avec un quotient comme argument"}
Pour $\ln\dfrac{x-1}{x+2}$, nous étudions le signe du quotient. Le numérateur est zéro à $1$ et le dénominateur à $-2$, de sorte que leurs signes sont constants sur les trois intervalles du tableau.

| Intervalle | $(-\infty,-2)$ | $(-2,1)$ | $(1,+\infty)$ |
|---|---|---|---|
| $x-1$ | $-$ | $-$ | $+$ |
| $x+2$ | $-$ | $+$ | $+$ |
| $\dfrac{x-1}{x+2}$ | $+$ | $-$ | $+$ |

Les deux intervalles avec un signe positif forment le domaine. Nous excluons $-2$ parce que le quotient n’est pas défini là, et $1$ parce que l’argument est zéro là. Le domaine est donc $(-\infty,-2)\cup(1,+\infty)$.
:::

:::attenzione{titolo="Vérification du domaine avant la combinaison des logarithmes"}
Dans $\ln(x-1)+\ln(x+1)$, les deux conditions exigent $x>1$. L’expression $\ln(x^2-1)$ est également définie pour $x<-1$ car deux facteurs négatifs donnent un produit positif. L’identité est la propriété de $x>1$, où chaque logarithme de l’expression originale est défini.
:::

:::esempio{titolo="Un logarithme dans le dénominateur"}
Le domaine de $g(x)=\dfrac1{\log_2(x-3)}$ impose deux conditions. Pour que le logarithme existe, $x-3$ doit être positif. Comme le logarithme est aussi le dénominateur, il doit être non nul.
$$
\begin{cases}
x-3>0,\\
\log_2(x-3)\ne0
\end{cases}
\Longleftrightarrow
\begin{cases}
x>3,\\
x-3\ne1.
\end{cases}
$$
Cela donne $(3,4)\cup(4,+\infty)$. Ces deux points sont exclus pour des raisons différentes. À $x=3$, l’argument est zéro. À $x=4$, le logarithme est défini et égal à zéro, donc le quotient n’est pas défini.
:::

:::esempio{titolo="Composer deux logarithmes"}
Dans $\log_2(\log_3 x)$, l’argument du logarithme externe est la valeur de l’intériorité. Commencez par $x>0$, où $\log_3 x$ existe. Le logarithme externe nécessite également $\log_3 x>0$. Puisque le logarithme interne augmente et est zéro à $1$, le domaine est $(1,+\infty)$. Pour le vérifier, comparez deux valeurs. À $x=\dfrac13$, le logarithme intérieur est $-1$ et le logarithme extérieur n’est pas défini. À $x=9$, le logarithme intérieur est $2$, et la composition est $\log_2 2=1$.
:::

:::esempio{titolo="Une base variable traversant une base"}
Pour $\log_{x-1}(4-x)$, vérifiez séparément que $x-1$ est positif, qu’il diffère de $1$ et que $4-x$ est positif. Le ensemble résultant est $(1,2)\cup(2,4)$. Les limites extérieures proviennent des zéros des deux expressions linéaires. Le point intérieur $2$ est exclu même si les deux sont positifs.
$$
\left.
\begin{aligned}
x-1=1\\
4-x=2
\end{aligned}
\right\}
\quad (x=2).
$$
L’exclusion suit parce que chaque puissance de base $1$ donne $1$, alors que l’argument ici est $2$. À $x=3$ les conditions sont remplies et la valeur est $\log_2 1=0$. L’argument doit être positif, alors que le logarithme lui-même peut être nul.

::grafico{f="x-1;4-x;1" xmin=0 xmax=4.5 ymin=-0.6 ymax=4.2 punti="1,0;2,1,vuoto;4,0" segmenti="2,0,2,1" legenda="x-1;4-x;1" titolo="La base $x-1$ atteint le niveau $1$ exclu à $x=2$"}

:::

## Courbe représentative et fonction réciproque

:::definizione{#funzione titolo="La réciproque d’une fonction exponentielle"}
Pour $a>0$ et $a\ne1$, la fonction $y=\log_a x$ a le domaine $(0,+\infty)$ et l’image $\mathbb R$. Inverser la relation $a^u=v$ donne $\log_a v=u$. Le graphique est donc obtenu en échangeant les coordonnées des points sur $y=a^x$. Ce swap est une réflexion sur la droite $y=x$. Pour la base $2$, le point $(1,2)$ du graphique exponentiel correspond à $(2,1)$ du graphique logarithmique.

::grafico{f="2^x;log(x)/log(2);x" xmin=-2 xmax=4 ymin=-2 ymax=4 uguale=1 punti="1,2,pieno,P;2,1,pieno,Q" legenda="2^x;\log_2 x;x" titolo="Les points $P(1,2)$ et $Q(2,1)$ sont des reflets sur $y=x$"}

:::

:::osservazione{titolo="Monotonicité, signe et asymptote"}
Le logarithme augmente si $a>1$ et diminue si $0<a<1$. Pour déterminer son signe, comparez l’argument avec $1$, puisque $\log_a1=0$. Cela donne les signes dans la table.

| Base | $0<x<1$ | $x=1$ | $x>1$ |
|---|---|---|---|
| $a>1$ | $-$ | $0$ | $+$ |
| $0<a<1$ | $+$ | $0$ | $-$ |

L’axe $y$ est une **asymptote vertical**. Comme $x$ approche de zéro de la droite, $\log_a x$ diminue sans limite pour $a>1$ et augmente sans limite pour $0<a<1$. Pour la base $2$, les arguments $\dfrac12,\dfrac14,\dfrac18,\ldots$ donnent les valeurs $-1,-2,-3,\ldots$.

::grafico{f="log(x)/log(2);log(x)/log(0.5)" xmin=-0.5 xmax=5 ymin=-3.5 ymax=3.5 punti="1,0" legenda="\log_2 x;\log_{\frac12}x" titolo="Les deux graphiques passent par $(1,0)$ et varient dans des directions opposées"}

:::

:::osservazione{titolo="Réflexion sur l’axe horizontal"}
Les bases $a$ et $\dfrac1a$ ont le même domaine. La formule de changement de base montre que leurs valeurs sont opposées, parce que $\ln(\frac1a)=-\ln a$.
$$
\log_{\frac1a}x=\frac{\ln x}{-\ln a}=-\log_a x .
$$
Pour obtenir le graphique avec la base réciproque, inverser les signes des coordonnées verticales. Les graphiques ne partagent que $(1,0)$, où la valeur est égale à son contraire. Pour $x>1$, des deux bases $2$ et $\dfrac12$, le logarithme croissant se situe au-dessus de l’axe horizontal. Pour $0<x<1$, la diminution est la même.
:::

:::esempio{titolo="Translation et intersections avec les axes"}
Dans $y=\log_2(x-2)-1$, l’argument est positif pour $x>2$, donc l’asymptote vertical se déplace de $x=0$ à $x=2$. Le point $(1,0)$ déplace deux unités droit et une unité vers le bas, à $(3,-1)$. Pour trouver l’intersection avec l’axe $x$, définissez $y=0$.
$$
\log_2(x-2)=1 \quad\Longleftrightarrow\quad x-2=2^1 \quad\Longleftrightarrow\quad x=4.
$$

::grafico{f="log(x-2)/log(2)-1" xmin=0 xmax=8 ymin=-4 ymax=2.5 asintoti="x=2" punti="3,-1;4,0" titolo="L’asymptote est $x=2$ et l’interception horizontale est $(4,0)$"}

:::

::::teorema{titolo="Pourquoi le logarithme a la même monotonicité que son exponentielle"}
Soient $0<u<v$ et $a>0$ avec $a\ne1$. Si $a>1$, alors $\log_a u<\log_a v$. Si $0<a<1$, alors $\log_a u>\log_a v$.

:::dimostrazione
Écrire $u=a^p$ et $v=a^q$. Lorsque $a>1$, la condition $p\geq q$ donnerait $a^p\geq a^q$, en contradiction avec $u<v$, donc $p<q$. Lorsque $0<a<1$, la condition $p\leq q$ donnerait $a^p\geq a^q$ parce que l’exponentielle est décroissante. Par conséquent, $p>q$. Les nombres $p$ et $q$ sont exactement $\log_a u$ et $\log_a v$.
:::
::::

:::esempio{titolo="Monotonicité avec un argument décroissant"}
Considérer $g(x)=\log_{\frac12}(4-x)$ pour $x<4$. Prendre $x_1<x_2<4$. La soustraction des entrées de $4$ donne $4-x_1>4-x_2>0$. Le logarithme de base-$\dfrac12$ inverse à nouveau la comparaison, donc
$$
\log_{\frac12}(4-x_1)<\log_{\frac12}(4-x_2).
$$
La composition augmente donc. Son zéro est à $x=3$, puisque $4-3=1$. Lorsque $x$ approche de $4$ à partir de la gauche, l’argument approche de zéro par des valeurs positives et le logarithme augmente sans limite. L’asymptote est donc à droite du domaine, à $x=4$.

::grafico{f="log(4-x)/log(0.5)" xmin=-0.5 xmax=4.8 ymin=-3 ymax=3.8 asintoti="x=4" punti="2,-1;3,0,pieno,P;3.5,1" legenda="\log_{\frac12}(4-x)" titolo="La courbe augmente sur son domaine et s’approche de $x=4$ à partir de la gauche"}

:::

## Équations

:::teorema{#equazioni titolo="Égalité dans le domaine commun"}
Soit $a>0$ avec $a\ne1$. Comme le logarithme est **Un contre un**, à chaque point où $f(x)$ et $g(x)$ sont positifs, $\log_a f(x)=\log_a g(x)$ est équivalent à $f(x)=g(x)$. Lorsque le côté droit est un vrai nombre $k$, nous pouvons l’écrire sous la forme de $k=\log_a(a^k)$ ou appliquer la définition directement. Dans les deux cas, nous obtenons $f(x)=a^k$ et l’argument doit être dans le domaine.
:::

:::esempio{titolo="Deux candidats et une solution"}
Considérer $\ln(x-1)+\ln(x+1)=\ln8$. Les conditions $x-1>0$ et $x+1>0$ donnent $x>1$. Sur cet intervalle, la loi sur les produits s’applique.
$$
\begin{aligned}
\ln\bigl((x-1)(x+1)\bigr)&=\ln8\\[4pt]
(x-1)(x+1)&=8\\[4pt]
x^2&=9.
\end{aligned}
$$
Les racines de la dernière équation sont $-3$ et $3$. La première se trouve en dehors du domaine car elle rend les deux arguments négatifs. En $x=3$, les arguments sont $2$ et $4$, avec le produit $8$, donc la solution est $3$.
:::

:::esempio{titolo="Une équation du second degré dans un logarithme"}
Dans $(\log_2 x)^2-\log_2 x-2=0$, l’inconnu apparaît par la même expression $\log_2 x$. Pour $x>0$, définissez $u=\log_2 x$. Puisque l’image du logarithme est $\mathbb R$, chaque racine réelle trouvée pour $u$ correspond à une valeur admissible de $x$.
$$
\begin{aligned}
u^2-u-2&=(u-2)(u+1)=0,\\[4pt]
u=2 &\Longrightarrow x=2^2=4,\\[4pt]
u=-1 &\Longrightarrow x=2^{-1}=\frac12.
\end{aligned}
$$
Les deux valeurs de $x$ sont positives. Avec base $2$, les racines négatives pour $u$ correspondent aux arguments entre $0$ et $1$.
:::

:::esempio{titolo="Une équation avec différentes bases"}
L’équation $\log_9x+\log_3x=3$ a le domaine $x>0$. Comme $9=3^2$, il est pratique d’exprimer le premier logarithme dans la base du second.
$$
\begin{aligned}
\log_9 x&=\frac{\log_3 x}{\log_3 9}=\frac12\log_3x,\\[4pt]
\frac12\log_3x+\log_3x&=\frac32\log_3x=3,\\[4pt]
\log_3x&=2,\qquad x=9 .
\end{aligned}
$$
Les deux termes originaux sont $\log_9 9=1$ et $\log_3 9=2$, donc leur somme vérifie l’équation. La loi sur les logarithmes ne s’applique qu’après avoir exprimé les termes ayant la même base.
:::

:::esempio{titolo="Un paramètre détermine le nombre de solutions"}
Dans $\ln(x^2+1)=k$ l’argument est positif pour chaque $x$. La droite donne la hauteur de la droite horizontale à comparer avec le graphique. sous forme exponentielle,
$$
x^2+1=e^k
\quad\Longleftrightarrow\quad
x^2=e^k-1 .
$$
- Si $k<0$, le côté droit est négatif. La droite se trouve en dessous du graphique et l’équation n’a pas de solution.
- Si $k=0$, le côté droit est zéro et la seule solution est $x=0$.
- Si $k>0$, les deux solutions sont $-\sqrt{e^k-1}$ et $\sqrt{e^k-1}$.

Par exemple, avec $k=\ln 2$, le côté droit est $1$ et la hauteur requise est atteinte aux $-1$ et $1$. La symétrie découle de $( -x)^2=x^2$.

::grafico{f="log(x^2+1);log(2)" xmin=-3 xmax=3 ymin=-0.45 ymax=2.6 punti="-1,0.69314718;0,0;1,0.69314718" legenda="\ln(x^2+1);\ln 2" titolo="La droite en hauteur $\ln 2$ répond à la courbe aux coordonnées horizontales opposées $-1$ et $1$"}

:::

## Inéquations<span id="inégalités"></span>

:::teorema{#disequazioni titolo="La base détermine la direction"}
Sur le **domaine commun**, comparez les arguments en utilisant la monotonicité du logarithme.

- Si $a>1$, alors $\log_a f(x)<\log_a g(x)$ implique $f(x)<g(x)$ et le converse tient.
- Si $0<a<1$, alors $\log_a f(x)<\log_a g(x)$ implique $f(x)>g(x)$ et le converse tient.

Le même raisonnement s’applique aux $\leq$, $\geq$ et $>$. Avec un côté droit constant $k$, comparez l’argument avec $a^k$.
:::

:::esempio{titolo="Un logarithme croissant et son domaine"}
Dans $\log_2(x-1)\leq3$, écrivez $3=\log_2 8$. Puisque le logarithme de la base $2$ augmente, $x-1$ doit être au plus $8$. Combinez cette condition avec la positivité de l’argument.
$$
\begin{cases}
x-1>0,\\
x-1\leq8
\end{cases}
\Longleftrightarrow
1<x\leq9.
$$
Le critère $9$ est inclus parce que l’égalité est permise. À $x=1$, l’argument est zéro, donc le paramètre gauche est exclu.
:::

:::esempio{titolo="Comparaison de deux arguments avec un logarithme décroissant"}
Considérer $\log_{\frac12}(x+1)<\log_{\frac12}(2x-1)$. Le domaine commun donne $x>\dfrac12$. La base est entre $0$ et $1$, donc la valeur logarithmique plus petite correspond à l’argument plus grand.
$$
\begin{aligned}
x+1 &> 2x-1\\
x &<2.
\end{aligned}
$$
Nous obtenons $\dfrac12<x<2$. Le graphique confirme que la première courbe est inférieure à la seconde jusqu’à leur intersection $(2,\log_{\frac12}3)$.

::grafico{f="log(x+1)/log(0.5);log(2*x-1)/log(0.5)" xmin=0 xmax=4 ymin=-3.5 ymax=3 asintoti="x=0.5" punti="2,-1.5849625,pieno,P" legenda="\log_{\frac12}(x+1);\log_{\frac12}(2x-1)" titolo="A gauche de $P$, le graphique de $\log_{\frac12}(x+1)$ se trouve sous l’autre courbe sur leur domaine commun"}

:::

:::esempio{titolo="Sens de l’inégalité selon que la base est inférieure ou supérieure à un"}
Dans l’inégalité $\log_{x+1}4\geq2$, la base dépend de $x$. Pour être admissible, il doit satisfaire aux exigences $x+1>0$ et $x+1\ne1$, de sorte que $x>-1$ et $x\ne0$. Sur ces intervalles $2=\log_{x+1}\bigl((x+1)^2\bigr)$. La direction de la comparaison entre $4$ et $(x+1)^2$ dépend de la base.

- Pour $x>0$, la base est supérieure à $1$ et la comparaison donne $4\geq(x+1)^2$. Comme $x+1>0$, cela donne $x+1\leq2$, et donc $0<x\leq1$.
- Pour $-1<x<0$, la base est inférieure à $1$ et la comparaison donne $4\leq(x+1)^2$. Tout au long de cet intervalle $(x+1)^2<1$, il n’y a donc pas de solutions.

La solution est $(0,1]$. À $x=1$, la base est $2$ et $\log_2 4=2$, donc le dernier paramètre est inclus.
:::

:::esempio{titolo="Résoudre une inéquation avec deux bornes imposées à la hauteur"}
Pour trouver où $-1\leq\log_2(x+2)<2$, écrivez les deux niveaux comme $\log_2(\frac12)$ et $\log_2 4$. Comme logarithme augmente, les comparaisons entre les arguments conservent la même direction.
$$
\frac12\leq x+2<4
\quad\Longleftrightarrow\quad
-\frac32\leq x<2.
$$
L’argument est positif tout au long de l’intervalle résultant, puisqu’il est au moins $\dfrac12$. Le point final gauche donne l’égalité à la borne inférieure. Le bon point d’arrêt a la hauteur $2$ et reste exclu. Une borne inférieure positive sur l’argument peut donc rendre la condition de domaine automatique.

::grafico{f="log(x+2)/log(2);-1;2" xmin=-2.5 xmax=4 ymin=-3 ymax=3 punti="-1.5,-1,pieno,A;2,2,vuoto,B" segmenti="-1.5,-1,-1.5,0;2,0,2,2" asintoti="x=-2" legenda="\log_2(x+2);-1;2" titolo="La partie de $A$, incluse, à $B$, exclue, se situe entre les niveaux requis"}

:::

## Seuils et échelles logarithmiques

:::esempio{#modelli titolo="Temps écoulé en temps réel et première observation"}
Une population est modélisée par $N(t)=100\cdot2^t$ pour $t\ge0$, où $t$ est le temps en heures. Pour trouver le moment exact où il atteint $500$, diviser par la valeur initiale $100$.
$$
\begin{aligned}
2^t&=5,\\[4pt]
t&=\log_2 5=\frac{\ln 5}{\ln 2}\approx 2{,}322.
\end{aligned}
$$
Si les observations ne se produisent qu’à des heures entières, nous cherchons le plus petit entier satisfaisant $100\cdot2^t\ge500$. Comme $N(2)=400$ et $N(3)=800$, la première observation au-delà du seuil se produit après $3$ heures. La comparaison peut également être faite sans approximation du logarithme, parce que $2^2<5<2^3$.
:::

:::esempio{titolo="Une différence sur une échelle logarithmique"}
Sur une échelle décrite par $L=10\log_{10}\dfrac{I}{I_0}$, la valeur $I>0$ est l’intensité mesurée et $I_0>0$ l’intensité de référence commune pour toutes les mesures. Si les intensités sont $I_1$ et $I_2$, la différence entre les niveaux dépend de leur rapport.
$$
\begin{aligned}
L_2-L_1
 &=10\left(\log_{10}\frac{I_2}{I_0}
           -\log_{10}\frac{I_1}{I_0}\right)\\[6pt]
 &=10\log_{10}\frac{I_2}{I_1}.
\end{aligned}
$$
Lorsque l’intensité est multipliée par $100$, le niveau augmente par $10\log_{10}100=20$. En renversant le raisonnement, une baisse d’unités $10$ dans le niveau correspond à un facteur d’intensité $10^{-1}=\dfrac1{10}$.
:::

:::osservazione{titolo="Un seuil dans un modèle décroissant"}
Pour une quantité qui double chaque heure, le modèle $Q(t)=80\left(\dfrac12\right)^t$ est exactement $10$ à $t=3$. La condition $Q(t)<10$ nécessite plutôt $t>3$. Comme la base est inférieure à $1$, les valeurs inférieures au seuil se produisent à des moments ultérieurs. Si les observations ont lieu à des heures entières, l’heure $3$ donne toujours $10$ et la première observation qualificative est à l’heure 4.
:::

:::esempio{titolo="Temps d’attente avec un niveau de fond"}
Un écran commence à une luminosité d’unités $50$. Le modèle $L(t)=2+48\left(\dfrac12\right)^{\frac t4}$, avec $t$ en heures, décrit une contribution variable qui double toutes les quatre heures et une luminosité de fond de $2$. Nous cherchons le premier instant où la valeur est au maximum $8$. Soustraire le contexte avant de diviser par la contribution variable initiale.
$$
\begin{aligned}
L(t)\leq 8
 &\quad\Longleftrightarrow\quad
 \left(\frac12\right)^{\frac t4}\leq \frac{8-2}{48} \\[4pt]
 &\quad\Longleftrightarrow\quad
 \left(\frac12\right)^{\frac t4}\leq \left(\frac12\right)^3\\[4pt]
 &\quad\Longleftrightarrow\quad t\geq 12.
\end{aligned}
$$
La comparaison finale inverse la direction car la base est inférieure à $1$. À $t=12$ la valeur est $2+48\cdot\dfrac18=8$, donc le premier instant de qualification est la douzième heure. Un seuil égal à l’arrière-plan $2$ exigerait que l’exponentielle soit nulle. Le modèle approche ce niveau et reste au-dessus à chaque moment fini.

::grafico{f="2+48*0.5^(x/4);8" xmin=-0.5 xmax=22 ymin=-1 ymax=53 nomi="t,L" asintoti="y=2" punti="0,50;8,14;12,8,pieno,P;16,5" segmenti="12,0,12,8" legenda="2+48\left(\frac12\right)^{\frac{t}{4}};8" titolo="La valeur atteint le seuil $8$ à $P$ et s’approche du niveau de fond $2$"}

:::

::::teorema{titolo="Première observation à temps plein d’un seuil de hausse"}
Soit $N_0>0$, $a>1$ et $S>N_0$. Dans le modèle $N(t)=N_0a^t$ avec $t\geq0$, le temps exact pour atteindre $S$ est $\tau=\log_a\dfrac{S}{N_0}$. Lorsque les observations ne se produisent qu’à des moments entiers, la première avec $N(t)\geq S$ est $\lceil\tau\rceil$, la plus petite est supérieure ou égale à $\tau$. La première avec $N(t)>S$ est $\lfloor\tau\rfloor+1$, où $\lfloor\tau\rfloor$ est le plus grand entier inférieur ou égal à $\tau$.

:::dimostrazione
Puisque $a$ dépasse $1$, en prenant le logarithme du rapport, $N_0a^t\geq S$ devient $t\geq\tau$. Avec une comparaison stricte, cela devient $t>\tau$. Dans les deux cas, choisissez le premier entier autorisé. Si $\tau$ est un entier, la première inégalité permet $\tau$ lui-même, tandis que la seconde nécessite le prochain entier. Si $\tau$ n’est pas un entier, les deux donnent la même première observation.
:::
::::
