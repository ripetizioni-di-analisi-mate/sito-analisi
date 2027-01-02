---
titolo: "Équations et systèmes non linéaires"
sommario: "Résoudre des équations par factorisation, des équations bicarrées et des équations comportant des racines ou des valeurs absolues. Traiter les systèmes non linéaires et vérifier les solutions."
---

## Résoudre une équation par factorisation

::::teorema{#fattorizzazione titolo="La règle du produit nul"}
Le **Facteurs** d’un produit est les expressions multipliées : dans $x(x-3)(x+3)$, les facteurs sont $x$, $x-3$ et $x+3$. Une **racine**, ou **solution**, d’une équation est une valeur de l’inconnu qui rend l’égalité vraie. L’**ensemble de définition** est l’ensemble de valeurs de l’inconnu pour lequel chaque expression est définie.

Le **Biens à produit nul** indique que, si deux facteurs ou plus sont définis dans le domaine considéré, leur produit est nul exactement lorsqu’au moins un facteur est nul. Le **côté gauche** d’une équation est l’expression à gauche du signe $=$, et le **côté droit** est celui à droite. Par conséquent, une équation dont le côté droit est zéro est résolue en écrivant le côté gauche comme un produit et en fixant un facteur à la fois égal à zéro.
:::dimostrazione
Si un facteur est nul, le produit est nul, car chaque nombre multiplié par zéro donne zéro.

Inversement, que $a$ et $b$ soient deux facteurs avec $ab=0$ et supposez $a\ne0$. Multiplier les deux côtés par la réciproque $\dfrac1a$ donne $\dfrac1a\cdot ab=\dfrac1a\cdot0$, c’est-à-dire $b=0$. Par conséquent, au moins un des deux facteurs est nul. Avec trois facteurs ou plus, le même argument est répété, en traitant le produit des premiers facteurs comme un seul facteur.
:::
::::

:::esempio{titolo="Chaque facteur donne un cas"}
Dans $x^3-9x=0$ nous **facteur d’émission** $x$, c’est-à-dire, nous l’écrivons une fois devant ce qui reste des deux termes. Ensuite, $x^2-9$ est calculé avec la **différence de deux carrés** $a^2-b^2=(a-b)(a+b)$, avec $a=x$ et $b=3$ :

$$
\begin{aligned}
x^3-9x&=x(x^2-9)\\[6pt]
&=x(x-3)(x+3)=0.
\end{aligned}
$$

Chaque facteur donne une racine : $x=0$, puis $x-3=0$, donc $x=3$, et enfin $x+3=0$, donc $x=-3$. L’**ensemble de solution** est donc $\{-3,0,3\}$. Dans le graphique, les trois solutions sont les coordonnées horizontales **coordonnées x** des trois points où la courbe rencontre l’axe $x$.

La division par $x$ au début donnerait $x^2=9$, et la racine zéro serait perdue. La division par $x$ n’a de sens que pour $x\ne0$, donc nous nous séparons après avoir vérifié séparément le cas $x=0$.

::grafico{f="x^3-9*x" xmin=-3.8 xmax=3.8 ymin=-14 ymax=14 punti="-3,0,pieno;0,0,pieno;3,0,pieno" titolo="Les trois facteurs linéaires identifient trois intersections avec l’axe"}
:::

:::osservazione{titolo="Zéros et multiplicité distincts"}
Dans $x^2(x-2)^3=0$, il y a deux racines distinctes, $0$ et $2$. Le facteur $x$ se produit deux fois, car $x^2=x\cdot x$ et le facteur $x-2$ se produit trois fois. Le nombre de fois que le facteur d’une racine se produit est la **multiplicité** de la racine : zéro a une multiplicité $2$ et le nombre $2$ a une multiplicité $3$. La somme des multiples, $2+3=5$, est le **degré** du polynôme, c’est-à-dire son plus haut exposant. Le coefficient du terme le plus élevé est le **coefficient d’attaque** ; lorsqu’il est égal à $1$, le polynôme est **et de la**, comme dans $x(x+1)(x-2)=x^3-x^2-2x$.

Près de zéro, $x^2$ est positif des deux côtés, tandis que $(x-2)^3$ est négatif. Le produit est donc négatif à gauche et à droite de $0$, donc le graphique touche l’axe à $0$ et reste en dessous. Au-delà de $2$, le facteur cube change de signe alors que $x^2$ reste positif, de sorte que le graphique traverse l’axe. En général, en une racine de multiplicité paire, la courbe touche l’axe sans le traverser. Elle le traverse en une racine de multiplicité impaire. Les facteurs de comptage distinguent la multiplicité du nombre de racines.
:::

## Équations bicarrées<span id="équations-biquadratiques"></span>

::::teorema{#biquadratiche titolo="De l’inconnu à son carré et son dos"}
Une équation **biquadratique** a la forme $ax^4+bx^2+c=0$ avec $a\ne0$ : elle ne contient que $x^4$, $x^2$ et un nombre. Comme $x^4=(x^2)^2$, nous introduisons le **auxiliaire inconnu** $t=x^2$, et l’équation devient quadratique dans $t$ :

$$
at^2+bt+c=0.
$$

Nous résolvons l’équation en $t$, ne conservons que les racines de **non négatif**, c’est-à-dire celles avec $t\ge0$, et retournons à $x$ en résolvant $x^2=t$ :

- chaque $t>0$ donne deux valeurs opposées, $x=-\sqrt t$ et $x=\sqrt t$, écrites ensemble comme $x=\pm\sqrt t$ (lire « plus ou moins ») ;
- $t=0$ ne donne que $x=0$ ;
- $t<0$ ne donne pas de réel $x$.
:::dimostrazione
Pour chaque nombre réel $x$ le carré $t=x^2$ est non négatif et $x^4=(x^2)^2=t^2$. Ainsi, chaque solution $x$ donne une solution $t\ge0$ de l’équation en $t$. Inversement, chaque solution $t>0$ donne $x=-\sqrt t$ et $x=\sqrt t$, avec $t$ carré. La valeur $t=0$ ne donne que $x=0$. Non $t<0$ est le carré d’un nombre réel. Ces affaires épuisent la correspondance.
:::
::::

:::esempio{titolo="Quatre racines, ou seulement trois"}
Dans $x^4-5x^2+4=0$, nous définissons $t=x^2$ et obtenons $t^2-5t+4=0$. Les nombres $1$ et $4$ ont la somme $5$ et le produit $4$, donc $t^2-5t+4=(t-1)(t-4)$ et les deux valeurs de $t$ sont $1$ et $4$. Comme ils sont distincts et positifs, $x^2=1$ donne $x=\pm1$ et $x^2=4$ donne $x=\pm2$.

Dans $x^4-4x^2=0$, l’équation de $t$ est $t^2-4t=t(t-4)=0$ et donne $t=0$ et $t=4$. De $t=0$ nous obtenons seulement $0$, et de $t=4$ nous obtenons $-2$ et $2$, donc les solutions sont $-2$, $0$ et $2$. Dans le graphique, la courbe touche l’axe à zéro sans changement de signe, car $x^4-4x^2=x^2(x^2-4)$ et le facteur $x^2$ donnent zéro multiplicité deux.

::grafico{f="x^4-4*x^2" xmin=-2.65 xmax=2.65 ymin=-5 ymax=10 punti="-2,0,pieno;0,0,pieno;2,0,pieno" titolo="t = 0 donne une coordonnée horizontale, tandis que t = 4 donne deux"}
:::

:::esempio{titolo="Une solution auxiliaire qui ne donne aucune valeur de x"}
Pour $x^4+x^2-2=0$, nous définissons $t=x^2$ et obtenons $t^2+t-2=(t+2)(t-1)=0$, avec $t=-2$ et $t=1$. La valeur $-2$ doit être rejetée avant de prendre n’importe quelle racine carrée, car un carré n’est jamais négatif. De $t=1$ nous obtenons $-1$ et $1$.

Si l’équation auxiliaire était $(t-3)^2=0$, la valeur $t=3$ serait un **double racine**, le facteur $t-3$ étant répété deux fois, et il donnerait encore deux nombres réels distincts, $-\sqrt3$ et $\sqrt3$. La distinction entre les valeurs de $t$ et celles de $x$ est donc également importante lorsqu’il y a une double racine.
:::

:::osservazione{titolo="Reconnaître le cas de trois racines à l’avance"}
Un biquadratique a exactement trois racines réelles distinctes lorsque l’équation auxiliaire a zéro et une racine strictement positive, c’est-à-dire une plus grande que zéro.

Zero est une racine de $at^2+bt+c=0$ exactement quand $c=0$, parce que le remplacement de $t=0$ laisse $c=0$. Le nombre $c$ est le **terme constant**, le terme sans l’inconnu. Avec ce terme constant, nous prenons en compte $t$, c’est-à-dire $at^2+bt=t(at+b)$, et l’autre racine est $-\dfrac ba$. Le critère est donc

$$
\begin{cases}
c=0,\\[4pt]
-\frac ba>0.
\end{cases}
$$

Si l’autre racine est négative ou coïncide avec zéro, il ne reste que $x=0$. Une seule valeur positive de $t$ ne donne jamais qu’une seule vraie coordination x.
:::

## Équations avec une racine carrée

::::teorema{#irrazionali titolo="Lorsque le passage au carré est réversible"}
Une équation est **Irrationnel** lorsque l’inconnu apparaît sous un signe racine. Le **radicande** est l’expression sous la racine : dans $\sqrt{x+6}$, le radicande est $x+6$. Le symbole $\sqrt a$ indique la **racine carrée principale** de $a$, c’est-à-dire le nombre non négatif dont le carré est $a$. Par exemple $\sqrt9=3$, même si $(-3)^2=9$ aussi. Les notations $A(x)$ et $B(x)$ indiquent deux expressions contenant $x$.

Lorsque $A(x)$ et $B(x)$ sont définis, l’équation $\sqrt{A(x)}=B(x)$ est équivalente à

$$
\begin{cases}
A(x)\ge0,\\
B(x)\ge0,\\
A(x)=B(x)^2.
\end{cases}
$$

Avec la condition $B(x)\ge0$ l’étape devient **réversible**, c’est-à-dire qu’elle ne change pas la solution définie.

:::dimostrazione
Une racine carrée réelle existe pour un radican non négatif, et sa valeur est non négative. Par conséquent, si $\sqrt{A(x)}=B(x)$, alors $A(x)\ge0$ et $B(x)\ge0$. Les nombres égaux ont des carrés égaux, donc $A(x)=B(x)^2$.

Inversement, si $A(x)=B(x)^2$ et $B(x)\ge0$, alors $B(x)$ est un nombre non négatif avec le carré $A(x)$. $B(x)$ est donc égal à la racine principale $\sqrt{A(x)}$.
:::
::::

:::esempio{titolo="Un candidat a le mauvais signe"}
Dans $\sqrt{x+6}=x$, le radicande nécessite $x+6\ge0$, c’est-à-dire $x\ge-6$, et le côté droit nécessite $x\ge0$. Le passage au carré donne

$$
\begin{aligned}
x+6&=x^2\\[6pt]
x^2-x-6&=0\\[6pt]
(x-3)(x+2)&=0.
\end{aligned}
$$

Les valeurs $3$ et $-2$ sont **candidats**, c’est-à-dire des valeurs à vérifier dans l’équation originale. Le candidat $-2$ ne satisfait que le domaine du radical, mais $\sqrt{-2+6}=\sqrt4=2$, qui diffère de $-2$. Un candidat de ce genre s’appelle un **candidat étranger**. Le candidat $3$ vérifie que $\sqrt9=3$, donc la seule solution est $x=3$. Les deux courbes originales ont une seule intersection, le point $P=(3,3)$.

Une fonction est **croissante** si sa valeur augmente à mesure que $x$ grandit, et **décroissante** si sa valeur tombe. Comme $\sqrt x$ augmente et que $2-x$ diminue, l’équation $\sqrt x=2-x$ a au plus une solution, qui est $x=1$.

::grafico{f="sqrt(x+6);x" legenda="y=\sqrt{x+6};y=x" xmin=-6.7 xmax=5.5 ymin=-3 ymax=5.7 punti="3,3,pieno,P" titolo="Seule la valeur x = 3 donne des membres égaux dans l’équation initiale"}
:::

:::osservazione{titolo="Le même carré avec des signes différents"}
L’équation $\sqrt{x^2}=x$ a le domaine $\mathbb R$, l’ensemble de tous les nombres réels, parce que $x^2\ge0$ pour chaque $x$. L’équation des carrés donnerait $x^2=x^2$, qui est une **identité**, c’est-à-dire une égalité vraie pour chaque valeur de $x$.

L’équation originale nécessite toujours $x\ge0$, car le côté gauche est **valeur absolue** $|x|$. La valeur absolue d’un nombre est le nombre lui-même s’il est non négatif, et son opposé s’il est négatif : $|5|=5$ et $|-3|=3$. Cet exemple montre qu’une équation transformée peut même être une identité alors que l’égalité originale ne tient que d’une partie du domaine.
:::

:::osservazione{titolo="Racines d’indice impair"}
La **racine cube** $\sqrt[3]a$ est le nombre réel dont le cube est $a$ : $\sqrt[3]8=2$ et $\sqrt[3]{-27}=-3$, parce que $(-3)^3=-27$. Sur toute la droite réelle, la fonction racine cubique est la réciproque de la fonction cube. Il peut donc être négatif, et le câlin préserve l’équivalence sans exiger un signe particulier de chaque côté, parce que différents nombres ont des cubes différents.

Par exemple, $\sqrt[3]{x-2}=-3$ est équivalent à $x-2=(-3)^3=-27$, donc $x=-25$. Le même principe s’applique lorsque le côté droit contient l’inconnu. De $\sqrt[3]x=-x$, nous obtenons $x=(-x)^3=-x^3$, c’est-à-dire $x^3+x=x(x^2+1)=0$. Le facteur $x^2+1$ est au moins $1$, donc la seule solution est $0$, qui satisfait également à l’équation originale.
:::

## Équations avec deux radicaux

:::esempio{#due-radicali titolo="Isoler un radical et conserver la condition sur le signe"}
Dans $\sqrt{x+1}+\sqrt x=3$ les deux radicandes doivent être non négatifs, et $x\ge0$ est suffisant, car il implique également $x+1\ge0$. Nous **isolat** le premier radical, c’est-à-dire, nous la laissons tranquille sur le côté gauche : $\sqrt{x+1}=3-\sqrt x$. Le côté droit doit être non négatif, et $3-\sqrt x\ge0$ signifie $\sqrt x\le3$, c’est-à-dire $x\le9$. Sur le domaine $0\le x\le9$ le passage au carré est donc autorisé.

Sur la droite, nous utilisons le **carré d’un binôme** $(a-b)^2=a^2-2ab+b^2$ avec $a=3$ et $b=\sqrt x$. Le terme $-2ab=-6\sqrt x$ est le **à terme**.

$$
\begin{aligned}
x+1&=9-6\sqrt x+x\\[6pt]
\sqrt x&=\frac43\\[6pt]
x&=\frac{16}{9}.
\end{aligned}
$$

Dans la deuxième étape, nous soustrayez $x$ des deux côtés, obtenons $6\sqrt x=8$ et divisez par $6$. La dernière passage au carré est réversible parce que $\dfrac43>0$.

La valeur appartient à l’intervalle autorisé, et les radicaux originaux sont $\sqrt{\dfrac{25}{9}}=\dfrac53$ et $\sqrt{\dfrac{16}{9}}=\dfrac43$, avec la somme $3$. L’élargissement du carré du binôme conserve le terme croisé, qui est exactement où nous récupérons $\sqrt x$. Dans le graphique, le segment vertical à $x=9$ marque le point où $y=3-\sqrt x$ atteint l’axe.

::grafico{f="sqrt(x+1);3-sqrt(x)" legenda="y=\sqrt{x+1};y=3-\sqrt x" xmin=-0.7 xmax=10.6 ymin=-0.6 ymax=4.3 punti="1.777777778,1.666666667,pieno,P;9,0,pieno" segmenti="9,0,9,3.4" titolo="Le côté contenant 3 − √x doit être situé sur l’axe ou au-dessus de celui-ci."}
:::

:::attenzione{titolo="La vérification du signe peut suffire à conclure"}
Dans $\sqrt{x+4}+\sqrt x=1$, le domaine est $x\ge0$. Pour $x\ge0$, le radicande $x+4$ est au moins $4$, donc le premier radical est au moins $2$, tandis que l’autre est non négatif. Par conséquent, leur somme est au moins $2$ et ne peut pas être $1$.

Isoler le premier radical, $\sqrt{x+4}=1-\sqrt x$, et le passage au carré sans vérifier le signe conduit à

$$
\begin{aligned}
x+4&=1-2\sqrt x+x\\[6pt]
2\sqrt x&=-3\\[6pt]
\sqrt x&=-\frac32.
\end{aligned}
$$

Le passage au carré produirait à nouveau le candidat $\dfrac94$, mais la racine principale ne peut être négative. L’arrêt à la première condition impossible évite le candidat étranger.
:::

:::esempio{titolo="Une différence de radicaux et une valeur limite"}
Dans $\sqrt{x+4}-\sqrt x=k$, la lettre $k$ est un **paramètre**, c’est-à-dire un nombre fixe mais non spécifié. Nous recherchons des solutions pour $k>0$, avec le domaine $x\ge0$. Après avoir isolé la première racine, $\sqrt{x+4}=k+\sqrt x$, le côté droit est positif sur le domaine, car $k>0$ et $\sqrt x\ge0$. Le passage au carré donne

$$
\begin{aligned}
x+4&=k^2+2k\sqrt x+x\\[6pt]
4&=k^2+2k\sqrt x\\[6pt]
\sqrt x&=\frac{4-k^2}{2k}.
\end{aligned}
$$

La division par $2k$ est valide parce que $k>0$, et le résultat est égal à $\sqrt x$, donc il doit être non négatif. Puisque le dénominateur $2k$ est positif, nous avons besoin de $4-k^2\ge0$, c’est-à-dire $k^2\le4$. En $k=2$ nous avons $\sqrt x=0$ et la seule solution est $x=0$. En $k=1$ nous avons $\sqrt x=\dfrac32$ et $x=\dfrac94$. Substituer donne $\sqrt{\dfrac{25}{4}}-\sqrt{\dfrac94}=\dfrac52-\dfrac32=1$. Pour $k>2$, la valeur $\dfrac{4-k^2}{2k}$ est négative, donc la condition de signe n’est pas satisfaite et il n’y a pas de solution. C’est pourquoi il n’y a pas de deuxième passage au carré.
:::

## Valeurs absolues et distinction des cas

::::teorema{#assoluto titolo="Le signe détermine quelle branche utiliser"}
L’**argumentation** d’une valeur absolue est l’expression à l’intérieur : dans $|2x-1|$, l’argument est $2x-1$. Pour que $|A(x)|=B(x)$ soit maintenu, nous avons besoin de $B(x)\ge0$, car une valeur absolue n’est jamais négative. Ensuite, le domaine est divisé en deux **branches**, c’est-à-dire deux parties sur lesquelles l’argument a un signe constant :

- où $A(x)\ge0$ nous avons $|A(x)|=A(x)$ et nous résolvons $A(x)=B(x)$ ;
- où $A(x)<0$ nous avons $|A(x)|=-A(x)$ et nous résolvons $-A(x)=B(x)$.

Chaque solution doit appartenir à l’intervalle pour sa branche.
:::dimostrazione
Cela découle de la définition de la valeur absolue, qui renvoie $A(x)$ dans le premier cas et son contraire dans le second. Les deux cas couvrent tous les points du domaine. Si $A(x)=0$, les deux expressions sont égales à zéro, de sorte que ce point ne résout l’équation que lorsque $B(x)=0$ aussi.
:::
::::

:::esempio{titolo="Vérifier quelle branche contient chaque solution"}
L’équation $|2x-1|=x+2$ nécessite $x+2\ge0$, c’est-à-dire $x\ge-2$. L’argument $2x-1$ est zéro à $x=\dfrac12$, qui sépare les deux branches.

- Sur la branche $x\ge\dfrac12$, l’argument est non négatif, et nous résolvons $2x-1=x+2$, ce qui donne $x=3$.
- Sur la branche $-2\le x<\dfrac12$, l’argument est négatif, donc $|2x-1|=1-2x$. Nous résolvons $1-2x=x+2$, c’est-à-dire $-3x=1$, et trouvons $x=-\dfrac13$.

Les deux solutions appartiennent à leurs propres intervalles, car $3\ge\dfrac12$ et $-2\le-\dfrac13<\dfrac12$. Les **Coordonnées y** correspondants (coordonnées verticales), $5$ et $\dfrac53$, sont les valeurs communes des deux côtés aux intersections des graphiques ; les solutions sont les coordonnées x. Le point $\left(\dfrac12,0\right)$ du graphique est où $y=|2x-1|$ change de branche.

::grafico{f="abs(2*x-1);x+2" legenda="y=|2x-1|;y=x+2" xmin=-2.5 xmax=4.15 ymin=-0.7 ymax=7.25 punti="-0.333333333,1.666666667,pieno;3,5,pieno;0.5,0,pieno" titolo="Chaque solution se trouve sur la branche utilisée pour la trouver"}
:::

:::osservazione{titolo="Distance et ensemble de solutions"}
Sur la droite graduée, $|x-2|$ est la distance entre $x$ et $2$. L’équation $|x-2|=3$ demande donc les coordonnées x à la distance $3$ de $2$, à savoir $2-3=-1$ et $2+3=5$. Les deux valeurs sont symétriques à propos de $2$, qui est leur **Moyenne** $\dfrac{-1+5}{2}$. Pour la même raison, puisque $|x+1|=|x-(-1)|$, l’équation $|x-3|=|x+1|$ demande l’équidistant de $3$ et $-1$, c’est-à-dire leur point médian $x=\dfrac{3+(-1)}{2}=1$. Remplacer $3$ par zéro ne laisse que $x=2$, et avec un nombre négatif il n’y a pas de solution.

Avec un côté droit variable, le nombre de solutions peut changer à nouveau. Dans $|x-1|=x-1$, chaque $x\ge1$ satisfait l’égalité, car l’argument est déjà non négatif, tandis que pour $x<1$, le côté droit est négatif. La solution est donc l’intervalle $[1,+\infty)$, composé de tous les nombres supérieurs ou égaux à $1$. Le carré indique que $1$ est inclus.

Si l’inconnu n’apparaît que dans $|x|$, nous définissons $t=|x|$, avec $t\ge0$. Dans $\bigl||x|-2\bigr|=1$, nous obtenons $|t-2|=1$, c’est-à-dire $t=1$ ou $t=3$, et chaque $t>0$ donne deux valeurs opposées, donc $x=\pm1$ et $x=\pm3$.
:::

:::esempio{titolo="Deux valeurs absolues permettent une autre étape"}
Dans $|x-5|=|2x-1|$, les deux membres sont non négatifs. On peut donc égaler leurs carrés sans modifier l’ensemble des solutions, ce qui donne $(x-5)^2=(2x-1)^2$. Nous déplaçons tout sur le côté gauche et nous prenons en compte la différence de carrés avec $a=x-5$ et $b=2x-1$ :

$$
\begin{aligned}
(x-5)^2-(2x-1)^2&=0\\[6pt]
\bigl[(x-5)-(2x-1)\bigr]\bigl[(x-5)+(2x-1)\bigr]&=0\\[6pt]
(-x-4)(3x-6)&=0.
\end{aligned}
$$

Les candidats sont $-4$ et $2$. A la première valeur, les deux arguments sont égaux à $-9$. Au second, ils sont $-3$ et $3$. Deux valeurs absolues sont donc égales lorsque leurs arguments sont en accord ou contraires.
:::

## Systèmes comprenant une équation linéaire et une équation non linéaire

::::teorema{#sistemi titolo="Procéder par substitution et retrouver le couple solution"}
Un **système** est un groupe d’équations qui doit être maintenu en même temps. Une solution est une **paire commandée** $(x,y)$, dans laquelle l’ordre compte : $(1,2)$ et $(2,1)$ sont des paires différentes. Le système est **non linéaire** quand au moins une équation n’est pas de premier degré, comme $y=x^2$. La notation $y=g(x)$ signifie que $y$ est donné par une expression en $x$, comme $y=2x+3$, et $F(x,y)=0$ indique une autre équation en $x$ et $y$.

Dans un système avec $y=g(x)$ et $F(x,y)=0$, nous pouvons résoudre $F(x,g(x))=0$ où les expressions sont définies. C’est la **méthode de substitution** : $g(x)$ qui est écrit à la place de $y$, et seul le $x$ inconnu reste. Chaque valeur autorisée de $x$ donne la paire $(x,g(x))$.
:::dimostrazione
Une paire résolvant le système satisfait la première équation, donc $y=g(x)$, et remplaçant $y$ par $g(x)$ dans la seconde préserve l’égalité. Inversement, si l’équation après substitution est maintenue et que la paire reconstruite est permise, alors cette paire satisfait aux deux équations du système. Chaque paire utilise donc la valeur $y=g(x)$ associée à son $x$.
:::
::::

:::esempio{titolo="La droite coupe la parabole en deux points"}
Le graphique de $y=x^2$ est une **Parabole** et celui de $y=2x+3$ est une droite. Aux intersections, les deux coordonnées y sont égales, donc $x^2=2x+3$, c’est-à-dire $x^2-2x-3=0$. Le facteur d’équivalence donne $(x-3)(x+1)=0$.

Avec $x=-1$ la droite donne $y=2\cdot(-1)+3=1$. Avec $x=3$, il donne $y=2\cdot3+3=9$. Les solutions sont $(-1,1)$ et $(3,9)$. Traverser les deux coordonnées Y donnerait des paires qui échouent le système. Le contrôle calcule la coordination y en utilisant les deux relations.

::grafico{f="x^2;2*x+3" legenda="y=x^2;y=2x+3" xmin=-2 xmax=3.8 ymin=-1.4 ymax=11.8 punti="-1,1,pieno;3,9,pieno" segmenti="-1,0,-1,1;3,0,3,9" titolo="L’ordonnée de chaque point d’intersection vérifie les équations des deux courbes"}
:::

:::esempio{titolo="De l’absence de point commun à la tangence"}
Avec $y=x^2$ et $y=2x+m$, où $m$ est un paramètre, l’équation des coordonnées y donne $x^2-2x=m$. Nous **compléter le carré**, c’est-à-dire que nous ajoutons $1$ des deux côtés, de sorte que le côté gauche devienne $x^2-2x+1=(x-1)^2$ :

$$
(x-1)^2=m+1.
$$

- Si $m<-1$, le côté droit est négatif, il ne peut donc pas égaler un carré réel, et il n’y a pas d’intersections.
- Si $m=-1$, alors $(x-1)^2=0$, donc $x=1$ et la seule paire est $(1,1)$. La droite est **tangente** à la parabole, c’est-à-dire qu’elle la touche en un seul point sans la traverser.
- Si $m>-1$, alors $x-1=\pm\sqrt{m+1}$, et les deux signes donnent deux coordonnées x distinctes et donc deux paires.

Dans le graphique, la droite $y=2x-1$, avec $m=-1$, touche la parabole à $(1,1)$, tandis que $y=2x-2$, avec $m=-2$, reste en dessous. Si la droite était verticale, comme dans $x=2$, nous remplacerions la valeur de $x$ dans la parabole, obtenant $(2,4)$.

::grafico{f="x^2;2*x-1;2*x-2" legenda="y=x^2;y=2x-1;y=2x-2" xmin=-1.25 xmax=3.15 ymin=-2.65 ymax=6.8 punti="1,1,pieno" titolo="Une droite est tangente à la parabole, l’autre reste en dessous"}
:::

## Systèmes symétriques

::::teorema{#somma-prodotto titolo="Retrouver les inconnues à partir de leur somme et de leur produit"}
Un système est **symétrique** lorsque l’échange de $x$ et $y$ laisse les équations inchangées, comme dans le système avec la somme $s$ et le produit $p$ :

$$
\begin{cases}
x+y=s,\\
xy=p.
\end{cases}
$$

Les inconnues sont les racines de l’équation auxiliaire $t^2-st+p=0$. Son **Discriminant** est $\Delta=s^2-4p$ (la lettre grecque « delta »), la quantité sous la racine dans la formule de résolution du second degré.

- Deux racines réelles distinctes $t_1$ et $t_2$ donnent deux paires ordonnées, $(t_1,t_2)$ et $(t_2,t_1)$.
- Une double racine $t_1$ donne une seule paire, $(t_1,t_1)$.
- Quand les racines ne sont pas réelles, c’est-à-dire quand $\Delta<0$, il n’y a pas de vraies paires.
:::dimostrazione
Pour chaque paire satisfaisant le système, l’expansion du produit donne

$$
(t-x)(t-y)=t^2-(x+y)t+xy=t^2-st+p,
$$

$x$ et $y$ sont donc les racines de $t^2-st+p$. Inversement, les deux racines réelles du polynôme ont la somme $s$ et le produit $p$ par **Relations avec les pays tiers**, qui relient la somme et le produit des racines aux coefficients. Les échanger laisse les équations vraies. L’échange ne donne une seconde paire que lorsque les racines sont distinctes.
:::
::::

:::esempio{titolo="Récupération du produit à partir d’une somme de carrés"}
Supposons que $x+y=5$ et $x^2+y^2=13$. Élargir le carré de la somme et substituer les données donne

$$
\begin{aligned}
(x+y)^2&=x^2+y^2+2xy\\[6pt]
25&=13+2xy\\[6pt]
xy&=6.
\end{aligned}
$$

L’équation $t^2-5t+6=(t-2)(t-3)=0$ donne $2$ et $3$. Le système admet $(2,3)$ et $(3,2)$, avec la somme $5$ et la somme des carrés $4+9=13$. Comme $(x+y)^3=x^3+y^3+3xy(x+y)$, nous avons aussi $x^3+y^3=(x+y)^3-3xy(x+y)=125-3\cdot6\cdot5=35$. Dans le graphique, la première condition est la droite $y=5-x$. Le second est le **cercle** avec centre à l’origine et rayon $\sqrt{13}$ (les points à la distance $\sqrt{13}$ de l’origine), et les points $P$ et $Q$ sont les deux solutions. Ajouter $x\le y$ ne laisse que $(2,3)$.

::grafico{f="5-x" curve="sqrt(13)*cos(t),sqrt(13)*sin(t),0,6.283185307" legenda="y=5-x;x^2+y^2=13" xmin=-3.95 xmax=5.2 ymin=-3.95 ymax=5.2 uguale=1 punti="2,3,pieno,P;3,2,pieno,Q" titolo="Les deux relations restent vraies si l’on échange les coordonnées"}
:::

:::osservazione{titolo="Une contrainte que nous pouvons vérifier avant d’utiliser la formule"}
Pour chaque paire de nombres réels

$$
(x+y)^2-4xy=x^2+2xy+y^2-4xy=x^2-2xy+y^2=(x-y)^2.
$$

Comme $(x-y)^2\ge0$, il s’ensuit que $s^2-4p\ge0$, c’est-à-dire $p\le\dfrac{s^2}{4}$. Avec la somme $2$ le plus grand produit est $\dfrac{2^2}{4}=1$, donc exiger la somme $2$ et le produit $3$ viole la condition. Avec la somme $2$ et le produit $1$, nous avons $(x-y)^2=4-4=0$, la différence doit être zéro, et la seule paire est $(1,1)$. Puisque $s^2-4p$ est le discriminant $\Delta$, la condition est la même que $\Delta\ge0$.
:::

:::esempio{titolo="Un cercle avec un rayon trop petit"}
Dans le système $x+y=4$, $x^2+y^2=q$, nous utilisons l’égalité $(x+y)^2+(x-y)^2=2(x^2+y^2)$, obtenue en ajoutant les extensions des carrés. Il s’ensuit que

$$
(x-y)^2=2(x^2+y^2)-(x+y)^2=2q-16.
$$

Ainsi, $2q-16\ge0$, c’est-à-dire $q\ge8$, est nécessaire. A $q=8$ les inconnus sont égaux et la seule paire est $(2,2)$. Pour $q>8$, les différences possibles sont $\sqrt{2q-16}$ et $-\sqrt{2q-16}$, opposées et distinctes. Chacun, avec la somme $4$, détermine une paire. Par exemple, à $q=10$, les différences sont $2$ et $-2$, et avec $x+y=4$, elles donnent $(3,1)$ et $(1,3)$.

Le cercle $x^2+y^2=q$ a un rayon $\sqrt q$. Lorsque $0\le q<8$, le cercle est trop petit pour atteindre la droite. L’augmentation du rayon à la valeur limite $\sqrt8$ donne tangence.
:::

## Domaine de définition et contraintes du problème<span id="domaines-et-contraintes-appliquées"></span>

:::esempio{#dominio titolo="Simplifier par un facteur sans réintroduire sa racine dans le domaine"}
L’**État d’existence** d’une fraction est que le dénominateur est non nul. Dans $\dfrac{x(x-2)(x+2)}{x-2}=0$, le dénominateur nécessite $x\ne2$. Pour $x\ne2$, le facteur $x-2$ est partagé par numérateur et dénominateur et annule, de sorte que sur le domaine l’équation devient $x(x+2)=0$.

Les solutions restantes sont $x=0$ et $x=-2$, ce qui fait le numérateur zéro tout en laissant le dénominateur non nul. L’expression simplifiée serait égale à $2\cdot4=8$ à $x=2$, mais le graphique de la fraction omet ce point, marqué par un cercle ouvert. La condition d’existence doit être maintenue même lorsque l’expression change de forme.

::grafico{f="x*(x+2)" xmin=-3.3 xmax=2.9 ymin=-2 ymax=10 punti="-2,0,pieno;0,0,pieno;2,8,vuoto" titolo="Le graphique a deux zéros autorisés et un point manquant à (2, 8)"}
:::

:::esempio{titolo="L’énoncé peut imposer un ordre"}
Deux côtés adjacents d’un rectangle mesurent $x$ et $y$ centimètres. Les mesures satisfont aux valeurs $x+y=7$ et $xy=12$. Les racines auxiliaires de l’$t^2-7t+12=(t-3)(t-4)$ sont $3$ et $4$, toutes deux positives. Les paires commandées sont $(3,4)$ et $(4,3)$.

Si $x$ désigne spécifiquement le côté plus court, nous avons besoin de $x<y$ et ne conservons que $(3,4)$. Ce choix préserve l’aire $12\,\mathrm{cm}^2$ et le périmètre $14\,\mathrm{cm}$. La contrainte provient de la description des mesures, alors que les deux équations seules sont symétriques.
:::

:::esempio{titolo="Un radical également représenté dans le dénominateur"}
Pour $\sqrt{x-4}=\dfrac1{x-4}$, le radicande nécessite $x\ge4$ et le dénominateur nécessite $x\ne4$. Ensemble, les deux conditions donnent le domaine $x>4$.

Soit $u=\sqrt{x-4}$. Ensuite, $u>0$ et $x-4=u^2$, de sorte que l’équation devient $u=\dfrac1{u^2}$. Multiplier les deux côtés par $u^2$ donne $u^3=1$, et le seul nombre réel avec cube $1$ est $u=1$. De $\sqrt{x-4}=1$, nous obtenons $x-4=1$, c’est-à-dire $x=5$. La condition $u>0$ rend la multiplication par $u^2$ réversible, car $u^2$ n’est pas zéro. En $x=5$ les deux côtés d’origine sont égaux à $1$.
:::
