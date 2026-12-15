---
titolo: "Sistemas lineales"
sommario: "Sistemas de dos y tres ecuaciones, métodos de sustitución, igualación y reducción, regla de Cramer, discusión de sistemas con un parámetro y problemas."
---

## Ecuaciones que deben cumplirse a la vez

:::definizione{#soluzione titolo="Solución de un sistema"}
Una **ecuación lineal** en $x$ e $y$ es una ecuación como $3x-2y=1$, en la que las **incógnitas** $x$ e $y$ (las letras cuyo valor se busca) solo aparecen en primer grado, es decir, sin potencias de grado superior a uno ni productos entre ellas. Los números que multiplican a las incógnitas se llaman **coeficientes** ($3$ y $-2$). El número sin letras se llama **término independiente** ($1$). La parte situada a la izquierda del signo igual es el **primer miembro** y la situada a la derecha, el **segundo miembro**.

Un **sistema** es un conjunto de ecuaciones que se resuelven a la vez y se escribe con una llave a la izquierda. Una **solución de un sistema** de dos ecuaciones en $x$ e $y$ es un par ordenado que satisface ambas ecuaciones. El par se escribe entre paréntesis con las coordenadas separadas por un punto y coma, como en $(4;3)$. La primera coordenada sustituye siempre a $x$ y la segunda, a $y$. La llave indica que las dos condiciones deben cumplirse simultáneamente.

En el sistema
$$
\begin{cases}x+y=7\\x-y=1\end{cases}
$$
el par $(4;3)$ es una solución porque $4+3=7$ y $4-3=1$. El par $(3;4)$ solo satisface la primera ecuación porque $3-4=-1$ y no $1$. Por tanto, no es solución del sistema.

Un sistema es **compatible determinado** si tiene una única solución, **incompatible** si no tiene ninguna y **compatible indeterminado** si tiene infinitas soluciones.

En el plano cartesiano, cada par $(x;y)$ representa un punto en el que $x$ es la **abscisa** (coordenada horizontal) e $y$ es la **ordenada** (coordenada vertical). En un sistema lineal de dos incógnitas, cada ecuación con al menos un coeficiente distinto de cero representa una recta formada por los puntos que la satisfacen. Por tanto, una solución del sistema es un punto que pertenece a ambas rectas.
- Dos rectas **secantes**, es decir, que se cortan en un punto, dan una solución.
- Dos rectas **paralelas distintas** no tienen puntos en común, por lo que el sistema no tiene soluciones.
- Dos rectas **coincidentes**, es decir, una misma recta escrita de dos formas, dan infinitas soluciones.
:::

:::esempio{titolo="Un punto puede pertenecer a una sola de las rectas"}
Se despeja $y$ en las dos ecuaciones del sistema anterior. De $x+y=7$ se obtiene $y=7-x$ y de $x-y=1$ se obtiene $y=x-1$. En la gráfica, la recta $y=7-x$ baja de izquierda a derecha (es **decreciente**), mientras que la recta $y=x-1$ sube (es **creciente**). Las dos rectas se cortan en $P=(4;3)$.

El punto $Q=(3;4)$ pertenece a la recta decreciente porque la suma de sus coordenadas es $3+4=7$. Para esa misma abscisa $3$, la recta creciente tiene ordenada $3-1=2$, por lo que $Q$ no pertenece a ella. La gráfica muestra la misma comprobación que se hace al sustituir las coordenadas en las ecuaciones. Si la llave agrupa dos ecuaciones, deben cumplirse ambas condiciones.
::grafico{f="7-x;x-1" xmin=0 xmax=8 ymin=-1 ymax=8 punti="4,3,pieno,P;3,4,pieno,Q" titolo="P pertenece a ambas rectas, mientras que Q solo pertenece a la recta decreciente"}
:::

## Sustitución e igualación

::::teorema{#sostituzione titolo="Reducción a una sola incógnita"}
El **método de sustitución** consta de tres pasos.
1. Se despeja una incógnita en una de las ecuaciones, es decir, se expresa en función de la otra.
2. En la otra ecuación se sustituye esa incógnita por la expresión obtenida. Así queda una ecuación con una sola incógnita.
3. Se resuelve esta ecuación y se vuelve a la relación del paso 1 para hallar la segunda incógnita.

En $\begin{cases}x+y=7\\x-y=1\end{cases}$, de la primera ecuación se obtiene $y=7-x$. En la segunda se escribe $7-x$ en lugar de $y$ y se obtiene
$$
\begin{aligned}
x-(7-x)&=1\\[6pt]
x-7+x&=1\\[6pt]
2x&=8\\[6pt]
x&=4.
\end{aligned}
$$
Por último, la relación del paso 1 da $y=7-4=3$.

El **método de igualación** es una variante. Se despeja la misma incógnita en ambas ecuaciones y se igualan las dos expresiones obtenidas. La igualdad es válida porque, en la solución, ambas expresiones representan el mismo valor de $y$. Para $y=2x+1$ e $y=-x+7$ se escribe
$$
\begin{aligned}
2x+1&=-x+7\\[6pt]
3x&=6\\[6pt]
x&=2,
\end{aligned}
$$
y después $y=2\cdot2+1=5$.

:::dimostrazione
Se representa mediante $u(x)$ la expresión en $x$ que se obtiene de la primera ecuación, por ejemplo, $u(x)=7-x$. Si la primera ecuación equivale a $y=u(x)$, en toda solución el valor de $y$ debe ser precisamente ese. Por tanto, en la otra ecuación se puede escribir $u(x)$ en lugar de $y$ y la solución sigue satisfaciéndola.

Recíprocamente, cada valor de $x$ que satisface la nueva ecuación proporciona el par $(x;u(x))$. Este par satisface la primera ecuación por construcción y la segunda por el cálculo realizado. Por tanto, las soluciones del sistema original y las del sistema transformado son las mismas. Se conserva la relación $y=u(x)$ porque permite recuperar la segunda coordenada.
:::
::::

:::esempio{titolo="Sustitución con una solución fraccionaria"}
En el sistema

$$
\begin{cases}
3x-2y=1\\
x+y=4
\end{cases}
$$

el coeficiente de $y$ en la segunda ecuación es $1$. Al restar $x$ de ambos miembros se obtiene $y=4-x$ sin introducir denominadores. La primera ecuación se transforma en

$$
\begin{aligned}
3x-2(4-x)&=1\\[6pt]
3x-8+2x&=1\\[6pt]
5x&=9.
\end{aligned}
$$

En el segundo paso, el factor $-2$ multiplica a los dos términos de $4-x$, por lo que $-2\cdot4=-8$ y $-2\cdot(-x)=+2x$. En el tercero se suma $8$ a ambos miembros. La solución es $x=\dfrac95$ y
$$
y=4-\frac95=\frac{20}5-\frac95=\frac{11}5.
$$
:::

:::osservazione{titolo="Elección de una fila que permita evitar fracciones"}
En el sistema anterior, el coeficiente de $y$ en la segunda ecuación es $1$, por lo que la relación $y=4-x$ se obtiene sin efectuar divisiones. Si se despeja la misma incógnita en la primera ecuación, se obtiene
$$
\begin{aligned}
3x-2y&=1\\[6pt]
-2y&=1-3x\\[6pt]
y&=\frac{3x-1}{2}.
\end{aligned}
$$
Esta elección es equivalente, aunque introduce de inmediato el denominador $2$. Al igualar las dos expresiones se aplica el método de igualación y resulta $4-x=\dfrac{3x-1}{2}$. En la gráfica, esto significa buscar la abscisa para la que las dos rectas tienen la misma ordenada, es decir, localizar el punto $P$ de abscisa $\dfrac95=1{,}8$ y ordenada $\dfrac{11}5=2{,}2$.
::grafico{f="4-x;(3*x-1)/2" xmin=0 xmax=4 ymin=-1 ymax=6 punti="1.8,2.2,pieno,P" titolo="Las dos rectas tienen la misma ordenada para $x=\dfrac95$"}
:::

## El método de reducción

::::teorema{#riduzione titolo="Eliminación de una incógnita"}
Dos sistemas son **equivalentes** si tienen las mismas soluciones. Si a una ecuación se le suma un múltiplo de la otra, es decir, la otra ecuación multiplicada por un número, y se deja esta última como estaba, se obtiene un sistema equivalente. En el **método de reducción** se eligen los múltiplos de modo que los coeficientes de una de las incógnitas sean **opuestos**, es decir, iguales salvo por el signo, como $6$ y $-6$. Al sumar las dos ecuaciones se elimina esa incógnita.

En el sistema $\begin{cases}2x+3y=13\\3x-2y=0\end{cases}$, los coeficientes de $y$ son $3$ y $-2$. Se multiplica la primera ecuación por $2$ y la segunda por $3$, de modo que los coeficientes de $y$ pasan a ser $6$ y $-6$. Se obtiene
$$
\begin{aligned}
4x+6y&=26\\[6pt]
9x-6y&=0\\[6pt]
13x&=26\quad\Longrightarrow\quad x=2.
\end{aligned}
$$
La tercera fila es la suma de las dos primeras. De la segunda ecuación inicial se deduce $3\cdot2-2y=0$, es decir, $6-2y=0$, por lo que $y=3$.

Cuando se multiplica una ecuación entera por un número, también se multiplica el término independiente. Por ejemplo, $x-y=2$ se transforma en $3x-3y=6$. Este paso da una ecuación equivalente porque el factor es distinto de cero.

:::dimostrazione
Si un par satisface ambas ecuaciones, también satisface la que resulta de sumar a la segunda $k$ veces la primera, porque se suman igualdades verdaderas. Al conservar la primera, se puede restar de la nueva segunda ecuación $k$ veces la primera y recuperar la ecuación original. Por tanto, el paso se puede deshacer para cualquier valor de $k$. Un paso de este tipo se llama **reversible** y, por ello, no añade ni elimina soluciones. Multiplicar una ecuación entera por un factor es reversible cuando ese factor es distinto de cero, porque se puede dividir entre él.
:::
::::

:::esempio{titolo="Reducción mediante una resta"}
En el sistema

$$
\begin{cases}
3x+4y=10\\
5x+6y=16
\end{cases}
$$

los dos coeficientes de $y$ pasan a ser $12$ al multiplicar la primera ecuación por $3$ y la segunda por $2$. Las ecuaciones resultantes son $9x+12y=30$ y $10x+12y=32$. Como los coeficientes de $y$ son iguales en vez de opuestos, se restan las ecuaciones y se obtiene
$$
(10x+12y)-(9x+12y)=32-30,\qquad\text{por tanto}\qquad x=2.
$$
Al sustituir en la primera ecuación inicial se obtiene $3\cdot2+4y=10$, es decir, $6+4y=10$, por lo que $4y=4$ e $y=1$.

Se conserva una de las dos ecuaciones y se sustituye la otra por la diferencia. En efecto, al sumar a la diferencia la ecuación que se ha conservado, se recupera la que se ha sustituido.
:::

:::esempio{titolo="Uso de múltiplos pequeños para eliminar una incógnita"}
En $\begin{cases}4x-6y=2\\6x+9y=21\end{cases}$ se quiere eliminar $y$. El **valor absoluto** (o módulo) de un número es su distancia a cero en la recta numérica, por lo que los valores absolutos de los coeficientes de $y$ son $6$ y $9$. Su mínimo común múltiplo, es decir, el menor número positivo divisible entre ambos, es $18$. Se multiplica la primera fila, es decir, la primera ecuación, por $3$ y la segunda por $2$. En las nuevas filas, los coeficientes de $y$ son $-18$ y $18$, por lo que se suman directamente las dos filas.
$$
\begin{aligned}
12x-18y&=6,\\[6pt]
12x+18y&=42,\\[6pt]
24x&=48\quad\Longrightarrow\quad x=2.
\end{aligned}
$$
De la primera ecuación inicial se obtiene ahora $8-6y=2$, por lo que $-6y=-6$ e $y=1$. La segunda permite comprobar el cálculo con $12+9=21$. Se podría haber utilizado un múltiplo común mayor, como $36$. Al elegir $18$, los coeficientes se mantienen más pequeños durante el cálculo.
:::

## Determinantes y regla de Cramer

::::teorema{#cramer titolo="Fórmulas de Cramer"}
En el sistema $\begin{cases}ax+by=c\\dx+ey=f\end{cases}$, las letras $a,b,d,e$ representan los coeficientes y $c,f$, los términos independientes. Los números se disponen en una **matriz**, es decir, una tabla de filas y columnas. Cada fila corresponde a una ecuación, la primera columna contiene los coeficientes de $x$ y la segunda, los de $y$. Aparte se tiene la columna de los términos independientes.

El **determinante** de una matriz cuadrada de dos filas y dos columnas es el producto de los números de la diagonal principal (desde la esquina superior izquierda hasta la inferior derecha) menos el producto de los números de la otra diagonal. Así,
$$
\begin{vmatrix}a&b\\d&e\end{vmatrix}=ae-bd.
$$
A partir del sistema se calculan tres determinantes.
- Para calcular $D$ se utilizan las dos columnas de los coeficientes.
- $D_x$ se obtiene de $D$ poniendo la columna de los términos independientes en lugar de la columna de $x$.
- $D_y$ se obtiene de $D$ poniendo la columna de los términos independientes en lugar de la columna de $y$.

Por tanto,
$$
D=ae-bd,\qquad D_x=ce-bf,\qquad D_y=af-cd.
$$
Si $D\ne0$, la única solución es
$$
x=\frac{D_x}{D},\qquad y=\frac{D_y}{D}.
$$
Para $\begin{cases}2x+y=5\\x-y=1\end{cases}$ se obtienen
$$
\begin{aligned}
D&=\begin{vmatrix}2&1\\1&-1\end{vmatrix}=2\cdot(-1)-1\cdot1=-3,\\[6pt]
D_x&=\begin{vmatrix}5&1\\1&-1\end{vmatrix}=5\cdot(-1)-1\cdot1=-6,\\[6pt]
D_y&=\begin{vmatrix}2&5\\1&1\end{vmatrix}=2\cdot1-5\cdot1=-3,
\end{aligned}
$$
por lo que $x=\dfrac{-6}{-3}=2$, $y=\dfrac{-3}{-3}=1$ y $(x;y)=(2;1)$.

Los tres determinantes también se escriben como $\begin{vmatrix}a&b\\d&e\end{vmatrix}$, $\begin{vmatrix}c&b\\f&e\end{vmatrix}$ y $\begin{vmatrix}a&c\\d&f\end{vmatrix}$.

La fórmula de $x$ se obtiene eliminando $y$ por reducción. Se multiplica la primera ecuación por $e$ y la segunda por $b$. A continuación se restan las ecuaciones y se obtiene
$$
\begin{aligned}
aex+bey&=ce\\[6pt]
bdx+bey&=bf\\[6pt]
(ae-bd)x&=ce-bf.
\end{aligned}
$$
La última fila es $Dx=D_x$, que solo se puede dividir entre $D$ cuando $D\ne0$.

:::dimostrazione
Del mismo modo, al tomar $a$ veces la segunda ecuación y restar $d$ veces la primera se obtiene $(ae-bd)y=af-cd$, es decir, $Dy=D_y$. Si $D\ne0$, las dos igualdades $Dx=D_x$ y $Dy=D_y$ determinan un único par posible. Para comprobar que este par satisface las ecuaciones iniciales, se desarrollan los productos
$$
\begin{aligned}
aD_x+bD_y&=a(ce-bf)+b(af-cd)\\[6pt]
&=ace-abf+abf-bcd\\[6pt]
&=c(ae-bd)=cD,\\[6pt]
dD_x+eD_y&=d(ce-bf)+e(af-cd)\\[6pt]
&=cde-bdf+aef-cde\\[6pt]
&=f(ae-bd)=fD.
\end{aligned}
$$
Al dividir entre $D$ se obtienen $a\dfrac{D_x}{D}+b\dfrac{D_y}{D}=c$ y $d\dfrac{D_x}{D}+e\dfrac{D_y}{D}=f$, es decir, se recuperan los dos términos independientes. Por tanto, las fórmulas dan un par que es solución y es el único posible.
:::
::::

:::esempio{titolo="La ecuación de una recta vertical en los determinantes"}
En $\begin{cases}x=3\\x+y=5\end{cases}$, la primera fila se lee como $1\cdot x+0\cdot y=3$, por lo que sus coeficientes son $1$ y $0$. Se obtienen
$$
D=1\cdot1-0\cdot1=1,\qquad D_x=3\cdot1-0\cdot5=3,\qquad D_y=1\cdot5-3\cdot1=2,
$$
por lo que la solución es $(3;2)$. En la gráfica, la primera fila representa la recta vertical formada por los puntos de abscisa $3$, por lo que a partir de esa fila no se puede expresar $y$ en función de $x$. El método de los determinantes sigue siendo válido porque su condición solo afecta a $D$. En este caso, el cálculo más rápido consiste en sustituir $x=3$ en la segunda fila, de donde se obtiene $y=5-3=2$.
::grafico{f="5-x" linee="3,-1 3,6" punti="3,2,pieno,P" xmin=0 xmax=6 ymin=-1 ymax=6 titolo="La recta vertical x = 3 corta a la recta y = 5 − x en un único punto"}
:::

## Sistemas incompatibles y compatibles indeterminados

::::teorema{#classificazione titolo="Discusión de las soluciones"}
Si al aplicar el método de reducción se eliminan ambas incógnitas, queda una igualdad entre números.
- Si queda $0=k$ con $k\ne0$, la igualdad es falsa para cualquier par y el sistema es incompatible.
- Si queda $0=0$, la igualdad es verdadera para cualquier par, por lo que la ecuación eliminada era consecuencia de la otra. Si solo queda una ecuación lineal efectiva con dos incógnitas, es decir, con al menos un coeficiente distinto de cero, el sistema es compatible indeterminado.

En $\begin{cases}x+y=3\\2x+2y=8\end{cases}$, el doble de la primera ecuación es $2x+2y=6$. Al restar este doble de la segunda se obtiene $0=8-6=2$, por lo que no hay soluciones. Si se sustituye $8$ por $6$ se obtiene $0=0$. En este caso se asigna a $x$ un valor cualquiera $t$ y se despeja $y=3-t$. Las soluciones son los pares $(t;3-t)$ para todo $t\in\mathbb R$. El símbolo $\mathbb R$ representa el conjunto de los números reales y $t\in\mathbb R$ se lee «$t$ pertenece al conjunto de los números reales». Al variar el valor de la letra $t$ se obtienen todas las soluciones. Para $t=0$ se tiene $(0;3)$ y para $t=1$ se tiene $(1;2)$.

Cuando todos los coeficientes de una ecuación son nulos, se examina directamente el término independiente. La ecuación $0x+0y=0$ es una **identidad**, es decir, una igualdad verdadera para cualquier par, por lo que no añade condiciones. La ecuación $0x+0y=1$ no se cumple para ningún par y hace que todo el sistema sea incompatible. Esta interpretación evita las divisiones entre coeficientes nulos.

La gráfica muestra el caso de un sistema incompatible. La segunda ecuación $2x+2y=8$ equivale a $x+y=4$, por lo que las rectas son $y=3-x$ e $y=4-x$. Tienen la misma inclinación y nunca se cortan.

::grafico{f="3-x;4-x" xmin=-2 xmax=5 ymin=-2 ymax=7 titolo="Las rectas $y=3-x$ e $y=4-x$ son paralelas y distintas"}

:::dimostrazione
Una fila en la que todos los coeficientes son nulos solo impone una igualdad entre números. Si es falsa, ningún par puede satisfacerla. Si es verdadera, todos los pares la satisfacen y solo quedan las demás condiciones, si las hay. Cuando se tiene una única relación efectiva $ax+by=c$, al menos uno de los coeficientes $a$ y $b$ es distinto de cero. Por ejemplo, si $b\ne0$ se obtiene $y=\dfrac{c-ax}{b}$. Por tanto, se puede asignar libremente un valor a una variable y despejar la otra, con lo que se obtienen infinitos pares.
:::
::::

:::osservazione{titolo="Un determinante nulo requiere una segunda comprobación"}
Los cocientes de la regla de Cramer no están definidos cuando $D=0$ porque no se puede dividir entre cero. Si queda una ecuación con algún coeficiente distinto de cero, la reducción puede revelar una contradicción o mostrar que basta con una sola ecuación para describir la recta de soluciones. Si las dos filas de coeficientes son nulas y los dos términos independientes también lo son, se admite cualquier par del plano.

En la tabla, $\varnothing$ representa el **conjunto vacío** (ninguna solución) y $\mathbb R^2$, el conjunto de todos los pares de números reales, es decir, todo el plano. El conjunto de soluciones suele representarse mediante $S$, por ejemplo, $S=\{(t;3-t):t\in\mathbb R\}$.

| Después de la reducción | Conjunto de soluciones |
|---|---|
| Una condición $0=k$ con $k\ne0$ | Conjunto vacío |
| Una única ecuación efectiva y una fila que es una identidad | Una recta |
| Dos identidades $0=0$ | Todo el plano |
| Dos condiciones independientes | Un punto |

Dos primeros miembros son **proporcionales** cuando los coeficientes de uno se obtienen al multiplicar los del otro por un mismo número distinto de cero. En $x+y=3$ y $2x+2y=6$, ambos miembros de la segunda fila son el doble de los de la primera. Al duplicar una fila cambian los coeficientes y se mantiene la recta formada por los puntos que la satisfacen. La gráfica muestra la recta común $y=3-x$ y tres de sus puntos, $(0;3)$, $(1;2)$ y $(3;0)$.

Si los primeros miembros son proporcionales pero los términos independientes no siguen el mismo factor de proporcionalidad, las rectas son paralelas distintas. Al despejar $y$ en $x+y=3$ y $2x+2y=8$ se obtienen $y=-x+3$ e $y=-x+4$. El número que multiplica a $x$ es la **pendiente** (o coeficiente angular) e indica la inclinación. En estas dos rectas vale $-1$. El término sin $x$ es la **ordenada en el origen**, es decir, la ordenada del punto en el que la recta corta al eje $y$. En estas dos rectas vale $3$ y $4$, respectivamente. Dos rectas con la misma pendiente y distintas ordenadas en el origen son paralelas distintas.
::grafico{f="3-x" xmin=-2 xmax=5 ymin=-2 ymax=6 punti="0,3;1,2;3,0" titolo="Una sola recta contiene todas las soluciones de ambas ecuaciones"}
:::

## Fracciones y parámetros

:::teorema{#parametri titolo="Condiciones y casos que deben distinguirse"}
Si una ecuación contiene fracciones con denominadores numéricos, se multiplican todos sus términos, incluido el término independiente, por el mínimo común múltiplo de los denominadores. Por ejemplo, al multiplicar $\dfrac x2+\dfrac y3=4$ por $6$ se obtiene $3x+2y=24$. Si aparecen denominadores literales, es decir, con incógnitas, primero se escriben las **condiciones** que hacen que sean distintos de cero y al final se comprueba que las posibles soluciones las cumplan.

Un **parámetro** es una letra distinta de las incógnitas cuyo valor se mantiene fijo durante la resolución. A cada valor del parámetro le corresponde un sistema distinto. **Discutir** un sistema significa indicar, para cada valor del parámetro, cuántas soluciones tiene y cuáles son.

En $\begin{cases}kx+y=1\\2x+y=3\end{cases}$, el determinante es $D=k\cdot1-1\cdot2=k-2$. Al restar la segunda ecuación de la primera se elimina $y$ y se obtiene
$$
(k-2)x=1-3=-2.
$$
- Si $k\ne2$, se divide entre $k-2$, por lo que se obtiene $x=-\dfrac2{k-2}$ y después $y=1-kx$. El sistema es compatible determinado.
- Si $k=2$, la primera ecuación es $2x+y=1$. Las dos ecuaciones tendrían el mismo primer miembro $2x+y$ y distintos términos independientes, $1$ y $3$, por lo que el sistema es incompatible.

Solo se ha dividido entre $k-2$ en el caso en que ese factor es distinto de cero. El caso excluido debe estudiarse en las ecuaciones iniciales. El conjunto de los números reales excepto $2$ se escribe $\mathbb R\setminus\{2\}$.
:::

:::esempio{titolo="Una familia de soluciones en el caso singular"}
Se considera el sistema

$$
\begin{cases}
kx+2y=6\\
3x+y=3.
\end{cases}
$$

El doble de la segunda ecuación es $6x+2y=6$. Al restarlo de la primera se obtiene
$$
(k-6)x+(2-2)y=6-6,\qquad\text{es decir}\qquad (k-6)x=0.
$$
- Para $k\ne6$ se divide entre $k-6$, con lo que se obtiene $x=0$, y de la segunda ecuación se deduce $y=3$.
- Para $k=6$, la primera ecuación es $6x+2y=6$, el doble de la segunda. Cada par $(t;3-3t)$, con $t\in\mathbb R$, satisface ambas ecuaciones.

El determinante $D=k\cdot1-2\cdot3=k-6$ se anula precisamente cuando $k=6$. Este es el llamado **caso singular**. La reducción muestra que en ese caso hay infinitas soluciones.
:::

:::esempio{titolo="Un sistema que se vuelve lineal al restringir el dominio"}
En la primera fila del sistema
$$
\begin{cases}
\dfrac{x^2-4}{x-2}+y=7\\
x-y=-1
\end{cases}
$$
el denominador $x-2$ se anula para $x=2$, por lo que se excluye $x=2$ antes de simplificar. Como $x^2-4=(x-2)(x+2)$, para $x\ne2$ la fracción vale $x+2$ y la primera ecuación se transforma en $x+2+y=7$, es decir, $x+y=5$. Al sumarla a la otra se obtiene $2x=4$ y, por tanto, $x=2$ e $y=3$, de modo que el par candidato es $(2;3)$. Su abscisa está excluida, así que el sistema de partida es incompatible.

La gráfica muestra las rectas de ecuaciones simplificadas $y=5-x$ e $y=x+1$, que se cortan en $(2;3)$. Este punto se marca con un círculo vacío porque en él la primera ecuación no está definida.
::grafico{f="5-x;x+1" xmin=-1 xmax=6 ymin=-1 ymax=7 punti="2,3,vuoto" titolo="Las rectas de ecuaciones reducidas se cortan en un punto donde la primera ecuación no está definida"}
:::

## Tres incógnitas e interpretación gráfica

::::teorema{#tre-incognite titolo="Reducción de sistemas más grandes"}
Una solución de un sistema en $x$, $y$, $z$ es una **terna** ordenada $(x;y;z)$ que satisface todas las ecuaciones. Para resolver un sistema lineal de tres ecuaciones con tres incógnitas se procede de la siguiente manera.
1. Se elimina una letra en dos pares de ecuaciones, por ejemplo, en la primera y la segunda y en la primera y la tercera.
2. Se resuelve el sistema de dos ecuaciones con dos incógnitas que se ha obtenido.
3. Se halla la última incógnita sustituyendo los valores obtenidos en una ecuación inicial en la que esa incógnita tenga un coeficiente distinto de cero.

Al final deben cumplirse todas las ecuaciones originales.

Si $x+y+z=9$, $x+y=5$ y $x-y=1$, al restar la segunda ecuación de la primera se obtiene $z=9-5=4$. Al sumar las dos últimas se obtiene $2x=6$, por lo que $x=3$ y después $y=5-3=2$. La comprobación completa da $3+2+4=9$, $3+2=5$, $3-2=1$.

En el plano, la intersección de dos rectas permite visualizar la solución de un sistema de dos ecuaciones. La gráfica muestra las rectas $y=2x+1$ e $y=-x+7$ del método de igualación, que se cortan en el punto $(2;5)$.

::grafico{f="2*x+1;-x+7" punti="2,5,pieno,P" xmin=-2 xmax=6 ymin=-2 ymax=10 titolo="Las rectas se cortan en la solución $(2;5)$"}

:::dimostrazione
Si el coeficiente de $x$ en una de las tres ecuaciones es distinto de cero, se utiliza esa fila para eliminar $x$ de las otras dos, restando de cada una un múltiplo de la fila elegida. Estas restas de múltiplos son reversibles porque la fila utilizada permanece en el sistema, por lo que las soluciones no cambian. Se resuelven las dos condiciones que quedan en $y$ y $z$ y después se determina $x$ a partir de la fila que contiene esa incógnita. Si ninguna fila contiene $x$, esta variable es **libre**, es decir, puede tomar cualquier valor real, siempre que las condiciones sobre $y$ y $z$ sean compatibles.
:::
::::

:::esempio{titolo="Eliminación de la misma incógnita en dos filas distintas"}
Dadas las ecuaciones $x+y+z=6$, $x-y+2z=5$ y $x+2y-z=2$, se resta la primera de cada una de las otras dos y se obtiene
$$
\begin{aligned}
(x-y+2z)-(x+y+z)&=5-6,\qquad\text{es decir}\qquad -2y+z=-1,\\[6pt]
(x+2y-z)-(x+y+z)&=2-6,\qquad\text{es decir}\qquad y-2z=-4.
\end{aligned}
$$
De la primera de las nuevas ecuaciones se obtiene $z=2y-1$. Al sustituir en la segunda se obtiene $y-2(2y-1)=-4$, es decir, $-3y+2=-4$, de donde $-3y=-6$. Por tanto, $y=2$ y $z=2\cdot2-1=3$. De la fila que se ha conservado se deduce $x=6-2-3=1$. Al comprobar los resultados en las dos filas originales que se habían transformado se obtiene $1-2+6=5$ y $1+4-3=2$.

En la gráfica se representa $y$ en el eje horizontal y $z$ en el vertical. Las rectas $z=2y-1$ y $z=\dfrac{y+4}{2}$ representan las dos ecuaciones reducidas y se cortan en el punto de coordenadas $y=2$, $z=3$.
::grafico{f="2*x-1;(x+4)/2" xmin=-1 xmax=5 ymin=-1 ymax=7 nomi="y,z" legenda="z=2y-1;z=(y+4)/2" punti="2,3,pieno,P" titolo="El sistema reducido permite calcular primero el par (y; z) y después hallar x"}
:::

## Problemas con dos datos

:::osservazione{#problemi titolo="Elección de las incógnitas y comprobación de las restricciones"}
Para expresar un problema mediante un sistema se siguen cuatro pasos.
1. Se asigna una letra a cada cantidad que se pide. La letra conserva el mismo significado en todas las ecuaciones.
2. Se escribe una ecuación por cada dato **independiente**, es decir, por cada información que no se pueda deducir de las demás.
3. Se resuelve el sistema.
4. Se comprueba que se cumplen las restricciones del problema.

Dos entradas de tarifa general y una de tarifa reducida cuestan $23$ euros, mientras que una de tarifa general y dos de tarifa reducida cuestan $19$ euros. Si se representa mediante $i$ el precio de la entrada de tarifa general y mediante $r$ el de la entrada de tarifa reducida, se tiene $\begin{cases}2i+r=23\\i+2r=19\end{cases}$. De la primera ecuación se obtiene $r=23-2i$. Al sustituir en la segunda resulta
$$
\begin{aligned}
i+2(23-2i)&=19\\[6pt]
i+46-4i&=19\\[6pt]
-3i&=-27\\[6pt]
i&=9,
\end{aligned}
$$
y después $r=23-18=5$. La entrada de tarifa general cuesta $9$ euros y la de tarifa reducida, $5$ euros. Al sustituir se recuperan los dos totales, $18+5=23$ y $9+10=19$.

El número de personas o de objetos es un entero no negativo y una longitud es positiva. Una solución algebraica que incumpla estas condiciones no resuelve el problema concreto. Antes de plantear el sistema también hay que asegurarse de expresar en la misma unidad las magnitudes de un mismo tipo, por ejemplo, expresar todas las longitudes en centímetros.
:::

:::esempio{titolo="Dos tarifas con el mismo coste"}
Sean $n$ el número de clases y $C$ el coste en euros. Con la primera tarifa se pagan $12$ euros de matrícula y $4$ euros por clase. Con la segunda se pagan $3$ euros de matrícula y $7$ euros por clase. Las dos tarifas coinciden cuando dan el mismo valor de $C$ para el mismo $n$.

$$
\begin{cases}
C=12+4n\\
C=3+7n.
\end{cases}
$$

Por igualación se obtiene $12+4n=3+7n$, de donde $12-3=7n-4n$, es decir, $3n=9$ y $n=3$. En ese caso, con ambas tarifas se pagan $12+4\cdot3=24$ euros. La abscisa del punto de intersección es un entero no negativo, por lo que la solución también tiene sentido como número de clases.

En la gráfica se representa el número de clases $n$ en el eje horizontal y el coste $C$ en el vertical. Las dos rectas parten de los costes de matrícula $12$ y $3$ en el eje vertical y se cortan en el punto $P=(3;24)$.

::grafico{f="12+4*x;3+7*x" legenda="C=12+4n;C=3+7n" nomi="n,C" xmin=-0.5 xmax=6 ymin=-2 ymax=49 punti="0,12;0,3;3,24,pieno,P" segmenti="3,0,3,24;0,24,3,24" titolo="Con las dos tarifas, tres clases cuestan 24 euros"}

:::

:::esempio{titolo="Cuando las tarifas se igualan para un número no entero de clases"}
Con las tarifas $C=11+4n$ y $C=2+8n$, la igualdad $11+4n=2+8n$ exige que $9=4n$ y, por tanto, que $n=\dfrac94=2{,}25$. Las ecuaciones tienen una solución, pero el número de clases es un entero no negativo, por lo que los costes nunca se igualan.
- Para $n=2$, los costes son $11+8=19$ y $2+16=18$ euros, por lo que la segunda tarifa es más barata.
- Para $n=3$, los costes son $11+12=23$ y $2+24=26$ euros, por lo que la primera es más barata.

La gráfica muestra los cuatro costes para los valores enteros $2$ y $3$. El círculo vacío señala el punto de abscisa $2{,}25$ en el que los costes se igualan y que no corresponde a un número entero de clases.
::grafico{f="11+4*x;2+8*x" xmin=0 xmax=4 ymin=0 ymax=35 nomi="n,C" legenda="C=11+4n;C=2+8n" punti="2,19;2,18;3,23;3,26;2.25,20,vuoto" titolo="Los costes se igualan entre dos y tres clases y la tarifa más barata cambia al pasar de dos a tres"}
:::
