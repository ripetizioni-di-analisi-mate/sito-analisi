---
titolo: "Transformaciones y problemas sobre cónicas"
sommario: "Las traslaciones, las simetrías y las homotecias cambian las coordenadas de los puntos y las curvas. Completar cuadrados, resolver sistemas y estudiar la tangencia permite identificar las cónicas y deducir sus propiedades geométricas."
---

## Traslaciones de puntos y curvas

::::teorema{#traslazioni titolo="Coordenadas de un punto y nueva ecuación"}
La traslación de vector $(h,k)$ suma $h$ a cada abscisa y $k$ a cada ordenada. Si $P=(u,v)$ es un punto de la curva original, su imagen es $P'=(u+h,v+k)$. Si la curva original viene dada por $F(u,v)=0$, su imagen tiene por ecuación
$$
F(x-h,y-k)=0.
$$
Aquí $x$ e $y$ indican las coordenadas *después* de la traslación. La misma regla permite desplazar una gráfica, una cónica o cualquier otro lugar geométrico descrito por una ecuación.

:::dimostrazione
Un punto $(x,y)$ pertenece a la curva imagen si el punto del que procede satisface la ecuación original. Para recuperar ese punto se resuelve el sistema
$$
\begin{cases}
x=u+h,\\
y=v+k.
\end{cases}
\qquad\Longrightarrow\qquad
\begin{cases}
u=x-h,\\
v=y-k.
\end{cases}
$$
Al sustituir estos valores en $F(u,v)=0$ se caracterizan exactamente los puntos de la imagen. Por tanto, se restan $h$ y $k$ porque en la ecuación se utiliza la transformación inversa.
:::
::::

:::esempio{titolo="Una circunferencia desplazada dos unidades hacia la derecha"}
A la circunferencia $u^2+v^2=9$ se le aplica la traslación de vector $(2,-1)$. El centro pasa de $(0,0)$ a $(2,-1)$. El punto $(3,0)$ también se desplaza según el mismo vector y se transforma en $(5,-1)$. La ecuación es $(x-2)^2+(y+1)^2=9$. Al sustituir $(5,-1)$ se obtienen de nuevo $9$ unidades cuadradas, de acuerdo con el radio $3$.

::grafico{curve="3*cos(t),3*sin(t),0,6.283185307;2+3*cos(t),-1+3*sin(t),0,6.283185307" xmin=-4 xmax=7 ymin=-5 ymax=4 uguale=1 punti="0,0;2,-1,pieno,C;3,0,pieno,P;5,-1,pieno,P'" vettori="0,0,2,-1;3,0,5,-1" legenda="x^2+y^2=9;(x-2)^2+(y+1)^2=9" titolo="El centro y el punto $P$ se desplazan según el mismo vector."}

:::

:::osservazione
Una traslación conserva las distancias porque las diferencias entre las coordenadas de dos puntos no cambian. Por ejemplo, la diferencia de las abscisas tras la traslación es $(u_2+h)-(u_1+h)=u_2-u_1$. En las ordenadas se produce la misma cancelación. Por tanto, una traslación conserva el radio de una circunferencia, la abertura de una parábola y las pendientes de las rectas que se desplazan con la curva.
:::

:::esempio{titolo="Cómo hallar una traslación a partir de un vértice"}
Las parábolas $y=2x^2$ y $y=2(x+3)^2-4$ tienen el mismo coeficiente del término cuadrático y sus vértices son, respectivamente, $(0,0)$ y $(-3,-4)$. El vector que une los vértices es $(-3,-4)$, por lo que se puede obtener la segunda trasladando la primera según ese vector. También se comprueba la traslación en un punto distinto del vértice. Del punto $P=(1,2)$ se obtiene $P'=(-2,-2)$ y en la ecuación de la imagen se tiene $2(-2+3)^2-4=-2$. El signo positivo en $x+3$ indica que para recuperar la abscisa original se suman $3$ unidades. En el plano, en cambio, el punto se ha desplazado $3$ unidades hacia la izquierda. El coeficiente $2$ mide la variación de la ordenada a una unidad de distancia horizontal del vértice y es el mismo en ambas parábolas.

::grafico{f="2*x^2;2*(x+3)^2-4" xmin=-5 xmax=3 ymin=-5 ymax=6 uguale=1 punti="0,0,pieno,V;-3,-4,pieno,V';1,2,pieno,P;-2,-2,pieno,P'" vettori="0,0,-3,-4;1,2,-2,-2" titolo="Tanto el vértice $V$ como el punto $P$ se desplazan tres unidades hacia la izquierda y cuatro hacia abajo."}
:::

## Simetrías axiales y centrales

:::teorema{#simmetrie titolo="Cómo reflejar las coordenadas"}
La simetría respecto a una recta deja fijos los puntos de la recta y transforma cada punto exterior en su simétrico, situado al otro lado, sobre la perpendicular y a la misma distancia de la recta. En los casos siguientes, las coordenadas se obtienen directamente.

- Respecto al eje $x$, $(x,y)$ se transforma en $(x,-y)$.
- Respecto al eje $y$, $(x,y)$ se transforma en $(-x,y)$.
- Respecto a la bisectriz $y=x$, $(x,y)$ se transforma en $(y,x)$.
- Respecto a la vertical $x=h$, $(x,y)$ se transforma en $(2h-x,y)$.

En la simetría central de centro $C=(h,k)$, el punto $C$ es el punto medio entre $P=(x,y)$ y su imagen $P'=(2h-x,2k-y)$. En particular, en la simetría respecto al origen se cambian ambos signos. Al aplicar dos veces la misma simetría se recupera el punto inicial, de modo que para escribir la ecuación de la imagen se puede usar la misma sustitución.
:::

:::esempio{titolo="Una parábola reflejada respecto a la bisectriz"}
Se refleja $v=u^2$ respecto a $y=x$. Un punto de la imagen tiene coordenadas $x=v$ e $y=u$, por lo que la curva imagen tiene por ecuación $x=y^2$. Por ejemplo, $(2,4)$ se transforma en $(4,2)$ y $(-2,4)$ se transforma en $(4,-2)$. La curva inicial tiene un eje de simetría vertical, mientras que la imagen tiene un eje horizontal. Las dos ordenadas de la nueva gráfica para $x=4$ corresponden a las dos abscisas de la gráfica inicial para $y=4$.

::grafico{f="x^2;x" curve="t^2,t,-2.4,2.4" xmin=-3 xmax=6 ymin=-3 ymax=6 uguale=1 punti="2,4,pieno,P;4,2,pieno,P'" segmenti="2,4,4,2" legenda="y=x^2;y=x;x=y^2" titolo="El segmento $PP'$ es perpendicular a la bisectriz $y=x$."}

:::

:::esempio{titolo="Reflexión respecto a una recta vertical trasladada"}
La circunferencia $(u-1)^2+(v+2)^2=4$ tiene centro $(1,-2)$. Al reflejarla respecto a $x=3$, el centro pasa a $(5,-2)$ porque $3$ es la media de $1$ y $5$. El radio sigue siendo $2$. En efecto, mediante la sustitución $u=6-x$, $v=y$ se obtiene $(5-x)^2+(y+2)^2=4$. Como $(5-x)^2=(x-5)^2$, se puede identificar el centro en la forma habitual.
:::

::::teorema{titolo="Composición de una reflexión y una traslación"}
Reflejar respecto al eje $x$ y después aplicar una traslación de vector $(0,k)$ equivale a reflejar respecto a la recta $y=\dfrac k2$. Si se invierte el orden, el eje de reflexión es $y=-\dfrac k2$. Las dos transformaciones coinciden para $k=0$.

:::dimostrazione
La abscisa se mantiene en ambas operaciones. Si se realiza primero la reflexión, la ordenada final es $-y+k$ y el punto medio entre el punto inicial y el final tiene ordenada $\dfrac{y-y+k}{2}=\dfrac k2$. Los dos puntos están sobre la misma vertical y, por tanto, son simétricos respecto a esa recta horizontal. En el orden inverso, la ordenada final es $-(y+k)$, por lo que el punto medio tiene ordenada $-\dfrac k2$.
:::
::::

:::esempio
Con $P=(1,2)$ y $k=4$, al reflejar primero se obtiene $(1,-2)$, que la traslación devuelve a $(1,2)$. Por tanto, el punto de partida está sobre la recta $y=\dfrac42=2$, cuyos puntos quedan fijos en la reflexión resultante de la composición. En cambio, al trasladar primero se obtiene $(1,6)$ y luego $(1,-6)$. La media de las ordenadas $2$ y $-6$ es $-2$, de acuerdo con el segundo eje de reflexión.
:::

## Homotecias y razones de escala

:::definizione{#omotetie titolo="Homotecia de centro dado"}
Una **homotecia** de centro $C$ y razón $\lambda\ne0$ multiplica por $\lambda$ el vector que va del centro al punto. Para $C=(h,k)$ y $P=(u,v)$, las coordenadas de la imagen son
$$
P'=\big(h+\lambda(u-h),\ k+\lambda(v-k)\big).
$$
El centro queda fijo. Para cualquier otro punto, si $\lambda>0$, la imagen está en la misma semirrecta de origen $C$ que el punto inicial, mientras que si $\lambda<0$ se encuentra en la semirrecta opuesta. La distancia a $C$ se multiplica por $|\lambda|$. Para cualquier par de puntos, las diferencias de sus coordenadas se multiplican por $\lambda$, de modo que todas las longitudes se multiplican por $|\lambda|$ y las áreas por $\lambda^2$.
:::

:::esempio{titolo="Centro distinto del origen"}
A la circunferencia de centro $A=(4,1)$ y radio $2$ se le aplica una homotecia de centro $C=(1,1)$ y razón $-\dfrac12$. El vector que va de $C$ a $A$ es $(3,0)$. Por tanto, la imagen de $A$ tiene coordenadas $A'=(1-\dfrac32,1)=(-\dfrac12,1)$. El radio pasa a ser $2\cdot\dfrac12=1$. La imagen tiene por ecuación $(x+\dfrac12)^2+(y-1)^2=1$. El sentido de $C$ a $A'$ es opuesto al de $C$ a $A$, de acuerdo con el signo negativo.

::grafico{curve="4+2*cos(t),1+2*sin(t),0,6.283185307;-0.5+cos(t),1+sin(t),0,6.283185307" xmin=-3 xmax=7 ymin=-2 ymax=4 uguale=1 punti="4,1,pieno,A;1,1,pieno,C;-0.5,1,pieno,A'" segmenti="-0.5,1,4,1" legenda="(x-4)^2+(y-1)^2=4;(x+\dfrac12)^2+(y-1)^2=1" titolo="Los dos centros $A$ y $A'$ están en semirrectas opuestas con origen en $C$."}

:::

:::esempio{titolo="Efecto sobre la ecuación de una parábola"}
En una homotecia con centro en el origen y razón $2$, un punto imagen $(x,y)$ procede de $(\dfrac{x}{2},\dfrac{y}{2})$. Al sustituir en $v=u^2$ se obtiene $\dfrac{y}{2}=\left(\dfrac{x}{2}\right)^2$, es decir, $y=\dfrac{x^2}{2}$. El punto $(1,1)$ se transforma en $(2,2)$, que satisface la nueva ecuación. El factor $2$ multiplica las coordenadas de los puntos. En cambio, tras la sustitución en la ecuación, el coeficiente de $x^2$ vale $\dfrac12$.
:::

::::teorema{titolo="Homotecia inversa y comprobación del centro"}
La inversa de una homotecia de centro $C$ y razón $\lambda\ne0$ tiene el mismo centro y razón $\dfrac1\lambda$. Esta regla permite recuperar el punto de partida a partir de su imagen y escribir la ecuación de la imagen de un lugar geométrico.

:::dimostrazione
Por definición, $\overrightarrow{CP'}=\lambda\overrightarrow{CP}$. Al dividir entre $\lambda$, que es distinto de cero, se obtiene $\overrightarrow{CP}=\dfrac1\lambda\overrightarrow{CP'}$. Si se aplican sucesivamente dos homotecias de razones $\lambda$ y $\mu$ con el mismo centro, el vector respecto al centro se multiplica por $\mu\lambda$. Por tanto, en el caso $\mu=\dfrac1\lambda$ se recupera el vector inicial.
:::
::::

:::esempio
Para $C=(1,1)$, $\lambda=2$ y $P'=(7,5)$, el vector de $C$ a $P'$ es $(6,4)$. Al dividirlo por dos se obtiene $(3,2)$, por lo que el punto inicial es $P=(4,3)$. Se comprueba porque $P-C=(3,2)$ y al duplicar ese vector se vuelve a $P'$. Dividir directamente $(7,5)$ por dos equivaldría a tomar el origen como centro. El dibujo permite comprobar el orden de los puntos cuando la razón es positiva y mayor que $1$. El punto $P$ está entre $C$ y $P'$.

::grafico{xmin=-1 xmax=9 ymin=-1 ymax=7 uguale=1 punti="1,1,pieno,C;4,3,pieno,P;7,5,pieno,P'" segmenti="1,1,7,5" titolo="El vector de $C$ a $P'$ es el doble del que va de $C$ a $P$."}
:::

## Cómo reconocer las cónicas sin término mixto

:::teorema{#riconoscimento titolo="Signos y casos degenerados"}
Consideremos $Ax^2+Cy^2+Dx+Ey+F=0$, sin el término mixto $xy$. Si tanto $A$ como $C$ son distintos de cero, al completar cuadrados se llega a $A(x-h)^2+C(y-k)^2=R$. A partir de aquí importan los signos de los tres números $A,C,R$.

- Si $A$ y $C$ tienen el mismo signo, se puede hacer que el primer miembro sea no negativo cambiando, si hace falta, el signo de toda la ecuación. Con $R>0$ se obtiene una elipse, que es una circunferencia si $A=C$. Con $R=0$ solo queda el punto $(h,k)$. Con $R<0$, el lugar geométrico es vacío. En estas tres condiciones, $R$ indica el valor tras el posible cambio de signo.
- Si $A$ y $C$ tienen signos opuestos, para $R\ne0$ se obtiene una hipérbola al dividir entre $R$. El término positivo después de la división identifica el eje transverso. Con $R=0$, el primer miembro es una diferencia de cuadrados y se obtienen dos rectas secantes.
- Si solo uno de los coeficientes cuadráticos es distinto de cero, se examina el término lineal de la otra variable. Por ejemplo, con $A\ne0$ y $C=0$, un coeficiente $E\ne0$ da una parábola porque se puede despejar $y$. Si además $E=0$, queda una ecuación de segundo grado en la única variable $x$. Según las raíces reales, el lugar geométrico consta de dos rectas verticales, una vertical o ningún punto.

Si $A=C=0$, la ecuación tiene grado a lo sumo uno en las coordenadas. Representa una recta cuando al menos uno de los coeficientes $D,E$ es distinto de cero. Si ambos son nulos, representa todo el plano para $F=0$ o ningún punto para $F\ne0$.
:::

:::esempio{titolo="Una familia que cambia de tipo"}
En la familia $(x-1)^2-4(y+2)^2=t$, para $t>0$, el término en $x$ es positivo tras la división y la hipérbola tiene el eje transverso horizontal. Para $t<0$ es positivo el término en $y$, de modo que el eje transverso es vertical. Para $t=0$ se factoriza y se obtiene
$$
\big(x-1-2(y+2)\big)\big(x-1+2(y+2)\big)=0 .
$$
Las dos rectas pasan por $(1,-2)$ y tienen pendientes $\pm\dfrac12$. También son las asíntotas de las curvas de la familia con $t\ne0$.
:::

:::esempio{titolo="Una familia con dos rectas paralelas"}
En la familia $x^2-4x+3+ty=0$, el único término cuadrático es el de $x$. Si $t\ne0$, se puede despejar la variable $y$, por lo que se obtiene una parábola. Si $t=0$, la ecuación se reduce a una condición sobre la abscisa.

$$
\begin{aligned}
(x-2)^2-1+ty&=0\\
ty&=1-(x-2)^2 .
\end{aligned}
$$

Para $t\ne0$, el vértice es $\left(2,\dfrac1t\right)$. La parábola se abre hacia abajo cuando $t>0$ y hacia arriba cuando $t<0$. Para $t=0$ queda $(x-2)^2=1$, por lo que $x=1$ o $x=3$ para cualquier ordenada. Los dos miembros de la familia $t=1$ y $t=-1$ son simétricos respecto al eje $x$ y lo cortan en los mismos dos puntos. Las verticales del caso $t=0$ pasan exactamente por esos dos puntos.

::grafico{f="1-(x-2)^2;(x-2)^2-1" xmin=-1 xmax=5 ymin=-5 ymax=5 uguale=1 segmenti="1,-4,1,4;3,-4,3,4" punti="1,0;3,0;2,1;2,-1" legenda="y=1-(x-2)^2;y=(x-2)^2-1" titolo="Las dos parábolas corresponden a $t=1$ y $t=-1$. Para $t=0$, el lugar geométrico está formado por las dos verticales discontinuas."}
:::

## Completar cuadrados

:::teorema{#quadrati titolo="De la forma general a las coordenadas del centro"}
Antes de completar el cuadrado se extrae como factor común el coeficiente del término cuadrático. Para $A\ne0$ se cumple
$$
Ax^2+Dx=A\left(x+\frac{D}{2A}\right)^2-\frac{D^2}{4A}.
$$
En efecto, el doble producto al desarrollar el cuadrado debe dar $Dx$. Se procede de forma análoga con $Cy^2+Ey$ si $C\ne0$. Cuando aparecen los dos cuadrados, el centro es $(-\dfrac{D}{2A},-\dfrac{E}{2C})$. Antes de dividir entre el segundo miembro se calcula el valor efectivo de $R$, porque ese valor indica tanto la escala de los ejes como la posible degeneración.
:::

:::esempio{titolo="Centro y semiejes de una elipse"}
Para $4x^2+9y^2-8x+36y+4=0$, se sacan factores comunes $4$ y $9$ antes de sumar y restar los términos necesarios para completar los cuadrados. Así, los términos constantes se multiplican por los mismos coeficientes.
$$
\begin{aligned}
4(x^2-2x)+9(y^2+4y)+4&=0\\
4\big((x-1)^2-1\big)+9\big((y+2)^2-4\big)+4&=0\\
4(x-1)^2+9(y+2)^2&=36\\
\frac{(x-1)^2}{9}+\frac{(y+2)^2}{4}&=1 .
\end{aligned}
$$
El centro es $(1,-2)$. Los puntos de corte con la recta horizontal $y=-2$ están a una distancia de $3$ del centro y los de la recta $x=1$, a una distancia de $2$. Por tanto, los semiejes miden $3$ en horizontal y $2$ en vertical.

::grafico{curve="1+3*cos(t),-2+2*sin(t),0,6.283185307" xmin=-4 xmax=6 ymin=-6 ymax=3 uguale=1 punti="1,-2,pieno,C;-2,-2;4,-2;1,-4;1,0" segmenti="-2,-2,4,-2;1,-4,1,0" legenda="\dfrac{(x-1)^2}{9}+\dfrac{(y+2)^2}{4}=1" titolo="Los diámetros horizontal y vertical permiten identificar los dos semiejes."}

:::

:::esempio{titolo="Completar un solo cuadrado"}
En la ecuación $3x^2-12x+2y+8=0$ solo se completa el cuadrado en $x$. La variable $y$ sigue siendo lineal, por lo que se puede despejar.
$$
\begin{aligned}
3(x^2-4x)+2y+8&=0\\
3\big((x-2)^2-4\big)+2y+8&=0\\
2y&=4-3(x-2)^2\\
y&=2-\frac32(x-2)^2 .
\end{aligned}
$$
El vértice es $(2,2)$ y la parábola se abre hacia abajo. La abscisa $2$ anula el cuadrado y da, por tanto, el mayor valor de $y$.
:::

:::esempio{titolo="El segundo miembro determina si existe la curva"}
En la familia $x^2+y^2-4x+2y+t=0$, los dos términos de compensación al completar los cuadrados son $-4$ y $-1$. Por tanto, se obtiene $(x-2)^2+(y+1)^2=5-t$. El par $(2,-1)$ anula ambos cuadrados para cualquier valor del parámetro y representa el centro en los casos en que existe una circunferencia. Para $t=1$, el segundo miembro es $4$ y el radio es $2$. Para $t=4$, el segundo miembro es $1$, por lo que el radio se reduce a la mitad. Con $t=5$ solo queda el punto $(2,-1)$ y para $t=6$ la igualdad exige que una suma de cuadrados sea negativa. Este ejemplo muestra por qué conviene completar los cuadrados antes de dividir entre el segundo miembro. Para $t=5$ se intentaría dividir entre cero y se perdería precisamente el caso del punto aislado.
:::

## Intersecciones entre dos curvas

:::teorema{#intersezioni titolo="Puntos comunes como soluciones de un sistema"}
Un punto común a dos curvas satisface ambas ecuaciones. Cuando las dos ecuaciones expresan $y$ en función de $x$, se igualan las ordenadas y después se sustituyen las abscisas obtenidas en una de las dos fórmulas. En cambio, cuando las ecuaciones son implícitas, se puede eliminar un término restándolas o sumándolas y conservando la otra ecuación en el sistema. Las coordenadas obtenidas deben satisfacer las dos ecuaciones originales.
:::

:::esempio{titolo="Dos parábolas que se abren en sentidos opuestos"}
Para $y=x^2$ y $y=2-x^2$, al igualar las ordenadas se obtiene $x^2=2-x^2$. Se llega a $2x^2=2$, por lo que $x=\pm1$. Al sustituir en la primera ecuación, la ordenada vale $1$ en ambos casos. Los puntos comunes son $(-1,1)$ y $(1,1)$. En la gráfica, entre las dos abscisas, la parábola $y=2-x^2$ queda por encima de $y=x^2$ porque la diferencia $2(1-x^2)$ es positiva para $|x|<1$.

::grafico{f="x^2;2-x^2" xmin=-2.5 xmax=2.5 ymin=-2 ymax=4 uguale=1 punti="-1,1,pieno,A;1,1,pieno,B" titolo="Las parábolas se cortan en $A=(-1,1)$ y $B=(1,1)$."}

:::

:::esempio{titolo="Eliminar los cuadrados entre dos circunferencias"}
Para $x^2+y^2=5$ y $(x-2)^2+y^2=5$, al desarrollar la segunda ecuación se obtiene $x^2-4x+4+y^2=5$. Al restar la primera se llega a $-4x+4=0$. Por tanto, todo punto común cumple $x=1$. Al sustituir en la primera ecuación queda $y^2=4$ y se obtienen $(1,2)$ y $(1,-2)$. La recta $x=1$ contiene ambos puntos, pero el sistema exige que también pertenezcan a la circunferencia y solo admite esas dos ordenadas.
:::

:::esempio{titolo="Intersecciones entre una circunferencia y una hipérbola"}
Buscamos los puntos comunes a $x^2+y^2=5$ y $x^2-y^2=3$. Las ecuaciones tienen los mismos términos cuadráticos, con signo opuesto en el término en $y$. La suma y la diferencia permiten determinar por separado los cuadrados de las coordenadas.
$$
\begin{aligned}
2x^2&=5+3=8,\qquad x^2=4,\\
2y^2&=5-3=2,\qquad y^2=1 .
\end{aligned}
$$
La abscisa puede ser $-2$ o $2$ y la ordenada, $-1$ o $1$. Los signos son independientes porque, al sustituir cada par, las ecuaciones siempre dan $4+1=5$ y $4-1=3$. Por tanto, hay cuatro intersecciones, dos en cada rama de la hipérbola. Si solo se conservasen los pares con signos iguales, se descartarían $(2,-1)$ y $(-2,1)$, que satisfacen las mismas dos condiciones. El dibujo permite comprobar el recuento aprovechando la simetría respecto a ambos ejes.

::grafico{f="sqrt(x^2-3);-sqrt(x^2-3)" curve="sqrt(5)*cos(t),sqrt(5)*sin(t),0,6.283185307" xmin=-3.5 xmax=3.5 ymin=-3.5 ymax=3.5 uguale=1 punti="-2,1,pieno,A;2,1,pieno,B;-2,-1,pieno,C;2,-1,pieno,D" legenda="y=\sqrt{x^2-3};y=-\sqrt{x^2-3};x^2+y^2=5" titolo="Los cuatro puntos comunes forman un rectángulo con lados paralelos a los ejes."}
:::

## Tangencia y parámetros

:::teorema{#tangenza titolo="Raíz doble y punto de tangencia"}
Para buscar la tangente en una familia de rectas, se sustituye la ecuación de la recta en la de la cónica. Si la ecuación de las intersecciones es de segundo grado y la cónica no es degenerada, una raíz doble identifica el punto de tangencia. Los valores de los parámetros se hallan imponiendo $\Delta=0$ y se sustituye la raíz en la ecuación de la recta. Este sistema proporciona tanto el punto de tangencia como la ecuación de la tangente.
:::

:::esempio{titolo="Tangente a una parábola con pendiente fija"}
Para $y=x^2$ y $y=2x+q$, el sistema da $x^2-2x-q=0$. El coeficiente de $x^2$ es $1$ para todo $q$, de modo que se puede usar el discriminante.
$$
\Delta=(-2)^2-4(1)(-q)=4+4q=0
\qquad\Longrightarrow\qquad q=-1.
$$
Con este valor, la ecuación se convierte en $(x-1)^2=0$. El punto de tangencia es $(1,1)$ y la tangente es $y=2x-1$. Como $x^2-(2x-1)=(x-1)^2\geq0$, la parábola queda por encima de la tangente y solo tiene la misma ordenada en el punto hallado.
:::

:::attenzione
Para aplicar el criterio de tangencia $\Delta=0$ se exige que el coeficiente de segundo grado sea distinto de cero. Para $x^2-y^2=1$ y $y=x+1$, el término cuadrático se cancela, por lo que queda $-2x-1=1$. La única intersección es $(-1,0)$, pero la recta tiene pendiente $1$ y es paralela a una asíntota. La tangente en el vértice es la vertical $x=-1$. Por tanto, antes de contar las raíces hay que determinar el grado de la ecuación.
:::

::::teorema{titolo="Tangencia a una parábola completando el cuadrado"}
Para la parábola $y=x^2$ y una pendiente fija $m$, la tangente es $y=mx-\dfrac{m^2}{4}$ y toca la curva en la abscisa $\dfrac m2$. La fórmula permite hallar la recta incluso sin calcular el discriminante.

:::dimostrazione
La diferencia entre las ordenadas de $y=x^2$ y $y=mx+q$ se puede escribir como
$$
x^2-mx-q=\left(x-\frac m2\right)^2-\left(q+\frac{m^2}{4}\right).
$$
Se obtiene un único punto común con raíz doble cuando el término que se resta del cuadrado es cero. Por tanto, $q=-\dfrac{m^2}{4}$ y la raíz es $x=\dfrac m2$. Para un valor positivo de $q+\dfrac{m^2}{4}$, la ecuación del cuadrado tiene dos raíces distintas. Para un valor negativo, la diferencia de las ordenadas sigue siendo positiva y la recta queda siempre por debajo de la parábola.
:::
::::

:::esempio
Para $m=2$, la recta tangente es $y=2x-1$. Al aumentar la ordenada en el origen de $-1$ a $0$ se obtienen $(0,0)$ y $(2,4)$. Al reducirla de $-1$ a $-2$ no se obtienen puntos comunes porque el cuadrado $(x-1)^2$ tendría que valer $-1$. Las tres rectas son paralelas, de modo que solo su desplazamiento vertical determina el número de intersecciones.

::grafico{f="x^2;2*x-1;2*x" xmin=-2 xmax=3.5 ymin=-3 ymax=6 uguale=1 punti="1,1,pieno,T;0,0;2,4" segmenti="-0.5,-3,3.5,5" legenda="y=x^2;y=2x-1;y=2x" titolo="La tangente pasa por $T=(1,1)$. La paralela superior es secante y la paralela inferior, discontinua, no corta a la curva."}
:::

## Lugares geométricos y distancias

:::teorema{#luoghi titolo="Expresar una condición de distancia"}
Para obtener un lugar geométrico se asignan las coordenadas $(x,y)$ al punto variable y se escriben las distancias pedidas. Si dos longitudes son iguales, sus cuadrados también lo son. Recíprocamente, dos longitudes con cuadrados iguales coinciden porque ambas son no negativas. Esto permite eliminar las raíces en las igualdades entre distancias sin introducir puntos extraños.
:::

:::esempio{titolo="Puntos equidistantes de dos puntos fijos"}
Para $A=(-2,0)$ y $B=(4,0)$, a partir de $PA=PB$ y de la fórmula de la distancia se obtiene
$$
\begin{aligned}
(x+2)^2+y^2&=(x-4)^2+y^2\\
x^2+4x+4&=x^2-8x+16\\
12x&=12\\
x&=1 .
\end{aligned}
$$
Los cuadrados se cancelan porque aparecen con el mismo coeficiente. El lugar geométrico es una recta perpendicular a $AB$ en su punto medio $(1,0)$. Todos los puntos de esta recta cumplen la igualdad de los cuadrados y, por tanto, también la de las distancias.
:::

:::esempio{titolo="Distancia a un punto y a una recta"}
Los puntos equidistantes de $F=(0,2)$ y de la recta $y=-2$ cumplen $\sqrt{x^2+(y-2)^2}=|y+2|$. El valor absoluto mide la distancia a la recta incluso para los puntos situados por debajo de ella. Al elevar al cuadrado se obtiene
$$
\begin{aligned}
x^2+(y-2)^2&=(y+2)^2\\
x^2+y^2-4y+4&=y^2+4y+4\\
x^2&=8y .
\end{aligned}
$$
Se obtiene la parábola de vértice $(0,0)$ y eje vertical. El punto $(4,2)$ pertenece a la curva. Dista $4$ tanto del foco como de la directriz, tal como exige el lugar geométrico.

::grafico{f="x^2/8;-2" xmin=-6 xmax=6 ymin=-4 ymax=6 uguale=1 punti="0,0,pieno,V;0,2,pieno,F;4,2,pieno,P;4,-2,pieno,H" segmenti="0,2,4,2;4,2,4,-2" legenda="y=\dfrac{x^2}{8};y=-2" titolo="Los segmentos $FP$ y $PH$ tienen ambos longitud $4$."}

:::

:::esempio{titolo="Equidistancia de dos rectas paralelas"}
Sean $r$ y $s$ las rectas $y=1$ y $y=5$. Un punto $P=(x,y)$ está a distancias $|y-1|$ y $|y-5|$ de ellas porque los segmentos perpendiculares a las rectas son verticales. Como las distancias son no negativas, se puede elevar la igualdad al cuadrado sin modificar las soluciones.
$$
\begin{aligned}
(y-1)^2&=(y-5)^2\\
y^2-2y+1&=y^2-10y+25\\
8y&=24\\
y&=3 .
\end{aligned}
$$
La abscisa queda libre, por lo que se obtiene toda la recta horizontal intermedia. En efecto, cualquier punto de esa recta dista $2$ unidades de cada una de las otras dos. El mismo razonamiento se aplica a dos rectas horizontales distintas $y=u$ y $y=v$ sustituyendo las constantes. La ordenada del lugar geométrico es siempre $\dfrac{u+v}{2}$. Para dos rectas verticales distintas se cumple la relación correspondiente entre las abscisas.
:::
