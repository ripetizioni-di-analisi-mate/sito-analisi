---
titolo: Potencias y raíces
sommario: Potencias de exponente entero, racional y real y sus propiedades, raíces n-ésimas con sus condiciones de existencia, racionalización y comparación de potencias y de raíces.
---

## Potencias de exponente natural y entero

:::definizione{#potenze-a-esponente-intero titolo="Potencia de exponente natural o entero"}
Para $a \in \mathbb{R}$ y $n$ número natural con $n \geq 1$, la **potencia** $a^n$ es el producto de $n$ factores iguales a $a$:
$$
a^n = \underbrace{a \cdot a \cdots a}_{n \ \text{factores}} .
$$
La definición se extiende a los exponentes enteros estableciendo, para $a \neq 0$,
$$
a^0 = 1, \qquad a^{-n} = \frac{1}{a^n} .
$$
Por ejemplo, $2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8}$ y $\left(\dfrac{2}{3}\right)^{-1} = \dfrac{1}{\frac{2}{3}} = \dfrac{3}{2}$.

Las dos definiciones se eligen para que la regla del producto de potencias de la misma base, $a^m \cdot a^n = a^{m+n}$, se siga cumpliendo cuando un exponente es cero o negativo. La regla exige $a^n \cdot a^0 = a^{n+0} = a^n$, y dividiendo entre $a^n$ se obtiene $a^0 = 1$. También exige $a^n \cdot a^{-n} = a^{n-n} = a^0 = 1$, de modo que $a^{-n}$ es el número que multiplicado por $a^n$ da $1$, es decir, $\dfrac{1}{a^n}$.
:::

:::osservazione
Con una base negativa, el signo de la potencia depende de la **paridad del exponente**: $(-2)^4 = 16$ y $(-2)^3 = -8$. La expresión $-2^4$ denota el opuesto de $2^4$, es decir, $-16$, porque la potenciación *precede* al cambio de signo.

::grafico{f="x^2;x^3" xmin=-2.6 xmax=2.6 ymin=-9 ymax=9 punti="-2,4,pieno;-2,-8,pieno" etichette="1,7,y = x³;-2.5,7.5,y = x²;-1.85,5,(−2)² = 4;-1.75,-8.3,(−2)³ = −8" titolo="Con una base negativa, $x^2$ es positivo y $x^3$ es negativo: la gráfica de $y = x^2$ es simétrica respecto del eje $y$, y la de $y = x^3$ respecto del origen"}

:::

:::osservazione
Con base $0$ y $n \geq 1$ se tiene $0^n = 0$, porque un producto que contiene un factor nulo es nulo. En cambio, las expresiones $0^{-n}$ y $0^0$ **carecen de sentido**. La primera daría $\dfrac{1}{0^n} = \dfrac{1}{0}$, y la división entre cero no está definida. La segunda se excluye porque la definición $a^0 = 1$ se obtiene de $a^n \cdot a^0 = a^n$ dividiendo entre $a^n$, y con $a = 0$ esta división es imposible. Por este motivo, en una expresión literal con exponentes negativos o nulos, se supone que la base es distinta de cero: por ejemplo, $x^{-2} = \dfrac{1}{x^2}$ se cumple para $x \neq 0$.
:::

:::attenzione
En general, $a^{-n}$ es **distinto** de $-a^n$. Para $a = 2$ y $n = 3$ se tiene $2^{-3} = \dfrac{1}{8}$, que es positivo, mientras que $-2^3 = -8$. El exponente negativo denota el **inverso**, es decir, $1$ dividido entre la potencia; por tanto, deja sin cambios el signo de $a^n$. Por ejemplo, $(-2)^{-3} = \dfrac{1}{(-2)^3} = -\dfrac{1}{8}$ es negativo porque el exponente $3$ es impar.
:::

## Propiedades de las potencias

::::teorema{#proprieta-delle-potenze titolo="Propiedades de las potencias"}
Para $a, b > 0$ y exponentes reales $m, n$ (con bases negativas se cumplen para exponentes *enteros*):

- producto de potencias de la misma base: $a^m \cdot a^n = a^{m+n}$; por ejemplo, $2^3 \cdot 2^4 = 2^7 = 128$;
- cociente de potencias de la misma base: $\dfrac{a^m}{a^n} = a^{m-n}$; por ejemplo, $\dfrac{5^6}{5^4} = 5^2 = 25$;
- potencia de una potencia: $(a^m)^n = a^{mn}$; por ejemplo, $(3^2)^3 = 3^6 = 729$;
- producto de potencias del mismo exponente: $a^n \cdot b^n = (ab)^n$; por ejemplo, $2^3 \cdot 5^3 = 10^3 = 1000$;
- cociente de potencias del mismo exponente: $\dfrac{a^n}{b^n} = \left(\dfrac{a}{b}\right)^n$; por ejemplo, $\dfrac{6^2}{3^2} = 2^2 = 4$.

Las propiedades transforman productos y cocientes de potencias en una **única potencia** y son la herramienta con la que se simplifican las expresiones; en los ejercicios se usan en *ambos* sentidos, también para reescribir una potencia de una forma más cómoda, como $8^{10} = (2^3)^{10} = 2^{30}$.

:::dimostrazione
La idea es contar los factores, para exponentes naturales $m, n \geq 1$. El producto $a^m \cdot a^n$ está formado por $m$ factores iguales a $a$ seguidos de otros $n$ factores iguales a $a$; por tanto, contiene $m + n$ factores y es igual a $a^{m+n}$. La potencia $(a^m)^n$ es el producto de $n$ factores iguales a $a^m$, y cada uno de ellos contiene $m$ factores iguales a $a$, de modo que en total hay $mn$ factores y $(a^m)^n = a^{mn}$.

El producto $a^n \cdot b^n$ contiene $n$ factores iguales a $a$ y $n$ factores iguales a $b$. Por las propiedades conmutativa y asociativa de la multiplicación, los factores pueden agruparse en $n$ pares $ab$; por tanto, $a^n b^n = (ab)^n$. Para el cociente con $m > n$, la primera propiedad da $a^m = a^{m-n} \cdot a^n$, y dividiendo ambos miembros entre $a^n$ se obtiene $\dfrac{a^m}{a^n} = a^{m-n}$; el cociente $\dfrac{a^n}{b^n}$ se trata como el producto, agrupando los factores en $n$ fracciones $\dfrac{a}{b}$.

Las definiciones $a^0 = 1$ y $a^{-n} = \dfrac{1}{a^n}$ se eligieron para que las mismas igualdades se cumplan con exponentes enteros; con exponentes racionales y reales se cumplen como consecuencia de las definiciones de $a^{\frac{m}{n}}$ y de $a^x$.
:::
::::

:::esempio{titolo="Bases distintas reducidas a números primos"}
$$
\begin{aligned}
\frac{4^5 \cdot 9^3}{6^8}
&= \frac{(2^2)^5 \cdot (3^2)^3}{(2 \cdot 3)^8} \\[6pt]
&= \frac{2^{10} \cdot 3^6}{2^8 \cdot 3^8} \\[6pt]
&= 2^{10-8} \cdot 3^{6-8} = 2^2 \cdot 3^{-2} = \frac{4}{9}
\end{aligned}
$$
Las bases $4$, $9$ y $6$ son distintas; por tanto, las propiedades de la misma base no se aplican directamente. Cada base se descompone en **factores primos**: $4 = 2^2$, $9 = 3^2$ y $6 = 2 \cdot 3$. La potencia de una potencia y la potencia de un producto reducen entonces la expresión a las bases $2$ y $3$ únicamente, y para cada base se restan los exponentes del numerador y del denominador.
:::

:::attenzione
Las propiedades se refieren a **productos y cocientes**. Para la potencia de una suma se aplica el **desarrollo del binomio**, y en general $(a + b)^n$ es *distinto* de $a^n + b^n$: por ejemplo, $(3 + 4)^2 = 49$, mientras que $3^2 + 4^2 = 25$. Del mismo modo, la suma $a^m + a^n$ es en general distinta de $a^{m+n}$: $2^2 + 2^3 = 12$, mientras que $2^5 = 32$.
:::

:::attenzione
La potencia de una potencia $(a^m)^n$ es en general *distinta* de $a^{m^n}$. Por convenio, la expresión $a^{m^n}$ denota $a$ elevado al exponente $m^n$, de modo que primero se calcula $m^n$. Por ejemplo, $(2^3)^2 = 2^6 = 64$, mientras que $2^{3^2} = 2^9 = 512$.
:::

## Raíces n-ésimas

:::definizione{#radici titolo="Raíz n-ésima y condiciones de existencia"}
Para $n$ número natural con $n \geq 2$:

- si $n$ es *impar*, $\sqrt[n]{a}$ está definida para todo $a \in \mathbb{R}$ y es el único número real $x$ tal que $x^n = a$; por ejemplo, $\sqrt[3]{-8} = -2$, porque $(-2)^3 = -8$;
- si $n$ es *par*, $\sqrt[n]{a}$ está definida para $a \geq 0$ y es el único número real $x \geq 0$ tal que $x^n = a$; por ejemplo, $\sqrt{49} = 7$, mientras que $\sqrt{-4}$ no tiene sentido en $\mathbb{R}$, porque todo cuadrado es mayor o igual que cero.

Con índice par, la raíz es por definición **mayor o igual que cero**: la ecuación $x^2 = 49$ tiene las dos soluciones $x = \pm 7$, mientras que el símbolo $\sqrt{49}$ denota *solo* $7$. La condición «radicando mayor o igual que cero para un índice par» es la **condición de existencia** con la que empieza todo ejercicio con raíces.

::grafico{f="sqrt(x)" xmin=-1 xmax=9 ymin=-1 ymax=4 titolo="$y = \sqrt{x}$: la raíz cuadrada está definida para $x \geq 0$ y toma valores mayores o iguales que cero"}

::grafico{f="sqrt(x)^4;x;sqrt(x)" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 legenda="y = x^2 \ (x \geq 0);y = x;y = \sqrt{x}" punti="2,4,pieno,P;4,2,pieno,P′" segmenti="2,4,4,2" etichette="0.3,4.5,y = x²;4.1,1.4,y = √x;4.2,4.6,y = x" titolo="Para $x \geq 0$ las gráficas de $y = x^2$ y de $y = \sqrt{x}$ son simétricas respecto de la bisectriz $y = x$: al punto $P(2, 4)$ de la primera le corresponde el punto $P'(4, 2)$ de la segunda"}

:::

:::esempio{titolo="Condiciones de existencia"}
$\sqrt{2x - 6}$ tiene índice par; por tanto, exige $2x - 6 \geq 0$, es decir, $x \geq 3$; la raíz $\sqrt[3]{2x - 6}$ tiene índice impar y existe para todo $x$ real. Cuando hay más de una raíz, las condiciones deben cumplirse *a la vez* y se reúnen en un **sistema**: para $\sqrt{x - 1} + \sqrt{5 - x}$
$$
\begin{cases}
x - 1 \geq 0 \\
5 - x \geq 0
\end{cases}
\qquad\Longrightarrow\qquad 1 \leq x \leq 5 .
$$

::grafico{f="sqrt(2*x-6);cbrt(2*x-6)" xmin=-2 xmax=9 ymin=-3 ymax=4 punti="3,0,pieno" etichette="6.6,3.4,y = √(2x − 6);6.6,1,y = ∛(2x − 6)" titolo="$y = \sqrt{2x - 6}$ existe solo para $x \geq 3$, mientras que $y = \sqrt[3]{2x - 6}$ (discontinua) existe para todo $x$ real"}

:::

::::teorema{#proprieta-delle-radici titolo="Propiedades de las raíces"}
Para $a, b \geq 0$ (con $b > 0$ en los cocientes), índices $m, n \geq 2$ y exponente natural $k \geq 1$:
$$
\sqrt[n]{ab} = \sqrt[n]{a} \, \sqrt[n]{b}, \qquad
\sqrt[n]{\frac{a}{b}} = \frac{\sqrt[n]{a}}{\sqrt[n]{b}}, \qquad
\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}, \qquad
\sqrt[n]{a^k} = \left(\sqrt[n]{a}\right)^{k} .
$$
Además, se cumple la **propiedad invariante**: para todo número natural $p \geq 1$,
$$
\sqrt[n]{a^k} = \sqrt[np]{a^{kp}} .
$$
Con la primera propiedad se **extraen factores** del signo radical, por ejemplo, $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$; con la propiedad invariante se reducen dos raíces al mismo índice, por ejemplo, $\sqrt{3} = \sqrt[2 \cdot 3]{3^{1 \cdot 3}} = \sqrt[6]{27}$, una operación en la que se basa la comparación de raíces.

:::dimostrazione
La idea es usar la unicidad de la raíz. Por definición, $\sqrt[n]{ab}$ es el único número mayor o igual que cero cuya potencia de exponente $n$ es igual a $ab$. El número $\sqrt[n]{a}\,\sqrt[n]{b}$ es mayor o igual que cero, porque es el producto de dos números mayores o iguales que cero, y por la potencia de un producto
$$
\left(\sqrt[n]{a}\,\sqrt[n]{b}\right)^n = \left(\sqrt[n]{a}\right)^n \left(\sqrt[n]{b}\right)^n = ab .
$$
Por tanto, $\sqrt[n]{a}\,\sqrt[n]{b} = \sqrt[n]{ab}$. Las demás igualdades se demuestran del mismo modo, comprobando que un miembro es mayor o igual que cero y que su potencia de exponente igual al índice del otro miembro es el radicando del otro miembro. Por ejemplo, el número $\sqrt[m]{\sqrt[n]{a}}$ es mayor o igual que cero y, por la potencia de una potencia,
$$
\left(\sqrt[m]{\sqrt[n]{a}}\right)^{mn} = \left(\left(\sqrt[m]{\sqrt[n]{a}}\right)^{m}\right)^{n} = \left(\sqrt[n]{a}\right)^{n} = a ,
$$
de modo que coincide con $\sqrt[mn]{a}$.
:::
::::

:::attenzione
El símbolo $|a|$ denota el **valor absoluto** de $a$, es decir, el propio $a$ si $a \geq 0$ y $-a$ si $a < 0$; por ejemplo, $|5| = 5$ y $|-5| = 5$. Véase el capítulo de ecuaciones e inecuaciones con valor absoluto. Para la raíz cuadrada de un cuadrado se cumple $\sqrt{a^2} = |a|$, mientras que la igualdad $\sqrt{a^2} = a$ es **falsa** para $a < 0$: por ejemplo, $\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|$.

::grafico{f="sqrt(x^2);x" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="-3,3,pieno;-3,-3,vuoto" titolo="$y = \sqrt{x^2}$ coincide con $y = |x|$; la recta $y = x$ (discontinua) coincide con la gráfica solo para $x \geq 0$, y en $x = -3$ la gráfica pasa por $(-3, 3)$ y la recta por $(-3, -3)$"}

:::

:::esempio{titolo="Extracción de factores con letras"}
Para todo $a$ real, el radicando $50a^2$ es mayor o igual que cero, y
$$
\sqrt{50a^2} = \sqrt{25a^2 \cdot 2} = \sqrt{25a^2}\,\sqrt{2} = 5|a|\sqrt{2} .
$$
El factor $a^2$ sale de la raíz cuadrada como $|a|$, porque $\sqrt{a^2} = |a|$; por tanto, el resultado es mayor o igual que cero para todo $a$, como toda raíz de índice par. Con índice impar no aparece el valor absoluto. La raíz de índice impar existe y es única para todo radicando real, de modo que la demostración de la propiedad del producto vale también con radicandos negativos; por ejemplo, $\sqrt[3]{16a^3} = \sqrt[3]{8a^3}\,\sqrt[3]{2} = 2a\sqrt[3]{2}$, que para $a < 0$ es negativo como el radicando.
:::

:::attenzione
La raíz de una suma es en general *distinta* de la suma de las raíces: $\sqrt{9 + 16} = \sqrt{25} = 5$, mientras que $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$. Las propiedades de las raíces se refieren a productos y cocientes de los radicandos, como las propiedades de las potencias.
:::

:::osservazione
La propiedad $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ exige $a, b \geq 0$. Si $a$ y $b$ son ambos negativos, el producto $ab$ es positivo y $\sqrt{ab}$ existe, mientras que $\sqrt{a}$ y $\sqrt{b}$ no existen; por ejemplo, $\sqrt{(-4)(-9)} = \sqrt{36} = 6$. Por este motivo, $\sqrt{x(x - 3)}$ y $\sqrt{x}\,\sqrt{x - 3}$ tienen condiciones de existencia distintas. La primera exige $x(x - 3) \geq 0$, es decir, $x \leq 0$ o $x \geq 3$; la segunda exige
$$
\begin{cases}
x \geq 0 \\
x - 3 \geq 0
\end{cases}
\qquad\Longrightarrow\qquad x \geq 3 .
$$
Las dos expresiones son iguales para $x \geq 3$, mientras que para $x \leq 0$ solo existe la primera.
:::

## Potencias de exponente racional y real

:::definizione{#esponente-razionale titolo="Potencia de exponente racional"}
Para $a > 0$, $m$ entero y $n$ número natural con $n \geq 2$, se establece
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} .
$$
En particular, $a^{\frac{1}{n}} = \sqrt[n]{a}$ y $a^{-\frac{1}{2}} = \dfrac{1}{\sqrt{a}}$. Con esta definición, las propiedades de las potencias **se siguen cumpliendo**; por tanto, los cálculos con raíces pueden hacerse con las reglas de los exponentes:
$$
\sqrt{2} \cdot \sqrt[3]{2} = 2^{\frac{1}{2}} \cdot 2^{\frac{1}{3}} = 2^{\frac{1}{2} + \frac{1}{3}} = 2^{\frac{5}{6}} = \sqrt[6]{2^5} .
$$
:::

:::esempio{titolo="Cálculo de potencias de exponente racional"}
$$
8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4, \qquad
16^{-\frac{3}{4}} = \frac{1}{16^{\frac{3}{4}}} = \frac{1}{\left(\sqrt[4]{16}\right)^{3}} = \frac{1}{2^3} = \frac{1}{8}
$$
En ambos casos la raíz se calcula antes que la potencia, porque $\sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m$ por la propiedad de las raíces, y las raíces $\sqrt[3]{8} = 2$ y $\sqrt[4]{16} = 2$ son enteras. El mismo resultado se obtiene escribiendo la base como potencia de $2$ y multiplicando los exponentes: $8^{\frac{2}{3}} = (2^3)^{\frac{2}{3}} = 2^2$ y $16^{-\frac{3}{4}} = (2^4)^{-\frac{3}{4}} = 2^{-3}$.
:::

:::attenzione
La base de las potencias de exponente racional es **positiva**. Con una base negativa, la notación pierde coherencia: $(-8)^{\frac{1}{3}}$ debería ser igual a $\sqrt[3]{-8} = -2$, mientras que la misma fracción escrita como $\dfrac{2}{6}$ daría $\sqrt[6]{(-8)^2} = \sqrt[6]{64} = 2$. Para las raíces de números negativos se usa la notación $\sqrt[3]{-8}$ con índice impar.
:::

:::definizione{#esponente-reale titolo="Potencia de exponente real"}
Para $a > 0$ y $x$ real, la potencia $a^x$ se define **aproximando** $x$ mediante exponentes racionales: $2^{\sqrt{2}}$ es el número al que se acercan $2^{1{,}4}$, $2^{1{,}41}$, $2^{1{,}414}$ y así sucesivamente. Todas las propiedades de las potencias siguen siendo válidas, y el resultado es *siempre* **positivo**: $a^x > 0$ para todo $x$ real. La función exponencial, tratada en el capítulo de ecuaciones e inecuaciones exponenciales, se construye sobre esta definición.
:::

:::esempio{titolo="Una potencia de exponente irracional"}
Se tiene $1{,}4 < \sqrt{2} < 1{,}5$ y la base $2$ es mayor que $1$. Con una base mayor que $1$, la potencia aumenta al aumentar el exponente, como en $2^1 < 2^2 < 2^3$; por tanto,
$$
2^{1{,}4} < 2^{\sqrt{2}} < 2^{1{,}5}, \qquad 2^{1{,}4} \approx 2{,}639, \qquad 2^{1{,}5} = 2\sqrt{2} \approx 2{,}828 .
$$
Con aproximaciones más precisas de $\sqrt{2}$ se obtiene $2^{1{,}41} \approx 2{,}657$ y $2^{1{,}414} \approx 2{,}665$, y con un error menor que una milésima $2^{\sqrt{2}} \approx 2{,}665$.
:::

## Racionalización

:::definizione{#razionalizzazione titolo="Racionalización"}
**Racionalizar** una fracción significa reescribirla con un denominador **sin raíces**, multiplicando el numerador y el denominador por un mismo factor, elegido de modo que el denominador se vuelva racional. Los tres casos típicos son:

- raíz única: se multiplica por la propia raíz, porque $\sqrt{a} \cdot \sqrt{a} = a$; por ejemplo, $\dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{3}}{3}$;
- binomio con raíces cuadradas: se multiplica por el **binomio conjugado**, porque $(\sqrt{a} - \sqrt{b})(\sqrt{a} + \sqrt{b}) = a - b$; por ejemplo, $\dfrac{1}{\sqrt{5} - \sqrt{3}} = \dfrac{\sqrt{5} + \sqrt{3}}{2}$;
- raíz cúbica: se multiplica por el factor que completa el cubo bajo la raíz, es decir, $\sqrt[3]{a^2}$ para $\sqrt[3]{a}$, porque $\sqrt[3]{a} \cdot \sqrt[3]{a^2} = \sqrt[3]{a^3} = a$; por ejemplo, $\dfrac{1}{\sqrt[3]{2}} = \dfrac{\sqrt[3]{4}}{\sqrt[3]{2} \cdot \sqrt[3]{4}} = \dfrac{\sqrt[3]{4}}{2}$.

La racionalización se usa para sumar y comparar fracciones con raíces y vuelve a aparecer en los límites con diferencias de raíces, tratados en el capítulo de límites de Análisis Matemático 1.
:::

:::esempio{titolo="Racionalización con el binomio conjugado"}
$$
\frac{2}{\sqrt{5} - \sqrt{3}}
= \frac{2 \, (\sqrt{5} + \sqrt{3})}{(\sqrt{5} - \sqrt{3})(\sqrt{5} + \sqrt{3})}
= \frac{2 \, (\sqrt{5} + \sqrt{3})}{5 - 3}
= \sqrt{5} + \sqrt{3}
$$
El producto del denominador es una suma por una diferencia; por tanto, es igual a la **diferencia de cuadrados** $5 - 3 = 2$, que se simplifica con el numerador.
:::

:::osservazione
Con un binomio de raíces cúbicas en el denominador, el binomio conjugado no hace racional el denominador, porque $\left(\sqrt[3]{a} - \sqrt[3]{b}\right)\left(\sqrt[3]{a} + \sqrt[3]{b}\right) = \sqrt[3]{a^2} - \sqrt[3]{b^2}$ sigue conteniendo raíces. Se usan entonces los productos notables
$$
(x - y)(x^2 + xy + y^2) = x^3 - y^3, \qquad (x + y)(x^2 - xy + y^2) = x^3 + y^3
$$
con $x = \sqrt[3]{a}$ e $y = \sqrt[3]{b}$, que producen los cubos $x^3 = a$ e $y^3 = b$. Por ejemplo, con $x = \sqrt[3]{2}$ e $y = 1$,
$$
\begin{aligned}
\frac{1}{\sqrt[3]{2} - 1}
&= \frac{\sqrt[3]{4} + \sqrt[3]{2} + 1}{\left(\sqrt[3]{2} - 1\right)\left(\sqrt[3]{4} + \sqrt[3]{2} + 1\right)} \\[6pt]
&= \frac{\sqrt[3]{4} + \sqrt[3]{2} + 1}{2 - 1} = \sqrt[3]{4} + \sqrt[3]{2} + 1 .
\end{aligned}
$$
:::

## Comparación de potencias y de raíces

:::teorema{#confronto-tra-potenze titolo="Comparación de potencias"}
Para comparar dos potencias se distinguen casos según la base y el exponente:

- misma base $a > 1$: la potencia **aumenta** al aumentar el exponente; por tanto, $x < y \Rightarrow a^x < a^y$; por ejemplo, $2^3 < 2^5$;
- misma base $0 < a < 1$: la potencia **disminuye** al aumentar el exponente; por tanto, $x < y \Rightarrow a^x > a^y$; por ejemplo, $\left(\dfrac{1}{2}\right)^3 > \left(\dfrac{1}{2}\right)^5$;
- mismo exponente $x > 0$ y bases $0 < a < b$: se cumple $a^x < b^x$; por ejemplo, $3^4 < 5^4$. Con un exponente negativo la desigualdad se **invierte**: $3^{-1} > 5^{-1}$, porque $\dfrac{1}{3} > \dfrac{1}{5}$;
- bases y exponentes distintos: con la potencia de una potencia se reescriben las potencias con la misma base o con el mismo exponente; por ejemplo, $2^{30} = (2^3)^{10} = 8^{10}$ y $3^{20} = (3^2)^{10} = 9^{10}$; por tanto, $2^{30} < 3^{20}$.

::grafico{f="2^x;0.5^x" xmin=-3.5 xmax=3.5 ymin=-1 ymax=9 etichette="1.6,6.5,y = 2ˣ" titolo="$y = 2^x$ aumenta al aumentar el exponente (base mayor que $1$) y $y = \left(\dfrac{1}{2}\right)^x$ (discontinua) disminuye (base comprendida entre $0$ y $1$); ambas son positivas para todo $x$"}

:::

:::osservazione
La comparación de potencias de la misma base vale también cuando la base es un número cualquiera $x > 0$. Para $0 < x < 1$ las potencias de $x$ disminuyen al aumentar el exponente, y los exponentes de $x^2$, $x$ y $\sqrt{x} = x^{\frac{1}{2}}$ son $2 > 1 > \dfrac{1}{2}$; por tanto, $x^2 < x < \sqrt{x}$. Para $x > 1$ el orden se invierte y $\sqrt{x} < x < x^2$. Por ejemplo, con $x = \dfrac{1}{4}$ se tiene $\dfrac{1}{16} < \dfrac{1}{4} < \dfrac{1}{2}$, mientras que con $x = 4$ se tiene $2 < 4 < 16$. En particular, el cuadrado de un número comprendido entre $0$ y $1$ es *menor* que el propio número.

::grafico{f="x^2;x;sqrt(x)" xmin=-0.2 xmax=1.7 ymin=-0.2 ymax=1.8 uguale=1 punti="1,1,pieno;0.25,0.0625,pieno;0.25,0.5,pieno" segmenti="0.25,0,0.25,0.5" legenda="y = x^2;y = x;y = \sqrt{x}" titolo="Para $0 < x < 1$ se tiene $x^2 < x < \sqrt{x}$, como en $x = \dfrac{1}{4}$; para $x > 1$ el orden se invierte, y las tres gráficas pasan por $(1, 1)$"}

:::

:::teorema{#confronto-tra-radici titolo="Comparación de raíces"}
Las raíces del mismo índice se comparan mediante sus radicandos: para $0 \leq a < b$ se cumple $\sqrt[n]{a} < \sqrt[n]{b}$. Las raíces de índices distintos se reducen al **mismo índice** con la **propiedad invariante**, usando como índice común el mínimo común múltiplo de los índices. Para $\sqrt{3}$ y $\sqrt[3]{5}$ los índices son $2$ y $3$, de modo que el índice común es $6$.
$$
\sqrt{3} = \sqrt[6]{3^3} = \sqrt[6]{27}, \qquad
\sqrt[3]{5} = \sqrt[6]{5^2} = \sqrt[6]{25},
\qquad\text{por tanto}\quad \sqrt{3} > \sqrt[3]{5} .
$$
Con este método se puede ordenar cualquier lista de raíces, como en los ejercicios de ordenación.
:::

:::esempio{titolo="Factores introducidos en la raíz"}
$$
3\sqrt{2} = \sqrt{9}\,\sqrt{2} = \sqrt{18}, \qquad
2\sqrt{3} = \sqrt{4}\,\sqrt{3} = \sqrt{12},
\qquad\text{por tanto}\quad 3\sqrt{2} > 2\sqrt{3} .
$$
Un factor positivo delante de una raíz cuadrada se escribe como la raíz de su cuadrado, por ejemplo, $3 = \sqrt{9}$, y por la propiedad del producto pasa bajo el signo radical. Las dos raíces tienen entonces el mismo índice, de modo que se comparan los radicandos $18 > 12$. Un factor negativo queda fuera con su signo: $-3\sqrt{2} = -\sqrt{18}$, porque $\sqrt{18}$ es positivo.
:::
