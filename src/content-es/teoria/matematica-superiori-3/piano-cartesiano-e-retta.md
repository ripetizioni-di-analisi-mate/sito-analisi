---
titolo: "Plano cartesiano y recta"
sommario: "De las coordenadas de los puntos a las ecuaciones de las rectas, las intersecciones y las distancias perpendiculares."
---

## Posición y distancia entre dos puntos

:::definizione{#coordinate titolo="Abscisa, ordenada y desplazamientos"}
El punto $P(x,y)$ se localiza mediante la **abscisa** $x$, que se lee en el eje horizontal, y la **ordenada** $y$, que se lee en el eje vertical. Para pasar de $A(x_1,y_1)$ a $B(x_2,y_2)$, los desplazamientos son $\Delta x=x_2-x_1$ y $\Delta y=y_2-y_1$. Si $\Delta x<0$, nos movemos hacia la izquierda. Si $\Delta y<0$, nos movemos hacia abajo. Los desplazamientos pueden ser negativos, mientras que las longitudes de los segmentos son no negativas.
:::

::::teorema{#distanza titolo="Distancia entre dos puntos"}
En un plano cartesiano con ejes perpendiculares y la misma unidad en ambos ejes, la distancia entre $A(x_1,y_1)$ y $B(x_2,y_2)$ es
$$
AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.
$$

:::dimostrazione
Se introduce el punto $C(x_2,y_1)$, de modo que $AC$ es horizontal y $CB$ es vertical. Cuando ambos desplazamientos son distintos de cero, las longitudes de los catetos son $|\Delta x|$ y $|\Delta y|$. Por el teorema de Pitágoras, $AB^2=|\Delta x|^2+|\Delta y|^2$, de donde se deduce la fórmula. Si un desplazamiento es cero, la misma expresión da el valor absoluto del otro. Si ambos son cero, los dos puntos coinciden y la distancia es cero.
:::
::::

:::esempio{titolo="Una diferencia negativa en el cálculo de una distancia"}
Para $A(-2,3)$ y $B(1,-1)$, los desplazamientos son $1-(-2)=3$ y $-1-3=-4$. El primer cateto mide $3$ y el segundo mide $4$. Se obtiene $AB=\sqrt{3^2+(-4)^2}=5$.

::grafico{segmenti="-2,3,1,3;1,3,1,-1" linee="-2,3 1,-1" punti="-2,3,pieno,A;1,-1,pieno,B;1,3,pieno,C" etichette="-0.8,3.4,3;1.2,0.9,4" xmin=-4 xmax=4 ymin=-3 ymax=5 uguale=1 titolo="Los desplazamientos son $3$ y $-4$, mientras que los catetos miden $3$ y $4$."}

:::

:::esempio{titolo="La distancia al centro como condición sobre las coordenadas"}
Se buscan los puntos $P(x,1)$ que distan $5$ de $A(2,4)$. La segunda coordenada de $P$ es fija, por lo que el desplazamiento vertical de $A$ a $P$ es $1-4=-3$. El teorema de Pitágoras da
$$
AP^2=(x-2)^2+9.
$$
Como $AP$ es una longitud, la condición $AP=5$ equivale a $AP^2=25$. Se deduce, por tanto, $(x-2)^2=16$. La diferencia $x-2$ puede valer $4$ o $-4$, de modo que se obtiene $x=6$ o $x=-2$. Las dos soluciones se encuentran en la misma horizontal y sus abscisas están cuatro unidades a la derecha y a la izquierda de la abscisa de $A$.

Si la distancia pedida fuera $3$, el único punto sería $(2,1)$, justo debajo de $A$. Una distancia menor que $3$ sería imposible porque al cuadrado del desplazamiento vertical siempre se le suma un cuadrado no negativo. Geométricamente, la recta corta en dos puntos a la circunferencia de radio $5$, mientras que toca en un solo punto a la de radio $3$.

::grafico{f="1" curve="2+5*cos(t),4+5*sin(t),0,6.28318530718" legenda="y=1;(x-2)^2+(y-4)^2=25" xmin=-4 xmax=8 ymin=-2 ymax=10 uguale=1 punti="2,4,pieno,A;-2,1,pieno,P₁;6,1,pieno,P₂" segmenti="2,4,-2,1;2,4,6,1" titolo="Ambos puntos de intersección distan $5$ de $A$."}

:::

## Puntos medios y simetría central

::::teorema{#medio titolo="La mitad del desplazamiento"}
El **punto medio** $M$ del segmento $AB$ tiene coordenadas
$$
M\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right).
$$

:::dimostrazione
Moverse de $A$ hacia $B$ a lo largo del segmento implica recorrer la misma fracción del desplazamiento horizontal y del vertical. Al llegar a $M$ se ha recorrido la mitad de ambos, por lo que
$$
\begin{aligned}
x_M&=x_1+\frac{x_2-x_1}{2}=\frac{x_1+x_2}{2},\\[4pt]
y_M&=y_1+\frac{y_2-y_1}{2}=\frac{y_1+y_2}{2}.
\end{aligned}
$$
De este modo, los desplazamientos de $A$ a $M$ y de $M$ a $B$ son iguales en ambas coordenadas.
:::
::::

:::esempio{titolo="Cómo hallar un extremo a partir del punto medio del segmento"}
Para $A(-2,1)$ y $B(4,5)$, las medias dan $M(1,3)$. Si, en cambio, se conocen $A(-2,1)$ y $M(1,3)$, al pasar de $A$ a $M$ se suma $3$ a la abscisa y $2$ a la ordenada. Al repetir el desplazamiento se obtiene $B(4,5)$. Al despejar las coordenadas del extremo se obtiene $x_B=2x_M-x_A$ y $y_B=2y_M-y_A$. Los puntos $A$ y $B$ son simétricos entre sí respecto del centro $M$.
:::

:::esempio{titolo="Punto medio de un segmento y centro de un rectángulo"}
Un rectángulo con lados paralelos a los ejes tiene vértices opuestos $A(-2,-1)$ y $C(4,3)$. Los otros dos vértices son $B(4,-1)$ y $D(-2,3)$, porque en cada lado horizontal se conserva la ordenada y en cada lado vertical se conserva la abscisa. El punto medio de la diagonal $AC$ es
$$
M\left(\frac{-2+4}{2},\frac{-1+3}{2}\right)=(1,1).
$$
Al calcular el punto medio de $BD$ se obtienen las mismas coordenadas, porque los sumandos de las medias son los mismos en distinto orden. Por tanto, el punto $M$ pertenece a ambas diagonales y es su punto de intersección.

El centro permite distinguir los pares de vértices opuestos. Por ejemplo, para hallar el simétrico de $A$ respecto de $M$, se repite el desplazamiento $(3,2)$ de $A$ a $M$ y se llega precisamente a $C$. En cambio, si solo se reflejara la abscisa respecto de $x=1$, se obtendría $B$ y la ordenada se mantendría igual. Así se aprecia la diferencia entre una simetría central y una simetría respecto de una recta.

::grafico{linee="-2,-1 4,-1 4,3 -2,3 -2,-1" segmenti="-2,-1,4,3;4,-1,-2,3" punti="-2,-1,pieno,A;4,-1,pieno,B;4,3,pieno,C;-2,3,pieno,D;1,1,pieno,M" xmin=-4 xmax=6 ymin=-3 ymax=5 uguale=1 titolo="Las dos diagonales tienen en común su punto medio $M$."}

:::

## Ecuaciones de las rectas

:::definizione{#equazione titolo="Forma implícita, pendiente y ordenada en el origen"}
La ecuación **implícita** de una recta es $ax+by+c=0$, donde al menos uno de los coeficientes $a$ y $b$ es distinto de cero. Un punto pertenece a la recta cuando sus coordenadas satisfacen la ecuación. Si $b\neq0$, al despejar $y$ se obtiene la **forma explícita**
$$
y=mx+q,\qquad m=-\frac{a}{b},\qquad q=-\frac{c}{b}.
$$
El coeficiente $m$ es la *pendiente*. Para un desplazamiento horizontal igual a $1$, la ordenada varía en $m$. El número $q$ es la ordenada del punto de abscisa $0$. Si $b=0$, entonces $a\neq 0$ y la recta es vertical, de ecuación $x=-\dfrac{c}{a}$.
:::

:::esempio{titolo="Cómo identificar la pendiente en la ecuación"}
Para la recta $2x+4y-8=0$ se obtiene
$$
4y=-2x+8\qquad\Longrightarrow\qquad y=-\frac{1}{2}x+2.
$$
La recta pasa por $(0,2)$ y, por cada incremento de $2$ en la abscisa, la ordenada disminuye en $1$. Por ejemplo, un segundo punto es $(2,1)$. La intersección con el eje $x$ es $(4,0)$, ya que al imponer $y=0$ se obtiene $2x-8=0$.

::grafico{f="-0.5*x+2" legenda="y=-\frac{1}{2}x+2" segmenti="0,2,2,2;2,2,2,1" punti="0,2;2,1;4,0" xmin=-2 xmax=6 ymin=-3 ymax=5 uguale=1 titolo="Al avanzar $2$ en horizontal, la recta desciende $1$."}

:::

:::osservazione{titolo="Ecuaciones equivalentes"}
Al multiplicar toda la ecuación por un número distinto de cero se conserva el conjunto de soluciones. Por ejemplo, $2x+4y-8=0$ y $x+2y-4=0$ describen la misma recta. En cambio, la ecuación $4x-8=0$ describe la vertical $x=2$. Cualquier valor de $y$ satisface la ecuación cuando $x=2$, de modo que esta recta tiene infinitas ordenadas para una misma abscisa.
:::

:::esempio{titolo="Cortes con los ejes y forma implícita"}
La recta $3x+2y=6$ corta al eje horizontal en un punto con $y=0$. Al sustituir se obtiene $x=2$, de modo que el punto de corte con el eje horizontal es $(2,0)$. Para el eje vertical se toma $x=0$ y se obtiene el punto $(0,3)$. La forma explícita
$$
y=-\frac32x+3
$$
confirma la ordenada en el origen $3$. La pendiente es negativa porque al pasar de $(0,3)$ a $(2,0)$ se avanza dos unidades y se desciende tres. En sentido contrario se sube tres unidades al desplazarse dos hacia la izquierda y el cociente $\dfrac3{-2}$ sigue siendo el mismo.

En las rectas verticales y horizontales, los cortes con los ejes se identifican directamente en la ecuación. La vertical $x=2$ corta al eje $x$ en $(2,0)$ y es paralela al eje $y$. La horizontal $y=3$ corta al eje $y$ en $(0,3)$ y es paralela al eje $x$. Si la recta coincide con un eje, su intersección con ese eje es la propia recta.

::grafico{f="-1.5*x+3;3" curve="2,t,-2,5" legenda="3x+2y=6;y=3;x=2" punti="0,3,pieno,B;2,0,pieno,A" xmin=-2 xmax=5 ymin=-2 ymax=5 uguale=1 titolo="La recta oblicua corta a ambos ejes."}

:::

## La recta que pasa por dos puntos

::::teorema{#due-punti titolo="De los desplazamientos a la pendiente"}
Dados dos puntos distintos $A(x_1,y_1)$ y $B(x_2,y_2)$ con $x_1\neq x_2$, la recta que los une tiene ecuación
$$
m=\frac{y_2-y_1}{x_2-x_1},\qquad y-y_1=m(x-x_1).
$$
Si $x_1=x_2$ y las ordenadas son distintas, la recta es $x=x_1$.

:::dimostrazione
Si la recta se expresa en forma explícita, los dos puntos cumplen $y_1=mx_1+q$ y $y_2=mx_2+q$. Al restar las igualdades se elimina $q$ y se obtiene $y_2-y_1=m(x_2-x_1)$. La diferencia $x_2-x_1$ es distinta de cero, por lo que se puede dividir por ella. Para obtener la segunda fórmula, se escribe $y=mx+q$ y se resta la igualdad $y_1=mx_1+q$. Si las abscisas coinciden y las ordenadas son distintas, a una misma abscisa deben corresponderle dos ordenadas, por lo que la recta es vertical.
:::
::::

:::esempio{titolo="Una pendiente que se simplifica"}
Para $A(-1,4)$ y $B(2,-2)$ se tiene
$$
\begin{aligned}
m&=\frac{-2-4}{2-(-1)}=\frac{-6}{3}=-2,\\[4pt]
y-4&=-2(x+1),\\[4pt]
y&=-2x+2.
\end{aligned}
$$
Se comprueba que para $x=-1$ la ordenada es $4$ y para $x=2$ es $-2$. En el cociente se pueden intercambiar los dos puntos siempre que se cambie el orden en ambas diferencias. En ese caso, tanto el numerador como el denominador cambian de signo y el cociente sigue siendo el mismo.
:::

:::esempio{titolo="Tres puntos en una misma recta"}
Como los dos primeros puntos $A(-2,1)$ y $B(2,3)$ tienen abscisas distintas, determinan la recta de pendiente $\dfrac{3-1}{2-(-2)}=\dfrac12$. Su ecuación en forma punto-pendiente usando $A$ es
$$
y-1=\frac12(x+2).
$$
Para determinar si $C(6,5)$ está alineado con $A$ y $B$, se impone $x=6$. Se obtiene $y-1=4$ y, por tanto, $y=5$, que coincide con la ordenada de $C$. En cambio, el punto $(6,4)$, pese a tener la misma abscisa que $C$, queda una unidad por debajo de la recta.

El mismo criterio se puede formular comparando los desplazamientos. De $A$ a $B$ se suma $(4,2)$ y de $B$ a $C$ se vuelve a sumar $(4,2)$. Por tanto, los tres puntos están alineados y $B$ es el punto medio de $AC$. Si los dos primeros puntos tuvieran la misma abscisa, el criterio sería que el tercer punto también tuviera esa abscisa. En ese caso la recta es vertical y no se puede calcular el cociente entre los dos desplazamientos.

::grafico{f="0.5*x+2" legenda="y=\dfrac12x+2" xmin=-4 xmax=8 ymin=-1 ymax=7 punti="-2,1,pieno,A;2,3,pieno,B;6,5,pieno,C;6,4,vuoto" titolo="El punto $C(6,5)$ pertenece a la recta y $(6,4)$ queda por debajo de ella."}

:::

## Paralelismo y coincidencia

:::teorema{#parallele titolo="Rectas con la misma dirección"}
Dos rectas no verticales tienen la misma dirección si sus pendientes coinciden. En ese caso, si sus ordenadas en el origen son distintas, son **paralelas distintas** y, si tienen la misma ordenada en el origen, coinciden. En efecto, al restar las ordenadas de ambas rectas para un mismo valor de $x$, la diferencia es la constante $q_2-q_1$. Dos rectas verticales distintas son paralelas porque sus abscisas son fijas y distintas.
:::

:::esempio{titolo="La paralela en forma implícita"}
Para construir la paralela a $2x-y+3=0$ que pasa por $P(2,-1)$ se conserva la parte $2x-y$, que determina la dirección. Por tanto, se busca una recta $2x-y+c=0$. Al imponer que pase por $P$ se obtiene $2\cdot2-(-1)+c=0$, de donde $c=-5$, y la recta es $2x-y-5=0$. Ambas tienen pendiente $2$. Las ordenadas en el origen son $3$ y $-5$, respectivamente, por lo que las rectas son distintas.
:::

:::osservazione{titolo="Cómo comprobar la dirección sin despejar y"}
Las rectas $a_1x+b_1y+c_1=0$ y $a_2x+b_2y+c_2=0$ tienen la misma dirección si y solo si $a_1b_2-a_2b_1=0$. Si ambos coeficientes de $y$ son distintos de cero, la igualdad se obtiene comparando $-\dfrac{a_1}{b_1}$ y $-\dfrac{a_2}{b_2}$. Si una recta es vertical, el criterio exige que la otra también lo sea. Para determinar si coinciden, una vez comprobada la dirección, se puede tomar un punto de una recta y comprobar si pertenece a la otra.
:::

:::esempio{titolo="Separación vertical y distancia entre dos rectas"}
Las rectas $r:y=2x+1$ y $s:y=2x+6$ tienen la misma pendiente y distintas ordenadas en el origen. Para una abscisa fija, la diferencia entre las ordenadas siempre es $(2x+6)-(2x+1)=5$. Por ejemplo, los puntos $(0,1)$ y $(0,6)$ están separados por cinco unidades en dirección vertical. Por tanto, el segmento que los une mide la separación para una misma abscisa.

Sin embargo, la distancia entre las dos rectas es la longitud de un segmento perpendicular a ambas. Para calcularla se puede tomar $(0,1)$ en $r$ y utilizar la ecuación $2x-y+6=0$ para $s$. Se obtiene
$$
d=\frac{|2\cdot0-1+6|}{\sqrt{2^2+(-1)^2}}
=\frac5{\sqrt5}=\sqrt5 .
$$
El valor es menor que $5$ porque el segmento vertical no forma un ángulo recto con las dos rectas oblicuas. La separación vertical y la distancia perpendicular coinciden cuando las rectas son horizontales.

::grafico{f="2*x+1;2*x+6" xmin=-4 xmax=3 ymin=-3 ymax=8 uguale=1 punti="0,1,pieno,P;0,6,pieno,Q;-2,2,pieno,H" segmenti="0,1,0,6;0,1,-2,2" titolo="El segmento $PQ$ es vertical, mientras que $PH$ es perpendicular a las rectas."}

:::

## Recta perpendicular

::::teorema{#perpendicolari titolo="Direcciones que forman un ángulo recto"}
Dos rectas no verticales son **perpendiculares** si y solo si $m_1m_2=-1$. Una recta vertical es perpendicular a una horizontal. Para las ecuaciones implícitas, el criterio que también incluye estos dos casos es
$$
a_1a_2+b_1b_2=0.
$$

:::dimostrazione
En una recta de pendiente $m$, un posible desplazamiento a lo largo de la recta tiene componentes $(1,m)$. Un giro de un ángulo recto en sentido antihorario lo transforma en $(-m,1)$. Si $m\neq0$, esta nueva dirección tiene pendiente $\dfrac{1}{-m}=-\dfrac{1}{m}$. Si $m=0$, el nuevo desplazamiento tiene abscisa cero y la dirección es vertical. En una recta dada en forma implícita, el desplazamiento $(b,-a)$ conserva el valor de $ax+by$, ya que $ab+b(-a)=0$. El producto escalar de los vectores de desplazamiento de las dos rectas es $b_1b_2+(-a_1)(-a_2)=a_1a_2+b_1b_2$. Vale cero exactamente cuando las direcciones forman un ángulo recto.
:::
::::

:::esempio{titolo="La perpendicular a una recta oblicua"}
La recta $y=2x+1$ tiene pendiente $2$, por lo que su perpendicular tiene pendiente $-\dfrac{1}{2}$. La que pasa por $P(2,3)$ cumple $y-3=-\dfrac{1}{2}(x-2)$. Al desarrollar se obtiene $y=-\dfrac{1}{2}x+4$. El producto de las pendientes es $-1$ y para $x=2$ la ordenada es $3$, por lo que se cumplen las dos condiciones pedidas.
:::

:::esempio{#asse-segmento titolo="Mediatriz de un segmento oblicuo"}
La **mediatriz de un segmento** es la recta perpendicular al segmento que pasa por su punto medio. Sean $A(-1,1)$ y $B(3,3)$. El punto medio es $M(1,2)$ y la pendiente del segmento es $\dfrac{3-1}{3-(-1)}=\dfrac12$. La mediatriz tiene pendiente $-2$, por lo que su ecuación es
$$
y-2=-2(x-1)\qquad\Longleftrightarrow\qquad y=-2x+4.
$$
El punto $P(2,0)$ pertenece a la mediatriz. Al aplicar la fórmula de la distancia se obtiene $PA=\sqrt{3^2+(-1)^2}=\sqrt{10}$ y $PB=\sqrt{(-1)^2+(-3)^2}=\sqrt{10}$. También $M$ equidista de $A$ y $B$ porque es el punto medio. Para cualquier punto de la mediatriz distinto de $M$, la igualdad se deduce de la congruencia de los dos triángulos rectángulos $PMA$ y $PMB$, con $MA$ y $MB$ de la misma longitud y $PM$ en común.
:::

:::esempio{titolo="La altura de un triángulo a partir de un lado"}
Sean $A(0,0)$, $B(4,2)$ y $C(2,4)$ los vértices de un triángulo. El lado $AB$ está contenido en la recta $y=\dfrac12x$. La altura correspondiente a $AB$ parte de $C$ y tiene pendiente $-2$, por lo que su recta es $y-4=-2(x-2)$, es decir, $y=-2x+8$. El pie $H$ debe pertenecer a ambas rectas, por lo que
$$
\begin{aligned}
\frac12x&=-2x+8,\\[4pt]
\frac52x&=8,\\[4pt]
x_H&=\frac{16}{5},\qquad y_H=\frac85.
\end{aligned}
$$
La abscisa del pie está comprendida entre las de $A$ y $B$, de modo que aquí el pie cae en el propio lado. La base mide $AB=2\sqrt5$. La distancia de $C$ a $x-2y=0$ es $\dfrac{|2-8|}{\sqrt5}=\dfrac6{\sqrt5}$. Por tanto, el área es $\dfrac12\cdot2\sqrt5\cdot\dfrac6{\sqrt5}=6$. La misma fórmula del área utiliza la distancia a la recta que contiene el lado incluso cuando el pie cae en su prolongación.

::grafico{f="0.5*x" legenda="y=\dfrac12x" linee="0,0 4,2 2,4 0,0" segmenti="2,4,3.2,1.6" punti="0,0,pieno,A;4,2,pieno,B;2,4,pieno,C;3.2,1.6,pieno,H" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 titolo="La altura trazada desde $C$ corta al lado $AB$ en el pie $H$."}

:::

## Intersecciones como soluciones de un sistema

:::teorema{#intersezioni titolo="Puntos comunes a dos rectas"}
Un punto es común a dos rectas cuando sus coordenadas satisfacen ambas ecuaciones. El sistema tiene una sola solución si las rectas tienen direcciones distintas. No tiene soluciones si son paralelas distintas. Tiene infinitas soluciones si coinciden, porque cada punto de una recta pertenece también a la otra.
:::

:::esempio{titolo="Intersección de dos rectas en forma explícita"}
Para las rectas $y=2x+1$ y $y=-x+4$, las dos expresiones de la ordenada son iguales en el punto común. Se calcula
$$
\begin{aligned}
2x+1&=-x+4\\[4pt]
3x&=3\\[4pt]
x&=1,\qquad y=2\cdot1+1=3 .
\end{aligned}
$$
El punto es $P(1,3)$. También se cumple la otra ecuación, ya que $-1+4=3$.

::grafico{f="2*x+1;-x+4" xmin=-2 xmax=4 ymin=-3 ymax=8 punti="1,3,pieno,P" titolo="Para $x=1$ las dos rectas tienen la misma ordenada $3$."}

:::

:::esempio{titolo="Cómo reconocer un sistema incompatible"}
En $2x-y=1$ y $4x-2y=3$, el doble del primer miembro de la primera ecuación es igual al primer miembro de la segunda. Por eso, un punto que satisficiera la primera daría $4x-2y=2$ y no podría dar $3$. Las rectas son paralelas distintas. Si en la segunda ecuación el término independiente fuera $2$, las dos ecuaciones serían equivalentes y las rectas coincidirían.
:::

:::esempio{titolo="Una intersección para comparar dos tarifas"}
Dos tarifas dan costes en euros de $C_1(n)=3n+2$ y $C_2(n)=2n+6$ para un número entero no negativo $n$ de entradas. Primero se comparan las rectas que prolongan las dos gráficas imponiendo $3n+2=2n+6$. Se obtiene $n=4$ y el coste común es de $14$ euros. Como $4$ es un número de entradas admisible, los dos costes coinciden realmente en el punto de intersección.

Para averiguar también qué tarifa es más barata se considera la diferencia $C_1(n)-C_2(n)=n-4$. Para $0\leq n<4$ la primera cuesta menos, mientras que para $n>4$ cuesta menos la segunda. En la gráfica, la primera recta empieza más abajo porque su coste fijo es $2$ y el de la segunda, $6$. Su mayor pendiente hace que supere a la otra después de la intersección. Si de la igualdad se hubiera obtenido un número no entero, las rectas se habrían cortado igualmente, pero ningún número posible de entradas habría dado el mismo coste.

::grafico{f="3*x+2;2*x+6" legenda="C_1(n)=3n+2;C_2(n)=2n+6" nomi="n,C" xmin=-1 xmax=8 ymin=-2 ymax=28 punti="0,2;0,6;4,14,pieno,P" segmenti="4,0,4,14;0,14,4,14" titolo="Con cuatro entradas, las dos tarifas dan el mismo coste."}

:::

## Distancia de un punto a una recta

::::teorema{#punto-retta titolo="El segmento perpendicular"}
La distancia de $P(x_0,y_0)$ a la recta $ax+by+c=0$, con $(a,b)\neq(0,0)$, es la longitud del segmento que une $P$ con el **pie** $H$ de la perpendicular. Se cumple
$$
d=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.
$$

:::dimostrazione
El desplazamiento $(a,b)$ es perpendicular a la recta porque su producto escalar con el vector director $(b,-a)$ vale cero. Por tanto, $H=(x_0-ta,y_0-tb)$ para cierto número $t$. Como $H$ pertenece a la recta, se tiene
$$
\begin{aligned}
a(x_0-ta)+b(y_0-tb)+c&=0\\[4pt]
t&=\frac{ax_0+by_0+c}{a^2+b^2}.
\end{aligned}
$$
La longitud de $PH$ es $|t|\sqrt{a^2+b^2}$, de donde se deduce la fórmula. Si $P$ pertenece a la recta, entonces $H=P$ y la distancia es cero. En caso contrario, para todo punto $Q$ de la recta distinto de $H$, $PHQ$ es un triángulo rectángulo y $PQ^2=PH^2+HQ^2$, por lo que $PQ>PH$.
:::
::::

:::esempio{titolo="Distancia al origen y pie de la perpendicular"}
Consideremos el punto $P(0,0)$ y la recta $3x+4y-10=0$. El numerador de la fórmula vale $|-10|=10$ y el denominador es $\sqrt{9+16}=5$. La distancia es $2$. Para hallar $H$ se utiliza $t=-\dfrac{10}{25}=-\dfrac{2}{5}$. Se obtiene $H\left(\dfrac{6}{5},\dfrac{8}{5}\right)$. El punto pertenece a la recta porque $3\cdot\dfrac{6}{5}+4\cdot\dfrac{8}{5}=10$. El segmento $PH$ tiene la dirección $(3,4)$, perpendicular a la dirección $(4,-3)$ de la recta.

::grafico{f="(10-3*x)/4" legenda="3x+4y-10=0" segmenti="0,0,1.2,1.6" punti="0,0,pieno,P;1.2,1.6,pieno,H" xmin=-2 xmax=5 ymin=-2 ymax=5 uguale=1 titolo="El segmento más corto entre $P$ y la recta mide $2$."}

:::

:::osservazione{titolo="La distancia depende de la recta y del punto"}
Si se multiplican $a$, $b$ y $c$ por $\lambda\neq0$, tanto el numerador como el denominador de la fórmula se multiplican por $|\lambda|$. Por tanto, la distancia no cambia. Esta propiedad permite utilizar cualquier ecuación equivalente y servirá para determinar si una recta es tangente a una circunferencia comparando la distancia desde su centro a la recta con el radio.
:::

:::esempio{#distanza-parallele titolo="Distancia entre dos rectas paralelas"}
Para las rectas $3x+4y=8$ y $3x+4y=18$, se puede aplicar la fórmula de la distancia a la segunda recta utilizando un punto cualquiera $P(x_0,y_0)$ de la primera. Como $3x_0+4y_0=8$, el numerador se puede calcular incluso sin hallar las dos coordenadas.
$$
d=\frac{|3x_0+4y_0-18|}{\sqrt{3^2+4^2}}
=\frac{|8-18|}{5}=2.
$$
La distancia es la misma cualquiera que sea el punto elegido en la primera recta, ya que el valor de $3x_0+4y_0$ es constante en esa recta. Si en las dos ecuaciones los coeficientes de $x$ e $y$ son proporcionales, primero se pueden reescribir las ecuaciones con el mismo par de coeficientes.
:::

:::esempio{titolo="Los puntos que equidistan de los ejes"}
La distancia de $P(x,y)$ al eje vertical $x=0$ es $|x|$, mientras que la distancia al eje horizontal $y=0$ es $|y|$. Para describir los puntos que equidistan de los ejes se resuelve $|x|=|y|$. Los dos miembros son no negativos, por lo que al elevarlos al cuadrado se obtiene una ecuación equivalente.
$$
\begin{aligned}
x^2&=y^2,\\[4pt]
(x-y)(x+y)&=0.
\end{aligned}
$$
Al menos un factor debe valer cero, por lo que se obtienen las rectas $y=x$ y $y=-x$. Por ejemplo, $P(-2,2)$ dista dos unidades de ambos ejes y pertenece a la segunda recta. El punto $Q(2,2)$ está a las mismas distancias y pertenece a la primera. Si solo se considerara la igualdad $x=y$, quedarían fuera todos los puntos con coordenadas opuestas y no nulas. El punto común a las dos rectas es el origen, que dista cero de ambos ejes.

::grafico{f="x;-x" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="-2,2,pieno,P;2,2,pieno,Q" segmenti="-2,0,-2,2;-2,2,0,2" titolo="Las dos bisectrices están formadas por los puntos que equidistan de los ejes."}

:::

:::esempio{titolo="Cómo hallar dos paralelas a una distancia dada"}
Se buscan todas las rectas paralelas a $3x+4y=0$ que distan $2$ de ella. Toda paralela puede escribirse en la forma $3x+4y=c$, porque los dos coeficientes fijan la dirección, mientras que $c$ modifica la posición. El origen pertenece a la primera recta. Al utilizarlo en la fórmula de la distancia se obtiene
$$
\frac{|c|}{\sqrt{3^2+4^2}}=2
\qquad\Longleftrightarrow\qquad |c|=10.
$$
Las dos soluciones son $c=10$ y $c=-10$. Los signos opuestos dan dos rectas situadas a ambos lados de la recta inicial. Para distinguir la separación vertical de la distancia perpendicular basta con observar dónde cortan las paralelas al eje $y$. Las ordenadas en el origen son $\dfrac52$ y $-\dfrac52$, mayores que $2$ en valor absoluto. Esto es compatible con la distancia pedida porque esos dos segmentos siguen el eje vertical y no la dirección perpendicular a las rectas.

::grafico{f="-0.75*x;2.5-0.75*x;-2.5-0.75*x" legenda="3x+4y=0;3x+4y=10;3x+4y=-10" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="0,0,pieno,O;1.2,1.6,pieno,H₁;-1.2,-1.6,pieno,H₂" segmenti="-1.2,-1.6,1.2,1.6" titolo="Las dos paralelas se encuentran en lados opuestos y ambas distan $2$ de la recta central."}

:::
