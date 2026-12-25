---
titolo: "Geometría analítica e introducción a la trigonometría"
sommario: "Cómo hallar distancias y puntos medios en el plano cartesiano, escribir y comparar ecuaciones de rectas, circunferencias y parábolas y utilizar el seno, el coseno y la tangente en la circunferencia unidad y en triángulos rectángulos."
---

## El plano cartesiano

:::definizione{#piano-cartesiano titolo="El plano cartesiano y las coordenadas"}
Un **plano cartesiano** tiene dos ejes dirigidos perpendiculares, un eje horizontal de $x$ y un eje vertical de $y$, que se encuentran en el origen $O$ y usan la misma unidad de longitud. Cada punto $P$ en el plano corresponde a un par ordenado de números $(x;y)$, sus **coordenadas**. La coordenada horizontal $x$ da la posición de la proyección de $P$ sobre el eje $x$, y la coordenada vertical $y$ da la posición de su proyección sobre el eje $y$. Los ejes dividen el plano en cuatro cuadrantes, numerados en sentido antihorario comenzando en la parte superior derecha. El punto $(-3;2)$ se encuentra en el segundo cuadrante porque su coordenada horizontal es negativa y su coordenada vertical es positiva. Los puntos en el eje $x$ tienen una coordenada vertical $0$, y los puntos en el eje $y$ tienen una coordenada horizontal $0$.
:::

:::teorema{#distanza-due-punti titolo="Distancia entre dos puntos"}
La distancia entre los puntos $A(x_A;y_A)$ y $B(x_B;y_B)$ es
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} .
$$
La fórmula se deriva del teorema de Pitágoras. El segmento $AB$ es la hipotenusa de un triángulo rectángulo cuyos catetos son paralelas a los ejes y tienen longitudes $|x_B - x_A|$ y $|y_B - y_A|$. Para $A(1;1)$ y $B(4;5)$, los catetos tienen longitudes $3$ y $4$, de modo que
$$
\overline{AB} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5 .
$$
El orden de los dos puntos no importa porque las diferencias están al cuadrado.

::grafico{punti="1,1,pieno,A;4,5,pieno,B" linee="1,1 4,5" segmenti="1,1,4,1;4,1,4,5" etichette="2.5,0.55,3;4.35,3,4" xmin=-1 xmax=6 ymin=-1 ymax=6 uguale=1 titolo="La distancia entre $A(1;1)$ y $B(4;5)$ es la longitud de la hipotenusa de un triángulo rectángulo con catetos $3$ y $4$, por lo que es igual a $5$."}

:::

:::teorema{#punto-medio titolo="Punto medio de un segmento"}
Las coordenadas del punto medio $M$ del segmento con los extremos $A(x_A;y_A)$ y $B(x_B;y_B)$ son los promedios de las coordenadas de punto final correspondientes:
$$
M\left( \frac{x_A + x_B}{2} ; \frac{y_A + y_B}{2} \right) .
$$
El punto medio entre dos números en la recta numérica es su promedio. El mismo principio se aplica por separado en cada eje. Para $A(-2;3)$ y $B(6;-1)$, el resultado es $M\left( \dfrac{-2 + 6}{2} ; \dfrac{3 - 1}{2} \right) = (2;1)$. La fórmula también funciona al revés. Dados $A$ y $M$, el otro punto final es $B(2x_M - x_A;\, 2y_M - y_A)$.
:::

## Rectas

:::definizione{#retta-esplicita titolo="Ecuación explícita de una recta"}
Cada recta que no es paralela al eje $y$ tiene una ecuación de la forma
$$
y = mx + q ,
$$
llamada **forma explícita de la ecuación de la recta**. El número $q$ es la **ordenada en el origen**, es decir, la coordenada vertical del punto en el que la recta corta al eje $y$, ya que para $x = 0$ se tiene $y = q$. La recta $y = 2x - 1$ cruza el eje $y$ en $(0;-1)$. Las rectas paralelas a los ejes tienen ecuaciones más simples. La ecuación $y = k$ describe la recta horizontal de puntos con la coordenada vertical $k$, y $x = k$ describe la recta vertical de puntos con la coordenada horizontal $k$.
:::

:::definizione{#coefficiente-angolare titolo="Pendiente"}
El número $m$ de la ecuación en forma explícita es la **pendiente**. Mide lo empinada que está la recta dando el cambio en $y$ cuando $x$ aumenta en $1$. Dados dos puntos distintos $(x_1;y_1)$ y $(x_2;y_2)$ en la recta, con $x_1 \neq x_2$,
$$
m = \frac{y_2 - y_1}{x_2 - x_1} .
$$
La recta $y = 2x - 1$ contiene los puntos $(1;1)$ y $(3;5)$, y de hecho $m = \dfrac{5 - 1}{3 - 1} = 2$.

- Si es $m > 0$, la recta se eleva de izquierda a derecha.
- Si es $m < 0$, la recta cae de izquierda a derecha.
- Si es $m = 0$, la recta es horizontal.

::grafico{f="2*x-1" punti="1,1,pieno;3,5,pieno" segmenti="1,1,3,1;3,1,3,5" etichette="2,0.5,Δx = 2;3.9,3,Δy = 4" xmin=-2 xmax=5 ymin=-3 ymax=7 titolo="En la recta $y = 2x - 1$, cuando $x$ aumenta en $2$, $y$ aumenta en $4$, por lo que la pendiente es $m = \dfrac{4}{2} = 2$"}

:::

:::definizione{#retta-implicita titolo="Forma general de la ecuación de una recta"}
Cada recta tiene una ecuación de la forma
$$
ax + by + c = 0 ,
$$
con $a$ y $b$ no ambos cero, llamado la **forma general**. Esta forma incluye rectas verticales, que ocurren cuando $b = 0$. Si $b \neq 0$, al despejar $y$ se obtiene la forma explícita de la ecuación de la recta, de modo que la pendiente es $m = -\dfrac{a}{b}$. La recta $3x - 6y + 12 = 0$ puede escribirse como $y = \dfrac{1}{2}x + 2$, y de hecho $-\dfrac{a}{b} = -\dfrac{3}{-6} = \dfrac{1}{2}$.
:::

:::teorema{#retta-per-due-punti titolo="La recta que pasa por dos puntos"}
Exactamente una recta pasa por dos puntos distintos. Si $A(x_A;y_A)$ y $B(x_B;y_B)$ tienen diferentes coordenadas horizontales, primero calcule la pendiente $m = \dfrac{y_B - y_A}{x_B - x_A}$ y luego escriba la ecuación de la recta que pasa por $A$ con esa pendiente:
$$
y - y_A = m\,(x - x_A) .
$$
La ecuación $y - y_A = m(x - x_A)$ describe la recta de pendiente $m$ a $A$ porque es una ecuación de primer grado y las coordenadas de $A$ la satisfacen. En el caso de $A(2;1)$ y $B(4;7)$, se deduce que $m = \dfrac{7 - 1}{4 - 2} = 3$, y, por tanto, $y - 1 = 3(x - 2)$, o $y = 3x - 5$. Como comprobación, la sustitución $x = 4$ da $y = 7$, la coordenada vertical de $B$.
:::

:::osservazione{#appartenenza-retta titolo="Comprobar si un punto pertenece a una recta"}
Un punto se encuentra en una recta si y solo si sus coordenadas satisfacen la ecuación de la recta. El punto $P(2;1)$ se encuentra en la recta $3x - y - 5 = 0$ porque $3 \cdot 2 - 1 - 5 = 0$. El punto $Q(1;1)$ no lo hace porque $3 \cdot 1 - 1 - 5 = -3 \neq 0$. En un cuestionario, esta comprobación toma solo unos segundos y descarta ecuaciones cuyas rectas no pasan por un punto dado.
:::

## Rectas paralelas y perpendiculares y sus intersecciones

:::teorema{#rette-parallele-perpendicolari titolo="Rectas paralelas y perpendiculares"}
Sea $y = m_1 x + q_1$ y $y = m_2 x + q_2$ dos rectas no verticales.

- Las rectas son **paralelas** si y solo si $m_1 = m_2$.
- Las rectas son **perpendiculares** si y solo si $m_1 \cdot m_2 = -1$ o, de forma equivalente, $m_2 = -\dfrac{1}{m_1}$.

Las rectas paralelas tienen la misma pendiente. Para ver la condición de perpendicularidad, use un triángulo rectángulo que represente un cambio horizontal de $1$ y un cambio vertical de $m_1$. Girelo en sentido antihorario a través de un ángulo recto. El cambio horizontal se convierte en $-m_1$ y el cambio vertical se convierte en $1$, y, por tanto, la pendiente se convierte en $-\dfrac{1}{m_1}$. Las rectas $y = 2x + 1$ y $y = 2x - 3$ son paralelas, mientras que $y = -\dfrac{1}{2}x + 1$ es perpendicular a ambas porque $2 \cdot \left( -\dfrac{1}{2} \right) = -1$.

::grafico{f="2*x+1;2*x-3;-0.5*x+1" legenda="y = 2x + 1;y = 2x - 3;y = -\dfrac{1}{2}x + 1" xmin=-4 xmax=5 ymin=-4 ymax=5 uguale=1 titolo="Las rectas $y = 2x + 1$ y $y = 2x - 3$ son paralelas, y la recta $y = -\dfrac{1}{2}x + 1$ es perpendicular a ambas."}

:::

:::esempio{titolo="Rectas paralelas y perpendiculares que pasan por un punto dado"}
La recta paralela a $y = 3x + 2$ a $P(1;-1)$ tiene pendiente $3$, y, por tanto, su ecuación es $y + 1 = 3(x - 1)$, o $y = 3x - 4$. La recta perpendicular a $y = 3x + 2$ a través del mismo punto tiene pendiente $-\dfrac{1}{3}$, y, por tanto, su ecuación es
$$
y + 1 = -\frac{1}{3}(x - 1)
\iff
y = -\frac{1}{3}x - \frac{2}{3} .
$$
:::

:::teorema{#intersezione-rette titolo="Intersección de dos rectas"}
Las coordenadas de un punto común a dos rectas satisfacen ambas ecuaciones. Por tanto, los encontramos resolviendo el sistema que consiste en esas dos ecuaciones. Para las rectas $y = 2x + 1$ y $x + y = 7$, se obtiene
$$
\begin{cases}
y = 2x + 1 \\
x + y = 7
\end{cases}
\iff
\begin{cases}
y = 2x + 1 \\
x + 2x + 1 = 7
\end{cases}
\iff
\begin{cases}
x = 2 \\
y = 5
\end{cases}
$$
Las rectas se encuentran en $(2;5)$. Si las rectas son paralelas y distintas, el sistema no tiene soluciones. Si coinciden, tiene infinitamente muchos. Para los métodos de resolución de sistemas, véase el capítulo sobre ecuaciones, inecuaciones y sistemas.
:::

:::esempio{titolo="Punto de equilibrio entre ingresos y costes"}
Una empresa vende un producto por $15$ euros por unidad. Sus costes consisten en $200$ euros en costes fijos más $10$ euros por cada unidad producida. Para $q$ unidades, los ingresos son $R = 15q$ y el coste es $C = 10q + 200$. Son dos rectas en un gráfico con $q$ en el eje horizontal y euros en el eje vertical. El **punto de equilibrio** es su intersección. La resolución $15q = 10q + 200$ da $q = 40$, donde los ingresos y el coste son de $600$ euros. Para $q > 40$, la recta de ingresos se encuentra por encima de la recta de coste, y, por tanto, la empresa obtiene ganancias.

::grafico{f="15*x+0*sqrt(x);10*x+200+0*sqrt(x)" punti="40,600,pieno" segmenti="40,0,40,600" nomi="q,€" legenda="R = 15q;C = 10q + 200" xmin=-10 xmax=90 ymin=-100 ymax=900 titolo="Las rectas de ingresos y costes se cruzan en el punto de equilibrio $(40;600)$"}

:::

## Circunferencias

:::definizione{#equazione-circonferenza titolo="Ecuación de una circunferencia"}
La **circunferencia** de centro $C(\alpha;\beta)$ y radio $r > 0$ es el conjunto de los puntos del plano que distan $r$ de $C$. Por la fórmula de la distancia, un punto $(x;y)$ se encuentra en la circunferencia si y solo si
$$
(x - \alpha)^2 + (y - \beta)^2 = r^2 .
$$
Expandir los cuadrados da la forma
$$
x^2 + y^2 + ax + by + c = 0 ,
\qquad
a = -2\alpha, \quad b = -2\beta, \quad c = \alpha^2 + \beta^2 - r^2 .
$$
La circunferencia de centro $(2;1)$ y radio $3$ tiene la ecuación $(x - 2)^2 + (y - 1)^2 = 9$, u $x^2 + y^2 - 4x - 2y - 4 = 0$. La circunferencia centrada en el origen con radio $r$ tiene la ecuación $x^2 + y^2 = r^2$.
:::

:::teorema{#centro-raggio titolo="Cálculo del centro y del radio a partir de la ecuación"}
Dada la ecuación $x^2 + y^2 + ax + by + c = 0$, el centro y el radio son
$$
C\left( -\frac{a}{2} ; -\frac{b}{2} \right),
\qquad
r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c} ,
$$
siempre que la expresión bajo la raíz cuadrada sea positiva. Estas fórmulas siguen resolviendo las relaciones entre $a$, $b$, $c$ y $\alpha$, $\beta$, $r$ a la inversa. Para $x^2 + y^2 - 4x - 2y - 4 = 0$, se deduce que $a = -4$ y $b = -2$, y, por tanto, el centro es $(2;1)$ y el radio es $\sqrt{4 + 1 + 4} = 3$. Como el término independiente es $-4$, *sumamos* $4$ dentro de la raíz cuadrada.

::grafico{curve="2+3*cos(t),1+3*sin(t),0,6.29" punti="2,1,pieno,C" segmenti="2,1,5,1" etichette="3.5,1.35,r = 3" legenda="0" xmin=-3 xmax=7 ymin=-3 ymax=5 uguale=1 titolo="La circunferencia $x^2 + y^2 - 4x - 2y - 4 = 0$ tiene centro $C(2;1)$ y radio $3$."}

:::

:::attenzione
Una ecuación de la forma $x^2 + y^2 + ax + by + c = 0$ representa una circunferencia solo si $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$. La ecuación $x^2 + y^2 - 2x + 4y + 10 = 0$ da $1 + 4 - 10 = -5 < 0$, y, por tanto, ningún punto en el plano lo satisface. Además, los coeficientes de $x^2$ y $y^2$ deben ser iguales. Por tanto, la ecuación $x^2 + 2y^2 = 4$ no representa una circunferencia.
:::

:::osservazione{#appartenenza-circonferenza titolo="Posición de un punto respecto de una circunferencia"}
Un punto $P$ se encuentra en la circunferencia si sus coordenadas satisfacen la ecuación. Si no lo hacen, compara la distancia desde el $P$ hasta el centro con el radio. El punto es **interior** si la distancia es menor que $r$ y **exterior** si es mayor. Para una ecuación en la forma $x^2 + y^2 + ax + by + c = 0$, sustitúyase las coordenadas en el lado izquierdo. El resultado es negativo para los puntos dentro de la circunferencia y positivo para los puntos fuera. Para $x^2 + y^2 - 4x - 2y - 4 = 0$, el punto $(5;1)$ da $25 + 1 - 20 - 2 - 4 = 0$ y se encuentra en la circunferencia. El punto $(4;3)$ da $16 + 9 - 16 - 6 - 4 = -1 < 0$ y está dentro.
:::

:::teorema{#retta-circonferenza titolo="Posición de una recta respecto de una circunferencia"}
Sea $d$ la distancia desde el centro a la recta y $r$ el radio.

- Si es $d < r$, la recta es una **secante** y se encuentra con la circunferencia en dos puntos.
- Si es $d = r$, la recta es una **tangente** y tiene exactamente un punto en común con la circunferencia.
- Si $d > r$, la recta es **exterior a la circunferencia** y no tiene ningún punto en común con ella.

La distancia desde el punto $(x_0;y_0)$ a la recta $ax + by + c = 0$ es $d = \dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$. Para la circunferencia $x^2 + y^2 = 25$ y la recta $3x + 4y - 25 = 0$, se sigue que $d = \dfrac{|-25|}{\sqrt{9 + 16}} = 5 = r$, y, por tanto, la recta es tangente. Alternativamente, sustituya la expresión $y$ de la recta en la ecuación de la circunferencia. La ecuación cuadrática resultante tiene dos soluciones, una solución o ninguna solución, dependiendo de si la recta es secante, tangente o fuera de la circunferencia.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" f="1+0*x;2+0*x;3+0*x" legenda="y = 1;y = 2;y = 3" punti="0,0,pieno,O" xmin=-4 xmax=4 ymin=-3 ymax=4 uguale=1 titolo="Para la circunferencia $x^2 + y^2 = 4$, la recta $y = 1$ es secante, $y = 2$ es tangente y $y = 3$ es exterior a la circunferencia."}

:::

:::esempio{titolo="Intersecciones de una recta y una circunferencia"}
Para encontrar los puntos comunes de la circunferencia $x^2 + y^2 = 4$ y la recta $y = x + 2$, sustitúyase $y$ en la primera ecuación:
$$
x^2 + (x + 2)^2 = 4
\iff
2x^2 + 4x = 0
\iff
2x\,(x + 2) = 0 .
$$
Las soluciones son $x = 0$ y $x = -2$, y, por tanto, la recta es una secante y los puntos comunes son $(0;2)$ y $(-2;0)$.
:::

## Parábolas

:::definizione{#parabola titolo="Una parábola con un eje vertical"}
El gráfico de $y = ax^2 + bx + c$, con $a \neq 0$, es una **parábola** cuyo eje es paralelo al eje $y$. El signo de $a$ determina su **concavidad**.

- Si $a > 0$, la parábola se abre hacia arriba y su vértice es su punto más bajo.
- Si es $a < 0$, la parábola se abre hacia abajo y su vértice es su punto más alto.

Cuanto mayor es $|a|$, más estrecha es la parábola. El término independiente $c$ es la coordenada vertical donde la parábola cruza el eje $y$ porque en $x = 0$ sigue a $y = c$.
:::

:::teorema{#vertice-parabola titolo="Vértice y eje de una parábola"}
La parábola $y = ax^2 + bx + c$ tiene la recta $x = -\dfrac{b}{2a}$ como su eje de simetría. El vértice es el punto en este eje que se encuentra en la parábola:
$$
V\left( -\frac{b}{2a} ; -\frac{\Delta}{4a} \right),
\qquad
\Delta = b^2 - 4ac .
$$
Cuando la parábola cruza el eje $x$ en dos puntos, su eje de simetría se encuentra a medio camino entre ellos, y el promedio de las soluciones de $ax^2 + bx + c = 0$ es $\dfrac{x_1 + x_2}{2} = -\dfrac{b}{2a}$. También podemos encontrar la coordenada vertical del vértice sustituyendo su coordenada horizontal en la ecuación. Para $y = x^2 - 4x + 3$, el eje es $x = 2$ y el vértice es $(2;-1)$ porque $4 - 8 + 3 = -1$.
:::

:::teorema{#intersezioni-parabola titolo="Cortes de una parábola con los ejes"}
La parábola $y = ax^2 + bx + c$ cruza el eje $y$ en $(0;c)$. En los puntos donde se encuentra con el eje $x$, la coordenada vertical es $0$, y, por tanto, las coordenadas horizontales son las soluciones de $ax^2 + bx + c = 0$.

- Si $\Delta > 0$, la parábola cruza el eje $x$ en dos puntos.
- Si es $\Delta = 0$, la parábola es tangente al eje $x$ en su vértice.
- Si $\Delta < 0$, la parábola no cumple con el eje $x$.

Para $y = x^2 - 4x + 3$, se deduce que $\Delta = 16 - 12 = 4 > 0$, y las soluciones de $x^2 - 4x + 3 = 0$ son $1$ y $3$. La parábola pasa por $(1;0)$, $(3;0)$ y $(0;3)$. También podemos usar este gráfico para estudiar el signo del trinomio cuadrático en una inecuación cuadrática, como se discute en el capítulo sobre ecuaciones, inecuaciones y sistemas.

::grafico{f="x^2-4*x+3" punti="2,-1,pieno,V;1,0,pieno;3,0,pieno;0,3,pieno" segmenti="2,-2,2,6" legenda="y = x^2 - 4x + 3" xmin=-2 xmax=6 ymin=-2 ymax=6 uguale=1 titolo="La parábola $y = x^2 - 4x + 3$ tiene vértice $V(2;-1)$, eje $x = 2$ y puntos de corte con los ejes $(1;0)$, $(3;0)$ y $(0;3)$."}

:::

:::esempio{titolo="Intersecciones de una parábola y una recta"}
Para encontrar los puntos comunes de la parábola $y = x^2 - 4x + 3$ y la recta $y = x - 1$, establezca las dos expresiones para $y$ iguales:
$$
x^2 - 4x + 3 = x - 1
\iff
x^2 - 5x + 4 = 0
\iff
x = 1 \;\vee\; x = 4 .
$$
Usar la recta para calcular las coordenadas verticales porque su ecuación es más simple. Los puntos son $(1;0)$ y $(4;3)$. Si la ecuación resultante tuviera $\Delta = 0$, la recta sería tangente a la parábola. Con $\Delta < 0$, no habría puntos comunes.
:::

## Ángulos y circunferencia unidad

:::definizione{#radianti titolo="Medición de ángulos en grados y radianes"}
Los ángulos se pueden medir en **grados**, con un giro completo igual a $360^\circ$, o en **radianes**. Un radio es el ángulo central que subtiende un arco de igual longitud al radio. Un giro completo mide $2\pi$ radianes porque la circunferencia es $2\pi r$. Así, $180^\circ$ corresponde a $\pi$ radianes, y
$$
x_{\text{rad}} = x^\circ \cdot \frac{\pi}{180} ,
\qquad
x^\circ = x_{\text{rad}} \cdot \frac{180}{\pi} .
$$
Por ejemplo, $60^\circ = \dfrac{60\,\pi}{180} = \dfrac{\pi}{3}$ y $\dfrac{3\pi}{4} = \dfrac{3 \cdot 180^\circ}{4} = 135^\circ$. Los ángulos más comunes son $30^\circ = \dfrac{\pi}{6}$, $45^\circ = \dfrac{\pi}{4}$ y $90^\circ = \dfrac{\pi}{2}$.
:::

:::definizione{#seno-coseno titolo="Seno, coseno y tangente"}
La **circunferencia unidad** es la circunferencia de centro en el origen y radio $1$. Dibujar un ángulo $x$ en sentido antihorario desde el eje $x$ positivo. Su lado terminal se encuentra con la circunferencia en un punto $P$.

- El **coseno** de $x$, escrito $\cos x$, es la coordenada horizontal de $P$.
- El **seno** de $x$, escrito $\sin x$, es la coordenada vertical de $P$.
- La **tangente** de $x$ es $\tan x = \dfrac{\sin x}{\cos x}$. Se define cuando $\cos x \neq 0$, es decir, para $x \neq 90^\circ + k \cdot 180^\circ$ con $k$ un número entero.

Dado que $P$ se encuentra en una circunferencia de radio $1$, seno y coseno están siempre entre $-1$ y $1$. La tangente es la pendiente de la recta $OP$ porque es la coordenada vertical de $P$ dividida por su coordenada horizontal. Por ejemplo, la recta $y = x$, cuya pendiente es $m = 1$, forma con el eje $x$ un ángulo de $45^\circ$ y, en efecto, $\tan 45^\circ = 1$.

::grafico{curve="cos(t),sin(t),0,6.29" punti="0.866,0.5,pieno,P" vettori="0,0,0.866,0.5" segmenti="0.866,0,0.866,0.5" etichette="0.43,-0.15,cos x;1.12,0.25,sin x;0.3,0.06,x" legenda="0" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 titolo="En la circunferencia unidad, el punto $P$ correspondiente al ángulo $x = 30^\circ$ tiene abscisa $\cos x = \dfrac{\sqrt{3}}{2}$ y ordenada $\sin x = \dfrac{1}{2}$."}

:::

:::osservazione{#segni-quadranti titolo="Signos en los cuatro cuadrantes"}
Los signos del seno y el coseno son los signos de las coordenadas de $P$, y, por tanto, dependen del cuadrante que contiene el lado terminal del ángulo. El signo de la tangente es el signo de su cociente.

- En el primer cuadrante, $0^\circ < x < 90^\circ$, seno, coseno y tangente son positivos.
- En el segundo cuadrante, $90^\circ < x < 180^\circ$, el seno es positivo, mientras que el coseno y la tangente son negativos.
- En el tercer cuadrante, $180^\circ < x < 270^\circ$, seno y coseno son negativos, mientras que la tangente es positiva.
- En el cuarto cuadrante, $270^\circ < x < 360^\circ$, el coseno es positivo, mientras que el seno y la tangente son negativos.

El ángulo $150^\circ$ se encuentra en el segundo cuadrante, y su punto $P$ es la reflexión a través del eje $y$ del punto $30^\circ$. $\sin 150^\circ = \dfrac{1}{2}$ y $\cos 150^\circ = -\dfrac{\sqrt{3}}{2}$.
:::

## Ángulos notables e identidad pitagórica

:::teorema{#valori-notevoli titolo="Valores trigonométricos de ángulos notables"}
Para los ángulos más comunes, seno, coseno y tangente tienen los siguientes valores:
$$
\begin{array}{c|ccccc}
x & 0^\circ & 30^\circ & 45^\circ & 60^\circ & 90^\circ \\[2pt]
\hline
 & 0 & \frac{\pi}{6} & \frac{\pi}{4} & \frac{\pi}{3} & \frac{\pi}{2} \\[4pt]
\sin x & 0 & \frac{1}{2} & \frac{\sqrt{2}}{2} & \frac{\sqrt{3}}{2} & 1 \\[4pt]
\cos x & 1 & \frac{\sqrt{3}}{2} & \frac{\sqrt{2}}{2} & \frac{1}{2} & 0 \\[4pt]
\tan x & 0 & \frac{\sqrt{3}}{3} & 1 & \sqrt{3} & \text{no definido}
\end{array}
$$
Los valores para $30^\circ$ y $60^\circ$ provienen de dividir un triángulo equilátero del lado $1$ por la mitad a lo largo de una altitud, lo que da un triángulo rectángulo con los catetos $\dfrac{1}{2}$ y $\dfrac{\sqrt{3}}{2}$. Los valores para $45^\circ$ provienen de dividir un cuadrado de lado $1$ a lo largo de su diagonal. El seno aumenta de $0$ a $1$, y el coseno toma los mismos valores en orden inverso porque $\cos x = \sin(90^\circ - x)$.
:::

::::teorema{#relazione-fondamentale titolo="identidad pitagórica"}
Para cada ángulo $x$, se tiene
$$
\sin^2 x + \cos^2 x = 1 .
$$
La identidad nos permite encontrar el coseno desde el seno o viceversa, hasta un signo determinado por el cuadrante. Si $\sin x = \dfrac{4}{5}$ y $x$ están en el primer cuadrante, entonces $\cos^2 x = 1 - \dfrac{16}{25} = \dfrac{9}{25}$ y $\cos x = \dfrac{3}{5}$. Si $x$ está en el segundo cuadrante, $\cos x = -\dfrac{3}{5}$.

:::dimostrazione
El punto $P(\cos x;\sin x)$ se encuentra en la circunferencia unidad, cuya ecuación es $x^2 + y^2 = 1$. Sustituyendo las coordenadas de $P$ da $\cos^2 x + \sin^2 x = 1$.
:::
::::

## Triángulos rectángulos

:::teorema{#triangolo-rettangolo titolo="Resolver un triángulo rectángulo"}
En un triángulo rectángulo con hipotenusa $i$, sea $\alpha$ uno de los ángulos agudos. Entonces

- el cateto opuesto $\alpha$ es $i \cdot \sin\alpha$,
- el cateto adyacente a $\alpha$ es $i \cdot \cos\alpha$,
- el cateto opuesto es igual al cateto adyacente multiplicado por $\tan\alpha$.

Estas relaciones se derivan de la circunferencia de la unidad. Aplicar un factor de escala de $i$ al triángulo formado por $O$, $P$, y la proyección de $P$ sobre el eje $x$. La hipotenusa cambia de $1$ a $i$, y los catetos de $\cos\alpha$ y $\sin\alpha$ a $i\cos\alpha$ y $i\sin\alpha$. Para **resolver** un triángulo rectángulo es encontrar sus lados y ángulos de dos medidas dadas, al menos una de las cuales debe ser un lado. Con la hipotenusa $8$ y un ángulo de $60^\circ$, el cateto opuesto es $8 \cdot \dfrac{\sqrt{3}}{2} = 4\sqrt{3}$ y el cateto adyacente es $8 \cdot \dfrac{1}{2} = 4$. Las otras medidas de ángulo agudo $90^\circ - 60^\circ = 30^\circ$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,6.93" etichette="2,-0.5,4;4.9,3.46,4√3;1.3,3.9,8;0.75,0.35,60°" xmin=-1 xmax=6 ymin=-1 ymax=7.5 titolo="En un triángulo rectángulo de hipotenusa $8$ y con un ángulo de $60^\circ$, el cateto adyacente mide $8 \cos 60^\circ = 4$ y el opuesto $8 \sin 60^\circ = 4\sqrt{3}$."}

:::

:::esempio{titolo="Pendiente de una rampa"}
Una rampa de $5$ m de largo se eleva $3$ m. El ángulo $\alpha$ que forma con el suelo satisface $\sin\alpha = \dfrac{3}{5}$. Según el teorema de Pitágoras, su proyección sobre el suelo es de $\sqrt{25 - 9} = 4$ m de largo. $\cos\alpha = \dfrac{4}{5}$ y $\tan\alpha = \dfrac{3}{4}$. La tangente da la pendiente de la rampa. Se eleva $0{,}75$ m por metro horizontal, dando una nota de $75\%$.
:::

## Métodos rápidos para preguntas de opción múltiple

:::osservazione{#metodi-rapidi titolo="Comprobaciones rápidas de las opciones de respuesta"}
Muchas preguntas de geometría analítica pueden resolverse comprobando las opciones de respuesta sin repetir todo el cálculo.

- **Sustituye un punto.** Si una recta, circunferencia o parábola debe pasar por un punto dado, descarta cualquier ecuación que las coordenadas del punto no satisfagan. Para la recta que pasa por $(1;3)$ y $(3;7)$, descarte $y = 2x + 3$ porque en $x = 1$ da $5$.
- **Comprobar los signos.** Una recta creciente cumple $m > 0$. Una parábola cuyo vértice es su punto más alto tiene $a < 0$. Las coordenadas del centro de una circunferencia tienen signos opuestos a los de los coeficientes $a$ y $b$ en su ecuación.
- **Recordar las ternas pitagóricas.** Si las diferencias de coordenadas son $3$ y $4$, la distancia es $5$. Para $6$ y $8$ se obtiene $10$, y para $5$ y $12$ se obtiene $13$.
- **Usar cotas.** El seno y el coseno toman valores entre $-1$ y $1$, así que se puede descartar de inmediato un valor como $\dfrac{4}{3}$. El cuadrante determina el signo.
- **Estimar raíces cuadradas.** Como $\sqrt{2} \approx 1{,}41$ y $\sqrt{3} \approx 1{,}73$, un cateto de longitud $5\sqrt{3}$ mide aproximadamente $8{,}7$ y debe ser más corto que la hipotenusa.

Las respuestas incorrectas a menudo resultan de cambiar un signo (en el centro de una circunferencia o usando $\dfrac{1}{m}$ en lugar de $-\dfrac{1}{m}$ para una recta perpendicular), omitiendo una raíz cuadrada (confundiendo el radio y su cuadrado), o intercambiando seno y coseno.
:::
