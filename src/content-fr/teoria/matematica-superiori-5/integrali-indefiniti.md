---
titolo: "Primitives et intégrales indéfinies"
sommario: "Définir les primitives et l’intégrale indéfinie. Intégrer des fonctions usuelles et composées, effectuer un changement de variable et intégrer par parties. Traiter les fractions rationnelles dont le dénominateur est du premier ou du second degré."
---

## Primitives et intégrale indéfinie

:::definizione{#primitiva titolo="Primitive"}
Dans le chapitre sur les dérivées, on retrouve la dérivée d’une fonction donnée. Ici, nous résolvons le problème inverse, trouvant une fonction lorsque sa dérivée est connue. Soit $f$ une fonction définie sur un intervalle $I$. Une fonction $F$ dérivable sur $I$ est appelée une **primitive** de $f$ sur $I$ si
$$
F'(x) = f(x) \qquad \text{pour tout } x \text{ dans } I .
$$
Par exemple, $F(x) = x^2$ est une primitive de $f(x) = 2x$ sur $\mathbb{R}$ parce que $\left( x^2 \right)' = 2x$. $x^2 + 5$ et $x^2 - 7$ sont aussi des primitives de $2x$ parce que la dérivée d’une constante est $0$. Ainsi, une fonction qui a une primitive a infiniment beaucoup.
:::

:::richiamo{titolo="Fonctions de dérivée nulle"}
Soit $g$ une fonction dérivable sur un intervalle $I$, avec $g'(x) = 0$ pour chaque $x$ dans $I$. Alors $g$ est constant sur $I$.
:::

:::teorema{#primitive-di-una-funzione titolo="Primitives d’une même fonction"}
Soit $F$ une primitive de $f$ sur l’intervalle $I$. Ensuite, les primitives de $f$ sur $I$ sont *précisément* les fonctions
$$
F(x) + c , \qquad \text{avec } c \text{ un nombre réel} .
$$
Chaque fonction $F(x) + c$ est un primitive car sa dérivée est $F'(x) = f(x)$. Inversement, si $G$ est un autre primitive, la différence $G - F$ a une dérivée $f - f = 0$ tout au long de l’intervalle. Par le théorème sur les fonctions avec dérivée zéro, couvert dans le chapitre sur les théorèmes de calcul différentiel, la différence est donc une constante $c$, et $G = F + c$.

Ainsi, les graphiques des primitives sont des translations verticales les uns des autres. Par exemple, les primitives de $f(x) = x^2 - 1$ sont les fonctions $\dfrac{x^3}{3} - x + c$. À chaque coordonnée horizontale, leurs graphiques ont la même pente, égale à $f(x)$.

::grafico{f="x^3/3-x;x^3/3-x+2" segmenti="2,0.667,2,2.667;-2,-0.667,-2,1.333" xmin=-3 xmax=3 ymin=-3 ymax=5 legenda="y = \dfrac{x^3}{3} - x;y = \dfrac{x^3}{3} - x + 2" titolo="Deux primitives de $f(x) = x^2 - 1$. Leurs graphiques sont des unités $2$ séparées verticalement à chaque coordonnée horizontale et ont la même pente $f(x)$ là"}

:::

:::definizione{#integrale-indefinito titolo="Intégrale indéfinie"}
L’**intégrale indéfinie** de $f$ est l’ensemble de tous les primitives de $f$. Nous écrivons
$$
\int f(x)\,dx = F(x) + c ,
$$
où $F$ est n’importe quel primitive de $f$ et $c$ est une constante arbitraire appelée **constante d’intégration**. La fonction $f$ est appelée **intégrande**, et le symbole $dx$ indique que la variable est $x$. Par exemple,
$$
\int 3x^2\,dx = x^3 + c ,
\qquad
\int \cos x\,dx = \sin x + c .
$$
On peut vérifier n’importe quelle intégrale indéfinie en différenciant le résultat car la dérivée de $F(x) + c$ doit égaler l’intégrande. Dans le premier exemple, $\left( x^3 + c \right)' = 3x^2$.
:::

:::teorema{#esistenza-primitive titolo="Existence de primitives"}
Chaque fonction continue sur un intervalle a une primitive sur cet intervalle.

Les fonctions des exercices, à savoir les polynômes, les fonctions rationnelles, les radicaux, les exponentiels, les logarithmes et les fonctions trigonométriques, sont continues sur les intervalles où elles sont définies. Par conséquent, ils ont des primitives sur ces intervalles. Par exemple, $f(x) = \dfrac{1}{x^2 + 1}$ est continu sur tout $\mathbb{R}$, donc il a des primitives sur $\mathbb{R}$. L’un d’eux est $\arctan x$, comme le montre le tableau des intégrales de base. La preuve utilise le théorème fondamental du calcul, couvert dans le chapitre sur les intégrales définies.
:::

:::osservazione{#grafico-primitiva titolo="Du graphique d’une fonction au graphique d’une primitive"}
Comme $F'(x) = f(x)$, le signe de $f$ est le signe de la dérivée de $F$. Par le test dérivée de la monotonicité, un $F$ primitive augmente donc sur des intervalles où $f > 0$ et diminue sur des intervalles où $f < 0$. Aux points où $f$ change de signe, le graphique de $F$ a un maximum ou un minimum local avec une tangente horizontale.

Par exemple, $F(x) = (x - 1)\,e^{x}$ est une primitive de $f(x) = x\,e^{x}$ parce que la règle produit donne $F'(x) = e^{x} + (x - 1)\,e^{x} = x\,e^{x}$. La fonction $f$ est négative pour $x < 0$ et positive pour $x > 0$, donc $F$ diminue pour $x < 0$, augmente pour $x > 0$, et a un **minimum** à $x = 0$, où $F(0) = -1$.

::grafico{f="x*exp(x);(x-1)*exp(x)" punti="0,-1,pieno;0,0,pieno" xmin=-4 xmax=2 ymin=-2 ymax=4 legenda="y = x\,e^{x};y = (x - 1)\,e^{x}" titolo="Le $F(x) = (x - 1)\,e^{x}$ primitive de $f(x) = x\,e^{x}$ a un minimum à $x = 0$, où $f$ passe de négatif à positif"}

:::

:::osservazione{#primitiva-per-un-punto titolo="Primitives dont le graphique passe par un point donné"}
Parmi les infiniment nombreux primitives de $f$, on a exactement un graphique passant par un point donné $P(x_0, y_0)$ avec $x_0$ dans l’intervalle. En effet, la condition $F(x_0) + c = y_0$ détermine la valeur de $c$. Par exemple, les primitives de $f(x) = 6x - 2$ sont $3x^2 - 2x + c$. La primitive dont le graphique passe par $P(1, 4)$ satisfait $3 - 2 + c = 4$, donc $c = 3$, et la primitive souhaité est
$$
F(x) = 3x^2 - 2x + 3 .
$$

::grafico{f="3*x^2-2*x;3*x^2-2*x+3" punti="1,4,pieno,P" xmin=-2 xmax=3 ymin=-2 ymax=10 legenda="y = 3x^2 - 2x;y = 3x^2 - 2x + 3" titolo="Parmi les primitives de $f(x) = 6x - 2$, la fonction $F(x) = 3x^2 - 2x + 3$ est celle dont le graphique passe par $P(1, 4)$"}

:::

:::osservazione{#moto-da-accelerazione titolo="Déterminer la vitesse et la position à partir de l’accélération"}
En physique, la vitesse est la dérivée de la position, et l’accélération est la dérivée de la vitesse, comme nous l’avons vu dans le chapitre sur les dérivées. Par conséquent, la vitesse $v(t)$ est une primitive de l’accélération $a(t)$, et la fonction de position $s(t)$ est une primitive de la vitesse. La vitesse et la position initiales déterminent les constantes d’intégration.

Par exemple, un corps se déplace le long d’une droite avec accélération $a(t) = 6t - 2$, mesurée en $\mathrm{m/s^2}$, et à l’époque $t = 0$, il est à $s = 0$ avec vitesse $1\,\mathrm{m/s}$. Alors
$$
v(t) = \int (6t - 2)\,dt = 3t^2 - 2t + c_1 ,
\qquad
v(0) = 1 \;\Longrightarrow\; c_1 = 1 ,
$$
$$
s(t) = \int \left( 3t^2 - 2t + 1 \right) dt = t^3 - t^2 + t + c_2 ,
\qquad
s(0) = 0 \;\Longrightarrow\; c_2 = 0 .
$$
À l’époque $t = 2\,\mathrm{s}$, le corps est donc à $s(2) = 8 - 4 + 2 = 6\,\mathrm{m}$. C’est notre premier exemple d’une équation différentielle, une équation dans laquelle l’inconnu est une fonction. Les équations différentielles sont traitées dans leur propre chapitre.

::grafico{f="x^3-x^2+x" punti="2,6,pieno" segmenti="2,0,2,6;0,6,2,6" xmin=-1 xmax=3 ymin=-2 ymax=10 nomi="t,s" legenda="s = t^3 - t^2 + t" titolo="La fonction de position $s(t) = t^3 - t^2 + t$ est la primitive de $v(t) = 3t^2 - 2t + 1$ dont la valeur est $0$ lorsque $t = 0$. Au moment $t = 2$, le corps est à $s = 6$"}

:::

## Propriétés de linéarité

:::teorema{#linearita titolo="Linéarité de l’intégrale indéfinie"}
Soient $f$ et $g$ fonctionner avec des primitives sur un intervalle et soit $k$ un nombre réel. Alors
$$
\int k\,f(x)\,dx = k \int f(x)\,dx ,
\qquad
\int \big( f(x) + g(x) \big)\,dx = \int f(x)\,dx + \int g(x)\,dx .
$$
En paroles, un facteur constant peut être pris en dehors de l’intégrale, et l’intégrale d’une somme est la somme des intégrales. Les deux formules découlent de la règle multiple constante et de la règle de somme pour les dérivées. Par linéarité, nous pouvons intégrer un terme polynôme par terme :
$$
\int \left( 4x^3 - 6x + 2 \right) dx = 4 \cdot \frac{x^4}{4} - 6 \cdot \frac{x^2}{2} + 2x + c = x^4 - 3x^2 + 2x + c .
$$
Les constantes d’intégration des termes individuels s’ajoutent à une constante unique $c$.
:::

:::attenzione
L’intégrale d’un produit diffère en général du produit de l’intégrale. Pour $f(x) = g(x) = x$, le produit est $x^2$, dont l’intégrale est $\dfrac{x^3}{3} + c$, alors que le produit des primitives $\dfrac{x^2}{2} \cdot \dfrac{x^2}{2} = \dfrac{x^4}{4}$ a une dérivée $x^3$, qui diffère de $x^2$. Pour intégrer les produits, nous utilisons la substitution et l’intégration par parties.
:::

## Intégrales usuelles

:::teorema{#integrali-immediati titolo="Intégrales usuelles"}
La lecture du tableau des dérivées des fonctions élémentaires en sens inverse donne le **intégrales de base**, valide sur les intervalles où les fonctions sont définies.

| $f(x)$ | $\displaystyle\int f(x)\,dx$ |
| --- | --- |
| $k$ (constante) | $k\,x + c$ |
| $x^{a}$, avec $a \neq -1$ | $\dfrac{x^{a + 1}}{a + 1} + c$ |
| $\dfrac{1}{x}$ | $\ln \lvert x \rvert + c$ |
| $e^{x}$ | $e^{x} + c$ |
| $a^{x}$, avec $a > 0$ et $a \neq 1$ | $\dfrac{a^{x}}{\ln a} + c$ |
| $\sin x$ | $-\cos x + c$ |
| $\cos x$ | $\sin x + c$ |
| $\dfrac{1}{\cos^2 x}$ | $\tan x + c$ |
| $\dfrac{1}{\sin^2 x}$ | $-\dfrac{1}{\tan x} + c$ |
| $\dfrac{1}{1 + x^2}$ | $\arctan x + c$ |
| $\dfrac{1}{\sqrt{1 - x^2}}$ | $\arcsin x + c$ |

Nous pouvons vérifier chaque ligne en différenciant l’expression dans la deuxième colonne. Par exemple, $\left( \dfrac{x^{a + 1}}{a + 1} \right)' = \dfrac{(a + 1)\,x^{a}}{a + 1} = x^{a}$, et nous avons besoin de la condition $a \neq -1$ parce que lorsque $a = -1$ le dénominateur $a + 1$ est zéro.
:::

:::esempio{titolo="Racines et puissances à exposants négatifs"}
La règle de la puissance s’applique aussi aux racines et aux réciproques, à condition des écrire d’abord comme puissances. Pour $x > 0$, nous avons $\sqrt{x} = x^{\frac{1}{2}}$ et $\dfrac{1}{x^3} = x^{-3}$, donc
$$
\begin{aligned}
\int \left( 3\sqrt{x} - \frac{2}{x^3} \right) dx
&= 3 \int x^{\frac{1}{2}}\,dx - 2 \int x^{-3}\,dx \\[6pt]
&= 3 \cdot \frac{x^{\frac{3}{2}}}{\frac{3}{2}} - 2 \cdot \frac{x^{-2}}{-2} + c \\[6pt]
&= 2\,x^{\frac{3}{2}} + \frac{1}{x^2} + c = 2x\sqrt{x} + \frac{1}{x^2} + c .
\end{aligned}
$$
De même, $\displaystyle\int \left( 2\cos x - 3\sin x \right) dx = 2\sin x + 3\cos x + c$ et $\displaystyle\int 2^{x}\,dx = \dfrac{2^{x}}{\ln 2} + c$.
:::

:::osservazione{#primitiva-reciproco titolo="Valeur absolue dans la primitive de la fonction réciproque"}
La fonction $\dfrac{1}{x}$ est définie pour $x \neq 0$, c’est-à-dire sur les deux intervalles $x < 0$ et $x > 0$. Pour $x > 0$, nous avons $(\ln x)' = \dfrac{1}{x}$. Pour $x < 0$, le logarithme $\ln x$ n’est pas défini, alors que $\ln(-x)$ est défini, et la règle de dérivation des fonctions composées donne
$$
\big( \ln(-x) \big)' = \frac{1}{-x} \cdot (-1) = \frac{1}{x} .
$$
On peut combiner les deux formules en écrivant $\ln \lvert x \rvert$, qui est une primitive de $\dfrac{1}{x}$ sur chacun des deux intervalles.

::grafico{f="1/x;log(abs(x))" asintoti="x=0" xmin=-4 xmax=4 ymin=-3 ymax=3 legenda="y = \dfrac{1}{x};y = \ln |x|" titolo="La fonction $\ln |x|$ est une primitive de $\dfrac{1}{x}$ à la fois pour $x < 0$ et pour $x > 0$. Lorsque $\dfrac{1}{x}$ est négatif, la primitive diminue, et lorsqu’il est positif, la primitive augmente"}

:::

:::osservazione{#primitiva-arcotangente titolo="L’arctangente comme primitive"}
La fonction $\dfrac{1}{1 + x^2}$ est rationnelle, tandis que son primitive $\arctan x$ est une fonction trigonométrique inverse. L’intégrande est positif sur $\mathbb{R}$, donc l’arctangente augmente. La valeur maximale de l’intégrande est $1$, atteinte à $x = 0$, et à ce point la tangente au graphique de l’arctangente a la pente $1$. Nous utilisons cette intégrale pour des fonctions rationnelles dont le dénominateur quadratique n’a pas de racines réelles.

::grafico{f="1/(1+x^2);atan(x)" punti="0,0,pieno;0,1,pieno" asintoti="y=1.5708;y=-1.5708" xmin=-5 xmax=5 ymin=-2 ymax=2 legenda="y = \dfrac{1}{1 + x^2};y = \arctan x" titolo="La fonction $\arctan x$ est la primitive de $\dfrac{1}{1 + x^2}$ avec la valeur $0$ à $x = 0$. Ses asymptotes horizontaux sont $y = \dfrac{\pi}{2}$ et $y = -\dfrac{\pi}{2}$"}

:::

## Intégrales de fonctions composées

:::teorema{#integrali-funzioni-composte titolo="Intégrales de fonctions composées"}
Soit $g$ une fonction dérivable avec dérivée continu $g'$. La règle de la chaîne donne les formules suivantes :

| intégrande | intégrale |
| --- | --- |
| $g(x)^{a} \cdot g'(x)$, avec $a \neq -1$ | $\dfrac{g(x)^{a + 1}}{a + 1} + c$ |
| $\dfrac{g'(x)}{g(x)}$ | $\ln \lvert g(x) \rvert + c$ |
| $e^{g(x)} \cdot g'(x)$ | $e^{g(x)} + c$ |
| $\sin g(x) \cdot g'(x)$ | $-\cos g(x) + c$ |
| $\cos g(x) \cdot g'(x)$ | $\sin g(x) + c$ |
| $\dfrac{g'(x)}{1 + g(x)^2}$ | $\arctan g(x) + c$ |
| $\dfrac{g'(x)}{\sqrt{1 - g(x)^2}}$ | $\arcsin g(x) + c$ |

Nous pouvons vérifier chaque formule en différenciant le côté droit. Par exemple, la dérivée de $e^{g(x)}$ est $e^{g(x)} \cdot g'(x)$. Les formules s’appliquent lorsque l’intégrande contient une fonction $g(x)$ et sa dérivée $g'(x)$ comme facteur. Par exemple, avec $g(x) = x^3 + 1$ et $g'(x) = 3x^2$,
$$
\int 3x^2 \left( x^3 + 1 \right)^4 dx = \frac{\left( x^3 + 1 \right)^5}{5} + c .
$$
:::

:::esempio{titolo="La dérivée de la fonction interne jusqu’à un facteur constant"}
Lorsque la dérivée $g'(x)$ apparaît dans l’intégrande avec un facteur constant différent, nous multiplions et nous divisons par un nombre approprié. Dans l’intégrale de $\dfrac{x}{x^2 + 4}$, la dérivée du dénominateur est $2x$, donc
$$
\int \frac{x}{x^2 + 4}\,dx = \frac{1}{2} \int \frac{2x}{x^2 + 4}\,dx = \frac{1}{2} \ln \left( x^2 + 4 \right) + c ,
$$
où la valeur absolue est inutile parce que $x^2 + 4 > 0$. De même, puisque la dérivée de $-x^2$ est $-2x$,
$$
\int x\,e^{-x^2}\,dx = -\frac{1}{2} \int (-2x)\,e^{-x^2}\,dx = -\frac{1}{2}\,e^{-x^2} + c .
$$
Deux autres exemples sont $\displaystyle\int \sin^3 x \cos x\,dx = \dfrac{\sin^4 x}{4} + c$, avec $g(x) = \sin x$, et
$$
\int \tan x\,dx = \int \frac{\sin x}{\cos x}\,dx = -\int \frac{-\sin x}{\cos x}\,dx = -\ln \lvert \cos x \rvert + c .
$$
:::

:::teorema{#funzione-interna-lineare titolo="Fonction intérieure affine"}
Soit $F$ une primitive de $f$ et que $m$ et $q$ soient des nombres réels avec $m \neq 0$. Alors
$$
\int f(m x + q)\,dx = \frac{1}{m}\,F(m x + q) + c .
$$
C’est la formule de fonction composite avec $g(x) = m x + q$, dont la dérivée est la constante $m$. Par exemple,
$$
\int \cos (3x)\,dx = \frac{\sin (3x)}{3} + c ,
\qquad
\int (2x - 1)^5\,dx = \frac{1}{2} \cdot \frac{(2x - 1)^6}{6} + c = \frac{(2x - 1)^6}{12} + c ,
$$
$$
\int \frac{1}{2x + 1}\,dx = \frac{1}{2} \ln \lvert 2x + 1 \rvert + c ,
\qquad
\int e^{-4x}\,dx = -\frac{1}{4}\,e^{-4x} + c .
$$
:::

:::attenzione
La règle de puissance pour intégrer une fonction composite nécessite le facteur $g'(x)$. Dans l’intégrale de $\left( x^2 + 1 \right)^2$, le facteur $2x$ est manquant, et la fonction $\dfrac{\left( x^2 + 1 \right)^3}{3}$ n’est *pas* une primitive parce que sa dérivée est $2x \left( x^2 + 1 \right)^2$. Le facteur $2x$ contient la variable, donc se multipliant et se divisant par une constante ne peut pas la fournir. Dans ce cas, nous élargissons le carré :
$$
\int \left( x^2 + 1 \right)^2 dx = \int \left( x^4 + 2x^2 + 1 \right) dx = \frac{x^5}{5} + \frac{2x^3}{3} + x + c .
$$
:::

## Intégration par changement de variable

:::teorema{#integrazione-per-sostituzione titolo="Intégration par changement de variable"}
Soit $f$ une fonction continue et soit $x = \varphi(t)$ une fonction inverse et dérivable avec dérivée continu. Alors
$$
\int f(x)\,dx = \int f\big( \varphi(t) \big)\,\varphi'(t)\,dt ,
$$
et après évaluation de l’intégrale à droite, nous revenons à la variable $x$ en remplaçant $t = \varphi^{-1}(x)$. Dans la pratique, nous choisissons une nouvelle variable $t$ qui simplifie l’intégrande, exprime $x$ et $dx = \varphi'(t)\,dt$ en termes de $t$, s’intègre en ce qui concerne $t$, et retourne à $x$. La formule découle de la règle de la chaîne. La preuve est fournie au niveau universitaire.

Par exemple, dans l’intégrale de $\dfrac{1}{1 + \sqrt{x}}$, avec $x \geq 0$, set $t = \sqrt{x}$. Puis $x = t^2$, avec $t \geq 0$, et $dx = 2t\,dt$. Comme $\dfrac{t}{1 + t} = \dfrac{(1 + t) - 1}{1 + t} = 1 - \dfrac{1}{1 + t}$, nous obtenons
$$
\begin{aligned}
\int \frac{1}{1 + \sqrt{x}}\,dx
&= \int \frac{2t}{1 + t}\,dt \\[6pt]
&= 2 \int \left( 1 - \frac{1}{1 + t} \right) dt \\[6pt]
&= 2t - 2 \ln (1 + t) + c \\[6pt]
&= 2\sqrt{x} - 2 \ln \left( 1 + \sqrt{x} \right) + c .
\end{aligned}
$$
La valeur absolue est inutile parce que $1 + t > 0$.
:::

:::esempio{titolo="Substitution de la racine carrée d’une expression linéaire"}
Dans l’intégrale de $x\sqrt{x + 1}$, avec $x \geq -1$, l’expression sous la racine carrée est linéaire. Définir $t = \sqrt{x + 1}$, c’est-à-dire $x = t^2 - 1$, avec $t \geq 0$ et $dx = 2t\,dt$. L’intégrande devient $\left( t^2 - 1 \right) t$, donc
$$
\begin{aligned}
\int x\sqrt{x + 1}\,dx
&= \int \left( t^2 - 1 \right) t \cdot 2t\,dt \\[6pt]
&= 2 \int \left( t^4 - t^2 \right) dt \\[6pt]
&= \frac{2}{5}\,t^5 - \frac{2}{3}\,t^3 + c \\[6pt]
&= \frac{2}{5}\,(x + 1)^{\frac{5}{2}} - \frac{2}{3}\,(x + 1)^{\frac{3}{2}} + c .
\end{aligned}
$$
Nous pouvons également évaluer les intégrales des fonctions composites par substitution. Dans l’intégrale de $3x^2 \left( x^3 + 1 \right)^4$, le choix $t = x^3 + 1$ donne $dt = 3x^2\,dx$, et l’intégrale devient $\displaystyle\int t^4\,dt = \dfrac{t^5}{5} + c$.
:::

:::esempio{titolo="Changement de variable exponentiel"}
Dans l’intégrale de $\dfrac{e^{x}}{e^{2x} + 1}$, set $t = e^{x}$. Puis $dt = e^{x}\,dx$ et $e^{2x} = t^2$, donc
$$
\int \frac{e^{x}}{e^{2x} + 1}\,dx = \int \frac{1}{t^2 + 1}\,dt = \arctan t + c = \arctan \left( e^{x} \right) + c .
$$
La différenciation vérifie le résultat parce que $\big( \arctan \left( e^{x} \right) \big)' = \dfrac{e^{x}}{1 + e^{2x}}$.
:::

## Intégration par parties

:::teorema{#integrazione-per-parti titolo="Intégration par parties"}
Laisser les valeurs $f$ et $g$ être dérivables sur un intervalle, avec des dérivées continus. Alors
$$
\int f(x)\,g'(x)\,dx = f(x)\,g(x) - \int f'(x)\,g(x)\,dx .
$$
Le facteur $f(x)$ est le **facteur de différenciation**, donc nous prenons sa dérivée. Le facteur $g'(x)$ est le **facteur à intégrer**, donc nous trouvons une primitive de celui-ci. La formule découle de la règle du produit pour les dérivées. En effet, $(f g)' = f' g + f g'$, donc $f g$ est une primitive de $f' g + f g'$. Par linéarité, $f g = \displaystyle\int f' g\,dx + \displaystyle\int f g'\,dx$. Déplacer la première intégrale sur le côté gauche donne la formule.

La formule est utile lorsque l’intégrale de la droite est plus simple que l’original. Par exemple, avec $f(x) = x$ et $g'(x) = \cos x$, nous avons $f'(x) = 1$ et $g(x) = \sin x$, donc
$$
\int x \cos x\,dx = x \sin x - \int \sin x\,dx = x \sin x + \cos x + c .
$$
:::

:::osservazione{#scelta-fattori titolo="Choisir le facteur à dériver"}
Nous choisissons le facteur à différencier pour que sa dérivée soit plus simple.

- Dans un produit de polynôme et $e^{x}$, $\sin x$ ou $\cos x$, nous différencions le polynôme parce que chaque différenciation diminue son degré par $1$.
- Dans un produit de polynôme et $\ln x$ ou $\arctan x$, nous différencions le logarithme ou l’arctangente parce que sa dérivée est une fonction rationnelle.

Par exemple, la différenciation de $\ln x$ et l’intégration de $1$ donne, pour $x > 0$,
$$
\int \ln x\,dx = x \ln x - \int x \cdot \frac{1}{x}\,dx = x \ln x - x + c .
$$
La différenciation de $\arctan x$ et l’intégration de $1$ donne
$$
\int \arctan x\,dx = x \arctan x - \int \frac{x}{1 + x^2}\,dx = x \arctan x - \frac{1}{2} \ln \left( 1 + x^2 \right) + c .
$$
:::

:::esempio{titolo="Deux intégrations par parties successives"}
Dans l’intégrale de $x^2 e^{x}$, le facteur de différenciation est $x^2$ et le facteur d’intégration est $e^{x}$. Après une intégration par parties, l’intégrale de $2x\,e^{x}$ reste. Une seconde intégration par parties donne
$$
\begin{aligned}
\int x^2 e^{x}\,dx
&= x^2 e^{x} - \int 2x\,e^{x}\,dx \\[6pt]
&= x^2 e^{x} - \left( 2x\,e^{x} - \int 2\,e^{x}\,dx \right) \\[6pt]
&= x^2 e^{x} - 2x\,e^{x} + 2\,e^{x} + c \\[6pt]
&= \left( x^2 - 2x + 2 \right) e^{x} + c .
\end{aligned}
$$
:::

:::esempio{titolo="Une intégrale qui réapparaît"}
Dans le $I = \displaystyle\int e^{x} \sin x\,dx$ intégral, nous choisissons $\sin x$ comme facteur de différenciation et d’intégration par les parties deux fois :
$$
\begin{aligned}
I
&= e^{x} \sin x - \int e^{x} \cos x\,dx \\[6pt]
&= e^{x} \sin x - \left( e^{x} \cos x + \int e^{x} \sin x\,dx \right) \\[6pt]
&= e^{x} \sin x - e^{x} \cos x - I .
\end{aligned}
$$
Après deux étapes, l’intégrale originale $I$ réapparaît avec un signe moins. L’égalité résultante est une équation dans le $I$ inconnu qui donne $2I = e^{x} (\sin x - \cos x)$ et donc
$$
\int e^{x} \sin x\,dx = \frac{e^{x} (\sin x - \cos x)}{2} + c .
$$
:::

## Fractions rationnelles à dénominateur du premier degré

:::definizione{#funzione-razionale-fratta titolo="Fonction rationnelle"}
Une **fonction rationnelle** est un quotient de deux polynômes $\dfrac{N(x)}{D(x)}$, où $D$ a un degré d’au moins $1$ dans le cas considéré ici. Si le degré du numérateur est supérieur ou égal à celui du dénominateur, nous effectuons une division polynôme. Cela donne un quotient $Q(x)$ et un reste $R(x)$ de degré inférieur à celui de $D(x)$, avec
$$
\frac{N(x)}{D(x)} = Q(x) + \frac{R(x)}{D(x)} .
$$
Le quotient est un polynôme, que nous pouvons intégrer terme par terme. Il reste donc à intégrer la fraction $\dfrac{R(x)}{D(x)}$, dont le numérateur a un degré inférieur à son dénominateur. Par exemple, diviser $x^2 - 3$ par $x + 1$ donne le quotient $x - 1$ et le reste $-2$ parce que $(x + 1)(x - 1) - 2 = x^2 - 3$. Par conséquent,
$$
\frac{x^2 - 3}{x + 1} = x - 1 - \frac{2}{x + 1} .
$$
:::

:::teorema{#razionali-primo-grado titolo="Dénominateur linéaire"}
Soit les $m$, $q$ et $k$ être des nombres réels avec $m \neq 0$. Par la formule pour une fonction interne linéaire,
$$
\int \frac{k}{m x + q}\,dx = \frac{k}{m} \ln \lvert m x + q \rvert + c .
$$
Si le numérateur a un degré supérieur ou égal à $1$, nous effectuons d’abord la division. Par exemple, $3x + 1 = 3\,(x - 2) + 7$, donc
$$
\int \frac{3x + 1}{x - 2}\,dx = \int \left( 3 + \frac{7}{x - 2} \right) dx = 3x + 7 \ln \lvert x - 2 \rvert + c .
$$
La division précédente donne également
$$
\int \frac{x^2 - 3}{x + 1}\,dx = \int \left( x - 1 - \frac{2}{x + 1} \right) dx = \frac{x^2}{2} - x - 2 \ln \lvert x + 1 \rvert + c .
$$
:::

## Fractions rationnelles à dénominateur du second degré

:::osservazione{#numeratore-derivata-denominatore titolo="Numérotation égale à la dérivée du dénominateur"}
Considérer l’intégrale de $\dfrac{p x + r}{D(x)}$, où $D(x)$ est un trinôme quadratique avec le coefficient $a$ et le $\Delta$ discriminant. Le numérateur a un degré inférieur à $2$. Si son degré était supérieur ou égal à $2$, nous effectuerions d’abord la division. Lorsque le numérateur est la dérivée du dénominateur ou un multiple de celui-ci, la formule $\displaystyle\int \dfrac{g'(x)}{g(x)}\,dx = \ln \lvert g(x) \rvert + c$ s’applique directement. Par exemple, la dérivée de $x^2 - 5x + 6$ est $2x - 5$, donc
$$
\int \frac{2x - 5}{x^2 - 5x + 6}\,dx = \ln \left\lvert x^2 - 5x + 6 \right\rvert + c .
$$
Dans les autres cas, la méthode dépend du signe de $\Delta$, comme le montrent les trois théorèmes suivants.
:::

:::teorema{#razionali-delta-positivo titolo="Discriminant positif"}
Si $\Delta > 0$, le dénominateur a deux racines réelles distinctes $x_1$ et $x_2$ et des facteurs comme $a\,(x - x_1)(x - x_2)$. Il y a alors deux nombres $A$ et $B$ tels que
$$
\frac{p x + r}{a\,(x - x_1)(x - x_2)} = \frac{A}{x - x_1} + \frac{B}{x - x_2} ,
$$
et donc
$$
\int \frac{p x + r}{D(x)}\,dx = A \ln \lvert x - x_1 \rvert + B \ln \lvert x - x_2 \rvert + c .
$$
Les fractions à droite sont appelées **éléments simples**. Pour trouver $A$ et $B$, écrivez le côté droit sur un dénominateur commun et assimilez les numérateurs. L’égalité est maintenue pour chaque $x$, donc le remplacement de $x = x_1$ et $x = x_2$ donne une équation pour chaque nombre.
:::

:::esempio{titolo="Décomposition en éléments simples"}
Le dénominateur de $\dfrac{x + 7}{x^2 - x - 6}$ a un $\Delta = 1 + 24 = 25 > 0$ discriminant et des racines $3$ et $-2$, donc $x^2 - x - 6 = (x - 3)(x + 2)$. Nous cherchons $A$ et $B$ de telle sorte que
$$
\frac{x + 7}{(x - 3)(x + 2)} = \frac{A}{x - 3} + \frac{B}{x + 2} ,
\qquad \text{C’est-à-dire,} \qquad
x + 7 = A\,(x + 2) + B\,(x - 3) .
$$
Le paramètre $x = 3$ donne $10 = 5A$, donc $A = 2$. Le paramètre $x = -2$ donne $5 = -5B$, donc $B = -1$. Par conséquent,
$$
\int \frac{x + 7}{x^2 - x - 6}\,dx = 2 \ln \lvert x - 3 \rvert - \ln \lvert x + 2 \rvert + c .
$$
Par les propriétés des logarithmes, nous pouvons également écrire le résultat sous la forme de $\ln \dfrac{(x - 3)^2}{\lvert x + 2 \rvert} + c$.
:::

:::teorema{#razionali-delta-nullo titolo="Discriminant nul"}
Si $\Delta = 0$, le dénominateur a une double racine $x_1$ et peut être écrit comme $a\,(x - x_1)^2$. Nous réécrivons le numérateur en termes de $x - x_1$, obtenant $p x + r = p\,(x - x_1) + (p x_1 + r)$, et nous fractionnons la fraction en deux termes avec des primitives connus :
$$
\int \frac{1}{x - x_1}\,dx = \ln \lvert x - x_1 \rvert + c ,
\qquad
\int \frac{1}{(x - x_1)^2}\,dx = -\frac{1}{x - x_1} + c .
$$
La seconde intégrale est celle d’une puissance avec l’exposant $-2$ et une fonction interne linéaire. Par exemple, $x^2 - 4x + 4 = (x - 2)^2$ et $2x + 1 = 2\,(x - 2) + 5$, donc
$$
\begin{aligned}
\int \frac{2x + 1}{x^2 - 4x + 4}\,dx
&= \int \left( \frac{2}{x - 2} + \frac{5}{(x - 2)^2} \right) dx \\[6pt]
&= 2 \ln \lvert x - 2 \rvert - \frac{5}{x - 2} + c .
\end{aligned}
$$
:::

:::teorema{#razionali-delta-negativo titolo="Discriminant négatif"}
Si $\Delta < 0$, le dénominateur n’a pas de vraies racines. La compléter le carré le met dans la forme $a \left( (x - h)^2 + k^2 \right)$, avec $k > 0$. Nous utilisons ensuite l’intégrale
$$
\int \frac{1}{(x - h)^2 + k^2}\,dx = \frac{1}{k} \arctan \frac{x - h}{k} + c ,
$$
qui suit en ajustant $k^2$ hors du dénominateur et en appliquant la formule pour une fonction interne linéaire à l’intégrale de $\dfrac{1}{1 + t^2}$, avec $t = \dfrac{x - h}{k}$. Par exemple, $x^2 + 2x + 5 = (x + 1)^2 + 4$, avec $h = -1$ et $k = 2$, donc
$$
\int \frac{1}{x^2 + 2x + 5}\,dx = \frac{1}{2} \arctan \frac{x + 1}{2} + c .
$$
Si le numérateur est linéaire, nous le réécrivons d’abord pour faire ressortir la dérivée du dénominateur. La fraction se divise ensuite en deux termes, l’un donnant un logarithme et l’autre un arctangente.

::grafico{f="1/(x^2+2*x+5);atan((x+1)/2)/2" punti="-1,0,pieno" xmin=-6 xmax=4 ymin=-1 ymax=1 legenda="y = \dfrac{1}{x^2 + 2x + 5};y = \dfrac{1}{2} \arctan \dfrac{x + 1}{2}" titolo="Le $\dfrac{1}{2} \arctan \dfrac{x + 1}{2}$ primitive de $\dfrac{1}{x^2 + 2x + 5}$ augmente parce que l’intégrande est positif, et sa pente est la plus grande à $x = -1$"}

:::

:::esempio{titolo="Numérateur du premier degré et discriminant négatif"}
Dans l’intégrale de $\dfrac{2x + 3}{x^2 + 2x + 5}$, la dérivée du dénominateur est $2x + 2$. Nous écrivons $2x + 3 = (2x + 2) + 1$ et fractionnons la fraction :
$$
\begin{aligned}
\int \frac{2x + 3}{x^2 + 2x + 5}\,dx
&= \int \frac{2x + 2}{x^2 + 2x + 5}\,dx + \int \frac{1}{(x + 1)^2 + 4}\,dx \\[6pt]
&= \ln \left( x^2 + 2x + 5 \right) + \frac{1}{2} \arctan \frac{x + 1}{2} + c .
\end{aligned}
$$
La valeur absolue dans le logarithme est inutile car un trinôme quadratique avec $\Delta < 0$ et un coefficient de tête positif est toujours positif.
:::

:::attenzione
Un dénominateur quadratique sans racines réelles donne un arctangente, et un logarithme n’apparaît que lorsque le numérateur contient la dérivée du dénominateur. Par exemple, la dérivée de $\ln \left( x^2 + 4 \right)$ est $\dfrac{2x}{x^2 + 4}$, donc $\ln \left( x^2 + 4 \right)$ n’est *pas* une primitive de $\dfrac{1}{x^2 + 4}$. La primitive correct, avec $h = 0$ et $k = 2$, est $\dfrac{1}{2} \arctan \dfrac{x}{2} + c$.
:::
