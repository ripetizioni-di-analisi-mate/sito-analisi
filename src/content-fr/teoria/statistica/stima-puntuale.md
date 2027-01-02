---
titolo: "Estimation ponctuelle et maximum de vraisemblance"
sommario: "Comparer les estimateurs à l’aide de l’erreur quadratique moyenne. Appliquer la méthode des moments et celle du maximum de vraisemblance et étudier sur des exemples la convergence et l’efficacité des estimateurs."
---

Un service technique reçoit $1,0,2,1,1$ demandes d’intervention au cours de cinq périodes de travail choisies au hasard. Il souhaite connaître le nombre moyen de demandes par période sur l’ensemble des périodes, au-delà des cinq observées. La moyenne des cinq nombres relevés vaut $1$. On l’utilise comme valeur approchée de la moyenne sur l’ensemble des périodes. Un nombre calculé à partir des données pour approcher une caractéristique inconnue de la population s’appelle une estimation ponctuelle. C’est l’objet de ce chapitre.

Le chapitre répond à deux questions. La première porte sur la règle qui permet d’obtenir l’estimation. On présente la méthode des moments et celle du maximum de vraisemblance, qui fournissent une règle pour tout modèle dont la loi est connue à un paramètre près. La deuxième concerne l’erreur commise. On calcule le biais, c’est-à-dire l’écart moyen entre l’estimation et la vraie valeur, ainsi que l’erreur quadratique moyenne. Pour les données $2,5,8$, par exemple, la somme des carrés des écarts à la moyenne vaut $18$. En divisant par $3$, on obtient $6$. En divisant par $2$, on obtient $9$. Seule la seconde règle donne en moyenne la variance de la population.

Pour calculer les espérances et les variances, on utilise les variables aléatoires des chapitres 5 à 7 et les résultats du chapitre 8 sur la moyenne d’échantillon. Le chapitre 10 utilise un estimateur et sa loi pour construire un intervalle qui contient le paramètre avec une probabilité fixée, par exemple $0.95$. Les essais du chapitre 11 et la régression du chapitre 12 utilisent les estimateurs du présent chapitre, en particulier la moyenne de l’échantillon $\bar X$ et la variance de l’échantillon non biaisée $S^2$.

## Paramètre, estimateur et estimation

:::definizione{#stimatore titolo="Estimateur et estimation observée"}
Sur les articles $20$ inspectés sur une chaîne de production, $3$ sont défectueux. La probabilité $p$ qu’un élément de la ligne soit défectueux est inconnue. Pour l’article $i$ set $X_i=1$ s’il est défectueux et $X_i=0$ autrement, $X_i$ a une distribution Bernoulli avec le paramètre $p$ (chapitre 5). Chaque valeur de $p$ entre $0$ et $1$ donne une distribution différente pour les données. Par exemple, avec $p=0.1$ un élément est défectueux avec la probabilité $0.1$, avec $p=0.2$ avec la probabilité $0.2$.

L’ensemble des distributions possibles pour les données, une pour chaque valeur d’un nombre inconnu, est appelé un modèle statistique. Le nombre inconnu est le **paramètre** du modèle et, pour un modèle général, est indiqué par $\theta$, lire thêta ; dans l’exemple $\theta=p$. L’ensemble des valeurs admissibles de $\theta$ est appelé l’espace de paramètres et est indiqué par $\Theta$, capital thêta ; dans l’exemple $\Theta=[0,1]$. Le paramètre a une valeur fixe, qui est inconnue avant que les données ne soient observées.

Les variables $X_1,\ldots,X_n$ indiquent les valeurs des observations $n$ avant la collecte des données, et une statistique est fonction des observations et des quantités connues (chapitre 8). Dans l’exemple, la proportion d’éléments défectueux dans l’échantillon, $\dfrac{X_1+\cdots+X_{20}}{20}$, est une statistique choisie pour approximation de $p$. Pour un paramètre général, un **estimateur** de $\theta$ est un $T=T(X_1,\ldots,X_n)$ statistique choisi pour approximer $\theta$. Substituer les valeurs observées $x_1,\ldots,x_n$ donne **estimation** $t=T(x_1,\ldots,x_n)$ ; dans l’exemple $t=\dfrac{3}{20}=0.15$.

L’estimateur est une variable aléatoire, car un autre élément $20$ peut contenir des éléments défectueux $1$ ou $5$ et la proportion change. L’estimation est le nombre déjà calculé à partir de l’échantillon observé.

Pour estimer une moyenne, $\bar X$ indique la moyenne de l’échantillon comme variable aléatoire et $\bar x$ la moyenne des valeurs observées. Pour un paramètre général on écrit également $\widehat{\theta}$, lire theta hat ; le contexte indique s’il se réfère à la règle ou à sa valeur pour les données observées.

Le reste du chapitre compare différents estimateurs du même paramètre et présente deux méthodes pour les construire. Les intervalles de confiance du chapitre 10 partent d’un estimateur et de sa distribution.
:::

:::esempio{titolo="Deux estimations à partir des mêmes observations"}
Sur cinq postes choisis de façon indépendante, le nombre de demandes de service est de $1,0,2,1,1$. Pour estimer le nombre moyen de demandes par poste, utilisez $\bar X$ ; ces données donnent $\bar x=1$. Pour estimer la probabilité d’au moins une demande pendant un quart de travail, utilisez plutôt la moyenne des indicateurs $\mathbf{1}_{\{X_i\ge 1\}}$, qui est égale à $1$ pour les quarts avec au moins une demande et $0$ pour les autres. L’estimation correspondante est de $\dfrac45$, car quatre quarts sur cinq satisfont à l’état. Les deux chiffres estiment différents paramètres. La première donne le nombre de demandes qui arrivent en moyenne dans un poste, la seconde la fraction de postes dans laquelle au moins une demande arrive.

::grafico{xmin=-0.35 xmax=5.8 ymin=-0.35 ymax=2.6 nomi="i,xᵢ" punti="1,1;2,0;3,2;4,1;5,1" segmenti="1,0,1,1;3,0,3,2;4,0,4,1;5,0,5,1" linee="0.6,1 5.35,1" titolo="La ligne horizontale marque la moyenne d’une demande par quart de travail. Les points au-dessus de zéro identifient les quatre quarts avec au moins une demande."}
:::

:::osservazione
Sur cinq autres déplacements, l’estimateur $\bar X$ prend une valeur différente. La distribution d’un estimateur $T$, calculé en supposant que les données suivent la distribution du modèle pour une valeur donnée de $\theta$, est appelée distribution par échantillonnage de $T$. La notation $E_\theta[T]$ et $\operatorname{Var}_\theta(T)$ indique que l’espérance et la variance sont calculées en supposant que $\theta$ est la valeur réelle du paramètre.

Deux règles peuvent donner la même estimation pour un échantillon et ont des distributions d’échantillonnage différentes. Avec les données $1,0,2,1,1$, la moyenne est $1$ et la première observation est également $1$, de sorte que les deux règles donnent la même estimation. Cependant, en tant que variables aléatoires, $X_1$ a la variance $\sigma^2$, la variance d’une seule observation, tandis que $\bar X$ a la variance $\dfrac{\sigma^2}{5}$ (chapitre 8, distribution de la moyenne). Si $\sigma^2>0$, sur un autre échantillon, la première observation est donc plus éloignée de l’espérance en moyenne que la moyenne de l’échantillon.
:::

:::attenzione
Un estimateur est calculé à partir des observations et des quantités connues seulement. L’expression $X_1-\mu$ a une espérance zéro lorsque $E[X_1]=\mu$, mais elle contient le paramètre inconnu $\mu$. L’informatique pour les données $1,0,2,1,1$ nécessiterait la valeur de $\mu$, qui est exactement ce qui est recherché, donc il n’est pas une statistique et ne peut pas être utilisé comme un estimateur.

L’expression $X_1-\mu$ ne peut être calculée que lorsque $\mu$ est connu. Par exemple, si $\mu$ est la masse certifiée d’un poids de référence et $X_1$ est sa lecture sur une échelle, $X_1-\mu$ est l’erreur de mesure. L’écart $X_1-\bar X$, par contraste, est calculé à partir des données, et pour les déplacements il est égal à $1-1=0$. C’est une statistique, mais elle n’estime aucun paramètre, car elle ne donne que la distance entre la première observation et la moyenne de l’échantillon.
:::

## Biais et erreur quadratique moyenne

:::definizione{#eqm titolo="Biais et absence de biais"}
Soit $X_1,X_2,X_3$ trois observations avec la moyenne $\mu$, et considérer l’estimateur $T=\dfrac{X_1+X_2+X_3}{4}$, qui divise la somme par $4$ au lieu de $3$. Par linéarité de l’espérance, $E[T]=\dfrac{3\mu}{4}$. Si $\mu=8$, alors $E[T]=6$, les estimations sont égales à $6$ en moyenne alors que le paramètre est égal à $8$, et l’erreur moyenne est $6-8=-2$.

Si $T$ a une espérance finie, le **biais** de $T$ est l’erreur moyenne signée entre l’estimateur et le paramètre :
$$
b_\theta(T)=E_\theta[T]-\theta.
$$
Dans l’exemple $b_\mu(T)=\dfrac{3\mu}{4}-\mu=-\dfrac{\mu}{4}$, qui vaut $-2$ pour $\mu=8$. Lorsque le biais est positif, les estimations dépassent le paramètre en moyenne ; lorsqu’il est négatif, elles sont plus petites en moyenne.

L’estimateur est **sans biais** si le biais est zéro pour chaque $\theta\in\Theta$. Par exemple $\bar X=\dfrac{X_1+X_2+X_3}{3}$ a une espérance $\mu$ pour chaque $\mu$, donc il est sans biais. L’absence de biais est une propriété de la règle, et elle est vérifiée en calculant l’espérance en fonction de $\theta$, sans connaître la vraie valeur du paramètre.

Le biais donne combien une règle erre en moyenne. Le théorème de la variance de l’échantillon, plus tard dans le chapitre, l’utilise pour choisir entre le diviseur $n$ et le diviseur $n-1$.
:::

::::teorema{#scomposizione-mse titolo="Décomposition de l’erreur quadratique moyenne"}
Un estimateur non biaisé avec variance $100$ donne des estimations qui sont en accord avec $\theta$ en moyenne, mais ont l’écart type $10$ environ $\theta$. Pour mesurer le biais et la propagation ensemble, on utilise la moyenne du carré de l’erreur $T-\theta$.

Pour un estimateur $T$ à valeur réelle avec $E_\theta[T^2]$ fini, l’**erreur quadratique moyenne** est $MSE_\theta(T)=E_\theta[(T-\theta)^2]$. Il satisfait
$$
MSE_\theta(T)=\operatorname{Var}_\theta(T)+b_\theta(T)^2.
$$
La variance donne la répartition des estimations au sujet de l’espérance de l’estimateur. Le biais carré donne à quel point cette attente se situe à partir du paramètre. Pour un estimateur non biaisé, le deuxième terme est zéro, donc comparer les erreurs carrées moyennes de deux estimateurs non biaisés est équivalent à comparer leurs variances. L’estimateur non biaisé avec variance $100$ a donc l’erreur quadratique moyenne $100$.

L’erreur quadratique moyenne permet également de comparer un estimateur sans biais à un estimateur biaisé, comme dans l’exemple suivant.

:::dimostrazione
Écrire l’erreur $T-\theta$ comme somme d’un écart par rapport à l’espérance et d’une constante. En posant $m=E_\theta[T]$, l’expansion du carré et l’utilisation de la linéarité de l’espérance donne
$$
\begin{aligned}
E_\theta[(T-\theta)^2]
&= E_\theta[((T-m)+(m-\theta))^2]\\[6pt]
&= E_\theta[(T-m)^2]
+2(m-\theta)E_\theta[T-m]+(m-\theta)^2\\[6pt]
&= \operatorname{Var}_\theta(T)+(m-\theta)^2 .
\end{aligned}
$$
Le terme croisé disparaît parce que $E_\theta[T-m]=m-m=0$. La quantité $m-\theta$ est le biais.
:::
::::

:::esempio{titolo="Comparaison de deux règles d’estimation"}
Pour une valeur donnée de $\theta$, l’estimateur $T$ est non biaisé avec la variance $5$. L’estimateur $U$ a une espérance $\theta-1$, donc un biais $-1$ et une variance $3$. Les erreurs quadratiques moyennes valent
$$
MSE_\theta(T)=5+0^2=5,\qquad
MSE_\theta(U)=3+(-1)^2=4.
$$
Pour cette valeur de $\theta$, la variance de $U$ est plus petite par $2$ que par $T$, alors que le biais carré n’ajoute que $1$, donc $U$ a la plus petite erreur. Pour conclure que $U$ est préférable pour chaque valeur du paramètre, la comparaison doit être répétée pour chaque $\theta\in\Theta$ ; le dernier exemple du chapitre montre un cas où la comparaison change avec $\theta$.

::grafico{f="exp(-x*x/10)/sqrt(10*PI);exp(-(x+1)^2/6)/sqrt(6*PI)" xmin=-8 xmax=7 ymin=-0.03 ymax=0.29 nomi="t,y" punti="0,0,pieno,θ" segmenti="-1,0,-1,0.2303" legenda="f_T;f_U" titolo="Densités de $T$ et $U$, supposées normales, pour $\theta=0$. La densité de $T$ est centrée sur $0$ avec la variance $5$. La densité de $U$ est centrée sur $-1$ et est plus étroite, avec la variance $3$."}
:::

## Moyenne et variance empiriques

:::teorema{#media-corretta titolo="Espérance et variance de la moyenne empirique"}
Soit $X_1,\ldots,X_n$ indépendant et distribué de façon identique, avec la moyenne $\mu$ et la variance finie $\sigma^2$. La moyenne de l’échantillon est un estimateur non biaisé de $\mu$ et présente une variance
$$
E[\bar X]=\frac{1}{n}\sum_{i=1}^nE[X_i]=\mu,\qquad
\operatorname{Var}(\bar X)=\frac{\sigma^2}{n}.
$$
La formule de l’espérance découle de la linéarité de l’espérance. La formule de la variance découle de l’indépendance, ce qui fait que les covariances entre les observations distinctes sont nulles (chapitre 7), et elle est d’accord avec le résultat du chapitre 8 sur la répartition de la moyenne. Avec $n=16$ et $\sigma^2=36$, l’erreur type de $\bar X$, c’est-à-dire son écart type, est $\sqrt{\dfrac{36}{16}}=1.5$.

Comme la variance est $\dfrac{\sigma^2}{n}$, l’erreur standard diminue comme $\dfrac{1}{\sqrt n}$. La réduire à néant nécessite donc quatre fois plus d’observations. Par exemple, avec $n=64$ et $\sigma^2=36$, l’erreur standard est $\sqrt{\dfrac{36}{64}}=0.75$.

::grafico{f="exp(-(x-20)^2/72)/(6*sqrt(2*PI));exp(-(x-20)^2/18)/(3*sqrt(2*PI));exp(-(x-20)^2/4.5)/(1.5*sqrt(2*PI))" xmin=0 xmax=41 ymin=-0.03 ymax=0.31 nomi="x̄,y" legenda="n=1;n=4;n=16" titolo="Densités de $\bar X$ pour une population normale avec $\mu=20$ et $\sigma^2=36$. Pour les valeurs $n=1$, $4$ et $16$, les écarts types sont respectivement $6$, $3$ et $1.5$."}
:::

::::teorema{#varianza-corretta titolo="Absence de biais de la variance empirique corrigée"}
Pour estimer la variance de population $\sigma^2$ on peut partir de la variance descriptive du chapitre 2, qui divise par $n$ la somme des écarts carrés par rapport à la moyenne. Le théorème montre que cette règle donne en moyenne une valeur inférieure à $\sigma^2$ ; par exemple, avec $n=3$, son attente est $\dfrac23\sigma^2$.

Considérer un échantillon indépendant et distribué de la taille $n>1$, avec la moyenne $\mu$ et la variance finie $\sigma^2$. Soit $D=\sum_{i=1}^n(X_i-\bar X)^2$ indique la somme des écarts carrés par rapport à la moyenne de l’échantillon. Alors
$$
E[D]=(n-1)\sigma^2,\qquad
E[S^2]=\sigma^2,\qquad S^2=\frac{D}{n-1}.
$$
La statistique $S^2$ est la **estimateur sans biais de la variance** et est un estimateur sans biais de $\sigma^2$. Avec le diviseur $n$, la statistique $V_n=\dfrac{D}{n}$ a plutôt l’espérance $\dfrac{n-1}{n}\sigma^2$, donc son biais est $\dfrac{n-1}{n}\sigma^2-\sigma^2=-\dfrac{\sigma^2}{n}$.

La statistique $S^2$ est l’estimateur de variance utilisé dans les intervalles de confiance du chapitre 10 et dans les tests du chapitre 11 lorsque $\sigma^2$ est inconnu.

:::dimostrazione
Écrire les écarts par rapport à la moyenne de l’échantillon en fonction des écarts par rapport à la moyenne de la population, $X_i-\bar X=(X_i-\mu)-(\bar X-\mu)$. Le passage au carré et le sommement sur $i$ donnent
$$
D=\sum_{i=1}^n(X_i-\mu)^2-2(\bar X-\mu)\sum_{i=1}^n(X_i-\mu)+n(\bar X-\mu)^2.
$$
Comme $\sum_i(X_i-\mu)=n\bar X-n\mu=n(\bar X-\mu)$, le terme moyen est égal à $-2n(\bar X-\mu)^2$, donc
$$
D=\sum_{i=1}^n(X_i-\mu)^2-n(\bar X-\mu)^2.
$$
Chaque terme $(X_i-\mu)^2$ a une espérance $\sigma^2$ selon la définition de la variance, de sorte que le premier terme de la somme a une espérance $n\sigma^2$. Puisque $\bar X$ a des attentes $\mu$ et la variance $\dfrac{\sigma^2}{n}$, le deuxième résumé a des attentes $nE[(\bar X-\mu)^2]=n\cdot\dfrac{\sigma^2}{n}=\sigma^2$. $E[D]=n\sigma^2-\sigma^2=(n-1)\sigma^2$ et diviser par $n-1$ donne donc $E[S^2]=\sigma^2$.
:::
::::

:::esempio{titolo="La même somme avec deux diviseurs différents"}
Pour les données $2,5,8$, la moyenne observée est $5$. Les écarts sont $-3,0,3$ et la somme de leurs carrés est $18$. La variance de l’échantillon non biaisée observée est de $s^2=\dfrac{18}{2}=9$, alors que le diviseur $n$ donne $v_n=\dfrac{18}{3}=6$. Les deux chiffres utilisent les mêmes écarts et répondent à deux questions différentes. La valeur $6$ est la variance descriptive des trois valeurs de données, c’est-à-dire la moyenne de leurs écarts au carré (chapitre 2). La valeur $9$ est l’estimation de la variance de la population d’où proviennent les données, obtenue avec une règle sans biais.
:::

:::attenzione
Si la population moyenne $\mu$ est connue, les écarts sont calculés à partir de $\mu$ et non de $\bar X$. Chaque $(X_i-\mu)^2$ a une espérance $\sigma^2$, donc la statistique $\dfrac1n\sum_i(X_i-\mu)^2$ a une espérance $\sigma^2$ et est déjà sans biais. Par exemple, si $\mu=4$ est connu et que les données sont $2,5,8$, les écarts par rapport à $4$ sont $-2,1,4$ et l’estimation de $\sigma^2$ est $\dfrac{4+1+16}{3}=7$. Le diviseur $n-1$ est nécessaire uniquement avec des écarts par rapport à la moyenne estimée $\bar X$.
:::

:::attenzione
L’écart type $\sigma$ est estimé par $S=\sqrt{S^2}$. Comme $\operatorname{Var}(S)=E[S^2]-E[S]^2\ge0$, nous avons $E[S]^2\le E[S^2]=\sigma^2$, donc $E[S]\le\sigma$. L’égalité ne tient que lorsque $\operatorname{Var}(S)=0$, c’est-à-dire lorsque $S$ prend toujours la même valeur. Par conséquent, $S$, bien qu’il soit la racine carrée d’un estimateur non biaisé, a biais négatif à moins qu’il soit constant.

Par exemple, faites deux observations indépendantes d’une population qui prend les valeurs $-1$ et $1$ avec la probabilité $\dfrac12$ chacune, avec la moyenne $0$ et la variance $\sigma^2=1$. Ensuite, $S^2=\dfrac{(X_1-X_2)^2}{2}$, qui vaut $0$ si les deux observations sont égales et $2$ si elles diffèrent, chaque cas avec la probabilité $\dfrac12$. Par conséquent, $E[S^2]=1=\sigma^2$, alors que $E[S]=\dfrac12\cdot0+\dfrac12\sqrt2\approx0.71$, qui est inférieur à $\sigma=1$.
:::

## Méthode des moments

:::definizione{#momenti titolo="Équations des moments"}
Supposons que les données $1,4,7$ proviennent d’une loi uniforme sur $[0,\theta]$ avec $\theta$ inconnu. La moyenne de cette distribution est de $\dfrac\theta2$ (chapitre 6), alors que la moyenne observée est de $\dfrac{1+4+7}{3}=4$. Le paramètre $\dfrac\theta2=4$ donne l’estimation $\theta=8$.

Le moment de l’ordre $j$ de $X$, où $j$ est un entier positif, est $m_j(\theta)=E_\theta[X^j]$ ; le moment de l’ordre $1$ est la moyenne. À partir des données on calcule la moyenne correspondante des puissances, appelée **moment empirique** de l’ordre $j$ :
$$
m_j(\theta)=E_\theta[X^j],\qquad
\widehat m_j=\frac{1}{n}\sum_{i=1}^n X_i^j.
$$
La **méthode des moments** prend comme estimation la valeur de $\theta$ pour laquelle les moments de distribution sont égaux aux moments d’échantillonnage. On écrit autant d’équations qu’il y a de paramètres inconnus, en utilisant les moments de l’ordre $1,2,\ldots$, qui doivent être finis. Avec un paramètre on résout l’équation $E_\theta[X]=\bar x$, comme dans l’exemple uniforme. Avec deux paramètres on ajoute l’équation $E_\theta[X^2]=\widehat m_2$.

Le système peut avoir plusieurs solutions, ou une solution en dehors de l’espace de paramètres ; le deuxième exemple ci-dessous montre un cas de ce type.

La méthode donne un estimateur chaque fois que les moments de la distribution peuvent être écrits en termes de paramètres, et elle ne nécessite que des équations de résolution. La section «Support dépendant du paramètre» montre un cas où son estimation est inférieure à une valeur observée, et où le maximum de vraisemblance donne une meilleure estimation.
:::

:::esempio{titolo="Une moyenne avec deux interprétations"}
Pour un échantillon de loi de Poisson, $E_\lambda[X]=\lambda$. La méthode des moments donne donc $\widehat\lambda=\bar X$. Pour un échantillon exponentiel avec la vitesse $\lambda>0$, au lieu de $E_\lambda[X]=\dfrac1\lambda$ (chapitre 6), on obtient donc $\widehat\lambda=\dfrac{1}{\bar X}$ pour $\bar X>0$. Si la moyenne observée est $4$ dans les deux cas, les estimations sont $4$ et $\dfrac14$. L’équation pour résoudre les changements avec la distribution, parce que la moyenne de la distribution est $\lambda$ dans le premier cas et $\dfrac1\lambda$ dans le second. Dans le modèle exponentiel $\dfrac1\lambda$ est la durée moyenne, donc si la moyenne est exprimée en minutes, la vitesse $\lambda$ est exprimée en $\mathrm{min}^{-1}$, c’est-à-dire par minute.
:::

:::esempio{titolo="Deux moments pour la moyenne et la variance"}
Pour une loi normale $N(\mu,\sigma^2)$ avec les deux paramètres inconnus, $E[X]=\mu$ et $E[X^2]=\operatorname{Var}(X)+E[X]^2=\sigma^2+\mu^2$. La première équation donne $\widehat\mu=\bar X$. Substituer dans la seconde donne
$$
\widehat{\sigma^2}=\frac{1}{n}\sum_{i=1}^n X_i^2-\bar X^2
=\frac{1}{n}\sum_{i=1}^n (X_i-\bar X)^2.
$$
La deuxième égalité est vérifiée en élargissant le carré : $\dfrac1n\sum_i(X_i-\bar X)^2=\dfrac1n\sum_iX_i^2-2\bar X\cdot\bar X+\bar X^2=\dfrac1n\sum_iX_i^2-\bar X^2$. Pour les données $1,3,5$, $\widehat\mu=3$ et $\widehat{\sigma^2}=\dfrac{1+9+25}{3}-9=\dfrac{35}{3}-9=\dfrac83$.

L’estimateur obtenu se divise par $n$, donc il coïncide avec l’estimateur $V_n$ du théorème sur la variance de l’échantillon et a biais $-\dfrac{\sigma^2}{n}$. Le modèle normal nécessite également $\sigma^2>0$. Avec toutes les données égales, par exemple $2,2,2$, on obtient $\widehat{\sigma^2}=0$, qui n’appartient pas à l’espace de paramètres, donc le système n’a pas de solution admissible.
:::

## Vraisemblance et maximisation

:::definizione{#verosimiglianza titolo="Vraisemblance et log-vraisemblance"}
Deux ampoules du même type, les années $1$ et $3$. Supposons que la durée de vie a une loi exponentielle avec le taux $\lambda$, avec la densité $\lambda e^{-\lambda x}$ pour $x>0$ (chapitre 6). Les deux durées de vie sont indépendantes, de sorte que la densité conjointe évaluée aux données est le produit des densités (chapitre 7) :
$$
\lambda e^{-\lambda\cdot1}\cdot\lambda e^{-\lambda\cdot3}=\lambda^2e^{-4\lambda}.
$$
Avec $\lambda=\dfrac12$ cette quantité est égale à $\dfrac{e^{-2}}{4}\approx0.034$, avec $\lambda=1$ elle est égale à $e^{-4}\approx0.018$. Les données observées ont donc une densité environ $1.8$ fois plus grande si $\lambda=\dfrac12$ que si $\lambda=1$.

Pour les observations fixes $x_1,\ldots,x_n$, la **vraisemblance** est la fonction qui attribue à chaque valeur $\theta$ du paramètre la densité conjointe évaluée aux données, ou la masse conjointe dans le cas discret. Pour un échantillon indépendant avec une densité commune $f_\theta$, ou avec une masse commune indiquée de la même manière,
$$
L(\theta;x_1,\ldots,x_n)=\prod_{i=1}^n f_\theta(x_i).
$$
Dans l’exemple $L(\lambda)=\lambda^2e^{-4\lambda}$ de l’ampoule et avec des durées de vie $n$ de la somme $s$, on obtient $L(\lambda)=\lambda^ne^{-\lambda s}$.

Un **estimation du maximum de vraisemblance** est un point de l’espace de paramètres où $L$ atteint sa plus grande valeur. Lorsque $L$ est strictement positive, on considère la log-vraisemblance $\ell(\theta)=\log L(\theta)$. Le logarithme est strictement croissante, donc $L$ et $\ell$ ont leur maximum aux mêmes points. Le logarithme transforme également le produit en une somme, et la dérivée d’une somme est calculée terme par terme. Dans l’exemple $\ell(\lambda)=2\log\lambda-4\lambda$ ; le maximum est à $\lambda=\dfrac12$, comme le montre le calcul de l’exemple «Estimation d’un taux exponentiel».

La méthode peut être utilisée dans chaque modèle dont la densité ou la masse peuvent être notées. La section suivante l’applique aux modèles Bernoulli, exponentiel, Poisson et normal.
:::

:::osservazione
Une constante additive dans la log-probabilité qui ne dépend pas du paramètre laisse les points maximaux inchangés, car elle déplace toutes les valeurs de $\ell$ de la même quantité et laisse inchangé la différence entre les valeurs à deux points. Par exemple, pour $K$ binomial avec la taille connue $n$, l’observation $K=k$ place le coefficient $\binom nk$ dans la probabilité. Avec $n=10$ et $k=3$, le coefficient est $\binom{10}{3}=120$ et ajoute $\log120$ à chaque valeur de $\ell$. Comme le coefficient dépend des données et de $n$, mais pas de $p$, l’optimisation est effectuée avec les termes $k\log p$ et $(n-k)\log(1-p)$ seuls.
:::

:::attenzione
L’équation $\ell'(\theta)=0$ trouve les points maximaux qui se trouvent dans l’intérieur de l’espace du paramètre et à laquelle $\ell$ est différentiable. Le maximum peut se trouver à un point d’arrêt de l’espace de paramètre, ou ne pas exister.

Pour $L(\theta)=\theta^3$ avec $\Theta=[0,1]$, la dérivée $3\theta^2$ est positif pour $0<\theta<1$, donc il ne disparaît pas à l’intérieur, et le maximum est au point final $\theta=1$, où $L$ est égal à $1$. Avec $\Theta=(0,1)$ la fonction approche $1$ comme $\theta\to1$ sans atteindre cette valeur, donc elle n’a pas de maximum.
:::

:::osservazione
La probabilité est une fonction de $\theta$ calculée avec les données fixées, et son intégrale par rapport à $\theta$ peut différer de $1$. Pour les ampoules $\int_0^{+\infty}\lambda^2e^{-4\lambda}\,d\lambda=\dfrac{2}{4^3}=\dfrac{1}{32}$. Par conséquent, la valeur $L\!\left(\dfrac12\right)\approx0.034$ n’est pas la probabilité que $\lambda$ soit égale à $\dfrac12$, et la probabilité sert seulement à comparer les valeurs du paramètre entre elles.
:::

:::esempio{titolo="Comparaison des valeurs de paramètres discrets"}
Ne prenez en compte que les probabilités de succès $\dfrac14$ et $\dfrac12$. Dans trois procès indépendants de Bernoulli, on observe, dans l’ordre, deux succès et un échec. Dans ce modèle, l’espace de paramètres contient deux points, de sorte que les deux valeurs de probabilité sont comparées.

$$
L\!\left(\frac14\right)=\left(\frac14\right)^2\frac34=\frac{3}{64},
\qquad
L\!\left(\frac12\right)=\left(\frac12\right)^3=\frac18 .
$$

Comme $\dfrac18=\dfrac{8}{64}>\dfrac{3}{64}$, la valeur du maximum de vraisemblance est $\dfrac12$. Si seulement le nombre de réussites était observé, chacune des deux valeurs serait multipliée par $3$, le nombre de séquences ayant obtenu deux succès dans trois essais. La comparaison resterait la même.

Si le modèle permettait chaque $p\in[0,1]$, le maximum serait plutôt à $\dfrac23$, la proportion de succès observée.

::grafico{curve="t,t*t*(1-t),0,1" xmin=-0.1 xmax=1.12 ymin=-0.02 ymax=0.19 nomi="p,L" punti="0.25,0.046875,pieno;0.5,0.125,pieno;0.666667,0.148148,vuoto" segmenti="0.25,0,0.25,0.046875;0.5,0,0.5,0.125;0.666667,0,0.666667,0.148148" etichette="0.21,-0.012,¼;0.47,-0.012,½;0.64,-0.012,⅔" legenda="L(p)=p^2(1-p)" titolo="Probabilité pour les données observées. Aux valeurs admissibles, il est égal à $\dfrac{3}{64}$ à $\dfrac14$ et à $\dfrac18$ à $\dfrac12$. Sur l’ensemble de $[0,1]$ son maximum $\dfrac{4}{27}$ se produit à $\dfrac23$."}
:::

:::osservazione{#invarianza-mle titolo="Estimation après reparamétérisation"}
Le modèle exponentiel peut être écrit en termes de taux $\lambda$ ou de durée moyenne $\eta=\dfrac1\lambda$, où $\eta$ est lu eta. Si le maximum de vraisemblance de la vitesse est de $\dfrac14$ par minute, celle de la durée moyenne est de $4$ minutes.

Pour un modèle général, laissez $\eta=g(\theta)$ être un nouveau paramètre, avec $g$ un contre un, c’est-à-dire que chaque valeur admissible de $\eta$ correspond à une seule et même valeur de $\theta$. La probabilité en fonction de $\eta$ est $L(g^{-1}(\eta))$, donc au point $\eta=g(\theta)$, elle prend la même valeur que $L$ prend à $\theta$. Par conséquent, si le maximum de $\theta$ est à $\widehat\theta$, le maximum de $\eta$ est à $g(\widehat\theta)$.

L’absence de biais, qui dépend de l’espérance, est au contraire vérifiée séparément pour chaque paramètre. Dans le modèle exponentiel $\bar X$ est un estimateur non biaisé de $\eta=\dfrac1\lambda$, tandis que $\dfrac1{\bar X}$ a un biais positif en tant qu’estimateur de $\lambda$ (remarquez «Bias lors de l’estimation d’un taux exponentiel»).
:::

## Maximum de vraisemblance dans les modèles usuels

::::teorema{#mle-bernoulli titolo="Maximum de vraisemblance pour des épreuves de Bernoulli"}
Soit $x_1,\ldots,x_n$ des observations d’essais Bernoulli indépendants avec le paramètre $p\in[0,1]$. Avec $k=\sum_i x_i$, le nombre de réussites, l’estimation du maximum de vraisemblance est $\widehat p=\dfrac{k}{n}$, la proportion de réussites dans l’échantillon. Avec $20$ articles inspectés et $3$ défectueux, $\widehat p=\dfrac{3}{20}=0.15$.

:::dimostrazione
La vraisemblance vaut $L(p)=p^k(1-p)^{n-k}$. Si $0<k<n$, pour $0<p<1$, la probabilité log-hood est $\ell(p)=k\log p+(n-k)\log(1-p)$ et a dérivée
$$
\ell'(p)=\frac{k}{p}-\frac{n-k}{1-p}
=\frac{k-np}{p(1-p)}.
$$
Le dénominateur est positif, donc la dérivée est positif pour $p<\dfrac{k}{n}$ et négatif pour $p>\dfrac{k}{n}$. Aux paramètres, la probabilité est zéro, car $p^k=0$ à $p=0$ lorsque $k>0$ et $(1-p)^{n-k}=0$ à $p=1$ lorsque $n-k>0$. Le maximum est donc de $\dfrac kn$. Si $k=0$, la probabilité est $(1-p)^n$, ce qui diminue, et le maximum est à $0$. Si $k=n$, c’est $p^n$, ce qui augmente, et le maximum est à $1$.
:::
::::

:::esempio{titolo="Estimer le paramètre d’une loi exponentielle"}
Pour des observations exponentielles indépendantes avec la vitesse $\lambda>0$, laissez $s=\sum_i x_i$ et supposez $s>0$. La probabilité est $L(\lambda)=\lambda^ne^{-\lambda s}$, donc la probabilité log-hood est $\ell(\lambda)=n\log\lambda-\lambda s$ et sa dérivée est $\ell'(\lambda)=\dfrac{n}{\lambda}-s$. Le seul zéro est $\widehat\lambda=\dfrac ns$, et la dérivée est positif avant ce point et négatif après, donc $\dfrac ns$ est le maximum. Pour les temps $2,3,7$ minutes, $s=12$ et $\widehat\lambda=\dfrac{3}{12}=\dfrac14\,\mathrm{min}^{-1}$. L’estimation $\dfrac14$ est la réciproque de la moyenne observée $4$, donc elle coïncide avec l’estimation de la méthode de mouvements de l’exemple «Une moyenne avec deux interprétations».

::grafico{f="3*log(x)-12*x" xmin=-0.06 xmax=0.9 ymin=-12.5 ymax=1.3 nomi="λ,ℓ" punti="0.25,-7.1589,pieno" segmenti="0.25,0,0.25,-7.1589" etichette="0.27,0.6,¼" legenda="\ell(\lambda)=3\log\lambda-12\lambda" titolo="Probabilité de log pour les temps observés de $2$, $3$ et $7$ minutes. Son maximum se situe à $\lambda=\dfrac14$ et équivaut à $3\log\dfrac14-3\approx-7.16$."}
:::

:::osservazione{#mle-poisson titolo="Estimer l’intensité d’un processus de Poisson"}
Pour les observations de Poisson indépendantes avec le paramètre $\lambda\ge0$, le produit des masses est
$$
L(\lambda)=\frac{e^{-n\lambda}\lambda^{s}}{\prod_i x_i!},
\qquad s=\sum_i x_i.
$$
Le chapitre 5 définit la loi de Poisson pour $\lambda>0$. Ici, $\lambda=0$ est également autorisé ; il correspond à une variable égale à $0$ avec probabilité $1$, et cette distribution est appelée dégénérée.

Si $s>0$, pour $\lambda>0$, nous avons $\ell'(\lambda)=\dfrac{s}{\lambda}-n$. La dérivée est positif pour $\lambda<\dfrac{s}{n}$ et négatif pour $\lambda>\dfrac{s}{n}$, donc l’estimation est $\dfrac{s}{n}=\bar x$. Avec les nombres $1,0,2,1,1$, $s=5$ et $\widehat\lambda=\dfrac55=1$.

Si $s=0$, c’est-à-dire si tous les nombres sont nuls, le produit est égal à $e^{-n\lambda}$, ce qui diminue dans $\lambda$. Si $\lambda=0$ est autorisé, le maximum est à $\lambda=0$. Si le modèle nécessite $\lambda>0$, la probabilité approche $1$ comme $\lambda\to0^+$ sans atteindre cette valeur, donc il n’a pas de maximum.
:::

:::osservazione{#correzione-tasso titolo="Biais de l’estimateur du paramètre d’une loi exponentielle"}
La distribution gamma avec la forme $n$ et la vitesse $\lambda$ (chapitre 6) a la densité $\dfrac{\lambda^n}{\Gamma(n)}a^{n-1}e^{-\lambda a}$ pour $a>0$. Pour $n$, $\Gamma(n)=(n-1)!$, entiers, parce que $\Gamma(1)=1$ et $\Gamma(k+1)=k\Gamma(k)$. La somme $A=\sum_iX_i$ des temps exponentiels indépendants de $n$ avec la vitesse $\lambda$ a cette distribution (chapitre 8), de sorte que sa densité est
$$
f_A(a)=\frac{\lambda^n a^{n-1}e^{-\lambda a}}{(n-1)!},\qquad a>0.
$$
Pour $n>1$, l’espérance de $\dfrac1A$ est obtenue en intégrant $\dfrac1a f_A(a)$. Comme $(n-1)!=(n-1)\cdot(n-2)!$,
$$
E\left[\frac1A\right]=\int_0^{+\infty}\frac{\lambda^n a^{n-2}e^{-\lambda a}}{(n-1)!}\,da=\frac{\lambda}{n-1}\int_0^{+\infty}\frac{\lambda^{n-1}a^{n-2}e^{-\lambda a}}{(n-2)!}\,da=\frac{\lambda}{n-1}.
$$
La dernière intégrale est égale à $1$, car elle est l’intégrale de la densité gamma avec la forme $n-1$ et la vitesse $\lambda$.

L’estimateur du maximum de vraisemblance $\dfrac nA$ a donc une espérance $\dfrac{n}{n-1}\lambda$ et un biais positif $\dfrac{\lambda}{n-1}$. Par exemple, avec $n=4$ et $\lambda=3$, l’espérance est $\dfrac43\cdot3=4$ et le biais est $1$. L’estimateur $\dfrac{n-1}{A}$ a plutôt l’espérance $\lambda$, donc il est sans biais. Pour les temps $2,3,7$ minutes, l’estimation du maximum de vraisemblance est $\dfrac{3}{12}=\dfrac14$, alors que l’estimation non biaisée est $\dfrac{2}{12}=\dfrac16$ par minute.
:::

:::osservazione{#mle-normale titolo="Moyenne et variance dans le modèle gaussien"}
Pour un échantillon normal indépendant avec la moyenne $\mu$ et la variance $v=\sigma^2>0$, le logarithme du produit des densités est
$$
\ell(\mu,v)=-\frac n2\log(2\pi v)-\frac{1}{2v}\sum_{i=1}^n(x_i-\mu)^2 .
$$
La probabilité de log dépend de $\mu$ uniquement par $\sum_i(x_i-\mu)^2$, avec un signe négatif. Élargir le carré et utiliser $\sum_i(x_i-\bar x)=0$ donne
$$
\sum_{i=1}^n(x_i-\mu)^2
=\sum_{i=1}^n(x_i-\bar x)^2+n(\bar x-\mu)^2,
$$
qui est le plus petit pour $\mu=\bar x$. Pour la variance fixe, le maximum en $\mu$ est donc $\widehat\mu=\bar x$.

Si la variance est également estimée, remplacer $\mu=\bar x$. La lecture $d$ indique la somme des écarts carrés par rapport à $\bar x$ donne
$$
\ell'(v)=-\frac{n}{2v}+\frac{d}{2v^2}
=\frac{d-nv}{2v^2}.
$$
Pour $d>0$, la dérivée est positif pour $v<\dfrac dn$ et négatif pour $v>\dfrac dn$, donc le maximum est à $v=\dfrac dn$. Le diviseur est $n$, donc l’estimation coïncide avec la variance descriptive du chapitre 2 et non avec $s^2$. Pour les données $1,3,5$, $\widehat\mu=3$ et $\widehat v=\dfrac83$, les mêmes valeurs que la méthode des moments. Si la moyenne est connue, la somme des carrés est calculée à partir de la moyenne connue et le diviseur reste $n$.

Si $d=0$, c’est-à-dire si toutes les données sont égales, la probabilité log-lihood grandit sans lien comme $v\to0^+$. Comme $v=0$ n’est pas autorisé dans le modèle normal, dans ce cas, il n’y a pas de maximum.
:::

## Support dépendant du paramètre

:::esempio{#uniforme titolo="Estimer la borne d’une loi uniforme"}
Deux numéros tirés indépendamment d’une loi uniforme sur $[0,\theta]$, avec $\theta>0$ inconnu, sont $x_1=1$ et $x_2=2$. L’ensemble de valeurs où la densité est positive est appelé le support, et ici c’est l’intervalle $[0,\theta]$. Le chapitre 6 définit la densité de $U(0,\theta)$ comme $\dfrac1\theta$ sur $(0,\theta)$. Ici, il est pris égal à $\dfrac1\theta$ également aux paramètres $0$ et $\theta$, et zéro ailleurs. Changer la valeur d’une densité à un seul point ne change aucune probabilité, car la probabilité d’un seul point est zéro (chapitre 6, probabilité à un point).

Si $\theta<2$, l’observation $2$ se trouve en dehors du support, sa densité est nulle, et donc $L(\theta)=0$. Si $\theta\ge2$, les deux observations se trouvent dans $[0,\theta]$ et $L(\theta)=\dfrac1\theta\cdot\dfrac1\theta=\theta^{-2}$. Le point $(2,0)$ est exclu de la branche gauche, tandis que le point $(2,\dfrac14)$ est inclus dans la branche droite. Le saut se produit à $\theta=2$, la première valeur pour laquelle l’observation $2$ appartient à $[0,\theta]$.

Avec les observations de $n$, laissez $x_1,\ldots,x_n$ être des observations indépendantes de $U(0,\theta)$, avec des données non négatives et des valeurs maximales de $m>0$. Les valeurs $\theta<m$ ont la probabilité zéro, alors que pour $\theta\ge m$ on a $L(\theta)=\theta^{-n}$. La fonction est décroissante stricte pour $\theta\ge m$, donc le maximum est à $\widehat\theta=m$.

Le même contrôle, observation par observation, est nécessaire lorsque le support se déplace avec $\theta$, comme dans l’exemple «Un intervalle de maximisateurs» à la fin de cette section.

::grafico{curve="t,0,0.1,2;t,1/(t*t),2,5.3" xmin=-0.35 xmax=5.5 ymin=-0.075 ymax=0.39 punti="2,0,vuoto;2,0.25,pieno" segmenti="2,0,2,0.25" nomi="θ,L" legenda="L(\theta)=0;L(\theta)=\theta^{-2}" titolo="Pour les observations 1 et 2, L atteint son maximum à la borne θ = 2."}
:::

::::teorema{#massimo-corretto titolo="Corriger le maximum de l’échantillon dans le cas d’une loi uniforme"}
Avec quatre observations de $U(0,10)$ l’échantillon maximum ne dépasse jamais $10$, donc en moyenne il reste en dessous de $10$ ; son attente est $8$. L’estimation du maximum de vraisemblance $m$ est donc biaisée, et le théorème donne le facteur qui le corrige.

Pour un échantillon indépendant de la taille $n$ de $U(0,\theta)$, le maximum $M=\max_i X_i$ est attendu $E[M]=\dfrac{n}{n+1}\theta$. L’estimateur $\dfrac{n+1}{n}M$ est donc sans biais pour $\theta$.

La méthode de rotation des valeurs $2\bar x$ provient plutôt de la moyenne théorique $\dfrac{\theta}{2}$. La règle non biaisée utilise seulement la plus grande observation, tandis que l’estimation de la méthode de mouvement utilise la moyenne de toutes les données. Pour les données $2,3,9$ la première donne $\dfrac43\cdot9=12$, la seconde $2\cdot\dfrac{14}{3}=\dfrac{28}{3}\approx9.33$.

::grafico{curve="t,4*t^3/10000,0,10" xmin=-0.8 xmax=12 ymin=-0.04 ymax=0.46 nomi="m,y" segmenti="10,0,10,0.4;8,0,8,0.2048" punti="8,0.2048,pieno;10,0.4,pieno" etichette="7.3,0.25,E[M] = 8" legenda="f_M(m)=\dfrac{4m^3}{10^4}" titolo="Densité du maximum de quatre observations de $U(0,10)$. Il est concentré près du paramètre $10$, mais son attente est $\dfrac45\cdot10=8$."}

:::dimostrazione
L’événement $\{M\le m\}$ coïncide avec l’événement selon lequel toutes les observations sont inférieures ou égales à $m$. Pour $0\le m\le\theta$ chaque observation est au plus $m$ avec la probabilité $\dfrac m\theta$, et par indépendance les probabilités $n$ se multiplient. On obtient
$$
P_\theta(M\le m)=\left(\frac{m}{\theta}\right)^n .
$$
La densité de $M$ est la dérivée de la fonction de distribution (chapitre 6), donc pour $0<m<\theta$, elle est égale à $\dfrac{nm^{n-1}}{\theta^n}$. Par conséquent
$$
E[M]=\int_0^\theta m\cdot\frac{nm^{n-1}}{\theta^n}\,\mathrm dm=\frac{n}{\theta^n}\int_0^\theta m^n\,\mathrm dm
=\frac{n}{\theta^n}\cdot\frac{\theta^{n+1}}{n+1}=\frac{n}{n+1}\theta .
$$
Multiplier par $\dfrac{n+1}{n}$ donne un estimateur avec l’espérance $\theta$. Par exemple, avec quatre observations, le facteur est $\dfrac54$, et un maximum observé de $8$ donne une estimation de $10$. Le facteur $\dfrac{n+1}{n}$ approche un lorsque $n$ augmente, car la probabilité d’observer au moins une valeur près du paramètre augmente avec le nombre d’observations indépendantes ; avec $n=20$, le facteur est $1.05$.
:::
::::

:::attenzione
L’estimation de la méthode des mouvements peut donner un paramètre inférieur à une valeur observée. Pour les données $1,1,7$, $\bar x=3$ et donc $2\bar x=6$, alors que l’observation $7$ nécessite un paramètre au moins égal à $7$. La méthode des moments ne nécessite que la moyenne de la distribution, $\dfrac\theta2$, pour égaler la moyenne observée, et elle ne vérifie pas que chaque observation se trouve dans $[0,\theta]$. Dans le maximum de vraisemblance, chaque $\theta<7$ a la probabilité zéro, donc l’estimation est $7$.
:::

:::esempio{titolo="Un intervalle de valeurs maximisant la vraisemblance"}
Pour le modèle $U(\theta,\theta+2)$, utilisez la densité $\dfrac12$ sur l’intervalle fermé $[\theta,\theta+2]$, qui est le support. En dénotant par $a$ le minimum observé et par $b$ le maximum observé, toutes les observations se trouvent dans le support exactement quand
$$
\begin{cases}
\theta\le a,\\
\theta+2\ge b.
\end{cases}
$$
Les valeurs de $\theta$ qui satisfont aux deux conditions forment l’intervalle $[b-2,a]$, qui n’est pas vide lorsque $b-a\le2$. Sur cet intervalle, la densité conjointe est constante, car chaque observation contribue au même facteur $\dfrac12$. Pour les données $3$ et $4$, $[b-2,a]=[2,3]$, toutes les valeurs de $2$ à $3$ inclus les paramètres d’évaluation maximisent la probabilité. Dans ce modèle, l’estimation du maximum de vraisemblance n’est pas unique, car chaque $\theta\in[2,3]$ est une estimation. Si au lieu de $b-a>2$, aucune valeur de $\theta$ ne place toutes les données dans le support, et la probabilité est zéro pour chaque $\theta$.
:::

## Convergence et efficacité

:::definizione{#consistenza titolo="Convergence en probabilité d’un estimateur"}
Pour les essais de Bernoulli avec $p=0.4$, la fréquence relative des succès des essais $\bar X_n$ sur $n$ diffère de $0.4$ par au moins $0.1$ avec probabilité au plus $\dfrac{0.4\cdot0.6}{n\cdot0.1^2}$, par l’inégalité de Chebyshev (chapitre 8). La limite est égale à $0.24$ pour $n=100$ et $0.06$ pour $n=400$, et elle tend vers zéro à mesure que $n$ grandit.

Une séquence d’estimateurs $T_n$, une pour chaque taille d’échantillon $n$, est **cohérente** pour $\theta$ si elle converge en probabilité au paramètre (chapitre 8, loi des grands nombres), c’est-à-dire si pour chaque $\varepsilon>0$ et chaque $\theta\in\Theta$
$$
\lim_{n\to\infty}P_\theta(|T_n-\theta|>\varepsilon)=0.
$$
Le symbole $P_\theta$ indique une probabilité calculée en supposant que $\theta$ est la valeur réelle du paramètre, comme $E_\theta$. L’événement $\{|T_n-\theta|>\varepsilon\}$ contient les échantillons dans lesquels l’erreur de l’estimation dépasse le seuil $\varepsilon$.

Un estimateur cohérent donne, avec une quantité suffisante de données, une estimation dans $\varepsilon$ du paramètre avec une probabilité proche de $1$. L’absence de biais concerne l’espérance de l’estimateur pour une taille d’échantillon fixée. Les deux exemples à la fin de cette section montrent un estimateur qui est biaisé et cohérent et un qui est sans biais et non cohérent.
:::

:::teorema{#consistenza-mse titolo="Erreur quadratique moyenne et convergence"}
Si $MSE_\theta(T_n)\to 0$ pour chaque $\theta\in\Theta$, alors $T_n$ est cohérent.

L’inégalité de Markov (chapitre 8) indique que si $Y\ge0$ a une espérance finie et $a>0$, alors $P(Y\ge a)\le\dfrac{E[Y]}{a}$. Appliquée à $Y=(T_n-\theta)^2$ avec $a=\varepsilon^2$, puisque l’événement $\{|T_n-\theta|>\varepsilon\}$ est contenu dans $\{(T_n-\theta)^2\ge\varepsilon^2\}$, elle donne
$$
P_\theta(|T_n-\theta|>\varepsilon)
\le \frac{MSE_\theta(T_n)}{\varepsilon^2}.
$$
Le côté droit a tendance à zéro, donc le côté gauche aussi. Comme $MSE_\theta(T_n)=\operatorname{Var}_\theta(T_n)+b_\theta(T_n)^2$, la condition est maintenue lorsque le biais et la variance ont tous deux tendance à zéro. Pour la moyenne d’un échantillon indépendant avec variance finie, l’erreur quadratique moyenne est $\dfrac{\sigma^2}{n}$ et tend vers zéro. Avec $\sigma^2=9$, $\varepsilon=0.5$ et $n=100$, la liaison est égale à $\dfrac{9}{100\cdot0.25}=0.36$.
:::

:::esempio{titolo="Un estimateur peut être à la fois biaisé et convergent"}
Le $M_n$ maximum d’un échantillon de $U(0,\theta)$ a une espérance $\dfrac{n}{n+1}\theta$, donc il est biaisé pour chaque $n$. Chaque observation se trouve dans $[0,\theta]$, donc $M_n\le\theta$, et l’erreur $|M_n-\theta|$ dépasse $\varepsilon$ seulement lorsque $M_n<\theta-\varepsilon$. Pour $0<\varepsilon<\theta$, utiliser $P_\theta(M_n\le m)=\left(\dfrac m\theta\right)^n$ avec $m=\theta-\varepsilon$,
$$
P_\theta(|M_n-\theta|>\varepsilon)
=P_\theta(M_n<\theta-\varepsilon)
=\left(1-\frac{\varepsilon}{\theta}\right)^n.
$$
La base se situe entre zéro et un, donc la puissance tend vers zéro. Pour $\varepsilon\ge\theta$, la probabilité est déjà zéro. L’échantillon maximal est donc cohérent même sans correction.

::grafico{xmin=-0.8 xmax=21.5 ymin=-0.08 ymax=1.1 nomi="n,P" punti="1,0.9;2,0.81;3,0.729;4,0.6561;5,0.5905;6,0.5314;7,0.4783;8,0.4305;9,0.3874;10,0.3487;11,0.3138;12,0.2824;13,0.2542;14,0.2288;15,0.2059;16,0.1853;17,0.1668;18,0.1501;19,0.1351;20,0.1216" titolo="Valeurs de $\left(1-\dfrac{\varepsilon}{\theta}\right)^n$ avec $\dfrac{\varepsilon}{\theta}=\dfrac{1}{10}$ pour $n$ allant de $1$ à $20$. Pour $n=20$, la probabilité d’une erreur supérieure à $\varepsilon$ est d’environ $0.12$."}
:::

:::attenzione
Considérer un échantillon d’une population avec une variance positive et l’estimateur $T_n=X_1$, qui utilise seulement la première observation quel que soit $n$. Il est sans biais pour la moyenne, parce que $E[X_1]=\mu$. La distribution de $X_1$, cependant, ne change pas avec la croissance de $n$. Si, par exemple, la population est normale avec l’écart type $\sigma=1$, alors $P(|X_1-\mu|>1)\approx0.32$ pour chaque $n$, et cette probabilité n’a pas tendance à zéro. L’estimateur est donc sans biais à chaque taille d’échantillon, mais pas cohérent.
:::

:::osservazione{#efficienza titolo="Comparer la précision dans les mêmes conditions"}
Pour deux observations indépendantes avec la même moyenne et la même variance $\sigma^2>0$, considérer $T=\dfrac{X_1+X_2}{2}$ et $U=\dfrac{3X_1+X_2}{4}$. Les poids des deux combinaisons se résument à une, de sorte que les deux estimateurs sont sans biais pour la moyenne. Selon la formule de la variance d’une combinaison linéaire de variables indépendantes (chapitre 7), les variances sont
$$
\operatorname{Var}(T)=\frac{1+1}{4}\sigma^2=\frac{\sigma^2}{2},\qquad
\operatorname{Var}(U)=\frac{9+1}{16}\sigma^2=\frac{5\sigma^2}{8}.
$$
La moyenne $T$ est plus précise avec les mêmes données, car sa variance est plus faible.

Pour deux estimateurs non biaisés du même paramètre, dans le même modèle et avec la même taille d’échantillon, l’**efficacité relative** de $T$ par rapport à $U$ est le rapport des variances $\dfrac{\operatorname{Var}(U)}{\operatorname{Var}(T)}$. Ici, il est égal à $\dfrac{5}{8}\cdot2=\dfrac54$, donc $T$ est plus efficace que $U$. Si les deux observations ne sont pas indépendantes, la variance contient également le terme de covariance (chapitre 7).

Si l’un des deux estimateurs est biaisé, les erreurs carrées moyennes sont comparées, puisqu’elles incluent également le biais, comme dans l’exemple suivant.
:::

:::esempio{titolo="La comparaison peut dépendre de la valeur du paramètre"}
Soit $X$ une mesure avec la moyenne $\theta$ et la variance $1$. Comparer $T=X$ et $U=\dfrac X2$. Pour $T$, l’erreur au carré moyen est $1$. Pour $U$, la variance est $\dfrac14$ et le biais est $\dfrac\theta2-\theta=-\dfrac{\theta}{2}$, donc $MSE_\theta(U)=\dfrac14+\dfrac{\theta^2}{4}=\dfrac{1+\theta^2}{4}$. Pour $\theta=0$, la deuxième règle a l’erreur au carré moyen $\dfrac14$, alors que pour $\theta=2$, elle a l’erreur au carré moyen $\dfrac54$. L’estimateur $U$ réduit de moitié la mesure, donc il a une variance plus faible que $T$ pour chaque $\theta$, mais il a un biais qui augmente avec $|\theta|$. On a $\dfrac{1+\theta^2}{4}<1$ exactement quand $\theta^2<3$, donc $U$ a la plus petite erreur pour $|\theta|<\sqrt3$ et la plus grande erreur pour $|\theta|>\sqrt3$.

::grafico{f="1;(1+x^2)/4" xmin=-3.1 xmax=3.1 ymin=-0.25 ymax=2.9 nomi="θ,R" punti="-1.73205,1;1.73205,1;0,0.25;2,1.25" segmenti="-1.73205,0,-1.73205,1;1.73205,0,1.73205,1" legenda="MSE_\theta(T);MSE_\theta(U)" titolo="Près de zéro, la courbe pour U se trouve sous la ligne pour T. Les deux erreurs quadratiques moyennes coïncident pour θ égal à −√3 ou à √3."}
:::
