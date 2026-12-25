---
titolo: "Plano cartesiano y rectas"
sommario: "Cómo situar un punto mediante dos números, calcular la distancia entre dos puntos y el punto medio de un segmento, interpretar una función y su gráfica, escribir la ecuación de una recta y trazarla, determinar si dos rectas son paralelas o perpendiculares y hallar su punto de corte resolviendo un sistema de ecuaciones."
---

## Ejes, origen y coordenadas

:::definizione{#piano-cartesiano titolo="El plano cartesiano"}
Se trazan dos rectas perpendiculares, una horizontal y otra vertical. En cada recta se elige un sentido positivo, indicado por una flecha, y se usa la misma unidad de longitud en ambas. La recta horizontal se llama **eje $x$** o eje de abscisas. La recta vertical se llama **eje $y$** o eje de ordenadas. El punto en el que se cortan las dos rectas se llama **origen** y se representa por $O$. Un plano con estos dos ejes se llama **plano cartesiano**.

En términos simples, cada eje es una recta numérica como la del capítulo sobre números con signo. En el eje $x$, los números positivos se encuentran a la derecha de $O$ y los números negativos a la izquierda. En el eje $y$, los números positivos se encuentran por encima de $O$ y los números negativos por debajo. En el plano cartesiano, dos números describen la posición de un punto y, por tanto, muchos problemas de geometría se pueden resolver mediante el cálculo.
:::

:::definizione{#coordinate titolo="Coordenadas de un punto"}
Sea $P$ un punto en el plano. Desde $P$ se sigue una dirección vertical, hacia arriba o hacia abajo, hasta llegar al eje $x$. El número que se lee en ese eje se llama **abscisa** de $P$. Desde $P$ se sigue una dirección horizontal hasta el eje $y$. El número que se lee se llama **ordenada** de $P$. La abscisa y la ordenada son las **coordenadas** de $P$. Se escriben después del nombre del punto, primero la abscisa y luego la ordenada, separadas por una coma, como en $P(x_P, y_P)$.

Para llegar al punto $A(3, 2)$ se parte de $O$, se avanza $3$ unidades hacia la derecha y después $2$ unidades hacia arriba. Para llegar a $B(-2, 3)$ se avanza $2$ unidades hacia la izquierda y $3$ hacia arriba. El orden de las coordenadas importa porque $(3, 2)$ está $3$ unidades a la derecha y $2$ hacia arriba, mientras que $(2, 3)$ está $2$ unidades a la derecha y $3$ hacia arriba. Cada punto en el plano corresponde exactamente a un par de coordenadas, y cada par de números corresponde exactamente a un punto.
:::

:::osservazione{#punti-sugli-assi titolo="Puntos sobre los ejes"}
Para llegar a un punto del eje $x$ desde $O$ solo se necesita un desplazamiento horizontal, por lo que su ordenada es $0$. Por ejemplo, $(4, 0)$ y $(-1, 0)$ se encuentran en el eje $x$. De manera similar, un punto en el eje $y$ tiene abscisa $0$, como en $(0, 5)$ y $(0, -3)$. El origen pertenece a los dos ejes y tiene coordenadas $O(0, 0)$.
:::

:::definizione{#quadranti titolo="Cuadrantes"}
Los dos ejes dividen el plano en cuatro regiones llamadas **cuadrantes**. Están numerados de I a IV, comenzando en la parte superior derecha y moviéndose en sentido contrario a las agujas del reloj. Los signos de las coordenadas determinan qué cuadrante contiene un punto.

- Cuadrante I: $x > 0$ y $y > 0$, por ejemplo $A(3, 2)$.
- Cuadrante II: $x < 0$ y $y > 0$, por ejemplo $B(-2, 3)$.
- Cuadrante III: $x < 0$ y $y < 0$, por ejemplo $C(-3, -1)$.
- Cuadrante IV: $x > 0$ y $y < 0$, por ejemplo $D(2, -3)$.

Los puntos en los ejes no pertenecen a ningún cuadrante. El punto $(0, -3)$, por ejemplo, se encuentra en el eje $y$ entre los cuadrantes III y IV.

::grafico{xmin=-5 xmax=5 ymin=-4 ymax=4 uguale=1 punti="3,2,pieno,A;-2,3,pieno,B;-3,-1,pieno,C;2,-3,pieno,D" segmenti="3,0,3,2;0,2,3,2;-2,0,-2,3;0,3,-2,3" etichette="3.8,3.4,I;-4.2,3.4,II;-4.4,-3.2,III;3.8,-3.2,IV" titolo="Los puntos $A(3, 2)$, $B(-2, 3)$, $C(-3, -1)$ y $D(2, -3)$ en los cuatro cuadrantes. Para $A$ y $B$, los segmentos discontinuos muestran cómo se leen las coordenadas en los ejes"}

:::

## Distancia entre dos puntos y punto medio

:::definizione{#distanza-sugli-assi titolo="Distancia entre puntos con la misma ordenada o la misma abscisa"}
La **distancia** entre dos puntos $A$ y $B$ es la longitud del segmento $AB$ y se indica con $\overline{AB}$. Si $A$ y $B$ tienen la misma ordenada, el segmento $AB$ es horizontal y su longitud es la diferencia entre la abscisa más grande y la más pequeña. Para $A(-2, 1)$ y $B(5, 1)$ se obtiene
$$
\overline{AB} = 5 - (-2) = 7 .
$$
En cambio, si $A$ y $B$ tienen la misma abscisa, el segmento es vertical y su longitud es la diferencia entre la ordenada mayor y la menor. Para $C(3, -4)$ y $D(3, 2)$, esto da $\overline{CD} = 2 - (-4) = 6$.

En general, un segmento horizontal tiene una longitud $|x_B - x_A|$, donde $|\ |$ denota el valor absoluto introducido en el capítulo sobre números con signo. El valor absoluto da el mismo resultado independientemente del orden de los dos puntos, porque $|5 - (-2)| = 7$ y $|-2 - 5| = |-7| = 7$. De manera similar, un segmento vertical tiene una longitud $|y_B - y_A|$.
:::

:::richiamo{titolo="Teorema de Pitágoras"}
En un triángulo rectángulo con catetos $a$, $b$ e hipotenusa $c$, tenemos
$$
c^2 = a^2 + b^2 .
$$
:::

::::teorema{#distanza-tra-due-punti titolo="Distancia entre dos puntos"}
La distancia entre los puntos $A(x_A, y_A)$ y $B(x_B, y_B)$ es
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} .
$$
Para $A(1, -2)$ y $B(7, 6)$ se obtiene
$$
\begin{aligned}
\overline{AB} &= \sqrt{(7 - 1)^2 + \big(6 - (-2)\big)^2} \\[6pt]
&= \sqrt{6^2 + 8^2} = \sqrt{36 + 64} \\[6pt]
&= \sqrt{100} = 10 .
\end{aligned}
$$
Esta fórmula permite calcular la longitud de un segmento conociendo únicamente las coordenadas de sus extremos. Las diferencias se elevan al cuadrado y un número y su opuesto tienen el mismo cuadrado, por lo que intercambiar $A$ y $B$ no cambia el resultado. Por ejemplo, $(1 - 7)^2 = 36$ y $(7 - 1)^2 = 36$.

:::dimostrazione
La idea es construir un triángulo rectángulo con el segmento $AB$ como su hipotenusa. Tomemos el punto $H(x_B, y_A)$, que tiene la misma ordenada que $A$ y la misma abscisa que $B$. El segmento $AH$ es horizontal y tiene una longitud $|x_B - x_A|$. El segmento $HB$ es vertical y tiene una longitud $|y_B - y_A|$. Un segmento horizontal y un segmento vertical son perpendiculares, por lo que el triángulo $AHB$ tiene un ángulo recto en $H$, con los catetos $AH$ y $HB$ y la hipotenusa $AB$. Por el **teorema de Pitágoras**,
$$
\overline{AB}^2 = \overline{AH}^2 + \overline{HB}^2 = (x_B - x_A)^2 + (y_B - y_A)^2 ,
$$
porque el cuadrado del valor absoluto de un número es igual al cuadrado del número. Al extraer la raíz cuadrada se obtiene la fórmula. Si $A$ y $B$ tienen la misma ordenada, no se forma triángulo. En este caso, la segunda diferencia es $0$ y la fórmula da $\sqrt{(x_B - x_A)^2} = |x_B - x_A|$, la longitud del segmento horizontal. El mismo razonamiento se aplica a dos puntos con la misma abscisa. En el ejemplo, el punto es $H(7, -2)$, los catetos tienen longitudes $6$ y $8$, y la hipotenusa tiene longitud $10$.

::grafico{xmin=-1 xmax=9 ymin=-4 ymax=7 uguale=1 linee="1,-2 7,6" punti="1,-2,pieno,A;7,6,pieno,B;7,-2,pieno,H" segmenti="1,-2,7,-2;7,-2,7,6" etichette="3.8,-3,6;7.3,1.8,8;3.1,2.6,10" titolo="El segmento $AB$ es la hipotenusa del triángulo rectángulo $AHB$, cuyos catetos tienen longitudes $\overline{AH} = 7 - 1 = 6$ y $\overline{HB} = 6 - (-2) = 8$, por lo que $\overline{AB} = \sqrt{36 + 64} = 10$"}

:::
::::

:::esempio{titolo="Distancia con coordenadas negativas"}
Para $P(-3, 2)$ y $Q(1, -1)$, las diferencias de coordenadas son $1 - (-3) = 4$ y $-1 - 2 = -3$. Por tanto,
$$
\overline{PQ} = \sqrt{4^2 + (-3)^2} = \sqrt{16 + 9} = \sqrt{25} = 5 .
$$
La diferencia $-3$ es negativa, pero su cuadrado es $9$, y el cateto vertical del triángulo tiene una longitud $3$.
:::

::::teorema{#punto-medio titolo="Punto medio de un segmento"}
El **punto medio** del segmento $AB$ es el punto $M$ de dicho segmento que está a la misma distancia de $A$ y de $B$. Sus coordenadas son las medias aritméticas de las coordenadas correspondientes de los extremos:
$$
M\left( \frac{x_A + x_B}{2}, \frac{y_A + y_B}{2} \right) .
$$
Para $A(1, -2)$ y $B(7, 6)$ se obtiene
$$
M\left( \frac{1 + 7}{2}, \frac{-2 + 6}{2} \right) = M(4, 2) .
$$
La fórmula de la distancia da $\overline{AM} = \sqrt{3^2 + 4^2} = 5$ y $\overline{MB} = \sqrt{3^2 + 4^2} = 5$. Por tanto, $M$ está a la misma distancia de ambos extremos y esa distancia es la mitad de $\overline{AB} = 10$.

:::dimostrazione
Para moverse de $A$ a $B$, el desplazamiento horizontal es $x_B - x_A$ y el desplazamiento vertical es $y_B - y_A$. Al recorrer la mitad de cada desplazamiento se llega a la mitad del segmento porque el triángulo rectángulo resultante tiene la misma forma que el triángulo $AHB$ y sus lados miden la mitad. La abscisa de $M$ es
$$
x_A + \frac{x_B - x_A}{2} = \frac{2x_A + x_B - x_A}{2} = \frac{x_A + x_B}{2} ,
$$
y de manera similar su ordenada es $\dfrac{y_A + y_B}{2}$. En el ejemplo, pasar de $A(1, -2)$ a $B(7, 6)$ nos lleva $6$ unidades a la derecha y $8$ unidades hacia arriba. Al recorrer la mitad de cada desplazamiento, $3$ unidades hacia la derecha y $4$ unidades hacia arriba, se llega a $M(4, 2)$.
:::
::::

:::esempio{titolo="Punto medio con coordenadas negativas"}
En el caso de $A(-5, 3)$ y $B(2, -1)$, tenemos
$$
M\left( \frac{-5 + 2}{2}, \frac{3 + (-1)}{2} \right) = M\left( -\frac{3}{2}, 1 \right) .
$$
Las coordenadas del punto medio pueden ser fracciones incluso cuando los extremos tienen coordenadas enteras.
:::

## Funciones, tablas y gráficas

:::definizione{#funzione titolo="Función"}
Una **función** es una regla que asigna a cada número $x$ de un conjunto dado *un único* número $y$. El número $x$ se llama variable independiente porque su valor se elige libremente. El número $y$ se llama variable dependiente porque se calcula a partir de $x$. Se escribe $y = f(x)$, que se lee «$y$ es igual a f de $x$».

En términos simples, la regla para muchas funciones es una secuencia de cálculos. Elegimos $x$, realizamos las operaciones indicadas y obtenemos un único resultado. Para $f(x) = 2x + 1$, se obtiene $f(3) = 2 \cdot 3 + 1 = 7$ y $f(-2) = 2 \cdot (-2) + 1 = -3$. Los valores se pueden registrar en una tabla.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $y = 2x + 1$ | $-3$ | $-1$ | $1$ | $3$ | $5$ |

Muchas situaciones cotidianas pueden ser descritas por una función. Si las manzanas cuestan $2$ euros por kilogramo, el coste $y$ de $x$ kilogramos es $y = 2x$. Para $3$ kilogramos, el coste es de $6$ euros.
:::

:::definizione{#grafico-di-una-funzione titolo="Gráfica de una función"}
La **gráfica** de una función $f$ es el conjunto de los puntos del plano cartesiano de coordenadas $\big( x, f(x) \big)$, es decir, los puntos cuya ordenada es el valor que toma la función en su abscisa. Para dibujar la gráfica se elabora una tabla, se representan los puntos y se unen con una recta o una curva.

Para $f(x) = x^2$, la tabla da los puntos $(-2, 4)$, $(-1, 1)$, $(0, 0)$, $(1, 1)$ y $(2, 4)$. La curva que pasa por ellos se llama parábola. Un punto se encuentra en la gráfica cuando sus coordenadas satisfacen la ecuación $y = f(x)$. El punto $(3, 9)$ se encuentra en la gráfica de $f$ porque $3^2 = 9$. El punto $(2, 5)$ no pertenece a la gráfica porque $2^2 = 4$ es distinto de $5$.

::grafico{f="x^2" xmin=-3 xmax=3 ymin=-1 ymax=9 punti="-2,4,pieno;-1,1,pieno;0,0,pieno;1,1,pieno;2,4,pieno" legenda="y = x^2" titolo="Puntos de la tabla de $f(x) = x^2$ para $x = -2, -1, 0, 1, 2$ y curva que pasa por ellos y representa la gráfica de la función"}

:::

:::attenzione
Una curva del plano no tiene por qué ser la gráfica de una función. Una función asigna a cada $x$ un único valor de $y$, por lo que cada recta vertical corta su gráfica en un punto como máximo. La regla "$y$ es un número cuyo cuadrado es $x$" asigna a $x = 4$ los dos números $y = 2$ y $y = -2$, porque $2^2 = 4$ y $(-2)^2 = 4$. Los puntos $(4, 2)$ y $(4, -2)$ se encuentran sobre la misma recta vertical, por lo que esta regla *no* es una función.
:::

## Recta que pasa por el origen

:::definizione{#retta-per-l-origine titolo="Recta que pasa por el origen"}
Sea $m$ un número fijo. Los puntos en el plano que satisfacen la ecuación
$$
y = mx
$$
forman una **recta que pasa por el origen**. El número $m$ se llama **pendiente** de la recta e indica su inclinación. Cuando $x = 0$ se obtiene $y = 0$, por lo que la recta pasa por $O(0, 0)$. Cuando $x = 1$ se obtiene $y = m$, por lo que la recta pasa por $(1, m)$.

Para $y = 2x$, la tabla da los puntos $(0, 0)$, $(1, 2)$, $(2, 4)$ y $(3, 6)$. Siempre que $x$ aumenta en $1$, $y$ aumenta en $2$. En cada punto distinto de $O$, el cociente $\dfrac{y}{x}$ es igual a $2$, por ejemplo, $\dfrac{6}{3} = 2$. Esta es la razón por la cual la ecuación $y = mx$ describe dos cantidades directamente proporcionales, como en el capítulo sobre decimales, proporciones y porcentajes. Por ejemplo, la gráfica del coste $y = 2x$ de $x$ kilogramos de manzanas a $2$ euros por kilogramo es parte de esta recta.
:::

:::osservazione{#segno-coefficiente-angolare titolo="Signo de la pendiente"}
La pendiente nos dice cómo se inclina la recta.

- Si es $m > 0$, la recta es creciente de izquierda a derecha. Para $y = 2x$, pasar de $x = 1$ a $x = 2$ aumenta la ordenada de $2$ a $4$.
- Si es $m < 0$, la recta es decreciente de izquierda a derecha. Para $y = -x$, al pasar de $x = 1$ a $x = 2$ la ordenada disminuye de $-1$ a $-2$.
- Si es $m = 0$, la ecuación es $y = 0$, que representa el eje $x$.

Cuanto mayor es el valor absoluto de $m$, mayor es la inclinación de la recta. En $x = 1$, la recta $y = 3x$ alcanza una ordenada de $3$, mientras que la recta $y = \dfrac{1}{2}x$ alcanza solo $\dfrac{1}{2}$. La recta $y = x$ se denomina bisectriz de los cuadrantes I y III porque divide el ángulo recto entre el eje positivo $x$ y el eje positivo $y$ por la mitad. La recta $y = -x$ bisecta los cuadrantes II y IV.

::grafico{f="2*x;-x" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="1,2,pieno;2,4,pieno;1,-1,pieno;2,-2,pieno" legenda="y = 2x;y = -x" titolo="La recta $y = 2x$ tiene pendiente $m = 2 > 0$ y es creciente. La recta $y = -x$ tiene pendiente $m = -1 < 0$ y es decreciente. Ambas pasan por el origen"}

:::

## La recta y = mx + q

:::definizione{#retta-y-mx-q titolo="Forma explícita de la ecuación de una recta"}
Sean $m$ y $q$ dos números fijos. Los puntos que satisfacen la ecuación
$$
y = mx + q
$$
forman una recta. Esta recta se obtiene de la recta $y = mx$ añadiendo $q$ a cada ordenada, es decir, desplazando cada punto $q$ unidades verticalmente. Por tanto, tiene la misma inclinación, y $m$ se llama de nuevo la pendiente. El número $q$ se llama **ordenada en el origen** y corresponde al corte con el eje vertical. Cuando $x = 0$ se obtiene $y = q$, por lo que $q$ es la ordenada del punto $(0, q)$ donde la recta corta al eje $y$. La ecuación $y = mx + q$ se llama **forma explícita** de la ecuación de la recta porque $y$ está despejada en uno de los miembros.

Para $y = 2x + 1$, se obtiene $m = 2$ y $q = 1$. La recta pasa por $(0, 1)$, $(1, 3)$ y $(2, 5)$, y por cada desplazamiento de $1$ unidades a la derecha se eleva en $2$.

::grafico{f="2*x+1" xmin=-4 xmax=4 ymin=-3 ymax=6 uguale=1 punti="0,1,pieno;1,3,pieno;2,5,pieno" segmenti="0,1,1,1;1,1,1,3;1,3,2,3;2,3,2,5" etichette="0.35,0.45,1;1.15,1.9,2;1.35,2.45,1;2.15,3.9,2" legenda="y = 2x + 1" titolo="La recta $y = 2x + 1$ corta el eje $y$ en el punto de ordenada $q = 1$. Por cada avance de $1$ unidad hacia la derecha, la ordenada aumenta en $m = 2$"}

:::

:::esempio{titolo="Trazado de una recta y cálculo de sus puntos de corte con los ejes"}
Por dos puntos distintos pasa una única recta, por lo que basta con conocer dos puntos de una recta para dibujarla. Para $y = -\dfrac{1}{2}x + 3$, se obtiene $m = -\dfrac{1}{2}$ y $q = 3$.

- Para $x = 0$, esto da $y = 3$, por lo que la recta corta el eje $y$ en $(0, 3)$.
- Para hallar el punto de corte con el eje $x$ se toma $y = 0$. La ecuación $-\dfrac{1}{2}x + 3 = 0$ se convierte en $\dfrac{1}{2}x = 3$, por lo que $x = 6$ y el punto es $(6, 0)$.

Se representan los puntos $(0, 3)$ y $(6, 0)$ y se traza la recta que pasa por ambos. La pendiente es negativa. En efecto, la ordenada disminuye en $\dfrac{1}{2}$ por cada desplazamiento de $1$ hacia la derecha.
:::

:::attenzione
La pendiente es el coeficiente de $x$, incluso cuando el término que lo contiene se escribe en segundo lugar. Para la recta $y = 5 - 3x$, la pendiente es $-3$ y la ordenada en el origen es $5$. En efecto, cuando $x = 1$ se obtiene $y = 2$ y cuando $x = 2$ se obtiene $y = -1$, por lo que por cada desplazamiento de $1$ hacia la derecha la ordenada disminuye en $3$.
:::

## Rectas paralelas a los ejes y forma implícita

:::teorema{#rette-parallele-agli-assi titolo="Rectas paralelas a los ejes"}
Sean $h$ y $k$ dos números fijos.

- La ecuación $y = k$ representa la recta horizontal que consiste en los puntos con ordenada $k$. Es paralela al eje $x$ y pasa por $(0, k)$. Su ecuación se puede escribir como $y = 0 \cdot x + k$, por lo que su pendiente es $0$. Por ejemplo, $y = -2$ contiene los puntos $(-1, -2)$, $(0, -2)$ y $(4, -2)$.
- La ecuación $x = h$ representa la recta vertical que consiste en los puntos con abscisa $h$. Es paralela al eje $y$ y pasa por $(h, 0)$. Por ejemplo, $x = 3$ contiene los puntos $(3, -1)$, $(3, 0)$ y $(3, 5)$.

El eje $x$ tiene la ecuación $y = 0$, y el eje $y$ tiene la ecuación $x = 0$. Una recta vertical empareja el valor $x = h$ con infinitos valores de $y$, por lo que no es la gráfica de una función y no se puede escribir en la forma $y = mx + q$. La pendiente de una recta vertical no está definida.

::grafico{f="-2" linee="3,-4 3,4" xmin=-4 xmax=5 ymin=-4 ymax=4 uguale=1 punti="3,-2,pieno,P" etichette="3.2,3.3,x = 3" legenda="y = -2" titolo="La recta $x = 3$ es paralela al eje $y$ y la recta $y = -2$ es paralela al eje $x$. Se cortan en $P(3, -2)$"}

:::

:::definizione{#forma-implicita titolo="Forma implícita de la ecuación de una recta"}
Cada recta en el plano tiene una ecuación de la forma
$$
ax + by + c = 0 ,
$$
donde $a$, $b$ y $c$ son números fijos y $a$ y $b$ no pueden ser ambos iguales a $0$. Se llama **forma implícita** de la ecuación de la recta porque $y$ no está despejada. La forma implícita incluye las rectas verticales, por lo que permite representar *cualquier* recta.

- Si $b \neq 0$, al despejar $y$ se obtiene la forma explícita. Para $2x + 3y - 6 = 0$, al pasar $2x - 6$ al segundo miembro se obtiene $3y = -2x + 6$. Dividir por $3$ da $y = -\dfrac{2}{3}x + 2$, por lo que $m = -\dfrac{2}{3}$ y $q = 2$. En general, $m = -\dfrac{a}{b}$.
- Si $b = 0$, la ecuación se reduce a $ax + c = 0$ y representa una recta vertical. Por ejemplo, $2x - 8 = 0$ es equivalente a $x = 4$.

Para pasar de la forma explícita a la implícita se trasladan todos los términos al primer miembro, de modo que $y = 3x - 1$ se convierte en $3x - y - 1 = 0$.
:::

## Rectas que pasan por uno o dos puntos

::::teorema{#retta-per-un-punto titolo="Recta de pendiente dada que pasa por un punto"}
La recta que pasa por el punto $P(x_0, y_0)$ con la pendiente $m$ tiene la ecuación
$$
y - y_0 = m\,(x - x_0) .
$$
Para $P(2, 1)$ y $m = 3$ se obtiene $y - 1 = 3\,(x - 2)$, es decir, $y - 1 = 3x - 6$, por lo que $y = 3x - 5$. Al comprobarlo en $x = 2$ se obtiene $y = 6 - 5 = 1$, de modo que el punto $P$ pertenece a la recta.

:::dimostrazione
La transposición de $y_0$ al segundo miembro da $y = mx - mx_0 + y_0$. Esta es la forma explícita $y = mx + q$ con $q = y_0 - mx_0$, por lo que representa una recta con pendiente $m$. La sustitución $x = x_0$ da $y - y_0 = m \cdot 0 = 0$, o $y = y_0$, por lo que la recta pasa por $P$.
:::
::::

::::teorema{#retta-per-due-punti titolo="Recta que pasa por dos puntos"}
Sean $A(x_A, y_A)$ y $B(x_B, y_B)$ dos puntos tales que $x_A \neq x_B$. La recta que pasa por $A$ y $B$ tiene pendiente
$$
m = \frac{y_B - y_A}{x_B - x_A} ,
$$
y su ecuación se obtiene mediante la fórmula punto-pendiente, usando $A$ y este valor de $m$. Si, en cambio, $x_A = x_B$, la recta es vertical y su ecuación es $x = x_A$.

En el caso de $A(-1, 4)$ y $B(3, -4)$, tenemos
$$
m = \frac{-4 - 4}{3 - (-1)} = \frac{-8}{4} = -2 .
$$
La recta tiene la ecuación $y - 4 = -2\,(x + 1)$, o $y = -2x - 2 + 4 = -2x + 2$. La comprobación en $B$ da $-2 \cdot 3 + 2 = -4$, la ordenada de $B$.

:::dimostrazione
Dado que $x_A \neq x_B$, la recta no es vertical y tiene una ecuación $y = mx + q$. Ambos puntos se encuentran en la recta, por lo que $y_A = mx_A + q$ y $y_B = mx_B + q$. Restar la primera igualdad de la segunda elimina $q$ y da
$$
y_B - y_A = mx_B - mx_A = m\,(x_B - x_A) .
$$
Dado que $x_B - x_A \neq 0$, podemos dividir por $x_B - x_A$ para obtener la fórmula de $m$. En otras palabras, la pendiente es el desplazamiento vertical dividido por el desplazamiento horizontal. Para pasar de $A(-1, 4)$ a $B(3, -4)$ se recorren $4$ unidades hacia la derecha y $8$ hacia abajo, por lo que $m = \dfrac{-8}{4} = -2$.

::grafico{f="-2*x+2" xmin=-4 xmax=6 ymin=-5 ymax=6 uguale=1 punti="-1,4,pieno,A;3,-4,pieno,B" segmenti="-1,4,3,4;3,4,3,-4" etichette="0.8,4.4,4;3.2,0.2,8" legenda="y = -2x + 2" titolo="Para pasar de $A(-1, 4)$ a $B(3, -4)$ se avanza $4$ unidades hacia la derecha y se baja $8$ unidades, por lo que la pendiente es $m = \dfrac{-8}{4} = -2$"}

:::
::::

## Rectas paralelas y perpendiculares

:::teorema{#rette-parallele titolo="Rectas paralelas"}
Dos rectas $y = mx + q$ y $y = m'x + q'$ son **paralelas** cuando tienen la misma pendiente, es decir, cuando $m = m'$. Si, además de $m = m'$, también tenemos $q = q'$, las rectas coinciden. Dos rectas verticales siempre son paralelas entre sí.

La segunda recta se obtiene a partir de la primera desplazando cada punto $q' - q$ unidades verticalmente, y un desplazamiento vertical no cambia la inclinación. Por tanto, las rectas $y = 2x + 1$ y $y = 2x - 3$ son paralelas. La recta paralela a $y = 2x + 1$ que pasa por $P(1, 5)$ tiene pendiente $2$, por lo que su ecuación es $y - 5 = 2\,(x - 1)$, es decir, $y = 2x + 3$.

::grafico{f="2*x+1;2*x-3" xmin=-4 xmax=5 ymin=-5 ymax=6 uguale=1 punti="0,1,pieno;0,-3,pieno" legenda="y = 2x + 1;y = 2x - 3" titolo="Las rectas $y = 2x + 1$ e $y = 2x - 3$ tienen la misma pendiente $2$ y son paralelas. La segunda se obtiene al desplazar la primera $4$ unidades hacia abajo"}

:::

::::teorema{#rette-perpendicolari titolo="Rectas perpendiculares"}
Considerar dos rectas no verticales con pendientes $m$ y $m'$, ambas diferentes de $0$. Las dos rectas son **perpendiculares** cuando
$$
m \cdot m' = -1 , \qquad \text{es decir,} \qquad m' = -\frac{1}{m} .
$$
En palabras, la pendiente de la recta perpendicular es el recíproco negativo de $m$. Las rectas $y = 2x$ y $y = -\dfrac{1}{2}x$ son perpendiculares porque $2 \cdot \left( -\dfrac{1}{2} \right) = -1$. La recta perpendicular a $y = 3x - 2$ que pasa por $P(3, 1)$ tiene pendiente $-\dfrac{1}{3}$, por lo que su ecuación es $y - 1 = -\dfrac{1}{3}\,(x - 3)$, es decir, $y = -\dfrac{1}{3}x + 2$. Una recta horizontal y una recta vertical son perpendiculares aunque la pendiente de la recta vertical no esté definida.

:::dimostrazione
Se consideran las rectas que pasan por el origen. Para las demás rectas se toman las que pasan por el origen y tienen las mismas pendientes, ya que son paralelas a las rectas originales. Sobre la recta $y = 2x$, partiendo de $O$, se avanza $1$ unidad hacia la derecha y $2$ unidades hacia arriba hasta llegar a $A(1, 2)$. Se gira este recorrido un ángulo recto alrededor de $O$ en sentido contrario a las agujas del reloj. El desplazamiento de $1$ unidades hacia la derecha se convierte en un desplazamiento de $1$ unidades hacia arriba, y el desplazamiento de $2$ unidades hacia arriba se convierte en un desplazamiento de $2$ unidades hacia la izquierda, por lo que el nuevo extremo es $B(-2, 1)$. La recta $OB$ se obtiene girando $OA$ en ángulo recto, por lo que es perpendicular a $OA$, y su pendiente es $\dfrac{1}{-2} = -\dfrac{1}{2}$.

En general, en la recta $y = mx$, la rotación lleva el punto $(1, m)$ al punto $(-m, 1)$. La pendiente de la recta girada es por tanto $\dfrac{1}{-m} = -\dfrac{1}{m}$, y el producto de las dos pendientes es $m \cdot \left( -\dfrac{1}{m} \right) = -1$.

::grafico{f="2*x;-x/2" xmin=-3 xmax=3 ymin=-2 ymax=3 uguale=1 punti="1,2,pieno,A;-2,1,pieno,B" segmenti="0,0,1,0;1,0,1,2;0,0,0,1;0,1,-2,1" legenda="y = 2x;y = -\dfrac{1}{2}x" titolo="Al girar un ángulo recto el segmento que va de $O$ a $A(1, 2)$ alrededor de su origen, su extremo se desplaza hasta $B(-2, 1)$. La recta $OB$ tiene pendiente $-\dfrac{1}{2}$ y es perpendicular a $y = 2x$"}

:::
::::

:::attenzione
Para una recta perpendicular, la pendiente es el negativo del *recíproco*. Cambiar el signo por sí solo da el resultado equivocado. Las pendientes de las rectas $y = 2x$ y $y = -2x$ tienen el producto $2 \cdot (-2) = -4$, que difiere del $-1$, por lo que estas rectas *no* son perpendiculares. Las dos rectas son simétricas respecto al eje $y$.
:::

## Intersección de dos rectas y sistemas lineales

:::definizione{#sistema-lineare titolo="Sistema de dos ecuaciones con dos incógnitas"}
Un punto común a dos rectas tiene coordenadas que satisfacen *ambas* ecuaciones. Para hallarlo, se escriben las dos ecuaciones agrupadas con una llave, que indica que deben cumplirse simultáneamente:
$$
\begin{cases}
x + y = 5 \\
2x - y = 1
\end{cases}
$$
Esta notación representa un **sistema** de dos ecuaciones en dos incógnitas. Una **solución** del sistema es un par de números $(x, y)$ que satisface ambas ecuaciones. El par $(2, 3)$ es una solución porque $2 + 3 = 5$ y $2 \cdot 2 - 3 = 1$. El par $(1, 4)$ satisface la primera ecuación porque $1 + 4 = 5$, pero no satisface la segunda porque $2 \cdot 1 - 4 = -2$, por lo que no es una solución. El sistema se llama **lineal** porque cada ecuación es de primer grado y representa una recta.

::grafico{f="5-x;2*x-1" xmin=-2 xmax=6 ymin=-3 ymax=7 uguale=1 punti="2,3,pieno" segmenti="2,0,2,3;0,3,2,3" legenda="x + y = 5;2x - y = 1" titolo="Las rectas $x + y = 5$ y $2x - y = 1$ se cortan en $(2, 3)$, que es la solución del sistema"}

:::

:::teorema{#metodo-di-sostituzione titolo="Método de sustitución"}
El método tiene cuatro pasos.

1. Despejar una incógnita en una de las dos ecuaciones.
2. Sustituir la expresión obtenida en la otra ecuación para obtener una ecuación con una sola incógnita.
3. Resolver esta ecuación como en el capítulo sobre ecuaciones lineales.
4. Sustituir el valor obtenido en la expresión del primer paso para hallar la otra incógnita.

En el sistema que consiste en $x + y = 5$ y $2x - y = 1$, la primera ecuación da $y = 5 - x$. Al sustituir en la segunda ecuación se obtiene
$$
\begin{aligned}
2x - (5 - x) &= 1 \\[6pt]
3x - 5 &= 1 \\[6pt]
3x &= 6 \\[6pt]
x &= 2
\end{aligned}
$$
Por tanto, $y = 5 - 2 = 3$. El método funciona porque la primera ecuación establece que $y$ y $5 - x$ son el mismo número, por lo que cualquiera puede reemplazar al otro en la segunda ecuación.
:::

:::teorema{#metodo-di-riduzione titolo="Método de reducción"}
Sumar o restar miembro a miembro las dos ecuaciones para eliminar una incógnita. Si es necesario, multiplicar primero una o ambas ecuaciones por números elegidos de modo que los coeficientes de esa incógnita sean opuestos. El método funciona porque la adición de cantidades iguales a cantidades iguales da resultados iguales.

En el sistema
$$
\begin{cases}
2x + 3y = 8 \\
5x - y = 3
\end{cases}
$$
multiplicar la segunda ecuación por $3$ para obtener $15x - 3y = 9$. Ahora los coeficientes de $y$ son $3$ y $-3$, que son opuestos. Al sumar miembro a miembro $2x + 3y = 8$ y $15x - 3y = 9$ se obtiene $17x = 17$, por lo que $x = 1$. Al sustituir $x = 1$ en la segunda ecuación se obtiene $5 - y = 3$, es decir, $y = 2$. La comprobación en la primera ecuación da $2 \cdot 1 + 3 \cdot 2 = 8$.
:::

:::teorema{#sistemi-impossibili-indeterminati titolo="Sistemas con una solución, sin solución o con infinitas soluciones"}
Dos rectas en el plano pueden encontrarse en un punto, ser distintas y paralelas, o coincidir. Por tanto, el sistema formado por sus ecuaciones tiene una solución, ninguna solución o infinitas soluciones.

- El sistema tiene una **solución única** cuando las rectas se encuentran exactamente en un punto, como sucede con dos rectas con diferentes pendientes. En este caso, la única solución es el punto de intersección.
- El sistema es **incompatible** cuando las rectas son distintas y paralelas. En el sistema formado por $y = 2x + 1$ y $2x - y = 3$, la segunda ecuación es equivalente a $y = 2x - 3$, por lo que las dos rectas tienen la misma pendiente $2$ y son paralelas. Al sustituir $y = 2x + 1$ en la segunda ecuación se obtiene $2x - 2x - 1 = 3$, es decir, $-1 = 3$, lo que es falso.
- El sistema tiene **infinitas soluciones** cuando las rectas coinciden. En el sistema formado por $x + 2y = 4$ y $2x + 4y = 8$, la segunda ecuación es la primera multiplicada por $2$. Al multiplicar la primera ecuación por $2$ y restar se obtiene $0 = 0$, lo que se cumple para cualquier par. Cada punto en la recta $x + 2y = 4$, como $(0, 2)$ o $(4, 0)$, es una solución.
:::
