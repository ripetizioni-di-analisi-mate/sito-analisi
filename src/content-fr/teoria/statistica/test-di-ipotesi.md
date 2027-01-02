---
titolo: "Tests d’hypothèses, puissance et tests du khi-deux"
sommario: "Formuler les hypothèses, prendre une décision statistique et déterminer la puissance d’un test. Effectuer des tests sur les moyennes, les proportions et les variances et analyser des tableaux d’effectifs."
---

Une entreprise affirme que ses composants durent en moyenne au moins $100$ heures. Un essai portant sur $16$ composants donne une durée de vie moyenne de $96$ heures et un écart type d’échantillon de $8$ heures. L’écart de $4$ heures peut indiquer que l’affirmation est fausse. Il peut aussi s’expliquer par le choix aléatoire des composants, car un autre échantillon aurait donné une autre moyenne. Un test d’hypothèse est une règle fixée avant l’examen des données qui permet de décider si celles-ci contredisent l’affirmation. On construit cette règle de façon que la probabilité de rejeter une affirmation vraie soit faible, par exemple $0.05$. Avec ces données, on rejette l’affirmation, comme le montre le calcul de la section sur le test d’une moyenne.

Ce chapitre calcule le seuil de décision (par exemple « rejeter l’affirmation si la moyenne d’échantillon ne dépasse pas $96.49$ heures »), les probabilités de décision erronée et la valeur p, c’est-à-dire la probabilité, si l’affirmation est vraie, d’obtenir un résultat au moins aussi extrême que celui observé. Les tests portent sur une moyenne, une proportion comme celle des articles défectueux, la comparaison de deux groupes, une variance et des tableaux d’effectifs.

Le chapitre appartient à l’inférence statistique (chapitres 8 à 12). Il utilise la distribution de la moyenne de l’échantillon du chapitre 8, les lois normales, khi-deux et de Student du chapitre 6, ainsi que les statistiques des intervalles de confiance du chapitre 10; la dernière section montre qu’un intervalle de confiance est l’ensemble de valeurs qu’un test ne rejette pas. Au chapitre 12, la même procédure détermine si la pente d’une droite de régression diffère de zéro.

## Hypothèses et règles de décision

:::definizione{#ipotesi titolo="Hypothèse nulle et hypothèse alternative"}

Une société affirme que la durée moyenne de vie de ses composants est de $500$ heures. La durée de vie moyenne de tous les composants produits est un paramètre, désigné par $\mu$ (lisez mu), et la revendication indique que $\mu=500$. Avant de collecter des données, deux déclarations mutuellement exclusives concernant le paramètre sont écrites. L’**hypothèse nulle** $H_0$ est la déclaration testée, ici $H_0:\mu=500$. L’**hypothèse alternative** $H_1$ recueille les valeurs qui intéressent la question de recherche, ici $H_1:\mu\ne500$. L’essai utilise l’échantillon pour décider s’il faut rejeter $H_0$ en faveur de $H_1$.

Dans les symboles, laissez $\theta$ (lisez thêta) être le paramètre d’un modèle de probabilité. L’hypothèse nulle indique que $\theta$ appartient à un ensemble $\Theta_0$ (capital theta zéro), l’alternative qu’il appartient à un ensemble $\Theta_1$, et les deux ensembles sont disjoints. Dans l’exemple $\Theta_0=\{500\}$.

L’hypothèse nulle est appelée simple lorsqu’elle détermine une distribution unique pour l’échantillon, et composite lorsqu’elle permet plus d’une. Avec des durées normales de vie de l’écart type $\sigma=40$ connu, l’hypothèse $H_0:\mu=500$ fixe la distribution unique $N(500,40^2)$ et est simple. Avec $\sigma$ inconnu, le même $H_0$ permet la distribution $N(500,\sigma^2)$ pour chaque $\sigma>0$ et est composite. L’hypothèse $H_0:\mu\le500$ est également composite.

Compte tenu d’une valeur de référence $\mu_0$, il existe trois paires d’hypothèses pour une moyenne.

- Pour un départ dans les deux sens, $H_0:\mu=\mu_0$ et $H_1:\mu\ne\mu_0$.
- Pour établir une augmentation, $H_0:\mu\le\mu_0$ et $H_1:\mu>\mu_0$.
- Pour établir une diminution, $H_0:\mu\ge\mu_0$ et $H_1:\mu<\mu_0$.

La première alternative contient des valeurs des deux côtés de $\mu_0$ et est appelée **bilatéral** ; les deux autres sont appelées « recto verso ». Le test correspondant est appelé double face, à queue supérieure si $H_1:\mu>\mu_0$, et à queue inférieure si $H_1:\mu<\mu_0$. La paire choisie détermine de quel côté les résultats qui conduisent au rejet se trouvent.

Lorsque $H_0$ contient plusieurs valeurs, comme $H_0:\mu\le\mu_0$, la probabilité d’un rejet erroné doit être calculée pour chacune d’elles. La valeur nulle la plus proche de l’alternative, $\mu=\mu_0$, est appelée la limite de l’hypothèse nulle ; le bloc sur le niveau de signification montre que pour les tests à sens unique pour une moyenne le calcul à la limite suffit.

:::

:::definizione{#regione-critica titolo="Statistique de test et région de rejet"}

Pour tester $H_0:\mu\le50$ contre $H_1:\mu>50$ avec des observations $25$, une règle est de calculer la moyenne de l’échantillon $\bar X$ et de rejeter $H_0$ si $\bar X\ge53.29$ ; le nombre $53.29$ est dérivé dans la section suivante. Ici, $\bar X$ est la statistique de test, et les valeurs de $53.29$ vers le haut forment la région de rejet.

Un **statistique de test** $T$ est une fonction de l’échantillon. Substituer les données observées dans cette fonction donne la valeur $t_{\mathrm{obs}}$ (obs signifie observé). La **région de rejet**, également appelé la région critique, est le jeu de valeurs $C$ de $T$ pour lequel la règle rejette $H_0$. Il est construit à partir de la distribution de $T$ sous $H_0$, c’est-à-dire, lorsque $H_0$ est vrai, en plaçant dans $C$ les valeurs qui deviennent plus probables lorsque $H_1$ est vrai.

- Si de grandes valeurs de $T$ pointent à $H_1$, comme $\bar X$ le fait pour une augmentation de la moyenne, choisissez un seuil $c$ et rejetez lorsque $T\ge c$.
- Si de petites valeurs de $T$ pointent à $H_1$, comme $\bar X$ fait pour une diminution de la moyenne, rejeter lorsque $T\le c$.
- Si $T$ a une distribution symétrique environ zéro sous $H_0$ et que l’alternative est bidirectionnelle, rejeter lorsque $|T|\ge c$, c’est-à-dire lorsque $T\le-c$ ou $T\ge c$.

Dans les deux premiers cas, la région de rejet est une queue de la distribution ; dans le troisième cas, elle est constituée de deux queues. Une fois que $t_{\mathrm{obs}}$ est calculé, la décision consiste à vérifier si elle appartient à $C$.

:::

:::esempio{titolo="La question posée détermine le sens du test"}

Une durée de vie moyenne d’au moins $500$ heures satisfait aux exigences de conception. Si l’on cherche à établir que l’exigence n’est pas respectée, les hypothèses sont $H_0:\mu\ge500$ et $H_1:\mu<500$. On rejette l’hypothèse nulle pour les petites valeurs de la moyenne d’échantillon. Une moyenne d’échantillons de $510$ heures se trouve du côté opposé à celui qui conduirait au rejet, de sorte que la règle ne rejette pas $H_0$.

L’exigence détermine l’alternative, qui est fixée avant l’échantillonnage. Si chaque queue a une probabilité $0.05$ lorsque $H_0$ est vrai, quelqu’un qui choisit la queue après avoir vu le signe du résultat rejette chaque fois que le résultat tombe dans l’une ou l’autre queue. Cette personne rejette donc une hypothèse vraie avec la probabilité $0.05+0.05=0.10$, deux fois la valeur indiquée.

:::

## Erreurs et puissance

:::definizione{#errori titolo="Seuil de signification, erreur de deuxième espèce et puissance"}

La règle du bloc précédent rejette $H_0:\mu\le50$ si $\bar X\ge53.29$. Comme la décision est fondée sur un échantillon, elle peut être erronée de deux façons.

- Si $\mu=50$, de sorte que $H_0$ est vrai, un échantillon peut donner $\bar X\ge53.29$ et la règle rejette. Rejeter une hypothèse nulle est une **Erreur de type I**.
- Si $\mu=54$, de sorte que $H_1$ est vrai, un échantillon peut donner $\bar X<53.29$ et la règle ne rejette pas. Le fait de ne pas rejeter une fausse hypothèse nulle est une erreur de type II.

Pour chaque valeur $\theta$, la **fonction de puissance** $\pi(\theta)=P_\theta(T\in C)$ (lisez pi de theta) est la probabilité que la règle rejette $H_0$ lorsque le paramètre est égal à $\theta$. L’sous-script de $P_\theta$ identifie la distribution utilisée pour calculer la probabilité. Pour $\theta\in\Theta_0$, $\pi(\theta)$ est la probabilité d’une erreur de type I. Pour le rejet de $\theta\in\Theta_1$ est la décision correcte, et l’erreur de type II a la probabilité $\beta(\theta)=1-\pi(\theta)$ (bêta de theta). Avec $\sigma=10$ le théorème suivant donne $\pi(50)=0.05$, $\pi(54)\approx0.639$, et donc $\beta(54)\approx0.361$.

Un essai a **niveau de signification** $\alpha$ (lire l’alpha) si la probabilité d’erreur de type I ne dépasse pas $\alpha$ à une valeur quelconque de $H_0$ :
$$
\sup_{\theta\in\Theta_0}\pi(\theta)\le\alpha.
$$
Le symbole $\sup$, la borne supérieure, est le plus petit nombre que pas $\pi(\theta)$ avec $\theta\in\Theta_0$ dépasse ; lorsqu’il y a un maximum, la borne supérieure l’égale. Le niveau est fixé avant la collecte des données ; les exercices utilisent généralement $0.05$ et $0.01$. Si la probabilité maximale d’erreur de type I est strictement inférieure à $\alpha$, le test est appelé conservateur, comme le test pour un compte à la fin de cette section, qui au niveau $0.05$ a la probabilité maximale $0.03125$.

Si $H_0:\mu\le50$ contient plusieurs valeurs, le niveau doit être vérifié à toutes. Dans le test pour une moyenne, la probabilité de rejet augmente avec $\mu$, comme le montre le théorème suivant. À $\mu=48$, par exemple, il est d’environ $0.004$, inférieur à $\pi(50)=0.05$. Le maximum sur $H_0$ se produit donc à la limite $\mu=50$, et il suffit de calculer la probabilité de rejet là.

La probabilité $\beta(\theta)$ dépend de la valeur alternative $\theta$. Comme $\pi(52)\approx0.259$, pour une vraie moyenne de $52$, proche de la limite, la règle ne rejette pas dans environ $74$ échantillons sur $100$ ; pour une vraie moyenne de $58$, $\pi(58)\approx0.991$. De même, si à une valeur alternative donnée une procédure rejette dans les échantillons $84$ sur $100$ à long terme, sa puissance à cette valeur est $0.84$ et $\beta$ égale $0.16$. La puissance à une valeur de l’alternative est donc la probabilité de rejeter $H_0$ lorsque la vraie moyenne est cette valeur ; la remarque sur la taille de l’échantillon choisit $n$ de sorte que la puissance atteigne une valeur spécifiée.

:::

::::teorema{#potenza-z titolo="Puissance d’un test Z unilatéral à droite"}

Soit $\bar X$ la moyenne des observations normales indépendantes de $n$ avec la moyenne $\mu$ et l’écart type connu $\sigma>0$. Soit $z_p$ indique le quantile normal standard de l’ordre $p$, c’est-à-dire le nombre avec la probabilité $p$ à sa gauche (chapitre 6) et que $\Phi$ (capital phi) soit la fonction de répartition normale standard. Pour tester $H_0:\mu\le\mu_0$ contre $H_1:\mu>\mu_0$ au niveau $\alpha$, le test rejette $H_0$ si $\bar X\ge c$, avec $c$ choisi de telle sorte que $P_{\mu_0}(\bar X\ge c)=\alpha$. La règle est équivalente au rejet si $Z=\dfrac{(\bar X-\mu_0)\sqrt n}{\sigma}\ge z_{1-\alpha}$, et le test basé sur cette statistique est appelé le **test Z**. Le seuil de la moyenne de l’échantillon et la puissance sont
$$
\begin{aligned}
c&=\mu_0+z_{1-\alpha}\frac{\sigma}{\sqrt n},\\[6pt]
\pi(\mu)&=1-\Phi\!\left(z_{1-\alpha}-
          \frac{(\mu-\mu_0)\sqrt n}{\sigma}\right).
\end{aligned}
$$

:::dimostrazione

Si $\mu=\mu_0$, la moyenne $\bar X$ est normale avec la moyenne $\mu_0$ et la variance $\dfrac{\sigma^2}{n}$ (chapitre 8), la standardisation donne $P_{\mu_0}(\bar X\ge c)=1-\Phi\!\left(\dfrac{(c-\mu_0)\sqrt n}{\sigma}\right)$. Cette probabilité est égale à $\alpha$ lorsque $\dfrac{(c-\mu_0)\sqrt n}{\sigma}=z_{1-\alpha}$, et la résolution pour $c$ donne le seuil. Soustraire $\mu_0$ en $\bar X\ge c$ et multiplier par le nombre positif $\dfrac{\sqrt n}{\sigma}$ transforme l’inégalité en $Z\ge z_{1-\alpha}$.

Pour calculer la puissance, gardez le seuil $c$ et utilisez la distribution de $\bar X$ lorsque la moyenne est $\mu$. Puisque $\dfrac{(\bar X-\mu)\sqrt n}{\sigma}$ a une loi normale centrée réduite,
$$
P_\mu(\bar X\ge c)=1-\Phi\!\left(\frac{(c-\mu)\sqrt n}{\sigma}\right).
$$
Substituer $c$ donne $\dfrac{(c-\mu)\sqrt n}{\sigma}=z_{1-\alpha}-\dfrac{(\mu-\mu_0)\sqrt n}{\sigma}$, qui est la formule. $\mu$ augmente l’argument de $\Phi$ diminue et $\Phi$ augmente, donc la puissance augmente avec $\mu$. Le maximum de $\pi(\mu)$ sur $\mu\le\mu_0$ est donc $\pi(\mu_0)=\alpha$.

:::

Le théorème donne le seuil du niveau choisi et la probabilité de rejet pour chaque valeur de la moyenne ; les deux blocs suivants les calculent avec des nombres.

::::

:::esempio{titolo="Un seuil et deux lois d’échantillonnage"}

Avec $\mu_0=50$, $\sigma=10$, $n=25$ et $\alpha=0.05$, nous avons $\dfrac{\sigma}{\sqrt n}=2$. Comme $z_{0.95}\approx1.645$, le seuil pour la moyenne de l’échantillon est $c\approx50+1.645\cdot2=53.29$. Si $\mu=54$, le seuil normalisé par rapport à $54$ est $\dfrac{53.29-54}{2}\approx-0.355$. La probabilité de rejet est donc $1-\Phi(-0.355)\approx0.639$.

::grafico{f="exp(-x^2/2)/sqrt(2*PI);exp(-(x-2)^2/2)/sqrt(2*PI)" area="exp(-(x-2)^2/2)/sqrt(2*PI);0;1.645;5.5" segmenti="1.645,0,1.645,0.375" etichette="1.645,-0.072,c" xmin=-4 xmax=5.5 ymin=-0.095 ymax=0.48 nomi="z,y" legenda="\mu=50;\mu=54" titolo="Seuil sur l’échelle Z et probabilité de rejet sous l’alternative."}

Sur l’échelle $Z$, les deux distributions ont des centres $0$ et $\dfrac{54-50}{2}=2$, et le seuil est le même dans les deux cas. Réduire $\alpha$ à $0.01$ avec $n=25$ déplace le seuil à $50+2.326\cdot2\approx54.65$, et la puissance à $\mu=54$ tombe à environ $0.372$. À un niveau fixe, l’augmentation de $n$ réduit l’erreur type $\dfrac{\sigma}{\sqrt n}$, c’est-à-dire l’écart type de la moyenne de l’échantillon, et les deux distributions se chevauchent moins.

:::

:::osservazione{titolo="Taille de l’échantillon pour une puissance donnée"}

Le test z à queue supérieure devrait détecter une augmentation de $\delta=\mu-\mu_0>0$ (lisez le delta) avec une puissance au moins de $1-\beta_\star$. Par le théorème cela se produit si $1-\Phi\!\left(z_{1-\alpha}-\dfrac{\delta\sqrt n}{\sigma}\right)\ge1-\beta_\star$, c’est-à-dire si $\Phi\!\left(z_{1-\alpha}-\dfrac{\delta\sqrt n}{\sigma}\right)\le\beta_\star$. Puisque $\Phi$ augmente, la condition est équivalente à $z_{1-\alpha}-\dfrac{\delta\sqrt n}{\sigma}\le z_{\beta_\star}$. Par la symétrie de la loi normale $z_{\beta_\star}=-z_{1-\beta_\star}$, donc
$$
\frac{\delta\sqrt n}{\sigma}\ge z_{1-\alpha}+z_{1-\beta_\star}.
$$
Isoler $\sqrt n$ ; si $\alpha$ et $\beta_\star$ sont inférieurs à $0.5$, les deux quantiles sont positifs, donc carrés des deux côtés et arrondis à un entier.

Par exemple, avec $\delta=4$, $\sigma=10$, $\alpha=0.05$ et puissance minimale $0.80$, nous avons $z_{0.95}\approx1.645$ et $z_{0.80}\approx0.842$, avec la somme $2.487$. Par conséquent, $\sqrt n\ge2.487\cdot\dfrac{10}{4}$ et $n\ge(2.487\cdot 2.5)^2\approx38.66$, il faut au moins des observations de $39$. La limite de $n$ est proportionnelle à $\dfrac{1}{\delta^2}$, ce qui réduit de moitié la différence à détecter tout en maintenant les autres quantités fixes quadruples le seuil théorique pour $n$.

Avec $n=39$, la puissance à $\mu=54$ est de $1-\Phi\!\left(1.645-\dfrac{4\sqrt{39}}{10}\right)=1-\Phi(-0.853)\approx0.803$, alors qu’avec $n=25$, elle est d’environ $0.639$. Les deux fonctions de puissance sont égales à $0.05$ à $\mu=50$ car le niveau de signification détermine le seuil.

::grafico{f="1/(1+exp(1.5976*(1.6449-(x-50)/2)*(1+0.04417*(1.6449-(x-50)/2)^2)));1/(1+exp(1.5976*(1.6449-(x-50)*0.6245)*(1+0.04417*(1.6449-(x-50)*0.6245)^2)))" punti="50,0.05,pieno;54,0.639,pieno;54,0.803,pieno" segmenti="54,0,54,0.803;44,0.8,54,0.8" etichette="54.5,0.58,0.639;51.7,0.87,0.803" xmin=43.3 xmax=62 ymin=-0.1 ymax=1.12 nomi="μ,π" legenda="n=25;n=39" titolo="Fonctions de puissance pour le test avec $\mu_0=50$, $\sigma=10$ et $\alpha=0.05$. À $\mu=54$, la puissance passe de $0.639$ avec $n=25$ à $0.803$ avec $n=39$."}

:::

:::esempio{titolo="Niveau réel d’un test portant sur un dénombrement discret"}

Soit $X$ le nombre de succès dans cinq procès indépendants. Pour $H_0:p=\dfrac12$ contre $H_1:p>\dfrac12$, l’essai à queue supérieure est rejeté si $X=5$. Sous $H_0$, la probabilité de rejet est $\left(\dfrac12\right)^5=\dfrac1{32}$, ou $0.03125$. L’extension de la région de rejet à quatre succès ajouterait les cinq séquences avec un seul échec, chacune de la probabilité $\dfrac1{32}$, et la probabilité augmenterait à $\dfrac6{32}=0.1875$. Sur les deux régions considérées, seule la première a un niveau au plus égal à $0.05$.

La probabilité de rejet sous $H_0$ de la règle choisie, $0.03125$, est appelée le niveau de signification réel. Avec un compte, la région de rejet augmente une valeur à la fois, de sorte que le niveau réel change dans les sauts et ici n’est pas exactement $0.05$ ; le test est conservateur. Sous l’alternative $p=\dfrac34$, la même région donne la puissance $\left(\dfrac34\right)^5\approx0.2373$. Les deux calculs résument les probabilités pour la même région de rejet en utilisant la loi binomiale (chapitre 5) à la valeur spécifiée de $p$.

::grafico{xmin=-0.7 xmax=5.8 ymin=-0.045 ymax=0.45 nomi="x,P" poligoni="4.62,0 4.62,0.03125 4.98,0.03125 4.98,0;5.02,0 5.02,0.2373 5.38,0.2373 5.38,0" linee="-0.38,0 -0.38,0.03125 -0.02,0.03125 -0.02,0;0.62,0 0.62,0.15625 0.98,0.15625 0.98,0;1.62,0 1.62,0.3125 1.98,0.3125 1.98,0;2.62,0 2.62,0.3125 2.98,0.3125 2.98,0;3.62,0 3.62,0.15625 3.98,0.15625 3.98,0;4.62,0 4.62,0.03125 4.98,0.03125 4.98,0;0.02,0 0.02,0.00098 0.38,0.00098 0.38,0;1.02,0 1.02,0.01465 1.38,0.01465 1.38,0;2.02,0 2.02,0.08789 2.38,0.08789 2.38,0;3.02,0 3.02,0.26367 3.38,0.26367 3.38,0;4.02,0 4.02,0.39551 4.38,0.39551 4.38,0;5.02,0 5.02,0.2373 5.38,0.2373 5.38,0" etichette="4.5,0.065,0.031;4.95,0.27,0.237" titolo="A chaque valeur de $X$, la barre de gauche donne la probabilité sous $p=\dfrac{1}{2}$ et la barre de droite la probabilité sous $p=\dfrac{3}{4}$. Les barres surlignées représentent la région de rejet $X=5$, avec la probabilité $0.031$ sous $H_0$ et $0.237$ sous l’alternative."}

:::

## Valeur p et signification statistique

:::definizione{#p-value titolo="Valeur p et ordre des résultats"}

Dans l’essai de $H_0:\mu\le50$ avec erreur standard $2$, la moyenne de l’échantillon observée est $\bar x=54.5$, donc $z_{\mathrm{obs}}=\dfrac{54.5-50}{2}=2.25$. Si $\mu$ était $50$, la probabilité d’une valeur de $Z$ au moins $2.25$ serait $1-\Phi(2.25)\approx0.012$, c’est-à-dire environ $1$ dans $100$.

La **valeur p** est la probabilité, calculée en supposant que l’hypothèse nulle est vraie, d’un résultat au moins aussi défavorable à $H_0$ que la $t_{\mathrm{obs}}$ observée. Les résultats sont au moins aussi défavorables que l’alternative, c’est-à-dire l’ordre des résultats choisis pour le test : pour l’alternative à queue supérieure, les valeurs $T\ge t_{\mathrm{obs}}$, pour l’alternative à queue inférieure, les valeurs $T\le t_{\mathrm{obs}}$, pour l’alternative à deux faces, avec $T$ symétrique, les valeurs $|T|\ge|t_{\mathrm{obs}}|$. Si l’hypothèse nulle permet plusieurs distributions, prenez le maximum, ou borne supérieure, de cette probabilité sur les valeurs nulles ; pour des tests à sens unique pour une moyenne, le maximum est à la limite, comme pour le niveau de signification.

Pour une statistique avec une loi normale centrée réduite sous $H_0$ et une valeur observée $z_{\mathrm{obs}}$, les formules sont
- $p=1-\Phi(z_{\mathrm{obs}})$ pour l’alternative à queue supérieure.
- $p=\Phi(z_{\mathrm{obs}})$ pour l’alternative à queue basse.
- $p=2[1-\Phi(|z_{\mathrm{obs}}|)]$ pour l’essai symétrique à deux faces.

Rejeter $H_0$ si $p\le\alpha$ ; dans ce cas, le résultat est appelé **significatif** au niveau $\alpha$. Dans l’exemple $p\approx0.012$, le résultat est donc significatif au niveau $0.05$ et non au niveau $0.01$. Pour les essais continus examinés ici, la valeur de p est le niveau de signification le plus faible auquel le résultat observé conduit au rejet, de sorte que la valeur de p donne la décision à n’importe quel niveau.

Si seulement quelques quantiles sont connus, la comparaison avec eux place la valeur p entre deux niveaux. Par exemple, $z_{\mathrm{obs}}=2.2$ dépasse $z_{0.975}\approx1.96$ et est inférieur à $z_{0.995}\approx2.576$, de sorte que le test à deux faces rejette au niveau $0.05$ et non au niveau $0.01$. La valeur de p à deux faces se situe donc entre $0.01$ et $0.05$ ; le calcul donne environ $0.028$.

:::

:::esempio{titolo="Tests unilatéral et bilatéral appliqués à une même observation"}

Supposons que $z_{\mathrm{obs}}=-2$ soit observé. Comme $\Phi(-2)\approx0.02275$, la valeur de p est d’environ $0.02275$ pour l’alternative à queue basse, $0.97725$ pour l’alternative à queue supérieure et $0.04550$ pour l’alternative à deux faces. Dans le cas des deux côtés, les résultats au moins aussi extrêmes se trouvent à gauche de $-2$ ou à droite de $2$. Comme la loi normale centrée réduite est symétrique, les deux zones sont égales et la valeur de p est deux fois plus élevée. Dans la figure $\varphi(z)$ (lisez phi) est la densité normale standard.

::grafico{f="exp(-x^2/2)/sqrt(2*PI)" area="exp(-x^2/2)/sqrt(2*PI);0;-4.5;-2|exp(-x^2/2)/sqrt(2*PI);0;2;4.5" segmenti="-2,0,-2,0.054;2,0,2,0.054" xmin=-4.5 xmax=4.5 ymin=-0.06 ymax=0.46 nomi="z,y" legenda="\varphi(z)" titolo="Les deux queues ombragées contribuent à la valeur de p bi-face pour un z observé de −2."}

:::

:::attenzione{titolo="La valeur p dépend du modèle sous l’hypothèse nulle"}

Une valeur p de $0.04$ n’attribue pas la probabilité $4\%$ à l’hypothèse nulle. Le calcul suppose la distribution nulle et donne la probabilité d’un ensemble de résultats d’échantillon possibles.

De plus, une petite valeur p ne signifie pas en soi une grande différence. Une différence observée de $1$ gramme avec l’erreur standard $1$ donne $z_{\mathrm{obs}}=1$ et une valeur de p bi-face d’environ $0.317$ ; avec l’erreur standard $0.25$, c’est-à-dire avec un échantillon $16$ fois plus grand, il donne $z_{\mathrm{obs}}=4$ et une valeur de p d’environ $0.00006$. L’importance pratique de $1$ g est jugée à partir de l’estimation, de son incertitude et de ses unités.

Si un test donne $p=0.18$ au niveau $0.05$, l’échec au rejet ne prouve pas que $H_0$ est vrai, car avec un petit échantillon la puissance contre de petites différences est faible, et la règle ne permet pas de rejeter dans de nombreux échantillons même lorsque la différence existe.

:::

## Tests portant sur une moyenne

::::teorema{#media titolo="Distributions de nuées des essais à un seul échantillon z et t"}

Soit $X_1,\ldots,X_n$ des observations indépendantes avec la distribution $N(\mu,\sigma^2)$, $\sigma>0$. Sous $H_0:\mu=\mu_0$, si $\sigma$ est connu, la statistique
$$
Z=\frac{(\bar X-\mu_0)\sqrt n}{\sigma}
$$
a une loi normale centrée réduite. Si $\sigma$ est inconnu et $n\ge2$, utilisez l’écart type de l’échantillon $S$, la racine carrée de la variance de l’échantillon avec le diviseur $n-1$. Alors
$$
T=\frac{(\bar X-\mu_0)\sqrt n}{S}\sim t_{n-1},
$$
où $t_{n-1}$ est la loi de Student avec $n-1$ degrés de liberté (chapitre 6). Le test basé sur $T$ est appelé le test t. Le théorème donne donc la distribution de référence pour une moyenne : la normale lorsque $\sigma$ est connu, la t lorsque $\sigma$ est estimé à partir des données.

:::dimostrazione

Sous $H_0$, la moyenne de l’échantillon est normale avec la moyenne $\mu_0$ et la variance $\dfrac{\sigma^2}{n}$, et la normalisation donne la distribution de $Z$. Dans un échantillon normal, en outre, $\bar X$ est indépendant de $S^2$, et $U=\dfrac{(n-1)S^2}{\sigma^2}$ a une loi du khi-deux avec $n-1$ degrés de liberté (chapitre 8). La division du numérateur et du dénominateur de $T$ par $\sigma$ donne $T=\dfrac{Z}{\sqrt{\dfrac{U}{n-1}}}$. Par définition, le rapport d’une variable normale standard à la racine carrée d’une variable khi-deux indépendante divisée par ses degrés de liberté a la loi de Student avec ces mêmes degrés de liberté.

:::

::::

:::osservazione

Écrire $t_{\nu,p}$ pour le quantile de l’ordre $p$ de la loi de Student avec $\nu$ (lire nu) degrés de liberté. Pour un essai à double face, rejeter si $|t_{\mathrm{obs}}|\ge t_{\nu,1-\frac{\alpha}{2}}$, pour l’alternative à queue supérieure si $t_{\mathrm{obs}}\ge t_{\nu,1-\alpha}$, et pour l’alternative à queue inférieure si $t_{\mathrm{obs}}\le t_{\nu,\alpha}$. Les mêmes règles avec les quantiles $z_p$ s’appliquent à un test en z. Les seuils de t sont plus grands parce qu’ils tiennent compte de la variabilité additionnelle de l’estimation de $\sigma$. Par exemple, avec $15$ degrés de liberté $t_{15,0.975}\approx2.131$, comparé à $z_{0.975}\approx1.96$.

Si les observations ne sont pas normales mais sont indépendantes et réparties de façon identique avec une variance finie positive, alors pour la grande $n$, la statistique $T$ a une loi normale approximativement sous $H_0$. Cela découle du théorème central limite (chapitre 8) et de la cohérence de $S$, c’est-à-dire du fait que $S$ approche $\sigma$ à mesure que $n$ grandit (chapitre 9). La taille de $n$ doit dépendre de la forme de la distribution, et une distribution fortement biaisée nécessite plus d’observations qu’une distribution presque symétrique.

:::

:::esempio{titolo="Une moyenne observée inférieure à la valeur de référence"}

Pour les observations normales $16$, $\bar x=96$ et $s=8$. Tester $H_0:\mu\ge100$ contre $H_1:\mu<100$. L’erreur standard estimée est $\dfrac{8}{\sqrt{16}}=2$, donc $t_{\mathrm{obs}}=\dfrac{96-100}{2}=-2$. Au niveau $0.05$, la valeur critique du test unilatéral à gauche est $t_{15,0.05}\approx-1.753$. Comme $-2<-1.753$, rejeter $H_0$. Pour une alternative à deux faces au même niveau, la comparaison serait entre $|t_{\mathrm{obs}}|=2$ et $t_{15,0.975}\approx2.131$, et l’hypothèse nulle ne serait pas rejetée.

::grafico{f="0.39235316*(1+x^2/15)^(-8)" area="0.39235316*(1+x^2/15)^(-8);0;-4.4;-1.753" segmenti="-1.753,0,-1.753,0.08834" punti="-2,0,pieno" xmin=-4.4 xmax=4.4 ymin=-0.06 ymax=0.45 nomi="t,f" legenda="t_{15}" titolo="La valeur observée est −2. Elle se trouve à gauche du seuil −1.753, dans la zone de rejet de l’essai unilatéral."}

:::

## Proportions et comparaisons entre échantillons

:::definizione{#proporzioni titolo="Tests du score pour une ou deux proportions"}

On lance une pièce $100$ fois et on obtient $60$ fois face. Si la pièce est équilibrée, la proportion de faces $\widehat p$ a pour moyenne $0.5$ et pour écart type $\sqrt{\dfrac{0.5\cdot0.5}{100}}=0.05$. L’écart $0.10$ correspond donc à $2$ écarts types et la valeur p du test bilatéral est $2[1-\Phi(2)]\approx0.046$.

Pour les essais indépendants de Bernoulli $n$ avec probabilité de succès $p$, laissez $X$ être le nombre de succès et défini $\widehat p=\dfrac{X}{n}$. Sous $H_0:p=p_0$, avec $0<p_0<1$, la variance de $\widehat p$ est de $\dfrac{p_0(1-p_0)}{n}$. Le **test du score** standardise la différence en utilisant cette variance, calculée à la valeur nulle $p_0$ :
$$
Z=\frac{\widehat p-p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n}}}.
$$
Par le théorème central limite, la distribution nulle de $Z$ est approximative de la normale standard lorsque les nombres attendus $np_0$ et $n(1-p_0)$ sont suffisamment grands ; les exercices exigent tous les deux d’être au moins $5$. Avec $p_0=0.04$, par exemple, au moins les essais $125$ sont nécessaires, car $0.04\cdot125=5$.

Lorsque l’une des deux conditions n’est pas remplie, la valeur de p est calculée exactement à partir de la distribution $X\sim\operatorname{Bin}(n,p_0)$ (chapitre 5). Pour un test binomial bilatéral, deux critères usuels donnent parfois des valeurs p différentes. Avec $n=10$, $p_0=0.3$ et $X=0$, nous avons $P(X=0)=0.7^{10}\approx0.0282$.

- Le doublement de la queue plus petite donne $p\approx0.0565$.
- Ajouter les probabilités des résultats dont la probabilité n’est pas plus grande que celle de l’observé, soit $X=0$ et $X\ge7$, donne $p\approx0.0282+0.0106=0.0388$.

Au niveau $0.05$, le premier critère ne rejette pas et le second rejette, de sorte que le critère doit être spécifié.

Avec deux échantillons indépendants de Bernoulli de tailles $n_1,n_2$ et de nombres $x_1,x_2$, l’hypothèse $H_0:p_1=p_2$ indique que les proportions sont égales sans indiquer leur valeur. Si $H_0$ est vrai, tous les essais de $n_1+n_2$ ont la même probabilité de succès, donc il est estimé par la proportion groupée $\widehat p_{\mathrm c}=\dfrac{x_1+x_2}{n_1+n_2}$, dans laquelle chaque observation reçoit le même poids. Si $\widehat p_{\mathrm c}$ se trouve dans $(0,1)$ et que les nombres attendus sont adéquats, utiliser
$$
Z=\frac{\widehat p_1-\widehat p_2}
{\sqrt{\widehat p_{\mathrm c}(1-\widehat p_{\mathrm c})
       \left(\frac1{n_1}+\frac1{n_2}\right)}}.
$$
Par exemple, avec des succès $60$ sur $100$ et $20$ sur $50$, l’estimation globale est $\dfrac{80}{150}\approx0.533$. Le dénominateur est $\sqrt{0.533\cdot0.467\cdot\left(\dfrac1{100}+\dfrac1{50}\right)}\approx0.0864$, donc $Z\approx\dfrac{0.60-0.40}{0.0864}\approx2.31$.

:::

:::definizione{#confronto-medie titolo="Test de Welch et test de Student pour données appariées"}

Comparer les moyennes $\mu_1,\mu_2$ de deux populations avec des variances inconnues, par exemple les scores de deux classes, en utilisant deux échantillons indépendants avec des observations $n_1,n_2\ge2$, échantillon signifie $\bar X_1,\bar X_2$ et échantillon variances $S_1^2,S_2^2$ avec le diviseur $n_i-1$. L’hypothèse nulle est $H_0:\mu_1-\mu_2=\Delta_0$ (delta zéro), généralement avec $\Delta_0=0$. La quantité $V_i=\dfrac{S_i^2}{n_i}$, pour $i=1,2$, est la variance estimée de la moyenne du groupe $i$, et puisque les groupes sont indépendants, la variance de la différence de la moyenne est $V_1+V_2$. **statistique de Welch** et ses degrés de liberté approximatifs sont
$$
T_W=\frac{\bar X_1-\bar X_2-\Delta_0}{\sqrt{V_1+V_2}},
\qquad
\nu=\frac{(V_1+V_2)^2}{\frac{V_1^2}{n_1-1}+\frac{V_2^2}{n_2-1}}.
$$
Le test utilise la loi de Student avec la valeur observée de $\nu$ comme référence, et $\nu$ n’a pas besoin d’être un entier. Pour les échantillons normaux, cette approximation est exacte même avec des variances inégales ; pour les données non normales, elle est utilisée avec des échantillons importants, sur la base du théorème central limite.

Lorsque les deux mesures proviennent d’une même unité, les deux groupes ne sont pas indépendants, car un élément plus épais que les autres avant un traitement reste plus épais que les autres. Formez les différences $D_i=X_{1i}-X_{2i}$, avec le signe choisi selon la question. Soit $\mu_D$ (mu avec D) soit la moyenne des différences dans la population, $\bar D$ la moyenne de l’échantillon et $S_D$ l’écart type de l’échantillon. Pour $H_0:\mu_D=\Delta_0$ le **test de Student pour données appariées** utilise
$$
T=\frac{(\bar D-\Delta_0)\sqrt n}{S_D},
$$
où $n$ est le nombre de paires. Si les différences sont indépendantes entre les paires et normales avec une variance positive, $T$ a exactement une distribution t avec $n-1$ degrés de liberté sous $H_0$. La variance utilisée est celle des différences, qui est calculée à partir des différences elles-mêmes et qui tient donc compte déjà du lien entre les deux mesures sur la même unité.

:::

:::esempio{titolo="Deux mesures sur une même unité"}

Neuf éléments sont mesurés pour l’épaisseur avant et après le traitement. Définissez $D$ comme épaisseur après traitement moins épaisseur avant traitement, donnant $\bar d=0.6$ et $s_D=0.9$ dans les mêmes unités. Tester $H_0:\mu_D\le0$ contre $H_1:\mu_D>0$. L’erreur type estimée de la différence moyenne est $\dfrac{0.9}{\sqrt9}=0.3$ et la statistique observée est $\dfrac{0.6}{0.3}=2$. Avec des paires indépendantes et des différences normalement réparties, la distribution de référence est $t_8$. Le quantile $t_{8,0.95}\approx1.860$ est plus petit que $2$, de sorte que le test rejette au niveau $0.05$. L’unité d’échantillonnage est l’élément et la taille de l’échantillon est de neuf, même s’il y a dix-huit mesures.

:::

:::esempio{titolo="Degrés de liberté du test de Welch"}

Deux groupes indépendants de neuf observations de loi normale donnent des moyennes d’échantillon $31$ et $26$ et des écarts types d’échantillon $6$ et $3$, calculés avec la correction des degrés de liberté. Tester l’égalité des moyens contre une alternative à deux faces. Les variances estimées des moyennes de l’échantillon sont $\dfrac{36}{9}=4$ et $\dfrac{9}{9}=1$, donc $t_W=\dfrac{5}{\sqrt5}\approx2.236$. La formule pour $\nu$ donne
$$
\nu=\frac{(4+1)^2}{\frac{4^2}{8}+\frac{1^2}{8}}
=\frac{200}{17}\approx11.765.
$$
Le quantile de l’ordre $0.975$ de la distribution t de référence est d’environ $2.184$. Comme $2.236\ge2.184$, la valeur observée conduit au rejet au niveau $0.05$. Les degrés de liberté sont moins nombreux que les $9+9-2=16$ degrés de liberté du test à variance commune (chapitre 10), car la plus grande incertitude sur la première moyenne intervient dans le calcul de $\nu$.

::grafico{f="0.3905641*(1+x^2/11.7647)^(-6.382353)" area="0.3905641*(1+x^2/11.7647)^(-6.382353);0;-4.5;-2.184|0.3905641*(1+x^2/11.7647)^(-6.382353);0;2.184;4.5" segmenti="-2.184,0,-2.184,0.0445;2.184,0,2.184,0.0445" punti="2.236,0,pieno" etichette="2.5,0.09,2.236" xmin=-4.5 xmax=4.5 ymin=-0.06 ymax=0.45 nomi="t,f" legenda="t_{11.765}" titolo="La densité t avec $\nu\approx11.765$ degrés de liberté. Les queues au-delà des $-2.184$ et $2.184$ ont chacune une surface $0.025$, et la valeur observée $2.236$ se trouve dans la queue droite."}

:::

## Adéquation et indépendance

:::definizione{#chi-quadrato titolo="Statistique de Pearson et effectifs théoriques"}

Dans les essais indépendants de $90$ chaque résultat se situe dans l’une des trois catégories, à laquelle l’hypothèse nulle attribue les probabilités $\dfrac12$, $\dfrac13$ et $\dfrac16$. Sous $H_0$, les nombres attendus sont donc $45$, $30$ et $15$, tandis que $50$, $25$ et $15$ sont observés. Les écarts $5$, $-5$ et $0$ sont résumés en un seul nombre.

Soit $O_j$ indique les nombres observés et $E_j>0$ les nombres attendus selon l’hypothèse nulle. **statistique du khi-deux de Pearson** est
$$
Q=\sum_j\frac{(O_j-E_j)^2}{E_j}.
$$
Chaque terme est l’écart carré d’un compte par rapport à sa valeur prévue, divisé par cette espérance. Dans l’exemple $Q=\dfrac{25}{45}+\dfrac{25}{30}+0\approx1.39$. La somme augmente à mesure que les déviations grandissent, dans les deux sens, de sorte que le test utilise la queue droite.

Un **test d’adéquation** compare la distribution observée entre les catégories de $k$ et les probabilités théoriques $p_1,\ldots,p_k$. Pour les unités indépendantes $n$ et les catégories exhaustives mutuellement exclusives, c’est-à-dire les catégories telles que chaque unité se classe exactement dans une, définissez $E_j=np_j$. Avec des probabilités positives fixes, pour les grandes $n$, la distribution de $Q$ sous $H_0$ est approximativement khi-deux avec $k-1$ degrés de liberté (chapitre 6). La contrainte $\sum_jO_j=n$ supprime un degré de liberté, car une fois que les nombres $k-1$ sont connus, le dernier suit par soustraction, comme dans $90-50-25=15$. Si le $p_j$ dépend des paramètres $d$ estimés à partir des mêmes nombres par maximum de vraisemblance (chapitre 9), chaque estimation supprime un autre degré de liberté, et $k-1-d$ est utilisé. Par exemple, pour tester une loi de Poisson avec la moyenne estimée à partir des données sur les catégories $5$, utilisez $5-1-1=3$ degrés de liberté.

Dans l’exemple, il y a $3-1=2$ degrés de liberté. Écriture de $\chi^2_{\nu,p}$ pour le quantile de l’ordre $p$ de la loi du khi-deux avec $\nu$ degrés de liberté, $\chi^2_{2,0.95}\approx5.991$. Puisque $1.39<5.991$, $H_0$ n’est pas rejeté au niveau $0.05$.

:::

:::definizione{#indipendenza titolo="Test d’indépendance dans un tableau de contingence"}

Deux groupes d’unités $40$ ont respectivement des succès $30$ et $10$, et la question est de savoir si la proportion de succès dépend du groupe ; les données forment un tableau bidirectionnel (chapitre 1), et le calcul se trouve dans l’exemple qui suit. Dans un tableau comportant des lignes $r$ et des colonnes $c$, laisser $n_{i\cdot}$ indiquer le total pour la ligne $i$, $n_{\cdot j}$ le total pour la colonne $j$, et $n$ la taille globale de l’échantillon. En cas d’indépendance, la probabilité d’une cellule est le produit des probabilités de sa rangée et de sa colonne (chapitre 4). L’estimation de ces probabilités par les proportions marginales $\dfrac{n_{i\cdot}}{n}$ et $\dfrac{n_{\cdot j}}{n}$ et le nombre de fois multiplié par $n$ donne
$$
E_{ij}=n\frac{n_{i\cdot}}n\frac{n_{\cdot j}}n
=\frac{n_{i\cdot}n_{\cdot j}}n.
$$
La statistique de Pearson est obtenue en additionnant les termes sur toutes les cellules. Les conditions sont les unités indépendantes, les totaux positifs des rangées et des colonnes, les nombres attendus adéquats et aucun zéro structurel, c’est-à-dire aucune cellule vide par construction, comme « inscrite la première année » et « a réussi un examen de troisième année ». Dans ces conditions, la distribution de référence est approximativement khi-deux avec $(r-1)(c-1)$ degrés de liberté. Les degrés de liberté sont $(r-1)(c-1)$ parce que, avec les totaux fixés, les cellules des premières lignes $r-1$ et des premières colonnes $c-1$ suffisent pour reconstruire la table ; les autres suivent par soustraction.

:::

:::esempio{titolo="Indépendance dans un tableau de deux lignes et deux colonnes"}

Deux groupes d’unités $40$ ont respectivement des succès $30$ et $10$. La colonne de succès totalise $40$ sur $80$, donc le nombre de succès attendus dans chaque rangée est $\dfrac{40\cdot40}{80}=20$. Le nombre de défaillances attendu est également de $20$ dans chaque rangée. Les quatre écarts absolus sont égaux à $10$, donc $Q=4\cdot\dfrac{100}{20}=20$. Il y a $(2-1)(2-1)=1$ degrés de liberté. Comme $\chi^2_{1,0.95}\approx3.841$ et $20>3.841$, l’indépendance est rejetée au niveau $0.05$.

::grafico{f="exp(-x/2)/sqrt(2*PI*x)" area="exp(-x/2)/sqrt(2*PI*x);0;3.841;22" segmenti="3.841,0,3.841,0.0298" punti="20,0,pieno" etichette="3.2,0.1,3.841;19.2,0.06,Q = 20" xmin=-0.6 xmax=22 ymin=-0.06 ymax=0.62 nomi="q,f" legenda="\chi^2_{1}" titolo="Densité de la loi du khi-deux à un degré de liberté. La région de rejet commence à $3.841$ et a la zone $0.05$. La valeur observée $Q=20$ est bien au-delà du seuil."}

:::

:::attenzione{titolo="Faibles effectifs théoriques et mesures répétées"}

Dans les exercices, un nombre prévu d’au moins cinq dans chaque cellule est un critère pratique pour utiliser l’approximation de Pearson. La vérification est effectuée sur les dénombrements prévus et non sur ceux observés, car un petit comptage prévu dépend des marges ou des probabilités nulles. Si deux catégories ont de faibles dénombrements prévus, elles sont regroupées dans une catégorie qui est logique pour le problème, ajoutant les dénombrements observés et les dénombrements prévus.

Pour un tableau $2\times2$ clairsemé, le test exact de Fisher est utilisé. Il considère les tableaux avec les mêmes totaux de rangées et de colonnes que ceux observés, c’est-à-dire qu’ils se situent sur les marges, et calcule leurs probabilités exactes avec la distribution hypergéométrique (chapitre 5).

Si les personnes $50$ répondent oui ou non avant et après un cours, le tableau contient les réponses $100$ mais seulement $50$ personnes. Les deux réponses de la même personne ne sont pas indépendantes, donc les traiter comme des unités indépendantes change la distribution nulle. On utilise plutôt une procédure de données appariées, comparant les personnes qui ont changé de non à oui avec celles qui ont changé de oui à non.

:::

:::osservazione{titolo="Écarts globaux et contributions des cases"}

Le rejet dans un test de bonté d’ajustement signifie que les écarts globaux sont importants par rapport au modèle nul. Pour déterminer les catégories qui contribuent le plus, calculez les ratios individuels $\dfrac{O_j-E_j}{\sqrt{E_j}}$. Le carré de chaque rapport est sa contribution à la statistique, tandis que son signe distingue un excédent d’un déficit. Par exemple, avec les nombres attendus $10$ et $40$ dans deux cellules, un écart de $4$ contribue $\dfrac{16}{10}=1.6$ dans la première et $\dfrac{16}{40}=0.4$ dans la seconde. Le même écart absolu pèse donc davantage lorsque le nombre prévu est faible. Le test global indique si les fréquences, prises ensemble, s’écartent du modèle ; un contrôle séparé sur une cellule indique si une seule catégorie s’écarte, ce qui est une question différente.

:::

## Variance, comparaisons multiples et intervalles

:::teorema{#varianza-test titolo="Test du khi-deux pour une variance"}

Un fabricant affirme que le volume distribué par une machine a une variance $4\,\mathrm{ml}^2$ et que pour les bouteilles $10$, la variance de l’échantillon non biaisée est $8\,\mathrm{ml}^2$. Le théorème donne la distribution de référence pour décider si le rapport des deux variances peut être expliqué par la variabilité de l’échantillonnage seule.

Soit $S^2$ la variance de l’échantillon non biaisée des observations indépendantes de $n\ge2$ d’une population normale. Sous $H_0:\sigma^2=\sigma_0^2$, avec $\sigma_0^2>0$, la statistique $Q_\sigma=\dfrac{(n-1)S^2}{\sigma_0^2}$ a la distribution $\chi^2_{n-1}$, car c’est la quantité $\dfrac{(n-1)S^2}{\sigma^2}$ du chapitre 8 évaluée à la valeur nulle. Soit $\chi^2_{\nu,p}$ indiquer le quantile de l’ordre $p$ pour $\nu$ degrés de liberté. Pour l’essai à double face à queue égale, rejeter si $Q_\sigma\ge\chi^2_{n-1,1-\frac{\alpha}{2}}$ ou $Q_\sigma\le\chi^2_{n-1,\frac{\alpha}{2}}$. Utiliser seulement la queue droite, avec le seuil $\chi^2_{n-1,1-\alpha}$, pour une alternative à queue supérieure, et seulement la queue gauche, avec le seuil $\chi^2_{n-1,\alpha}$, pour une alternative à queue inférieure.

Comme la loi du khi-deux est asymétrique, les seuils pour deux queues de probabilité égale se situent à différentes distances du centre. Par exemple, avec $\nu=9$ et $\alpha=0.05$, les paramètres de l’intervalle central sont d’environ $2.700$ et $19.023$, alors que la moyenne de la distribution est $9$. Pour les bouteilles $Q_\sigma=\dfrac{9\cdot8}{4}=18$, qui se situent entre les deux seuils, de sorte que l’essai à deux faces au niveau $0.05$ ne rejette pas $H_0$.

::grafico{f="0.00379945*max(0,x)^3.5*exp(-x/2)" area="0.00379945*max(0,x)^3.5*exp(-x/2);0;0;2.7|0.00379945*max(0,x)^3.5*exp(-x/2);0;19.023;31.6" segmenti="2.7,0,2.7,0.03186;19.023,0,19.023,0.00844" xmin=-0.4 xmax=31.6 ymin=-0.013 ymax=0.128 nomi="q,f" legenda="\chi^2_{9}" titolo="Sous la loi du khi-deux avec neuf degrés de liberté, chaque région ombragée a une probabilité de 0,025. Les seuils sont de 2.700 et 19.023."}

Pour un test bilatéral à queues égales, la valeur p est le double de la plus petite des probabilités à gauche et à droite de la valeur observée. Pour $Q_\sigma=18$ avec $9$ degrés de liberté, la probabilité à droite est d’environ $0.035$ et celle à gauche d’environ $0.965$. La valeur p vaut donc environ $2\cdot0.035=0.070$, ce qui est supérieur à $0.05$.

:::

::::teorema{#multipli titolo="Contrôle du risque global de première espèce par la correction de Bonferroni"}

Avec des tests indépendants $5$ au niveau $0.05$ sur des hypothèses nulles qui sont toutes vraies, la probabilité qu’aucun test ne rejette est $0.95^5$. La probabilité d’au moins un faux rejet est donc $1-0.95^5\approx0.226$. Cette probabilité, qui se réfère à toutes les décisions ensemble, est appelée le **taux d’erreur familywise**.

Supposons que les tests $m\ge1$ soient effectués et que le taux d’erreur dans la famille soit au plus $\alpha$. Si chaque test est effectué au niveau $\dfrac{\alpha}{m}$, le taux d’erreur dans le sens familial est au plus $\alpha$, même lorsque les statistiques de test sont dépendantes.

:::dimostrazione

Pour chaque hypothèse vraie nulle, que $A_j$ soit l’événement qu’il est rejeté. L’événement d’au moins une erreur est l’union des événements $A_j$. Pour deux événements $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ (Chapitre 3), et puisque $P(A\cap B)\ge0$, nous avons $P(A\cup B)\le P(A)+P(B)$. En ajoutant un événement à la fois, la probabilité de l’union de plusieurs événements est au plus la somme de leurs probabilités, même pour les événements dépendants. Chaque terme est au plus $\dfrac{\alpha}{m}$ et il y a au plus $m$ termes, donc la somme est au plus $\alpha$.

:::

Par exemple, avec cinq tests et un taux d’erreur par famille $0.05$, chaque décision est prise au niveau $0.01$ ; avec des tests indépendants, le taux d’erreur par famille devient $1-0.99^5\approx0.049$. De même, multipliez chaque valeur de p par cinq, remplacez les résultats plus grands que $1$ par $1$, et comparez avec $0.05$.

::::

:::osservazione{#dualita titolo="Inverser un test bilatéral"}

Avec $\bar x=96$, $s=8$ et $n=16$, l’erreur standard estimée est $2$, et le test de t à deux côtés au niveau $0.05$ compare $|t_{\mathrm{obs}}|$ avec $t_{15,0.975}\approx2.131$. Pour $\mu_0=100$, nous avons $|t_{\mathrm{obs}}|=2$ et le test ne rejette pas ; pour $\mu_0=101$, nous avons $|t_{\mathrm{obs}}|=2.5$ et le test rejette. Les valeurs $\mu_0$ qui ne sont pas rejetées forment un intervalle.

Considérer une famille de tests niveau-$\alpha$, un pour chaque valeur de paramètre $\theta_0$. L’ensemble de valeurs $\theta_0$ que le test ne rejette pas est un ensemble de confiance avec un niveau au moins $1-\alpha$, c’est-à-dire qu’il contient la valeur du paramètre vrai avec une probabilité au moins $1-\alpha$ (chapitre 10). En effet, si le paramètre est égal à $\theta$, la probabilité que $\theta$ appartienne à l’ensemble est égale à la probabilité de ne pas rejeter la vraie hypothèse $\theta_0=\theta$, qui est au moins $1-\alpha$.

Pour une moyenne normale avec variance inconnue, la condition $|t_{\mathrm{obs}}|<t_{n-1,1-\frac{\alpha}{2}}$ équivaut à exiger que $\mu_0$ se situe entre les deux paramètres $\bar x\pm t_{n-1,1-\frac{\alpha}{2}}\dfrac{s}{\sqrt n}$, c’est-à-dire dans l’intervalle t du chapitre 10. Aux points d’arrêt $|t_{\mathrm{obs}}|$ est égal au seuil et la règle est rejetée. Une seule valeur a une probabilité zéro dans un modèle continu, mais, par conséquent, inclure ou exclure les paramètres ne modifie pas le niveau, et l’intervalle est écrit comme fermé, comme dans le chapitre 10. La correspondance s’applique lorsque l’intervalle et l’essai sont basés sur le même modèle et la même statistique.

Dans l’exemple, l’intervalle $95\%$ est $96\pm2.131\cdot2=96\pm4.262$, ou $[91.738;\ 100.262]$. La valeur $\mu_0=100$ se trouve à l’intérieur de l’intervalle, de sorte que le test à deux faces au niveau $0.05$ ne rejette pas $H_0:\mu=100$.

::grafico{f="abs(96-x)/2;2.131" segmenti="91.738,0,91.738,2.131;100.262,0,100.262,2.131" linee="91.738,0 100.262,0" punti="91.738,0,pieno;100.262,0,pieno;100,2,pieno" etichette="100.4,1.6,μ₀ = 100" xmin=86.3 xmax=105 ymin=-0.5 ymax=4.6 nomi="μ₀,|t|" legenda="|t_{\mathrm{obs}}(\mu_0)|;t_{15,0.975}" titolo="Valeur absolue de la statistique t en fonction de la valeur null $\mu_0$, avec $\bar x=96$, $s=8$ et $n=16$. L’intervalle de confiance fermé souligné pour $\mu_0$ est de $[91.738;\ 100.262]$, à trois décimales. Le test ne rejette pas précisément les valeurs strictement entre les valeurs non arrondies."}

Pour l’alternative à queue basse, l’essai rejette si $\dfrac{(\bar x-\mu_0)\sqrt n}{s}\le-t_{n-1,1-\alpha}$, c’est-à-dire si $\mu_0\ge\bar x+t_{n-1,1-\alpha}\dfrac{s}{\sqrt n}$. Le test inversé donne donc un ensemble non consolidé ci-dessous, avec le critère supérieur $\bar x+t_{n-1,1-\alpha}\dfrac{s}{\sqrt n}$. Une valeur nulle au-dessus du paramètre est rejetée parce que la moyenne observée est beaucoup plus faible que cette valeur. Le quantile de l’ordre $1-\alpha$ est utilisé parce que toute la probabilité de rejet à la limite nulle se trouve dans une queue. Dans l’exemple, le paramètre est $96+1.753\cdot2\approx99.51$, de sorte que le test à queue inférieure rejette $H_0:\mu\ge100$, comme dans l’exemple de test t.

:::
