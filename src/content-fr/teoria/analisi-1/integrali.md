---
titolo: "Calcul intégral"
sommario: "Primitives et techniques d’intégration, intégrale de Riemann et théorème fondamental de l’analyse. Application au calcul d’aires."
---

## Primitives et intégrale indéfinie

:::definizione{#primitiva titolo="Primitive et intégrale indéfinie"}
Soit $f : I \to \mathbb{R}$ avec $I$ un intervalle. Une fonction $F : I \to \mathbb{R}$ est une **primitive** de $f$ sur $I$ si $F$ est dérivable et si $F'(x) = f(x)$ pour tout $x \in I$. L’**intégrale indéfinie** de $f$ est l’ensemble de tous les primitives de $f$ et est indiqué par $\displaystyle\int f(x)\, dx$. Par exemple, $\dfrac{x^3}{3}$ est un primitive de $x^2$, car sa dérivée est $x^2$. La recherche de primitives est l’*opération inverse* de la dérivation. Associée à la formule de Newton-Leibniz, elle ramène le calcul d’une intégrale définie à la recherche d’une primitive.
:::

::::teorema{#due-primitive titolo="Deux primitives sur un même intervalle diffèrent d’une constante"}
Si $F$ et $G$ sont des primitives de $f$ sur l’*intervalle* $I$, il existe $c \in \mathbb{R}$ de telle sorte que $G(x) = F(x) + c$ pour chaque $x \in I$. Par conséquent, une fois qu’un $F$ primitive est trouvé, l’intégrale indéfinie est décrite par l’expression
$$
\int f(x)\, dx = F(x) + c, \qquad c \in \mathbb{R} .
$$

::grafico{f="x^3/3;x^3/3+1;x^3/3-1" xmin=-2.6 xmax=2.6 ymin=-4 ymax=4 titolo="Trois primitives de $x^2$ : $\dfrac{x^3}{3}$ en couleur, $\dfrac{x^3}{3} + 1$ en tirets, $\dfrac{x^3}{3} - 1$ en rouge ; chaque graphique est une translation verticale d’un autre"}

:::dimostrazione
Soit $H = G - F$. La fonction $H$ est dérivable sur $I$ et $H'(x) = G'(x) - F'(x) = f(x) - f(x) = 0$ pour chaque $x \in I$. Soit $x_1 < x_2$ deux points de $I$. $I$ étant un intervalle, $[x_1, x_2] \subseteq I$, donc $H$ est continu sur $[x_1, x_2]$ et dérivable sur $(x_1, x_2)$ et le **théorème des accroissements finis** s’applique : il existe $\xi \in (x_1, x_2)$ de telle sorte que
$$
H(x_2) - H(x_1) = H'(\xi)\,(x_2 - x_1) = 0 .
$$
$H$ prend donc la même valeur à chaque paire de points de $I$, c’est-à-dire **constante** : $H(x) = c$ pour chaque $x \in I$, à partir de laquelle $G(x) = F(x) + c$.
:::
::::

:::richiamo{titolo="Théorème des accroissements finis"}
Si $f$ est continu sur $[a, b]$ et dérivable sur $(a, b)$, il existe $\xi \in (a, b)$ de telle sorte que $f(b) - f(a) = f'(\xi)\,(b - a)$.
:::

:::osservazione
L’hypothèse selon laquelle le domaine est un intervalle *ne peut pas* doit être supprimée. La fonction $\dfrac{1}{x}$ a pour ensemble de définition $(-\infty, 0) \cup (0, +\infty)$. Ses primitives sont $\ln|x| + c_1$ pour $x > 0$ et $\ln|x| + c_2$ pour $x < 0$, avec **deux constantes indépendantes**. L’expression $\displaystyle\int \frac{1}{x}\, dx = \ln|x| + c$ implique qu’on travaille sur l’un des deux intervalles.

::grafico{f="log(abs(x))+sign(x);log(abs(x))" xmin=-4 xmax=4 ymin=-3.5 ymax=3 asintoti="x=0" titolo="Une primitive de $\dfrac{1}{x}$ (en couleur) : il est égal à $\ln|x| + 1$ pour $x > 0$ et $\ln|x| - 1$ pour $x < 0$ ; le pointillé est $\ln|x|$"}

:::

## Tableau des intégrales élémentaires

:::teorema{#integrali-elementari titolo="Primitives usuelles"}
À partir du **tableau des dérivées usuelles**, lire en arrière :
$$
\begin{gathered}
\int x^{\alpha}\, dx = \frac{x^{\alpha+1}}{\alpha+1} + c \ \ (\alpha \neq -1), \qquad
\int \frac{1}{x}\, dx = \ln|x| + c, \\[6pt]
\int e^{x}\, dx = e^{x} + c, \qquad
\int a^{x}\, dx = \frac{a^{x}}{\ln a} + c \ \ (a > 0,\ a \neq 1), \\[6pt]
\int \sin x\, dx = -\cos x + c, \qquad
\int \cos x\, dx = \sin x + c, \\[6pt]
\int \frac{1}{\cos^2 x}\, dx = \tan x + c, \qquad
\int \frac{1}{1+x^2}\, dx = \arctan x + c, \\[6pt]
\int \frac{1}{\sqrt{1-x^2}}\, dx = \arcsin x + c .
\end{gathered}
$$
*Chaque* formule est vérifiée en différenciant le côté droit.
:::

:::teorema{#integrali-quasi-immediati titolo="Primitives usuelles de fonctions composées"}
Si à la place de $x$ il apparaît une fonction $f(x)$ et le facteur $f'(x)$ apparaît dans l’intégrande, la **dérivation d’une fonction composée**, lu en arrière, donne
$$
\begin{gathered}
\int f'(x)\, [f(x)]^{\alpha}\, dx = \frac{[f(x)]^{\alpha+1}}{\alpha+1} + c \ \ (\alpha \neq -1), \qquad
\int \frac{f'(x)}{f(x)}\, dx = \ln|f(x)| + c, \\[6pt]
\int f'(x)\, e^{f(x)}\, dx = e^{f(x)} + c, \qquad
\int f'(x) \cos f(x)\, dx = \sin f(x) + c, \\[6pt]
\int \frac{f'(x)}{1 + [f(x)]^2}\, dx = \arctan f(x) + c .
\end{gathered}
$$
Ces intégrales sont **reconnue par la règle de la chaîne** : on reconnaît dans l’intégrande la dérivée $f'(x)$, éventuellement jusqu’à une constante multiplicative.
:::

:::esempio
$$
\int \tan x\, dx = -\int \frac{-\sin x}{\cos x}\, dx = -\ln|\cos x| + c, \qquad
\int \cos x \, \sin^2 x\, dx = \frac{\sin^3 x}{3} + c
$$
Dans la première intégrale, le numérateur $-\sin x$ est la dérivée du dénominateur $\cos x$, donc la **formule pour** $\dfrac{f'}{f}$ s’applique. Dans la seconde, le facteur $\cos x$ est la dérivée de $\sin x$, donc la formule pour $f' f^{\alpha}$ avec $\alpha = 2$ s’applique.
:::

## Intégration par parties

::::teorema{#per-parti titolo="Intégration par parties"}
Laisser les valeurs $f$ et $g$ être dérivables avec les valeurs continues sur un intervalle. Alors
$$
\int f(x)\, g'(x)\, dx = f(x)\, g(x) - \int f'(x)\, g(x)\, dx ,
$$
et pour l’intégrale définie
$$
\int_a^b f(x)\, g'(x)\, dx = \bigl[ f(x)\, g(x) \bigr]_a^b - \int_a^b f'(x)\, g(x)\, dx .
$$
La formule échange l’intégrale de $f g'$ pour celle de $f' g$ : elle est utile lorsque la nouvelle intégrale est **plus simple** par rapport à l’original, c’est-à-dire lorsque le facteur choisi pour la dérivation simplifie la dérivation.

:::dimostrazione
Par la **règle du produit**, $(f g)' = f' g + f g'$, donc $f g$ est une primitive de $f' g + f g'$. L’intégration des deux côtés donne
$$
\int f'(x)\, g(x)\, dx + \int f(x)\, g'(x)\, dx = f(x)\, g(x) + c ,
$$
et le déplacement de la première intégrale du côté droit donne la formule. La version pour l’intégrale définie s’obtient en appliquant la **Formule Newton–Leibniz** à la primitive $f g$.
:::
::::

:::osservazione
Cas types, avec le choix du facteur de dérivation :

- les temps polynomiaux exponentiels, ou les temps sinus ou cosinus, comme dans $\displaystyle\int x e^x\, dx$ : un **différencie le polynôme**, parce qu’à chaque étape le degré diminue ; avec un polynomial de degré $n$ on intègre par parties $n$ fois ;
- logarithme et arctangente, comme dans $\displaystyle\int \ln x\, dx$ et $\displaystyle\int \arctan x\, dx$ : on distingue le logarithme ou l’arctangente et on prend $g'(x) = 1$ ;
- exponentielle fois sinus ou cosinus, comme dans $\displaystyle\int e^x \sin x\, dx$ : on intègre par parties deux fois et **l’intégrale initiale réapparaît** ; l’égalité résultante est résolue pour l’intégrale.
:::

:::esempio{titolo="Le logarithme avec le facteur 1"}
$$
\int \ln x\, dx = \int 1 \cdot \ln x\, dx = x \ln x - \int x \cdot \frac{1}{x}\, dx = x \ln x - x + c
$$
Nous avons défini $f(x) = \ln x$ et $g'(x) = 1$, donc $f'(x) = \dfrac{1}{x}$ et $g(x) = x$. Le produit $x \cdot \dfrac{1}{x}$ est égal à $1$, d’où la nouvelle intégrale peut être **évalué directement**.
:::

## Intégration par changement de variable

:::teorema{#per-sostituzione titolo="Intégration par changement de variable"}
Soit $f$ une fonction continue et $g$ dérivable avec une dérivée continu. Si $F$ est une primitive de $f$, alors
$$
\int f(g(x))\, g'(x)\, dx = F(g(x)) + c ,
$$
parce que par la règle de dérivation des fonctions composées, la dérivée de $F(g(x))$ est $f(g(x))\, g'(x)$. La formule est utilisée dans *dans les deux sens* :

- **substitution directe**, $t = g(x)$ : on écrit $dt = g'(x)\, dx$ et l’intégrale devient $\displaystyle\int f(t)\, dt$ ; une fois qu’une primitive dans la variable $t$ est calculé, on retourne à la variable $x$ avec $t = g(x)$ ;
- **substitution inverse**, $x = \varphi(t)$ avec $\varphi$ dérivable et inversible : on écrit $dx = \varphi'(t)\, dt$ et l’intégrale $\displaystyle\int f(x)\, dx$ devient $\displaystyle\int f(\varphi(t))\, \varphi'(t)\, dt$ ; à la fin on retourne à la variable $x$ avec $t = \varphi^{-1}(x)$.

Dans l’intégrale définie, la substitution $t = g(x)$ transforme *les limites aussi bien* :
$$
\int_a^b f(g(x))\, g'(x)\, dx = \int_{g(a)}^{g(b)} f(t)\, dt ,
$$
et le calcul est complété dans la variable $t$, *sans* revenir à la variable $x$.
:::

:::esempio{titolo="Substituts typiques"}
- $t = e^x$ lorsque l’intégrande est une fonction de $e^x$ ; à partir de $t = e^x$, il s’ensuit que $dt = e^x\, dx$, c’est-à-dire $dx = \dfrac{dt}{t}$ ;
- $t = \ln x$ lorsque $\ln x$ et le facteur $\dfrac{1}{x}$ apparaissent ;
- $t = \sqrt{x}$, c’est-à-dire $x = t^2$, pour éliminer la racine ; plus généralement $t = \sqrt[n]{ax+b}$ ;
- $x = \sin t$ avec $t \in \left[ -\dfrac{\pi}{2},\ \dfrac{\pi}{2} \right]$ pour les entiers contenant $\sqrt{1 - x^2}$.

Par exemple, avec la substitution $t = \ln x$,
$$
\int \frac{1}{x \ln x}\, dx = \int \frac{1}{t}\, dt = \ln|t| + c = \ln\bigl|\ln x\bigr| + c .
$$
:::

## Intégrales de fractions rationnelles

:::teorema{#funzioni-razionali titolo="Décomposition en éléments simples"}
Pour intégrer $\dfrac{P(x)}{Q(x)}$ avec les polynômes $P$ et $Q$ :

- si le degré de $P$ est supérieur ou égal au degré de $Q$, on effectue la **division avec le reste**, $\dfrac{P(x)}{Q(x)} = S(x) + \dfrac{R(x)}{Q(x)}$ avec le degré de $R$ inférieur au degré de $Q$ ; le $S$ polynôme est intégré au tableau ;
- un facteur $Q$ et décompose $\dfrac{R(x)}{Q(x)}$ en **éléments simples** ;
- à chaque racine réelle simple $x_0$ correspond un terme $\dfrac{A}{x - x_0}$, dont l’intégrale est $A \ln|x - x_0|$ ;
- à chaque racine réelle $x_0$ de multiplicité $m$ correspondent les termes $\dfrac{A_1}{x - x_0} + \dots + \dfrac{A_m}{(x - x_0)^m}$ ; pour $k \geq 2$, l’intégrale de $\dfrac{A_k}{(x - x_0)^k}$ est $-\dfrac{A_k}{(k-1)\,(x - x_0)^{k-1}}$ ;
- à chaque facteur de second degré avec discriminant négatif (racines conjuguées complexes) correspond un terme $\dfrac{Ax + B}{x^2 + px + q}$ : un isolat dans le numérateur la dérivée du dénominateur, qui donne un logarithme, et le reste est apporté par **mise sous forme canonique** à la forme $\dfrac{1}{u^2 + k^2}$, dont l’intégrale est $\dfrac{1}{k} \arctan \dfrac{u}{k}$.

Les constantes de décomposition sont déterminées avec le **principe de l’identité polynôme** ou en remplaçant les racines du dénominateur.
:::

:::esempio{titolo="Des racines réelles simples"}
$$
\frac{3x}{(x-1)(x+2)} = \frac{A}{x-1} + \frac{B}{x+2}, \qquad 3x = A(x+2) + B(x-1)
$$
Pour $x = 1$, nous obtenons $3 = 3A$, donc $A = 1$ ; pour $x = -2$, nous obtenons $-6 = -3B$, donc $B = 2$. Donc
$$
\int \frac{3x}{(x-1)(x+2)}\, dx = \ln|x-1| + 2 \ln|x+2| + c .
$$
:::

:::esempio{titolo="La forme arctique"}
$$
\int \frac{1}{x^2 + 2x + 2}\, dx = \int \frac{1}{(x+1)^2 + 1}\, dx = \arctan(x+1) + c
$$
Le trinôme $x^2 + 2x + 2$ a un discriminant négatif, donc il n’a *pas* de racine réelle et on **complète le carré**.
:::

## L’intégrale définie de Riemann

:::definizione{#integrale-di-riemann titolo="Riemann intégrale définie"}
Soit $f$ limité sur $[a, b]$. Une **partition** $P$ de $[a, b]$ est un choix de points $a = x_0 < x_1 < \dots < x_n = b$. Poser $m_i = \inf f$ et $M_i = \sup f$ sur $[x_{i-1}, x_i]$, les sommes inférieures et supérieures de $f$ par rapport à $P$ sont
$$
s(P) = \sum_{i=1}^{n} m_i\, (x_i - x_{i-1}), \qquad
S(P) = \sum_{i=1}^{n} M_i\, (x_i - x_{i-1}) .
$$
La fonction $f$ est **Riemann intégrable** sur $[a, b]$ si
$$
\sup_{P} s(P) = \inf_{P} S(P) ,
$$
et la valeur commune est appelée **intégrale définie** de $f$ sur $[a, b]$, représentée par $\displaystyle\int_a^b f(x)\, dx$. Pour $f \geq 0$, l’intégrale est l’aire de la région entre le graphique et l’axe $x$ ; en général, c’est une *aire algébrique*, parce que les étirements où $f < 0$ donne une contribution négative.

::cursore{tipo="riemann" titolo="$y = x^2$ sur $[0, 2]$ avec la partition en parties égales $n$ : les rectangles colorés donnent la somme inférieure $s(P)$, ceux bornés par la droite en tirets la somme supérieure $S(P)$ ; lorsque $n$ augmente les deux sommes approchent de la $\dfrac{8}{3}$ intégrale"}

:::

:::teorema{#funzioni-integrabili titolo="Classes de fonctions intégrables"}
Si $f$ est continu sur $[a, b]$, ou monotonique sur $[a, b]$, alors $f$ est **Intègrable** sur $[a, b]$. Les preuves sont omises. Toutes les fonctions bornées ne sont *pas* intégrables : la **Fonction de dirichlet**, qui vaut $1$ sur les rationnels et $0$ sur les irrationnels, a chaque somme inférieure égale à $0$ et chaque somme supérieure égale à $b - a$, donc il n’est pas intégrable.
:::

## Propriétés de l’intégrale et théorème de la moyenne<span id="propriétés-du-théorème-intégral-et-de-la-valeur-moyenne"></span>

:::teorema{#proprieta-integrale titolo="Propriétés de l’intégrale définie"}
Soit les $f$ et $g$ être intégrables sur $[a, b]$ et $\alpha, \beta \in \mathbb{R}$.

- **Linéarité**: $\displaystyle\int_a^b \bigl( \alpha f(x) + \beta g(x) \bigr)\, dx = \alpha \int_a^b f(x)\, dx + \beta \int_a^b g(x)\, dx$.
- **Additif par rapport à l’intervalle** : pour chaque $c \in [a, b]$, $\displaystyle\int_a^b f(x)\, dx = \int_a^c f(x)\, dx + \int_c^b f(x)\, dx$ ; avec la convention $\displaystyle\int_b^a f(x)\, dx = -\int_a^b f(x)\, dx$, la formule tient cependant les trois points sont commandés.
- **Monotonie** : si $f(x) \leq g(x)$ pour chaque $x \in [a, b]$, alors $\displaystyle\int_a^b f(x)\, dx \leq \int_a^b g(x)\, dx$.
- **Inégalité absolue de valeur** : $\displaystyle\left| \int_a^b f(x)\, dx \right| \leq \int_a^b |f(x)|\, dx$, qui découle de la monotonicité appliquée à $-|f| \leq f \leq |f|$.

L’additivité est utilisée pour intégrer des fonctions définies par la pièce et celles avec des valeurs absolues : l’intervalle est divisé aux points où l’expression change.
:::

::::teorema{#teorema-della-media titolo="Théorème de la moyenne pour les intégrales"}
Si $f$ est continu sur $[a, b]$, il existe $c \in [a, b]$ de telle sorte que
$$
\int_a^b f(x)\, dx = f(c)\,(b - a) .
$$
Le nombre $\dfrac{1}{b-a} \displaystyle\int_a^b f(x)\, dx$ est la **valeur moyenne** de $f$ sur $[a, b]$, donc le théorème indique qu’une fonction continue **atteint sa valeur moyenne**. Il est utilisé dans la preuve du théorème fondamental du calcul.

::grafico{f="x^2" area="x^2;0;0;2" segmenti="0,1.3333,2,1.3333;2,0,2,1.3333;1.1547,0,1.1547,1.3333" punti="1.1547,1.3333,pieno;1.1547,0,pieno,c" xmin=-0.4 xmax=2.6 ymin=-0.4 ymax=4.6 titolo="Pour $f(x) = x^2$ sur $[0, 2]$, la valeur moyenne est $\dfrac{4}{3}$ : le rectangle en tirets avec la base $[0, 2]$ et la hauteur $\dfrac{4}{3}$ a la même zone que la région colorée, et $f(c) = \dfrac{4}{3}$ pour $c = \dfrac{2}{\sqrt{3}}$"}

:::dimostrazione
Par le **théorème des bornes atteintes** $f$ a un minimum $m$ et un maximum $M$ sur $[a, b]$. Comme $m \leq f(x) \leq M$ pour chaque $x \in [a, b]$, par la monotonicité de l’intégrale
$$
m\,(b - a) \leq \int_a^b f(x)\, dx \leq M\,(b - a) ,
$$
donc le numéro $\mu = \dfrac{1}{b-a} \displaystyle\int_a^b f(x)\, dx$ appartient à $[m, M]$. Par le **théorème des valeurs intermédiaires** $f$ prend *toutes* les valeurs entre $m$ et $M$, il existe donc $c \in [a, b]$ avec $f(c) = \mu$, qui est la revendication.
:::
::::

:::richiamo{titolo="Théorème des bornes atteintes"}
Si $f$ est continu sur $[a, b]$, il a un maximum et un minimum : il existe $x_m, x_M \in [a, b]$ avec $f(x_m) \leq f(x) \leq f(x_M)$ pour chaque $x \in [a, b]$.
:::

:::richiamo{titolo="Théorème des valeurs intermédiaires"}
Si $f$ est continu sur $[a, b]$ avec $m$ minimum et $M$ maximum pour chaque $y \in [m, M]$, il existe $x \in [a, b]$ avec $f(x) = y$.
:::

## Fonction intégrale et théorème fondamental de l’analyse<span id="fonction-intégrale-et-théorème-fondamental-du-calcul"></span>

:::definizione{#funzione-integrale titolo="Fonction intégrale"}
Soit $f$ intégrable sur $[a, b]$. La **Fonction intégrale** avec le point initial $a$ est
$$
F(x) = \int_a^x f(t)\, dt, \qquad x \in [a, b] .
$$
La variable $x$ est la borne supérieure d’intégration ; la variable d’intégration $t$ est une variable *mannequin* et est indiquée par une lettre différente de $x$. La fonction intégrale construit une nouvella fonction de $f$ même lorsque les primitives ne peuvent pas être écrits en termes de fonctions élémentaires, comme pour $f(t) = e^{-t^2}$.

::grafico{f="exp(-x^2)" area="exp(-x^2);0;0;1.2" punti="1.2,0,pieno,x" nomi="t,y" xmin=-2.5 xmax=2.5 ymin=-0.2 ymax=1.3 titolo="Pour $x > 0$, $F(x) = \int_0^x e^{-t^2} dt$ est l’aire colorée sous le graphique de $y = e^{-t^2}$ entre $0$ et $x$ : le déplacement de $x$ change l’aire"}

:::

::::teorema{#teorema-fondamentale titolo="Théorème fondamental de l’analyse"}
Soit $f$ une fonction continue sur $[a, b]$. Ensuite, la fonction intégrale $F(x) = \displaystyle\int_a^x f(t)\, dt$ est dérivable sur $[a, b]$ et
$$
F'(x) = f(x) \qquad \text{pour tout } x \in [a, b] ,
$$
où aux points de vente $a$ et $b$ la dérivée droite et la dérivée gauche sont sensées. Par conséquent, *chaque* fonction continue sur un intervalle **a des primitives**, et la fonction intégrale est l’une d’entre elles. Le théorème lie dérivation et intégration, et la formule Newton–Leibniz en découle.

::grafico{f="2+sin(x)" area="2+sin(x);0;1;2" punti="1,0,pieno,x;2,0,pieno,x + h" nomi="t,y" xmin=-0.4 xmax=3.6 ymin=-0.4 ymax=3.6 titolo="$F(x + h) - F(x)$ est la surface de la bande colorée entre $x$ et $x + h$, sous le graphique de $f$ ; par la valeur moyenne théorème pour les intégrales il est égal à $f(c_h) \cdot h$"}

:::dimostrazione
Soient $x \in [a, b]$ et $h \neq 0$ avec $x + h \in [a, b]$. Par le **Additifs** de l’intégrale par rapport à l’intervalle
$$
F(x + h) - F(x) = \int_x^{x+h} f(t)\, dt .
$$
Par le **théorème de la moyenne pour les intégrales** appliqué à l’intervalle avec les paramètres $x$ et $x + h$, il existe $c_h$, entre $x$ et $x + h$, de sorte que $\displaystyle\int_x^{x+h} f(t)\, dt = f(c_h)\, h$ ; pour $h < 0$, le théorème est appliqué sur $[x + h,\ x]$ et la convention sur l’échange des limites donne la même égalité. Par conséquent
$$
\frac{F(x + h) - F(x)}{h} = f(c_h) .
$$
Comme $h \to 0$ le point $c_h$, situé entre $x$ et $x + h$, tend vers $x$ ; puisque $f$ est continu à $x$, nous avons $f(c_h) \to f(x)$. Ainsi, $F$ est **dérivable** aux $x$ et $F'(x) = f(x)$.
:::
::::

:::richiamo{titolo="Théorème de la moyenne pour les intégrales"}
Si $f$ est continu sur $[a, b]$, il existe $c \in [a, b]$ de telle sorte que $\displaystyle\int_a^b f(x)\, dx = f(c)\,(b - a)$.
:::

:::teorema{#formula-fondamentale titolo="Formule Newton–Leibniz"}
Si $f$ est continu sur $[a, b]$ et $G$ est une primitive de $f$, alors
$$
\int_a^b f(x)\, dx = G(b) - G(a) = \bigl[ G(x) \bigr]_a^b .
$$
Il s’agit de **Théorème fondamental** : la fonction intégrale $F$ et $G$ sont des primitives de la *même* fonction sur l’intervalle $[a, b]$, donc $G = F + c$, donc $G(b) - G(a) = F(b) - F(a) = \displaystyle\int_a^b f(x)\, dx$, puisque $F(a) = 0$.
:::

:::esempio
$$
\int_0^{\pi} \sin x\, dx = \bigl[ -\cos x \bigr]_0^{\pi} = -\cos \pi + \cos 0 = 2
$$
Une primitive de $\sin x$ est $-\cos x$, donc un **évalue la primitive aux limites** et soustracte.
:::

:::teorema{#estremi-variabili titolo="Dérivée d’une fonction intégrale avec limites variables"}
Soit $f$ une fonction continue et $\alpha$, $\beta$ dérivable. Puis la fonction
$$
H(x) = \int_{\alpha(x)}^{\beta(x)} f(t)\, dt
$$
est dérivable et
$$
H'(x) = f(\beta(x))\, \beta'(x) - f(\alpha(x))\, \alpha'(x) .
$$
On écrit $H(x) = F(\beta(x)) - F(\alpha(x))$, avec $F$ une primitive de $f$, puis on dérive la **fonctions composites**. En effet, $F' = f$ d’après le **Théorème fondamental**. Par exemple
$$
\frac{d}{dx} \int_0^{x^3} \cos(t^2)\, dt = 3x^2 \cos(x^6) .
$$
:::

## Aires entre deux courbes<span id="zones-entre-les-courbes"></span>

:::teorema{#aree titolo="Superficie entre deux courbes"}
Soient $f$ et $g$ continus sur $[a, b]$ avec $f(x) \geq g(x)$ pour chaque $x \in [a, b]$. L’aire de la région entre les deux graphiques est
$$
\mathcal{A} = \int_a^b \bigl( f(x) - g(x) \bigr)\, dx .
$$
La formule contient *aussi* lorsque les deux fonctions prennent des valeurs négatives, car l’intégrale contient la différence $f - g$, qui est non négative. Si les graphiques se croisent, on résout $f(x) = g(x)$, divise l’intervalle aux points d’intersection en utilisant l’additivité et sur chaque stretch intègre la **différence entre la fonction plus grande et la fonction plus petite**. Pour $g = 0$, on obtient l’aire entre le graphique de $f$ et l’axe $x$.

::grafico{f="1-x^2;-x-1" area="1-x^2;-x-1;-1;2" punti="-1,0,pieno;2,-3,pieno" xmin=-2 xmax=3 ymin=-4 ymax=2 titolo="La région entre $y = 1 - x^2$ et $y = -x - 1$ (désacrée) sur $[-1, 2]$ se trouve principalement sous l’axe $x$ ; son aire est de $\int_{-1}^{2} (2 + x - x^2) dx = \dfrac{9}{2}$"}

:::

:::attenzione
Lorsque $f$ change de signe, l’intégrale et l’aire sont **Nombres différents**. Nous avons $\displaystyle\int_0^{2\pi} \sin x\, dx = 0$, alors que l’aire entre le graphique et l’axe $x$ sur $[0, 2\pi]$ équivaut à $\displaystyle\int_0^{\pi} \sin x\, dx - \int_{\pi}^{2\pi} \sin x\, dx = 4$ : les deux arcs ont des zones *égal* et des contributions *opposé* à l’intégrale.

::grafico{f="sin(x)" area="sin(x);0;0;6.2832" etichette="1.45,0.4,+;4.55,-0.55,−" xmin=-0.5 xmax=7 ymin=-1.5 ymax=1.5 titolo="Sur $[0, 2\pi]$ les deux arcs des régions liées $y = \sin x$ de l’aire $2$, qui contribuent à l’intégrale avec $+2$ et avec $-2$"}

:::

:::esempio
Zone de la région entre la parabole $y = x^2$ et la droite $y = x$. De $x^2 = x$ nous obtenons les intersections $x = 0$ et $x = 1$ ; sur $[0, 1]$ la droite se trouve **ci-dessus** la parabole, donc
$$
\mathcal{A} = \int_0^1 (x - x^2)\, dx = \left[ \frac{x^2}{2} - \frac{x^3}{3} \right]_0^1 = \frac{1}{2} - \frac{1}{3} = \frac{1}{6} .
$$

::grafico{f="x;x^2" area="x;x^2;0;1" punti="0,0,pieno;1,1,pieno" xmin=-0.5 xmax=1.6 ymin=-0.4 ymax=1.6 titolo="La région entre la droite $y = x$ et la parabole $y = x^2$ (en pointillés) pour $0 \leq x \leq 1$ : son aire est $\dfrac{1}{6}$"}

:::
