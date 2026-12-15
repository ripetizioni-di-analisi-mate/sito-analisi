---
titolo: Series de Fourier
sommario: Cómo se desarrolla una función periódica en serie de senos y cosenos, cómo se calculan los coeficientes, en qué puntos y en qué sentido converge la serie y cómo la identidad de Parseval relaciona la función con sus coeficientes.
---

## Funciones periódicas y polinomios trigonométricos

:::definizione{#funzione-periodica titolo="Función periódica"}
$f : \mathbb{R} \to \mathbb{R}$ es **periódica** de período $T > 0$ si $f(x + T) = f(x)$ para todo $x \in \mathbb{R}$. Una función definida solo en $[-\pi, \pi)$ se extiende de manera única a una función $2\pi$-periódica en $\mathbb{R}$, su **extensión periódica**, repitiendo los valores en cada intervalo $[\pi, 3\pi)$, $[-3\pi, -\pi)$ y así sucesivamente. Para una función $T$-periódica integrable, la integral sobre un período *no* depende del punto de partida:
$$
\int_{a}^{a + T} f(x)\, dx = \int_{0}^{T} f(x)\, dx
\qquad \text{para todo } a \in \mathbb{R} .
$$
Las funciones periódicas describen fenómenos que se repiten, como oscilaciones, ondas y señales. La teoría se desarrolla para el período $2\pi$, el período común de $\sin x$ y $\cos x$, y se traslada a un período cualquiera mediante un cambio de variable.

::grafico{f="(x-2*pi*floor((x+pi)/(2*pi)))" xmin=-10 xmax=10 ymin=-4.5 ymax=4.5 punti="-9.4248,-3.1416,pieno;-9.4248,3.1416,vuoto;-3.1416,-3.1416,pieno;-3.1416,3.1416,vuoto;3.1416,-3.1416,pieno;3.1416,3.1416,vuoto;9.4248,-3.1416,pieno;9.4248,3.1416,vuoto" titolo="Extensión $2\pi$-periódica de $f(x) = x$, $x \in [-\pi, \pi)$: el tramo correspondiente a $[-\pi, \pi)$ se repite en cada período, con un salto en los puntos $\pi + 2k\pi$"}
:::

:::definizione{#polinomio-trigonometrico titolo="Polinomio trigonométrico"}
Un **polinomio trigonométrico** de grado $N$ es una función de la forma
$$
s_N(x) = \frac{a_0}{2} + \sum_{n=1}^{N} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr),
$$
con $a_0, a_1, \dots, a_N, b_1, \dots, b_N \in \mathbb{R}$. Todo polinomio trigonométrico es $2\pi$-periódico e **infinitamente derivable**, porque es una suma finita de senos y cosenos. Los polinomios trigonométricos constituyen la base de la teoría: la serie de Fourier representa una función periódica como límite de polinomios trigonométricos, del mismo modo que la serie de Taylor representa una función regular como límite de polinomios algebraicos.
:::

## Ortogonalidad del sistema trigonométrico

::::teorema{#ortogonalita titolo="Ortogonalidad del sistema trigonométrico"}
Para cada par de enteros $n, m \geq 1$ se cumplen las relaciones
$$
\begin{gathered}
\int_{-\pi}^{\pi} \cos(nx) \cos(mx)\, dx =
\begin{cases}
0 & \text{si } n \neq m \\
\pi & \text{si } n = m
\end{cases}
\\[8pt]
\int_{-\pi}^{\pi} \sin(nx) \sin(mx)\, dx =
\begin{cases}
0 & \text{si } n \neq m \\
\pi & \text{si } n = m
\end{cases}
\\[8pt]
\int_{-\pi}^{\pi} \sin(nx) \cos(mx)\, dx = 0,
\qquad
\int_{-\pi}^{\pi} \cos(nx)\, dx = \int_{-\pi}^{\pi} \sin(nx)\, dx = 0 .
\end{gathered}
$$
En $[-\pi, \pi]$, el producto de dos funciones distintas del sistema $1, \cos x, \sin x, \cos(2x), \sin(2x), \dots$ tiene **integral nula**. Esta propiedad permite aislar *un* coeficiente cada vez en el desarrollo de una función y es el fundamento de las fórmulas de los coeficientes de Fourier.

::grafico{f="sin(x)*sin(2*x)" area="sin(x)*sin(2*x);0;-3.1416;3.1416" xmin=-3.8 xmax=3.8 ymin=-1.1 ymax=1.1 asintoti="x=-3.1416;x=3.1416" titolo="$y = \sin x \sin(2x)$ en $[-\pi, \pi]$: las regiones situadas por encima y por debajo del eje $x$ tienen la misma área, por lo que la integral es nula"}

:::dimostrazione
Para todo entero $k \neq 0$ se tiene $\displaystyle\int_{-\pi}^{\pi} \cos(kx)\, dx = \left[ \frac{\sin(kx)}{k} \right]_{-\pi}^{\pi} = 0$, puesto que $\sin(k\pi) = 0$. La integral de $\sin(kx)$ es nula porque la función es impar en el intervalo simétrico. Para los productos se aplican las **fórmulas de Werner**:
$$
\cos(nx)\cos(mx) = \frac{\cos\bigl((n-m)x\bigr) + \cos\bigl((n+m)x\bigr)}{2} .
$$
Si $n \neq m$, ambos sumandos son cosenos de múltiplos enteros no nulos de $x$, por lo que sus integrales son nulas. Si $n = m$, el primer sumando es $\cos 0 = 1$, por lo que
$$
\int_{-\pi}^{\pi} \cos^2(nx)\, dx = \int_{-\pi}^{\pi} \frac{1 + \cos(2nx)}{2}\, dx = \pi .
$$
Para los senos se utiliza $\sin(nx)\sin(mx) = \dfrac{\cos\bigl((n-m)x\bigr) - \cos\bigl((n+m)x\bigr)}{2}$ y se razona del mismo modo. Por último, $\sin(nx)\cos(mx)$ es una función impar, producto de una función impar y otra par, por lo que su integral en $[-\pi, \pi]$ es **nula**.
:::
::::

## Coeficientes y serie de Fourier

::::proposizione{#coefficienti-di-un-polinomio titolo="Coeficientes de un polinomio trigonométrico"}
Si $f$ es el polinomio trigonométrico $\dfrac{a_0}{2} + \displaystyle\sum_{n=1}^{N} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr)$, entonces, para todo $n = 0, 1, \dots, N$ y $m = 1, \dots, N$,
$$
a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \cos(nx)\, dx,
\qquad
b_m = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \sin(mx)\, dx .
$$
Los coeficientes de un polinomio trigonométrico se recuperan a partir de la función mediante una integral. Las mismas fórmulas tienen sentido para *cualquier* función integrable, lo que sugiere adoptarlas como definición de los coeficientes de una función periódica cualquiera.

:::dimostrazione
Se multiplica $f$ por $\cos(mx)$ y se integra en $[-\pi, \pi]$. Puesto que la suma es finita, la integral se distribuye entre los sumandos. Por la **ortogonalidad del sistema trigonométrico**, cada sumando tiene integral nula, *salvo* el que contiene $\cos(mx) \cos(mx)$, cuya integral vale $a_m \pi$. Por tanto, $\displaystyle\int_{-\pi}^{\pi} f(x)\cos(mx)\, dx = a_m \pi$, es decir, la fórmula de $a_m$. Para $m = 0$ se integra $f$ directamente: cada seno y cada coseno tienen integral nula y queda $\dfrac{a_0}{2} \cdot 2\pi = a_0 \pi$. Al multiplicar por $\sin(mx)$ se obtiene del mismo modo la fórmula de $b_m$.
:::
::::

:::richiamo{titolo="Ortogonalidad del sistema trigonométrico"}
Para $n, m \geq 1$ enteros, $\displaystyle\int_{-\pi}^{\pi} \cos(nx)\cos(mx)\, dx$ y $\displaystyle\int_{-\pi}^{\pi} \sin(nx)\sin(mx)\, dx$ valen $0$ si $n \neq m$ y $\pi$ si $n = m$. Siempre se cumple $\displaystyle\int_{-\pi}^{\pi} \sin(nx)\cos(mx)\, dx = 0$.
:::

:::definizione{#coefficienti-di-fourier titolo="Coeficientes de Fourier"}
Sea $f$ una función $2\pi$-periódica integrable en $[-\pi, \pi]$. Los **coeficientes de Fourier** de $f$ son
$$
a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \cos(nx)\, dx \quad (n \geq 0),
\qquad
b_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \sin(nx)\, dx \quad (n \geq 1).
$$
El término constante del desarrollo es $\dfrac{a_0}{2}$ y la división por $2$ hace que la fórmula de $a_n$ sea válida también para $n = 0$, sin excepciones. El valor $\dfrac{a_0}{2} = \dfrac{1}{2\pi} \displaystyle\int_{-\pi}^{\pi} f(x)\, dx$ es la **media** de $f$ en un período.
:::

:::definizione{#serie-di-fourier titolo="Serie de Fourier"}
La **serie de Fourier** de $f$ es la serie de funciones
$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr),
$$
donde $a_n$ y $b_n$ son los coeficientes de Fourier de $f$. El símbolo $\sim$ indica que la serie está *asociada* a $f$, *no* que la suma coincide con $f(x)$: la convergencia de la serie y el valor de la suma son cuestiones distintas que resuelven los teoremas de convergencia puntual y uniforme.
:::

:::esempio{titolo="Serie de Fourier de la onda de diente de sierra"}
Sea $f$ la extensión $2\pi$-periódica de $f(x) = x$, $x \in [-\pi, \pi)$. La función $x \cos(nx)$ es **impar**, por lo que $a_n = 0$ para todo $n \geq 0$. Para calcular los $b_n$ se **integra por partes**:
$$
\begin{aligned}
b_n &= \frac{1}{\pi} \int_{-\pi}^{\pi} x \sin(nx)\, dx \\[6pt]
&= \frac{1}{\pi} \left[ -\frac{x \cos(nx)}{n} \right]_{-\pi}^{\pi} + \frac{1}{\pi} \int_{-\pi}^{\pi} \frac{\cos(nx)}{n}\, dx \\[6pt]
&= \frac{1}{\pi} \cdot \left( -\frac{2\pi \cos(n\pi)}{n} \right) + 0
= \frac{2\,(-1)^{n+1}}{n} ,
\end{aligned}
$$
puesto que $\cos(n\pi) = (-1)^n$. La serie de Fourier es
$$
x \sim \sum_{n=1}^{\infty} \frac{2\,(-1)^{n+1}}{n} \sin(nx)
= 2 \sin x - \sin(2x) + \frac{2}{3} \sin(3x) - \cdots
$$

::grafico{f="(x-2*pi*floor((x+pi)/(2*pi)));2*sin(x)-sin(2*x)+2*sin(3*x)/3;2*(sin(x)-sin(2*x)/2+sin(3*x)/3-sin(4*x)/4+sin(5*x)/5-sin(6*x)/6+sin(7*x)/7-sin(8*x)/8+sin(9*x)/9-sin(10*x)/10)" legenda="y = f(x);y = s_3(x);y = s_{10}(x)" xmin=-7 xmax=7.3 ymin=-4.5 ymax=4.5 punti="-3.1416,0,pieno;3.1416,0,pieno" titolo="Onda de diente de sierra con las sumas parciales $s_3$ (línea discontinua) y $s_{10}$ (en rojo): en los puntos de salto $\pm\pi$ cada suma parcial vale $0$"}
:::

## Funciones pares e impares

:::proposizione{#serie-di-coseni-e-di-seni titolo="Series de cosenos y series de senos"}
Sea $f$ una función $2\pi$-periódica integrable en $[-\pi, \pi]$.

- Si $f$ es par, entonces $b_n = 0$ para todo $n \geq 1$ y $a_n = \dfrac{2}{\pi} \displaystyle\int_{0}^{\pi} f(x) \cos(nx)\, dx$: la serie contiene **solo cosenos**.
- Si $f$ es impar, entonces $a_n = 0$ para todo $n \geq 0$ y $b_n = \dfrac{2}{\pi} \displaystyle\int_{0}^{\pi} f(x) \sin(nx)\, dx$: la serie contiene **solo senos**.

La proposición se deduce de la paridad de los productos: si $f$ es par, $f(x)\sin(nx)$ es impar y su integral en el intervalo simétrico $[-\pi, \pi]$ es nula, mientras que $f(x)\cos(nx)$ es par y su integral es el doble de la integral en $[0, \pi]$. Si $f$ es impar, los papeles se intercambian. Reconocer la simetría antes de calcular reduce el trabajo a la mitad, por lo que la **comprobación de la paridad** es el primer paso de *todo* desarrollo en serie de Fourier.
:::

:::esempio{titolo="Serie de Fourier de x²"}
Sea $f$ la extensión $2\pi$-periódica de $f(x) = x^2$, $x \in [-\pi, \pi]$. La función es **par**, por lo que $b_n = 0$ y basta con calcular los $a_n$. El coeficiente $a_0$ vale
$$
a_0 = \frac{2}{\pi} \int_{0}^{\pi} x^2\, dx = \frac{2}{\pi} \cdot \frac{\pi^3}{3} = \frac{2\pi^2}{3} .
$$
Para $n \geq 1$ se **integra por partes** dos veces. Los términos que contienen $\sin(n\pi)$ son nulos, por lo que
$$
\begin{aligned}
a_n &= \frac{2}{\pi} \int_{0}^{\pi} x^2 \cos(nx)\, dx
= \frac{2}{\pi} \left( \left[ \frac{x^2 \sin(nx)}{n} \right]_0^{\pi} - \frac{2}{n} \int_0^{\pi} x \sin(nx)\, dx \right) \\[6pt]
&= -\frac{4}{n\pi} \left( \left[ -\frac{x \cos(nx)}{n} \right]_0^{\pi} + \frac{1}{n} \int_0^{\pi} \cos(nx)\, dx \right)
= \frac{4 \cos(n\pi)}{n^2}
= \frac{4\,(-1)^{n}}{n^2} .
\end{aligned}
$$
La serie de Fourier es
$$
x^2 \sim \frac{\pi^2}{3} + \sum_{n=1}^{\infty} \frac{4\,(-1)^{n}}{n^2} \cos(nx) .
$$

::grafico{f="(x-2*pi*floor((x+pi)/(2*pi)))*(x-2*pi*floor((x+pi)/(2*pi)));pi^2/3-4*cos(x);pi^2/3-4*cos(x)+cos(2*x)" xmin=-10 xmax=10 ymin=-1.5 ymax=11 titolo="Extensión periódica de $x^2$ con las sumas parciales $s_1 = \dfrac{\pi^2}{3} - 4\cos x$ (línea discontinua) y $s_2 = \dfrac{\pi^2}{3} - 4\cos x + \cos(2x)$ (en rojo)"}
:::

## Convergencia puntual

Las nociones de convergencia puntual, uniforme y normal de las series de funciones se estudian en el capítulo sobre sucesiones y series de funciones.

:::richiamo{titolo="Convergencia puntual de una serie de funciones"}
La serie de funciones $\sum f_n$ **converge puntualmente** en $x$ si la serie numérica $\sum f_n(x)$ converge. Converge puntualmente en un conjunto $I$ si converge en cada punto de $I$.
:::

:::definizione{#regolare-a-tratti titolo="Función regular a trozos"}
$f : \mathbb{R} \to \mathbb{R}$, $2\pi$-periódica, es **regular a trozos** si existe una partición $-\pi = x_0 < x_1 < \dots < x_k = \pi$ tal que $f$ es derivable con derivada continua en cada intervalo abierto $(x_{i-1}, x_i)$ y en cada punto $x_i$ existen y son finitos los límites laterales de $f$ y de $f'$. Una función regular a trozos puede tener un número *finito* de saltos en un período. En los puntos de salto se denotan por $f(x^+)$ y $f(x^-)$ los límites por la derecha y por la izquierda. Esta clase incluye las funciones que aparecen en los ejercicios, como las funciones escalonadas, la onda de diente de sierra y las extensiones periódicas de los polinomios, y en esta clase los teoremas de convergencia tienen un enunciado sencillo.
:::

:::teorema{#convergenza-puntuale titolo="Teorema de convergencia puntual"}
Sea $f$ una función $2\pi$-periódica y regular a trozos. Entonces la serie de Fourier de $f$ **converge** en *todo* punto $x \in \mathbb{R}$ y su suma vale
$$
\frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr)
= \frac{f(x^+) + f(x^-)}{2} .
$$
En los puntos en los que $f$ es continua, los dos límites laterales coinciden con $f(x)$, por lo que la suma de la serie es $f(x)$. En los puntos de salto la suma es la **media de los dos valores laterales**, cualquiera que sea el valor asignado a $f$ en el punto. La demostración requiere el estudio del núcleo de Dirichlet y para ella se remite a los textos de referencia. El teorema convierte el símbolo $\sim$ en una igualdad válida punto a punto, y evaluar la igualdad en puntos elegidos es el método que permite obtener sumas de series numéricas a partir de las series de Fourier.

::grafico{f="sign(sin(x));4/pi*(sin(x)+sin(3*x)/3);4/pi*(sin(x)+sin(3*x)/3+sin(5*x)/5+sin(7*x)/7+sin(9*x)/9+sin(11*x)/11+sin(13*x)/13+sin(15*x)/15)" legenda="y = f(x);y = s_3(x);y = s_{15}(x)" xmin=-7 xmax=7.3 ymin=-1.6 ymax=1.6 punti="-3.1416,0,pieno;0,0,pieno;3.1416,0,pieno" titolo="Onda cuadrada ($-1$ en $(-\pi, 0)$, $1$ en $(0, \pi)$) con las sumas parciales hasta $\sin(3x)$ (línea discontinua) y hasta $\sin(15x)$ (en rojo): en los puntos de salto cada suma parcial vale $0$, la media de los límites laterales"}
:::

:::esempio{titolo="Suma de la serie Σ 1/n²"}
La extensión $2\pi$-periódica de $x^2$ a partir de $[-\pi, \pi]$ es continua *también* en los puntos $\pm\pi$, porque los valores en los extremos coinciden: $(-\pi)^2 = \pi^2$. La función es regular a trozos, por lo que se aplica el **teorema de convergencia puntual** y en $x = \pi$ la serie converge a $f(\pi) = \pi^2$. Puesto que $\cos(n\pi) = (-1)^n$, la igualdad se convierte en
$$
\pi^2 = \frac{\pi^2}{3} + \sum_{n=1}^{\infty} \frac{4\,(-1)^{n}}{n^2} \, (-1)^n
= \frac{\pi^2}{3} + 4 \sum_{n=1}^{\infty} \frac{1}{n^2} ,
$$
y al despejar la serie se obtiene
$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{1}{4} \left( \pi^2 - \frac{\pi^2}{3} \right) = \frac{\pi^2}{6} .
$$
:::

:::esempio{titolo="Valor medio en un punto de salto"}
La extensión periódica de la onda de diente de sierra $f(x) = x$, $x \in [-\pi, \pi)$, tiene un salto en $x = \pi$: el límite por la izquierda es $\pi$ y el límite por la derecha, por periodicidad, es $-\pi$. Por el **teorema de convergencia puntual**, la serie converge en $\pi$ a la **media** $\dfrac{\pi + (-\pi)}{2} = 0$. El resultado concuerda con el cálculo directo, puesto que cada sumando $\dfrac{2(-1)^{n+1}}{n} \sin(n\pi)$ es nulo.
:::

## Convergencia uniforme

:::richiamo{titolo="Convergencia normal (criterio de Weierstrass)"}
Si $|f_n(x)| \leq M_n$ para todo $x \in I$ y la serie numérica $\sum M_n$ converge, entonces la serie de funciones $\sum f_n$ converge **normalmente** y, por tanto, **uniformemente** en $I$.
:::

:::teorema{#convergenza-uniforme titolo="Convergencia uniforme para funciones continuas y regulares a trozos"}
Sea $f$ una función $2\pi$-periódica, continua en $\mathbb{R}$ y regular a trozos. Entonces la serie de los valores absolutos de los coeficientes $\displaystyle\sum_{n=1}^{\infty} \bigl( |a_n| + |b_n| \bigr)$ converge, por lo que la serie de Fourier converge **normalmente** y, por tanto, **uniformemente** a $f$ en todo $\mathbb{R}$. La convergencia normal se deduce del **criterio de Weierstrass**, puesto que $|a_n \cos(nx) + b_n \sin(nx)| \leq |a_n| + |b_n|$. La convergencia de la serie de los coeficientes se demuestra mediante la identidad de Parseval aplicada a la derivada y para la demostración se remite a los textos de referencia. Para verificar la hipótesis de continuidad en una función dada en $[-\pi, \pi]$ hay que comprobar *también* los puntos de unión $\pm\pi$, es decir, que los valores en los extremos coincidan: la extensión de $x^2$ es continua y la de $x$ no lo es.
:::

:::richiamo{titolo="Continuidad del límite uniforme"}
Si una sucesión de funciones continuas converge uniformemente en $I$, entonces la función límite es **continua** en $I$.
:::

:::attenzione
Si $f$ tiene *al menos un* punto de salto, la convergencia uniforme en $\mathbb{R}$ es **imposible**: las sumas parciales son polinomios trigonométricos y, por tanto, funciones continuas, y un límite uniforme de funciones continuas es continuo. Para la onda de diente de sierra $f(x) = x$, $x \in [-\pi, \pi)$, la serie de Fourier converge **puntualmente** en todas partes, pero **no uniformemente** en $\mathbb{R}$.
:::

## La identidad de Parseval

:::teorema{#uguaglianza-di-parseval titolo="Identidad de Parseval"}
Sea $f$ una función $2\pi$-periódica de cuadrado integrable en $[-\pi, \pi]$ y sean $a_n$, $b_n$ sus coeficientes de Fourier. Entonces
$$
\frac{1}{\pi} \int_{-\pi}^{\pi} f(x)^2\, dx
= \frac{a_0^2}{2} + \sum_{n=1}^{\infty} \bigl( a_n^2 + b_n^2 \bigr) .
$$
La integral del cuadrado de la función, que en física representa la energía de la señal, es igual a la **suma de los cuadrados de los coeficientes**: la energía se distribuye entre los armónicos. La demostración utiliza la completitud del sistema trigonométrico y para ella se remite a los textos de referencia. En la práctica, la identidad proporciona sumas de series numéricas con los *cuadrados* de los coeficientes, mientras que la convergencia puntual proporciona sumas con los coeficientes elevados a la primera potencia.
:::

:::esempio{titolo="Suma de la serie Σ 1/n⁴"}
Para la extensión periódica de $f(x) = x^2$ en $[-\pi, \pi]$, los coeficientes son $a_0 = \dfrac{2\pi^2}{3}$, $a_n = \dfrac{4(-1)^n}{n^2}$, $b_n = 0$. El miembro izquierdo de la **identidad de Parseval** vale
$$
\frac{1}{\pi} \int_{-\pi}^{\pi} x^4\, dx = \frac{1}{\pi} \cdot \frac{2\pi^5}{5} = \frac{2\pi^4}{5} ,
$$
por lo que la identidad se convierte en
$$
\frac{2\pi^4}{5} = \frac{1}{2} \cdot \frac{4\pi^4}{9} + \sum_{n=1}^{\infty} \frac{16}{n^4}
= \frac{2\pi^4}{9} + 16 \sum_{n=1}^{\infty} \frac{1}{n^4} .
$$
Al despejar la serie se obtiene
$$
\sum_{n=1}^{\infty} \frac{1}{n^4}
= \frac{1}{16} \left( \frac{2\pi^4}{5} - \frac{2\pi^4}{9} \right)
= \frac{1}{16} \cdot \frac{8\pi^4}{45}
= \frac{\pi^4}{90} .
$$
:::

## Período arbitrario

:::definizione{#periodo-generico titolo="Serie de Fourier de período 2L"}
Sea $f$ una función $2L$-periódica integrable en $[-L, L]$, con $L > 0$. Los coeficientes de Fourier son
$$
a_n = \frac{1}{L} \int_{-L}^{L} f(x) \cos\!\left( \frac{n\pi x}{L} \right) dx,
\qquad
b_n = \frac{1}{L} \int_{-L}^{L} f(x) \sin\!\left( \frac{n\pi x}{L} \right) dx,
$$
y la serie de Fourier es
$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \left( a_n \cos\!\left( \frac{n\pi x}{L} \right) + b_n \sin\!\left( \frac{n\pi x}{L} \right) \right).
$$
Las fórmulas se obtienen a partir de las correspondientes al período $2\pi$ mediante la **sustitución** $t = \dfrac{\pi x}{L}$, que transforma una función $2L$-periódica de $x$ en una función $2\pi$-periódica de $t$. Por ello, los teoremas de convergencia puntual y uniforme, las simplificaciones para funciones pares e impares y la identidad de Parseval, con $\dfrac{1}{L} \displaystyle\int_{-L}^{L} f(x)^2 dx$ en el miembro izquierdo, siguen siendo **válidos sin modificaciones**.
:::

:::esempio{titolo="Una función de período 2"}
Sea $f$ la extensión $2$-periódica de $f(x) = 1 - x^2$, $x \in [-1, 1]$, por lo que $L = 1$. La función es **par**, por lo que $b_n = 0$. Los coeficientes valen
$$
a_0 = \int_{-1}^{1} (1 - x^2)\, dx = \frac{4}{3},
\qquad
a_n = \int_{-1}^{1} (1 - x^2) \cos(n\pi x)\, dx = \frac{4\,(-1)^{n+1}}{n^2 \pi^2} ,
$$
donde $a_n$ se calcula mediante dos integraciones por partes, como para $x^2$. Puesto que $f(-1) = f(1) = 0$, la extensión periódica es continua y regular a trozos, por lo que la serie **converge uniformemente** y para todo $x \in \mathbb{R}$
$$
f(x) = \frac{2}{3} + \sum_{n=1}^{\infty} \frac{4\,(-1)^{n+1}}{n^2 \pi^2} \cos(n\pi x) .
$$

::grafico{f="1-(x-2*floor((x+1)/2))*(x-2*floor((x+1)/2));2/3+4/(pi*pi)*cos(pi*x)" legenda="y = f(x);y = s_1(x)" xmin=-4.3 xmax=4.3 ymin=-0.4 ymax=1.4 titolo="Extensión $2$-periódica de $1 - x^2$ y la suma parcial $s_1 = \dfrac{2}{3} + \dfrac{4}{\pi^2}\cos(\pi x)$ (línea discontinua), ya próxima a la función en todo $\mathbb{R}$"}
:::
