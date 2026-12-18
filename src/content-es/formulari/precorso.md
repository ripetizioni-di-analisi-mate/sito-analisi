---
titolo: "Formulario del curso preparatorio de matemáticas"
sommario: "Fórmulas del curso preparatorio con sus condiciones de validez para la lógica, las potencias y las raíces, los productos notables y la regla de Ruffini, las ecuaciones e inecuaciones de todo tipo, los logaritmos, las exponenciales, la trigonometría, la recta y las cónicas."
descrizione: "Formulario del curso preparatorio de Cálculo I en PDF con productos notables, regla de Ruffini, logaritmos, valores notables, fórmulas trigonométricas, recta y cónicas."
---

## Lógica y cuantificadores

Las tablas de verdad y los ejemplos se encuentran en el capítulo [Lógica elemental](/es/precorso/logica/teoria).

:::formula{#tavola-connettivi titolo="Tabla de verdad de los conectores"}
$$
\begin{array}{c|c|c|c|c|c}
p & q & \lnot p & p \land q & p \lor q & p \Rightarrow q \\
\hline
\text{V} & \text{V} & \text{F} & \text{V} & \text{V} & \text{V} \\
\text{V} & \text{F} & \text{F} & \text{F} & \text{V} & \text{F} \\
\text{F} & \text{V} & \text{V} & \text{F} & \text{V} & \text{V} \\
\text{F} & \text{F} & \text{V} & \text{F} & \text{F} & \text{V}
\end{array}
$$
La disyunción $p \lor q$ es inclusiva, es decir, es verdadera también cuando $p$ y $q$ son ambas verdaderas. La implicación es falsa *solo si* la hipótesis es verdadera y la conclusión es falsa.
:::

:::formula{#doppia-implicazione titolo="Doble implicación"}
$$
p \Leftrightarrow q \equiv (p \Rightarrow q) \land (q \Rightarrow p)
$$
La doble implicación es verdadera cuando $p$ y $q$ tienen el mismo valor de verdad. El símbolo $\equiv$ indica que dos proposiciones tienen la misma tabla de verdad.
:::

:::formula{#leggi-di-de-morgan titolo="Leyes de De Morgan"}
$$
\lnot (p \land q) \equiv \lnot p \lor \lnot q, \qquad \lnot (p \lor q) \equiv \lnot p \land \lnot q
$$
La negación intercambia «y» con «o» y niega cada una de las partes. Por ejemplo, la negación de $x > 0 \land x < 5$ es $x \leq 0 \lor x \geq 5$.
:::

:::formula{#implicazione-e-contronominale titolo="Implicación, negación y contrarrecíproca"}
$$
\begin{gathered}
p \Rightarrow q \equiv \lnot p \lor q, \qquad \lnot (p \Rightarrow q) \equiv p \land \lnot q, \\[4pt]
p \Rightarrow q \equiv \lnot q \Rightarrow \lnot p .
\end{gathered}
$$
La contrarrecíproca $\lnot q \Rightarrow \lnot p$ es equivalente a la implicación original. La recíproca $q \Rightarrow p$ tiene una tabla de verdad distinta, por lo que puede ser falsa aunque $p \Rightarrow q$ sea verdadera.
:::

:::formula{#condizione-necessaria-sufficiente titolo="Condición necesaria y suficiente"}
$$
\begin{aligned}
p \Rightarrow q \quad &\iff \quad p \ \text{es suficiente para} \ q \ \text{y} \ q \ \text{es necesaria para} \ p \\
p \Leftrightarrow q \quad &\iff \quad p \ \text{es necesaria y suficiente para} \ q
\end{aligned}
$$
De la contrarrecíproca se deduce que, si la condición necesaria $q$ es falsa, entonces también $p$ es falsa. Por ejemplo, «$n$ es múltiplo de $4$» es suficiente para «$n$ es par», mientras que «$n$ es par» es necesaria para «$n$ es múltiplo de $4$».
:::

:::formula{#negazione-quantificatori titolo="Negación de los cuantificadores"}
$$
\begin{gathered}
\lnot \bigl( \forall x \in A : p(x) \bigr) \equiv \exists x \in A : \lnot p(x), \\[4pt]
\lnot \bigl( \exists x \in A : p(x) \bigr) \equiv \forall x \in A : \lnot p(x) .
\end{gathered}
$$
Con varios cuantificadores se intercambian todos, desde el más externo hasta el más interno, y al final se niega el predicado. Por ejemplo, la negación de $\forall x \ \exists y : y > x$ es $\exists x \ \forall y : y \leq x$. Basta un solo contraejemplo para que una proposición universal sea falsa.
:::

:::formula{#schemi-di-dimostrazione titolo="Métodos de demostración"}
$$
\begin{aligned}
&\text{directa:} && p \Rightarrow \dots \Rightarrow q \\
&\text{por contrarrecíproca:} && \lnot q \Rightarrow \lnot p \\
&\text{por reducción al absurdo:} && p \land \lnot q \Rightarrow \text{contradicción}
\end{aligned}
$$
Los tres métodos demuestran la misma implicación $p \Rightarrow q$. La demostración por reducción al absurdo se basa en la equivalencia $\lnot(p \Rightarrow q) \equiv p \land \lnot q$.
:::

## Potencias

Las definiciones y los ejemplos se encuentran en el capítulo [Potencias y raíces](/es/precorso/potenze-e-radici/teoria).

:::formula{#esponente-zero-e-negativo titolo="Exponente cero y exponente negativo"}
$$
a^0 = 1, \qquad a^{-n} = \frac{1}{a^n}, \qquad \left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^{n}
$$
Se cumplen para $a \neq 0$, $b \neq 0$ y $n$ natural. La expresión $0^0$ carece de significado. Por ejemplo, $2^{-3} = \dfrac{1}{8}$ y $\left(\dfrac{2}{3}\right)^{-1} = \dfrac{3}{2}$.
:::

:::formula{#segno-di-una-potenza titolo="Potencia de base negativa"}
$$
(-a)^n =
\begin{cases}
a^n & \text{si } n \text{ es par} \\
-a^n & \text{si } n \text{ es impar}
\end{cases}
$$
Se cumple para todo $a$ real y todo $n$ natural. La expresión $-2^4$ denota el opuesto de $2^4$, es decir, $-16$, mientras que $(-2)^4 = 16$.
:::

:::formula{#proprieta-delle-potenze titolo="Propiedades de las potencias"}
$$
\begin{gathered}
a^m \cdot a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}, \\[6pt]
a^n \cdot b^n = (ab)^n, \qquad \frac{a^n}{b^n} = \left(\frac{a}{b}\right)^n .
\end{gathered}
$$
Se cumplen para $a, b > 0$ y exponentes reales. Con bases negativas se cumplen para exponentes enteros, allí donde las potencias están definidas.
:::

:::attenzione
Las propiedades se refieren a productos y cocientes. Para una suma, en general, $(a + b)^n \neq a^n + b^n$ y $a^m + a^n \neq a^{m+n}$. Por ejemplo, $(3 + 4)^2 = 49$ y $3^2 + 4^2 = 25$. Del mismo modo, $2^2 + 2^3 = 12$ y $2^5 = 32$.
:::

:::formula{#potenza-esponente-razionale titolo="Potencia de exponente racional"}
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m}, \qquad a^{\frac{1}{n}} = \sqrt[n]{a}, \qquad a^{-\frac{m}{n}} = \frac{1}{\sqrt[n]{a^m}}
$$
Se cumplen para $a > 0$, $m$ entero y $n$ natural con $n \geq 2$. Con esta definición las propiedades de las potencias siguen cumpliéndose, por ejemplo, $\sqrt{2} \cdot \sqrt[3]{2} = 2^{\frac{1}{2} + \frac{1}{3}} = 2^{\frac{5}{6}}$.
:::

:::formula{#confronto-tra-potenze titolo="Comparación de potencias"}
$$
\begin{gathered}
x < y \iff a^x < a^y \qquad (a > 1), \\[4pt]
x < y \iff a^x > a^y \qquad (0 < a < 1), \\[4pt]
0 < a < b \implies a^x < b^x \qquad (x > 0).
\end{gathered}
$$
Con exponente $x < 0$ la tercera desigualdad se invierte. Las potencias con bases y exponentes distintos se comparan después de reescribirlas con la misma base o con el mismo exponente, por ejemplo, $2^{30} = 8^{10} < 9^{10} = 3^{20}$.
:::

## Raíces y racionalización

Las condiciones de existencia y los tres casos de racionalización se explican en el mismo capítulo [Potencias y raíces](/es/precorso/potenze-e-radici/teoria).

:::formula{#radice-n-esima titolo="Raíz n-ésima y condiciones de existencia"}
$$
\begin{gathered}
\sqrt[n]{a} = x \iff x^n = a \qquad (n \text{ impar},\ a \in \mathbb{R}), \\[6pt]
\sqrt[n]{a} = x \iff
\begin{cases}
x \geq 0 \\
x^n = a
\end{cases}
\qquad (n \text{ par},\ a \geq 0).
\end{gathered}
$$
Con índice par la raíz existe *solo si* el radicando es mayor o igual que cero, y su valor es mayor o igual que cero. Por ejemplo, $\sqrt{49} = 7$, mientras que la ecuación $x^2 = 49$ tiene las soluciones $x = \pm 7$. Con índice impar, $\sqrt[3]{-8} = -2$.
:::

:::formula{#proprieta-delle-radici titolo="Propiedades de las raíces"}
$$
\begin{gathered}
\sqrt[n]{ab} = \sqrt[n]{a}\,\sqrt[n]{b}, \qquad \sqrt[n]{\frac{a}{b}} = \frac{\sqrt[n]{a}}{\sqrt[n]{b}}, \\[6pt]
\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}, \qquad \sqrt[n]{a^k} = \left(\sqrt[n]{a}\right)^k .
\end{gathered}
$$
Se cumplen para $a \geq 0$ y $b \geq 0$ ($b > 0$ en el cociente), con índices $m, n \geq 2$ y exponente natural $k \geq 1$. Si los índices son impares, se cumplen para todos los $a$ y $b$ reales, con $b \neq 0$ en el cociente.
:::

:::formula{#proprieta-invariantiva titolo="Propiedad fundamental de los radicales y comparación de raíces"}
$$
\sqrt[n]{a^k} = \sqrt[np]{a^{kp}}, \qquad 0 \leq a < b \implies \sqrt[n]{a} < \sqrt[n]{b}
$$
Se cumplen para $a \geq 0$ y $p \geq 1$ natural. Las raíces de índices distintos se reducen a índice común, dado por el mínimo común múltiplo de los índices. Por ejemplo, $\sqrt{3} = \sqrt[6]{27}$ y $\sqrt[3]{5} = \sqrt[6]{25}$, por lo que $\sqrt{3} > \sqrt[3]{5}$.
:::

:::formula{#radice-di-un-quadrato titolo="Raíz de un cuadrado e introducción y extracción de factores del radical"}
$$
\sqrt{a^2} = |a|, \qquad \sqrt{a^2 b} = |a|\sqrt{b}, \qquad a\sqrt{b} = \sqrt{a^2 b} \quad (a \geq 0)
$$
La primera se cumple para todo $a$ real, y la segunda y la tercera para $b \geq 0$. Para $a < 0$ se tiene $a\sqrt{b} = -\sqrt{a^2 b}$, por ejemplo, $-2\sqrt{3} = -\sqrt{12}$. Con índice $n$ par, $\sqrt[n]{a^n} = |a|$. Con índice impar, $\sqrt[n]{a^n} = a$.
:::

:::formula{#radicali-simili titolo="Suma de radicales semejantes"}
$$
a\sqrt[n]{c} + b\sqrt[n]{c} = (a + b)\sqrt[n]{c}
$$
Se cumple para radicales con el mismo índice y el mismo radicando, con $c \geq 0$ si $n$ es par. Primero se extraen los factores del radical, por ejemplo, $\sqrt{12} + \sqrt{27} = 2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3}$.
:::

:::formula{#razionalizzazione titolo="Racionalización"}
$$
\begin{gathered}
\frac{1}{\sqrt{a}} = \frac{\sqrt{a}}{a}, \qquad
\frac{1}{\sqrt[n]{a^k}} = \frac{\sqrt[n]{a^{n-k}}}{a}, \\[6pt]
\frac{1}{\sqrt{a} \pm \sqrt{b}} = \frac{\sqrt{a} \mp \sqrt{b}}{a - b} .
\end{gathered}
$$
Se cumplen para $a > 0$, con $0 < k < n$ en la segunda y $b \geq 0$, $a \neq b$ en la tercera. La tercera multiplica por el binomio conjugado, puesto que $(\sqrt{a} + \sqrt{b})(\sqrt{a} - \sqrt{b}) = a - b$. Con un número en lugar de una raíz se tiene, por ejemplo, $\dfrac{1}{\sqrt{5} - 1} = \dfrac{\sqrt{5} + 1}{4}$.
:::

## Productos notables

Los desarrollos y su uso en la factorización se encuentran en el capítulo [Factorización, regla de Ruffini y división de polinomios](/es/precorso/polinomi/teoria).

:::formula{#quadrato-di-binomio titolo="Cuadrado de un binomio y de un trinomio"}
$$
\begin{gathered}
(A + B)^2 = A^2 + 2AB + B^2, \qquad (A - B)^2 = A^2 - 2AB + B^2, \\[6pt]
(A + B + C)^2 = A^2 + B^2 + C^2 + 2AB + 2AC + 2BC .
\end{gathered}
$$
Se cumplen para cualquier valor de $A$, $B$, $C$. Leídas de derecha a izquierda, factorizan un trinomio formado por dos cuadrados y el doble producto de las bases, por ejemplo, $x^2 - 10x + 25 = (x - 5)^2$.
:::

:::formula{#cubo-di-binomio titolo="Cubo de un binomio"}
$$
\begin{gathered}
(A + B)^3 = A^3 + 3A^2 B + 3AB^2 + B^3, \\[4pt]
(A - B)^3 = A^3 - 3A^2 B + 3AB^2 - B^3 .
\end{gathered}
$$
Se cumplen para cualquier valor de $A$ y $B$. Por ejemplo, $(x + 2)^3 = x^3 + 6x^2 + 12x + 8$.
:::

:::formula{#differenza-di-quadrati titolo="Diferencia de cuadrados"}
$$
A^2 - B^2 = (A - B)(A + B)
$$
Se cumple para cualquier valor de $A$ y $B$ y puede aplicarse varias veces seguidas, por ejemplo, $x^4 - 1 = (x^2 - 1)(x^2 + 1) = (x - 1)(x + 1)(x^2 + 1)$.
:::

:::formula{#somma-e-differenza-di-cubi titolo="Suma y diferencia de cubos"}
$$
\begin{gathered}
A^3 + B^3 = (A + B)(A^2 - AB + B^2), \\[4pt]
A^3 - B^3 = (A - B)(A^2 + AB + B^2) .
\end{gathered}
$$
Se cumplen para cualquier valor de $A$ y $B$. El segundo factor, un trinomio de segundo grado que no es un cuadrado perfecto, considerado como trinomio en $A$ tiene discriminante $-3B^2$, que es negativo para $B \neq 0$. Por tanto, no tiene raíces reales y la factorización termina.
:::

:::formula{#differenza-di-potenze titolo="Suma y diferencia de potencias"}
$$
\begin{gathered}
A^n - B^n = (A - B)\left(A^{n-1} + A^{n-2}B + \dots + AB^{n-2} + B^{n-1}\right), \\[6pt]
A^n + B^n = (A + B)\left(A^{n-1} - A^{n-2}B + \dots - AB^{n-2} + B^{n-1}\right).
\end{gathered}
$$
La primera se cumple para todo natural $n \geq 2$ y la segunda para $n$ *impar*. Para $n = 3$ se recuperan la diferencia y la suma de cubos.
:::

:::formula{#potenza-di-un-binomio titolo="Potencia de un binomio y triángulo de Tartaglia"}
$$
(A + B)^n = \sum_{k=0}^{n} \binom{n}{k} A^{n-k} B^{k}, \qquad \binom{n}{k} = \frac{n!}{k!\,(n-k)!}
$$
Se cumple para $n$ natural. Los coeficientes son las filas del triángulo de Tartaglia, por ejemplo, $(A + B)^4 = A^4 + 4A^3 B + 6A^2 B^2 + 4AB^3 + B^4$. En el desarrollo de $(A - B)^n$ los signos de los términos se alternan.
:::

:::formula{#trinomio-speciale titolo="Trinomio mónico de segundo grado"}
$$
x^2 + (a + b)\,x + a b = (x + a)(x + b)
$$
Se aplica cuando los dos números $a$ y $b$ pueden hallarse mentalmente. Por ejemplo, $x^2 - x - 12 = (x + 3)(x - 4)$, puesto que $3 + (-4) = -1$ y $3 \cdot (-4) = -12$.
:::

:::formula{#raccoglimento-totale-e-parziale titolo="Extracción de factor común y agrupación de términos"}
$$
\begin{gathered}
AB + AC = A\,(B + C), \\[4pt]
AC + AD + BC + BD = A\,(C + D) + B\,(C + D) = (A + B)(C + D) .
\end{gathered}
$$
La agrupación de términos se completa cuando los grupos dejan el mismo factor, por ejemplo, $x^3 + 2x^2 + 3x + 6 = x^2(x + 2) + 3(x + 2) = (x + 2)(x^2 + 3)$.
:::

:::attenzione
La suma de cuadrados $x^2 + k^2$ con $k \neq 0$ no se factoriza en factores lineales con coeficientes reales. Por ejemplo, $x^2 + 4 \geq 4$ para todo $x$, por lo que $x^2 + 4$ no tiene raíces reales.
:::

## División, regla de Ruffini y factorización

Los teoremas con sus demostraciones se encuentran en el capítulo [Factorización, regla de Ruffini y división de polinomios](/es/precorso/polinomi/teoria#divisione-tra-polinomi).

:::formula{#principio-di-identita titolo="Principio de identidad de polinomios"}
$$
a_n x^n + \dots + a_1 x + a_0 = b_n x^n + \dots + b_1 x + b_0 \ \ \forall x \in \mathbb{R}
\iff a_k = b_k \ \ \forall k
$$
Con este principio se determinan coeficientes desconocidos, por ejemplo, de $x^2 + bx + c = x^2 - 4x + 3$ se deduce que $b = -4$ y $c = 3$. En el producto de dos polinomios no nulos los grados se suman, es decir, $\deg(PQ) = \deg P + \deg Q$.
:::

:::formula{#divisione-con-resto titolo="División con resto"}
$$
\begin{cases}
A(x) = B(x)\,Q(x) + R(x) \\[4pt]
R(x) = 0 \ \text{ o bien } \ \deg R < \deg B
\end{cases}
$$
Para todo divisor $B$ no nulo, el cociente $Q$ y el resto $R$ existen y son únicos. Si $\deg A \geq \deg B$, el cociente tiene grado $\deg A - \deg B$. Si $R = 0$, el polinomio $B$ divide a $A$.
:::

:::formula{#teorema-del-resto-e-di-ruffini titolo="Teorema del resto y teorema de Ruffini"}
$$
\begin{gathered}
P(x) = (x - c)\,Q(x) + P(c), \\[4pt]
(x - c) \ \text{divide a} \ P(x) \iff P(c) = 0 .
\end{gathered}
$$
Por tanto, el resto de la división entre $x - c$ es $P(c)$ y se calcula sin efectuar la división. Para un divisor $ax - b$ con $a \neq 0$ el resto es $P\left(\dfrac{b}{a}\right)$.
:::

:::formula{#schema-di-ruffini titolo="Esquema de Ruffini"}
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6 \\
1 &  & 1 & -1 & -6 \\ \hline
 & 1 & -1 & -6 & 0
\end{array}
$$
En la primera fila se escriben los coeficientes en orden decreciente de grado, con $0$ en lugar de los grados que faltan. Cada número de la fila del resultado se multiplica por $c$ y se suma al coeficiente de la columna siguiente. El último número es el resto $P(c)$ y los demás son los coeficientes del cociente, de grado $\deg P - 1$. Aquí $x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 - x - 6)$.
:::

:::formula{#radici-razionali titolo="Raíces racionales de un polinomio"}
$$
P\left(\frac{p}{q}\right) = 0 \implies p \mid a_0 \ \text{ y } \ q \mid a_n
$$
Se cumple para $P(x) = a_n x^n + \dots + a_0$ con coeficientes enteros y $a_0 \neq 0$, y para $\dfrac{p}{q}$ irreducible. Por tanto, las raíces racionales se buscan entre un número finito de candidatos. Si $a_n = 1$, son enteros que dividen al término independiente.
:::

:::formula{#scomposizione-del-trinomio titolo="Factorización del trinomio de segundo grado"}
$$
ax^2 + bx + c = a\,(x - x_1)(x - x_2)
$$
Se cumple para $a \neq 0$ y $\Delta = b^2 - 4ac \geq 0$, con $x_1$ y $x_2$ las raíces del trinomio. Si $\Delta = 0$, se tiene $ax^2 + bx + c = a\,(x - x_1)^2$. Si $\Delta < 0$, el trinomio no se factoriza en factores lineales reales.
:::

:::formula{#molteplicita-di-una-radice titolo="Multiplicidad de una raíz"}
$$
P(x) = (x - c)^m\,Q(x), \qquad Q(c) \neq 0
$$
En este caso la raíz $c$ tiene multiplicidad $m \geq 1$. La gráfica de $P$ atraviesa el eje $x$ en $c$ si $m$ es impar y lo toca sin atravesarlo si $m$ es par.
:::

## Ecuaciones de primer y segundo grado

La demostración de la fórmula resolutiva se encuentra en el capítulo [Ecuaciones e inecuaciones polinómicas y racionales](/es/precorso/equazioni-polinomiali/teoria).

:::formula{#equazione-di-primo-grado titolo="Ecuación de primer grado"}
$$
ax + b = 0 \iff x = -\frac{b}{a}
$$
Se cumple para $a \neq 0$. Para $a = 0$, la ecuación no tiene soluciones si $b \neq 0$ y es una identidad si $b = 0$.
:::

:::formula{#formula-risolutiva titolo="Fórmula resolutiva"}
$$
ax^2 + bx + c = 0 \iff x = \frac{-b \pm \sqrt{\Delta}}{2a}, \qquad \Delta = b^2 - 4ac
$$
Se cumple para $a \neq 0$ y $\Delta \geq 0$. Para $\Delta > 0$ hay dos soluciones distintas, para $\Delta = 0$ hay una única raíz doble $x = -\dfrac{b}{2a}$ y para $\Delta < 0$ la ecuación **no tiene soluciones reales**.
:::

:::formula{#formula-ridotta titolo="Fórmula reducida"}
$$
x = \frac{-\frac{b}{2} \pm \sqrt{\frac{\Delta}{4}}}{a}, \qquad \frac{\Delta}{4} = \left(\frac{b}{2}\right)^2 - ac
$$
Se cumple para $a \neq 0$ y $\dfrac{\Delta}{4} \geq 0$. Es la fórmula resolutiva con el numerador y el denominador divididos entre $2$, y abrevia los cálculos cuando $b$ es par. Por ejemplo, $x^2 - 6x + 4 = 0$ tiene $\dfrac{\Delta}{4} = 9 - 4 = 5$, por lo que $x = 3 \pm \sqrt{5}$.
:::

:::formula{#equazioni-incomplete titolo="Ecuaciones de segundo grado incompletas"}
$$
\begin{gathered}
ax^2 + bx = 0 \iff x = 0 \ \vee \ x = -\frac{b}{a}, \\[6pt]
ax^2 + c = 0 \iff x = \pm\sqrt{-\frac{c}{a}} .
\end{gathered}
$$
Se cumplen para $a \neq 0$. La segunda tiene soluciones reales *solo si* $-\dfrac{c}{a} \geq 0$. Para $-\dfrac{c}{a} < 0$ no tiene soluciones.
:::

:::formula{#somma-e-prodotto-delle-radici titolo="Suma y producto de las raíces"}
$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}
$$
Se cumplen para $a \neq 0$ y $\Delta \geq 0$, con $x_1$ y $x_2$ las raíces de $ax^2 + bx + c = 0$. En consecuencia, los dos números de suma $s$ y producto $p$ son las soluciones de $x^2 - sx + p = 0$.
:::

:::formula{#legge-di-annullamento-del-prodotto titolo="Ley del producto nulo"}
$$
A \cdot B = 0 \iff A = 0 \ \vee \ B = 0
$$
Una ecuación $P(x) = 0$ de grado mayor que dos se resuelve factorizando $P$ e igualando a cero cada factor. Un polinomio de grado $n$ tiene como máximo $n$ raíces reales.
:::

:::formula{#equazioni-biquadratiche titolo="Ecuaciones bicuadradas y trinomias"}
$$
ax^4 + bx^2 + c = 0 \quad \xrightarrow{\ t \, = \, x^2\ } \quad at^2 + bt + c = 0
$$
Cada solución $t > 0$ da $x = \pm\sqrt{t}$, la solución $t = 0$ da $x = 0$ y las soluciones $t < 0$ se descartan. Del mismo modo, la ecuación $ax^{2n} + bx^n + c = 0$ se resuelve con la sustitución $t = x^n$.
:::

## Inecuaciones polinómicas y racionales

Los ejemplos con la tabla de signos se encuentran en el capítulo [Ecuaciones e inecuaciones polinómicas y racionales](/es/precorso/equazioni-polinomiali/teoria#tabella-dei-segni).

:::formula{#principi-di-equivalenza titolo="Principios de equivalencia de las inecuaciones"}
$$
\begin{gathered}
A < B \iff A + C < B + C, \\[4pt]
A < B \iff AC < BC \quad (C > 0), \qquad A < B \iff AC > BC \quad (C < 0).
\end{gathered}
$$
Al multiplicar ambos miembros por una cantidad negativa, el sentido de la desigualdad se invierte. Por ejemplo, de $-2x > -4$ se deduce que $x < 2$.
:::

:::formula{#segno-del-trinomio titolo="Signo del trinomio de segundo grado"}
$$
\begin{aligned}
\Delta > 0 &\implies ax^2 + bx + c > 0 \ \text{ para } x < x_1 \vee x > x_2 \\
\Delta = 0 &\implies ax^2 + bx + c > 0 \ \text{ para } x \neq x_0 \\
\Delta < 0 &\implies ax^2 + bx + c > 0 \ \text{ para todo } x
\end{aligned}
$$
Se cumplen para $a > 0$, con $x_1 < x_2$ las raíces del trinomio y $x_0$ la raíz doble. Para $x_1 < x < x_2$ el trinomio es negativo. Para $a < 0$ los signos son los opuestos, y como alternativa se multiplica por $-1$ invirtiendo el sentido de la desigualdad.
:::

:::formula{#segno-prodotto-quoziente titolo="Signo de un producto y de un cociente"}
$$
\operatorname{signo}\left(\frac{N(x)}{D(x)}\right) = \operatorname{signo}\bigl(N(x)\,D(x)\bigr) \qquad (D(x) \neq 0)
$$
Un producto es positivo donde el número de factores negativos es par y negativo donde es impar. En la tabla de signos cada factor ocupa una fila. Un factor $(x - c)^m$ con $m$ par es positivo para $x \neq c$, y con $m$ impar tiene el signo de $x - c$.
:::

:::formula{#equazioni-fratte titolo="Ecuaciones racionales"}
$$
\frac{N(x)}{D(x)} = 0 \iff
\begin{cases}
N(x) = 0 \\
D(x) \neq 0
\end{cases}
$$
Las condiciones de existencia $D(x) \neq 0$ se escriben para todos los denominadores de la ecuación original, antes de reducir a común denominador. Las soluciones de $N(x) = 0$ que anulan un denominador se descartan.
:::

:::formula{#disequazioni-fratte titolo="Inecuaciones racionales"}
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
Los ceros del denominador se excluyen sea cual sea el signo de la desigualdad. Con $\geq$ y $\leq$ los ceros del numerador se incluyen.
:::

:::attenzione
Multiplicar ambos miembros por un denominador presupone conocer su signo, que depende de $x$. De $\dfrac{1}{x} < 1$ no se deduce que $1 < x$, puesto que $x = -1$ satisface la primera desigualdad y no la segunda. Las soluciones de $\dfrac{1}{x} < 1$ son $x < 0 \ \vee \ x > 1$.
:::

:::formula{#sistemi-di-disequazioni titolo="Sistemas de inecuaciones"}
$$
\begin{cases}
A(x) > 0 \\
B(x) > 0
\end{cases}
\iff x \in S_A \cap S_B
$$
Aquí $S_A$ y $S_B$ son los conjuntos de soluciones de cada inecuación. Por tanto, las soluciones del sistema son los intervalos comunes a todas las inecuaciones.
:::

## Valor absoluto

Todos los métodos de resolución se deducen de la definición por casos, como se muestra en el capítulo [Ecuaciones e inecuaciones con valor absoluto](/es/precorso/valore-assoluto/teoria).

:::formula{#definizione-valore-assoluto titolo="Valor absoluto y distancia"}
$$
|x| =
\begin{cases}
x & \text{si } x \geq 0 \\
-x & \text{si } x < 0
\end{cases}
$$
El valor absoluto es siempre mayor o igual que cero y vale cero *solo si* $x = 0$. El número $|x - c|$ es la distancia entre $x$ y $c$ en la recta real. Para una expresión $A$ se tiene $|A| = A$ donde $A \geq 0$ y $|A| = -A$ donde $A < 0$.
:::

:::formula{#proprieta-del-valore-assoluto titolo="Propiedades del valor absoluto"}
$$
\begin{gathered}
|ab| = |a|\,|b|, \qquad \left|\frac{a}{b}\right| = \frac{|a|}{|b|}, \qquad |-a| = |a|, \\[6pt]
|a|^2 = a^2, \qquad \sqrt{a^2} = |a|, \qquad |a + b| \leq |a| + |b| .
\end{gathered}
$$
Se cumplen para todos los $a, b$ reales, con $b \neq 0$ en el cociente. La última es la **desigualdad triangular**, y la igualdad se da si y solo si $ab \geq 0$.
:::

:::formula{#equazione-modulo-uguale-k titolo="Ecuación |A| = k"}
$$
|A| = k \iff A = k \ \vee \ A = -k \qquad (k > 0)
$$
Para $k = 0$ la ecuación equivale a $A = 0$. Para $k < 0$ no tiene soluciones, porque $|A| \geq 0$.
:::

:::formula{#equazione-due-moduli titolo="Ecuación |A| = |B|"}
$$
|A| = |B| \iff A = B \ \vee \ A = -B
$$
La fórmula se cumple sin condiciones adicionales, porque ambos miembros son mayores o iguales que cero.
:::

:::formula{#equazione-modulo-uguale-espressione titolo="Ecuación |A| = B"}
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
El primer miembro no es negativo, por lo que la ecuación impone la condición $B \geq 0$. Las soluciones que no la satisfacen se descartan.
:::

:::formula{#disequazione-modulo-minore titolo="Inecuaciones |A| < k y |A| ≤ k"}
$$
|A| < k \iff -k < A < k, \qquad |A| \leq k \iff -k \leq A \leq k
$$
Se cumplen para $k > 0$. Para $k \leq 0$ la inecuación $|A| < k$ no tiene soluciones, y la inecuación $|A| \leq 0$ equivale a $A = 0$.
:::

:::formula{#disequazione-modulo-maggiore titolo="Inecuaciones |A| > k y |A| ≥ k"}
$$
|A| > k \iff A < -k \ \vee \ A > k, \qquad |A| \geq k \iff A \leq -k \ \vee \ A \geq k
$$
Se cumplen para $k > 0$. Para $k = 0$ se tiene $|A| > 0 \iff A \neq 0$. Para $k < 0$ la inecuación $|A| > k$ se cumple en todo el dominio de $A$, y lo mismo ocurre con $|A| \geq k$ para $k \leq 0$.
:::

:::formula{#disequazione-modulo-espressione titolo="Inecuaciones |A| < B y |A| > B"}
$$
|A| < B \iff
\begin{cases}
A < B \\
A > -B
\end{cases}
\qquad
|A| > B \iff A > B \ \vee \ A < -B
$$
Las dos formas se cumplen sea cual sea el signo de $B$, porque el sistema de la izquierda implica por sí solo $B > 0$ y la unión de la derecha incluye los puntos con $B < 0$. Con $\leq$ y $\geq$ las formas son las mismas, con desigualdades no estrictas.
:::

:::formula{#disequazione-tra-moduli titolo="Inecuación |A| < |B|"}
$$
|A| < |B| \iff A^2 < B^2 \iff (A - B)(A + B) < 0
$$
Se cumple porque ambos miembros son mayores o iguales que cero, por lo que la comparación entre los valores absolutos equivale a la comparación entre los cuadrados.
:::

:::formula{#studio-per-zone titolo="Varios valores absolutos: estudio por intervalos"}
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
Los argumentos de $|x| + |x - 2| = 4$ se anulan en $0$ y en $2$, que dividen la recta en tres intervalos. En cada intervalo cada valor absoluto se escribe sin barras según el signo de su argumento. Las soluciones son la unión de los resultados de los intervalos, aquí $x = -1$ y $x = 3$.
:::

## Ecuaciones e inecuaciones con radicales

El motivo de cada condición se explica en el capítulo [Ecuaciones e inecuaciones irracionales](/es/precorso/irrazionali/teoria).

:::formula{#equazione-radice-uguale-espressione titolo="Ecuación √A = B"}
$$
\sqrt{A} = B \iff
\begin{cases}
B \geq 0 \\
A = B^2
\end{cases}
$$
La condición de existencia $A \geq 0$ se deduce de $A = B^2$. Sin la condición $B \geq 0$, elevar al cuadrado introduce soluciones extrañas. De $\sqrt{x} = x - 2$ se obtiene $x^2 - 5x + 4 = 0$, pero la raíz $x = 1$ da $x - 2 = -1 < 0$, por lo que la única solución es $x = 4$.
:::

:::formula{#equazione-due-radici titolo="Ecuación √A = √B"}
$$
\sqrt{A} = \sqrt{B} \iff
\begin{cases}
A \geq 0 \\
A = B
\end{cases}
$$
La condición $B \geq 0$ se deduce de $A = B$ y $A \geq 0$. En lugar de $A \geq 0$ puede imponerse $B \geq 0$, eligiendo el radicando más sencillo.
:::

:::formula{#disequazione-radice-minore titolo="Inecuaciones √A < B y √A ≤ B"}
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
La primera condición es la existencia de la raíz y la segunda se deduce de $\sqrt{A} \geq 0$. Con ambos miembros mayores o iguales que cero, elevar al cuadrado conserva el sentido de la desigualdad.
:::

:::formula{#disequazione-radice-maggiore titolo="Inecuaciones √A > B y √A ≥ B"}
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
Donde $B < 0$ basta con que la raíz exista. En el segundo sistema la condición $A \geq 0$ se deduce de $A > B^2$. Para $\sqrt{A} \geq B$ el segundo sistema pasa a ser $B \geq 0$, $A \geq B^2$.
:::

:::formula{#disequazione-tra-radici titolo="Inecuación √A < √B"}
$$
\sqrt{A} < \sqrt{B} \iff
\begin{cases}
A \geq 0 \\
A < B
\end{cases}
$$
La condición de existencia $B \geq 0$ se deduce de $0 \leq A < B$.
:::

:::formula{#radici-di-indice-dispari titolo="Raíces de índice impar"}
$$
\begin{gathered}
\sqrt[3]{A} = B \iff A = B^3, \\[4pt]
\sqrt[3]{A} < B \iff A < B^3, \qquad \sqrt[3]{A} > B \iff A > B^3 .
\end{gathered}
$$
Se cumplen sin condiciones de existencia y sin distinguir casos según el signo de los dos miembros, porque $y = x^3$ es estrictamente creciente en todo $\mathbb{R}$. Lo mismo vale para todo índice $n$ impar, con $B^n$ en lugar de $B^3$.
:::

## Logaritmos

Las propiedades y los métodos de resolución se explican en el capítulo [Ecuaciones e inecuaciones logarítmicas](/es/precorso/logaritmiche/teoria).

:::formula{#definizione-di-logaritmo titolo="Definición de logaritmo"}
$$
\log_a b = c \iff a^c = b
$$
Se cumple para $a > 0$, $a \neq 1$ y $b > 0$. El logaritmo existe *solo* para argumentos positivos, porque $a^c > 0$ para todo $c$. El logaritmo en base $e$ se denota por $\ln$.
:::

:::formula{#identita-dei-logaritmi titolo="Identidades y valores notables"}
$$
\log_a 1 = 0, \qquad \log_a a = 1, \qquad \log_a (a^x) = x, \qquad a^{\log_a x} = x
$$
Se cumplen para $a > 0$, $a \neq 1$, la tercera para todo $x$ real y la cuarta para $x > 0$. Con la tercera se escribe un número como logaritmo, por ejemplo, $2 = \log_3 9$.
:::

:::formula{#proprieta-dei-logaritmi titolo="Propiedades de los logaritmos"}
$$
\begin{gathered}
\log_a (xy) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y, \\[6pt]
\log_a (x^p) = p \log_a x .
\end{gathered}
$$
Se cumplen para $a > 0$, $a \neq 1$, $x > 0$, $y > 0$ y $p$ real. Si la incógnita aparece en los argumentos, las condiciones de existencia se escriben antes de aplicarlas.
:::

:::formula{#logaritmo-di-una-potenza-pari titolo="Logaritmo de una potencia par"}
$$
\log_a (x^2) = 2 \log_a |x|
$$
Se cumple para $x \neq 0$. La igualdad $\log_a (x^2) = 2 \log_a x$ se cumple *solo* para $x > 0$, por lo que, aplicada a una ecuación, puede restringir su dominio.
:::

:::formula{#cambio-di-base titolo="Cambio de base"}
$$
\log_a x = \frac{\log_b x}{\log_b a}, \qquad \log_a b = \frac{1}{\log_b a}, \qquad \log_{a^k} x = \frac{1}{k} \log_a x
$$
Se cumplen para $a, b > 0$ distintos de $1$, $x > 0$ y $k \neq 0$. Para $k = -1$ se obtiene $\log_{\frac{1}{a}} x = -\log_a x$. Por ejemplo, $\log_4 8 = \dfrac{\log_2 8}{\log_2 4} = \dfrac{3}{2}$.
:::

:::formula{#funzione-logaritmica titolo="Función logarítmica"}
$$
y = \log_a x, \qquad x > 0
$$
Para $a > 1$ es estrictamente creciente y para $0 < a < 1$ es estrictamente decreciente. La gráfica pasa por $(1, 0)$ y tiene la recta $x = 0$ como asíntota vertical. Para $a > 1$ el logaritmo es negativo para $0 < x < 1$ y positivo para $x > 1$.
:::

:::attenzione
Las propiedades de los logaritmos se refieren a productos, cocientes y potencias. En general, $\log_a (x + y) \neq \log_a x + \log_a y$ y $(\log_a x)^2 \neq \log_a (x^2)$. Por ejemplo, $\log_2 (4 + 4) = 3$ y $\log_2 4 + \log_2 4 = 4$. Además, $(\log_2 8)^2 = 9$ y $\log_2 64 = 6$.
:::

:::formula{#equazione-logaritmi-stessa-base titolo="Ecuación logₐ A = logₐ B"}
$$
\log_a A = \log_a B \iff
\begin{cases}
A = B \\
A > 0
\end{cases}
$$
Se cumple para $a > 0$, $a \neq 1$, porque la función logarítmica es inyectiva. La condición $B > 0$ se deduce de $A = B$ y $A > 0$. Si la ecuación se obtiene aplicando las propiedades de los logaritmos a varios logaritmos, las condiciones de existencia se escriben para todos los logaritmos de la ecuación original.
:::

:::formula{#logaritmo-uguale-a-un-numero titolo="Ecuación logₐ A = k"}
$$
\log_a A = k \iff A = a^k
$$
Se cumple para $a > 0$, $a \neq 1$ y $k$ real. La condición $A > 0$ se satisface, porque $a^k > 0$.
:::

:::formula{#sostituzione-logaritmica titolo="Método de sustitución"}
$$
t = \log_a x \iff x = a^t
$$
Se cumple para $a > 0$, $a \neq 1$ y $x > 0$. La sustitución transforma una ecuación en $\log_a x$ y $(\log_a x)^2$ en una ecuación algebraica en $t$. Todo valor real de $t$ es aceptable y da la solución $x = a^t$.
:::

:::formula{#disequazioni-logaritmiche titolo="Inecuación logₐ A > logₐ B"}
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
Con base mayor que $1$ el sentido de la desigualdad se conserva y con base entre $0$ y $1$ se invierte. En cada sistema la condición de existencia se refiere al argumento menor, porque la positividad del otro se deduce de la desigualdad. Con $\geq$, $<$, $\leq$ la regla es la misma.
:::

:::formula{#disequazione-logaritmo-numero titolo="Inecuación logₐ A > k"}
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
Para $\log_a A < k$ los dos casos se intercambian, por lo que la inecuación equivale a $0 < A < a^k$ si $a > 1$ y a $A > a^k$ si $0 < a < 1$.
:::

## Ecuaciones e inecuaciones exponenciales

Los ejemplos con las dos bases y con la sustitución se encuentran en el capítulo [Ecuaciones e inecuaciones exponenciales](/es/precorso/esponenziali/teoria).

:::formula{#funzione-esponenziale titolo="Función exponencial"}
$$
y = a^x, \qquad a^x > 0 \ \text{ para todo } x \in \mathbb{R}
$$
Se cumple para $a > 0$, $a \neq 1$. La gráfica pasa por $(0, 1)$ y tiene la asíntota horizontal $y = 0$. La función es estrictamente creciente para $a > 1$ y estrictamente decreciente para $0 < a < 1$. Además, se cumple $\left(\dfrac{1}{a}\right)^x = a^{-x}$.
:::

:::formula{#equazione-stessa-base titolo="Ecuación con la misma base"}
$$
a^A = a^B \iff A = B
$$
Se cumple para $a > 0$, $a \neq 1$, porque la función exponencial es inyectiva. Ambos miembros se reescriben como potencias de la misma base, por ejemplo, $8^x = 2^{3x}$ y $\dfrac{1}{9} = 3^{-2}$.
:::

:::formula{#esponenziale-uguale-a-un-numero titolo="Ecuación con segundo miembro constante"}
$$
a^A = k \iff A = \log_a k
$$
Se cumple para $a > 0$, $a \neq 1$ y $k > 0$. Para $k \leq 0$ la ecuación no tiene soluciones, porque $a^A > 0$.
:::

:::formula{#equazione-basi-diverse titolo="Ecuación con bases distintas"}
$$
a^A = b^B \iff A \log_c a = B \log_c b
$$
Se cumple para $a, b > 0$ y para toda base $c > 0$ con $c \neq 1$. Se obtiene aplicando $\log_c$ a ambos miembros, que son positivos. Por ejemplo, $2^x = 3^{x-1}$ equivale a $x \ln 2 = (x - 1) \ln 3$, por lo que $x = \dfrac{\ln 3}{\ln 3 - \ln 2}$.
:::

:::formula{#sostituzione-esponenziale titolo="Método de sustitución"}
$$
t = a^x, \ t > 0 \qquad \Longrightarrow \qquad a^{2x} = t^2, \qquad a^{x+k} = a^k\, t, \qquad a^{-x} = \frac{1}{t}
$$
Se cumple para $a > 0$, $a \neq 1$. Las soluciones en $t$ con $t \leq 0$ se descartan, y de cada $t > 0$ se obtiene $x = \log_a t$. En las inecuaciones el conjunto de soluciones en $t$ se interseca con $t > 0$ antes de volver a la variable $x$.
:::

:::formula{#disequazioni-esponenziali titolo="Inecuaciones con la misma base"}
$$
\begin{gathered}
a^A > a^B \iff A > B \quad (a > 1), \\[4pt]
a^A > a^B \iff A < B \quad (0 < a < 1).
\end{gathered}
$$
Con base mayor que $1$ el sentido de la desigualdad se conserva y con base entre $0$ y $1$ se invierte. Lo mismo vale con $\geq$, $<$, $\leq$. Para $k > 0$ se escribe $k = a^{\log_a k}$, por lo que, por ejemplo, si $a > 1$, la inecuación $a^A > k$ equivale a $A > \log_a k$.
:::

:::formula{#esponenziale-secondo-membro-negativo titolo="Inecuaciones con segundo miembro negativo o nulo"}
$$
a^A > k \ \text{ en todo el dominio de } A, \qquad a^A < k \ \text{ nunca}
$$
Se cumplen para $a > 0$ y $k \leq 0$, porque $a^A > 0$. Del mismo modo, $a^A \geq k$ se cumple siempre y $a^A \leq k$ no tiene soluciones.
:::

## Valores notables y ángulos asociados

La circunferencia goniométrica y sus simetrías se describen en el capítulo [Ecuaciones e inecuaciones trigonométricas](/es/precorso/goniometriche/teoria).

:::formula{#gradi-e-radianti titolo="Grados y radianes"}
$$
\frac{x}{\pi} = \frac{\alpha}{180^\circ}
$$
Aquí $x$ es la medida en radianes y $\alpha$ la medida en grados del mismo ángulo. Por ejemplo, $30^\circ$, $45^\circ$, $60^\circ$, $90^\circ$ corresponden a $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$.
:::

:::formula{#seno-coseno-tangente titolo="Seno, coseno y tangente"}
$$
\cos x = x_P, \qquad \sin x = y_P, \qquad \tan x = \frac{\sin x}{\cos x}
$$
$P$ es el punto de la circunferencia goniométrica determinado por el ángulo $x$, por lo que $-1 \leq \sin x \leq 1$ y $-1 \leq \cos x \leq 1$. La tangente está definida para $x \neq \dfrac{\pi}{2} + n\pi$ y la cotangente $\cot x = \dfrac{\cos x}{\sin x}$ para $x \neq n\pi$, con $n \in \mathbb{Z}$.
:::

:::formula{#periodicita titolo="Periodicidad"}
$$
\sin(x + 2n\pi) = \sin x, \qquad \cos(x + 2n\pi) = \cos x, \qquad \tan(x + n\pi) = \tan x
$$
Se cumplen para todo $n \in \mathbb{Z}$, la tercera donde la tangente está definida. El seno y el coseno tienen período $2\pi$ y la tangente tiene período $\pi$. Para $k \neq 0$ las funciones $\sin(kx)$ y $\cos(kx)$ tienen período $\dfrac{2\pi}{|k|}$.
:::

:::formula{#valori-notevoli titolo="Valores notables del seno y del coseno"}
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

Los ángulos del tercer y del cuarto cuadrante se reducen a estos mediante los ángulos asociados, por ejemplo, $\sin\dfrac{7\pi}{6} = -\sin\dfrac{\pi}{6} = -\dfrac{1}{2}$.
:::

:::formula{#valori-notevoli-tangente titolo="Valores notables de la tangente"}
| $x$ | $\tan x$ |
|---|---|
| $0$ | $0$ |
| $\dfrac{\pi}{6}$ | $\dfrac{\sqrt{3}}{3}$ |
| $\dfrac{\pi}{4}$ | $1$ |
| $\dfrac{\pi}{3}$ | $\sqrt{3}$ |
| $\dfrac{\pi}{2}$ | no definida |

En los demás cuadrantes los valores se obtienen a partir del período $\pi$ y de $\tan(-x) = -\tan x$, por ejemplo, $\tan\dfrac{3\pi}{4} = \tan\left(-\dfrac{\pi}{4}\right) = -1$.
:::

:::formula{#identita-fondamentale titolo="Identidad fundamental y relaciones entre las funciones"}
$$
\begin{gathered}
\sin^2 x + \cos^2 x = 1, \qquad 1 + \tan^2 x = \frac{1}{\cos^2 x}, \\[6pt]
\cos^2 x = \frac{1}{1 + \tan^2 x}, \qquad \sin^2 x = \frac{\tan^2 x}{1 + \tan^2 x} .
\end{gathered}
$$
La primera se cumple para todo $x$ real y las demás para $\cos x \neq 0$. Dado $\sin x$, se tiene $\cos x = \pm\sqrt{1 - \sin^2 x}$, con el signo determinado por el cuadrante del ángulo.
:::

:::formula{#angoli-associati titolo="Ángulos opuestos, suplementarios y conjugados, y ángulos que difieren en π"}
$$
\begin{aligned}
\sin(-x) &= -\sin x, & \cos(-x) &= \cos x \\
\sin(\pi - x) &= \sin x, & \cos(\pi - x) &= -\cos x \\
\sin(\pi + x) &= -\sin x, & \cos(\pi + x) &= -\cos x \\
\sin(2\pi - x) &= -\sin x, & \cos(2\pi - x) &= \cos x
\end{aligned}
$$
Se cumplen para todo $x$ real. Por tanto, el seno y la tangente son funciones impares y el coseno es par. Para la tangente, donde está definida, $\tan(-x) = \tan(\pi - x) = \tan(2\pi - x) = -\tan x$ y $\tan(\pi + x) = \tan x$.
:::

:::formula{#angoli-complementari titolo="Ángulos complementarios y ángulos que difieren en π/2"}
$$
\begin{aligned}
\sin\left(\frac{\pi}{2} - x\right) &= \cos x, & \cos\left(\frac{\pi}{2} - x\right) &= \sin x \\[4pt]
\sin\left(\frac{\pi}{2} + x\right) &= \cos x, & \cos\left(\frac{\pi}{2} + x\right) &= -\sin x \\[4pt]
\sin\left(\frac{3\pi}{2} - x\right) &= -\cos x, & \cos\left(\frac{3\pi}{2} - x\right) &= -\sin x \\[4pt]
\sin\left(\frac{3\pi}{2} + x\right) &= -\cos x, & \cos\left(\frac{3\pi}{2} + x\right) &= \sin x
\end{aligned}
$$
Se cumplen para todo $x$ real. Donde ambos miembros están definidos, $\tan\left(\dfrac{\pi}{2} - x\right) = \dfrac{1}{\tan x}$ y $\tan\left(\dfrac{\pi}{2} + x\right) = -\dfrac{1}{\tan x}$.
:::

## Fórmulas trigonométricas

Las fórmulas de adición y del ángulo doble se enuncian en el capítulo [Ecuaciones e inecuaciones trigonométricas](/es/precorso/goniometriche/teoria#formule-di-addizione). Las demás se deducen de ellas.

:::formula{#formule-di-addizione titolo="Fórmulas de adición y sustracción"}
$$
\begin{gathered}
\sin(a \pm b) = \sin a \cos b \pm \cos a \sin b, \\[4pt]
\cos(a \pm b) = \cos a \cos b \mp \sin a \sin b, \\[4pt]
\tan(a \pm b) = \frac{\tan a \pm \tan b}{1 \mp \tan a \tan b} .
\end{gathered}
$$
Las dos primeras se cumplen para todos los $a, b$ reales y la tercera donde $\tan a$, $\tan b$ y $\tan(a \pm b)$ están definidas. Por ejemplo, $\cos\dfrac{\pi}{12} = \cos\left(\dfrac{\pi}{3} - \dfrac{\pi}{4}\right) = \dfrac{\sqrt{2} + \sqrt{6}}{4}$.
:::

:::formula{#formule-di-duplicazione titolo="Fórmulas del ángulo doble"}
$$
\begin{gathered}
\sin 2x = 2 \sin x \cos x, \\[4pt]
\cos 2x = \cos^2 x - \sin^2 x = 1 - 2\sin^2 x = 2\cos^2 x - 1, \\[4pt]
\tan 2x = \frac{2 \tan x}{1 - \tan^2 x} .
\end{gathered}
$$
Las dos primeras se cumplen para todo $x$ real y la tercera donde $\tan x$ y $\tan 2x$ están definidas. Con la forma adecuada de $\cos 2x$, una ecuación que contiene $\cos 2x$ y $\sin x$, o bien $\cos 2x$ y $\cos x$, se convierte en una ecuación de segundo grado en una sola función.
:::

:::formula{#formule-di-triplicazione titolo="Fórmulas del ángulo triple"}
$$
\sin 3x = 3 \sin x - 4 \sin^3 x, \qquad \cos 3x = 4 \cos^3 x - 3 \cos x
$$
Se cumplen para todo $x$ real y se obtienen escribiendo $3x = 2x + x$ y aplicando las fórmulas de adición y del ángulo doble.
:::

:::formula{#abbassamento-di-grado titolo="Fórmulas de reducción del grado"}
$$
\sin^2 x = \frac{1 - \cos 2x}{2}, \qquad \cos^2 x = \frac{1 + \cos 2x}{2}, \qquad \sin x \cos x = \frac{\sin 2x}{2}
$$
Se cumplen para todo $x$ real y se deducen de las fórmulas del ángulo doble. Transforman una expresión de segundo grado en seno y coseno en una expresión lineal en $\sin 2x$ y $\cos 2x$.
:::

:::formula{#formule-di-bisezione titolo="Fórmulas del ángulo mitad"}
$$
\begin{gathered}
\sin\frac{x}{2} = \pm\sqrt{\frac{1 - \cos x}{2}}, \qquad \cos\frac{x}{2} = \pm\sqrt{\frac{1 + \cos x}{2}}, \\[6pt]
\tan\frac{x}{2} = \frac{\sin x}{1 + \cos x} = \frac{1 - \cos x}{\sin x} .
\end{gathered}
$$
En las dos primeras el signo es el de la función en el cuadrante en el que se encuentra $\dfrac{x}{2}$. Las dos expresiones de $\tan\dfrac{x}{2}$ se cumplen, respectivamente, para $\cos x \neq -1$ y para $\sin x \neq 0$.
:::

:::formula{#formule-parametriche titolo="Fórmulas paramétricas"}
$$
\begin{gathered}
\sin x = \frac{2t}{1 + t^2}, \qquad \cos x = \frac{1 - t^2}{1 + t^2}, \qquad \tan x = \frac{2t}{1 - t^2}, \\[6pt]
t = \tan\frac{x}{2} .
\end{gathered}
$$
Se cumplen para $x \neq \pi + 2n\pi$, donde $\tan\dfrac{x}{2}$ está definida, y la tercera requiere además $t \neq \pm 1$. Con esta sustitución la ecuación $a \sin x + b \cos x = c$ se convierte en una ecuación de segundo grado en $t$. Los ángulos $x = \pi + 2n\pi$ se comprueban aparte en la ecuación original.
:::

:::formula{#formule-di-prostaferesi titolo="Fórmulas de transformación de sumas en productos"}
$$
\begin{aligned}
\sin p + \sin q &= 2 \sin\frac{p + q}{2} \cos\frac{p - q}{2} \\[4pt]
\sin p - \sin q &= 2 \cos\frac{p + q}{2} \sin\frac{p - q}{2} \\[4pt]
\cos p + \cos q &= 2 \cos\frac{p + q}{2} \cos\frac{p - q}{2} \\[4pt]
\cos p - \cos q &= -2 \sin\frac{p + q}{2} \sin\frac{p - q}{2}
\end{aligned}
$$
Se cumplen para todos los $p, q$ reales. Transforman una suma en un producto, al que se aplica la ley del producto nulo.
:::

:::formula{#formule-di-werner titolo="Fórmulas de transformación de productos en sumas"}
$$
\begin{aligned}
\sin a \sin b &= \frac{\cos(a - b) - \cos(a + b)}{2} \\[4pt]
\cos a \cos b &= \frac{\cos(a - b) + \cos(a + b)}{2} \\[4pt]
\sin a \cos b &= \frac{\sin(a + b) + \sin(a - b)}{2}
\end{aligned}
$$
Se cumplen para todos los $a, b$ reales y transforman un producto en una suma.
:::

## Ecuaciones e inecuaciones trigonométricas

Los métodos de resolución, con un ejemplo para cada tipo de ecuación, se encuentran en el capítulo [Ecuaciones e inecuaciones trigonométricas](/es/precorso/goniometriche/teoria#equazioni-elementari).

:::formula{#equazioni-elementari titolo="Ecuaciones elementales"}
$$
\begin{aligned}
\sin x = k &\iff x = \alpha + 2n\pi \ \vee \ x = \pi - \alpha + 2n\pi \\
\cos x = k &\iff x = \alpha + 2n\pi \ \vee \ x = -\alpha + 2n\pi \\
\tan x = k &\iff x = \alpha + n\pi
\end{aligned}
$$
En cada fila $\alpha$ es un ángulo con $\sin\alpha = k$, $\cos\alpha = k$, $\tan\alpha = k$ respectivamente, y $n \in \mathbb{Z}$. Las dos primeras se cumplen para $|k| \leq 1$, y para $|k| > 1$ las ecuaciones no tienen soluciones. La tercera se cumple para todo $k$ real.
:::

:::formula{#arcoseno-arcocoseno-arcotangente titolo="Arcoseno, arcocoseno y arcotangente"}
$$
\begin{aligned}
\alpha = \arcsin k &\in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \\[4pt]
\alpha = \arccos k &\in [0, \pi] \\[4pt]
\alpha = \arctan k &\in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)
\end{aligned}
$$
Son los ángulos que se usan como $\alpha$ cuando $k$ no es un valor notable. Los dos primeros existen para $|k| \leq 1$ y la arcotangente para todo $k$ real. Por ejemplo, las soluciones de $\tan x = 2$ son $x = \arctan 2 + n\pi$.
:::

:::formula{#casi-particolari titolo="Casos particulares"}
$$
\begin{aligned}
\sin x = 0 &\iff x = n\pi, & \cos x = 0 &\iff x = \frac{\pi}{2} + n\pi \\[4pt]
\sin x = 1 &\iff x = \frac{\pi}{2} + 2n\pi, & \cos x = 1 &\iff x = 2n\pi \\[4pt]
\sin x = -1 &\iff x = -\frac{\pi}{2} + 2n\pi, & \cos x = -1 &\iff x = \pi + 2n\pi
\end{aligned}
$$
Se cumplen con $n \in \mathbb{Z}$. En estos casos las dos familias de soluciones de las ecuaciones elementales se reducen a una.
:::

:::formula{#uguaglianza-di-due-funzioni titolo="Igualdad de dos senos, de dos cosenos y de dos tangentes"}
$$
\begin{aligned}
\sin A = \sin B &\iff A = B + 2n\pi \ \vee \ A = \pi - B + 2n\pi \\
\cos A = \cos B &\iff A = B + 2n\pi \ \vee \ A = -B + 2n\pi \\
\tan A = \tan B &\iff A = B + n\pi
\end{aligned}
$$
Se cumplen con $n \in \mathbb{Z}$, la tercera donde $\tan A$ y $\tan B$ están definidas. La ecuación $\sin A = \cos B$ se reduce a la primera escribiendo $\cos B = \sin\left(\dfrac{\pi}{2} - B\right)$.
:::

:::formula{#secondo-grado-in-seno-o-coseno titolo="Ecuaciones de segundo grado en seno o coseno"}
$$
a \sin^2 x + b \sin x + c = 0 \quad \xrightarrow{\ t \, = \, \sin x\ } \quad
\begin{cases}
a t^2 + b t + c = 0 \\
-1 \leq t \leq 1
\end{cases}
$$
Cada raíz $t$ con $|t| \leq 1$ da la ecuación elemental $\sin x = t$, y las raíces con $|t| > 1$ se descartan. Lo mismo vale con $t = \cos x$. Si aparecen $\sin^2 x$ y $\cos x$, la sustitución $\sin^2 x = 1 - \cos^2 x$ reduce la ecuación a una sola función.
:::

:::formula{#equazioni-omogenee titolo="Ecuaciones homogéneas de segundo grado"}
$$
a \sin^2 x + b \sin x \cos x + c \cos^2 x = 0 \iff a \tan^2 x + b \tan x + c = 0
$$
Se cumple para $a \neq 0$, porque en este caso los puntos con $\cos x = 0$ no son soluciones y la división entre $\cos^2 x$ no hace perder soluciones. Para $a = 0$ se extrae el factor común $\cos x$. Con un término independiente $d$ en el segundo miembro se escribe $d = d\,(\sin^2 x + \cos^2 x)$ y la ecuación se vuelve homogénea.
:::

:::formula{#metodo-angolo-aggiunto titolo="Método del ángulo auxiliar"}
$$
\begin{gathered}
a \sin x + b \cos x = R \sin(x + \varphi), \qquad R = \sqrt{a^2 + b^2}, \\[6pt]
\begin{cases}
\cos\varphi = \dfrac{a}{R} \\[8pt]
\sin\varphi = \dfrac{b}{R}
\end{cases}
\end{gathered}
$$
Se cumple para $a$ y $b$ no ambos nulos. La ecuación lineal $a \sin x + b \cos x = c$ se convierte en $\sin(x + \varphi) = \dfrac{c}{R}$, que tiene soluciones *si y solo si* $|c| \leq R$.
:::

:::attenzione
Dividir entre un factor que puede anularse hace perder soluciones. En $\sin x \cos x = \cos x$, al extraer el factor común se obtiene $\cos x\,(\sin x - 1) = 0$, con soluciones $x = \dfrac{\pi}{2} + n\pi$. Dividir entre $\cos x$ dejaría solo $\sin x = 1$, es decir, $x = \dfrac{\pi}{2} + 2n\pi$.
:::

:::formula{#disequazioni-goniometriche titolo="Inecuaciones elementales"}
$$
\begin{aligned}
\sin x > k &\iff \alpha + 2n\pi < x < \pi - \alpha + 2n\pi \\
\sin x < k &\iff \pi - \alpha + 2n\pi < x < 2\pi + \alpha + 2n\pi \\
\cos x > k &\iff -\beta + 2n\pi < x < \beta + 2n\pi \\
\cos x < k &\iff \beta + 2n\pi < x < 2\pi - \beta + 2n\pi \\
\tan x > m &\iff \gamma + n\pi < x < \frac{\pi}{2} + n\pi
\end{aligned}
$$
Las cuatro primeras se cumplen para $|k| < 1$, con $\alpha = \arcsin k$ y $\beta = \arccos k$. La última se cumple para todo $m$ real, con $\gamma = \arctan m$, y $n \in \mathbb{Z}$. Para $k \geq 1$ la inecuación $\sin x > k$ no tiene soluciones, para $k < -1$ la satisface todo $x$ y para $k = -1$ todo $x$ con $\sin x \neq -1$. Lo mismo vale para el coseno.
:::

## Recta y plano cartesiano

Las fórmulas de la recta se deducen en el capítulo [Geometría analítica y cónicas](/es/precorso/geometria-analitica/teoria).

:::formula{#distanza-e-punto-medio titolo="Distancia entre dos puntos y punto medio"}
$$
\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}, \qquad M\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)
$$
Se cumplen para $A(x_1, y_1)$ y $B(x_2, y_2)$. La distancia es el teorema de Pitágoras aplicado al triángulo de catetos $|x_2 - x_1|$ y $|y_2 - y_1|$.
:::

:::formula{#equazione-della-retta titolo="Ecuación de la recta"}
$$
y = mx + q, \qquad ax + by + c = 0, \qquad m = -\frac{a}{b}, \quad q = -\frac{c}{b}
$$
La forma explícita describe las rectas no verticales y la forma general, con $(a, b) \neq (0, 0)$, describe todas las rectas. El paso de una forma a la otra es válido para $b \neq 0$. Las rectas verticales tienen ecuación $x = k$ y las horizontales $y = k$.
:::

:::formula{#coefficiente-angolare titolo="Pendiente y recta que pasa por un punto"}
$$
m = \frac{y_2 - y_1}{x_2 - x_1}, \qquad y - y_0 = m\,(x - x_0)
$$
La primera es la pendiente de la recta que pasa por $A(x_1, y_1)$ y $B(x_2, y_2)$ y se cumple para $x_1 \neq x_2$. La segunda es la recta de pendiente $m$ que pasa por $P(x_0, y_0)$. Al variar $m$, describe el haz de rectas no verticales que pasan por $P$.
:::

:::formula{#retta-per-due-punti titolo="Recta que pasa por dos puntos"}
$$
\frac{y - y_1}{y_2 - y_1} = \frac{x - x_1}{x_2 - x_1}
$$
Se cumple para $x_1 \neq x_2$ y $y_1 \neq y_2$. Si $x_1 = x_2$, la recta es $x = x_1$. Si $y_1 = y_2$, es $y = y_1$.
:::

:::formula{#parallele-e-perpendicolari titolo="Rectas paralelas y perpendiculares"}
$$
r \parallel s \iff m_1 = m_2, \qquad r \perp s \iff m_1 m_2 = -1
$$
Se cumplen para rectas no verticales de pendientes $m_1$ y $m_2$. Por tanto, la recta perpendicular tiene pendiente $-\dfrac{1}{m_1}$. En forma general, las rectas $ax + by + c = 0$ y $a'x + b'y + c' = 0$ son paralelas si y solo si $ab' - a'b = 0$ y perpendiculares si y solo si $aa' + bb' = 0$.
:::

:::formula{#distanza-punto-retta titolo="Distancia de un punto a una recta"}
$$
d(P, r) = \frac{|a x_0 + b y_0 + c|}{\sqrt{a^2 + b^2}}
$$
Se cumple para el punto $P(x_0, y_0)$ y la recta $r$ escrita en forma general $ax + by + c = 0$.
:::

:::formula{#intersezione-di-due-rette titolo="Intersección de dos rectas"}
$$
\begin{cases}
ax + by + c = 0 \\
a'x + b'y + c' = 0
\end{cases}
$$
Las soluciones del sistema son las coordenadas de los puntos comunes a las dos rectas. El sistema tiene exactamente una solución si $ab' - a'b \neq 0$, ninguna si las rectas son paralelas y distintas, e infinitas si coinciden.
:::

## Cónicas

Las definiciones como lugares geométricos y el procedimiento para reducir a la forma canónica se encuentran en el capítulo [Geometría analítica y cónicas](/es/precorso/geometria-analitica/teoria#riconoscere-una-conica).

:::formula{#parabola titolo="Parábola de eje vertical"}
$$
y = ax^2 + bx + c, \qquad V\left(-\frac{b}{2a}, -\frac{\Delta}{4a}\right), \qquad x = -\frac{b}{2a}
$$
Se cumple para $a \neq 0$, con $\Delta = b^2 - 4ac$. La recta $x = -\dfrac{b}{2a}$ es el eje de simetría, y la ordenada del vértice se obtiene también sustituyendo $x_V$ en la ecuación. La parábola se abre hacia arriba para $a > 0$ y hacia abajo para $a < 0$. Corta al eje $y$ en $(0, c)$ y al eje $x$ en las soluciones de $ax^2 + bx + c = 0$.
:::

:::formula{#fuoco-e-direttrice titolo="Foco y directriz de la parábola"}
$$
F\left(-\frac{b}{2a}, \frac{1 - \Delta}{4a}\right), \qquad y = -\frac{1 + \Delta}{4a}
$$
Se cumplen para la parábola $y = ax^2 + bx + c$ con $a \neq 0$. La parábola es el lugar geométrico de los puntos que equidistan del foco $F$ y de la directriz.
:::

:::formula{#parabola-asse-orizzontale titolo="Parábola de eje horizontal"}
$$
x = ay^2 + by + c, \qquad V\left(-\frac{\Delta}{4a}, -\frac{b}{2a}\right), \qquad y = -\frac{b}{2a}
$$
Se cumple para $a \neq 0$, con $\Delta = b^2 - 4ac$. Se obtiene de la parábola de eje vertical intercambiando $x$ e $y$. La parábola se abre hacia la derecha para $a > 0$ y hacia la izquierda para $a < 0$.
:::

:::formula{#circonferenza titolo="Circunferencia"}
$$
(x - x_0)^2 + (y - y_0)^2 = r^2, \qquad x^2 + y^2 + ax + by + c = 0
$$
La primera es la circunferencia de centro $C(x_0, y_0)$ y radio $r > 0$. Desarrollando los cuadrados se obtiene la segunda, con $a = -2x_0$, $b = -2y_0$ y $c = x_0^2 + y_0^2 - r^2$.
:::

:::formula{#centro-e-raggio titolo="Centro y radio a partir de la forma general"}
$$
C\left(-\frac{a}{2}, -\frac{b}{2}\right), \qquad r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c}
$$
La ecuación $x^2 + y^2 + ax + by + c = 0$ representa una circunferencia *solo si* $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$. Si la cantidad es nula, la ecuación representa solo el punto $C$. Si es negativa, no representa ningún punto.
:::

:::formula{#completamento-del-quadrato titolo="Completar el cuadrado"}
$$
x^2 + kx = \left(x + \frac{k}{2}\right)^2 - \frac{k^2}{4}, \qquad Ax^2 + Bx = A\left(x + \frac{B}{2A}\right)^2 - \frac{B^2}{4A}
$$
La primera se cumple para todo $k$ real y la segunda para $A \neq 0$. Completando el cuadrado en $x$ y en $y$, una ecuación de segundo grado sin término en $xy$ se reduce a la forma canónica.
:::

:::formula{#retta-e-circonferenza titolo="Posición de una recta respecto de una circunferencia"}
$$
\begin{aligned}
d(C, s) < r &\iff s \ \text{es secante} \\
d(C, s) = r &\iff s \ \text{es tangente} \\
d(C, s) > r &\iff s \ \text{es exterior}
\end{aligned}
$$
Aquí $d(C, s)$ es la distancia del centro $C$ a la recta $s$, calculada con la fórmula de la distancia de un punto a una recta, y $r$ es el radio.
:::

:::formula{#ellisse titolo="Elipse"}
$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad c^2 = a^2 - b^2 \quad (a > b)
$$
Se cumple para $a, b > 0$. Los vértices son $(\pm a, 0)$ y $(0, \pm b)$. Si $a > b$, los focos son $(\pm c, 0)$, y si $b > a$, son $(0, \pm c)$ con $c^2 = b^2 - a^2$. La excentricidad es el cociente entre $c$ y el semieje mayor y es menor que $1$.
:::

:::formula{#iperbole titolo="Hipérbola"}
$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad c^2 = a^2 + b^2, \qquad y = \pm\frac{b}{a}\,x
$$
Se cumple para $a, b > 0$. Los vértices son $(\pm a, 0)$, los focos $(\pm c, 0)$ y las rectas $y = \pm\dfrac{b}{a}x$ son las asíntotas. La ecuación $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = -1$ representa la hipérbola de vértices $(0, \pm b)$, focos $(0, \pm c)$ y las mismas asíntotas.
:::

:::formula{#iperbole-equilatera titolo="Hipérbola equilátera referida a sus asíntotas"}
$$
xy = k
$$
Se cumple para $k \neq 0$, y las asíntotas son los ejes de coordenadas. Para $k > 0$ las ramas están en el primer y el tercer cuadrante, con vértices $(\sqrt{k}, \sqrt{k})$ y $(-\sqrt{k}, -\sqrt{k})$. Para $k < 0$ están en el segundo y el cuarto.
:::

:::formula{#funzione-omografica titolo="Función homográfica"}
$$
y = \frac{ax + b}{cx + d}, \qquad x = -\frac{d}{c}, \qquad y = \frac{a}{c}
$$
Se cumple para $c \neq 0$ y $ad - bc \neq 0$. La gráfica es una hipérbola equilátera de asíntota vertical $x = -\dfrac{d}{c}$ y asíntota horizontal $y = \dfrac{a}{c}$. Para $ad - bc = 0$ la función es constante donde está definida.
:::

:::formula{#riconoscere-una-conica titolo="Reconocer una cónica"}
$$
Ax^2 + Cy^2 + Dx + Ey + F = 0
$$
- exactamente uno de los coeficientes $A$ y $C$ es nulo y la otra variable aparece en primer grado: parábola;
- $A = C \neq 0$: circunferencia;
- $A$ y $C$ del mismo signo y distintos: elipse;
- $A$ y $C$ de signos opuestos: hipérbola.

Completar los cuadrados confirma el tipo y puede dar un caso degenerado: un punto, ningún punto o un par de rectas.
:::

:::formula{#conica-traslata titolo="Elipse e hipérbola trasladadas"}
$$
\frac{(x - x_0)^2}{a^2} + \frac{(y - y_0)^2}{b^2} = 1, \qquad \frac{(x - x_0)^2}{a^2} - \frac{(y - y_0)^2}{b^2} = 1
$$
Son la elipse y la hipérbola canónicas trasladadas según el vector $(x_0, y_0)$, por lo que el centro, los vértices, los focos y las asíntotas se obtienen de los canónicos sumando $x_0$ a las abscisas e $y_0$ a las ordenadas.
:::

:::formula{#retta-e-conica titolo="Posición de una recta respecto de una cónica"}
$$
\begin{cases}
y = mx + q \\
f(x, y) = 0
\end{cases}
\quad \longrightarrow \quad \alpha x^2 + \beta x + \gamma = 0
$$
Sustituyendo la ecuación de la recta en la de la cónica $f(x, y) = 0$ se obtiene la ecuación resultante. Si esta es de segundo grado, la recta es secante para $\Delta > 0$, tangente para $\Delta = 0$ y exterior para $\Delta < 0$. Las rectas tangentes desde un punto $P(x_0, y_0)$ se hallan imponiendo $\Delta = 0$ a la recta $y - y_0 = m(x - x_0)$. La recta vertical $x = x_0$ se comprueba aparte.
:::
