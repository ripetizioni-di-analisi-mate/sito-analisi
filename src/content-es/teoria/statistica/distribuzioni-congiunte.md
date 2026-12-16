---
titolo: "Distribuciones conjuntas, covarianza y transformaciones"
sommario: "La distribución de un par de variables permite calcular distribuciones marginales y condicionadas, covarianzas y distribuciones de sumas, extremos y otras transformaciones."
---

En los capítulos 5 y 6 se ha estudiado una variable aleatoria cada vez. Sin embargo, en muchos estudios se registran dos magnitudes en una misma unidad. Por ejemplo, se somete una pieza fabricada a dos controles o se registran las horas de estudio y la nota de un estudiante. En la primera sección se calcula la probabilidad de que una pieza supere los dos controles, que es $0{,}40$, y se determina si el primer resultado modifica las probabilidades del segundo. En el mismo ejemplo, la probabilidad de superar el segundo control es $0{,}60$ y baja a $\dfrac47\approx0{,}571$ cuando se sabe que se ha superado el primero.

La relación entre dos variables se resume mediante la covarianza y la correlación, que vale $\pm1$ cuando una variable es función lineal de la otra. A continuación se obtiene la distribución de magnitudes construidas a partir del par. Entre ellas están la suma $X+Y$, como el tiempo total de dos fases de trabajo, el máximo de varios tiempos, como el instante en que entrega su examen el último de tres estudiantes, y las nuevas coordenadas obtenidas mediante una transformación. La última sección descompone la varianza del número de piezas fabricadas con dos modalidades de producción en una parte interna a cada modalidad y otra debida a la diferencia entre las medias.

Este capítulo cierra la parte dedicada a la probabilidad (capítulos 3-7) y utiliza la independencia de sucesos del capítulo 4. En el capítulo 8, la media muestral es la suma de $n$ variables independientes dividida por $n$ y su varianza se calcula mediante la fórmula de la varianza de una suma de este capítulo. En el capítulo 12 se calculan la covarianza y la correlación a partir de los datos.

## Distribución conjunta de un par de variables

:::definizione{#congiunta titolo="Distribución conjunta y función de distribución"}
Se lanzan dos dados. Sean $X$ el resultado del primero e $Y$ el del segundo. Los $36$ resultados son equiprobables. El suceso «en el primer dado se obtiene como máximo $2$ y en el segundo como máximo $3$» contiene $2\cdot3=6$ resultados, por lo que su probabilidad es $\dfrac{6}{36}=\dfrac16$.

La asignación de probabilidades a todos los sucesos relativos al punto $(X,Y)$ del plano se denomina **distribución conjunta** de $X$ e $Y$. La **función de distribución conjunta** asigna a cada par de umbrales $(x,y)$ la probabilidad de que $X$ sea menor o igual que $x$ y, a la vez, $Y$ sea menor o igual que $y$. Se escribe
$$
F_{X,Y}(x,y)=P(X\le x,\ Y\le y).
$$
En el ejemplo de los dados se tiene $F_{X,Y}(2,3)=\dfrac16$. Para una sola variable se recupera la función de distribución $F_X(x)=P(X\le x)$ de los capítulos 5 y 6.

La distribución de $X$ por separado se denomina distribución marginal de $X$, y $F_X$ se denomina función de distribución marginal. Al aumentar $y$, el suceso $\{X\le x,\ Y\le y\}$ incluye cada vez más resultados y tiende a $\{X\le x\}$. Por tanto,
$$
F_X(x)=\lim_{y\to+\infty}F_{X,Y}(x,y),\qquad
F_Y(y)=\lim_{x\to+\infty}F_{X,Y}(x,y).
$$
A partir de la función de distribución conjunta se puede calcular la probabilidad de cualquier rectángulo. Para $a<b$ y $c<d$, la probabilidad del rectángulo $(a,b]\times(c,d]$ es
$$
\begin{aligned}
P(a<X\le b,\ c<Y\le d)
&=F_{X,Y}(b,d)-F_{X,Y}(a,d)\\[6pt]
&\quad-F_{X,Y}(b,c)+F_{X,Y}(a,c).
\end{aligned}
$$
El término $F_{X,Y}(b,d)$ incluye todos los puntos con $X\le b$ y $Y\le d$. La primera resta elimina la región $\{X\le a,\ Y\le d\}$, situada a la izquierda del rectángulo. La segunda elimina la región $\{X\le b,\ Y\le c\}$, situada debajo del rectángulo. Los puntos con $X\le a$ y $Y\le c$ pertenecen a ambas regiones y se han eliminado dos veces, por lo que se suma una vez $F_{X,Y}(a,c)$.

En el ejemplo de los dados, para $a=2$, $b=4$, $c=1$, $d=3$, la fórmula da $\dfrac{12-6-4+2}{36}=\dfrac19$. En efecto, el rectángulo contiene los $4$ resultados con $X\in\{3,4\}$ y $Y\in\{2,3\}$.

::grafico{assi=0 xmin=-0.45 xmax=4.35 ymin=-0.65 ymax=4.8 poligoni="1,2 3,2 3,4 1,4" segmenti="1,0,1,4;3,0,3,4;0,2,3,2;0,4,3,4" unicolore=1 vettori="-0.12,0,4.2,0;0,-0.35,0,4.65" etichette="4.23,-0.27,x;0.06,4.65,y;0.95,-0.34,a;2.97,-0.34,b;-0.25,1.97,c;-0.25,3.97,d;1.25,3.53,R" titolo="El rectángulo R resaltado se obtiene a partir de los cuatro umbrales a, b, c, d de la función de distribución conjunta."}
:::

:::definizione{#masse-congiunte titolo="Masa de probabilidad conjunta y masas marginales"}
Se lanza dos veces una moneda equilibrada. Sean $X$ el número de caras en el primer lanzamiento e $Y$ el número de caras en los dos lanzamientos. Los cuatro resultados TT, TC, CT, CC (T representa la cara y C la cruz) tienen probabilidad $\dfrac14$ cada uno y dan los pares $(1,2)$, $(1,1)$, $(0,1)$, $(0,0)$. Las probabilidades se escriben en una tabla con $X$ en las filas e $Y$ en las columnas.

| $X$ | $Y=0$ | $Y=1$ | $Y=2$ | Total |
| ---: | ---: | ---: | ---: | ---: |
| $0$ | $\dfrac14$ | $\dfrac14$ | $0$ | $\dfrac12$ |
| $1$ | $0$ | $\dfrac14$ | $\dfrac14$ | $\dfrac12$ |
| Total | $\dfrac14$ | $\dfrac12$ | $\dfrac14$ | $1$ |

Si $X$ e $Y$ son discretas, la **masa de probabilidad conjunta** del par $(x,y)$ es
$$
p_{X,Y}(x,y)=P(X=x,\ Y=y).
$$
En la tabla se tiene $p_{X,Y}(0,1)=\dfrac14$ y $p_{X,Y}(0,2)=0$. Las masas son no negativas y suman $1$. Los pares con masa positiva forman el soporte. La probabilidad de una región es la suma de las masas de los pares que pertenecen a ella. Por ejemplo, $P(Y>X)=p_{X,Y}(0,1)+p_{X,Y}(1,2)=\dfrac12$.

La probabilidad $P(X=x)$ es la suma de la fila de $x$ y $P(Y=y)$ es la suma de la columna de $y$. Estas masas de probabilidad se denominan **masas marginales** porque aparecen en los márgenes de la tabla como totales de fila y de columna. Se tiene
$$
p_X(x)=\sum_y p_{X,Y}(x,y),\qquad
p_Y(y)=\sum_x p_{X,Y}(x,y).
$$
Cuando $X$ e $Y$ solo toman los valores $0$ o $1$, se utiliza la notación abreviada $p_{ij}=P(X=i,\ Y=j)$. Por ejemplo, $p_{10}=P(X=1,\ Y=0)$.
:::

:::esempio{titolo="Dos controles sobre una misma unidad"}
Se somete una unidad a dos controles. Sea $X$ la variable indicadora de un resultado positivo en el primer control y sea $Y$ la de un resultado positivo en el segundo. Una variable indicadora vale $1$ cuando ocurre el suceso y $0$ en los demás casos.

| $X$ | $Y=0$ | $Y=1$ | Total |
| ---: | ---: | ---: | ---: |
| $0$ | $0{,}10$ | $0{,}20$ | $0{,}30$ |
| $1$ | $0{,}30$ | $0{,}40$ | $0{,}70$ |
| Total | $0{,}40$ | $0{,}60$ | $1$ |

La probabilidad de obtener dos resultados positivos es $p_{11}=0{,}40$ porque el suceso corresponde a una sola celda. La probabilidad de obtener un resultado positivo en el primer control es $0{,}70$ porque se suman las dos celdas de la segunda fila. La probabilidad de obtener exactamente un resultado positivo es $p_{01}+p_{10}=0{,}20+0{,}30=0{,}50$ porque se suman las dos celdas en las que las variables indicadoras toman valores distintos.
:::

## Densidades conjuntas y dominio de integración

:::definizione{#densita-congiunta titolo="Densidad conjunta y densidades marginales"}
Se elige un punto al azar en el cuadrado $(0,1)\times(0,1)$ de modo que la probabilidad de que caiga en una región del cuadrado sea igual al área de esa región. Sean $X$ e $Y$ las coordenadas del punto. La probabilidad de que el punto caiga por debajo de la recta $x+y=1$ es el área del triángulo de vértices $(0,0)$, $(1,0)$, $(0,1)$, es decir, $\dfrac12$. La densidad vale $1$ en el cuadrado y $0$ fuera de él. En la integral siguiente, el dominio indicado entre llaves se entiende restringido al cuadrado unitario.
$$
P(X+Y<1)=\iint_{\{x+y<1\}}1\,dx\,dy=\frac12.
$$

Un par de variables tiene **densidad conjunta** $f_{X,Y}$ si la probabilidad de cualquier región $A$ del plano (un rectángulo, un triángulo, un disco) se obtiene integrando $f_{X,Y}$ sobre $A$. Es decir,
$$
P((X,Y)\in A)=\iint_A f_{X,Y}(x,y)\,dx\,dy.
$$
Una densidad conjunta es no negativa y su integral sobre todo el plano es $1$. Como se anula fuera de la región en la que cae $(X,Y)$, para calcular una probabilidad se integra sobre la intersección de $A$ con la región en la que la densidad es positiva. Los puntos de contacto en los bordes de las regiones, como los de un segmento o un vértice, forman un conjunto de área nula y su contribución a la integral es nula.

La densidad de $X$ por separado se denomina **densidad marginal** de $X$. Se obtiene fijando $x$ e integrando la densidad conjunta a lo largo de la recta vertical que pasa por $x$. Para la marginal de $Y$ se utilizan las rectas horizontales. Así,
$$
\begin{aligned}
f_X(x)&=\int_{\mathbb R}f_{X,Y}(x,y)\,dy,\\[6pt]
f_Y(y)&=\int_{\mathbb R}f_{X,Y}(x,y)\,dx.
\end{aligned}
$$
En el cuadrado, para $0<x<1$ se tiene $f_X(x)=\displaystyle\int_0^1 1\,dy=1$, por lo que $X$ sigue una distribución uniforme en $(0,1)$.
:::

:::esempio{titolo="Secciones de un soporte triangular"}
La densidad vale $2$ en el triángulo $0<y<x<1$ y cero fuera de él. El triángulo tiene área $\dfrac12$, por lo que la integral de la densidad es $2\cdot\dfrac12=1$. Para $0<x<1$, la sección vertical del triángulo va de $y=0$ a $y=x$. Para $0<y<1$, la sección horizontal va de $x=y$ a $x=1$. Al integrar sobre las secciones se obtienen dos densidades marginales distintas, ambas nulas fuera de $(0,1)$. Se tiene
$$
f_X(x)=\int_0^x 2\,dy=2x,\qquad
f_Y(y)=\int_y^1 2\,dx=2(1-y).
$$

::grafico{xmin=-0.13 xmax=1.24 ymin=-0.12 ymax=1.22 poligoni="0,0 1,0 1,1" linee="0,0 1,1 1,0" segmenti="0.55,0,0.55,0.55;0.32,0.32,1,0.32" etichette="0.73,0.16,D;0.31,0.6,y=x" titolo="Soporte triangular D con una sección vertical y una sección horizontal"}

Una probabilidad que solo concierne a $Y$ se calcula con la marginal de $Y$. Por ejemplo,
$$
P\left(Y>\frac12\right)=\int_{1/2}^1 2(1-y)\,dy=\Big[2y-y^2\Big]_{1/2}^1=1-\frac34=\frac14.
$$
El valor es menor que $\dfrac12$ porque, al aumentar $y$, las secciones horizontales del triángulo se acortan y la densidad marginal disminuye.

::grafico{xmin=-0.15 xmax=1.3 ymin=-0.18 ymax=2.3 nomi="y,f" linee="-0.12,0 0,0 0,2 1,0 1.2,0" poligoni="0.5,0 0.5,1 1,0" segmenti="0.5,0,0.5,1" titolo="Densidad marginal $f_Y(y)=2(1-y)$ en $(0,1)$. La región coloreada es el triángulo de base $\dfrac{1}{2}$ y altura $1$, cuya área es $P\left(Y>\dfrac{1}{2}\right)=\dfrac{1}{4}$."}
:::

:::attenzione{titolo="Dos distribuciones marginales con densidad"}
Sea $X$ uniforme en $(0,1)$ y sea $Y=X$. Las dos marginales son uniformes en $(0,1)$. El punto $(X,Y)$ cae con probabilidad $1$ sobre la diagonal $y=x$, que tiene área nula. Una densidad conjunta asignaría a esa recta una probabilidad $0$, porque la integral sobre un conjunto de área nula vale cero. Por tanto, las dos marginales de este par tienen densidad, pero el par carece de densidad conjunta.
:::

## Condicionamiento e independencia

:::definizione{#condizionamento titolo="Distribuciones condicionadas"}
En la tabla de los dos controles, supongamos que se sabe que el primer control da un resultado positivo, es decir, $X=1$. Quedan como posibles las dos celdas de la fila $X=1$, con masas $0{,}30$ y $0{,}40$ y un total de $0{,}70$. Al dividir por el total se obtienen las probabilidades $\dfrac37$ para $Y=0$ y $\dfrac47$ para $Y=1$. El cálculo corresponde a la probabilidad condicionada del capítulo 4, $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$, aplicada a los sucesos $\{X=x\}$ y $\{Y=y\}$.

En general, cuando $X$ es discreta y $p_X(x)>0$, las masas de la distribución condicionada de $Y$ dado $X=x$ son
$$
p_{Y\mid X}(y\mid x)=\frac{p_{X,Y}(x,y)}{p_X(x)}.
$$

Para un par de variables con densidad, el suceso $\{X=x\}$ tiene probabilidad cero, como cualquier valor individual de una variable con densidad (capítulo 6), por lo que no se puede dividir por $P(X=x)$. En su lugar se utiliza la densidad marginal $f_X(x)$. Cuando $0<f_X(x)<\infty$, la **densidad condicionada** de $Y$ dado $X=x$ es
$$
f_{Y\mid X}(y\mid x)=\frac{f_{X,Y}(x,y)}{f_X(x)}.
$$
El numerador, como función de $y$, es la sección vertical de la densidad conjunta en $x$, y $f_X(x)$ es la integral de esa sección. Por tanto, la integral del cociente es $1$ y el cociente es una densidad en $y$.

La **esperanza condicionada** $E[Y\mid X=x]$ es la media de $Y$ calculada con la distribución condicionada de $Y$ dado $X=x$. Se tiene
$$
E[Y\mid X=x]=\sum_y y\,p_{Y\mid X}(y\mid x)
\quad\text{o}\quad
E[Y\mid X=x]=\int_{\mathbb R} y\,f_{Y\mid X}(y\mid x)\,dy.
$$
La **varianza condicionada** $\operatorname{Var}(Y\mid X=x)$ es la varianza de esa misma distribución, es decir, $E[Y^2\mid X=x]-E[Y\mid X=x]^2$, donde $E[Y^2\mid X=x]$ es la media de $Y^2$ con esa distribución. En el ejemplo de los dos controles, dado $X=1$, la variable indicadora $Y$ vale $1$ con probabilidad $\dfrac47$, por lo que $E[Y\mid X=1]=\dfrac47$ y $\operatorname{Var}(Y\mid X=1)=\dfrac47\cdot\dfrac37=\dfrac{12}{49}$. En cambio, dado $X=0$ se tiene $E[Y\mid X=0]=\dfrac{0{,}20}{0{,}30}=\dfrac23$.

La esperanza condicionada depende del valor $x$. Al sustituir $x$ por la variable $X$ se obtiene la variable aleatoria $E[Y\mid X]$, que vale $E[Y\mid X=x]$ cuando $X=x$. En el ejemplo de los dos controles, $E[Y\mid X]$ vale $\dfrac23$ con probabilidad $0{,}30$ y $\dfrac47$ con probabilidad $0{,}70$. Del mismo modo, $\operatorname{Var}(Y\mid X)$ vale $\operatorname{Var}(Y\mid X=x)$ cuando $X=x$.
:::

:::esempio{titolo="Normalización de una sección"}
Si la densidad vale $2$ para $0<y<x<1$, entonces $f_X(x)=2x$ para $0<x<1$. Una vez fijado $X=x$, la densidad condicionada vale $\dfrac{2}{2x}=\dfrac1x$ en $(0,x)$ y cero fuera de ese intervalo. Es constante en un intervalo de longitud $x$, por lo que es la densidad uniforme en $(0,x)$. En particular, $P\left(Y\le\dfrac{x}{2}\ \middle|\ X=x\right)=\dfrac1x\cdot\dfrac x2=\dfrac12$.

Para $x=\dfrac12$, la densidad condicionada vale $2$ en $\left(0,\dfrac12\right)$. Si se prolonga la fórmula hasta el extremo $x=1$, vale $1$ en $(0,1)$. En ambos casos, el rectángulo bajo la gráfica tiene área $1$.

::grafico{xmin=-0.12 xmax=1.3 ymin=-0.18 ymax=2.4 nomi="y,f" linee="-0.1,0 0,0 0,2 0.5,2 0.5,0 1.2,0;0,1 1,1 1,0" poligoni="0,0 0.25,0 0.25,2 0,2" segmenti="0.25,0,0.25,2" etichette="0.55,2.1,X = 0,5;1.04,1.12,X = 1" titolo="Densidades condicionadas de $Y$ dado $X=\dfrac{1}{2}$ y dado $X=1$. El área coloreada es $P\left(Y\le\dfrac{1}{4}\ \middle|\ X=\dfrac{1}{2}\right)=\dfrac{1}{2}$."}

La media de la distribución uniforme en $(0,x)$ es el punto medio $\dfrac x2$ y su varianza es $\dfrac{x^2}{12}$ (capítulo 6). Por tanto, $E[Y\mid X=x]=\dfrac x2$, $\operatorname{Var}(Y\mid X=x)=\dfrac{x^2}{12}$ y $E[Y\mid X]=\dfrac X2$.
:::

::::teorema{#indipendenza-congiunta titolo="Factorización e independencia"}
Al lanzar dos dados por separado se tiene $P(X\le2,\ Y\ge5)=\dfrac{2\cdot2}{36}=\dfrac19$, y se obtiene el mismo número mediante el producto $P(X\le2)\,P(Y\ge5)=\dfrac13\cdot\dfrac13=\dfrac19$. En el capítulo 4 se definieron dos sucesos $A$ y $B$ como independientes si $P(A\cap B)=P(A)P(B)$. Para dos variables se exige esta igualdad para todos los sucesos construidos con $X$ y con $Y$.

Las variables $X$ e $Y$ son **independientes** si
$$
P(X\in A,\ Y\in B)=P(X\in A)\,P(Y\in B)
$$
para cualesquiera conjuntos de números reales $A$ y $B$ (intervalos, uniones de intervalos, puntos aislados).

- Si el par es discreto, la independencia equivale a que se cumpla $p_{X,Y}(x,y)=p_X(x)\,p_Y(y)$ para cada par $(x,y)$.
- Si el par tiene densidad conjunta, la independencia equivale a que se cumpla $f_{X,Y}(x,y)=f_X(x)\,f_Y(y)$ en casi todo punto del plano.

«En casi todo punto» significa en todos los puntos salvo, a lo sumo, los de un conjunto de área nula, como una recta. Modificar una densidad en un conjunto de área nula no altera ninguna probabilidad porque la integral sobre ese conjunto vale cero.

:::dimostrazione
Caso discreto. Si $X$ e $Y$ son independientes, al aplicar la igualdad a los conjuntos $A=\{x\}$ y $B=\{y\}$ se obtiene $p_{X,Y}(x,y)=p_X(x)p_Y(y)$. Recíprocamente, si las masas se factorizan, la suma de las masas sobre $A\times B$ se descompone en el producto de dos sumas. En efecto,
$$
P(X\in A,\ Y\in B)=\sum_{x\in A}\sum_{y\in B}p_X(x)p_Y(y)
=\sum_{x\in A}p_X(x)\sum_{y\in B}p_Y(y)=P(X\in A)\,P(Y\in B).
$$

Caso con densidad. Si $f_{X,Y}=f_Xf_Y$, el mismo cálculo con integrales en lugar de sumas da
$$
P(X\in A,\ Y\in B)=\int_A f_X(x)\,dx\int_B f_Y(y)\,dy=P(X\in A)\,P(Y\in B).
$$
Recíprocamente, si $X$ e $Y$ son independientes, para cada par de umbrales se tiene
$$
F_{X,Y}(x,y)=F_X(x)F_Y(y)=\int_{-\infty}^x\!\!\int_{-\infty}^y f_X(s)f_Y(t)\,dt\,ds.
$$
Por tanto, $f_Xf_Y$ y $f_{X,Y}$ dan la misma función de distribución conjunta y, por la fórmula del rectángulo, asignan la misma probabilidad a cada rectángulo. Toda región del plano se puede aproximar mediante uniones de rectángulos, por lo que las dos funciones asignan la misma probabilidad a cada región y difieren, a lo sumo, en un conjunto de área nula.
:::
::::

:::attenzione{titolo="Factores y forma del soporte"}
Supongamos que los conjuntos donde son positivas las dos densidades marginales son sendos intervalos. Si la densidad conjunta se anula en una zona de área positiva del rectángulo que forman esos intervalos, $X$ e $Y$ son dependientes. En efecto, el producto $f_X(x)f_Y(y)$ es positivo en todos los puntos con $f_X(x)>0$ y $f_Y(y)>0$, que forman un rectángulo de lados paralelos a los ejes. Una parte de ese rectángulo, de área positiva, queda fuera de la región donde la densidad conjunta es positiva.

Con la densidad $2$ en el triángulo $0<y<x<1$, las marginales son $f_X(x)=2x$ y $f_Y(y)=2(1-y)$, ambas positivas en $(0,1)$. En el punto $\left(\dfrac14,\dfrac34\right)$, su producto vale $2\cdot\dfrac14\cdot2\left(1-\dfrac34\right)=\dfrac12\cdot\dfrac12=\dfrac14$, mientras que la densidad conjunta vale cero porque en ese punto se cumple $y>x$. Lo mismo ocurre en todo el triángulo $0<x<y<1$, de área $\dfrac12$, por lo que $X$ e $Y$ son dependientes.

::grafico{xmin=-0.12 xmax=1.25 ymin=-0.12 ymax=1.2 uguale=1 poligoni="0,0 1,0 1,1" linee="0,1 1,1 1,0" segmenti="0,0,1,1" punti="0.25,0.75,pieno,P" etichette="0.68,0.2,f = 2;0.12,0.9,f = 0" titolo="La densidad conjunta solo es positiva en el triángulo coloreado y el producto de las marginales es positivo en todo el cuadrado $(0,1)^2$. En el punto $P=\left(\dfrac{1}{4},\dfrac{3}{4}\right)$, los dos valores son distintos."}
:::

:::osservazione
Para variables discretas con un número finito de valores, también se puede comprobar la independencia comparando las distribuciones condicionadas con la marginal. En la tabla de los dos controles, la probabilidad de obtener un resultado positivo en el segundo control, sabiendo que el primero ha sido positivo, es $\dfrac{0{,}40}{0{,}70}=\dfrac47\approx0{,}571$. La probabilidad marginal de un resultado positivo en el segundo control es $0{,}60$. Como los dos valores son distintos, las variables son dependientes.

En una tabla de dos variables indicadoras, la celda $p_{11}$ y las dos marginales determinan las otras tres celdas mediante las igualdades
$$
p_{10}=p_X(1)-p_{11},\qquad
p_{01}=p_Y(1)-p_{11},\qquad
p_{00}=1-p_X(1)-p_Y(1)+p_{11}.
$$
Si $p_{11}=p_X(1)\,p_Y(1)$, la primera fórmula da $p_{10}=p_X(1)\big(1-p_Y(1)\big)=p_X(1)\,p_Y(0)$ y las otras dos expresiones se factorizan del mismo modo. Por tanto, para dos variables indicadoras basta con comprobar la celda $p_{11}$.
:::

## Esperanzas de funciones y covarianza

:::definizione{#attesa-congiunta titolo="Esperanza de una función de un par de variables"}
En la tabla de los dos controles, el número de resultados positivos es $X+Y$. Su valor esperado es la suma de los valores de $x+y$ en las cuatro celdas, multiplicados por las masas de las celdas correspondientes. Así,
$$
E[X+Y]=0\cdot0{,}10+1\cdot0{,}20+1\cdot0{,}30+2\cdot0{,}40=1{,}30.
$$

Sea $g(x,y)$ una función de dos variables. El **valor esperado** de $g(X,Y)$ es la media de los valores de $g$ ponderada por la masa o por la densidad del par. Se tiene
$$
\begin{aligned}
E[g(X,Y)]
&=\sum_{x,y}g(x,y)p_{X,Y}(x,y)
&&\text{en el caso discreto},\\[6pt]
E[g(X,Y)]
&=\iint_{\mathbb R^2}g(x,y)f_{X,Y}(x,y)\,dx\,dy
&&\text{en el caso con densidad}.
\end{aligned}
$$
Las fórmulas se aplican cuando $g(X,Y)$ es integrable, es decir, cuando la misma suma o integral con $|g|$ en lugar de $g$ tiene un valor finito.

Si $g$ depende de una sola coordenada, basta con la marginal. Para $g(x,y)=xy$ se necesita la distribución conjunta.

Si $X$ e $Y$ son independientes, la masa conjunta es el producto de las marginales y la suma se descompone del modo siguiente.
$$
E[XY]=\sum_{x,y}xy\,p_X(x)p_Y(y)=\sum_x x\,p_X(x)\sum_y y\,p_Y(y)=E[X]\,E[Y].
$$
Con las densidades se realiza el mismo cálculo mediante integrales.
:::

:::definizione{#covarianza titolo="Covarianza y transformaciones afines"}
Un par de variables toma los valores $(1,2)$ y $(3,6)$, cada uno con probabilidad $\dfrac12$, por lo que sus medias son $\mu_X=2$ y $\mu_Y=4$ ($\mu$ se lee «mu»). Las desviaciones respecto a las medias son $-1$ y $-2$ en el primer resultado y $1$ y $2$ en el segundo. En ambos resultados, las dos variables están al mismo lado de sus respectivas medias, por lo que el producto de las desviaciones es positivo y vale $2$, y su media también vale $2$.

Sean $X$ e $Y$ dos variables con segundos momentos finitos, es decir, con $E[X^2]$ y $E[Y^2]$ finitos, y sean $\mu_X=E[X]$ y $\mu_Y=E[Y]$. La **covarianza** de $X$ e $Y$ es el valor esperado del producto de las desviaciones respecto a sus respectivas medias. Se escribe
$$
\begin{aligned}
\operatorname{Cov}(X,Y)
&=E[(X-\mu_X)(Y-\mu_Y)]\\[6pt]
&=E[XY]-\mu_X\mu_Y.
\end{aligned}
$$
Para obtener la segunda expresión se desarrolla el producto
$$
(X-\mu_X)(Y-\mu_Y)=XY-\mu_YX-\mu_XY+\mu_X\mu_Y.
$$
Por la linealidad de la esperanza, las esperanzas del segundo y del tercer término son $-\mu_Y\mu_X$ y $-\mu_X\mu_Y$, y la del último, que es constante, es $\mu_X\mu_Y$. Queda, por tanto, $E[XY]-\mu_X\mu_Y$. En el ejemplo se tiene $E[XY]=\dfrac{1\cdot2+3\cdot6}{2}=10$ y $10-2\cdot4=2$.

La covarianza es positiva cuando en la media ponderada predominan los productos positivos, es decir, los resultados en que las dos desviaciones tienen el mismo signo, y negativa cuando predominan los de signos opuestos. Su unidad es el producto de las unidades de $X$ e $Y$, por ejemplo, metros por kilogramos.

De la definición se deducen tres reglas de cálculo.

- Si $Y=X$, las dos desviaciones coinciden, por lo que $\operatorname{Cov}(X,X)=E[(X-\mu_X)^2]=\operatorname{Var}(X)$.
- Al sustituir $X$ por $a+bX$, la media pasa a ser $a+b\mu_X$ y la desviación pasa a ser $b(X-\mu_X)$. Del mismo modo, la desviación de $c+dY$ es $d(Y-\mu_Y)$. Por tanto, $\operatorname{Cov}(a+bX,c+dY)=bd\operatorname{Cov}(X,Y)$.
- La covarianza es lineal en cada variable porque la desviación de una combinación lineal es la misma combinación de las desviaciones. Por ejemplo, $\operatorname{Cov}(X,X-2Y)=\operatorname{Cov}(X,X)-2\operatorname{Cov}(X,Y)=\operatorname{Var}(X)-2\operatorname{Cov}(X,Y)$.
:::

:::esempio{titolo="Covarianza de dos variables indicadoras"}
En la tabla de los dos controles se tiene $E[X]=0{,}70$ y $E[Y]=0{,}60$. El producto $XY$ solo vale $1$ si ambas variables indicadoras valen $1$, por lo que $E[XY]=p_{11}=0{,}40$ y
$$
\operatorname{Cov}(X,Y)=0{,}40-(0{,}70)(0{,}60)=-0{,}02.
$$
El signo es negativo porque la probabilidad de obtener dos resultados positivos, $0{,}40$, es algo menor que el valor $0{,}42$ que se obtendría si los dos controles fueran independientes y tuvieran las mismas distribuciones marginales.
:::

:::esempio{titolo="Marginales iguales y covarianzas distintas"}
Dos variables indicadoras tienen la misma probabilidad de éxito $\dfrac12$, por lo que $E[X]E[Y]=\dfrac14$ y $\operatorname{Cov}(X,Y)=p_{11}-\dfrac14$. Comparemos tres distribuciones del par.

- Si los controles son independientes, $p_{11}=\dfrac12\cdot\dfrac12=\dfrac14$ y la covarianza es $0$.
- Si los dos controles dan siempre el mismo resultado, $p_{11}=P(X=1)=\dfrac12$ y la covarianza es $\dfrac12-\dfrac14=\dfrac14$.
- Si exactamente uno de los dos controles da un resultado positivo, $p_{11}=0$ y la covarianza es $-\dfrac14$.

Las marginales son idénticas en los tres casos. Cambia la distribución del par, por lo que cambian $E[XY]$ y la covarianza.
:::

## Correlación lineal y dependencia

:::definizione{#correlazione titolo="Coeficiente de correlación"}
Se miden la estatura $X$ y el peso $Y$ de las mismas personas. Si la estatura pasa de metros a centímetros, por la regla $\operatorname{Cov}(a+bX,c+dY)=bd\operatorname{Cov}(X,Y)$ la covarianza se multiplica por $100$. Al dividir por el producto de las desviaciones típicas, que también se multiplica por ese factor, se obtiene un número independiente de las unidades.

Sean $X$ e $Y$ dos variables con segundos momentos finitos y varianzas positivas, y sean $\sigma_X$ y $\sigma_Y$ sus desviaciones típicas ($\sigma$ se lee «sigma» y la desviación típica es la raíz cuadrada de la varianza, como se vio en el capítulo 5). El **coeficiente de correlación** es
$$
\rho=\operatorname{Corr}(X,Y)
=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y},
$$
donde $\rho$ se lee «ro». El denominador es positivo, por lo que $\rho$ tiene el signo de la covarianza.

Una variable indicadora con probabilidad de éxito $p$ tiene varianza $p(1-p)$ (capítulo 5), por lo que en los dos controles se tiene $\sigma_X=\sqrt{0{,}21}$ y $\sigma_Y=\sqrt{0{,}24}$. Por tanto,
$$
\rho=\frac{-0{,}02}{\sqrt{0{,}21\cdot0{,}24}}\approx-0{,}089.
$$
Como $\rho$ está siempre entre $-1$ y $1$ (teorema siguiente), un valor tan próximo a cero indica una relación lineal muy débil.
:::

::::teorema{#limiti-correlazione titolo="Valores extremos de la correlación"}
Si $Y=3-2X$, cada desviación de $Y$ es $-2$ veces la desviación de $X$, por lo que $\operatorname{Cov}(X,Y)=-2\operatorname{Var}(X)$, $\sigma_Y=2\sigma_X$ y $\rho=\dfrac{-2\sigma_X^2}{\sigma_X\cdot2\sigma_X}=-1$.

Supongamos que se cumplen las hipótesis de la definición. Entonces $|\rho|\le1$. Además, $|\rho|=1$ si y solo si $Y=a+bX$ casi seguramente, para algún $a$ real y algún $b\neq0$. En este caso, $\rho$ tiene el signo de $b$.

«Casi seguramente» significa «con probabilidad $1$».

:::dimostrazione
Se utilizan las variables tipificadas $U=\dfrac{X-\mu_X}{\sigma_X}$ y $V=\dfrac{Y-\mu_Y}{\sigma_Y}$. Ambas tienen media $0$ y se cumple $E[U^2]=E[V^2]=1$, porque $E[(X-\mu_X)^2]=\sigma_X^2$. Además, $E[UV]=\dfrac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}=\rho$. Al desarrollar el cuadrado y aplicar la linealidad de la esperanza se obtiene
$$
E[(V-\rho U)^2]=E[V^2]-2\rho E[UV]+\rho^2E[U^2]=1-2\rho^2+\rho^2=1-\rho^2.
$$
El miembro izquierdo es la esperanza de un cuadrado, por lo que es no negativo. Por tanto, $1-\rho^2\ge0$, es decir, $|\rho|\le1$.

Si $|\rho|=1$, se tiene $E[(V-\rho U)^2]=0$. Una variable no negativa con media cero vale cero con probabilidad $1$, por lo que $V=\rho U$ casi seguramente. Al volver a $X$ e $Y$ se obtiene
$$
Y=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(X-\mu_X),
$$
que tiene la forma $a+bX$ con $b=\rho\dfrac{\sigma_Y}{\sigma_X}$. Como $\dfrac{\sigma_Y}{\sigma_X}>0$, $b$ tiene el signo de $\rho$.

Recíprocamente, si $Y=a+bX$ con $b\neq0$, las reglas de la covarianza dan $\operatorname{Cov}(X,Y)=b\operatorname{Var}(X)=b\,\sigma_X^2$ y $\sigma_Y=|b|\,\sigma_X$. Por tanto, $\rho=\dfrac{b\,\sigma_X^2}{\sigma_X\cdot|b|\,\sigma_X}=\dfrac{b}{|b|}$, que vale $1$ si $b>0$ y $-1$ si $b<0$.
:::
::::

:::attenzione{titolo="Correlación nula entre variables dependientes"}
Si $X$ e $Y$ son independientes, $E[XY]=E[X]E[Y]$ (por la definición de la esperanza de una función de un par de variables), por lo que la covarianza es cero. La implicación recíproca es falsa, como muestra el siguiente caso.

Sea $X$ uniforme en $\{-1,0,1\}$ y sea $Y=X^2$. Los valores de $X$ son simétricos respecto a $0$, por lo que $E[X]=0$ y $E[X^3]=\dfrac{-1+0+1}{3}=0$. Además, $E[X^2]=\dfrac23$. Como $XY=X^3$, se tiene
$$
\operatorname{Cov}(X,Y)=E[X^3]-E[X]\,E[X^2]=0-0\cdot\frac23=0.
$$
Sin embargo, $Y$ es una función de $X$. Por ejemplo, $P(Y=0\mid X=0)=1$, mientras que $P(Y=0)=\dfrac13$. Las variables son, por tanto, dependientes. Las desviaciones de $X$ son $-1$, $0$, $1$ y las de $Y$ son $\dfrac13$, $-\dfrac23$, $\dfrac13$. Los productos $-\dfrac13$, $0$, $\dfrac13$ se compensan porque los tres puntos están en una parábola simétrica respecto al eje $y$.

La recta de regresión de $Y$ sobre $X$ es la recta $y=a+bx$ que minimiza $E[(Y-a-bX)^2]$. Su pendiente es $b=\dfrac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)}$ (capítulo 12). En este caso, $b=0$, por lo que la recta es horizontal, $y=E[Y]=\dfrac23$, aunque $Y$ sea una función de $X$.

::grafico{f="x^2;2/3" xmin=-1.7 xmax=1.7 ymin=-0.45 ymax=1.75 uguale=1 legenda="y=x^2;y=\dfrac{2}{3}" punti="-1,1,pieno;0,0,pieno;1,1,pieno" titolo="Los tres valores equiprobables del par $(X,X^2)$ están en la parábola. La recta de regresión es horizontal porque la covarianza es cero."}
:::

:::osservazione
Para los pares de variables con distribución normal conjunta, basta con que la covarianza sea cero para que haya independencia. Un par tiene distribución normal conjunta con medias $\mu_X$, $\mu_Y$, desviaciones típicas $\sigma_X$, $\sigma_Y$ y correlación $\rho$ con $|\rho|<1$ si su densidad es
$$
f_{X,Y}(x,y)=\frac{1}{2\pi\sigma_X\sigma_Y\sqrt{1-\rho^2}}
\exp\left(-\frac{z_x^2-2\rho z_xz_y+z_y^2}{2(1-\rho^2)}\right),
$$
donde $z_x=\dfrac{x-\mu_X}{\sigma_X}$ y $z_y=\dfrac{y-\mu_Y}{\sigma_Y}$. Las marginales son las distribuciones normales $N(\mu_X,\sigma_X^2)$ y $N(\mu_Y,\sigma_Y^2)$ del capítulo 6. Cuando la covarianza es cero, se tiene $\rho=0$ y la densidad pasa a ser
$$
f_{X,Y}(x,y)=\frac{1}{\sigma_X\sqrt{2\pi}}e^{-\frac{z_x^2}{2}}\cdot\frac{1}{\sigma_Y\sqrt{2\pi}}e^{-\frac{z_y^2}{2}},
$$
es decir, el producto de las dos densidades marginales. Por el teorema de factorización, $X$ e $Y$ son independientes. Para llegar a esta conclusión es necesario que la densidad conjunta tenga esta forma. La normalidad de las marginales por sí sola es insuficiente.
:::

## Combinaciones lineales y convolución

::::teorema{#somme titolo="Esperanza y varianza de una combinación lineal"}
En los dos controles se tiene $\operatorname{Var}(X)=0{,}21$, $\operatorname{Var}(Y)=0{,}24$ y $\operatorname{Cov}(X,Y)=-0{,}02$. La suma $X+Y$ toma los valores $0$, $1$, $2$ con probabilidades $0{,}10$, $0{,}50$, $0{,}40$, respectivamente, por lo que tiene media $1{,}30$ y varianza $0{,}50+4\cdot0{,}40-1{,}30^2=0{,}41$, mientras que la suma de las dos varianzas es $0{,}45$. La diferencia $0{,}04$ es el doble de la covarianza con el signo cambiado.

Para variables con segundos momentos finitos y coeficientes reales $a$, $b$, se tiene
$$
\begin{aligned}
E[aX+bY]&=aE[X]+bE[Y],\\[6pt]
\operatorname{Var}(aX+bY)
&=a^2\sigma_X^2+b^2\sigma_Y^2\\[6pt]
&\quad+2ab\operatorname{Cov}(X,Y).
\end{aligned}
$$

Dos variables con covarianza cero se denominan **incorreladas**. En este caso, el término de covarianza es nulo y la varianza de la combinación es $a^2\sigma_X^2+b^2\sigma_Y^2$. Dos variables independientes son incorreladas.

Con $a=1$ y $b=-1$, la fórmula da $\operatorname{Var}(X-Y)=\sigma_X^2+\sigma_Y^2-2\operatorname{Cov}(X,Y)$. Si la covarianza es positiva, la varianza de la diferencia es menor que la suma de las varianzas.

:::dimostrazione
La primera identidad expresa la linealidad de la esperanza. Para obtener la segunda, se escribe la desviación de la combinación respecto a su media como
$$
aX+bY-(a\mu_X+b\mu_Y)=a(X-\mu_X)+b(Y-\mu_Y).
$$
Al elevar al cuadrado se obtiene
$$
a^2(X-\mu_X)^2+b^2(Y-\mu_Y)^2+2ab(X-\mu_X)(Y-\mu_Y).
$$
Al tomar la esperanza término a término, los dos primeros sumandos dan $a^2\sigma_X^2$ y $b^2\sigma_Y^2$ y el tercero da $2ab\operatorname{Cov}(X,Y)$, por la definición de covarianza.
:::
::::

:::teorema{#convoluzione titolo="Distribución de la suma de variables independientes"}
Se lanzan dos dados y se denota por $S=X+Y$ la suma de los resultados. Se tiene $S=4$ cuando en el primer dado se obtiene $x$ y en el segundo $4-x$, con $x=1,2,3$. Por independencia, cada par tiene probabilidad $\dfrac16\cdot\dfrac16$, por lo que
$$
P(S=4)=\sum_{x=1}^{3}p_X(x)\,p_Y(4-x)=3\cdot\frac{1}{36}=\frac{1}{12}.
$$

Sean $X$ e $Y$ independientes y sea $S=X+Y$. Para variables discretas se cumple
$$
p_S(s)=\sum_x p_X(x)p_Y(s-x).
$$
Para variables con densidad se cumple
$$
f_S(s)=\int_{\mathbb R}f_X(x)f_Y(s-x)\,dx.
$$
La integral se denomina **convolución** de las densidades $f_X$ y $f_Y$.

En el caso discreto, la suma recorre los pares $(x,s-x)$, es decir, aquellos cuya suma es $s$, cada uno con masa $p_X(x)p_Y(s-x)$ por independencia. En el caso de variables con densidad, la densidad conjunta es $f_X(x)f_Y(y)$ y el suceso $\{S\le s\}$ corresponde a la región $y\le s-x$, por lo que
$$
F_S(s)=\int_{\mathbb R}f_X(x)\left(\int_{-\infty}^{s-x}f_Y(y)\,dy\right)dx=\int_{\mathbb R}f_X(x)F_Y(s-x)\,dx.
$$
Al derivar respecto a $s$ bajo el signo de integral, $F_Y(s-x)$ se convierte en $f_Y(s-x)$ y se obtiene la fórmula. También se llega a ella aplicando el teorema del cambio de variables que se presenta más adelante a la transformación $(x,y)\mapsto(x,x+y)$, cuya inversa tiene determinante jacobiano $1$, e integrando después respecto a $x$ la densidad de $(X,S)$.
:::

:::esempio{titolo="Suma de dos variables uniformes"}
Sean $X$ e $Y$ dos variables independientes con distribución uniforme en $(0,1)$. El producto $f_X(x)f_Y(s-x)$ vale $1$ si $0<x<1$ y $0<s-x<1$, es decir, si $x$ pertenece a $(0,1)\cap(s-1,s)$, y vale $0$ en caso contrario. Por tanto, la integral de convolución es la longitud de esta intersección.

Para $0<s<1$, la intersección es $(0,s)$, de longitud $s$. Para $1\le s<2$ es $(s-1,1)$, de longitud $1-(s-1)=2-s$. Fuera de $(0,2)$, la intersección es vacía. Se obtiene así

- $f_S(s)=s$ si $0<s<1$.
- $f_S(s)=2-s$ si $1\le s<2$.
- $f_S(s)=0$ fuera de $(0,2)$.

La gráfica delimita un triángulo formado por dos partes de área $\dfrac12$ cada una, por lo que la integral de la densidad es $1$.

::grafico{xmin=-0.3 xmax=2.32 ymin=-0.15 ymax=1.23 nomi="s,f_S(s)" poligoni="0,0 1,1 2,0" linee="-0.2,0 0,0 1,1 2,0 2.22,0" titolo="Densidad de la suma de dos variables independientes con distribución uniforme en (0, 1)"}
:::

## Extremos y transformaciones de un par de variables

:::teorema{#estremi titolo="Máximo y mínimo de variables independientes"}
Tres estudiantes entregan un examen en tiempos independientes, cada uno de ellos con distribución uniforme en $(0,1)$ horas. El aula queda libre cuando entrega el examen el último estudiante, es decir, en el instante $M$, el máximo de los tres tiempos. El aula queda libre en media hora como máximo si los tres han entregado el examen en ese plazo, por lo que $P\left(M\le\dfrac12\right)=\left(\dfrac12\right)^3=\dfrac18$.

Sean $X_1,\ldots,X_n$ variables independientes con funciones de distribución $F_1,\ldots,F_n$. Se denota por $M$ el máximo y por $m$ el mínimo de las $n$ variables. Para cada umbral $t$ se cumple
$$
F_M(t)=\prod_{i=1}^n F_i(t),\qquad
P(m>t)=\prod_{i=1}^n(1-F_i(t)).
$$
El máximo es menor o igual que $t$ cuando todas las variables son menores o iguales que $t$, y el mínimo supera $t$ cuando todas superan $t$. Como las variables son independientes, la probabilidad de que todas cumplan la condición es el producto de las probabilidades individuales.

Si las variables tienen la misma función de distribución $F$, los productos se reducen a $F(t)^n$ y $(1-F(t))^n$. Para los tres tiempos uniformes en $(0,1)$ se tiene $F(t)=t$, por lo que $F_M(t)=t^3$ y $P(m>t)=(1-t)^3$. En particular, $P\left(m>\dfrac12\right)=\left(1-\dfrac12\right)^3=\dfrac18$. Las dos curvas de la gráfica se cortan en el punto $\left(\dfrac12,\dfrac18\right)$ porque en $t=\dfrac12$ se cumple $1-t=t$.

::grafico{curve="t,t^3,0,1;t,(1-t)^3,0,1" xmin=-0.12 xmax=1.25 ymin=-0.12 ymax=1.18 nomi="t,p" legenda="F_M(t)=t^3;P(m>t)=(1-t)^3" punti="0.5,0.125,pieno" segmenti="0.5,0,0.5,0.125" titolo="Función de distribución del máximo y probabilidad de que el mínimo supere $t$ para tres variables independientes con distribución uniforme en $(0,1)$."}
:::

:::teorema{#jacobiano-congiunto titolo="Cambio de variables para una densidad conjunta"}
Sea $(X,Y)$ uniforme en el cuadrado $(0,1)\times(0,1)$ y sean $U=2X$, $V=Y$. La transformación duplica las abscisas y, por tanto, duplica el área de cada región. Así, $(U,V)$ sigue una distribución uniforme en el rectángulo $(0,2)\times(0,1)$ con densidad $\dfrac12$.

Sea $(X,Y)$ un par de variables con densidad nula fuera de una región abierta $G$ (es decir, sin los puntos de su frontera) y sea $T$ una transformación de $G$ en su imagen $T(G)$ que cumple tres propiedades.

- Es biyectiva, es decir, cada punto $(u,v)$ de $T(G)$ procede de un único punto $(x,y)$ de $G$.
- La imagen $T(G)$ es una región abierta.
- $T$ y su inversa $T^{-1}$ tienen derivadas parciales continuas (se dice que son de clase $C^1$).

Si se define $(U,V)=T(X,Y)$, para $(u,v)\in T(G)$ se tiene
$$
f_{U,V}(u,v)=f_{X,Y}(T^{-1}(u,v))
\left|\det J_{T^{-1}}(u,v)\right|,
$$
y la densidad vale cero fuera de $T(G)$.

Aquí $J_{T^{-1}}(u,v)$ es la **matriz jacobiana** de la inversa. Si la inversa es $x=x(u,v)$, $y=y(u,v)$, la primera fila de la matriz contiene las derivadas de $x$ respecto a $u$ y a $v$, y la segunda las de $y$. Su determinante se denomina determinante jacobiano y su valor absoluto es el factor por el que se multiplican las áreas infinitesimales al pasar del plano $(u,v)$ al plano $(x,y)$. En el ejemplo inicial, la inversa es $x=\dfrac u2$, $y=v$ y las filas de su matriz son $\left(\dfrac12,0\right)$ y $(0,1)$, por lo que el determinante vale $\dfrac12$ y se tiene $f_{U,V}=1\cdot\dfrac12=\dfrac12$.

El determinante jacobiano de la inversa es el recíproco del de la transformación directa. Para $u=3x+y$, $v=y$, la matriz de la transformación directa tiene filas $(3,1)$ y $(0,1)$ y determinante $3$, por lo que la inversa tiene determinante $\dfrac13$.
:::

:::esempio{titolo="La suma y la diferencia como nuevas coordenadas"}
Sean $X$ e $Y$ dos variables independientes con distribución uniforme en $(0,1)$ y, por tanto, con densidad conjunta $1$ en el cuadrado. Sean $U=X+Y$ y $V=X-Y$. Al sumar y restar las dos ecuaciones se obtiene la inversa $x=\dfrac{u+v}{2}$, $y=\dfrac{u-v}{2}$. Las filas de su matriz jacobiana son $\left(\dfrac12,\dfrac12\right)$ y $\left(\dfrac12,-\dfrac12\right)$, por lo que el determinante vale $\dfrac12\cdot\left(-\dfrac12\right)-\dfrac12\cdot\dfrac12=-\dfrac12$. Las condiciones $0<x<1$ y $0<y<1$ se transforman en $0<u+v<2$ y $0<u-v<2$. Por tanto, la densidad conjunta de $(U,V)$ vale $1\cdot\left|-\dfrac12\right|=\dfrac12$ en la región en la que se cumplen ambas condiciones y cero fuera de ella.

Para $0<u<1$, la sección vertical de la región es $-u<v<u$, de longitud $2u$. Al integrar respecto a $v$ se obtiene la densidad marginal de $U$, es decir, $\dfrac12\cdot2u=u$. Es el mismo valor de la densidad de la suma que se obtuvo mediante la convolución.

::grafico{xmin=-0.18 xmax=2.35 ymin=-1.3 ymax=1.28 nomi="u,v" poligoni="0,0 1,1 2,0 1,-1" segmenti="0.6,-0.6,0.6,0.6" punti="0,0,vuoto;1,1,vuoto;2,0,vuoto;1,-1,vuoto" titolo="Región de densidad positiva de (U,V). A la izquierda de u=1, la sección marcada con una línea de trazos va de −u a u."}
:::

:::osservazione
Algunas transformaciones solo son biyectivas tras dividir la región en partes. Sea $(X,Y)$ un par de variables con densidad nula fuera de $(-1,1)^2$ y sean $U=X^2$ y $V=Y$. Un punto $(u,v)$ de la imagen con $0<u<1$ procede de dos puntos, $(\sqrt u,v)$ con $x>0$ y $(-\sqrt u,v)$ con $x<0$. En cada una de las dos partes la transformación es biyectiva y el determinante jacobiano de la inversa $x=\pm\sqrt u$, $y=v$ vale $\pm\dfrac{1}{2\sqrt u}$. Las dos partes son disjuntas, por lo que se suman las dos contribuciones y se obtiene
$$
f_{U,V}(u,v)=\frac{1}{2\sqrt u}\Big(f_{X,Y}(\sqrt u,v)+f_{X,Y}(-\sqrt u,v)\Big).
$$
La recta $x=0$ tiene área nula, por lo que su probabilidad es cero y se puede prescindir de ella.
:::

## Esperanza total y varianza total

::::teorema{#totale titolo="Leyes de la esperanza total y de la varianza total"}
En el ejemplo de los dos controles, la esperanza condicionada $E[Y\mid X]$ vale $\dfrac23$ con probabilidad $0{,}30$ y $\dfrac47$ con probabilidad $0{,}70$. Su media es
$$
0{,}30\cdot\frac23+0{,}70\cdot\frac47=0{,}20+0{,}40=0{,}60,
$$
que coincide con $E[Y]$. Los valores de $X$ dividen las unidades en grupos, y $E[Y\mid X]$ es la media del grupo al que pertenece la unidad.

Sea $Y$ una variable integrable, es decir, con $E[|Y|]$ finito. Entonces
$$
E[Y]=E\big[E[Y\mid X]\big].
$$
Si además $E[Y^2]$ es finito,
$$
\begin{aligned}
\operatorname{Var}(Y)
&=E[\operatorname{Var}(Y\mid X)]\\[6pt]
&\quad+\operatorname{Var}(E[Y\mid X]).
\end{aligned}
$$
El primer término es la media de las varianzas dentro de los grupos. El segundo es la varianza de las medias de los grupos.

:::dimostrazione
En el caso discreto, por la definición de esperanza condicionada,
$$
E\big[E[Y\mid X]\big]=\sum_x E[Y\mid X=x]\,p_X(x)
=\sum_x\sum_y y\,\frac{p_{X,Y}(x,y)}{p_X(x)}\,p_X(x)
=\sum_{x,y}y\,p_{X,Y}(x,y)=E[Y].
$$
El denominador $p_X(x)$ se cancela con el peso $p_X(x)$. Para un par de variables con densidad, el cálculo es el mismo con integrales.

Para la varianza se parte de la identidad $\operatorname{Var}(Y\mid X)=E[Y^2\mid X]-E[Y\mid X]^2$. Al tomar la esperanza y aplicar la primera ley a $Y^2$, se obtiene
$$
E[\operatorname{Var}(Y\mid X)]=E[Y^2]-E\big[E[Y\mid X]^2\big].
$$
La varianza de la variable $E[Y\mid X]$, cuya media es $E[Y]$ por la primera ley, es
$$
\operatorname{Var}(E[Y\mid X])=E\big[E[Y\mid X]^2\big]-E[Y]^2.
$$
Al sumar las dos igualdades se cancela el término $E\big[E[Y\mid X]^2\big]$ y queda $E[Y^2]-E[Y]^2=\operatorname{Var}(Y)$.
:::
::::

:::esempio{titolo="Variabilidad interna y diferencias entre grupos"}
Una planta utiliza dos modalidades de producción con la misma probabilidad. Sea $X$ la modalidad utilizada y sea $Y$ el número de piezas obtenidas. En la primera modalidad, $Y$ tiene media $10$ y varianza $4$, y en la segunda, media $14$ y varianza $8$.

- La media global es $E[Y]=\dfrac12\cdot10+\dfrac12\cdot14=12$.
- La media de las varianzas condicionadas es $E[\operatorname{Var}(Y\mid X)]=\dfrac12\cdot4+\dfrac12\cdot8=6$.
- Las dos medias condicionadas distan $2$ de la media global, por lo que $\operatorname{Var}(E[Y\mid X])=\dfrac12\cdot2^2+\dfrac12\cdot2^2=4$.

Por la ley de la varianza total se obtiene $\operatorname{Var}(Y)=6+4=10$. La parte $6$ procede de la dispersión del número de piezas en torno a la media de su modalidad y la parte $4$, de la distancia entre las medias $10$ y $14$.
:::
