---
titolo: "Ecuaciones diferenciales"
sommario: "Qué son una ecuación diferencial, la solución general, las soluciones particulares y el problema de Cauchy. Cómo se resuelven las ecuaciones de primer orden de variables separables y las lineales, así como las ecuaciones lineales de segundo orden con coeficientes constantes. Aplicaciones a la desintegración radiactiva, el crecimiento de una población, el circuito RC y el movimiento armónico."
---

## Qué es una ecuación diferencial

:::definizione{#equazione-differenziale titolo="Ecuación diferencial y orden"}
Una **ecuación diferencial** es una ecuación en la que la incógnita es una función $y = y(x)$ y en la que aparece al menos una derivada de $y$. El **orden** de la ecuación es el mayor de los órdenes de las derivadas que aparecen en ella. Por ejemplo, las ecuaciones
$$
y' = 2x ,
\qquad
y' = 3y ,
\qquad
y'' + y = 0
$$
son, respectivamente, de primer orden, de primer orden y de segundo orden. Una **solución** en un intervalo $I$ es una función derivable en $I$ tantas veces como indica el orden de la ecuación y que, al sustituirla en ella, la convierte en una identidad para todo $x$ de $I$.

Para comprobar si una función es solución se calculan sus derivadas y se sustituyen en la ecuación. La función $y = e^{3x}$ tiene derivada $y' = 3e^{3x}$, que es igual a $3y$ para todo $x$ real, por lo que $y = e^{3x}$ es una solución de $y' = 3y$ en $\mathbb{R}$.
:::

:::esempio{titolo="Comprobación de una solución por sustitución"}
Comprobemos que $y = \sin x + \cos x$ es solución de $y'' + y = 0$. Las derivadas son
$$
y' = \cos x - \sin x ,
\qquad
y'' = -\sin x - \cos x ,
$$
por lo que $y'' + y = -\sin x - \cos x + \sin x + \cos x = 0$ para todo $x$. En cambio, para la función $y = x^2$ se tiene $y'' + y = 2 + x^2$, que es distinto de $0$ para todo $x$. Por tanto, $x^2$ *no* es una solución.
:::

:::definizione{#soluzione-generale-particolare titolo="Solución general y solución particular"}
Resolver una ecuación diferencial significa hallar todas sus soluciones. Las soluciones de una ecuación de primer orden suelen depender de una constante arbitraria $c$ y las de una ecuación de segundo orden, de dos constantes $c_1$ y $c_2$. La expresión que contiene las constantes y describe todas las soluciones se llama **solución general**. Cada solución que se obtiene al asignar valores a las constantes se llama **solución particular**. La gráfica de una solución recibe el nombre de **curva integral**.

Las soluciones de la ecuación $y' = 2x$ son las primitivas de $2x$, es decir,
$$
y = x^2 + c ,
\qquad
c \in \mathbb{R} .
$$
Esta es la solución general. Con $c = 2$ se obtiene la solución particular $y = x^2 + 2$ y con $c = -1$, la solución particular $y = x^2 - 1$. Las curvas integrales son parábolas que se obtienen unas de otras mediante una traslación vertical.
:::

:::esempio{titolo="Una ecuación de segundo orden que se resuelve integrando dos veces"}
Para resolver la ecuación $y'' = 6x$ se integra una primera vez y se obtiene $y' = 3x^2 + c_1$. Al volver a integrar se obtiene
$$
y = x^3 + c_1 x + c_2 ,
\qquad
c_1, c_2 \in \mathbb{R} .
$$
Hay dos constantes, una por cada integración, como es habitual en las ecuaciones de segundo orden. Las primitivas se calculan con los métodos del tema de las integrales indefinidas.
:::

## Problema de Cauchy

:::definizione{#problema-di-cauchy titolo="Problema de Cauchy"}
Para elegir una de las infinitas soluciones que describe la solución general se fijan unas **condiciones iniciales**. En una ecuación de primer orden se fija el valor $y_0$ de la solución en un punto $x_0$. En una ecuación de segundo orden se fijan los valores de la solución y de su derivada en un mismo punto. El **problema de Cauchy** es el sistema formado por la ecuación y las condiciones iniciales.
$$
\begin{cases}
y' = f(x, y) \\
y(x_0) = y_0
\end{cases}
\qquad\qquad
\begin{cases}
y'' = f(x, y, y') \\
y(x_0) = y_0 \\
y'(x_0) = y_1
\end{cases}
$$
Geométricamente, en el caso de primer orden se busca la curva integral que pasa por el punto $(x_0, y_0)$. Por ejemplo, el problema $y' = 2x$, $y(1) = 3$ se resuelve sustituyendo los datos iniciales en la solución general $y = x^2 + c$. Se obtiene $3 = 1 + c$, de donde $c = 2$, y la solución es $y = x^2 + 2$.

::grafico{f="x^2+2;x^2-1" punti="1,3,pieno,P" xmin=-3 xmax=3 ymin=-2 ymax=10 legenda="y = x^2 + 2;y = x^2 - 1" titolo="Dos curvas integrales de $y' = 2x$. La solución del problema de Cauchy con $y(1) = 3$ es la que pasa por $P(1, 3)$"}

:::

:::teorema{#esistenza-unicita titolo="Teorema de existencia y unicidad"}
Una ecuación de primer orden está en **forma normal** si se escribe como $y' = f(x, y)$, es decir, si se ha despejado $y'$. Supongamos que tanto $f(x, y)$ como su derivada respecto de $y$, calculada considerando $x$ constante, son continuas en un rectángulo del plano que contiene en su interior el punto $(x_0, y_0)$. Entonces existe un intervalo $I$ que contiene a $x_0$ en el que el problema de Cauchy $y' = f(x, y)$, $y(x_0) = y_0$ tiene *una y solo una* solución.

Para un problema de Cauchy de segundo orden se cumple un teorema análogo. En particular, para las ecuaciones lineales de segundo orden con coeficientes constantes y término independiente continuo en toda la recta real, el problema tiene una única solución definida en todo $\mathbb{R}$, cualesquiera que sean $x_0$, $y_0$ y $y_1$.

El teorema garantiza que por cada punto interior del rectángulo pasa localmente una única curva integral. Para $y' = 3y$ se tiene $f(x, y) = 3y$, que es continua y cuya derivada respecto de $y$ es igual a $3$. Por tanto, el teorema se aplica en todos los puntos del plano. La demostración se estudia en la universidad.
:::

:::esempio{titolo="Un problema de Cauchy de segundo orden"}
Resolvamos el problema $y'' = 6x$, $y(0) = 1$, $y'(0) = 2$. De la solución general $y = x^3 + c_1 x + c_2$ se deduce $y' = 3x^2 + c_1$. La condición $y'(0) = 2$ da $c_1 = 2$ y la condición $y(0) = 1$ da $c_2 = 1$. Por tanto, la solución es
$$
y = x^3 + 2x + 1 .
$$
:::

## Ecuaciones de variables separables

:::definizione{#variabili-separabili titolo="Ecuación de variables separables"}
Una ecuación de primer orden es **de variables separables** si se puede escribir en la forma
$$
y' = g(x) \cdot h(y) ,
$$
es decir, si el segundo miembro es el producto de una función que solo depende de $x$ por otra que solo depende de $y$. Por ejemplo, $y' = 2xy$ es de variables separables, con $g(x) = 2x$ y $h(y) = y$. También lo es $y' = x^2 + 1$, con $h(y) = 1$. En cambio, la ecuación $y' = x + y$ no se puede escribir de esta forma.

El caso más sencillo es $y' = g(x)$. Las soluciones son las primitivas de $g$, de modo que la solución general es $y = \displaystyle\int g(x)\,dx$, como en el caso de $y' = 2x$.
:::

:::teorema{#metodo-separazione titolo="Método de separación de variables"}
Para resolver $y' = g(x) \cdot h(y)$ se siguen dos pasos.

- Primero se buscan las **soluciones constantes**. Si $h(k) = 0$, la función constante $y = k$ es una solución porque su derivada vale $0$ y el segundo miembro también vale $g(x) \cdot 0 = 0$.
- En los intervalos en que $h(y) \neq 0$, para hallar las demás soluciones se escribe $y' = \dfrac{dy}{dx}$, se divide entre $h(y)$ y se integra cada miembro respecto de su variable.
$$
\int \frac{dy}{h(y)} = \int g(x)\,dx + c .
$$
Se obtiene una relación entre $x$ e $y$, de la que se despeja $y$ cuando es posible.

El método reduce la resolución de la ecuación al cálculo de dos integrales indefinidas. La primera se calcula respecto de $y$ y la segunda respecto de $x$, y la constante se escribe una sola vez.
:::

:::esempio{titolo="La ecuación y' = 2xy"}
Resolvamos $y' = 2xy$ con la condición $y(0) = 1$. Se tiene $h(y) = y$, que se anula para $y = 0$, de modo que $y = 0$ es una solución constante. Para $y \neq 0$ se separan las variables.
$$
\int \frac{dy}{y} = \int 2x\,dx
\qquad
\Longrightarrow
\qquad
\ln |y| = x^2 + c
\qquad
\Longrightarrow
\qquad
|y| = e^{c} \cdot e^{x^2} .
$$
El número $e^{c}$ es positivo y, al quitar el valor absoluto, se obtiene $y = k\,e^{x^2}$ con $k \neq 0$. Con $k = 0$ se recupera la solución constante, por lo que la solución general es $y = k\,e^{x^2}$ para cualquier número real $k$. La condición $y(0) = 1$ da $k = 1$, así que la solución del problema de Cauchy es $y = e^{x^2}$.
:::

:::esempio{titolo="Una solución definida solo en un intervalo"}
Resolvamos el problema $y' = y^2$, $y(0) = 1$. En la condición inicial se tiene $y_0 = 1 \neq 0$, por lo que la solución constante $y = 0$ no la satisface. Al separar las variables se obtiene
$$
\int \frac{dy}{y^2} = \int dx
\qquad
\Longrightarrow
\qquad
-\frac{1}{y} = x + c .
$$
Con $x = 0$ e $y = 1$ se halla $c = -1$, por lo que $-\dfrac{1}{y} = x - 1$, es decir,
$$
y = \frac{1}{1 - x} .
$$
La función tiene una asíntota vertical en $x = 1$. La solución del problema de Cauchy está definida en el intervalo $(-\infty, 1)$, que es el mayor intervalo del dominio que contiene a $x_0 = 0$, aunque la ecuación $y' = y^2$ tenga sentido para todo $x$.

::grafico{f="1/(1-x)" punti="0,1,pieno" asintoti="x=1" xmin=-4 xmax=2 ymin=-1 ymax=9 titolo="La solución de $y' = y^2$ con $y(0) = 1$ es $y = \dfrac{1}{1 - x}$, definida para $x < 1$"}

:::

:::attenzione
Al dividir entre $h(y)$ se pierden las soluciones constantes que anulan el divisor, que hay que buscar por separado. Para la ecuación $y' = (y - 2)^2$, la separación de variables da $-\dfrac{1}{y - 2} = x + c$, es decir, $y = 2 - \dfrac{1}{x + c}$, y ningún valor de $c$ produce la función constante $y = 2$. Sin embargo, $y = 2$ es una solución porque $h(2) = 0$, y es la solución del problema de Cauchy con $y(0) = 2$.
:::

## Ecuaciones lineales de primer orden

:::definizione{#equazione-lineare-primo-ordine titolo="Ecuación lineal de primer orden"}
Una ecuación de primer orden es **lineal** si se puede escribir en la forma
$$
y' + a(x)\,y = b(x) ,
$$
donde $a$ y $b$ son funciones continuas en un intervalo $I$. La función incógnita y su derivada solo pueden aparecer elevadas a la primera potencia y no se multiplican entre sí. La ecuación se llama **homogénea** si $b(x) = 0$ para todo $x$ y **no homogénea** en caso contrario. Por ejemplo, tanto $y' + y = x$ como $y' - \dfrac{y}{x} = x^2$ son lineales no homogéneas en cualquier intervalo que no contenga el cero, mientras que $y' = y^2$ no es lineal porque contiene $y^2$.
:::

:::teorema{#formula-lineare-primo-ordine titolo="Solución general de la ecuación lineal de primer orden"}
Sean $a$ y $b$ continuas en el intervalo $I$ y sea $A(x)$ una primitiva de $a(x)$. La solución general de $y' + a(x)\,y = b(x)$ en $I$ es
$$
y = e^{-A(x)} \left( \int b(x)\,e^{A(x)}\,dx + c \right) ,
\qquad
c \in \mathbb{R} .
$$
Para la ecuación homogénea, con $b(x) = 0$, la fórmula se reduce a $y = c\,e^{-A(x)}$.

La fórmula se obtiene multiplicando la ecuación por $e^{A(x)}$. El primer miembro se convierte en $y'\,e^{A(x)} + a(x)\,e^{A(x)}\,y$, que es la derivada del producto $y\,e^{A(x)}$. Por tanto, $y\,e^{A(x)}$ es una primitiva de $b(x)\,e^{A(x)}$ y al dividir entre $e^{A(x)}$ se despeja $y$. Por ejemplo, para $y' + 2y = 0$ se tiene $A(x) = 2x$ y la solución general es $y = c\,e^{-2x}$.
:::

:::esempio{titolo="La ecuación y' + y = x"}
Resolvamos el problema $y' + y = x$, $y(0) = 0$. Se tiene $a(x) = 1$ y $b(x) = x$, por lo que $A(x) = x$. Al integrar por partes se obtiene
$$
\int x\,e^{x}\,dx = x\,e^{x} - \int e^{x}\,dx = (x - 1)\,e^{x} ,
$$
y la solución general es
$$
y = e^{-x} \Big( (x - 1)\,e^{x} + c \Big) = x - 1 + c\,e^{-x} .
$$
La condición $y(0) = 0$ da $-1 + c = 0$, es decir, $c = 1$, y la solución es $y = x - 1 + e^{-x}$. Cuando $x \to +\infty$, el término $e^{-x}$ tiende a $0$, por lo que la recta $y = x - 1$ es una asíntota oblicua de la gráfica de la solución.

::grafico{f="x-1+exp(-x);x-1" punti="0,0,pieno" xmin=-2 xmax=6 ymin=-3 ymax=6 legenda="y = x - 1 + e^{-x};y = x - 1" titolo="La gráfica de la solución de $y' + y = x$ con $y(0) = 0$ se aproxima a la asíntota oblicua $y = x - 1$ cuando $x \to +\infty$"}

:::

:::esempio{titolo="Una ecuación con coeficiente variable"}
Resolvamos $y' - \dfrac{y}{x} = x^2$ para $x > 0$. Se tiene $a(x) = -\dfrac{1}{x}$, por lo que $A(x) = -\ln x$ y
$$
e^{A(x)} = e^{-\ln x} = \frac{1}{x} ,
\qquad
e^{-A(x)} = x .
$$
Como $\displaystyle\int x^2 \cdot \frac{1}{x}\,dx = \int x\,dx = \frac{x^2}{2}$, la solución general es
$$
y = x \left( \frac{x^2}{2} + c \right) = \frac{x^3}{2} + c\,x .
$$
:::

:::osservazione{#coefficienti-costanti-primo-ordine titolo="Ecuaciones con coeficientes constantes"}
Cuando $a$ y $b$ son constantes, con $a \neq 0$, la ecuación $y' + a\,y = b$ tiene por solución general
$$
y = \frac{b}{a} + c\,e^{-a x} .
$$
La función constante $y = \dfrac{b}{a}$ es una solución porque su derivada es nula y $a \cdot \dfrac{b}{a} = b$. Si $a > 0$, todas las soluciones tienden a $\dfrac{b}{a}$ cuando $x \to +\infty$, ya que $e^{-ax}$ tiende a $0$. Por ejemplo, las soluciones de $y' + 3y = 6$ son $y = 2 + c\,e^{-3x}$ y todas tienden a $2$. Las ecuaciones de este tipo describen la carga de un condensador, el enfriamiento de un cuerpo y la caída con rozamiento viscoso.
:::

## Ecuaciones lineales homogéneas de segundo orden

:::definizione{#equazione-lineare-secondo-ordine titolo="Ecuación lineal de segundo orden con coeficientes constantes"}
Una **ecuación lineal de segundo orden con coeficientes constantes** es una ecuación de la forma
$$
a\,y'' + b\,y' + c\,y = r(x) ,
$$
donde $a$, $b$ y $c$ son números reales con $a \neq 0$, y $r$ es una función continua llamada **término independiente**. Se supone que $a > 0$, lo que siempre se puede conseguir cambiando el signo de todos los términos. La ecuación es **homogénea** si $r(x) = 0$ para todo $x$. Por ejemplo, $y'' - y' - 2y = 0$ es homogénea, mientras que $y'' + 4y = 3\sin x$ no lo es.
:::

:::teorema{#sovrapposizione titolo="Combinaciones lineales de soluciones"}
Si $y_1$ y $y_2$ son soluciones de la ecuación homogénea $a\,y'' + b\,y' + c\,y = 0$, entonces $c_1 y_1 + c_2 y_2$ también es una solución, cualesquiera que sean las constantes $c_1$ y $c_2$.

En efecto, la derivada de una combinación lineal es la misma combinación lineal de las derivadas, por lo que al sustituir $c_1 y_1 + c_2 y_2$ en el primer miembro se obtiene $c_1\,(a\,y_1'' + b\,y_1' + c\,y_1) + c_2\,(a\,y_2'' + b\,y_2' + c\,y_2) = c_1 \cdot 0 + c_2 \cdot 0 = 0$. Por ejemplo, $\sin x$ y $\cos x$ son soluciones de $y'' + y = 0$, luego también lo es $2\sin x - 5\cos x$. Se demuestra que, si ninguna de las dos funciones $y_1$ y $y_2$ es múltiplo de la otra, las combinaciones $c_1 y_1 + c_2 y_2$ dan *todas* las soluciones, es decir, constituyen la solución general.
:::

:::definizione{#equazione-caratteristica titolo="Ecuación característica"}
Se buscan soluciones de la ecuación homogénea de la forma $y = e^{\lambda x}$, donde $\lambda$ es un número que hay que determinar. Como $y' = \lambda\,e^{\lambda x}$ y $y'' = \lambda^2 e^{\lambda x}$, al sustituir se obtiene
$$
e^{\lambda x} \left( a\lambda^2 + b\lambda + c \right) = 0 .
$$
El factor $e^{\lambda x}$ nunca se anula y, para exponentes reales, es siempre positivo, por lo que $y = e^{\lambda x}$ es solución si y solo si $\lambda$ satisface la **ecuación característica**
$$
a\lambda^2 + b\lambda + c = 0 ,
$$
cuyo discriminante es $\Delta = b^2 - 4ac$. Para escribir la ecuación característica se sustituye $y''$ por $\lambda^2$, $y'$ por $\lambda$ e $y$ por $1$. Para $y'' - y' - 2y = 0$, la ecuación característica es $\lambda^2 - \lambda - 2 = 0$, que tiene soluciones $\lambda = 2$ y $\lambda = -1$. Por tanto, $e^{2x}$ y $e^{-x}$ son soluciones.
:::

:::teorema{#soluzioni-omogenea titolo="Solución general de la ecuación homogénea"}
La solución general de $a\,y'' + b\,y' + c\,y = 0$, con $a > 0$, depende del signo del discriminante $\Delta$ de la ecuación característica.

- Si $\Delta > 0$, la ecuación característica tiene dos soluciones reales distintas $\lambda_1$ y $\lambda_2$, y se obtiene
$$
y = c_1\,e^{\lambda_1 x} + c_2\,e^{\lambda_2 x} .
$$
- Si $\Delta = 0$, la ecuación característica tiene una solución doble $\lambda = -\dfrac{b}{2a}$ y se obtiene
$$
y = (c_1 + c_2\,x)\,e^{\lambda x} .
$$
- Si $\Delta < 0$, se toman $\alpha = -\dfrac{b}{2a}$ y $\beta = \dfrac{\sqrt{-\Delta}}{2a}$, y se obtiene
$$
y = e^{\alpha x} \left( c_1 \cos \beta x + c_2 \sin \beta x \right) .
$$
Si conoces los números complejos, reconocerás en $\alpha \pm i\beta$ las soluciones complejas de la ecuación característica.

Con este teorema, resolver la ecuación diferencial se reduce a resolver una ecuación de segundo grado. Por ejemplo, la solución general de $y'' - y' - 2y = 0$ es $y = c_1\,e^{2x} + c_2\,e^{-x}$. La demostración completa se estudia en la universidad.
:::

:::esempio{titolo="Los casos de discriminante nulo y negativo"}
Para $y'' - 4y' + 4y = 0$, la ecuación característica es $\lambda^2 - 4\lambda + 4 = (\lambda - 2)^2 = 0$, con $\Delta = 0$ y solución doble $\lambda = 2$. La solución general es $y = (c_1 + c_2\,x)\,e^{2x}$.

Para $y'' + 2y' + 5y = 0$, la ecuación característica es $\lambda^2 + 2\lambda + 5 = 0$, con $\Delta = 4 - 20 = -16$. Por tanto, $\alpha = -\dfrac{2}{2} = -1$ y $\beta = \dfrac{\sqrt{16}}{2} = 2$, y la solución general es
$$
y = e^{-x} \left( c_1 \cos 2x + c_2 \sin 2x \right) .
$$
Con las condiciones $y(0) = 2$ y $y'(0) = 0$ se obtiene $c_1 = 2$. La derivada es $y' = e^{-x} \big( (2c_2 - c_1) \cos 2x - (2c_1 + c_2) \sin 2x \big)$, por lo que $y'(0) = 2c_2 - c_1 = 0$ y $c_2 = 1$. La solución $y = e^{-x} \left( 2\cos 2x + \sin 2x \right)$ oscila entre $-\sqrt{5}\,e^{-x}$ y $\sqrt{5}\,e^{-x}$ con una amplitud que disminuye con el tiempo.

::grafico{f="exp(-x)*(2*cos(2*x)+sin(2*x));sqrt(5)*exp(-x)" punti="0,2,pieno" xmin=0 xmax=5 ymin=-1 ymax=3 legenda="y = e^{-x}(2\cos 2x + \sin 2x);y = \sqrt{5}\,e^{-x}" titolo="La solución de $y'' + 2y' + 5y = 0$ con $y(0) = 2$ y $y'(0) = 0$ oscila sin superar la curva $y = \sqrt{5}\,e^{-x}$"}

:::

:::osservazione{#caso-delta-nullo titolo="Por qué aparece el factor x cuando el discriminante es nulo"}
Si $\Delta = 0$, el método de la exponencial da una única solución, $e^{\lambda x}$. Comprobemos que $y = x\,e^{\lambda x}$ también es solución. Las derivadas son $y' = (1 + \lambda x)\,e^{\lambda x}$ y $y'' = (2\lambda + \lambda^2 x)\,e^{\lambda x}$, y al sustituir se obtiene
$$
a\,y'' + b\,y' + c\,y = e^{\lambda x} \Big( x \left( a\lambda^2 + b\lambda + c \right) + (2a\lambda + b) \Big) .
$$
El primer término es nulo porque $\lambda$ satisface la ecuación característica y el segundo es nulo porque $\lambda = -\dfrac{b}{2a}$. Para $y'' - 4y' + 4y = 0$ se tiene, pues, la solución $x\,e^{2x}$ además de $e^{2x}$.
:::

## Ecuaciones lineales no homogéneas de segundo orden

:::teorema{#soluzione-non-omogenea titolo="Solución general de la ecuación no homogénea"}
Sea $\bar{y}$ una solución particular de la ecuación no homogénea $a\,y'' + b\,y' + c\,y = r(x)$. Entonces la solución general de la ecuación no homogénea es
$$
y = y_0 + \bar{y} ,
$$
donde $y_0$ es la solución general de la ecuación homogénea asociada $a\,y'' + b\,y' + c\,y = 0$.

En efecto, si $y$ es una solución cualquiera, al sustituir la diferencia $y - \bar{y}$ en el primer miembro se obtiene $r(x) - r(x) = 0$, por lo que dicha diferencia es solución de la homogénea. Por ejemplo, la función $\bar{y} = 1$ es solución de $y'' + y = 1$ y la homogénea $y'' + y = 0$ tiene por solución general $c_1 \cos x + c_2 \sin x$. Por tanto, la solución general de $y'' + y = 1$ es $y = c_1 \cos x + c_2 \sin x + 1$.
:::

:::teorema{#metodo-somiglianza titolo="Método de los coeficientes indeterminados"}
Cuando el término independiente $r(x)$ es un polinomio, una función exponencial o una combinación de senos y cosenos de la misma frecuencia no nula, se busca una solución particular $\bar{y}$ del mismo tipo, con coeficientes que se determinan por sustitución en la ecuación.

| $r(x)$ | Forma propuesta para $\bar{y}$ | Caso particular |
| --- | --- | --- |
| Polinomio de grado $n$ | Polinomio de grado $n$ | Si $c = 0$ y $b \neq 0$, polinomio de grado $n$ multiplicado por $x$. Si ambos coeficientes son nulos, se multiplica el polinomio por el cuadrado de la variable |
| $k\,e^{\mu x}$ | $A\,e^{\mu x}$ | Si $\mu$ es raíz de la ecuación característica, $A\,x\,e^{\mu x}$ ($\Delta > 0$) o $A\,x^2 e^{\mu x}$ ($\Delta = 0$) |
| $p \cos \omega x + q \sin \omega x$ | $A \cos \omega x + B \sin \omega x$ | Si $b = 0$ y $\omega^2 = \dfrac{c}{a}$, la misma expresión multiplicada por $x$ |

La última columna recoge los casos en que la forma propuesta contiene soluciones de la ecuación homogénea y, por tanto, no permite obtener el término independiente. Si este es una suma de términos de los tipos indicados, se busca una solución particular para cada término y se suman los resultados.
:::

:::esempio{titolo="Términos independientes polinómicos y exponenciales"}
Consideremos la ecuación $y'' - y' - 2y = r(x)$, cuya homogénea asociada tiene por solución general $c_1\,e^{2x} + c_2\,e^{-x}$.

- Para $r(x) = 4x$ se busca $\bar{y} = Ax + B$. Como $\bar{y}' = A$ y $\bar{y}'' = 0$, se obtiene $-A - 2Ax - 2B = 4x$. Al igualar los coeficientes de $x$ se halla $-2A = 4$, es decir, $A = -2$, y al igualar los términos independientes, $-A - 2B = 0$, es decir, $B = 1$. Por tanto, $\bar{y} = -2x + 1$.
- Para $r(x) = 6\,e^{x}$ se busca $\bar{y} = A\,e^{x}$. Ambas derivadas son iguales a $A\,e^{x}$, por lo que $A - A - 2A = 6$ y $A = -3$, es decir, $\bar{y} = -3\,e^{x}$.
- Para $r(x) = 3\,e^{2x}$, el número $\mu = 2$ es raíz de la ecuación característica, por lo que se busca $\bar{y} = A\,x\,e^{2x}$. Se tiene $\bar{y}' = A\,(1 + 2x)\,e^{2x}$ y $\bar{y}'' = A\,(4 + 4x)\,e^{2x}$, y al sustituir se obtiene $A\,e^{2x} \big( 4 + 4x - 1 - 2x - 2x \big) = 3A\,e^{2x}$. De la condición $3A = 3$ se deduce $A = 1$, por lo que $\bar{y} = x\,e^{2x}$.

En el primer caso, la solución general es $y = c_1\,e^{2x} + c_2\,e^{-x} - 2x + 1$.
:::

:::esempio{titolo="Término independiente trigonométrico"}
Para $y'' + 4y = 3\sin x$ se busca $\bar{y} = A \cos x + B \sin x$. Como $\bar{y}'' = -A \cos x - B \sin x$, se obtiene
$$
3A \cos x + 3B \sin x = 3 \sin x ,
$$
por lo que $A = 0$ y $B = 1$. La solución particular es $\bar{y} = \sin x$ y la solución general es $y = c_1 \cos 2x + c_2 \sin 2x + \sin x$.
:::

:::attenzione
Cuando el término independiente es solución de la ecuación homogénea, la función del mismo tipo no proporciona una solución particular. Para $y'' + 4y = 4\cos 2x$ se tiene $b = 0$ y $\omega^2 = 4 = \dfrac{c}{a}$. Al sustituir $A \cos 2x + B \sin 2x$ en el primer miembro se obtiene $0$, y ninguna elección de los valores de $A$ y $B$ da $4 \cos 2x$. Se busca entonces $\bar{y} = x\,(A \cos 2x + B \sin 2x)$ y la sustitución da $-4A \sin 2x + 4B \cos 2x = 4 \cos 2x$. Por tanto, $A = 0$, $B = 1$ y $\bar{y} = x \sin 2x$, una función que oscila con amplitud creciente. En física, este fenómeno se llama **resonancia**.
:::

## Crecimiento, desintegración y enfriamiento

:::definizione{#decadimento-radioattivo titolo="Desintegración radiactiva"}
En una muestra de una sustancia radiactiva, el número de núcleos que se desintegran por unidad de tiempo es proporcional al número $N(t)$ de núcleos presentes. Por tanto, $N(t)$ satisface la ecuación
$$
N'(t) = -k\,N(t) ,
$$
donde $k > 0$ es la **constante de desintegración**. Es una ecuación lineal homogénea y con la condición $N(0) = N_0$ tiene por solución $N(t) = N_0\,e^{-kt}$. El **periodo de semidesintegración** $T$ es el tiempo que tarda el número de núcleos en reducirse a la mitad. De la condición $e^{-kT} = \dfrac{1}{2}$ se deduce
$$
T = \frac{\ln 2}{k} .
$$
La misma ley se aplica a la masa del isótopo radiactivo, que es proporcional al número de núcleos. Para un isótopo con $T = 8$ días y una masa inicial de $8\,\mathrm{g}$ se tiene $k = \dfrac{\ln 2}{8}$ y $m(t) = 8\,e^{-\frac{\ln 2}{8} t} = 8 \cdot 2^{-\frac{t}{8}}$. Tras $24$ días, es decir, tres periodos de semidesintegración, quedan $8 \cdot 2^{-3} = 1\,\mathrm{g}$.

::grafico{f="8*exp(-log(2)*x/8)" punti="0,8,pieno;8,4,pieno;16,2,pieno;24,1,pieno" segmenti="8,0,8,4;16,0,16,2;24,0,24,1" xmin=0 xmax=40 ymin=-1 ymax=9 nomi="t,m" legenda="m = 8 \cdot 2^{-\frac{t}{8}}" titolo="La masa de un isótopo con un periodo de semidesintegración de $8$ días se reduce a la mitad cada $8$ días"}

:::

:::definizione{#crescita-popolazione titolo="Crecimiento de una población"}
En el **modelo de Malthus**, la velocidad de crecimiento de una población es proporcional al número $P(t)$ de individuos, es decir, $P'(t) = k\,P(t)$ con $k > 0$. La solución con $P(0) = P_0$ es $P(t) = P_0\,e^{kt}$, que crece sin límite si la población inicial es positiva. Por ejemplo, para una colonia de $500$ bacterias que se duplica cada $2$ horas se tiene $k = \dfrac{\ln 2}{2}$ y $P(t) = 500 \cdot 2^{\frac{t}{2}}$.

En el **modelo logístico**, el medio puede mantener como máximo a $M$ individuos y el crecimiento se ralentiza cuando $P$ se acerca a $M$.
$$
P'(t) = k\,P(t) \left( 1 - \frac{P(t)}{M} \right) .
$$
Es una ecuación de variables separables. Mediante la descomposición $\dfrac{M}{P\,(M - P)} = \dfrac{1}{P} + \dfrac{1}{M - P}$, como en las integrales de funciones racionales, se obtiene la siguiente solución para $P(0) = P_0$, $0 < P_0 < M$.
$$
P(t) = \frac{M}{1 + \dfrac{M - P_0}{P_0}\,e^{-kt}} .
$$
Cuando $t \to +\infty$, la exponencial tiende a $0$, por lo que $P(t)$ tiende a $M$. Las soluciones constantes $P = 0$ y $P = M$ corresponden, respectivamente, a la ausencia de población y a una población que ya ha alcanzado su valor máximo.

::grafico{f="10/(1+9*exp(-x/2))" punti="0,1,pieno" asintoti="y=10" xmin=0 xmax=20 ymin=-2 ymax=12 nomi="t,P" legenda="P = \dfrac{10}{1 + 9e^{-\frac{t}{2}}}" titolo="Solución logística con $M = 10$, $P_0 = 1$ y $k = \dfrac{1}{2}$, que tiende al valor máximo $M = 10$"}

:::

:::osservazione{#legge-raffreddamento titolo="Ley de enfriamiento de Newton"}
Un cuerpo que se encuentra a una temperatura $T(t)$ en un medio a temperatura constante $T_a$ se enfría o se calienta a una velocidad proporcional a la diferencia de temperatura.
$$
T'(t) = -k\,\big( T(t) - T_a \big) ,
\qquad
k > 0 .
$$
La función $u(t) = T(t) - T_a$ tiene derivada $u' = T'$, por lo que satisface $u' = -k\,u$ y se tiene $u(t) = u(0)\,e^{-kt}$. Por tanto,
$$
T(t) = T_a + \big( T(0) - T_a \big)\,e^{-kt} ,
$$
y la temperatura tiende a la del ambiente. Por ejemplo, para una taza a $90\,^{\circ}\mathrm{C}$ en una habitación a $20\,^{\circ}\mathrm{C}$ se tiene $T(t) = 20 + 70\,e^{-kt}$.
:::

## Circuito RC y movimiento armónico

:::definizione{#circuito-rc titolo="Carga de un condensador en un circuito RC"}
Un condensador de capacidad $C$, inicialmente descargado, está conectado a un generador de fuerza electromotriz $E$ a través de una resistencia de valor $R$. Sea $q(t)$ la carga de la placa positiva. La intensidad de corriente es $i(t) = q'(t)$, como se vio en el tema de las derivadas. Por la ley de las mallas, la fuerza electromotriz es igual a la suma de las diferencias de potencial entre los bornes de la resistencia y entre los del condensador, por lo que
$$
R\,q'(t) + \frac{q(t)}{C} = E .
$$
Es una ecuación lineal con coeficientes constantes. Al dividir entre $R$ se obtiene $q' + \dfrac{1}{RC}\,q = \dfrac{E}{R}$ y con la condición $q(0) = 0$ se halla
$$
q(t) = CE \left( 1 - e^{-\frac{t}{RC}} \right) ,
\qquad
i(t) = \frac{E}{R}\,e^{-\frac{t}{RC}} .
$$
El producto $\tau = RC$ se llama **constante de tiempo** del circuito. Para $R = 1000\,\Omega$, $C = 2\,\mathrm{mF}$ y $E = 6\,\mathrm{V}$ se tiene $\tau = 2\,\mathrm{s}$ y $CE = 12\,\mathrm{mC}$, por lo que $q(t) = 12 \left( 1 - e^{-\frac{t}{2}} \right)$ miliculombios. La carga tiende al valor final $12\,\mathrm{mC}$ y, transcurrido un tiempo $\tau$, alcanza una fracción de ese valor igual a $1 - e^{-1} \approx 63\%$.

::grafico{f="12*(1-exp(-x/2))" asintoti="y=12" punti="2,7.59,pieno" segmenti="2,0,2,7.59" xmin=0 xmax=10 ymin=-2 ymax=14 nomi="t,q" legenda="q = 12\left(1 - e^{-\frac{t}{2}}\right)" titolo="Carga del condensador con $\tau = RC = 2\,\mathrm{s}$. En el instante $t = \tau$, la carga es aproximadamente el $63\%$ del valor final $12\,\mathrm{mC}$"}

:::

:::osservazione{#attrito-viscoso titolo="Descarga del condensador y caída con rozamiento viscoso"}
Si el condensador, con carga inicial $Q_0$, se descarga a través de la resistencia sin generador, la ecuación pasa a ser $R\,q' + \dfrac{q}{C} = 0$ y la solución es $q(t) = Q_0\,e^{-\frac{t}{RC}}$, que sigue la misma ley que la desintegración radiactiva.

Sobre un cuerpo de masa $m$ que cae en un fluido actúan el peso $mg$ y una fuerza de rozamiento $-\gamma\,v$ proporcional a la velocidad. Por la segunda ley de Newton se tiene $m\,v' = mg - \gamma\,v$, que es una ecuación lineal con coeficientes constantes en $v$. Según lo visto sobre las ecuaciones con coeficientes constantes, la velocidad tiende a la **velocidad límite** $v_L = \dfrac{mg}{\gamma}$ y con $v(0) = 0$ se tiene $v(t) = v_L \left( 1 - e^{-\frac{\gamma}{m} t} \right)$.
:::

:::definizione{#moto-armonico titolo="Movimiento armónico"}
Un cuerpo de masa $m$ unido a un muelle de constante elástica $k$ se mueve sin rozamiento a lo largo del eje $x$. La posición $x$ se mide a partir de la posición de equilibrio $x = 0$. La fuerza elástica es $-k\,x$ y, por la segunda ley de Newton, $m\,x''(t) = -k\,x(t)$. Si se toma $\omega = \sqrt{\dfrac{k}{m}}$, se obtiene la ecuación del **movimiento armónico**
$$
x''(t) + \omega^2 x(t) = 0 .
$$
La ecuación característica $\lambda^2 + \omega^2 = 0$ tiene discriminante $\Delta = -4\omega^2 < 0$, con $\alpha = 0$ y $\beta = \omega$, por lo que la ley del movimiento es
$$
x(t) = c_1 \cos \omega t + c_2 \sin \omega t .
$$
Es una función periódica de periodo $T = \dfrac{2\pi}{\omega}$ que también se puede escribir en la forma $x(t) = A \cos(\omega t + \varphi)$, con **amplitud** $A = \sqrt{c_1^2 + c_2^2}$. Las constantes se determinan a partir de la posición y la velocidad iniciales, ya que $x(0) = c_1$ y $x'(0) = \omega\,c_2$.

Por ejemplo, con $m = 0{,}5\,\mathrm{kg}$ y $k = 8\,\mathrm{N/m}$ se tiene $\omega = 4\,\mathrm{rad/s}$ y $T = \dfrac{\pi}{2}\,\mathrm{s}$. Si $x(0) = 2\,\mathrm{cm}$ y $x'(0) = 8\,\mathrm{cm/s}$, entonces $c_1 = 2$ y $c_2 = \dfrac{8}{4} = 2$, es decir, $x(t) = 2 \cos 4t + 2 \sin 4t$, con amplitud $A = \sqrt{8} = 2\sqrt{2}\,\mathrm{cm}$.

::grafico{f="2*cos(4*x)+2*sin(4*x)" punti="0,2,pieno" segmenti="0,2.83,4,2.83;0,-2.83,4,-2.83" xmin=0 xmax=4 ymin=-4 ymax=4 nomi="t,x" legenda="x = 2\cos 4t + 2\sin 4t" titolo="Movimiento armónico con $\omega = 4\,\mathrm{rad/s}$, periodo $T = \dfrac{\pi}{2}\,\mathrm{s}$ y amplitud $2\sqrt{2}\,\mathrm{cm}$"}

:::

:::osservazione{#oscillatore-smorzato titolo="Oscilaciones amortiguadas y forzadas"}
Si sobre el cuerpo actúa además una fuerza de rozamiento viscoso $-\gamma\,x'$, la ecuación pasa a ser $m\,x'' + \gamma\,x' + k\,x = 0$. Cuando el rozamiento es pequeño, el discriminante $\gamma^2 - 4mk$ es negativo y la solución tiene la forma $e^{\alpha t} \left( c_1 \cos \beta t + c_2 \sin \beta t \right)$ con $\alpha = -\dfrac{\gamma}{2m} < 0$. El cuerpo oscila con una amplitud que disminuye con el tiempo, como la solución de $y'' + 2y' + 5y = 0$ que vimos en el caso de discriminante negativo. Si, en cambio, no hay rozamiento y sobre el cuerpo actúa una fuerza externa periódica $F \cos \omega t$ con la misma frecuencia angular $\omega$ que la propia del sistema, la ecuación no homogénea tiene soluciones de amplitud creciente, como en el ejemplo de la resonancia.
:::
