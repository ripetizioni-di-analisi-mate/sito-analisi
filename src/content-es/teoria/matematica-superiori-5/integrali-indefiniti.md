---
titolo: "Integrales indefinidas"
sommario: "Qué son las primitivas de una función y la integral indefinida, cómo se calculan las integrales inmediatas y las de funciones compuestas, cómo se aplican la integración por cambio de variable y la integración por partes y cómo se integran las funciones racionales con denominador de primer y segundo grado."
---

## Primitivas e integral indefinida

:::definizione{#primitiva titolo="Primitiva"}
En el tema de las derivadas asociamos a cada función derivable su derivada. Aquí resolvemos el problema inverso, es decir, buscamos una función cuya derivada conocemos. Sea $f$ una función definida en un intervalo $I$. Una función $F$ derivable en $I$ se llama **primitiva** de $f$ en $I$ si
$$
F'(x) = f(x) \qquad \text{para todo } x \text{ de } I .
$$
Por ejemplo, $F(x) = x^2$ es una primitiva de $f(x) = 2x$ en $\mathbb{R}$ porque $\left( x^2 \right)' = 2x$. También $x^2 + 5$ y $x^2 - 7$ son primitivas de $2x$ porque la derivada de una constante es $0$. Por tanto, si una función tiene una primitiva, tiene infinitas.
:::

:::richiamo{titolo="Funciones con derivada nula"}
Sea $g$ una función derivable en un intervalo $I$, con $g'(x) = 0$ para todo $x$ de $I$. Entonces $g$ es constante en $I$.
:::

:::teorema{#primitive-di-una-funzione titolo="Primitivas de una misma función"}
Sea $F$ una primitiva de $f$ en el intervalo $I$. Entonces las primitivas de $f$ en $I$ son *todas y solo* las funciones de la forma
$$
F(x) + c , \qquad \text{con } c \text{ número real} .
$$
Cada función $F(x) + c$ es una primitiva porque su derivada es $F'(x) = f(x)$. Recíprocamente, si $G$ es otra primitiva, la diferencia $G - F$ tiene derivada $f - f = 0$ en todo el intervalo. Por el teorema sobre las funciones con derivada nula, que se estudia en el tema de los teoremas del cálculo diferencial, la diferencia es una constante $c$ y, por tanto, $G = F + c$.

Así, la gráfica de una primitiva se obtiene a partir de la de otra mediante una traslación vertical. Por ejemplo, las primitivas de $f(x) = x^2 - 1$ son las funciones $\dfrac{x^3}{3} - x + c$. Para cada abscisa, sus gráficas tienen la misma pendiente, igual a $f(x)$.

::grafico{f="x^3/3-x;x^3/3-x+2" segmenti="2,0.667,2,2.667;-2,-0.667,-2,1.333" xmin=-3 xmax=3 ymin=-3 ymax=5 legenda="y = \dfrac{x^3}{3} - x;y = \dfrac{x^3}{3} - x + 2" titolo="Dos primitivas de $f(x) = x^2 - 1$. Para cada abscisa, la distancia vertical entre sus gráficas es $2$ y ambas tienen la misma pendiente $f(x)$"}

:::

:::definizione{#integrale-indefinito titolo="Integral indefinida"}
La **integral indefinida** de $f$ es el conjunto de todas las primitivas de $f$ y se escribe
$$
\int f(x)\,dx = F(x) + c ,
$$
donde $F$ es una primitiva cualquiera de $f$ y $c$ es una constante arbitraria, llamada **constante de integración**. La función $f$ se llama **integrando** y el símbolo $dx$ indica que la variable de integración es $x$. Veamos algunos ejemplos.
$$
\int 3x^2\,dx = x^3 + c ,
\qquad
\int \cos x\,dx = \sin x + c .
$$
Podemos comprobar cualquier integral indefinida derivando el resultado, ya que la derivada de $F(x) + c$ debe ser el integrando. En el primer ejemplo, $\left( x^3 + c \right)' = 3x^2$.
:::

:::teorema{#esistenza-primitive titolo="Existencia de primitivas"}
Toda función continua en un intervalo tiene una primitiva en ese intervalo.

Las funciones que aparecen en los ejercicios, como los polinomios, las funciones racionales, las raíces, las exponenciales, los logaritmos y las funciones trigonométricas, son continuas en los intervalos en los que están definidas, de modo que tienen primitivas en esos intervalos. Por ejemplo, $f(x) = \dfrac{1}{x^2 + 1}$ es continua en todo $\mathbb{R}$, por lo que tiene primitivas en $\mathbb{R}$. Una de ellas es $\arctan x$, como se ve en la tabla de integrales inmediatas. El teorema se demuestra mediante el teorema fundamental del cálculo integral en el tema de las integrales definidas.
:::

:::osservazione{#grafico-primitiva titolo="De la gráfica de una función a la de una de sus primitivas"}
Como $F'(x) = f(x)$, el signo de $f$ es el de la derivada de $F$. Por el criterio de monotonía, una primitiva $F$ es creciente en los intervalos en los que $f > 0$ y decreciente en los intervalos en los que $f < 0$. En los puntos en los que $f$ cambia de signo, la gráfica de $F$ presenta un máximo o un mínimo relativo con tangente horizontal.

Por ejemplo, $F(x) = (x - 1)\,e^{x}$ es una primitiva de $f(x) = x\,e^{x}$ porque, por la regla del producto, $F'(x) = e^{x} + (x - 1)\,e^{x} = x\,e^{x}$. La función $f$ es negativa para $x < 0$ y positiva para $x > 0$, de modo que $F$ decrece para $x < 0$, crece para $x > 0$ y tiene un **mínimo** en $x = 0$, donde vale $F(0) = -1$.

::grafico{f="x*exp(x);(x-1)*exp(x)" punti="0,-1,pieno;0,0,pieno" xmin=-4 xmax=2 ymin=-2 ymax=4 legenda="y = x\,e^{x};y = (x - 1)\,e^{x}" titolo="La primitiva $F(x) = (x - 1)\,e^{x}$ de $f(x) = x\,e^{x}$ tiene un mínimo en $x = 0$, donde $f$ pasa de tomar valores negativos a tomar valores positivos"}

:::

:::osservazione{#primitiva-per-un-punto titolo="Primitiva cuya gráfica pasa por un punto"}
Entre las infinitas primitivas de $f$, solo hay una cuya gráfica pasa por un punto dado $P(x_0, y_0)$, con $x_0$ en el intervalo. En efecto, la condición $F(x_0) + c = y_0$ determina el valor de $c$. Por ejemplo, las primitivas de $f(x) = 6x - 2$ son $3x^2 - 2x + c$. La primitiva cuya gráfica pasa por $P(1, 4)$ cumple $3 - 2 + c = 4$, de donde $c = 3$. Por tanto, la primitiva buscada es
$$
F(x) = 3x^2 - 2x + 3 .
$$

::grafico{f="3*x^2-2*x;3*x^2-2*x+3" punti="1,4,pieno,P" xmin=-2 xmax=3 ymin=-2 ymax=10 legenda="y = 3x^2 - 2x;y = 3x^2 - 2x + 3" titolo="Entre las primitivas de $f(x) = 6x - 2$, la función $F(x) = 3x^2 - 2x + 3$ es aquella cuya gráfica pasa por $P(1, 4)$"}

:::

:::osservazione{#moto-da-accelerazione titolo="Velocidad y posición a partir de la aceleración"}
En física, la velocidad es la derivada de la posición y la aceleración es la derivada de la velocidad, como vimos en el tema de las derivadas. Por tanto, la velocidad $v(t)$ es una primitiva de la aceleración $a(t)$ y la función de posición $s(t)$ es una primitiva de la velocidad. Las constantes de integración se determinan a partir de la velocidad y la posición en el instante inicial.

Por ejemplo, un cuerpo se mueve en línea recta con aceleración $a(t) = 6t - 2$, expresada en $\mathrm{m/s^2}$, y en el instante $t = 0$ se encuentra en $s = 0$ con velocidad $1\,\mathrm{m/s}$. Entonces
$$
v(t) = \int (6t - 2)\,dt = 3t^2 - 2t + c_1 ,
\qquad
v(0) = 1 \;\Longrightarrow\; c_1 = 1 ,
$$
$$
s(t) = \int \left( 3t^2 - 2t + 1 \right) dt = t^3 - t^2 + t + c_2 ,
\qquad
s(0) = 0 \;\Longrightarrow\; c_2 = 0 .
$$
Por tanto, en el instante $t = 2\,\mathrm{s}$ el cuerpo se encuentra en $s(2) = 8 - 4 + 2 = 6\,\mathrm{m}$. Este es un primer ejemplo de ecuación diferencial, es decir, de ecuación cuya incógnita es una función. Las ecuaciones diferenciales se estudian en el tema correspondiente.

::grafico{f="x^3-x^2+x" punti="2,6,pieno" segmenti="2,0,2,6;0,6,2,6" xmin=-1 xmax=3 ymin=-2 ymax=10 nomi="t,s" legenda="s = t^3 - t^2 + t" titolo="La función de posición $s(t) = t^3 - t^2 + t$ es la primitiva de $v(t) = 3t^2 - 2t + 1$ que vale $0$ para $t = 0$. En el instante $t = 2$ el cuerpo se encuentra en $s = 6$"}

:::

## Propiedades de linealidad

:::teorema{#linearita titolo="Linealidad de la integral indefinida"}
Sean $f$ y $g$ dos funciones que tienen primitivas en un intervalo y sea $k$ un número real. Salvo constantes de integración, se cumple
$$
\int k\,f(x)\,dx = k \int f(x)\,dx ,
\qquad
\int \big( f(x) + g(x) \big)\,dx = \int f(x)\,dx + \int g(x)\,dx .
$$
En otras palabras, podemos sacar un factor constante fuera del signo de integral y la integral de una suma es la suma de las integrales. Las dos fórmulas se deducen de las reglas de derivación del producto por una constante y de la suma. Gracias a la linealidad, podemos integrar un polinomio término a término.
$$
\int \left( 4x^3 - 6x + 2 \right) dx = 4 \cdot \frac{x^4}{4} - 6 \cdot \frac{x^2}{2} + 2x + c = x^4 - 3x^2 + 2x + c .
$$
Las constantes de integración de los distintos términos se suman y dan una única constante $c$.
:::

:::attenzione
En general, la integral de un producto es distinta del producto de las integrales. Para $f(x) = g(x) = x$, el producto es $x^2$ y su integral es $\dfrac{x^3}{3} + c$. En cambio, el producto de las primitivas $\dfrac{x^2}{2} \cdot \dfrac{x^2}{2} = \dfrac{x^4}{4}$ tiene derivada $x^3$, distinta de $x^2$. Para integrar productos se utilizan el cambio de variable y la integración por partes.
:::

## Integrales inmediatas

:::teorema{#integrali-immediati titolo="Integrales inmediatas"}
Al leer en sentido inverso la tabla de derivadas de las funciones elementales obtenemos las **integrales inmediatas**, válidas en los intervalos en los que están definidas las funciones.

| $f(x)$ | $\displaystyle\int f(x)\,dx$ |
| --- | --- |
| $k$ (constante) | $k\,x + c$ |
| $x^{a}$, con $a \neq -1$ | $\dfrac{x^{a + 1}}{a + 1} + c$ |
| $\dfrac{1}{x}$ | $\ln \lvert x \rvert + c$ |
| $e^{x}$ | $e^{x} + c$ |
| $a^{x}$, con $a > 0$ y $a \neq 1$ | $\dfrac{a^{x}}{\ln a} + c$ |
| $\sin x$ | $-\cos x + c$ |
| $\cos x$ | $\sin x + c$ |
| $\dfrac{1}{\cos^2 x}$ | $\tan x + c$ |
| $\dfrac{1}{\sin^2 x}$ | $-\dfrac{\cos x}{\sin x} + c$ |
| $\dfrac{1}{1 + x^2}$ | $\arctan x + c$ |
| $\dfrac{1}{\sqrt{1 - x^2}}$ | $\arcsin x + c$ |

Cada fila se comprueba derivando la expresión de la segunda columna. Por ejemplo, $\left( \dfrac{x^{a + 1}}{a + 1} \right)' = \dfrac{(a + 1)\,x^{a}}{a + 1} = x^{a}$. La condición $a \neq -1$ es necesaria porque para $a = -1$ el denominador $a + 1$ es nulo.
:::

:::esempio{titolo="Raíces y potencias de exponente negativo"}
La fórmula de las potencias también se aplica a raíces e inversos si primero los escribimos como potencias. Para $x > 0$ se tiene $\sqrt{x} = x^{\frac{1}{2}}$ y $\dfrac{1}{x^3} = x^{-3}$, por lo que
$$
\begin{aligned}
\int \left( 3\sqrt{x} - \frac{2}{x^3} \right) dx
&= 3 \int x^{\frac{1}{2}}\,dx - 2 \int x^{-3}\,dx \\[6pt]
&= 3 \cdot \frac{x^{\frac{3}{2}}}{\frac{3}{2}} - 2 \cdot \frac{x^{-2}}{-2} + c \\[6pt]
&= 2\,x^{\frac{3}{2}} + \frac{1}{x^2} + c = 2x\sqrt{x} + \frac{1}{x^2} + c .
\end{aligned}
$$
Del mismo modo, $\displaystyle\int \left( 2\cos x - 3\sin x \right) dx = 2\sin x + 3\cos x + c$ y $\displaystyle\int 2^{x}\,dx = \dfrac{2^{x}}{\ln 2} + c$.
:::

:::osservazione{#primitiva-reciproco titolo="El valor absoluto en la primitiva de la función recíproca"}
La función $\dfrac{1}{x}$ está definida para $x \neq 0$, es decir, en los dos intervalos $x < 0$ y $x > 0$. Para $x > 0$ se tiene $(\ln x)' = \dfrac{1}{x}$. Para $x < 0$ el logaritmo $\ln x$ no está definido, pero $\ln(-x)$ sí lo está y, por la regla de la cadena, se obtiene
$$
\big( \ln(-x) \big)' = \frac{1}{-x} \cdot (-1) = \frac{1}{x} .
$$
Las dos fórmulas se resumen en la expresión $\ln \lvert x \rvert$, que es una primitiva de $\dfrac{1}{x}$ en cada uno de los dos intervalos.

::grafico{f="1/x;log(abs(x))" asintoti="x=0" xmin=-4 xmax=4 ymin=-3 ymax=3 legenda="y = \dfrac{1}{x};y = \ln |x|" titolo="La función $\ln |x|$ es una primitiva de $\dfrac{1}{x}$ tanto para $x < 0$ como para $x > 0$. Donde $\dfrac{1}{x}$ es negativa, la primitiva decrece y, donde es positiva, crece"}

:::

:::osservazione{#primitiva-arcotangente titolo="El arcotangente como primitiva"}
La función $\dfrac{1}{1 + x^2}$ es racional y su primitiva $\arctan x$ es una función trigonométrica inversa. El integrando es positivo en todo $\mathbb{R}$, por lo que el arcotangente es creciente. El valor máximo del integrando es $1$ y se alcanza en $x = 0$. En ese punto, la tangente a la gráfica del arcotangente tiene pendiente $1$. Esta integral se utiliza para integrar funciones racionales cuyo denominador es un polinomio de segundo grado sin raíces reales.

::grafico{f="1/(1+x^2);atan(x)" punti="0,0,pieno;0,1,pieno" asintoti="y=1.5708;y=-1.5708" xmin=-5 xmax=5 ymin=-2 ymax=2 legenda="y = \dfrac{1}{1 + x^2};y = \arctan x" titolo="La función $\arctan x$ es la primitiva de $\dfrac{1}{1 + x^2}$ que vale $0$ en $x = 0$. Sus asíntotas horizontales son $y = \dfrac{\pi}{2}$ y $y = -\dfrac{\pi}{2}$"}

:::

## Integrales de funciones compuestas

:::teorema{#integrali-funzioni-composte titolo="Integrales de funciones compuestas"}
Sea $g$ una función derivable con derivada $g'$ continua. De la regla de la cadena se deducen las siguientes fórmulas.

| integrando | integral |
| --- | --- |
| $g(x)^{a} \cdot g'(x)$, con $a \neq -1$ | $\dfrac{g(x)^{a + 1}}{a + 1} + c$ |
| $\dfrac{g'(x)}{g(x)}$ | $\ln \lvert g(x) \rvert + c$ |
| $e^{g(x)} \cdot g'(x)$ | $e^{g(x)} + c$ |
| $\sin g(x) \cdot g'(x)$ | $-\cos g(x) + c$ |
| $\cos g(x) \cdot g'(x)$ | $\sin g(x) + c$ |
| $\dfrac{g'(x)}{1 + g(x)^2}$ | $\arctan g(x) + c$ |
| $\dfrac{g'(x)}{\sqrt{1 - g(x)^2}}$ | $\arcsin g(x) + c$ |

Cada fórmula se comprueba derivando el segundo miembro. Por ejemplo, la derivada de $e^{g(x)}$ es $e^{g(x)} \cdot g'(x)$. Las fórmulas se utilizan cuando el integrando contiene una función $g(x)$ y, como factor, su derivada $g'(x)$. Por ejemplo, con $g(x) = x^3 + 1$ y $g'(x) = 3x^2$, se obtiene
$$
\int 3x^2 \left( x^3 + 1 \right)^4 dx = \frac{\left( x^3 + 1 \right)^5}{5} + c .
$$
:::

:::esempio{titolo="Derivada de la función interior multiplicada por una constante"}
Cuando en el integrando la derivada $g'(x)$ aparece multiplicada por una constante distinta de la que necesitamos, multiplicamos y dividimos por un número adecuado. En la integral de $\dfrac{x}{x^2 + 4}$, la derivada del denominador es $2x$, por lo que
$$
\int \frac{x}{x^2 + 4}\,dx = \frac{1}{2} \int \frac{2x}{x^2 + 4}\,dx = \frac{1}{2} \ln \left( x^2 + 4 \right) + c ,
$$
donde no hace falta el valor absoluto porque $x^2 + 4 > 0$. Del mismo modo, como la derivada de $-x^2$ es $-2x$, se tiene
$$
\int x\,e^{-x^2}\,dx = -\frac{1}{2} \int (-2x)\,e^{-x^2}\,dx = -\frac{1}{2}\,e^{-x^2} + c .
$$
Otros dos ejemplos son $\displaystyle\int \sin^3 x \cos x\,dx = \dfrac{\sin^4 x}{4} + c$, con $g(x) = \sin x$, y
$$
\int \tan x\,dx = \int \frac{\sin x}{\cos x}\,dx = -\int \frac{-\sin x}{\cos x}\,dx = -\ln \lvert \cos x \rvert + c .
$$
:::

:::teorema{#funzione-interna-lineare titolo="Función interior de primer grado"}
Sea $F$ una primitiva de $f$ y sean $m$ y $q$ números reales, con $m \neq 0$. Entonces
$$
\int f(m x + q)\,dx = \frac{1}{m}\,F(m x + q) + c .
$$
Esta fórmula corresponde al caso de las funciones compuestas con $g(x) = m x + q$, cuya derivada es la constante $m$. Veamos algunos ejemplos.
$$
\int \cos (3x)\,dx = \frac{\sin (3x)}{3} + c ,
\qquad
\int (2x - 1)^5\,dx = \frac{1}{2} \cdot \frac{(2x - 1)^6}{6} + c = \frac{(2x - 1)^6}{12} + c ,
$$
$$
\int \frac{1}{2x + 1}\,dx = \frac{1}{2} \ln \lvert 2x + 1 \rvert + c ,
\qquad
\int e^{-4x}\,dx = -\frac{1}{4}\,e^{-4x} + c .
$$
:::

:::attenzione
La fórmula de las potencias de una función compuesta requiere el factor $g'(x)$. En la integral de $\left( x^2 + 1 \right)^2$ falta el factor $2x$ y la función $\dfrac{\left( x^2 + 1 \right)^3}{3}$ *no* es una primitiva porque su derivada es $2x \left( x^2 + 1 \right)^2$. El factor $2x$ contiene la variable, por lo que no podemos obtenerlo multiplicando y dividiendo por una constante. En este caso desarrollamos el cuadrado.
$$
\int \left( x^2 + 1 \right)^2 dx = \int \left( x^4 + 2x^2 + 1 \right) dx = \frac{x^5}{5} + \frac{2x^3}{3} + x + c .
$$
:::

## Integración por cambio de variable

:::teorema{#integrazione-per-sostituzione titolo="Integración por cambio de variable"}
Sea $f$ una función continua y sea $x = \varphi(t)$ una función invertible y derivable con derivada continua. Entonces
$$
\int f(x)\,dx = \int f\big( \varphi(t) \big)\,\varphi'(t)\,dt ,
$$
y, tras calcular la integral del segundo miembro, volvemos a la variable $x$ sustituyendo $t = \varphi^{-1}(x)$. En la práctica, elegimos una nueva variable $t$ que simplifique el integrando, expresamos $x$ y $dx = \varphi'(t)\,dt$ en función de $t$, integramos respecto de $t$ y volvemos a $x$. La fórmula se deduce de la regla de la cadena. La demostración se estudia en la universidad.

Por ejemplo, en la integral de $\dfrac{1}{1 + \sqrt{x}}$, con $x \geq 0$, hacemos $t = \sqrt{x}$. Entonces $x = t^2$, con $t \geq 0$, y $dx = 2t\,dt$. Como $\dfrac{t}{1 + t} = \dfrac{(1 + t) - 1}{1 + t} = 1 - \dfrac{1}{1 + t}$, obtenemos
$$
\begin{aligned}
\int \frac{1}{1 + \sqrt{x}}\,dx
&= \int \frac{2t}{1 + t}\,dt \\[6pt]
&= 2 \int \left( 1 - \frac{1}{1 + t} \right) dt \\[6pt]
&= 2t - 2 \ln (1 + t) + c \\[6pt]
&= 2\sqrt{x} - 2 \ln \left( 1 + \sqrt{x} \right) + c .
\end{aligned}
$$
No hace falta el valor absoluto porque $1 + t > 0$.
:::

:::esempio{titolo="Cambio de variable para una raíz con radicando de primer grado"}
En la integral de $x\sqrt{x + 1}$, con $x \geq -1$, el radicando es una expresión de primer grado. Hacemos $t = \sqrt{x + 1}$, es decir, $x = t^2 - 1$, con $t \geq 0$, y $dx = 2t\,dt$. El integrando se transforma en $\left( t^2 - 1 \right) t$, por lo que
$$
\begin{aligned}
\int x\sqrt{x + 1}\,dx
&= \int \left( t^2 - 1 \right) t \cdot 2t\,dt \\[6pt]
&= 2 \int \left( t^4 - t^2 \right) dt \\[6pt]
&= \frac{2}{5}\,t^5 - \frac{2}{3}\,t^3 + c \\[6pt]
&= \frac{2}{5}\,(x + 1)^{\frac{5}{2}} - \frac{2}{3}\,(x + 1)^{\frac{3}{2}} + c .
\end{aligned}
$$
Las integrales de funciones compuestas también se pueden calcular por cambio de variable. En la integral de $3x^2 \left( x^3 + 1 \right)^4$, al hacer $t = x^3 + 1$ se obtiene $dt = 3x^2\,dx$ y la integral se transforma en $\displaystyle\int t^4\,dt = \dfrac{t^5}{5} + c$.
:::

:::esempio{titolo="Cambio de variable con la exponencial"}
En la integral de $\dfrac{e^{x}}{e^{2x} + 1}$ hacemos $t = e^{x}$. Entonces $dt = e^{x}\,dx$ y $e^{2x} = t^2$, de modo que
$$
\int \frac{e^{x}}{e^{2x} + 1}\,dx = \int \frac{1}{t^2 + 1}\,dt = \arctan t + c = \arctan \left( e^{x} \right) + c .
$$
El resultado se comprueba derivando, pues $\big( \arctan \left( e^{x} \right) \big)' = \dfrac{e^{x}}{1 + e^{2x}}$.
:::

## Integración por partes

:::teorema{#integrazione-per-parti titolo="Integración por partes"}
Sean $f$ y $g$ dos funciones derivables con derivadas continuas en un intervalo. Entonces
$$
\int f(x)\,g'(x)\,dx = f(x)\,g(x) - \int f'(x)\,g(x)\,dx .
$$
El factor $f(x)$ es el **factor que se deriva** y el factor $g'(x)$ es el **factor que se integra**, del que se calcula una primitiva. La fórmula se deduce de la regla de derivación del producto. En efecto, $(f g)' = f' g + f g'$, por lo que $f g$ es una primitiva de $f' g + f g'$ y, por la linealidad, $f g = \displaystyle\int f' g\,dx + \displaystyle\int f g'\,dx$. Al pasar la primera integral al primer miembro, obtenemos la fórmula.

La fórmula es útil cuando la integral del segundo miembro es más sencilla que la de partida. Por ejemplo, con $f(x) = x$ y $g'(x) = \cos x$, se tiene $f'(x) = 1$ y $g(x) = \sin x$, por lo que
$$
\int x \cos x\,dx = x \sin x - \int \sin x\,dx = x \sin x + \cos x + c .
$$
:::

:::osservazione{#scelta-fattori titolo="Elección del factor que se deriva"}
Conviene elegir como factor que se deriva aquel cuya derivada sea más sencilla.

- En los productos de un polinomio por $e^{x}$, $\sin x$ o $\cos x$, elegimos derivar el polinomio porque en cada derivación su grado disminuye en $1$.
- En los productos de un polinomio por $\ln x$ o $\arctan x$, elegimos derivar el logaritmo o el arcotangente porque su derivada es una función racional.

Por ejemplo, si elegimos derivar $\ln x$ e integrar $1$, para $x > 0$ se tiene
$$
\int \ln x\,dx = x \ln x - \int x \cdot \frac{1}{x}\,dx = x \ln x - x + c .
$$
Si elegimos derivar $\arctan x$ e integrar $1$, obtenemos
$$
\int \arctan x\,dx = x \arctan x - \int \frac{x}{1 + x^2}\,dx = x \arctan x - \frac{1}{2} \ln \left( 1 + x^2 \right) + c .
$$
:::

:::esempio{titolo="Dos integraciones por partes sucesivas"}
En la integral de $x^2 e^{x}$, el factor que derivamos es $x^2$ y el que integramos es $e^{x}$. Tras la primera integración por partes queda la integral de $2x\,e^{x}$, que calculamos integrando por partes una segunda vez.
$$
\begin{aligned}
\int x^2 e^{x}\,dx
&= x^2 e^{x} - \int 2x\,e^{x}\,dx \\[6pt]
&= x^2 e^{x} - \left( 2x\,e^{x} - \int 2\,e^{x}\,dx \right) \\[6pt]
&= x^2 e^{x} - 2x\,e^{x} + 2\,e^{x} + c \\[6pt]
&= \left( x^2 - 2x + 2 \right) e^{x} + c .
\end{aligned}
$$
:::

:::esempio{titolo="Una integral que vuelve a aparecer"}
En la integral $I = \displaystyle\int e^{x} \sin x\,dx$ elegimos $\sin x$ como factor que se deriva e integramos dos veces por partes.
$$
\begin{aligned}
I
&= e^{x} \sin x - \int e^{x} \cos x\,dx \\[6pt]
&= e^{x} \sin x - \left( e^{x} \cos x + \int e^{x} \sin x\,dx \right) \\[6pt]
&= e^{x} \sin x - e^{x} \cos x - I .
\end{aligned}
$$
Tras dos pasos vuelve a aparecer la integral $I$ de partida con signo negativo. La igualdad obtenida es una ecuación cuya incógnita es $I$, de donde $2I = e^{x} (\sin x - \cos x)$ y, por tanto,
$$
\int e^{x} \sin x\,dx = \frac{e^{x} (\sin x - \cos x)}{2} + c .
$$
:::

## Funciones racionales con denominador de primer grado

:::definizione{#funzione-razionale-fratta titolo="Función racional fraccionaria"}
Una **función racional fraccionaria** es un cociente de dos polinomios $\dfrac{N(x)}{D(x)}$, donde el grado de $D$ es al menos $1$. Si el grado del numerador es mayor o igual que el del denominador, efectuamos la división de polinomios. Obtenemos un cociente $Q(x)$ y un resto $R(x)$ que es nulo o de grado menor que el de $D(x)$, y se cumple
$$
\frac{N(x)}{D(x)} = Q(x) + \frac{R(x)}{D(x)} .
$$
El cociente es un polinomio que se integra término a término. Queda por integrar la fracción $\dfrac{R(x)}{D(x)}$, cuyo numerador es de grado menor que el del denominador. Por ejemplo, al dividir $x^2 - 3$ entre $x + 1$ obtenemos cociente $x - 1$ y resto $-2$ porque $(x + 1)(x - 1) - 2 = x^2 - 3$, de modo que
$$
\frac{x^2 - 3}{x + 1} = x - 1 - \frac{2}{x + 1} .
$$
:::

:::teorema{#razionali-primo-grado titolo="Denominador de primer grado"}
Sean $m$, $q$ y $k$ números reales, con $m \neq 0$. Por la fórmula de la función interior de primer grado, se tiene
$$
\int \frac{k}{m x + q}\,dx = \frac{k}{m} \ln \lvert m x + q \rvert + c .
$$
Si el grado del numerador es mayor o igual que $1$, primero efectuamos la división. Por ejemplo, $3x + 1 = 3\,(x - 2) + 7$, por lo que
$$
\int \frac{3x + 1}{x - 2}\,dx = \int \left( 3 + \frac{7}{x - 2} \right) dx = 3x + 7 \ln \lvert x - 2 \rvert + c .
$$
Con la división anterior también se obtiene
$$
\int \frac{x^2 - 3}{x + 1}\,dx = \int \left( x - 1 - \frac{2}{x + 1} \right) dx = \frac{x^2}{2} - x - 2 \ln \lvert x + 1 \rvert + c .
$$
:::

## Funciones racionales con denominador de segundo grado

:::osservazione{#numeratore-derivata-denominatore titolo="Numerador igual a la derivada del denominador"}
Consideremos la integral de $\dfrac{p x + r}{D(x)}$, donde $D(x)$ es un trinomio de segundo grado con coeficiente principal $a$ y discriminante $\Delta$. El numerador tiene grado menor que $2$. Si su grado fuera mayor o igual que $2$, primero efectuaríamos la división. Cuando el numerador es la derivada del denominador o un múltiplo de ella, basta con aplicar la fórmula $\displaystyle\int \dfrac{g'(x)}{g(x)}\,dx = \ln \lvert g(x) \rvert + c$. Por ejemplo, la derivada de $x^2 - 5x + 6$ es $2x - 5$, por lo que
$$
\int \frac{2x - 5}{x^2 - 5x + 6}\,dx = \ln \left\lvert x^2 - 5x + 6 \right\rvert + c .
$$
En los demás casos, el método depende del signo de $\Delta$, como veremos en los tres teoremas siguientes.
:::

:::teorema{#razionali-delta-positivo titolo="Discriminante positivo"}
Si $\Delta > 0$, el denominador tiene dos raíces reales distintas $x_1$ y $x_2$ y se factoriza como $a\,(x - x_1)(x - x_2)$. Existen entonces dos números $A$ y $B$ tales que
$$
\frac{p x + r}{a\,(x - x_1)(x - x_2)} = \frac{A}{x - x_1} + \frac{B}{x - x_2} ,
$$
y, por tanto,
$$
\int \frac{p x + r}{D(x)}\,dx = A \ln \lvert x - x_1 \rvert + B \ln \lvert x - x_2 \rvert + c .
$$
Las fracciones del segundo miembro se llaman **fracciones simples**. Para hallar los números $A$ y $B$, reducimos ambos miembros a común denominador e igualamos los numeradores. La igualdad entre los dos polinomios se cumple para todo $x$ y, al sustituir $x = x_1$ y $x = x_2$, obtenemos una ecuación para cada uno de los dos números.
:::

:::esempio{titolo="Descomposición en fracciones simples"}
El denominador de $\dfrac{x + 7}{x^2 - x - 6}$ tiene discriminante $\Delta = 1 + 24 = 25 > 0$ y raíces $3$ y $-2$, por lo que $x^2 - x - 6 = (x - 3)(x + 2)$. Buscamos $A$ y $B$ tales que
$$
\frac{x + 7}{(x - 3)(x + 2)} = \frac{A}{x - 3} + \frac{B}{x + 2} ,
\qquad \text{es decir} \qquad
x + 7 = A\,(x + 2) + B\,(x - 3) .
$$
Para $x = 3$ obtenemos $10 = 5A$, de donde $A = 2$. Para $x = -2$ obtenemos $5 = -5B$, de donde $B = -1$. Por tanto,
$$
\int \frac{x + 7}{x^2 - x - 6}\,dx = 2 \ln \lvert x - 3 \rvert - \ln \lvert x + 2 \rvert + c .
$$
Por las propiedades de los logaritmos, el resultado también se puede escribir como $\ln \dfrac{(x - 3)^2}{\lvert x + 2 \rvert} + c$.
:::

:::teorema{#razionali-delta-nullo titolo="Discriminante nulo"}
Si $\Delta = 0$, el denominador tiene una raíz doble $x_1$ y se escribe como $a\,(x - x_1)^2$. Expresamos el numerador en función de $x - x_1$, es decir, $p x + r = p\,(x - x_1) + (p x_1 + r)$, y descomponemos la fracción en dos términos cuyas primitivas conocemos.
$$
\int \frac{1}{x - x_1}\,dx = \ln \lvert x - x_1 \rvert + c ,
\qquad
\int \frac{1}{(x - x_1)^2}\,dx = -\frac{1}{x - x_1} + c .
$$
La segunda integral es la de una potencia de exponente $-2$ con función interior de primer grado. Por ejemplo, $x^2 - 4x + 4 = (x - 2)^2$ y $2x + 1 = 2\,(x - 2) + 5$, por lo que
$$
\begin{aligned}
\int \frac{2x + 1}{x^2 - 4x + 4}\,dx
&= \int \left( \frac{2}{x - 2} + \frac{5}{(x - 2)^2} \right) dx \\[6pt]
&= 2 \ln \lvert x - 2 \rvert - \frac{5}{x - 2} + c .
\end{aligned}
$$
:::

:::teorema{#razionali-delta-negativo titolo="Discriminante negativo"}
Si $\Delta < 0$, el denominador no tiene raíces reales y, al completar el cuadrado, se escribe de la forma $a \left( (x - h)^2 + k^2 \right)$, con $k > 0$. Usamos entonces la integral
$$
\int \frac{1}{(x - h)^2 + k^2}\,dx = \frac{1}{k} \arctan \frac{x - h}{k} + c ,
$$
que se obtiene sacando factor común $k^2$ en el denominador y aplicando la fórmula de la función interior de primer grado a la integral de $\dfrac{1}{1 + t^2}$, con $t = \dfrac{x - h}{k}$. Por ejemplo, $x^2 + 2x + 5 = (x + 1)^2 + 4$, con $h = -1$ y $k = 2$, de modo que
$$
\int \frac{1}{x^2 + 2x + 5}\,dx = \frac{1}{2} \arctan \frac{x + 1}{2} + c .
$$
Si el numerador es de primer grado, primero hacemos aparecer la derivada del denominador y descomponemos la fracción en dos términos, uno cuya integral contiene un logaritmo y otro cuya integral contiene un arcotangente.

::grafico{f="1/(x^2+2*x+5);atan((x+1)/2)/2" punti="-1,0,pieno" xmin=-6 xmax=4 ymin=-1 ymax=1 legenda="y = \dfrac{1}{x^2 + 2x + 5};y = \dfrac{1}{2} \arctan \dfrac{x + 1}{2}" titolo="La primitiva $\dfrac{1}{2} \arctan \dfrac{x + 1}{2}$ de $\dfrac{1}{x^2 + 2x + 5}$ es creciente porque el integrando es positivo. La pendiente de la primitiva es máxima en $x = -1$"}

:::

:::esempio{titolo="Numerador de primer grado y discriminante negativo"}
En la integral de $\dfrac{2x + 3}{x^2 + 2x + 5}$, la derivada del denominador es $2x + 2$. Escribimos $2x + 3 = (2x + 2) + 1$ y descomponemos la fracción.
$$
\begin{aligned}
\int \frac{2x + 3}{x^2 + 2x + 5}\,dx
&= \int \frac{2x + 2}{x^2 + 2x + 5}\,dx + \int \frac{1}{(x + 1)^2 + 4}\,dx \\[6pt]
&= \ln \left( x^2 + 2x + 5 \right) + \frac{1}{2} \arctan \frac{x + 1}{2} + c .
\end{aligned}
$$
No hace falta el valor absoluto en el logaritmo porque un trinomio de segundo grado con $\Delta < 0$ y coeficiente principal positivo es siempre positivo.
:::

:::attenzione
Con un denominador de segundo grado sin raíces reales, la parte del numerador que queda tras separar el múltiplo de la derivada del denominador da lugar a un arcotangente. El logaritmo solo aparece si ese múltiplo es distinto de cero. Por ejemplo, la derivada de $\ln \left( x^2 + 4 \right)$ es $\dfrac{2x}{x^2 + 4}$, por lo que $\ln \left( x^2 + 4 \right)$ *no* es una primitiva de $\dfrac{1}{x^2 + 4}$. La primitiva correcta, con $h = 0$ y $k = 2$, es $\dfrac{1}{2} \arctan \dfrac{x}{2} + c$.
:::
