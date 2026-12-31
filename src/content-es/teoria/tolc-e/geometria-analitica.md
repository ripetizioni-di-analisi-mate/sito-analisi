---
titolo: "Geometría analítica"
sommario: "Coordenadas cartesianas, distancias, puntos medios y ecuaciones de la recta, la parábola, la circunferencia, la elipse y la hipérbola."
---

## Plano cartesiano, distancia y punto medio

:::definizione{#coordinate-cartesiane titolo="Coordenadas cartesianas"}
En el **plano cartesiano** se fijan dos rectas orientadas y perpendiculares, llamadas ejes cartesianos. El eje horizontal se denota por $x$ y es el eje de las **abscisas**. El eje vertical se denota por $y$ y es el eje de las **ordenadas**. El punto donde se cortan los ejes es el **origen**, que se denota por $O$.

Cada punto $P$ del plano se identifica mediante un par ordenado de números reales, sus coordenadas, que se escribe $P(x; y)$. La abscisa $x$ indica el desplazamiento horizontal desde el origen, hacia la derecha si es positiva y hacia la izquierda si es negativa. La ordenada $y$ indica el desplazamiento vertical, hacia arriba si es positiva y hacia abajo si es negativa. Para llegar al punto $A(3; 2)$ desde el origen se avanza $3$ unidades a la derecha y $2$ unidades hacia arriba.

Los ejes dividen el plano en cuatro **cuadrantes**, numerados en sentido antihorario a partir del superior derecho. Los signos de las coordenadas indican el cuadrante. El punto $B(-2; 3)$ tiene abscisa negativa y ordenada positiva, de modo que está en el segundo cuadrante. Los puntos del eje $x$ tienen ordenada $0$ y los del eje $y$ tienen abscisa $0$.
:::

::grafico{uguale=1 xmin=-5 xmax=5 ymin=-5 ymax=5 punti="3,2,pieno,A;-2,3,pieno,B;-3,-2,pieno,C;2,-3,pieno,D" segmenti="3,0,3,2;0,2,3,2" etichette="1.5,4.2,I cuadrante;-4.7,4.2,II cuadrante;-4.7,-4.4,III cuadrante;1.5,-4.4,IV cuadrante" titolo="Los puntos $A(3; 2)$, $B(-2; 3)$, $C(-3; -2)$ y $D(2; -3)$ están en cuadrantes distintos. Las líneas discontinuas permiten leer la abscisa y la ordenada de $A$"}

:::teorema{#distanza-tra-due-punti titolo="Distancia entre dos puntos"}
Para ir de $A(1; 2)$ a $B(5; 5)$ se recorren $5 - 1 = 4$ unidades en horizontal y $5 - 2 = 3$ en vertical. Ambos desplazamientos forman los catetos de un triángulo rectángulo cuya hipotenusa es el segmento $AB$. Por el teorema de Pitágoras, el cuadrado de la hipotenusa es la suma de los cuadrados de los catetos, de modo que la longitud de $AB$ es
$$
\sqrt{4^2 + 3^2} = \sqrt{25} = 5.
$$
El mismo razonamiento se aplica a dos puntos cualesquiera $A(x_1; y_1)$ y $B(x_2; y_2)$. Su **distancia**, que se denota por $AB$, es
$$
AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}.
$$
Como ambas diferencias se elevan al cuadrado, el orden en que se restan las coordenadas no altera el resultado. Si los puntos tienen la misma ordenada, la distancia es $|x_2 - x_1|$. Por ejemplo, la distancia entre $(-2; 4)$ y $(6; 4)$ es $8$.
:::

::grafico{uguale=1 xmin=-1 xmax=7 ymin=-1 ymax=6 linee="1,2 5,5" segmenti="1,2,5,2;5,2,5,5" punti="1,2;5,5" etichette="0.45,2.1,A;5.2,5.15,B;2.9,1.5,4;5.2,3.4,3;2.5,3.9,5" titolo="El segmento $AB$ es la hipotenusa de un triángulo rectángulo cuyos catetos miden $4$ y $3$, por lo que $AB = \sqrt{4^2 + 3^2} = 5$"}

:::teorema{#punto-medio titolo="Punto medio de un segmento"}
El **punto medio** de un segmento es el punto del segmento que equidista de sus extremos. Sus coordenadas son las medias de las coordenadas correspondientes de los extremos $A(x_1; y_1)$ y $B(x_2; y_2)$.
$$
M\left(\frac{x_1 + x_2}{2};\ \frac{y_1 + y_2}{2}\right).
$$
Para $A(1; 2)$ y $B(5; 5)$ se obtiene $M\left(3; \dfrac{7}{2}\right)$, porque $\dfrac{1 + 5}{2} = 3$ y $\dfrac{2 + 5}{2} = \dfrac{7}{2}$.

La misma fórmula permite hallar un extremo si se conocen el otro y el punto medio. Si $A(2; -1)$ y el punto medio es $M(4; 3)$, la abscisa $x_2$ de $B$ cumple $\dfrac{2 + x_2}{2} = 4$, de donde $x_2 = 6$. La ordenada $y_2$ cumple $\dfrac{-1 + y_2}{2} = 3$, de donde $y_2 = 7$. El otro extremo es $B(6; 7)$.
:::

## Ecuación de la recta

:::definizione{#equazione-esplicita titolo="Ecuación explícita de la recta"}
Un taxi cobra una tarifa fija de $3$ euros y $2$ euros por kilómetro. Si $x$ indica los kilómetros recorridos y $y$ el coste en euros, se cumple $y = 2x + 3$. Los puntos $(x; y)$ que satisfacen la igualdad, como $(0; 3)$, $(1; 5)$ y $(2; 7)$, están alineados y forman una recta.

Toda recta no vertical tiene una ecuación de la forma
$$
y = mx + q,
$$
llamada **ecuación explícita**. El número $q$ es la **ordenada en el origen**. La recta corta al eje $y$ en el punto $(0; q)$. El número $m$ es la **pendiente** e indica cuánto varía $y$ cuando $x$ aumenta en $1$. En el ejemplo del taxi, $q = 3$ es la tarifa fija y $m = 2$ es el coste por kilómetro.
:::

::grafico{f="2*x+3" xmin=-3 xmax=5 ymin=-2 ymax=12 punti="0,3;1,5;2,7" segmenti="1,5,2,5;2,5,2,7" etichette="1.4,4.1,1;2.15,5.8,2" titolo="La recta $y = 2x + 3$ corta al eje $y$ en el punto $(0; 3)$. Cuando la abscisa aumenta en $1$, la ordenada aumenta en $2$"}

:::teorema{#appartenenza titolo="Pertenencia de un punto a una curva"}
Un punto pertenece a una curva si y solo si sus coordenadas satisfacen la ecuación de la curva. Esto vale para las rectas y para cualquier otra curva de la geometría analítica, pues su ecuación caracteriza a los puntos que la forman.

El punto $(4; 11)$ pertenece a la recta $y = 2x + 3$ porque $2 \cdot 4 + 3 = 11$. El punto $(5; 12)$ no pertenece a ella porque $2 \cdot 5 + 3 = 13$ y $13$ es distinto de $12$. El mismo criterio permite hallar un coeficiente desconocido. La recta $y = kx - 1$ pasa por $(2; 5)$ cuando $5 = 2k - 1$, es decir, para $k = 3$.
:::

:::teorema{#coefficiente-angolare titolo="Pendiente a partir de dos puntos"}
La pendiente de la recta que pasa por los puntos $A(x_1; y_1)$ y $B(x_2; y_2)$ con $x_1 \neq x_2$ es el cociente entre el desplazamiento vertical y el horizontal.
$$
m = \frac{y_2 - y_1}{x_2 - x_1}.
$$
Para $A(2; 1)$ y $B(6; 3)$ obtenemos $m = \dfrac{3 - 1}{6 - 2} = \dfrac{2}{4} = \dfrac{1}{2}$. En una recta no vertical este cociente es el mismo para cualquier par de puntos distintos.

El signo de $m$ indica cómo varía la recta al recorrerla de izquierda a derecha.

- Si $m > 0$, la recta es **creciente**. Cuando aumenta $x$, también aumenta $y$.
- Si $m < 0$, la recta es **decreciente**. Cuando aumenta $x$, disminuye $y$.
- Si $m = 0$, la recta es horizontal y tiene ecuación $y = q$.

Una recta **vertical** tiene ecuación $x = h$, porque todos sus puntos tienen la misma abscisa $h$. Para una recta vertical, la pendiente no se define, ya que en la fórmula el denominador $x_2 - x_1$ es cero.
:::

:::definizione{#equazione-implicita titolo="Ecuación implícita de la recta"}
Toda recta del plano, incluidas las verticales, tiene una ecuación de la forma
$$
ax + by + c = 0,
$$
donde $a$ y $b$ no pueden ser ambos cero. Esta expresión se llama **ecuación implícita**. Si $b \neq 0$, al despejar $y$ recuperamos la forma explícita.
$$
y = -\frac{a}{b}\,x - \frac{c}{b}, \qquad m = -\frac{a}{b}, \qquad q = -\frac{c}{b}.
$$
Para la recta $2x + 5y - 10 = 0$ se cumple $5y = -2x + 10$ y, por tanto, $y = -\dfrac{2}{5}x + 2$. La pendiente es $-\dfrac{2}{5}$ y la ordenada en el origen es $2$.

Para hallar los puntos de corte con los ejes se iguala a cero una coordenada cada vez. Al hacer $y = 0$ obtenemos $x = 5$, así que la recta corta al eje $x$ en $(5; 0)$. Al hacer $x = 0$ obtenemos $y = 2$, por lo que corta al eje $y$ en $(0; 2)$.
:::

:::teorema{#retta-per-due-punti titolo="Recta dados un punto y la pendiente o dados dos puntos"}
La recta que pasa por $P(x_0; y_0)$ y tiene pendiente $m$ se expresa mediante la ecuación
$$
y - y_0 = m\,(x - x_0).
$$
Se obtiene al imponer que la pendiente entre $P$ y otro punto $(x; y)$ de la recta, es decir, $\dfrac{y - y_0}{x - x_0}$, sea igual a $m$. Para $P(2; 1)$ y $m = 3$ obtenemos $y - 1 = 3(x - 2)$, o lo que es lo mismo, $y = 3x - 5$.

Si se conocen dos puntos con distintas abscisas, primero se calcula $m$ y después se aplica la fórmula a uno de ellos. Para $A(1; 4)$ y $B(3; -2)$ el cálculo es el siguiente.
$$
\begin{aligned}
m &= \frac{-2 - 4}{3 - 1} = -3\\[6pt]
y - 4 &= -3(x - 1)\\[6pt]
y &= -3x + 7
\end{aligned}
$$
Las coordenadas de $B$ satisfacen la ecuación obtenida, ya que $-3 \cdot 3 + 7 = -2$. Si los dos puntos tienen la misma abscisa $h$, la recta es vertical y su ecuación es $x = h$.
:::

## Rectas paralelas, perpendiculares y secantes

:::teorema{#rette-parallele-e-perpendicolari titolo="Rectas paralelas y perpendiculares"}
Consideremos dos rectas no verticales de pendientes $m$ y $m'$. El símbolo $m'$ se lee «eme prima».

- Las dos rectas son **paralelas** si y solo si $m = m'$.
- Si ninguna de las dos rectas es paralela a los ejes, es decir, si $m \neq 0$ y $m' \neq 0$, ambas son **perpendiculares** si y solo si $m \cdot m' = -1$, lo que equivale a $m' = -\dfrac{1}{m}$.

Dos rectas paralelas tienen la misma inclinación respecto del eje $x$ y, por tanto, la misma pendiente. Por ejemplo, $y = 2x + 1$ y $y = 2x - 4$ son paralelas. La pendiente de una perpendicular es el opuesto del recíproco de la pendiente original. Las rectas perpendiculares a $y = 2x + 1$ tienen pendiente $-\dfrac{1}{2}$. Una de ellas es $y = -\dfrac{1}{2}x + 3$. Una recta horizontal y una vertical son perpendiculares entre sí.

La segunda condición se obtiene al aplicar el teorema de Pitágoras al triángulo cuyos vértices son el origen y los puntos $(1; m)$ y $(1; m')$ de las rectas $y = mx$ y $y = m'x$.
:::

:::teorema{#intersezione-di-due-rette titolo="Intersección de dos rectas"}
Las coordenadas del punto de intersección satisfacen las dos ecuaciones. Para hallarlo, se resuelve el sistema que forman. En el caso de las rectas $y = x + 1$ y $y = -2x + 10$, el sistema es
$$
\begin{cases} y = x + 1\\ y = -2x + 10 \end{cases}
$$
Al igualar los segundos miembros se obtiene $x + 1 = -2x + 10$, de donde $3x = 9$ y $x = 3$. Sustituyendo en la primera ecuación resulta $y = 4$. Las dos rectas se cortan en $(3; 4)$.

El número de puntos comunes depende de las pendientes y de las ordenadas en el origen.

- Si $m \neq m'$, las rectas son **secantes** y tienen un solo punto en común.
- Si $m = m'$ y $q \neq q'$, las rectas son paralelas y distintas, y el sistema no tiene soluciones.
- Si $m = m'$ y $q = q'$, las dos ecuaciones representan la misma recta.

Para la resolución de sistemas, véase el capítulo sobre ecuaciones.
:::

:::teorema{#distanza-punto-retta titolo="Distancia de un punto a una recta"}
La **distancia** de un punto $P$ a una recta es la longitud del segmento perpendicular trazado desde $P$ hasta la recta. Si el punto es $P(x_0; y_0)$ y la recta tiene ecuación implícita $ax + by + c = 0$, la distancia es
$$
d = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}.
$$
Para obtener el numerador se sustituyen las coordenadas de $P$ en el primer miembro de la ecuación y se toma el valor absoluto. En el denominador solo intervienen los coeficientes de $x$ y $y$. Para $P(2; 3)$ y la recta $3x + 4y - 8 = 0$ se obtiene
$$
d = \frac{|3 \cdot 2 + 4 \cdot 3 - 8|}{\sqrt{3^2 + 4^2}} = \frac{10}{5} = 2.
$$
La fórmula requiere la forma implícita, por lo que primero se escribe la recta $y = 2x + 1$ como $2x - y + 1 = 0$. Si la recta es horizontal, de ecuación $y = k$, la distancia desde $P$ es $|y_0 - k|$. Para una recta vertical $x = h$, la distancia es $|x_0 - h|$.
:::

::grafico{f="2-0.75*x" legenda="3x + 4y - 8 = 0" uguale=1 xmin=-2 xmax=5 ymin=-1 ymax=5 punti="2,3;0.8,1.4" segmenti="2,3,0.8,1.4" etichette="2.15,3.15,P;0.35,1.15,H;1.65,2.0,d = 2" titolo="La distancia de $P(2; 3)$ a la recta $3x + 4y - 8 = 0$ es la longitud del segmento $PH$, perpendicular a la recta"}

:::teorema{#area-del-triangolo titolo="Área de un triángulo a partir de sus vértices"}
El área de un triángulo es la mitad del producto de una base por su altura correspondiente. En el plano cartesiano, la base mide la distancia entre dos vértices y la altura mide la distancia del tercer vértice a la recta que pasa por los dos primeros.

Si un lado es paralelo a un eje, se pueden leer la base y la altura en las coordenadas. En el triángulo de vértices $A(0; 0)$, $B(4; 0)$ y $C(1; 3)$, la base $AB$ está en el eje $x$ y mide $4$. La altura es la ordenada de $C$, es decir, $3$, de modo que el área es $\dfrac{4 \cdot 3}{2} = 6$.

En el triángulo de vértices $A(0; 1)$, $B(4; 4)$ y $C(3; -2)$, ningún lado es paralelo a los ejes. La base mide $AB = \sqrt{4^2 + 3^2} = 5$. La recta $AB$ tiene pendiente $\dfrac{3}{4}$ y ordenada en el origen $1$, así que su ecuación es $y = \dfrac{3}{4}x + 1$, equivalente a $3x - 4y + 4 = 0$. La altura $h$ es la distancia de $C$ a esta recta.
$$
h = \frac{|3 \cdot 3 - 4 \cdot (-2) + 4|}{\sqrt{3^2 + 4^2}} = \frac{21}{5}, \qquad \text{área} = \frac{1}{2} \cdot 5 \cdot \frac{21}{5} = \frac{21}{2}.
$$
:::

## Parábola

:::definizione{#parabola titolo="Parábola de eje vertical"}
Los puntos que satisfacen la ecuación $y = x^2$, como $(-2; 4)$, $(-1; 1)$, $(0; 0)$, $(1; 1)$ y $(2; 4)$, forman una curva llamada **parábola**. A dos abscisas opuestas les corresponde la misma ordenada. Por tanto, la curva es simétrica respecto del eje $y$.

En general, una parábola con eje vertical es la curva de ecuación
$$
y = ax^2 + bx + c, \qquad a \neq 0.
$$
La curva es simétrica respecto de una recta vertical llamada **eje** de la parábola. El punto en el que la parábola corta a su eje es el **vértice**. El signo de $a$ determina la **concavidad**.

- Si $a > 0$, la parábola se abre hacia arriba y su vértice es el punto más bajo.
- Si $a < 0$, la parábola se abre hacia abajo y su vértice es el punto más alto.

La parábola $y = 3x^2 - x + 2$ se abre hacia arriba y la parábola $y = -x^2 + 5$ se abre hacia abajo.
:::

:::teorema{#vertice-e-asse titolo="Vértice y eje de la parábola"}
El vértice $V$ de la parábola $y = ax^2 + bx + c$ tiene abscisa
$$
x_V = -\frac{b}{2a},
$$
y el eje es la recta vertical $x = -\dfrac{b}{2a}$. Para hallar la ordenada $y_V$ del vértice se sustituye $x_V$ en la ecuación. Para $y = x^2 - 4x + 3$ obtenemos $x_V = -\dfrac{-4}{2 \cdot 1} = 2$ y $y_V = 2^2 - 4 \cdot 2 + 3 = -1$, así que el vértice es $V(2; -1)$ y el eje es la recta $x = 2$.

La fórmula se deduce de la simetría. Los puntos de la parábola con ordenada $c$ cumplen $ax^2 + bx = 0$, es decir, $x(ax + b) = 0$. Sus abscisas son $0$ y $-\dfrac{b}{a}$. El eje pasa por el punto medio entre ellos, así que su abscisa es $-\dfrac{b}{2a}$.

La ordenada del vértice es el valor mínimo de $y$ si $a > 0$ y el máximo si $a < 0$. Si los ingresos de una empresa en euros son $R = -x^2 + 40x$, donde $x$ es el precio de venta en euros, el máximo se alcanza para $x = -\dfrac{40}{2 \cdot (-1)} = 20$ y asciende a $-20^2 + 40 \cdot 20 = 400$ euros.
:::

:::teorema{#intersezioni-con-gli-assi titolo="Intersecciones de la parábola con los ejes"}
La parábola $y = ax^2 + bx + c$ corta al eje $y$ en el punto $(0; c)$, que se obtiene haciendo $x = 0$.

Las intersecciones con el eje $x$ se obtienen tomando $y = 0$ y resolviendo la ecuación de segundo grado $ax^2 + bx + c = 0$. El número de soluciones depende del **discriminante** $\Delta = b^2 - 4ac$, estudiado en el capítulo sobre ecuaciones. La letra $\Delta$ se lee «delta».

- Si $\Delta > 0$, la parábola corta al eje $x$ en dos puntos.
- Si $\Delta = 0$, la parábola y el eje $x$ solo tienen en común el vértice.
- Si $\Delta < 0$, la parábola no corta al eje $x$.

Para $y = x^2 - 4x + 3$, la intersección con el eje $y$ es $(0; 3)$. La ecuación $x^2 - 4x + 3 = 0$ tiene discriminante $16 - 12 = 4$ y soluciones $x = 1$ y $x = 3$, por lo que las intersecciones con el eje $x$ son $(1; 0)$ y $(3; 0)$.
:::

::grafico{f="x^2-4*x+3" xmin=-1 xmax=5 ymin=-2 ymax=6 asintoti="x=2" punti="2,-1;1,0;3,0;0,3" etichette="2.15,-1.5,V" titolo="La parábola $y = x^2 - 4x + 3$ tiene vértice $V(2; -1)$ y eje $x = 2$ (línea discontinua). Corta a los ejes en los puntos $(1; 0)$, $(3; 0)$ y $(0; 3)$"}

:::teorema{#parabola-e-retta titolo="Intersecciones entre una parábola y una recta"}
Los puntos comunes a la parábola $y = ax^2 + bx + c$ y a la recta $y = mx + q$ se encuentran igualando los segundos miembros de las dos ecuaciones. Se obtiene una ecuación de segundo grado en la incógnita $x$, y su discriminante $\Delta$ establece la posición de la recta.

- Si $\Delta > 0$, la recta es **secante** y corta la parábola en dos puntos.
- Si $\Delta = 0$, la recta es **tangente** y tiene un único punto en común con la parábola.
- Si $\Delta < 0$, la recta es exterior y no tiene puntos en común con la parábola.

Para la parábola $y = x^2$ y la recta $y = x + 2$ se obtiene $x^2 = x + 2$, es decir $x^2 - x - 2 = 0$. El discriminante es $1 + 8 = 9$ y las soluciones son $x = -1$ y $x = 2$. Las ordenadas se calculan a partir de la ecuación de la recta, por lo que los puntos comunes son $(-1; 1)$ y $(2; 4)$.

Para la misma parábola y la recta $y = 2x - 1$ se obtiene $x^2 - 2x + 1 = 0$, es decir $(x - 1)^2 = 0$. El discriminante es nulo y la única solución es $x = 1$, por lo que la recta es tangente a la parábola en el punto $(1; 1)$.
:::

::grafico{f="x^2;x+2;2*x-1" xmin=-3 xmax=4 ymin=-2 ymax=8 punti="-1,1;2,4;1,1" titolo="La recta $y = x + 2$ corta la parábola $y = x^2$ en $(-1; 1)$ y $(2; 4)$. La recta $y = 2x - 1$ es tangente a la parábola en $(1; 1)$"}

## Circunferencia

:::definizione{#circonferenza titolo="Ecuación de la circunferencia"}
La **circunferencia** de centro $C$ y radio $r$ es el conjunto de los puntos del plano que están a distancia $r$ de $C$. El punto $P(x; y)$ está a distancia $3$ del punto $C(2; 1)$ cuando $\sqrt{(x - 2)^2 + (y - 1)^2} = 3$. Elevando ambos miembros al cuadrado se obtiene la ecuación de la circunferencia de centro $(2; 1)$ y radio $3$.
$$
(x - 2)^2 + (y - 1)^2 = 9.
$$
En general, la circunferencia de centro $C(x_C; y_C)$ y radio $r > 0$ tiene ecuación
$$
(x - x_C)^2 + (y - y_C)^2 = r^2.
$$
Si el centro es el origen, la ecuación se convierte en $x^2 + y^2 = r^2$.

El primer miembro es el cuadrado de la distancia de $(x; y)$ al centro. Al compararlo con $r^2$ se determina la posición del punto. El punto $(5; 1)$ pertenece a la circunferencia del ejemplo porque $(5 - 2)^2 + (1 - 1)^2 = 9$. El punto $(3; 2)$ es interior porque $1 + 1 = 2$ es menor que $9$. El punto $(6; 3)$ es exterior porque $16 + 4 = 20$ es mayor que $9$.
:::

:::teorema{#centro-e-raggio titolo="Centro y radio a partir de la ecuación desarrollada"}
Al desarrollar los cuadrados, la ecuación de la circunferencia adopta la forma
$$
x^2 + y^2 + ax + by + c = 0.
$$
Los términos $x^2$ y $y^2$ tienen el mismo coeficiente y no aparece el producto $xy$. El centro y el radio se obtienen mediante las fórmulas
$$
C\left(-\frac{a}{2};\ -\frac{b}{2}\right), \qquad r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c}.
$$
Para $x^2 + y^2 - 4x - 2y - 4 = 0$ se tiene $a = -4$, $b = -2$ y $c = -4$. El centro es $C(2; 1)$ y el radio es $r = \sqrt{4 + 1 + 4} = 3$.

Las fórmulas se obtienen al **completar el cuadrado** dos veces. A los términos $x^2 - 4x$ se suma $4$ para obtener $(x - 2)^2$ y a los términos $y^2 - 2y$ se suma $1$ para obtener $(y - 1)^2$. Se suman las mismas cantidades al segundo miembro.
$$
\begin{aligned}
x^2 - 4x + y^2 - 2y &= 4\\[6pt]
\left(x^2 - 4x + 4\right) + \left(y^2 - 2y + 1\right) &= 4 + 4 + 1\\[6pt]
(x - 2)^2 + (y - 1)^2 &= 9
\end{aligned}
$$
Si $x^2$ e $y^2$ tienen un mismo coeficiente distinto de $1$, primero se dividen todos los términos entre ese coeficiente.
:::

:::attenzione
Una ecuación de la forma $x^2 + y^2 + ax + by + c = 0$ solo representa una circunferencia si $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$. Para $x^2 + y^2 + 2x + 5 = 0$, esta cantidad vale $1 + 0 - 5 = -4$. La ecuación equivale a $(x + 1)^2 + y^2 = -4$ y ningún punto real la satisface, porque una suma de cuadrados no puede ser negativa.
:::

:::teorema{#retta-e-circonferenza titolo="Posición de una recta respecto de una circunferencia"}
Para determinar la posición de una recta respecto de una circunferencia de centro $C$ y radio $r$, se compara $r$ con la distancia $d$ del centro a la recta.

- Si $d < r$, la recta es **secante** y corta la circunferencia en dos puntos.
- Si $d = r$, la recta es **tangente** y tiene un único punto en común con la circunferencia.
- Si $d > r$, la recta es exterior y no tiene puntos en común con la circunferencia.

La circunferencia $x^2 + y^2 = 4$ tiene centro en el origen y radio $2$. La distancia del origen a la recta $3x + 4y + c = 0$ es $\dfrac{|c|}{5}$. La recta $3x + 4y - 5 = 0$ es secante porque $d = 1$. La recta $3x + 4y - 10 = 0$ es tangente porque $d = 2$. La recta $3x + 4y - 15 = 0$ es exterior porque $d = 3$.
:::

::grafico{f="(5-3*x)/4;(10-3*x)/4;(15-3*x)/4" curve="2*cos(t),2*sin(t),0,6.2832" legenda="3x + 4y - 5 = 0;3x + 4y - 10 = 0;3x + 4y - 15 = 0" uguale=1 xmin=-5 xmax=7 ymin=-5 ymax=6 punti="1.2,1.6" titolo="La circunferencia $x^2 + y^2 = 4$ y las rectas $3x + 4y - 5 = 0$ (secante), $3x + 4y - 10 = 0$ (tangente) y $3x + 4y - 15 = 0$ (exterior)"}

:::teorema{#tangente-in-un-punto titolo="Recta tangente en un punto de la circunferencia"}
La tangente a una circunferencia en un punto $P$ es perpendicular al radio que une el centro con $P$. Cuando ambas pendientes están definidas, la de la tangente es el opuesto del recíproco de la del radio.

La circunferencia $(x - 1)^2 + (y - 1)^2 = 5$ tiene centro $C(1; 1)$ y pasa por $P(3; 2)$ porque $4 + 1 = 5$. El radio $CP$ tiene pendiente $\dfrac{2 - 1}{3 - 1} = \dfrac{1}{2}$. Por tanto, la tangente tiene pendiente $-2$ y pasa por $P$.
$$
y - 2 = -2(x - 3), \qquad \text{es decir} \qquad y = -2x + 8.
$$
:::

## Elipse e hipérbola

:::definizione{#ellisse titolo="Elipse en forma canónica"}
La **elipse** en forma canónica es la curva de ecuación
$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a > 0,\ b > 0.
$$
Es una curva cerrada y simétrica respecto de ambos ejes cartesianos. Al hacer $y = 0$ se obtiene $x^2 = a^2$, de modo que la elipse corta al eje $x$ en $(-a; 0)$ y $(a; 0)$. Al hacer $x = 0$ se obtiene $y^2 = b^2$, de modo que corta al eje $y$ en $(0; -b)$ y $(0; b)$. Estos cuatro puntos son los **vértices** y los números $a$ y $b$ son las longitudes de los **semiejes**.

Para la elipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$ se tiene $a = 5$ y $b = 3$, de modo que sus vértices son $(\pm 5; 0)$ y $(0; \pm 3)$. El símbolo $\pm$ se lee «más o menos». La ecuación $9x^2 + 25y^2 = 225$ se lleva a la forma canónica dividiendo ambos miembros entre $225$ y representa la misma elipse. Si $a = b$, la ecuación queda $x^2 + y^2 = a^2$ y representa una circunferencia de radio $a$.
:::

::grafico{curve="5*cos(t),3*sin(t),0,6.2832" legenda=0 uguale=1 xmin=-8 xmax=8 ymin=-6 ymax=6 punti="5,0;-5,0;0,3;0,-3" titolo="La elipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$ tiene vértices en $(\pm 5; 0)$ y $(0; \pm 3)$. El semieje sobre el eje $x$ mide $5$ y el semieje sobre el eje $y$ mide $3$"}

:::definizione{#iperbole titolo="Hipérbola en forma canónica"}
Cambiando un signo en la ecuación de la elipse se obtiene la hipérbola en forma canónica:
$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad a > 0,\ b > 0.
$$
La curva consta de dos partes separadas llamadas ramas. Al hacer $y = 0$ se obtiene $x^2 = a^2$, de modo que los vértices son $(-a; 0)$ y $(a; 0)$. Al hacer $x = 0$ se obtiene $-\dfrac{y^2}{b^2} = 1$, que no tiene soluciones reales. Por tanto, la hipérbola no corta al eje $y$.

Las asíntotas de la hipérbola son las dos rectas
$$
y = \frac{b}{a}\,x, \qquad y = -\frac{b}{a}\,x.
$$
Una asíntota es una recta a la que la curva se aproxima cada vez más al alejarse del origen. Para valores de $x$ grandes en valor absoluto, el término $1$ es despreciable frente a los otros dos. La ecuación se aproxima a $\dfrac{x^2}{a^2} = \dfrac{y^2}{b^2}$, es decir, $y = \pm\dfrac{b}{a}x$. La hipérbola $\dfrac{x^2}{25} - \dfrac{y^2}{9} = 1$ tiene vértices $(\pm 5; 0)$ y asíntotas $y = \pm\dfrac{3}{5}x$.
:::

::grafico{curve="5/cos(t),3*tan(t),-1.04,4.18" legenda=0 uguale=1 xmin=-10 xmax=10 ymin=-6 ymax=6 segmenti="-10,-6,10,6;-10,6,10,-6" punti="5,0;-5,0" titolo="Hipérbola $\dfrac{x^2}{25} - \dfrac{y^2}{9} = 1$ con vértices $(\pm 5; 0)$ y asíntotas $y = \pm\dfrac{3}{5}x$, representadas con líneas discontinuas"}

:::definizione{#iperbole-equilatera titolo="Hipérbola equilátera referida a sus asíntotas"}
La curva de ecuación
$$
xy = k, \qquad k \neq 0,
$$
representa una hipérbola cuyas asíntotas son los ejes cartesianos. Se llama **hipérbola equilátera** referida a sus asíntotas. Despejando $y$ se obtiene $y = \dfrac{k}{x}$, con $x \neq 0$. Si $k > 0$, las dos coordenadas tienen el mismo signo y las ramas se encuentran en el primer y el tercer cuadrante. Si $k < 0$, las ramas se encuentran en el segundo y el cuarto cuadrante.

Esta curva representa dos magnitudes **inversamente proporcionales** cuyo producto es constante. Si el gasto se fija en $120$ euros, el precio unitario $x$ y la cantidad comprada $y$ cumplen $xy = 120$. A un precio de $4$ euros se compran $30$ unidades y a un precio de $8$ euros se compran $15$. Cuando el precio se duplica, la cantidad se reduce a la mitad.
:::

## Cómo identificar una curva a partir de su ecuación

:::definizione{#luogo-geometrico titolo="Lugar geométrico"}
Un **lugar geométrico** es el conjunto de todos los puntos del plano que cumplen una propiedad dada. La circunferencia es el lugar geométrico de los puntos que están a distancia $r$ del centro. En el plano cartesiano esta propiedad se expresa mediante una ecuación en las incógnitas $x$ y $y$.

Para hallar el lugar geométrico de los puntos $P(x; y)$ que equidistan de $A(0; 0)$ y $B(4; 0)$, igualamos los cuadrados de ambas distancias.
$$
x^2 + y^2 = (x - 4)^2 + y^2.
$$
Al desarrollar el cuadrado se obtiene $0 = -8x + 16$, es decir, $x = 2$. El lugar geométrico es una recta vertical llamada **mediatriz** del segmento $AB$. Es la recta perpendicular al segmento en su punto medio $(2; 0)$.
:::

:::teorema{#riconoscere-la-curva titolo="De la ecuación a la curva"}
La forma de la ecuación indica el tipo de curva.

| Ecuación | Curva | Datos que se deducen |
|---|---|---|
| $ax + by + c = 0$ | recta | pendiente $-\dfrac{a}{b}$, si $b \neq 0$ |
| $y = ax^2 + bx + c$ | parábola con eje vertical | concavidad, vértice |
| $x^2 + y^2 + ax + by + c = 0$ | circunferencia, si el radio existe | centro, radio |
| $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ | elipse | semiejes, vértices |
| $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ | hipérbola | vértices, asíntotas |
| $xy = k$ | hipérbola equilátera | asíntotas $x = 0$ y $y = 0$ |

Una ecuación de primer grado en $x$ e $y$ representa una recta. Si aparece el término $x^2$ y la variable $y$ es de primer grado, se obtiene una parábola de eje vertical. Una ecuación de la forma $px^2 + qy^2 = s$, con $s > 0$, se lleva a la forma canónica dividiendo entre $s$. La curva depende de los coeficientes $p$ y $q$.

- Si $p$ y $q$ son positivos e iguales, la curva es una circunferencia con centro en el origen.
- Si $p$ y $q$ son positivos y diferentes, la curva es una elipse.
- Si $p$ y $q$ tienen signos opuestos, la curva es una hipérbola.
:::

:::esempio{titolo="Comparación de cuatro ecuaciones"}
- La ecuación $x^2 + y^2 = 9$ representa una circunferencia con centro en el origen y radio $3$.
- La ecuación $4x^2 + y^2 = 16$ se convierte en $\dfrac{x^2}{4} + \dfrac{y^2}{16} = 1$ dividiendo por $16$, por lo que representa una elipse con semieje $2$ en el eje $x$ y semieje $4$ en el eje $y$.
- La ecuación $x^2 - y^2 = 9$ se convierte en $\dfrac{x^2}{9} - \dfrac{y^2}{9} = 1$, por lo que representa una hipérbola con vértices $(\pm 3; 0)$ y asíntotas $y = \pm x$.
- La ecuación $x^2 - y - 9 = 0$ se convierte en $y = x^2 - 9$, por lo que representa una parábola con la concavidad hacia arriba y el vértice $(0; -9)$.
:::

## Métodos rápidos para preguntas de opción múltiple

:::esempio{titolo="Comprobación de las respuestas por sustitución"}
Si las opciones son ecuaciones y se conocen puntos de la curva, se prueban sus coordenadas en cada ecuación. Por dos puntos distintos pasa una única recta. Para $(1; 3)$ y $(3; 7)$ buscamos la ecuación que satisfagan ambos. La ecuación $y = 2x + 1$ cumple esta condición porque $2 \cdot 1 + 1 = 3$ y $2 \cdot 3 + 1 = 7$.
:::

:::esempio{titolo="Ternas pitagóricas en el cálculo de distancias"}
Al calcular una distancia, los desplazamientos horizontal y vertical y la propia distancia forman a menudo una terna pitagórica de números enteros. Las más frecuentes son $3, 4, 5$, $5, 12, 13$ y $8, 15, 17$, junto con múltiplos como $6, 8, 10$. Entre $A(2; -1)$ y $B(7; 11)$ los desplazamientos son $5$ y $12$, de modo que la distancia es $13$.
:::

:::esempio{titolo="Pendiente a partir de la ecuación implícita"}
La recta $ax + by + c = 0$ tiene pendiente $-\dfrac{a}{b}$. Para $4x - 6y + 1 = 0$ se obtiene $\dfrac{4}{6} = \dfrac{2}{3}$. Una recta paralela tiene los mismos coeficientes de $x$ e $y$, o bien coeficientes proporcionales. Así, $2x - 3y + 7 = 0$ es paralela a la anterior. Para obtener una perpendicular se intercambian ambos coeficientes y se cambia el signo de uno de ellos. La recta $3x + 2y - 5 = 0$ tiene pendiente $-\dfrac{3}{2}$ y se cumple $\dfrac{2}{3} \cdot \left(-\dfrac{3}{2}\right) = -1$.
:::

:::esempio{titolo="Vértice a partir de las intersecciones con el eje x"}
Si una parábola corta al eje $x$ en dos puntos, la abscisa del vértice es la media de sus abscisas. La parábola $y = (x - 1)(x - 7)$ corta al eje $x$ para $x = 1$ y $x = 7$, por lo que $x_V = \dfrac{1 + 7}{2} = 4$ y $y_V = (4 - 1)(4 - 7) = -9$.
:::

:::esempio{titolo="Área de un triángulo a partir de las coordenadas"}
El área del triángulo de vértices $(x_1; y_1)$, $(x_2; y_2)$ y $(x_3; y_3)$ es
$$
\frac{1}{2}\,\bigl|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\bigr|.
$$
La fórmula se deduce expresando la base y la altura en función de las coordenadas. Para $A(0; 1)$, $B(4; 4)$ y $C(3; -2)$ se obtiene $\dfrac{1}{2}\,|0 \cdot 6 + 4 \cdot (-3) + 3 \cdot (-3)| = \dfrac{21}{2}$.
:::
