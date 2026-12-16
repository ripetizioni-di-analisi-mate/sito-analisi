---
titolo: "Sucesiones, progresiones y series"
sommario: "Cómo describir mediante sucesiones las magnitudes que cambian a intervalos regulares, cómo calcular los términos y las sumas de las progresiones aritméticas y geométricas, qué significa que una sucesión tenga límite y cuándo la suma de infinitos términos da un número finito."
---

## Sucesiones

:::definizione{#successione titolo="Sucesión"}
Una **sucesión** de números reales es una función $a : \mathbb{N} \to \mathbb{R}$ que asigna a cada número natural $n$ el número $a_n$, llamado **término** de lugar $n$. Se escribe $(a_n)$ o $a_1, a_2, a_3, \dots$. El índice puede empezar en $0$ o en $1$ según el problema. Una sucesión se puede definir de dos formas.

- Mediante el **término general**, una fórmula que expresa $a_n$ en función de $n$. Por ejemplo, la sucesión $a_n = \dfrac{2n + 1}{n + 3}$ tiene como primeros términos $\dfrac{3}{4}$, $1$, $\dfrac{7}{6}$, $\dfrac{9}{7}$.
- **Por recurrencia**, indicando el primer término y la regla que permite obtener cada término a partir del anterior. Por ejemplo, la sucesión definida por $a_1 = 2$ y $a_{n+1} = 3\,a_n - 1$ tiene como primeros términos $2$, $5$, $14$, $41$.

La fórmula de recurrencia permite pasar de un término al siguiente. El término general permite calcular un término de índice elevado sin tener que calcular todos los anteriores.
:::

:::definizione{#successione-monotona titolo="Sucesiones monótonas y acotadas"}
Una sucesión es **creciente** si $a_{n+1} > a_n$ para todo $n$ y **decreciente** si $a_{n+1} < a_n$ para todo $n$. Si las desigualdades no son estrictas, se dice que es no decreciente y no creciente, respectivamente. En todos estos casos la sucesión es **monótona**. Para estudiar la monotonía se analiza el signo de la diferencia $a_{n+1} - a_n$ o, si los términos son positivos, se compara el cociente $\dfrac{a_{n+1}}{a_n}$ con $1$. La sucesión es **acotada** si existe un número $M$ tal que $|a_n| \leq M$ para todo $n$. Para $a_n = \dfrac{2n + 1}{n + 3}$ se tiene
$$
a_{n+1} - a_n = \frac{2n + 3}{n + 4} - \frac{2n + 1}{n + 3} = \frac{5}{(n + 3)(n + 4)} > 0 ,
$$
por lo que la sucesión es creciente. Además, $0 < a_n < 2$ para todo $n$ porque $2n + 1 < 2n + 6$, de modo que está acotada.
:::

## Progresiones aritméticas

:::definizione{#progressione-aritmetica titolo="Progresión aritmética"}
Una **progresión aritmética** es una sucesión en la que cada término se obtiene sumando al anterior un mismo número $d$, llamado **diferencia**, de modo que $a_{n+1} = a_n + d$. Si se parte de $a_1$, se suma $d$ una vez para obtener $a_2$, dos veces para obtener $a_3$ y, en general, $n - 1$ veces para obtener $a_n$. Por tanto,
$$
a_n = a_1 + (n - 1)\,d .
$$
La progresión es creciente si $d > 0$ y decreciente si $d < 0$. Al representar sus términos en función de $n$, se obtienen puntos de una recta de pendiente $d$. Por ejemplo, con $a_1 = 3$ y $d = 4$ se obtienen los términos $3$, $7$, $11$, $15$, $\dots$ y el término general es $a_n = 3 + 4\,(n - 1) = 4n - 1$.

::grafico{f="4*x-1" punti="1,3,pieno;2,7,pieno;3,11,pieno;4,15,pieno;5,19,pieno;6,23,pieno" xmin=-1 xmax=7 ymin=-3 ymax=27 nomi="n,aₙ" titolo="Los términos de la progresión aritmética $a_n = 4n - 1$ se sitúan en la recta $y = 4x - 1$, cuya pendiente es igual a la diferencia $d = 4$"}

:::

::::teorema{#somma-aritmetica titolo="Suma de los términos de una progresión aritmética"}
La suma de los primeros $n$ términos de una progresión aritmética es
$$
S_n = a_1 + a_2 + \dots + a_n = \frac{n\,(a_1 + a_n)}{2} ,
$$
es decir, el número de términos multiplicado por la media del primero y del último. Por ejemplo, los primeros $100$ números naturales positivos forman una progresión aritmética de diferencia $1$, con $a_1 = 1$ y $a_{100} = 100$, por lo que
$$
S_{100} = 1 + 2 + \dots + 100 = \frac{100\,(1 + 100)}{2} = 5050 .
$$

:::dimostrazione
La idea es sumar la progresión con ella misma escrita en orden inverso. Se escribe
$$
\begin{aligned}
S_n &= a_1 + a_2 + \dots + a_{n-1} + a_n , \\[4pt]
S_n &= a_n + a_{n-1} + \dots + a_2 + a_1 .
\end{aligned}
$$
La suma es la misma en todas las columnas porque, al pasar de una columna a la siguiente, el término superior aumenta en $d$ y el inferior disminuye en $d$, de modo que cada columna suma $a_1 + a_n$. Hay $n$ columnas, por lo que al sumar las dos filas se obtiene $2 S_n = n\,(a_1 + a_n)$. Al dividir por $2$ se obtiene la fórmula buscada.
:::
::::

## Progresiones geométricas

:::definizione{#progressione-geometrica titolo="Progresión geométrica"}
Una **progresión geométrica** es una sucesión en la que cada término se obtiene multiplicando el anterior por un mismo número $q \neq 0$, llamado **razón**, de modo que $a_{n+1} = q\,a_n$. Si se parte de $a_1$, se multiplica por $q$ una vez para obtener $a_2$ y $n - 1$ veces para obtener $a_n$. Por tanto,
$$
a_n = a_1\,q^{\,n - 1} .
$$
El cociente entre dos términos consecutivos, cuando está definido, siempre es $q$. Para $a_1 > 0$, la progresión es creciente si $q > 1$ y decreciente si $0 < q < 1$, mientras que para $q < 0$ los términos cambian de signo en cada paso. Por ejemplo, con $a_1 = 1$ y $q = 2$ se obtienen los términos $1$, $2$, $4$, $8$ y así sucesivamente, mientras que con $a_1 = 16$ y $q = \dfrac{1}{2}$ se obtienen los términos $16$, $8$, $4$, $2$ y así sucesivamente. Los valores sucesivos de un capital a interés compuesto con un tipo de interés $i$ forman una progresión geométrica de razón $1 + i$, como se verá en el tema de matemáticas financieras.

::grafico{punti="1,1,pieno;2,2,pieno;3,4,pieno;4,8,pieno;5,16,pieno;6,32,pieno" xmin=-1 xmax=7 ymin=-4 ymax=36 nomi="n,aₙ" titolo="Con $a_1 = 1$ y $q = 2 > 1$, cada término es el doble del anterior y la progresión crece cada vez más deprisa"}

::grafico{punti="1,16,pieno;2,8,pieno;3,4,pieno;4,2,pieno;5,1,pieno;6,0.5,pieno" xmin=-1 xmax=7 ymin=-2 ymax=18 nomi="n,aₙ" titolo="Con $a_1 = 16$ y $q = \dfrac{1}{2}$, cada término es la mitad del anterior y la progresión decrece hacia $0$"}

:::

::::teorema{#somma-geometrica titolo="Suma de los términos de una progresión geométrica"}
Si $q \neq 1$, la suma de los primeros $n$ términos de una progresión geométrica es
$$
S_n = a_1 + a_1 q + \dots + a_1 q^{\,n-1} = a_1\,\frac{1 - q^{\,n}}{1 - q} .
$$
Si $q = 1$, todos los términos son iguales a $a_1$ y $S_n = n\,a_1$. Por ejemplo, la suma de las diez primeras potencias de $2$ es la suma de $10$ términos con $a_1 = 1$ y $q = 2$, por lo que
$$
1 + 2 + 4 + \dots + 2^{9} = \frac{1 - 2^{10}}{1 - 2} = 1023 .
$$

:::dimostrazione
La idea es multiplicar la suma por $q$ y restar el resultado de la suma inicial, ya que así se cancelan casi todos los términos. Se tiene
$$
\begin{aligned}
S_n &= a_1 + a_1 q + a_1 q^2 + \dots + a_1 q^{\,n-1} , \\[4pt]
q\,S_n &= a_1 q + a_1 q^2 + \dots + a_1 q^{\,n-1} + a_1 q^{\,n} .
\end{aligned}
$$
En la diferencia $S_n - q\,S_n$ solo quedan el primer término de la primera fila y el último de la segunda, por lo que $(1 - q)\,S_n = a_1\,(1 - q^{\,n})$. Como $q \neq 1$, se puede dividir por $1 - q$ y se obtiene la fórmula buscada.
:::
::::

## Límite de una sucesión

:::definizione{#limite-successione titolo="Límite de una sucesión"}
La sucesión $(a_n)$ **converge** al número $L$, y se escribe $\displaystyle\lim_{n \to +\infty} a_n = L$, si para todo $\varepsilon > 0$ existe un índice $N$ tal que
$$
n > N \implies |a_n - L| < \varepsilon .
$$
En otras palabras, fijada una tolerancia $\varepsilon$ tan pequeña como se quiera, a partir de cierto índice todos los términos distan de $L$ menos de $\varepsilon$. La sucesión **diverge** a $+\infty$ si para todo $M$ existe $N$ tal que $a_n > M$ para $n > N$, es decir, si para cualquier umbral hay un índice a partir del cual todos los términos lo superan. De forma análoga se define la divergencia a $-\infty$. Una sucesión que no converge ni diverge se denomina **oscilante**, como $(-1)^n$, que toma alternativamente los valores $-1$ y $1$. Para $a_n = \dfrac{1}{n}$ y $L = 0$, la condición $\dfrac{1}{n} < \varepsilon$ se cumple para $n > \dfrac{1}{\varepsilon}$, por lo que basta tomar $N \geq \dfrac{1}{\varepsilon}$ y se concluye que $\dfrac{1}{n} \to 0$.

::grafico{punti="1,0.75,pieno;2,1,pieno;3,1.1667,pieno;4,1.2857,pieno;5,1.375,pieno;6,1.4444,pieno;7,1.5,pieno;8,1.5455,pieno;9,1.5833,pieno;10,1.6154,pieno;11,1.6429,pieno;12,1.6667,pieno;13,1.6875,pieno;14,1.7059,pieno;15,1.7222,pieno;16,1.7368,pieno;17,1.75,pieno;18,1.7619,pieno;19,1.7727,pieno" asintoti="y=2" xmin=-3 xmax=21 ymin=-0.2 ymax=2.2 nomi="n,aₙ" titolo="Los términos de $a_n = \dfrac{2n + 1}{n + 3}$ crecen y se aproximan a $2$ sin alcanzarlo"}

:::

:::teorema{#regole-limiti-successioni titolo="Reglas para el cálculo de límites"}
Si $a_n \to A$ y $b_n \to B$, con $A$ y $B$ números reales, entonces
$$
a_n + b_n \to A + B,
\qquad
a_n\,b_n \to A\,B,
\qquad
\frac{a_n}{b_n} \to \frac{A}{B} \quad (B \neq 0) .
$$
Las mismas reglas se aplican a los límites infinitos siempre que no aparezca una forma indeterminada. Las formas indeterminadas $+\infty - \infty$, $0 \cdot \infty$, $\dfrac{\infty}{\infty}$ y $\dfrac{0}{0}$ deben resolverse caso por caso. Las demostraciones y las formas indeterminadas se estudian en el tema de límites y continuidad. Para un cociente de polinomios en $n$ se extrae como factor común la potencia de mayor exponente. Por ejemplo,
$$
\frac{2n + 1}{n + 3} = \frac{n\left(2 + \dfrac{1}{n}\right)}{n\left(1 + \dfrac{3}{n}\right)} = \frac{2 + \dfrac{1}{n}}{1 + \dfrac{3}{n}} \to \frac{2}{1} = 2 ,
$$
ya que $\dfrac{1}{n}$ y $\dfrac{3}{n}$ tienden a $0$.
:::

:::teorema{#successioni-monotone titolo="Teorema de las sucesiones monótonas"}
Toda sucesión monótona tiene límite. Si es creciente y acotada, converge. Si es creciente y no está acotada, diverge a $+\infty$. De forma análoga, una sucesión decreciente converge si está acotada y diverge a $-\infty$ si no lo está. El teorema se deduce de la completitud de los números reales, que se estudia en el tema de conjuntos de Cálculo I. Permite demostrar que un límite existe incluso cuando no se sabe calcular directamente. Por ejemplo, la sucesión $a_n = \dfrac{2n + 1}{n + 3}$ es creciente y acotada, por lo que converge, y por las reglas de cálculo de límites su límite es $2$.
:::

::::teorema{#limite-potenza titolo="Límite de una sucesión geométrica"}
Para la sucesión $q^{\,n}$ se cumple que
$$
\lim_{n \to +\infty} q^{\,n} =
\begin{cases}
+\infty & \text{si } q > 1 , \\[4pt]
1 & \text{si } q = 1 , \\[4pt]
0 & \text{si } -1 < q < 1 ,
\end{cases}
$$
y para $q \leq -1$ la sucesión es oscilante porque sus términos cambian de signo en cada paso y su valor absoluto no tiende a $0$. Por tanto, del valor de $q$ depende el límite de una progresión geométrica $a_1 q^{\,n-1}$. Por ejemplo, $\left( \dfrac{3}{2} \right)^{n} \to +\infty$, mientras que $\left( \dfrac{2}{3} \right)^{n} \to 0$.

::grafico{punti="1,-1,pieno;2,1,pieno;3,-1,pieno;4,1,pieno;5,-1,pieno;6,1,pieno;7,-1,pieno;8,1,pieno;9,-1,pieno;10,1,pieno" xmin=-2 xmax=12 ymin=-2 ymax=2 nomi="n,aₙ" titolo="Para $q = -1$, la sucesión $(-1)^n$ toma alternativamente los valores $-1$ y $1$, por lo que no tiene límite"}

:::dimostrazione
Para $q > 1$ se escribe $q = 1 + h$ con $h > 0$. Por la desigualdad de Bernoulli, $(1 + h)^n \geq 1 + n h$ para todo $n$, lo que se comprueba desarrollando la potencia y omitiendo los términos positivos que siguen a los dos primeros. El segundo miembro supera cualquier umbral al crecer $n$, por lo que $q^{\,n}$ también diverge a $+\infty$. Para $0 < |q| < 1$, el número $\dfrac{1}{|q|}$ es mayor que $1$, de modo que $\left( \dfrac{1}{|q|} \right)^{n} \to +\infty$ y su inverso $|q|^{\,n}$ tiende a $0$. Como $|q^{\,n}| = |q|^{\,n}$, también $q^{\,n} \to 0$. Para $q = 0$ y $q = 1$, la sucesión es constante.
:::
::::

## Series numéricas

:::definizione{#serie titolo="Serie numérica"}
Dada una sucesión $(a_k)$, la **serie** $\displaystyle\sum_{k=1}^{\infty} a_k$ es el límite, si existe, de la sucesión de las **sumas parciales**
$$
S_n = a_1 + a_2 + \dots + a_n = \sum_{k=1}^{n} a_k .
$$
La serie **converge** y tiene **suma** $S$ si $S_n \to S$ con $S$ real. La serie **diverge** si $S_n \to +\infty$ o $S_n \to -\infty$ y es **oscilante** si $(S_n)$ no tiene límite. La suma de infinitos términos positivos puede ser un número finito. Por ejemplo, la serie $\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \dots$ tiene sumas parciales $S_n = 1 - \dfrac{1}{2^n}$, que tienden a $1$, por lo que la serie converge y su suma es $1$.

::grafico{punti="1,0.5,pieno;2,0.75,pieno;3,0.875,pieno;4,0.9375,pieno;5,0.96875,pieno;6,0.984375,pieno;7,0.9921875,pieno;8,0.99609375,pieno;9,0.998046875,pieno;10,0.9990234375,pieno" asintoti="y=1" xmin=-2 xmax=12 ymin=-0.1 ymax=1.2 nomi="n,Sₙ" titolo="Las sumas parciales de la serie $\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \dots$ son $1 - \dfrac{1}{2^n}$ y se aproximan a $1$"}

:::

::::teorema{#condizione-necessaria titolo="Condición necesaria para la convergencia"}
Si la serie $\displaystyle\sum_{k=1}^{\infty} a_k$ converge, entonces $a_k \to 0$.

Esta condición se utiliza sobre todo para descartar la convergencia, ya que si el término general no tiende a $0$, la serie no converge. En la serie $\displaystyle\sum_{k=1}^{\infty} \frac{k}{k + 1}$, el término general tiende a $1$, por lo que la serie no converge. Como los términos son positivos, las sumas parciales crecen y la serie diverge a $+\infty$.

:::dimostrazione
Cada término es la diferencia entre dos sumas parciales consecutivas, es decir, $a_n = S_n - S_{n-1}$. Si la serie converge a $S$, ambas sumas parciales tienden a $S$ porque $S_{n-1}$ es la misma sucesión desplazada una posición. Por tanto, $a_n \to S - S = 0$.
:::
::::

:::attenzione
La condición $a_k \to 0$ es *necesaria*, pero *no suficiente*. El término general de la serie armónica $\displaystyle\sum_{k=1}^{\infty} \frac{1}{k}$ tiende a $0$ y, sin embargo, la serie diverge a $+\infty$. Al agrupar los términos en bloques que terminan en los índices que son potencias de $2$ se obtiene
$$
1 + \frac{1}{2} + \left( \frac{1}{3} + \frac{1}{4} \right) + \left( \frac{1}{5} + \dots + \frac{1}{8} \right) + \dots
\;\geq\;
1 + \frac{1}{2} + \frac{1}{2} + \frac{1}{2} + \dots ,
$$
porque el bloque que termina en $\dfrac{1}{2^{m}}$ contiene $2^{m-1}$ términos, cada uno de ellos mayor o igual que $\dfrac{1}{2^{m}}$, por lo que su suma es al menos $2^{m-1} \cdot \dfrac{1}{2^{m}} = \dfrac{1}{2}$. Por ejemplo, $\dfrac{1}{3} + \dfrac{1}{4} \geq \dfrac{2}{4}$. Así pues, las sumas parciales superan cualquier umbral, aunque crecen muy lentamente.

::grafico{punti="1,1.0000,pieno;2,1.5000,pieno;3,1.8333,pieno;4,2.0833,pieno;5,2.2833,pieno;6,2.4500,pieno;7,2.5929,pieno;8,2.7179,pieno;9,2.8290,pieno;10,2.9290,pieno;11,3.0199,pieno;12,3.1032,pieno;13,3.1801,pieno;14,3.2516,pieno;15,3.3182,pieno;16,3.3807,pieno;17,3.4396,pieno;18,3.4951,pieno;19,3.5477,pieno;20,3.5977,pieno;21,3.6454,pieno;22,3.6908,pieno;23,3.7343,pieno;24,3.7760,pieno;25,3.8160,pieno;26,3.8544,pieno;27,3.8915,pieno;28,3.9272,pieno;29,3.9617,pieno;30,3.9950,pieno" xmin=-4 xmax=32 ymin=-0.5 ymax=4.5 nomi="n,Sₙ" titolo="Las sumas parciales de la serie armónica crecen lentamente, por ejemplo, $S_{30} \approx 3{,}99$, pero no tienen límite finito"}

:::

## Serie geométrica

::::teorema{#serie-geometrica titolo="Serie geométrica"}
La serie geométrica de primer término $a \neq 0$ y razón $q$,
$$
\sum_{k=0}^{\infty} a\,q^{\,k} = a + a q + a q^2 + \dots ,
$$
converge si y solo si $-1 < q < 1$ y, en ese caso, su suma es
$$
\sum_{k=0}^{\infty} a\,q^{\,k} = \frac{a}{1 - q} .
$$
Para $q \geq 1$ diverge (a $+\infty$ si $a > 0$ y a $-\infty$ si $a < 0$) y para $q \leq -1$ es oscilante. El número decimal periódico $0{,}\overline{3} = \dfrac{3}{10} + \dfrac{3}{100} + \dots$ es la suma de la serie con $a = \dfrac{3}{10}$ y $q = \dfrac{1}{10}$, por lo que vale $\dfrac{3}{10} \cdot \dfrac{1}{1 - \frac{1}{10}} = \dfrac{3}{10} \cdot \dfrac{10}{9} = \dfrac{1}{3}$.

:::dimostrazione
Para $q \neq 1$, la suma de los primeros $n$ términos es la de una progresión geométrica, es decir, $S_n = a\,\dfrac{1 - q^{\,n}}{1 - q}$. Para $-1 < q < 1$ se tiene $q^{\,n} \to 0$ por el límite de la sucesión geométrica, de modo que $S_n \to \dfrac{a}{1 - q}$. Para $q > 1$ se tiene $q^{\,n} \to +\infty$ y $1 - q < 0$, por lo que $S_n$ diverge con el signo de $a$. Para $q = 1$ se tiene $S_n = n\,a$, que diverge del mismo modo. Para $q \leq -1$, la sucesión $q^{\,n}$ es oscilante y también lo es $S_n$.
:::
::::

:::esempio{titolo="Valor de una renta perpetua"}
Una renta perpetua paga $500$ euros al final de cada año de forma indefinida. Con un tipo de interés anual del $5\%$, el importe que se recibirá dentro de $k$ años vale hoy $500 \cdot 1{,}05^{-k}$, porque si se invierte hoy esa cantidad al $5\%$ de interés compuesto se obtienen $500$ euros al cabo de $k$ años. El valor actual de la renta es la suma de todos estos valores, es decir, la suma de una serie geométrica de primer término $a = \dfrac{500}{1{,}05}$ y razón $q = \dfrac{1}{1{,}05} < 1$, que viene dada por
$$
\sum_{k=1}^{\infty} \frac{500}{1{,}05^{k}} = \frac{\dfrac{500}{1{,}05}}{1 - \dfrac{1}{1{,}05}} = \frac{500}{1{,}05 - 1} = \frac{500}{0{,}05} = 10\,000 \text{ euros} .
$$
En general, el valor actual de una renta perpetua de cuantía periódica $R$ al tipo de interés $i$ es $\dfrac{R}{i}$. Las rentas se estudian en el tema de matemáticas financieras.
:::

## El número e

:::teorema{#numero-e titolo="El número e"}
La sucesión $a_n = \left( 1 + \dfrac{1}{n} \right)^{n}$ es creciente y acotada, por lo que converge. Su límite se denota por $e$ y se expresa como
$$
e = \lim_{n \to +\infty} \left( 1 + \frac{1}{n} \right)^{n} \approx 2{,}71828 .
$$
Los primeros valores son $a_1 = 2$, $a_2 = 2{,}25$, $a_{10} \approx 2{,}5937$, $a_{100} \approx 2{,}7048$, $a_{1000} \approx 2{,}7169$. La monotonía y la acotación se demuestran desarrollando la potencia mediante el binomio de Newton. Aquí se dan por supuestas. El número $e$ aparece cuando los intereses se capitalizan con una frecuencia cada vez mayor. Con un tipo de interés nominal anual del $12\%$ y capitalización mensual, cada mes se aplica un tipo de interés del $1\%$ y, al cabo de un año, $1000$ euros se convierten en $1000 \cdot 1{,}01^{12} \approx 1126{,}83$ euros. Al dividir el año en $n$ períodos, el capital pasa a ser $1000 \left( 1 + \dfrac{0{,}12}{n} \right)^{n}$, que, al crecer $n$, tiende a $1000\,e^{0{,}12} \approx 1127{,}50$ euros. Es la capitalización continua, que se vuelve a estudiar en el tema de matemáticas financieras.

::grafico{punti="1,2.0000,pieno;2,2.2500,pieno;3,2.3704,pieno;4,2.4414,pieno;5,2.4883,pieno;6,2.5216,pieno;7,2.5465,pieno;8,2.5658,pieno;9,2.5812,pieno;10,2.5937,pieno;11,2.6042,pieno;12,2.6130,pieno;13,2.6206,pieno;14,2.6272,pieno;15,2.6329,pieno;16,2.6379,pieno;17,2.6424,pieno;18,2.6464,pieno;19,2.6500,pieno;20,2.6533,pieno" asintoti="y=2.71828" xmin=-3 xmax=22 ymin=-0.3 ymax=3.2 nomi="n,aₙ" titolo="Los términos de $\left( 1 + \dfrac{1}{n} \right)^{n}$ crecen a partir de $2$ y se aproximan a $e \approx 2{,}718$"}

:::
