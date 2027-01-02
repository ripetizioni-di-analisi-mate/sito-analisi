---
titolo: "Dérivées"
sommario: "Définir la dérivée et en donner une interprétation graphique. Calculer des dérivées à partir de la définition et des règles de dérivation. Repérer les points où une fonction n’est pas dérivable, introduire la différentielle et appliquer les dérivées à la vitesse, à l’accélération et au courant électrique."
---

## Taux de variation et nombre dérivé

:::definizione{#rapporto-incrementale titolo="Taux de variation"}
Soit $f$ une fonction définie sur un intervalle $I$ et que $x_0$ soit un point dans $I$. Lorsque la variable passe de $x_0$ à $x_0 + h$, avec $h \neq 0$ et $x_0 + h$ dans $I$, le nombre $h$ est appelé l’**augmentation** dans la variable, et la différence $f(x_0 + h) - f(x_0)$ est appelée l’accroissement dans la fonction. Le **taux d’accroissement** de $f$ à $x_0$ est le quotient
$$
\frac{f(x_0 + h) - f(x_0)}{h} .
$$
Considérer les points $P\big( x_0, f(x_0) \big)$ et $Q\big( x_0 + h, f(x_0 + h) \big)$ sur le graphique. La droite $PQ$ est appelée **droite de séparation**, et le taux d’accroissement est sa pente car c’est la différence dans les coordonnées verticales divisée par la différence dans les coordonnées horizontales. Pour $f(x) = x^2$, $x_0 = 1$ et $h = 2$, le taux d’accroissement est
$$
\frac{f(3) - f(1)}{2} = \frac{9 - 1}{2} = 4 ,
$$
Ainsi, la sécante à travers $P(1, 1)$ et $Q(3, 9)$ a la pente $4$ et l’équation $y = 4x - 3$.

::grafico{f="x^2;4*x-3" punti="1,1,pieno,P;3,9,pieno,Q" segmenti="1,1,3,1;3,1,3,9" xmin=-2 xmax=4 ymin=-2 ymax=12 legenda="y = x^2;y = 4x - 3" titolo="Le sécant à travers $P(1, 1)$ et $Q(3, 9)$ a la pente $\dfrac{9 - 1}{3 - 1} = 4$, égale au taux d’accroissement de $x^2$ à $x_0 = 1$ avec $h = 2$"}

:::

:::esempio{titolo="Le taux d’accroissement que l’accroissement devient petit"}
Pour $f(x) = x^2$ et $x_0 = 1$, avec $h$ n’importe quel nombre autre que $0$, nous avons
$$
\frac{(1 + h)^2 - 1}{h} = \frac{1 + 2h + h^2 - 1}{h} = \frac{h\,(2 + h)}{h} = 2 + h .
$$
Lorsque $h = 2$, le quotient est $4$, lorsque $h = 1$ est $3$, lorsque $h = 0.1$ est $2.1$, et lorsque $h = 0.01$ est $2.01$. Comme $h$ approche $0$, le taux d’accroissement s’approche donc $2$. Ce numéro est appelé dérivée de $x^2$ à $1$.
:::

:::definizione{#derivata titolo="Nombre dérivé en un point"}
Un point $x_0$ d’un intervalle $I$ est appelé un **point intérieur** de $I$ s’il y a un voisinage $I(x_0)$ contenu dans $I$, c’est-à-dire si $x_0$ n’est pas un point final de l’intervalle. Soit $f$ une fonction définie sur $I$ et soit $x_0$ un point intérieur de $I$. La fonction $f$ est **dérivable** à $x_0$ si la limite du taux d’accroissement est $h \to 0$ et *finie*. Cette limite est appelée **dérivée** de $f$ à $x_0$ et est indiquée par $f'(x_0)$ :
$$
f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h} .
$$
Les symboles $y'(x_0)$ et $\dfrac{df}{dx}(x_0)$ sont également utilisés. La dérivée mesure la rapidité des changements de $f$ près de $x_0$. Pour $f(x) = x^2$, le taux d’accroissement à $1$ est $2 + h$, donc $f'(1) = \displaystyle\lim_{h \to 0} (2 + h) = 2$.
:::

:::esempio{titolo="La différenciation d’une fonction cubique en utilisant la définition"}
Nous calculons la dérivée de $f(x) = x^3$ à $x_0 = 2$. Comme $(2 + h)^3 = 8 + 12h + 6h^2 + h^3$, le taux d’accroissement est
$$
\frac{(2 + h)^3 - 8}{h} = \frac{12h + 6h^2 + h^3}{h} = 12 + 6h + h^2 .
$$
Comme $h \to 0$, les deux derniers termes approchent $0$, donc $f'(2) = 12$. Avant l’annulation du facteur $h$, la limite a la forme indéterminée $\dfrac{0}{0}$, comme toujours lors du calcul d’une dérivée de la définition.
:::

:::definizione{#derivata-destra-sinistra titolo="Dérivée à droite et dérivée à gauche"}
Ne prenant la limite du taux d’accroissement que sous la forme de $h \to 0^+$ ou de $h \to 0^-$ donne respectivement **dérivée de droite** et **dérivée de gauche** de $f$ à $x_0$ :
$$
f'_+(x_0) = \lim_{h \to 0^+} \frac{f(x_0 + h) - f(x_0)}{h} ,
\qquad
f'_-(x_0) = \lim_{h \to 0^-} \frac{f(x_0 + h) - f(x_0)}{h} .
$$
Une limite existe si et seulement si les limites de droite et de gauche existent et sont égales, comme le montre le chapitre sur les limites. Par conséquent, $f$ est dérivable à $x_0$ si et *seulement si* les deux dérivées existent, sont finis et sont égaux. Pour $f(x) = |x|$ et $x_0 = 0$, le taux d’accroissement est $\dfrac{|h|}{h}$, ce qui équivaut à $1$ pour $h > 0$ et $-1$ pour $h < 0$. Ainsi, $f'_+(0) = 1$ et $f'_-(0) = -1$, et la fonction $|x|$ n’est *pas* dérivable à $0$.

Les dérivées de droite et de gauche sont également utilisés aux extrémités d’un intervalle fermé. Nous disons que $f$ est dérivable sur $[a, b]$ si elle est dérivable à chaque point de $(a, b)$ et si les deux $f'_+(a)$ et $f'_-(b)$ existent et sont finis.
:::

:::definizione{#funzione-derivata titolo="La fonction dérivée"}
Si $f$ est dérivable à chaque point d’un intervalle, il est dit qu’il est dérivable sur cet intervalle. Dans ce cas, en attribuant à chaque $x$ le nombre $f'(x)$ donne une nouvella fonction, la **fonction dérivée** $f'$. Pour $f(x) = x^2$ et tout $x$, le taux d’accroissement est
$$
\frac{(x + h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h ,
$$
qui approche $2x$ comme $h \to 0$. Ainsi, $f'(x) = 2x$. Cette formule donne la dérivée de $x^2$ à tout moment sans avoir à reprendre la limite. Par exemple, $f'(1) = 2$, $f'(-3) = -6$ et $f'(0) = 0$.
:::

## Interprétation géométrique et tangente à la courbe

:::definizione{#retta-tangente titolo="Droite tangente"}
$h$ approche de $0$, le point $Q$ se déplace le long du graphique vers $P$, et la droite de séquent $PQ$ tourne autour de $P$. Si $f$ est dérivable à $x_0$, la pente de la droite de séparation approche $f'(x_0)$. La **droite tangente** au graphique de $f$ au point $P\big( x_0, f(x_0) \big)$ est la droite qui passe par $P$ et a la pente $f'(x_0)$ :
$$
y - f(x_0) = f'(x_0)\,(x - x_0) .
$$
$f'(x_0)$ est donc la pente de la droite tangente au point avec la coordonnée horizontale $x_0$. C’est l’**interprétation géométrique** de la dérivée. Pour $f(x) = x^2$ et $x_0 = 1$, nous avons $f(1) = 1$ et $f'(1) = 2$, donc la droite tangente est
$$
y - 1 = 2\,(x - 1) ,
\qquad
\text{C’est-à-dire,}
\qquad
y = 2x - 1 .
$$
Si $f'(x_0) = 0$, la droite tangente est horizontale. Pour $x^2$, cela se produit à $x_0 = 0$, où la droite tangente est l’axe $x$.

::grafico{f="x^2;2*x-1" punti="1,1,pieno,P" xmin=-2 xmax=4 ymin=-2 ymax=12 legenda="y = x^2;y = 2x - 1" titolo="La tangente au graphique de $x^2$ à $P(1, 1)$ a la pente $f'(1) = 2$. Les scants par $P$ approchent cette droite lorsque $h$ approche $0$"}

:::

:::osservazione{#retta-normale titolo="Inclinaison de la tangente et de la normale"}
La pente d’une droite est la tangente trigonométrique de l’angle $\alpha$ que la droite fait avec l’axe $x$ positif. Par conséquent, $f'(x_0) = \tan \alpha$, où $\alpha$ est l’angle que la droite tangente fait avec l’axe. Pour $f(x) = x^2$, nous avons $f'\left( \dfrac{1}{2} \right) = 1$, donc au point avec la coordonnée horizontale $\dfrac{1}{2}$, la droite tangente fait un angle de $\dfrac{\pi}{4}$ avec l’axe $x$.

La **Droite normale** à un graphique à $P$ est la droite perpendiculaire à la tangente à $P$. Deux droites sont perpendiculaires lorsque le produit de leurs pentes est $-1$, donc si $f'(x_0) \neq 0$, la droite normale a la pente $-\dfrac{1}{f'(x_0)}$. Pour $x^2$ au point $(1, 1)$, la droite normale est $y - 1 = -\dfrac{1}{2}\,(x - 1)$, c’est-à-dire $y = -\dfrac{x}{2} + \dfrac{3}{2}$.
:::

## Continuité et dérivabilité

::::teorema{#derivabilita-continuita titolo="Continuité des fonctions dérivables"}
Si $f$ est dérivable à $x_0$, alors $f$ est continu à $x_0$.

Il découle du théorème qu’une fonction qui n’est *pas* continue à $x_0$ n’est pas dérivable à $x_0$. Par exemple, la fonction qui équivaut à $x$ pour $x \leq 0$ et $x + 1$ pour $x > 0$ a un saut à $0$ parce que sa limite à droite est $1$ et $f(0) = 0$. Il n’est donc pas dissociable à $0$, et il n’est pas nécessaire de calculer le taux d’accroissement.

:::dimostrazione
L’idée est d’écrire l’accroissement dans la fonction comme produit du taux d’accroissement et $h$. Pour $h \neq 0$, nous avons l’identité
$$
f(x_0 + h) - f(x_0) = \frac{f(x_0 + h) - f(x_0)}{h} \cdot h .
$$
Comme $h \to 0$, le premier facteur approche $f'(x_0)$, qui est fini parce que $f$ est dérivable à $x_0$, et le second facteur approche $0$. Par la loi sur les produits pour les limites, la droite approche donc $f'(x_0) \cdot 0 = 0$. Il s’ensuit que
$$
\lim_{h \to 0} f(x_0 + h) = f(x_0) .
$$
Poser $x = x_0 + h$ transforme cette égalité en $\displaystyle\lim_{x \to x_0} f(x) = f(x_0)$, qui est la définition de la continuité à $x_0$.
:::
::::

:::attenzione
Une fonction continue en un point n’a *pas* besoin d’être dérivable là-bas. La fonction $f(x) = |x|$ est continue à $0$ parce que $\displaystyle\lim_{x \to 0} |x| = 0 = f(0)$, mais sa dérivée de droite est $1$ et sa dérivée de gauche est $-1$, donc à $0$ elle n’est pas dérivable. La pente du graphique change brusquement de $-1$ à $1$, et à $(0, 0)$, il n’y a pas de droite tangente.

::grafico{f="abs(x)" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-1 ymax=3 uguale=1 titolo="Le graphique de $|x|$ est continu à $0$, mais sa pente est $-1$ à gauche et $1$ à droite, donc à $(0, 0)$ la fonction n’est pas dérivable"}

:::

## Dérivées usuelles

:::teorema{#derivate-fondamentali titolo="Dérivées des fonctions élémentaires"}
Les formules suivantes sont retenues aux points indiqués

| $f(x)$ | $f'(x)$ | où |
| --- | --- | --- |
| $k$ (constante) | $0$ | $x \in \mathbb{R}$ |
| $x^n$, où $n$ est un nombre naturel | $n\,x^{n-1}$ | $x \in \mathbb{R}$ |
| $x^{a}$, où $a$ est réel | $a\,x^{a-1}$ | $x > 0$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $x > 0$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ | $x \neq 0$ |
| $\sin x$ | $\cos x$ | $x \in \mathbb{R}$ |
| $\cos x$ | $-\sin x$ | $x \in \mathbb{R}$ |
| $\tan x$ | $\dfrac{1}{\cos^2 x} = 1 + \tan^2 x$ | $x \neq \dfrac{\pi}{2} + k\pi$ |
| $e^{x}$ | $e^{x}$ | $x \in \mathbb{R}$ |
| $a^{x}$, où $a > 0$ | $a^{x} \ln a$ | $x \in \mathbb{R}$ |
| $\ln x$ | $\dfrac{1}{x}$ | $x > 0$ |
| $\log_a x$, où $a > 0$, $a \neq 1$ | $\dfrac{1}{x \ln a}$ | $x > 0$ |
| $\arcsin x$ | $\dfrac{1}{\sqrt{1 - x^2}}$ | $-1 < x < 1$ |
| $\arccos x$ | $-\dfrac{1}{\sqrt{1 - x^2}}$ | $-1 < x < 1$ |
| $\arctan x$ | $\dfrac{1}{1 + x^2}$ | $x \in \mathbb{R}$ |

La table nous permet de différencier les fonctions élémentaires sans calculer les limites. Par exemple, $\left( x^5 \right)' = 5x^4$ et $\left( \sqrt[3]{x} \right)' = \left( x^{\frac{1}{3}} \right)' = \dfrac{1}{3}\,x^{-\frac{2}{3}} = \dfrac{1}{3\sqrt[3]{x^2}}$ pour $x > 0$. Les formules pour les constantes, les puissances avec des exposants en nombre naturel, le sinus, le cosinus, la fonction exponentielle et le logarithme népérien sont prouvées en utilisant la définition de la dérivée. Les autres formules découlent des règles de dérivation.
:::

::::teorema{#derivate-costante-potenze titolo="Dérivées des constantes et des puissances"}
Pour chaque $x$ réel que nous avons
$$
(k)' = 0 ,
\qquad
\left( x^n \right)' = n\,x^{n-1} \quad \text{avec } n \text{ un numéro naturel, } n \geq 1 .
$$
En particulier, $(x)' = 1$, $\left( x^2 \right)' = 2x$ et $\left( x^3 \right)' = 3x^2$. Par la règle de puissance, la tangente au graphique de $x^3$ à $(1, 1)$ a la pente $3$, donc son équation est $y - 1 = 3\,(x - 1)$, c’est-à-dire $y = 3x - 2$.

:::dimostrazione
Pour la fonction constante $f(x) = k$, le taux d’accroissement est $\dfrac{k - k}{h} = 0$ pour chaque $h \neq 0$, donc sa limite est $0$.

Pour $f(x) = x^n$, l’idée est d’étendre $(x + h)^n$ en utilisant le théorème binôme et de factorer $h$. L’expansion est
$$
(x + h)^n = x^n + n\,x^{n-1} h + \binom{n}{2} x^{n-2} h^2 + \dots + h^n ,
$$
où chaque terme après les deux premiers contient un facteur de $h^2$. Soustraction de $x^n$ et division par $h$ donne
$$
\frac{(x + h)^n - x^n}{h} = n\,x^{n-1} + h \left( \binom{n}{2} x^{n-2} + \dots + h^{n-2} \right) .
$$
Le facteur multipliant $h$ approche $\dbinom{n}{2} x^{n-2}$, qui est fini, donc le deuxième terme approche $0$. Par conséquent, le taux d’accroissement approche $n\,x^{n-1}$. Pour $n = 3$, le calcul donne $\dfrac{(x + h)^3 - x^3}{h} = \dfrac{3x^2 h + 3x h^2 + h^3}{h} = 3x^2 + 3xh + h^2$, qui approche $3x^2$.
:::
::::

:::richiamo{titolo="Limites usuelles"}
On a
$$
\lim_{h \to 0} \frac{\sin h}{h} = 1 ,
\qquad
\lim_{h \to 0} \frac{1 - \cos h}{h} = 0 ,
\qquad
\lim_{h \to 0} \frac{e^{h} - 1}{h} = 1 ,
\qquad
\lim_{t \to 0} \frac{\ln (1 + t)}{t} = 1 .
$$
:::

::::teorema{#derivate-seno-coseno titolo="Dérivées du sinus et du cosinus"}
Pour chaque $x$, avec $x$ mesuré en radians, nous avons
$$
(\sin x)' = \cos x ,
\qquad
(\cos x)' = -\sin x .
$$
Par exemple, la tangente au graphique de $\sin x$ à l’origine a la pente $\cos 0 = 1$, donc c’est le bisecteur d’angle $y = x$. Près de $0$, la courbe représentative de la fonction sinusoïdale coïncide presque avec cette droite. C’est pourquoi $\sin x \approx x$ quand $x$ est petit.

::grafico{f="sin(x);x" punti="0,0,pieno" xmin=-4 xmax=4 ymin=-2 ymax=2 uguale=1 legenda="y = \sin x;y = x" titolo="La tangente au graphique de $\sin x$ à l’origine est la droite $y = x$ parce que $(\sin x)' = \cos x$ est égal à $1$ à $0$"}

:::dimostrazione
L’idée est d’utiliser la formule d’ajout d’angle pour le sinus et ensuite d’appliquer les limites standard. Comme $\sin(x + h) = \sin x \cos h + \cos x \sin h$, le taux d’accroissement pour sinus est
$$
\begin{aligned}
\frac{\sin(x + h) - \sin x}{h}
&= \frac{\sin x \cos h - \sin x + \cos x \sin h}{h} \\[6pt]
&= -\sin x \cdot \frac{1 - \cos h}{h} + \cos x \cdot \frac{\sin h}{h} .
\end{aligned}
$$
Comme $h \to 0$, le premier quotient approche $0$ et le second approche $1$ par les limites standard. La valeur de $x$ est fixe, donc $\sin x$ et $\cos x$ sont des constantes, et le taux d’accroissement approche $-\sin x \cdot 0 + \cos x \cdot 1 = \cos x$.

Pour le cosinus, nous utilisons $\cos(x + h) = \cos x \cos h - \sin x \sin h$. De même,
$$
\frac{\cos(x + h) - \cos x}{h} = -\cos x \cdot \frac{1 - \cos h}{h} - \sin x \cdot \frac{\sin h}{h} ,
$$
qui approche $-\cos x \cdot 0 - \sin x \cdot 1 = -\sin x$.
:::
::::

::::teorema{#derivate-esponenziale-logaritmo titolo="Dérivées de la fonction exponentielle et du logarithme"}
On a
$$
\left( e^{x} \right)' = e^{x} \quad \text{pour tout } x \text{ dans les chiffres réels} ,
\qquad
(\ln x)' = \frac{1}{x} \quad \text{pour tout } x > 0 .
$$
Ainsi, la fonction $e^{x}$ est son propre dérivée. À $(0, 1)$, la tangente au graphique de $e^{x}$ a la pente $e^{0} = 1$ et l’équation $y = x + 1$. À $(1, 0)$, la tangente au graphique de $\ln x$ a la pente $1$ et l’équation $y = x - 1$.

:::dimostrazione
Pour la fonction exponentielle, utilisez la propriété $e^{x + h} = e^{x} \cdot e^{h}$ et factor out $e^{x}$ :
$$
\frac{e^{x + h} - e^{x}}{h} = e^{x} \cdot \frac{e^{h} - 1}{h} .
$$
Selon la limite standard, le deuxième facteur approche $1$, de sorte que le taux d’accroissement approche $e^{x}$.

Pour le logarithme, avec $x > 0$, la différence de deux logarithmes est le logarithme du quotient, donc
$$
\frac{\ln(x + h) - \ln x}{h} = \frac{1}{h} \ln \left( 1 + \frac{h}{x} \right) = \frac{1}{x} \cdot \frac{\ln\left( 1 + \dfrac{h}{x} \right)}{\dfrac{h}{x}} ,
$$
où la dernière étape utilise la multiplication et la division par $x$. Définit $t = \dfrac{h}{x}$. Puisque $x$ est fixe, $t \to 0$ comme $h \to 0$, et par la limite standard, le quotient $\dfrac{\ln(1 + t)}{t}$ approche $1$. Par conséquent, le taux d’accroissement approche $\dfrac{1}{x}$.
:::
::::

## Règles de dérivation

:::teorema{#regole-somma-prodotto titolo="Dérivées de sommes et de produits"}
Soient $f$ et $g$ dérivables à $x$ et soit $k$ un nombre réel. Ensuite, $k f$, $f + g$ et $f g$ sont dérivables à $x$, et
$$
(k f)' = k f' ,
\qquad
(f + g)' = f' + g' ,
\qquad
(f g)' = f' g + f g' .
$$
Les deux premières règles nous permettent de différencier un terme polynôme par terme. Par exemple,
$$
\left( 3x^2 - 5x + 2 \right)' = 6x - 5 ,
\qquad
\left( x^2 \sin x \right)' = 2x \sin x + x^2 \cos x ,
\qquad
\left( x\,e^{x} \right)' = e^{x} + x\,e^{x} = (x + 1)\,e^{x} .
$$
Ces trois règles découlent de la définition de la dérivée et de la loi sur la somme et le produit pour les limites. Pour la règle du produit, ajouter et soustraire $f(x + h)\,g(x)$ dans le numérateur du taux d’accroissement.
:::

:::attenzione
La dérivée d’un produit diffère généralement de celle des dérivées. Pour $f(x) = g(x) = x$, le produit est $x^2$, dont la dérivée est $2x$, alors que le produit des dérivées est $1 \cdot 1 = 1$. La règle produit donne le résultat correct, $1 \cdot x + x \cdot 1 = 2x$.
:::

:::teorema{#regola-quoziente titolo="Dérivée d’un quotient"}
Soit les $f$ et $g$ être dérivables à $x$, avec $g(x) \neq 0$. $\dfrac{f}{g}$ est ensuite dérivable à $x$, et
$$
\left( \frac{f}{g} \right)' = \frac{f' g - f g'}{g^2} .
$$
Le paramètre $f = 1$ donne le cas spécial $\left( \dfrac{1}{g} \right)' = -\dfrac{g'}{g^2}$. Comme la règle du produit, la règle du quotient découle de la définition de la dérivée. Par exemple,
$$
\left( \frac{x - 1}{x + 2} \right)' = \frac{1 \cdot (x + 2) - (x - 1) \cdot 1}{(x + 2)^2} = \frac{3}{(x + 2)^2} \qquad \text{pour } x \neq -2 .
$$
La même règle donne la dérivée de la fonction tangente. Pour $x \neq \dfrac{\pi}{2} + k\pi$, nous avons
$$
(\tan x)' = \left( \frac{\sin x}{\cos x} \right)' = \frac{\cos x \cdot \cos x - \sin x \cdot (-\sin x)}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} .
$$
La division de chaque terme dans le numérateur de $\dfrac{\cos^2 x + \sin^2 x}{\cos^2 x}$ par le dénominateur donne également la forme $1 + \tan^2 x$.
:::

:::teorema{#derivata-funzione-composta titolo="Dérivée d’une fonction composée"}
Soit $g$ une fonction dérivable à $x$ et soit $f$ dérivable à $g(x)$. Ensuite, la fonction composite $y = f\big( g(x) \big)$ est dérivable à $x$, et
$$
\Big( f\big( g(x) \big) \Big)' = f'\big( g(x) \big) \cdot g'(x) .
$$
En mots, différenciez la fonction externe $f$, évaluez sa dérivée à la fonction interne $g(x)$, et multipliez par la dérivée de la fonction interne. Par exemple,
$$
\big( \sin (3x) \big)' = \cos (3x) \cdot 3 ,
\qquad
\left( \left( x^2 + 1 \right)^5 \right)' = 5 \left( x^2 + 1 \right)^4 \cdot 2x = 10x \left( x^2 + 1 \right)^4 ,
$$
$$
\left( e^{-x^2} \right)' = e^{-x^2} \cdot (-2x) ,
\qquad
\left( \ln \left( x^2 + 4 \right) \right)' = \frac{1}{x^2 + 4} \cdot 2x = \frac{2x}{x^2 + 4} .
$$
Dans le premier exemple, la fonction extérieure est sinus et la fonction interne est $3x$. La preuve est fournie au niveau universitaire.
:::

:::esempio{titolo="Puissances à base ou à exposant variable"}
Comme la fonction exponentielle et le logarithme népérien sont inverses, chaque puissance avec une base positive peut être écrite comme exponentielle avec la base $e$ et différenciée en utilisant la règle de dérivation des fonctions composées.

- Pour $a > 0$ nous avons $a^{x} = e^{x \ln a}$, donc $\left( a^{x} \right)' = e^{x \ln a} \cdot \ln a = a^{x} \ln a$. Par exemple, $\left( 2^{x} \right)' = 2^{x} \ln 2$.
- Pour $x > 0$ et pour $a$, nous avons $x^{a} = e^{a \ln x}$, donc $\left( x^{a} \right)' = e^{a \ln x} \cdot \dfrac{a}{x} = x^{a} \cdot \dfrac{a}{x} = a\,x^{a-1}$.
- Pour $x > 0$, nous avons $x^{x} = e^{x \ln x}$. La dérivée de l’exposant est $\ln x + x \cdot \dfrac{1}{x} = \ln x + 1$ par la règle du produit, donc $\left( x^{x} \right)' = x^{x} (\ln x + 1)$.

Les deux premières formules justifient les entrées correspondantes dans le tableau des dérivées de base.
:::

:::teorema{#derivata-funzione-inversa titolo="Dérivée d’une fonction réciproque"}
Soit $f$ une fonction continue sur un intervalle et soit strictement croissante ou en diminution stricte là, de sorte qu’il a une fonction réciproque $f^{-1}$. Si $f$ est dérivable à $x_0$ avec $f'(x_0) \neq 0$, alors $f^{-1}$ est dérivable à $y_0 = f(x_0)$, et
$$
\left( f^{-1} \right)'(y_0) = \frac{1}{f'(x_0)} .
$$
Le graphique de $f^{-1}$ est le reflet du graphique de $f$ sur la droite $y = x$. Cette réflexion échange les coordonnées horizontales et verticales et prend donc une droite tangente de pente $m$ à une de pente $\dfrac{1}{m}$. Par exemple, $f(x) = x^3 + x$ a dérivée $3x^2 + 1 > 0$, donc il est strictement croissant et inversible. Comme $f(1) = 2$ et $f'(1) = 4$, nous avons $\left( f^{-1} \right)'(2) = \dfrac{1}{4}$, même sans connaître une formule pour $f^{-1}$. La preuve est fournie au niveau universitaire.
:::

:::esempio{titolo="Dérivées de la sinusité inverse et de la tangente inverse"}
La fonction $y = \arcsin x$, pour $-1 < x < 1$, est l’inverse de $x = \sin y$ avec $-\dfrac{\pi}{2} < y < \dfrac{\pi}{2}$. Par le théorème de la fonction réciproque,
$$
(\arcsin x)' = \frac{1}{(\sin y)'} = \frac{1}{\cos y} = \frac{1}{\sqrt{1 - \sin^2 y}} = \frac{1}{\sqrt{1 - x^2}} ,
$$
où $\cos y = \sqrt{1 - \sin^2 y}$ parce que le cosinus est positif pour $-\dfrac{\pi}{2} < y < \dfrac{\pi}{2}$. De même, $y = \arctan x$ est l’inverse de $x = \tan y$, et puisque $(\tan y)' = 1 + \tan^2 y = 1 + x^2$, nous obtenons
$$
(\arctan x)' = \frac{1}{1 + x^2} .
$$
Par exemple, la tangente au graphique de $\arctan x$ à l’origine a la pente $1$ et est la droite $y = x$.
:::

## Dérivées d’ordre supérieur

:::definizione{#derivate-successive titolo="Dérivées successives"}
Si la fonction dérivée $f'$ est elle-même dérivable, sa dérivée est appelé **deuxième dérivée** de $f$ et est désigné par $f''$. La différenciation répétée donne le troisième dérivée $f'''$, le quatrième dérivée $f^{(4)}$, et, en général, le **$n$ème dérivée** $f^{(n)}$. Pour $f(x) = x^4 - 2x^3$, nous avons
$$
f'(x) = 4x^3 - 6x^2 ,
\qquad
f''(x) = 12x^2 - 12x ,
\qquad
f'''(x) = 24x - 12 ,
\qquad
f^{(4)}(x) = 24 ,
$$
et tous les dérivées suivants sont nuls. Le seconde dérivée mesure la variation de la pente de la droite tangente. Son signe détermine la concavité du graphique, comme il est indiqué dans le chapitre sur les maxima, les minima, les points d’inflexion et les courbes. En physique, la deuxième dérivée de position est l’accélération.
:::

:::esempio{titolo="Dérivée d’ordre n"}
Pour $f(x) = e^{2x}$, chaque différenciation introduit un facteur de $2$ par la règle de la chaîne. Ainsi, $f'(x) = 2e^{2x}$, $f''(x) = 4e^{2x}$ et $f^{(n)}(x) = 2^n e^{2x}$. Par exemple, $f^{(5)}(x) = 32\,e^{2x}$.

Pour $f(x) = \sin x$, les dérivées se répètent en cycles de quatre :
$$
f'(x) = \cos x ,
\qquad
f''(x) = -\sin x ,
\qquad
f'''(x) = -\cos x ,
\qquad
f^{(4)}(x) = \sin x .
$$
Comme $10 = 4 \cdot 2 + 2$, le dixième dérivée est le même que le seconde dérivée, donnant $f^{(10)}(x) = -\sin x$.
:::

## Points où une fonction n’est pas dérivable

:::definizione{#punti-non-derivabilita titolo="Coins, cuspes et points d’inflexion avec une tangente verticale"}
Soit $f$ une fonction continue à $x_0$ et supposez qu’il n’est pas dérivable à $x_0$. Nous distinguons trois cas selon les valeurs des dérivées de droite et de gauche.

- **Coin** : $f'_+(x_0)$ et $f'_-(x_0)$ sont différents, et au moins un est fini. À ce stade, le graphique présente deux rayons tangents distincts.
- **Point de rebroussement** : les deux dérivées sont infinis avec des signes opposés, l’un $+\infty$ et l’autre $-\infty$. Le graphique s’approche du point avec une tangente verticale des deux côtés et tourne en arrière.
- **Point d’inflexion avec tangente verticale** : les deux dérivées sont à la fois $+\infty$ ou $-\infty$. Le graphique traverse la droite verticale $x = x_0$, qui est sa tangente.

Pour $f(x) = \left| x^2 - 4 \right|$ et $x_0 = 2$, le taux d’accroissement pour le petit $h > 0$ est $\dfrac{(2 + h)^2 - 4}{h} = 4 + h$, et pour $h < 0$ il est $\dfrac{4 - (2 + h)^2}{h} = -4 - h$. Ainsi $f'_+(2) = 4$ et $f'_-(2) = -4$, et le point $(2, 0)$ est un **coin**, avec des tangents à sens unique $y = 4(x - 2)$ à droite et $y = -4(x - 2)$ à gauche.

::grafico{f="abs(x^2-4)" punti="2,0,pieno;-2,0,pieno" xmin=-4 xmax=4 ymin=-2 ymax=8 titolo="La fonction $\left| x^2 - 4 \right|$ a deux coins, à $x = 2$ et $x = -2$, où les dérivées de droite et de gauche sont $4$ et $-4$ dans un ordre ou l’autre"}

:::

:::esempio{titolo="Un point de rebroussement et un point d’inflexion avec une tangente verticale"}
Pour $f(x) = \sqrt[3]{x^2}$ et $x_0 = 0$, le taux d’accroissement est
$$
\frac{\sqrt[3]{h^2}}{h} = \frac{1}{\sqrt[3]{h}} ,
$$
qui approche $+\infty$ comme $h \to 0^+$ et $-\infty$ comme $h \to 0^-$. Les deux dérivées sont infinis avec des signes opposés, donc l’origine est un **Point de rebroussement**.

::grafico{f="cbrt(x^2)" punti="0,0,pieno" xmin=-4 xmax=4 ymin=-1 ymax=3 titolo="La fonction $\sqrt[3]{x^2}$ a un point de rebroussement à l’origine parce que sa dérivée de droite est $+\infty$ et sa dérivée de gauche est $-\infty$"}

Pour $g(x) = \sqrt[3]{x}$ et $x_0 = 0$, le taux d’accroissement est $\dfrac{\sqrt[3]{h}}{h} = \dfrac{1}{\sqrt[3]{h^2}}$, ce qui est positif et s’approche de $+\infty$ à la fois à droite et à gauche. L’origine est donc un **point d’inflexion avec tangente verticale**, et la tangente est l’axe $y$.

::grafico{f="cbrt(x)" punti="0,0,pieno" segmenti="0,-2,0,2" xmin=-4 xmax=4 ymin=-2 ymax=2 titolo="La fonction $\sqrt[3]{x}$ a un point d’inflexion avec une tangente verticale à l’origine parce que les deux dérivées latéraux sont $+\infty$ et le graphique croise la droite tangente $x = 0$"}

:::

:::teorema{#criterio-derivabilita titolo="Un critère de dérivabilité"}
Soit $f$ une fonction continue en $x_0$ et dérivable au voisinage de $x_0$, sauf éventuellement en $x_0$. Si la limite $\displaystyle\lim_{x \to x_0^+} f'(x) = \ell$ existe, qu’elle soit finie ou infinie, alors $f'_+(x_0) = \ell$. Il en va de même pour la limite à gauche et la dérivée de gauche.

Ce critère permet de trouver les dérivées de droite et de gauche en prenant des limites de la fonction dérivée sans utiliser le taux d’accroissement. Pour $f(x) = x\,|x|$, nous avons $f(x) = x^2$ pour $x \geq 0$ et $f(x) = -x^2$ pour $x < 0$, donc $f'(x) = 2x$ pour $x > 0$ et $f'(x) = -2x$ pour $x < 0$. Les deux expressions approchent $0$ comme $x \to 0$, donc $f'_+(0) = f'_-(0) = 0$ et la fonction est **dérivable** à $0$, avec $f'(0) = 0$. Ce critère découle du théorème des accroissements finis, qui est couvert dans le chapitre sur les théorèmes du calcul différentiel.
:::

:::attenzione
L’hypothèse de continuité à $x_0$ est nécessaire. La fonction qui est égale à $x$ pour $x \leq 0$ et $x + 1$ pour $x > 0$ a une dérivée $1$ à tous les points autres que $0$, donc $f'(x)$ approche $1$ des deux côtés. Cependant, $f$ n’est *pas* continu à $0$ et, par le théorème sur la continuité des fonctions dérivables, n’est pas dérivable à $0$.
:::

## La différentielle

:::definizione{#differenziale titolo="Différentielle"}
Soit $f$ une fonction dérivable à $x_0$ et soit $h$ un incrément dans la variable. Le **différentiel** de $f$ à $x_0$ pour l’accroissement $h$ est le produit
$$
df = f'(x_0) \cdot h .
$$
Pour la fonction $f(x) = x$, la différentielle est $dx = 1 \cdot h = h$, de sorte que l’accroissement de la variable est indiqué par $dx$ et que nous écrivons $dy = f'(x)\,dx$. C’est l’origine de la notation $f'(x) = \dfrac{dy}{dx}$.

Sur le graphique, l’accroissement de la fonction, $\Delta y = f(x_0 + h) - f(x_0)$, est le changement de la coordonnée verticale le long du graphique, tandis que la différence $dy$ est le changement de la coordonnée verticale le long de la droite tangente, car cette droite a la pente $f'(x_0)$. La différence $\Delta y - dy$, divisée par $h$, est égale au taux d’accroissement moins $f'(x_0)$ et s’approche donc de $0$ comme $h \to 0$. Pour les petites $h$ nous avons donc l’approximation
$$
f(x_0 + h) \approx f(x_0) + f'(x_0)\,h .
$$
Par exemple, avec $f(x) = \sqrt{x}$, $x_0 = 4$ et $h = 0.1$, nous avons $f'(4) = \dfrac{1}{2\sqrt{4}} = \dfrac{1}{4}$ et
$$
\sqrt{4.1} \approx 2 + \frac{1}{4} \cdot 0.1 = 2.025 ,
$$
alors que la valeur exacte est $2.0248\ldots$

::grafico{f="x^2;2*x-1" punti="1,1,pieno,P;2,4,pieno;2,3,pieno" segmenti="1,1,2,1;2,1,2,4" etichette="2.15,2,dy;1.5,0.5,h" xmin=-1 xmax=3 ymin=-1 ymax=6 legenda="y = x^2;y = 2x - 1" titolo="Pour $x^2$ avec $x_0 = 1$ et $h = 1$, l’accroissement de la fonction est $\Delta y = 4 - 1 = 3$, alors que la différence est le changement vertical le long de la droite tangente, $dy = 2 \cdot 1 = 2$"}

:::

:::esempio{titolo="Erreur sur l’aire d’un carré"}
Le côté d’un carré mesure $10\,\mathrm{cm}$, avec une erreur de $0.1\,\mathrm{cm}$. L’aire est $A(\ell) = \ell^2$ et sa dérivée est $A'(\ell) = 2\ell$, donc la différence est
$$
dA = 2\ell \cdot d\ell = 2 \cdot 10 \cdot 0.1 = 2\,\mathrm{cm^2} .
$$
La variation exacte de l’aire est $10.1^2 - 10^2 = 2.01\,\mathrm{cm^2}$, qui diffère de l’écart de $0.01\,\mathrm{cm^2}$, c’est-à-dire de $(d\ell)^2$.
:::

## Applications à la physique

:::definizione{#velocita-accelerazione titolo="Vitesse et accélération instantanées"}
Un objet se déplace le long d’une droite. Sa position au moment $t$ est donnée par $s(t)$, appelé la **loi horaire**. La vitesse moyenne entre les temps $t_0$ et $t_0 + \Delta t$ est de
$$
\frac{s(t_0 + \Delta t) - s(t_0)}{\Delta t} ,
$$
c’est-à-dire le taux d’accroissement de $s$. La **vitesse instantanée** est sa limite comme $\Delta t \to 0$, donc il est la dérivée de la position. De même, l’**accélération instantanée** est la dérivée de la vitesse :
$$
v(t) = s'(t) ,
\qquad
a(t) = v'(t) = s''(t) .
$$
Pour un mouvement avec accélération constante, $s(t) = s_0 + v_0 t + \dfrac{1}{2}\,a\,t^2$ donne $v(t) = v_0 + a\,t$ et une accélération constante $a$, comme dans les équations cinématiques. Par exemple, avec $s(t) = 2 + 3t + 4t^2$, en mètres et en secondes, nous avons $v(t) = 3 + 8t$ et $a(t) = 8\,\mathrm{m/s^2}$. Au moment $t = 1\,\mathrm{s}$, l’objet est en position $s(1) = 9\,\mathrm{m}$ et a une vitesse $v(1) = 11\,\mathrm{m/s}$.

::grafico{f="2+3*x+4*x^2;11*x-2" punti="1,9,pieno" xmin=-1 xmax=3 ymin=-12 ymax=48 nomi="t,s" legenda="s = 2 + 3t + 4t^2;s = 11t - 2" titolo="Sur la courbe représentative de la fonction de position $s(t) = 2 + 3t + 4t^2$, la vitesse au temps $t = 1$ est la pente de la tangente à $(1, 9)$, c’est-à-dire $v(1) = 11$"}

:::

:::definizione{#intensita-corrente titolo="Courant électrique"}
Soit $q(t)$ la charge qui a traversé une section transversale d’un conducteur de temps $0$ à temps $t$. Le rapport $\dfrac{\Delta q}{\Delta t}$ est le courant moyen sur l’intervalle de temps $\Delta t$, et sa limite en tant que $\Delta t \to 0$ est le **courant électrique** instantané :
$$
i(t) = q'(t) .
$$
Si la charge est mesurée en coulombs et le temps en secondes, le courant est mesuré en ampères. Par exemple, avec $q(t) = 2t^2 + t$, nous avons $i(t) = 4t + 1$, donc au moment $t = 3\,\mathrm{s}$, le courant est $i(3) = 13\,\mathrm{A}$.
:::

:::osservazione{#derivata-come-rapidita titolo="Autres grandeurs définies à l’aide de dérivées"}
Chaque quantité physique qui mesure la rapidité avec laquelle une autre quantité change avec le temps est une dérivée par rapport au temps. Le puissance est la dérivée du travail, $P(t) = L'(t)$. Par la loi de Faraday, la force électromotive induite dans un circuit est le négatif de la dérivée du flux magnétique, $\varepsilon(t) = -\Phi'(t)$. Par exemple, si $\Phi(t) = 0.2\,t^2$ webers, alors $\varepsilon(t) = -0.4\,t$ volts, et à l’époque $t = 5\,\mathrm{s}$, la force électromotive est $-2\,\mathrm{V}$.
:::
