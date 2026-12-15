---
titolo: "Integrales definidas, áreas y volúmenes"
sommario: "Qué es la integral definida y cómo se obtiene a partir de sumas de áreas de rectángulos, cuáles son sus propiedades, qué establecen el teorema del valor medio y el teorema fundamental del cálculo integral y cómo se utilizan las integrales para calcular áreas, volúmenes de sólidos de revolución, integrales impropias y magnitudes físicas como la distancia recorrida, el trabajo y la carga."
---

## Trapecio curvilíneo e integral definida

:::definizione{#trapezoide titolo="Trapecio curvilíneo"}
Sea $f$ una función continua y no negativa en el intervalo $[a, b]$. El **trapecio curvilíneo** de $f$ en $[a, b]$ es la región del plano delimitada por la gráfica de $f$, el eje $x$ y las rectas $x = a$ y $x = b$. Para $f(x) = x + 1$ en $[0, 2]$, esta región es un trapecio rectángulo de bases $f(0) = 1$ y $f(2) = 3$ y altura $2$, por lo que su área es
$$
\frac{(1 + 3) \cdot 2}{2} = 4 .
$$
De este caso procede el nombre. Cuando la gráfica es una curva, en general no hay una fórmula de la geometría elemental para calcular el área del trapecio curvilíneo, que se aproxima mediante figuras formadas por rectángulos.
:::

:::definizione{#somme-inferiori-superiori titolo="Suma inferior y suma superior"}
Sea $f$ continua en $[a, b]$. Se divide $[a, b]$ en $n$ intervalos de igual longitud
$$
h = \frac{b - a}{n} .
$$
En cada uno de estos intervalos, $f$ es continua, por lo que, según el teorema de Weierstrass, alcanza un valor mínimo $m_k$ y un valor máximo $M_k$, con $k = 1, 2, \ldots, n$. La **suma inferior** y la **suma superior** son
$$
s_n = \sum_{k=1}^{n} m_k\,h ,
\qquad
S_n = \sum_{k=1}^{n} M_k\,h .
$$
Si $f \geq 0$, la suma $s_n$ es el área de una figura formada por rectángulos y contenida en el trapecio curvilíneo, llamada figura *inscrita*, y $S_n$ es el área de una figura formada por rectángulos que contiene el trapecio curvilíneo, llamada figura *circunscrita*. Por tanto, el área del trapecio curvilíneo está comprendida entre $s_n$ y $S_n$.

Para $f(x) = x^2$ en $[0, 2]$, con $n = 4$, se tiene $h = \dfrac{1}{2}$. La función es creciente, por lo que en cada intervalo el mínimo se alcanza en el extremo izquierdo y el máximo en el derecho.
$$
s_4 = \frac{1}{2} \left( 0 + \frac{1}{4} + 1 + \frac{9}{4} \right) = \frac{7}{4} ,
\qquad
S_4 = \frac{1}{2} \left( \frac{1}{4} + 1 + \frac{9}{4} + 4 \right) = \frac{15}{4} .
$$

::grafico{f="x^2+0*sqrt(x*(2-x))" area="(floor(2*x)/2)^2;0;0;1.999" segmenti="0,0.25,0.5,0.25;0.5,1,1,1;1,2.25,1.5,2.25;1.5,4,2,4;0.5,0,0.5,1;1,0,1,2.25;1.5,0,1.5,4;2,0,2,4" xmin=-1 xmax=3 ymin=-1 ymax=5 legenda="y = x^2" titolo="Para $y = x^2$ en $[0, 2]$ con $n = 4$, la figura inscrita, coloreada, tiene área $s_4 = \dfrac{7}{4}$ y la circunscrita, trazada con líneas discontinuas, tiene área $S_4 = \dfrac{15}{4}$"}

:::

:::definizione{#integrale-definito titolo="Integral definida"}
Para una función no negativa, al aumentar $n$, los rectángulos se hacen más estrechos y las dos sumas se acercan al área del trapecio curvilíneo. Se demuestra que, si $f$ es continua en $[a, b]$, las sucesiones $s_n$ y $S_n$ tienen el mismo límite finito cuando $n \to +\infty$. La demostración se estudia en la universidad. Este límite común se llama **integral definida** de $f$ desde $a$ hasta $b$ y se denota por
$$
\int_a^b f(x)\,dx = \lim_{n \to +\infty} s_n = \lim_{n \to +\infty} S_n .
$$
Los números $a$ y $b$ son los **límites de integración** y $f$ es el **integrando**. La definición es válida para toda función continua, aunque tome valores negativos, porque las sumas se calculan de la misma manera. Si $f \geq 0$, la integral es el área del trapecio curvilíneo.

Para $f(x) = x^2$ en $[0, 2]$ se tiene $h = \dfrac{2}{n}$ y el mínimo en el intervalo de índice $k$ es $\left( \dfrac{2(k - 1)}{n} \right)^2$. Mediante la fórmula $1^2 + 2^2 + \dots + p^2 = \dfrac{p\,(p + 1)(2p + 1)}{6}$, que se demuestra por inducción, se obtiene
$$
s_n = \frac{8}{n^3} \left( 1^2 + 2^2 + \dots + (n - 1)^2 \right) = \frac{8}{n^3} \cdot \frac{(n - 1)\,n\,(2n - 1)}{6} = \frac{4\,(n - 1)(2n - 1)}{3n^2} .
$$
Cuando $n \to +\infty$, tanto el numerador como el denominador son de grado $2$, por lo que el límite es el cociente de los coeficientes de $n^2$, es decir, $\dfrac{8}{3}$. Por tanto,
$$
\int_0^2 x^2\,dx = \frac{8}{3} .
$$
:::

:::osservazione{#integrale-segno titolo="Signo de la integral y área"}
Si $f \leq 0$ en $[a, b]$, los números $m_k$ y $M_k$ son negativos o nulos, por lo que las sumas y su límite también son negativos o nulos. En este caso, la integral es el opuesto del área de la región comprendida entre la gráfica y el eje $x$. Si $f$ cambia de signo, la integral es igual al área de las partes situadas por encima del eje $x$ menos el área de las situadas por debajo. Por ejemplo, en el intervalo $[0, 2\pi]$, las dos regiones comprendidas entre la gráfica de $\sin x$ y el eje $x$ son simétricas respecto al punto $(\pi, 0)$ y tienen la misma área, por lo que
$$
\int_0^{2\pi} \sin x\,dx = 0 .
$$

::grafico{f="sin(x)" area="sin(x);0;0;6.2832" etichette="1.57,0.4,+;4.71,-0.4,−" punti="3.1416,0,pieno" xmin=-1 xmax=7 ymin=-2 ymax=2 legenda="y = \sin x" titolo="En $[0, 2\pi]$, las regiones situadas por encima y por debajo del eje de abscisas tienen la misma área, por lo que la integral de $\sin x$ en $[0, 2\pi]$ vale $0$"}

:::

## Propiedades de la integral definida

:::teorema{#proprieta-integrale titolo="Propiedades de la integral definida"}
Por definición, se toma
$$
\int_a^a f(x)\,dx = 0 ,
\qquad
\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx .
$$
Sean $f$ y $g$ continuas en un intervalo que contiene los puntos $a$, $b$ y $c$, y sea $k$ un número real. Se cumplen las siguientes propiedades.

- La **linealidad** se expresa mediante $\displaystyle\int_a^b \big( f(x) + g(x) \big)\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$ y $\displaystyle\int_a^b k\,f(x)\,dx = k \int_a^b f(x)\,dx$.
- La **aditividad respecto al intervalo** se expresa mediante $\displaystyle\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$.
- Por la propiedad de **comparación**, si $a < b$ y $f(x) \leq g(x)$ para todo $x$ de $[a, b]$, entonces $\displaystyle\int_a^b f(x)\,dx \leq \int_a^b g(x)\,dx$.

Estas propiedades se deducen pasando al límite en las sumas de Riemann, con los mismos puntos de evaluación para todas las funciones. La linealidad permite calcular la integral de una suma término a término. Por ejemplo, $\displaystyle\int_0^2 x\,dx = 2$, ya que es el área del triángulo de vértices $(0, 0)$, $(2, 0)$ y $(2, 2)$. Al combinar este resultado con $\displaystyle\int_0^2 x^2\,dx = \dfrac{8}{3}$ se obtiene
$$
\int_0^2 \left( 3x^2 - 2x \right) dx = 3 \cdot \frac{8}{3} - 2 \cdot 2 = 4 .
$$
La comparación permite estimar una integral sin calcularla. Para $0 \leq x \leq 1$ se tiene $x^2 \leq x$, por lo que $\displaystyle\int_0^1 x^2\,dx \leq \int_0^1 x\,dx = \dfrac{1}{2}$.
:::

## Teorema del valor medio para integrales

:::richiamo{titolo="Teorema de Weierstrass"}
Si $f$ es continua en el intervalo cerrado y acotado $[a, b]$, entonces $f$ alcanza en $[a, b]$ un valor mínimo $m$ y un valor máximo $M$.
:::

:::richiamo{titolo="Teorema de los valores intermedios"}
Si $f$ es continua en el intervalo cerrado y acotado $[a, b]$, entonces $f$ toma todos los valores comprendidos entre su mínimo y su máximo.
:::

::::teorema{#teorema-media titolo="Teorema del valor medio para integrales"}
Sea $f$ continua en el intervalo $[a, b]$ de longitud positiva. Entonces existe al menos un punto $c$ de $[a, b]$ tal que
$$
\int_a^b f(x)\,dx = (b - a) \cdot f(c) .
$$
El número $\dfrac{1}{b - a} \displaystyle\int_a^b f(x)\,dx = f(c)$ se llama **valor medio** de $f$ en $[a, b]$. Si $f \geq 0$, el teorema afirma que el rectángulo de base $[a, b]$ y altura $f(c)$ tiene la misma área que el trapecio curvilíneo. Para $f(x) = x^2$ en $[0, 2]$, el valor medio es $\dfrac{1}{2} \cdot \dfrac{8}{3} = \dfrac{4}{3}$ y de la ecuación $c^2 = \dfrac{4}{3}$ con $c$ en $[0, 2]$ se obtiene $c = \dfrac{2}{\sqrt{3}} = \dfrac{2\sqrt{3}}{3} \approx 1{,}15$.

::grafico{f="x^2" area="x^2;0;0;2" segmenti="0,1.3333,2,1.3333;2,0,2,1.3333;1.1547,0,1.1547,1.3333" punti="1.1547,1.3333,pieno" xmin=-1 xmax=3 ymin=-1 ymax=5 legenda="y = x^2" titolo="El trapecio curvilíneo de $y = x^2$ en $[0, 2]$ y el rectángulo de altura $\dfrac{4}{3}$ trazado con líneas discontinuas tienen la misma área, $\dfrac{8}{3}$. La altura es el valor de $f$ en $c = \dfrac{2\sqrt{3}}{3}$"}

:::dimostrazione
La idea es demostrar que el valor medio está comprendido entre el mínimo y el máximo de $f$ y aplicar después el teorema de los valores intermedios.

Por el teorema de Weierstrass, la función $f$ alcanza en $[a, b]$ un mínimo $m$ y un máximo $M$, por lo que $m \leq f(x) \leq M$ para todo $x$ de $[a, b]$. Por la propiedad de comparación aplicada a las funciones constantes $m$ y $M$ se tiene
$$
\int_a^b m\,dx \leq \int_a^b f(x)\,dx \leq \int_a^b M\,dx .
$$
La integral de una constante positiva es el área de un rectángulo de base $b - a$ y el mismo cálculo mediante sumas es válido para cualquier constante. Por tanto,
$$
m\,(b - a) \leq \int_a^b f(x)\,dx \leq M\,(b - a) .
$$
Al dividir entre $b - a$, que es positivo, se obtiene
$$
m \leq \frac{1}{b - a} \int_a^b f(x)\,dx \leq M .
$$
El valor medio es, por tanto, un número comprendido entre el mínimo y el máximo de $f$. Por el teorema de los valores intermedios, $f$ toma todos los valores comprendidos entre $m$ y $M$, de modo que existe un punto $c$ de $[a, b]$ en el que $f(c)$ es igual al valor medio. Al multiplicar por $b - a$ se obtiene el resultado que se quería demostrar.
:::
::::

## Función integral y teorema fundamental

:::definizione{#funzione-integrale titolo="Función integral"}
Sea $f$ continua en un intervalo $I$ y sea $a$ un punto de $I$. Para cada $x$ de $I$ se puede calcular la integral de $f$ desde $a$ hasta $x$. Así se obtiene una función de $x$, la **función integral** de $f$ con punto inicial $a$.
$$
F(x) = \int_a^x f(t)\,dt .
$$
La variable de integración se denota por $t$ porque la letra $x$ indica el límite superior. Siempre se cumple $F(a) = 0$. Si $f \geq 0$ y $x > a$, el número $F(x)$ es el área del trapecio curvilíneo de $f$ en $[a, x]$.

Para $f(t) = t$ y $a = 0$, con $x > 0$, el trapecio curvilíneo es el triángulo de vértices $(0, 0)$, $(x, 0)$ y $(x, x)$, por lo que $F(x) = \dfrac{x^2}{2}$. Obsérvese que $F'(x) = x = f(x)$. El teorema siguiente muestra que esta igualdad se cumple para cualquier función continua.

::grafico{f="x" area="x;0;0;3" punti="3,0,pieno,x;3,3,pieno" nomi="t,y" xmin=-1 xmax=4 ymin=-1 ymax=4 uguale=1 legenda="y = t" titolo="El valor de la función integral $F(x) = \int_0^x t\,dt$ en $x = 3$ es el área del triángulo coloreado, es decir, $\dfrac{9}{2}$"}

:::

::::teorema{#teorema-fondamentale titolo="Teorema fundamental del cálculo integral"}
Sea $f$ continua en el intervalo $I$, sea $a$ un punto de $I$ y sea $F(x) = \displaystyle\int_a^x f(t)\,dt$. Entonces $F$ es derivable en $I$, entendiendo las derivadas en los extremos incluidos como derivadas laterales, y
$$
F'(x) = f(x) \qquad \text{para todo } x \text{ de } I .
$$
Por tanto, la función integral es una primitiva de $f$ y toda función continua en un intervalo tiene al menos una primitiva. El teorema, también llamado *teorema de Torricelli-Barrow*, permite estudiar una función integral sin calcular la integral. Por ejemplo, la función $F(x) = \displaystyle\int_0^x e^{-t^2}\,dt$ tiene derivada $F'(x) = e^{-x^2}$, que es positiva para todo $x$, por lo que $F$ es **creciente** en $\mathbb{R}$. Para $e^{-t^2}$ no existe una primitiva que pueda expresarse mediante funciones elementales.

:::dimostrazione
La idea es escribir el cociente incremental de $F$ como un valor medio de $f$ y utilizar después la continuidad de $f$.

Sean $x$ un punto de $I$ y $h \neq 0$ un incremento tal que $x + h$ pertenezca a $I$. Por la aditividad respecto al intervalo,
$$
F(x + h) - F(x) = \int_a^{x + h} f(t)\,dt - \int_a^{x} f(t)\,dt = \int_x^{x + h} f(t)\,dt .
$$
Se considera $h > 0$. Por el teorema del valor medio aplicado al intervalo $[x, x + h]$, existe un punto $c_h$ de este intervalo tal que
$$
\int_x^{x + h} f(t)\,dt = h \cdot f(c_h) .
$$
Para $h < 0$ se aplica el teorema al intervalo $[x + h, x]$ y se obtiene la misma igualdad, porque al intercambiar los límites de integración cambia el signo de la integral. En ambos casos, el cociente incremental es
$$
\frac{F(x + h) - F(x)}{h} = f(c_h) .
$$
El punto $c_h$ está comprendido entre $x$ y $x + h$, por lo que tiende a $x$ cuando $h \to 0$. Como $f$ es continua en $x$, se tiene $f(c_h) \to f(x)$. Por tanto, el cociente incremental tiende a $f(x)$, es decir, $F'(x) = f(x)$.
:::
::::

:::osservazione{#derivata-estremo-variabile titolo="Derivada de una integral con un límite de integración variable"}
Si el límite superior es una función derivable $g(x)$, la función $G(x) = \displaystyle\int_a^{g(x)} f(t)\,dt$ es la composición de $F(x) = \displaystyle\int_a^x f(t)\,dt$ con $g$. Por la regla de la cadena y el teorema fundamental,
$$
G'(x) = f\big( g(x) \big) \cdot g'(x) .
$$
Por ejemplo, para $G(x) = \displaystyle\int_0^{x^2} \sin t\,dt$ se tiene $G'(x) = \sin\left( x^2 \right) \cdot 2x$. Si el límite variable es el inferior, se intercambian los límites y se cambia el signo.
:::

:::richiamo{titolo="Funciones con derivada nula"}
Si $G$ es derivable en el intervalo $I$ y $G'(x) = 0$ para todo $x$ de $I$, entonces $G$ es constante en $I$.
:::

::::teorema{#formula-fondamentale titolo="Fórmula fundamental del cálculo integral o regla de Barrow"}
Sea $f$ continua en $[a, b]$ y sea $G$ una primitiva cualquiera de $f$ en $[a, b]$. Entonces
$$
\int_a^b f(x)\,dx = G(b) - G(a) .
$$
La diferencia $G(b) - G(a)$ también se denota por $\Big[ G(x) \Big]_a^b$. La fórmula reduce el cálculo de una integral definida a la búsqueda de una primitiva, que se estudia en el tema de las integrales indefinidas, sin necesidad de calcular las sumas. Por ejemplo,
$$
\int_0^2 x^2\,dx = \left[ \frac{x^3}{3} \right]_0^2 = \frac{8}{3} - 0 = \frac{8}{3} ,
\qquad
\int_0^{\pi} \sin x\,dx = \Big[ -\cos x \Big]_0^{\pi} = 1 - (-1) = 2 ,
$$
y el primer valor coincide con el obtenido mediante las sumas inferiores. La constante aditiva de la primitiva no cambia el resultado porque se cancela en la diferencia.

:::dimostrazione
Por el teorema fundamental, la función $F(x) = \displaystyle\int_a^x f(t)\,dt$ es una primitiva de $f$. Por tanto, la diferencia $G - F$ tiene derivada $f - f = 0$ en todo el intervalo y, por el resultado sobre las funciones con derivada nula, es una constante $k$. Así, $G(x) = F(x) + k$ para todo $x$ de $[a, b]$ y
$$
G(b) - G(a) = \big( F(b) + k \big) - \big( F(a) + k \big) = F(b) - F(a) .
$$
Como $F(a) = 0$ y $F(b) = \displaystyle\int_a^b f(t)\,dt$, se obtiene el resultado buscado.
:::
::::

## Métodos de cálculo de integrales definidas

:::teorema{#sostituzione-definiti titolo="Cambio de variable en integrales definidas"}
Sea $g$ derivable con derivada continua en $[a, b]$ y sea $f$ continua en un intervalo que contiene los valores de $g$. Entonces, con el cambio de variable $t = g(x)$,
$$
\int_a^b f\big( g(x) \big)\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(t)\,dt .
$$
Al cambiar de variable también se cambian los límites de integración y al final no hace falta volver a la variable $x$. La fórmula se deduce de la regla de Barrow porque, si $G$ es una primitiva de $f$, entonces $G\big( g(x) \big)$ es una primitiva de $f\big( g(x) \big)\,g'(x)$ por la regla de la cadena. Por ejemplo, con $t = x^2 + 1$ se tiene $dt = 2x\,dx$, y $t$ pasa de $1$ a $2$ cuando $x$ pasa de $0$ a $1$. Por tanto,
$$
\int_0^1 x \left( x^2 + 1 \right)^3 dx = \frac{1}{2} \int_1^2 t^3\,dt = \frac{1}{2} \left[ \frac{t^4}{4} \right]_1^2 = \frac{1}{2} \cdot \frac{16 - 1}{4} = \frac{15}{8} .
$$
:::

:::teorema{#parti-definiti titolo="Integración por partes en integrales definidas"}
Sean $f$ y $g$ derivables con derivadas continuas en $[a, b]$. Entonces
$$
\int_a^b f(x)\,g'(x)\,dx = \Big[ f(x)\,g(x) \Big]_a^b - \int_a^b f'(x)\,g(x)\,dx .
$$
La fórmula es la de la integración por partes estudiada en el tema de las integrales indefinidas, con los límites de integración aplicados a ambos términos. Por ejemplo, con $f(x) = x$ y $g'(x) = e^{x}$ se tiene $f'(x) = 1$ y $g(x) = e^{x}$, por lo que
$$
\int_0^1 x\,e^{x}\,dx = \Big[ x\,e^{x} \Big]_0^1 - \int_0^1 e^{x}\,dx = e - (e - 1) = 1 .
$$
:::

:::teorema{#integrali-simmetrie titolo="Integrales de funciones pares e impares"}
Sea $f$ continua en el intervalo $[-a, a]$, con $a > 0$.

- Si $f$ es **par**, entonces $\displaystyle\int_{-a}^{a} f(x)\,dx = 2 \int_0^{a} f(x)\,dx$.
- Si $f$ es **impar**, entonces $\displaystyle\int_{-a}^{a} f(x)\,dx = 0$.

La gráfica de una función par es simétrica respecto al eje $y$, por lo que las integrales en $[-a, 0]$ y en $[0, a]$ son iguales. La gráfica de una función impar es simétrica respecto al origen, por lo que las integrales en ambas mitades del intervalo son opuestas. La demostración se obtiene mediante el cambio de variable $t = -x$. Por ejemplo, en la integral $\displaystyle\int_{-2}^{2} \left( x^3 - 5x + 3x^2 \right) dx$, los términos $x^3$ y $-5x$ son impares y $3x^2$ es par, por lo que
$$
\int_{-2}^{2} \left( x^3 - 5x + 3x^2 \right) dx = 0 + 2 \int_0^2 3x^2\,dx = 2 \Big[ x^3 \Big]_0^2 = 16 .
$$
:::

## Cálculo de áreas

:::attenzione
La integral de una función continua que cambia de signo es distinta del área de la región comprendida entre su gráfica y el eje $x$. Para $f(x) = x^2 - 4$ en $[0, 3]$ se tiene
$$
\int_0^3 \left( x^2 - 4 \right) dx = \left[ \frac{x^3}{3} - 4x \right]_0^3 = 9 - 12 = -3 ,
$$
que es un número negativo. La función es negativa en $[0, 2)$ y positiva en $(2, 3]$, por lo que el área se calcula dividiendo el intervalo en el punto $x = 2$ y cambiando el signo de la integral de la parte negativa.
$$
\text{área} = \int_0^2 \left( 4 - x^2 \right) dx + \int_2^3 \left( x^2 - 4 \right) dx = \frac{16}{3} + \frac{7}{3} = \frac{23}{3} .
$$

::grafico{f="x^2-4" area="x^2-4;0;0;3" punti="2,0,pieno" etichette="1,-1.5,−;2.75,1,+" xmin=-1 xmax=4 ymin=-6 ymax=6 legenda="y = x^2 - 4" titolo="En $[0, 3]$, la región situada por debajo del eje tiene área $\dfrac{16}{3}$ y la situada por encima tiene área $\dfrac{7}{3}$. La integral es $\dfrac{7}{3} - \dfrac{16}{3} = -3$, mientras que el área es $\dfrac{23}{3}$"}

:::

:::teorema{#area-tra-curve titolo="Área de la región comprendida entre dos curvas"}
Sean $f$ y $g$ continuas en $[a, b]$, con $f(x) \geq g(x)$ para todo $x$ de $[a, b]$. El área de la región comprendida entre las dos gráficas y las rectas $x = a$ y $x = b$ es
$$
A = \int_a^b \big( f(x) - g(x) \big)\,dx .
$$
Si las dos funciones son positivas, el área es la diferencia entre el área del trapecio curvilíneo de $f$ y la del trapecio curvilíneo de $g$. Si no lo son, se suma a ambas una constante suficientemente grande. La región se desplaza hacia arriba sin que cambie su área y la diferencia $f - g$ sigue siendo la misma. Cuando la región está delimitada únicamente por las dos gráficas, los límites $a$ y $b$ son las abscisas de los puntos de intersección, es decir, las soluciones de la ecuación $f(x) = g(x)$.
:::

:::esempio{titolo="Región entre una parábola y una recta"}
Se calcula el área de la región delimitada por la parábola $y = x^2 - 2x$ y la recta $y = x$. Las abscisas de los puntos de intersección son las soluciones de
$$
x^2 - 2x = x
\iff
x^2 - 3x = 0
\iff
x = 0 \quad \text{o} \quad x = 3 .
$$
En el punto intermedio $x = 1$, la recta toma el valor $1$ y la parábola el valor $-1$, por lo que en el interior de $[0, 3]$ la recta está por encima de la parábola y en los extremos ambas coinciden. Por tanto,
$$
A = \int_0^3 \big( x - \left( x^2 - 2x \right) \big)\,dx = \int_0^3 \left( 3x - x^2 \right) dx = \left[ \frac{3x^2}{2} - \frac{x^3}{3} \right]_0^3 = \frac{27}{2} - 9 = \frac{9}{2} .
$$

::grafico{f="x^2-2*x;x" area="x;x^2-2*x;0;3" punti="0,0,pieno;3,3,pieno" xmin=-2 xmax=4 ymin=-2 ymax=4 legenda="y = x^2 - 2x;y = x" titolo="La región comprendida entre la parábola $y = x^2 - 2x$ y la recta $y = x$, con intersecciones $(0, 0)$ y $(3, 3)$, tiene área $\dfrac{9}{2}$"}

:::

:::osservazione{#segmento-parabolico titolo="Área del segmento parabólico"}
La región comprendida entre una parábola y una recta que la corta en dos puntos se llama **segmento parabólico**. Si la diferencia entre las dos funciones es un trinomio $a x^2 + b x + c$ con raíces $x_1 < x_2$, el área del segmento parabólico es
$$
A = \frac{|a|\,(x_2 - x_1)^3}{6} .
$$
La fórmula se obtiene calculando la integral de $|a|\,(x - x_1)(x_2 - x)$ en $[x_1, x_2]$. En el ejemplo anterior, la diferencia es $3x - x^2$, con $a = -1$, $x_1 = 0$ y $x_2 = 3$, por lo que $A = \dfrac{1 \cdot 27}{6} = \dfrac{9}{2}$, como al calcular la integral. La fórmula también sirve para comprobar el resultado.
:::

## Volúmenes de sólidos de revolución

:::teorema{#volume-rotazione-x titolo="Volumen de un sólido de revolución en torno al eje x"}
Sea $f$ continua y no negativa en $[a, b]$. Cuando el trapecio curvilíneo de $f$ da una vuelta completa alrededor del eje $x$, genera un sólido llamado **sólido de revolución**. Su volumen es
$$
V = \pi \int_a^b f(x)^2\,dx .
$$
El plano perpendicular al eje $x$ en el punto de abscisa $x$ corta al sólido en un círculo de radio $f(x)$, cuya área es $\pi f(x)^2$. Se divide $[a, b]$ en $n$ intervalos de longitud $h$ y se aproxima el sólido mediante $n$ cilindros delgados de altura $h$, cuyos volúmenes son de la forma $\pi f(x)^2 \cdot h$. Cuando $n \to +\infty$, la suma de estos volúmenes tiende a la integral de la fórmula.

Para el trapecio curvilíneo de $f(x) = \dfrac{x}{2}$ en $[0, 4]$, el sólido es un cono de radio de la base $2$ y altura $4$, y
$$
V = \pi \int_0^4 \frac{x^2}{4}\,dx = \pi \left[ \frac{x^3}{12} \right]_0^4 = \frac{16\pi}{3} ,
$$
lo que coincide con el volumen del cono según la fórmula de la geometría del espacio, $\dfrac{1}{3}\,\pi \cdot 2^2 \cdot 4$.

::grafico{f="x/2+0*sqrt(x*(4-x));-x/2+0*sqrt(x*(4-x))" area="x/2;0;0;4" segmenti="4,-2,4,2" xmin=-1 xmax=5 ymin=-3 ymax=3 uguale=1 legenda="y = \dfrac{x}{2};y = -\dfrac{x}{2}" titolo="El giro alrededor del eje $x$ del triángulo coloreado, que es el trapecio curvilíneo de $y = \dfrac{x}{2}$ en $[0, 4]$, genera un cono de radio $2$ y altura $4$. La línea discontinua es el contorno de la sección del cono"}

:::

:::esempio{titolo="Volumen de la esfera"}
La esfera de radio $r$ se obtiene al girar alrededor del eje $x$ el semicírculo situado por encima del eje, es decir, el trapecio curvilíneo de $f(x) = \sqrt{r^2 - x^2}$ en $[-r, r]$. Como $f(x)^2 = r^2 - x^2$, se tiene
$$
V = \pi \int_{-r}^{r} \left( r^2 - x^2 \right) dx = \pi \left[ r^2 x - \frac{x^3}{3} \right]_{-r}^{r} = \pi \left( \frac{2r^3}{3} + \frac{2r^3}{3} \right) = \frac{4}{3}\,\pi r^3 .
$$
Para $r = 3$, el volumen es $36\pi$.
:::

:::osservazione{#volume-corona titolo="Giro de la región comprendida entre dos curvas"}
Sean $f$ y $g$ continuas en $[a, b]$ con $0 \leq g(x) \leq f(x)$. El giro alrededor del eje $x$ de la región comprendida entre las dos gráficas genera un sólido con un hueco donde el radio interior es positivo. La sección en el punto $x$ es una corona circular de radios $f(x)$ y $g(x)$, que se reduce a un círculo si el radio interior es cero. El volumen es, por tanto, la diferencia de los volúmenes generados por los dos trapecios curvilíneos.
$$
V = \pi \int_a^b \left( f(x)^2 - g(x)^2 \right) dx .
$$
Para la región comprendida entre $y = x$ y $y = x^2$, que se cortan en $x = 0$ y $x = 1$, con $x^2 \leq x$ en $[0, 1]$, se obtiene $V = \pi \displaystyle\int_0^1 \left( x^2 - x^4 \right) dx = \pi \left( \dfrac{1}{3} - \dfrac{1}{5} \right) = \dfrac{2\pi}{15}$.
:::

:::attenzione
En la fórmula de la corona circular se restan los cuadrados de las dos funciones y, en general, el resultado es distinto del cuadrado de la diferencia. Para la región del ejemplo anterior se obtendría $\pi \displaystyle\int_0^1 \left( x - x^2 \right)^2 dx = \dfrac{\pi}{30}$, que es el volumen del sólido generado por el trapecio curvilíneo de $x - x^2$, un sólido distinto del buscado.
:::

:::teorema{#volume-rotazione-y titolo="Giro alrededor del eje y"}
Sea $f$ continua y no negativa en $[a, b]$, con $0 \leq a < b$. El volumen del sólido generado al girar el trapecio curvilíneo de $f$ alrededor del eje $y$ es
$$
V = 2\pi \int_a^b x\,f(x)\,dx .
$$
En este caso, el sólido se aproxima mediante *capas cilíndricas*. La franja delgada del trapecio curvilíneo situada en $x$, de anchura $h$ y altura $f(x)$, al girar en torno al eje $y$ describe una capa de radio $x$, cuyo volumen es aproximadamente $2\pi x \cdot f(x) \cdot h$. Por ejemplo, el giro alrededor del eje $y$ del trapecio curvilíneo de $f(x) = x^2$ en $[0, 2]$ genera un sólido de volumen
$$
V = 2\pi \int_0^2 x^3\,dx = 2\pi \left[ \frac{x^4}{4} \right]_0^2 = 8\pi .
$$
Cuando la región se describe mediante $x = g(y)$ con $c \leq y \leq d$, es decir, está delimitada por la gráfica de $g$, el eje $y$ y las rectas $y = c$ y $y = d$, se aplica la fórmula del giro alrededor del eje $x$ intercambiando las variables y se obtiene $V = \pi \displaystyle\int_c^d g(y)^2\,dy$.
:::

:::teorema{#metodo-sezioni titolo="Método de las secciones"}
Sea un sólido comprendido entre los planos perpendiculares al eje $x$ en los puntos de abscisas $a$ y $b$ y sea $S(x)$ el área de su sección con el plano perpendicular al eje $x$ en el punto de abscisa $x$. Si $S$ es continua en $[a, b]$, el volumen del sólido es
$$
V = \int_a^b S(x)\,dx .
$$
La fórmula del sólido de revolución corresponde al caso particular en el que la sección es un círculo y $S(x) = \pi f(x)^2$. Para una pirámide de base cuadrada de lado $6$ y altura $4$, se coloca el vértice en el origen y el eje $x$ a lo largo de la altura. La sección a distancia $x$ del vértice es un cuadrado semejante a la base, de lado $\dfrac{6x}{4} = \dfrac{3x}{2}$, por lo que $S(x) = \dfrac{9x^2}{4}$ y
$$
V = \int_0^4 \frac{9x^2}{4}\,dx = \left[ \frac{3x^3}{4} \right]_0^4 = 48 ,
$$
de acuerdo con la fórmula $\dfrac{1}{3} \cdot 36 \cdot 4 = 48$ de la geometría del espacio.
:::

## Integrales impropias

:::definizione{#improprio-intervallo-illimitato titolo="Integral en un intervalo no acotado"}
La definición de integral que hemos utilizado hasta ahora requiere un intervalo cerrado y acotado. Para una semirrecta se calcula la integral en un intervalo acotado y después se pasa al límite. Sea $f$ continua en $[a, +\infty)$. Se define
$$
\int_a^{+\infty} f(x)\,dx = \lim_{t \to +\infty} \int_a^{t} f(x)\,dx .
$$
Si el límite existe y es finito, la **integral impropia** se dice **convergente**. Si el límite es $+\infty$ o $-\infty$, la integral es **divergente**. Tampoco converge si el límite no existe. De la misma manera se define la integral en $(-\infty, b]$. Por ejemplo,
$$
\int_1^{+\infty} \frac{1}{x^2}\,dx = \lim_{t \to +\infty} \left[ -\frac{1}{x} \right]_1^{t} = \lim_{t \to +\infty} \left( 1 - \frac{1}{t} \right) = 1 ,
$$
por lo que la región no acotada comprendida entre la gráfica de $\dfrac{1}{x^2}$, el eje $x$ y la recta $x = 1$ tiene área finita, igual a $1$.
:::

:::definizione{#improprio-funzione-illimitata titolo="Integral de una función no acotada"}
Sea $f$ continua en $(a, b]$ y no acotada en las proximidades de $a$. Se define
$$
\int_a^b f(x)\,dx = \lim_{t \to a^+} \int_t^b f(x)\,dx ,
$$
y se dice que la integral es convergente o divergente como en el caso anterior. Se procede del mismo modo cuando $f$ no está acotada en las proximidades de $b$. Si $f$ no está acotada en las proximidades de un punto interior $c$, se divide el intervalo en $c$ y la integral converge si y solo si convergen las dos partes. Por ejemplo,
$$
\int_0^1 \frac{1}{\sqrt{x}}\,dx = \lim_{t \to 0^+} \Big[ 2\sqrt{x} \Big]_t^1 = \lim_{t \to 0^+} \left( 2 - 2\sqrt{t} \right) = 2 .
$$
:::

:::teorema{#impropri-potenze titolo="Integrales impropias de potencias"}
Sea $\alpha$ un número real positivo. Entonces
$$
\int_1^{+\infty} \frac{1}{x^{\alpha}}\,dx
\begin{cases}
= \dfrac{1}{\alpha - 1} & \text{si } \alpha > 1 \\[8pt]
= +\infty & \text{si } \alpha \leq 1
\end{cases}
\qquad
\int_0^1 \frac{1}{x^{\alpha}}\,dx
\begin{cases}
= \dfrac{1}{1 - \alpha} & \text{si } \alpha < 1 \\[8pt]
= +\infty & \text{si } \alpha \geq 1
\end{cases}
$$
Para $\alpha \neq 1$, una primitiva de $x^{-\alpha}$ es $\dfrac{x^{1 - \alpha}}{1 - \alpha}$ y los límites se calculan según el signo del exponente $1 - \alpha$. Para $\alpha = 1$, una primitiva es $\ln x$, que tiende a $+\infty$ cuando $x \to +\infty$ y a $-\infty$ cuando $x \to 0^+$. Estas integrales sirven como referencia para establecer comparaciones. Por ejemplo, $\displaystyle\int_1^{+\infty} \dfrac{1}{x}\,dx$ diverge, mientras que $\displaystyle\int_1^{+\infty} \dfrac{1}{x^2}\,dx = 1$. Cerca de $0$ cambia la condición de convergencia y, como muestra la igualdad $\displaystyle\int_0^1 \dfrac{1}{\sqrt{x}}\,dx = 2$, la integral converge.

::grafico{f="1/x^2+0*sqrt(x);1/x+0*sqrt(x)" area="1/x^2;0;1;9" segmenti="1,0,1,1" xmin=-1 xmax=9 ymin=-1 ymax=3 legenda="y = \dfrac{1}{x^2};y = \dfrac{1}{x}" titolo="Para $x \geq 1$, la región situada bajo $y = \dfrac{1}{x^2}$ no está acotada y tiene área $1$, mientras que la integral bajo $y = \dfrac{1}{x}$ diverge"}

:::

:::attenzione
La regla de Barrow, tal como se ha enunciado, se aplica solo a funciones continuas en el intervalo cerrado $[a, b]$. Para $\dfrac{1}{x^2}$ en $[-1, 1]$, la fórmula daría $\left[ -\dfrac{1}{x} \right]_{-1}^{1} = -1 - 1 = -2$, un número negativo para la integral de una función positiva. El resultado es incorrecto porque la función no está definida en $x = 0$. La integral es impropia y, como $\displaystyle\int_0^1 \dfrac{1}{x^2}\,dx$ diverge, $\displaystyle\int_{-1}^{1} \dfrac{1}{x^2}\,dx$ también **diverge**.
:::

## Aplicaciones a la física

:::teorema{#spazio-velocita titolo="Desplazamiento y distancia recorrida a partir de la velocidad"}
Un cuerpo se mueve en línea recta con velocidad $v(t)$ continua. Como la posición $s(t)$ es una primitiva de la velocidad, por la regla de Barrow el desplazamiento entre los instantes $t_1$ y $t_2$ es
$$
s(t_2) - s(t_1) = \int_{t_1}^{t_2} v(t)\,dt .
$$
En la gráfica de la velocidad, el desplazamiento es el área con signo comprendida entre la gráfica y el eje del tiempo. La **distancia recorrida** también cuenta como positivos los tramos recorridos hacia atrás, por lo que es $\displaystyle\int_{t_1}^{t_2} |v(t)|\,dt$. Del mismo modo se obtiene la variación de la velocidad a partir de la aceleración, $v(t_2) - v(t_1) = \displaystyle\int_{t_1}^{t_2} a(t)\,dt$.

Para $v(t) = 6 - 2t$, en metros por segundo, en el intervalo $[0, 5]$ la velocidad es positiva hasta que se anula en $t = 3$ y negativa después. El desplazamiento es
$$
\int_0^5 (6 - 2t)\,dt = \Big[ 6t - t^2 \Big]_0^5 = 5\,\mathrm{m} ,
$$
mientras que la distancia recorrida es $\displaystyle\int_0^3 (6 - 2t)\,dt + \int_3^5 (2t - 6)\,dt = 9 + 4 = 13\,\mathrm{m}$.

::grafico{f="6-2*x" area="6-2*x;0;0;5" punti="3,0,pieno" etichette="1,1.5,+;4.4,-0.8,−" nomi="t,v" xmin=-1 xmax=6 ymin=-6 ymax=8 legenda="v = 6 - 2t" titolo="En la gráfica de $v(t) = 6 - 2t$, el triángulo situado por encima del eje tiene área $9$ y el situado por debajo tiene área $4$. El desplazamiento es $9 - 4 = 5$ y la distancia recorrida es $9 + 4 = 13$"}

:::

:::osservazione{#valore-medio-fisica titolo="Velocidad media como valor medio"}
La velocidad media en el intervalo $[t_1, t_2]$ es el desplazamiento dividido entre la duración, es decir,
$$
\frac{s(t_2) - s(t_1)}{t_2 - t_1} = \frac{1}{t_2 - t_1} \int_{t_1}^{t_2} v(t)\,dt ,
$$
que es el valor medio de la función $v$ en $[t_1, t_2]$. Por el teorema del valor medio, la velocidad instantánea es igual a la velocidad media en al menos un instante. En el ejemplo anterior, la velocidad media es $\dfrac{5}{5} = 1\,\mathrm{m/s}$ y $6 - 2t = 1$ para $t = 2{,}5\,\mathrm{s}$.
:::

:::definizione{#lavoro-forza titolo="Trabajo de una fuerza variable"}
Un cuerpo se mueve a lo largo del eje $x$ desde la posición $a$ hasta la posición $b$ bajo la acción de una fuerza paralela a ese eje y de componente continua $F(x)$. Si la fuerza es constante, el trabajo es $F \cdot (b - a)$. Si la fuerza varía, se divide $[a, b]$ en tramos cortos en cada uno de los cuales la fuerza es casi constante y se suman los trabajos. Al pasar al límite se obtiene el **trabajo**
$$
W = \int_a^b F(x)\,dx .
$$
Para estirar un muelle de constante elástica $k$ se necesita una fuerza $F(x) = kx$, donde $x$ es el alargamiento. El trabajo para pasar de un alargamiento de $0$ a otro de $\ell$ es
$$
W = \int_0^{\ell} kx\,dx = \frac{1}{2}\,k\,\ell^2 ,
$$
y para $k = 200\,\mathrm{N/m}$ y $\ell = 0{,}1\,\mathrm{m}$ vale $W = \dfrac{1}{2} \cdot 200 \cdot 0{,}01 = 1\,\mathrm{J}$.
:::

:::definizione{#carica-corrente titolo="Carga a partir de la corriente"}
La intensidad de corriente es la derivada de la carga, $i(t) = q'(t)$, como se ha visto en el tema de las derivadas. Por la regla de Barrow, la **carga** que atraviesa la sección de un conductor entre los instantes $t_1$ y $t_2$ es
$$
Q = \int_{t_1}^{t_2} i(t)\,dt .
$$
Por ejemplo, si $i(t) = 4\,e^{-2t}$ amperios, durante el primer segundo pasa una carga de
$$
Q = \int_0^1 4\,e^{-2t}\,dt = \Big[ -2\,e^{-2t} \Big]_0^1 = 2 - 2\,e^{-2} \approx 1{,}73\,\mathrm{C} .
$$
La carga total, para $t$ desde $0$ hasta $+\infty$, es una integral impropia y vale $\displaystyle\lim_{t \to +\infty} \left( 2 - 2\,e^{-2t} \right) = 2\,\mathrm{C}$.
:::
