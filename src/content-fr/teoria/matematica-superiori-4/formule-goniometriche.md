---
titolo: "Identités trigonométriques"
sommario: "Démontrer les formules d’addition et de soustraction, puis utiliser celles de duplication et d’angle moitié. Étudier le changement de variable par la tangente de l’angle moitié, les transformations de sommes en produits et les formules de Werner pour le passage inverse. Vérifier des identités, utiliser un angle auxiliaire et calculer des valeurs exactes pour $15^\\circ$, $75^\\circ$ et $22.5^\\circ$."
---

## Identités trigonométriques

:::richiamo{titolo="Fonctions trigonométriques sur le cercle"}
Soit $\alpha$ un nombre réel et $P$ le point sur le cercle de l’unité (centre à l’origine, avec le rayon $1$) correspondant à l’angle dirigé $\alpha$. Alors
$$
P = (\cos\alpha, \sin\alpha) ,
\qquad
\sin^2\alpha + \cos^2\alpha = 1 ,
\qquad
\tan\alpha = \frac{\sin\alpha}{\cos\alpha} \quad \text{pour } \alpha \neq \frac{\pi}{2} + k\pi .
$$
Les identités de l’angle négatif et de l’angle complémentaire sont
$$
\cos(-\alpha) = \cos\alpha ,
\qquad
\sin(-\alpha) = -\sin\alpha ,
\qquad
\cos\left( \frac{\pi}{2} - \alpha \right) = \sin\alpha ,
\qquad
\sin\left( \frac{\pi}{2} - \alpha \right) = \cos\alpha .
$$
:::

:::definizione{#identita-goniometrica titolo="Identité trigonométrique"}
Une **identité trigonométrique** est une égalité entre deux expressions impliquant des fonctions trigonométriques de la même variable qui détient pour *chaque* valeur de la variable pour laquelle les deux membres sont définis. Par exemple,
$$
\tan x \cos x = \sin x
$$
est une identité, puisque pour $x \neq \dfrac{\pi}{2} + k\pi$, nous avons $\tan x \cos x = \dfrac{\sin x}{\cos x} \cdot \cos x = \sin x$. En revanche, l’égalité $\sin x = \dfrac{1}{2}$ ne détient que pour certaines valeurs de $x$, comme $x = \dfrac{\pi}{6}$, et est une équation.

Une identité permet de remplacer une expression par une expression équivalente, généralement plus simple. Toutes les formules de ce chapitre sont des identités, et chacune est donnée avec l’ensemble de valeurs pour lesquelles elle détient.
:::

:::osservazione{#uso-formule titolo="Dans quel cas les formules trigonométriques sont-elles utilisées ?"}
Les valeurs exactes de sinus, de cosinus et de tangent sont connues pour les angles spéciaux $0$, $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$ et leurs angles connexes. Les formules trigonométriques expriment les fonctions d’une somme, d’une différence, d’un angle deux fois ou d’un demi-angle en termes de fonctions des angles d’origine. Par exemple, $\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4}$, donc la sinus de $\dfrac{\pi}{12}$, c’est-à-dire de $15^\circ$, peut être trouvée à partir des valeurs connues pour $\dfrac{\pi}{3}$ et $\dfrac{\pi}{4}$.

Les mêmes formules simplifient les expressions et transforment les équations ou les inégalités en une forme qui peut être résolue. Voir les chapitres sur les équations trigonométriques et les inéquations.
:::

:::attenzione
Le sinus d’une somme d’angles diffère de la somme de leurs sinus. Pour $\alpha = \beta = \dfrac{\pi}{6}$,
$$
\sin(\alpha + \beta) = \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2} ,
\qquad
\sin\alpha + \sin\beta = \frac{1}{2} + \frac{1}{2} = 1 ,
$$
et les deux chiffres diffèrent. Le sinus d’une somme est calculé à l’aide de la formule d’addition sinusoïdale.
:::

## Cosinus d’une différence et d’une somme

:::richiamo{titolo="Distance entre deux points"}
Étant donné deux points $A(x_A, y_A)$ et $B(x_B, y_B)$ dans le plan cartésien, leur distance est
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} .
$$
:::

::::teorema{#coseno-differenza titolo="Cosinus d’une différence"}
Pour deux nombres réels $\alpha$ et $\beta$,
$$
\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta .
$$
Toutes les autres formules de ce chapitre suivent de celle-ci. Par exemple, puisque $\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4}$,
$$
\cos\frac{\pi}{12} = \cos\frac{\pi}{3}\cos\frac{\pi}{4} + \sin\frac{\pi}{3}\sin\frac{\pi}{4} = \frac{1}{2} \cdot \frac{\sqrt{2}}{2} + \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{2} + \sqrt{6}}{4} .
$$

:::dimostrazione
L’idée est de calculer la longueur de la même corde du cercle unitaire de deux façons. Soient $P(\cos\alpha, \sin\alpha)$ et $Q(\cos\beta, \sin\beta)$ soient les points correspondant aux angles $\alpha$ et $\beta$. L’angle $Q\widehat{O}P$ mesure $\alpha - \beta$. Par la formule de distance,
$$
\begin{aligned}
\overline{PQ}^2 &= (\cos\alpha - \cos\beta)^2 + (\sin\alpha - \sin\beta)^2 \\[6pt]
&= \cos^2\alpha - 2\cos\alpha\cos\beta + \cos^2\beta + \sin^2\alpha - 2\sin\alpha\sin\beta + \sin^2\beta \\[6pt]
&= 2 - 2\,(\cos\alpha\cos\beta + \sin\alpha\sin\beta) ,
\end{aligned}
$$
où la dernière étape utilise l’identité Pythagore deux fois, $\cos^2\alpha + \sin^2\alpha = 1$ et $\cos^2\beta + \sin^2\beta = 1$.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,-0.5,0.866,P;0,0,0.866,0.5,Q" linee="-0.5,0.866 0.866,0.5" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 legenda=0 titolo="Les points $P(\cos\alpha, \sin\alpha)$ et $Q(\cos\beta, \sin\beta)$, montrés ici avec $\alpha = \dfrac{2\pi}{3}$ et $\beta = \dfrac{\pi}{6}$. L’angle central $Q\widehat{O}P$ mesure $\alpha - \beta$"}

Maintenant, tournez la figure sur l’origine à travers un angle $-\beta$. Une rotation préserve les distances. Les cartes du point $Q$ au point $A(1, 0)$ et les cartes du point $P$ au point $P'$ correspondant à l’angle $\alpha - \beta$, c’est-à-dire $P'\big( \cos(\alpha - \beta), \sin(\alpha - \beta) \big)$. Par conséquent, $\overline{PQ} = \overline{P'A}$ et
$$
\begin{aligned}
\overline{P'A}^2 &= \big( \cos(\alpha - \beta) - 1 \big)^2 + \sin^2(\alpha - \beta) \\[6pt]
&= \cos^2(\alpha - \beta) - 2\cos(\alpha - \beta) + 1 + \sin^2(\alpha - \beta) \\[6pt]
&= 2 - 2\cos(\alpha - \beta) .
\end{aligned}
$$

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0,1,P′;0,0,1,0,A" linee="0,1 1,0" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 legenda=0 titolo="Après rotation à travers $-\beta$, la corde devient $P'A$, avec $P'\big( \cos(\alpha - \beta), \sin(\alpha - \beta) \big)$ et $A(1, 0)$. Sa longueur est égale à celle de $PQ$"}

L’équation des deux expressions donne $2 - 2\cos(\alpha - \beta) = 2 - 2\,(\cos\alpha\cos\beta + \sin\alpha\sin\beta)$. La soustraction de $2$ des deux côtés et la division par $-2$ prouvent l’identité.
:::
::::

::::teorema{#coseno-somma titolo="Cosinus d’une somme"}
Pour deux nombres réels $\alpha$ et $\beta$,
$$
\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta .
$$
Seul le signe avant le produit des sinus change de la formule de différence. Par exemple, puisque $\dfrac{5\pi}{12} = \dfrac{\pi}{4} + \dfrac{\pi}{6}$,
$$
\cos\frac{5\pi}{12} = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4} .
$$

:::dimostrazione
Écrire la somme comme différence, $\alpha + \beta = \alpha - (-\beta)$, et appliquer la formule de différence de cosinus avec $-\beta$ au lieu de $\beta$ :
$$
\cos(\alpha + \beta) = \cos\alpha\cos(-\beta) + \sin\alpha\sin(-\beta) .
$$
Comme $\cos(-\beta) = \cos\beta$ et $\sin(-\beta) = -\sin\beta$, le côté droit est égal à $\cos\alpha\cos\beta - \sin\alpha\sin\beta$.
:::
::::

:::esempio{titolo="Cosinus d’une somme lorsque les quadrants sont donnés"}
Soit $\cos\alpha = \dfrac{3}{5}$ avec $0 < \alpha < \dfrac{\pi}{2}$ et $\sin\beta = \dfrac{5}{13}$ avec $\dfrac{\pi}{2} < \beta < \pi$. Les formules nécessitent également $\sin\alpha$ et $\cos\beta$, qui découlent de l’identité pythagorienne. L’angle $\alpha$ se trouve dans le premier quadrant, donc son sinus est positif. L’angle $\beta$ se trouve dans le deuxième quadrant, de sorte que son cosinus est négatif :
$$
\sin\alpha = \sqrt{1 - \frac{9}{25}} = \frac{4}{5} ,
\qquad
\cos\beta = -\sqrt{1 - \frac{25}{169}} = -\frac{12}{13} .
$$
Alors
$$
\cos(\alpha + \beta) = \frac{3}{5} \cdot \left( -\frac{12}{13} \right) - \frac{4}{5} \cdot \frac{5}{13} = -\frac{56}{65} ,
\qquad
\cos(\alpha - \beta) = -\frac{36}{65} + \frac{20}{65} = -\frac{16}{65} .
$$
:::

:::attenzione
Le cosinus d’une différence diffère de la différence des cosinus. Pour $\alpha = \beta = \dfrac{\pi}{3}$, nous avons $\cos(\alpha - \beta) = \cos 0 = 1$, alors que $\cos\alpha - \cos\beta = 0$.
:::

## Sinus et tangente d’une somme et d’une différence

::::teorema{#seno-somma-differenza titolo="Sinus d’une somme et d’une différence"}
Pour deux nombres réels $\alpha$ et $\beta$, les identités suivantes sont conservées :
$$
\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta ,
\qquad
\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta .
$$
Les formules sinusoïdales contiennent des produits mélangés, une sinusurie par une cosinus, et le signe entre les produits est le signe entre les angles. Par exemple,
$$
\sin\frac{\pi}{12} = \sin\left( \frac{\pi}{3} - \frac{\pi}{4} \right) = \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} - \frac{1}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{6} - \sqrt{2}}{4} .
$$
Le résultat est égal à $\cos\dfrac{5\pi}{12}$, comme prévu, puisque $\dfrac{\pi}{12}$ et $\dfrac{5\pi}{12}$ sont des angles complémentaires.

:::dimostrazione
L’idée est d’exprimer le sinus comme un cosinus en utilisant des angles complémentaires. Comme $\sin t = \cos\left( \dfrac{\pi}{2} - t \right)$ pour chaque $t$,
$$
\begin{aligned}
\sin(\alpha + \beta) &= \cos\left( \left( \frac{\pi}{2} - \alpha \right) - \beta \right) \\[6pt]
&= \cos\left( \frac{\pi}{2} - \alpha \right)\cos\beta + \sin\left( \frac{\pi}{2} - \alpha \right)\sin\beta \\[6pt]
&= \sin\alpha\cos\beta + \cos\alpha\sin\beta ,
\end{aligned}
$$
où la deuxième étape utilise la formule de différence de cosinus. La formule pour $\sin(\alpha - \beta)$ suit en remplaçant $-\beta$ par $\beta$, puisque $\cos(-\beta) = \cos\beta$ et $\sin(-\beta) = -\sin\beta$.
:::
::::

:::esempio{titolo="Sinus d’une somme et du quadrant de l’angle résultant"}
En utilisant les angles de l’exemple de somme de cosinus, c’est-à-dire $\sin\alpha = \dfrac{4}{5}$, $\cos\alpha = \dfrac{3}{5}$, $\sin\beta = \dfrac{5}{13}$ et $\cos\beta = -\dfrac{12}{13}$, nous obtenons
$$
\sin(\alpha + \beta) = \frac{4}{5} \cdot \left( -\frac{12}{13} \right) + \frac{3}{5} \cdot \frac{5}{13} = -\frac{48}{65} + \frac{15}{65} = -\frac{33}{65} .
$$
Le sinus et le cosinus de $\alpha + \beta$ sont tous deux négatifs, de sorte que l’angle $\alpha + \beta$ se trouve dans le troisième quadrant. Cela est d’accord avec les informations données, puisque $0 < \alpha < \dfrac{\pi}{2}$ et $\dfrac{\pi}{2} < \beta < \pi$ impliquent $\dfrac{\pi}{2} < \alpha + \beta < \dfrac{3\pi}{2}$.
:::

::::teorema{#tangente-somma-differenza titolo="Tangente d’une somme et d’une différence"}
Supposons que $\alpha$, $\beta$ et $\alpha + \beta$ diffèrent tous de $\dfrac{\pi}{2} + k\pi$. Alors
$$
\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta} .
$$
Si au contraire $\alpha$, $\beta$ et $\alpha - \beta$ diffèrent tous de $\dfrac{\pi}{2} + k\pi$, alors
$$
\tan(\alpha - \beta) = \frac{\tan\alpha - \tan\beta}{1 + \tan\alpha\tan\beta} .
$$
Ces conditions garantissent l’existence des trois tangents dans la formule. Par exemple,
$$
\tan\frac{\pi}{12} = \tan\left( \frac{\pi}{3} - \frac{\pi}{4} \right) = \frac{\sqrt{3} - 1}{1 + \sqrt{3}} = \frac{\left( \sqrt{3} - 1 \right)^2}{3 - 1} = \frac{4 - 2\sqrt{3}}{2} = 2 - \sqrt{3} ,
$$
où le dénominateur a été rationalisé en multipliant le numérateur et le dénominateur par $\sqrt{3} - 1$.

:::dimostrazione
Écrire la tangente comme le rapport sinus/cosinus et appliquer les formules d’addition :
$$
\tan(\alpha + \beta) = \frac{\sin\alpha\cos\beta + \cos\alpha\sin\beta}{\cos\alpha\cos\beta - \sin\alpha\sin\beta} .
$$
Par hypothèse $\cos\alpha \neq 0$ et $\cos\beta \neq 0$, nous pouvons diviser le numérateur et le dénominateur par $\cos\alpha\cos\beta$. Le numérateur devient $\dfrac{\sin\alpha}{\cos\alpha} + \dfrac{\sin\beta}{\cos\beta} = \tan\alpha + \tan\beta$ et le dénominateur devient $1 - \dfrac{\sin\alpha}{\cos\alpha} \cdot \dfrac{\sin\beta}{\cos\beta} = 1 - \tan\alpha\tan\beta$. La formule de la différence suit en remplaçant $-\beta$ par $\beta$, parce que $\tan(-\beta) = -\tan\beta$.
:::
::::

:::esempio{titolo="Angle entre deux droites"}
Une droite de pente $m$ est inclinée vers l’axe $x$ sous un angle $\theta$ tel que $\tan\theta = m$. Les droites $y = 3x$ et $y = \dfrac{x}{2}$ font des angles avec l’axe $x$ indiqué respectivement par $\theta_1$ et $\theta_2$, avec $\tan\theta_1 = 3$ et $\tan\theta_2 = \dfrac{1}{2}$. L’angle entre les droites est la différence $\theta_1 - \theta_2$, et par la formule de différence tangente,
$$
\tan(\theta_1 - \theta_2) = \frac{3 - \dfrac{1}{2}}{1 + 3 \cdot \dfrac{1}{2}} = \frac{\dfrac{5}{2}}{\dfrac{5}{2}} = 1 .
$$
Puisque $\theta_1 - \theta_2$ est entre $0$ et $\dfrac{\pi}{2}$, l’angle entre les deux droites est $\dfrac{\pi}{4}$.

::grafico{f="3*x;x/2" xmin=-1 xmax=3 ymin=-1 ymax=4 uguale=1 titolo="Les droites $y = 3x$ et $y = \dfrac{x}{2}$ font un angle de $\dfrac{\pi}{4}$ parce que la tangente de la différence de leurs angles d’inclinaison est égale à $1$"}

:::

:::osservazione
Si $\tan\alpha\tan\beta = 1$, le dénominateur de la formule de la somme tangente est zéro. Dans ce cas, $\alpha + \beta = \dfrac{\pi}{2} + k\pi$, et la tangente de $\alpha + \beta$ n’est pas définie. Par exemple, si $\tan\alpha = 2$ et $\tan\beta = \dfrac{1}{2}$ et les deux angles sont aigus, alors $\cos(\alpha + \beta) = \cos\alpha\cos\beta\,(1 - \tan\alpha\tan\beta) = 0$, donc $\alpha + \beta = \dfrac{\pi}{2}$.
:::

## Formules de duplication

::::teorema{#duplicazione titolo="Formules de duplication"}
Pour chaque nombre réel $\alpha$, les identités suivantes sont conservées :
$$
\sin 2\alpha = 2\sin\alpha\cos\alpha ,
\qquad
\cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1 .
$$
Si en plus $\alpha \neq \dfrac{\pi}{2} + k\pi$ et $\alpha \neq \dfrac{\pi}{4} + k\dfrac{\pi}{2}$, alors
$$
\tan 2\alpha = \frac{2\tan\alpha}{1 - \tan^2\alpha} .
$$
Les trois formes de la formule de cosinus nous permettent de choisir celle qui utilise la valeur unique disponible. Si $\sin\alpha$ est connu, utilisez $1 - 2\sin^2\alpha$. Si $\cos\alpha$ est connu, utilisez $2\cos^2\alpha - 1$. Par exemple, en $\cos\alpha = \dfrac{1}{3}$, nous obtenons $\cos 2\alpha = 2 \cdot \dfrac{1}{9} - 1 = -\dfrac{7}{9}$ sans calculer $\sin\alpha$.

:::dimostrazione
Définissez $\beta = \alpha$ dans les formules d’ajout :
$$
\sin 2\alpha = \sin\alpha\cos\alpha + \cos\alpha\sin\alpha = 2\sin\alpha\cos\alpha ,
\qquad
\cos 2\alpha = \cos\alpha\cos\alpha - \sin\alpha\sin\alpha = \cos^2\alpha - \sin^2\alpha .
$$
Substituer $\cos^2\alpha = 1 - \sin^2\alpha$ donne $\cos 2\alpha = 1 - 2\sin^2\alpha$. Substituer $\sin^2\alpha = 1 - \cos^2\alpha$ donne $\cos 2\alpha = 2\cos^2\alpha - 1$. La formule tangente est la formule tangente avec $\beta = \alpha$. Les conditions garantissent l’existence de $\tan\alpha$ et $\tan 2\alpha$, c’est-à-dire $\alpha \neq \dfrac{\pi}{2} + k\pi$ et $2\alpha \neq \dfrac{\pi}{2} + k\pi$.
:::
::::

:::esempio{titolo="Fonctions trigonométriques du double d’un angle du deuxième quadrant"}
Soit $\sin\alpha = \dfrac{3}{5}$ avec $\dfrac{\pi}{2} < \alpha < \pi$. Cosinus est négatif dans le deuxième quadrant, donc $\cos\alpha = -\sqrt{1 - \dfrac{9}{25}} = -\dfrac{4}{5}$. Par les formules à double angle,
$$
\sin 2\alpha = 2 \cdot \frac{3}{5} \cdot \left( -\frac{4}{5} \right) = -\frac{24}{25} ,
\qquad
\cos 2\alpha = 1 - 2 \cdot \frac{9}{25} = \frac{7}{25} ,
\qquad
\tan 2\alpha = \frac{\sin 2\alpha}{\cos 2\alpha} = -\frac{24}{7} .
$$
La condition $\dfrac{\pi}{2} < \alpha < \pi$ donne $\pi < 2\alpha < 2\pi$. La sinusité négative et le cosinus positive indiquent que $2\alpha$ se trouve dans le quatrième quadrant.
:::

:::attenzione
Le sinus d’un angle de deux fois diffère de son sinus de deux fois. Pour $x = \dfrac{\pi}{2}$, nous avons $\sin 2x = \sin\pi = 0$, alors que $2\sin x = 2$. Les graphiques des deux fonctions diffèrent. En effet, $\sin 2x$ a la période $\pi$ et les valeurs entre $-1$ et $1$, tandis que $2\sin x$ a la période $2\pi$ et les valeurs entre $-2$ et $2$.

::grafico{f="sin(2*x);2*sin(x)" xmin=-1 xmax=7 ymin=-2.5 ymax=2.5 titolo="Les graphiques de $\sin 2x$ et $2\sin x$. La première fonction a la période $\pi$ et l’amplitude $1$, et la seconde a la période $2\pi$ et l’amplitude $2$"}

:::

::::teorema{#formule-abbassamento titolo="Formules de réduction de puissance"}
Pour chaque nombre réel $\alpha$, les identités suivantes sont conservées :
$$
\sin^2\alpha = \frac{1 - \cos 2\alpha}{2} ,
\qquad
\cos^2\alpha = \frac{1 + \cos 2\alpha}{2} .
$$
Les formules expriment le carré d’un sinus ou d’une cosinus comme une expression linéaire dans le cosinus du double de l’angle. Par exemple,
$$
\sin^2\frac{\pi}{8} = \frac{1 - \cos\dfrac{\pi}{4}}{2} = \frac{1 - \dfrac{\sqrt{2}}{2}}{2} = \frac{2 - \sqrt{2}}{4} .
$$
La première formule montre également que le graphique de $\sin^2 x$ est une onde cosinus de période $\pi$ oscillant entre $0$ et $1$ autour de la valeur $\dfrac{1}{2}$.

::grafico{f="sin(x)^2;1/2" xmin=-1 xmax=7 ymin=-0.5 ymax=1.5 legenda="y = \sin^2 x;y = \dfrac{1}{2}" titolo="Le graphique de $\sin^2 x = \dfrac{1 - \cos 2x}{2}$ a la période $\pi$ et oscille entre $0$ et $1$ autour de la droite $y = \dfrac{1}{2}$"}

:::dimostrazione
L’identité $\cos 2\alpha = 1 - 2\sin^2\alpha$ donne $2\sin^2\alpha = 1 - \cos 2\alpha$. La division par $2$ donne la première formule. L’identité $\cos 2\alpha = 2\cos^2\alpha - 1$ donne la seconde de la même manière.
:::
::::

:::esempio{titolo="Sinus de l’angle triple"}
La combinaison des formules d’addition et de double angle donne les fonctions trigonométriques de trois fois un angle. Écrire $3\alpha = 2\alpha + \alpha$ :
$$
\begin{aligned}
\sin 3\alpha &= \sin 2\alpha\cos\alpha + \cos 2\alpha\sin\alpha \\[6pt]
&= 2\sin\alpha\cos^2\alpha + \left( 1 - 2\sin^2\alpha \right)\sin\alpha \\[6pt]
&= 2\sin\alpha\left( 1 - \sin^2\alpha \right) + \sin\alpha - 2\sin^3\alpha \\[6pt]
&= 3\sin\alpha - 4\sin^3\alpha .
\end{aligned}
$$
Pour $\alpha = \dfrac{\pi}{6}$, la formule donne $3 \cdot \dfrac{1}{2} - 4 \cdot \dfrac{1}{8} = 1$, qui est la valeur de $\sin\dfrac{\pi}{2}$. La même procédure donne $\cos 3\alpha = 4\cos^3\alpha - 3\cos\alpha$.
:::

## Formules de l’angle moitié

::::teorema{#bisezione titolo="Formules de l’angle moitié"}
Pour chaque nombre réel $\alpha$, les identités suivantes sont conservées :
$$
\sin\frac{\alpha}{2} = \pm\sqrt{\frac{1 - \cos\alpha}{2}} ,
\qquad
\cos\frac{\alpha}{2} = \pm\sqrt{\frac{1 + \cos\alpha}{2}} ,
$$
où chaque signe est le signe de la fonction dans le quadrant contenant l’angle $\dfrac{\alpha}{2}$. Les formules donnent les fonctions trigonométriques d’un demi-angle par rapport à le cosinus de l’angle complet seul. Par exemple, si $\alpha = \dfrac{\pi}{4}$, le demi-angle $\dfrac{\pi}{8}$ se trouve dans le premier quadrant et
$$
\cos\frac{\pi}{8} = \sqrt{\frac{1 + \dfrac{\sqrt{2}}{2}}{2}} = \sqrt{\frac{2 + \sqrt{2}}{4}} = \frac{\sqrt{2 + \sqrt{2}}}{2} .
$$

:::dimostrazione
Appliquer les formules de réduction de puissance à l’angle $\dfrac{\alpha}{2}$, dont le double est $\alpha$ :
$$
\sin^2\frac{\alpha}{2} = \frac{1 - \cos\alpha}{2} ,
\qquad
\cos^2\frac{\alpha}{2} = \frac{1 + \cos\alpha}{2} .
$$
Les côtés droit sont plus ou moins grands que $0$ parce que $-1 \leq \cos\alpha \leq 1$. La prise de racines carrées donne les valeurs absolues $\left| \sin\dfrac{\alpha}{2} \right| = \sqrt{\dfrac{1 - \cos\alpha}{2}}$ et $\left| \cos\dfrac{\alpha}{2} \right| = \sqrt{\dfrac{1 + \cos\alpha}{2}}$. Les signes de $\sin\dfrac{\alpha}{2}$ et $\cos\dfrac{\alpha}{2}$ dépendent donc du quadrant de l’angle $\dfrac{\alpha}{2}$.
:::
::::

:::osservazione{#segno-bisezione titolo="Choisir le signe dans les formules de l’angle moitié"}
Le signe dépend du quadrant du demi-angle, qui diffère généralement de celui de l’angle plein. Pour $\alpha = \dfrac{4\pi}{3}$ dans le troisième quadrant, nous avons $\cos\alpha = -\dfrac{1}{2}$, et le demi-angle est $\dfrac{2\pi}{3}$, dans le deuxième quadrant. Sinus est positif et cosinus est négatif dans le deuxième quadrant, donc
$$
\sin\frac{2\pi}{3} = +\sqrt{\frac{1 + \dfrac{1}{2}}{2}} = \frac{\sqrt{3}}{2} ,
\qquad
\cos\frac{2\pi}{3} = -\sqrt{\frac{1 - \dfrac{1}{2}}{2}} = -\frac{1}{2} ,
$$
en accord avec les valeurs connues.

::grafico{curve="cos(t),sin(t),0,6.29;0.25*cos(t),0.25*sin(t),0,4.19;0.45*cos(t),0.45*sin(t),0,2.09" vettori="0,0,-0.5,-0.866,α;0,0,-0.5,0.866,α/2" segmenti="-0.5,-0.866,-0.5,0.866" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 legenda=0 titolo="L’angle $\alpha = \dfrac{4\pi}{3}$ se trouve dans le troisième quadrant et son demi-angle $\dfrac{2\pi}{3}$ se trouve dans le second, de sorte que les deux formules prennent le signe $+$ pour le sinus et $-$ pour le cosinus"}

Si seulement un intervalle pour $\alpha$ est donné, divisez l’intervalle par $2$. De $\dfrac{3\pi}{2} < \alpha < 2\pi$ il s’ensuit que $\dfrac{3\pi}{4} < \dfrac{\alpha}{2} < \pi$, donc le demi-angle se trouve dans le second quadrant.
:::

:::esempio{titolo="La moitié d’un angle du quatrième quadrant"}
Soit $\cos\alpha = \dfrac{1}{9}$ avec $\dfrac{3\pi}{2} < \alpha < 2\pi$. Le demi-angle satisfait $\dfrac{3\pi}{4} < \dfrac{\alpha}{2} < \pi$, donc il se trouve dans le second quadrant, où le sinus est positif et le cosinus est négatif. Par les formules de demi-angle,
$$
\sin\frac{\alpha}{2} = \sqrt{\frac{1 - \dfrac{1}{9}}{2}} = \sqrt{\frac{4}{9}} = \frac{2}{3} ,
\qquad
\cos\frac{\alpha}{2} = -\sqrt{\frac{1 + \dfrac{1}{9}}{2}} = -\sqrt{\frac{5}{9}} = -\frac{\sqrt{5}}{3} .
$$
:::

::::teorema{#tangente-bisezione titolo="Tangente de l’angle moitié"}
Pour $\alpha \neq \pi + 2k\pi$,
$$
\tan\frac{\alpha}{2} = \frac{\sin\alpha}{1 + \cos\alpha} ,
$$
et pour $\alpha \neq k\pi$ nous avons aussi
$$
\tan\frac{\alpha}{2} = \frac{1 - \cos\alpha}{\sin\alpha} .
$$
Aucune des deux formules ne contient de racines carrées, de sorte que chacune donne le signe correct sans vérifier le quadrant. Cependant, les deux $\sin\alpha$ et $\cos\alpha$ doivent être connus. Par exemple,
$$
\tan\frac{\pi}{8} = \frac{1 - \cos\dfrac{\pi}{4}}{\sin\dfrac{\pi}{4}} = \frac{1 - \dfrac{\sqrt{2}}{2}}{\dfrac{\sqrt{2}}{2}} = \frac{2 - \sqrt{2}}{\sqrt{2}} = \sqrt{2} - 1 .
$$

:::dimostrazione
L’idée est de multiplier le numérateur et le dénominateur de $\dfrac{\sin\frac{\alpha}{2}}{\cos\frac{\alpha}{2}}$ par un facteur qui donne les formules à double angle. Pour $\alpha \neq \pi + 2k\pi$, nous avons $\cos\dfrac{\alpha}{2} \neq 0$, et le multiplier par $2\cos\dfrac{\alpha}{2}$ donne
$$
\tan\frac{\alpha}{2} = \frac{2\sin\dfrac{\alpha}{2}\cos\dfrac{\alpha}{2}}{2\cos^2\dfrac{\alpha}{2}} = \frac{\sin\alpha}{1 + \cos\alpha} ,
$$
parce que le numérateur est $\sin\alpha$ par la formule sinusoïdale double angle et le dénominateur est $1 + \cos\alpha$ par la deuxième formule de réduction de puissance. Pour $\alpha \neq k\pi$, nous avons également $\sin\dfrac{\alpha}{2} \neq 0$. Multiplier par $2\sin\dfrac{\alpha}{2}$ donne plutôt $2\sin^2\dfrac{\alpha}{2} = 1 - \cos\alpha$ dans le numérateur et $\sin\alpha$ dans le dénominateur.
:::
::::

## Changement de variable par la tangente de l’angle moitié

::::teorema{#parametriche titolo="Changement de variable par la tangente de l’angle moitié"}
Soit $x \neq \pi + 2k\pi$ et laisser $t = \tan\dfrac{x}{2}$. Alors
$$
\sin x = \frac{2t}{1 + t^2} ,
\qquad
\cos x = \frac{1 - t^2}{1 + t^2} .
$$
Si en plus $x \neq \dfrac{\pi}{2} + k\pi$, alors $\tan x = \dfrac{2t}{1 - t^2}$. Les formules expriment le sinus et le cosinus en termes d’un $t$ unique inconnu sans racines carrées. Par conséquent, toute expression rationnelle dans $\sin x$ et $\cos x$ devient une expression rationnelle dans $t$. Par exemple, si $t = 2$, nous obtenons
$$
\sin x = \frac{4}{5} ,
\qquad
\cos x = \frac{1 - 4}{5} = -\frac{3}{5} .
$$

:::dimostrazione
Par la formule sinusale double angle et l’identité pythagorienne, nous pouvons écrire
$$
\sin x = \frac{2\sin\dfrac{x}{2}\cos\dfrac{x}{2}}{1} = \frac{2\sin\dfrac{x}{2}\cos\dfrac{x}{2}}{\sin^2\dfrac{x}{2} + \cos^2\dfrac{x}{2}} .
$$
Par hypothèse $x \neq \pi + 2k\pi$, donc $\dfrac{x}{2} \neq \dfrac{\pi}{2} + k\pi$ et $\cos\dfrac{x}{2} \neq 0$. La division du numérateur et du dénominateur par $\cos^2\dfrac{x}{2}$ donne $\sin x = \dfrac{2t}{t^2 + 1}$. De même, $\cos x = \dfrac{\cos^2\dfrac{x}{2} - \sin^2\dfrac{x}{2}}{\cos^2\dfrac{x}{2} + \sin^2\dfrac{x}{2}}$, et la même division donne $\cos x = \dfrac{1 - t^2}{1 + t^2}$. En prenant le quotient des deux formules, on obtient la formule pour $\tan x$.
:::
::::

:::osservazione{#significato-parametriche titolo="Interprétation géométrique du paramètre"}
Soit $P(\cos x, \sin x)$ un point sur le cercle de l’unité distinct de $A(-1, 0)$. La droite $AP$ a une pente
$$
\frac{\sin x - 0}{\cos x - (-1)} = \frac{\sin x}{1 + \cos x} = \tan\frac{x}{2} = t ,
$$
par la formule tangente demi-angle. $t$ est donc la coordonnée verticale du point $T$ où la droite $AP$ coupe l’axe $y$, et l’angle $O\widehat{A}P$ mesure $\dfrac{x}{2}$, la moitié de l’angle central. Comme $t$ varie au-dessus de $\mathbb{R}$, le point $P$ trace l’ensemble du cercle, sauf le point $A$, qui correspond aux angles $x = \pi + 2k\pi$ exclus des formules.

::grafico{curve="cos(t),sin(t),0,6.29" linee="-1,0 1,1" vettori="0,0,0.6,0.8,P" punti="-1,0,pieno,A;0,0.5,pieno,T" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 legenda=0 titolo="Pour $t = \dfrac{1}{2}$, la droite passant par $A(-1, 0)$ avec la pente $t$ correspond au cercle à $P\left( \dfrac{3}{5}, \dfrac{4}{5} \right)$ et l’axe $y$ à $T\left( 0, \dfrac{1}{2} \right)$"}

:::

:::esempio{titolo="Convertir une expression en forme rationnelle"}
Express $E = 2\sin x + \cos x - 1$ en termes de $t = \tan\dfrac{x}{2}$ pour $x \neq \pi + 2k\pi$ :
$$
E = \frac{4t}{1 + t^2} + \frac{1 - t^2}{1 + t^2} - \frac{1 + t^2}{1 + t^2} = \frac{4t - 2t^2}{1 + t^2} = \frac{2t\,(2 - t)}{1 + t^2} .
$$
Le dénominateur $1 + t^2$ est toujours positif, donc $E = 0$ quand $t = 0$ ou $t = 2$. La valeur exclue $x = \pi$ doit être examinée séparément et donne $E = 2 \cdot 0 + (-1) - 1 = -2$, qui diffère de $0$.
:::

:::attenzione
Les valeurs $x = \pi + 2k\pi$ doivent être vérifiées car la substitution n’est pas définie à ces valeurs. Dans l’équation $\sin x + \cos x + 1 = 0$, la substitution donne
$$
\frac{2t + 1 - t^2 + 1 + t^2}{1 + t^2} = \frac{2t + 2}{1 + t^2} = 0 ,
$$
c’est-à-dire $t = -1$ et $x = -\dfrac{\pi}{2} + 2k\pi$. La valeur $x = \pi$ satisfait également l’équation, puisque $\sin\pi + \cos\pi + 1 = 0 - 1 + 1 = 0$ et utiliser la substitution seule perdrait cette solution. Voir le chapitre sur les équations trigonométriques.
:::

## Transformation d’un produit en somme et d’une somme en produit<span id="formules-de-la-somme-des-produits-et-des-produits"></span>

::::teorema{#werner titolo="Formules de Werner pour transformer un produit en somme"}
Pour deux nombres réels $\alpha$ et $\beta$, les identités suivantes sont conservées :
$$
\begin{aligned}
\sin\alpha\cos\beta &= \frac{1}{2}\big( \sin(\alpha + \beta) + \sin(\alpha - \beta) \big) , \\[6pt]
\cos\alpha\cos\beta &= \frac{1}{2}\big( \cos(\alpha + \beta) + \cos(\alpha - \beta) \big) , \\[6pt]
\sin\alpha\sin\beta &= \frac{1}{2}\big( \cos(\alpha - \beta) - \cos(\alpha + \beta) \big) .
\end{aligned}
$$
Les formules de Werner expriment un produit de fonctions trigonométriques comme une somme. Par exemple,
$$
\cos\frac{5\pi}{12}\cos\frac{\pi}{12} = \frac{1}{2}\left( \cos\frac{\pi}{2} + \cos\frac{\pi}{3} \right) = \frac{1}{2}\left( 0 + \frac{1}{2} \right) = \frac{1}{4} .
$$

:::dimostrazione
Ajouter le terme sinusum et les formules de différence par terme :
$$
\sin(\alpha + \beta) + \sin(\alpha - \beta) = 2\sin\alpha\cos\beta ,
$$
parce que les termes $\cos\alpha\sin\beta$ ont des signes opposés et annulent. La division par $2$ donne la première formule. L’ajout de la somme de cosinus et des formules de différence annule les termes $\sin\alpha\sin\beta$ et donne $\cos(\alpha + \beta) + \cos(\alpha - \beta) = 2\cos\alpha\cos\beta$. La soustraction de la formule de la somme de cosinus à la formule de la différence de cosinus annule plutôt les termes $\cos\alpha\cos\beta$ et donne $\cos(\alpha - \beta) - \cos(\alpha + \beta) = 2\sin\alpha\sin\beta$.
:::
::::

::::teorema{#prostaferesi titolo="Formules de transformation d’une somme en produit"}
Pour deux nombres réels $p$ et $q$, les identités suivantes sont conservées :
$$
\begin{aligned}
\sin p + \sin q &= 2\sin\frac{p + q}{2}\cos\frac{p - q}{2} , \\[6pt]
\sin p - \sin q &= 2\cos\frac{p + q}{2}\sin\frac{p - q}{2} , \\[6pt]
\cos p + \cos q &= 2\cos\frac{p + q}{2}\cos\frac{p - q}{2} , \\[6pt]
\cos p - \cos q &= -2\sin\frac{p + q}{2}\sin\frac{p - q}{2} .
\end{aligned}
$$
Les formules de somme à produit expriment une somme ou une différence en tant que produit. Chaque formule contient la moitié de la somme $\dfrac{p + q}{2}$ et la moitié de la différence $\dfrac{p - q}{2}$ des angles. Par exemple,
$$
\sin\frac{5\pi}{12} + \sin\frac{\pi}{12} = 2\sin\frac{\pi}{4}\cos\frac{\pi}{6} = 2 \cdot \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} = \frac{\sqrt{6}}{2} .
$$
Un produit est zéro quand l’un de ses facteurs est zéro, de sorte que la forme du produit est utile pour résoudre les équations, comme le montre le chapitre sur les équations trigonométriques.

:::dimostrazione
Définit $\alpha = \dfrac{p + q}{2}$ et $\beta = \dfrac{p - q}{2}$, de sorte que $\alpha + \beta = p$ et $\alpha - \beta = q$. Multiplier la première des formules de Werner par $2$ donne
$$
2\sin\frac{p + q}{2}\cos\frac{p - q}{2} = \sin p + \sin q ,
$$
qui est la première formule de somme à produit. Avec la même substitution, la deuxième formule de Werner donne la troisième formule de somme à produit, et la troisième formule de Werner donne $2\sin\dfrac{p + q}{2}\sin\dfrac{p - q}{2} = \cos q - \cos p$, la quatrième formule de somme à produit. La deuxième formule suit la première avec $-q$ au lieu de $q$, puisque $\sin(-q) = -\sin q$.
:::
::::

:::esempio{titolo="Écrire une somme de deux sinusoïdes comme produit"}
Pour l’expression $\sin 3x + \sin x$, la moitié de la somme des angles est $2x$ et la moitié de leur différence est $x$, donc
$$
\sin 3x + \sin x = 2\sin 2x\cos x .
$$
Le facteur $2\cos x$ s’étend entre $-2$ et $2$, et le graphique de la somme reste entre les courbes $y = 2\cos x$ et $y = -2\cos x$, les touchant aux points où $\sin 2x = \pm 1$. L’expression est zéro lorsque $\sin 2x = 0$ ou $\cos x = 0$, c’est-à-dire lorsque $x = k\dfrac{\pi}{2}$.

::grafico{f="sin(3*x)+sin(x);2*cos(x);-2*cos(x)" xmin=-4 xmax=4 ymin=-2.5 ymax=2.5 legenda="y = \sin 3x + \sin x;y = 2\cos x;y = -2\cos x" titolo="Le graphique de $\sin 3x + \sin x = 2\sin 2x\cos x$ reste entre les courbes $y = 2\cos x$ et $y = -2\cos x$ et est zéro aux multiples de $\dfrac{\pi}{2}$"}

:::

:::attenzione
Le signe moins dans la quatrième formule de somme à produit est nécessaire. Pour $p = 0$ et $q = \pi$, nous avons $\cos 0 - \cos\pi = 1 - (-1) = 2$, et la formule donne $-2\sin\dfrac{\pi}{2}\sin\left( -\dfrac{\pi}{2} \right) = -2 \cdot 1 \cdot (-1) = 2$. L’omission du signe moins donnerait $-2$.
:::

## Angle auxiliaire

:::definizione{#angolo-aggiunto titolo="Angle auxiliaire"}
Soient $a$ et $b$ soient deux nombres réels qui ne sont pas à la fois zéro et que $r = \sqrt{a^2 + b^2}$. Un **angle auxiliaire** pour l’expression $a\sin x + b\cos x$ est un angle $\varphi$ tel que
$$
\begin{cases}
\cos\varphi = \dfrac{a}{r} \\[8pt]
\sin\varphi = \dfrac{b}{r}
\end{cases}
$$
Les deux conditions sont compatibles car $\left( \dfrac{a}{r} \right)^2 + \left( \dfrac{b}{r} \right)^2 = \dfrac{a^2 + b^2}{r^2} = 1$. En d’autres termes, $r$ est la distance entre le point $(a, b)$ et l’origine, et $\varphi$ est l’angle que le segment de l’origine à $(a, b)$ fait avec l’axe $x$ positif. Pour $a = \sqrt{3}$ et $b = 1$, nous avons $r = 2$, $\cos\varphi = \dfrac{\sqrt{3}}{2}$ et $\sin\varphi = \dfrac{1}{2}$, donc $\varphi = \dfrac{\pi}{6}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29;0.6*cos(t),0.6*sin(t),0,0.524" vettori="0,0,1.732,1,(a, b)" segmenti="1.732,0,1.732,1" etichette="0.8,0.18,φ" xmin=-2.5 xmax=2.5 ymin=-2.3 ymax=2.3 uguale=1 legenda=0 titolo="Le point $(a, b) = \left( \sqrt{3}, 1 \right)$ est à une distance de $r = 2$ de l’origine. L’angle auxiliaire $\varphi = \dfrac{\pi}{6}$ est l’angle d’inclinaison du segment depuis l’origine jusqu’au point d’arrivée."}

Si $a > 0$, l’angle $\varphi = \arctan\dfrac{b}{a}$ satisfait aux deux conditions. Si $a < 0$, l’angle qui les satisfait est $\varphi = \arctan\dfrac{b}{a} + \pi$.
:::

::::teorema{#formula-angolo-aggiunto titolo="Formule de l’angle auxiliaire"}
Soient $a$ et $b$ soient des nombres qui ne sont pas à la fois zéro, que $r = \sqrt{a^2 + b^2}$ et que $\varphi$ soient l’angle auxiliaire. Pour chaque $x$,
$$
a\sin x + b\cos x = r\sin(x + \varphi) .
$$
$a\sin x + b\cos x$ est donc un sinusoïde d’amplitude $r$ et de période $2\pi$. Ses valeurs remplissent l’intervalle $[-r, r]$, avec un maximum de $r$ lorsque $x + \varphi = \dfrac{\pi}{2} + 2k\pi$ et un minimum de $-r$ lorsque $x + \varphi = \dfrac{3\pi}{2} + 2k\pi$. Par exemple, $3\sin x + 4\cos x = 5\sin(x + \varphi)$ avec $\varphi = \arctan\dfrac{4}{3}$, de sorte que l’expression prend précisément les valeurs entre $-5$ et $5$.

:::dimostrazione
Expandez le côté droit en utilisant la formule sinus et appliquer les deux conditions définissant $\varphi$ :
$$
r\sin(x + \varphi) = r\sin x\cos\varphi + r\cos x\sin\varphi = r \cdot \frac{a}{r}\sin x + r \cdot \frac{b}{r}\cos x = a\sin x + b\cos x .
$$
:::
::::

:::esempio{titolo="Maximum et minimum d’une combinaison de sinus et de cosinus"}
Pour $f(x) = \sqrt{3}\sin x + \cos x$, nous avons $r = 2$ et $\varphi = \dfrac{\pi}{6}$, donc
$$
f(x) = 2\sin\left( x + \frac{\pi}{6} \right) .
$$
Le $2$ maximal se produit lorsque $x + \dfrac{\pi}{6} = \dfrac{\pi}{2} + 2k\pi$, c’est-à-dire à $x = \dfrac{\pi}{3} + 2k\pi$. Le $-2$ minimum se produit lorsque $x + \dfrac{\pi}{6} = \dfrac{3\pi}{2} + 2k\pi$, c’est-à-dire à $x = \dfrac{4\pi}{3} + 2k\pi$. Le graphique de $f$ est le graphique de $2\sin x$ déplacé vers la gauche par $\dfrac{\pi}{6}$.

::grafico{f="sqrt(3)*sin(x)+cos(x);2*sin(x)" punti="1.047,2,pieno;4.189,-2,pieno" xmin=-1 xmax=7 ymin=-2.5 ymax=2.5 legenda="y = \sqrt{3}\sin x + \cos x;y = 2\sin x" titolo="Le graphique de $\sqrt{3}\sin x + \cos x = 2\sin\left( x + \dfrac{\pi}{6} \right)$ est le graphique de $2\sin x$ déplacé $\dfrac{\pi}{6}$ à gauche. Le $2$ maximal se produit à $x = \dfrac{\pi}{3}$ et le $-2$ minimum à $x = \dfrac{4\pi}{3}$"}

:::

:::esempio{titolo="Angle auxiliaire dans un autre quadrant"}
Pour $\sin x - \cos x$, nous avons $a = 1$ et $b = -1$, donc $r = \sqrt{2}$, $\cos\varphi = \dfrac{\sqrt{2}}{2}$ et $\sin\varphi = -\dfrac{\sqrt{2}}{2}$. Le point $(1, -1)$ se trouve dans le quatrième quadrant et $\varphi = -\dfrac{\pi}{4}$, donc
$$
\sin x - \cos x = \sqrt{2}\sin\left( x - \frac{\pi}{4} \right) .
$$
Pour $-\sin x + \sqrt{3}\cos x$, nous avons $a = -1$ et $b = \sqrt{3}$, donc $r = 2$, $\cos\varphi = -\dfrac{1}{2}$ et $\sin\varphi = \dfrac{\sqrt{3}}{2}$. Le point $\left( -1, \sqrt{3} \right)$ se trouve dans le deuxième quadrant et $\varphi = \dfrac{2\pi}{3}$. Par conséquent, $-\sin x + \sqrt{3}\cos x = 2\sin\left( x + \dfrac{2\pi}{3} \right)$.
:::

:::osservazione{#angolo-aggiunto-fisica titolo="Superposition de deux mouvements harmoniques simples"}
En physique, la formule de l’angle auxiliaire décrit la somme de deux oscillations avec la même fréquence angulaire $\omega$. Si la position d’un point est donnée par $s(t) = 3\sin(\omega t) + 4\cos(\omega t)$, alors $s(t) = 5\sin(\omega t + \varphi)$ avec $\varphi = \arctan\dfrac{4}{3}$. Le mouvement est donc encore simple harmonique, avec l’amplitude $5$, la même fréquence angulaire, et la phase initiale $\varphi$. Pour le graphique de $y = A\sin(\omega x + \varphi)$, voir le chapitre sur les angles et les fonctions trigonométriques.
:::

## Identités trigonométriques et angles non remarquables<span id="identités-et-angles-autres-que-les-angles-spéciaux-standard"></span>

:::osservazione{#verifica-identita titolo="Vérification d’une identité"}
Pour vérifier une identité, déterminez d’abord les valeurs de la variable pour laquelle les deux membres sont définis. Puis transformer un côté, généralement l’un plus compliqué, en l’autre, ou transformer les deux en la même expression. Par exemple, dans le domaine de l’égalité
$$
\frac{\sin 2x}{1 + \cos 2x} = \tan x
$$
le côté gauche est défini lorsque $\cos 2x \neq -1$, c’est-à-dire lorsque $x \neq \dfrac{\pi}{2} + k\pi$, et le côté droit est défini pour les mêmes valeurs. Par les formules à double angle,
$$
\frac{\sin 2x}{1 + \cos 2x} = \frac{2\sin x\cos x}{1 + 2\cos^2 x - 1} = \frac{2\sin x\cos x}{2\cos^2 x} = \frac{\sin x}{\cos x} = \tan x ,
$$
où annuler $\cos x$ est valide parce que $\cos x \neq 0$. L’identité tient donc pour chaque $x \neq \dfrac{\pi}{2} + k\pi$.
:::

:::esempio{titolo="Deux identités utilisant les formules à double angle"}
Pour chaque $x$, nous avons $\cos^4 x - \sin^4 x = \cos 2x$. En effet, le côté gauche est une différence de carrés, et
$$
\cos^4 x - \sin^4 x = \left( \cos^2 x - \sin^2 x \right)\left( \cos^2 x + \sin^2 x \right) = \cos 2x \cdot 1 = \cos 2x .
$$
Pour chaque $x$, nous avons aussi $\sin 4x = 4\sin x\cos x\cos 2x$. Appliquer la formule double angle sinusal deux fois, d’abord sur l’angle $2x$ puis sur l’angle $x$ :
$$
\sin 4x = 2\sin 2x\cos 2x = 2 \cdot 2\sin x\cos x \cdot \cos 2x = 4\sin x\cos x\cos 2x .
$$
:::

:::teorema{#valori-non-notevoli titolo="Fonctions trigonométriques de 15°, 75°, 22,5° et 67,5°"}
Le tableau donne les valeurs suivantes.

| angle | $\sin$ | $\cos$ | $\tan$ |
| --- | --- | --- | --- |
| $15^\circ = \dfrac{\pi}{12}$ | $\dfrac{\sqrt{6} - \sqrt{2}}{4}$ | $\dfrac{\sqrt{6} + \sqrt{2}}{4}$ | $2 - \sqrt{3}$ |
| $75^\circ = \dfrac{5\pi}{12}$ | $\dfrac{\sqrt{6} + \sqrt{2}}{4}$ | $\dfrac{\sqrt{6} - \sqrt{2}}{4}$ | $2 + \sqrt{3}$ |
| $22.5^\circ = \dfrac{\pi}{8}$ | $\dfrac{\sqrt{2 - \sqrt{2}}}{2}$ | $\dfrac{\sqrt{2 + \sqrt{2}}}{2}$ | $\sqrt{2} - 1$ |
| $67.5^\circ = \dfrac{3\pi}{8}$ | $\dfrac{\sqrt{2 + \sqrt{2}}}{2}$ | $\dfrac{\sqrt{2 - \sqrt{2}}}{2}$ | $\sqrt{2} + 1$ |

Les valeurs de $15^\circ$ découlent des formules de différence avec $15^\circ = 45^\circ - 30^\circ$, et celles de $22.5^\circ$ avec $\alpha = 45^\circ$. Les angles $75^\circ$ et $67.5^\circ$ sont complémentaires aux $15^\circ$ et $22.5^\circ$, respectivement, si sinus et cosinus et la tangente est remplacée par son réciproque. Par exemple, $\dfrac{1}{2 - \sqrt{3}} = \dfrac{2 + \sqrt{3}}{4 - 3} = 2 + \sqrt{3}$. Les identités de angles associés donnent ensuite des valeurs pour d’autres angles, comme $\cos 105^\circ = \cos(180^\circ - 75^\circ) = -\dfrac{\sqrt{6} - \sqrt{2}}{4}$.
:::

:::esempio{titolo="Construction géométrique de la tangente de 15°"}
Considérer le triangle $ABC$, à angle droit à $C$, avec $B\widehat{A}C = 60^\circ$ et $A\widehat{B}C = 30^\circ$, et avec $\overline{AC} = 1$. Puis $\overline{AB} = 2$ et $\overline{BC} = \sqrt{3}$. Étendre le côté $CB$ au-delà de $B$ jusqu’au point $D$ avec $\overline{BD} = \overline{AB} = 2$. Triangle $ABD$ est isocèle avec la base $AD$, et son angle extérieur $A\widehat{B}C = 30^\circ$ est la somme des deux angles de base égaux. Donc $A\widehat{D}C = 15^\circ$, et dans le triangle de droite $ACD$,
$$
\tan 15^\circ = \frac{\overline{AC}}{\overline{CD}} = \frac{1}{2 + \sqrt{3}} = \frac{2 - \sqrt{3}}{4 - 3} = 2 - \sqrt{3} ,
$$
en accord avec la valeur obtenue à l’aide de la formule de différence tangente.

::grafico{assi=0 uguale=1 linee="-3.732,0 0,0 0,1 -3.732,0;-1.732,0 0,1" punti="0,0,pieno;0,1,pieno;-1.732,0,pieno;-3.732,0,pieno" etichette="0.15,-0.2,C;0.15,1.15,A;-1.732,-0.25,B;-3.85,-0.25,D;-0.9,-0.25,√3;-2.7,-0.25,2;0.2,0.5,1;-3.1,0.12,15°;-1.35,0.12,30°" xmin=-4.2 xmax=0.6 ymin=-0.5 ymax=1.4 titolo="Le triangle $ABD$ est isocèle avec $\overline{BA} = \overline{BD} = 2$. L’angle à $D$ mesure $15^\circ$ et $\tan 15^\circ = \dfrac{1}{2 + \sqrt{3}} = 2 - \sqrt{3}$"}

:::

:::esempio{titolo="Expressions comportant des angles autres que les angles spéciaux standard"}
Les formules réduisent de nombreuses expressions impliquant d’autres angles à un angle spécial sans utiliser la table. Par les formules sinus et cosinus double-angle,
$$
\sin 15^\circ\cos 15^\circ = \frac{1}{2}\sin 30^\circ = \frac{1}{4} ,
\qquad
\cos^2 15^\circ - \sin^2 15^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2} .
$$
Par la deuxième formule somme-produit, avec la moitié du montant $45^\circ$ et la moitié de la différence $30^\circ$,
$$
\sin 75^\circ - \sin 15^\circ = 2\cos 45^\circ\sin 30^\circ = 2 \cdot \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{2}}{2} .
$$
Enfin, par la formule de réduction de puissance, $\cos^2 22.5^\circ = \dfrac{1 + \cos 45^\circ}{2} = \dfrac{2 + \sqrt{2}}{4}$.
:::
