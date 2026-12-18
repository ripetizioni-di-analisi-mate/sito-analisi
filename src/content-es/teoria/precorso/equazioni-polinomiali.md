---
titolo: Ecuaciones e inecuaciones polinómicas y racionales
sommario: Cómo resolver ecuaciones de primer y segundo grado, cómo reducir el grado factorizando, cómo tratar ecuaciones e inecuaciones racionales a partir de las condiciones de existencia y cómo estudiar inecuaciones con el signo de la parábola, la tabla de signos y los sistemas.
---

## Ecuaciones de primer grado

:::definizione{#equazioni-primo-grado titolo="Ecuación de primer grado"}
La ecuación $ax + b = 0$ con $a \neq 0$ tiene la solución *única*
$$
x = -\frac{b}{a} .
$$
A esta forma se llega con los **principios de equivalencia**: sumar la misma cantidad a los dos miembros y multiplicar los dos miembros por la misma cantidad *no nula* producen ecuaciones con las mismas soluciones. Para $a = 0$ la ecuación se reduce a $b = 0$ y hay dos casos:

- $b \neq 0$: ninguna solución (ecuación **incompatible**);
- $b = 0$: todo $x$ es solución (**identidad**).

Por ejemplo, $3(x - 2) + 5 = 2x$ es equivalente a $3x - 6 + 5 = 2x$, es decir, a $3x - 1 = 2x$. Restando $2x$ a los dos miembros y sumando $1$ a los dos miembros se obtiene $x = 1$.
:::

:::esempio{titolo="Una ecuación de primer grado con un parámetro"}
$(k - 2)\,x = k^2 - 4$, donde $k$ es un número real dado. El coeficiente de $x$ es $k - 2$, por lo que la discusión separa el caso en que es no nulo del caso en que es nulo.

- Para $k \neq 2$ se dividen los dos miembros entre $k - 2$; puesto que $k^2 - 4 = (k - 2)(k + 2)$, la única solución es $x = k + 2$.
- Para $k = 2$ la ecuación se convierte en $0 \cdot x = 0$, que es una **identidad**, por tanto todo $x$ real es solución.

Para $k = 3$ se obtiene $x = 5$; para $k = -2$ se obtiene $x = 0$.
:::

:::attenzione
Dividir los dos miembros entre una expresión que contiene $x$ presupone que la expresión es no nula, y puede hacer perder soluciones. De $x^2 = 3x$, dividiendo entre $x$, se obtiene $x = 3$; el valor $x = 0$ satisface la ecuación original, ya que $0 = 0$, y se ha perdido. Pasando todo al primer miembro se obtiene $x\,(x - 3) = 0$, por lo que las soluciones son $0$ y $3$.
:::

## Ecuaciones de segundo grado

::::teorema{#equazioni-secondo-grado titolo="Fórmula general"}
La ecuación $ax^2 + bx + c = 0$ con $a \neq 0$ tiene **discriminante** $\Delta = b^2 - 4ac$. Si $\Delta \geq 0$ las soluciones son
$$
x = \frac{-b \pm \sqrt{\Delta}}{2a} ;
$$
si $\Delta < 0$ **no hay soluciones reales**. La fórmula resuelve *toda* ecuación de segundo grado, por tanto toda ecuación polinómica se considera resuelta una vez reducida a factores de grado como máximo dos.

:::dimostrazione
Puesto que $a \neq 0$, multiplicando los dos miembros por $4a$ se obtiene la ecuación equivalente $4a^2 x^2 + 4abx + 4ac = 0$. Los dos primeros términos pueden **completarse hasta un cuadrado**, ya que $4a^2 x^2 + 4abx = (2ax + b)^2 - b^2$, por lo que la ecuación puede reescribirse como
$$
(2ax + b)^2 = b^2 - 4ac = \Delta .
$$
Si $\Delta < 0$ ningún $x$ la satisface, porque un cuadrado *nunca* es negativo. Si $\Delta \geq 0$, la igualdad se cumple cuando $2ax + b = \pm\sqrt{\Delta}$, por tanto
$$
x = \frac{-b \pm \sqrt{\Delta}}{2a} .
$$
:::
::::

:::osservazione
Cuando el coeficiente $b$ es par, es decir, $b = 2\beta$, el discriminante es $\Delta = 4\beta^2 - 4ac = 4\left( \beta^2 - ac \right)$, por lo que $\sqrt{\Delta} = 2\sqrt{\dfrac{\Delta}{4}}$ y, simplificando el factor $2$, se obtiene la **fórmula reducida**
$$
x = \frac{-\beta \pm \sqrt{\dfrac{\Delta}{4}}}{a}, \qquad \frac{\Delta}{4} = \beta^2 - ac .
$$
Para $x^2 - 6x + 7 = 0$ se tiene $\beta = -3$ y $\dfrac{\Delta}{4} = 9 - 7 = 2$, por lo que $x = 3 \pm \sqrt{2}$. Con la fórmula completa se tendría $\Delta = 8$ y $x = \dfrac{6 \pm 2\sqrt{2}}{2}$, que después de simplificar da el mismo resultado.
:::

:::definizione{#discriminante titolo="Discriminante"}
El signo de $\Delta = b^2 - 4ac$ determina el número de soluciones reales:

- $\Delta > 0$: **dos soluciones reales distintas** $x_1 \neq x_2$;
- $\Delta = 0$: **una solución real doble** $x = -\dfrac{b}{2a}$;
- $\Delta < 0$: **ninguna solución real**.

Para $x^2 - 2x - 3 = 0$ se tiene $\Delta = 4 + 12 = 16 > 0$ y las soluciones son $x = \dfrac{2 \pm 4}{2}$, es decir, $3$ y $-1$. Para $x^2 + 2x + 1 = 0$ se tiene $\Delta = 0$ y $x = -1$ es una raíz doble. Para $x^2 + x + 1 = 0$ se tiene $\Delta = -3 < 0$ y ninguna solución real.

::grafico{f="x^2-2*x-3;x^2+2*x+1;x^2+x+1" xmin=-4 xmax=4 ymin=-5 ymax=8 punti="3,0,pieno;-1,0,pieno" titolo="$y = x^2 - 2x - 3$ ($\Delta > 0$) corta el eje $x$ en $-1$ y en $3$; $y = x^2 + 2x + 1$ (discontinua, $\Delta = 0$) lo toca solo en $-1$; $y = x^2 + x + 1$ (roja, $\Delta < 0$) no lo corta"}

:::

:::esempio{titolo="El discriminante en una ecuación con un parámetro"}
Se buscan los valores de $k$ para los que $x^2 - 2kx + k + 2 = 0$ tiene **dos soluciones reales distintas**. El coeficiente $b = -2k$ es par, por lo que se usa
$$
\frac{\Delta}{4} = k^2 - (k + 2) = k^2 - k - 2 = (k - 2)(k + 1) .
$$
Hay dos soluciones distintas cuando $\dfrac{\Delta}{4} > 0$, que es una **inecuación de segundo grado** en el parámetro $k$. El producto $(k - 2)(k + 1)$ es positivo cuando los dos factores tienen el mismo signo. Ambos son positivos para $k > 2$ y ambos negativos para $k < -1$, por lo que la condición se cumple para $k < -1$ o $k > 2$. Para $k = -1$ y para $k = 2$ el discriminante es nulo y la ecuación se convierte en $(x + 1)^2 = 0$ o $(x - 2)^2 = 0$, con una solución doble.
:::

:::definizione{#equazioni-incomplete titolo="Ecuaciones incompletas"}
La fórmula general también se aplica a las ecuaciones con $b = 0$ o $c = 0$; estos casos se resuelven directamente con menos cálculos.

- **Ecuación sin término independiente** $ax^2 + bx = 0$: sacando factor común $x$ se obtiene $x\,(ax + b) = 0$, con soluciones $x = 0$ y $x = -\dfrac{b}{a}$.
- **Ecuación sin término de primer grado** $ax^2 + c = 0$: es equivalente a $x^2 = -\dfrac{c}{a}$; si $-\dfrac{c}{a} > 0$ las soluciones son $x = \pm\sqrt{-\dfrac{c}{a}}$, si $-\dfrac{c}{a} = 0$ la única solución es $x = 0$, si $-\dfrac{c}{a} < 0$ no hay soluciones reales.

Por ejemplo, $3x^2 - 12 = 0$ es equivalente a $x^2 = 4$, por lo que $x = \pm 2$.
:::

::::teorema{#somma-e-prodotto titolo="Suma y producto de las raíces"}
Si $\Delta \geq 0$, las raíces $x_1$ y $x_2$ de $ax^2 + bx + c = 0$ (posiblemente coincidentes) cumplen
$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a} ,
$$
y el trinomio se factoriza como
$$
ax^2 + bx + c = a\,(x - x_1)(x - x_2) .
$$
Las dos igualdades se deducen de la **fórmula general**, sumando y multiplicando las expresiones de las raíces; la factorización se comprueba desarrollando $a\,(x - x_1)(x - x_2) = ax^2 - a\,(x_1 + x_2)\,x + a\,x_1 x_2$ y sustituyendo la suma y el producto. Con ellas se hallan mentalmente raíces enteras y se factorizan trinomios: para $x^2 - 7x + 12$ dos números con suma $7$ y producto $12$ son $3$ y $4$, por lo que las raíces son $3$ y $4$ y el trinomio es $(x - 3)(x - 4)$. Cuando las raíces son racionales, la misma factorización se obtiene también buscando las raíces racionales y aplicando la regla de Ruffini, como en el capítulo sobre la factorización de polinomios; la fórmula general la proporciona también cuando las raíces son irracionales.

:::dimostrazione
Por la fórmula general las raíces son $x_1 = \dfrac{-b - \sqrt{\Delta}}{2a}$ y $x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}$. En la suma los términos con $\sqrt{\Delta}$ se cancelan, por lo que
$$
x_1 + x_2 = \frac{-2b}{2a} = -\frac{b}{a} .
$$
El producto de los numeradores es el producto de la suma por la diferencia de $-b$ y $\sqrt{\Delta}$, por tanto es igual a $b^2 - \Delta = b^2 - \left( b^2 - 4ac \right) = 4ac$, y
$$
x_1 \cdot x_2 = \frac{4ac}{4a^2} = \frac{c}{a} .
$$
Si $\Delta = 0$ las dos expresiones coinciden y los cálculos siguen siendo válidos con $x_1 = x_2$.
:::
::::

:::osservazione
El signo de las raíces puede leerse en los coeficientes sin resolver la ecuación. Si $\dfrac{c}{a} < 0$, el producto de las raíces es negativo, por lo que las raíces son reales y **de signo opuesto**; en efecto, el discriminante es positivo, porque $ac < 0$ da $-4ac > 0$ y, por tanto, $\Delta = b^2 - 4ac > 0$. Para $3x^2 + 5x - 7 = 0$ el producto es igual a $-\dfrac{7}{3}$, por tanto la ecuación tiene una raíz positiva y una raíz negativa; la fórmula general las da como $\dfrac{-5 \pm \sqrt{109}}{6}$, es decir, aproximadamente $0{,}91$ y $-2{,}57$.
:::

## Ecuaciones de grado superior

:::teorema{#legge-di-annullamento titolo="Ley de anulación del producto"}
Un producto es nulo *si y solo si* *al menos uno* de los factores es nulo:
$$
A \cdot B = 0 \iff A = 0 \ \text{ o } \ B = 0 .
$$
La propiedad transforma una ecuación de grado alto en varias ecuaciones de grado bajo, por tanto la resolución pasa por la **factorización**. De $(x - 1)(x + 4) = 0$ se deduce que $x = 1$ o $x = -4$.
:::

:::definizione{#grado-superiore titolo="Resolución por factorización"}
Una ecuación polinómica $P(x) = 0$ de grado mayor que dos se resuelve en tres pasos: pasar todos los términos al primer miembro, factorizar $P$ con la **estrategia de factorización** (véase el capítulo sobre la factorización de polinomios), aplicar la **ley de anulación del producto** a cada factor. Un polinomio de grado $n$ tiene *como máximo* $n$ raíces reales, por lo que las soluciones halladas con una factorización completa son todas.
:::

:::esempio{titolo="Resolución con la regla de Ruffini"}
$x^3 - 3x + 2 = 0$. Puesto que $P(1) = 1 - 3 + 2 = 0$, el binomio $x - 1$ divide a $P$ y la **regla de Ruffini** da
$$
x^3 - 3x + 2 = (x - 1)(x^2 + x - 2) = (x - 1)^2 (x + 2) ,
$$
donde $x^2 + x - 2 = (x - 1)(x + 2)$ es un **trinomio cuadrático mónico**. Por la **ley de anulación del producto** las soluciones son $x = 1$ (doble) y $x = -2$.

::grafico{f="x^3-3*x+2" xmin=-2.8 xmax=2.4 ymin=-3 ymax=7 punti="-2,0,pieno;1,0,pieno" titolo="$y = x^3 - 3x + 2 = (x - 1)^2 (x + 2)$ atraviesa el eje $x$ en la solución simple $-2$ y lo toca en la solución doble $1$"}

:::

:::definizione{#biquadratiche titolo="Ecuaciones bicuadradas"}
Una **ecuación bicuadrada** tiene la forma $ax^4 + bx^2 + c = 0$. Con la **sustitución** $t = x^2$ se convierte en la ecuación de segundo grado $at^2 + bt + c = 0$. Para cada solución $t_i$ se vuelve a la variable $x$ resolviendo $x^2 = t_i$:

- si $t_i > 0$, las soluciones son $x = \pm\sqrt{t_i}$;
- si $t_i = 0$, la única solución es $x = 0$;
- si $t_i < 0$, ningún $x$ real la satisface, porque un cuadrado nunca es negativo.

Por ejemplo, $x^4 - 5x^2 + 4 = 0$ se convierte en $t^2 - 5t + 4 = 0$, con soluciones $t = 1$ y $t = 4$, por lo que $x = \pm 1$ y $x = \pm 2$.

::grafico{f="x^4-5*x^2+4" xmin=-2.7 xmax=2.7 ymin=-3 ymax=6 punti="-2,0,pieno;-1,0,pieno;1,0,pieno;2,0,pieno" titolo="$y = x^4 - 5x^2 + 4$ es simétrica respecto del eje $y$ y corta el eje $x$ en las cuatro soluciones $-2$, $-1$, $1$, $2$"}

:::

:::esempio{titolo="Una ecuación trinomia"}
$x^6 - 9x^3 + 8 = 0$. La ecuación contiene solo los grados $6$, $3$ y $0$, y $x^6 = \left( x^3 \right)^2$, por lo que la sustitución $t = x^3$ la transforma en
$$
t^2 - 9t + 8 = 0 ,
$$
con soluciones $t = 1$ y $t = 8$, porque su suma es $9$ y su producto es $8$. A diferencia del caso bicuadrado, la ecuación $x^3 = t$ tiene una y solo una solución real para *todo* $t$, que es $x = \sqrt[3]{t}$. Por tanto, de $x^3 = 1$ se deduce que $x = 1$ y de $x^3 = 8$ se deduce que $x = 2$. La ecuación tiene grado $6$ y solo dos soluciones reales; los factores restantes $x^2 + x + 1$ y $x^2 + 2x + 4$ tienen discriminante negativo.

::grafico{f="x^6-9*x^3+8" xmin=-0.8 xmax=2.4 ymin=-14 ymax=14 punti="1,0,pieno;2,0,pieno" titolo="$y = x^6 - 9x^3 + 8$ corta el eje $x$ solo en $1$ y en $2$"}

:::

## Inecuaciones de primer grado

:::definizione{#disequazioni-primo-grado titolo="Inecuación de primer grado"}
Una inecuación del tipo $ax + b > 0$ (o con $\geq$, $<$, $\leq$), con $a \neq 0$, se resuelve despejando $x$ con dos reglas: sumar la misma cantidad a los dos miembros conserva el sentido de la desigualdad; multiplicar los dos miembros por una cantidad positiva conserva el sentido, por una cantidad *negativa* **lo invierte**. Las soluciones forman una **semirrecta**, es decir, son todos los números menores que un número fijo o todos los números mayores que él. De $5 - 2x > 1$ se deduce que $-2x > -4$ y, dividiendo entre $-2$ con el sentido invertido, $x < 2$.
:::

:::osservazione
Si después de simplificar el coeficiente de $x$ es nulo, la inecuación se reduce a una desigualdad entre números, y las soluciones son todos los números reales o ninguno. La inecuación $2(x + 1) > 2x + 5$ se convierte en $2 > 5$, que es falsa, por lo que **no tiene soluciones**. La inecuación $2(x + 1) > 2x - 1$ se convierte en $2 > -1$, que es verdadera, por lo que se cumple para *todo* $x$ real.
:::

## Inecuaciones de segundo grado

::::teorema{#segno-della-parabola titolo="Signo del trinomio de segundo grado"}
Sea $y = ax^2 + bx + c$ con $a > 0$ y $\Delta = b^2 - 4ac$. La gráfica es una parábola con la concavidad hacia arriba, tratada en el capítulo de geometría analítica, y el trinomio es **positivo** donde la parábola está **por encima** del eje $x$.

- $\Delta > 0$, raíces $x_1 < x_2$: el trinomio es positivo para $x < x_1$ o $x > x_2$, nulo en las raíces, negativo para $x_1 < x < x_2$.
- $\Delta = 0$, raíz doble $x_0$: el trinomio es positivo para todo $x \neq x_0$ y nulo en $x_0$.
- $\Delta < 0$: el trinomio es positivo para todo $x$.

Para $a < 0$ los signos son los **opuestos**; alternativamente, se multiplican los dos miembros por $-1$ invirtiendo el sentido de la desigualdad, para reducirse al caso $a > 0$.

::grafico{f="x*x-2*x-3" xmin=-4 xmax=6 ymin=-5 ymax=7 punti="-1,0,pieno;3,0,pieno" titolo="$y = x^2 - 2x - 3$: la parábola está por encima del eje $x$ para $x < -1$ y para $x > 3$, por debajo entre las raíces"}

:::dimostrazione
La idea es escribir el trinomio como un producto o como una suma de términos de signo conocido. Se distinguen los tres casos.

- $\Delta > 0$. Por la factorización del teorema sobre la suma y el producto de las raíces, $ax^2 + bx + c = a\,(x - x_1)(x - x_2)$, y $a > 0$. Para $x < x_1$ los factores $x - x_1$ y $x - x_2$ son ambos negativos, por lo que el producto es positivo; para $x_1 < x < x_2$ tienen signos opuestos, por lo que el producto es negativo; para $x > x_2$ son ambos positivos, por lo que el producto es positivo.
- $\Delta = 0$. La factorización se convierte en $a\,(x - x_0)^2$, que es positiva para $x \neq x_0$, porque es el producto del número positivo $a$ por el cuadrado de un número no nulo.
- $\Delta < 0$. Completando el cuadrado como en la demostración de la fórmula general se obtiene
$$
ax^2 + bx + c = a \left[ \left( x + \frac{b}{2a} \right)^2 - \frac{\Delta}{4a^2} \right] .
$$
Puesto que $\Delta < 0$, el término $-\dfrac{\Delta}{4a^2}$ es positivo, por lo que la expresión entre corchetes es la suma de un cuadrado y un número positivo y es positiva para todo $x$. Multiplicada por $a > 0$ sigue siendo positiva.
:::
::::

:::esempio
$x^2 - 2x - 3 \geq 0$. El discriminante es $\Delta = 4 + 12 = 16 > 0$ y las raíces son $-1$ y $3$. Puesto que $a = 1 > 0$, el trinomio es positivo **fuera del intervalo entre las raíces** y nulo en las raíces, por lo que las soluciones son $x \leq -1$ o $x \geq 3$. Para $x^2 + x + 1 > 0$ el discriminante es $\Delta = -3 < 0$ y $a > 0$, por lo que *todo* $x$ real es solución.
:::

:::attenzione
Extraer la raíz cuadrada de los dos miembros de una inecuación hace perder las soluciones negativas. De $x^2 > 4$ *no* se deduce que $x > 2$: el valor $x = -3$ satisface la primera inecuación, ya que $9 > 4$, y no la segunda. La inecuación es equivalente a $(x - 2)(x + 2) > 0$, y el trinomio es positivo fuera del intervalo entre las raíces, por lo que las soluciones son $x < -2$ o $x > 2$.

::grafico{f="x^2;4" xmin=-4 xmax=4 ymin=-1 ymax=10 punti="-2,4,vuoto;2,4,vuoto;-3,9,pieno" etichette="-2.2,9,(−3, 9)" titolo="La parábola $y = x^2$ está por encima de la recta $y = 4$ (discontinua) para $x < -2$ y para $x > 2$; el punto $(-3, 9)$ pertenece a la primera parte"}

:::

## Inecuaciones de grado superior

:::definizione{#tabella-dei-segni titolo="Tabla de signos"}
Una inecuación $P(x) > 0$ (o con $\geq$, $<$, $\leq$) de grado mayor que dos se estudia en tres pasos: pasar todos los términos al primer miembro, factorizar $P$ en factores de grado como máximo dos, estudiar el signo de cada factor. La **tabla de signos** tiene una fila por cada factor y una columna por cada intervalo determinado por los ceros de los factores; el signo del producto en cada intervalo es el **producto de los signos** de la columna. Con el signo de desigualdad $\geq$ o $\leq$ los ceros de $P$ *pertenecen* al conjunto de soluciones, con el signo de desigualdad $>$ o $<$ quedan *excluidos*.
:::

:::esempio{titolo="Una tabla de signos"}
$x^3 - 4x > 0$. La factorización es $x\,(x - 2)(x + 2)$, con ceros $-2$, $0$, $2$. El factor $x + 2$ es positivo para $x > -2$, el factor $x$ para $x > 0$, el factor $x - 2$ para $x > 2$.
$$
\begin{array}{c|cccc}
 & x < -2 & -2 < x < 0 & 0 < x < 2 & x > 2 \\ \hline
x + 2 & - & + & + & + \\
x & - & - & + & + \\
x - 2 & - & - & - & + \\ \hline
x\,(x+2)(x-2) & - & + & - & +
\end{array}
$$
El producto es positivo en las columnas con un número **par** de signos menos, por lo que las soluciones son $-2 < x < 0$ o $x > 2$.

::grafico{f="x^3-4*x" xmin=-2.8 xmax=2.8 ymin=-6 ymax=6 area="x^3-4*x;0;-2;0|x^3-4*x;0;2;2.8" punti="-2,0,vuoto;0,0,vuoto;2,0,vuoto" titolo="$y = x^3 - 4x$ está por encima del eje $x$ para $-2 < x < 0$ y para $x > 2$, los intervalos sombreados en los que el producto es positivo"}

:::

:::teorema{#segno-e-molteplicita titolo="Signo de un factor elevado a una potencia"}
Sea $c$ una raíz de $P$ de multiplicidad $m$, es decir, $P(x) = (x - c)^m\, Q(x)$ con $Q(c) \neq 0$; la definición de multiplicidad se encuentra en el capítulo sobre la factorización de polinomios. Para $x \neq c$ el factor $(x - c)^m$ tiene signo:

- positivo, si $m = 2k$ es par, ya que $(x - c)^m = \left( (x - c)^{k} \right)^2$ es el cuadrado de un número no nulo;
- igual al de $x - c$, si $m$ es impar, ya que $(x - c)^m = (x - c)^{m - 1}\,(x - c)$ y $(x - c)^{m - 1}$ es positivo, porque $m - 1$ es par.

Por tanto, en la tabla de signos el factor $(x - c)^m$ ocupa una *sola* fila, que cambia de signo en $c$ *solo si* $m$ es impar. Los factores de $Q$ no se anulan en $c$, por lo que sus filas no cambian de signo en $c$. Por tanto, $P$ cambia de signo en las raíces de multiplicidad impar y conserva el signo en las de multiplicidad par, donde la gráfica toca el eje $x$ sin atravesarlo. En la inecuación $(x - 1)^2 (x + 3) < 0$ la fila de $(x - 1)^2$ tiene solo signos más, por lo que el signo del producto es el de $x + 3$ y las soluciones son $x < -3$.
:::

:::attenzione
Con el signo de desigualdad $\leq$ o $\geq$ una raíz de multiplicidad par puede ser una solución **aislada**, que la sola lectura de los signos de la tabla no muestra. En la inecuación $(x - 1)^2 (x + 3) \leq 0$ el producto es negativo para $x < -3$ y nulo en $-3$ y en $1$. El valor $x = 1$ satisface la inecuación, ya que el primer miembro vale $0$, aunque no pertenece al intervalo $x \leq -3$. Las soluciones son, por tanto, $x \leq -3$ o $x = 1$.
:::

## Ecuaciones racionales

:::definizione{#condizioni-di-esistenza titolo="Condiciones de existencia"}
Una expresión con la incógnita en un denominador está definida solo en los puntos en los que *todos* los denominadores son no nulos. Las **condiciones de existencia** son las condiciones $D(x) \neq 0$ impuestas a todos los denominadores, y el conjunto de los números reales que las cumplen es el **dominio** de la ecuación o inecuación. Las condiciones se deducen de la expresión original, porque reducir a común denominador y simplificar puede hacer desaparecer un denominador. Para $\dfrac{1}{x} + \dfrac{3}{x^2 - 4}$ las condiciones de existencia forman el sistema
$$
\begin{cases}
x \neq 0 \\[2pt]
x^2 - 4 \neq 0
\end{cases}
$$
y el dominio es el conjunto de los números reales distintos de $0$, de $2$ y de $-2$.
:::

:::definizione{#equazioni-fratte titolo="Ecuación racional"}
Una ecuación es **racional** cuando la incógnita aparece en al menos un denominador. Pasando todos los términos al primer miembro y reduciendo a común denominador, la ecuación toma la forma
$$
\frac{N(x)}{D(x)} = 0 ,
$$
con $N$ y $D$ polinomios. Por ejemplo, $\dfrac{x + 1}{x - 2} = 3$, con la condición de existencia $x \neq 2$, se convierte en $\dfrac{x + 1 - 3\,(x - 2)}{x - 2} = 0$, es decir, $\dfrac{7 - 2x}{x - 2} = 0$.
:::

::::teorema{#annullamento-di-una-frazione titolo="Anulación de una fracción"}
Sean $N$ y $D$ polinomios. La fracción $\dfrac{N(x)}{D(x)}$ es nula *si y solo si* el numerador es nulo y el denominador es no nulo:
$$
\frac{N(x)}{D(x)} = 0 \iff
\begin{cases}
N(x) = 0 \\[2pt]
D(x) \neq 0
\end{cases}
$$
El teorema reduce una ecuación racional a la ecuación polinómica $N(x) = 0$; sus soluciones se comparan después con las condiciones de existencia, y las que anulan un denominador se **descartan**. Para $\dfrac{7 - 2x}{x - 2} = 0$ el numerador se anula en $x = \dfrac{7}{2}$, que es distinto de $2$, por lo que $x = \dfrac{7}{2}$ es la **solución**.

:::dimostrazione
Si $D(x) = 0$, la fracción no está definida en $x$, por lo que $x$ no es solución, sea cual sea el valor de $N(x)$. Sea ahora $D(x) \neq 0$. Si $\dfrac{N(x)}{D(x)} = 0$, multiplicando los dos miembros por el número no nulo $D(x)$ se obtiene $N(x) = 0$. Recíprocamente, si $N(x) = 0$, la fracción es igual a $\dfrac{0}{D(x)} = 0$. Por tanto, las soluciones son los números que cumplen $N(x) = 0$ y $D(x) \neq 0$ *a la vez*.
:::
::::

:::esempio{titolo="Una solución que debe descartarse"}
$\dfrac{x^2}{x - 2} = \dfrac{4}{x - 2}$. La condición de existencia es $x \neq 2$. Pasando el segundo miembro al primero se obtiene
$$
\frac{x^2 - 4}{x - 2} = 0 ,
$$
y el numerador $x^2 - 4 = (x - 2)(x + 2)$ se anula en $x = 2$ y en $x = -2$. El valor $x = 2$ no cumple la condición de existencia, por tanto se **descarta**; la única solución es $x = -2$.

::grafico{f="x^2/(x-2);4/(x-2)" xmin=-5 xmax=6 ymin=-6 ymax=11 asintoti="x=2" punti="-2,-1,pieno" titolo="Las gráficas de $y = \dfrac{x^2}{x - 2}$ y de $y = \dfrac{4}{x - 2}$ (discontinua) solo se cortan en el punto de abscisa $-2$; en $x = 2$ ninguna de las dos fracciones está definida"}

:::

:::attenzione
Multiplicar los dos miembros por el denominador elimina la condición $D(x) \neq 0$ y puede producir valores fuera del dominio. La ecuación $\dfrac{x}{x - 1} = \dfrac{1}{x - 1}$, multiplicada por $x - 1$, se convierte en $x = 1$; el valor $1$ anula el denominador, por lo que la ecuación original **no tiene soluciones**.

::grafico{f="x/(x-1);1/(x-1)" xmin=-4 xmax=5 ymin=-6 ymax=7 asintoti="x=1" titolo="Para $x \neq 1$ se tiene $\dfrac{x}{x - 1} - \dfrac{1}{x - 1} = 1$: las dos gráficas distan siempre $1$ en vertical y nunca se cortan"}

:::

## Inecuaciones racionales

:::definizione{#disequazioni-fratte titolo="Inecuaciones racionales"}
Una **inecuación racional** se lleva a la forma
$$
\frac{N(x)}{D(x)} > 0 \quad (\text{o con } \geq,\ <,\ \leq)
$$
pasando todos los términos al primer miembro y reduciendo a común denominador. El signo del cociente se estudia con la tabla de signos, con una fila para el signo de $N$ y una para el signo de $D$ (o una por cada uno de sus factores), ya que el cociente tiene el **mismo signo que el producto** $N \cdot D$. Los puntos en los que se anula el denominador quedan **excluidos** de las soluciones para *todo* signo de desigualdad, porque no cumplen las condiciones de existencia; con el signo de desigualdad $\geq$ o $\leq$ los ceros del numerador se incluyen.
:::

::::teorema{#segno-del-quoziente titolo="Signo de un cociente"}
Sean $N$ y $D$ polinomios. Para todo $x$ con $D(x) \neq 0$ el cociente $\dfrac{N(x)}{D(x)}$ tiene el **mismo signo** que el producto $N(x)\, D(x)$. El teorema justifica la tabla de signos de las inecuaciones racionales: los factores del numerador y los del denominador ocupan cada uno una fila, y el signo de la fracción en cada intervalo es el **producto de los signos** de la columna. Por ejemplo, $\dfrac{x - 3}{x + 1}$ y $(x - 3)(x + 1)$ son ambos negativos para $-1 < x < 3$ y ambos positivos para $x < -1$ y para $x > 3$.

:::dimostrazione
Puesto que $D(x) \neq 0$, el cuadrado $D(x)^2$ es positivo. Multiplicando numerador y denominador por $D(x)$ se obtiene
$$
\frac{N(x)}{D(x)} = \frac{N(x)\, D(x)}{D(x)^2} ,
$$
que es el cociente de $N(x)\, D(x)$ entre un número positivo. Por tanto, la fracción tiene el signo de $N(x)\, D(x)$.
:::
::::

:::attenzione
Multiplicar los dos miembros por el denominador presupone conocer su **signo**, que depende de $x$. De $\dfrac{1}{x} < 1$ *no* se deduce que $1 < x$: el valor $x = -1$ satisface la primera inecuación, ya que $-1 < 1$, y no la segunda. Las soluciones correctas son $x < 0$ o $x > 1$, y se obtienen de la **tabla de signos** de $\dfrac{1 - x}{x}$.

::grafico{f="1/x;1" xmin=-4 xmax=4 ymin=-4 ymax=4 punti="1,1,vuoto" titolo="$y = \dfrac{1}{x}$ está por debajo de la recta $y = 1$ (discontinua) para $x < 0$ y para $x > 1$"}

:::

:::attenzione
Una inecuación racional *no* es equivalente al sistema que exige que numerador y denominador sean positivos, porque un cociente también es positivo cuando numerador y denominador son ambos negativos. Para $\dfrac{x + 2}{x - 1} \geq 0$ el sistema
$$
\begin{cases}
x + 2 \geq 0 \\[2pt]
x - 1 > 0
\end{cases}
$$
tiene soluciones $x > 1$. El valor $x = -3$ no cumple el sistema y, sin embargo, $\dfrac{-3 + 2}{-3 - 1} = \dfrac{1}{4} > 0$. La tabla de signos abarca ambos casos y da las soluciones $x \leq -2$ o $x > 1$.
:::

:::esempio
$\dfrac{x + 2}{x - 1} \leq 0$. El numerador es positivo para $x > -2$ y nulo en $-2$; el denominador es positivo para $x > 1$. El cociente es negativo donde los signos **son distintos**, es decir, para $-2 < x < 1$. El signo de desigualdad $\leq$ **incluye** el cero del numerador y **excluye** el del denominador, por lo que las soluciones son $-2 \leq x < 1$.

::grafico{f="(x+2)/(x-1)" xmin=-5 xmax=5 ymin=-6 ymax=6 asintoti="x=1;y=1" area="0;(x+2)/(x-1);-2;0.99" punti="-2,0,pieno" titolo="$y = \dfrac{x + 2}{x - 1}$ está por debajo del eje $x$ o lo corta para $-2 \leq x < 1$; en $x = 1$ la fracción no está definida (asíntota vertical)"}

:::

:::esempio{titolo="Una inecuación racional con cuatro factores"}
$\dfrac{x}{x + 2} \geq \dfrac{1}{x}$. Las condiciones de existencia son $x \neq -2$ y $x \neq 0$. Pasando el segundo miembro al primero y reduciendo a común denominador se obtiene
$$
\frac{x^2 - (x + 2)}{x\,(x + 2)} \geq 0 \quad\Longrightarrow\quad \frac{(x + 1)(x - 2)}{x\,(x + 2)} \geq 0 ,
$$
donde el numerador $x^2 - x - 2$ es un trinomio cuadrático mónico. Cada factor lineal es negativo antes de su cero y positivo después.
$$
\begin{array}{c|ccccc}
 & x < -2 & -2 < x < -1 & -1 < x < 0 & 0 < x < 2 & x > 2 \\ \hline
x + 2 & - & + & + & + & + \\
x + 1 & - & - & + & + & + \\
x & - & - & - & + & + \\
x - 2 & - & - & - & - & + \\ \hline
\text{cociente} & + & - & + & - & +
\end{array}
$$
El cociente es positivo en las columnas con un número **par** de signos menos. El signo de desigualdad $\geq$ incluye los ceros $-1$ y $2$ del numerador, mientras que $-2$ y $0$ quedan excluidos por las condiciones de existencia, por lo que las soluciones son $x < -2$ o $-1 \leq x < 0$ o $x \geq 2$.

::grafico{f="x/(x+2);1/x" xmin=-6 xmax=5 ymin=-6 ymax=6 asintoti="x=-2;x=0" punti="-1,-1,pieno;2,0.5,pieno" titolo="La gráfica de $y = \dfrac{x}{x + 2}$ está por encima de la de $y = \dfrac{1}{x}$ (discontinua) o la corta para $x < -2$, para $-1 \leq x < 0$ y para $x \geq 2$"}

:::

## Sistemas de inecuaciones

:::definizione{#sistemi-di-disequazioni titolo="Sistema de inecuaciones"}
Un sistema reúne inecuaciones que deben cumplirse *simultáneamente*, por tanto sus soluciones son la **intersección** de los conjuntos de soluciones de cada inecuación. Cada inecuación se resuelve por separado; después las soluciones se representan sobre la misma recta real y se toman los intervalos **comunes a todas**.
:::

:::esempio
$$
\begin{cases}
x^2 - 4 < 0 \\[2pt]
2x + 1 \geq 0
\end{cases}
$$
La primera inecuación es equivalente a $x^2 < 4$ y tiene soluciones $-2 < x < 2$. La segunda tiene soluciones $x \geq -\dfrac{1}{2}$. La **intersección** de los dos conjuntos es $-\dfrac{1}{2} \leq x < 2$, que es el conjunto de soluciones del sistema.
:::

:::esempio{titolo="Un sistema sin soluciones"}
$$
\begin{cases}
x^2 - 1 < 0 \\[2pt]
x - 3 > 0
\end{cases}
$$
La primera inecuación tiene soluciones $-1 < x < 1$, porque el trinomio $x^2 - 1$ tiene raíces $\pm 1$ y es negativo entre las raíces. La segunda tiene soluciones $x > 3$. Toda solución de la primera es menor que $1$ y toda solución de la segunda es mayor que $3$, por lo que la intersección es vacía y el sistema **no tiene soluciones**, aunque cada inecuación tiene infinitas.
:::
