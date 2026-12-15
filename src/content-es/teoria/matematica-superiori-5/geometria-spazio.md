---
titolo: "Geometría analítica en el espacio"
sommario: "Cómo describir mediante coordenadas los puntos, los vectores, los planos, las rectas y las superficies esféricas en el espacio, cómo calcular distancias, ángulos y productos de vectores y cómo determinar la posición relativa de rectas y planos."
---

## Coordenadas cartesianas en el espacio

:::definizione{#coordinate-spazio titolo="Sistema de referencia cartesiano en el espacio"}
Un **sistema de referencia cartesiano** en el espacio está formado por tres rectas orientadas, los ejes $x$, $y$ y $z$, que pasan por un mismo punto $O$, llamado origen, y son perpendiculares dos a dos. En los tres ejes se utiliza la misma unidad de medida. Los ejes se orientan de modo que, al observar el plano de los ejes $x$ e $y$ desde el semieje positivo $z$, el giro de un ángulo recto que lleva el semieje positivo $x$ al semieje positivo $y$ se realice en sentido antihorario.

Dado un punto $P$ del espacio, se trazan los tres planos que pasan por $P$ y son perpendiculares a los respectivos ejes. Estos planos cortan los ejes en tres puntos, cuyas coordenadas sobre los ejes son las **coordenadas** de $P$, que se escribe $P(x_P, y_P, z_P)$. Los números $x_P$, $y_P$ y $z_P$ se llaman abscisa, ordenada y **cota** de $P$.

Por ejemplo, para llegar al punto $P(2, 3, 4)$ se parte del origen, se avanza $2$ unidades en el sentido del eje $x$ y luego $3$ unidades en el sentido del eje $y$ y, por último, se sube $4$ unidades en el sentido del eje $z$. El punto $H(2, 3, 0)$ se encuentra debajo de $P$, en el plano de los ejes $x$ e $y$, y se llama proyección de $P$ sobre ese plano.

::grafico{assi=0 uguale=1 linee="0,0 -2,-2;-1.68,-1.89 -2,-2 -1.89,-1.68;0,0 5,0;4.70,0.15 5,0 4.70,-0.15;0,0 0,5;-0.15,4.70 0,5 0.15,4.70" segmenti="-1,-1,2,-1;3,0,2,-1;2,-1,2,3;3,0,3,4;3,4,2,3;0,4,3,4" punti="2,3,pieno,P;2,-1,pieno,H" etichette="-2.35,-1.75,x;5.1,-0.45,y;0.25,4.9,z;-1.45,-0.75,2;3.05,-0.5,3;-0.45,3.85,4" xmin=-2.6 xmax=5.6 ymin=-2.4 ymax=5.4 titolo="El punto $P(2, 3, 4)$ y su proyección $H(2, 3, 0)$ sobre el plano de los ejes $x$ e $y$. Los segmentos de trazo discontinuo son aristas del paralelepípedo que tiene por vértices opuestos el origen y $P$"}

:::

:::osservazione{#piani-coordinati titolo="Planos coordenados y puntos de los ejes"}
Los tres planos que contienen dos ejes se llaman **planos coordenados**. El plano de los ejes $x$ e $y$ está formado por los puntos de cota nula, por lo que su ecuación es $z = 0$. Del mismo modo, el plano de los ejes $x$ y $z$ tiene ecuación $y = 0$ y el plano de los ejes $y$ y $z$ tiene ecuación $x = 0$. Un punto del eje $x$ tiene ordenada y cota nulas, es decir, sus coordenadas son $(a, 0, 0)$. Los puntos de los ejes $y$ y $z$ tienen coordenadas $(0, b, 0)$ y $(0, 0, c)$. Por ejemplo, $A(0, -3, 5)$ pertenece al plano $x = 0$ y $B(0, 0, -2)$ pertenece al eje $z$.
:::

:::teorema{#distanza-due-punti titolo="Distancia entre dos puntos"}
La distancia entre los puntos $A(x_A, y_A, z_A)$ y $B(x_B, y_B, z_B)$ es
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2} .
$$
La fórmula se obtiene aplicando dos veces el teorema de Pitágoras. Sea $K(x_B, y_B, z_A)$ el punto que tiene la misma cota que $A$ y está en la vertical de $B$. El segmento $AK$ es horizontal, por lo que, según la fórmula de la distancia en el plano, $\overline{AK}^2 = (x_B - x_A)^2 + (y_B - y_A)^2$. El segmento $KB$ es vertical y mide $|z_B - z_A|$, de modo que, si ambos segmentos tienen longitud positiva, el triángulo $AKB$ es rectángulo en $K$. En todos los casos se cumple $\overline{AB}^2 = \overline{AK}^2 + \overline{KB}^2$.

Para $A(1, 2, -1)$ y $B(3, -1, 5)$, las diferencias de las coordenadas son $2$, $-3$ y $6$, por lo que
$$
\overline{AB} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7 .
$$
La distancia de un punto $P(x, y, z)$ al origen es $\overline{OP} = \sqrt{x^2 + y^2 + z^2}$. Para el punto $P(2, 3, 4)$ se obtiene $\sqrt{29}$, que es la longitud de la diagonal del paralelepípedo cuyos vértices opuestos son el origen y $P$.
:::

:::teorema{#punto-medio titolo="Punto medio de un segmento"}
Las coordenadas del punto medio $M$ del segmento de extremos $A(x_A, y_A, z_A)$ y $B(x_B, y_B, z_B)$ son las medias aritméticas de las coordenadas de los extremos.
$$
M\left( \frac{x_A + x_B}{2}, \frac{y_A + y_B}{2}, \frac{z_A + z_B}{2} \right) .
$$
Para $A(1, 2, -1)$ y $B(3, -1, 5)$ se obtiene $M\left( 2, \dfrac{1}{2}, 2 \right)$. La fórmula también se puede aplicar a la inversa. Si $M(2, 0, 1)$ es el punto medio de $AB$ y conocemos $A(5, -1, 3)$, entonces $x_B = 2 \cdot 2 - 5 = -1$, $y_B = 0 + 1 = 1$ y $z_B = 2 \cdot 1 - 3 = -1$, es decir, $B(-1, 1, -1)$. El punto $B$ se llama simétrico de $A$ respecto a $M$.
:::

:::osservazione{#baricentro titolo="Baricentro de un triángulo"}
El **baricentro** del triángulo de vértices $A$, $B$ y $C$ es el punto en el que se cortan las tres medianas. Sus coordenadas son las medias aritméticas de las coordenadas de los tres vértices.
$$
G\left( \frac{x_A + x_B + x_C}{3}, \frac{y_A + y_B + y_C}{3}, \frac{z_A + z_B + z_C}{3} \right) .
$$
Para $A(1, 0, 2)$, $B(3, 4, -1)$ y $C(-1, 2, 5)$ se tiene $G(1, 2, 2)$.
:::

## Vectores en el espacio

:::definizione{#vettori-spazio titolo="Vectores y sus componentes"}
Un **vector** no nulo queda determinado por una dirección, un sentido y un módulo, es decir, una longitud. Se denota por $\vec{v}$ y se representa mediante una flecha. Dos flechas paralelas con el mismo sentido y la misma longitud representan el mismo vector. Sean $\vec{i}$, $\vec{j}$ y $\vec{k}$ los vectores de módulo $1$ orientados en el sentido de los semiejes positivos $x$, $y$ y $z$. Todo vector se escribe de manera única como
$$
\vec{v} = a\,\vec{i} + b\,\vec{j} + c\,\vec{k} ,
$$
y los números $a$, $b$ y $c$ son las **componentes** de $\vec{v}$. Se escribe $\vec{v} = (a, b, c)$. Las componentes del vector que va del punto $A$ al punto $B$ son las diferencias de sus coordenadas.
$$
\overrightarrow{AB} = (x_B - x_A,\ y_B - y_A,\ z_B - z_A) .
$$
El **módulo** de $\vec{v} = (a, b, c)$ es la longitud de la flecha, por lo que, según la fórmula de la distancia, vale $|\vec{v}| = \sqrt{a^2 + b^2 + c^2}$. Para $A(1, 0, 2)$ y $B(3, 4, 6)$ se tiene $\overrightarrow{AB} = (2, 4, 4)$ y $\left| \overrightarrow{AB} \right| = \sqrt{4 + 16 + 16} = 6$, que es la distancia entre $A$ y $B$.
:::

:::definizione{#operazioni-vettori titolo="Suma de vectores y producto por un número"}
La **suma** de dos vectores se obtiene mediante la regla del paralelogramo, como en el plano, y se calcula sumando las componentes correspondientes. El **producto** de un número real $k$ por un vector se obtiene multiplicando por $k$ todas sus componentes.
$$
(a, b, c) + (a', b', c') = (a + a',\ b + b',\ c + c') ,
\qquad
k\,(a, b, c) = (ka,\ kb,\ kc) .
$$
El vector $k\,\vec{v}$, si no es nulo, tiene la misma dirección que $\vec{v}$, el mismo sentido si $k > 0$ y sentido opuesto si $k < 0$. Su módulo es $|k|\,|\vec{v}|$. Para $\vec{u} = (1, -2, 3)$ y $\vec{v} = (2, 0, -1)$ se tiene $\vec{u} + \vec{v} = (3, -2, 2)$ y $3\vec{u} - 2\vec{v} = (3 - 4,\ -6 - 0,\ 9 + 2) = (-1, -6, 11)$.

Un vector de módulo $1$ se llama **vector unitario**. Al dividir un vector no nulo entre su módulo se obtiene el vector unitario con su misma dirección y sentido. Por ejemplo, $\vec{v} = (2, -1, 2)$ tiene módulo $3$, por lo que su vector unitario es $\left( \dfrac{2}{3}, -\dfrac{1}{3}, \dfrac{2}{3} \right)$.
:::

## Producto escalar y producto vectorial

:::definizione{#prodotto-scalare titolo="Producto escalar"}
Sean $\vec{u}$ y $\vec{v}$ dos vectores no nulos y sea $\theta$, con $0 \leq \theta \leq \pi$, el ángulo que forman al situar las dos flechas con el mismo origen. El **producto escalar** de $\vec{u}$ y $\vec{v}$ es el número
$$
\vec{u} \cdot \vec{v} = |\vec{u}|\,|\vec{v}| \cos \theta ;
$$
si uno de los dos vectores es nulo, el producto escalar es $0$. En función de las componentes, para $\vec{u} = (a, b, c)$ y $\vec{v} = (a', b', c')$ se cumple
$$
\vec{u} \cdot \vec{v} = a a' + b b' + c c' .
$$
La fórmula en función de las componentes se deduce del teorema del coseno aplicado al triángulo que tiene dos lados representados por $\vec{u}$ y $\vec{v}$. Para $\vec{u} = (1, 2, 2)$ y $\vec{v} = (3, 0, 4)$ se tiene $\vec{u} \cdot \vec{v} = 3 + 0 + 8 = 11$. El producto escalar de un vector por sí mismo es el cuadrado de su módulo porque $\cos 0 = 1$. En efecto, $\vec{u} \cdot \vec{u} = 1 + 4 + 4 = 9 = |\vec{u}|^2$.
:::

:::teorema{#angolo-vettori titolo="Ángulo entre dos vectores"}
Si $\vec{u}$ y $\vec{v}$ son no nulos, el ángulo $\theta$ entre los dos vectores cumple
$$
\cos \theta = \frac{\vec{u} \cdot \vec{v}}{|\vec{u}|\,|\vec{v}|} .
$$
La fórmula se obtiene dividiendo la igualdad que define el producto escalar entre $|\vec{u}|\,|\vec{v}|$ y permite calcular ángulos conociendo únicamente las componentes. Para $\vec{u} = (1, 0, 1)$ y $\vec{v} = (1, 1, 0)$ se tiene
$$
\cos \theta = \frac{1 + 0 + 0}{\sqrt{2} \cdot \sqrt{2}} = \frac{1}{2} ,
$$
por lo que $\theta = \dfrac{\pi}{3}$. El denominador es positivo, de modo que, si los vectores no son paralelos, el ángulo es agudo, recto u obtuso según sea el producto escalar positivo, nulo o negativo.
:::

:::definizione{#prodotto-vettoriale titolo="Producto vectorial"}
Sean $\vec{u}$ y $\vec{v}$ dos vectores no nulos y no paralelos y sea $\theta$ el ángulo que forman. El **producto vectorial** $\vec{u} \times \vec{v}$ es el vector con las siguientes características.

- Módulo $|\vec{u}|\,|\vec{v}| \sin \theta$.
- Dirección perpendicular tanto a $\vec{u}$ como a $\vec{v}$.
- Sentido determinado por la regla de la mano derecha. Si el pulgar apunta en el sentido de $\vec{u}$ y el índice en el de $\vec{v}$, el dedo corazón indica el sentido de $\vec{u} \times \vec{v}$.

Si $\vec{u}$ y $\vec{v}$ son paralelos o uno de ellos es nulo, el producto vectorial es el vector nulo. En función de las componentes, para $\vec{u} = (a, b, c)$ y $\vec{v} = (a', b', c')$ se cumple
$$
\vec{u} \times \vec{v} = \big( b c' - c b',\ \ c a' - a c',\ \ a b' - b a' \big) ,
$$
que coincide con el desarrollo del determinante
$$
\vec{u} \times \vec{v} =
\begin{vmatrix}
\vec{i} & \vec{j} & \vec{k} \\
a & b & c \\
a' & b' & c'
\end{vmatrix} .
$$
El producto vectorial permite construir un vector perpendicular a dos vectores dados y, por tanto, hallar un vector normal a un plano que contiene esos dos vectores, siempre que no sean paralelos. El módulo $|\vec{u} \times \vec{v}|$ es el área del paralelogramo de lados $\vec{u}$ y $\vec{v}$, ya que la base mide $|\vec{u}|$ y la altura mide $|\vec{v}| \sin \theta$. Para $\vec{u} = (0, 2, 0)$ y $\vec{v} = (0, 1, 2)$ se obtiene
$$
\vec{u} \times \vec{v} = \big( 2 \cdot 2 - 0 \cdot 1,\ \ 0 \cdot 0 - 0 \cdot 2,\ \ 0 \cdot 1 - 2 \cdot 0 \big) = (4, 0, 0) .
$$
El resultado tiene la dirección del eje $x$, que es perpendicular al plano de los ejes $y$ y $z$ en el que se encuentran $\vec{u}$ y $\vec{v}$, y el paralelogramo tiene área $4$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 3,2 1,2" linee="0,0 -2.6,-2.6;-2.28,-2.49 -2.6,-2.6 -2.49,-2.28;0,0 4.4,0;4.10,0.15 4.4,0 4.10,-0.15;0,0 0,3.4;-0.15,3.10 0,3.4 0.15,3.10" vettori="0,0,-2,-2;0,0,2,0,u;0,0,1,2,v" etichette="-2.95,-2.6,x;4.5,-0.4,y;0.2,3.35,z;-1.05,-1.65,u × v" xmin=-3.2 xmax=5 ymin=-3 ymax=3.8 titolo="El producto vectorial de $\vec{u} = (0, 2, 0)$ y $\vec{v} = (0, 1, 2)$ es $(4, 0, 0)$, perpendicular al plano de los dos vectores. Su módulo $4$ es el área del paralelogramo coloreado"}

:::

:::teorema{#area-triangolo titolo="Área de un triángulo"}
El área del triángulo de vértices $A$, $B$ y $C$ es la mitad del área del paralelogramo construido sobre los lados $AB$ y $AC$, por lo que
$$
\text{Área}(ABC) = \frac{1}{2} \left| \overrightarrow{AB} \times \overrightarrow{AC} \right| .
$$
Para $A(1, 0, 0)$, $B(0, 1, 0)$ y $C(0, 0, 1)$ se tiene $\overrightarrow{AB} = (-1, 1, 0)$ y $\overrightarrow{AC} = (-1, 0, 1)$, de modo que
$$
\overrightarrow{AB} \times \overrightarrow{AC} = \big( 1 \cdot 1 - 0 \cdot 0,\ \ 0 \cdot (-1) - (-1) \cdot 1,\ \ (-1) \cdot 0 - 1 \cdot (-1) \big) = (1, 1, 1) .
$$
El módulo es $\sqrt{3}$, por lo que el área es $\dfrac{\sqrt{3}}{2}$. El resultado se puede comprobar de otra manera, ya que el triángulo es equilátero de lado $\sqrt{2}$ y, por tanto, tiene área $\dfrac{\sqrt{3}}{4} \cdot 2 = \dfrac{\sqrt{3}}{2}$.
:::

:::teorema{#parallelismo-perpendicolarita titolo="Condiciones de paralelismo y perpendicularidad entre vectores"}
Sean $\vec{u} = (a, b, c)$ y $\vec{v} = (a', b', c')$ dos vectores no nulos.

- $\vec{u}$ y $\vec{v}$ son **paralelos** si y solo si existe un número $k$ tal que $\vec{v} = k\,\vec{u}$, es decir, si las componentes son proporcionales. Esto ocurre si y solo si $\vec{u} \times \vec{v} = \vec{0}$.
- $\vec{u}$ y $\vec{v}$ son **perpendiculares** si y solo si $\vec{u} \cdot \vec{v} = a a' + b b' + c c' = 0$.

La segunda condición se deduce de la definición de producto escalar, ya que $\cos \theta = 0$ si y solo si $\theta = \dfrac{\pi}{2}$. Por ejemplo, $(2, -1, 3)$ y $(-4, 2, -6)$ son paralelos porque el segundo es el primero multiplicado por $-2$, mientras que $(1, 2, 2)$ y $(2, -2, 1)$ son perpendiculares porque $2 - 4 + 2 = 0$. Tres puntos distintos $A$, $B$ y $C$ están alineados si y solo si $\overrightarrow{AB}$ y $\overrightarrow{AC}$ son paralelos.
:::

## Ecuación del plano

:::teorema{#equazione-piano titolo="Ecuación del plano"}
Un vector no nulo se llama **normal** a un plano si es perpendicular al plano. El plano que pasa por $P_0(x_0, y_0, z_0)$ y tiene vector normal $\vec{n} = (a, b, c)$ tiene ecuación
$$
a\,(x - x_0) + b\,(y - y_0) + c\,(z - z_0) = 0 .
$$
En efecto, un punto $P(x, y, z)$ pertenece al plano si y solo si el vector $\overrightarrow{P_0 P}$ es ortogonal a $\vec{n}$, es decir, si y solo si $\vec{n} \cdot \overrightarrow{P_0 P} = 0$. Este producto escalar es el primer miembro de la ecuación. Al desarrollar los productos y tomar $d = -a x_0 - b y_0 - c z_0$ se obtiene la **ecuación cartesiana** del plano
$$
ax + by + cz + d = 0 ,
$$
donde los coeficientes $a$, $b$ y $c$ no son todos nulos. Recíprocamente, toda ecuación de esta forma representa un plano y el vector de los coeficientes $(a, b, c)$ es normal al plano.

Por ejemplo, el plano que pasa por $P_0(1, -2, 3)$ y tiene vector normal $\vec{n} = (2, 1, -1)$ tiene ecuación $2\,(x - 1) + (y + 2) - (z - 3) = 0$, es decir, $2x + y - z + 3 = 0$. Las coordenadas de $P_0$ satisfacen la ecuación porque $2 - 2 - 3 + 3 = 0$.
:::

:::osservazione{#piani-particolari titolo="Planos particulares"}
Si algunos coeficientes se anulan, el plano $ax + by + cz + d = 0$ ocupa ciertas posiciones particulares.

- Si $d = 0$, el plano pasa por el origen. Un ejemplo es $x - 2y + z = 0$.
- Si $a = 0$, el vector normal $(0, b, c)$ es perpendicular al eje $x$, por lo que el plano es paralelo al eje $x$, lo que aquí incluye la posibilidad de que lo contenga. Un ejemplo es $y + z - 2 = 0$. Del mismo modo, $b = 0$ da un plano paralelo al eje $y$ y $c = 0$ da un plano paralelo al eje $z$.
- Si $a = b = 0$, la ecuación se reduce a $z = k$ y el plano es paralelo al plano $z = 0$, con el que coincide si la constante es cero. Por ejemplo, $z = 3$ es el plano horizontal formado por los puntos de cota $3$. Del mismo modo, $x = k$ y $y = k$ son planos paralelos a los planos coordenados $x = 0$ y $y = 0$, respectivamente.
:::

:::teorema{#piano-tre-punti titolo="Plano que pasa por tres puntos"}
Por tres puntos $A$, $B$ y $C$ no alineados pasa un único plano. Los vectores $\overrightarrow{AB}$ y $\overrightarrow{AC}$ están en el plano y no son paralelos, por lo que su producto vectorial es un vector normal al plano.
$$
\vec{n} = \overrightarrow{AB} \times \overrightarrow{AC} .
$$
También se pueden sustituir las coordenadas de los tres puntos en la ecuación $ax + by + cz + d = 0$ y resolver el sistema de incógnitas $a$, $b$, $c$ y $d$. El sistema tiene infinitas soluciones, todas proporcionales entre sí. Para obtener un plano se descarta la solución nula.
:::

:::esempio{titolo="Plano que corta los ejes en tres puntos dados"}
Se busca el plano que pasa por $A(2, 0, 0)$, $B(0, 4, 0)$ y $C(0, 0, 3)$. Se tiene $\overrightarrow{AB} = (-2, 4, 0)$ y $\overrightarrow{AC} = (-2, 0, 3)$, por lo que
$$
\overrightarrow{AB} \times \overrightarrow{AC} = \big( 4 \cdot 3 - 0 \cdot 0,\ \ 0 \cdot (-2) - (-2) \cdot 3,\ \ (-2) \cdot 0 - 4 \cdot (-2) \big) = (12, 6, 8) .
$$
Como vector normal también se puede utilizar $(6, 3, 4)$, que es paralelo al anterior. El plano pasa por $A$, por lo que tiene ecuación $6\,(x - 2) + 3y + 4z = 0$, es decir, $6x + 3y + 4z - 12 = 0$. Al dividir entre $12$ se obtiene
$$
\frac{x}{2} + \frac{y}{4} + \frac{z}{3} = 1 ,
$$
donde los denominadores son las coordenadas no nulas de los puntos en los que el plano corta los ejes.

::grafico{assi=0 uguale=1 poligoni="-1,-1 4,0 0,3" linee="0,0 -2,-2;-1.68,-1.89 -2,-2 -1.89,-1.68;0,0 5,0;4.70,0.15 5,0 4.70,-0.15;0,0 0,4;-0.15,3.70 0,4 0.15,3.70" segmenti="-1,-1,4,0;4,0,0,3;0,3,-1,-1" punti="-1,-1,pieno;4,0,pieno,B;0,3,pieno,C" etichette="-1.5,-0.95,A;-2.35,-1.75,x;5.1,-0.45,y;0.25,3.9,z" xmin=-2.6 xmax=5.6 ymin=-2.4 ymax=4.4 titolo="El triángulo coloreado es la parte del plano $6x + 3y + 4z - 12 = 0$ comprendida entre los tres semiejes positivos y tiene vértices $A(2, 0, 0)$, $B(0, 4, 0)$ y $C(0, 0, 3)$"}

:::

## Planos paralelos y perpendiculares

:::teorema{#piani-paralleli-perpendicolari titolo="Planos paralelos y planos perpendiculares"}
Sean $\pi : ax + by + cz + d = 0$ y $\pi' : a'x + b'y + c'z + d' = 0$ dos planos con vectores normales $\vec{n} = (a, b, c)$ y $\vec{n}' = (a', b', c')$.

- Los planos son **paralelos** si y solo si sus vectores normales son paralelos, es decir, si existe $k$ tal que $(a', b', c') = k\,(a, b, c)$. Si además se cumple $d' = k\,d$, los dos planos coinciden.
- Los planos son **perpendiculares** si y solo si sus vectores normales son perpendiculares, es decir, si $a a' + b b' + c c' = 0$.

Dos planos que no son paralelos se cortan en una recta. Por ejemplo, los planos $2x - y + z - 1 = 0$ y $4x - 2y + 2z + 5 = 0$ son paralelos y distintos porque $(4, -2, 2) = 2\,(2, -1, 1)$, pero $5 \neq 2 \cdot (-1)$. Los planos $x + y + z = 0$ y $x - 2y + z - 3 = 0$ son perpendiculares porque $1 - 2 + 1 = 0$.
:::

:::esempio{titolo="Plano paralelo a un plano dado y plano perpendicular a dos planos"}
El plano que pasa por $P(1, 2, -1)$ y es paralelo a $3x - y + 2z + 7 = 0$ tiene el mismo vector normal $(3, -1, 2)$, por lo que su ecuación es $3\,(x - 1) - (y - 2) + 2\,(z + 1) = 0$, es decir,
$$
3x - y + 2z + 1 = 0 .
$$
El plano que pasa por el origen y es perpendicular a los planos $x + y = 0$ y $y - z = 0$ tiene un vector normal perpendicular a $(1, 1, 0)$ y a $(0, 1, -1)$. Por tanto, se puede utilizar el producto vectorial
$$
(1, 1, 0) \times (0, 1, -1) = \big( 1 \cdot (-1) - 0 \cdot 1,\ \ 0 \cdot 0 - 1 \cdot (-1),\ \ 1 \cdot 1 - 1 \cdot 0 \big) = (-1, 1, 1) ,
$$
y el plano buscado es $-x + y + z = 0$.
:::

## Ecuaciones de la recta

:::definizione{#retta-parametriche titolo="Ecuaciones paramétricas de la recta"}
Sea $r$ la recta que pasa por $P_0(x_0, y_0, z_0)$ y es paralela al vector no nulo $\vec{v} = (l, m, n)$, llamado **vector director** de $r$. Un punto $P$ pertenece a $r$ si y solo si $\overrightarrow{P_0 P}$ es un múltiplo de $\vec{v}$, es decir, si $\overrightarrow{P_0 P} = t\,\vec{v}$ para algún número real $t$. Al escribir esta igualdad componente a componente se obtienen las **ecuaciones paramétricas** de $r$.
$$
\begin{cases}
x = x_0 + l\,t \\
y = y_0 + m\,t \\
z = z_0 + n\,t
\end{cases}
\qquad t \in \mathbb{R} .
$$
Las componentes $l$, $m$ y $n$ también se llaman **parámetros directores** de la recta. A cada valor del parámetro $t$ le corresponde un punto de la recta. Para la recta que pasa por $P_0(1, -1, 2)$ con $\vec{v} = (2, 1, -3)$, el valor $t = 1$ da el punto $(3, 0, -1)$ y el valor $t = -1$ da el punto $(-1, -2, 5)$. El punto $Q(5, 1, 0)$ *no* pertenece a la recta porque la primera ecuación $5 = 1 + 2t$ da $t = 2$ y la segunda $1 = -1 + t$ da $t = 2$, mientras que la tercera $0 = 2 - 3t$ da $t = \dfrac{2}{3}$.
:::

:::teorema{#retta-due-punti titolo="Recta que pasa por dos puntos"}
Por dos puntos distintos $A$ y $B$ pasa una única recta, cuyo vector director es $\overrightarrow{AB}$. Sus ecuaciones paramétricas son
$$
x = x_A + (x_B - x_A)\,t ,
\qquad
y = y_A + (y_B - y_A)\,t ,
\qquad
z = z_A + (z_B - z_A)\,t .
$$
Para $t = 0$ se obtiene $A$, para $t = 1$ se obtiene $B$ y para $t = \dfrac{1}{2}$ se obtiene el punto medio de $AB$. Para $A(2, 1, 0)$ y $B(4, 0, 3)$ se tiene $\overrightarrow{AB} = (2, -1, 3)$ y las ecuaciones de la recta son $x = 2 + 2t$, $y = 1 - t$, $z = 3t$.
:::

:::definizione{#retta-cartesiane titolo="Ecuaciones cartesianas de la recta"}
Una recta es la intersección de dos planos no paralelos, por lo que puede describirse mediante el sistema formado por sus ecuaciones.
$$
\begin{cases}
ax + by + cz + d = 0 \\
a'x + b'y + c'z + d' = 0
\end{cases}
$$
Estas se llaman **ecuaciones cartesianas** de la recta. Para pasar de las ecuaciones paramétricas a las cartesianas se elimina el parámetro $t$. Si todas las componentes de $\vec{v}$ son distintas de $0$, al despejar $t$ en cada ecuación se obtiene
$$
\frac{x - x_0}{l} = \frac{y - y_0}{m} = \frac{z - z_0}{n} ,
$$
lo que equivale a dos ecuaciones de planos. Para la recta $x = 1 + 2t$, $y = -1 + t$, $z = 2 - 3t$ se obtiene $\dfrac{x - 1}{2} = y + 1 = \dfrac{z - 2}{-3}$. La primera igualdad da $x - 1 = 2y + 2$, es decir, $x - 2y - 3 = 0$. La segunda da $-3y - 3 = z - 2$, es decir, $3y + z + 1 = 0$. Por tanto, las ecuaciones cartesianas de la recta son
$$
\begin{cases}
x - 2y - 3 = 0 \\
3y + z + 1 = 0
\end{cases}
$$
:::

:::teorema{#direzione-retta-cartesiane titolo="Vector director de una recta dada como intersección de dos planos"}
Si la recta $r$ es la intersección de dos planos cuyos vectores normales son $\vec{n}$ y $\vec{n}'$, un vector director de $r$ es
$$
\vec{v} = \vec{n} \times \vec{n}' .
$$
En efecto, $r$ está contenida en ambos planos, por lo que su dirección es perpendicular a los dos vectores normales, y el producto vectorial es perpendicular a ambos. Para pasar de las ecuaciones cartesianas a las paramétricas se calcula $\vec{v}$ y se busca un punto de la recta dando un valor a una de las coordenadas que varíe a lo largo de la recta.
:::

:::esempio{titolo="De las ecuaciones cartesianas a las paramétricas"}
Se considera la recta
$$
r :
\begin{cases}
x + y - z - 1 = 0 \\
2x - y + z - 2 = 0
\end{cases}
$$
Los vectores normales son $(1, 1, -1)$ y $(2, -1, 1)$, por lo que
$$
\vec{n} \times \vec{n}' = \big( 1 \cdot 1 - (-1) \cdot (-1),\ \ (-1) \cdot 2 - 1 \cdot 1,\ \ 1 \cdot (-1) - 1 \cdot 2 \big) = (0, -3, -3) ,
$$
y se puede utilizar $\vec{v} = (0, 1, 1)$ como vector director. Para hallar un punto se toma $z = 0$. El sistema se convierte en $x + y = 1$, $2x - y = 2$ y, al sumar las dos ecuaciones, se obtiene $3x = 3$, de donde $x = 1$ y $y = 0$. Por tanto, la recta pasa por $(1, 0, 0)$ y sus ecuaciones paramétricas son $x = 1$, $y = t$, $z = t$. Al sustituir en las ecuaciones de los planos se obtiene $1 + t - t - 1 = 0$ y $2 - t + t - 2 = 0$ para todo $t$, lo que confirma el resultado.
:::

## Posiciones relativas de rectas y planos

:::definizione{#posizione-due-rette titolo="Posición relativa de dos rectas"}
Dos rectas del espacio pueden ser

- **secantes**, si tienen un único punto en común.
- **paralelas**, si sus vectores directores son paralelos. En este caso pueden ser distintas o coincidentes.
- **rectas que se cruzan**, si no tienen puntos en común y tampoco son paralelas.

Dos rectas secantes o paralelas están en un mismo plano, mientras que dos rectas que se cruzan no están en ningún plano común. Para determinar su posición relativa se comparan primero los vectores directores. Si no son paralelos, se igualan las ecuaciones paramétricas de ambas rectas utilizando dos parámetros distintos $t$ y $s$. Si el sistema tiene solución, las rectas son secantes. En caso contrario, se cruzan. Dos rectas son **perpendiculares** si son secantes y sus vectores directores son perpendiculares.
:::

:::esempio{titolo="Rectas secantes y rectas que se cruzan"}
Sea $r$ la recta $x = 1 + t$, $y = 2t$, $z = -t$, con $\vec{v} = (1, 2, -1)$, y sea $s$ la recta $x = 3 - s$, $y = 2s$, $z = 1 - 2s$, con $\vec{w} = (-1, 2, -2)$. Los vectores directores no son proporcionales, por lo que las rectas no son paralelas. Al igualar las coordenadas se obtiene el sistema
$$
\begin{cases}
1 + t = 3 - s \\
2t = 2s \\
-t = 1 - 2s
\end{cases}
$$
De la segunda ecuación se deduce $t = s$ y la primera se convierte en $1 + t = 3 - t$, por lo que $t = s = 1$. La tercera ecuación se cumple porque $-1 = 1 - 2$. Por tanto, las rectas son **secantes** en el punto que se obtiene con $t = 1$, es decir, $(2, 2, -1)$.

Sea ahora $s'$ la recta $x = s$, $y = 1$, $z = s$ con vector director $(1, 0, 1)$, que no es paralelo a $\vec{v}$. De la segunda ecuación del sistema $1 + t = s$, $2t = 1$, $-t = s$ se deduce $t = \dfrac{1}{2}$. A continuación, la primera da $s = \dfrac{3}{2}$ y la tercera da $s = -\dfrac{1}{2}$. El sistema no tiene solución, por lo que $r$ y $s'$ **se cruzan**.
:::

:::teorema{#posizione-retta-piano titolo="Posición relativa de una recta y un plano"}
Sea $r$ una recta con vector director $\vec{v}$ y sea $\pi$ un plano con vector normal $\vec{n}$.

- Si $\vec{v} \cdot \vec{n} \neq 0$, la recta y el plano son **secantes**, es decir, tienen un único punto en común.
- Si $\vec{v} \cdot \vec{n} = 0$, la recta es **paralela** al plano. En este caso, si un punto de $r$ pertenece a $\pi$, la recta está contenida en el plano. En caso contrario, no tiene puntos en común con él.

En la práctica se sustituyen las ecuaciones paramétricas de $r$ en la ecuación de $\pi$ y se obtiene una ecuación lineal en $t$. Si la ecuación tiene una única solución, esta determina el punto de intersección. Si no tiene solución, la recta es paralela al plano y no lo corta. Si es una identidad, la recta está contenida en el plano.

Para la recta $r : x = 1 + t$, $y = 2 - t$, $z = 3t$ y el plano $x + y + z - 6 = 0$ se obtiene $1 + t + 2 - t + 3t - 6 = 0$, es decir, $3t - 3 = 0$, de donde $t = 1$ y el punto de intersección es $(2, 1, 3)$. En cambio, con el plano $x + y - 4 = 0$ se obtiene $1 + t + 2 - t - 4 = 0$, es decir, $-1 = 0$, lo que es imposible. Por tanto, la recta es paralela al plano y no lo corta. Con el plano $x + y - 3 = 0$ se obtiene $0 = 0$ y la recta está contenida en el plano.
:::

:::teorema{#retta-perpendicolare-piano titolo="Recta perpendicular a un plano"}
Una recta es **perpendicular** a un plano si y solo si su vector director es paralelo al vector normal del plano. Por tanto, las ecuaciones de la recta que pasa por un punto $P_0$ y es perpendicular al plano $ax + by + cz + d = 0$ son
$$
x = x_0 + a\,t ,
\qquad
y = y_0 + b\,t ,
\qquad
z = z_0 + c\,t .
$$
El punto en el que esta recta corta al plano se llama **proyección ortogonal** de $P_0$ sobre el plano. Por ejemplo, la recta que pasa por $P_0(1, 0, 2)$ y es perpendicular al plano $x - y + 2z = 0$ es $x = 1 + t$, $y = -t$, $z = 2 + 2t$. Del mismo modo, el plano que pasa por $P_0$ y es perpendicular a una recta de vector director $\vec{v}$ es el plano que pasa por $P_0$ y tiene $\vec{v}$ como vector normal.
:::

## Distancias

:::teorema{#distanza-punto-piano titolo="Distancia de un punto a un plano"}
La distancia del punto $P_0(x_0, y_0, z_0)$ al plano $\pi : ax + by + cz + d = 0$ es la longitud del segmento $P_0 H$, donde $H$ es la proyección ortogonal de $P_0$ sobre $\pi$, y vale
$$
d(P_0, \pi) = \frac{|a x_0 + b y_0 + c z_0 + d|}{\sqrt{a^2 + b^2 + c^2}} .
$$
La fórmula es análoga a la de la distancia de un punto a una recta en el plano cartesiano y se obtiene calculando las coordenadas de $H$ mediante el procedimiento de la proyección ortogonal con coordenadas genéricas. Para $P_0(2, 0, 4)$ y $\pi : 2x - y + 2z - 3 = 0$ se tiene
$$
d(P_0, \pi) = \frac{|4 - 0 + 8 - 3|}{\sqrt{4 + 1 + 4}} = \frac{9}{3} = 3 .
$$
El numerador es cero si y solo si $P_0$ pertenece al plano.

::grafico{assi=0 uguale=1 poligoni="-2.5,-1.5 2.5,-1.5 4.5,0.5 -0.5,0.5" segmenti="1,2.5,1,-0.5" vettori="2.6,-0.9,2.6,0.9,n" punti="1,2.5,pieno,P₀;1,-0.5,pieno,H" etichette="3.7,-1.2,π;0.55,1,d" xmin=-3 xmax=5 ymin=-2 ymax=3.2 titolo="La distancia de $P_0$ al plano $\pi$ es la longitud del segmento $P_0 H$, que tiene la dirección del vector normal $\vec{n}$"}

:::

:::esempio{titolo="Proyección ortogonal de un punto sobre un plano"}
Se calcula la proyección de $P_0(2, 0, 4)$ sobre el plano $\pi : 2x - y + 2z - 3 = 0$. La recta que pasa por $P_0$ y es perpendicular a $\pi$ tiene vector director $\vec{n} = (2, -1, 2)$, por lo que sus ecuaciones son $x = 2 + 2t$, $y = -t$, $z = 4 + 2t$. Al sustituir en la ecuación del plano se obtiene
$$
2\,(2 + 2t) + t + 2\,(4 + 2t) - 3 = 0
\qquad
\Longrightarrow
\qquad
9 + 9t = 0
\qquad
\Longrightarrow
\qquad
t = -1 ,
$$
por lo que $H(0, 1, 2)$. La distancia es $\overline{P_0 H} = \sqrt{4 + 1 + 4} = 3$, como indica la fórmula. El simétrico de $P_0$ respecto al plano es el punto que, junto con el punto inicial, determina un segmento de punto medio $H$. Se obtiene con $t = -2$, es decir, $P_0'(-2, 2, 0)$.
:::

:::osservazione{#distanza-piani-paralleli titolo="Distancia entre dos planos paralelos"}
La distancia entre dos planos paralelos es la distancia de un punto cualquiera del primero al segundo. Si las ecuaciones de los dos planos se escriben con los mismos coeficientes de las incógnitas, $ax + by + cz + d = 0$ y $ax + by + cz + d' = 0$, la distancia es
$$
\frac{|d - d'|}{\sqrt{a^2 + b^2 + c^2}} .
$$
Para los planos $2x - y + 2z - 3 = 0$ y $2x - y + 2z + 6 = 0$, la distancia es $\dfrac{|-3 - 6|}{3} = 3$. Se obtiene el mismo valor a partir del punto $(0, -3, 0)$ del primer plano, cuya distancia al segundo es $\dfrac{|0 + 3 + 0 + 6|}{3} = 3$.
:::

:::teorema{#distanza-punto-retta titolo="Distancia de un punto a una recta"}
La distancia del punto $P$ a la recta $r$ es la longitud del segmento $PH$, donde $H$ es el punto de $r$ tal que $PH$ es perpendicular a $r$ cuando el punto es exterior a la recta. Si el punto pertenece a ella, coincide con su proyección y la distancia es cero. El punto $H$ se halla intersecando $r$ con el plano que pasa por $P$ y es perpendicular a $r$. Otra posibilidad, si $A$ es un punto de $r$ y $\vec{v}$ es uno de sus vectores directores, es utilizar la fórmula
$$
d(P, r) = \frac{\left| \overrightarrow{AP} \times \vec{v} \right|}{|\vec{v}|} ,
$$
ya que el numerador es el área del paralelogramo de lados $\overrightarrow{AP}$ y $\vec{v}$, el denominador es su base y la distancia es su altura.

::grafico{assi=0 uguale=1 linee="-1,0 6.2,0" vettori="0,0,1.6,0,v" segmenti="3,2,3,0;0,0,3,2" punti="0,0,pieno,A;3,2,pieno,P;3,0,pieno,H" etichette="6.3,0.15,r;3.15,0.9,d" xmin=-1.5 xmax=7 ymin=-0.8 ymax=2.8 titolo="En el plano que contiene el punto $P$ y la recta $r$, la distancia $d$ es la altura del paralelogramo de lados $\overrightarrow{AP}$ y $\vec{v}$ respecto a la base $\vec{v}$"}

Por ejemplo, se consideran la recta $r : x = 1 + t$, $y = 2t$, $z = -1 + 2t$ y el punto $P(4, 0, 2)$. El plano que pasa por $P$ y es perpendicular a $r$ tiene vector normal $\vec{v} = (1, 2, 2)$, por lo que su ecuación es $(x - 4) + 2y + 2\,(z - 2) = 0$, es decir, $x + 2y + 2z - 8 = 0$. Al sustituir las ecuaciones de $r$ se obtiene
$$
1 + t + 4t - 2 + 4t - 8 = 0
\qquad
\Longrightarrow
\qquad
9t - 9 = 0
\qquad
\Longrightarrow
\qquad
t = 1 ,
$$
por lo que $H(2, 2, 1)$ y $d(P, r) = \overline{PH} = \sqrt{4 + 4 + 1} = 3$. Con la segunda fórmula, al tomar $A(1, 0, -1)$ se obtiene $\overrightarrow{AP} = (3, 0, 3)$ y $\overrightarrow{AP} \times \vec{v} = (-6, -3, 6)$, cuyo módulo es $9$. Al dividir entre $|\vec{v}| = 3$ se obtiene de nuevo $3$.
:::

## Superficie esférica y plano tangente

:::definizione{#superficie-sferica titolo="Superficie esférica"}
La **superficie esférica** de centro $C(\alpha, \beta, \gamma)$ y radio $R > 0$ es el conjunto de los puntos del espacio que están a distancia $R$ de $C$. Por la fórmula de la distancia, un punto $P(x, y, z)$ pertenece a ella si y solo si
$$
(x - \alpha)^2 + (y - \beta)^2 + (z - \gamma)^2 = R^2 .
$$
Al desarrollar los cuadrados se obtiene una ecuación de la forma
$$
x^2 + y^2 + z^2 + ax + by + cz + d = 0 ,
\qquad
\text{con } a = -2\alpha , \quad b = -2\beta , \quad c = -2\gamma , \quad d = \alpha^2 + \beta^2 + \gamma^2 - R^2 .
$$
Por ejemplo, la superficie esférica de centro $C(1, -2, 3)$ y radio $4$ tiene ecuación $(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 16$, es decir, $x^2 + y^2 + z^2 - 2x + 4y - 6z - 2 = 0$, porque $1 + 4 + 9 - 16 = -2$. Los puntos interiores de la esfera son aquellos cuya distancia a $C$ es menor que $R$.
:::

:::teorema{#equazione-sfera titolo="Centro y radio a partir de la ecuación"}
La ecuación $x^2 + y^2 + z^2 + ax + by + cz + d = 0$ representa una superficie esférica si y solo si
$$
\frac{a^2}{4} + \frac{b^2}{4} + \frac{c^2}{4} - d > 0 .
$$
En ese caso, el centro y el radio son
$$
C\left( -\frac{a}{2}, -\frac{b}{2}, -\frac{c}{2} \right) ,
\qquad
R = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} + \frac{c^2}{4} - d} .
$$
Las fórmulas se obtienen comparando la ecuación con la de la definición. Para $x^2 + y^2 + z^2 - 4x + 2y + 6z + 5 = 0$ se tiene $C(2, -1, -3)$ y $R^2 = 4 + 1 + 9 - 5 = 9$, por lo que $R = 3$.
:::

:::attenzione
Una ecuación de segundo grado en $x$, $y$ y $z$ no siempre representa una superficie esférica. Para que la represente es necesario que los coeficientes de $x^2$, $y^2$ y $z^2$ sean iguales y no nulos y que no aparezcan términos como $xy$. Además, debe cumplirse la condición sobre el radio. Por ejemplo, $x^2 + y^2 + z^2 + 2x + 5 = 0$ no representa ningún punto porque se escribe $(x + 1)^2 + y^2 + z^2 = -4$ y el primer miembro nunca es negativo.
:::

:::teorema{#posizione-piano-sfera titolo="Posición de un plano respecto a una superficie esférica"}
Sean $C$ el centro y $R$ el radio de una superficie esférica y sea $\delta$ la distancia de $C$ a un plano $\pi$.

- Si $\delta > R$, el plano es **exterior** y no tiene puntos en común con la superficie.
- Si $\delta = R$, el plano es **tangente** y tiene un único punto en común con la superficie.
- Si $\delta < R$, el plano es **secante** y corta la superficie en una circunferencia cuyo centro es la proyección $H$ de $C$ sobre el plano y cuyo radio es $r = \sqrt{R^2 - \delta^2}$.

Si el plano no pasa por el centro, el radio $r$ se obtiene aplicando el teorema de Pitágoras al triángulo rectángulo de vértices $C$, $H$ y un punto $Q$ de la circunferencia, ya que $\overline{CQ} = R$ y $\overline{CH} = \delta$. Si pasa por el centro, el radio de la sección coincide con el de la esfera. Para la superficie esférica de centro $C(1, 2, -1)$ y radio $5$ y el plano $z = 3$ se tiene $\delta = 3 - (-1) = 4 < 5$. Por tanto, el plano es secante y corta la superficie en la circunferencia de centro $H(1, 2, 3)$ y radio $r = \sqrt{25 - 16} = 3$.

::grafico{f="3+0*x" curve="1+5*cos(t),-1+5*sin(t),0,6.29" segmenti="1,-1,1,3;1,-1,4,3" punti="1,-1,pieno,C;1,3,pieno,H;4,3,pieno,Q" nomi="x,z" xmin=-6 xmax=8 ymin=-8 ymax=6 uguale=1 legenda="z = 3;(x - 1)^2 + (z + 1)^2 = 25" titolo="Sección por el plano $y = 2$ en la que se representan la superficie esférica de centro $C(1, 2, -1)$ y radio $5$ y el plano $z = 3$. En el triángulo $CHQ$ se tiene $\overline{CH} = 4$ y $\overline{CQ} = 5$, por lo que $\overline{HQ} = 3$"}

:::

:::teorema{#piano-tangente-sfera titolo="Plano tangente a una superficie esférica"}
El plano tangente a una superficie esférica de centro $C$ en un punto $T$ de la superficie es el plano que pasa por $T$ y es perpendicular al radio $CT$, es decir, el plano que pasa por $T$ y tiene vector normal $\overrightarrow{CT}$. En efecto, la distancia de $C$ a este plano es $\overline{CT} = R$.

En la superficie esférica $(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 9$, el punto $T(3, -1, 5)$ pertenece a la superficie porque $4 + 1 + 4 = 9$. Se tiene $\overrightarrow{CT} = (2, 1, 2)$, por lo que el plano tangente en $T$ es
$$
2\,(x - 3) + (y + 1) + 2\,(z - 5) = 0 ,
\qquad
\text{es decir}
\qquad
2x + y + 2z - 15 = 0 .
$$
El resultado se comprueba mediante la distancia, ya que $d(C, \pi) = \dfrac{|2 - 2 + 6 - 15|}{3} = 3 = R$.

::grafico{assi=0 uguale=1 f="4.243-x" curve="3*cos(t),3*sin(t),0,6.29" vettori="0,0,2.121,2.121" punti="0,0,pieno,C;2.121,2.121,pieno,T" etichette="4.1,0.55,π;0.75,1.3,R" xmin=-3.6 xmax=5 ymin=-3.6 ymax=4 legenda="0" titolo="Sección por un plano que contiene el centro $C$ y el punto de tangencia $T$. El plano tangente se ve como la recta perpendicular al radio $CT$ en el punto $T$"}

:::
