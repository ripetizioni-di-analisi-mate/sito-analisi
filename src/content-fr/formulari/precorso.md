---
titolo: "Formulaire du cours préparatoire de mathématiques"
sommario: "Retrouver les formules et leurs conditions d’application en logique, en algèbre, en trigonométrie et en géométrie analytique. Le formulaire couvre les puissances, les racines, les identités remarquables, la règle de Ruffini, les équations et inéquations, les logarithmes, les exponentielles, les droites et les coniques."
descrizione: "Formulaire du cours préparatoire en PDF. Identités remarquables, méthode de Ruffini, logarithmes, trigonométrie, équations de droites et de coniques."
---

## Logique et quantificateurs

Les tableaux de vérité et les exemples sont dans le chapitre [Logique élémentaire](/fr/precorso/logica/teoria).

:::formula{#tavola-connettivi titolo="Table de vérité des connecteurs logiques"}
$$
\begin{array}{c|c|c|c|c|c}
p & q & \lnot p & p \land q & p \lor q & p \Rightarrow q \\
\hline
\text{T} & \text{T} & \text{F} & \text{T} & \text{T} & \text{T} \\
\text{T} & \text{F} & \text{F} & \text{F} & \text{T} & \text{F} \\
\text{F} & \text{T} & \text{T} & \text{F} & \text{T} & \text{T} \\
\text{F} & \text{F} & \text{T} & \text{F} & \text{F} & \text{T}
\end{array}
$$
La disjonction $p \lor q$ est inclusive, c’est-à-dire qu’elle est vraie aussi quand $p$ et $q$ sont toutes deux vraies. L’implication est fausse *seulement si* l’hypothèse est vraie et la conclusion est fausse.
:::

:::formula{#doppia-implicazione titolo="Équivalence logique"}
$$
p \Leftrightarrow q \equiv (p \Rightarrow q) \land (q \Rightarrow p)
$$
Le biconditionnel est vrai lorsque $p$ et $q$ ont la même valeur de vérité. Le symbole $\equiv$ indique que deux propositions ont la même table de vérité.
:::

:::formula{#leggi-di-de-morgan titolo="Lois de De Morgan"}
$$
\lnot (p \land q) \equiv \lnot p \lor \lnot q, \qquad \lnot (p \lor q) \equiv \lnot p \land \lnot q
$$
La négation échange « et » et « ou » et porte sur chacune des propositions. Par exemple, la négation de $x > 0 \land x < 5$ est $x \leq 0 \lor x \geq 5$.
:::

:::formula{#implicazione-e-contronominale titolo="Implication, négation et contraposée"}
$$
\begin{gathered}
p \Rightarrow q \equiv \lnot p \lor q, \qquad \lnot (p \Rightarrow q) \equiv p \land \lnot q, \\[4pt]
p \Rightarrow q \equiv \lnot q \Rightarrow \lnot p .
\end{gathered}
$$
La contraposée $\lnot q \Rightarrow \lnot p$ est équivalente à l’implication initiale. La réciproque $q \Rightarrow p$ a une table de vérité différente. Elle peut être fausse même lorsque $p \Rightarrow q$ est vraie.
:::

:::formula{#condizione-necessaria-sufficiente titolo="Condition nécessaire et suffisante"}
$$
\begin{aligned}
p \Rightarrow q \quad &\iff \quad p \ \text{est suffisant pour} \ q \ \text{et} \ q \ \text{est nécessaire pour} \ p \\
p \Leftrightarrow q \quad &\iff \quad p \ \text{est nécessaire et suffisant pour} \ q
\end{aligned}
$$
La contraposée montre que si la condition nécessaire $q$ est fausse, alors $p$ est fausse aussi. Par exemple, pour que $n$ soit un multiple de $4$, il faut que $n$ soit pair. Autrement dit, « $n$ est pair » est une condition nécessaire pour que $n$ soit un multiple de $4$.
:::

:::formula{#negazione-quantificatori titolo="Négation d’énoncés quantifiés"}
$$
\begin{gathered}
\lnot \bigl( \forall x \in A : p(x) \bigr) \equiv \exists x \in A : \lnot p(x), \\[4pt]
\lnot \bigl( \exists x \in A : p(x) \bigr) \equiv \forall x \in A : \lnot p(x) .
\end{gathered}
$$
On inverse chaque quantificateur, de l’extérieur vers l’intérieur, puis on nie le prédicat. Par exemple, la négation de $\forall x \ \exists y : y > x$ est $\exists x \ \forall y : y \leq x$. Un seul contre-exemple suffit à réfuter un énoncé universel.
:::

:::formula{#schemi-di-dimostrazione titolo="Méthodes de preuve"}
$$
\begin{aligned}
&\text{preuve directe :} && p \Rightarrow \dots \Rightarrow q \\
&\text{par contraposition :} && \lnot q \Rightarrow \lnot p \\
&\text{par contradiction :} && p \land \lnot q \Rightarrow \text{une contradiction}
\end{aligned}
$$
Les trois méthodes démontrent la même implication $p \Rightarrow q$. Le raisonnement par l’absurde repose sur l’équivalence $\lnot(p \Rightarrow q) \equiv p \land \lnot q$.
:::

## Puissances

Les définitions et les exemples sont présentés au chapitre [Puissances et racines](/fr/precorso/potenze-e-radici/teoria).

:::formula{#esponente-zero-e-negativo titolo="Exposants nuls et négatifs"}
$$
a^0 = 1, \qquad a^{-n} = \frac{1}{a^n}, \qquad \left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^{n}
$$
Ces règles s’appliquent pour $a \neq 0$, $b \neq 0$ et un entier naturel $n$. L’expression $0^0$ n’est pas définie. Par exemple, $2^{-3} = \dfrac{1}{8}$ et $\left(\dfrac{2}{3}\right)^{-1} = \dfrac{3}{2}$.
:::

:::formula{#segno-di-una-potenza titolo="Puissance avec une base négative"}
$$
(-a)^n =
\begin{cases}
a^n & \text{si } n \text{ est pair} \\
-a^n & \text{si } n \text{ est impair}
\end{cases}
$$
Cette propriété vaut pour tout réel $a$ et tout entier naturel $n$. L’expression $-2^4$ désigne l’opposé de $2^4$, soit $-16$, alors que $(-2)^4 = 16$.
:::

:::formula{#proprieta-delle-potenze titolo="Propriétés des puissances"}
$$
\begin{gathered}
a^m \cdot a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}, \\[6pt]
a^n \cdot b^n = (ab)^n, \qquad \frac{a^n}{b^n} = \left(\frac{a}{b}\right)^n .
\end{gathered}
$$
Ces règles s’appliquent pour $a, b > 0$ et des exposants réels. Pour des bases négatives, elles restent valables avec des exposants entiers dès lors que les puissances sont définies.
:::

:::attenzione
Ces propriétés concernent les produits et les quotients. En général, pour une somme, $(a + b)^n \neq a^n + b^n$ et $a^m + a^n \neq a^{m+n}$. Par exemple, $(3 + 4)^2 = 49$ et $3^2 + 4^2 = 25$, ou encore $2^2 + 2^3 = 12$ et $2^5 = 32$.
:::

:::formula{#potenza-esponente-razionale titolo="Puissance avec un exposant rationnel"}
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m}, \qquad a^{\frac{1}{n}} = \sqrt[n]{a}, \qquad a^{-\frac{m}{n}} = \frac{1}{\sqrt[n]{a^m}}
$$
Ces règles valent pour $a > 0$, un entier $m$ et un entier naturel $n$ tel que $n \geq 2$. Avec cette définition, les propriétés des puissances restent valables. Par exemple, $\sqrt{2} \cdot \sqrt[3]{2} = 2^{\frac{1}{2} + \frac{1}{3}} = 2^{\frac{5}{6}}$.
:::

:::formula{#confronto-tra-potenze titolo="Comparaison des puissances"}
$$
\begin{gathered}
x < y \iff a^x < a^y \qquad (a > 1), \\[4pt]
x < y \iff a^x > a^y \qquad (0 < a < 1), \\[4pt]
0 < a < b \implies a^x < b^x \qquad (x > 0).
\end{gathered}
$$
Avec l’exposant $x < 0$ la troisième inégalité est inversée. Les puissances avec différentes bases et exposants sont comparées après les avoir réécrites avec la même base ou avec le même exposant, par exemple $2^{30} = 8^{10} < 9^{10} = 3^{20}$.
:::

## Racines et rationalisation

Les conditions de définition et les trois cas de rationalisation sont expliqués dans le même chapitre [Puissances et racines](/fr/precorso/potenze-e-radici/teoria).

:::formula{#radice-n-esima titolo="Racine n-ième et conditions de définition"}
$$
\begin{gathered}
\sqrt[n]{a} = x \iff x^n = a \qquad (n \text{ impair},\ a \in \mathbb{R}), \\[6pt]
\sqrt[n]{a} = x \iff
\begin{cases}
x \geq 0 \\
x^n = a
\end{cases}
\qquad (n \text{ pair},\ a \geq 0).
\end{gathered}
$$
Pour un indice pair, la racine existe *seulement si* le radicande est positif ou nul. Sa valeur est alors positive ou nulle. Par exemple $\sqrt{49} = 7$, alors que l’équation $x^2 = 49$ a les solutions $x = \pm 7$ ; avec un indice impair $\sqrt[3]{-8} = -2$.
:::

:::formula{#proprieta-delle-radici titolo="Propriétés des racines"}
$$
\begin{gathered}
\sqrt[n]{ab} = \sqrt[n]{a}\,\sqrt[n]{b}, \qquad \sqrt[n]{\frac{a}{b}} = \frac{\sqrt[n]{a}}{\sqrt[n]{b}}, \\[6pt]
\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}, \qquad \sqrt[n]{a^k} = \left(\sqrt[n]{a}\right)^k .
\end{gathered}
$$
Ces propriétés valent pour $a \geq 0$ et $b \geq 0$ ($b > 0$ pour le quotient), avec les indices $m, n \geq 2$ et l’exposant entier naturel $k \geq 1$. Si les indices sont impairs, elles valent pour tous les réels $a$ et $b$, avec $b \neq 0$ pour le quotient.
:::

:::formula{#proprieta-invariantiva titolo="Propriété d’invariance et comparaison des racines"}
$$
\sqrt[n]{a^k} = \sqrt[np]{a^{kp}}, \qquad 0 \leq a < b \implies \sqrt[n]{a} < \sqrt[n]{b}
$$
Ces propriétés valent pour $a \geq 0$ et un entier naturel $p \geq 1$. Pour ramener des racines d’indices différents au même indice, on prend le plus petit commun multiple de leurs indices. Par exemple, $\sqrt{3} = \sqrt[6]{27}$ et $\sqrt[3]{5} = \sqrt[6]{25}$, donc $\sqrt{3} > \sqrt[3]{5}$.
:::

:::formula{#radice-di-un-quadrato titolo="Racine d’un carré et passage d’un facteur sous le radical ou hors du radical"}
$$
\sqrt{a^2} = |a|, \qquad \sqrt{a^2 b} = |a|\sqrt{b}, \qquad a\sqrt{b} = \sqrt{a^2 b} \quad (a \geq 0)
$$
La première relation vaut pour tout $a$, les deux autres pour $b \geq 0$. Pour $a < 0$, on a $a\sqrt{b} = -\sqrt{a^2 b}$, par exemple $-2\sqrt{3} = -\sqrt{12}$. Si l’indice $n$ est pair, $\sqrt[n]{a^n} = |a|$. S’il est impair, $\sqrt[n]{a^n} = a$.
:::

:::formula{#radicali-simili titolo="Somme des radicaux semblables"}
$$
a\sqrt[n]{c} + b\sqrt[n]{c} = (a + b)\sqrt[n]{c}
$$
Il faut que les radicaux aient le même indice et le même radicande, avec $c \geq 0$ si $n$ est pair. On commence par extraire les facteurs du radical. Par exemple, $\sqrt{12} + \sqrt{27} = 2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3}$.
:::

:::formula{#razionalizzazione titolo="Rationalisation"}
$$
\begin{gathered}
\frac{1}{\sqrt{a}} = \frac{\sqrt{a}}{a}, \qquad
\frac{1}{\sqrt[n]{a^k}} = \frac{\sqrt[n]{a^{n-k}}}{a}, \\[6pt]
\frac{1}{\sqrt{a} \pm \sqrt{b}} = \frac{\sqrt{a} \mp \sqrt{b}}{a - b} .
\end{gathered}
$$
Ces formules valent pour $a > 0$, avec $0 < k < n$ pour la deuxième et $b \geq 0$, $a \neq b$ pour la troisième. Dans cette dernière, on multiplie par l’expression conjuguée puisque $(\sqrt{a} + \sqrt{b})(\sqrt{a} - \sqrt{b}) = a - b$. Si l’on remplace une racine par un nombre, on obtient par exemple $\dfrac{1}{\sqrt{5} - 1} = \dfrac{\sqrt{5} + 1}{4}$.
:::

## Identités remarquables

Les développements et leur utilisation dans la factorisation sont dans le chapitre [Factorisation, division synthétique et division des polynômes](/fr/precorso/polinomi/teoria).

:::formula{#quadrato-di-binomio titolo="Carré d’un binôme et d’un trinôme"}
$$
\begin{gathered}
(A + B)^2 = A^2 + 2AB + B^2, \qquad (A - B)^2 = A^2 - 2AB + B^2, \\[6pt]
(A + B + C)^2 = A^2 + B^2 + C^2 + 2AB + 2AC + 2BC .
\end{gathered}
$$
Ces identités valent pour toutes les valeurs de $A$, $B$ et $C$. Lues de droite à gauche, elles permettent de factoriser un trinôme formé de deux carrés et du double produit de leurs bases. Par exemple, $x^2 - 10x + 25 = (x - 5)^2$.
:::

:::formula{#cubo-di-binomio titolo="Cube d’un binôme"}
$$
\begin{gathered}
(A + B)^3 = A^3 + 3A^2 B + 3AB^2 + B^3, \\[4pt]
(A - B)^3 = A^3 - 3A^2 B + 3AB^2 - B^3 .
\end{gathered}
$$
Ces identités valent pour tous $A$ et $B$. Par exemple, $(x + 2)^3 = x^3 + 6x^2 + 12x + 8$.
:::

:::formula{#differenza-di-quadrati titolo="Différence de deux carrés"}
$$
A^2 - B^2 = (A - B)(A + B)
$$
Cette identité vaut pour tous $A$ et $B$. On peut l’appliquer plusieurs fois de suite, par exemple $x^4 - 1 = (x^2 - 1)(x^2 + 1) = (x - 1)(x + 1)(x^2 + 1)$.
:::

:::formula{#somma-e-differenza-di-cubi titolo="Somme et différence de cubes"}
$$
\begin{gathered}
A^3 + B^3 = (A + B)(A^2 - AB + B^2), \\[4pt]
A^3 - B^3 = (A - B)(A^2 + AB + B^2) .
\end{gathered}
$$
Ces identités valent pour tous $A$ et $B$. Le second facteur est un trinôme du second degré en $A$, de discriminant $-3B^2$. Pour $B \neq 0$, celui-ci est négatif. Le trinôme n’a donc pas de racine réelle et la factorisation s’arrête là.
:::

:::formula{#differenza-di-potenze titolo="Somme et différence de puissances"}
$$
\begin{gathered}
A^n - B^n = (A - B)\left(A^{n-1} + A^{n-2}B + \dots + AB^{n-2} + B^{n-1}\right), \\[6pt]
A^n + B^n = (A + B)\left(A^{n-1} - A^{n-2}B + \dots - AB^{n-2} + B^{n-1}\right).
\end{gathered}
$$
La première identité vaut pour tout entier naturel $n \geq 2$ et la seconde pour $n$ *impair*. Pour $n = 3$, on retrouve la différence et la somme de deux cubes.
:::

:::formula{#potenza-di-un-binomio titolo="Puissance d’un binôme et triangle de Pascal"}
$$
(A + B)^n = \sum_{k=0}^{n} \binom{n}{k} A^{n-k} B^{k}, \qquad \binom{n}{k} = \frac{n!}{k!\,(n-k)!}
$$
Cette formule vaut pour tout entier naturel $n$. Les coefficients se lisent sur les lignes du triangle de Pascal. Par exemple, $(A + B)^4 = A^4 + 4A^3 B + 6A^2 B^2 + 4AB^3 + B^4$. Dans le développement de $(A - B)^n$, les signes alternent.
:::

:::formula{#trinomio-speciale titolo="Trinôme unitaire du second degré"}
$$
x^2 + (a + b)\,x + a b = (x + a)(x + b)
$$
On utilise cette identité lorsque les deux nombres $a$ et $b$ se trouvent de tête. Par exemple, $x^2 - x - 12 = (x + 3)(x - 4)$ puisque $3 + (-4) = -1$ et $3 \cdot (-4) = -12$.
:::

:::formula{#raccoglimento-totale-e-parziale titolo="Mise en facteur et factorisation par regroupement"}
$$
\begin{gathered}
AB + AC = A\,(B + C), \\[4pt]
AC + AD + BC + BD = A\,(C + D) + B\,(C + D) = (A + B)(C + D) .
\end{gathered}
$$
On regroupe les termes pour faire apparaître un facteur commun à plusieurs groupes. Par exemple, $x^3 + 2x^2 + 3x + 6 = x^2(x + 2) + 3(x + 2) = (x + 2)(x^2 + 3)$.
:::

:::attenzione
La somme de carrés $x^2 + k^2$ avec $k \neq 0$ ne se décompose pas en facteurs linéaires à coefficients réels. Par exemple, $x^2 + 4 \geq 4$ pour tout $x$, donc $x^2 + 4$ n’a pas de racines réelles.
:::

## Division, division synthétique et factorisation

Les théorèmes avec leurs preuves sont dans le chapitre [Factorisation, division synthétique et division des polynômes](/fr/precorso/polinomi/teoria#divisione-tra-polinomi).

:::formula{#principio-di-identita titolo="Principe d’identité des polynômes"}
$$
a_n x^n + \dots + a_1 x + a_0 = b_n x^n + \dots + b_1 x + b_0 \ \ \forall x \in \mathbb{R}
\iff a_k = b_k \ \ \forall k
$$
Ce principe permet de déterminer des coefficients inconnus. Par exemple, $x^2 + bx + c = x^2 - 4x + 3$ entraîne $b = -4$ et $c = 3$. Les degrés de deux polynômes non nuls s’additionnent lorsqu’on les multiplie, soit $\deg(PQ) = \deg P + \deg Q$.
:::

:::formula{#divisione-con-resto titolo="Division euclidienne"}
$$
\begin{cases}
A(x) = B(x)\,Q(x) + R(x) \\[4pt]
R(x) = 0 \ \text{ ou } \ \deg R < \deg B
\end{cases}
$$
Pour chaque diviseur non nul $B$, le quotient $Q$ et le reste $R$ existent et sont uniques. Si $\deg A \geq \deg B$, le quotient a le degré $\deg A - \deg B$ ; si $R = 0$, le polynôme $B$ divise $A$.
:::

:::formula{#teorema-del-resto-e-di-ruffini titolo="Théorème du reste et critère de divisibilité"}
$$
\begin{gathered}
P(x) = (x - c)\,Q(x) + P(c), \\[4pt]
(x - c) \ \text{divise} \ P(x) \iff P(c) = 0 .
\end{gathered}
$$
Le reste de la division par $x - c$ est donc $P(c)$ et est calculé sans effectuer la division. Pour un diviseur $ax - b$ avec $a \neq 0$, le reste est $P\left(\dfrac{b}{a}\right)$.
:::

:::formula{#schema-di-ruffini titolo="Tableau de division synthétique"}
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6 \\
1 &  & 1 & -1 & -6 \\ \hline
 & 1 & -1 & -6 & 0
\end{array}
$$
Dans la première ligne, les coefficients sont écrits par ordre décroissant de degré, avec $0$ au lieu des degrés manquants ; chaque nombre dans la ligne de résultat est multiplié par $c$ et ajouté au coefficient dans la colonne suivante. Le dernier nombre est le reste $P(c)$, les autres sont les coefficients du quotient, du degré $\deg P - 1$. Ici $x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 - x - 6)$.
:::

:::formula{#radici-razionali titolo="Racines rationnelles d’un polynôme"}
$$
P\left(\frac{p}{q}\right) = 0 \implies p \mid a_0 \ \text{ et } \ q \mid a_n
$$
Cette règle s’applique à $P(x) = a_n x^n + \dots + a_0$ à coefficients entiers, avec $a_0 \neq 0$, pour une fraction irréductible $\dfrac{p}{q}$. Il n’y a donc qu’un nombre fini de racines rationnelles possibles. Si $a_n = 1$, ce sont des diviseurs entiers du terme constant.
:::

:::formula{#scomposizione-del-trinomio titolo="Factorisation du trinôme du second degré"}
$$
ax^2 + bx + c = a\,(x - x_1)(x - x_2)
$$
La formule vaut pour $a \neq 0$ et $\Delta = b^2 - 4ac \geq 0$, où $x_1$ et $x_2$ sont les racines du trinôme. Si $\Delta = 0$, on a $ax^2 + bx + c = a\,(x - x_1)^2$. Si $\Delta < 0$, le trinôme ne se décompose pas en facteurs linéaires réels.
:::

:::formula{#molteplicita-di-una-radice titolo="Multiplicité d’une racine"}
$$
P(x) = (x - c)^m\,Q(x), \qquad Q(c) \neq 0
$$
La racine $c$ est de multiplicité $m \geq 1$. La courbe de $P$ coupe l’axe $x$ en $c$ si $m$ est impair. Si $m$ est pair, elle touche l’axe sans le traverser.
:::

## Équations du premier et du second degré

La preuve de la formule de résolution du second degré est donnée au chapitre [Équations et inéquations polynomiales et rationnelles](/fr/precorso/equazioni-polinomiali/teoria).

:::formula{#equazione-di-primo-grado titolo="Équation du premier degré"}
$$
ax + b = 0 \iff x = -\frac{b}{a}
$$
Cette propriété est valable pour $a \neq 0$. Pour $a = 0$, l’équation n’a pas de solution si $b \neq 0$ et est une identité si $b = 0$.
:::

:::formula{#formula-risolutiva titolo="Formule de résolution d’une équation du second degré"}
$$
ax^2 + bx + c = 0 \iff x = \frac{-b \pm \sqrt{\Delta}}{2a}, \qquad \Delta = b^2 - 4ac
$$
La formule vaut pour $a \neq 0$ et $\Delta \geq 0$. Si $\Delta > 0$, les deux solutions sont distinctes. Si $\Delta = 0$, il existe une racine double $x = -\dfrac{b}{2a}$. Si $\Delta < 0$, l’équation **n’a pas de solution réelle**.
:::

:::formula{#formula-ridotta titolo="Formule réduite pour une équation du second degré"}
$$
x = \frac{-\frac{b}{2} \pm \sqrt{\frac{\Delta}{4}}}{a}, \qquad \frac{\Delta}{4} = \left(\frac{b}{2}\right)^2 - ac
$$
Cette formule vaut pour $a \neq 0$ et $\dfrac{\Delta}{4} \geq 0$. On l’obtient en divisant le numérateur et le dénominateur de la formule générale par $2$. Elle simplifie les calculs lorsque $b$ est pair. Par exemple, pour $x^2 - 6x + 4 = 0$, on a $\dfrac{\Delta}{4} = 9 - 4 = 5$, donc $x = 3 \pm \sqrt{5}$.
:::

:::formula{#equazioni-incomplete titolo="Équations du second degré sans terme constant ou sans terme du premier degré"}
$$
\begin{gathered}
ax^2 + bx = 0 \iff x = 0 \ \vee \ x = -\frac{b}{a}, \\[6pt]
ax^2 + c = 0 \iff x = \pm\sqrt{-\frac{c}{a}} .
\end{gathered}
$$
Ces formules valent pour $a \neq 0$. La seconde équation admet des solutions réelles *seulement si* $-\dfrac{c}{a} \geq 0$. Pour $-\dfrac{c}{a} < 0$, elle n’en admet aucune.
:::

:::formula{#somma-e-prodotto-delle-radici titolo="Somme et produit des racines"}
$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}
$$
Ces relations valent pour $a \neq 0$ et $\Delta \geq 0$, où $x_1$ et $x_2$ sont les racines de $ax^2 + bx + c = 0$. Ainsi, les deux nombres de somme $s$ et de produit $p$ sont les solutions de $x^2 - sx + p = 0$.
:::

:::formula{#legge-di-annullamento-del-prodotto titolo="Règle du produit nul"}
$$
A \cdot B = 0 \iff A = 0 \ \vee \ B = 0
$$
On résout une équation $P(x) = 0$ de degré supérieur à deux en factorisant $P$ puis en annulant chaque facteur. Un polynôme de degré $n$ possède au plus $n$ racines réelles.
:::

:::formula{#equazioni-biquadratiche titolo="Équations bicarrées et équations trinômes"}
$$
ax^4 + bx^2 + c = 0 \quad \xrightarrow{\ t \, = \, x^2\ } \quad at^2 + bt + c = 0
$$
Chaque solution $t > 0$ donne $x = \pm\sqrt{t}$. La solution $t = 0$ donne $x = 0$. On écarte les solutions $t < 0$. De même, on résout $ax^{2n} + bx^n + c = 0$ par la substitution $t = x^n$.
:::

## Inéquations polynomiales et rationnelles

Les exemples avec le tableau de signes sont dans le chapitre [Équations et inéquations polynomiales et rationnelles](/fr/precorso/equazioni-polinomiali/teoria#tabella-dei-segni).

:::formula{#principi-di-equivalenza titolo="Principes d’équivalence des inégalités"}
$$
\begin{gathered}
A < B \iff A + C < B + C, \\[4pt]
A < B \iff AC < BC \quad (C > 0), \qquad A < B \iff AC > BC \quad (C < 0).
\end{gathered}
$$
Multiplier les deux côtés par une quantité négative inverse la sens de l’inégalité. Par exemple, à partir de $-2x > -4$, il s’ensuit que $x < 2$.
:::

:::formula{#segno-del-trinomio titolo="Signe d’un trinôme du second degré"}
$$
\begin{aligned}
\Delta > 0 &\implies ax^2 + bx + c > 0 \ \text{ pour } x < x_1 \vee x > x_2 \\
\Delta = 0 &\implies ax^2 + bx + c > 0 \ \text{ pour } x \neq x_0 \\
\Delta < 0 &\implies ax^2 + bx + c > 0 \ \text{ pour tout } x
\end{aligned}
$$
Ces règles valent pour $a > 0$, où $x_1 < x_2$ sont les racines du trinôme et $x_0$ sa racine double. Pour $x_1 < x < x_2$, le trinôme est négatif. Si $a < 0$, les signes s’inversent. On peut aussi multiplier par $-1$ en inversant le sens de l’inégalité.
:::

:::formula{#segno-prodotto-quoziente titolo="Signe d’un produit et d’un quotient"}
$$
\operatorname{sgn}\left(\frac{N(x)}{D(x)}\right) = \operatorname{sgn}\bigl(N(x)\,D(x)\bigr) \qquad (D(x) \neq 0)
$$
Un produit est positif lorsque le nombre de facteurs négatifs est pair et négatif lorsqu’il est impair. Dans le tableau de signes, on réserve une ligne à chaque facteur. Un facteur $(x - c)^m$ avec $m$ pair est positif pour $x \neq c$. Avec $m$ impair, il a le signe de $x - c$.
:::

:::formula{#equazioni-fratte titolo="Équations rationnelles"}
$$
\frac{N(x)}{D(x)} = 0 \iff
\begin{cases}
N(x) = 0 \\
D(x) \neq 0
\end{cases}
$$
On impose $D(x) \neq 0$ à tous les dénominateurs de l’équation initiale avant la réduction au même dénominateur. On écarte les solutions de $N(x) = 0$ qui annulent un dénominateur.
:::

:::formula{#disequazioni-fratte titolo="Inéquations rationnelles"}
$$
\begin{gathered}
\frac{N(x)}{D(x)} > 0 \iff N(x)\,D(x) > 0, \\[6pt]
\frac{N(x)}{D(x)} \geq 0 \iff
\begin{cases}
N(x)\,D(x) \geq 0 \\
D(x) \neq 0
\end{cases}
\end{gathered}
$$
Les zéros du dénominateur sont exclus pour chaque signe d’inégalité ; avec $\geq$ et $\leq$, les zéros du numérateur sont inclus.
:::

:::attenzione
Pour multiplier les deux membres par un dénominateur, il faut connaître son signe, qui dépend de $x$. De $\dfrac{1}{x} < 1$ on ne peut pas déduire $1 < x$ puisque $x = -1$ vérifie la première inéquation mais pas la seconde. Les solutions de $\dfrac{1}{x} < 1$ sont $x < 0 \ \vee \ x > 1$.
:::

:::formula{#sistemi-di-disequazioni titolo="Systèmes d’inéquations"}
$$
\begin{cases}
A(x) > 0 \\
B(x) > 0
\end{cases}
\iff x \in S_A \cap S_B
$$
Ici, $S_A$ et $S_B$ sont les ensembles de solutions des inégalités individuelles. Les solutions du système sont donc les intervalles communs à toutes les inégalités.
:::

## Valeur absolue

Chaque méthode de résolution découle de la définition par morceaux, comme le montre le chapitre [Équations et inéquations avec des valeurs absolues](/fr/precorso/valore-assoluto/teoria).

:::formula{#definizione-valore-assoluto titolo="Valeur absolue et distance"}
$$
|x| =
\begin{cases}
x & \text{si } x \geq 0 \\
-x & \text{si } x < 0
\end{cases}
$$
La valeur absolue est toujours supérieure ou égale à zéro et égale à zéro *seulement si* $x = 0$. Le nombre $|x - c|$ est la distance entre $x$ et $c$ sur la droite réelle ; pour une expression $A$, nous avons $|A| = A$ où $A \geq 0$ et $|A| = -A$ où $A < 0$.
:::

:::formula{#proprieta-del-valore-assoluto titolo="Propriétés de la valeur absolue"}
$$
\begin{gathered}
|ab| = |a|\,|b|, \qquad \left|\frac{a}{b}\right| = \frac{|a|}{|b|}, \qquad |-a| = |a|, \\[6pt]
|a|^2 = a^2, \qquad \sqrt{a^2} = |a|, \qquad |a + b| \leq |a| + |b| .
\end{gathered}
$$
Ces propriétés valent pour tous réels $a, b$, avec $b \neq 0$ pour le quotient. La dernière est l’**inégalité triangulaire**. Il y a égalité si et seulement si $ab \geq 0$.
:::

:::formula{#equazione-modulo-uguale-k titolo="Équation |A| = k"}
$$
|A| = k \iff A = k \ \vee \ A = -k \qquad (k > 0)
$$
Pour $k = 0$, l’équation est équivalente à $A = 0$. Pour $k < 0$, elle n’a pas de solution, car $|A| \geq 0$.
:::

:::formula{#equazione-due-moduli titolo="Équation |A| = |B|"}
$$
|A| = |B| \iff A = B \ \vee \ A = -B
$$
Cette formule ne nécessite aucune condition supplémentaire puisque les deux membres sont positifs ou nuls.
:::

:::formula{#equazione-modulo-uguale-espressione titolo="Équation |A| = B"}
$$
|A| = B \iff
\begin{cases}
B \geq 0 \\
A = B
\end{cases}
\ \cup \
\begin{cases}
B \geq 0 \\
A = -B
\end{cases}
$$
Le premier membre est positif ou nul, ce qui impose $B \geq 0$. On écarte les solutions qui ne vérifient pas cette condition.
:::

:::formula{#disequazione-modulo-minore titolo="Inéquations |A| < k et |A| ≤ k"}
$$
|A| < k \iff -k < A < k, \qquad |A| \leq k \iff -k \leq A \leq k
$$
Ces relations sont valables pour $k > 0$. Pour $k \leq 0$, l’inégalité $|A| < k$ n’a pas de solution ; l’inégalité $|A| \leq 0$ est équivalente à $A = 0$.
:::

:::formula{#disequazione-modulo-maggiore titolo="Inéquations |A| > k et |A| ≥ k"}
$$
|A| > k \iff A < -k \ \vee \ A > k, \qquad |A| \geq k \iff A \leq -k \ \vee \ A \geq k
$$
Ces équivalences valent pour $k > 0$. Pour $k = 0$, on a $|A| > 0 \iff A \neq 0$. Si $k < 0$, l’inéquation $|A| > k$ est vérifiée sur tout le domaine de $A$. Il en va de même de $|A| \geq k$ pour $k \leq 0$.
:::

:::formula{#disequazione-modulo-espressione titolo="Inéquations |A| < B et |A| > B"}
$$
|A| < B \iff
\begin{cases}
A < B \\
A > -B
\end{cases}
\qquad
|A| > B \iff A > B \ \vee \ A < -B
$$
Les deux équivalences sont valables quel que soit le signe de $B$, car le système à gauche implique $B > 0$ et l’union à droite inclut les points avec $B < 0$. Avec $\leq$ et $\geq$, les formes sont les mêmes, avec des inégalités non strictes.
:::

:::formula{#disequazione-tra-moduli titolo="Inéquation |A| < |B|"}
$$
|A| < |B| \iff A^2 < B^2 \iff (A - B)(A + B) < 0
$$
Les deux membres étant positifs ou nuls, comparer les valeurs absolues revient à comparer leurs carrés.
:::

:::formula{#studio-per-zone titolo="Plusieurs valeurs absolues : analyse de cas par intervalles"}
$$
\begin{cases}
x < 0 \\
-2x + 2 = 4
\end{cases}
\ \cup \
\begin{cases}
0 \leq x < 2 \\
2 = 4
\end{cases}
\ \cup \
\begin{cases}
x \geq 2 \\
2x - 2 = 4
\end{cases}
$$
Les expressions à l’intérieur des valeurs absolues de $|x| + |x - 2| = 4$ s’annulent en $0$ et $2$. Ces points partagent la droite en trois intervalles. Dans chacun, on enlève les barres en tenant compte du signe de chaque expression. On réunit ensuite les solutions obtenues, ici $x = -1$ et $x = 3$.
:::

## Équations et inéquations avec des radicaux

La raison de chaque condition est expliquée au chapitre [Équations et inéquations avec des radicaux](/fr/precorso/irrazionali/teoria).

:::formula{#equazione-radice-uguale-espressione titolo="Équation √A = B"}
$$
\sqrt{A} = B \iff
\begin{cases}
B \geq 0 \\
A = B^2
\end{cases}
$$
La condition de définition $A \geq 0$ découle de $A = B^2$. Sans la condition $B \geq 0$, le passage au carré introduit des solutions parasites. Ainsi, $\sqrt{x} = x - 2$ donne $x^2 - 5x + 4 = 0$, mais la racine $x = 1$ donne $x - 2 = -1 < 0$. La seule solution est donc $x = 4$.
:::

:::formula{#equazione-due-radici titolo="Équation √A = √B"}
$$
\sqrt{A} = \sqrt{B} \iff
\begin{cases}
A \geq 0 \\
A = B
\end{cases}
$$
La condition $B \geq 0$ découle de $A = B$ et $A \geq 0$. On peut remplacer $A \geq 0$ par $B \geq 0$ en choisissant le radicande le plus simple.
:::

:::formula{#disequazione-radice-minore titolo="Inéquations √A < B et √A ≤ B"}
$$
\sqrt{A} < B \iff
\begin{cases}
A \geq 0 \\
B > 0 \\
A < B^2
\end{cases}
\qquad
\sqrt{A} \leq B \iff
\begin{cases}
A \geq 0 \\
B \geq 0 \\
A \leq B^2
\end{cases}
$$
La première condition garantit l’existence de la racine et la seconde découle de $\sqrt{A} \geq 0$. Les deux membres étant positifs ou nuls, le passage au carré conserve le sens de l’inégalité.
:::

:::formula{#disequazione-radice-maggiore titolo="Inéquations √A > B et √A ≥ B"}
$$
\sqrt{A} > B \iff
\begin{cases}
B < 0 \\
A \geq 0
\end{cases}
\ \cup \
\begin{cases}
B \geq 0 \\
A > B^2
\end{cases}
$$
Lorsque $B < 0$ il suffit que la racine existe ; dans le second système, la condition $A \geq 0$ découle de $A > B^2$. Pour $\sqrt{A} \geq B$, le deuxième système devient $B \geq 0$, $A \geq B^2$.
:::

:::formula{#disequazione-tra-radici titolo="Inéquation √A < √B"}
$$
\sqrt{A} < \sqrt{B} \iff
\begin{cases}
A \geq 0 \\
A < B
\end{cases}
$$
La condition de définition $B \geq 0$ découle de $0 \leq A < B$.
:::

:::formula{#radici-di-indice-dispari titolo="Racines d’indice impair"}
$$
\begin{gathered}
\sqrt[3]{A} = B \iff A = B^3, \\[4pt]
\sqrt[3]{A} < B \iff A < B^3, \qquad \sqrt[3]{A} > B \iff A > B^3 .
\end{gathered}
$$
Ces relations sont valables sans condition de définition ni distinction de cas selon le signe des membres, car $y = x^3$ est strictement croissante sur tout $\mathbb{R}$. Il en va de même pour chaque indice impair $n$, avec $B^n$ au lieu de $B^3$.
:::

## Logarithmes

Les propriétés et les méthodes de résolution sont expliquées dans le chapitre [Équations et inéquations logarithmiques](/fr/precorso/logaritmiche/teoria).

:::formula{#definizione-di-logaritmo titolo="Définition du logarithme"}
$$
\log_a b = c \iff a^c = b
$$
La formule vaut pour $a > 0$, $a \neq 1$ et $b > 0$. Un logarithme n’existe *que* pour un argument strictement positif puisque $a^c > 0$ pour tout $c$. Le logarithme de base $e$ se note $\ln$.
:::

:::formula{#identita-dei-logaritmi titolo="Identités et valeurs particulières"}
$$
\log_a 1 = 0, \qquad \log_a a = 1, \qquad \log_a (a^x) = x, \qquad a^{\log_a x} = x
$$
Ces identités valent pour $a > 0$ et $a \neq 1$. La troisième vaut pour tout $x$ et la quatrième pour $x > 0$. La troisième permet d’écrire un nombre sous forme de logarithme, par exemple $2 = \log_3 9$.
:::

:::formula{#proprieta-dei-logaritmi titolo="Propriétés des logarithmes"}
$$
\begin{gathered}
\log_a (xy) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y, \\[6pt]
\log_a (x^p) = p \log_a x .
\end{gathered}
$$
Ces propriétés valent pour $a > 0$, $a \neq 1$, $x > 0$, $y > 0$ et tout réel $p$. Si l’inconnue figure dans les arguments, on pose les conditions de définition avant de les appliquer.
:::

:::formula{#logaritmo-di-una-potenza-pari titolo="Logarithme d’une puissance paire"}
$$
\log_a (x^2) = 2 \log_a |x|
$$
Cette propriété vaut pour $x \neq 0$. L’égalité $\log_a (x^2) = 2 \log_a x$ ne vaut *que* pour $x > 0$. L’utiliser dans une équation risque donc d’en restreindre le domaine.
:::

:::formula{#cambio-di-base titolo="Changement de base"}
$$
\log_a x = \frac{\log_b x}{\log_b a}, \qquad \log_a b = \frac{1}{\log_b a}, \qquad \log_{a^k} x = \frac{1}{k} \log_a x
$$
Ces formules valent pour $a, b > 0$ différents de $1$, $x > 0$ et $k \neq 0$. Pour $k = -1$, on obtient $\log_{\frac{1}{a}} x = -\log_a x$. Par exemple, $\log_4 8 = \dfrac{\log_2 8}{\log_2 4} = \dfrac{3}{2}$.
:::

:::formula{#funzione-logaritmica titolo="Fonction logarithmique"}
$$
y = \log_a x, \qquad x > 0
$$
Pour $a > 1$, la fonction est strictement croissante et pour $0 < a < 1$, strictement décroissante. Sa courbe passe par $(1, 0)$ et admet la droite $x = 0$ comme asymptote verticale. Pour $a > 1$, le logarithme est négatif si $0 < x < 1$ et positif si $x > 1$.
:::

:::attenzione
Les propriétés des logarithmes concernent les produits, les quotients et les puissances. En général, $\log_a (x + y) \neq \log_a x + \log_a y$ et $(\log_a x)^2 \neq \log_a (x^2)$. Par exemple $\log_2 (4 + 4) = 3$ et $\log_2 4 + \log_2 4 = 4$ ; en outre $(\log_2 8)^2 = 9$ et $\log_2 64 = 6$.
:::

:::formula{#equazione-logaritmi-stessa-base titolo="Équation logₐ A = logₐ B"}
$$
\log_a A = \log_a B \iff
\begin{cases}
A = B \\
A > 0
\end{cases}
$$
Cette équivalence vaut pour $a > 0$ et $a \neq 1$ car la fonction logarithme est injective. La condition $B > 0$ découle de $A = B$ et $A > 0$. Si l’on a regroupé plusieurs logarithmes, on conserve toutes les conditions de définition de l’équation initiale.
:::

:::formula{#logaritmo-uguale-a-un-numero titolo="Équation logₐ A = k"}
$$
\log_a A = k \iff A = a^k
$$
Cette propriété est valable pour $a > 0$, $a \neq 1$ et $k$ réel. La condition $A > 0$ est satisfaite, car $a^k > 0$.
:::

:::formula{#sostituzione-logaritmica titolo="Méthode de substitution"}
$$
t = \log_a x \iff x = a^t
$$
La méthode vaut pour $a > 0$, $a \neq 1$ et $x > 0$. La substitution transforme une équation en $\log_a x$ et $(\log_a x)^2$ en une équation algébrique en $t$. Toute valeur réelle de $t$ convient et donne la solution $x = a^t$.
:::

:::formula{#disequazioni-logaritmiche titolo="Inéquation logₐ A > logₐ B"}
$$
\begin{gathered}
\log_a A > \log_a B \iff
\begin{cases}
A > B \\
B > 0
\end{cases}
\quad (a > 1), \\[8pt]
\log_a A > \log_a B \iff
\begin{cases}
A < B \\
A > 0
\end{cases}
\quad (0 < a < 1).
\end{gathered}
$$
Avec une base supérieure à $1$, la sens de l’inégalité est préservée, avec une base entre $0$ et $1$ elle est inversée. Dans chaque système, la condition de définition concerne l’argument plus petit, car la positivité de l’autre découle de l’inégalité ; avec $\geq$, $<$, $\leq$, la règle est la même.
:::

:::formula{#disequazione-logaritmo-numero titolo="Inéquation logₐ A > k"}
$$
\begin{gathered}
\log_a A > k \iff A > a^k \quad (a > 1), \\[6pt]
\log_a A > k \iff
\begin{cases}
A < a^k \\
A > 0
\end{cases}
\quad (0 < a < 1).
\end{gathered}
$$
Pour $\log_a A < k$ les deux cas sont échangés, donc l’inégalité est équivalente à $0 < A < a^k$ si $a > 1$ et à $A > a^k$ si $0 < a < 1$.
:::

## Équations et inéquations exponentielles

Les exemples avec les deux bases et avec la substitution sont dans le chapitre [Équations et inéquations exponentielles](/fr/precorso/esponenziali/teoria).

:::formula{#funzione-esponenziale titolo="Fonction exponentielle"}
$$
y = a^x, \qquad a^x > 0 \ \text{ pour tout } x \in \mathbb{R}
$$
Pour $a > 0$ et $a \neq 1$, la courbe passe par $(0, 1)$ et admet l’asymptote horizontale $y = 0$. La fonction est strictement croissante pour $a > 1$ et strictement décroissante pour $0 < a < 1$. De plus, $\left(\dfrac{1}{a}\right)^x = a^{-x}$.
:::

:::formula{#equazione-stessa-base titolo="Équation de même base"}
$$
a^A = a^B \iff A = B
$$
L’équivalence vaut pour $a > 0$ et $a \neq 1$ car l’exponentielle est injective. On réécrit les deux membres comme des puissances de même base. Par exemple, $8^x = 2^{3x}$ et $\dfrac{1}{9} = 3^{-2}$.
:::

:::formula{#esponenziale-uguale-a-un-numero titolo="Équation à second membre constant"}
$$
a^A = k \iff A = \log_a k
$$
Cette formule est valable pour $a > 0$, $a \neq 1$ et $k > 0$. Pour $k \leq 0$, l’équation n’a pas de solution, car $a^A > 0$.
:::

:::formula{#equazione-basi-diverse titolo="Équation avec différentes bases"}
$$
a^A = b^B \iff A \log_c a = B \log_c b
$$
La formule vaut pour $a, b > 0$ et pour toute base $c > 0$ telle que $c \neq 1$. On applique $\log_c$ aux deux membres, qui sont strictement positifs. Par exemple, $2^x = 3^{x-1}$ équivaut à $x \ln 2 = (x - 1) \ln 3$, donc $x = \dfrac{\ln 3}{\ln 3 - \ln 2}$.
:::

:::formula{#sostituzione-esponenziale titolo="Méthode de substitution"}
$$
t = a^x, \ t > 0 \qquad \Longrightarrow \qquad a^{2x} = t^2, \qquad a^{x+k} = a^k\, t, \qquad a^{-x} = \frac{1}{t}
$$
Cette méthode vaut pour $a > 0$ et $a \neq 1$. On écarte les solutions de $t$ telles que $t \leq 0$. Chaque $t > 0$ donne $x = \log_a t$. Pour les inéquations, on prend l’intersection de l’ensemble des solutions en $t$ avec $t > 0$ avant de revenir à la variable $x$.
:::

:::formula{#disequazioni-esponenziali titolo="Inéquations de même base"}
$$
\begin{gathered}
a^A > a^B \iff A > B \quad (a > 1), \\[4pt]
a^A > a^B \iff A < B \quad (0 < a < 1).
\end{gathered}
$$
Une base supérieure à $1$ conserve le sens de l’inégalité. Une base comprise entre $0$ et $1$ l’inverse. La même règle vaut avec $\geq$, $<$ et $\leq$. Pour $k > 0$, on écrit $k = a^{\log_a k}$. Ainsi, si $a > 1$, l’inéquation $a^A > k$ équivaut à $A > \log_a k$.
:::

:::formula{#esponenziale-secondo-membro-negativo titolo="Inéquations à second membre négatif ou nul"}
$$
a^A > k \ \text{sur le domaine de définition de } A, \qquad a^A < k \ \text{ jamais}
$$
Ces conclusions valent pour $a > 0$ et $k \leq 0$ puisque $a^A > 0$. De même, $a^A \geq k$ est toujours vérifiée et $a^A \leq k$ n’a aucune solution.
:::

## Valeurs remarquables et angles associés

Le cercle unitaire et ses symétries sont décrits au chapitre [Équations et inéquations trigonométriques](/fr/precorso/goniometriche/teoria).

:::formula{#gradi-e-radianti titolo="Degrés et radians"}
$$
\frac{x}{\pi} = \frac{\alpha}{180^\circ}
$$
Ici $x$ est la mesure en radians et $\alpha$ la mesure en degrés du même angle. Par exemple, $30^\circ$, $45^\circ$, $60^\circ$, $90^\circ$ correspondent à $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$.
:::

:::formula{#seno-coseno-tangente titolo="Sinus, cosinus et tangente"}
$$
\cos x = x_P, \qquad \sin x = y_P, \qquad \tan x = \frac{\sin x}{\cos x}
$$
$P$ est le point du cercle trigonométrique associé à l’angle $x$, donc $-1 \leq \sin x \leq 1$ et $-1 \leq \cos x \leq 1$. La tangente est définie pour $x \neq \dfrac{\pi}{2} + n\pi$ et la cotangente $\cot x = \dfrac{\cos x}{\sin x}$ pour $x \neq n\pi$, avec $n \in \mathbb{Z}$.
:::

:::formula{#periodicita titolo="Périodicité"}
$$
\sin(x + 2n\pi) = \sin x, \qquad \cos(x + 2n\pi) = \cos x, \qquad \tan(x + n\pi) = \tan x
$$
Ces identités valent pour tout $n \in \mathbb{Z}$, la troisième là où la tangente est définie. Le sinus et le cosinus ont pour période $2\pi$ et la tangente $\pi$. Pour $k \neq 0$, les fonctions $\sin(kx)$ et $\cos(kx)$ ont pour période $\dfrac{2\pi}{|k|}$.
:::

:::formula{#valori-notevoli titolo="Valeurs remarquables du sinus et du cosinus"}
| $x$ | $\sin x$ | $\cos x$ |
|---|---|---|
| $0$ | $0$ | $1$ |
| $\dfrac{\pi}{6}$ ($30^\circ$) | $\dfrac{1}{2}$ | $\dfrac{\sqrt{3}}{2}$ |
| $\dfrac{\pi}{4}$ ($45^\circ$) | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{2}}{2}$ |
| $\dfrac{\pi}{3}$ ($60^\circ$) | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{1}{2}$ |
| $\dfrac{\pi}{2}$ ($90^\circ$) | $1$ | $0$ |
| $\dfrac{2\pi}{3}$ ($120^\circ$) | $\dfrac{\sqrt{3}}{2}$ | $-\dfrac{1}{2}$ |
| $\dfrac{3\pi}{4}$ ($135^\circ$) | $\dfrac{\sqrt{2}}{2}$ | $-\dfrac{\sqrt{2}}{2}$ |
| $\dfrac{5\pi}{6}$ ($150^\circ$) | $\dfrac{1}{2}$ | $-\dfrac{\sqrt{3}}{2}$ |
| $\pi$ ($180^\circ$) | $0$ | $-1$ |
| $\dfrac{3\pi}{2}$ ($270^\circ$) | $-1$ | $0$ |

Les angles des troisième et quatrième quadrants sont réduits à ceux-ci avec les angles correspondants, par exemple $\sin\dfrac{7\pi}{6} = -\sin\dfrac{\pi}{6} = -\dfrac{1}{2}$.
:::

:::formula{#valori-notevoli-tangente titolo="Valeurs remarquables de la tangente"}
| $x$ | $\tan x$ |
|---|---|
| $0$ | $0$ |
| $\dfrac{\pi}{6}$ | $\dfrac{\sqrt{3}}{3}$ |
| $\dfrac{\pi}{4}$ | $1$ |
| $\dfrac{\pi}{3}$ | $\sqrt{3}$ |
| $\dfrac{\pi}{2}$ | non définie |

Dans les autres quadrants, les valeurs sont obtenues à partir de la période $\pi$ et de $\tan(-x) = -\tan x$, par exemple $\tan\dfrac{3\pi}{4} = \tan\left(-\dfrac{\pi}{4}\right) = -1$.
:::

:::formula{#identita-fondamentale titolo="Identité fondamentale et relations entre les fonctions"}
$$
\begin{gathered}
\sin^2 x + \cos^2 x = 1, \qquad 1 + \tan^2 x = \frac{1}{\cos^2 x}, \\[6pt]
\cos^2 x = \frac{1}{1 + \tan^2 x}, \qquad \sin^2 x = \frac{\tan^2 x}{1 + \tan^2 x} .
\end{gathered}
$$
La première relation vaut pour tout $x$, les autres pour $\cos x \neq 0$. Lorsque $\sin x$, on a $\cos x = \pm\sqrt{1 - \sin^2 x}$, le signe dépendant du quadrant de l’angle.
:::

:::formula{#angoli-associati titolo="Angles opposés, supplémentaires, de somme 2π ou de différence π"}
$$
\begin{aligned}
\sin(-x) &= -\sin x, & \cos(-x) &= \cos x \\
\sin(\pi - x) &= \sin x, & \cos(\pi - x) &= -\cos x \\
\sin(\pi + x) &= -\sin x, & \cos(\pi + x) &= -\cos x \\
\sin(2\pi - x) &= -\sin x, & \cos(2\pi - x) &= \cos x
\end{aligned}
$$
Ces relations sont valables pour tout réel $x$. Le sinus et la tangente sont donc des fonctions impaires et le cosinus est une fonction paire. Pour la tangente, où elle est définie, $\tan(-x) = \tan(\pi - x) = \tan(2\pi - x) = -\tan x$ et $\tan(\pi + x) = \tan x$.
:::

:::formula{#angoli-complementari titolo="Angles complémentaires et angles de différence π/2"}
$$
\begin{aligned}
\sin\left(\frac{\pi}{2} - x\right) &= \cos x, & \cos\left(\frac{\pi}{2} - x\right) &= \sin x \\[4pt]
\sin\left(\frac{\pi}{2} + x\right) &= \cos x, & \cos\left(\frac{\pi}{2} + x\right) &= -\sin x \\[4pt]
\sin\left(\frac{3\pi}{2} - x\right) &= -\cos x, & \cos\left(\frac{3\pi}{2} - x\right) &= -\sin x \\[4pt]
\sin\left(\frac{3\pi}{2} + x\right) &= -\cos x, & \cos\left(\frac{3\pi}{2} + x\right) &= \sin x
\end{aligned}
$$
Ces identités valent pour tout $x$. Là où les deux membres sont définis, $\tan\left(\dfrac{\pi}{2} - x\right) = \dfrac{1}{\tan x}$ et $\tan\left(\dfrac{\pi}{2} + x\right) = -\dfrac{1}{\tan x}$.
:::

## Identités trigonométriques

Les formules d’addition et de double angle sont indiquées dans le chapitre [Équations et inéquations trigonométriques](/fr/precorso/goniometriche/teoria#formule-di-addizione) ; les autres sont dérivées de celles-ci.

:::formula{#formule-di-addizione titolo="Formules d’addition et de soustraction"}
$$
\begin{gathered}
\sin(a \pm b) = \sin a \cos b \pm \cos a \sin b, \\[4pt]
\cos(a \pm b) = \cos a \cos b \mp \sin a \sin b, \\[4pt]
\tan(a \pm b) = \frac{\tan a \pm \tan b}{1 \mp \tan a \tan b} .
\end{gathered}
$$
Les deux premières formules valent pour tous $a, b$. La troisième vaut lorsque $\tan a$, $\tan b$ et $\tan(a \pm b)$ sont définis. Par exemple, $\cos\dfrac{\pi}{12} = \cos\left(\dfrac{\pi}{3} - \dfrac{\pi}{4}\right) = \dfrac{\sqrt{2} + \sqrt{6}}{4}$.
:::

:::formula{#formule-di-duplicazione titolo="Formules de duplication"}
$$
\begin{gathered}
\sin 2x = 2 \sin x \cos x, \\[4pt]
\cos 2x = \cos^2 x - \sin^2 x = 1 - 2\sin^2 x = 2\cos^2 x - 1, \\[4pt]
\tan 2x = \frac{2 \tan x}{1 - \tan^2 x} .
\end{gathered}
$$
Les deux premières formules valent pour tout $x$, la troisième lorsque $\tan x$ et $\tan 2x$ sont définis. Avec l’expression appropriée de $\cos 2x$, une équation contenant $\cos 2x$ et $\sin x$ ou $\cos 2x$ et $\cos x$ devient une équation du second degré en une seule fonction.
:::

:::formula{#formule-di-triplicazione titolo="Formules de l’angle triple"}
$$
\sin 3x = 3 \sin x - 4 \sin^3 x, \qquad \cos 3x = 4 \cos^3 x - 3 \cos x
$$
Ces formules valent pour tout réel $x$. On les obtient en écrivant $3x = 2x + x$ puis en appliquant les formules d’addition et de duplication.
:::

:::formula{#abbassamento-di-grado titolo="Formules de réduction de puissance"}
$$
\sin^2 x = \frac{1 - \cos 2x}{2}, \qquad \cos^2 x = \frac{1 + \cos 2x}{2}, \qquad \sin x \cos x = \frac{\sin 2x}{2}
$$
Ces formules valent pour tout réel $x$ et découlent des formules de duplication. Elles transforment une expression quadratique en sinus et cosinus en une expression linéaire en $\sin 2x$ et $\cos 2x$.
:::

:::formula{#formule-di-bisezione titolo="Formules de l’angle moitié"}
$$
\begin{gathered}
\sin\frac{x}{2} = \pm\sqrt{\frac{1 - \cos x}{2}}, \qquad \cos\frac{x}{2} = \pm\sqrt{\frac{1 + \cos x}{2}}, \\[6pt]
\tan\frac{x}{2} = \frac{\sin x}{1 + \cos x} = \frac{1 - \cos x}{\sin x} .
\end{gathered}
$$
Dans les deux premières formules, le signe dépend du quadrant où se trouve $\dfrac{x}{2}$. Les deux expressions de $\tan\dfrac{x}{2}$ valent respectivement pour $\cos x \neq -1$ et $\sin x \neq 0$.
:::

:::formula{#formule-parametriche titolo="Formules paramétriques"}
$$
\begin{gathered}
\sin x = \frac{2t}{1 + t^2}, \qquad \cos x = \frac{1 - t^2}{1 + t^2}, \qquad \tan x = \frac{2t}{1 - t^2}, \\[6pt]
t = \tan\frac{x}{2} .
\end{gathered}
$$
Ces formules valent pour $x \neq \pi + 2n\pi$, où $\tan\dfrac{x}{2}$ est définie. La troisième exige aussi $t \neq \pm 1$. Cette substitution transforme l’équation $a \sin x + b \cos x = c$ en une équation du second degré en $t$. On vérifie séparément les angles $x = \pi + 2n\pi$ dans l’équation initiale.
:::

:::formula{#formule-di-prostaferesi titolo="Formules de transformation d’une somme en produit"}
$$
\begin{aligned}
\sin p + \sin q &= 2 \sin\frac{p + q}{2} \cos\frac{p - q}{2} \\[4pt]
\sin p - \sin q &= 2 \cos\frac{p + q}{2} \sin\frac{p - q}{2} \\[4pt]
\cos p + \cos q &= 2 \cos\frac{p + q}{2} \cos\frac{p - q}{2} \\[4pt]
\cos p - \cos q &= -2 \sin\frac{p + q}{2} \sin\frac{p - q}{2}
\end{aligned}
$$
Ces identités valent pour tous réels $p, q$. Elles transforment une somme en un produit auquel on peut appliquer la règle du produit nul.
:::

:::formula{#formule-di-werner titolo="Formules de transformation d’un produit en somme"}
$$
\begin{aligned}
\sin a \sin b &= \frac{\cos(a - b) - \cos(a + b)}{2} \\[4pt]
\cos a \cos b &= \frac{\cos(a - b) + \cos(a + b)}{2} \\[4pt]
\sin a \cos b &= \frac{\sin(a + b) + \sin(a - b)}{2}
\end{aligned}
$$
Ces identités valent pour tous réels $a, b$ et transforment un produit en une somme.
:::

## Équations et inéquations trigonométriques

Les méthodes de résolution, avec un exemple pour chaque type d’équation, sont dans le chapitre [Équations et inéquations trigonométriques](/fr/precorso/goniometriche/teoria#equazioni-elementari).

:::formula{#equazioni-elementari titolo="Équations élémentaires"}
$$
\begin{aligned}
\sin x = k &\iff x = \alpha + 2n\pi \ \vee \ x = \pi - \alpha + 2n\pi \\
\cos x = k &\iff x = \alpha + 2n\pi \ \vee \ x = -\alpha + 2n\pi \\
\tan x = k &\iff x = \alpha + n\pi
\end{aligned}
$$
Dans chaque ligne, $\alpha$ est un angle vérifiant respectivement $\sin\alpha = k$, $\cos\alpha = k$ et $\tan\alpha = k$, avec $n \in \mathbb{Z}$. Les deux premières formules valent pour $|k| \leq 1$. Pour $|k| > 1$, ces équations n’admettent aucune solution. La troisième formule vaut pour tout réel $k$.
:::

:::formula{#arcoseno-arcocoseno-arcotangente titolo="Arcsinus, arccosinus et arctangente"}
$$
\begin{aligned}
\alpha = \arcsin k &\in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \\[4pt]
\alpha = \arccos k &\in [0, \pi] \\[4pt]
\alpha = \arctan k &\in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)
\end{aligned}
$$
Ce sont les angles utilisés comme $\alpha$ lorsque $k$ n’est pas une valeur spéciale ; les deux premiers existent pour $|k| \leq 1$, l’arctangente pour chaque $k$. Par exemple, les solutions de $\tan x = 2$ sont $x = \arctan 2 + n\pi$.
:::

:::formula{#casi-particolari titolo="Cas particuliers"}
$$
\begin{aligned}
\sin x = 0 &\iff x = n\pi, & \cos x = 0 &\iff x = \frac{\pi}{2} + n\pi \\[4pt]
\sin x = 1 &\iff x = \frac{\pi}{2} + 2n\pi, & \cos x = 1 &\iff x = 2n\pi \\[4pt]
\sin x = -1 &\iff x = -\frac{\pi}{2} + 2n\pi, & \cos x = -1 &\iff x = \pi + 2n\pi
\end{aligned}
$$
Ces formules valent pour $n \in \mathbb{Z}$. Dans ces cas, les deux familles de solutions des équations élémentaires se confondent.
:::

:::formula{#uguaglianza-di-due-funzioni titolo="Égalité de deux sinus, de deux cosinus, de deux tangentes"}
$$
\begin{aligned}
\sin A = \sin B &\iff A = B + 2n\pi \ \vee \ A = \pi - B + 2n\pi \\
\cos A = \cos B &\iff A = B + 2n\pi \ \vee \ A = -B + 2n\pi \\
\tan A = \tan B &\iff A = B + n\pi
\end{aligned}
$$
Ces relations valent pour $n \in \mathbb{Z}$, la troisième lorsque $\tan A$ et $\tan B$ sont définis. On ramène l’équation $\sin A = \cos B$ à la première en écrivant $\cos B = \sin\left(\dfrac{\pi}{2} - B\right)$.
:::

:::formula{#secondo-grado-in-seno-o-coseno titolo="Équations du second degré en sinus ou en cosinus"}
$$
a \sin^2 x + b \sin x + c = 0 \quad \xrightarrow{\ t \, = \, \sin x\ } \quad
\begin{cases}
a t^2 + b t + c = 0 \\
-1 \leq t \leq 1
\end{cases}
$$
Chaque racine $t$ telle que $|t| \leq 1$ donne l’équation élémentaire $\sin x = t$. On écarte les racines vérifiant $|t| > 1$. Il en va de même pour $t = \cos x$. Si $\sin^2 x$ et $\cos x$ apparaissent, la substitution $\sin^2 x = 1 - \cos^2 x$ ramène l’équation à une seule fonction.
:::

:::formula{#equazioni-omogenee titolo="Équations homogènes du second degré"}
$$
a \sin^2 x + b \sin x \cos x + c \cos^2 x = 0 \iff a \tan^2 x + b \tan x + c = 0
$$
Cette propriété est valable pour $a \neq 0$, car dans ce cas les points avec $\cos x = 0$ ne sont pas des solutions et la division par $\cos^2 x$ ne perd aucune solution. Pour $a = 0$, on met $\cos x$ en facteur. Avec un terme constant $d$ sur le côté droit, on écrit $d = d\,(\sin^2 x + \cos^2 x)$ et l’équation devient homogène.
:::

:::formula{#metodo-angolo-aggiunto titolo="Méthode de l’angle auxiliaire"}
$$
\begin{gathered}
a \sin x + b \cos x = R \sin(x + \varphi), \qquad R = \sqrt{a^2 + b^2}, \\[6pt]
\begin{cases}
\cos\varphi = \dfrac{a}{R} \\[8pt]
\sin\varphi = \dfrac{b}{R}
\end{cases}
\end{gathered}
$$
La propriété vaut pour $a$ et $b$ non tous deux nuls. L’équation linéaire $a \sin x + b \cos x = c$ devient $\sin(x + \varphi) = \dfrac{c}{R}$, qui possède des solutions *si et seulement si* $|c| \leq R$.
:::

:::attenzione
Diviser par un facteur susceptible de s’annuler peut faire perdre des solutions. Dans $\sin x \cos x = \cos x$, la factorisation donne $\cos x\,(\sin x - 1) = 0$, de solutions $x = \dfrac{\pi}{2} + n\pi$. Diviser par $\cos x$ ne laisserait que $\sin x = 1$, soit $x = \dfrac{\pi}{2} + 2n\pi$.
:::

:::formula{#disequazioni-goniometriche titolo="Inéquations élémentaires"}
$$
\begin{aligned}
\sin x > k &\iff \alpha + 2n\pi < x < \pi - \alpha + 2n\pi \\
\sin x < k &\iff \pi - \alpha + 2n\pi < x < 2\pi + \alpha + 2n\pi \\
\cos x > k &\iff -\beta + 2n\pi < x < \beta + 2n\pi \\
\cos x < k &\iff \beta + 2n\pi < x < 2\pi - \beta + 2n\pi \\
\tan x > m &\iff \gamma + n\pi < x < \frac{\pi}{2} + n\pi
\end{aligned}
$$
Les quatre premières formules valent pour $|k| < 1$, avec $\alpha = \arcsin k$ et $\beta = \arccos k$. La dernière vaut pour tout $m$, avec $\gamma = \arctan m$ et $n \in \mathbb{Z}$. Pour $k \geq 1$, l’inéquation $\sin x > k$ n’a pas de solution. Pour $k < -1$, elle est vérifiée par tout $x$ et pour $k = -1$ par tout $x$ tel que $\sin x \neq -1$. Il en va de même pour le cosinus.
:::

## Droites et plan cartésien

Les formules pour la droite sont dérivées du chapitre [Géométrie analytique et sections coniques](/fr/precorso/geometria-analitica/teoria).

:::formula{#distanza-e-punto-medio titolo="Distance entre deux points et milieu d’un segment"}
$$
\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}, \qquad M\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)
$$
Ces formules valent pour $A(x_1, y_1)$ et $B(x_2, y_2)$. On obtient la distance en appliquant le théorème de Pythagore au triangle rectangle dont les côtés de l’angle droit mesurent $|x_2 - x_1|$ et $|y_2 - y_1|$.
:::

:::formula{#equazione-della-retta titolo="Équation d’une droite"}
$$
y = mx + q, \qquad ax + by + c = 0, \qquad m = -\frac{a}{b}, \quad q = -\frac{c}{b}
$$
L’équation réduite décrit les droites non verticales. La forme générale, avec $(a, b) \neq (0, 0)$, décrit toutes les droites. Le passage d’une forme à l’autre est possible pour $b \neq 0$. Les droites verticales ont pour équation $x = k$ et les horizontales $y = k$.
:::

:::formula{#coefficiente-angolare titolo="Pente et droite passant par un point"}
$$
m = \frac{y_2 - y_1}{x_2 - x_1}, \qquad y - y_0 = m\,(x - x_0)
$$
La première formule donne la pente de la droite passant par $A(x_1, y_1)$ et $B(x_2, y_2)$ pour $x_1 \neq x_2$. La seconde décrit la droite de pente $m$ passant par $P(x_0, y_0)$. Quand $m$ varie, on obtient le faisceau des droites non verticales passant par $P$.
:::

:::formula{#retta-per-due-punti titolo="Droite passant par deux points"}
$$
\frac{y - y_1}{y_2 - y_1} = \frac{x - x_1}{x_2 - x_1}
$$
Cette formule est valable pour $x_1 \neq x_2$ et $y_1 \neq y_2$. Si $x_1 = x_2$ la droite est $x = x_1$, si $y_1 = y_2$ elle est $y = y_1$.
:::

:::formula{#parallele-e-perpendicolari titolo="Droites parallèles et perpendiculaires"}
$$
r \parallel s \iff m_1 = m_2, \qquad r \perp s \iff m_1 m_2 = -1
$$
Ces relations valent pour des droites non verticales de pentes $m_1$ et $m_2$. La perpendiculaire a donc pour pente $-\dfrac{1}{m_1}$. En général, les droites $ax + by + c = 0$ et $a'x + b'y + c' = 0$ sont parallèles si et seulement si $ab' - a'b = 0$ et perpendiculaires si et seulement si $aa' + bb' = 0$.
:::

:::formula{#distanza-punto-retta titolo="Distance d’un point à une droite"}
$$
d(P, r) = \frac{|a x_0 + b y_0 + c|}{\sqrt{a^2 + b^2}}
$$
Cette propriété est valable pour le point $P(x_0, y_0)$ et la droite $r$ écrite sous forme générale $ax + by + c = 0$.
:::

:::formula{#intersezione-di-due-rette titolo="Intersection de deux droites"}
$$
\begin{cases}
ax + by + c = 0 \\
a'x + b'y + c' = 0
\end{cases}
$$
Les solutions du système sont les coordonnées des points communs aux deux droites. Le système a exactement une solution si $ab' - a'b \neq 0$, aucune si les droites sont parallèles et distinctes, infiniment nombreuses si elles coïncident.
:::

## Sections coniques

Les définitions des lieux géométriques et la procédure de réduction à la forme standard figurent au chapitre [Géométrie analytique et sections coniques](/fr/precorso/geometria-analitica/teoria#riconoscere-una-conica).

:::formula{#parabola titolo="Parabole avec axe vertical"}
$$
y = ax^2 + bx + c, \qquad V\left(-\frac{b}{2a}, -\frac{\Delta}{4a}\right), \qquad x = -\frac{b}{2a}
$$
Cette propriété est valable pour $a \neq 0$, avec $\Delta = b^2 - 4ac$ ; la droite $x = -\dfrac{b}{2a}$ est l’axe de symétrie, et l’ordonnée du sommet est également obtenue en remplaçant $x_V$ dans l’équation. La parabole s’ouvre vers le haut pour $a > 0$ et vers le bas pour $a < 0$ ; elle rencontre l’axe $y$ à $(0, c)$ et l’axe $x$ aux solutions de $ax^2 + bx + c = 0$.
:::

:::formula{#fuoco-e-direttrice titolo="Foyer et directrice de la parabole"}
$$
F\left(-\frac{b}{2a}, \frac{1 - \Delta}{4a}\right), \qquad y = -\frac{1 + \Delta}{4a}
$$
Ces formules valent pour la parabole $y = ax^2 + bx + c$ avec $a \neq 0$. La parabole est le lieu des points équidistants du foyer $F$ et de la directrice.
:::

:::formula{#parabola-asse-orizzontale titolo="Parabole avec axe horizontal"}
$$
x = ay^2 + by + c, \qquad V\left(-\frac{\Delta}{4a}, -\frac{b}{2a}\right), \qquad y = -\frac{b}{2a}
$$
Ces formules s’appliquent pour $a \neq 0$ avec $\Delta = b^2 - 4ac$. On les déduit de celles de la parabole à axe vertical en échangeant $x$ et $y$. La parabole s’ouvre vers la droite pour $a > 0$ et vers la gauche pour $a < 0$.
:::

:::formula{#circonferenza titolo="Cercle"}
$$
(x - x_0)^2 + (y - y_0)^2 = r^2, \qquad x^2 + y^2 + ax + by + c = 0
$$
La première équation décrit le cercle de centre $C(x_0, y_0)$ et de rayon $r > 0$. En développant les carrés, on obtient la deuxième, avec $a = -2x_0$, $b = -2y_0$ et $c = x_0^2 + y_0^2 - r^2$.
:::

:::formula{#centro-e-raggio titolo="Centre et rayon à partir de la forme générale"}
$$
C\left(-\frac{a}{2}, -\frac{b}{2}\right), \qquad r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c}
$$
L’équation $x^2 + y^2 + ax + by + c = 0$ représente un cercle *seulement si* $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$. Quand cette quantité est nulle, l’équation représente le seul point $C$. Quand elle est négative, elle ne représente aucun point.
:::

:::formula{#completamento-del-quadrato titolo="Mise sous forme canonique"}
$$
x^2 + kx = \left(x + \frac{k}{2}\right)^2 - \frac{k^2}{4}, \qquad Ax^2 + Bx = A\left(x + \frac{B}{2A}\right)^2 - \frac{B^2}{4A}
$$
La première identité vaut pour tout $k$ et la deuxième pour $A \neq 0$. En complétant les carrés en $x$ et en $y$, on ramène une équation du second degré sans terme en $xy$ à sa forme canonique.
:::

:::formula{#retta-e-circonferenza titolo="Position d’une droite par rapport à un cercle"}
$$
\begin{aligned}
d(C, s) < r &\iff s \ \text{est sécante} \\
d(C, s) = r &\iff s \ \text{est tangente} \\
d(C, s) > r &\iff s \ \text{se trouve à l’extérieur du cercle}
\end{aligned}
$$
Ici $d(C, s)$ est la distance entre le centre $C$ et la droite $s$, calculée avec la formule pour la distance d’un point à une droite, et $r$ est le rayon.
:::

:::formula{#ellisse titolo="Ellipse"}
$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad c^2 = a^2 - b^2 \quad (a > b)
$$
Ces formules valent pour $a, b > 0$. Les sommets sont $(\pm a, 0)$ et $(0, \pm b)$. Si $a > b$, les foyers sont $(\pm c, 0)$. Si $b > a$, ils sont $(0, \pm c)$ avec $c^2 = b^2 - a^2$. L’excentricité, rapport de $c$ au demi-grand axe, est inférieure à $1$.
:::

:::formula{#iperbole titolo="Hyperbole"}
$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad c^2 = a^2 + b^2, \qquad y = \pm\frac{b}{a}\,x
$$
Ces formules valent pour $a, b > 0$. Les sommets sont $(\pm a, 0)$, les foyers $(\pm c, 0)$ et les asymptotes les droites $y = \pm\dfrac{b}{a}x$. L’équation $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = -1$ décrit l’hyperbole de sommets $(0, \pm b)$ et de foyers $(0, \pm c)$ ayant les mêmes asymptotes.
:::

:::formula{#iperbole-equilatera titolo="Hyperbole équilatère et asymptotes"}
$$
xy = k
$$
Cette propriété est valable pour $k \neq 0$, et les asymptotes sont les axes de coordonnées. Pour $k > 0$, les branches sont situées dans les premier et troisième quadrants, avec les sommets $(\sqrt{k}, \sqrt{k})$ et $(-\sqrt{k}, -\sqrt{k})$ ; pour $k < 0$, elles sont situées dans les deuxième et quatrième quadrants.
:::

:::formula{#funzione-omografica titolo="Fonction homographique"}
$$
y = \frac{ax + b}{cx + d}, \qquad x = -\frac{d}{c}, \qquad y = \frac{a}{c}
$$
La formule vaut pour $c \neq 0$ et $ad - bc \neq 0$. La courbe est une hyperbole équilatère d’asymptote verticale $x = -\dfrac{d}{c}$ et d’asymptote horizontale $y = \dfrac{a}{c}$. Pour $ad - bc = 0$, la fonction est constante sur son domaine de définition.
:::

:::formula{#riconoscere-una-conica titolo="Identification d’une section conique"}
$$
Ax^2 + Cy^2 + Dx + Ey + F = 0
$$
- un seul des deux coefficients $A$ et $C$ est nul et la variable correspondante apparaît au premier degré. On obtient une parabole.
- $A = C \neq 0$ : cercle ;
- $A$ et $C$ sont distincts et de même signe. On obtient une ellipse.
- $A$ et $C$ sont de signes opposés. On obtient une hyperbole.

La mise sous forme canonique par complétion des carrés confirme le type de conique et révèle les éventuels cas dégénérés (un point, aucun point ou deux droites).
:::

:::formula{#conica-traslata titolo="Ellipse et hyperbole après translation"}
$$
\frac{(x - x_0)^2}{a^2} + \frac{(y - y_0)^2}{b^2} = 1, \qquad \frac{(x - x_0)^2}{a^2} - \frac{(y - y_0)^2}{b^2} = 1
$$
Ces courbes s’obtiennent en translatant l’ellipse et l’hyperbole de référence du vecteur $(x_0, y_0)$. Pour trouver le centre, les sommets, les foyers et les asymptotes, on ajoute $x_0$ aux abscisses et $y_0$ aux ordonnées.
:::

:::formula{#retta-e-conica titolo="Position d’une droite par rapport à une section conique"}
$$
\begin{cases}
y = mx + q \\
f(x, y) = 0
\end{cases}
\quad \longrightarrow \quad \alpha x^2 + \beta x + \gamma = 0
$$
En substituant l’équation de la droite dans celle de la conique $f(x, y) = 0$, on obtient une équation à résoudre. Si elle est du second degré, la droite est sécante pour $\Delta > 0$, tangente pour $\Delta = 0$ et extérieure pour $\Delta < 0$. Pour trouver les tangentes passant par $P(x_0, y_0)$, on impose $\Delta = 0$ à la droite $y - y_0 = m(x - x_0)$. On vérifie la droite verticale $x = x_0$ séparément.
:::
