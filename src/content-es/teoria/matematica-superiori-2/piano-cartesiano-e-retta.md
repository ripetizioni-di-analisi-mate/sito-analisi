---
titolo: "Plano cartesiano y recta"
sommario: "Distancias, punto medio, ecuaciones de la recta, pendiente, paralelismo, perpendicularidad e intersecciones."
---

En el plano cartesiano, un punto se describe mediante dos números, sus coordenadas, y una recta mediante una ecuación. Por ejemplo, los puntos $(0;1)$ y $(2;5)$ pertenecen a la recta $y=2x+1$. Con las coordenadas se pueden calcular longitudes, puntos medios, pendientes, intersecciones y distancias, e incluso comparar dos tarifas.

## Ejes, cuadrantes y lectura de puntos

:::definizione{#lettura-coordinate titolo="Dos coordenadas, dos direcciones"}
En el plano cartesiano se trazan dos rectas perpendiculares, es decir, que se cortan formando ángulos rectos. La recta horizontal es el eje $x$ o eje de abscisas. La recta vertical es el eje $y$ o eje de ordenadas. El punto en el que se cortan es el **origen** $O(0;0)$. Cada punto tiene dos coordenadas, que se escriben entre paréntesis y se separan con un punto y coma o, cuando no hay ambigüedad, con una coma. La primera es la **abscisa** y la segunda es la **ordenada**.

La abscisa se lee en el eje horizontal, con valores positivos hacia la derecha y negativos hacia la izquierda. La ordenada se lee en el eje vertical, con valores positivos hacia arriba y negativos hacia abajo. Para localizar $A(-3;2)$, se parte del origen y se avanza tres unidades hacia la izquierda y dos hacia arriba.

Los dos ejes dividen el plano en cuatro **cuadrantes**, que se numeran en sentido contrario a las agujas del reloj, empezando por el superior derecho.

- En el primer cuadrante, $x>0$ y $y>0$.
- En el segundo cuadrante, $x<0$ y $y>0$.
- En el tercer cuadrante, $x<0$ y $y<0$.
- En el cuarto cuadrante, $x>0$ y $y<0$.

Por tanto, $A$ está en el segundo cuadrante y $B(2;-1)$, abajo a la derecha, está en el cuarto.

Los segmentos que van de cada punto a los ejes en la figura indican las proyecciones del punto sobre los ejes. Los de $A$ llegan a $-3$ y a $2$, que son sus coordenadas.

::grafico{xmin=-4.6 xmax=3.6 ymin=-2.4 ymax=3.7 uguale=1 punti="-3,2,pieno,A;2,-1,pieno,B" segmenti="-3,0,-3,2;-3,2,0,2;2,0,2,-1;0,-1,2,-1" titolo="Las proyecciones sobre los ejes permiten leer las coordenadas $A(-3;2)$ y $B(2;-1)$"}

Un punto del eje horizontal tiene ordenada cero, mientras que un punto del eje vertical tiene abscisa cero. Para reflejar un punto respecto a un eje, se traza la perpendicular al eje por el punto y se marca su simétrico a la misma distancia al otro lado. Si el punto pertenece al eje, coincide con su simétrico. Al reflejar $A$ respecto al eje vertical, solo cambia el signo de la abscisa y se obtiene $(3;2)$. Al reflejarlo respecto al eje horizontal, solo cambia el signo de la ordenada y se obtiene $(-3;-2)$.

El valor absoluto de un número es el número sin su signo. Por ejemplo, $|-3|=3$ y $|2|=2$. La distancia de un punto al eje vertical es el valor absoluto de su abscisa, por lo que $A$ está a una distancia de $3$ del eje vertical. La distancia al eje horizontal es el valor absoluto de la ordenada, por lo que $A$ está a una distancia de $2$ del eje horizontal.
:::

## Coordenadas y segmentos

:::definizione{#coordinate titolo="Distancia y punto medio"}
Un punto cualquiera se escribe $P(x_P;y_P)$, donde $x_P$ (se lee «equis sub pe») es su abscisa y $y_P$ es su ordenada. Dados dos puntos $A$ y $B$, las diferencias $x_B-x_A$ y $y_B-y_A$ representan los desplazamientos horizontal y vertical de $A$ a $B$. También se denotan por $\Delta x$ y $\Delta y$ ($\Delta$ es la letra griega delta mayúscula). Se cumplen las siguientes fórmulas
$$
AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2},\qquad
M\left(\frac{x_A+x_B}2;\frac{y_A+y_B}2\right).
$$
La primera fórmula da la longitud del segmento $AB$, es decir, la **distancia** entre los dos puntos. Si las dos coordenadas cambian, el segmento $AB$ es la hipotenusa de un triángulo rectángulo cuyos catetos son paralelos a los ejes y miden $|x_B-x_A|$ y $|y_B-y_A|$. Por el teorema de Pitágoras, el cuadrado de la hipotenusa es la suma de los cuadrados de los catetos. Así se obtiene la fórmula. El valor absoluto puede omitirse porque un número y su opuesto tienen el mismo cuadrado.

La segunda fórmula da el **punto medio** $M$, es decir, el punto del segmento situado a medio camino entre $A$ y $B$. El punto $M$ **equidista** de $A$ y de $B$, es decir, está a la misma distancia de ambos. Para llegar a $M$ se recorre la mitad del desplazamiento horizontal y la mitad del vertical. Por eso cada coordenada de $M$ es la media de las coordenadas correspondientes de los extremos, es decir, su suma dividida entre $2$.

Para $A(1;2)$ y $B(4;6)$ se obtiene
$$
\begin{aligned}
AB&=\sqrt{(4-1)^2+(6-2)^2}=\sqrt{9+16}=\sqrt{25}=5,\\[6pt]
M&=\left(\frac{1+4}2;\frac{2+6}2\right)=\left(\frac52;4\right).
\end{aligned}
$$
Los extremos de un segmento horizontal tienen la misma ordenada y su longitud es el valor absoluto de la diferencia de las abscisas. Los extremos de un segmento vertical tienen la misma abscisa y su longitud es el valor absoluto de la diferencia de las ordenadas.

::grafico{linee="1,2 4,6;1,2 4,2 4,6" punti="1,2,pieno,A;4,6,pieno,B;2.5,4,pieno,M" xmin=0 xmax=6 ymin=0 ymax=8 uguale=1 titolo="Las diferencias de coordenadas permiten hallar los catetos y $M$ es el punto medio"}
:::

:::esempio{titolo="Cómo hallar un extremo a partir del punto medio"}
Sea $M(1;3)$ el punto medio de un segmento con un extremo en $A(-2;5)$. Al pasar de $A$ a $M$, la abscisa aumenta en $1-(-2)=3$ y la ordenada disminuye en $5-3=2$. El punto medio divide el segmento en dos partes iguales, así que para llegar a $B$ se repite el mismo desplazamiento. Se obtiene $B(1+3;3-2)$, es decir, $B(4;1)$. En efecto, al calcular las medias se recuperan $\dfrac{-2+4}2=1$ y $\dfrac{5+1}2=3$.

Este procedimiento también funciona cuando uno de los dos desplazamientos es cero. Si las abscisas de $A$ y $M$ coinciden, también coinciden con la abscisa de $B$.
:::

:::esempio{titolo="A una distancia dada puede haber dos puntos"}
Se busca un punto $Q(x;0)$ del eje horizontal que esté a $5$ unidades de $P(5;4)$. El desplazamiento vertical entre $Q$ y $P$ es siempre $4-0=4$, sea cual sea el valor de $x$. Al elevar al cuadrado ambos miembros de la fórmula de la distancia se obtiene
$$
(x-5)^2+16=25,\qquad (x-5)^2=9.
$$
Los números cuyo cuadrado es $9$ son $3$ y $-3$, por lo que $x-5=3$ o $x-5=-3$. Por tanto, la abscisa de $Q$ es $8$ o $2$. Los dos puntos están a la misma distancia de $P$ porque los desplazamientos horizontales $3$ y $-3$ son opuestos y tienen el mismo cuadrado. Si además se exige que $x>5$, solo queda $(8;0)$.
:::

## Ecuación explícita

:::definizione{#pendenza titolo="Pendiente y ordenada en el origen"}
Toda recta no vertical tiene una ecuación de la forma $y=mx+q$, llamada **forma explícita** porque $y$ está despejada en el primer miembro, es decir, a la izquierda del signo igual. Un punto pertenece a la recta cuando sus coordenadas hacen que se cumpla la igualdad. El número $m$ es la **pendiente** o coeficiente angular, es decir, el cociente entre la variación de la ordenada y la de la abscisa entre dos puntos distintos de la recta. El número $q$ es la **ordenada en el origen**, es decir, la ordenada del punto en el que la recta corta al eje vertical, ya que para $x=0$ se tiene $y=m\cdot0+q=q$.

Para dos puntos con abscisas distintas,
$$
m=\frac{y_B-y_A}{x_B-x_A}.
$$
Para $A(0;1)$ y $B(2;5)$ se obtiene $m=\dfrac{5-1}{2-0}=\dfrac42=2$. El punto $A$ tiene abscisa $0$, por lo que está en el eje vertical y $q=1$. La recta es, por tanto, $y=2x+1$. Cuando $x$ aumenta una unidad, $y$ aumenta dos.

Una recta es creciente si sube al avanzar hacia la derecha y decreciente si baja.

- Si $m>0$, la recta es creciente.
- Si $m<0$, la recta es decreciente.
- Si $m=0$, la recta es horizontal y su ecuación es $y=q$.

Todos los puntos de una recta vertical tienen la misma abscisa $k$, por lo que la ecuación de la recta es $x=k$. Entre dos de sus puntos, la variación de la abscisa es cero y no se puede calcular el cociente. Por eso una recta vertical carece de pendiente definida.

En la figura, $y=2x+1$ sube y $y=-x+1$ baja. Ambas rectas pasan por $(0;1)$ porque tienen la misma ordenada en el origen, $1$.

::grafico{f="2*x+1;-x+1" xmin=-3 xmax=4 ymin=-4 ymax=7 titolo="Una recta creciente y otra decreciente con la misma ordenada en el origen"}
:::

::::teorema{#pendenza-costante titolo="La variación vertical por unidad horizontal es constante"}
En la recta $y=mx+q$, para dos puntos distintos cualesquiera, el cociente entre la variación de la ordenada y la de la abscisa siempre vale $m$. La ordenada en el origen $q$ fija la altura, es decir, la ordenada del punto de la recta situado en el eje vertical, y se cancela al restar las ordenadas de dos puntos.

:::dimostrazione
Sean $A$ y $B$ dos puntos distintos de la recta. Sus coordenadas satisfacen la ecuación, por lo que $y_A=mx_A+q$ y $y_B=mx_B+q$. Al restar la primera igualdad de la segunda, se cancela $q$ y, al sacar factor común $m$, se obtiene
$$
y_B-y_A=mx_B+q-mx_A-q=m(x_B-x_A).
$$
Las abscisas de $A$ y $B$ son distintas porque la ecuación asigna una sola ordenada a cada abscisa y dos puntos de la recta con la misma abscisa coincidirían. Por tanto, se puede dividir entre $x_B-x_A$ y se obtiene $\dfrac{y_B-y_A}{x_B-x_A}=m$. El cociente se mantiene al recorrer la recta de $B$ a $A$ porque tanto el numerador como el denominador cambian de signo.
:::
::::

:::esempio{titolo="La pendiente cuando una variación es negativa"}
En la recta que pasa por $A(-2;4)$ y $B(2;2)$, al ir de $A$ a $B$, la abscisa aumenta en $4$ y la ordenada disminuye en $2$. El cociente es

$$
m=\frac{2-4}{2-(-2)}=\frac{-2}{4}=-\frac12.
$$

Por tanto, la recta baja una unidad por cada dos unidades que se avanza hacia la derecha. El punto $M$ de la figura tiene abscisa $0$, a medio camino entre $-2$ y $2$. Desde $A$ se avanza $2$ y se baja $1$, así que a $x=0$ le corresponde $y=3$. Si se parte de $B$, ambas diferencias cambian de signo y el cociente se mantiene, ya que $\dfrac{4-2}{-2-2}=-\dfrac12$.

::grafico{f="-0.5*x+3" punti="-2,4,pieno,A;2,2,pieno,B;0,3,pieno,M" linee="-2,4 2,4 2,2" xmin=-4 xmax=4 ymin=0 ymax=6 uguale=1 titolo="De A a B, la recta avanza 4 unidades y baja 2"}
:::

:::osservazione
La ordenada en el origen se obtiene haciendo $x=0$, mientras que la pendiente se mide comparando dos puntos. Las rectas $y=2x+1$ y $y=-x+1$ tienen en común el punto $(0;1)$. Al avanzar una unidad hacia la derecha se alcanza la altura $2\cdot1+1=3$ en la primera recta y $-1+1=0$ en la segunda. En cambio, dos rectas con la misma pendiente pueden tener distintas ordenadas en el origen. En ese caso, a cada paso hacia la derecha se suma la misma variación de la ordenada, pero se parte de valores iniciales distintos.
:::

## Forma general

:::teorema{#generale titolo="Ecuaciones implícitas y pertenencia a una recta"}
La ecuación de cualquier recta, incluso de una vertical, se puede escribir en **forma implícita** o general, $ax+by+c=0$. Los números $a$ y $b$ son los coeficientes de $x$ y de $y$, y al menos uno de ellos es distinto de cero. El número $c$, que no multiplica a ninguna letra, es el **término independiente**.

- Si $b\ne0$, se pasa $ax+c$ al segundo miembro y se divide entre $b$, con lo que se obtiene $y=-\dfrac abx-\dfrac cb$.
- Si $b=0$, la ecuación se reduce a $ax+c=0$, es decir, $x=-\dfrac ca$, y la recta es vertical.

Para $2x+3y-6=0$ se tiene
$$
\begin{aligned}
3y&=-2x+6,\\
y&=-\frac23x+2.
\end{aligned}
$$
Los puntos de corte con los ejes son $(3;0)$ y $(0;2)$. Se hallan haciendo $y=0$, que da $2x-6=0$, y $x=0$, que da $3y-6=0$.

Un punto pertenece a la recta cuando al sustituir sus coordenadas en la ecuación se obtiene una igualdad verdadera. Por ejemplo, al sustituir las coordenadas de $(0;2)$ se obtiene $2\cdot0+3\cdot2-6=0$, que es una igualdad verdadera. Esta prueba también permite comprobar la ecuación obtenida a partir de los datos.

Al multiplicar todos los términos por un mismo número distinto de cero se obtiene una ecuación **equivalente**, es decir, que se cumple para los mismos puntos y, por tanto, representa la misma recta. Por ejemplo, al multiplicar $2x+3y-6=0$ por $-2$ se obtiene $-4x-6y+12=0$. Para indicar que dos ecuaciones son equivalentes se usa el símbolo $\Longleftrightarrow$, que se lee «equivale a».
:::

:::esempio{titolo="Cuando una coordenada permanece fija"}
De $3x-6=0$ se obtiene $x=2$. La ordenada no aparece, por lo que puede tomar cualquier valor, y todos los puntos están en la recta vertical de abscisa $2$. De $4y+8=0$ se deduce $y=-2$. En este caso, la abscisa puede variar y la recta es horizontal.

La condición sobre $a$ y $b$ es necesaria porque, si ambos fueran cero, la ecuación se reduciría a $c=0$, que no contiene ni $x$ ni $y$.

- Si $c=0$, todos los puntos del plano satisfacen la igualdad $0=0$.
- Si $c\ne0$, ningún punto la satisface.
:::

## Recta que pasa por puntos dados

:::teorema{#per-un-punto titolo="Una dirección y un punto"}
La recta de pendiente $m$ que pasa por $P(x_0;y_0)$ tiene por ecuación
$$
y-y_0=m(x-x_0).
$$
Aquí $x_0$ e $y_0$ (se leen «equis sub cero» e «i griega sub cero») son las coordenadas del punto dado, mientras que $x$ e $y$ son las coordenadas de un punto cualquiera de la recta. Para todo punto $(x;y)$ de la recta distinto de $P$, el cociente de las variaciones es $m$, es decir, $\dfrac{y-y_0}{x-x_0}=m$. Al multiplicar ambos miembros por $x-x_0$ se obtiene la ecuación, que también satisface $P$ porque da $0=0$.

Para $P(2;3)$ y $m=-1$ se deduce $y-3=-(x-2)$, es decir, $y-3=-x+2$, de donde se obtiene $y=-x+5$, la recta de la figura.

Dados dos puntos con abscisas distintas, primero se calcula $m$ con la fórmula de la pendiente y luego se usa uno de los dos puntos en lugar de $P$. Si dos puntos distintos tienen la misma abscisa, la recta es vertical y esa abscisa permanece constante.

Dos puntos distintos determinan una única recta. Si los dos puntos coinciden, el dato no determina una dirección, porque por un punto pasan infinitas rectas, y hace falta otro dato.

::grafico{f="-x+5" punti="2,3,pieno,P" xmin=-1 xmax=7 ymin=-2 ymax=7 titolo="La recta $y=-x+5$ pasa por $(2;3)$"}
:::

:::esempio{titolo="Una misma construcción que también sirve para rectas verticales"}
Dados dos puntos distintos $A(x_A;y_A)$ y $B(x_B;y_B)$, se puede escribir una ecuación en forma general sin dividir entre la diferencia de las abscisas. Así, la ecuación también es válida cuando las abscisas son iguales.

$$
(x_B-x_A)(y-y_A)-(y_B-y_A)(x-x_A)=0.
$$

- Si $x_B\ne x_A$, al dividir entre $x_B-x_A$ se recupera $y-y_A=m(x-x_A)$ con $m=\dfrac{y_B-y_A}{x_B-x_A}$.
- Si $x_B=x_A$, el primer término es cero porque contiene el factor $x_B-x_A=0$. Queda $-(y_B-y_A)(x-x_A)=0$. Como los puntos son distintos, $y_B-y_A\ne0$, así que debe cumplirse $x-x_A=0$, es decir, $x=x_A$.

Para $A(2;5)$ y $B(2;-1)$, el primer factor numérico vale $2-2=0$ y el segundo vale $-1-5=-6$. La ecuación se reduce a $6(x-2)=0$, de modo que se recupera $x=2$. Al sustituir las coordenadas de cada extremo, la expresión de la izquierda vale cero porque en ambos puntos $x-2=0$.
:::

## Paralelas y perpendiculares

:::teorema{#posizioni titolo="Comparación de direcciones"}
Dos rectas son **paralelas** si tienen la misma dirección. Si no son verticales, se comparan sus pendientes y sus ordenadas en el origen.

- Si tienen la misma pendiente y distintas ordenadas en el origen, las rectas son paralelas distintas y no tienen ningún punto en común.
- Si tienen la misma pendiente y la misma ordenada en el origen, las ecuaciones describen la misma recta y se dice que las rectas son coincidentes.
- Si tienen pendientes distintas, las rectas tienen un único punto en común y se llaman secantes.

Dos rectas son **perpendiculares** si se cortan formando ángulos rectos. Dos rectas no verticales de pendientes $m_1$ y $m_2$ son perpendiculares si el producto $m_1m_2$ vale $-1$. Por tanto, si la pendiente dada no es cero, la pendiente de la perpendicular es el **opuesto del inverso** de la pendiente dada, es decir, se intercambian el numerador y el denominador y se cambia el signo. Por ejemplo, una perpendicular a $y=2x+1$ tiene pendiente $-\dfrac12$ y, en efecto, $2\cdot\left(-\dfrac12\right)=-1$. Una recta horizontal y una vertical son perpendiculares, pero la pendiente de la vertical no está definida, por lo que este caso se trata por separado.

Para hallar la paralela a $y=3x-2$ que pasa por $(1;5)$ se conserva la pendiente $3$ y se usa la fórmula de la recta que pasa por un punto. Se obtiene $y-5=3(x-1)$, es decir, $y=3x-3+5$, de donde se deduce $y=3x+2$. La condición de paralelismo fija la dirección y el punto fija la posición.
:::

::::teorema{#prodotto-pendenze titolo="Por qué el producto vale menos uno"}
Las pendientes de dos rectas no verticales y perpendiculares entre sí cumplen $m_1m_2=-1$. Esta relación permite hallar la pendiente de la perpendicular antes de exigir que pase por el punto dado.

:::dimostrazione
La idea es comparar un desplazamiento a lo largo de la primera recta con ese mismo desplazamiento tras un cuarto de vuelta ($90^\circ$). Un desplazamiento se representa mediante un par $(u;v)$, con $u$ unidades en horizontal y $v$ en vertical. Al girarlo $90^\circ$ en sentido antihorario, es decir, en sentido contrario a las agujas del reloj, se obtiene el desplazamiento $(-v;u)$. Por ejemplo, $(2;1)$ se transforma en $(-1;2)$.

A lo largo de la primera recta se puede avanzar $1$ en horizontal, con lo que la ordenada varía en $m_1$. El desplazamiento es, por tanto, $(1;m_1)$, que tras el giro se transforma en $(-m_1;1)$. El desplazamiento obtenido es perpendicular al primero, de modo que es un desplazamiento a lo largo de la segunda recta.

Como la segunda recta no es vertical, la variación horizontal $-m_1$ es distinta de cero, por lo que $m_1\ne0$. Tras el giro, el cociente entre la variación vertical y la horizontal es

$$
m_2=\frac{1}{-m_1}.
$$

Al multiplicar ambos miembros por $m_1$ se obtiene $m_1m_2=-1$. Recíprocamente, una recta con esta pendiente tiene la dirección del desplazamiento obtenido tras el giro y, por tanto, es perpendicular a la primera.
:::

En la figura, la recta $y=\dfrac12x$ contiene el desplazamiento $(2;1)$ y la recta $y=-2x$ contiene el desplazamiento $(-1;2)$ obtenido tras el giro.

::grafico{f="0.5*x;-2*x" xmin=-2.7 xmax=3.4 ymin=-2.75 ymax=3.4 uguale=1 vettori="0,0,2,1;0,0,-1,2" punti="2,1,pieno;-1,2,pieno" legenda="m_1=\dfrac12;m_2=-2" titolo="Al girar el desplazamiento $(2;1)$ un cuarto de vuelta se obtiene $(-1;2)$"}
::::

:::osservazione
El producto de las pendientes solo se usa cuando ambas están definidas. Para la recta vertical $x=-1$, la perpendicular que pasa por $(2;4)$ es horizontal y mantiene la ordenada del punto, por lo que su ecuación es $y=4$. En cambio, la paralela que pasa por el mismo punto es vertical y debe mantener constante la abscisa a lo largo de toda la recta, por lo que su ecuación es $x=2$. En ambos casos se comprueban la dirección y la coordenada del punto dado.
:::

## Intersecciones

:::teorema{#intersezioni titolo="El sistema de ecuaciones de las rectas"}
El **punto de intersección** de dos rectas pertenece a ambas, de modo que sus coordenadas satisfacen las dos ecuaciones. Por eso se resuelve el sistema formado por las dos ecuaciones, es decir, se buscan los valores de $x$ e $y$ que satisfacen ambas a la vez.

Para $y=2x+1$ y $y=-x+7$, el sistema es
$$
\begin{cases}
y=2x+1\\
y=-x+7.
\end{cases}
$$
En el punto común, las dos expresiones de $y$ son iguales, por lo que $2x+1=-x+7$, de donde se deduce que $3x=6$ y $x=2$. Al sustituir en $y=2x+1$ se obtiene $y=5$. Es el punto $P(2;5)$ de la figura.

Si las pendientes coinciden pero las ordenadas en el origen son distintas, el sistema es **incompatible**, es decir, no tiene solución, y las rectas son paralelas distintas. Si también coinciden las ordenadas en el origen, el sistema es **compatible indeterminado**, es decir, tiene infinitas soluciones, porque las dos ecuaciones describen la misma recta.

::grafico{f="2*x+1;-x+7" punti="2,5,pieno,P" xmin=-1 xmax=5 ymin=-1 ymax=9 titolo="Las coordenadas de $P$ satisfacen ambas ecuaciones"}
:::

:::esempio{#intersezioni-con-vincoli titolo="Cómo comprobar si el punto común pertenece a los segmentos"}
En la primera recta $y=2x+1$ se considera el segmento formado por los puntos cuya abscisa va de $0$ a $2$, es decir, $0\le x\le2$. En la segunda recta $y=7-x$ se considera el segmento formado por los puntos que cumplen $3\le x\le5$. Las rectas completas se cortan en $(2;5)$, ya que $7-x$ y $-x+7$ son la misma expresión. El punto $(2;5)$ tiene abscisa $2$, por lo que es un extremo del primer segmento. En cambio, no pertenece al segundo porque su abscisa es menor que $3$. El único punto común a las dos rectas no pertenece a ambos segmentos, por lo que la intersección de los segmentos es vacía. Para comprobar si un punto pertenece a un segmento hay que tener en cuenta tanto la ecuación de la recta como la restricción sobre las coordenadas del tramo.
:::

## Distancia a una recta

::::teorema{#distanza-retta titolo="Longitud de la perpendicular"}
La distancia de un punto $P$ a una recta $r$, que se denota por $d(P,r)$, es la longitud del segmento perpendicular a la recta que va de $P$ hasta ella. El punto $H$ en el que este segmento corta a la recta es el **pie** de la perpendicular y es el punto de la recta más cercano a $P$. Para $P(x_0;y_0)$ y la recta $ax+by+c=0$, la distancia es
$$
d(P,r)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.
$$
El denominador es positivo porque $a$ y $b$ no son ambos nulos. El numerador es cero si y solo si el punto pertenece a la recta.

Para el origen y la recta $3x+4y-10=0$ se tiene
$$
d=\frac{|3\cdot0+4\cdot0-10|}{\sqrt{3^2+4^2}}=\frac{|-10|}{\sqrt{25}}=\frac{10}{5}=2.
$$
Multiplicar toda la ecuación de la recta por un mismo número $k$ distinto de cero no altera la distancia. En efecto, el numerador se multiplica por $|k|$ y el denominador por $\sqrt{k^2}=|k|$, es decir, por el mismo valor absoluto.

:::dimostrazione
Un desplazamiento de componentes $(b;-a)$ deja inalterado el valor de $ax+by$ porque la variación de ese valor es $a\cdot b+b\cdot(-a)=ab-ab=0$. Por tanto, $(b;-a)$ es un desplazamiento a lo largo de la recta. Al girarlo un cuarto de vuelta según la regla $(u;v)\to(-v;u)$ se obtiene $(a;b)$, que es, por tanto, un desplazamiento perpendicular a la recta. Para llegar al pie $H$ desde $P$ se recorre un múltiplo de este desplazamiento, por lo que se puede escribir $H(x_0-ta;y_0-tb)$ para cierto número $t$. Como $H$ pertenece a la recta, sus coordenadas satisfacen la ecuación.

$$
\begin{aligned}
a(x_0-ta)+b(y_0-tb)+c&=0,\\
ax_0+by_0+c-t(a^2+b^2)&=0,\\
t&=\frac{ax_0+by_0+c}{a^2+b^2}.
\end{aligned}
$$

El desplazamiento de $P$ a $H$ tiene componentes $-ta$ y $-tb$, por lo que, según el teorema de Pitágoras, su longitud es
$$
PH=\sqrt{t^2a^2+t^2b^2}=|t|\sqrt{a^2+b^2}.
$$
Al sustituir el valor de $t$ y tener en cuenta que $a^2+b^2=\left(\sqrt{a^2+b^2}\right)^2$, se obtiene
$$
PH=\frac{|ax_0+by_0+c|}{a^2+b^2}\,\sqrt{a^2+b^2}=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.
$$
El cálculo también es válido si una de las componentes es cero, por lo que incluye las rectas horizontales y verticales.
:::

En la figura, sobre la recta $3x+4y-10=0$, es decir, $y=-\dfrac34x+\dfrac52$, el pie de la perpendicular trazada desde $O$ es $H(1{,}2;1{,}6)$ y se cumple $OH=2$.

::grafico{f="-0.75*x+2.5" linee="0,0 1.2,1.6" punti="0,0,pieno,O;1.2,1.6,pieno,H" xmin=-1 xmax=5 ymin=-1 ymax=4 uguale=1 titolo="El segmento $OH$ es perpendicular a la recta y mide $2$"}
::::

:::esempio{titolo="Distancia entre dos paralelas"}
Dos rectas paralelas mantienen la misma distancia en todos sus puntos, de modo que la distancia entre ellas es la distancia de un punto cualquiera de la primera a la segunda. Para $3x+4y=5$ y $3x+4y=15$, en todos los puntos de la primera recta $3x+4y$ vale $5$, por lo que la fórmula de la distancia a la segunda da
$$
d=\frac{|5-15|}{\sqrt{3^2+4^2}}=\frac{10}{5}=2.
$$
En las ecuaciones generales hay que igualar primero los coeficientes de $x$ y los de $y$ para comparar los términos independientes en la misma escala. Por ejemplo, al dividir $6x+8y-12=0$ entre $2$ se obtiene $3x+4y-6=0$.
:::

## Áreas y modelos lineales

:::osservazione{#applicazioni titolo="De los datos a la gráfica"}
En un triángulo con base horizontal, la base es la distancia entre los dos vértices que tienen la misma ordenada y la altura es la distancia vertical del tercer vértice a la recta que contiene la base. Para $A(0;0)$, $B(6;0)$ y $C(2;4)$, la base $AB$ mide $6$ y la altura es la ordenada $4$ de $C$, de modo que el área es $\dfrac{6\cdot4}{2}=12$.

Una tarifa con un coste inicial fijo $q$ y un coste $m$ por cada unidad se describe mediante $C(x)=mx+q$. La expresión $C(x)$ se lee «ce de equis» e indica el coste correspondiente a la cantidad $x$. Los puntos de su gráfica están en una recta de pendiente $m$ y ordenada en el origen $q$. El **dominio**, es decir, el conjunto de valores admisibles de $x$, depende del significado de $x$. Por ejemplo, $x\ge0$ si $x$ es una distancia recorrida.

La intersección de dos rectas de coste indica la cantidad para la que ambas tarifas cuestan lo mismo. El signo de la diferencia de costes indica cuál resulta más barata antes y después de ese punto.
:::

:::esempio{titolo="La altura de un triángulo con base inclinada"}
Sean $A(0;1)$, $B(3;5)$ y $C(4;-1)$. La base $AB$ tiene longitud $\sqrt{3^2+4^2}=5$. La recta $AB$ tiene pendiente $\dfrac{5-1}{3-0}=\dfrac43$ y ordenada en el origen $1$, por lo que su ecuación es $y=\dfrac43x+1$. Al multiplicar por $3$ y pasar todos los términos al primer miembro se obtiene $4x-3y+3=0$. La altura correspondiente a $AB$ es la distancia de $C$ a esta recta
$$
d=\frac{|4\cdot4-3\cdot(-1)+3|}{\sqrt{4^2+(-3)^2}}=\frac{|16+3+3|}{5}=\frac{22}{5}.
$$
El área es $\dfrac12\cdot5\cdot\dfrac{22}{5}=11$. Como la base está inclinada, la diferencia de ordenadas entre dos vértices no basta para hallar la altura, que es perpendicular a la base.
:::

:::esempio{titolo="Dos tarifas y un umbral entero"}
Dos tarifas de alquiler de bicicletas cuestan $C_A(n)=5+3n$ y $C_B(n)=11+n$ euros al cabo de $n$ horas completas, con $n\ge 1$. La diferencia de costes es

$$
\begin{aligned}
C_A(n)-C_B(n)&=(5+3n)-(11+n)\\
&=2n-6.
\end{aligned}
$$

La diferencia es cero cuando $2n-6=0$, es decir, para $n=3$. En efecto, ambas tarifas cuestan $14$ euros. Para $n<3$, la diferencia es negativa, por lo que A es más barata para una o dos horas. Para $n>3$, la diferencia es positiva, así que a partir de cuatro horas B es más barata. En la gráfica, con las horas $n$ en el eje horizontal y el coste $C$ en el vertical, las rectas se cortan en $P(3;14)$. La gráfica también muestra valores intermedios, aunque el problema solo admite horas completas.

::grafico{f="5+3*x;11+x" punti="3,14,pieno,P" nomi="n,C" legenda="C_A(n)=5+3n;C_B(n)=11+n" xmin=0 xmax=6 ymin=0 ymax=24 titolo="Las tarifas coinciden al cabo de 3 horas"}
:::

:::osservazione
Si la cuota fija de B pasa a ser de $12$ euros, es decir, $C_B(n)=12+n$, las rectas se cortan cuando $5+3n=12+n$, por lo que $2n=7$ y $n=\dfrac72$. Esta abscisa no es entera, así que se comparan los dos enteros más próximos.

- Para tres horas, A cuesta $5+9=14$ euros y B cuesta $12+3=15$.
- Para cuatro horas, A cuesta $5+12=17$ euros y B cuesta $12+4=16$.

Las dos comprobaciones permiten determinar a partir de cuántas horas resulta más barata cada tarifa, incluso cuando el punto de igualdad hallado algebraicamente queda fuera del dominio.
:::
