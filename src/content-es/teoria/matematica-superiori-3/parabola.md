---
titolo: "La parábola y los problemas de segundo grado"
sommario: "Del foco a la gráfica, con ejemplos sobre el vértice, los puntos de corte, las tangentes y los problemas de máximos."
---

## Foco, directriz y eje de simetría

:::definizione{#fuoco titolo="Foco y directriz"}
La **parábola** es el lugar geométrico de los puntos del plano que están a la misma distancia de un punto fijo $F$, llamado foco, y de una recta $d$, llamada directriz. El foco no pertenece a la directriz. La distancia a $d$ se mide a lo largo de la perpendicular a $d$ que pasa por el punto considerado.

Si $d$ es horizontal, la vertical que pasa por $F$ es el eje de simetría de la parábola. Si se representa por $h$ la abscisa del eje y por $k$ la ordenada del vértice, se puede escribir el foco como $F(h,k+p)$ y la directriz como $y=k-p$. El número $p\ne 0$ es el desplazamiento vertical desde el vértice $V(h,k)$ hasta el foco. Su valor absoluto también es la distancia de $V$ a la directriz.
:::

::::teorema{#equazione-distanze titolo="Ecuación a partir de las distancias"}
Con $F(h,k+p)$ y $d:y=k-p$, la ecuación de la parábola es
$$
(x-h)^2=4p(y-k).
$$
Como $(x-h)^2\ge 0$, para $p>0$ todos los puntos cumplen $y\ge k$ y para $p<0$ cumplen $y\le k$. En el eje $x=h$ se tiene $y=k$, por lo que el único punto de la parábola que está en el eje es precisamente el vértice.

:::dimostrazione
Para un punto $P(x,y)$ se escriben las dos distancias y se elevan al cuadrado. Ambas distancias son no negativas, por lo que la igualdad de sus cuadrados equivale a la igualdad inicial.
$$
\begin{aligned}
\sqrt{(x-h)^2+(y-k-p)^2}&=|y-k+p|\\[6pt]
(x-h)^2&=(y-k+p)^2-(y-k-p)^2\\[6pt]
&=4p(y-k).
\end{aligned}
$$
Si se sustituye $x=h+s$ o $x=h-s$, el cuadrado de la izquierda vale $s^2$ en ambos casos. Por tanto, a dos abscisas situadas a la misma distancia del eje les corresponde la misma ordenada.
:::
::::

:::esempio{titolo="Del dibujo a la ecuación"}
Sean $F(0,1)$ y $d:y=-1$. El vértice está a mitad de camino entre $F$ y el punto $D(0,-1)$ en el que el eje corta la directriz, por lo que $V=(0,0)$ y $p=1$. La ecuación es $x^2=4y$. El punto $P(2,1)$ pertenece a la curva porque $2^2=4\cdot 1$. Tanto el segmento horizontal $PF$ como el segmento perpendicular trazado desde $P$ hasta la directriz miden $2$.

::grafico{f="x^2/4;-1" legenda="y=\dfrac{x^2}{4};y=-1" xmin=-4 xmax=5 ymin=-2 ymax=4.5 uguale=1 punti="0,1,pieno,F;0,0,pieno,V;0,-1,pieno,D;2,1,pieno,P;2,-1,pieno,H" segmenti="0,1,2,1;2,-1,2,1" titolo="Las distancias PF y PH coinciden porque P pertenece a la parábola"}
:::

:::esempio{titolo="La directriz por encima del foco"}
Sean $F(1,-2)$ y $d:y=2$. El eje es la vertical que pasa por el foco, por lo que su ecuación es $x=1$. Su punto de corte con la directriz es $D(1,2)$. Como el vértice está en el eje y equidista de $F$ y de $D$, su ordenada es la media de $-2$ y $2$. Se obtiene $V(1,0)$. El parámetro $p$ es el desplazamiento del vértice al foco, por lo que en este caso vale $-2$ y la ecuación es $(x-1)^2=-8y$.

Para comprobar hacia dónde se abre la parábola se puede localizar un punto a la altura del foco. Al hacer $y=-2$ se obtiene $(x-1)^2=16$, por lo que las abscisas posibles son $-3$ y $5$. Para $P(5,-2)$ el segmento horizontal hasta $F$ mide $5-1=4$. El segmento vertical desde $P$ hasta la directriz mide $2-(-2)=4$. Por tanto, la curva pasa por $P$, del lado del foco. La misma ecuación excluye las ordenadas positivas porque para $y>0$ el segundo miembro sería negativo.

::grafico{f="-(x-1)^2/8;2" legenda="y=-\dfrac{(x-1)^2}{8};y=2" xmin=-4 xmax=7 ymin=-4 ymax=3 uguale=1 segmenti="1,-2,5,-2;5,-2,5,2" punti="1,-2,pieno,F;1,0,pieno,V;1,2,pieno,D;5,-2,pieno,P;5,2,pieno,H; -3,-2" titolo="El foco está por debajo del vértice. Los segmentos que van desde P hasta F y hasta la directriz miden ambos 4"}
:::

## Del trinomio a la forma canónica de la parábola

::::teorema{#vertice titolo="Cómo completar el cuadrado"}
Para $y=ax^2+bx+c$, con $a\ne 0$, el trinomio se puede escribir como $a(x-h)^2+k$. En esta forma se tiene $V=(h,k)$ y el eje de simetría es $x=h$. Si se representa el discriminante por $\Delta=b^2-4ac$, se obtiene
$$
h=-\frac{b}{2a},
\qquad
k=c-\frac{b^2}{4a}=-\frac{\Delta}{4a}.
$$
El signo de $a$ determina hacia dónde se abre la parábola. Si $a>0$, la ordenada mínima es $k$. Si $a<0$, la ordenada máxima es $k$. En ambos casos el valor extremo se alcanza para $x=h$.

:::dimostrazione
Se saca $a$ como factor común de los términos que contienen $x$ para obtener un cuadrado con coeficiente $1$ delante de $x^2$. En el cuadrado $(x+u)^2$ el coeficiente de $x$ es $2u$. Por tanto, para obtener $\dfrac{b}{a}$ se elige $u=\dfrac{b}{2a}$.
$$
\begin{aligned}
ax^2+bx+c
&=a\left(x^2+\frac{b}{a}x\right)+c\\[6pt]
&=a\left[\left(x+\frac{b}{2a}\right)^2
-\left(\frac{b}{2a}\right)^2\right]+c\\[6pt]
&=a\left(x+\frac{b}{2a}\right)^2
+c-\frac{b^2}{4a}.
\end{aligned}
$$
El cuadrado solo se anula para $x=-\dfrac{b}{2a}$. Por eso en ese punto se obtiene la ordenada extrema del trinomio.
:::
::::

:::esempio{titolo="Una parábola abierta hacia abajo"}
Para $y=-2x^2+8x-5$ se saca $-2$ como factor común de los términos en $x$ y se suma $4$ para completar el cuadrado. Se resta la misma cantidad antes de aplicar la propiedad distributiva al factor $-2$.
$$
\begin{aligned}
y&=-2(x^2-4x)-5\\
 &=-2\bigl[(x-2)^2-4\bigr]-5\\
 &=-2(x-2)^2+3.
\end{aligned}
$$
Se deduce que $V=(2,3)$. A una distancia de $1$ del eje, es decir, para $x=1$ y $x=3$, el término $-2(x-2)^2$ vale $-2$ y ambos puntos tienen ordenada $1$. La misma igualdad entre las ordenadas se cumple para cualquier par de abscisas simétricas. Como $a=-2$, a partir de la ecuación geométrica se obtiene $p=\dfrac{1}{4a}=-\dfrac18$. Por tanto, el foco está por debajo del vértice y la directriz, por encima.

::grafico{f="-2*(x-2)^2+3" xmin=-0.5 xmax=4.5 ymin=-8 ymax=4.5 punti="1,1,pieno,A;2,3,pieno,V;3,1,pieno,B" asintoti="x=2" titolo="A y B tienen la misma ordenada porque sus abscisas están a una unidad del eje de simetría"}
:::

:::esempio{titolo="Misma concavidad, distintas aberturas"}
Las parábolas $y=x^2$ y $y=4x^2$ tienen el vértice en el origen y se abren hacia arriba. A la altura $y=1$, la primera corta la recta horizontal en los puntos de abscisas $-1$ y $1$. Para la segunda, en cambio, se cumple $4x^2=1$, por lo que las abscisas son $-\dfrac12$ y $\dfrac12$. A la misma altura, la cuerda de la segunda parábola mide la mitad que la de la primera. En ambas ecuaciones el coeficiente de $x^2$ es positivo. La diferencia entre las aberturas depende de su valor absoluto.
:::

:::osservazione
En la expresión $f(x)=a(x-h)^2+k$, la cantidad $(x-h)^2$ mide el cuadrado de la distancia al eje. A la izquierda del eje, esta distancia disminuye cuando $x$ aumenta y se aproxima a $h$. A la derecha del eje aumenta cuando $x$ se aleja de $h$. Con $a>0$ las ordenadas varían en el mismo sentido, por lo que la función decrece para $x\le h$ y crece para $x\ge h$. Con $a<0$, al multiplicar por $a$ se invierte el sentido de la desigualdad y se obtiene la monotonía opuesta.

Por ejemplo, para $f(x)=-3(x-4)^2+2$ los puntos de abscisas $3$ y $5$ están ambos a una distancia de $1$ del eje. Sus ordenadas valen $-1$, mientras que $f(4)=2$. Entre $3$ y $4$ la ordenada aumenta y entre $4$ y $5$ disminuye. Que las ordenadas coincidan en los extremos del tramo $[3,5]$ indica que hay simetría, aunque en el interior la ordenada varía. Esto ayuda a decidir cuándo basta con comparar los extremos de un intervalo y cuándo hay que evaluar también la función en el vértice.
:::

::::teorema{#punti-stessa-ordinata titolo="El eje a partir de dos puntos a la misma altura"}
Sea $f(x)=ax^2+bx+c$, con $a\ne0$. Si $u$ y $v$ son abscisas distintas y $f(u)=f(v)$, la abscisa del eje de simetría es $\dfrac{u+v}{2}$. Esto permite hallar la abscisa del vértice cuando en la gráfica o en una tabla aparecen dos puntos a la misma altura, aunque ninguno de ellos esté en el eje $x$.

:::dimostrazione
Se restan los valores de $f$ para sacar el factor común $v-u$.
$$
\begin{aligned}
0 &= f(v)-f(u)\\
  &= a(v^2-u^2)+b(v-u)\\
  &= (v-u)\bigl(a(u+v)+b\bigr).
\end{aligned}
$$
Como $v-u\ne0$, el segundo factor es nulo. Se obtiene $\dfrac{u+v}{2}=-\dfrac{b}{2a}$, es decir, la abscisa del eje.
:::
::::

:::esempio{titolo="Cómo hallar el coeficiente cuadrático a partir de tres valores"}
Se sabe que $f(0)=f(4)=1$ y $f(2)=-3$. Los dos primeros valores determinan el eje $x=2$. El tercero es precisamente la ordenada del punto de la parábola situado en el eje, por lo que la forma más directa es $f(x)=a(x-2)^2-3$. Del dato $f(0)=1$ se obtiene $1=4a-3$ y, por tanto, $a=1$. Al sustituir la otra abscisa se obtiene $f(4)=(4-2)^2-3=1$, de acuerdo con el valor dado. Los puntos de abscisas $0$ y $4$ están a dos unidades del eje. En la fórmula, el cuadrado de esta distancia es $4$ y coincide con la diferencia de altura entre $-3$ y $1$.

::grafico{f="(x-2)^2-3;1" xmin=-1 xmax=5 ymin=-4.1 ymax=5.3 asintoti="x=2" punti="0,1,pieno,A;4,1,pieno,B;2,-3,pieno,V" titolo="La cuerda horizontal AB determina el eje que pasa por su punto medio"}
:::

## Ceros, ordenada en el origen y signo

:::teorema{#zeri titolo="Puntos de corte con los ejes"}
La gráfica de $f(x)=ax^2+bx+c$, con $a\ne 0$, corta el eje $y$ en $(0,c)$ porque en ese punto $x=0$. En cambio, los puntos del eje $x$ tienen ordenada nula, por lo que las abscisas de los puntos de corte con ese eje son las soluciones reales de $f(x)=0$.

- Si $\Delta>0$, la gráfica corta el eje $x$ en dos puntos distintos. Si $x_1<x_2$ son sus abscisas, se cumple $f(x)=a(x-x_1)(x-x_2)$. El signo de $f$ coincide con el de $a$ fuera de $[x_1,x_2]$ y es el opuesto entre las raíces.
- Si $\Delta=0$, la gráfica toca el eje $x$ en el vértice. El trinomio es $a(x-h)^2$, por lo que tiene el signo de $a$ para todo $x\ne h$.
- Si $\Delta<0$, la gráfica queda por completo por encima del eje $x$ si $a>0$ y por debajo si $a<0$. En efecto, $k=-\dfrac{\Delta}{4a}$ tiene el mismo signo que $a$ y $a(x-h)^2$ tiene ese signo o vale cero.
:::

:::esempio{titolo="Resolución gráfica de una inecuación"}
Queremos resolver $x^2-4x+3\le 0$. La factorización $x^2-4x+3=(x-1)(x-3)$ da los ceros $1$ y $3$. Para $x<1$ ambos factores son negativos, por lo que el producto es positivo. Para $1<x<3$ los factores tienen signos opuestos y el producto es negativo. Para $x>3$ ambos factores son positivos. Como la inecuación también admite la igualdad, la solución es $[1,3]$.

La abscisa del vértice es el punto medio entre las dos raíces, es decir, $2$. Al sustituir $x=2$ se obtiene la ordenada $-1$. El dibujo permite comprobar a la vez las raíces, el signo y el valor mínimo.

::grafico{f="x^2-4*x+3" xmin=-1 xmax=5 ymin=-2 ymax=8 punti="1,0;3,0;2,-1,pieno,V;0,3" titolo="En el intervalo cerrado [1, 3], la gráfica corta el eje x en los extremos y queda por debajo de él en el interior"}
:::

:::attenzione
La ecuación $(x-2)^2=0$ tiene una única solución $2$, que es una raíz doble. La gráfica de $y=(x-2)^2$ toca el eje en $(2,0)$. Como el cuadrado es positivo a ambos lados, el signo sigue siendo positivo para $x\ne2$.
:::

:::esempio{titolo="Número de intersecciones al variar un parámetro"}
Consideremos $f_q(x)=(x-1)^2+q$, con $q$ real. El parámetro $q$ es la ordenada mínima de la parábola. Por tanto, desplazarla hacia arriba o hacia abajo puede cambiar el número de ceros, mientras que el eje sigue siendo $x=1$. Al resolver $f_q(x)=0$ se obtiene $(x-1)^2=-q$. La distancia al eje de los puntos que satisfacen la ecuación depende de $-q$.

- Si $q=-1$, la distancia vale $1$ y se obtienen las abscisas $0$ y $2$. Entre estas dos abscisas el cuadrado es menor que $1$, por lo que $f_{-1}(x)<0$.
- Si $q=0$, la distancia es cero. El único punto común es $V(1,0)$ y el eje $x$ es tangente a la parábola.
- Si $q=2$, el cuadrado tendría que valer $-2$. La gráfica se mantiene por encima del eje y todas las ordenadas son mayores o iguales que $2$.

Los tres casos también se obtienen calculando el discriminante tras desarrollar la expresión, porque con $b=-2$, $a=1$ y $c=1+q$ se obtiene $\Delta=-4q$. La forma canónica permite identificar directamente el efecto de la traslación vertical.

::grafico{f="(x-1)^2-1;(x-1)^2;(x-1)^2+2" xmin=-2 xmax=4 ymin=-2.4 ymax=6.5 punti="0,0;2,0;1,0" titolo="Con el mismo eje de simetría vertical puede haber dos ceros, un punto de tangencia o ninguna intersección con el eje x"}
:::

## Cómo obtener la ecuación a partir de los datos

:::teorema{#equazione titolo="Dados el vértice y un punto"}
Si una parábola de eje vertical tiene vértice $V(h,k)$ y pasa por $P(x_P,y_P)$, con $x_P\ne h$, su ecuación se obtiene a partir de la forma $y=a(x-h)^2+k$. Al sustituir las coordenadas del punto se obtiene
$$
a=\frac{y_P-k}{(x_P-h)^2}.
$$
Si $y_P=k$ y se mantiene la condición de que las abscisas sean distintas, el cálculo da $a=0$ y los datos son incompatibles con una parábola de eje vertical. Si $x_P=h$, el punto solo pertenece a la parábola cuando coincide con el vértice. En ese caso, la condición de paso por el punto ya se cumple para todo $a\ne0$.
:::

:::esempio{titolo="Un vértice y un punto"}
Sean $V=(1,-2)$ y $P=(3,6)$. Al sustituir las coordenadas del punto se obtiene
$$
\begin{aligned}
6&=a(3-1)^2-2\\
8&=4a\\
a&=2 .
\end{aligned}
$$
La parábola buscada es $y=2(x-1)^2-2$. El punto $Q=(-1,6)$ se encuentra a la misma distancia del eje $x=1$ y tiene, por tanto, la misma ordenada que $P$. Al comprobar que la parábola pasa por $P$ se obtiene $2\cdot 2^2-2=6$, como se pedía.
:::

:::esempio{titolo="Tres puntos con abscisas distintas"}
Buscamos la gráfica de una función de segundo grado que pase por $(0,1)$, $(1,0)$ y $(3,4)$. Como conocemos tres puntos y no se nos da el vértice, partimos de $y=ax^2+bx+c$ y sustituimos los tres pares de coordenadas.
$$
\begin{cases}
c=1\\
a+b+c=0\\
9a+3b+c=4
\end{cases}
\qquad\Longrightarrow\qquad
\begin{cases}
c=1\\
a+b=-1\\
3a+b=1 .
\end{cases}
$$
Al restar la segunda ecuación del sistema de la derecha a la tercera se obtiene $2a=2$, por lo que $a=1$ y $b=-2$. El resultado es $y=x^2-2x+1$. El coeficiente $a$ es distinto de cero y los valores que toma la función para $x=0,1,3$ son $1,0,4$, respectivamente.

En general, tres puntos de abscisas distintas determinan a lo sumo un polinomio de grado menor o igual que dos. Si las gráficas de dos polinomios de ese grado pasaran por los mismos puntos, su diferencia tendría tres raíces distintas y tendría que ser el polinomio nulo. Si los tres puntos están alineados, el polinomio obtenido tiene grado menor o igual que uno, por lo que los datos no determinan una parábola.
:::

:::esempio{titolo="Dos ceros y un punto de ordenada conocida"}
Buscamos la parábola cuyos ceros son $-1$ y $3$ y que pasa por $P(1,4)$. Los ceros determinan los factores $x+1$ y $x-3$. Queda por hallar el coeficiente que multiplica todas las ordenadas.
$$
\begin{aligned}
y&=a(x+1)(x-3),\\
4&=a(1+1)(1-3)=-4a,\\
a&=-1,\qquad y=-(x+1)(x-3).
\end{aligned}
$$
Como $1$ es el punto medio entre los ceros, $P$ es el vértice. La ordenada del vértice es positiva y $a<0$, por lo que la curva queda por encima del eje entre las raíces y por debajo fuera de ellas. Si se eligiera $a=1$, las dos abscisas de los puntos de corte seguirían siendo correctas, pero en $x=1$ la ordenada sería $-4$. La condición relativa al tercer punto permite distinguir dos parábolas que tienen los mismos ceros.

::grafico{f="-(x+1)*(x-3);(x+1)*(x-3)" xmin=-2.3 xmax=4.3 ymin=-6 ymax=6 punti="-1,0;3,0;1,4,pieno,P" titolo="Ambas parábolas tienen los ceros dados. La curva que pasa por P se abre hacia abajo"}
:::

## Rectas secantes, tangentes y exteriores

::::teorema{#intersezioni titolo="Sustitución en el sistema"}
Para hallar los puntos comunes a la parábola $y=ax^2+bx+c$ y a la recta $y=mx+q$, se igualan las dos expresiones de $y$. Por tanto, las abscisas son las soluciones de
$$
ax^2+(b-m)x+c-q=0.
$$
El discriminante que hay que estudiar es $(b-m)^2-4a(c-q)$. Es positivo para una secante, nulo para una tangente y negativo para una recta exterior. Esta clasificación se aplica a las **rectas no verticales**, para las que la ecuación obtenida por sustitución es de segundo grado.

:::dimostrazione
Cada solución $x$ da un único punto común $(x,mx+q)$. Si el discriminante es nulo, la diferencia entre las ordenadas de la parábola y la recta se factoriza como $a(x-t)^2$, donde $t$ es la raíz doble. La recta toca la gráfica en la abscisa $t$ y la diferencia conserva el mismo signo a ambos lados. Esto equivale a la condición de tangencia para una recta no vertical.
:::
::::

:::esempio{titolo="Una secante y su cuerda"}
Para $y=x^2$ y $y=x+2$ se obtiene
$$
\begin{aligned}
x^2&=x+2\\
x^2-x-2&=0\\
(x+1)(x-2)&=0 .
\end{aligned}
$$
Las abscisas son $-1$ y $2$. Al sustituirlas en la ecuación de la recta se obtienen los puntos $A(-1,1)$ y $B(2,4)$. El punto medio de la cuerda $AB$ es $\left(\dfrac12,\dfrac52\right)$. Pertenece a la recta porque $\dfrac12+2=\dfrac52$. En cambio, la ordenada de la parábola para esa misma abscisa es $\dfrac14$, por lo que el punto medio está por encima de la gráfica.

::grafico{f="x^2;x+2" xmin=-2.5 xmax=3.5 ymin=-1 ymax=8.5 punti="-1,1,pieno,A;2,4,pieno,B;0.5,2.5,pieno,M" titolo="La cuerda AB está contenida en la recta secante y su punto medio M está por encima de la parábola"}
:::

:::attenzione
La vertical $x=1$ solo corta a $y=x^2$ en $(1,1)$. La condición de raíz doble se aplica cuando la recta tiene ecuación $y=mx+q$. En este caso, la abscisa ya está fijada en $1$, por lo que el sistema determina un único punto sin que haya tangencia. La tangente en $(1,1)$ es $y=2x-1$.
:::

## Tangente en un punto y tangentes desde un punto

::::teorema{#tangenti titolo="Condición de raíz doble"}
La tangente a la parábola $y=ax^2+bx+c$, con $a\ne0$, en el punto de abscisa $t$ tiene por ecuación
$$
y=(2at+b)x+c-at^2.
$$
El número $t$ identifica el punto de la parábola en el que la recta la toca. Si se busca una tangente que pase por un punto dado $P$, la abscisa $t$ sigue siendo una incógnita y se determina imponiendo que la recta pase por $P$.

:::dimostrazione
Para que $t$ sea una raíz doble, la diferencia entre las ordenadas de la parábola y de la recta $y=mx+q$ debe coincidir con $a(x-t)^2$. Al igualar los coeficientes del término lineal y los términos independientes se obtiene
$$
\begin{aligned}
ax^2+(b-m)x+c-q&=a(x-t)^2\\
&=ax^2-2atx+at^2,\\[4pt]
\begin{cases}
b-m=-2at\\
c-q=at^2
\end{cases}
&\quad\Longrightarrow\quad
\begin{cases}
m=2at+b\\
q=c-at^2 .
\end{cases}
\end{aligned}
$$
Estos coeficientes determinan la única recta para la que la diferencia tiene la raíz doble $t$.
:::
::::

:::esempio{titolo="Dos tangentes desde un punto exterior"}
Para la parábola $y=x^2$, la tangente en el punto $(t,t^2)$ es $y=2tx-t^2$. Buscamos las tangentes que pasan por $P(0,-4)$. Al sustituir $P$ se obtiene $-4=-t^2$, por lo que $t=2$ o $t=-2$. Las dos rectas son $y=4x-4$ y $y=-4x-4$.

Para la primera recta, la diferencia $x^2-(4x-4)$ es $(x-2)^2$. Para la segunda es $(x+2)^2$. Por tanto, los dos puntos de intersección doble son $(2,4)$ y $(-2,4)$, respectivamente. El punto $P$ pertenece a las dos rectas porque ambas tienen ordenada en el origen $-4$.

::grafico{f="x^2;4*x-4;-4*x-4" xmin=-4 xmax=4 ymin=-5.5 ymax=8.5 punti="0,-4,pieno,P;2,4,pieno,A;-2,4,pieno,B" titolo="Las tangentes trazadas desde P tocan la parábola en los puntos A y B"}
:::

:::osservazione
Si se busca una tangente paralela a una recta dada, ya se conoce la pendiente $m$. Entonces se despeja $t$ en $2at+b=m$. Por ejemplo, para una tangente horizontal se cumple $m=0$, por lo que $t=-\dfrac{b}{2a}$. El punto de tangencia es el vértice y la recta tiene ecuación $y=k$.
:::

::::teorema{#corda-tangente-parallela titolo="Una cuerda y su tangente paralela"}
Sea $f(x)=ax^2+bx+c$, con $a\ne0$. La tangente paralela a la cuerda que une los puntos de abscisas distintas $u$ y $v$ tiene su punto de tangencia en la abscisa $t=\dfrac{u+v}{2}$. La recta tangente pasa por $(t,f(t))$, mientras que el punto medio de la cuerda tiene, en general, otra ordenada.

:::dimostrazione
La pendiente de la cuerda se obtiene dividiendo la diferencia de las ordenadas entre $v-u$.
$$
\begin{aligned}
m_{\mathrm{cuerda}}&=\frac{f(v)-f(u)}{v-u}\\[4pt]
&=\frac{(v-u)\bigl(a(v+u)+b\bigr)}{v-u}\\[4pt]
&=a(v+u)+b.
\end{aligned}
$$
La pendiente de la tangente en $t$ vale $2at+b$. Como las dos rectas son paralelas, sus pendientes coinciden. Al restar $b$ y dividir entre $2a$ se obtiene la media de las dos abscisas.
:::
::::

:::esempio{titolo="La tangente paralela a una cuerda oblicua"}
En la parábola $f(x)=x^2+1$, los puntos de abscisas $0$ y $4$ son $A(0,1)$ y $B(4,17)$. La cuerda tiene pendiente $\dfrac{17-1}{4-0}=4$ y está contenida en la recta $y=4x+1$. El punto de tangencia de la paralela tiene abscisa $2$. Se calcula $f(2)=5$, por lo que la recta tangente es $y=4(x-2)+5=4x-3$. En $x=2$ la cuerda tiene ordenada $9$. La diferencia entre las ordenadas de las dos rectas es $4$ para cualquier abscisa porque tienen la misma pendiente. Como comprobación, $x^2+1-(4x-3)=(x-2)^2$, que solo se anula en el punto de tangencia.

::grafico{f="x^2+1;4*x+1;4*x-3" xmin=-1 xmax=5 ymin=-4.5 ymax=20 punti="0,1,pieno,A;4,17,pieno,B;2,5,pieno,T;2,9,pieno,M" segmenti="2,5,2,9" titolo="El punto de tangencia T tiene la misma abscisa que el punto medio M de la cuerda. Las dos rectas son paralelas"}
:::

:::osservazione
Para contar las tangentes que pasan por $P(u,v)$ se sustituyen las coordenadas del punto en la fórmula de la tangente en el punto de abscisa $t$. Si seguimos representando el trinomio por $f$, podemos expresar la condición mediante un cuadrado.
$$
\begin{aligned}
v&=(2at+b)u+c-at^2\\
 &=f(u)-a(t-u)^2,\\[3pt]
(t-u)^2&=\frac{f(u)-v}{a}.
\end{aligned}
$$
El signo del último miembro determina el número de puntos de tangencia. Si es positivo, hay dos valores de $t$ y, por tanto, dos rectas de pendientes distintas. Si es nulo, $P$ pertenece a la parábola y la tangencia se produce en ese mismo punto. Si es negativo, no hay tangentes reales que pasen por $P$. Por ejemplo, para $f(x)=4-x^2$ y $P(0,5)$ se tiene $\dfrac{4-5}{-1}=1$, por lo que $t=\pm1$. El coeficiente de segundo grado es negativo, por lo que en este ejemplo el punto desde el que se trazan las dos tangentes queda por encima de la curva para esa misma abscisa. Las dos rectas son $y=5+2x$ y $y=5-2x$.
:::

## Parábolas con eje horizontal

:::definizione{#orizzontale titolo="Intercambio de coordenadas"}
Una parábola de eje horizontal se escribe en la forma
$$
x=a(y-k)^2+h,\qquad a\ne0.
$$
El vértice es $V(h,k)$ y el eje tiene ecuación $y=k$. El cuadrado se anula cuando $y=k$, por lo que para $a>0$ la abscisa mínima es $h$ y la parábola se abre hacia la derecha. Para $a<0$ la abscisa máxima es $h$ y la parábola se abre hacia la izquierda.

Al escribir la ecuación en la forma $(y-k)^2=4p(x-h)$ se obtiene $p=\dfrac{1}{4a}$. El desplazamiento del vértice al foco es ahora horizontal. Se obtienen el foco $F(h+p,k)$ y la directriz $x=h-p$.
:::

:::esempio{titolo="De una abscisa a dos ordenadas"}
Para $x=(y-1)^2-2$, el vértice es $(-2,1)$. Al fijar $x=2$ se obtiene $(y-1)^2=4$ y, por tanto, $y=1\pm2$. Así, la vertical $x=2$ corta la parábola en $(2,-1)$ y $(2,3)$. Las dos ordenadas están a una distancia de $2$ del eje $y=1$.

La curva es la gráfica de $x$ en función de $y$. Sin embargo, a una misma abscisa pueden corresponderle dos ordenadas, como muestra la vertical que pasa por los dos puntos. En cambio, la gráfica de una función $y=f(x)$ debe asignar una sola ordenada a cada abscisa del dominio.

::grafico{curve="(t-1)^2-2,t,-2,4.3" legenda="x=(y-1)^2-2" xmin=-3.5 xmax=6 ymin=-2.5 ymax=4.5 asintoti="y=1" segmenti="2,-1,2,3" punti="-2,1,pieno,V;2,-1,pieno,A;2,3,pieno,B" titolo="A y B tienen la misma abscisa y son simétricos respecto de la recta y = 1"}
:::

:::esempio{titolo="Las dos ramas de una parábola de eje horizontal"}
Consideremos $x=5-2(y-1)^2$. El vértice es $(5,1)$ y el resto de la gráfica queda a la izquierda de la vertical que pasa por el vértice. Para expresar la ordenada en función de la abscisa, primero hay que despejar el cuadrado.
$$
\begin{aligned}
(y-1)^2 &= \frac{5-x}{2},\\[4pt]
y_+(x) &= 1+\sqrt{\frac{5-x}{2}},\\[4pt]
y_-(x) &= 1-\sqrt{\frac{5-x}{2}} .
\end{aligned}
$$
Ambas raíces requieren que $x\le5$. La función $y_+$ describe los puntos situados por encima del eje de simetría horizontal y $y_-$ los situados por debajo. Para $x<5$ se obtienen dos ordenadas distintas, mientras que para $x=5$ ambas valen $1$. En $x=3$ las ordenadas son $2$ y $0$ y la cuerda vertical mide $2$. El coeficiente $2$ que aparece bajo la raíz procede de la división entre ese coeficiente, por lo que permanece dentro del radical al dar un valor a $x$.

::grafico{curve="5-2*(t-1)^2,t,1,3.5;5-2*(t-1)^2,t,-1.5,1" legenda="y_+;y_-" xmin=-4 xmax=6 ymin=-1.6 ymax=3.6 segmenti="3,0,3,2;-4,1,5,1" punti="5,1,pieno,V;3,2,pieno,A;3,0,pieno,B" titolo="Las dos funciones tienen en común el vértice V. La cuerda vertical AB une un punto de cada rama"}
:::

## Extremos y restricciones en la resolución de problemas

:::esempio{#massimi titolo="Área de un recinto con un lado junto a un muro"}
Se dispone de $24\,\mathrm{m}$ de valla para cerrar tres lados de un rectángulo. El cuarto lado está junto a un muro. Si $x$ es la longitud en metros de cada uno de los lados perpendiculares al muro, el lado paralelo mide $24-2x$. Ambas medidas deben ser positivas, por lo que $0<x<12$.
$$
\begin{aligned}
A(x)&=x(24-2x)\\
&=-2(x^2-12x)\\
&=-2\bigl[(x-6)^2-36\bigr]\\
&=72-2(x-6)^2 .
\end{aligned}
$$
Como el cuadrado es no negativo, $A(x)\le72$. La igualdad se cumple para $x=6$, que pertenece al intervalo admisible. El lado paralelo al muro mide $12\,\mathrm{m}$ y el área máxima es $72\,\mathrm{m}^2$. En la restricción se cuenta dos veces $x$, por lo que las dimensiones que maximizan el área están en la razón de $2$ a $1$.

::grafico{f="72-2*(x-6)^2" xmin=0 xmax=12 ymin=0 ymax=85 punti="0,0,vuoto;6,72,pieno,V;12,0,vuoto" titolo="La abscisa del vértice pertenece al intervalo admisible y para ese valor se alcanza el área máxima de 72 metros cuadrados"}
:::

:::esempio{titolo="Cuando el vértice queda fuera del intervalo"}
Un arco se representa mediante $y=9-(x-3)^2$. La pasarela que nos interesa ocupa solo el tramo $4\le x\le 6$. La abscisa del vértice es $3$, fuera del tramo. Para $4\le x\le 6$, la distancia $x-3$ aumenta de $1$ a $3$. El cuadrado aumenta con ella, por lo que $9-(x-3)^2$ disminuye. En consecuencia
$$
y(4)=9-1^2=8,
\qquad
y(6)=9-3^2=0 .
$$
En el tramo pedido, el máximo es $8$ y el mínimo es $0$. El máximo de la gráfica completa sería $9$, pero ese punto no es accesible desde la pasarela.
:::

:::esempio{titolo="El precio debe ser un número entero"}
Un centro escolar ofrece un taller y puede fijar el precio de la entrada en un número entero de euros comprendido entre $4$ y $12$. El número de entradas que se prevé vender al precio $p$ es $30-2p$. Como los ingresos en euros se obtienen multiplicando el precio por el número de entradas, el modelo da
$$
\begin{aligned}
R(p)&=30p-2p^2\\
    &=\frac{225}{2}-2\left(p-\frac{15}{2}\right)^2 .
\end{aligned}
$$
Si se admitieran precios reales, la abscisa del vértice sería $\dfrac{15}{2}$, que está entre $7$ y $8$. Sin embargo, el precio debe ser entero. Para maximizar $R$ se busca el precio admisible que esté a menor distancia de $\dfrac{15}{2}$. Tanto $7$ como $8$ están a una distancia de $\dfrac12$, por lo que producen los mismos ingresos. El cálculo directo da $R(7)=7\cdot16=112$ y $R(8)=8\cdot14=112$. Cualquier otro precio permitido está más lejos del vértice y genera menos ingresos. La restricción a precios enteros cambia tanto el valor máximo como el número de precios para los que se alcanza.
:::
