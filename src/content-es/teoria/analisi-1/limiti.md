---
titolo: Límites y continuidad
sommario: Qué significa que una función tienda a un valor, cómo se calculan los límites, qué teoremas los rigen y qué aporta la continuidad.
---

## Entornos y puntos de acumulación

:::definizione{#intorno titolo="Entorno de un punto"}
Para $x_0 \in \mathbb{R}$ y $r > 0$, el **entorno** de $x_0$ de radio $r$ es el intervalo abierto
$$
I(x_0, r) = (x_0 - r,\; x_0 + r) = \{ x \in \mathbb{R} : |x - x_0| < r \}.
$$
Un entorno de $+\infty$ es una semirrecta $(a, +\infty)$ y un entorno de $-\infty$ es una semirrecta $(-\infty, a)$. Las expresiones $|x - x_0| < r$ y $x \in (x_0 - r, x_0 + r)$ significan *lo mismo* y ambas aparecen en las definiciones de límite.
:::

:::definizione{#punto-di-accumulazione titolo="Punto de acumulación"}
$x_0 \in \mathbb{R}$ es un punto **de acumulación** de $A \subseteq \mathbb{R}$ si *todo* entorno de $x_0$ contiene *al menos un* punto de $A$ distinto de $x_0$. El punto puede pertenecer o no a $A$. El límite cuando $x \to x_0$ tiene sentido *solo* en un punto de acumulación del dominio.

- $A = (0, 1)$: todos los puntos de $[0, 1]$ son de acumulación, incluidos $0$ y $1$, que no pertenecen a $A$.
- $A = \{1, 2, 3\}$: ningún punto de acumulación.
- $A = \mathbb{N}$: ningún punto de acumulación en $\mathbb{R}$. Solo tiene sentido considerar $x \to +\infty$.
:::

## Definición de límite

:::definizione{#limite-finito titolo="Límite finito en un punto"}
Sea $f : A \to \mathbb{R}$ y sea $x_0$ un punto de acumulación de $A$. Se escribe $\displaystyle\lim_{x \to x_0} f(x) = L$, con $L \in \mathbb{R}$, si para todo $\varepsilon > 0$ existe $\delta > 0$ tal que, para todo $x \in A$,
$$
0 < |x - x_0| < \delta \implies |f(x) - L| < \varepsilon .
$$
Fijada una distancia $\varepsilon$ a $L$, tan pequeña como se quiera, existe un entorno de $x_0$ en el que *todos* los valores $f(x)$ distan de $L$ menos de $\varepsilon$. El radio $\delta$ **depende de** $\varepsilon$. La condición $0 < |x - x_0|$ excluye $x_0$, por lo que el valor $f(x_0)$, incluso cuando existe, **no interviene en absoluto** en el límite.
:::

:::esempio{titolo="Comprobación mediante la definición"}
$\displaystyle\lim_{x \to 2} (3x - 1) = 5$. Fijado $\varepsilon > 0$, puesto que $|(3x - 1) - 5| = 3|x - 2|$, basta tomar $\delta = \dfrac{\varepsilon}{3}$, pues si $|x - 2| < \dfrac{\varepsilon}{3}$, entonces $3|x - 2| < \varepsilon$.

::cursore{tipo="epsilon-delta" titolo="Para $|x - 2| < \delta$, con $\delta = \dfrac{\varepsilon}{3}$, la gráfica de $y = 3x - 1$ permanece en la franja $|y - 5| < \varepsilon$ (recuadro coloreado)"}

:::

:::esempio{titolo="El límite no depende del valor en el punto"}
$f(x) = \dfrac{\sin x}{x}$ está definida para $x \neq 0$ y $0$ es un punto de acumulación del dominio. Cuando $x \to 0$ se tiene $f(x) \to 1$ (**límite notable del seno**), aunque $f(0)$ *no existe*. La gráfica presenta un círculo abierto en $(0, 1)$.

::grafico{f="sin(x)/x" xmin=-12 xmax=12 ymin=-0.5 ymax=1.3 punti="0,1,vuoto" titolo="$y = \dfrac{\sin x}{x}$: el punto $(0, 1)$ no pertenece a la gráfica"}

:::

:::definizione{#limite-infinito titolo="Límite infinito y límite en el infinito"}
La misma estructura, con entornos de distinto tipo.

- $\displaystyle\lim_{x \to x_0} f(x) = +\infty$ si para todo $M > 0$ existe $\delta > 0$ tal que $0 < |x - x_0| < \delta \implies f(x) > M$.
- $\displaystyle\lim_{x \to +\infty} f(x) = L$ (con $A$ no acotado superiormente) si para todo $\varepsilon > 0$ existe $K > 0$ tal que $x > K \implies |f(x) - L| < \varepsilon$.
- $\displaystyle\lim_{x \to +\infty} f(x) = +\infty$ si para todo $M > 0$ existe $K > 0$ tal que $x > K \implies f(x) > M$.

Para $-\infty$ se escribe $f(x) < -M$ o bien $x < -K$. En todos los casos, para cada entorno $V$ del valor límite existe un entorno $U$ de $x_0$ tal que $f(x) \in V$ para todo $x \in U \cap A$, $x \neq x_0$.
:::

:::esempio
$f(x) = \dfrac{1}{x^2}$. Cuando $x \to 0$, fijado $M > 0$, se cumple $\dfrac{1}{x^2} > M$ para $0 < |x| < \dfrac{1}{\sqrt{M}}$, por lo que $f(x) \to +\infty$. Cuando $x \to +\infty$, fijado $\varepsilon > 0$, se cumple $\dfrac{1}{x^2} < \varepsilon$ para $x > \dfrac{1}{\sqrt{\varepsilon}}$, por lo que $f(x) \to 0$.

::grafico{f="1/x^2" xmin=-4 xmax=4 ymin=-1 ymax=8 asintoti="x=0" titolo="$y = \dfrac{1}{x^2}$: los valores crecen sin límite cuando $x \to 0$ y se acercan a $0$ cuando $x \to \pm\infty$"}

:::

:::definizione{#limite-destro-sinistro titolo="Límite por la derecha y límite por la izquierda"}
El **límite por la derecha** $\displaystyle\lim_{x \to x_0^+} f(x)$ es el límite de la restricción de $f$ a los puntos $x > x_0$ y el **límite por la izquierda** $\displaystyle\lim_{x \to x_0^-} f(x)$, el de la restricción a los puntos $x < x_0$. Si $x_0$ es un punto de acumulación por ambos lados, el límite existe *si y solo si* los dos límites laterales existen y **coinciden**. Se utilizan cuando la función tiene expresiones distintas a la derecha y a la izquierda o cuando un denominador cambia de signo en el punto.
:::

:::esempio
$\displaystyle\lim_{x \to 0^+} \frac{1}{x} = +\infty$ y $\displaystyle\lim_{x \to 0^-} \frac{1}{x} = -\infty$, por lo que el límite cuando $x \to 0$ no existe.

::grafico{f="1/x" xmin=-4 xmax=4 ymin=-4 ymax=4 asintoti="x=0" titolo="$y = \dfrac{1}{x}$: los dos límites laterales en $0$ son distintos"}

:::

## Primeros teoremas sobre límites

::::teorema{#unicita-del-limite titolo="Unicidad del límite"}
Si el límite de $f$ cuando $x \to x_0$ existe, es **único**. Por eso se escribe $\lim f(x) = L$ con el signo de igualdad y en los cálculos se trata el límite como un número.

:::dimostrazione
Supongamos, por reducción al absurdo, que $L_1 \neq L_2$ son dos límites finitos y sea $\varepsilon = \dfrac{|L_1 - L_2|}{2} > 0$. Existen $\delta_1, \delta_2$ tales que $|f(x) - L_i| < \varepsilon$ para $0 < |x - x_0| < \delta_i$. Para $\delta = \min\{\delta_1, \delta_2\}$ existe $x \in A$ con $0 < |x - x_0| < \delta$, porque $x_0$ es un punto de acumulación. Por tanto,
$$
|L_1 - L_2| \leq |L_1 - f(x)| + |f(x) - L_2| < 2\varepsilon = |L_1 - L_2| ,
$$
lo cual es **absurdo**. Si un límite es infinito, se razona del mismo modo con los entornos correspondientes.
:::
::::

::::teorema{#permanenza-del-segno titolo="Conservación del signo"}
Si $\displaystyle\lim_{x \to x_0} f(x) = L > 0$ (también si $L = +\infty$), existe un entorno $U$ de $x_0$ tal que $f(x) > 0$ para todo $x \in U \cap A$, $x \neq x_0$. Análogamente para $L < 0$ y $f(x) < 0$. Permite deducir el **signo** de una función cerca de un punto a partir de su límite. Se utiliza en el teorema de Bolzano y en el estudio de la monotonía.

:::dimostrazione
Para $L$ finito se aplica la definición con $\varepsilon = \dfrac{L}{2} > 0$. Existe $\delta$ tal que $|f(x) - L| < \dfrac{L}{2}$ para $0 < |x - x_0| < \delta$, de donde $f(x) > L - \dfrac{L}{2} = \dfrac{L}{2} > 0$. Para $L = +\infty$ se aplica la definición con $M = 1$.
:::
::::

:::attenzione
El teorema permite pasar del límite al signo, *no* del signo al límite. De que $f(x) > 0$ en un entorno y de que exista el límite se deduce *únicamente* que $L \geq 0$. En efecto, $f(x) = x^2 > 0$ para $x \neq 0$ y el límite en $0$ es $0$.
:::

::::teorema{#teorema-del-confronto titolo="Teorema de comparación"}
Si $g(x) \leq f(x) \leq h(x)$ en un entorno de $x_0$ (con la posible excepción de $x_0$) y $g(x) \to L$, $h(x) \to L$ con $L \in \mathbb{R}$, entonces $f(x) \to L$. Para límites infinitos basta *una* desigualdad. Si $f(x) \geq g(x)$ y $g(x) \to +\infty$, entonces $f(x) \to +\infty$. Permite calcular un límite sin disponer de una expresión explícita de la función. Con este teorema se demuestran los **límites notables**.

::grafico{f="x*sin(1/x);abs(x);-abs(x)" xmin=-1 xmax=1 ymin=-1 ymax=1 titolo="$-|x| \leq x \sin \dfrac{1}{x} \leq |x|$: las dos funciones que acotan la función dada (una a trazos y otra en rojo) tienden a $0$ cuando $x \to 0$, por lo que $x \sin \dfrac{1}{x}$ también tiende a $0$"}

:::dimostrazione
Fijado $\varepsilon > 0$, para $x$ suficientemente próximo a $x_0$ se cumplen $L - \varepsilon < g(x)$ y $h(x) < L + \varepsilon$, por lo que
$$
L - \varepsilon < g(x) \leq f(x) \leq h(x) < L + \varepsilon ,
$$
es decir, $|f(x) - L| < \varepsilon$.
:::
::::

:::teorema{#limitata-per-infinitesima titolo="Producto de una función acotada y un infinitésimo"}
Si $|f(x)| \leq C$ en un entorno de $x_0$ y $g(x) \to 0$, entonces $f(x)\,g(x) \to 0$. Se deduce del **teorema de comparación**, pues $0 \leq |f(x) g(x)| \leq C\,|g(x)| \to 0$.
$$
\lim_{x \to +\infty} \frac{\sin x}{x} = 0 \qquad\text{porque } |\sin x| \leq 1 \text{ y } \frac{1}{x} \to 0 .
$$
El límite de $\sin x$ cuando $x \to +\infty$ no existe. El teorema exige *únicamente* que $\sin x$ esté **acotada**.

::grafico{f="sin(x)/x;1/x;-1/x" xmin=0 xmax=20 ymin=-0.6 ymax=1.2 titolo="$y = \dfrac{\sin x}{x}$ se mantiene entre $-\dfrac{1}{x}$ (en rojo) y $\dfrac{1}{x}$ (a trazos), que tienden a $0$ cuando $x \to +\infty$"}

:::

## Operaciones con límites y formas indeterminadas

:::teorema{#algebra-dei-limiti titolo="Límites de la suma, el producto y el cociente"}
Si $f(x) \to L$ y $g(x) \to M$ con $L, M \in \mathbb{R}$, entonces
$$
\begin{gathered}
f(x) + g(x) \to L + M, \qquad f(x)\,g(x) \to L M, \\[4pt]
\frac{f(x)}{g(x)} \to \frac{L}{M} \quad \text{si } M \neq 0 .
\end{gathered}
$$
Para límites infinitos se cumplen las siguientes reglas ($L \in \mathbb{R}$, $0^{+}$ indica una cantidad que tiende a $0$ sin dejar de ser positiva y los casos con los signos cambiados son simétricos):
$$
\begin{gathered}
L + \infty = +\infty, \qquad +\infty + \infty = +\infty, \\[4pt]
L \cdot (+\infty) = +\infty \ \ (L > 0), \qquad \frac{L}{\pm\infty} = 0, \\[6pt]
\frac{L}{0^{+}} = +\infty \ \ (L > 0).
\end{gathered}
$$
:::

:::definizione{#forme-indeterminate titolo="Formas indeterminadas"}
$$
\begin{gathered}
+\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{0}{0}, \qquad \frac{\infty}{\infty}, \\[6pt]
1^{\infty}, \qquad 0^{0}, \qquad \infty^{0}
\end{gathered}
$$
En estos casos el valor del límite *no* queda determinado por los límites de las partes y depende de las funciones. Cuando $x \to +\infty$, los cocientes $\dfrac{x}{x}$, $\dfrac{x^2}{x}$, $\dfrac{x}{x^2}$ son todos de la forma $\dfrac{\infty}{\infty}$ y tienden a $1$, $+\infty$, $0$. El cálculo prosigue transformando la expresión mediante factorización, extracción del término dominante como factor común, racionalización o límites notables y, en el capítulo sobre derivadas, mediante la fórmula de Taylor y la regla de L'Hôpital.
:::

:::attenzione
$\dfrac{L}{0}$ con $L \neq 0$ *no* es una forma indeterminada. El límite es **infinito** y su signo depende del signo de $L$ y del signo con el que el denominador tiende a $0$. Por ejemplo, $\displaystyle\lim_{x \to 1^{+}} \frac{2}{x - 1} = +\infty$ y $\displaystyle\lim_{x \to 1^{-}} \frac{2}{x - 1} = -\infty$.
:::

:::esempio{titolo="Extracción del término dominante como factor común"}
$$
\lim_{x \to +\infty} \frac{2x^3 - x}{5x^3 + x^2 + 1}
= \lim_{x \to +\infty} \frac{x^3\left(2 - \dfrac{1}{x^2}\right)}{x^3\left(5 + \dfrac{1}{x} + \dfrac{1}{x^3}\right)}
= \frac{2}{5}
$$
Tras simplificar $x^3$, los términos $\dfrac{1}{x^2}$, $\dfrac{1}{x}$, $\dfrac{1}{x^3}$ tienden a $0$. En un cociente de polinomios, cuando $x \to \pm\infty$, *solo* importan los **términos de mayor grado**.
:::

:::teorema{#limite-funzione-composta titolo="Límite de una función compuesta"}
Si $g(x) \to y_0$ cuando $x \to x_0$, $f(y) \to L$ cuando $y \to y_0$ y $g(x) \neq y_0$ en un entorno de $x_0$ (condición *innecesaria* si $f$ es continua en $y_0$), entonces $f(g(x)) \to L$ cuando $x \to x_0$. Permite efectuar la sustitución $y = g(x)$ en un límite, es decir, el **cambio de variable** con el que se aplican los límites notables.
$$
\lim_{x \to 0} \frac{\sin 3x}{x}
= \lim_{x \to 0} 3 \cdot \frac{\sin 3x}{3x}
= 3 \cdot \lim_{y \to 0} \frac{\sin y}{y}
= 3
\qquad (y = 3x \to 0)
$$
:::

## Límites notables

::::teorema{#limite-notevole-seno titolo="Límite notable del seno"}
$$
\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad
\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}, \qquad
\lim_{x \to 0} \frac{\tan x}{x} = 1
$$
El segundo se deduce del primero al multiplicar por $1 + \cos x$, pues $\dfrac{1 - \cos x}{x^2} = \left(\dfrac{\sin x}{x}\right)^2 \dfrac{1}{1 + \cos x} \to \dfrac{1}{2}$. El tercero se deduce de $\dfrac{\tan x}{x} = \dfrac{\sin x}{x} \cdot \dfrac{1}{\cos x}$.

:::dimostrazione
Para $0 < x < \dfrac{\pi}{2}$, en la circunferencia de radio $1$, el triángulo de vértices $O$, $(1,0)$, $(\cos x, \sin x)$ tiene área $\dfrac{\sin x}{2}$, el sector de ángulo $x$ tiene área $\dfrac{x}{2}$ y el triángulo de vértices $O$, $(1,0)$, $(1, \tan x)$ tiene área $\dfrac{\tan x}{2}$. El primer triángulo está contenido en el sector y este, en el segundo triángulo, por lo que $\sin x \leq x \leq \tan x$. Al dividir por $\sin x > 0$ se obtiene $1 \leq \dfrac{x}{\sin x} \leq \dfrac{1}{\cos x}$, es decir,
$$
\cos x \leq \frac{\sin x}{x} \leq 1 .
$$
Cuando $x \to 0^+$ se tiene $\cos x \to 1$, por lo que, en virtud del **teorema de comparación**, $\dfrac{\sin x}{x} \to 1$. La función es **par**, de modo que lo mismo se cumple cuando $x \to 0^-$.

::grafico{curve="cos(t),sin(t),0,1.5708" xmin=-0.2 xmax=1.4 ymin=-0.2 ymax=1.2 uguale=1 segmenti="0,0,1,0.8423;1,0,1,0.8423;0.7648,0.6442,0.7648,0;0.7648,0.6442,1,0" punti="0.7648,0.6442,pieno;1,0.8423,pieno" etichette="0.6,0.25,sin x;1.04,0.4,tan x;0.2,0.06,x" titolo="Para $0 < x < \dfrac{\pi}{2}$, el triángulo de vértices $O$, $(1, 0)$, $(\cos x, \sin x)$ está contenido en el sector de ángulo $x$, que a su vez está contenido en el triángulo de vértices $O$, $(1, 0)$, $(1, \tan x)$"}

:::
::::

:::richiamo{titolo="Teorema de comparación"}
Si $g(x) \leq f(x) \leq h(x)$ en un entorno de $x_0$ y $g(x) \to L$, $h(x) \to L$, entonces $f(x) \to L$.
:::

:::teorema{#limiti-notevoli-esponenziale titolo="Límites notables exponenciales y logarítmicos"}
$$
\begin{gathered}
\lim_{x \to \pm\infty} \left(1 + \frac{1}{x}\right)^{x} = e, \qquad
\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1, \\[8pt]
\lim_{x \to 0} \frac{e^{x} - 1}{x} = 1, \qquad
\lim_{x \to 0} \frac{(1 + x)^{\alpha} - 1}{x} = \alpha \quad (\alpha \in \mathbb{R})
\end{gathered}
$$
El primero es la definición del número $e$ extendida de las sucesiones a las funciones y se *da por supuesto*. El segundo se deduce del primero tomando $x = \dfrac{1}{t}$, pues $\dfrac{\ln(1 + x)}{x} = \ln\left(\left(1 + \dfrac{1}{t}\right)^{t}\right) \to \ln e = 1$ por la **continuidad del logaritmo**. El tercero se deduce del segundo tomando $y = e^x - 1$, es decir, $x = \ln(1 + y)$, pues $\dfrac{e^x - 1}{x} = \dfrac{y}{\ln(1 + y)} \to 1$. El cuarto, para $\alpha \neq 0$, se obtiene escribiendo $(1 + x)^{\alpha} = e^{\alpha \ln(1 + x)}$:
$$
\frac{(1 + x)^{\alpha} - 1}{x}
= \frac{e^{\alpha \ln(1 + x)} - 1}{\alpha \ln(1 + x)} \cdot \alpha \cdot \frac{\ln(1 + x)}{x}
\to 1 \cdot \alpha \cdot 1 ;
$$
para $\alpha = 0$ el cociente es idénticamente nulo.
:::

:::esempio
$$
\lim_{x \to 0} \frac{e^{2x} - 1}{\sin x}
= \lim_{x \to 0} \frac{e^{2x} - 1}{2x} \cdot \frac{x}{\sin x} \cdot 2
= 1 \cdot 1 \cdot 2 = 2
$$
Cada factor se reduce a un **límite notable** mediante la sustitución adecuada. En el primero se usa $2x \to 0$ y en el segundo, el recíproco del límite del seno.
:::

:::attenzione
Los límites notables se cumplen cuando el argumento tiende a $0$ (o al infinito, en el caso del límite que define $e$). El cociente $\dfrac{\sin x}{x}$ cuando $x \to \pi$ *no* da lugar a un límite notable. El numerador tiende a $0$ y el denominador a $\pi$, por lo que el límite es $0$ sin que aparezca una forma indeterminada.
:::

## Infinitésimos, infinitos y símbolos de Landau

:::definizione{#infinitesimo-infinito titolo="Infinitésimo, infinito, o pequeña"}
$f$ es un **infinitésimo** cuando $x \to x_0$ si $f(x) \to 0$ y es **infinita** si $|f(x)| \to +\infty$. Si $g(x) \neq 0$ cerca de $x_0$, se escribe $f(x) = o(g(x))$ ($f$ es **o pequeña** de $g$) si
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = 0 .
$$
Entre infinitésimos, $f = o(g)$ significa que $f$ tiende a $0$ más deprisa que $g$ y, entre infinitos, que $f$ tiende al infinito más despacio que $g$. El símbolo expresa una aproximación junto con el orden del error. Del límite notable del seno se deduce que $\sin x = x + o(x)$ cuando $x \to 0$, porque $\dfrac{\sin x - x}{x} = \dfrac{\sin x}{x} - 1 \to 0$.
:::

:::definizione{#funzioni-asintotiche titolo="Funciones asintóticamente equivalentes"}
$f(x) \sim g(x)$ cuando $x \to x_0$ si $\dfrac{f(x)}{g(x)} \to 1$. En un producto o en un cociente se puede sustituir una función por otra **asintóticamente equivalente** sin cambiar el límite. Los límites notables se expresan de este modo cuando $x \to 0$:
$$
\begin{gathered}
\sin x \sim x, \qquad 1 - \cos x \sim \frac{x^2}{2}, \qquad e^x - 1 \sim x, \\[6pt]
\ln(1 + x) \sim x, \qquad (1 + x)^{\alpha} - 1 \sim \alpha x .
\end{gathered}
$$
:::

:::attenzione
La sustitución por una función asintóticamente equivalente es válida en productos y cocientes, *no* en sumas y diferencias. Cuando $x \to 0$ se tiene $\sin x \sim x$, pero $\sin x - x$ no es asintóticamente equivalente a $x - x = 0$. El límite de $\dfrac{\sin x - x}{x^3}$ vale $-\dfrac{1}{6}$ (**fórmula de Taylor**), mientras que la sustitución daría $0$.
:::

:::teorema{#gerarchia-degli-infiniti titolo="Jerarquía de los infinitos"}
Para $\alpha > 0$, $\beta > 0$, $a > 1$:
$$
\lim_{x \to +\infty} \frac{(\ln x)^{\beta}}{x^{\alpha}} = 0, \qquad
\lim_{x \to +\infty} \frac{x^{\alpha}}{a^{x}} = 0 .
$$
Cuando $x \to +\infty$, los logaritmos crecen más despacio que *cualquier* potencia y las potencias, más despacio que cualquier exponencial de base mayor que $1$. Esto permite resolver formas $\dfrac{\infty}{\infty}$ con funciones de distinto tipo, en las que no cabe extraer como factor común el término de mayor grado. La demostración utiliza el cálculo diferencial y se deja para ese capítulo.
$$
\lim_{x \to +\infty} \frac{x^3 + \ln x}{2^{x} + x^{5}}
= \lim_{x \to +\infty} \frac{x^{3}\left(1 + \dfrac{\ln x}{x^{3}}\right)}{2^{x}\left(1 + \dfrac{x^{5}}{2^{x}}\right)}
= \lim_{x \to +\infty} \frac{x^{3}}{2^{x}} \cdot \frac{1 + 0}{1 + 0} = 0
$$
En cada miembro se extrae como factor común el término que crece más deprisa según la **jerarquía**.
:::

## Asíntotas

:::definizione{#definizione-asintoti titolo="Asíntotas"}
- $x = x_0$ es una **asíntota vertical** si *al menos uno* de los límites laterales de $f$ en $x_0$ es infinito.
- $y = L$ es una **asíntota horizontal** cuando $x \to +\infty$ si $f(x) \to L \in \mathbb{R}$. Análogamente cuando $x \to -\infty$.
- $y = mx + q$ con $m \neq 0$ es una **asíntota oblicua** cuando $x \to +\infty$ si
$$
\begin{cases}
\displaystyle m = \lim_{x \to +\infty} \frac{f(x)}{x} \in \mathbb{R}, \ m \neq 0 \\[10pt]
\displaystyle q = \lim_{x \to +\infty} \bigl( f(x) - m x \bigr) \in \mathbb{R}
\end{cases}
$$
y análogamente cuando $x \to -\infty$.

Deben cumplirse *ambas* condiciones de la asíntota oblicua. Si $m$ existe y es finito, pero $q$ es infinito o no existe, no hay asíntota oblicua. Las asíntotas describen la gráfica en los extremos del dominio y se retoman en el estudio de funciones.

::grafico{f="x^2/(x-1);x+1" xmin=-5 xmax=6 ymin=-8 ymax=10 asintoti="x=1" titolo="$y = \dfrac{x^2}{x - 1}$: asíntota vertical $x = 1$ y asíntota oblicua $y = x + 1$ (a trazos)"}

:::

:::esempio
$f(x) = \dfrac{x^2 + 1}{x}$:
$$
\begin{gathered}
m = \lim_{x \to \pm\infty} \frac{x^2 + 1}{x^2} = 1, \\[6pt]
q = \lim_{x \to \pm\infty} \left( \frac{x^2 + 1}{x} - x \right)
= \lim_{x \to \pm\infty} \frac{1}{x} = 0 ,
\end{gathered}
$$
por lo que $y = x$ es una **asíntota oblicua** por ambos lados y $x = 0$ es una **asíntota vertical** porque $f(x) \to +\infty$ cuando $x \to 0^+$.

::grafico{f="(x*x+1)/x;x" xmin=-5 xmax=5 ymin=-6 ymax=6 asintoti="x=0" titolo="$y = \dfrac{x^2 + 1}{x}$ con la asíntota vertical $x = 0$ y la asíntota oblicua $y = x$ (a trazos)"}

:::

## Funciones continuas

:::definizione{#funzione-continua titolo="Función continua"}
Sea $f : A \to \mathbb{R}$ y sea $x_0 \in A$ un punto de acumulación de $A$. La función $f$ es **continua** en $x_0$ si
$$
\lim_{x \to x_0} f(x) = f(x_0) ,
$$
es decir, si $f(x_0)$ existe, el límite existe y es finito y ambos valores coinciden. $f$ es continua en $A$ si lo es en *cada* punto. Para una función continua el límite se calcula por **sustitución**, por lo que el cálculo de un límite requiere trabajo *solo* en las formas indeterminadas.
:::

:::teorema{#continuita-funzioni-elementari titolo="Continuidad de las funciones elementales"}
Las funciones polinómicas, racionales, potenciales, exponenciales, logarítmicas y trigonométricas, así como las inversas de estas últimas, son **continuas** en cada punto de su dominio. La suma, el producto, el cociente (con denominador no nulo) y la composición de funciones continuas son funciones continuas. La parte relativa a las operaciones se deduce del teorema sobre los límites de la suma, el producto y el cociente con $L = f(x_0)$ y $M = g(x_0)$. La continuidad de las funciones elementales se deriva de su construcción y se da por supuesta. La continuidad de una función dada se reconoce por su expresión. Así, $\dfrac{e^{x} \sin x}{x^2 + 1}$ es **continua** en $\mathbb{R}$ porque es el cociente de dos funciones continuas cuyo denominador nunca se anula.
:::

:::definizione{#discontinuita titolo="Puntos de discontinuidad"}
Sea $x_0$ un punto de acumulación del dominio de $f$. Si $x_0$ no pertenece al dominio o bien pertenece a él y $f$ no es continua en $x_0$, el punto presenta una discontinuidad

- **evitable**, si el límite existe, es finito y se cumple que su valor es distinto de $f(x_0)$ o que $f(x_0)$ no está definido. Se elimina asignando a la función en $x_0$ el valor del límite.
- **de salto** (de primera especie), si los límites laterales existen, son finitos y distintos.
- **de segunda especie**, en cualquier otro caso, es decir, si al menos un límite lateral es infinito o no existe.

::grafico{f="(x^2-1)/(x-1)" xmin=-2 xmax=3 ymin=-1 ymax=4 punti="1,2,vuoto" titolo="$y = \dfrac{x^2 - 1}{x - 1}$ no está definida en $x = 1$ y el límite vale $2$. La discontinuidad es evitable"}

:::

:::esempio
$\dfrac{\sin x}{x}$ en $0$ presenta una discontinuidad **evitable**, pues el límite vale $1$. La función signo, $\operatorname{sgn}(x) = \pm 1$ para $x \gtrless 0$, presenta en $0$ una discontinuidad de **salto**, pues los límites laterales valen $1$ y $-1$. $\dfrac{1}{x}$ en $0$ presenta una discontinuidad de **segunda especie**, pues los límites laterales son infinitos.

::grafico{f="x/abs(x)" xmin=-3 xmax=3 ymin=-2 ymax=2 punti="0,1,vuoto;0,-1,vuoto" titolo="$y = \operatorname{sgn}(x)$: en $0$ los límites laterales valen $1$ y $-1$, por lo que hay una discontinuidad de salto"}

:::

## Teoremas sobre funciones continuas

Se cumplen para $f$ continua en un intervalo cerrado y acotado $[a, b]$. Si falta una de las dos hipótesis, las conclusiones *pueden* no cumplirse, como muestran los ejemplos.

::::teorema{#teorema-degli-zeri titolo="Teorema de Bolzano"}
Si $f$ es continua en $[a, b]$ y $f(a)\, f(b) < 0$, existe $c \in (a, b)$ tal que $f(c) = 0$. Garantiza una solución de $f(x) = 0$ *sin* resolver la ecuación. Permite localizar las raíces de ecuaciones que no se pueden resolver por métodos algebraicos, como $x = \cos x$, y contar los ceros en el estudio de funciones.
$$
x^3 + x - 1 = 0 \text{ tiene una solución en } (0, 1): \quad f(0) = -1 < 0, \ f(1) = 1 > 0 .
$$

::grafico{f="x^3+x-1" xmin=-0.5 xmax=1.5 ymin=-2 ymax=2 punti="0,-1,pieno;1,1,pieno;0.6823,0,pieno,c" titolo="$f(x) = x^3 + x - 1$ es continua, $f(0) = -1 < 0$ y $f(1) = 1 > 0$, por lo que la gráfica corta el eje $x$ en un punto $c \in (0, 1)$"}

:::dimostrazione
Supongamos que $f(a) < 0 < f(b)$ (el caso opuesto es análogo) y sea $E = \{ x \in [a, b] : f(x) < 0 \}$. $E$ contiene a $a$ y está acotado superiormente por $b$, por lo que existe $c = \sup E \in [a, b]$. Si se cumpliera $f(c) < 0$, por la **conservación del signo** se tendría $f < 0$ en un entorno de $c$. Puesto que $f(b) > 0$, se tiene $c < b$ y el entorno contendría puntos de $E$ mayores que $c$, en contra de la definición de **supremo**. Si se cumpliera $f(c) > 0$, se tendría $f > 0$ en un entorno $(c - \delta, c + \delta)$. Puesto que $f(a) < 0$, se tiene $c > a$, ningún punto de $(c - \delta, c]$ pertenece a $E$ y, como $c = \sup E$, tampoco le pertenece ningún punto mayor que $c$, por lo que $c - \delta$ sería una cota superior de $E$ menor que $c$, lo cual es absurdo. Por tanto, $f(c) = 0$, y $c \neq a, b$ porque $f(a), f(b) \neq 0$.
:::
::::

:::richiamo{titolo="Conservación del signo"}
Si $f(x) \to L \neq 0$ cuando $x \to x_0$, en un entorno de $x_0$ la función tiene el signo de $L$ (en los puntos distintos de $x_0$).
:::

:::attenzione
Sin continuidad el teorema **no se aplica**. La función dada por $f(x) = -1$ para $x \in [0, 1)$ y $f(x) = 1$ para $x \in [1, 2]$ cambia de signo en $[0, 2]$ y nunca se anula.

::grafico{f="(x-1)/abs(x-1)+0*sqrt(x*(2-x))" xmin=-0.5 xmax=2.5 ymin=-1.6 ymax=1.6 punti="0,-1,pieno;1,-1,vuoto;1,1,pieno;2,1,pieno" titolo="La función vale $-1$ en $[0, 1)$ y $1$ en $[1, 2]$. Cambia de signo sin anularse porque no es continua en $x = 1$"}

:::

::::teorema{#metodo-di-bisezione titolo="Método de bisección"}
Sea $f$ continua en $[a, b]$ con $f(a)\, f(b) < 0$. Se toman $a_0 = a$ y $b_0 = b$ y, para cada $n \geq 0$, se calcula el punto medio
$$
c_n = \frac{a_n + b_n}{2} .
$$
Si $f(c_n) = 0$, el punto $c_n$ es un cero de $f$ y el procedimiento termina. En caso contrario, $f$ toma valores de signo opuesto en los extremos de *uno solo* de los dos intervalos $[a_n, c_n]$ y $[c_n, b_n]$, y se toma ese intervalo como $[a_{n+1}, b_{n+1}]$. Si el procedimiento no termina, las sucesiones $(a_n)$ y $(b_n)$ convergen al mismo punto $\xi \in [a, b]$, se cumple $f(\xi) = 0$ y
$$
|c_n - \xi| \leq \frac{b - a}{2^{n+1}} \qquad \text{para todo } n .
$$
El método permite calcular un cero con la aproximación deseada. En cada paso, la estimación del error se reduce a la mitad y el número de pasos necesarios para que el error sea menor que $\varepsilon$ se obtiene de la inecuación $\dfrac{b - a}{2^{n+1}} < \varepsilon$. La demostración constituye también una segunda demostración del teorema de Bolzano.

:::dimostrazione
Por construcción, para todo $n$ se cumplen las relaciones
$$
a_n \leq a_{n+1} \leq b_{n+1} \leq b_n , \qquad b_n - a_n = \frac{b - a}{2^n} , \qquad f(a_n)\, f(b_n) < 0 .
$$
La sucesión $(a_n)$ es creciente y está acotada superiormente por $b$, y la sucesión $(b_n)$ es decreciente y está acotada inferiormente por $a$, por lo que, en virtud del **teorema de las sucesiones monótonas**, ambas convergen. Sean $\xi$ y $\eta$ sus límites. Puesto que $b_n - a_n \to 0$, se tiene $\eta - \xi = 0$, por lo que las dos sucesiones tienen el mismo límite $\xi$, que pertenece a $[a, b]$. La función $f$ es continua en $\xi$, por lo que $f(a_n) \to f(\xi)$ y $f(b_n) \to f(\xi)$, y el producto $f(a_n)\, f(b_n)$ tiende a $f(\xi)^2$. Los términos de este producto son todos negativos, por lo que el límite satisface $f(\xi)^2 \leq 0$ y de ello se deduce $f(\xi) = 0$. Por último, tanto $\xi$ como $c_n$ pertenecen a $[a_n, b_n]$ y $c_n$ es su punto medio, por lo que
$$
|c_n - \xi| \leq \frac{b_n - a_n}{2} = \frac{b - a}{2^{n+1}} .
$$
:::
::::

:::richiamo{titolo="Teorema de las sucesiones monótonas"}
Toda sucesión monótona y acotada es convergente.
:::

:::esempio{titolo="Cálculo aproximado de una raíz cuadrada"}
El número $\sqrt{2}$ es el cero positivo de $f(x) = x^2 - 2$, que es continua y cumple $f(1) = -1 < 0$ y $f(2) = 2 > 0$. El método de bisección en $[1, 2]$ da
$$
\begin{aligned}
c_0 &= \frac{3}{2} , & f(c_0) &= \frac{1}{4} > 0 , & [a_1, b_1] &= \left[ 1, \frac{3}{2} \right] \\[8pt]
c_1 &= \frac{5}{4} , & f(c_1) &= -\frac{7}{16} < 0 , & [a_2, b_2] &= \left[ \frac{5}{4}, \frac{3}{2} \right] \\[8pt]
c_2 &= \frac{11}{8} , & f(c_2) &= -\frac{7}{64} < 0 , & [a_3, b_3] &= \left[ \frac{11}{8}, \frac{3}{2} \right] \\[8pt]
c_3 &= \frac{23}{16} , & f(c_3) &= \frac{17}{256} > 0 , & [a_4, b_4] &= \left[ \frac{11}{8}, \frac{23}{16} \right] \\[8pt]
c_4 &= \frac{45}{32} , & f(c_4) &= -\frac{23}{1024} < 0 , & [a_5, b_5] &= \left[ \frac{45}{32}, \frac{23}{16} \right]
\end{aligned}
$$
Tras cinco pasos se obtiene $\dfrac{45}{32} \leq \sqrt{2} \leq \dfrac{23}{16}$, es decir, $1{,}40625 \leq \sqrt{2} \leq 1{,}4375$, y el punto medio $c_5 = \dfrac{91}{64} \approx 1{,}4219$ aproxima $\sqrt{2}$ con un error no superior a $\dfrac{1}{64}$. Para un error menor que $\dfrac{1}{1000}$ se necesita que $2^{n+1} > 1000$, lo que se cumple a partir de $n = 9$, porque $2^{10} = 1024$. El mismo procedimiento, aplicado a $f(x) = x^2 - k$ con $k > 0$, permite aproximar $\sqrt{k}$.
:::

::::teorema{#teorema-di-weierstrass titolo="Teorema de Weierstrass"}
Si $f$ es continua en $[a, b]$, alcanza un **máximo y un mínimo**, es decir, existen $x_m, x_M \in [a, b]$ tales que $f(x_m) \leq f(x) \leq f(x_M)$ para todo $x \in [a, b]$. Garantiza que el problema de hallar el máximo y el mínimo en un intervalo cerrado y acotado tiene solución. El cálculo diferencial permite determinar dónde buscarla.

- $f(x) = x$ en $(0, 1)$ es continua y no tiene máximo ni mínimo, porque el intervalo *no* es cerrado.
- $f(x) = \dfrac{1}{x}$ en $(0, 1]$ es continua y no tiene máximo, porque el intervalo no es cerrado en $0$ y la función no está acotada.

:::dimostrazione
Se construye una sucesión de puntos en los que los valores de $f$ tienden al supremo y se extrae de ella una subsucesión convergente. Sea $M = \sup \{ f(x) : x \in [a, b] \}$, finito o igual a $+\infty$. Por las propiedades del supremo existe una sucesión $(x_n)$ de puntos de $[a, b]$ tal que $f(x_n) \to M$. La sucesión $(x_n)$ está acotada, por lo que, en virtud del **teorema de Bolzano-Weierstrass**, admite una subsucesión $(x_{n_k})$ que converge a un punto $x_M$. De $a \leq x_{n_k} \leq b$ se deduce, al pasar al límite, $a \leq x_M \leq b$, es decir, $x_M \in [a, b]$. Puesto que $f$ es continua en $x_M$, se tiene $f(x_{n_k}) \to f(x_M)$. Por otra parte, $\left( f(x_{n_k}) \right)$ es una subsucesión de $\left( f(x_n) \right)$, por lo que tiende a $M$. Por la **unicidad del límite**, $M = f(x_M)$. El supremo es finito y es un valor que alcanza la función, por lo que es el máximo. Para el mínimo se aplica el mismo razonamiento a $-f$.
:::
::::

:::richiamo{titolo="Teorema de Bolzano-Weierstrass"}
Toda sucesión acotada admite una subsucesión convergente. El teorema se demuestra en el capítulo sobre sucesiones.
:::

::::teorema{#valori-intermedi titolo="Teorema de los valores intermedios"}
Si $f$ es continua en $[a, b]$ con mínimo $m$ y máximo $M$, para todo $y \in [m, M]$ existe $x \in [a, b]$ tal que $f(x) = y$, es decir, la **imagen** de $[a, b]$ es el intervalo $[m, M]$. Una función continua en un intervalo toma *todos* los valores comprendidos entre dos valores que alcanza. Así se determina la imagen de una función y se cuentan las soluciones de $f(x) = k$. Sin continuidad no se cumple. La función que vale $-1$ en $[0, 1)$ y $1$ en $[1, 2]$ toma los valores $-1$ y $1$, pero no el valor $0$. Tampoco se cumple si el dominio no es un intervalo. La función $\dfrac{1}{x}$ es continua en el conjunto $[-1, 1] \setminus \{0\}$, toma los valores $-1$ y $1$ y no toma el valor $0$.

:::dimostrazione
Para $y = m$ o $y = M$, la conclusión es el **teorema de Weierstrass**. Para $m < y < M$ se define $g(x) = f(x) - y$, continua, con $g(x_m) = m - y < 0$ y $g(x_M) = M - y > 0$. Por el **teorema de Bolzano** aplicado al intervalo de extremos $x_m$ y $x_M$, existe $x$ tal que $g(x) = 0$, es decir, $f(x) = y$.
:::
::::

:::richiamo{titolo="Teorema de Bolzano"}
Si $f$ es continua en $[a, b]$ y $f(a)\, f(b) < 0$, existe $c \in (a, b)$ tal que $f(c) = 0$.
:::
