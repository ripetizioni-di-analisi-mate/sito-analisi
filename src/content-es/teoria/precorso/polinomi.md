---
titolo: Factorización, regla de Ruffini y división de polinomios
sommario: Qué es un polinomio, cómo desarrollar y reconocer los productos notables, cómo dividir polinomios y cómo factorizar un polinomio con la regla de Ruffini.
---

## Polinomios y grado

:::definizione{#polinomi titolo="Polinomio y grado"}
Un **monomio** en la variable $x$ es el producto de un número por una potencia de $x$ con exponente natural, como $-5x^3$, $4x$ o $7$. Un **polinomio** en la variable $x$ es una suma de monomios; escribiendo los términos del exponente mayor al menor se obtiene
$$
P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0 ,
$$
con $a_n \neq 0$. Los números $a_n, \dots, a_0$ son los coeficientes, $a_n$ es el **coeficiente principal**, $a_0$ es el término independiente y $n$ es el **grado**, que se indica con $\deg P$. El polinomio $P(x) = 2x^3 - 5x + 1$ tiene grado $3$, coeficiente principal $2$ y término independiente $1$; el coeficiente de $x^2$ es $0$.

La notación $P(c)$ indica el número que se obtiene al sustituir $x$ por $c$, y un número $c$ es una **raíz** de $P$ si $P(c) = 0$. Para el polinomio anterior $P(2) = 2 \cdot 8 - 5 \cdot 2 + 1 = 7$, por lo que $2$ no es una raíz.
:::

:::teorema{#principio-di-identita titolo="Principio de identidad de polinomios"}
Dos polinomios toman el mismo valor para todo $x$ real *si y solo si* tienen el **mismo grado** y los **mismos coeficientes**, término a término. El principio permite determinar coeficientes desconocidos igualando los coeficientes de los términos del mismo grado, y se utiliza para comprobar divisiones y factorizaciones. De la igualdad $x^2 + bx + c = (x - 1)(x - 3) = x^2 - 4x + 3$ se deduce que $b = -4$ y $c = 3$.
:::

:::esempio{titolo="Coeficientes indeterminados"}
Se buscan $a$ y $b$ tales que $x^3 - 2x + 1 = (x - 1)(x^2 + ax + b)$ para todo $x$. El desarrollo del segundo miembro es
$$
(x - 1)(x^2 + ax + b) = x^3 + (a - 1)\,x^2 + (b - a)\,x - b .
$$
Por el **principio de identidad** los coeficientes de los términos del mismo grado coinciden, por tanto
$$
\begin{cases}
a - 1 = 0 \\[2pt]
b - a = -2 \\[2pt]
-b = 1
\end{cases}
$$
La primera y la tercera ecuación dan $a = 1$ y $b = -1$, y la segunda también se cumple, ya que $-1 - 1 = -2$. Por tanto $x^3 - 2x + 1 = (x - 1)(x^2 + x - 1)$. El sistema tiene tres ecuaciones y dos incógnitas, por lo que puede ser incompatible; esto ocurre cuando $x - 1$ no es un factor del polinomio.
:::

:::osservazione
En el producto de dos polinomios los grados **se suman**, por lo que $\deg (PQ) = \deg P + \deg Q$. Por este motivo, un polinomio de grado $4$ factorizado en dos factores de grado positivo tiene factores de grados $1$ y $3$ o $2$ y $2$.
:::

:::attenzione
El grado de una suma es como máximo el mayor de los grados de los sumandos, $\deg (P + Q) \leq \max(\deg P, \deg Q)$, y es menor cuando los términos de mayor grado se cancelan. Por ejemplo, $(x^2 + 3x) + (-x^2 + 1) = 3x + 1$ tiene grado $1$, mientras que los dos sumandos tienen grado $2$.
:::

## Productos notables

Las siguientes identidades se cumplen para todos los valores de $A$ y $B$ y se utilizan en *ambos* sentidos, para desarrollar y para factorizar.

:::teorema{#prodotti-notevoli titolo="Cuadrado y cubo de un binomio"}
$$
\begin{gathered}
(A + B)^2 = A^2 + 2AB + B^2, \qquad (A - B)^2 = A^2 - 2AB + B^2, \\[6pt]
(A + B)^3 = A^3 + 3A^2 B + 3A B^2 + B^3, \\[4pt]
(A - B)^3 = A^3 - 3A^2 B + 3A B^2 - B^3 .
\end{gathered}
$$
Leídas de derecha a izquierda, **factorizan**: un trinomio es el **cuadrado de un binomio** cuando dos términos son cuadrados y el tercero es el **doble del producto** de las dos bases, y el signo de este doble producto determina el signo en el binomio.
:::

:::esempio
$(2x + 3)^2 = 4x^2 + 12x + 9$. En sentido inverso, $x^2 - 10x + 25 = (x - 5)^2$, ya que $x^2$ y $25$ son los cuadrados de $x$ y de $5$ y $-10x$ es el doble producto $-2 \cdot x \cdot 5$. Para el cubo, $(x + 2)^3 = x^3 + 6x^2 + 12x + 8$.
:::

:::attenzione
El cuadrado de una suma es distinto de la suma de los cuadrados, porque el desarrollo $(A + B)^2 = A^2 + 2AB + B^2$ contiene el doble producto; por tanto, la igualdad $(A + B)^2 = A^2 + B^2$ solo se cumple si $2AB = 0$. Con $A = 1$ y $B = 2$ se tiene $(1 + 2)^2 = 9$, mientras que $1^2 + 2^2 = 5$; la diferencia $4$ es el doble producto $2 \cdot 1 \cdot 2$. Del mismo modo, $(x + 3)^2 = x^2 + 6x + 9$ contiene el término $6x$, que no aparece en $x^2 + 9$.
:::

:::esempio{titolo="Reconocer el cubo de un binomio"}
El polinomio $x^3 - 6x^2 + 12x - 8$ tiene cuatro términos y los dos extremos son los cubos $x^3$ y $-8 = (-2)^3$, por lo que se prueba con el cubo de $x - 2$. Con $A = x$ y $B = 2$ los términos centrales del desarrollo de $(A - B)^3$ son $-3A^2 B = -6x^2$ y $3AB^2 = 12x$, iguales a los dados; por tanto $x^3 - 6x^2 + 12x - 8 = (x - 2)^3$, y la única raíz real del polinomio es $2$.
:::

:::teorema{#differenza-di-quadrati titolo="Diferencia de cuadrados"}
$$
A^2 - B^2 = (A - B)(A + B)
$$
Es la factorización más rápida de reconocer: dos cuadrados separados por un **signo menos**. También puede aplicarse *varias veces* seguidas, cuando uno de los factores obtenidos es a su vez una diferencia de cuadrados.
:::

:::esempio
$9x^2 - 16 = (3x - 4)(3x + 4)$. Con dos aplicaciones sucesivas, $x^4 - 1 = (x^2 - 1)(x^2 + 1) = (x - 1)(x + 1)(x^2 + 1)$.
:::

:::esempio{titolo="Bases que son polinomios"}
Las bases $A$ y $B$ pueden ser a su vez polinomios. En $(x + 1)^2 - 4$ se tiene $A = x + 1$ y $B = 2$, por tanto
$$
(x + 1)^2 - 4 = (x + 1 - 2)(x + 1 + 2) = (x - 1)(x + 3) .
$$
Si se desarrolla primero el cuadrado se obtiene $x^2 + 2x - 3$, que requiere un segundo paso con el trinomio cuadrático mónico; la diferencia de cuadrados da los factores en un solo paso.
:::

:::attenzione
La suma de dos cuadrados $x^2 + k^2$, con $k \neq 0$, *no puede* factorizarse en factores lineales con coeficientes reales. Por ejemplo, $x^2 + 4 \geq 4 > 0$ para todo $x$, por lo que $x^2 + 4$ **no tiene raíces reales** y ningún factor de la forma $x - c$ lo divide.

::grafico{f="x^2+4;4" xmin=-3 xmax=3 ymin=-1 ymax=10 punti="0,4,pieno" titolo="$y = x^2 + 4$ nunca queda por debajo de la recta $y = 4$ (discontinua), que toca en el punto $(0, 4)$, por lo que no corta el eje $x$: $x^2 + 4$ no tiene raíces reales"}

:::

::::teorema{#somma-e-differenza-di-cubi titolo="Suma y diferencia de cubos"}
$$
A^3 + B^3 = (A + B)(A^2 - AB + B^2), \qquad
A^3 - B^3 = (A - B)(A^2 + AB + B^2)
$$
El segundo factor, **un trinomio de segundo grado que no es un cuadrado perfecto**, tiene discriminante negativo y **no tiene raíces reales**, por lo que la factorización no continúa; el criterio del discriminante se encuentra en el capítulo sobre ecuaciones e inecuaciones polinómicas.

:::dimostrazione
La idea es desarrollar el segundo miembro y comprobar que los términos mixtos se cancelan:
$$
\begin{aligned}
(A + B)(A^2 - AB + B^2) &= A^3 - A^2 B + A B^2 + A^2 B - A B^2 + B^3 \\[6pt]
&= A^3 + B^3 .
\end{aligned}
$$
La fórmula de la diferencia se obtiene sustituyendo $B$ por $-B$. Para el segundo factor se completa el cuadrado:
$$
A^2 - AB + B^2 = \left( A - \frac{B}{2} \right)^2 + \frac{3}{4}\, B^2 .
$$
Si $B \neq 0$, el primer término es mayor o igual que cero y el segundo es positivo, por lo que $A^2 - AB + B^2 > 0$ para todo valor de $A$. Por tanto, cuando $A$ contiene la variable $x$ y $B$ es una constante no nula, el segundo factor **no se anula** para ningún $x$ real. Para $A^2 + AB + B^2$ el cálculo es el mismo con $A + \dfrac{B}{2}$. Por ejemplo, con $A = x$ y $B = 2$, se tiene $x^2 - 2x + 4 = (x - 1)^2 + 3 \geq 3$.
:::
::::

:::esempio
$x^3 + 8 = (x + 2)(x^2 - 2x + 4)$, con $A = x$ y $B = 2$. Análogamente, $27x^3 - 1 = (3x - 1)(9x^2 + 3x + 1)$, con $A = 3x$ y $B = 1$.
:::

## División de polinomios

:::teorema{#divisione-tra-polinomi titolo="División con resto"}
Dados un dividendo $A(x)$ y un divisor no nulo $B(x)$, existen un **cociente** $Q(x)$ y un **resto** $R(x)$ *únicos* tales que
$$
\begin{cases}
A(x) = B(x)\, Q(x) + R(x) \\[4pt]
R(x) = 0 \ \text{ o } \ \deg R < \deg B
\end{cases}
$$
La estructura es la misma que la de la división con resto entre números enteros. Cuando $R(x) = 0$ la división es **exacta** y $B(x)$ divide a $A(x)$, es decir, $B$ es un **factor** de $A$; por este motivo la división es una herramienta de factorización.
:::

:::esempio{titolo="El algoritmo de la división, paso a paso"}
División de $A(x) = 2x^3 - 3x^2 + 4x - 5$ entre $B(x) = x^2 - x + 1$. El primer término del cociente es el cociente de los términos de **mayor grado**, $\dfrac{2x^3}{x^2} = 2x$; el divisor se multiplica por $2x$ y el producto se resta del dividendo:
$$
2x^3 - 3x^2 + 4x - 5 - 2x\,(x^2 - x + 1) = -x^2 + 2x - 5 .
$$
El resto parcial $-x^2 + 2x - 5$ tiene grado $2$, igual al grado del divisor, por lo que el algoritmo **continúa** sobre el resto parcial. El siguiente término del cociente es $\dfrac{-x^2}{x^2} = -1$:
$$
-x^2 + 2x - 5 - (-1)(x^2 - x + 1) = x - 4 .
$$
El nuevo resto parcial $x - 4$ tiene grado $1$, menor que el grado del divisor, por tanto el algoritmo **termina**. El cociente y el resto son $Q(x) = 2x - 1$ y $R(x) = x - 4$, es decir,
$$
2x^3 - 3x^2 + 4x - 5 = (x^2 - x + 1)(2x - 1) + x - 4 .
$$
:::

:::osservazione
El dividendo se escribe con los grados en orden decreciente, y los **grados que faltan** se cuentan con coeficiente $0$. La comprobación utiliza el **principio de identidad**: al desarrollar $B(x)\,Q(x) + R(x)$ se debe obtener de nuevo $A(x)$, coeficiente a coeficiente.
:::

:::osservazione
Si $\deg A \geq \deg B$, el grado del cociente es la diferencia de los grados, $\deg Q = \deg A - \deg B$. En efecto, $\deg R < \deg B \leq \deg (BQ)$, por lo que $A = BQ + R$ tiene el mismo grado que $BQ$, que por la regla del producto es $\deg B + \deg Q$. En la división de $2x^3 - 3x^2 + 4x - 5$ entre $x^2 - x + 1$ el cociente $2x - 1$ tiene grado $3 - 2 = 1$, y el algoritmo ha requerido dos pasos, uno por cada término del cociente.
:::

## Teorema del resto y teorema del factor

::::teorema{#teorema-del-resto titolo="Teorema del resto"}
El resto de la división de $P(x)$ entre $x - c$ es $P(c)$. Por tanto, el resto se obtiene calculando el *único* valor $P(c)$, **sin efectuar la división**. El resto de $x^3 - 2x + 1$ dividido entre $x - 2$ es $P(2) = 8 - 4 + 1 = 5$.

::grafico{f="x^3-2*x+1" xmin=-2.5 xmax=2.6 ymin=-4 ymax=8 punti="2,5,pieno,P(2) = 5" segmenti="2,0,2,5" titolo="$y = x^3 - 2x + 1$: el resto de la división entre $x - 2$ es la ordenada $P(2) = 5$ del punto de la gráfica de abscisa $2$"}

:::dimostrazione
Por el **teorema de la división con resto** existen $Q(x)$ y $R(x)$ tales que $P(x) = (x - c)\,Q(x) + R(x)$, con $R(x) = 0$ o $\deg R < \deg(x - c) = 1$. En ambos casos $R(x)$ es una **constante** $R$. Evaluando la igualdad en $x = c$ se obtiene
$$
P(c) = (c - c)\,Q(c) + R = 0 + R = R ,
$$
por tanto el resto **es igual a** $P(c)$.
:::
::::

:::esempio{titolo="Divisor lineal con coeficiente distinto de 1"}
El resto de la división de $P(x)$ entre $2x - 1$ es $P\left( \dfrac{1}{2} \right)$. En efecto, $2x - 1 = 2\left( x - \dfrac{1}{2} \right)$, y si $P(x) = \left( x - \dfrac{1}{2} \right) Q(x) + R$, entonces $P(x) = (2x - 1)\, \dfrac{Q(x)}{2} + R$, con el mismo resto constante $R$. Para $P(x) = 4x^3 - 2x + 3$ se obtiene
$$
P\left( \frac{1}{2} \right) = 4 \cdot \frac{1}{8} - 2 \cdot \frac{1}{2} + 3 = \frac{1}{2} - 1 + 3 = \frac{5}{2} ,
$$
por lo que el resto es $\dfrac{5}{2}$. Con el mismo razonamiento, el resto de la división entre $ax + b$, con $a \neq 0$, es $P\left( -\dfrac{b}{a} \right)$.
:::

:::teorema{#teorema-di-ruffini titolo="Teorema del factor"}
El binomio $x - c$ divide a $P(x)$ *si y solo si* $P(c) = 0$, es decir, si y solo si $c$ es una raíz de $P$. El enunciado se deduce del **teorema del resto**, ya que la división es exacta si y solo si el resto $P(c)$ es cero. El teorema relaciona las raíces con la factorización: cada raíz encontrada produce un **factor lineal**. Para $P(x) = x^2 - 5x + 6$ se tiene $P(2) = 4 - 10 + 6 = 0$, por lo que $x - 2$ divide a $P$; en efecto, $P(x) = (x - 2)(x - 3)$.

::grafico{f="x^2-5*x+6" xmin=-0.5 xmax=5 ymin=-1 ymax=6 punti="2,0,pieno;3,0,pieno" titolo="Las raíces $2$ y $3$ de $P(x) = x^2 - 5x + 6$ son las abscisas de los puntos en los que la gráfica corta el eje $x$"}

:::

:::definizione{#molteplicita-di-una-radice titolo="Multiplicidad de una raíz"}
Sean $c$ una raíz del polinomio $P$ y $m \geq 1$ un número entero. La raíz $c$ tiene **multiplicidad** $m$ si
$$
P(x) = (x - c)^m\, Q(x) \qquad \text{con } Q(c) \neq 0 ,
$$
es decir, si $(x - c)^m$ divide a $P$ y $(x - c)^{m + 1}$ no lo divide. Una raíz de multiplicidad $1$ se llama **simple**, de multiplicidad $2$ **doble**, de multiplicidad $3$ triple. La multiplicidad se halla dividiendo entre $x - c$ hasta que el cociente deja de tener $c$ como raíz: el número de divisiones exactas es $m$.

Que $P$ cambie o no de signo cuando $x$ pasa por $c$ depende de la multiplicidad. Para $x \neq c$ el factor $(x - c)^m$ es positivo si $m$ es *par* y tiene el signo de $x - c$ si $m$ es *impar*. El factor $Q$ no se anula en $c$, por lo que para los valores de $x$ suficientemente próximos a $c$ tiene el signo de $Q(c)$. Por tanto, si $m$ es impar, $P$ **cambia de signo** en $c$ y la gráfica atraviesa el eje $x$; si $m$ es par, $P$ **no cambia de signo** y la gráfica toca el eje $x$ sin atravesarlo. En el capítulo sobre ecuaciones e inecuaciones polinómicas esta regla indica en qué raíces cambia el signo de un polinomio.
:::

:::esempio
$P(x) = x^3 - 3x^2 + 4 = (x - 2)^2 (x + 1)$. La raíz $2$ es **doble**, ya que $P(x) = (x - 2)^2\, Q(x)$ con $Q(x) = x + 1$ y $Q(2) = 3 \neq 0$; la raíz $-1$ es **simple**, ya que $P(x) = (x + 1)\,(x - 2)^2$ y $(-1 - 2)^2 = 9 \neq 0$. Cerca de $2$ el polinomio tiene el signo de $3\,(x - 2)^2$, positivo a ambos lados; en efecto, $P(1{,}9) = 0{,}01 \cdot 2{,}9 = 0{,}029$ y $P(2{,}1) = 0{,}01 \cdot 3{,}1 = 0{,}031$. Cerca de $-1$ tiene el signo de $9\,(x + 1)$, que cambia en $-1$; en efecto, $P(-1{,}1) = 9{,}61 \cdot (-0{,}1) = -0{,}961$ y $P(-0{,}9) = 8{,}41 \cdot 0{,}1 = 0{,}841$.

::grafico{f="x^3-3*x^2+4" xmin=-1.8 xmax=3.3 ymin=-4 ymax=7 punti="-1,0,pieno;2,0,pieno" titolo="$y = x^3 - 3x^2 + 4 = (x - 2)^2 (x + 1)$ atraviesa el eje $x$ en la raíz simple $-1$ y lo toca sin atravesarlo en la raíz doble $2$"}

:::

:::esempio{titolo="Multiplicidad mediante divisiones sucesivas"}
Para $P(x) = x^3 - 3x + 2$ se tiene $P(1) = 1 - 3 + 2 = 0$. Dos divisiones sucesivas por la regla de Ruffini con $c = 1$ dan
$$
\begin{array}{c|ccc|c}
 & 1 & 0 & -3 & 2 \\
1 &  & 1 & 1 & -2 \\ \hline
 & 1 & 1 & -2 & 0
\end{array}
\qquad\qquad
\begin{array}{c|cc|c}
 & 1 & 1 & -2 \\
1 &  & 1 & 2 \\ \hline
 & 1 & 2 & 0
\end{array}
$$
El primer cociente $x^2 + x - 2$ vale $0$ en $x = 1$, por lo que la segunda división es exacta; el segundo cociente $x + 2$ vale $3 \neq 0$ en $x = 1$, por lo que una tercera división no sería exacta. Hay dos divisiones exactas, por tanto $1$ es una raíz **doble** y
$$
x^3 - 3x + 2 = (x - 1)^2 (x + 2) .
$$
:::

## Regla de Ruffini

:::definizione{#ruffini titolo="Regla de Ruffini"}
La **regla de Ruffini** (división sintética) es el esquema que efectúa la división de $P(x)$ entre $x - c$ utilizando *solo* los coeficientes.

1. En la primera fila se escriben los coeficientes de $P$ en orden de grado decreciente, con $0$ en lugar de los grados que faltan; el número $c$ se escribe a la izquierda.
2. El primer coeficiente se baja sin cambios a la fila de resultados.
3. El último número escrito en la fila de resultados se multiplica por $c$, el producto se escribe en la segunda fila bajo el coeficiente siguiente y se suma en la columna; la suma baja a la fila de resultados. El paso se repite hasta la última columna.
4. El último número de la fila de resultados es el **resto**, es decir, $P(c)$; los números que lo preceden son los **coeficientes del cociente**, que tiene grado $\deg P - 1$.
:::

:::esempio{titolo="El esquema paso a paso"}
División de $P(x) = x^3 - 2x^2 - 5x + 6$ entre $x - 1$. El divisor tiene la forma $x - c$ con $c = 1$. En la primera fila se escriben los coeficientes $1$, $-2$, $-5$, $6$ y a la izquierda el número $c = 1$.
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6 \\
1 &  & 1 & -1 & -6 \\ \hline
 & 1 & -1 & -6 & 0
\end{array}
$$
La fila de resultados, bajo la línea, se rellena de izquierda a derecha, una columna cada vez.

- Primera columna: el coeficiente $1$ se baja sin cambios bajo la línea.
- Segunda columna: el último resultado es $1$, por lo que bajo $-2$ se escribe $1 \cdot 1 = 1$; la suma en la columna es $-2 + 1 = -1$.
- Tercera columna: el último resultado es $-1$, por lo que bajo $-5$ se escribe $-1 \cdot 1 = -1$; la suma es $-5 + (-1) = -6$.
- Cuarta columna: el último resultado es $-6$, por lo que bajo $6$ se escribe $-6 \cdot 1 = -6$; la suma es $6 + (-6) = 0$.

Los tres primeros números bajo la línea, $1$, $-1$, $-6$, son los coeficientes del cociente. El dividendo tiene grado $3$, por lo que el cociente tiene grado $2$ y es $x^2 - x - 6$. El último número, $0$, es el resto, por lo que $x - 1$ **divide** a $P$ y
$$
x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 - x - 6) = (x - 1)(x - 3)(x + 2) ,
$$
donde la última igualdad se comprueba desarrollando el producto $(x - 3)(x + 2) = x^2 - x - 6$.

::grafico{f="x^3-2*x^2-5*x+6" xmin=-2.6 xmax=3.6 ymin=-6 ymax=10 punti="-2,0,pieno;1,0,pieno;3,0,pieno" titolo="$y = x^3 - 2x^2 - 5x + 6$ corta el eje $x$ en las tres raíces $-2$, $1$, $3$, una por cada factor lineal"}

:::

:::attenzione
A la izquierda del esquema se escribe el número $c$ para el que el divisor tiene la forma $x - c$, es decir, la raíz del divisor. Para el divisor $x + 3 = x - (-3)$ se usa $c = -3$. Con $P(x) = x^2 + x - 6$ y $c = -3$ el esquema es
$$
\begin{array}{c|cc|c}
 & 1 & 1 & -6 \\
-3 &  & -3 & 6 \\ \hline
 & 1 & -2 & 0
\end{array}
$$
donde $1 \cdot (-3) = -3$ y $1 + (-3) = -2$, después $-2 \cdot (-3) = 6$ y $-6 + 6 = 0$. El cociente es $x - 2$ y el resto es $0$, por lo que $x^2 + x - 6 = (x + 3)(x - 2)$. Con $c = 3$ el esquema calcula el resto $P(3) = 6$, que es el resto de la división entre $x - 3$.
:::

:::osservazione
La regla de Ruffini también se aplica a un divisor $ax + b$ con $a \neq 0$ y $a \neq 1$. Puesto que $ax + b = a\left( x + \dfrac{b}{a} \right)$, se divide entre $x + \dfrac{b}{a}$ y después se divide el cociente entre $a$; el resto no cambia. Para dividir $2x^2 + 3x - 2$ entre $2x - 1$ se usa $c = \dfrac{1}{2}$:
$$
\begin{array}{c|cc|c}
 & 2 & 3 & -2 \\
\frac{1}{2} &  & 1 & 2 \\ \hline
 & 2 & 4 & 0
\end{array}
$$
El cociente de la división entre $x - \dfrac{1}{2}$ es $2x + 4$, por tanto el cociente de la división entre $2x - 1$ es $\dfrac{2x + 4}{2} = x + 2$, con resto $0$, y $2x^2 + 3x - 2 = (2x - 1)(x + 2)$.
:::

## Raíces racionales

::::teorema{#radici-razionali titolo="Búsqueda de las raíces racionales"}
Sea $P(x) = a_n x^n + \dots + a_0$ con coeficientes enteros y $a_0 \neq 0$. Si la fracción $\dfrac{p}{q}$, irreducible, es una raíz de $P$, entonces $p$ **divide al término independiente** $a_0$ y $q$ **divide al coeficiente principal** $a_n$. El teorema proporciona una lista *finita* de candidatos; cada candidato $c$ se prueba calculando $P(c)$, y por el **teorema del factor** cada candidato con $P(c) = 0$ produce el factor $x - c$. Cuando el coeficiente principal es $1$, las posibles raíces racionales son números enteros que dividen al término independiente.

:::dimostrazione
La idea es eliminar los denominadores y leer la igualdad resultante como una igualdad entre números enteros. Sea $P\left( \dfrac{p}{q} \right) = 0$, con $p$ y $q$ enteros primos entre sí, es decir, sin divisores comunes mayores que $1$, y $q > 0$. Multiplicando la igualdad por $q^n$ se obtiene
$$
a_n p^n + a_{n-1} p^{n-1} q + \dots + a_1 p\, q^{n-1} + a_0 q^n = 0 .
$$
Todos los términos salvo el último contienen el factor $p$, por tanto
$$
a_0 q^n = -p \left( a_n p^{n-1} + a_{n-1} p^{n-2} q + \dots + a_1 q^{n-1} \right) ,
$$
y el segundo factor del segundo miembro es un número entero; por tanto $p$ divide a $a_0 q^n$. Se utiliza ahora la propiedad de los números enteros según la cual, si un entero divide a un producto y es primo con uno de los dos factores, entonces divide al otro. Puesto que $p$ es primo con $q$, también es primo con $q^n$, por tanto $p$ **divide** a $a_0$. Del mismo modo, todos los términos salvo el primero contienen el factor $q$, por lo que $q$ divide a $a_n p^n$; puesto que $q$ es primo con $p^n$, el denominador $q$ **divide** a $a_n$.
:::
::::

:::attenzione
Un polinomio cuyos candidatos no son raíces no tiene raíces *racionales*, y puede tener raíces reales irracionales. Para $x^2 - 2$ los candidatos $\pm 1$, $\pm 2$ dan los valores $-1$ y $2$, distintos de cero; sin embargo, $x^2 - 2 = \left( x - \sqrt{2} \right)\left( x + \sqrt{2} \right)$, como diferencia de los cuadrados de $x$ y de $\sqrt{2}$. Por tanto, la búsqueda de raíces racionales no basta para establecer que un factor de segundo grado no tiene raíces reales.
:::

:::esempio
$P(x) = 2x^3 + x^2 - 5x + 2$. Los divisores del término independiente $2$ son $\pm 1, \pm 2$; los divisores positivos del coeficiente principal $2$ son $1, 2$. Los candidatos son, por tanto, $\pm 1$, $\pm 2$, $\pm\dfrac{1}{2}$. Puesto que $P(1) = 2 + 1 - 5 + 2 = 0$, el número $1$ es una **raíz** y $x - 1$ divide a $P$. *No* todos los candidatos son raíces: $P(-1) = -2 + 1 + 5 + 2 = 6 \neq 0$.

::grafico{f="2*x^3+x^2-5*x+2" xmin=-2.6 xmax=1.8 ymin=-3 ymax=8 punti="1,0,pieno;-1,6,pieno,P(−1) = 6" etichette="1.15,-0.9,P(1) = 0" segmenti="-1,0,-1,6" titolo="$y = 2x^3 + x^2 - 5x + 2$: el candidato $1$ es una raíz, el candidato $-1$ no lo es, ya que $P(-1) = 6$; la gráfica también corta el eje $x$ en los candidatos $-2$ y $\dfrac{1}{2}$"}

:::

## Estrategia de factorización

:::definizione{#raccoglimenti titolo="Sacar factor común y factorización por agrupación"}
**Sacar factor común** extrae un factor compartido por *todos* los términos:
$$
6x^3 - 4x^2 + 2x = 2x\,(3x^2 - 2x + 1) .
$$
La **factorización por agrupación** agrupa los términos y saca un factor común en cada grupo; el método se completa cuando los grupos dejan el mismo factor común, que a su vez se saca fuera:
$$
x^3 + 2x^2 + 3x + 6 = x^2 (x + 2) + 3\,(x + 2) = (x + 2)(x^2 + 3) .
$$
:::

:::teorema{#trinomio-speciale titolo="Trinomio cuadrático mónico"}
$$
x^2 + (a + b)\,x + ab = (x + a)(x + b)
$$
El trinomio $x^2 + sx + p$ se factoriza con dos números $a$ y $b$ que cumplen
$$
\begin{cases}
a + b = s \\[2pt]
a \cdot b = p
\end{cases}
$$
Por ejemplo, $x^2 + 5x + 6 = (x + 2)(x + 3)$, ya que $2 + 3 = 5$ y $2 \cdot 3 = 6$; análogamente, $x^2 - x - 12 = (x + 3)(x - 4)$, ya que $3 + (-4) = -1$ y $3 \cdot (-4) = -12$.
:::

:::esempio{titolo="Trinomio cuadrático mónico en dos variables"}
El trinomio $x^2 - 5xy + 6y^2$, leído como trinomio en la variable $x$, tiene suma $s = -5y$ y producto $p = 6y^2$. Los dos términos buscados son $-2y$ y $-3y$, ya que $-2y + (-3y) = -5y$ y $(-2y)(-3y) = 6y^2$, por tanto $x^2 - 5xy + 6y^2 = (x - 2y)(x - 3y)$.
:::

:::definizione{#strategia-di-fattorizzazione titolo="Estrategia de factorización"}
La factorización de un polinomio sigue el orden siguiente, y después de *cada* paso **se vuelve a empezar desde el primer paso** con los factores obtenidos.

1. Sacar factor común.
2. Reconocer los productos notables: cuadrado y cubo de un binomio, diferencia de cuadrados, suma y diferencia de cubos.
3. Para los trinomios de la forma $x^2 + sx + p$, el trinomio cuadrático mónico.
4. Con cuatro o más términos, la factorización por agrupación.
5. Búsqueda de las raíces racionales y regla de Ruffini: cada raíz $c$ encontrada produce el factor $x - c$ y reduce en uno el grado del cociente. El paso también se aplica a los trinomios de segundo grado $ax^2 + bx + c$ con $a \neq 1$ y raíces racionales, que no son trinomios cuadráticos mónicos.

La factorización **termina** cuando cada factor tiene grado $1$ o es un factor de segundo grado **sin raíces reales**; cómo reconocer estos últimos con el discriminante se encuentra en el capítulo sobre ecuaciones e inecuaciones polinómicas.
:::

:::esempio{titolo="Una factorización completa"}
$$
2x^4 + 2x^3 - 12x^2 = 2x^2\,(x^2 + x - 6) = 2x^2\,(x + 3)(x - 2)
$$
El primer paso es **sacar el factor común** $2x^2$. El factor $x^2 + x - 6$ es un **trinomio cuadrático mónico**, ya que $3 + (-2) = 1$ y $3 \cdot (-2) = -6$, por lo que se factoriza como $(x + 3)(x - 2)$. Los factores no constantes, es decir, $x$ (que aparece dos veces), $x + 3$ y $x - 2$, tienen todos grado $1$, por tanto la factorización es **completa**.

::grafico{f="2*x^4+2*x^3-12*x^2" xmin=-3.6 xmax=2.5 ymin=-35 ymax=15 punti="-3,0,pieno;0,0,pieno;2,0,pieno" titolo="$y = 2x^4 + 2x^3 - 12x^2$: en las raíces simples $-3$ y $2$ la gráfica atraviesa el eje $x$; en la raíz $0$, doble por el factor $x^2$, toca el eje sin atravesarlo"}

:::

:::esempio{titolo="Una suma de cuadrados de grado cuatro"}
El binomio $x^4 + 4$ es positivo para todo $x$, por lo que no tiene raíces reales ni factores lineales; sin embargo, puede factorizarse en dos factores de segundo grado. Se suma y se resta $4x^2$, que es el doble del producto de $x^2$ y $2$:
$$
\begin{aligned}
x^4 + 4 &= x^4 + 4x^2 + 4 - 4x^2 \\[6pt]
&= \left( x^2 + 2 \right)^2 - (2x)^2 \\[6pt]
&= \left( x^2 - 2x + 2 \right)\left( x^2 + 2x + 2 \right) .
\end{aligned}
$$
El último paso es una diferencia de cuadrados con $A = x^2 + 2$ y $B = 2x$. Los dos factores pueden escribirse como $(x - 1)^2 + 1$ y $(x + 1)^2 + 1$, por lo que son positivos para todo $x$ y no tienen raíces reales; por tanto, la factorización es **completa**.
:::
