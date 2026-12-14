---
titolo: Estudio de funciones
sommario: El esquema completo del estudio, los criterios para determinar máximos, mínimos y puntos de inflexión, la convexidad y el trazado de la gráfica cualitativa.
---

## El esquema del estudio

:::definizione{#schema-dello-studio titolo="Esquema del estudio de una función"}
**Estudiar una función** significa deducir de su expresión las propiedades que determinan su gráfica. *Cada* paso se basa en un resultado de la teoría:

- dominio: condiciones de existencia de la expresión (denominadores distintos de cero, argumentos de los logaritmos positivos, radicandos de las raíces de índice par no negativos), que se plantean como un sistema cuando hay más de una;
- simetrías y periodicidad: $f(-x) = f(x)$ para una función par (gráfica simétrica respecto del eje $y$), $f(-x) = -f(x)$ para una impar (gráfica simétrica respecto del origen), $f(x + T) = f(x)$ para una periódica, que se estudia en un solo período;
- signo e intersecciones con los ejes: la inecuación $f(x) > 0$ y la ecuación $f(x) = 0$; cuando la ecuación no se puede resolver por métodos algebraicos, los ceros se localizan mediante el teorema de Bolzano;
- límites en los extremos del dominio y asíntotas: definiciones de límite y de asíntota del capítulo sobre límites;
- continuidad: teorema de continuidad de las funciones elementales y de las operaciones entre funciones continuas;
- derivabilidad y primera derivada: reglas de derivación del capítulo sobre derivadas; en los puntos de unión de los tramos, límite del cociente incremental o límites laterales de $f'$;
- monotonía y puntos estacionarios: criterio de monotonía;
- máximos y mínimos relativos y absolutos: teorema de Fermat, criterio de la primera derivada, criterio de la segunda derivada, teorema de Weierstrass;
- concavidad, convexidad y puntos de inflexión: caracterización de la convexidad mediante la segunda derivada;
- gráfica cualitativa: síntesis de toda la información en un dibujo coherente.
:::

:::osservazione
Cada paso permite comprobar los demás. Si del estudio del signo se obtiene $f(x) > 0$ en un intervalo y del cálculo de los límites se obtiene $f(x) \to -\infty$ en uno de sus extremos, *al menos uno* de los dos resultados es **incorrecto**; si la función es par, los máximos, los mínimos y los puntos de inflexión aparecen en pares simétricos. Una **comprobación de la coherencia** entre los pasos permite detectar los errores de cálculo antes de trazar la gráfica.
:::

## Monotonía y puntos estacionarios

:::teorema{#test-di-monotonia titolo="Criterio de monotonía"}
Sea $f$ continua en un intervalo $I$ y derivable en los puntos interiores de $I$.

- Si $f'(x) > 0$ en todo punto interior, $f$ es **estrictamente creciente** en $I$.
- Si $f'(x) < 0$ en todo punto interior, $f$ es **estrictamente decreciente** en $I$.
- Si $f'(x) = 0$ en todo punto interior, $f$ es **constante** en $I$.

El teorema se deduce del **teorema del valor medio de Lagrange** y su demostración se encuentra en el capítulo sobre derivadas. En el estudio de una función se resuelve la inecuación $f'(x) > 0$ y se anota el resultado en la tabla de signos: en cada intervalo en el que $f'$ tiene signo constante queda determinada la monotonía.
:::

:::definizione{#punti-stazionari titolo="Punto estacionario"}
Un punto $x_0$ interior al dominio, con $f$ derivable en $x_0$ y $f'(x_0) = 0$, se denomina **estacionario**: la recta tangente en $(x_0, f(x_0))$ es horizontal. Los puntos estacionarios son los candidatos naturales a puntos de máximo y mínimo relativos interiores, y su naturaleza se determina mediante los criterios de la primera y de la segunda derivada.
:::

:::attenzione
El criterio de monotonía es válido en un *intervalo*, *no* en una unión de intervalos. Para $f(x) = \dfrac{1}{x}$ se tiene $f'(x) = -\dfrac{1}{x^2} < 0$ en cada punto del dominio, de modo que $f$ es decreciente en $(-\infty, 0)$ y en $(0, +\infty)$ por separado; en la unión **no lo es**, porque $f(-1) = -1 < 1 = f(1)$.

::grafico{f="1/x" xmin=-4 xmax=4 ymin=-4 ymax=4 asintoti="x=0" punti="-1,-1,pieno;1,1,pieno" titolo="$y = \dfrac{1}{x}$ decrece en $(-\infty, 0)$ y en $(0, +\infty)$, pero $f(-1) = -1 < 1 = f(1)$"}

:::

## Máximos y mínimos relativos

:::definizione{#massimi-minimi-relativi titolo="Máximo y mínimo relativos"}
Sea $f : A \to \mathbb{R}$. Un punto $x_0 \in A$ es un punto de **máximo relativo** (o máximo local) si existe un entorno $U$ de $x_0$ tal que $f(x) \leq f(x_0)$ para todo $x \in U \cap A$; es un punto de **mínimo relativo** si en las mismas condiciones $f(x) \geq f(x_0)$. El valor $f(x_0)$ se denomina máximo (o mínimo) relativo y el punto $x_0$, punto de máximo (o de mínimo). La búsqueda de estos puntos se basa en el teorema de Fermat, demostrado en el capítulo sobre derivadas.
:::

:::richiamo{titolo="Teorema de Fermat"}
Si $x_0$ es interior al dominio, $f$ es derivable en $x_0$ y $x_0$ es un punto de máximo o de mínimo relativo, entonces $f'(x_0) = 0$.
:::

:::osservazione
El **teorema de Fermat** reduce la búsqueda de máximos y mínimos relativos a tres familias de candidatos: los puntos estacionarios, los puntos en los que $f$ no es derivable y los extremos del dominio, donde el teorema no se aplica porque el punto no es interior. El recíproco del teorema *no* es cierto: para $f(x) = x^3$ se tiene $f'(0) = 0$, pero $0$ no es un punto de máximo ni de mínimo, porque la función es estrictamente creciente.
:::

## Criterios para determinar la naturaleza de los puntos estacionarios

:::teorema{#criterio-derivata-prima titolo="Criterio de la primera derivada"}
Sea $f$ continua en $x_0$ y derivable en un entorno de $x_0$, salvo, a lo sumo, en el propio $x_0$.

- Si $f'(x) > 0$ a la izquierda de $x_0$ y $f'(x) < 0$ a la derecha, $x_0$ es un punto de **máximo relativo**.
- Si $f'(x) < 0$ a la izquierda y $f'(x) > 0$ a la derecha, $x_0$ es un punto de **mínimo relativo**.
- Si $f'$ tiene el mismo signo a ambos lados, $x_0$ no es un punto de máximo ni de mínimo.

El criterio se deduce del criterio de monotonía aplicado a ambos lados de $x_0$. *No* requiere la derivabilidad en $x_0$, por lo que también permite clasificar los puntos angulosos y las cúspides; en la práctica equivale a leer la fila de $f'$ en la tabla de signos.
:::

:::teorema{#criterio-derivata-seconda titolo="Criterio de la segunda derivada"}
Sea $f$ dos veces derivable en $x_0$ con $f'(x_0) = 0$.

- Si $f''(x_0) > 0$, $x_0$ es un punto de **mínimo relativo**.
- Si $f''(x_0) < 0$, $x_0$ es un punto de **máximo relativo**.
- Si $f''(x_0) = 0$, el criterio *no* es concluyente: $x^4$, $-x^4$ y $x^3$ tienen la primera y la segunda derivada nulas en $0$, que en el primer caso es un punto de mínimo, en el segundo, un punto de máximo y en el tercero, ni lo uno ni lo otro.

::grafico{f="x^4;-x^4;x^3" xmin=-1.6 xmax=1.6 ymin=-2 ymax=2 punti="0,0,pieno" titolo="$y = x^4$ (en color), $y = -x^4$ (a trazos) y $y = x^3$ (en rojo) tienen la primera y la segunda derivada nulas en $0$, donde presentan, respectivamente, un mínimo, un máximo y un punto de inflexión"}

El criterio resulta práctico cuando estudiar el signo de $f'$ es laborioso y el valor de $f''(x_0)$ se calcula con rapidez.
:::

:::teorema{#criterio-derivate-successive titolo="Criterio de las derivadas sucesivas"}
Sea $f$ derivable $n$ veces en $x_0$, con $n \geq 2$ y
$$
f'(x_0) = f''(x_0) = \dots = f^{(n-1)}(x_0) = 0, \qquad f^{(n)}(x_0) \neq 0 .
$$
De la **fórmula de Taylor** (capítulo sobre derivadas) se deduce
$$
f(x) - f(x_0) = \frac{f^{(n)}(x_0)}{n!}\,(x - x_0)^n + o\bigl((x - x_0)^n\bigr) ,
$$
por tanto, cerca de $x_0$ la diferencia $f(x) - f(x_0)$ tiene el signo del término de Taylor.

- Si $n$ es *par* y $f^{(n)}(x_0) > 0$, $x_0$ es un punto de mínimo relativo; si $f^{(n)}(x_0) < 0$, de máximo relativo.
- Si $n$ es *impar*, $x_0$ no es un punto de máximo ni de mínimo; es un **punto de inflexión con tangente horizontal**.

Para $f(x) = x^4$ en $0$ las tres primeras derivadas son nulas y $f^{(4)}(0) = 24 > 0$, con $n = 4$ par, de modo que $0$ es un punto de mínimo.
:::

:::esempio{titolo="Los tres criterios aplicados a una misma función"}
$f(x) = x^4 - 4x^3$, $f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3)$, puntos estacionarios $0$ y $3$. De la segunda derivada $f''(x) = 12x^2 - 24x$ se obtiene $f''(3) = 36 > 0$, así que $3$ es un **punto de mínimo relativo**, con $f(3) = -27$. Puesto que $f''(0) = 0$, en $0$ el criterio de la segunda derivada no es concluyente; la primera derivada es negativa tanto a la izquierda como a la derecha de $0$, porque el factor $4x^2$ es positivo y $x - 3 < 0$, por lo que $0$ no es un punto de máximo ni de mínimo. Como alternativa, se tiene $f'''(0) = -24 \neq 0$ con $n = 3$ impar, por lo que $0$ es un **punto de inflexión con tangente horizontal**.

::grafico{f="x^4-4*x^3" xmin=-2 xmax=5 ymin=-30 ymax=15 titolo="$y = x^4 - 4x^3$: mínimo en $x = 3$, punto de inflexión con tangente horizontal en $x = 0$"}

:::

## Máximos y mínimos absolutos

:::definizione{#massimi-minimi-assoluti titolo="Máximo y mínimo absolutos"}
$x_0 \in A$ es un punto de **máximo absoluto** de $f : A \to \mathbb{R}$ si $f(x) \leq f(x_0)$ para todo $x \in A$; es un punto de **mínimo absoluto** si $f(x) \geq f(x_0)$ para todo $x \in A$. Si $f$ es continua en un intervalo cerrado y acotado $[a, b]$, el **teorema de Weierstrass** (capítulo sobre límites) garantiza la existencia del máximo y del mínimo absolutos; por el teorema de Fermat, se buscan entre los puntos estacionarios interiores, los puntos interiores de no derivabilidad y los extremos $a$ y $b$. El máximo absoluto es el mayor de los valores de $f$ en estos puntos y el mínimo absoluto, el menor.
:::

:::esempio{titolo="Máximo y mínimo en un intervalo cerrado"}
$f(x) = x^3 - 3x$ en $[0, 2]$. La función es derivable en todos los puntos y $f'(x) = 3x^2 - 3$ se anula en $x = 1$; el punto $x = -1$ no pertenece al intervalo. Los candidatos son $0$, $1$ y $2$, con
$$
f(0) = 0, \qquad f(1) = -2, \qquad f(2) = 2 ,
$$
por tanto, el **mínimo absoluto** es $-2$, alcanzado en $x = 1$, y el **máximo absoluto** es $2$, alcanzado en $x = 2$.

::grafico{f="x^3-3*x+0*sqrt(x*(2-x));x^3-3*x+0*sqrt(x*(x-2))" xmin=-2.3 xmax=2.6 ymin=-3 ymax=3.5 punti="0,0,pieno;1,-2,pieno,min;2,2,pieno,max" titolo="$y = x^3 - 3x$ en $[0, 2]$, en color: el mínimo absoluto $-2$ se alcanza en el punto estacionario $x = 1$ y el máximo absoluto $2$ en el extremo $x = 2$; el punto estacionario $x = -1$ queda fuera del intervalo"}

:::

:::osservazione
En un dominio que no sea cerrado o que no sea acotado, la existencia del máximo y del mínimo absolutos *no* está garantizada y se determina mediante los límites. Si $f(x) \to +\infty$ en un extremo del dominio, el máximo absoluto **no existe**; si $f$ está acotada pero no alcanza su supremo, el máximo no existe y la función solo tiene supremo.
:::

## Funciones convexas y cóncavas

:::definizione{#convessita titolo="Función convexa y función cóncava"}
$f$ es **convexa** en un intervalo $I$ si para todo $x_1, x_2 \in I$ y todo $t \in [0, 1]$ se cumple
$$
f\bigl((1 - t)\,x_1 + t\,x_2\bigr) \leq (1 - t)\,f(x_1) + t\,f(x_2) ,
$$
es decir, si ningún segmento que une dos puntos de la gráfica queda por debajo de ella. $f$ es **cóncava** si se cumple la desigualdad contraria, es decir, si $-f$ es convexa. Si las desigualdades son estrictas para $x_1 \neq x_2$ y $0 < t < 1$, se habla de convexidad y concavidad estrictas. La definición *no* requiere la derivabilidad; en las funciones dos veces derivables, la comprobación práctica se realiza mediante la segunda derivada.

::grafico{f="x^2" xmin=-2 xmax=3 ymin=-0.5 ymax=5.5 segmenti="-1,1,2,4" punti="-1,1,pieno,A;2,4,pieno,B" titolo="$y = x^2$ es convexa: el segmento que une $A = (-1, 1)$ y $B = (2, 4)$ queda por encima de la gráfica"}

:::

:::teorema{#convessita-derivata-seconda titolo="Convexidad y segunda derivada"}
Sea $f$ dos veces derivable en un intervalo $I$. $f$ es **convexa** en $I$ *si y solo si* $f''(x) \geq 0$ para todo $x \in I$; si $f''(x) > 0$ en los puntos interiores, $f$ es estrictamente convexa. Análogamente, $f$ es **cóncava** en $I$ si y solo si $f''(x) \leq 0$. La convexidad equivale a que $f'$ sea creciente, así que el resultado se deduce del criterio de monotonía aplicado a $f'$, y la equivalencia entre la convexidad y el crecimiento de $f'$ se admite sin demostración. En el estudio de una función, la concavidad se deduce de la inecuación $f''(x) > 0$, cuyo resultado se anota en la tabla de signos.
:::

:::teorema{#convessita-e-tangente titolo="Posición respecto de la tangente"}
Sea $f$ derivable en un intervalo $I$. $f$ es convexa en $I$ *si y solo si* para todo $x_0 \in I$ la gráfica queda **por encima de la recta tangente** en $x_0$, es decir,
$$
f(x) \geq f(x_0) + f'(x_0)\,(x - x_0) \qquad \text{para todo } x \in I ;
$$
para una función cóncava, la gráfica queda **por debajo de toda tangente**. Del teorema se deducen desigualdades: $e^x$ es convexa en $\mathbb{R}$ porque su segunda derivada $e^x$ es positiva, y la tangente en $0$ es la recta $y = 1 + x$, por lo que $e^x \geq 1 + x$ para todo $x \in \mathbb{R}$.
:::

:::esempio
$f(x) = e^x$ y la tangente en $0$. La gráfica toca la recta $y = 1 + x$ *solo* en el punto $(0, 1)$ y queda **por encima** de ella en todos los demás puntos, como ocurre con toda función estrictamente convexa y cada una de sus tangentes.

::grafico{f="exp(x);1+x" xmin=-3 xmax=2.5 ymin=-2 ymax=8 punti="0,1,pieno" titolo="$y = e^x$ es convexa: la gráfica queda por encima de la tangente en $0$, $y = 1 + x$ (a trazos)"}

:::

::::teorema{#metodo-di-newton titolo="Método de Newton"}
Sea $f$ dos veces derivable en $[a, b]$ y supóngase que se cumplen las condiciones
$$
\begin{cases}
f(a) < 0 < f(b) \\[4pt]
f'(x) > 0 \quad \text{para todo } x \in [a, b] \\[4pt]
f''(x) \geq 0 \quad \text{para todo } x \in [a, b]
\end{cases}
$$
Entonces $f$ tiene un *único* cero $\xi$ en $(a, b)$, y la sucesión definida por
$$
x_0 = b , \qquad x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}
$$
es decreciente y converge a $\xi$. El punto $x_{n+1}$ es la intersección con el eje $x$ de la recta tangente a la gráfica en el punto $(x_n, f(x_n))$, por lo que el procedimiento también se denomina **método de las tangentes**. En los demás casos en que $f'$ y $f''$ tienen signo constante se cumple el mismo resultado si se parte del extremo en el que $f$ tiene el signo de $f''$. El método permite aproximar las soluciones de ecuaciones que no se pueden resolver por métodos algebraicos y suele alcanzar la misma precisión que el método de bisección con muchos menos pasos.

:::dimostrazione
La función $f$ es continua y estrictamente creciente en $[a, b]$ porque $f' > 0$, de modo que, según el **teorema de Bolzano**, tiene un cero $\xi \in (a, b)$, que es único. Puesto que $f'' \geq 0$, la función es convexa y su gráfica queda por encima de toda recta tangente: para todo $n$ tal que $x_n \in [a, b]$ se cumple
$$
f(x) \geq f(x_n) + f'(x_n)\,(x - x_n) \qquad \text{para todo } x \in [a, b] .
$$
Se demuestra por inducción que $\xi \leq x_n \leq b$ para todo $n$. Para $n = 0$ la propiedad es cierta, porque $x_0 = b$. Supóngase ahora que $\xi \leq x_n \leq b$. Puesto que $f$ es creciente, $f(x_n) \geq f(\xi) = 0$ y, por tanto, $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)} \leq x_n \leq b$. Además, la desigualdad de la tangente, evaluada en $x = \xi$, da $0 = f(\xi) \geq f(x_n) + f'(x_n)\,(\xi - x_n)$; al dividir por $f'(x_n) > 0$ se obtiene $\xi \leq x_n - \dfrac{f(x_n)}{f'(x_n)} = x_{n+1}$. La sucesión es, por tanto, decreciente y está acotada inferiormente por $\xi$, y por el **teorema de las sucesiones monótonas** converge a un límite $\ell \in [\xi, b]$. Las funciones $f$ y $f'$ son continuas y $f'(\ell) > 0$, por lo que al pasar al límite en la relación que define $x_{n+1}$ se obtiene $\ell = \ell - \dfrac{f(\ell)}{f'(\ell)}$, es decir, $f(\ell) = 0$. Por la unicidad del cero resulta $\ell = \xi$.
:::
::::

:::richiamo{titolo="Teorema de las sucesiones monótonas"}
Una sucesión monótona y acotada es convergente.
:::

:::esempio{titolo="Raíz cuadrada mediante el método de Newton"}
Para $f(x) = x^2 - 2$ en $[1, 2]$ se tiene $f(1) = -1 < 0 < 2 = f(2)$, $f'(x) = 2x > 0$ y $f''(x) = 2 > 0$, por lo que se cumplen las hipótesis y el cero es $\sqrt{2}$. La fórmula se convierte en
$$
x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n} = \frac{1}{2} \left( x_n + \frac{2}{x_n} \right) ,
$$
y al partir de $x_0 = 2$ se obtiene
$$
x_1 = \frac{3}{2} , \qquad x_2 = \frac{17}{12} \approx 1{,}41667 , \qquad x_3 = \frac{577}{408} \approx 1{,}414216 .
$$
Puesto que $\sqrt{2} = 1{,}414213\ldots$, el tercer término ya tiene cinco cifras decimales exactas. Con $f(x) = x^2 - k$, $k > 0$, se obtiene la fórmula $x_{n+1} = \dfrac{1}{2} \left( x_n + \dfrac{k}{x_n} \right)$ para el cálculo aproximado de $\sqrt{k}$.
:::

## Puntos de inflexión

:::definizione{#punti-di-flesso titolo="Punto de inflexión"}
Un punto $x_0$ interior al dominio es un punto de **inflexión** si $f$ es continua en $x_0$, la gráfica admite una recta tangente en $(x_0, f(x_0))$, que puede ser vertical, y existe un entorno de $x_0$ en el que $f$ es convexa a un lado y cóncava al otro. En el punto de inflexión la gráfica **cruza** su tangente. Se dice que el punto de inflexión tiene tangente horizontal si $f'(x_0) = 0$, tangente oblicua si $f'(x_0) \neq 0$ y tangente vertical si el cociente incremental tiende a $+\infty$ o a $-\infty$.

::grafico{f="sin(x);x" xmin=-3.6 xmax=3.6 ymin=-2 ymax=2 punti="0,0,pieno" titolo="$y = \sin x$ tiene un punto de inflexión con tangente oblicua en el origen: la gráfica cruza la tangente $y = x$ (a trazos) y queda por encima de ella para $x < 0$ y por debajo para $x > 0$"}

:::

:::teorema{#flessi-derivata-seconda titolo="Condición necesaria para que haya un punto de inflexión"}
Si $x_0$ es un punto de inflexión y $f$ es dos veces derivable en $x_0$, entonces $f''(x_0) = 0$. Por tanto, los candidatos son los ceros de $f''$ y los puntos en los que $f''$ no existe; el candidato es un punto de inflexión cuando $f''$ **cambia de signo** al pasar por él, por la caracterización de la convexidad mediante la segunda derivada.
:::

:::attenzione
Que se anule la segunda derivada es una condición *necesaria* pero *no suficiente*. Para $f(x) = x^4$ se tiene $f''(x) = 12x^2$, que se anula en $0$ sin cambiar de signo, así que $0$ **no es un punto de inflexión**; es un punto de mínimo.
:::

## Tabla de signos y gráfica cualitativa

:::definizione{#tabella-dei-segni titolo="Tabla de signos de f' y f''"}
La **tabla de signos** recoge en filas paralelas el signo de $f'$ y el de $f''$, con una columna para cada intervalo delimitado por los puntos destacados: ceros de las derivadas, puntos de no derivabilidad y puntos excluidos del dominio. En la fila de $f'$ se lee la monotonía, por el criterio de monotonía; en la fila de $f''$, la concavidad, por la caracterización de la convexidad. La última fila combina ambas informaciones para mostrar la forma de la gráfica en cada intervalo.
:::

:::esempio{titolo="Tabla de signos para y = x³ − 3x"}
$f(x) = x^3 - 3x$, $f'(x) = 3x^2 - 3$, $f''(x) = 6x$. La primera derivada se anula en $\pm 1$ y es positiva para $|x| > 1$; la segunda derivada se anula en $0$ y es positiva para $x > 0$.
$$
\begin{array}{c|ccccccc}
 & x < -1 & -1 & -1 < x < 0 & 0 & 0 < x < 1 & 1 & x > 1 \\ \hline
f' & + & 0 & - & - & - & 0 & + \\
f'' & - & - & - & 0 & + & + & + \\
f & \nearrow\ \cap & \text{máx} & \searrow\ \cap & \text{inflexión} & \searrow\ \cup & \text{mín} & \nearrow\ \cup
\end{array}
$$
La tabla muestra el **máximo relativo** en $-1$ con $f(-1) = 2$, el **mínimo relativo** en $1$ con $f(1) = -2$ y el punto de inflexión en $0$, con tangente $y = -3x$ porque $f'(0) = -3$.
:::

:::definizione{#grafico-qualitativo titolo="Gráfica cualitativa"}
La **gráfica cualitativa** es un dibujo que representa correctamente las propiedades deducidas del estudio, sin pretensiones de *precisión métrica*. Debe mostrar el dominio con los posibles puntos excluidos, los ceros y el signo, las asíntotas y el sentido de aproximación a ellas, los puntos de máximo, de mínimo y de inflexión con sus coordenadas, la monotonía y la concavidad en cada intervalo. Una gráfica coherente con la tabla de signos concluye el estudio y permite responder a otras preguntas, como cuántas soluciones tiene la ecuación $f(x) = k$ al variar $k \in \mathbb{R}$.
:::

:::esempio{titolo="Gráfica de y = x³ − 3x"}
La función es **impar**, se anula en $0$ y en $\pm\sqrt{3}$, tiende a $\pm\infty$ cuando $x \to \pm\infty$ **sin asíntotas** porque $\dfrac{f(x)}{x} = x^2 - 3 \to +\infty$, presenta un máximo relativo $2$ en $-1$, un mínimo relativo $-2$ en $1$ y un punto de inflexión en el origen.

::grafico{f="x^3-3*x" xmin=-3 xmax=3 ymin=-4.5 ymax=4.5 titolo="$y = x^3 - 3x$: máximo en $(-1, 2)$, mínimo en $(1, -2)$, punto de inflexión en $(0, 0)$"}

:::
