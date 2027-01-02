---
titolo: "Intégrales définies, aires et volumes"
sommario: "Construire l’intégrale définie à partir de sommes d’aires de rectangles, étudier ses propriétés et appliquer le théorème de la moyenne et le théorème fondamental de l’analyse. Calculer des aires, des volumes de solides de révolution et des intégrales impropres. Déterminer par intégration une distance parcourue, un travail ou une charge électrique."
---

## Aire sous une courbe et intégrale définie<span id="les-trapèzes-curvilignes-et-lintégrale-définie"></span>

:::definizione{#trapezoide titolo="Trapézoïde curviligne"}
Soit $f$ une fonction continue et non négative sur l’intervalle $[a, b]$. Le **trapèze curviligne** sous $f$ sur $[a, b]$ est la région du plan borné par le graphique de $f$, l’axe $x$, et les droites $x = a$ et $x = b$. Pour $f(x) = x + 1$ sur $[0, 2]$, la région est un trapèze droit avec des bases $f(0) = 1$ et $f(2) = 3$ et la hauteur $2$, de sorte que sa zone est
$$
\frac{(1 + 3) \cdot 2}{2} = 4 .
$$
Le nom vient de cette affaire. Lorsque le graphique est incurvé, la géométrie élémentaire ne fournit aucune formule pour l’aire du trapèze curviligne en général, de sorte que l’aire est approximative à l’aide de chiffres constitués de rectangles.
:::

:::definizione{#somme-inferiori-superiori titolo="Sommes inférieures et supérieures"}
Soit $f$ une fonction continue sur $[a, b]$. Diviser $[a, b]$ en sous-intervalles $n$ de largeur égale
$$
h = \frac{b - a}{n} .
$$
Sur chacun de ces sous-intervalles $f$ est continu, de sorte que par le théorème de valeur extrême il atteint une valeur minimum $m_k$ et une valeur maximale $M_k$, avec $k = 1, 2, \ldots, n$. Les **Montant inférieur** et les **montant supérieur** sont
$$
s_n = \sum_{k=1}^{n} m_k\,h ,
\qquad
S_n = \sum_{k=1}^{n} M_k\,h .
$$
Si $f \geq 0$, la somme $s_n$ est l’aire d’une union de rectangles contenue dans le trapèze curviligne, appelé figure *inscrits*, et $S_n$ est l’aire d’une union de rectangles contenant le trapèze curviligne, appelé figure *circonscrit*. Par conséquent, l’aire du trapèze curviligne se situe entre $s_n$ et $S_n$.

Pour $f(x) = x^2$ sur $[0, 2]$, avec $n = 4$, nous avons $h = \dfrac{1}{2}$. La fonction augmente, de sorte que sur chaque sous-intervalle, le minimum se produit au point final gauche et le maximum au point final droit :
$$
s_4 = \frac{1}{2} \left( 0 + \frac{1}{4} + 1 + \frac{9}{4} \right) = \frac{7}{4} ,
\qquad
S_4 = \frac{1}{2} \left( \frac{1}{4} + 1 + \frac{9}{4} + 4 \right) = \frac{15}{4} .
$$

::grafico{f="x^2+0*sqrt(x*(2-x))" area="(floor(2*x)/2)^2;0;0;1.999" segmenti="0,0.25,0.5,0.25;0.5,1,1,1;1,2.25,1.5,2.25;1.5,4,2,4;0.5,0,0.5,1;1,0,1,2.25;1.5,0,1.5,4;2,0,2,4" xmin=-1 xmax=3 ymin=-1 ymax=5 legenda="y = x^2" titolo="Pour $y = x^2$ sur $[0, 2]$ avec $n = 4$, les rectangles inscrits ombragés ont l’aire totale $s_4 = \dfrac{7}{4}$, et les rectangles circonscrits tracés avec des droites en tirets ont l’aire totale $S_4 = \dfrac{15}{4}$"}

:::

:::definizione{#integrale-definito titolo="Intégrale définie"}
Avec l’augmentation de $n$, les rectangles deviennent plus étroits, et les deux sommes s’approchent de l’aire du trapèze curviligne. On peut montrer que si $f$ est continu sur $[a, b]$, les suites $s_n$ et $S_n$ ont la même limite finie que $n \to +\infty$. La preuve est étudiée au niveau universitaire. Cette limite commune est appelée **intégrale définie** de $f$ de $a$ à $b$ et est indiquée par
$$
\int_a^b f(x)\,dx = \lim_{n \to +\infty} s_n = \lim_{n \to +\infty} S_n .
$$
Les nombres $a$ et $b$ sont les **limites d’intégration**, et $f$ les **intégrande**. La définition s’applique à toute fonction continue, même si elle prend des valeurs non positives, car les sommes sont calculées de la même manière. Si $f \geq 0$, l’intégrale est l’aire du trapèze curviligne.

Pour $f(x) = x^2$ sur $[0, 2]$, nous avons $h = \dfrac{2}{n}$, et le minimum sur le $k$ème sous-intervalle est $\left( \dfrac{2(k - 1)}{n} \right)^2$. En utilisant la formule $1^2 + 2^2 + \dots + p^2 = \dfrac{p\,(p + 1)(2p + 1)}{6}$, qui peut être prouvée par récurrence, donne
$$
s_n = \frac{8}{n^3} \left( 1^2 + 2^2 + \dots + (n - 1)^2 \right) = \frac{8}{n^3} \cdot \frac{(n - 1)\,n\,(2n - 1)}{6} = \frac{4\,(n - 1)(2n - 1)}{3n^2} .
$$
Comme $n \to +\infty$, le numérateur et le dénominateur ont le degré $2$, la limite est donc le rapport des coefficients de $n^2$, à savoir $\dfrac{8}{3}$. Par conséquent
$$
\int_0^2 x^2\,dx = \frac{8}{3} .
$$
:::

:::osservazione{#integrale-segno titolo="Signe de l’intégrale et aire"}
Si $f \leq 0$ sur $[a, b]$, les nombres $m_k$ et $M_k$ sont non positifs, de sorte que les sommes et leur limite sont non positifs. Dans ce cas, l’intégrale est la partie négative de la région entre le graphique et l’axe $x$. Si $f$ change de signe, l’intégrale correspond à la surface des parties au-dessus de l’axe $x$ moins la surface des parties au-dessous. Par exemple, sur l’intervalle $[0, 2\pi]$, les deux régions entre le graphique de $\sin x$ et l’axe $x$ sont symétriques autour du point $(\pi, 0)$ et ont la même zone, donc
$$
\int_0^{2\pi} \sin x\,dx = 0 .
$$

::grafico{f="sin(x)" area="sin(x);0;0;6.2832" etichette="1.57,0.4,+;4.71,-0.4,−" punti="3.1416,0,pieno" xmin=-1 xmax=7 ymin=-2 ymax=2 legenda="y = \sin x" titolo="Sur $[0, 2\pi]$, la région au-dessus de l’axe et la région au-dessous ont la même zone, de sorte que l’intégrale de $\sin x$ sur $[0, 2\pi]$ égale $0$"}

:::

## Propriétés de l’intégrale définie

:::teorema{#proprieta-integrale titolo="Propriétés de l’intégrale définie"}
Par définition,
$$
\int_a^a f(x)\,dx = 0 ,
\qquad
\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx .
$$
Soient $f$ et $g$ continus sur un intervalle contenant $a$, $b$ et $c$, et soit $k$ un nombre réel. Les propriétés suivantes sont maintenues.

- **Linéarité** : $\displaystyle\int_a^b \big( f(x) + g(x) \big)\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$ et $\displaystyle\int_a^b k\,f(x)\,dx = k \int_a^b f(x)\,dx$.
- **Additifs sur intervalles**: $\displaystyle\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$.
- **Comparaison** : si $a < b$ et $f(x) \leq g(x)$ pour chaque $x$ dans $[a, b]$, puis $\displaystyle\int_a^b f(x)\,dx \leq \int_a^b g(x)\,dx$.

Ces propriétés suivent en prenant des limites des propriétés correspondantes des sommes. La linéarité nous permet d’intégrer une somme un terme à la fois. Par exemple, $\displaystyle\int_0^2 x\,dx = 2$ parce que c’est l’aire du triangle avec les sommets $(0, 0)$, $(2, 0)$ et $(2, 2)$. Avec $\displaystyle\int_0^2 x^2\,dx = \dfrac{8}{3}$, cela donne
$$
\int_0^2 \left( 3x^2 - 2x \right) dx = 3 \cdot \frac{8}{3} - 2 \cdot 2 = 4 .
$$
La comparaison permet d’estimer une intégrale sans l’évaluer. Pour $0 \leq x \leq 1$ nous avons $x^2 \leq x$, donc $\displaystyle\int_0^1 x^2\,dx \leq \int_0^1 x\,dx = \dfrac{1}{2}$.
:::

## Théorème de la moyenne pour les intégrales

:::richiamo{titolo="Théorème des bornes atteintes"}
Si $f$ est continu sur l’intervalle fermé et limité $[a, b]$, alors $f$ a extrema sur $[a, b]$, atteignant une valeur minimale $m$ et une valeur maximale $M$.
:::

:::richiamo{titolo="Théorème des valeurs intermédiaires"}
Si $f$ est continu sur l’intervalle fermé et limité $[a, b]$, alors $f$ prend chaque valeur entre son minimum et son maximum.
:::

::::teorema{#teorema-media titolo="Théorème de la moyenne pour les intégrales"}
Soit $f$ une fonction continue sur l’intervalle $[a, b]$. Ensuite, il y a au moins un point $c$ dans $[a, b]$ de telle sorte que
$$
\int_a^b f(x)\,dx = (b - a) \cdot f(c) .
$$
Le numéro $\dfrac{1}{b - a} \displaystyle\int_a^b f(x)\,dx = f(c)$ est appelé **valeur moyenne** de $f$ sur $[a, b]$. Si $f \geq 0$, le théorème dit que le rectangle avec la base $[a, b]$ et la hauteur $f(c)$ a la même zone que le trapèze curviligne. Pour $f(x) = x^2$ sur $[0, 2]$, la valeur moyenne est $\dfrac{1}{2} \cdot \dfrac{8}{3} = \dfrac{4}{3}$, et la résolution $c^2 = \dfrac{4}{3}$ avec $c$ dans $[0, 2]$ donne $c = \dfrac{2}{\sqrt{3}} = \dfrac{2\sqrt{3}}{3} \approx 1.15$.

::grafico{f="x^2" area="x^2;0;0;2" segmenti="0,1.3333,2,1.3333;2,0,2,1.3333;1.1547,0,1.1547,1.3333" punti="1.1547,1.3333,pieno" xmin=-1 xmax=3 ymin=-1 ymax=5 legenda="y = x^2" titolo="Le trapèze curviligne sous $y = x^2$ sur $[0, 2]$ et le rectangle en tirets de hauteur $\dfrac{4}{3}$ ont la même zone, $\dfrac{8}{3}$. La hauteur est la valeur de $f$ à $c = \dfrac{2\sqrt{3}}{3}$"}

:::dimostrazione
L’idée est de montrer que la valeur moyenne se situe entre le minimum et le maximum de $f$, puis d’utiliser le théorème de valeur intermédiaire.

Par le théorème de la valeur extrême, la fonction $f$ a extrema sur $[a, b]$, atteignant un minimum de $m$ et un maximum de $M$, donc $m \leq f(x) \leq M$ pour chaque $x$ dans $[a, b]$. Appliquer la propriété de comparaison aux fonctions constantes $m$ et $M$ donne
$$
\int_a^b m\,dx \leq \int_a^b f(x)\,dx \leq \int_a^b M\,dx .
$$
L’intégrale d’une constante positive est la surface d’un rectangle de base $b - a$, et le même calcul en utilisant les sommes retenues pour toute constante. Par conséquent
$$
m\,(b - a) \leq \int_a^b f(x)\,dx \leq M\,(b - a) .
$$
Divideant par $b - a$, qui est positif, donne
$$
m \leq \frac{1}{b - a} \int_a^b f(x)\,dx \leq M .
$$
La valeur moyenne se situe donc entre le minimum et le maximum de $f$. Par le théorème des valeurs intermédiaires, $f$ prend chaque valeur entre $m$ et $M$, il y a donc un point $c$ dans $[a, b]$ où $f(c)$ est égal à la valeur moyenne. Multiplier par $b - a$ donne le résultat.
:::
::::

## Fonction intégrale et théorème fondamental de l’analyse<span id="fonctions-daccumulation-et-théorème-fondamental"></span>

:::definizione{#funzione-integrale titolo="Fonction d’accumulation"}
Soit $f$ une fonction continue sur un intervalle $I$, et soit $a$ un point dans $I$. Pour chaque $x$ en $I$, nous pouvons calculer l’intégrale de $f$ de $a$ à $x$. Cela donne une fonction de $x$ appelée **fonction d’accumulation** de $f$ avec le point de départ $a$ :
$$
F(x) = \int_a^x f(t)\,dt .
$$
La variable d’intégration est indiquée par $t$ parce que la lettre $x$ indique la limite supérieure. Nous avons toujours $F(a) = 0$. Si $f \geq 0$ et $x > a$, le nombre $F(x)$ est l’aire du trapèze curviligne sous $f$ sur $[a, x]$.

Pour $f(t) = t$ et $a = 0$, avec $x > 0$, le trapèze curviligne est le triangle avec les sommets $(0, 0)$, $(x, 0)$ et $(x, x)$, donc $F(x) = \dfrac{x^2}{2}$. Noter que $F'(x) = x = f(x)$. Le prochain théorème montre que cette égalité est valable pour chaque fonction continue.

::grafico{f="x" area="x;0;0;3" punti="3,0,pieno,x;3,3,pieno" nomi="t,y" xmin=-1 xmax=4 ymin=-1 ymax=4 uguale=1 legenda="y = t" titolo="La fonction d’accumulation $F(x) = \int_0^x t\,dt$ évaluée à $x = 3$ est l’aire du triangle ombré, à savoir $\dfrac{9}{2}$"}

:::

::::teorema{#teorema-fondamentale titolo="Théorème fondamental de l’analyse"}
Soit $f$ une fonction continue sur l’intervalle $I$, soit $a$ un point dans $I$, et laissez $F(x) = \displaystyle\int_a^x f(t)\,dt$. $F$ est ensuite dérivable sur $I$ et
$$
F'(x) = f(x) \qquad \text{pour tout } x \text{ dans } I .
$$
La fonction d’accumulation est donc une primitive de $f$, et chaque fonction continue sur un intervalle a au moins une primitive. Le théorème, également appelé le *Théorème Torricelli-Barrow*, permet d’étudier une fonction d’accumulation sans évaluer l’intégrale. Par exemple, la fonction $F(x) = \displaystyle\int_0^x e^{-t^2}\,dt$ a une dérivée $F'(x) = e^{-x^2}$, qui est positif pour chaque $x$, donc $F$ est **croissante** sur $\mathbb{R}$. Pour $e^{-t^2}$, il n’y a pas d’primitive qui peut être exprimé en utilisant des fonctions élémentaires.

:::dimostrazione
L’idée est d’écrire le taux d’accroissement de $F$ comme une valeur moyenne de $f$ et ensuite d’utiliser la continuité de $f$.

Soit $x$ un point dans $I$ et soit $h \neq 0$ un incrément tel que $x + h$ est dans $I$. Par additivité sur intervalles,
$$
F(x + h) - F(x) = \int_a^{x + h} f(t)\,dt - \int_a^{x} f(t)\,dt = \int_x^{x + h} f(t)\,dt .
$$
Considérer $h > 0$. Par le théorème des accroissements finis pour les intégrales, appliqué sur l’intervalle $[x, x + h]$, il y a un point $c_h$ dans cet intervalle de sorte que
$$
\int_x^{x + h} f(t)\,dt = h \cdot f(c_h) .
$$
Pour $h < 0$, appliquer le théorème sur l’intervalle $[x + h, x]$. La même égalité s’ensuit parce que l’inversion des limites de l’intégration change le signe de l’intégrale. Dans les deux cas, le taux d’accroissement est
$$
\frac{F(x + h) - F(x)}{h} = f(c_h) .
$$
Le point $c_h$ se situe entre $x$ et $x + h$, donc il approche $x$ comme $h \to 0$. Puisque $f$ est continu à $x$, nous avons $f(c_h) \to f(x)$. Par conséquent, le taux d’accroissement approche $f(x)$, c’est-à-dire $F'(x) = f(x)$.
:::
::::

:::osservazione{#derivata-estremo-variabile titolo="Dérivée d’une intégrale à borne variable"}
Si la limite supérieure est une fonction différente $g(x)$, la fonction $G(x) = \displaystyle\int_a^{g(x)} f(t)\,dt$ est la composition de $F(x) = \displaystyle\int_a^x f(t)\,dt$ avec $g$. Par la règle de la chaîne et le théorème fondamental,
$$
G'(x) = f\big( g(x) \big) \cdot g'(x) .
$$
Par exemple, pour $G(x) = \displaystyle\int_0^{x^2} \sin t\,dt$, nous avons $G'(x) = \sin\left( x^2 \right) \cdot 2x$. Si la limite inférieure est la variable, inverser les limites et modifier le signe.
:::

:::richiamo{titolo="Fonctions de dérivée nulle"}
Si $G$ est dérivable sur les intervalles $I$ et $G'(x) = 0$ pour chaque $x$ dans $I$, alors $G$ est constant sur $I$.
:::

::::teorema{#formula-fondamentale titolo="Formule d’évaluation des intégrales définies"}
Soit $f$ une fonction continue sur $[a, b]$, et soit $G$ tout primitive de $f$ sur $[a, b]$. Alors
$$
\int_a^b f(x)\,dx = G(b) - G(a) .
$$
La différence $G(b) - G(a)$ est également indiquée par $\Big[ G(x) \Big]_a^b$. La formule réduit l’évaluation d’une intégrale définie pour trouver une primitive, comme discuté dans le chapitre sur les intégrales indéfinies, sans calculer aucune somme. Par exemple,
$$
\int_0^2 x^2\,dx = \left[ \frac{x^3}{3} \right]_0^2 = \frac{8}{3} - 0 = \frac{8}{3} ,
\qquad
\int_0^{\pi} \sin x\,dx = \Big[ -\cos x \Big]_0^{\pi} = 1 - (-1) = 2 ,
$$
et la première valeur est conforme à celle obtenue à l’aide de sommes inférieures. La constante additive dans la primitive n’affecte pas le résultat car elle annule la différence.

:::dimostrazione
Par le théorème fondamental, la fonction $F(x) = \displaystyle\int_a^x f(t)\,dt$ est une primitive de $f$. La différence $G - F$ a donc dérivée $f - f = 0$ tout au long de l’intervalle et, par le théorème sur les fonctions avec dérivée zéro, égale une constante $k$. $G(x) = F(x) + k$ pour chaque $x$ en $[a, b]$, et
$$
G(b) - G(a) = \big( F(b) + k \big) - \big( F(a) + k \big) = F(b) - F(a) .
$$
Comme $F(a) = 0$ et $F(b) = \displaystyle\int_a^b f(t)\,dt$, le résultat est le suivant.
:::
::::

## Méthodes de calcul des intégrales définies<span id="méthodes-dévaluation-des-intégrales-définies"></span>

:::teorema{#sostituzione-definiti titolo="Intégration par substitution dans des intégrales définies"}
Soit $g$ une fonction dérivable avec dérivée continu sur $[a, b]$, et soit $f$ continu sur un intervalle contenant les valeurs de $g$. Ensuite, avec la substitution $t = g(x)$,
$$
\int_a^b f\big( g(x) \big)\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(t)\,dt .
$$
La substitution modifie également les limites de l’intégration, il n’est donc pas nécessaire de revenir à la variable $x$ à la fin. La formule découle de la formule d’évaluation parce que si $G$ est un primitive de $f$, alors $G\big( g(x) \big)$ est un primitive de $f\big( g(x) \big)\,g'(x)$ par la règle de la chaîne. Par exemple, avec $t = x^2 + 1$, nous avons $dt = 2x\,dx$, et $t$ fonctionne de $1$ à $2$ comme $x$ fonctionne de $0$ à $1$. Par conséquent
$$
\int_0^1 x \left( x^2 + 1 \right)^3 dx = \frac{1}{2} \int_1^2 t^3\,dt = \frac{1}{2} \left[ \frac{t^4}{4} \right]_1^2 = \frac{1}{2} \cdot \frac{16 - 1}{4} = \frac{15}{8} .
$$
:::

:::teorema{#parti-definiti titolo="Intégration par parties dans une intégrale définie"}
Laisser les $f$ et $g$ être dérivables avec les dérivées continus sur $[a, b]$. Alors
$$
\int_a^b f(x)\,g'(x)\,dx = \Big[ f(x)\,g(x) \Big]_a^b - \int_a^b f'(x)\,g(x)\,dx .
$$
C’est la formule d’intégration par parties du chapitre sur les intégrales indéfinies avec les limites d’intégration appliquées aux deux termes. Par exemple, prendre $f(x) = x$ et $g'(x) = e^{x}$ donne $f'(x) = 1$ et $g(x) = e^{x}$, donc
$$
\int_0^1 x\,e^{x}\,dx = \Big[ x\,e^{x} \Big]_0^1 - \int_0^1 e^{x}\,dx = e - (e - 1) = 1 .
$$
:::

:::teorema{#integrali-simmetrie titolo="Intégrales de fonctions paires et impaires"}
Soit $f$ une fonction continue sur l’intervalle $[-a, a]$, avec $a > 0$.

- Si $f$ est **pair**, alors $\displaystyle\int_{-a}^{a} f(x)\,dx = 2 \int_0^{a} f(x)\,dx$.
- Si $f$ est **impaire**, alors $\displaystyle\int_{-a}^{a} f(x)\,dx = 0$.

La courbe d’une fonction paire est symétrique par rapport à l’axe $y$. Les régions correspondant à $[-a, 0]$ et à $[0, a]$ ont donc la même aire et leurs contributions sont de même signe. La courbe d’une fonction impaire est symétrique par rapport à l’origine. Les deux régions ont donc la même aire et leurs contributions sont de signes opposés. La substitution $t = -x$ donne une preuve. Par exemple, dans la $\displaystyle\int_{-2}^{2} \left( x^3 - 5x + 3x^2 \right) dx$ intégrale, les termes $x^3$ et $-5x$ sont impairs et $3x^2$ est pair, donc
$$
\int_{-2}^{2} \left( x^3 - 5x + 3x^2 \right) dx = 0 + 2 \int_0^2 3x^2\,dx = 2 \Big[ x^3 \Big]_0^2 = 16 .
$$
:::

## Calcul d’aires

:::attenzione
L’intégrale d’une fonction qui change de signe diffère de l’aire de la région entre son graphique et l’axe $x$. Pour $f(x) = x^2 - 4$ sur $[0, 3]$ nous avons
$$
\int_0^3 \left( x^2 - 4 \right) dx = \left[ \frac{x^3}{3} - 4x \right]_0^3 = 9 - 12 = -3 ,
$$
Ce qui est négatif. La fonction est négative sur $[0, 2)$ et positive sur $(2, 3]$, de sorte que pour trouver l’aire, diviser l’intervalle à $x = 2$ et changer le signe de l’intégrale sur la partie où la fonction est négative :
$$
\text{aire} = \int_0^2 \left( 4 - x^2 \right) dx + \int_2^3 \left( x^2 - 4 \right) dx = \frac{16}{3} + \frac{7}{3} = \frac{23}{3} .
$$

::grafico{f="x^2-4" area="x^2-4;0;0;3" punti="2,0,pieno" etichette="1,-1.5,−;2.75,1,+" xmin=-1 xmax=4 ymin=-6 ymax=6 legenda="y = x^2 - 4" titolo="Sur $[0, 3]$, la région au-dessous de l’axe a l’aire $\dfrac{16}{3}$ et la région au-dessus a l’aire $\dfrac{7}{3}$. L’intégrale est $\dfrac{7}{3} - \dfrac{16}{3} = -3$, tandis que l’aire est $\dfrac{23}{3}$"}

:::

:::teorema{#area-tra-curve titolo="Aire comprise entre deux courbes"}
Soient $f$ et $g$ continus sur $[a, b]$, avec $f(x) \geq g(x)$ pour chaque $x$ dans $[a, b]$. L’aire de la région bornée par les deux graphiques et les droites $x = a$ et $x = b$ est
$$
A = \int_a^b \big( f(x) - g(x) \big)\,dx .
$$
Si les deux fonctions sont positives, l’aire est la différence entre les zones des trapèzes curvilignes sous $f$ et sous $g$. Si ce n’est pas le cas, ajoutez une constante suffisamment grande à ces deux valeurs. La région se déplace vers le haut sans changer sa zone, et la différence $f - g$ reste la même. Lorsque la région est bornée uniquement par les deux graphiques, les limites $a$ et $b$ sont les coordonnées horizontales de leurs intersections, c’est-à-dire les solutions de $f(x) = g(x)$.
:::

:::esempio{titolo="Région comprise entre une parabole et une droite"}
Considérer l’aire de la région bornée par la parabole $y = x^2 - 2x$ et la droite $y = x$. Les coordonnées horizontales des intersections sont les solutions de
$$
x^2 - 2x = x
\iff
x^2 - 3x = 0
\iff
x = 0 \quad \text{ou} \quad x = 3 .
$$
Au point intermédiaire $x = 1$, la droite a la valeur $1$ et la parabole a la valeur $-1$, donc sur $[0, 3]$ la droite se trouve au-dessus de la parabole. Par conséquent
$$
A = \int_0^3 \big( x - \left( x^2 - 2x \right) \big)\,dx = \int_0^3 \left( 3x - x^2 \right) dx = \left[ \frac{3x^2}{2} - \frac{x^3}{3} \right]_0^3 = \frac{27}{2} - 9 = \frac{9}{2} .
$$

::grafico{f="x^2-2*x;x" area="x;x^2-2*x;0;3" punti="0,0,pieno;3,3,pieno" xmin=-2 xmax=4 ymin=-2 ymax=4 legenda="y = x^2 - 2x;y = x" titolo="La région entre la parabole $y = x^2 - 2x$ et la droite $y = x$, avec les intersections $(0, 0)$ et $(3, 3)$, a la surface $\dfrac{9}{2}$"}

:::

:::osservazione{#segmento-parabolico titolo="Aire d’un segment parabolique"}
La région entre une parabole et une droite qui l’entrecroise en deux points est appelée un **segment parabolique**. Si la différence entre les deux fonctions est un $a x^2 + b x + c$ trinôme avec les racines $x_1 < x_2$, l’aire du segment parabolique est
$$
A = \frac{|a|\,(x_2 - x_1)^3}{6} .
$$
La formule suit en intégrant $|a|\,(x - x_1)(x_2 - x)$ sur $[x_1, x_2]$. Dans l’exemple précédent, la différence est $3x - x^2$, avec $a = -1$, $x_1 = 0$ et $x_2 = 3$, donc $A = \dfrac{1 \cdot 27}{6} = \dfrac{9}{2}$, comme l’a trouvé l’intégration. La formule permet également de vérifier le résultat.
:::

## Volumes de solides de révolution

:::teorema{#volume-rotazione-x titolo="Volume d’un solide de révolution autour de l’axe des abscisses"}
Soit $f$ une fonction continue et non négatif sur $[a, b]$. Lorsque le trapèze curviligne sous $f$ tourne à fond sur l’axe $x$, il génère un solide appelé **solide de la révolution**. Son volume est
$$
V = \pi \int_a^b f(x)^2\,dx .
$$
Le plan perpendiculaire à l’axe $x$ à la coordonnée horizontale $x$ coupe le solide dans un disque de rayon $f(x)$ et de l’aire $\pi f(x)^2$. Diviser $[a, b]$ en sous-intervalles $n$ de largeur $h$ et approximativement le solide avec des cylindres minces $n$ de hauteur $h$, dont les volumes ont la forme $\pi f(x)^2 \cdot h$. Comme $n \to +\infty$, la somme de leurs volumes tend à l’intégrale dans la formule.

Pour le trapèze curviligne sous $f(x) = \dfrac{x}{2}$ sur $[0, 4]$, le solide est un cône avec rayon de base $2$ et hauteur $4$, et
$$
V = \pi \int_0^4 \frac{x^2}{4}\,dx = \pi \left[ \frac{x^3}{12} \right]_0^4 = \frac{16\pi}{3} ,
$$
qui est en accord avec la formule de volume pour un cône de géométrie solide, $\dfrac{1}{3}\,\pi \cdot 2^2 \cdot 4$.

::grafico{f="x/2+0*sqrt(x*(4-x));-x/2+0*sqrt(x*(4-x))" area="x/2;0;0;4" segmenti="4,-2,4,2" xmin=-1 xmax=5 ymin=-3 ymax=3 uguale=1 legenda="y = \dfrac{x}{2};y = -\dfrac{x}{2}" titolo="Rotation autour de l’axe $x$ du triangle ombragé, le trapèze curviligne sous $y = \dfrac{x}{2}$ sur $[0, 4]$, génère un cône de rayon $2$ et de hauteur $4$. La droite en tirets dessine la section transversale du cône"}

:::

:::esempio{titolo="Volume d’une boule"}
La sphère du rayon $r$ est générée par rotation autour de l’axe $x$ la région semi-circulaire au-dessus de cet axe, c’est-à-dire le trapèze curviligne sous $f(x) = \sqrt{r^2 - x^2}$ sur $[-r, r]$. Comme $f(x)^2 = r^2 - x^2$, nous avons
$$
V = \pi \int_{-r}^{r} \left( r^2 - x^2 \right) dx = \pi \left[ r^2 x - \frac{x^3}{3} \right]_{-r}^{r} = \pi \left( \frac{2r^3}{3} + \frac{2r^3}{3} \right) = \frac{4}{3}\,\pi r^3 .
$$
Pour $r = 3$ le volume est $36\pi$.
:::

:::osservazione{#volume-corona titolo="Rotation de la région entre deux courbes"}
Soient $f$ et $g$ continues sur $[a, b]$ avec $0 \leq g(x) \leq f(x)$. La rotation de la région entre les deux graphiques autour de l’axe $x$ génère un solide avec un trou. Sa section transversale à $x$ est une laveuse avec des rayons $f(x)$ et $g(x)$. Son volume est donc la différence entre les volumes générés par les deux trapèzes curvilignes :
$$
V = \pi \int_a^b \left( f(x)^2 - g(x)^2 \right) dx .
$$
Pour la région entre $y = x$ et $y = x^2$, qui se croise à $x = 0$ et $x = 1$, avec $x^2 \leq x$ sur $[0, 1]$, nous obtenons $V = \pi \displaystyle\int_0^1 \left( x^2 - x^4 \right) dx = \pi \left( \dfrac{1}{3} - \dfrac{1}{5} \right) = \dfrac{2\pi}{15}$.
:::

:::attenzione
La formule de la laveuse utilise la différence des carrés des deux fonctions, qui diffère du carré de la différence. Pour la région de l’exemple précédent, ce dernier donnerait $\pi \displaystyle\int_0^1 \left( x - x^2 \right)^2 dx = \dfrac{\pi}{30}$, le volume de la matière solide produite par le trapèze curviligne sous $x - x^2$, un solide différent de celui requis.
:::

:::teorema{#volume-rotazione-y titolo="Rotation autour de l’axe des y"}
Soit $f$ une fonction continue et non négatif sur $[a, b]$, avec $0 \leq a < b$. Le volume de la matière solide générée par la rotation du trapèze curviligne sous $f$ autour de l’axe $y$ est
$$
V = 2\pi \int_a^b x\,f(x)\,dx .
$$
Dans ce cas, le solide est approximatif par *coques cylindriques*. Une mince bande du trapèze curviligne à $x$, de largeur $h$ et de hauteur $f(x)$, tourne autour de l’axe $y$ pour générer une coquille de rayon $x$ dont le volume est d’environ $2\pi x \cdot f(x) \cdot h$. Par exemple, en tournant autour de l’axe $y$, le trapèze curviligne sous $f(x) = x^2$ sur $[0, 2]$ génère un solide de volume
$$
V = 2\pi \int_0^2 x^3\,dx = 2\pi \left[ \frac{x^4}{4} \right]_0^2 = 8\pi .
$$
Lorsque la région est décrite par $x = g(y)$ avec $c \leq y \leq d$, c’est-à-dire lorsqu’elle est bornée par le graphique de $g$, l’axe $y$ et les droites $y = c$ et $y = d$, appliquer la formule de rotation autour de l’axe $x$ avec les variables échangées, donnant $V = \pi \displaystyle\int_c^d g(y)^2\,dy$.
:::

:::teorema{#metodo-sezioni titolo="Méthode des sections transversales"}
Considérer un solide entre les plans perpendiculaires à l’axe $x$ aux coordonnées horizontales $a$ et $b$. Soit $S(x)$ la surface de sa section transversale dans le plan perpendiculaire à l’axe $x$ à la coordonnée horizontale $x$. Si $S$ est continu sur $[a, b]$, le volume de la matière solide est
$$
V = \int_a^b S(x)\,dx .
$$
La formule pour un solide de révolution est le cas particulier dans lequel la section transversale est un disque et $S(x) = \pi f(x)^2$. Pour une pyramide avec base carrée de côté $6$ et hauteur $4$, placer le sommet à l’origine et l’axe $x$ le long de sa hauteur. La section transversale à la distance $x$ du sommet est un carré semblable à la base, avec le côté $\dfrac{6x}{4} = \dfrac{3x}{2}$, donc $S(x) = \dfrac{9x^2}{4}$ et
$$
V = \int_0^4 \frac{9x^2}{4}\,dx = \left[ \frac{3x^3}{4} \right]_0^4 = 48 ,
$$
en accord avec la formule $\dfrac{1}{3} \cdot 36 \cdot 4 = 48$ de la géométrie solide.
:::

## Intégrales impropres

:::definizione{#improprio-intervallo-illimitato titolo="Intégrale sur un intervalle non borné"}
L’intégrale définie nécessite un intervalle fermé et limité. Pour une demi-droite, évaluer l’intégrale sur un intervalle borné et prendre ensuite la limite. Soit $f$ une fonction continue sur $[a, +\infty)$. Définir
$$
\int_a^{+\infty} f(x)\,dx = \lim_{t \to +\infty} \int_a^{t} f(x)\,dx .
$$
Si la limite existe et est finie, l’**intégrale impropre** s’appelle **convergente**. Si la limite est $+\infty$ ou $-\infty$, elle s’appelle **divergente**. L’intégrale sur $(-\infty, b]$ est définie de la même manière. Par exemple,
$$
\int_1^{+\infty} \frac{1}{x^2}\,dx = \lim_{t \to +\infty} \left[ -\frac{1}{x} \right]_1^{t} = \lim_{t \to +\infty} \left( 1 - \frac{1}{t} \right) = 1 ,
$$
Ainsi, la région non bornée entre le graphique de $\dfrac{1}{x^2}$, l’axe $x$ et la droite $x = 1$ a une surface finie égale à $1$.
:::

:::definizione{#improprio-funzione-illimitata titolo="Intégrale d’une fonction non bornée"}
Soit $f$ une fonction continue sur $(a, b]$ et non consolidé près de $a$. Définir
$$
\int_a^b f(x)\,dx = \lim_{t \to a^+} \int_t^b f(x)\,dx ,
$$
et appellent l’intégrale convergente ou divergente comme dans le cas précédent. La même approche s’applique lorsque $f$ est non consolidé près de $b$. Si $f$ est non consolidé près d’un point intérieur $c$, divisez l’intervalle à $c$. L’intégrale converge si les deux parties convergent. Par exemple,
$$
\int_0^1 \frac{1}{\sqrt{x}}\,dx = \lim_{t \to 0^+} \Big[ 2\sqrt{x} \Big]_t^1 = \lim_{t \to 0^+} \left( 2 - 2\sqrt{t} \right) = 2 .
$$
:::

:::teorema{#impropri-potenze titolo="Intégrales impropres de fonctions puissances"}
Soit $\alpha$ un nombre réel positif. Alors
$$
\int_1^{+\infty} \frac{1}{x^{\alpha}}\,dx
\begin{cases}
= \dfrac{1}{\alpha - 1} & \text{si } \alpha > 1 \\[8pt]
= +\infty & \text{si } \alpha \leq 1
\end{cases}
\qquad
\int_0^1 \frac{1}{x^{\alpha}}\,dx
\begin{cases}
= \dfrac{1}{1 - \alpha} & \text{si } \alpha < 1 \\[8pt]
= +\infty & \text{si } \alpha \geq 1
\end{cases}
$$
Pour $\alpha \neq 1$, une primitive de $x^{-\alpha}$ est $\dfrac{x^{1 - \alpha}}{1 - \alpha}$, et les limites sont déterminées par le signe de l’exposant $1 - \alpha$. Pour $\alpha = 1$, la primitive est $\ln x$, qui tend vers $+\infty$ comme $x \to +\infty$ et à $-\infty$ comme $x \to 0^+$. Ces éléments constitutifs servent de base de comparaison. Par exemple, $\displaystyle\int_1^{+\infty} \dfrac{1}{x}\,dx$ diverge, tandis que $\displaystyle\int_1^{+\infty} \dfrac{1}{x^2}\,dx = 1$. Près de $0$ la situation est inversée et $\displaystyle\int_0^1 \dfrac{1}{\sqrt{x}}\,dx = 2$ convergent.

::grafico{f="1/x^2+0*sqrt(x);1/x+0*sqrt(x)" area="1/x^2;0;1;9" segmenti="1,0,1,1" xmin=-1 xmax=9 ymin=-1 ymax=3 legenda="y = \dfrac{1}{x^2};y = \dfrac{1}{x}" titolo="Pour $x \geq 1$, la région non bornée sous $y = \dfrac{1}{x^2}$ a la surface $1$, tandis que l’intégrale sous $y = \dfrac{1}{x}$ diverge"}

:::

:::attenzione
La formule d’évaluation ne s’applique qu’aux fonctions continues sur l’intervalle fermé $[a, b]$. Pour $\dfrac{1}{x^2}$ sur $[-1, 1]$, il donnerait $\left[ -\dfrac{1}{x} \right]_{-1}^{1} = -1 - 1 = -2$, un nombre négatif pour l’intégrale d’une fonction positive. Le résultat est incorrect car la fonction n’est pas définie à $x = 0$. L’intégrale est incorrecte, et puisque $\displaystyle\int_0^1 \dfrac{1}{x^2}\,dx$ divergent, $\displaystyle\int_{-1}^{1} \dfrac{1}{x^2}\,dx$ aussi divergent.
:::

## Applications à la physique

:::teorema{#spazio-velocita titolo="Déplacement et distance parcourus par rapport à la vitesse"}
Un corps se déplace le long d’une droite à vitesse continue $v(t)$. Comme sa position $s(t)$ est une primitive de vitesse, la formule d’évaluation donne le déplacement entre les temps $t_1$ et $t_2$ comme
$$
s(t_2) - s(t_1) = \int_{t_1}^{t_2} v(t)\,dt .
$$
Sur un graphique de vitesse, le déplacement est l’aire signée entre le graphique et l’axe temporel. La **distance parcourue** compte également le déplacement dans la direction inverse comme positif, donc il équivaut à $\displaystyle\int_{t_1}^{t_2} |v(t)|\,dt$. De même, la vitesse peut être obtenue par accélération : $v(t_2) - v(t_1) = \displaystyle\int_{t_1}^{t_2} a(t)\,dt$.

Pour $v(t) = 6 - 2t$ en mètres par seconde, sur l’intervalle $[0, 5]$, la vitesse est positive jusqu’à $t = 3$ et négative après. Le déplacement est
$$
\int_0^5 (6 - 2t)\,dt = \Big[ 6t - t^2 \Big]_0^5 = 5\,\mathrm{m} ,
$$
alors que la distance parcourue est $\displaystyle\int_0^3 (6 - 2t)\,dt + \int_3^5 (2t - 6)\,dt = 9 + 4 = 13\,\mathrm{m}$.

::grafico{f="6-2*x" area="6-2*x;0;0;5" punti="3,0,pieno" etichette="1,1.5,+;4.4,-0.8,−" nomi="t,v" xmin=-1 xmax=6 ymin=-6 ymax=8 legenda="v = 6 - 2t" titolo="Sur le graphique de $v(t) = 6 - 2t$, le triangle au-dessus de l’axe a l’aire $9$ et celui au-dessous a l’aire $4$. Le déplacement est $9 - 4 = 5$ et la distance parcourue est $9 + 4 = 13$"}

:::

:::osservazione{#valore-medio-fisica titolo="Vitesse moyenne et valeur moyenne de la vitesse instantanée"}
La vitesse moyenne sur l’intervalle $[t_1, t_2]$ est le déplacement divisé par le temps écoulé, c’est-à-dire :
$$
\frac{s(t_2) - s(t_1)}{t_2 - t_1} = \frac{1}{t_2 - t_1} \int_{t_1}^{t_2} v(t)\,dt ,
$$
qui est la valeur moyenne de la fonction $v$ sur $[t_1, t_2]$. Par le théorème des accroissements finis pour les intégrales, la vitesse instantanée est égale à la vitesse moyenne au moins une fois. Dans l’exemple précédent, la vitesse moyenne est $\dfrac{5}{5} = 1\,\mathrm{m/s}$ et $6 - 2t = 1$ lorsque $t = 2.5\,\mathrm{s}$.
:::

:::definizione{#lavoro-forza titolo="Travail d’une force variable"}
Un corps se déplace le long de l’axe $x$ de la position $a$ à la position $b$ sous une force le long de l’axe dont la composante $F(x)$ est continu. Si la force est constante, le travail est $F \cdot (b - a)$. Si la force varie, divisez $[a, b]$ en intervalles courts sur chacun desquels la force est presque constante, et ajoutez les quantités de travail. Prendre la limite donne le **travail**
$$
W = \int_a^b F(x)\,dx .
$$
L’étirement d’un ressort avec la constante de ressort $k$ nécessite une force $F(x) = kx$, où $x$ est l’extension. Le travail nécessaire pour augmenter l’extension de $0$ à $\ell$ est
$$
W = \int_0^{\ell} kx\,dx = \frac{1}{2}\,k\,\ell^2 ,
$$
et pour $k = 200\,\mathrm{N/m}$ et $\ell = 0.1\,\mathrm{m}$, il est égal à $W = \dfrac{1}{2} \cdot 200 \cdot 0.01 = 1\,\mathrm{J}$.
:::

:::definizione{#carica-corrente titolo="Calculer la charge à partir du courant"}
Le courant électrique est la dérivée de la charge, $i(t) = q'(t)$, comme il est indiqué dans le chapitre sur les dérivées. Par la formule d’évaluation, la **charge** qui traverse une section transversale d’un conducteur entre les temps $t_1$ et $t_2$ est
$$
Q = \int_{t_1}^{t_2} i(t)\,dt .
$$
Par exemple, si $i(t) = 4\,e^{-2t}$ ampères, la charge qui passe dans la première seconde est
$$
Q = \int_0^1 4\,e^{-2t}\,dt = \Big[ -2\,e^{-2t} \Big]_0^1 = 2 - 2\,e^{-2} \approx 1.73\,\mathrm{C} .
$$
La charge totale, lorsque $t$ varie de $0$ à $+\infty$, est donnée par une intégrale impropre et vaut $\displaystyle\lim_{t \to +\infty} \left( 2 - 2\,e^{-2t} \right) = 2\,\mathrm{C}$.
:::
