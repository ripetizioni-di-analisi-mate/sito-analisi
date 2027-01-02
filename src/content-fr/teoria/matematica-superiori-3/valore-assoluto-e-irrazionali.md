---
titolo: "Valeur absolue et équations avec des radicaux"
sommario: "Interpréter la valeur absolue comme une distance et résoudre des équations et des inéquations comportant des valeurs absolues ou des radicaux réels."
---

## La valeur absolue comme distance<span id="valeur-absolue-en-tant-que-distance"></span>

:::definizione{#assoluto titolo="Valeur absolue"}
La **valeur absolue** d’un nombre réel $u$ est sa distance de zéro. Si $u\geq0$, la distance est $u$. Si $u<0$, la distance est $-u$, ce qui est positif dans ce cas. Ainsi, $|-5|=5$ et $|5|=5$. En général, $|u|$ est non négatif et n’est nul que lorsque $u=0$.

La différence $x-a$ est le déplacement signé de $a$ à $x$. $|x-a|$ est donc la distance entre les deux points. Par exemple, $|1-4|=3$ et $|7-4|=3$, donc $1$ et $7$ sont sur les côtés opposés de $4$ à la même distance.
:::

:::esempio{titolo="Les deux branches du graphique"}
Pour $y=|x-2|$, l’argument $x-2$ est négatif à gauche de $2$ et non négatif à droite. Le graphique est donc le rayon $y=2-x$ pour $x<2$ et le rayon $y=x-2$ pour $x\geq2$. Les deux droites se rencontrent à $(2,0)$. Le déplacement d’une unité de $2$ dans l’une ou l’autre direction augmente la coordination des y par une unité.

::grafico{f="abs(x-2)" xmin=-2 xmax=6 ymin=-1 ymax=5 punti="1,1,pieno;2,0,pieno;3,1,pieno" titolo="Les points avec coordonnées x $1$ et $3$ sont tous les deux $1$ unités de $2$"}

:::

::::teorema{#distanza-proprieta titolo="Symétrie de la distance et des facteurs constants"}
Pour tous les nombres réels $u,v$, nous avons $|-u|=|u|$ et $|uv|=|u||v|$. Il s’ensuit que lorsque $a\neq0$, la valeur absolue de $ax+b$ est $|a|\left|x+\dfrac ba\right|$. Ainsi, la distance est mesurée à partir de $-\dfrac ba$ et multipliée par $|a|$.

:::dimostrazione
Pour chaque nombre réel $u$, le produit $u^2$ est non négatif et sa racine carrée est la distance de $u$ de zéro. Comme $(-u)^2=u^2$, nous avons $|-u|=|u|$. De plus, $|u||v|$ est non négatif et son carré est $u^2v^2=(uv)^2$, donc il est égal à $|uv|$. Dans le cas de l’affine, calculez $a$ pour obtenir $ax+b=a\left(x+\dfrac ba\right)$ et appliquez la règle du produit.
:::
::::

:::esempio{titolo="Lecture du centre et de l’échelle d’une formule"}
Écrire $|6-2x|=2|x-3|$. Le facteur $2$ multiplie la distance de $3$. Par conséquent, la hauteur $4$ correspond à une distance horizontale de $2$ par rapport à ce centre. Les coordonnées x sont $1$ et $5$. Pour vérifier, l’argument est $4$ à $x=1$ et $-4$ à $x=5$. La courbe a des pentes $-2$ et $2$ sur ses deux branches. De $3$ à l’une des deux coordonnées x, nous déplaçons deux unités horizontalement et nous montons quatre unités verticalement.

::grafico{f="abs(6-2*x);4" xmin=-0.3 xmax=6.3 ymin=-1 ymax=7 punti="1,4,pieno;3,0,pieno,V;5,4,pieno" titolo="Le facteur $2$ transforme une distance horizontale de $2$ en une hauteur de $4$"}

:::

## Équations comportant des valeurs absolues

:::teorema{#equazioni titolo="Deux possibilités pour la distance"}
Supposons que $f$ soit défini pour les valeurs de $x$ considérées. Pour $r>0$, l’équation $|f(x)|=r$ est équivalente à $f(x)=r$ ou $f(x)=-r$. Si $r=0$, seule la condition $f(x)=0$ reste. Si $r<0$, il n’y a pas de solutions car la valeur absolue est toujours non négative.

Si le côté droit est une expression $g(x)$, son signe dépend de $x$. Travaillez sur le domaine commun sous la contrainte $g(x)\geq0$, puis résoudre les deux équations $f(x)=g(x)$ et $f(x)=-g(x)$. Ne conservez que les racines du domaine qui satisfont à la contrainte.
:::

:::esempio{titolo="Un membre de droite qui change de signe"}
Dans $|2x-3|=x$, la droite est non négative pour $x\geq0$. Dans le premier cas, $2x-3=x$, donc $x=3$. Dans le deuxième cas, $2x-3=-x$, donc $3x=3$ et $x=1$. Les deux candidats satisfont aux critères $x\geq0$, $|6-3|=3$ et $|2-3|=1$.

::grafico{f="abs(2*x-3);x" xmin=-1 xmax=4.5 ymin=-1 ymax=6 punti="1,1,pieno;3,3,pieno" titolo="Les deux intersections résolvent $|2x-3|=x$"}

:::

:::esempio{titolo="Combien d’intersections le paramètre donne-t-il ?"}
Considérer $|x-1|=k+2$ pour le vrai $k$. Sur le graphique, croiser la courbe $y=|x-1|$ avec la droite horizontale $y=k+2$. La hauteur la plus basse de la courbe est $0$, atteinte à $x=1$. La valeur du paramètre qui place la droite à cette hauteur est $k=-2$.

- Pour $k<-2$, la droite est en dessous du sommet, il n’y a donc pas d’intersections.
- Pour $k=-2$, il ne rencontre que le sommet et la solution est $x=1$.
- Pour $k>-2$, la droite traverse les deux branches. Le fait de résoudre $x-1=k+2$ ou $x-1=-(k+2)$ donne $x=k+3$ et $x=-k-1$.

Par exemple, $k=0$ donne la hauteur $2$ et les solutions $-1$ et $3$. Le graphique montre pourquoi le nombre de solutions dépend de la hauteur et pourquoi les deux coordonnées x coïncident dans le cas de la limite.

::grafico{f="abs(x-1);2;-1" xmin=-3 xmax=5 ymin=-2 ymax=5 punti="-1,2,pieno;1,0,pieno;3,2,pieno" titolo="À la hauteur $2$ il y a deux intersections, à la hauteur $0$ seulement le sommet, et à la hauteur $-1$ aucun"}

:::

:::esempio{titolo="L’égalité des distances permet de trouver le milieu"}
L’équation $|x+2|=|x-6|$ demande des points équidistants de $-2$ et $6$. Leur point médian est $2$. Vérifier que c’est la seule solution, carrément des deux côtés, qui sont non négatifs.

$$
\begin{aligned}
(x+2)^2&=(x-6)^2\\[4pt]
x^2+4x+4&=x^2-12x+36\\[4pt]
16x&=32\\[4pt]
x&=2.
\end{aligned}
$$

Les polynômes ont le même terme $x^2$, qui s’annule. La substitution donne $|2+2|=|2-6|=4$. Les deux graphiques sont symétriques à propos de la droite verticale à travers le point médian. Par exemple, à $x=0$, les distances sont $2$ et $6$, alors qu’à $x=4$, elles sont $6$ et $2$.

::grafico{f="abs(x+2);abs(x-6)" xmin=-4 xmax=8 ymin=-1 ymax=8 punti="-2,0,pieno;6,0,pieno;2,4,pieno,P" titolo="Les distances entre $-2$ et $6$ sont égales à $x=2$"}

:::

## Distances inférieures à un seuil

:::teorema{#interne titolo="Distance inférieure à un rayon"}
Pour $r>0$, la condition $|f(x)|<r$ est équivalente à $-r<f(x)<r$. Le numéro $f(x)$ doit être à droite de $-r$ et à gauche de $r$ en même temps. Pour $|f(x)|\leq r$, les deux inégalités sont non-strictes, de sorte que les paramètres sont autorisés. À $r=0$, la comparaison stricte est impossible alors que la comparaison non-stricte ne permet que les zéros de $f$. Pour $r<0$, les deux comparaisons sont impossibles.
:::

:::esempio{titolo="Signe du coefficient de l’inconnue"}
Dans $|5-2x|<3$, l’inégalité composée est $-3<5-2x<3$. La soustraction $5$ donne $-8<-2x<-2$. La division par $-2$ inverse les inégalités et donne $4>x>1$. La solution est $(1,4)$. En $x=4$, nous obtenons $|5-8|=3$, donc ce point est exclu. La valeur $x=2$ est à l’intérieur de l’intervalle et donne $|5-4|=1<3$.
:::

::::teorema{#modulo-minore-variabile titolo="Une borne qui dépend de l’inconnue"}
Supposons que $f$ et $g$ soient définis au même point. La condition $|f(x)|\leq g(x)$ est équivalente à la fois à $-g(x)\leq f(x)$ et $f(x)\leq g(x)$. Une comparaison stricte exige que les deux inégalités soient strictes. Ces deux limites elles-mêmes impliquent que $g(x)$ est non négatif dans le premier cas et positif dans le second.

:::dimostrazione
Si $|f(x)|\leq g(x)$, les deux $f(x)$ et $-f(x)$ sont au plus $g(x)$ parce que la valeur absolue est la plus grande des deux. Multiplier $-f(x)\leq g(x)$ par $-1$ donne $f(x)\geq-g(x)$. Inversement, les deux inégalités impliquent que les deux $f(x)$ et $-f(x)$ sont au plus $g(x)$, donc leur maximum est aussi. Le même raisonnement s’applique lorsque les deux inégalités sont strictes.
:::
::::

:::esempio{titolo="La comparaison réduit à deux conditions linéaires"}
Pour $|2x-1|\leq x+2$, imposer $-x-2\leq2x-1$ et $2x-1\leq x+2$. La première donne $-1\leq3x$, ou $x\geq-\dfrac13$. La seconde donne $x\leq3$. Le résultat est $\left[-\dfrac13,3\right]$. Tout au long de cet intervalle, le côté droit $x+2$ est positif. À $x=-\dfrac13$ la valeur absolue et la droite ont la hauteur $\dfrac53$. À $x=3$, ils ont la hauteur $5$. Entre les deux coordonnées x, le graphique de valeur absolue est situé à la droite ou en dessous même si la liaison change avec $x$.

::grafico{f="abs(2*x-1);x+2" xmin=-2 xmax=4.5 ymin=-1 ymax=8 punti="-0.3333333333,1.6666666667,pieno;3,5,pieno" titolo="La limite augmente avec $x$ et rencontre les deux branches du graphique de valeur absolue"}

:::

:::esempio{titolo="Deux tolérances sur la même mesure"}
Une partie de la longueur $x$ en millimètres passe la première inspection lorsqu’elle est au plus $2$ unités de $50$. Une deuxième inspection nécessite une distance strictement inférieure à $2$ de $51$. Les conditions sont $|x-50|\leq2$ et $|x-51|<2$. La première donne $[48,52]$. La seconde donne $(49,53)$. Pour passer les deux inspections, prenez l’intersection, donc $x\in(49,52]$.

La valeur $49$ passe la première inspection parce que son écart est $1$. Son écart par rapport au deuxième centre est de $2$, donc $49$ est exclu. À $52$, les écarts par rapport aux centres de premier et deuxième sont $2$ et $1$, tous deux autorisés. Si au moins une inspection était suffisante, la réunion serait plutôt $[48,53)$. Modifier les exigences pour déterminer les paramètres retenus.
:::

## Distances au-dessus d’un seuil

:::teorema{#esterne titolo="Distance supérieure à un rayon"}
Pour $r>0$, la condition $|f(x)|>r$ est équivalente à $f(x)<-r$ ou $f(x)>r$. Il y a deux rayons séparés sur la droite graduée, donc prenez leur union. Pour $|f(x)|\geq r$, ajouter les valeurs où $f(x)=-r$ ou $f(x)=r$. Si $r=0$, la comparaison $|f(x)|>0$ exclut les zéros de $f$, alors que $|f(x)|\geq0$ est maintenu dans tout le domaine. Si $r<0$, les deux comparaisons sont présentes dans tout le domaine.
:::

:::esempio{titolo="Un seuil à deux intervalles"}
L’inégalité $|x+1|\geq2$ demande des points au moins $2$ unités de $-1$. La première branche est $x+1\leq-2$, donc $x\leq-3$. Le second est $x+1\geq2$, donc $x\geq1$. Le graphique de distance et la droite $y=2$ se rencontrent aux points $x=-3$ et $x=1$. La solution est l’union $(-\infty,-3]\cup[1,+\infty)$.

::grafico{f="abs(x+1);2" xmin=-5 xmax=3 ymin=-1 ymax=5 punti="-3,2,pieno;1,2,pieno" titolo="La distance est au moins $2$ à gauche de $-3$ ou à droite de $1$, y compris les deux paramètres"}

:::

:::esempio{titolo="En dehors d’un intervalle, avec un point supplémentaire"}
L’inégalité $|x^2-9|\geq9$ exige que le carré diffère de $9$ d’au moins $9$. Un cas est $x^2-9\leq-9$. L’ajout de $9$ donne $x^2\leq0$, et donc seulement $x=0$. L’autre cas est $x^2-9\geq9$, équivalent à $x^2\geq18$. Comme $\sqrt{18}=3\sqrt2$, cela donne les rayons $x\leq-3\sqrt2$ et $x\geq3\sqrt2$. La solution est l’union de ces rayons et du point $0$. À $x=1$, la valeur absolue est $8$, ce qui montre pourquoi le point médian reste séparé de la branche droite. Par symétrie du carré, la même tenue à gauche.

::grafico{f="abs(x^2-9);9" xmin=-5.2 xmax=5.2 ymin=-1 ymax=18 punti="-4.2426406871,9,pieno;0,9,pieno;4.2426406871,9,pieno" titolo="La hauteur $9$ est également atteinte à $x=0$, qui est une solution isolée"}

:::

## Radicaux et domaine de définition

:::definizione{#radicali titolo="Racine carrée réelle"}
Pour $u\geq0$, $\sqrt u$ est le nombre réel non négatif unique dont le carré est $u$. Le numéro $u$ s’appelle le **radicande**. Par exemple, $\sqrt9=3$ parce que $3\geq0$ et $3^2=9$. Par la même définition, $\sqrt{x^2}=|x|$. En particulier, si $x=-4$ puis $\sqrt{x^2}=4$.

Une racine d’indice pair exige un radicande positif ou nul. Une racine indexée impaire, comme $\sqrt[3]{x}$, est définie même pour $x<0$. S’il y a un dénominateur, il doit aussi être non nul. Dans $\dfrac1{\sqrt{x-2}}$, cela signifie $x-2>0$.
:::

:::esempio{titolo="Deux conditions de définition"}
Dans l’expression $\dfrac{\sqrt{x+2}}{\sqrt{5-x}}$, le numérateur existe lorsque $x+2\geq0$. Le dénominateur doit exister et être positif, donc $5-x>0$. Les deux conditions exigent respectivement $x\geq-2$ et $x<5$. Le domaine est $[-2,5)$. À $-2$, le numérateur est zéro et le quotient est défini. À $5$, le dénominateur est zéro, donc le quotient n’est pas défini.
:::

:::esempio{titolo="Un quotient sous la racine carrée"}
Pour trouver le domaine de $\sqrt{\dfrac{x-1}{x+2}}$, le quotient doit être défini et non négatif. Son dénominateur est zéro à $-2$ et son numérateur est zéro à $1$. Les deux points divisent la droite graduée en trois intervalles. Pour $x<-2$, les deux $x-1$ et $x+2$ sont négatifs, donc le quotient est positif. Pour $-2<x<1$, le numérateur est négatif et le dénominateur positif. Pour $x>1$, les deux sont positifs. À $x=1$, le quotient est nul et est autorisé. Cela donne $(-\infty,-2)\cup[1,+\infty)$.

Si la racine carrée était elle-même dans le dénominateur, le radicande devrait être strictement positif, donc $1$ serait également exclu. Par exemple, à $x=0$, le quotient est $-\dfrac12$ et aucune des fonctions n’est réelle. À $x=1$, cependant, la fonction avec juste la racine carrée est nul alors que celle avec la réciproque est non définie.

::grafico{f="sqrt((x-1)/(x+2))" xmin=-6 xmax=6 ymin=-0.5 ymax=4 asintoti="x=-2" punti="1,0,pieno" titolo="La branche droite commence à $x=1$, où le radicande est nul"}

:::

## Équations avec une racine carrée

::::teorema{#irrazionali titolo="Quartage équivalent"}
Soient $f$ et $g$ soient des expressions à valeur réelle définies sur le domaine commun considéré. L’équation $\sqrt{f(x)}=g(x)$ est équivalente à

$$
\begin{cases}
g(x)\geq0,\\
f(x)=g(x)^2.
\end{cases}
$$

:::dimostrazione
Si l’égalité est maintenue, le côté droit est non négatif parce qu’il est égal à une racine carrée. Le passage au carré donne $f(x)=g(x)^2$. Inversement, si $f(x)=g(x)^2$, alors $f(x)\geq0$ et la racine carrée existent. Comme $g(x)\geq0$, c’est le nombre non négatif dont le carré est égal à $f(x)$. Par conséquent, il est égal à $\sqrt{f(x)}$.
:::
::::

:::esempio{titolo="Une solution parasite après élévation au carré"}
Dans l’équation $\sqrt{x+2}=x$, nous avons besoin de $x\geq0$. Le passage au carré donne $x^2-x-2=(x-2)(x+1)=0$. Les candidats sont $2$ et $-1$. À $-1$, le radican est positif, mais les côtés de l’équation originale sont égaux à $1$ et $-1$. Avec $x=2$, les deux membres sont égaux à $2$, donc la solution est $\{2\}$.

::grafico{f="sqrt(x+2);x" xmin=-3 xmax=4 ymin=-2 ymax=4 punti="2,2,pieno;-1,1,pieno;-1,-1,pieno" segmenti="-1,-1,-1,1" titolo="A $x=-1$ les carrés sont d’accord, tandis que les coordonnées y sont opposées"}

:::

:::esempio{titolo="Deux radicaux et une vérification avant le passage au carré"}
Résoudre $\sqrt{x+4}=2-\sqrt x$. Les deux racines existent pour $x\geq0$. De plus, le côté droit doit être non négatif, donc $\sqrt x\leq2$ et la contrainte devient $0\leq x\leq4$. Sur cet intervalle, les deux côtés peuvent être carrés.

$$
\begin{aligned}
x+4&=(2-\sqrt x)^2\\[4pt]
&=4-4\sqrt x+x,\\[4pt]
4\sqrt x&=0,\\[4pt]
x&=0.
\end{aligned}
$$

À $x=0$, les deux côtés d’origine sont égaux à $2$. Pour chaque $x>0$ dans le domaine, $\sqrt{x+4}>2$ et $2-\sqrt x<2$. Ainsi, les courbes s’éloignent de leur hauteur commune dès que nous nous déplaçons à droite de $0$. Le point $(0,2)$ est leur seule intersection.

::grafico{f="sqrt(x+4)+0*sqrt(x);2-sqrt(x)" legenda="y=\sqrt{x+4};y=2-\sqrt{x}" xmin=-0.8 xmax=6 ymin=-1 ymax=4 punti="0,2,pieno" titolo="Les courbes ne partagent leur coordination en y qu’à la limite $x=0$"}

:::

::::teorema{#uguaglianza-di-radici titolo="Deux racines carrées dans la même équation"}
Soient $f$ et $g$ définis sur un ensemble $D$. L’équation $\sqrt{f(x)}=\sqrt{g(x)}$ est équivalente à $f(x)=g(x)$ précisément aux valeurs pour lesquelles les deux radicandes sont non négatifs. La vérification du domaine est toujours nécessaire lorsque les deux radicandes se révèlent égaux après calcul.

:::dimostrazione
Si les racines sont égales, elles sont définies et chacune est non négative. Les quadrages donnent respectivement $f(x)$ et $g(x)$, de sorte que les radicandes sont égaux. Inversement, si les radicandes sont égaux et non négatifs, par définition ils ont la même racine carrée. Cela prouve les deux directions sur le domaine commun.
:::
::::

:::esempio{titolo="La valeur commune obtenue peut être hors du domaine de définition"}
Considérer $\sqrt{x+1}=\sqrt{2x-1}$. Le domaine commun est $x\geq\dfrac12$. La mise en place des radicandes égaux donne $x+1=2x-1$, donc $x=2$. Le candidat est dans le domaine et donne $\sqrt3$ des deux côtés.

Si nous comparons $\sqrt{x-5}$ et $\sqrt{2x-6}$, le domaine commun est $x\geq5$. L’équation de leurs radicandes donne $x-5=2x-6$, donc $x=1$. A cette x-coordonné les deux radicandes égale $-4$, donc aucune racine n’est réelle. Les deux graphiques existent de $5$ vers l’avant, et le second reste au-dessus du premier parce que $2x-6-(x-5)=x-1>0$ tout au long de cet intervalle.

::grafico{f="sqrt(x-5);sqrt(2*x-6)" xmin=0 xmax=10 ymin=-1 ymax=4 punti="5,0,pieno;3,0,pieno;5,2,pieno" titolo="Partout où les deux racines existent, leurs ordonnées sont différentes"}

:::

:::esempio{titolo="Différence de deux racines et somme conjuguée"}
Dans $\sqrt{x+16}-\sqrt x=2$, les deux racines carrées existent pour $x\geq0$. Soit $u=\sqrt{x+16}$ et $v=\sqrt x$. La prescription $u-v=2$ peut également être utilisée pour récupérer la somme. En effet, la différence des carrés est $16$, indépendamment de la coordination x.

$$
\begin{aligned}
u^2-v^2&=(x+16)-x=16,\\[4pt]
(u-v)(u+v)&=16,\\[4pt]
u+v&=8.
\end{aligned}
$$

La division par $u-v$ est valide car sa valeur à une solution est $2$. La soustraction de $u-v=2$ à partir de $u+v=8$ donne $2v=6$, donc $\sqrt x=3$ et $x=9$. La vérification dans l’équation originale donne $\sqrt{25}-\sqrt9=5-3=2$. Dans ce cas, un système linéaire dans les deux racines carrées est suffisant. Le dernier contrôle confirme que $u=5$ et $v=3$ proviennent tous les deux de la même valeur de $x$.
:::

## Inéquations avec une racine carrée

:::teorema{#confronti titolo="Comparaison des quantités non négatives"}
La fonction de passage au carré augmente strictement sur les nombres non négatifs. En effet, pour $v>u\geq0$, nous avons $v^2-u^2=(v-u)(v+u)>0$. Si les deux côtés d’une inégalité sont non négatifs, le passage au carré préserve la direction de la comparaison.

Soit $c\geq0$. $\sqrt{f(x)}\leq c$ est alors équivalent à $0\leq f(x)\leq c^2$. La première inégalité spécifie le domaine et la seconde impose la comparaison. Si $c$ est remplacé par $g(x)$, la comparaison $\sqrt{f(x)}\leq g(x)$ est impossible lorsque $g(x)$ est négatif, c’est-à-dire lorsque $g(x)<0$. Dans ce même cas, $\sqrt{f(x)}>g(x)$ se tient automatiquement dans le domaine de la racine carrée. Pour $g(x)\geq0$, comparez les carrés tout en conservant l’état du domaine.
:::

:::esempio{titolo="La droite coupe l’axe"}
Pour $\sqrt{x+2}>x$, le domaine est $x\geq-2$. Sur $[-2,0)$, le côté gauche est non négatif et le côté droit est négatif, donc l’inégalité tient. Pour $x\geq0$, le passage au carré donne

$$
\begin{aligned}
x+2>x^2&\iff (x-2)(x+1)<0 \\[4pt]
&\iff -1<x<2.
\end{aligned}
$$

L’intersecting du second cas avec $x\geq0$ donne $[0,2)$. En prenant l’union des deux cas, la solution est $[-2,2)$. Nous incluons $-2$ parce que $0>-2$, et excluons $2$ parce que les coordonnées y sont égales.
:::

:::esempio{titolo="Un seuil entre zéro et un"}
Le domaine de $\sqrt{x}\leq x$ est $[0,+\infty)$. Le côté droit est également non négatif, de sorte que le passage au carré préserve l’inégalité. Nous obtenons $x\leq x^2$, ou $x(x-1)\geq0$. Le produit est positif pour $x<0$ ou $x>1$. Il est nul aux $0$ et $1$. L’intersecting avec le domaine donne $\{0\}\cup[1,+\infty)$. Le point $0$ est isolé dans la solution définie car entre $0$ et $1$ la racine dépasse son radicande. Par exemple, à $x=\dfrac14$ le côté gauche est $\dfrac12$, supérieur à $\dfrac14$. À $x=4$, la racine carrée est $2$ et la comparaison est maintenue.

::grafico{f="sqrt(x);x" xmin=-0.5 xmax=4 ymin=-0.5 ymax=4 punti="0,0,pieno;1,1,pieno;0.25,0.5,pieno" titolo="La racine carrée et la droite se croisent aux $0$ et $1$"}

:::

## Expressions définies par morceaux<span id="expressions-en-morceaux"></span>

:::esempio{#tratti titolo="Une somme de distances"}
Dans $|x-1|+|x-4|$, les distances entre $x$ et $1$ et $4$ sont ajoutées. Sur le segment $1\leq x\leq4$, les deux distances couvrent le segment de $1$ à $4$, de sorte que leur somme est toujours $3$. À gauche de $1$, les deux arguments sont négatifs et la somme est $5-2x$. A droite de $4$, les arguments sont positifs et la somme est $2x-5$.

Pour résoudre $|x-1|+|x-4|=5$, la première pièce donne $5-2x=5$, donc $x=0$. La pièce centrale a une hauteur $3$ et ne contient aucune solution. Le troisième donne $2x-5=5$, donc $x=5$. Les candidats $0$ et $5$ sont dans les pièces sur lesquelles ils ont été trouvés. À un seuil de $3$, cependant, chaque point de $[1,4]$ serait une solution.

::grafico{f="abs(x-1)+abs(x-4);5" xmin=-2 xmax=7 ymin=-1 ymax=9 punti="0,5,pieno;1,3,pieno;4,3,pieno;5,5,pieno" titolo="La somme des distances est constante entre $1$ et $4$"}

:::

:::osservazione
Si deux valeurs absolues changent les formules à différents points, fractionner la droite graduée aux zéros de tous les arguments. Chaque pièce donne une formule valide sur cette pièce. Après avoir résolu l’équation ou l’inégalité pour une pièce, entrecroise sa solution avec cette pièce avant de prendre l’union des résultats. Ce contrôle empêche une formule utilisée en dehors de son propre intervalle de produire des solutions étrangères.
:::

:::esempio{titolo="Deux distances avec des poids différents"}
Considérer $F(x)=|x|+2|x-3|$. La formule change lorsque les arguments sont zéro, à $0$ et $3$. Pour $x<0$, c’est $-x+2(3-x)=6-3x$. Pour $0\leq x\leq3$, c’est $x+2(3-x)=6-x$. Pour $x>3$, il devient $x+2(x-3)=3x-6$. En $x=0$ les deux premières formules donnent $6$, et chez $x=3$ les deux dernières donnent $3$. Sur les deux parties à gauche de $3$, la valeur diminue. Sur la partie droite, elle augmente. Le minimum est donc $F(3)=3$, où la distance avec le double du poids est zéro.

Pour résoudre $F(x)\leq5$, la première branche ne donne aucune valeur, car $6-3x>6$ pour $x<0$. La branche du milieu nécessite $6-x\leq5$, donc $x\geq1$ dans $[0,3]$. Sur la branche droite, $3x-6\leq5$ donne $x\leq\dfrac{11}{3}$ dans $x>3$. Les portions autorisées se combinent pour former $\left[1,\dfrac{11}{3}\right]$. À la borne gauche, on obtient $1+2\cdot2=5$. À la borne droite, la valeur est $3\cdot\dfrac{11}{3}-6=5$. Les deux critères sont inclus.

::grafico{f="abs(x)+2*abs(x-3);5" xmin=-1.5 xmax=5 ymin=-1 ymax=10 punti="0,6,pieno;1,5,pieno;3,3,pieno;3.6666666667,5,pieno" titolo="Les distances pondérées ont un minimum à $x=3$ et restent en dessous du seuil entre les intersections"}

:::
