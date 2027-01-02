---
titolo: "Équations et inéquations avec des radicaux"
sommario: "Déterminer les conditions d’existence des racines et construire des systèmes équivalents pour résoudre les équations et les inéquations contenant des racines d’indice pair ou impair."
---

## Conditions de définition

:::definizione{#condizioni-di-esistenza titolo="Conditions d’existence des racines d’indice pair"}
L’expression $\sqrt{A}$, comme toute racine d’indice pair, a un sens *seulement si* $A \geq 0$. Sa valeur est par définition le nombre **positif ou nul** dont le carré vaut $A$. On a donc $\sqrt{A} \geq 0$ en tout point où la racine est définie. Par exemple, $\sqrt{x - 2}$ est définie pour $x \geq 2$ et $\sqrt{9} = 3$, et non $\pm 3$. Dans les systèmes utilisés pour résoudre les équations et les inéquations de ce chapitre, la condition $A \geq 0$ figure explicitement ou découle des autres conditions. Dans les deux cas, il faut la vérifier.

::grafico{f="sqrt(x-2)" xmin=-1 xmax=9 ymin=-1 ymax=3.5 punti="2,0,pieno" titolo="$y = \sqrt{x - 2}$, définie pour $x \geq 2$ et à valeurs positives ou nulles"}
:::


:::esempio{titolo="Domaine d’une expression à deux racines"}
L’expression $\sqrt{x + 1} + \dfrac{1}{\sqrt{4 - x}}$ est définie lorsque les deux radicandes sont non négatifs et le dénominateur non nul. Le dénominateur $\sqrt{4 - x}$ s’annule pour $x = 4$, de sorte que son radicande doit être strictement positif :
$$
\begin{cases}
x + 1 \geq 0 \\
4 - x > 0
\end{cases}
\qquad
\begin{cases}
x \geq -1 \\
x < 4
\end{cases}
$$
L’expression est donc définie pour $-1 \leq x < 4$.
:::

:::attenzione
L’égalité $\sqrt{x^2} = x$ ne vaut *que* pour $x \geq 0$. Pour $x = -3$, on a $\sqrt{(-3)^2} = \sqrt{9} = 3$, ce qui est différent de $-3$. Puisque $\sqrt{x^2}$ est le nombre non négatif dont le carré est $x^2$, pour chaque $x$ réel, on a $\sqrt{x^2} = |x|$.

::grafico{f="sqrt(x^2);x" xmin=-4 xmax=4 ymin=-4 ymax=4 punti="-3,3,pieno;-3,-3,vuoto" legenda="y = \sqrt{x^2};y = x" titolo="Le graphique de $y = \sqrt{x^2}$ coïncide avec celui de $y = |x|$ ; la droite $y = x$ coïncide avec lui seulement pour $x \geq 0$"}
:::

## L’équation √A = B

:::teorema{#equazione-radice-uguale titolo="Équation de la forme √A = B"}
$$
\sqrt{A} = B \iff
\begin{cases}
B \geq 0 \\
A = B^2
\end{cases}
$$
Le côté gauche n’est *pas* négatif, donc l’équation nécessite $B \geq 0$ ; les deux côtés étant non négatif, le passage au carré **Préserve l’égalité** dans les deux sens. La restriction de domaine $A \geq 0$ n’a pas besoin d’être ajoutée, car à partir de $A = B^2$, il s’ensuit que $A \geq 0$.
:::

:::esempio
$\sqrt{x + 3} = x + 1$:
$$
\begin{cases}
x + 1 \geq 0 \\
x + 3 = (x + 1)^2
\end{cases}
$$
La deuxième équation est $x^2 + x - 2 = 0$, avec les racines $x = 1$ et $x = -2$. Comme $-2 + 1 = -1 < 0$, la valeur $x = -2$ ne satisfait pas à la première condition et est **rejeté** ; la solution est $x = 1$, et en effet $\sqrt{4} = 2 = 1 + 1$.
:::

:::attenzione
Le passage au carré des deux membres sans la condition $B \geq 0$ introduit **solutions étrangères**. De $\sqrt{x} = x - 2$, le passage au carré donne $x = x^2 - 4x + 4$, c’est-à-dire $x^2 - 5x + 4 = 0$, avec les racines $x = 1$ et $x = 4$. Pour $x = 1$, le côté gauche est égal à $\sqrt{1} = 1$ et le côté droit est égal à $1 - 2 = -1$, donc $x = 1$ ne résout *pas* l’équation originale ; la seule solution est $x = 4$. Deux nombres opposés ont le même carré, comme $1$ et $-1$, donc l’égalité entre les carrés ne garantit pas l’égalité entre les deux côtés.

::grafico{f="sqrt(x);x-2;-sqrt(x)" xmin=-1 xmax=7 ymin=-3 ymax=4 punti="4,2,pieno;1,-1,vuoto" etichette="5.9,2.9,y = √x;4.6,-2.7,y = −√x" titolo="La droite $y = x - 2$ ne répond à $y = \sqrt{x}$ qu’à $x = 4$ ; à $x = 1$, elle rencontre $y = -\sqrt{x}$, en rouge"}
:::


:::osservazione
Lorsque le côté droit est une constante négative, le système de résolution contient une fausse condition, de sorte que l’équation n’a pas de solution. Par exemple, $\sqrt{x + 7} = -1$ n’a pas de solution, car la condition $-1 \geq 0$ est fausse. Lorsque le côté droit est $0$, la condition $B \geq 0$ est satisfaite et l’équation est équivalente à $A = 0$. Ainsi, $\sqrt{x^2 - 4} = 0$ est équivalent à $x^2 - 4 = 0$, c’est-à-dire à $x = -2 \ \vee \ x = 2$.
:::

## Équation comportant deux radicaux<span id="léquation-comportant-deux-racines"></span>

:::teorema{#equazione-due-radici titolo="Équation de la forme √A = √B"}
$$
\sqrt{A} = \sqrt{B} \iff
\begin{cases}
A \geq 0 \\
A = B
\end{cases}
$$
Avec les deux côtés non négatif, le passage au carré préserve l’égalité et donne $A = B$ ; il suffit alors d’imposer $A \geq 0$, car à partir de $A = B$, il s’ensuit que la condition $B \geq 0$ est **satisfait** aussi. Au lieu de $A \geq 0$, on peut imposer $B \geq 0$, en choisissant le radican **plus simple**.
:::

:::esempio
$\sqrt{3x - 2} = \sqrt{x + 4}$:
$$
\begin{cases}
x + 4 \geq 0 \\
3x - 2 = x + 4
\end{cases}
$$
L’équation donne $x = 3$, qui **satisfait à la condition** puisque $3 + 4 = 7 \geq 0$ ; la solution est $x = 3$, et les deux radicandes sont tous deux égaux à $7$.
:::


:::attenzione
L’équation des radicandes sans condition $A \geq 0$ peut produire une valeur à laquelle les racines n’existent pas. De $\sqrt{x - 5} = \sqrt{2x - 7}$ on obtient $x - 5 = 2x - 7$, c’est-à-dire $x = 2$. Pour $x = 2$ les deux radicandes sont égaux à $-3$, de sorte qu’aucune racine n’est définie et l’équation **n’a pas de solutions** ; dans le système de résolution, la condition $x - 5 \geq 0$ exclut en effet $x = 2$.
:::

## L’inéquation √A < B

::::teorema{#quadrato-conserva-ordine titolo="Le passage au carré préserve l’ordre entre les nombres non négatifs"}
Soit $a \geq 0$ et $b \geq 0$. Alors
$$
a < b \iff a^2 < b^2 .
$$
Cette propriété justifie le passage au carré dans les systèmes de résolution des inéquations irrationnelles lorsque les deux membres sont positifs ou nuls. Par exemple, $\sqrt{10}$ et $3$ sont non négatifs et leurs carrés sont $10$ et $9$ ; puisque $10 > 9$, on a $\sqrt{10} > 3$.

:::dimostrazione
L’idée est d’écrire la différence des carrés comme produit :
$$
b^2 - a^2 = (b - a)(b + a) .
$$
Si $a = b = 0$, les inégalités $a < b$ et $a^2 < b^2$ sont fausses, l’équivalence est donc maintenue. Sinon, $a + b > 0$, parce que $a$ et $b$ sont non négatifs et non pas les deux zéro. $b^2 - a^2$ a alors le même signe que $b - a$, donc $b - a > 0$ si et seulement si $b^2 - a^2 > 0$.
:::
::::

:::teorema{#disequazione-radice-minore titolo="Inéquation de la forme √A < B"}
$$
\sqrt{A} < B \iff
\begin{cases}
A \geq 0 \\
B > 0 \\
A < B^2
\end{cases}
$$
La condition $A \geq 0$ est la restriction de domaine pour la racine. Comme $\sqrt{A} \geq 0$, l’inégalité **nécessite** $B > 0$ ; avec les deux côtés non négatif, le passage au carré **conserve la direction** et donne $A < B^2$. Pour $\sqrt{A} \leq B$, le système est le même avec $B \geq 0$ et $A \leq B^2$.
:::

:::esempio
$\sqrt{x + 2} < 3$:
$$
\begin{cases}
x + 2 \geq 0 \\
3 > 0 \\
x + 2 < 9
\end{cases}
\qquad
\begin{cases}
x \geq -2 \\
x < 7
\end{cases}
$$
La condition $3 > 0$ est vraie *pour tout* $x$, donc la solution est $-2 \leq x < 7$.

::grafico{f="sqrt(x+2);3" xmin=-2.5 xmax=7.5 ymin=-1 ymax=4 area="3;sqrt(x+2);-2;7" punti="-2,0,pieno;7,3,vuoto" segmenti="7,0,7,3" titolo="Le graphique de $y = \sqrt{x + 2}$ se trouve sous la droite $y = 3$ pour $-2 \leq x < 7$"}
:::


:::attenzione
Dans le système pour $\sqrt{A} < B$ la restriction de domaine $A \geq 0$ est nécessaire, car elle ne suit pas les deux autres conditions. Pour $\sqrt{x + 1} < 2$, la comparaison $x + 1 < 4$ donne $x < 3$, un ensemble qui contient également $x = -5$, où le radicande est égal à $-4$ et la racine n’est pas définie. Avec la condition $x + 1 \geq 0$ la solution est $-1 \leq x < 3$.
:::

:::osservazione
Si $B$ est une constante négative ou zéro, la condition $B > 0$ est fausse, de sorte que l’inégalité $\sqrt{A} < B$ n’a pas de solutions ; par exemple, $\sqrt{x - 1} < -2$ n’a pas de solutions. L’inégalité non-stricte $\sqrt{A} \leq 0$ est plutôt équivalente à $A = 0$, car une racine carrée est non négative et donc elle est inférieure ou égale à $0$ seulement lorsqu’elle est égale à $0$. $\sqrt{x - 1} \leq 0$ est donc équivalent à $x = 1$.
:::

## L’inéquation √A > B

:::teorema{#disequazione-radice-maggiore titolo="Inéquation de la forme √A > B"}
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
Là où $B < 0$ il suffit pour la racine d’exister, parce qu’un nombre non négatif dépasse *chaque* nombre négatif. Lorsque $B \geq 0$ les deux membres sont non négatifs, donc le passage au carré **conserve la direction** ; l’état $A \geq 0$ n’a pas besoin d’être ajouté dans le deuxième système, parce qu’il découle de $A > B^2 \geq 0$. Pour $\sqrt{A} \geq B$ on écrit $A \geq B^2$ dans le deuxième système.
:::

:::esempio
$\sqrt{2x + 3} > x$:
$$
\begin{cases}
x < 0 \\
2x + 3 \geq 0
\end{cases}
\ \cup \
\begin{cases}
x \geq 0 \\
2x + 3 > x^2
\end{cases}
$$
Le premier système donne $-\dfrac{3}{2} \leq x < 0$. Dans le second, l’inégalité $2x + 3 > x^2$ est réécrite comme $x^2 - 2x - 3 < 0$ ; le trinôme a des racines $-1$ et $3$ et est négatif entre les racines, de sorte que l’inégalité est équivalente à $-1 < x < 3$, donc avec $x \geq 0$ les valeurs $0 \leq x < 3$ restent. L’**Union européenne** des deux systèmes donne $-\dfrac{3}{2} \leq x < 3$.

::grafico{f="sqrt(2*x+3);x" xmin=-3 xmax=5 ymin=-3 ymax=4 area="sqrt(2*x+3);x;-1.5;3" punti="-1.5,0,pieno;3,3,vuoto" titolo="Le graphique de $y = \sqrt{2x + 3}$ se trouve au-dessus de la droite $y = x$ pour $-\dfrac{3}{2} \leq x < 3$"}
:::


:::osservazione
Si $B$ est une constante négative, chaque valeur à laquelle la racine existe satisfait à l’inégalité, car un nombre non négatif est plus grand qu’un nombre négatif. Seule la restriction de domaine reste alors : $\sqrt{x - 3} > -1$ est équivalent à $x - 3 \geq 0$, c’est-à-dire à $x \geq 3$.
:::

:::attenzione
Seul le second système, celui avec $B \geq 0$, exclut les solutions à partir desquelles le côté droit est négatif. Pour $\sqrt{x + 7} > x + 1$, le deuxième système est
$$
\begin{cases}
x + 1 \geq 0 \\
x + 7 > (x + 1)^2
\end{cases}
$$
et sa seconde condition se réduit à $x^2 + x - 6 < 0$, c’est-à-dire à $-3 < x < 2$ ; le système donne donc $-1 \leq x < 2$. La valeur $x = -4$ n’appartient pas à cet intervalle, mais elle satisfait l’inégalité, puisque $\sqrt{3} > -3$. Le premier système, avec $x + 1 < 0$ et $x + 7 \geq 0$, donne l’intervalle $-7 \leq x < -1$, et la solution complète est $-7 \leq x < 2$.

::grafico{f="sqrt(x+7);x+1" xmin=-8 xmax=4 ymin=-7 ymax=4 area="sqrt(x+7);x+1;-7;2" punti="-7,0,pieno;2,3,vuoto" segmenti="-1,0,-1,2.449" titolo="Le graphique de $y = \sqrt{x + 7}$ se trouve au-dessus de la droite $y = x + 1$ pour $-7 \leq x < 2$ ; à gauche de $x = -1$, la droite est au-dessous de l’axe $x$"}
:::

## Racines d’indice impair

:::teorema{#indice-dispari titolo="Racines d’indice impair"}
La racine cube, comme chaque racine impair, est définie *pour tout* nombre réel et peut prendre des valeurs négatives : $\sqrt[3]{-8} = -2$. Cubing **conserve toujours l’ordre**, parce que la fonction $y = x^3$ est en augmentation sur tout de $\mathbb{R}$, c’est-à-dire, un nombre plus grand a un cube plus grand, donc
$$
\sqrt[3]{A} = B \iff A = B^3 , \qquad\qquad \sqrt[3]{A} < B \iff A < B^3 ,
$$
sans restrictions de domaine et sans cas sur le signe des deux parties.
:::

:::esempio
$\sqrt[3]{x - 3} = -2$ est équivalent à $x - 3 = -8$, donc $x = -5$ ; la vérification donne $\sqrt[3]{-8} = -2$. L’équation analogue avec la racine carrée, $\sqrt{x - 3} = -2$, **n’a pas de solutions**, car une racine d’indice pair n’est *jamais* négative.

::grafico{f="cbrt(x-3);-2;sqrt(x-3)" xmin=-7 xmax=9 ymin=-3 ymax=3 punti="-5,-2,pieno" etichette="5.5,2.3,y = √(x − 3);5.5,0.6,y = ∛(x − 3)" titolo="$y = \sqrt[3]{x - 3}$ est égal à $-2$ à $x = -5$ ; $y = \sqrt{x - 3}$, en rouge, ne va jamais sous l’axe $x$"}
:::

::::teorema{#cubo-crescente titolo="Sens de variation de la fonction cube"}
Pour chaque paire de nombres réels $a$ et $b$
$$
a < b \iff a^3 < b^3 .
$$
Cette propriété justifie l’équivalence $\sqrt[3]{A} < B \iff A < B^3$ sans conditions sur le signe des deux côtés. Par exemple, à partir de $-2 < 1$, il s’ensuit que $(-2)^3 = -8 < 1 = 1^3$, alors que les carrés $(-2)^2 = 4$ et $1^2 = 1$ sont dans l’ordre opposé.

:::dimostrazione
L’idée est de prendre en compte la différence des cubes :
$$
b^3 - a^3 = (b - a)\left(a^2 + ab + b^2\right) .
$$
Le deuxième facteur peut être écrit comme une somme de carrés,
$$
a^2 + ab + b^2 = \left(a + \frac{b}{2}\right)^2 + \frac{3}{4}\, b^2 ,
$$
donc il est non négatif et s’annule seulement pour $a = b = 0$. Si $a \neq b$, les deux nombres ne sont pas tous les deux zéro, $a^2 + ab + b^2 > 0$ et $b^3 - a^3$ ont donc le même signe que $b - a$. Si $a = b$, les deux inégalités sont fausses et l’équivalence reste.
:::
::::

:::esempio{titolo="Racine cubique inférieure à une expression"}
Par la monotonicité de la fonction cube, $\sqrt[3]{x^3 - 7} < x - 1$ est équivalent à
$$
x^3 - 7 < (x - 1)^3 = x^3 - 3x^2 + 3x - 1 .
$$
Les termes $x^3$ annulent et ce qui reste est $3x^2 - 3x - 6 < 0$, c’est-à-dire $x^2 - x - 2 < 0$, qui est satisfait entre les racines $-1$ et $2$. La solution est $-1 < x < 2$, obtenue sans restriction de domaine et sans distinguer le signe de droite.

::grafico{f="cbrt(x^3-7);x-1" xmin=-3 xmax=4 ymin=-4 ymax=4 area="x-1;cbrt(x^3-7);-1;2" punti="-1,-2,vuoto;2,1,vuoto" legenda="y = \sqrt[3]{x^3 - 7};y = x - 1" titolo="Le graphique de $y = \sqrt[3]{x^3 - 7}$ se trouve sous la droite $y = x - 1$ pour $-1 < x < 2$"}
:::
