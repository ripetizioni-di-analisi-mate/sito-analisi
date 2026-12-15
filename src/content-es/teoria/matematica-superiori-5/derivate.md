---
titolo: "Derivadas"
sommario: "Qué es la derivada de una función y qué representa en la gráfica, cómo se calcula mediante la definición y las reglas de derivación, en qué puntos una función no es derivable, qué es la diferencial y cómo se utilizan las derivadas en física para calcular la velocidad, la aceleración y la intensidad de corriente."
---

## Cociente incremental y derivada

:::definizione{#rapporto-incrementale titolo="Cociente incremental"}
Sea $f$ una función definida en un intervalo $I$ y sea $x_0$ un punto de $I$. Cuando la variable pasa de $x_0$ a $x_0 + h$, con $h \neq 0$ y $x_0 + h$ en $I$, el número $h$ se llama **incremento** de la variable y la diferencia $f(x_0 + h) - f(x_0)$ se llama incremento de la función. El **cociente incremental** de $f$ en $x_0$ es el cociente
$$
\frac{f(x_0 + h) - f(x_0)}{h} .
$$
En la gráfica se consideran los puntos $P\big( x_0, f(x_0) \big)$ y $Q\big( x_0 + h, f(x_0 + h) \big)$. La recta $PQ$ se llama **secante** y el cociente incremental es su pendiente, porque es la diferencia de las ordenadas dividida entre la diferencia de las abscisas. Para $f(x) = x^2$, $x_0 = 1$ y $h = 2$, el cociente incremental es
$$
\frac{f(3) - f(1)}{2} = \frac{9 - 1}{2} = 4 ,
$$
por lo que la secante que pasa por $P(1, 1)$ y $Q(3, 9)$ tiene pendiente $4$ y ecuación $y = 4x - 3$.

::grafico{f="x^2;4*x-3" punti="1,1,pieno,P;3,9,pieno,Q" segmenti="1,1,3,1;3,1,3,9" xmin=-2 xmax=4 ymin=-2 ymax=12 legenda="y = x^2;y = 4x - 3" titolo="La secante que pasa por $P(1, 1)$ y $Q(3, 9)$ tiene pendiente $\dfrac{9 - 1}{3 - 1} = 4$, igual al cociente incremental de $x^2$ en $x_0 = 1$ con $h = 2$"}

:::

:::esempio{titolo="El cociente incremental cuando el incremento se hace pequeño"}
Para $f(x) = x^2$ y $x_0 = 1$, con cualquier valor de $h$ distinto de $0$, se tiene
$$
\frac{(1 + h)^2 - 1}{h} = \frac{1 + 2h + h^2 - 1}{h} = \frac{h\,(2 + h)}{h} = 2 + h .
$$
Con $h = 2$, el cociente vale $4$. Con $h = 1$ vale $3$, con $h = 0{,}1$ vale $2{,}1$ y con $h = 0{,}01$ vale $2{,}01$. Por tanto, cuando $h$ se aproxima a $0$, el cociente incremental se aproxima a $2$. Este número se llama derivada de $x^2$ en $1$.
:::

:::definizione{#derivata titolo="Derivada en un punto"}
Un punto $x_0$ de un intervalo $I$ es **interior** a $I$ si existe un entorno $I(x_0)$ contenido en $I$, es decir, si $x_0$ no es un extremo del intervalo. Sea $f$ una función definida en $I$ y sea $x_0$ un punto interior de $I$. La función $f$ es **derivable** en $x_0$ si existe y es *finito* el límite del cociente incremental cuando $h \to 0$. Este límite se llama **derivada** de $f$ en $x_0$ y se representa por $f'(x_0)$.
$$
f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h} .
$$
También se utilizan los símbolos $y'(x_0)$ y $\dfrac{df}{dx}(x_0)$. La derivada mide la rapidez con que varía $f$ cerca de $x_0$. Para $f(x) = x^2$, el cociente incremental en $1$ es $2 + h$, por lo que $f'(1) = \displaystyle\lim_{h \to 0} (2 + h) = 2$.
:::

:::esempio{titolo="Derivada de una función cúbica mediante la definición"}
Calculemos la derivada de $f(x) = x^3$ en $x_0 = 2$. Como $(2 + h)^3 = 8 + 12h + 6h^2 + h^3$, el cociente incremental es
$$
\frac{(2 + h)^3 - 8}{h} = \frac{12h + 6h^2 + h^3}{h} = 12 + 6h + h^2 .
$$
Cuando $h \to 0$, los dos últimos términos tienden a $0$, por lo que $f'(2) = 12$. Antes de simplificar el factor $h$, el límite presenta la indeterminación $\dfrac{0}{0}$, como ocurre siempre al calcular por definición la derivada de una función continua en el punto.
:::

:::definizione{#derivata-destra-sinistra titolo="Derivada por la derecha y derivada por la izquierda"}
Si se calcula el límite del cociente incremental solo cuando $h \to 0^+$ o solo cuando $h \to 0^-$, se obtienen la **derivada por la derecha** y la **derivada por la izquierda** de $f$ en $x_0$, respectivamente.
$$
f'_+(x_0) = \lim_{h \to 0^+} \frac{f(x_0 + h) - f(x_0)}{h} ,
\qquad
f'_-(x_0) = \lim_{h \to 0^-} \frac{f(x_0 + h) - f(x_0)}{h} .
$$
Un límite existe si y solo si los límites por la derecha y por la izquierda existen y son iguales, como se vio en el tema de límites. Por tanto, $f$ es derivable en $x_0$ si y *solo si* las dos derivadas laterales existen, son finitas y son iguales. Para $f(x) = |x|$ y $x_0 = 0$, el cociente incremental es $\dfrac{|h|}{h}$, que vale $1$ si $h > 0$ y $-1$ si $h < 0$. Así pues, $f'_+(0) = 1$ y $f'_-(0) = -1$, y la función $|x|$ *no* es derivable en $0$.

Las derivadas por la derecha y por la izquierda también se utilizan en los extremos de un intervalo cerrado. Se dice que $f$ es derivable en $[a, b]$ si es derivable en todos los puntos de $(a, b)$ y si existen y son finitas $f'_+(a)$ y $f'_-(b)$.
:::

:::definizione{#funzione-derivata titolo="Función derivada"}
Si $f$ es derivable en cada punto de un intervalo, se dice que es derivable en el intervalo. En este caso, a cada $x$ se le asocia el número $f'(x)$ y se obtiene una nueva función, la **función derivada** $f'$. Para $f(x) = x^2$ y un valor cualquiera de $x$, el cociente incremental es
$$
\frac{(x + h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h ,
$$
que tiende a $2x$ cuando $h \to 0$. Por tanto, $f'(x) = 2x$. Esta fórmula permite obtener la derivada de $x^2$ en cualquier punto sin volver a calcular el límite. Por ejemplo, $f'(1) = 2$, $f'(-3) = -6$ y $f'(0) = 0$.
:::

## Significado geométrico y recta tangente

:::definizione{#retta-tangente titolo="Recta tangente"}
Si la función es continua en el punto y $h$ tiende a $0$, el punto $Q$ se desplaza por la gráfica hacia $P$ y la secante $PQ$ gira alrededor de $P$. Si $f$ es derivable en $x_0$, la pendiente de la secante tiende a $f'(x_0)$. La **recta tangente** a la gráfica de $f$ en el punto $P\big( x_0, f(x_0) \big)$ es la recta que pasa por $P$ y tiene pendiente $f'(x_0)$.
$$
y - f(x_0) = f'(x_0)\,(x - x_0) .
$$
Por tanto, $f'(x_0)$ es la pendiente de la recta tangente en el punto de abscisa $x_0$. Este es el **significado geométrico** de la derivada. Para $f(x) = x^2$ y $x_0 = 1$ se tiene $f(1) = 1$ y $f'(1) = 2$, de modo que la tangente es
$$
y - 1 = 2\,(x - 1) ,
\qquad
\text{es decir}
\qquad
y = 2x - 1 .
$$
Si $f'(x_0) = 0$, la tangente es horizontal. Para $x^2$ esto ocurre en $x_0 = 0$, donde la tangente es el eje $x$.

::grafico{f="x^2;2*x-1" punti="1,1,pieno,P" xmin=-2 xmax=4 ymin=-2 ymax=12 legenda="y = x^2;y = 2x - 1" titolo="La tangente a la gráfica de $x^2$ en el punto $P(1, 1)$ tiene pendiente $f'(1) = 2$. Las secantes que pasan por $P$ tienden a esta recta cuando $h$ tiende a $0$"}

:::

:::osservazione{#retta-normale titolo="Ángulo de la tangente y recta normal"}
La pendiente de una recta no vertical es la tangente trigonométrica del ángulo $\alpha$ que forma la recta con el sentido positivo del eje $x$. Por tanto, $f'(x_0) = \tan \alpha$, donde $\alpha$ es el ángulo que forma la recta tangente con dicho eje. Para $f(x) = x^2$ se tiene $f'\left( \dfrac{1}{2} \right) = 1$, por lo que en el punto de abscisa $\dfrac{1}{2}$ la tangente forma un ángulo de $\dfrac{\pi}{4}$ con el eje $x$.

La **recta normal** a la gráfica en $P$ es la perpendicular a la tangente en $P$. Dos rectas de pendientes finitas son perpendiculares si el producto de sus pendientes es $-1$. Por tanto, si $f'(x_0) \neq 0$, la normal tiene pendiente $-\dfrac{1}{f'(x_0)}$. Para $x^2$, en el punto $(1, 1)$, la normal es $y - 1 = -\dfrac{1}{2}\,(x - 1)$, es decir, $y = -\dfrac{x}{2} + \dfrac{3}{2}$.
:::

## Continuidad y derivabilidad

::::teorema{#derivabilita-continuita titolo="Continuidad de las funciones derivables"}
Si $f$ es derivable en $x_0$, entonces $f$ es continua en $x_0$.

Del teorema se deduce que una función que *no* es continua en $x_0$ tampoco es derivable en $x_0$. Por ejemplo, la función que vale $x$ si $x \leq 0$ y $x + 1$ si $x > 0$ presenta en $0$ un salto porque el límite por la derecha es $1$ y $f(0) = 0$. Por tanto, no es derivable en $0$ y no hace falta calcular el cociente incremental.

:::dimostrazione
La idea es escribir el incremento de la función como producto del cociente incremental por $h$. Para $h \neq 0$ se cumple la identidad
$$
f(x_0 + h) - f(x_0) = \frac{f(x_0 + h) - f(x_0)}{h} \cdot h .
$$
Cuando $h \to 0$, el primer factor tiende a $f'(x_0)$, que es un número finito porque $f$ es derivable en $x_0$, y el segundo factor tiende a $0$. Por el teorema del límite de un producto, el segundo miembro tiende, por tanto, a $f'(x_0) \cdot 0 = 0$. Se deduce que
$$
\lim_{h \to 0} f(x_0 + h) = f(x_0) .
$$
Al hacer $x = x_0 + h$, esta igualdad se transforma en $\displaystyle\lim_{x \to x_0} f(x) = f(x_0)$, que es la definición de función continua en $x_0$.
:::
::::

:::attenzione
Una función continua en un punto puede no ser derivable en él. La función $f(x) = |x|$ es continua en $0$ porque $\displaystyle\lim_{x \to 0} |x| = 0 = f(0)$, pero su derivada por la derecha es $1$ y su derivada por la izquierda es $-1$, de modo que en $0$ *no* es derivable. En la gráfica, la pendiente cambia bruscamente de $-1$ a $1$ y en el punto $(0, 0)$ no existe una recta tangente.

::grafico{f="abs(x)" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-1 ymax=3 uguale=1 titolo="La gráfica de $|x|$ es continua en $0$, pero tiene pendiente $-1$ por la izquierda y pendiente $1$ por la derecha, por lo que en $(0, 0)$ la función no es derivable"}

:::

## Derivadas fundamentales

:::teorema{#derivate-fondamentali titolo="Derivadas de las funciones elementales"}
En los puntos indicados se cumplen las siguientes fórmulas.

| $f(x)$ | $f'(x)$ | dónde se aplica |
| --- | --- | --- |
| $k$ (constante) | $0$ | $x \in \mathbb{R}$ |
| $x^n$, con $n$ natural positivo | $n\,x^{n-1}$ | $x \in \mathbb{R}$ |
| $x^{a}$, con $a$ real | $a\,x^{a-1}$ | $x > 0$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $x > 0$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ | $x \neq 0$ |
| $\sin x$ | $\cos x$ | $x \in \mathbb{R}$ |
| $\cos x$ | $-\sin x$ | $x \in \mathbb{R}$ |
| $\tan x$ | $\dfrac{1}{\cos^2 x} = 1 + \tan^2 x$ | $x \neq \dfrac{\pi}{2} + k\pi$ |
| $e^{x}$ | $e^{x}$ | $x \in \mathbb{R}$ |
| $a^{x}$, con $a > 0$ | $a^{x} \ln a$ | $x \in \mathbb{R}$ |
| $\ln x$ | $\dfrac{1}{x}$ | $x > 0$ |
| $\log_a x$, con $a > 0$ y $a \neq 1$ | $\dfrac{1}{x \ln a}$ | $x > 0$ |
| $\arcsin x$ | $\dfrac{1}{\sqrt{1 - x^2}}$ | $-1 < x < 1$ |
| $\arccos x$ | $-\dfrac{1}{\sqrt{1 - x^2}}$ | $-1 < x < 1$ |
| $\arctan x$ | $\dfrac{1}{1 + x^2}$ | $x \in \mathbb{R}$ |

La tabla permite derivar las funciones elementales sin calcular límites. Por ejemplo, $\left( x^5 \right)' = 5x^4$ y $\left( \sqrt[3]{x} \right)' = \left( x^{\frac{1}{3}} \right)' = \dfrac{1}{3}\,x^{-\frac{2}{3}} = \dfrac{1}{3\sqrt[3]{x^2}}$ para $x > 0$. Las fórmulas de la constante, de las potencias de exponente natural, del seno, del coseno, de la exponencial y del logaritmo natural se demuestran mediante la definición de derivada. Las demás se deducen de las reglas de derivación.
:::

::::teorema{#derivate-costante-potenze titolo="Derivadas de una constante y de las potencias"}
Para todo $x$ real se cumple
$$
(k)' = 0 ,
\qquad
\left( x^n \right)' = n\,x^{n-1} \quad \text{con } n \text{ natural, } n \geq 1 .
$$
En particular, $(x)' = 1$, $\left( x^2 \right)' = 2x$ y $\left( x^3 \right)' = 3x^2$. Por la fórmula de las potencias, la tangente a la gráfica de $x^3$ en el punto $(1, 1)$ tiene pendiente $3$ y, por tanto, su ecuación es $y - 1 = 3\,(x - 1)$, es decir, $y = 3x - 2$.

:::dimostrazione
Para la función constante $f(x) = k$, el cociente incremental es $\dfrac{k - k}{h} = 0$ para todo $h \neq 0$, por lo que su límite es $0$.

Para $f(x) = x^n$, si el exponente es uno, el cociente incremental vale uno. Para exponentes naturales mayores que uno, la idea es desarrollar $(x + h)^n$ mediante la fórmula del binomio de Newton y sacar factor común $h$. El desarrollo es
$$
(x + h)^n = x^n + n\,x^{n-1} h + \binom{n}{2} x^{n-2} h^2 + \dots + h^n ,
$$
donde cada término a partir del tercero contiene el factor $h^2$. Al restar $x^n$ y dividir entre $h$ se obtiene
$$
\frac{(x + h)^n - x^n}{h} = n\,x^{n-1} + h \left( \binom{n}{2} x^{n-2} + \dots + h^{n-2} \right) .
$$
El factor que multiplica a $h$ tiende a $\dbinom{n}{2} x^{n-2}$, que es un número finito, por lo que el segundo sumando tiende a $0$. Por tanto, el cociente incremental tiende a $n\,x^{n-1}$. Para $n = 3$, el cálculo da $\dfrac{(x + h)^3 - x^3}{h} = \dfrac{3x^2 h + 3x h^2 + h^3}{h} = 3x^2 + 3xh + h^2$, que tiende a $3x^2$.
:::
::::

:::richiamo{titolo="Límites notables"}
Se cumplen las siguientes igualdades.
$$
\lim_{h \to 0} \frac{\sin h}{h} = 1 ,
\qquad
\lim_{h \to 0} \frac{1 - \cos h}{h} = 0 ,
\qquad
\lim_{h \to 0} \frac{e^{h} - 1}{h} = 1 ,
\qquad
\lim_{t \to 0} \frac{\ln (1 + t)}{t} = 1 .
$$
:::

::::teorema{#derivate-seno-coseno titolo="Derivadas del seno y del coseno"}
Para todo $x$ real, con $x$ medido en radianes, se cumple
$$
(\sin x)' = \cos x ,
\qquad
(\cos x)' = -\sin x .
$$
Por ejemplo, la tangente a la gráfica de $\sin x$ en el origen tiene pendiente $\cos 0 = 1$ y, por tanto, es la bisectriz $y = x$. Cerca de $0$, la gráfica del seno y esta recta prácticamente se superponen. Por este motivo, $\sin x \approx x$ cuando $x$ es pequeño en valor absoluto.

::grafico{f="sin(x);x" punti="0,0,pieno" xmin=-4 xmax=4 ymin=-2 ymax=2 uguale=1 legenda="y = \sin x;y = x" titolo="La tangente a la gráfica de $\sin x$ en el origen es la recta $y = x$ porque $(\sin x)' = \cos x$ vale $1$ en $0$"}

:::dimostrazione
La idea es utilizar la fórmula del seno de una suma y, después, los límites notables. Como $\sin(x + h) = \sin x \cos h + \cos x \sin h$, el cociente incremental del seno es
$$
\begin{aligned}
\frac{\sin(x + h) - \sin x}{h}
&= \frac{\sin x \cos h - \sin x + \cos x \sin h}{h} \\[6pt]
&= -\sin x \cdot \frac{1 - \cos h}{h} + \cos x \cdot \frac{\sin h}{h} .
\end{aligned}
$$
Cuando $h \to 0$, el primer cociente tiende a $0$ y el segundo tiende a $1$, por los límites notables. El valor de $x$ es fijo, de modo que $\sin x$ y $\cos x$ son constantes y el cociente incremental tiende a $-\sin x \cdot 0 + \cos x \cdot 1 = \cos x$.

Para el coseno se utiliza $\cos(x + h) = \cos x \cos h - \sin x \sin h$. De la misma forma se obtiene
$$
\frac{\cos(x + h) - \cos x}{h} = -\cos x \cdot \frac{1 - \cos h}{h} - \sin x \cdot \frac{\sin h}{h} ,
$$
que tiende a $-\cos x \cdot 0 - \sin x \cdot 1 = -\sin x$.
:::
::::

::::teorema{#derivate-esponenziale-logaritmo titolo="Derivadas de la exponencial y del logaritmo"}
Se cumplen las siguientes igualdades.
$$
\left( e^{x} \right)' = e^{x} \quad \text{para todo } x \text{ real} ,
\qquad
(\ln x)' = \frac{1}{x} \quad \text{para todo } x > 0 .
$$
La función $e^{x}$ coincide, por tanto, con su derivada. En el punto $(0, 1)$, la tangente a la gráfica de $e^{x}$ tiene pendiente $e^{0} = 1$ y su ecuación es $y = x + 1$. En el punto $(1, 0)$, la tangente a la gráfica de $\ln x$ tiene pendiente $1$ y su ecuación es $y = x - 1$.

:::dimostrazione
Para la exponencial se utiliza la propiedad $e^{x + h} = e^{x} \cdot e^{h}$ y se saca factor común $e^{x}$.
$$
\frac{e^{x + h} - e^{x}}{h} = e^{x} \cdot \frac{e^{h} - 1}{h} .
$$
Por el límite notable, el segundo factor tiende a $1$, así que el cociente incremental tiende a $e^{x}$.

Para el logaritmo, con $x > 0$, la diferencia de dos logaritmos es el logaritmo del cociente, por lo que
$$
\frac{\ln(x + h) - \ln x}{h} = \frac{1}{h} \ln \left( 1 + \frac{h}{x} \right) = \frac{1}{x} \cdot \frac{\ln\left( 1 + \dfrac{h}{x} \right)}{\dfrac{h}{x}} ,
$$
donde en el último paso se ha multiplicado y dividido por $x$. Se hace el cambio $t = \dfrac{h}{x}$. Como $x$ es fijo, $t \to 0$ cuando $h \to 0$ y, por el límite notable, el cociente $\dfrac{\ln(1 + t)}{t}$ tiende a $1$. Por tanto, el cociente incremental tiende a $\dfrac{1}{x}$.
:::
::::

## Reglas de derivación

:::teorema{#regole-somma-prodotto titolo="Derivada de una suma y de un producto"}
Sean $f$ y $g$ dos funciones derivables en $x$ y sea $k$ un número real. Entonces $k f$, $f + g$ y $f g$ son derivables en $x$ y se cumple
$$
(k f)' = k f' ,
\qquad
(f + g)' = f' + g' ,
\qquad
(f g)' = f' g + f g' .
$$
Las dos primeras reglas permiten derivar un polinomio término a término. Por ejemplo,
$$
\left( 3x^2 - 5x + 2 \right)' = 6x - 5 ,
\qquad
\left( x^2 \sin x \right)' = 2x \sin x + x^2 \cos x ,
\qquad
\left( x\,e^{x} \right)' = e^{x} + x\,e^{x} = (x + 1)\,e^{x} .
$$
Las tres reglas se deducen de la definición de derivada mediante los teoremas del límite de una suma y de un producto. Para el producto, se suma y se resta $f(x + h)\,g(x)$ en el numerador del cociente incremental.
:::

:::attenzione
En general, la derivada de un producto difiere del producto de las derivadas. Para $f(x) = g(x) = x$, el producto es $x^2$, cuya derivada es $2x$, mientras que el producto de las derivadas es $1 \cdot 1 = 1$. Con la regla del producto se obtiene el resultado correcto, $1 \cdot x + x \cdot 1 = 2x$.
:::

:::teorema{#regola-quoziente titolo="Derivada de un cociente"}
Sean $f$ y $g$ dos funciones derivables en $x$, con $g(x) \neq 0$. Entonces $\dfrac{f}{g}$ es derivable en $x$ y se cumple
$$
\left( \frac{f}{g} \right)' = \frac{f' g - f g'}{g^2} .
$$
Con $f = 1$ se obtiene el caso particular $\left( \dfrac{1}{g} \right)' = -\dfrac{g'}{g^2}$. La regla se deduce de la definición de derivada, al igual que la del producto. Por ejemplo,
$$
\left( \frac{x - 1}{x + 2} \right)' = \frac{1 \cdot (x + 2) - (x - 1) \cdot 1}{(x + 2)^2} = \frac{3}{(x + 2)^2} \qquad \text{para } x \neq -2 .
$$
Con la misma regla se obtiene la derivada de la tangente. Para $x \neq \dfrac{\pi}{2} + k\pi$ se tiene
$$
(\tan x)' = \left( \frac{\sin x}{\cos x} \right)' = \frac{\cos x \cdot \cos x - \sin x \cdot (-\sin x)}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} .
$$
Al dividir término a término la fracción $\dfrac{\cos^2 x + \sin^2 x}{\cos^2 x}$ también se obtiene la expresión $1 + \tan^2 x$.
:::

:::teorema{#derivata-funzione-composta titolo="Derivada de una función compuesta"}
Sea $g$ derivable en $x$ y sea $f$ derivable en el punto $g(x)$. Entonces la función compuesta $y = f\big( g(x) \big)$ es derivable en $x$ y se cumple
$$
\Big( f\big( g(x) \big) \Big)' = f'\big( g(x) \big) \cdot g'(x) .
$$
En palabras, se deriva la función exterior $f$, se evalúa su derivada en la función interior $g(x)$ y se multiplica el resultado por la derivada de la función interior. Por ejemplo,
$$
\big( \sin (3x) \big)' = \cos (3x) \cdot 3 ,
\qquad
\left( \left( x^2 + 1 \right)^5 \right)' = 5 \left( x^2 + 1 \right)^4 \cdot 2x = 10x \left( x^2 + 1 \right)^4 ,
$$
$$
\left( e^{-x^2} \right)' = e^{-x^2} \cdot (-2x) ,
\qquad
\left( \ln \left( x^2 + 4 \right) \right)' = \frac{1}{x^2 + 4} \cdot 2x = \frac{2x}{x^2 + 4} .
$$
En el primer ejemplo, la función exterior es el seno y la función interior es $3x$. La demostración se estudia en la universidad.
:::

:::esempio{titolo="Potencias con base o exponente variables"}
Como la función exponencial y el logaritmo natural son funciones inversas, toda potencia de base positiva se puede escribir como una exponencial de base $e$ y derivar mediante la regla de la cadena.

- Para $a > 0$ se tiene $a^{x} = e^{x \ln a}$, por lo que $\left( a^{x} \right)' = e^{x \ln a} \cdot \ln a = a^{x} \ln a$. Por ejemplo, $\left( 2^{x} \right)' = 2^{x} \ln 2$.
- Para $x > 0$ y $a$ real se tiene $x^{a} = e^{a \ln x}$, por lo que $\left( x^{a} \right)' = e^{a \ln x} \cdot \dfrac{a}{x} = x^{a} \cdot \dfrac{a}{x} = a\,x^{a-1}$.
- Para $x > 0$ se tiene $x^{x} = e^{x \ln x}$. La derivada del exponente es $\ln x + x \cdot \dfrac{1}{x} = \ln x + 1$ por la regla del producto, así que $\left( x^{x} \right)' = x^{x} (\ln x + 1)$.

Las dos primeras fórmulas justifican las filas correspondientes de la tabla de derivadas fundamentales.
:::

:::teorema{#derivata-funzione-inversa titolo="Derivada de la función inversa"}
Sea $f$ una función continua y estrictamente creciente o estrictamente decreciente en un intervalo, de modo que tenga una función inversa $f^{-1}$. Si $f$ es derivable en $x_0$ con $f'(x_0) \neq 0$, entonces $f^{-1}$ es derivable en el punto $y_0 = f(x_0)$ y se cumple
$$
\left( f^{-1} \right)'(y_0) = \frac{1}{f'(x_0)} .
$$
La gráfica de $f^{-1}$ es la simétrica de la gráfica de $f$ respecto de la recta $y = x$. Esta simetría intercambia las abscisas y las ordenadas, de modo que transforma una tangente de pendiente $m$ no nula en una tangente de pendiente $\dfrac{1}{m}$. Por ejemplo, $f(x) = x^3 + x$ tiene derivada $3x^2 + 1 > 0$, por lo que es estrictamente creciente e invertible. Como $f(1) = 2$ y $f'(1) = 4$, se tiene $\left( f^{-1} \right)'(2) = \dfrac{1}{4}$, aunque no se conozca una fórmula para $f^{-1}$. La demostración se estudia en la universidad.
:::

:::esempio{titolo="Derivadas del arcoseno y de la arcotangente"}
La función $y = \arcsin x$, para $-1 < x < 1$, es la inversa de $x = \sin y$ con $-\dfrac{\pi}{2} < y < \dfrac{\pi}{2}$. Por el teorema de la derivada de la función inversa se tiene
$$
(\arcsin x)' = \frac{1}{(\sin y)'} = \frac{1}{\cos y} = \frac{1}{\sqrt{1 - \sin^2 y}} = \frac{1}{\sqrt{1 - x^2}} ,
$$
donde $\cos y = \sqrt{1 - \sin^2 y}$ porque el coseno es positivo para $-\dfrac{\pi}{2} < y < \dfrac{\pi}{2}$. Del mismo modo, $y = \arctan x$ es la inversa de $x = \tan y$ en el mismo intervalo de ángulos y, como $(\tan y)' = 1 + \tan^2 y = 1 + x^2$, se obtiene
$$
(\arctan x)' = \frac{1}{1 + x^2} .
$$
Por ejemplo, la tangente a la gráfica de $\arctan x$ en el origen tiene pendiente $1$ y es la recta $y = x$.
:::

## Derivadas de orden superior

:::definizione{#derivate-successive titolo="Derivadas sucesivas"}
Si la función derivada $f'$ es a su vez derivable, su derivada se llama **derivada segunda** de $f$ y se representa por $f''$. Al seguir derivando se obtienen la derivada tercera $f'''$, la derivada cuarta $f^{(4)}$ y, en general, la **derivada de orden $n$** $f^{(n)}$. Para $f(x) = x^4 - 2x^3$ se tiene
$$
f'(x) = 4x^3 - 6x^2 ,
\qquad
f''(x) = 12x^2 - 12x ,
\qquad
f'''(x) = 24x - 12 ,
\qquad
f^{(4)}(x) = 24 ,
$$
y todas las derivadas posteriores son nulas. La derivada segunda mide cómo varía la pendiente de la tangente. Su signo determina la concavidad de la gráfica, como se verá en el tema de máximos, mínimos, puntos de inflexión y estudio de funciones. En física, la derivada segunda de la posición es la aceleración.
:::

:::esempio{titolo="Derivada de orden n"}
Para $f(x) = e^{2x}$, cada derivación introduce un factor $2$ por la regla de la cadena. Por tanto, $f'(x) = 2e^{2x}$, $f''(x) = 4e^{2x}$ y $f^{(n)}(x) = 2^n e^{2x}$. Por ejemplo, $f^{(5)}(x) = 32\,e^{2x}$.

Para $f(x) = \sin x$, las derivadas se repiten cada cuatro órdenes.
$$
f'(x) = \cos x ,
\qquad
f''(x) = -\sin x ,
\qquad
f'''(x) = -\cos x ,
\qquad
f^{(4)}(x) = \sin x .
$$
Como $10 = 4 \cdot 2 + 2$, la derivada décima coincide con la derivada segunda y vale $f^{(10)}(x) = -\sin x$.
:::

## Puntos en los que una función no es derivable

:::definizione{#punti-non-derivabilita titolo="Puntos angulosos, cúspides y puntos de inflexión con tangente vertical"}
Sea $f$ continua en $x_0$ y no derivable en $x_0$. Según los valores de las derivadas por la derecha y por la izquierda, se distinguen tres casos habituales.

- En un **punto anguloso**, $f'_+(x_0)$ y $f'_-(x_0)$ son distintas y al menos una de ellas es finita. En ese punto, la gráfica tiene dos semirrectas tangentes distintas.
- En una **cúspide**, las dos derivadas laterales son infinitas y de signos opuestos, una $+\infty$ y la otra $-\infty$. La gráfica llega al punto con tangente vertical por ambos lados y cambia de sentido.
- En un **punto de inflexión con tangente vertical**, las dos derivadas laterales son ambas $+\infty$ o ambas $-\infty$. La gráfica atraviesa la recta vertical $x = x_0$, que es la tangente, y cambia de concavidad.

Para $f(x) = \left| x^2 - 4 \right|$ y $x_0 = 2$, para incrementos suficientemente pequeños en valor absoluto, el cociente incremental para $h > 0$ es $\dfrac{(2 + h)^2 - 4}{h} = 4 + h$ y para $h < 0$ es $\dfrac{4 - (2 + h)^2}{h} = -4 - h$. Por tanto, $f'_+(2) = 4$ y $f'_-(2) = -4$, y el punto $(2, 0)$ es un **punto anguloso** con semitangentes $y = 4(x - 2)$ por la derecha y $y = -4(x - 2)$ por la izquierda.

::grafico{f="abs(x^2-4)" punti="2,0,pieno;-2,0,pieno" xmin=-4 xmax=4 ymin=-2 ymax=8 titolo="La función $\left| x^2 - 4 \right|$ tiene dos puntos angulosos, en $x = 2$ y en $x = -2$, donde las derivadas por la derecha y por la izquierda son $4$ y $-4$, respectivamente, en ambos puntos"}

:::

:::esempio{titolo="Una cúspide y un punto de inflexión con tangente vertical"}
Para $f(x) = \sqrt[3]{x^2}$ y $x_0 = 0$, el cociente incremental es
$$
\frac{\sqrt[3]{h^2}}{h} = \frac{1}{\sqrt[3]{h}} ,
$$
que tiende a $+\infty$ cuando $h \to 0^+$ y a $-\infty$ cuando $h \to 0^-$. Las dos derivadas laterales son infinitas y de signos opuestos, por lo que el origen es una **cúspide**.

::grafico{f="cbrt(x^2)" punti="0,0,pieno" xmin=-4 xmax=4 ymin=-1 ymax=3 titolo="La función $\sqrt[3]{x^2}$ tiene una cúspide en el origen porque la derivada por la derecha es $+\infty$ y la derivada por la izquierda es $-\infty$"}

Para $g(x) = \sqrt[3]{x}$ y $x_0 = 0$, el cociente incremental es $\dfrac{\sqrt[3]{h}}{h} = \dfrac{1}{\sqrt[3]{h^2}}$, que es positivo y tiende a $+\infty$ tanto por la derecha como por la izquierda. Por tanto, el origen es un **punto de inflexión con tangente vertical** y la tangente es el eje $y$.

::grafico{f="cbrt(x)" punti="0,0,pieno" segmenti="0,-2,0,2" xmin=-4 xmax=4 ymin=-2 ymax=2 titolo="La función $\sqrt[3]{x}$ presenta en el origen un punto de inflexión con tangente vertical porque las dos derivadas laterales son $+\infty$ y la gráfica atraviesa la tangente $x = 0$"}

:::

:::teorema{#criterio-derivabilita titolo="Criterio de derivabilidad"}
Sea $f$ continua en $x_0$ y derivable en un entorno de $x_0$, salvo quizá en el propio punto $x_0$. Si existe el límite $\displaystyle\lim_{x \to x_0^+} f'(x) = \ell$, finito o infinito, entonces $f'_+(x_0) = \ell$. Lo mismo se cumple para el límite por la izquierda y la derivada por la izquierda.

El criterio permite calcular las derivadas por la derecha y por la izquierda mediante los límites de la función derivada, sin utilizar el cociente incremental. Para $f(x) = x\,|x|$ se tiene $f(x) = x^2$ si $x \geq 0$ y $f(x) = -x^2$ si $x < 0$, por lo que $f'(x) = 2x$ para $x > 0$ y $f'(x) = -2x$ para $x < 0$. Ambas expresiones tienden a $0$ cuando $x \to 0$, de modo que $f'_+(0) = f'_-(0) = 0$ y la función es **derivable** en $0$, con $f'(0) = 0$. El criterio es una consecuencia del teorema de Lagrange, que se estudia en el tema de los teoremas del cálculo diferencial.
:::

:::attenzione
La hipótesis de continuidad en $x_0$ es necesaria. La función que vale $x$ si $x \leq 0$ y $x + 1$ si $x > 0$ tiene derivada $1$ en todos los puntos excepto en $0$, por lo que $f'(x)$ tiende a $1$ por ambos lados. Sin embargo, $f$ no es continua en $0$ y, por el teorema de continuidad de las funciones derivables, *no* es derivable en $0$.
:::

## Diferencial

:::definizione{#differenziale titolo="Diferencial"}
Sea $f$ derivable en $x_0$ y sea $h$ un incremento de la variable. La **diferencial** de $f$ en $x_0$ correspondiente a $h$ es el producto
$$
df = f'(x_0) \cdot h .
$$
Para la función $f(x) = x$, la diferencial es $dx = 1 \cdot h = h$, por lo que el incremento de la variable se representa por $dx$ y se escribe $dy = f'(x)\,dx$. De ahí procede la notación $f'(x) = \dfrac{dy}{dx}$.

En la gráfica, el incremento de la función $\Delta y = f(x_0 + h) - f(x_0)$ es la variación de la ordenada sobre la curva, mientras que la diferencial $dy$ es la variación de la ordenada sobre la recta tangente, porque la tangente tiene pendiente $f'(x_0)$. La diferencia $\Delta y - dy$ dividida entre $h$ es igual al cociente incremental menos $f'(x_0)$ y, por tanto, tiende a $0$ cuando $h \to 0$. Así, para valores pequeños de $h$ se tiene la aproximación
$$
f(x_0 + h) \approx f(x_0) + f'(x_0)\,h .
$$
Por ejemplo, con $f(x) = \sqrt{x}$, $x_0 = 4$ y $h = 0{,}1$, se tiene $f'(4) = \dfrac{1}{2\sqrt{4}} = \dfrac{1}{4}$ y
$$
\sqrt{4{,}1} \approx 2 + \frac{1}{4} \cdot 0{,}1 = 2{,}025 ,
$$
mientras que el desarrollo decimal de la raíz comienza por $2{,}0248\ldots$.

::grafico{f="x^2;2*x-1" punti="1,1,pieno,P;2,4,pieno;2,3,pieno" segmenti="1,1,2,1;2,1,2,4" etichette="2.15,2,dy;1.5,0.5,h" xmin=-1 xmax=3 ymin=-1 ymax=6 legenda="y = x^2;y = 2x - 1" titolo="Para $x^2$ con $x_0 = 1$ y $h = 1$, el incremento de la función es $\Delta y = 4 - 1 = 3$, mientras que la diferencial es el incremento de la ordenada sobre la tangente, $dy = 2 \cdot 1 = 2$"}

:::

:::esempio{titolo="Error en el área de un cuadrado"}
El lado de un cuadrado mide $10\,\mathrm{cm}$, con un error de $0{,}1\,\mathrm{cm}$. El área es $A(\ell) = \ell^2$ y su derivada es $A'(\ell) = 2\ell$, por lo que la diferencial es
$$
dA = 2\ell \cdot d\ell = 2 \cdot 10 \cdot 0{,}1 = 2\,\mathrm{cm^2} .
$$
La variación exacta del área es $10{,}1^2 - 10^2 = 2{,}01\,\mathrm{cm^2}$ y difiere de la diferencial en $0{,}01\,\mathrm{cm^2}$, es decir, en $(d\ell)^2$.
:::

## Aplicaciones a la física

:::definizione{#velocita-accelerazione titolo="Velocidad y aceleración instantáneas"}
Un cuerpo se mueve a lo largo de una recta y su posición en el instante $t$ viene dada por $s(t)$, que se llama **ecuación del movimiento**. La velocidad media entre los instantes $t_0$ y $t_0 + \Delta t$ es
$$
\frac{s(t_0 + \Delta t) - s(t_0)}{\Delta t} ,
$$
es decir, el cociente incremental de $s$. La **velocidad instantánea** es su límite cuando $\Delta t \to 0$, por lo que es la derivada de la posición. Del mismo modo, la **aceleración instantánea** es la derivada de la velocidad.
$$
v(t) = s'(t) ,
\qquad
a(t) = v'(t) = s''(t) .
$$
Para el movimiento uniformemente acelerado $s(t) = s_0 + v_0 t + \dfrac{1}{2}\,a\,t^2$ se obtiene $v(t) = v_0 + a\,t$ y una aceleración constante $a$, que son las fórmulas de la cinemática. Por ejemplo, con $s(t) = 2 + 3t + 4t^2$, en metros y segundos, se tiene $v(t) = 3 + 8t$ y $a(t) = 8\,\mathrm{m/s^2}$. En el instante $t = 1\,\mathrm{s}$, el cuerpo se encuentra en $s(1) = 9\,\mathrm{m}$ y tiene una velocidad de $v(1) = 11\,\mathrm{m/s}$.

::grafico{f="2+3*x+4*x^2;11*x-2" punti="1,9,pieno" xmin=-1 xmax=3 ymin=-12 ymax=48 nomi="t,s" legenda="s = 2 + 3t + 4t^2;s = 11t - 2" titolo="En la gráfica de la ecuación del movimiento $s(t) = 2 + 3t + 4t^2$, la velocidad en el instante $t = 1$ es la pendiente de la tangente en el punto $(1, 9)$, es decir, $v(1) = 11$"}

:::

:::definizione{#intensita-corrente titolo="Intensidad de corriente"}
Sea $q(t)$ la carga que ha atravesado una sección de un conductor desde el instante $0$ hasta el instante $t$. El cociente $\dfrac{\Delta q}{\Delta t}$ es la intensidad media de corriente en el intervalo de tiempo $\Delta t$ y su límite cuando $\Delta t \to 0$ es la **intensidad de corriente** instantánea.
$$
i(t) = q'(t) .
$$
Si la carga se mide en culombios y el tiempo en segundos, la intensidad se mide en amperios. Por ejemplo, con $q(t) = 2t^2 + t$ se tiene $i(t) = 4t + 1$, de modo que en el instante $t = 3\,\mathrm{s}$ la intensidad es $i(3) = 13\,\mathrm{A}$.
:::

:::osservazione{#derivata-come-rapidita titolo="Otras magnitudes definidas mediante una derivada"}
Toda magnitud física que mide la rapidez con que otra magnitud varía con el tiempo es una derivada respecto del tiempo. La potencia es la derivada del trabajo, $P(t) = L'(t)$. Por la ley de Faraday-Neumann, la fuerza electromotriz inducida en un circuito es el opuesto de la derivada del flujo magnético, $\varepsilon(t) = -\Phi'(t)$. Por ejemplo, si $\Phi(t) = 0{,}2\,t^2$ weber, entonces $\varepsilon(t) = -0{,}4\,t$ voltios y, en el instante $t = 5\,\mathrm{s}$, la fuerza electromotriz vale $-2\,\mathrm{V}$.
:::
