---
titolo: Sucesiones numéricas
sommario: Qué significa que una sucesión tenga límite, qué teoremas permiten calcularlo, cómo se comparan los infinitos y qué garantiza el teorema de Bolzano-Weierstrass.
---

## Sucesiones y límite

Una sucesión es una lista ordenada e infinita de números reales. El límite describe el valor al que se aproximan los términos al crecer el índice.

:::definizione{#successione titolo="Sucesión"}
Una **sucesión** de números reales es una función $a : \mathbb{N} \to \mathbb{R}$. Su valor en $n$ se escribe $a_n$ y se llama **término** de índice $n$. La sucesión se denota por $(a_n)$. Una sucesión también puede estar definida solo para $n \geq n_0$, como $a_n = \dfrac{1}{n}$ para $n \geq 1$.

- Los términos de $a_n = \dfrac{1}{n}$ son $1, \dfrac{1}{2}, \dfrac{1}{3}, \dots$
- Los términos de $a_n = (-1)^n$ son $1, -1, 1, -1, \dots$ para $n \geq 0$.
- Los términos de $a_n = n^2$ son $0, 1, 4, 9, \dots$

Una propiedad se cumple **a partir de cierto índice** si existe $N \in \mathbb{N}$ tal que la propiedad se cumple para todo $n > N$. Por ejemplo, $n^2 > 100$ se cumple a partir de cierto índice, ya que se cumple para todo $n > 10$. El límite depende *únicamente* de lo que sucede a partir de cierto índice. Modificar un número finito de términos no lo altera.
:::

:::definizione{#limite-finito titolo="Límite finito"}
Se escribe $\displaystyle\lim_{n \to +\infty} a_n = L$, con $L \in \mathbb{R}$, si para todo $\varepsilon > 0$ existe $N \in \mathbb{N}$ tal que
$$
|a_n - L| < \varepsilon \qquad \text{para todo } n > N .
$$
El número $\varepsilon$ es la distancia máxima admisible a $L$, mientras que $N$ es el índice después del cual *todos* los términos respetan esa distancia. En otras palabras, sea cual sea la franja $(L - \varepsilon, L + \varepsilon)$ elegida, los términos de la sucesión pertenecen a ella a partir de cierto índice. En general, $N$ depende de $\varepsilon$. A una franja más estrecha le corresponde un índice $N$ mayor.

::grafico{punti="1,0.0000,pieno;2,1.5000,pieno;3,0.6667,pieno;4,1.2500,pieno;5,0.8000,pieno;6,1.1667,pieno;7,0.8571,pieno;8,1.1250,pieno;9,0.8889,pieno;10,1.1000,pieno;11,0.9091,pieno;12,1.0833,pieno;13,0.9231,pieno;14,1.0714,pieno;15,0.9333,pieno;16,1.0625,pieno" asintoti="y=1.2;y=0.8" xmin=-1 xmax=17 ymin=-0.3 ymax=1.8 nomi="n,a" titolo="$a_n = 1 + \dfrac{(-1)^n}{n}$ tiene límite $1$. Con $\varepsilon = 0{,}2$, los términos se sitúan entre las rectas $y = 0{,}8$ y $y = 1{,}2$ para todo $n > 5$"}

:::

:::esempio{titolo="Comprobación mediante la definición"}
Se comprueba que $\displaystyle\lim_{n \to +\infty} \frac{2n + 1}{n} = 2$. Fijado $\varepsilon > 0$, se tiene
$$
\left| \frac{2n + 1}{n} - 2 \right| = \frac{1}{n} < \varepsilon
\quad\Longleftrightarrow\quad n > \frac{1}{\varepsilon} .
$$
Por tanto, la desigualdad se cumple para todo $n > N$ si se elige como $N$ un número natural mayor o igual que $\dfrac{1}{\varepsilon}$. Con $\varepsilon = \dfrac{1}{100}$ basta tomar $N = 100$.
:::

:::definizione{#limite-infinito titolo="Límite infinito"}
Se escribe $\displaystyle\lim_{n \to +\infty} a_n = +\infty$ si para todo $M > 0$ existe $N \in \mathbb{N}$ tal que $a_n > M$ para todo $n > N$. Se escribe $\displaystyle\lim_{n \to +\infty} a_n = -\infty$ si para todo $M > 0$ existe $N$ tal que $a_n < -M$ para todo $n > N$. El número $M$ es un umbral arbitrario. Sea cual sea el umbral elegido, los términos lo superan a partir de cierto índice.

Para $a_n = n^2$ y $M > 0$ se tiene $n^2 > M$ para todo $n > \sqrt{M}$, luego $n^2 \to +\infty$.
:::

:::definizione{#carattere titolo="Sucesiones convergentes, divergentes y oscilantes"}
Una sucesión es **convergente** si tiene límite finito, **divergente** si tiene límite $+\infty$ o $-\infty$, **oscilante** (o irregular) si no tiene límite. Una sucesión que converge a $0$ se llama **infinitesimal**. Determinar el **carácter** de una sucesión significa indicar a cuál de los tres casos pertenece.

- $a_n = \dfrac{1}{n}$ es convergente, con límite $0$.
- $a_n = n^2$ diverge a $+\infty$.
- $a_n = (-1)^n$ es oscilante, pues los términos de índice par valen $1$ y los de índice impar valen $-1$, por lo que ninguna franja de anchura inferior a $2$ los contiene a todos a partir de cierto índice.
:::

## Unicidad del límite y sucesiones acotadas

Los dos teoremas de esta sección son las primeras consecuencias de la definición. El segundo proporciona una condición *necesaria* para la convergencia.

::::teorema{#unicita-del-limite titolo="Unicidad del límite"}
Si una sucesión tiene límite, este es **único**. Por eso se escribe $\lim a_n = L$ con el signo de igualdad.

:::dimostrazione
Se razona por reducción al absurdo, eligiendo dos franjas disjuntas en torno a los dos límites. Sean $L_1 \neq L_2$ dos límites finitos de $(a_n)$ y sea $\varepsilon = \dfrac{|L_1 - L_2|}{2} > 0$. Existen $N_1$ y $N_2$ tales que $|a_n - L_1| < \varepsilon$ para $n > N_1$ y $|a_n - L_2| < \varepsilon$ para $n > N_2$. Para $n > \max\{N_1, N_2\}$ se cumplen ambas desigualdades, por lo que, en virtud de la desigualdad triangular,
$$
|L_1 - L_2| \leq |L_1 - a_n| + |a_n - L_2| < 2\varepsilon = |L_1 - L_2| ,
$$
lo cual es **absurdo**. Si uno de los dos límites es infinito, se razona del mismo modo. Los términos no pueden ser mayores que $M$ a partir de cierto índice y, al mismo tiempo, permanecer en una franja acotada a partir de cierto índice.
:::
::::

:::definizione{#successione-limitata titolo="Sucesión acotada"}
$(a_n)$ está **acotada superiormente** si existe $M \in \mathbb{R}$ tal que $a_n \leq M$ para todo $n$, y **acotada inferiormente** si existe $m$ tal que $a_n \geq m$ para todo $n$. Está **acotada** si lo está tanto superior como inferiormente, es decir, si existe $K > 0$ tal que $|a_n| \leq K$ para todo $n$.

- $a_n = (-1)^n$ está acotada, con $|a_n| \leq 1$.
- $a_n = n^2$ está acotada inferiormente por $0$ y *no* está acotada superiormente.
- $a_n = \dfrac{n}{n + 1}$ está acotada, ya que $0 \leq a_n < 1$.
:::

::::teorema{#convergente-limitata titolo="Toda sucesión convergente está acotada"}
Si $(a_n)$ es convergente, entonces está **acotada**. Por consiguiente, una sucesión *no* acotada no puede converger. Las sucesiones $a_n = n^2$ y $a_n = (-1)^n n$ no son convergentes.

:::dimostrazione
A partir de cierto índice, los términos se encuentran en una franja en torno al límite. Solo hay un número finito de términos anteriores. Sea $a_n \to L$. Para $\varepsilon = 1$ existe $N$ tal que $|a_n - L| < 1$ para todo $n > N$, por lo que para estos índices
$$
|a_n| \leq |a_n - L| + |L| < 1 + |L| .
$$
Hay un número finito de términos $a_1, \dots, a_N$, por lo que el número
$$
K = \max\{ |a_1|, \dots, |a_N|, 1 + |L| \}
$$
existe y satisface $|a_n| \leq K$ para **todo** $n$.
:::
::::

:::attenzione
El recíproco del teorema no es cierto, pues una sucesión acotada puede carecer de límite. La sucesión $a_n = (-1)^n$ es acotada y oscilante. La acotación es una condición *necesaria* para la convergencia y no *suficiente*.
:::

## Operaciones con límites y formas indeterminadas

La definición con $\varepsilon$ y $N$ resulta poco práctica para el cálculo. Los teoremas siguientes reducen el cálculo del límite de una expresión al de los límites de las sucesiones que la componen.

:::teorema{#algebra-dei-limiti titolo="Límites de la suma, el producto y el cociente"}
Si $a_n \to a$ y $b_n \to b$, con $a, b \in \mathbb{R}$, entonces
$$
a_n + b_n \to a + b, \qquad a_n\, b_n \to a\, b, \qquad \frac{a_n}{b_n} \to \frac{a}{b} \quad (b \neq 0) .
$$
Además, $|a_n| \to |a|$ y, si $a_n \geq 0$, $\sqrt{a_n} \to \sqrt{a}$. Las demostraciones se deducen de la definición y de la desigualdad triangular y se omiten. Las reglas se extienden a los límites infinitos, con $a \in \mathbb{R}$:
$$
\begin{gathered}
a + (+\infty) = +\infty, \qquad (+\infty) + (+\infty) = +\infty, \qquad \frac{a}{\pm\infty} = 0, \\[6pt]
a \cdot (+\infty) = +\infty \ \text{ si } a > 0, \qquad a \cdot (+\infty) = -\infty \ \text{ si } a < 0 .
\end{gathered}
$$
Si $a_n \to 0$ y $a_n > 0$ a partir de cierto índice, entonces $\dfrac{1}{a_n} \to +\infty$.
:::

:::definizione{#forme-indeterminate titolo="Formas indeterminadas"}
Las reglas anteriores no asignan un valor a las combinaciones
$$
+\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{\infty}{\infty}, \qquad \frac{0}{0}, \qquad 1^{\infty}, \qquad 0^{0}, \qquad \infty^{0} .
$$
En una **forma indeterminada**, el límite depende de las sucesiones que intervienen y se calcula tras transformar la expresión. Por ejemplo, $a_n = n$ y $b_n = n^2$ divergen ambas, y los cocientes $\dfrac{a_n}{b_n}$, $\dfrac{b_n}{a_n}$, $\dfrac{2a_n}{a_n}$ tienden respectivamente a $0$, a $+\infty$ y a $2$.
:::

:::esempio{titolo="Cociente de polinomios en n"}
$$
\lim_{n \to +\infty} \frac{3n^2 - n}{2n^2 + 5}
= \lim_{n \to +\infty} \frac{n^2 \left( 3 - \dfrac{1}{n} \right)}{n^2 \left( 2 + \dfrac{5}{n^2} \right)}
= \frac{3 - 0}{2 + 0} = \frac{3}{2}
$$
El cociente presenta la forma $\dfrac{\infty}{\infty}$. En el numerador y en el denominador se extrae como factor común la **potencia de mayor grado**. Los términos $\dfrac{1}{n}$ y $\dfrac{5}{n^2}$ son infinitésimos, por lo que el límite es el cociente de los coeficientes de los términos de mayor grado.
:::

:::esempio{titolo="Diferencia de infinitos con una raíz"}
$$
\begin{aligned}
\sqrt{n^2 + n} - n
&= \frac{\left( \sqrt{n^2 + n} - n \right)\left( \sqrt{n^2 + n} + n \right)}{\sqrt{n^2 + n} + n} \\[6pt]
&= \frac{n}{\sqrt{n^2 + n} + n}
= \frac{1}{\sqrt{1 + \dfrac{1}{n}} + 1} \to \frac{1}{2}
\end{aligned}
$$
La diferencia presenta la forma $+\infty - \infty$. Al multiplicar y dividir por la suma $\sqrt{n^2 + n} + n$, el numerador se convierte en $(n^2 + n) - n^2 = n$. A continuación se dividen el numerador y el denominador por $n$.
:::

## Teoremas de comparación

Estos teoremas proporcionan información sobre una sucesión al compararla con otras cuyo límite se conoce. Resultan útiles cuando la expresión de $a_n$ no se presta al cálculo directo.

::::teorema{#permanenza-del-segno titolo="Conservación del signo"}
Si $a_n \to L$ con $L > 0$ o $L = +\infty$, entonces $a_n > 0$ **a partir de cierto índice**. Análogamente, si $L < 0$ o $L = -\infty$, entonces $a_n < 0$ a partir de cierto índice.

:::dimostrazione
Se elige una franja en torno a $L$ que no contenga el $0$. Para $L$ finito y positivo se aplica la definición con $\varepsilon = \dfrac{L}{2} > 0$. Existe $N$ tal que $|a_n - L| < \dfrac{L}{2}$ para todo $n > N$, por lo que
$$
a_n > L - \frac{L}{2} = \frac{L}{2} > 0 \qquad \text{para todo } n > N .
$$
Para $L = +\infty$ se aplica la definición con $M = 1$.
:::
::::

:::osservazione
Del teorema se deduce que, si $a_n \geq 0$ a partir de cierto índice y $a_n \to L$, entonces $L \geq 0$, pues si fuera $L < 0$, los términos serían negativos a partir de cierto índice. Al aplicar este resultado a $b_n - a_n$ se obtiene que, si $a_n \leq b_n$ a partir de cierto índice, $a_n \to a$ y $b_n \to b$, entonces $a \leq b$. La desigualdad estricta *no* se conserva al pasar al límite. Se tiene $\dfrac{1}{n} > 0$ para todo $n$ y el límite es $0$.
:::

::::teorema{#teorema-dei-carabinieri titolo="Teorema del encaje"}
Sean $(a_n)$, $(b_n)$, $(c_n)$ tres sucesiones tales que
$$
\begin{cases}
a_n \leq b_n \leq c_n \quad \text{a partir de cierto índice} \\[4pt]
a_n \to L \ \text{ y } \ c_n \to L, \quad L \in \mathbb{R}
\end{cases}
$$
Entonces $b_n \to L$. El teorema permite calcular el límite de $b_n$ sin utilizar su expresión. Bastan dos sucesiones con el *mismo* límite entre las que esté comprendida.

:::dimostrazione
A partir de cierto índice, las dos sucesiones exteriores se encuentran en la franja $(L - \varepsilon, L + \varepsilon)$, por lo que la sucesión comprendida entre ellas también se encuentra en esa franja. Fijado $\varepsilon > 0$, existen $N_1$ y $N_2$ tales que $a_n > L - \varepsilon$ para $n > N_1$ y $c_n < L + \varepsilon$ para $n > N_2$. Sea $N_3$ un índice a partir del cual se cumple $a_n \leq b_n \leq c_n$. Para $n > \max\{N_1, N_2, N_3\}$ se tiene
$$
L - \varepsilon < a_n \leq b_n \leq c_n < L + \varepsilon ,
$$
es decir, $|b_n - L| < \varepsilon$.
:::
::::

:::teorema{#confronto-divergenti titolo="Comparación de sucesiones divergentes"}
Si $a_n \leq b_n$ a partir de cierto índice y $a_n \to +\infty$, entonces $b_n \to +\infty$. Si $a_n \leq b_n$ a partir de cierto índice y $b_n \to -\infty$, entonces $a_n \to -\infty$. Para los límites infinitos basta *una* desigualdad. Fijado $M > 0$, si $a_n > M$ a partir de cierto índice, se deduce que $b_n \geq a_n > M$ a partir de ese índice.

Por ejemplo, $n + \sin n \geq n - 1$ para todo $n$ y $n - 1 \to +\infty$, luego $n + \sin n \to +\infty$.
:::

::::teorema{#limitata-per-infinitesima titolo="Producto de una sucesión acotada y una infinitesimal"}
Si $(a_n)$ está acotada y $b_n \to 0$, entonces $a_n\, b_n \to 0$. El teorema también se aplica cuando $(a_n)$ carece de límite y, por tanto, no se puede utilizar el teorema del límite del producto.

:::dimostrazione
El factor acotado se acota superiormente por una constante que no impide que el producto se haga pequeño. Sea $K > 0$ tal que $|a_n| \leq K$ para todo $n$. Fijado $\varepsilon > 0$, puesto que $b_n \to 0$, existe $N$ tal que $|b_n| < \dfrac{\varepsilon}{K}$ para todo $n > N$. Por tanto, para $n > N$
$$
|a_n\, b_n| = |a_n| \cdot |b_n| < K \cdot \frac{\varepsilon}{K} = \varepsilon .
$$
:::
::::

:::esempio
$$
\lim_{n \to +\infty} \frac{\sin n}{n} = 0
$$
La sucesión $\sin n$ está acotada, ya que $|\sin n| \leq 1$, y $\dfrac{1}{n} \to 0$. Por el teorema, el producto $\sin n \cdot \dfrac{1}{n}$ es un **infinitésimo**, aunque $\sin n$ no tenga límite.

::grafico{f="1/x+0*sqrt(x-1);-1/x+0*sqrt(x-1)" punti="1,0.8415,pieno;2,0.4546,pieno;3,0.0470,pieno;4,-0.1892,pieno;5,-0.1918,pieno;6,-0.0466,pieno;7,0.0939,pieno;8,0.1237,pieno;9,0.0458,pieno;10,-0.0544,pieno;11,-0.0909,pieno;12,-0.0447,pieno;13,0.0323,pieno;14,0.0708,pieno;15,0.0434,pieno;16,-0.0180,pieno;17,-0.0566,pieno;18,-0.0417,pieno;19,0.0079,pieno;20,0.0456,pieno" xmin=-1 xmax=21 ymin=-1.1 ymax=1.1 nomi="n,a" legenda="a = \dfrac{1}{n};a = -\dfrac{1}{n}" titolo="Los términos $\dfrac{\sin n}{n}$ están comprendidos entre $-\dfrac{1}{n}$ y $\dfrac{1}{n}$, que tienden ambas a $0$"}

:::

## Sucesiones monótonas

Para una sucesión cualquiera, la existencia del límite no está garantizada. En las sucesiones monótonas siempre lo está, lo que permite demostrar que un límite existe aun cuando no se sepa calcularlo.

:::definizione{#successione-monotona titolo="Sucesión monótona"}
$(a_n)$ es **creciente** si $a_n \leq a_{n+1}$ para todo $n$ y **estrictamente creciente** si $a_n < a_{n+1}$ para todo $n$. Es **decreciente** si $a_n \geq a_{n+1}$ para todo $n$ y estrictamente decreciente si la desigualdad es estricta. Una sucesión creciente o decreciente se llama **monótona**. La monotonía se comprueba estudiando el signo de $a_{n+1} - a_n$ o, si los términos son positivos, comparando el cociente $\dfrac{a_{n+1}}{a_n}$ con $1$.

Para $a_n = \dfrac{n}{n + 1}$ se tiene
$$
a_{n+1} - a_n = \frac{n + 1}{n + 2} - \frac{n}{n + 1} = \frac{1}{(n + 1)(n + 2)} > 0 ,
$$
por lo que la sucesión es estrictamente creciente.
:::

::::teorema{#successioni-monotone titolo="Teorema de las sucesiones monótonas"}
Toda sucesión monótona **tiene límite**. Más precisamente, si $(a_n)$ es creciente,
$$
\lim_{n \to +\infty} a_n = \sup \{ a_n : n \in \mathbb{N} \} ,
$$
por lo que $(a_n)$ converge si está acotada superiormente y diverge a $+\infty$ en caso contrario. Si $(a_n)$ es decreciente, el límite es el ínfimo de sus términos. En particular, una sucesión monótona y acotada es **convergente**.

:::dimostrazione
Los términos se aproximan a su supremo y, por la monotonía, ya no se alejan de él. Sea $(a_n)$ creciente y acotada superiormente y sea $L = \sup \{ a_n \}$, que existe y es finito por la **completitud** de $\mathbb{R}$. Fijado $\varepsilon > 0$, el número $L - \varepsilon$ no es una cota superior, por lo que existe un índice $N$ tal que $a_N > L - \varepsilon$. Para $n > N$, la monotonía implica que $a_n \geq a_N$, y $L$ es una cota superior, por lo que
$$
L - \varepsilon < a_N \leq a_n \leq L < L + \varepsilon ,
$$
es decir, $|a_n - L| < \varepsilon$. Si $(a_n)$ no está acotada superiormente, fijado $M > 0$ existe $N$ tal que $a_N > M$, luego $a_n \geq a_N > M$ para todo $n > N$ y $a_n \to +\infty$. El caso decreciente se obtiene aplicando el resultado a $(-a_n)$.
:::
::::

:::richiamo{titolo="Caracterización del supremo"}
$L = \sup A$ si y solo si $L$ es una cota superior de $A$ y para todo $\varepsilon > 0$ existe $x \in A$ tal que $x > L - \varepsilon$.
:::

:::esempio{titolo="Una sucesión definida por recurrencia"}
Sean $a_1 = 1$ y $a_{n+1} = \sqrt{2 + a_n}$. Por inducción se comprueba que $0 < a_n < 2$. Se cumple para $a_1$ y, si $a_n < 2$, entonces $a_{n+1} = \sqrt{2 + a_n} < \sqrt{4} = 2$. La sucesión es creciente, ya que
$$
a_{n+1} > a_n \iff 2 + a_n > a_n^2 \iff (a_n - 2)(a_n + 1) < 0 ,
$$
y la última desigualdad se cumple para $0 < a_n < 2$. Por el **teorema de las sucesiones monótonas** existe el límite $L$ y es finito. Al pasar al límite en la relación $a_{n+1}^2 = 2 + a_n$ se obtiene $L^2 = 2 + L$, es decir, $L = 2$ o $L = -1$. Puesto que $a_n > 0$, el límite es $L = 2$.
:::

## El número e

El teorema de las sucesiones monótonas permite definir el número $e$ como límite de una sucesión cuyo valor límite no se conoce a priori.

::::teorema{#numero-e titolo="El número de Neper"}
La sucesión
$$
a_n = \left( 1 + \frac{1}{n} \right)^{n}, \qquad n \geq 1,
$$
es estrictamente creciente y acotada, con $2 \leq a_n < 4$, por lo que es **convergente**. Su límite se denota por $e$ y se llama **número de Neper**:
$$
e = \lim_{n \to +\infty} \left( 1 + \frac{1}{n} \right)^{n} .
$$
El número $e$ es irracional y vale $2{,}71828\ldots$ Es la base de los logaritmos naturales y de la función exponencial $e^x$.

::grafico{punti="1,2.0000,pieno;2,2.2500,pieno;3,2.3704,pieno;4,2.4414,pieno;5,2.4883,pieno;6,2.5216,pieno;7,2.5465,pieno;8,2.5658,pieno;9,2.5812,pieno;10,2.5937,pieno;11,2.6042,pieno;12,2.6130,pieno;13,2.6206,pieno;14,2.6272,pieno" asintoti="y=2.7183" xmin=-1 xmax=15 ymin=-0.3 ymax=3.3 nomi="n,a" titolo="Los términos $\left(1 + \dfrac{1}{n}\right)^{n}$ crecen y se mantienen por debajo de la recta $y = e$"}

:::dimostrazione
Se comparan dos términos consecutivos mediante la **desigualdad de Bernoulli**. Para $n \geq 2$
$$
\begin{aligned}
\frac{a_n}{a_{n-1}}
&= \left( \frac{n + 1}{n} \right)^{n} \left( \frac{n - 1}{n} \right)^{n-1}
= \left( \frac{n^2 - 1}{n^2} \right)^{n} \cdot \frac{n}{n - 1} \\[6pt]
&= \left( 1 - \frac{1}{n^2} \right)^{n} \cdot \frac{n}{n - 1}
\geq \left( 1 - \frac{1}{n} \right) \cdot \frac{n}{n - 1} = 1 .
\end{aligned}
$$
La desigualdad de Bernoulli con $x = -\dfrac{1}{n^2}$ es estricta para $n \geq 2$, luego $a_n > a_{n-1}$ y la sucesión es estrictamente creciente. En particular, $a_n \geq a_1 = 2$. Para demostrar la acotación se considera $b_n = \left( 1 + \dfrac{1}{n} \right)^{n+1}$, que satisface $a_n < b_n$. Para $n \geq 2$
$$
\begin{aligned}
\frac{b_{n-1}}{b_n}
&= \left( \frac{n}{n - 1} \right)^{n} \left( \frac{n}{n + 1} \right)^{n+1}
= \left( 1 + \frac{1}{n^2 - 1} \right)^{n} \cdot \frac{n}{n + 1} \\[6pt]
&\geq \left( 1 + \frac{n}{n^2 - 1} \right) \cdot \frac{n}{n + 1}
> \left( 1 + \frac{1}{n} \right) \cdot \frac{n}{n + 1} = 1 ,
\end{aligned}
$$
ya que $\dfrac{n}{n^2 - 1} > \dfrac{1}{n}$. Por tanto, $(b_n)$ es decreciente y $a_n < b_n \leq b_1 = 4$. La sucesión $(a_n)$ es creciente y está acotada superiormente, por lo que converge en virtud del **teorema de las sucesiones monótonas**.
:::
::::

:::richiamo{titolo="Desigualdad de Bernoulli"}
Para todo $x \geq -1$ y todo $n \in \mathbb{N}$ se cumple $(1 + x)^n \geq 1 + nx$. Para $n \geq 2$ y $x \neq 0$ la desigualdad es estricta.
:::

:::teorema{#limiti-con-e titolo="Límites que se reducen al número e"}
Si $a_n \to +\infty$ o $a_n \to -\infty$, entonces
$$
\lim_{n \to +\infty} \left( 1 + \frac{1}{a_n} \right)^{a_n} = e .
$$
Por consiguiente, para todo $x \in \mathbb{R}$,
$$
\lim_{n \to +\infty} \left( 1 + \frac{x}{n} \right)^{n} = e^{x} .
$$
Se omite la demostración del primer límite. Para $x \neq 0$, el segundo se deduce del primero tomando $a_n = \dfrac{n}{x}$ y escribiendo $\left( 1 + \dfrac{x}{n} \right)^{n} = \left[ \left( 1 + \dfrac{1}{a_n} \right)^{a_n} \right]^{x}$. Estos límites permiten resolver la forma indeterminada $1^{\infty}$.
:::

:::esempio
$$
\lim_{n \to +\infty} \left( \frac{n + 3}{n} \right)^{2n}
= \lim_{n \to +\infty} \left[ \left( 1 + \frac{3}{n} \right)^{n} \right]^{2}
= \left( e^{3} \right)^{2} = e^{6}
$$
La base tiende a $1$ y el exponente a $+\infty$, por lo que se obtiene la forma $1^{\infty}$. Se escribe la base como $1 + \dfrac{3}{n}$ y se aísla el exponente $n$ para reconocer el límite $\left( 1 + \dfrac{x}{n} \right)^{n} \to e^{x}$ con $x = 3$.
:::

## Límites notables

Los límites de esta sección aparecen con frecuencia en los cálculos y se utilizan como resultados conocidos. Junto con los límites en los que interviene el número $e$, constituyen los límites notables de las sucesiones.

::::teorema{#successione-geometrica titolo="Sucesión geométrica"}
Para $q \in \mathbb{R}$, la sucesión $q^n$ tiene el siguiente comportamiento:
$$
\lim_{n \to +\infty} q^{n} =
\begin{cases}
+\infty & \text{si } q > 1 \\
1 & \text{si } q = 1 \\
0 & \text{si } -1 < q < 1
\end{cases}
$$
mientras que para $q \leq -1$ el límite **no existe**. El número $q$ se llama **razón**. Este límite es la base de la serie geométrica, que se estudia en el capítulo sobre series.

:::dimostrazione
El caso $q > 1$ se deduce de la desigualdad de Bernoulli y los demás se reducen a él. Si $q > 1$, se escribe $q = 1 + h$ con $h > 0$, por lo que $q^n = (1 + h)^n \geq 1 + nh$. Puesto que $1 + nh \to +\infty$, por **comparación** se tiene $q^n \to +\infty$. Si $0 < |q| < 1$, entonces $\dfrac{1}{|q|} > 1$ y $\dfrac{1}{|q|^n} \to +\infty$, por lo que $|q^n| = |q|^n \to 0$ y, en consecuencia, $q^n \to 0$. Para $q = 0$, la sucesión es nula. Si $q = -1$, los términos valen alternativamente $1$ y $-1$. Si $q < -1$, los términos de índice par tienden a $+\infty$ y los de índice impar a $-\infty$, por lo que el límite no existe.
:::
::::

::::teorema{#radice-n-esima titolo="Raíces enésimas"}
$$
\lim_{n \to +\infty} \sqrt[n]{a} = 1 \quad (a > 0), \qquad \lim_{n \to +\infty} \sqrt[n]{n} = 1 .
$$
Estos límites permiten resolver la forma $\infty^{0}$ y se utilizan siempre que se aplica un exponente $\dfrac{1}{n}$ a una constante o a una potencia de $n$. Por ejemplo, $\sqrt[n]{3n^2} = \sqrt[n]{3} \cdot \left( \sqrt[n]{n} \right)^{2} \to 1$.

:::dimostrazione
En ambos casos se escribe la raíz como $1 + h_n$ y se demuestra que $h_n \to 0$. Sean $a > 1$ y $\sqrt[n]{a} = 1 + h_n$, con $h_n > 0$. Por la desigualdad de Bernoulli se tiene $a = (1 + h_n)^n \geq 1 + n h_n$, por lo que
$$
0 < h_n \leq \frac{a - 1}{n} ,
$$
y por el **teorema del encaje** se obtiene $h_n \to 0$. Si $0 < a < 1$, se aplica el resultado a $\dfrac{1}{a} > 1$, dado que $\sqrt[n]{a} = \dfrac{1}{\sqrt[n]{\frac{1}{a}}}$. Para $a = 1$, la sucesión es constante. Para el segundo límite, sea $\sqrt[n]{n} = 1 + h_n$ con $h_n > 0$ y $n \geq 2$. En el desarrollo del binomio de Newton todos los términos son positivos, por lo que
$$
n = (1 + h_n)^n \geq \binom{n}{2} h_n^2 = \frac{n(n - 1)}{2}\, h_n^2 ,
\qquad\text{de donde}\qquad
0 < h_n \leq \sqrt{\frac{2}{n - 1}} .
$$
Por el teorema del encaje se tiene $h_n \to 0$.
:::
::::

## Criterio del cociente y jerarquía de los infinitos

Cuando $a_n$ contiene factoriales o potencias de exponente $n$, el cociente de dos términos consecutivos tiene una expresión sencilla. El criterio siguiente permite obtener el límite de $a_n$ a partir del límite de ese cociente.

::::teorema{#criterio-del-rapporto titolo="Criterio del cociente"}
Sea $(a_n)$ una sucesión de términos positivos y supóngase que existe
$$
\ell = \lim_{n \to +\infty} \frac{a_{n+1}}{a_n} , \qquad \ell \in [0, +\infty] .
$$
- Si $\ell < 1$, entonces $a_n \to 0$.
- Si $\ell > 1$ o $\ell = +\infty$, entonces $a_n \to +\infty$.

Para $\ell = 1$, el criterio no proporciona información.

:::dimostrazione
Para $\ell < 1$, a partir de cierto índice la sucesión está acotada superiormente por una sucesión geométrica de razón menor que $1$. Se elige $q$ tal que $\ell < q < 1$. Puesto que el cociente tiende a $\ell$, existe $N$ tal que $\dfrac{a_{n+1}}{a_n} < q$ para todo $n \geq N$, es decir, $a_{n+1} < q\, a_n$. Al aplicar la desigualdad $n - N$ veces se obtiene
$$
0 < a_n \leq a_N\, q^{\,n - N} \qquad \text{para todo } n \geq N .
$$
El segundo miembro tiende a $0$, ya que $0 < q < 1$, luego $a_n \to 0$ por el **teorema del encaje**. Si $\ell > 1$ o $\ell = +\infty$, el cociente de términos consecutivos de la sucesión $b_n = \dfrac{1}{a_n}$ es $\dfrac{b_{n+1}}{b_n} = \dfrac{a_n}{a_{n+1}}$, que tiende a un límite menor que $1$. Por tanto, $b_n \to 0$ con $b_n > 0$, de donde $a_n \to +\infty$.
:::
::::

:::attenzione
Con $\ell = 1$ se presentan todos los casos. En las sucesiones $a_n = \dfrac{1}{n}$, $a_n = n$ y $a_n = \dfrac{n + 1}{n}$ se cumple en los tres casos que $\dfrac{a_{n+1}}{a_n} \to 1$, y las sucesiones tienden respectivamente a $0$, a $+\infty$ y a $1$.
:::

:::teorema{#gerarchia-degli-infiniti titolo="Infinitos de orden creciente"}
Para $\alpha > 0$ y $a > 1$ se cumplen los límites
$$
\lim_{n \to +\infty} \frac{\ln n}{n^{\alpha}} = 0, \qquad
\lim_{n \to +\infty} \frac{n^{\alpha}}{a^{n}} = 0, \qquad
\lim_{n \to +\infty} \frac{a^{n}}{n!} = 0, \qquad
\lim_{n \to +\infty} \frac{n!}{n^{n}} = 0 .
$$
Las sucesiones $\ln n$, $n^{\alpha}$, $a^{n}$, $n!$, $n^{n}$ divergen todas a $+\infty$ y están ordenadas de menor a mayor **orden de infinito**. El cociente entre una de ellas y cualquiera de las siguientes tiende a $0$. Los tres últimos límites se deducen del **criterio del cociente**:
$$
\frac{(n + 1)^{\alpha}}{a^{n+1}} \cdot \frac{a^{n}}{n^{\alpha}} = \frac{1}{a} \left( 1 + \frac{1}{n} \right)^{\alpha} \to \frac{1}{a} < 1,
\qquad
\frac{a^{n+1}}{(n + 1)!} \cdot \frac{n!}{a^{n}} = \frac{a}{n + 1} \to 0 ,
$$
$$
\frac{(n + 1)!}{(n + 1)^{n+1}} \cdot \frac{n^{n}}{n!} = \left( \frac{n}{n + 1} \right)^{n} = \frac{1}{\left( 1 + \dfrac{1}{n} \right)^{n}} \to \frac{1}{e} < 1 .
$$
El primer límite se deduce del límite correspondiente para funciones, que se estudia en el capítulo sobre límites.
:::

:::esempio
$$
\lim_{n \to +\infty} \frac{2^{n} + n^{5}}{n! + 3^{n}}
= \lim_{n \to +\infty} \frac{2^{n} \left( 1 + \dfrac{n^{5}}{2^{n}} \right)}{n! \left( 1 + \dfrac{3^{n}}{n!} \right)}
= \lim_{n \to +\infty} \frac{2^{n}}{n!} \cdot \frac{1 + 0}{1 + 0} = 0
$$
En el numerador y en el denominador se extrae como factor común el infinito de mayor orden según la **jerarquía** de los infinitos, $2^n$ en el numerador y $n!$ en el denominador. Los cocientes $\dfrac{n^5}{2^n}$ y $\dfrac{3^n}{n!}$ son infinitésimos y el cociente $\dfrac{2^n}{n!}$ tiende a $0$.
:::

## Subsucesiones y teorema de Bolzano-Weierstrass

A partir de una sucesión se obtienen otras seleccionando solo una parte de los términos. Su comportamiento proporciona información sobre la sucesión inicial, incluso cuando esta carece de límite.

:::definizione{#successione-estratta titolo="Subsucesión"}
Sea $(a_n)$ una sucesión y sea $n_1 < n_2 < n_3 < \dots$ una sucesión estrictamente creciente de índices. La sucesión $(a_{n_k})$, con $k = 1, 2, 3, \dots$, se llama **subsucesión** (o sucesión parcial) de $(a_n)$. Se obtiene a partir de $(a_n)$ eliminando algunos términos y conservando el orden de los restantes. Puesto que los índices son estrictamente crecientes, $n_k \geq k$ para todo $k$.

- Con $n_k = 2k$ se obtiene la subsucesión de los términos de índice par, $(a_{2k})$.
- Con $n_k = 2k + 1$ se obtiene la subsucesión de los términos de índice impar, $(a_{2k+1})$.
:::

::::teorema{#limite-delle-estratte titolo="Límite de las subsucesiones"}
Si $a_n \to L$, con $L \in \mathbb{R}$ o $L = \pm\infty$, entonces **toda** subsucesión de $(a_n)$ tiende a $L$. El teorema se utiliza sobre todo para demostrar que un límite *no* existe. Basta encontrar dos subsucesiones con límites distintos.

:::dimostrazione
Los índices de la subsucesión superan cualquier umbral, por lo que sus términos satisfacen la misma desigualdad que los de la sucesión. Sea $L$ finito y sea $\varepsilon > 0$. Existe $N$ tal que $|a_n - L| < \varepsilon$ para todo $n > N$. Para $k > N$ se tiene $n_k \geq k > N$, luego $|a_{n_k} - L| < \varepsilon$. Con $L = \pm\infty$, el razonamiento es el mismo.
:::
::::

:::esempio{titolo="Dos subsucesiones con límites distintos"}
Sea $a_n = (-1)^n \left( 1 + \dfrac{1}{n} \right)$. La subsucesión de índice par es $a_{2k} = 1 + \dfrac{1}{2k} \to 1$ y la de índice impar es $a_{2k+1} = -\left( 1 + \dfrac{1}{2k + 1} \right) \to -1$. Si la sucesión tuviera límite $L$, ambas subsucesiones tenderían a $L$. Puesto que los dos límites son distintos, el límite de $(a_n)$ **no existe**.

::grafico{punti="1,-2.0000,pieno;2,1.5000,pieno;3,-1.3333,pieno;4,1.2500,pieno;5,-1.2000,pieno;6,1.1667,pieno;7,-1.1429,pieno;8,1.1250,pieno;9,-1.1111,pieno;10,1.1000,pieno;11,-1.0909,pieno;12,1.0833,pieno;13,-1.0769,pieno;14,1.0714,pieno" asintoti="y=1;y=-1" xmin=-1 xmax=15 ymin=-2.3 ymax=2.3 nomi="n,a" titolo="Los términos de índice par se aproximan a $1$ y los de índice impar a $-1$"}

:::

::::teorema{#bolzano-weierstrass titolo="Teorema de Bolzano-Weierstrass"}
Toda sucesión **acotada** admite una subsucesión **convergente**. El teorema garantiza la existencia de un límite para una subsucesión incluso cuando la sucesión es oscilante. Así, $(-1)^n$ carece de límite y la subsucesión de índice par converge a $1$. En este teorema se basa la demostración del teorema de Weierstrass, en el capítulo sobre límites y continuidad.

:::dimostrazione
Se divide repetidamente en dos mitades un intervalo que contiene la sucesión y se conserva cada vez una mitad que contiene infinitos términos. Sea $\alpha \leq a_n \leq \beta$ para todo $n$ y sea $I_0 = [\alpha, \beta]$. El punto medio divide $I_0$ en dos mitades. Al menos una de ellas contiene $a_n$ para infinitos índices $n$, pues de lo contrario solo habría un número finito de índices. Se denota por $I_1 = [\alpha_1, \beta_1]$ una mitad con esta propiedad. Al repetir el procedimiento se obtienen intervalos $I_k = [\alpha_k, \beta_k]$, cada uno contenido en el anterior, tales que
$$
\begin{cases}
I_k \text{ contiene } a_n \text{ para infinitos índices } n \\[4pt]
\beta_k - \alpha_k = \dfrac{\beta - \alpha}{2^k}
\end{cases}
$$
La sucesión $(\alpha_k)$ es creciente y acotada, y $(\beta_k)$ es decreciente y acotada, por lo que ambas convergen en virtud del **teorema de las sucesiones monótonas**. Puesto que $\beta_k - \alpha_k \to 0$, tienen el mismo límite $L$. Se construye ahora la subsucesión. Se elige $n_1$ tal que $a_{n_1} \in I_1$, después $n_2 > n_1$ tal que $a_{n_2} \in I_2$, y así sucesivamente. La elección siempre es posible porque cada $I_k$ contiene términos correspondientes a infinitos índices. Se obtiene
$$
\alpha_k \leq a_{n_k} \leq \beta_k \qquad \text{para todo } k ,
$$
y por el **teorema del encaje** se tiene $a_{n_k} \to L$.
:::
::::

:::attenzione
Sin la hipótesis de acotación, la conclusión puede no cumplirse. La sucesión $a_n = n$ carece de subsucesiones convergentes, pues toda subsucesión suya diverge a $+\infty$.
:::

## Límites de sucesiones y límites de funciones

El siguiente teorema relaciona el límite de una función con los límites de las sucesiones construidas a partir de sus valores. Permite trasladar a las sucesiones los límites notables de las funciones y demostrar que el límite de una función no existe.

::::teorema{#teorema-ponte titolo="Relación entre límites de funciones y límites de sucesiones"}
Sea $f : A \to \mathbb{R}$, sea $x_0$ un punto de acumulación de $A$ (también se admite $x_0 = \pm\infty$) y sea $L \in \mathbb{R}$ o $L = \pm\infty$. Entonces
$$
\lim_{x \to x_0} f(x) = L
$$
si y solo si, para **toda** sucesión $(x_n)$ de puntos de $A$ distintos de $x_0$ tal que $x_n \to x_0$, se tiene $f(x_n) \to L$. Este resultado se conoce como **criterio secuencial del límite**.

:::dimostrazione
Se considera el caso en que $x_0$ y $L$ son finitos. Los demás son análogos. Supóngase que $f(x) \to L$ y sea $(x_n)$ una sucesión de puntos de $A$ distintos de $x_0$ tal que $x_n \to x_0$. Fijado $\varepsilon > 0$, existe $\delta > 0$ tal que $|f(x) - L| < \varepsilon$ para todo $x \in A$ con $0 < |x - x_0| < \delta$. Puesto que $x_n \to x_0$ y $x_n \neq x_0$, existe $N$ tal que $0 < |x_n - x_0| < \delta$ para $n > N$, por lo que $|f(x_n) - L| < \varepsilon$ para $n > N$. Recíprocamente, supóngase, por reducción al absurdo, que $f(x)$ no tiende a $L$. Entonces existe $\varepsilon > 0$ tal que, para todo $n \geq 1$, al elegir $\delta = \dfrac{1}{n}$ se encuentra un punto $x_n \in A$ con
$$
0 < |x_n - x_0| < \frac{1}{n} \qquad \text{y} \qquad |f(x_n) - L| \geq \varepsilon .
$$
La sucesión $(x_n)$ tiende a $x_0$ con $x_n \neq x_0$, mientras que $f(x_n)$ no tiende a $L$, lo que contradice la hipótesis.
:::
::::

:::teorema{#limiti-notevoli-successioni titolo="Límites notables aplicados a sucesiones"}
Sea $(\varepsilon_n)$ una sucesión infinitesimal con $\varepsilon_n \neq 0$. De los límites notables de las funciones se deducen, por el **criterio secuencial del límite**, los siguientes límites
$$
\begin{gathered}
\frac{\sin \varepsilon_n}{\varepsilon_n} \to 1, \qquad
\frac{1 - \cos \varepsilon_n}{\varepsilon_n^{2}} \to \frac{1}{2}, \qquad
\frac{e^{\varepsilon_n} - 1}{\varepsilon_n} \to 1, \\[8pt]
\frac{\ln(1 + \varepsilon_n)}{\varepsilon_n} \to 1, \qquad
\frac{(1 + \varepsilon_n)^{\alpha} - 1}{\varepsilon_n} \to \alpha \quad (\alpha \in \mathbb{R}) .
\end{gathered}
$$
Los límites notables de las funciones se estudian en el capítulo sobre límites. Con $\varepsilon_n = \dfrac{1}{n}$, el primero da
$$
\lim_{n \to +\infty} n \sin \frac{1}{n} = \lim_{n \to +\infty} \frac{\sin \dfrac{1}{n}}{\dfrac{1}{n}} = 1 .
$$
:::

:::esempio{titolo="Un límite de función que no existe"}
El límite $\displaystyle\lim_{x \to +\infty} \sin x$ no existe. Las sucesiones $x_n = n\pi$ y $y_n = \dfrac{\pi}{2} + 2n\pi$ tienden ambas a $+\infty$, y
$$
\sin(x_n) = 0 \to 0, \qquad \sin(y_n) = 1 \to 1 .
$$
Si el límite existiera y fuera igual a $L$, por el **criterio secuencial del límite** ambas sucesiones de valores tenderían a $L$. Puesto que los dos límites son distintos, el límite **no existe**.
:::
