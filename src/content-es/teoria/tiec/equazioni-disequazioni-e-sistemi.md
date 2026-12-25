---
titolo: "Ecuaciones, inecuaciones y sistemas"
sommario: "Resolución de ecuaciones e inecuaciones de primer y segundo grado, incluidas las que tienen incógnitas en el denominador. Sistemas de ecuaciones e inecuaciones, problemas de enunciado verbal y métodos rápidos para las preguntas del TIEC."
---

## Ecuaciones lineales

:::definizione{#equazione titolo="Ecuaciones y soluciones"}
Una **ecuación** establece que dos expresiones que involucran a un desconocido, generalmente $x$, son iguales. Una **solución** es un número que hace que la ecuación sea verdadera cuando se sustituye por $x$. Resolver una ecuación significa encontrar todas sus soluciones. El número $3$ es una solución de $2x + 1 = 7$ porque $2 \cdot 3 + 1 = 7$. El número $2$ no es una solución porque $2 \cdot 2 + 1 = 5$. La sustitución también te permite comprobar una opción de respuesta de prueba en unos segundos.
:::

:::teorema{#principi-di-equivalenza titolo="Propiedades de la igualdad"}
Dos ecuaciones son **equivalentes** si tienen las mismas soluciones. Hay dos formas de obtener una ecuación equivalente.
- Sumar la misma expresión a ambos lados o restándola a ambos lados.
- Multiplicar o divide ambos lados por el mismo número distinto de cero.

Ambas reglas se mantienen porque realizar la misma operación en ambos lados preserva la igualdad. La primera regla nos permite **mover un término a través del signo de iguales** cambiando su signo. En $3x - 2 = x + 4$, mueva $x$ a la izquierda y $-2$ a la derecha para obtener $2x = 6$. Dividir por $2$ da $x = 3$.

::grafico{f="3*x-2;x+4" punti="3,7,pieno" segmenti="3,0,3,7" xmin=-2 xmax=6 ymin=-4 ymax=12 legenda="y = 3x - 2;y = x + 4" titolo="Los dos miembros de $3x - 2 = x + 4$ coinciden en la intersección de las rectas, en $x = 3$, donde ambos valen $7$."}

:::

:::teorema{#equazione-primo-grado titolo="La ecuación lineal ax = b"}
Las propiedades de la igualdad nos permiten reducir cualquier ecuación lineal a la forma $ax = b$.
- Si es $a \neq 0$, la ecuación tiene una **solución única**, $x = \dfrac{b}{a}$.
- Si $a = 0$ y $b \neq 0$, la ecuación **no tiene solución**, ya que $0 \cdot x$ es igual a $0$ para todo $x$.
- Si $a = 0$ y $b = 0$, la ecuación es una **identidad**, y, por tanto, cada número real es una solución.

La ecuación $2(x - 1) = 2x + 3$ se convierte en $0 \cdot x = 5$, y, por tanto, no tiene solución. La ecuación $3(x + 2) = 3x + 6$ se convierte en $0 \cdot x = 0$, y, por tanto, se mantiene para cada número real.
:::

:::definizione{#equazioni-fratte titolo="Ecuaciones racionales y restricciones de dominio"}
Una ecuación se llama **ecuación racional** cuando lo desconocido aparece en un denominador. Dado que la división por cero no está definida, primero establece las **restricciones de dominio** al requerir que cada denominador sea distinto de cero. Luego, multiplica ambos miembros por el denominador común, resuelve la ecuación polinómica resultante y descarta cualquier solución que viole las restricciones. $\dfrac{2}{x} = \dfrac{3}{x + 1}$ Las restricciones son
$$
\begin{cases}
x \neq 0 \\
x \neq -1
\end{cases}
$$
y multiplicando por $x(x + 1)$ da $2(x + 1) = 3x$. Esto da $x = 2$, que satisface las restricciones y es por tanto, la solución.
:::

:::attenzione
Omitir las restricciones de dominio puede llevar a soluciones extrañas. En $\dfrac{x + 2}{x - 1} = \dfrac{3}{x - 1}$, los denominadores de limpieza dan $x + 2 = 3$, o $x = 1$. Sin embargo, ambos denominadores se anulan en $x = 1$, por lo que hay que descartar $x = 1$ y la ecuación **no tiene solución**.
:::

## Ecuaciones de segundo grado

:::definizione{#discriminante titolo="Ecuaciones de segundo grado y discriminante"}
Una ecuación cuadrática en forma estándar es $ax^2 + bx + c = 0$, donde $a \neq 0$. El número
$$
\Delta = b^2 - 4ac
$$
se llama **discriminante** y determina cuántas soluciones reales tiene la ecuación.
- Si es $\Delta > 0$, hay dos soluciones reales distintas.
- Si $\Delta = 0$, las dos raíces coinciden, dando una solución real llamada doble raíz.
- Si es $\Delta < 0$, no hay soluciones reales.

Las soluciones son las coordenadas horizontales de los puntos donde la parábola $y = ax^2 + bx + c$ se encuentra con el eje $x$. Para $x^2 - 2x + 3 = 0$, el resultado es $\Delta = 4 - 12 = -8 < 0$, y, por tanto, la ecuación no tiene soluciones reales y la parábola no cumple con el eje $x$.

::grafico{f="x^2-2*x-3;x^2-2*x+1;x^2-2*x+3" punti="-1,0,pieno;3,0,pieno;1,0,pieno" xmin=-3 xmax=5 ymin=-5 ymax=10 legenda="y = x^2 - 2x - 3;y = x^2 - 2x + 1;y = x^2 - 2x + 3" titolo="Para $x^2 - 2x - 3$ se tiene $\Delta = 16$, por lo que la parábola corta el eje $x$ en $-1$ y $3$. Para $x^2 - 2x + 1$ se tiene $\Delta = 0$, por lo que la parábola toca el eje en $1$. Para $x^2 - 2x + 3$ se tiene $\Delta = -8$, por lo que la parábola no corta el eje."}

:::

::::teorema{#formula-risolutiva titolo="Fórmula general de la ecuación de segundo grado"}
Si $a \neq 0$ y $\Delta = b^2 - 4ac \geq 0$, las soluciones de $ax^2 + bx + c = 0$ son
$$
x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a} .
$$
Para $2x^2 - 3x - 2 = 0$, el resultado es $\Delta = 9 + 16 = 25$, y, por tanto, $x = \dfrac{3 \pm 5}{4}$, dando $x_1 = -\dfrac{1}{2}$ y $x_2 = 2$.

:::dimostrazione
La idea es completar la plaza de la izquierda. Multiplicar por $4a$ da $4a^2x^2 + 4abx + 4ac = 0$. Sumar $b^2$ a ambos lados y mover $4ac$ a la derecha da $(2ax + b)^2 = b^2 - 4ac$. Si es $\Delta \geq 0$, entonces $2ax + b = \pm\sqrt{\Delta}$. La solución para $x$ da la fórmula.
:::
::::

:::teorema{#formula-ridotta titolo="Fórmula de la ecuación de segundo grado con coeficiente lineal par"}
Si el coeficiente $b$ es par, las soluciones también se pueden encontrar usando
$$
x_{1,2} = \frac{-\frac{b}{2} \pm \sqrt{\frac{\Delta}{4}}}{a},
\qquad
\frac{\Delta}{4} = \left(\frac{b}{2}\right)^2 - ac .
$$
Esta fórmula sigue dividiendo tanto el numerador como el denominador de la fórmula de la ecuación de segundo grado por $2$, lo que mantiene los números más pequeños. En el caso de $x^2 - 6x + 7 = 0$, se deduce que $\dfrac{\Delta}{4} = 9 - 7 = 2$, y, por tanto, $x = 3 \pm \sqrt{2}$.
:::

:::teorema{#somma-e-prodotto titolo="Suma y producto de las raíces"}
Si $ax^2 + bx + c = 0$ tiene raíces reales $x_1$ y $x_2$, que pueden coincidir, entonces
$$
x_1 + x_2 = -\frac{b}{a},
\qquad
x_1 \cdot x_2 = \frac{c}{a} .
$$
Estas relaciones siguen sumando y multiplicando las dos expresiones en la fórmula de la ecuación de segundo grado. Cuando $a = 1$, se pueden utilizar para encontrar las raíces mentalmente. Para $x^2 - 7x + 10 = 0$, busque dos números con la suma $7$ y el producto $10$, a saber, $2$ y $5$. Las relaciones también responden preguntas de prueba que piden la suma o el producto sin requerir las raíces individuales. Para $3x^2 - 12x + 5 = 0$, se deduce que $\Delta = 144 - 60 > 0$, y, por tanto, la suma de las raíces es $4$ y su producto es $\dfrac{5}{3}$.
:::

:::attenzione
Antes de usar estas relaciones para encontrar raíces reales, compruebe que la ecuación tiene soluciones reales. La ecuación $x^2 + 2x + 5 = 0$ tiene $\Delta = 4 - 20 < 0$, y, por tanto, no tiene raíces reales, aunque el número $-\dfrac{b}{a} = -2$ puede calcularse.
:::

:::teorema{#equazioni-pure-e-spurie titolo="Ecuaciones de segundo grado incompletas"}
Cuando uno de los coeficientes es cero, la fórmula de la ecuación de segundo grado es innecesaria.
- **Sin término independiente** ($c = 0$). La ecuación $ax^2 + bx = 0$ se divide en $x(ax + b) = 0$. Un producto es cero si y solo si al menos uno de los factores es cero (**propiedad del producto nulo**), así que $x = 0$ o $x = -\dfrac{b}{a}$. Para $3x^2 - 6x = 0$ las soluciones son $0$ y $2$.
- **Sin término lineal** ($b = 0$). La ecuación $ax^2 + c = 0$ se convierte en $x^2 = -\dfrac{c}{a}$. Si es $-\dfrac{c}{a} > 0$, las soluciones son $x = \pm\sqrt{-\dfrac{c}{a}}$. Si es $-\dfrac{c}{a} < 0$, no hay soluciones reales. Para $2x^2 - 18 = 0$, el resultado es $x^2 = 9$, y, por tanto, $x = \pm 3$. La ecuación $x^2 + 4 = 0$ no tiene soluciones reales.
:::

:::attenzione
Cuando no hay un término independiente, evite dividir ambos lados por $x$ porque la división es válida solo para $x \neq 0$ y perdería la solución $x = 0$. Dividir $3x^2 = 6x$ por $x$ da solo $x = 2$.
:::

## Ecuaciones racionales que se reducen a ecuaciones de segundo grado

:::teorema{#fratte-secondo-grado titolo="Ecuaciones racionales que se reducen a una ecuación de segundo grado"}
Siga los mismos pasos que para las ecuaciones racionales que se reducen a una ecuación lineal. Establece las restricciones de dominio, borra el denominador común, resolver la ecuación polinómica resultante y comprobar las soluciones contra las restricciones. A menudo la ecuación polinómica es cuadrática y una raíz hace un denominador cero. Para encontrar el denominador común, factorice los denominadores, como en $x^2 - 4 = (x - 2)(x + 2)$. El factoraje se trata en el capítulo sobre expresiones algebraicas y expresiones racionales.
:::

:::esempio{titolo="Una solución válida y otra no válida"}
Resolver
$$
\frac{x}{x - 1} - \frac{2}{x + 1} = \frac{4}{x^2 - 1} .
$$
Dado que $x^2 - 1 = (x - 1)(x + 1)$, las restricciones de dominio son
$$
\begin{cases}
x \neq 1 \\
x \neq -1
\end{cases}
$$
Multiplicar ambos lados por $(x - 1)(x + 1)$ da
$$
x(x + 1) - 2(x - 1) = 4 ,
$$
o $x^2 - x - 2 = 0$, con las soluciones $x = 2$ y $x = -1$. La solución $x = -1$ viola las restricciones de dominio, y, por tanto, la ecuación original tiene la **solución única** $x = 2$.
:::

## Inecuaciones lineales

:::definizione{#disequazione titolo="Inecuaciones y conjuntos de soluciones"}
Una **inecuación** compara dos expresiones que involucran a un desconocido usando $<$, $\leq$, $>$ u $\geq$. Por lo general, tiene infinitas soluciones, formando un intervalo o una unión de intervalos. Las soluciones de $x - 2 > 0$ son los números mayores que $2$, escritos $x > 2$ u $(2, +\infty)$. En la notación de intervalo $($ o $)$ indica un punto final excluido, y $[$ u $]$ indica un punto final incluido. $x \leq 5$ está escrito $(-\infty, 5]$.
:::

:::teorema{#principi-disequazioni titolo="Propiedades de las inecuaciones"}
- Agregar la misma expresión a ambos lados o restarla de ambos lados preserva las soluciones.
- Multiplicar o dividir ambos miembros por un número positivo preserva la dirección de la desigualdad.
- Multiplicar o dividir ambos miembros por un número negativo **invierte** el sentido de la desigualdad.

La última regla se cumple porque el cambio de signos invierte el orden de los números. Por ejemplo, $2 < 5$, mientras que $-2 > -5$. Para $6 - 3x \geq 0$ el resultado es $-3x \geq -6$. Dividir por $-3$ invierte la desigualdad, y, por tanto, $x \leq 2$.

::grafico{f="6-3*x" area="6-3*x;0;-1;2" punti="2,0,pieno" xmin=-2 xmax=5 ymin=-6 ymax=10 legenda="y = 6 - 3x" titolo="La recta $y = 6 - 3x$ se encuentra en o por encima del eje $x$ para $x \leq 2$, las soluciones de $6 - 3x \geq 0$."}

:::

:::attenzione
Dividir por un número negativo sin revertir la inecuación da la solución equivocada. De $-2x < 8$ el resultado es $x > -4$. El resultado propuesto $x < -4$ es incorrecto porque en $x = -5$ se sigue que $-2 \cdot (-5) = 10$, que no es menor que $8$. Sustituir un número del conjunto de soluciones propuesto proporciona una comprobación rápida.
:::

## Inecuaciones de segundo grado

:::teorema{#segno-trinomio titolo="Signo de un polinomio cuadrático"}
El signo de $ax^2 + bx + c$ con $a > 0$ puede leerse a partir del gráfico de la parábola $y = ax^2 + bx + c$ de apertura ascendente.
- Si $\Delta > 0$ y $x_1 < x_2$ son las raíces de la ecuación correspondiente, el polinomio cuadrático es positivo para $x < x_1 \;\vee\; x > x_2$ (**fuera** de las raíces) y negativo para $x_1 < x < x_2$ (**entre** las raíces).
- Si $\Delta = 0$ y $x_1$ es la raíz doble, el polinomio cuadrático es positivo para cada $x \neq x_1$ e igual a cero en $x_1$.
- Si es $\Delta < 0$, el polinomio cuadrático es positivo para cada $x$ real.

Cuando $a < 0$, multiplicar ambos miembros por $-1$ y revertir la desigualdad para volver al caso $a > 0$. Por tanto, para resolver una inecuación cuadrática, encuentre las raíces de la ecuación correspondiente y seleccione valores entre o fuera de ellas según corresponda.
:::

:::esempio{titolo="Los tres casos"}
- $x^2 - x - 6 > 0$. La ecuación correspondiente tiene raíces $-2$ y $3$. Necesitamos los valores para los cuales el polinomio cuadrático es positivo, y, por tanto, $x < -2 \;\vee\; x > 3$. La inecuación $x^2 - x - 6 \leq 0$ tiene en cambio soluciones $-2 \leq x \leq 3$.
- $-x^2 + 4x - 4 < 0$. Multiplicar por $-1$ da $x^2 - 4x + 4 > 0$, o $(x - 2)^2 > 0$, lo que es cierto para cada $x \neq 2$.
- $x^2 + x + 1 > 0$. Se tiene $\Delta = 1 - 4 < 0$, y, por tanto, la inecuación se mantiene por cada $x$ real, mientras que $x^2 + x + 1 \leq 0$ no tiene soluciones.

::grafico{f="x^2-x-6" area="x^2-x-6;0;-4;-2|x^2-x-6;0;3;5" punti="-2,0,vuoto;3,0,vuoto" xmin=-4 xmax=5 ymin=-8 ymax=14 legenda="y = x^2 - x - 6" titolo="La parábola $y = x^2 - x - 6$ está por encima del eje $x$ para $x < -2$ y $x > 3$, las soluciones de $x^2 - x - 6 > 0$"}

:::

:::attenzione
La inecuación $x^2 > 9$ tiene soluciones $x < -3 \;\vee\; x > 3$. Escribir solo $x > 3$ omitiría los valores negativos. De hecho, la sustitución $x = -4$ da $16 > 9$, y, por tanto, $-4$ es también una solución.
:::

## Inecuaciones con productos o cocientes

:::teorema{#disequazioni-prodotto titolo="Inecuaciones con productos y tablas de signos"}
Una desigualdad como $A(x) \cdot B(x) > 0$ compara un producto de factores con cero. Para resolverla, se utiliza una **tabla de signos**. Hallar el signo de cada factor, registre los signos en un gráfico dividido en intervalos por los ceros de los factores y usar la regla de signos para la multiplicación en cada columna. Esto funciona porque el signo de un producto depende solo de los signos de sus factores. Para $x(x - 2)(x + 1) \geq 0$ los ceros son $-1$, $0$ y $2$.
$$
\begin{array}{c|cccc}
x & (-\infty, -1) & (-1, 0) & (0, 2) & (2, +\infty) \\ \hline
x & - & - & + & + \\
x - 2 & - & - & - & + \\
x + 1 & - & + & + & + \\ \hline
x(x - 2)(x + 1) & - & + & - & +
\end{array}
$$
Dado que la inecuación no es estricta, los ceros están incluidos y las soluciones son $[-1, 0] \cup [2, +\infty)$.
:::

:::teorema{#disequazioni-fratte titolo="Inecuaciones racionales"}
Una inecuación $\dfrac{N(x)}{D(x)} > 0$ puede resolverse con el mismo tabla de signos porque un cociente tiene el mismo signo que el producto $N(x) \cdot D(x)$ dondequiera que se defina el cociente. Siempre excluye los ceros del denominador. Incluya ceros del numerador solo si la desigualdad usa $\geq$ o $\leq$. Para $\dfrac{x - 3}{x + 1} \geq 0$, el numerador es positivo para $x > 3$ y el denominador es positivo para $x > -1$. El cociente es positivo o cero para $x < -1 \;\vee\; x \geq 3$, con $-1$ excluidos y $3$ incluidos.

::grafico{f="(x-3)/(x+1)" asintoti="x=-1;y=1" punti="3,0,pieno" xmin=-6 xmax=8 ymin=-6 ymax=7 legenda="y = \dfrac{x - 3}{x + 1}" titolo="El cociente $\dfrac{x - 3}{x + 1}$ es positivo o cero para $x < -1$ y $x \geq 3$. Está indefinido en $x = -1$"}

:::

:::attenzione
Antes de revisar los signos, mueva todo hacia la izquierda para que el lado derecho sea cero. Mantenga el denominador en su lugar porque su signo cambia con $x$, y, por tanto, no está claro si revertir la desigualdad. Multiplicar $\dfrac{1}{x} > 1$ por $x$ daría $x < 1$. Esto incluye $x = -1$, para el cual $\dfrac{1}{-1} = -1$ no es mayor que $1$. El procedimiento correcto da $\dfrac{1 - x}{x} > 0$, con las soluciones $0 < x < 1$.
:::

## Sistemas

:::definizione{#sistema-lineare titolo="Sistemas de dos ecuaciones lineales"}
Un **sistema** es un conjunto de ecuaciones que deben sostenerse todas a la vez. Un brace agrupa las ecuaciones. Una solución de un sistema en $x$ y $y$ es un par ordenado $(x;y)$ que satisface cada ecuación. Cada ecuación lineal en $x$ y $y$ representa una recta, y, por tanto, las soluciones son los puntos comunes a las dos rectas.
- Si las rectas se cortan, hay una única solución. El sistema es *compatible determinado*.
- Dos rectas paralelas distintas no tienen ningún punto en común. El sistema es *incompatible*.
- Si las rectas coinciden, hay infinitas soluciones. El sistema es *compatible indeterminado*.

El sistema
$$
\begin{cases}
x + y = 7 \\
2x - y = 2
\end{cases}
$$
tiene la solución única $(3;4)$, el punto donde se cruzan las dos rectas.

::grafico{f="7-x;2*x-2" punti="3,4,pieno" segmenti="3,0,3,4;0,4,3,4" xmin=-1 xmax=8 ymin=-3 ymax=9 legenda="x + y = 7;2x - y = 2" titolo="Las rectas $x + y = 7$ y $2x - y = 2$ se cortan en $(3;4)$, la solución del sistema."}

:::

:::teorema{#metodo-sostituzione titolo="Sustitución"}
Resolver una ecuación para una variable y sustituir la expresión resultante en la otra ecuación, dejando una ecuación en una sola variable. En el sistema anterior, la primera ecuación da $y = 7 - x$. Sustituyendo en el segundo da $2x - (7 - x) = 2$, o $3x = 9$, y, por tanto, $x = 3$ y $y = 7 - 3 = 4$. Este método es conveniente cuando una variable tiene un coeficiente $1$ o $-1$.
:::

:::teorema{#metodo-riduzione titolo="Método de reducción"}
Sumar o resta los lados correspondientes de las ecuaciones, primero multiplicando por números adecuados si es necesario, y, por tanto, que una variable cancela. Esto funciona porque la adición de ecuaciones verdaderas da otra ecuación verdadera. En el sistema
$$
\begin{cases}
3x + 2y = 12 \\
5x - 2y = 4
\end{cases}
$$
la adición de los lados correspondientes da $8x = 16$, y, por tanto, $x = 2$. Sustituyendo en la primera ecuación da $6 + 2y = 12$, y, por tanto, $y = 3$.
:::

:::teorema{#regola-di-cramer titolo="regla de Cramer"}
Para el sistema
$$
\begin{cases}
ax + by = c \\
a'x + b'y = c'
\end{cases}
$$
Calcular $D = ab' - a'b$, llamado el determinante del sistema. Si $D \neq 0$, el sistema tiene una única solución dada por
$$
x = \frac{cb' - c'b}{D},
\qquad
y = \frac{ac' - a'c}{D} .
$$
Si $D = 0$, las dos rectas son paralelas y distintas o coincidentes, y, por tanto, el sistema no tiene solución o infinitas soluciones. Las fórmulas siguen aplicando la eliminación con los coeficientes escritos como variables. Son útiles en preguntas de cuestionario que involucran un parámetro. En el sistema con las ecuaciones $kx + 2y = 1$ y $3x + y = 5$, el cálculo del determinante da $D = k - 6$, y, por tanto, el sistema tiene una solución única para $k \neq 6$. Para $k = 6$ la primera ecuación se convierte en $6x + 2y = 1$, mientras que duplicar la segunda da $6x + 2y = 10$, y, por tanto, el sistema no tiene solución.
:::

:::teorema{#sistemi-secondo-grado titolo="Sistemas con una ecuación de segundo grado"}
Para resolver un sistema que consiste en una ecuación cuadrática y una ecuación lineal, use sustitución. Resolver la ecuación lineal para una variable y sustituir para obtener una ecuación cuadrática en una variable. Su discriminante nos dice cuántas soluciones tiene el sistema, o equivalentemente cuántos puntos tienen en común la recta y la curva. En el sistema
$$
\begin{cases}
y = x^2 \\
y = x + 2
\end{cases}
$$
La sustitución da $x^2 = x + 2$, o $x^2 - x - 2 = 0$, con raíces $x = -1$ y $x = 2$. Las soluciones del sistema son $(-1;1)$ y $(2;4)$.

::grafico{f="x^2;x+2" punti="-1,1,pieno;2,4,pieno" xmin=-3 xmax=4 ymin=-1 ymax=8 legenda="y = x^2;y = x + 2" titolo="La parábola $y = x^2$ y la recta $y = x + 2$ se cruzan en $(-1;1)$ y $(2;4)$."}

:::

:::esempio{titolo="Conocidos la suma y el producto"}
El sistema
$$
\begin{cases}
x + y = 5 \\
xy = 6
\end{cases}
$$
pide dos números con la suma $5$ y el producto $6$. Por la relación entre raíces y coeficientes, estos números son las raíces de $t^2 - 5t + 6 = 0$, es decir, $2$ y $3$, y, por tanto, el sistema tiene soluciones $(2;3)$ y $(3;2)$.
:::

:::teorema{#sistemi-disequazioni titolo="Sistemas de inecuaciones"}
Las soluciones de un sistema de inecuaciones son los números que satisfacen *todas* las inecuaciones. Forman la intersección de los conjuntos de soluciones individuales. En el sistema
$$
\begin{cases}
2x - 4 > 0 \\
x^2 - 9 \leq 0
\end{cases}
$$
la primera inecuación tiene soluciones $x > 2$ y la segunda tiene soluciones $-3 \leq x \leq 3$. Los números comunes a ambos conjuntos satisfacen $2 < x \leq 3$, y, por tanto, las soluciones del sistema forman el intervalo $(2, 3]$.

::grafico{assi=0 linee="-5,2 7,2;-5,0 7,0;-5,-2 7,-2;2,2.6 2,-2.6;-3,0.6 -3,-0.6;3,0.6 3,-2.6" poligoni="2,1.8 7,1.8 7,2.2 2,2.2;-3,-0.2 3,-0.2 3,0.2 -3,0.2;2,-2.2 3,-2.2 3,-1.8 2,-1.8" etichette="-3,-1,-3;2,-3.2,2;3,-3.2,3;6.2,2.7,x > 2;-1.5,0.7,−3 ≤ x ≤ 3;5,-1.5,2 < x ≤ 3" uguale=1 xmin=-6 xmax=8 ymin=-4 ymax=3.5 titolo="Los conjuntos de soluciones de $2x - 4 > 0$ (arriba) y $x^2 - 9 \leq 0$ (medio) se cortan en el intervalo $(2, 3]$ (abajo)"}

:::

## Problemas de enunciado verbal con ecuaciones

:::teorema{#problemi-equazioni titolo="De un problema a una ecuación"}
Resolver un problema de palabras en cuatro pasos. Elegir una variable y establecer lo que representa, incluyendo su unidad. Escribir fórmulas para las relaciones en el problema. Resolver la ecuación, inecuación o sistema. Finalmente, compruebe que la solución tenga sentido en contexto. Por ejemplo, un precio es positivo y un recuento de artículos es un número entero. Si el precio después de un descuento de $20\%$ es de $64$ euros, el precio original de $x$ satisface $0{,}8\,x = 64$, y, por tanto, $x = 80$ euros.
:::

:::esempio{titolo="Ingresos y costes"}
Una empresa tiene un coste fijo de $1200$ euros, gasta $8$ euros para producir cada artículo y vende cada artículo por $14$ euros. Para $q$ artículos, los ingresos son $14q$ y el coste es $1200 + 8q$. El **punto de equilibrio**, donde los ingresos son iguales a los costes, es la solución de
$$
14q = 1200 + 8q ,
$$
$6q = 1200$ y, por tanto, $q = 200$. El beneficio $14q - (1200 + 8q)$ es positivo cuando $6q > 1200$, es decir, cuando $q > 200$. La configuración es la misma, con una desigualdad que reemplaza la ecuación.
:::

:::esempio{titolo="Dos incógnitas"}
Una sala de cine vende $120$ entradas, cobrando $9$ euros por una entrada completa y $6$ euros por una entrada con descuento, y recibe $930$ euros. Sea $x$ el número de boletos a precio completo y $y$ el número de boletos con descuento. Entonces
$$
\begin{cases}
x + y = 120 \\
9x + 6y = 930
\end{cases}
$$
Sustituyendo $y = 120 - x$ en la segunda ecuación da $9x + 720 - 6x = 930$, o $3x = 210$, y, por tanto, $x = 70$ y $y = 50$.
:::

:::esempio{titolo="Un problema que se resuelve con una ecuación de segundo grado"}
Un rectángulo tiene un perímetro de $26$ cm y un área de $40$ cm². Si un lado tiene una longitud $x$, el otro tiene una longitud $13 - x$ porque la suma de dos lados adyacentes es la mitad del perímetro. El área da la ecuación $x(13 - x) = 40$, o $x^2 - 13x + 40 = 0$, con raíces $5$ y $8$. Por tanto, los lados miden $5$ cm y $8$ cm.
:::

## Métodos abreviados para preguntas de opción múltiple

:::osservazione{#metodi-rapidi titolo="Sustitución y exclusión de opciones"}
Con cuatro opciones y aproximadamente un minuto por pregunta, a menudo es más rápido comenzar con las respuestas.
- La **sustitución** le permite probar una solución propuesta en la ecuación original. Para una desigualdad, elija un número conveniente que pertenezca a algunos de los conjuntos propuestos, pero no a todos ellos, como $0$, $1$ o $-1$. Comprobar si satisface la inecuación. Cada una de estas pruebas descarta una o más opciones.
- Una desigualdad estricta excluye los **extremos** en los que se cumple la igualdad. Los ceros del denominador se excluyen siempre. Una elección con el punto final incorrecto puede descartarse sin más cálculos.
- Las **restricciones de dominio** son lo primero en una ecuación racional porque cualquier elección que haga que un denominador cero sea incorrecta.
:::

:::osservazione{#controlli-rapidi titolo="Comprobaciones rápidas"}
- Si es $a > 0$ y $\Delta < 0$, el cuadrante $ax^2 + bx + c$ es siempre positivo. Por tanto, $ax^2 + bx + c > 0$ se mantiene por cada $x$, y $ax^2 + bx + c < 0$ no tiene soluciones.
- La suma $-\dfrac{b}{a}$ y el producto $\dfrac{c}{a}$ de las raíces proporcionan una comprobación rápida de un par de raíces propuesto. Para $x^2 + 4x - 21 = 0$, los números $3$ y $-7$ tienen la suma $-4$ y el producto $-21$, y, por tanto, el par es correcto.
- En una palabra, el problema, comprobar el resultado contra las condiciones en la pregunta. Un precio de lista excede el precio de descuento, y un recuento de boletos es un número entero que no puede exceder el total.
:::
