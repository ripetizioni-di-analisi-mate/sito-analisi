---
titolo: "Variables aléatoires et lois continues"
sommario: "Calculer des probabilités, des quantiles et des moments à partir d’une densité, puis utiliser les principales familles de lois continues."
---

Au chapitre 5, les variables aléatoires prenaient des valeurs isolées, comme le nombre de pièces défectueuses d’un lot, et chaque valeur avait une probabilité. De nombreuses grandeurs, comme la durée d’attente à un guichet ou la masse d’un colis, peuvent prendre toutes les valeurs d’un intervalle. Dans ce cas, chaque valeur exacte a une probabilité nulle et la probabilité d’un intervalle correspond à une aire sous la courbe d’une fonction appelée densité. Par exemple, si la durée de vie d’une ampoule a pour moyenne $4$ heures et suit la loi exponentielle étudiée ici, la probabilité qu’elle dépasse $8$ heures est $e^{-2}\approx0.135$.

À partir de la densité, on obtient la fonction de répartition, les quantiles (par exemple le délai au bout duquel $90\%$ des attentes ont pris fin), l’espérance et la variance. Les intégrales remplacent les sommes du chapitre 5. On étudie ensuite les lois continues utilisées dans la suite du cours, les lois uniforme, exponentielle, normale, gamma, du khi-deux, de Student et de Fisher.

Ce chapitre appartient à la partie consacrée aux probabilités (chapitres 3 à 7), qui permettent de mesurer l’erreur commise lorsqu’on passe d’un échantillon à toute la population. Le chapitre 7 étend la notion de densité à plusieurs variables. Au chapitre 8, la loi normale est la distribution approximative de la moyenne d’un grand échantillon et, aux chapitres 10 et 11, les quantiles de ces distributions donnent les paramètres des intervalles de confiance et les seuils des tests.

## Densités et probabilités d’intervalles

:::definizione{#densita titolo="Densité d’une variable aléatoire"}
Comme dans le chapitre 5, une variable aléatoire $X$ attribue un nombre à chaque résultat d’une expérience ; ici, le nombre est une mesure qui peut tomber à n’importe quel point d’un intervalle, comme la durée d’un test. La **loi de probabilité** de $X$ est la règle qui donne, pour chaque intervalle de nombres, la probabilité que $X$ y tombe.

Un bus passe toutes les $10$ minutes et un étudiant arrive à l’arrêt au hasard. La longueur d’attente $X$, en minutes, se situe entre $0$ et $10$, et les intervalles d’attente de la même longueur ont la même probabilité. Par conséquent, $P(2<X\le5)=\dfrac{3}{10}$, parce que l’intervalle entre $2$ et $5$ couvre $3$ des $10$ minutes. Le même nombre est la surface $3\cdot\dfrac1{10}$ du rectangle avec base de $2$ à $5$ et hauteur $\dfrac1{10}$. Chaque probabilité d’attente est donc une zone sous la fonction égale à $\dfrac1{10}$ entre $0$ et $10$ et zéro ailleurs ; la zone totale est $1$. Lorsque les valeurs sont plus probables, la fonction est plus élevée.

Une **masse volumique** est une fonction intégrable $f_X$ telle que $f_X(x)\ge 0$ pour chaque $x$, $\displaystyle\int_{-\infty}^{+\infty}f_X(x)\,dx=1$ et
$$
P(a<X\le b)=\int_a^b f_X(x)\,dx
\qquad\text{pour tout }a<b.
$$
Si $X$ a une densité, sa distribution s’appelle **absolument continu**. La densité est non négative parce que les probabilités ne sont pas négatives, et sa superficie totale est $1$ parce que c’est la probabilité que $X$ prend une certaine valeur.

L’ensemble de points où la densité est positive est appelé le support de $X$, comme dans le cas discret du chapitre 5; pour le bus, c’est $(0,10)$. Si $X$ est mesuré en secondes, $f_X(x)$ est exprimé en $\mathrm{s}^{-1}$, car la hauteur de base doit donner un nombre pur. Le changement d’une densité à des points finis laisse toutes les zones inchangées, car un point a une largeur zéro ; pour cette raison, la valeur aux paramètres des morceaux, comme aux $x=0$ et $x=10$, est choisie pour faciliter.
:::

:::esempio{titolo="Déterminer la constante de normalisation"}
Soit $f_X(x)=cx$ pour $0<x<2$ et $f_X(x)=0$ ailleurs. La constante $c$ doit être choisie de façon à ce que la surface totale soit $1$ ; c’est pourquoi elle est appelée constante de normalisation. Nous obtenons
$$
1=\int_0^2 cx\,dx
  =\left[\frac{cx^2}{2}\right]_0^2=2c.
$$
Il s’ensuit que $c=\dfrac12$, et avec cette valeur, la fonction est non négative tout au long de la prise en charge. Pour trouver $P(1<X<2)$, intégrer uniquement de $1$ à $2$. La zone de $0$ à $1$ est celle du triangle avec la base $1$ et la hauteur $f_X(1)=\dfrac12$, donc elle est égale à $\dfrac{1\cdot\frac12}{2}=\dfrac14$. Les deux zones s’ajoutent à $1$, donc la zone de $1$ à $2$ est $1-\dfrac14=\dfrac34$.

::grafico{curve="t,t/2,0,2" legenda="f_X(x)=\dfrac{x}{2}" segmenti="2,0,2,1" area="x/2;0;1;2" xmin=-0.4 xmax=2.6 ymin=-0.12 ymax=1.22 nomi="x,y" titolo="La zone ombragée est la probabilité que X se situe entre 1 et 2"}

:::

::::teorema{#probabilita-puntuale titolo="Probabilité d’une valeur isolée"}
Pour le bus, une attente entre $3$ et $3+h$ minutes a probabilité $\dfrac{h}{10}$. Une attente de exactement $3$ minutes a une probabilité au plus de $\dfrac h{10}$ pour chaque $h>0$, donc il est zéro.

Si $X$ a une densité, alors $P(X=x_0)=0$ pour chaque $x_0\in\mathbb R$. Par conséquent, la probabilité d’un intervalle est la même que les paramètres suivants sont inclus :
$$
P(a<X<b)=P(a\le X<b)=P(a<X\le b)=P(a\le X\le b).
$$
Pour les variables discrètes du chapitre 5, par contre, y compris les paramètres change le résultat.
:::dimostrazione
L’événement $\{X=x_0\}$ est contenu dans $\{x_0-h<X\le x_0\}$ pour chaque $h>0$, donc $P(X=x_0)$ ne dépasse pas l’intégrale de $f_X$ sur $(x_0-h,x_0]$. Puisque $f_X$ est intégrable, l’intégrale sur $(x_0-h,x_0]$ tend vers zéro comme $h\to0^+$. La probabilité du point unique se situe entre zéro et une quantité qui tend vers zéro, donc il est zéro.
:::
::::

:::attenzione{titolo="Une densité peut être supérieure à un"}
La valeur $f_X(x)$ est une hauteur, alors que les probabilités sont des zones. La densité constante sur $(0,\dfrac14)$ a une hauteur $4$, car sa surface doit être égale à $4\cdot\dfrac14=1$. Ainsi, la condition de normalisation limite l’intégrale de la densité et laisse sa hauteur libre.

Une probabilité positive à une valeur unique, en revanche, ne peut pas provenir d’une densité, par le théorème sur la probabilité à un seul point. Si un temps d’attente est zéro avec la probabilité $\dfrac14$, parce qu’un client sur quatre trouve le compteur libre, sa distribution n’a pas de densité.
:::

## Fonctions de répartition, quantiles et moments

:::definizione{#ripartizione titolo="Fonction de répartition"}
Comme au chapitre 5, la **fonction de répartition** $F_X$ donne, pour chaque seuil $x$, la probabilité que $X$ ne dépasse pas $x$. Pour l’attente du bus, par exemple, $F_X(4)=P(X\le4)=\dfrac4{10}$, qui est la zone du rectangle entre $0$ et $4$. Pour une variable ayant une densité, la fonction de répartition est la surface accumulée à gauche du seuil :
$$
F_X(x)=P(X\le x)=\int_{-\infty}^x f_X(t)\,dt.
$$
La fonction a trois propriétés.

- $F_X$ ne diminue pas, car $x$ augmente l’intervalle d’intégration et l’intégrande est non négatif.
- $F_X$ est continu, car la zone sur des intervalles dont la longueur approche de zéro tend vers zéro.
- Comme $x\to-\infty$ la fonction tend vers $0$, parce que la surface accumulée à gauche de $x$ se rétrécit à zéro. Comme $x\to+\infty$, il tend vers $1$, car toute la zone de la densité est accumulée.

Une fois $F_X$ connue, la probabilité d’un intervalle est égale à deux de ses valeurs, sans qu’il soit nécessaire de calculer les intégrales :
$$
P(a<X\le b)=F_X(b)-F_X(a),
$$
parce que le second terme supprime la zone accumulée jusqu’à $a$.
:::

:::esempio{titolo="Une fonction de répartition sur trois intervalles"}
Soit $f_X(x)=2x$ pour $0<x<1$ et zéro ailleurs. Si $0<x<1$, la zone accumulée est $\displaystyle\int_0^x 2t\,dt=x^2$. À gauche du support, aucune zone n’a accumulé, tandis qu’à droite tout est fait. La fonction de répartition est donc égale à $0$ pour $x\le 0$, $x^2$ pour $0<x<1$ et $1$ pour $x\ge1$. Le calcul $F_X(1)-F_X(\dfrac12)=1-\dfrac14=\dfrac34$ donne la probabilité que $X$ tombe entre le point médian de l’intervalle et son point final droit.
:::

:::osservazione{titolo="De la fonction de répartition à la densité"}
Les probabilités et les seuils sont lus directement à partir de la fonction de répartition ; l’espérance et la variance de la section suivante nécessitent plutôt la densité, qui est obtenue à partir de la fonction de distribution. Au moment où $f_X$ est continu, le théorème fondamental du calcul donne $F_X'(x)=f_X(x)$. Par exemple, la fonction de distribution $x^2$ sur $(0,1)$ a une dérivée $2x$, qui est la densité à partir de laquelle nous avons commencé. Si la fonction de distribution est continue et différenciable sur un nombre fini de pièces, la densité est obtenue par différenciation de la pièce par pièce. Une partie horizontale de la fonction de distribution, comme $F_X(x)=0$ pour $x\le0$, a une dérivée zéro et correspond à un intervalle de probabilité zéro.

Si la fonction de distribution a un saut à un point $x_0$, la taille du saut est la probabilité du point, comme pour les variables discrètes :
$$
P(X=x_0)=F_X(x_0)-F_X(x_0^-),
$$
où $F_X(x_0^-)$ est la limite à gauche du chapitre 5. Comme avec une densité chaque point a une probabilité zéro, une variable dont la fonction de distribution a un saut n’a pas de densité. Pour l’attente qui est zéro avec la probabilité $\dfrac14$, la fonction de distribution saute de $0$ à $\dfrac14$ à $0$, et la différenciation des pièces sans sauts donne une fonction avec la zone $\dfrac34$.
:::

:::definizione{#quantili-continui titolo="Quantile de la queue gauche"}
Pour trouver dans combien de minutes le bus arrive dans $90\%$ des cas, on cherche le seuil $x$ avec $F_X(x)=\dfrac{x}{10}=0.90$, c’est-à-dire $x=9$ minutes.

La probabilité à gauche d’un seuil, $P(X\le x)=F_X(x)$, est appelée la **queue gauche** ; la probabilité à droite, $P(X>x)=1-F_X(x)$, est appelée la queue supérieure. Soit $p\in(0,1)$. Le **quantile de l’ordre** $p$ est le seuil le plus petit à partir duquel la queue inférieure atteint au moins $p$ :
$$
q_p=\inf\{x\in\mathbb R:F_X(x)\ge p\}.
$$
Le symbole $\inf$ indique la borne inférieure de l’ensemble. Si la fonction de distribution est continue et augmente strictement autour du seuil, le quantile est la solution unique de $F_X(x)=p$, comme pour le bus.

La **médiane** est le quantile $q_{\frac12}$, qui divise la probabilité en deux moitiés ; pour le bus, il est de $5$ minutes. Un seuil avec la probabilité $0.10$ à sa droite a la queue inférieure $1-0.10=0.90$, parce que les deux queues se résument à une, c’est donc le quantile $q_{0.90}$.
:::

:::esempio{titolo="Lecture d’un quantile de la fonction de répartition"}
Pour une fonction de distribution égale à $x^2$ entre $0$ et $1$, le quantile d’ordre $\dfrac14$ satisfait $q_{\frac14}^2=\dfrac14$. La racine $\dfrac12$ appartient à l’intervalle, donc c’est le seuil requis. La racine négative se trouve en dehors de l’intervalle sur lequel la fonction de distribution est égale à $x^2$.

::grafico{curve="t,0,-0.35,0;t,t*t,0,1;t,1,1,1.4" punti="0.5,0.25,pieno" segmenti="0,0.25,0.5,0.25;0.5,0,0.5,0.25" etichette="0.46,-0.10,0.5;-0.25,0.25,0.25" xmin=-0.35 xmax=1.42 ymin=-0.16 ymax=1.18 nomi="x,F_X" legenda=0 titolo="La fonction de répartition atteint $p=\dfrac14$ au seuil $x=\dfrac12$"}

La borne inférieure est nécessaire lorsque la fonction de distribution reste constante au niveau $p$ sur un intervalle entier. Si la densité est égale à $\dfrac12$ sur $(0,1)$ et sur $(3,4)$ et zéro ailleurs, la fonction de distribution est égale à $\dfrac12$ pour chaque $x$ entre $1$ et $3$, donc tous ces seuils résolvent $F_X(x)=\dfrac12$. La définition sélectionne la plus petite, donc $q_{\frac12}=1$.
:::

## Espérance et variance

:::definizione{#momenti-continui titolo="Moments d’une loi à densité"}
Au chapitre 5, l’espérance d’une variable discrète était la somme des valeurs pondérées par leurs probabilités, $E[X]=\sum x\,p_X(x)$. Avec une densité, l’intervalle entre $x$ et $x+dx$ a une probabilité d’environ $f_X(x)\,dx$, donc la somme devient une intégrale. Si $\int_{\mathbb R}|x|f_X(x)\,dx$ est fini, le **espérance mathématique** est
$$
E[X]=\int_{\mathbb R}x f_X(x)\,dx.
$$
Si $\int_{\mathbb R}x^2f_X(x)\,dx$ est aussi fini, nous définissons
$$
\begin{aligned}
E[X^2]&=\int_{\mathbb R}x^2 f_X(x)\,dx,\\[6pt]
\operatorname{Var}(X)&=E[X^2]-E[X]^2.
\end{aligned}
$$
La première formule intègre les valeurs carrées pondérées par la densité. Les intégrales de $x^k f_X(x)$ sont appelées **moments** de la distribution : $E[X]$ est le premier moment et $E[X^2]$ le second moment.

La **variance** est l’espérance de l’écart carré par rapport à la moyenne, $\operatorname{Var}(X)=E[(X-E[X])^2]$. La formule de calcul suit en élargissant le carré et en utilisant la linéarité de l’espérance, $E[aU+bW]=aE[U]+bE[W]$. L’écart type est la racine carrée de la variance. L’espérance donne le centre de la distribution, comme la moyenne d’attente à un compteur, et l’écart type donne la distance typique des valeurs de ce centre. Si $X$ est mesuré en mètres, $E[X]$ et l’écart type ont des unités de $\mathrm m$, alors que la variance a des unités de $\mathrm{m}^2$.
:::

:::esempio{titolo="Moments associés à une densité croissante"}
Pour $f_X(x)=2x$ sur $(0,1)$,
$$
E[X]=\int_0^1 x\cdot2x\,dx=\left[\frac{2x^3}{3}\right]_0^1=\frac23,
\qquad
E[X^2]=\int_0^1 x^2\cdot2x\,dx=\left[\frac{x^4}{2}\right]_0^1=\frac12.
$$
La variance vaut donc $\dfrac12-\dfrac49=\dfrac1{18}$. La moyenne est au-dessus du point médian $\dfrac12$ de l’intervalle, car la densité est plus élevée sur les intervalles à droite que sur leurs homologues à gauche.
:::

:::osservazione{titolo="Effet d’une transformation affine"}
Si $Y=aX+b$ et $E[X^2]$ sont finis, la linéarité de l’espérance donne $E[Y]=aE[X]+b$. En soustrayant les espérances, on obtient $Y-E[Y]=a(X-E[X])$, donc $\operatorname{Var}(Y)=a^2\operatorname{Var}(X)$. Pour l’écart type, le facteur est $|a|$, la racine carrée de $a^2$.

Conversion des secondes en minutes divise les valeurs et l’écart type par $60$ et la variance par $60^2=3600$ ; un écart type de $30\,\mathrm s$ devient $0.5\,\mathrm{min}$, et la variance va de $900\,\mathrm{s}^2$ à $0.25\,\mathrm{min}^2$.
:::

## La loi uniforme

:::definizione{#uniforme titolo="Loi uniforme sur un intervalle"}
L’attente du bus a une densité constante sur $(0,10)$, et une distribution de ce genre est appelée uniforme. Pour $a<b$, la notation $X\sim U(a,b)$, lire « $X$ a une distribution **uniforme** sur $(a,b)$ », signifie que $X$ a une densité constante $\dfrac1{b-a}$ sur $(a,b)$ et une densité nulle ailleurs. La hauteur est la réciproque de la longueur de l’intervalle $b-a$, de sorte que le rectangle de densité a une zone.

Pour trouver une probabilité, prenez la longueur de la partie de l’intervalle demandé qui se trouve à l’intérieur de $(a,b)$ et divisez-la par $b-a$, comme pour le bus, dont l’attente a la distribution $U(0,10)$.
:::

:::esempio{titolo="Un intervalle dépassant les bornes du support"}
Une livraison arrive entre $8$ et $12$ sur une horloge de 24 heures, uniformément sur cet intervalle, c’est-à-dire avec la distribution $U(8,12)$. Une arrivée après $10$ et avant $13$ a la même probabilité qu’une arrivée entre $10$ et $12$, car la densité est nulle après $12$. La partie de l’intervalle dans le support dure deux heures, donc la probabilité est $\dfrac24=\dfrac12$. En effet, la loi uniforme donne des probabilités égales à des intervalles de longueur égale dans le support.

::grafico{linee="0,0 8,0;8,0.25 12,0.25;12,0 14.4,0" area="0.25;0;10;12" segmenti="8,0,8,0.25;12,0,12,0.25;13,0,13,0.12;0,0.25,8,0.25" etichette="13,0.15,13;0.9,0.27,0.25" xmin=-0.6 xmax=14.6 ymin=-0.04 ymax=0.34 nomi="x,f_X" legenda=0 titolo="La densité de $U(8,12)$ a une hauteur $\dfrac14$. De l’intervalle de $10$ à $13$, seule la portion allant jusqu’à $12$ contribue, donnant la zone $2\cdot\dfrac14=\dfrac12$"}

:::

::::teorema{#parametri-uniforme titolo="Quantiles et moments de la loi uniforme"}
Si $X\sim U(a,b)$ avec $a<b$, alors
$$
q_p=a+p(b-a),\qquad E[X]=\frac{a+b}{2},
\qquad \operatorname{Var}(X)=\frac{(b-a)^2}{12}.
$$
Le quantile est trouvé en déplaçant une fraction $p$ de la longueur de l’intervalle de $a$. La variance dépend uniquement de la longueur $b-a$ de l’intervalle. Pour la livraison avec la distribution $U(8,12)$ nous obtenons $q_{0.25}=8+0.25\cdot4=9$, $E[X]=10$ et $\operatorname{Var}(X)=\dfrac{16}{12}=\dfrac43$.
:::dimostrazione
Pour $a<x<b$, la fonction de répartition est la zone du rectangle entre $a$ et $x$, c’est-à-dire $\dfrac{x-a}{b-a}$. Le calcul de $\dfrac{q_p-a}{b-a}=p$ donne la formule quantile. Pour la moyenne, intégrer $x$ sur $(a,b)$ et diviser par $b-a$. Cela donne $\dfrac{b^2-a^2}{2(b-a)}=\dfrac{a+b}{2}$. Pour la variance, définissez $V=\dfrac{X-a}{b-a}$, qui a la distribution $U(0,1)$. Comme $E[V]=\dfrac12$ et $E[V^2]=\displaystyle\int_0^1 v^2\,dv=\dfrac13$, nous avons $\operatorname{Var}(V)=\dfrac13-\dfrac14=\dfrac1{12}$. Comme $X=a+(b-a)V$, l’effet d’une transformation d’affine donne la variance $(b-a)^2\operatorname{Var}(V)=\dfrac{(b-a)^2}{12}$ pour $X$.
:::
::::

## La loi exponentielle

:::definizione{#esponenziale titolo="Temps d’attente de loi exponentielle"}
Les clients arrivent à un comptoir selon un procédé de Poisson homogène avec une intensité d’arrivées $2$ par minute (chapitre 5), de sorte que le nombre d’arrivées en $t$ minutes a une loi de Poisson avec le paramètre $2t$. Le temps $X$ jusqu’à la première arrivée dépasse $t$ minutes exactement quand personne n’arrive dans les premières $t$ minutes. La loi de Poisson attribue à zéro la probabilité $e^{-2t}\dfrac{(2t)^0}{0!}=e^{-2t}$, d’où
$$
P(X>t)=P(\text{pas d’arrivées }t\text{ minutes})=e^{-2t},\qquad t\ge0.
$$
La fonction de répartition est donc $F_X(t)=1-e^{-2t}$ pour $t\ge0$ et, en distinguant, la densité de $X$ est $2e^{-2t}$ pour $t>0$.

Une variable $X$ a une **loi exponentielle** avec un taux $\lambda>0$ si sa densité est $\lambda e^{-\lambda x}$ pour $x>0$ et zéro ailleurs. Le taux $\lambda$ (lisez lambda) est le nombre moyen d’événements par unité de temps, comme l’intensité du procédé Poisson, et ses unités sont la réciproque des unités de temps ; au compteur $\lambda=2\,\mathrm{min}^{-1}$. Pour $t\ge0$, l’intégration de la densité de $t$ à l’infini donne
$$
P(X>t)=\int_t^{+\infty}\lambda e^{-\lambda x}\,dx=\Bigl[-e^{-\lambda x}\Bigr]_t^{+\infty}=e^{-\lambda t},
\qquad F_X(t)=1-e^{-\lambda t}.
$$
La fonction $t\mapsto P(X>t)$ est appelée **fonction de survie** ; le nom vient des vies, pour lesquelles $P(X>t)$ est la probabilité qu’un composant fonctionne encore au temps $t$. Pour $0\le a<b$, la probabilité entre $a$ et $b$ est de $e^{-\lambda a}-e^{-\lambda b}$, car la queue au-delà de $b$ est soustraite de la queue au-delà de $a$.
:::

:::osservazione{titolo="Paramètre d’échelle, variance et quantiles"}
L’intégration des $x\lambda e^{-\lambda x}$ et $x^2\lambda e^{-\lambda x}$ par des pièces sur $(0,+\infty)$ donne $E[X]=\dfrac1\lambda$ et $E[X^2]=\dfrac{2}{\lambda^2}$. Donc $\operatorname{Var}(X)=\dfrac{2}{\lambda^2}-\dfrac{1}{\lambda^2}=\dfrac1{\lambda^2}$. La valeur réciproque $\dfrac1\lambda$ de la vitesse est appelée le paramètre **échelle** et égale le temps d’attente moyen, par exemple $\dfrac12$ minute au compteur. De l’équation $1-e^{-\lambda q_p}=p$, nous obtenons $e^{-\lambda q_p}=1-p$ et, en prenant des logarithmes,
$$
q_p=-\frac{\log(1-p)}{\lambda}.
$$
Ici $\log$ indique le logarithme népérien. Si le taux est $\dfrac14\,\mathrm{min}^{-1}$, la moyenne est $4\,\mathrm{min}$ et la médiane est $-4\log\dfrac12=4\log 2\approx2.77\,\mathrm{min}$. La médiane est plus petite que la moyenne parce que $\log 2<1$.

::grafico{curve="t,exp(-t/4)/4,0,16" area="exp(-x/4)/4;0;0;2.7726" segmenti="2.7726,0,2.7726,0.125;4,0,4,0.09197" etichette="3.9,0.14,médiane;5.1,0.105,moyenne" xmin=-0.6 xmax=16.5 ymin=-0.025 ymax=0.3 nomi="x,f_X" legenda="f_X(x)=\dfrac14e^{-x/4}" titolo="Densité exponentielle avec taux $\dfrac14$. La zone ombragée est $\dfrac12$ et se termine à la médiane $4\log 2\approx2.77$, à gauche de la moyenne $4$"}

:::

::::teorema{#assenza-di-memoria titolo="Absence de mémoire"}
Une ampoule a une durée de vie exponentielle avec la moyenne $4\,\mathrm{h}$, donc son taux est $\dfrac14\,\mathrm{h}^{-1}$, et elle dure plus de $4$ heures avec la probabilité $e^{-\frac14\cdot4}=e^{-1}$. Si elle a déjà été allumée pendant $10$ heures, la probabilité qu’elle dure une autre $4$ heures est
$$
P(X>14\mid X>10)=\frac{e^{-\frac{14}{4}}}{e^{-\frac{10}{4}}}=e^{-1},
$$
comme pour une nouvelle ampoule. Les heures déjà écoulées ne changent pas la probabilité des suivantes ; d’où le nom de mémoire inoubliable.

Si $X$ a une loi exponentielle avec le taux $\lambda>0$, alors pour chaque $s,t\ge0$,
$$
P(X>s+t\mid X>s)=P(X>t).
$$
:::dimostrazione
La probabilité conditionnelle du chapitre 4 est $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$. Comme $\{X>s+t\}\subseteq\{X>s\}$, l’intersection des deux événements est $\{X>s+t\}$. De plus, $P(X>s)=e^{-\lambda s}>0$, donc le rapport définissant la probabilité conditionnelle est
$$
\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}.
$$
Le résultat dépend uniquement de $t$ et non de $s$, de sorte que le temps d’attente restant, conditionnel à la survie à $s$, a la même distribution que le temps d’attente initial.
:::
::::

:::attenzione{titolo="L’absence de mémoire est une propriété du modèle"}
Si $X\sim U(0,10)$, alors $P(X>6\mid X>5)=\dfrac45$ parce que le conditionnement laisse un intervalle de longueur cinq, dont quatre unités se trouvent au-dessus de $6$. Pourtant $P(X>1)=\dfrac9{10}$. La propriété exponentielle sans mémoire ne tient donc pas pour chaque vie continue.
:::

:::esempio{titolo="Conversion des unités de temps"}
Un temps de réponse $T$ a une loi exponentielle avec la moyenne $30\,\mathrm{s}$. En secondes, le taux est $\dfrac1{30}\,\mathrm{s}^{-1}$. Pour un seuil de $90\,\mathrm{s}$, le taux multiplié par la durée est de $\dfrac{90}{30}=3$, donc $P(T>90\,\mathrm{s})=e^{-3}$. En minutes, le temps moyen d’attente est $\dfrac12\,\mathrm{min}$ et le taux est $2\,\mathrm{min}^{-1}$, alors que le seuil est $\dfrac32\,\mathrm{min}$. Le produit est à nouveau $2\cdot\dfrac32=3$. La probabilité reste la même parce que le seuil et le taux sont exprimés dans la même unité de temps.
:::

## Loi normale et transformation en variable centrée réduite

:::definizione{#normale titolo="Loi normale"}
Les poids des paquets remplis par une machine se cluster autour d’une valeur centrale et deviennent plus rares en s’éloignant, de la même manière à droite et à gauche. Les quantités de ce type sont décrites par la loi normale, dont la densité est en forme de cloche.

Nous écrivons $X\sim N(\mu,\sigma^2)$ lorsque $X$ a une **loi normale** avec la moyenne $\mu$ (lisez mu) et la variance $\sigma^2$, où $\sigma>0$ (lisez sigma) est l’écart type. Sa densité est de
$$
f_X(x)=\frac{1}{\sigma\sqrt{2\pi}}
          \exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right),
$$
où $\exp(u)$ indique $e^u$. L’exposant dépend de la distance carrée de $\mu$, de sorte que les points également éloignés du centre ont des densités égales : $f_X(\mu+d)=f_X(\mu-d)$ pour chaque $d$. Une distribution avec cette propriété est appelée **symétrique** environ $\mu$, et pour chaque $d>0$ nous avons $P(X<\mu-d)=P(X>\mu+d)$. En particulier, chacune des deux demi-lignes séparées par $\mu$ a la probabilité $\dfrac12$.

La hauteur au centre est de $\dfrac{1}{\sigma\sqrt{2\pi}}$, donc augmenter $\sigma$ augmente l’écart et réduit la hauteur au centre, tandis que la surface totale reste une. La loi normale avec $\mu=0$ et $\sigma=1$, indiquée par $N(0,1)$, est appelée la distribution **loi normale centrée réduite**.
:::

::::teorema{#standardizzazione-normale titolo="Centrer et réduire une variable gaussienne"}
La densité normale n’a pas d’primitive élémentaire, donc ses probabilités sont lues à partir d’un tableau. La normalisation réduit chaque loi normale à la normale, donc une seule table suffit.

Si $X\sim N(\mu,\sigma^2)$ avec $\sigma>0$, alors $Z=\dfrac{X-\mu}{\sigma}$ a la distribution $N(0,1)$. L’écriture de $\Phi$ (lisez phi) pour la fonction de répartition de la norme normale donne, pour $a<b$,
$$
P(a<X<b)=
\Phi\!\left(\frac{b-\mu}{\sigma}\right)
-\Phi\!\left(\frac{a-\mu}{\sigma}\right).
$$
Un tableau normal standard énumère $\Phi(z)$, la zone à gauche de $z$, pour des valeurs positives de $z$ ; par exemple $\Phi(1.00)\approx0.8413$. La probabilité à droite de $z$ est $1-\Phi(z)$.

Inversement, si $Z$ est normal, alors $\mu+\sigma Z$ a la distribution $N(\mu,\sigma^2)$. Maintenant, laissez $Y=aX+b$ avec $a\ne0$. Comme $X=\mu+\sigma Z$, nous avons $Y=(a\mu+b)+a\sigma Z$.

- Si $a>0$, la règle précédente avec l’écart type $a\sigma$ donne $Y\sim N(a\mu+b,a^2\sigma^2)$.
- Si $a<0$, écrivez $Y=(a\mu+b)+|a|\sigma\,(-Z)$. Deux variables ont la même distribution lorsqu’elles attribuent la même probabilité à chaque intervalle. La variable $-Z$ a la même distribution que $Z$, parce que $P(c<-Z<d)=P(-d<Z<-c)=P(c<Z<d)$, où la dernière égalité est maintenue parce que la densité standard est symétrique autour de $0$. Ainsi $-Z$ est de nouveau standard et encore une fois $Y\sim N(a\mu+b,a^2\sigma^2)$.
:::dimostrazione
Soustraire $\mu$ et diviser par $\sigma>0$ préservent la direction des inégalités, donc $P(Z\le z)=P(X\le\mu+\sigma z)$. Dans l’intégrale pour $P(X\le x)$, remplacer $u=\dfrac{t-\mu}{\sigma}$. La différence $dt=\sigma\,du$ annule le facteur de densité $\dfrac1\sigma$. Il reste la densité normale standard intégrée jusqu’à $\dfrac{x-\mu}{\sigma}$, c’est-à-dire $P(X\le x)=\Phi\!\left(\dfrac{x-\mu}{\sigma}\right)$. Avec $x=\mu+\sigma z$, cela donne $P(Z\le z)=\Phi(z)$ pour chaque $z$, donc $Z$ a la fonction de loi normale centrée réduite et $Z\sim N(0,1)$. La différence de deux valeurs de la fonction de distribution donne la formule de l’intervalle.

Pour l’inverse, laissez $Z\sim N(0,1)$ et $X=\mu+\sigma Z$. Comme $\sigma>0$, $P(X\le x)=P\!\left(Z\le\dfrac{x-\mu}{\sigma}\right)=\Phi\!\left(\dfrac{x-\mu}{\sigma}\right)$. La densité de $X$ est $\dfrac1\sigma$ fois la densité standard évaluée à $\dfrac{x-\mu}{\sigma}$, c’est-à-dire la densité de $N(\mu,\sigma^2)$.
:::
::::

:::esempio{titolo="Deux queues symétriques"}
Pour $X\sim N(40,25)$, l’écart type est $\sqrt{25}=5$. Les seuils $35$ et $45$ correspondent aux valeurs normalisées $\dfrac{35-40}{5}=-1$ et $\dfrac{45-40}{5}=1$. La densité standard est symétrique environ $0$, de sorte que la zone à gauche de $-1$ égale la zone à droite de $1$, c’est-à-dire $\Phi(-1)=1-\Phi(1)$. Ainsi, en utilisant $\Phi(1)\approx0.84134$, la probabilité de l’intervalle est
$$
P(35<X<45)=\Phi(1)-\Phi(-1)=2\Phi(1)-1\approx0.6827.
$$
La probabilité extérieure est la somme des deux queues, environ $1-0.6827=0.3173$.

::grafico{f="exp(-x*x/2)/sqrt(2*PI)" area="exp(-x*x/2)/sqrt(2*PI);0;-1;1" segmenti="-1,0,-1,0.24197;1,0,1,0.24197" xmin=-3.8 xmax=3.8 ymin=-0.045 ymax=0.46 nomi="z,y" legenda="f_Z(z)" titolo="Aire comprise entre les valeurs centrées réduites −1 et 1"}

:::

:::osservazione{titolo="Quantiles de la loi normale"}
Soit $z_p$ le quantile normal standard de l’ordre $p$ ; par exemple $z_{0.95}\approx1.645$ et $z_{0.975}\approx1.96$. Par symétrie autour de $0$, $z_{1-p}=-z_p$, donc $z_{0.025}\approx-1.96$. Si $X\sim N(\mu,\sigma^2)$, alors $q_p=\mu+\sigma z_p$, puisque la standardisation de ce seuil donne exactement $z_p$.

Un intervalle central $95\%$ est l’intervalle centré sur $\mu$ qui contient la probabilité $0.95$. Il laisse $2.5\%$ dans chaque queue, de sorte que ses paramètres sont les quantiles de l’ordre $0.025$ et $0.975$ ; pour $N(40,25)$, il s’agit de $40-5\cdot1.96=30.2$ à $40+5\cdot1.96=49.8$. Un seul seuil supérieur laissant $5\%$ à sa droite utilise plutôt le quantile de l’ordre $0.95$, qui pour $N(40,25)$ équivaut à $40+5\cdot1.645\approx48.2$.

::grafico{f="exp(-x*x/2)/sqrt(2*PI)" area="exp(-x*x/2)/sqrt(2*PI);0;-4;-1.96|exp(-x*x/2)/sqrt(2*PI);0;1.96;4" segmenti="-1.96,0,-1.96,0.05844;1.96,0,1.96,0.05844" etichette="-1.96,0.1,−1.96;1.96,0.1,1.96" xmin=-4 xmax=4 ymin=-0.045 ymax=0.46 nomi="z,f_Z" legenda="f_Z(z)" titolo="Chacune des queues ombragées au-delà de $z_{0.025}\approx-1.96$ et $z_{0.975}\approx1.96$ a une surface $0.025$"}

:::

## Lois gamma, du khi-deux, de Student et de Fisher

:::definizione{#famiglie titolo="La distribution gamma et les distributions pour l’inférence"}
Au comptoir avec les arrivées $2$ par minute, le temps jusqu’à la première arrivée est exponentiel avec le taux $2$, tandis que le temps jusqu’à la troisième arrivée a une distribution gamma avec la forme $3$ et le taux $2$. Au chapitre 8, la distribution gamma avec la forme $k$ et la vitesse $\lambda$ apparaît à nouveau comme la distribution de la somme des temps d’attente exponentiels $k$ avec la vitesse $\lambda$.

La **loi gamma** avec la forme $k>0$ et le taux $\lambda>0$ a la densité
$$
f_X(x)=\frac{\lambda^k}{\Gamma(k)}x^{k-1}e^{-\lambda x}
\qquad\text{pour }x>0,
$$
et la densité zéro ailleurs. Lorsque $k$ est un entier, la distribution gamma est la distribution du temps jusqu’à l’arrivée de $k$-ème ; avec $k=1$, la densité diminue de $x=0$ vers l’intérieur, tandis qu’avec $k>1$ elle augmente de zéro à un maximum et diminue ensuite.

Le symbole $\Gamma$ est en lecture majuscule gamma et indique la fonction gamma, $\Gamma(k)=\int_0^\infty t^{k-1}e^{-t}\,dt$. Pour $k$, $\Gamma(k)=(k-1)!$, par exemple $\Gamma(3)=2$. La substitution $t=\lambda x$ transforme l’intégrale de la densité en $\dfrac{1}{\Gamma(k)}\displaystyle\int_0^{\infty}t^{k-1}e^{-t}\,dt=1$. Poser $k=1$ donne la loi exponentielle, car $\Gamma(1)=1$ et $x^0=1$. Avec forme $k$ et vitesse $\lambda$, $E[X]=\dfrac{k}{\lambda}$ et $\operatorname{Var}(X)=\dfrac{k}{\lambda^2}$. Avec la forme $3$ et la vitesse $2$, la densité est $\dfrac{2^3}{2}x^2e^{-2x}=4x^2e^{-2x}$, la moyenne est $\dfrac32$, et la variance est $\dfrac34$. La dérivée $4(2x-2x^2)e^{-2x}$ disparaît à $x=1$, où la densité est la plus grande ; ce point est appelé le mode de distribution, comme le mode de données au chapitre 2.

::grafico{curve="t,4*t*t*exp(-2*t),0,5" segmenti="1.5,0,1.5,0.44808" punti="1,0.54134,pieno" etichette="1.85,0.5,moyenne 1,5;0.7,0.6,mode 1" xmin=-0.25 xmax=5.2 ymin=-0.06 ymax=0.68 nomi="x,f_X" legenda="f_X(x)=4x^2e^{-2x}" titolo="Densité gamma avec forme $3$ et vitesse $2$. Son maximum est à $x=1$ et sa moyenne à $x=\dfrac32$"}

:::

:::osservazione{titolo="Moments de la loi gamma"}
L’intégrale de $x f_X(x)$ diffère de l’intégrale de normalisation par une puissance supplémentaire de $x$. Après la substitution $t=\lambda x$, $E[X]=\dfrac{\Gamma(k+1)}{\lambda\Gamma(k)}$. L’intégration de $t^ke^{-t}$ par parties donne $\Gamma(k+1)=k\Gamma(k)$, donc $E[X]=\dfrac{k}{\lambda}$. Deux puissances supplémentaires donnent $E[X^2]=\dfrac{\Gamma(k+2)}{\lambda^2\Gamma(k)}=\dfrac{k(k+1)}{\lambda^2}$. Soustraire le carré des feuilles moyennes $\operatorname{Var}(X)=\dfrac{k(k+1)-k^2}{\lambda^2}=\dfrac{k}{\lambda^2}$. Avec $k=1$, nous récupérons la moyenne exponentielle $\dfrac1\lambda$ et la variance $\dfrac1{\lambda^2}$.
:::

:::definizione{#chi-quadrato-student-fisher titolo="Lois du khi-deux, de Student et de Fisher"}
Les trois distributions suivantes sont construites à partir de variables normales standard ; par exemple, l’intervalle de confiance de l’étudiant, dans le chapitre 10, indique l’intervalle de confiance pour une moyenne lorsque la variance est inconnue.

Deux variables aléatoires $X$ et $Y$ sont appelées **indépendant** lorsque chaque événement impliquant seulement $X$ est indépendant, au sens du chapitre 4, de chaque événement impliquant seulement $Y$ ; par exemple $P(X\le1,\,Y\le2)=P(X\le1)\,P(Y\le2)$. La définition de plusieurs variables figure au chapitre 7.

Si $Z_1,\ldots,Z_\nu$ est une variable normale indépendante, avec $\nu$ (lire nu) un entier positif, la somme $\sum_{i=1}^\nu Z_i^2$ a une distribution **khi-deux** avec $\nu$ degrés de liberté, indiquée par $\chi^2_\nu$ (la lettre $\chi$ est lue chi). Le nombre $\nu$ de carrés résumés est appelé le nombre de **degrés de liberté**. Au chapitre 8, la variance de l’échantillon des observations normales de $n$, multipliée par $\dfrac{n-1}{\sigma^2}$, a une loi du khi-deux avec $n-1$ degrés de liberté. La distribution $\chi^2_\nu$ est une distribution gamma avec la forme $\dfrac\nu2$ et la vitesse $\dfrac12$, de sorte que les formules $\dfrac{k}{\lambda}$ et $\dfrac{k}{\lambda^2}$ donnent la moyenne $\nu$ et la variance $2\nu$. En particulier, la somme des carrés de trois variables normales indépendantes a une moyenne de $3$ et de variance $6$.

- Si $Z\sim N(0,1)$ et $U\sim\chi^2_\nu$ sont indépendants, la variable $T=\dfrac{Z}{\sqrt{\frac{U}{\nu}}}$ a la distribution $t_\nu$ de l’étudiant avec $\nu$ degrés de liberté.
- Si $U\sim\chi^2_r$ et $V\sim\chi^2_s$ sont indépendants, la variable $\dfrac{\frac{U}{r}}{\frac{V}{s}}$ a la distribution $F_{r,s}$.

Les lois du khi-deux et de Fisher ne prennent que des valeurs positives ou nulles. La loi de Student prend des valeurs des deux signes et est symétrique par rapport à $0$. En effet, $-T=\dfrac{-Z}{\sqrt{\frac{U}{\nu}}}$ et $-Z$ ont la même distribution que $Z$ et sont indépendants de $U$, donc $-T$ a la même distribution que $T$. Avec quelques degrés de liberté, la loi de Student donne plus de probabilité que la normale standard aux valeurs loin de $0$, comme le montre la figure pour $t_3$. Les chapitres sur les intervalles de confiance et les tests utilisent les quantiles de ces distributions, lus à partir de tableaux comme pour la normale. Dans la distribution $F_{r,s}$, le premier indice appartient à la variable numérateur.

::grafico{f="0.367553*(1+x^2/3)^(-2);exp(-x^2/2)/sqrt(2*PI)" area="0.367553*(1+x^2/3)^(-2);0;-4.5;-1.96|0.367553*(1+x^2/3)^(-2);0;1.96;4.5" segmenti="-1.96,0,-1.96,0.07067;1.96,0,1.96,0.07067" xmin=-4.5 xmax=4.5 ymin=-0.04 ymax=0.46 nomi="t,f" legenda="t_3;N(0,1)" titolo="Densités de $t_3$ et loi normale centrée réduite. Au-delà de $\pm1.96$ la loi normale place $5\%$ de sa probabilité, tandis que les queues ombragées de $t_3$ ont une surface combinée d’environ $0.145$"}

:::

## Transformations monotones

::::teorema{#trasformazioni titolo="Densité après une transformation monotone"}
Soit $X\sim U(0,1)$ le côté d’un carré et que $Y=X^2$ soit sa surface. Pour $0<y<1$, $Y\le y$ exactement quand $X\le\sqrt y$, donc $F_Y(y)=\sqrt y$ et, différenciant, $f_Y(y)=\dfrac{1}{2\sqrt y}$. La même procédure, effectuée pour toute transformation monotone, donne la formule générale.

Soit $X$ avoir une densité qui est zéro en dehors d’un intervalle $I$ et laissez $Y=g(X)$. Supposons que $g$ soit strictement monotone et de classe $C^1$, c’est-à-dire différent de dérivée continu, à l’intérieur de $I$, avec une dérivée non nul dans tout cet intérieur. Écrire $g^{-1}$ pour la fonction réciproque et $g(I)$ pour l’ensemble des valeurs de $g$ sur $I$. Puis, pour chaque $y$ à l’intérieur de $g(I)$, sauf au plus finiement de nombreux points,
$$
f_Y(y)=f_X\bigl(g^{-1}(y)\bigr)
       \left|\frac{d}{dy}g^{-1}(y)\right|.
$$
La densité est nulle en dehors de l’intervalle transformé. Le facteur dérivée convertit la longueur d’un intervalle en $y$ en la longueur correspondante dans la variable d’origine.
:::dimostrazione
Si $g$ augmente, l’événement $\{Y\le y\}$ est le même que $\{X\le g^{-1}(y)\}$. Ainsi, $F_Y(y)=F_X(g^{-1}(y))$. La différenciation avec la règle de la chaîne donne la densité évaluée à l’inverse, multipliée par la dérivée de l’inverse, qui est positive. Si $g$ diminue, l’inégalité s’inverse et l’événement $\{Y\le y\}$ est le même que $\{X\ge g^{-1}(y)\}$. Puisque les points individuels ont une probabilité zéro, $F_Y(y)=1-F_X(g^{-1}(y))$. La différenciation introduit un signe moins, ce qui rend le produit positif parce que la dérivée de l’inverse est négative. Dans les deux cas, le résultat est écrit avec la valeur absolue de la dérivée.
:::
::::

:::esempio{titolo="Une transformation affine décroissante"}
Si $X\sim U(1,4)$ et $Y=9-2X$, les paramètres transformés sont $7$ et $1$. Ainsi, la densité de $Y$ disparaît en dehors de $(1,7)$. L’inverse est $x=\dfrac{9-y}{2}$ et sa dérivée est $-\dfrac12$. La densité de $X$ est égale à $\dfrac13$ sur $(1,4)$, donc à l’intérieur du support $f_Y(y)=\dfrac13\cdot\left|-\dfrac12\right|=\dfrac16$. La zone est toujours $6\cdot\dfrac16=1$, car la longueur du support a doublé de $3$ à $6$ et la hauteur a diminué de moitié.
:::

:::esempio{titolo="Deux branches d’une transformation du second degré"}
Soit $X\sim U(-2,2)$ et $Y=X^2$. La fonction $x^2$ diminue sur $(-2,0)$ et augmente sur $(0,2)$, donc elle n’est pas monotone et le théorème sur les transformations monotone ne s’applique pas. Nous calculons la fonction de distribution à la place. Pour $0<y<4$, $X^2\le y$ est équivalent à $-\sqrt y\le X\le\sqrt y$. L’intervalle a la longueur $2\sqrt y$ et la densité de $X$ est égale à $\dfrac14$, donc $F_Y(y)=\dfrac{2\sqrt y}{4}=\dfrac{\sqrt y}{2}$ pour $0<y<4$. La densité est de $f_Y(y)=\dfrac1{4\sqrt y}$ sur le même intervalle. En dehors de lui, $F_Y$ est égal à $0$ à gauche et $1$ à droite. Les vecteurs aléatoires et les transformations impliquant plusieurs composantes sont examinés au chapitre 7 sur la loi conjointe.

::grafico{curve="t,t*t,-2,2" linee="-2,1 2,1" punti="-1,1,pieno;1,1,pieno" segmenti="-1,0,-1,1;1,0,1,1" poligoni="-1,0 1,0 1,-0.21 -1,-0.21" xmin=-2.4 xmax=2.4 ymin=-0.45 ymax=4.55 nomi="x,y" legenda="y=x^2" titolo="Deux racines correspondent au seuil $y=1$. La bande sur l’axe horizontal marque les valeurs de $X$ pour lesquelles $Y\le 1$"}
:::

:::osservazione{titolo="Probabilités et densité de la variable transformée"}
Pour une seule probabilité concernant $Y=g(X)$, il suffit de réécrire l’événement en termes de $X$. Pour $X\sim U(-2,2)$, par exemple, $X^2>1$ est équivalent à $X<-1$ ou $X>1$ ; les deux événements sont disjoints, donc
$$
P(X^2>1)=P(X<-1)+P(X>1)=\frac14+\frac14=\frac12.
$$
La distribution complète de $Y$ se trouve plutôt en calculant la fonction de répartition à un seuil variable $y$ et en différenciant sur les morceaux où elle varie. Lorsque la transformation comporte plusieurs branches et que la question concerne un seuil unique, la première méthode évite de calculer l’ensemble de la fonction de distribution.
:::
