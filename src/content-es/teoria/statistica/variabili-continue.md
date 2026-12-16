---
titolo: "Variables aleatorias y distribuciones continuas"
sommario: "Cómo calcular probabilidades, cuantiles y momentos a partir de una densidad y cómo utilizar las principales distribuciones continuas."
---

En el capítulo 5 las variables aleatorias tomaban valores aislados, como el número de piezas defectuosas de un lote, y a cada valor le correspondía una probabilidad. En cambio, muchas magnitudes, como el tiempo de espera en una ventanilla o el peso de un envase, toman todos los valores de un intervalo. Para estas magnitudes, la probabilidad de un valor exacto es cero y la probabilidad de un intervalo se calcula como el área bajo la gráfica de una función denominada densidad. Por ejemplo, si la vida útil de una bombilla tiene una media de $4$ horas y sigue la distribución exponencial que estudiaremos en este capítulo, la probabilidad de que dure más de $8$ horas es $e^{-2}\approx0{,}135$.

A partir de la densidad, utilizando integrales en lugar de las sumas del capítulo 5, se obtienen la función de distribución, los cuantiles (por ejemplo, el umbral de tiempo dentro del cual concluye el $90\%$ de las esperas), el valor esperado y la varianza. A continuación estudiaremos las distribuciones continuas que se utilizan en el resto del curso, entre ellas la uniforme, la exponencial, la normal, la gamma, la chi cuadrado, la t de Student y la F de Fisher.

Este capítulo pertenece a la parte del curso dedicada a la probabilidad (capítulos del 3 al 7), que permite medir el error que se comete al pasar de la muestra a toda la población. El capítulo 7 extiende el concepto de densidad a varias variables. En el capítulo 8 la distribución normal aproxima la distribución de la media de una muestra grande y en los capítulos 10 y 11 los cuantiles de estas distribuciones dan los extremos de los intervalos de confianza y los valores críticos de los contrastes.

## Densidad y probabilidad de los intervalos

:::definizione{#densita titolo="Densidad de una variable aleatoria"}
Como en el capítulo 5, una variable aleatoria $X$ asigna un número a cada resultado de un experimento. Aquí ese número es una medida que puede situarse en cualquier punto de un intervalo, como la duración de una prueba. La **ley** de $X$, también llamada distribución de $X$, es la regla que da, para cada intervalo de números, la probabilidad de que $X$ tome un valor en ese intervalo.

Un autobús pasa cada $10$ minutos y un estudiante llega a la parada en un instante elegido al azar. El tiempo de espera $X$, en minutos, está comprendido entre $0$ y $10$, y los intervalos de espera de igual longitud tienen la misma probabilidad. Por tanto, $P(2<X\le5)=\dfrac{3}{10}$, porque el intervalo de $2$ a $5$ abarca $3$ de los $10$ minutos. Este mismo número es el área $3\cdot\dfrac1{10}$ del rectángulo cuya base va de $2$ a $5$ y cuya altura es $\dfrac1{10}$. Así, cada probabilidad relativa al tiempo de espera es un área bajo la gráfica de la función que vale $\dfrac1{10}$ entre $0$ y $10$ y cero en el resto de la recta. El área total es $1$. Al comparar intervalos de igual longitud, el que tiene mayor densidad media tiene mayor probabilidad.

Una **densidad** es una función integrable $f_X$ que cumple $f_X(x)\ge 0$ para todo $x$, $\displaystyle\int_{-\infty}^{+\infty}f_X(x)\,dx=1$ y
$$
P(a<X\le b)=\int_a^b f_X(x)\,dx
\qquad\text{para todo }a<b.
$$
Si $X$ admite una densidad, se dice que su distribución es **absolutamente continua**. La densidad es no negativa porque las probabilidades son no negativas, y el área total bajo su gráfica es $1$ porque esa es la probabilidad de que $X$ tome algún valor.

En este curso se llama soporte de $X$ al conjunto de puntos en los que la densidad es positiva, como en el caso discreto del capítulo 5. Para el autobús es $(0,10)$. Si $X$ se mide en segundos, $f_X(x)$ se expresa en $\mathrm{s}^{-1}$, porque el producto de la altura por la base debe dar un número adimensional. Cambiar la densidad en un número finito de puntos deja invariantes todas las áreas, ya que un punto tiene anchura cero. Por eso se elige por conveniencia el valor de la densidad en los extremos de los tramos, como en $x=0$ y $x=10$.
:::

:::esempio{titolo="Cálculo de la constante de normalización"}
Sea $f_X(x)=cx$ para $0<x<2$ y sea $f_X(x)=0$ en el resto de la recta. La constante $c$ debe elegirse de modo que el área total sea $1$. Por eso se llama constante de normalización. Se obtiene
$$
1=\int_0^2 cx\,dx
  =\left[\frac{cx^2}{2}\right]_0^2=2c.
$$
De aquí se deduce que $c=\dfrac12$ y, con este valor, la función es no negativa en todo el soporte. Para hallar $P(1<X<2)$ solo se integra entre $1$ y $2$. El área entre $0$ y $1$ es la del triángulo de base $1$ y altura $f_X(1)=\dfrac12$, por lo que vale $\dfrac{1\cdot\frac12}{2}=\dfrac14$. Las dos áreas suman $1$, así que el área entre $1$ y $2$ es $1-\dfrac14=\dfrac34$.

::grafico{curve="t,t/2,0,2" legenda="f_X(x)=\dfrac{x}{2}" segmenti="2,0,2,1" area="x/2;0;1;2" xmin=-0.4 xmax=2.6 ymin=-0.12 ymax=1.22 nomi="x,y" titolo="El área coloreada es la probabilidad de que X esté comprendida entre 1 y 2"}

:::

::::teorema{#probabilita-puntuale titolo="Probabilidad en un punto"}
En el caso del autobús, una espera de entre $3$ y $3+h$ minutos tiene probabilidad $\dfrac{h}{10}$. La probabilidad de esperar exactamente $3$ minutos es a lo sumo $\dfrac h{10}$ para todo $h>0$, por lo que es cero.

Si $X$ admite una densidad, entonces $P(X=x_0)=0$ para todo $x_0\in\mathbb R$. Por tanto, la probabilidad de un intervalo es la misma con independencia de que se incluya o se excluya cada uno de sus extremos.
$$
P(a<X<b)=P(a\le X<b)=P(a<X\le b)=P(a\le X\le b).
$$
En cambio, para las variables discretas del capítulo 5, incluir los extremos puede cambiar el resultado.
:::dimostrazione
El suceso $\{X=x_0\}$ está contenido en $\{x_0-h<X\le x_0\}$ para todo $h>0$, por lo que $P(X=x_0)$ no supera la integral de $f_X$ en $(x_0-h,x_0]$. Como $f_X$ es integrable, la integral en $(x_0-h,x_0]$ tiende a cero cuando $h\to0^+$. La probabilidad de un solo punto está comprendida entre cero y una cantidad que tiende a cero, por lo que es cero.
:::
::::

:::attenzione{titolo="La altura de la densidad puede superar la unidad"}
El valor $f_X(x)$ es una altura, mientras que las probabilidades son áreas. La densidad constante en $(0,\dfrac14)$ tiene altura $4$ porque el área debe ser $4\cdot\dfrac14=1$. Por tanto, la condición de normalización se aplica a la integral de la densidad y no impone un límite a su altura.

En cambio, por el teorema sobre la probabilidad en un punto, ninguna densidad puede asignar probabilidad positiva a un solo valor. Si un tiempo de espera es cero con probabilidad $\dfrac14$ porque uno de cada cuatro clientes encuentra libre la ventanilla, su distribución no admite densidad.
:::

## Función de distribución, cuantiles y momentos

:::definizione{#ripartizione titolo="Función de distribución"}
Como en el capítulo 5, la **función de distribución** $F_X$ da, para cada umbral $x$, la probabilidad de que $X$ no supere $x$. Para el tiempo de espera del autobús, por ejemplo, $F_X(4)=P(X\le4)=\dfrac4{10}$, que es el área del rectángulo entre $0$ y $4$. Para una variable con densidad, el valor de la función de distribución es el área acumulada a la izquierda del umbral.
$$
F_X(x)=P(X\le x)=\int_{-\infty}^x f_X(t)\,dt.
$$
La función tiene tres propiedades.

- $F_X$ es no decreciente porque, al aumentar $x$, el intervalo de integración se amplía y el integrando es no negativo.
- $F_X$ es continua porque el área sobre intervalos cuya longitud tiende a cero también tiende a cero.
- Cuando $x\to-\infty$, la función de distribución tiende a $0$ porque el área acumulada a la izquierda de $x$ se reduce a cero. Cuando $x\to+\infty$, tiende a $1$ porque se acumula toda el área bajo la gráfica de la densidad.

Una vez conocida $F_X$, la probabilidad de un intervalo se obtiene a partir de dos de sus valores, sin calcular integrales,
$$
P(a<X\le b)=F_X(b)-F_X(a),
$$
porque el segundo término resta el área acumulada hasta $a$.
:::

:::esempio{titolo="Función de distribución en tres intervalos"}
Sea $f_X(x)=2x$ para $0<x<1$ y sea cero en el resto de la recta. Si $0<x<1$, el área acumulada es $\displaystyle\int_0^x 2t\,dt=x^2$. A la izquierda del soporte el área es cero, mientras que a la derecha ya se ha acumulado toda el área. Por tanto, la función de distribución vale $0$ para $x\le 0$, $x^2$ para $0<x<1$ y $1$ para $x\ge1$. El cálculo $F_X(1)-F_X(\dfrac12)=1-\dfrac14=\dfrac34$ da la probabilidad de que $X$ se sitúe entre el punto medio del intervalo y el extremo derecho.
:::

:::osservazione{titolo="De la función de distribución a la densidad"}
La función de distribución permite leer directamente las probabilidades y los umbrales. En cambio, para calcular el valor esperado y la varianza de la sección siguiente se necesita la densidad, que se obtiene a partir de la función de distribución. En un punto en el que $f_X$ es continua, el teorema fundamental del cálculo integral da $F_X'(x)=f_X(x)$. Por ejemplo, la función de distribución $x^2$ en $(0,1)$ tiene derivada $2x$, que es la densidad de partida. Si la función de distribución es continua y derivable a trozos, con un número finito de tramos, se obtiene la densidad derivando tramo a tramo. Un tramo horizontal de la función de distribución, como $F_X(x)=0$ para $x\le0$, tiene derivada cero y corresponde a un intervalo de probabilidad nula.

Si la función de distribución tiene un salto en un punto $x_0$, la magnitud del salto es la probabilidad de ese punto, como en las variables discretas,
$$
P(X=x_0)=F_X(x_0)-F_X(x_0^-),
$$
donde $F_X(x_0^-)$ es el límite por la izquierda del capítulo 5. Como en una distribución con densidad cada punto tiene probabilidad cero, una variable cuya función de distribución presenta un salto no admite densidad. Para el tiempo de espera que vale cero con probabilidad $\dfrac14$, la función de distribución salta de $0$ a $\dfrac14$ en $0$ y, al derivar los tramos sin saltos, se obtiene una función con área $\dfrac34$.
:::

:::definizione{#quantili-continui titolo="Cuantil de la cola inferior"}
Para saber en cuántos minutos como máximo llega el autobús en el $90\%$ de los casos, buscamos el umbral $x$ tal que $F_X(x)=\dfrac{x}{10}=0{,}90$, es decir, $x=9$ minutos.

La probabilidad a la izquierda de un umbral, $P(X\le x)=F_X(x)$, se llama **cola inferior** y la probabilidad a la derecha, $P(X>x)=1-F_X(x)$, se llama cola superior. Sea $p\in(0,1)$. El **cuantil de orden** $p$ es el menor umbral para el que la cola inferior alcanza al menos el valor $p$.
$$
q_p=\inf\{x\in\mathbb R:F_X(x)\ge p\}.
$$
El símbolo $\inf$ indica el ínfimo del conjunto. Si la función de distribución es continua y estrictamente creciente en un entorno del umbral, el cuantil es la única solución de $F_X(x)=p$, como en el caso del autobús.

La **mediana** es el cuantil $q_{\frac12}$, que divide la probabilidad en dos mitades. Para el autobús vale $5$ minutos. Un umbral con probabilidad $0{,}10$ a la derecha tiene cola inferior $1-0{,}10=0{,}90$, porque las dos colas suman uno, así que, en el ejemplo del autobús, ese umbral es el cuantil $q_{0{,}90}$.
:::

:::esempio{titolo="Lectura del cuantil a partir de la función de distribución"}
Para la función de distribución que vale $x^2$ entre $0$ y $1$, el cuantil de orden $\dfrac14$ satisface $q_{\frac14}^2=\dfrac14$. La raíz $\dfrac12$ pertenece al intervalo, por lo que es el umbral buscado. La raíz negativa queda fuera del tramo en el que la función de distribución vale $x^2$.

::grafico{curve="t,0,-0.35,0;t,t*t,0,1;t,1,1,1.4" punti="0.5,0.25,pieno" segmenti="0,0.25,0.5,0.25;0.5,0,0.5,0.25" etichette="0.46,-0.10,0,5;-0.25,0.25,0,25" xmin=-0.35 xmax=1.42 ymin=-0.16 ymax=1.18 nomi="x,F_X" legenda=0 titolo="La función de distribución alcanza el nivel $p=\dfrac14$ en el umbral $x=\dfrac12$"}

El ínfimo es necesario cuando la función de distribución se mantiene constante en el nivel $p$ en todo un intervalo. Si la densidad vale $\dfrac12$ en $(0,1)$ y en $(3,4)$ y cero en el resto de la recta, la función de distribución vale $\dfrac12$ para todo $x$ entre $1$ y $3$, por lo que todos esos umbrales son soluciones de $F_X(x)=\dfrac12$. La definición elige el menor de ellos, de modo que $q_{\frac12}=1$.
:::

## Valor esperado y varianza

:::definizione{#momenti-continui titolo="Momentos de una distribución con densidad"}
En el capítulo 5, el valor esperado de una variable discreta era la suma de los valores ponderados por sus probabilidades, $E[X]=\sum x\,p_X(x)$. Con una densidad, el intervalo de $x$ a $x+dx$ tiene probabilidad aproximadamente igual a $f_X(x)\,dx$, por lo que la suma se convierte en una integral. Si la integral $\int_{\mathbb R}|x|f_X(x)\,dx$ es finita, el **valor esperado** es
$$
E[X]=\int_{\mathbb R}x f_X(x)\,dx.
$$
Si la integral $\int_{\mathbb R}x^2f_X(x)\,dx$ también es finita, se definen
$$
\begin{aligned}
E[X^2]&=\int_{\mathbb R}x^2 f_X(x)\,dx,\\[6pt]
\operatorname{Var}(X)&=E[X^2]-E[X]^2.
\end{aligned}
$$
La primera fórmula integra el cuadrado de los valores ponderado por la densidad. Las integrales de $x^k f_X(x)$ se llaman **momentos** de la distribución. El primer momento es $E[X]$ y el segundo, $E[X^2]$.

La **varianza** es el valor esperado del cuadrado de la desviación respecto de la media, $\operatorname{Var}(X)=E[(X-E[X])^2]$. La fórmula de cálculo se obtiene desarrollando el cuadrado y aplicando la linealidad del valor esperado, $E[aU+bW]=aE[U]+bE[W]$. La desviación típica es la raíz cuadrada de la varianza. El valor esperado indica el centro de la distribución, como el tiempo medio de espera en una ventanilla, y la desviación típica indica la distancia típica de los valores a ese centro. Si $X$ se mide en metros, $E[X]$ y la desviación típica se expresan en $\mathrm m$, mientras que la varianza se expresa en $\mathrm{m}^2$.
:::

:::esempio{titolo="Momentos de una densidad creciente"}
Para $f_X(x)=2x$ en $(0,1)$ se tiene
$$
E[X]=\int_0^1 x\cdot2x\,dx=\left[\frac{2x^3}{3}\right]_0^1=\frac23,
\qquad
E[X^2]=\int_0^1 x^2\cdot2x\,dx=\left[\frac{x^4}{2}\right]_0^1=\frac12.
$$
Por tanto, la varianza es $\dfrac12-\dfrac49=\dfrac1{18}$. La media es mayor que el punto medio $\dfrac12$ del intervalo porque los intervalos situados a la derecha tienen mayor densidad que los correspondientes intervalos situados a la izquierda.
:::

:::osservazione{titolo="Efecto de una transformación afín"}
Si $Y=aX+b$ y el valor de $E[X^2]$ es finito, la linealidad del valor esperado da $E[Y]=aE[X]+b$. Al restar las medias se obtiene $Y-E[Y]=a(X-E[X])$, de modo que $\operatorname{Var}(Y)=a^2\operatorname{Var}(X)$. Para la desviación típica, el factor es $|a|$, la raíz cuadrada de $a^2$.

Al convertir de segundos a minutos, los valores y la desviación típica se dividen por $60$, mientras que la varianza se divide por $60^2=3600$. Una desviación típica de $30\,\mathrm s$ se convierte en $0{,}5\,\mathrm{min}$ y la varianza pasa de $900\,\mathrm{s}^2$ a $0{,}25\,\mathrm{min}^2$.
:::

## Distribución uniforme

:::definizione{#uniforme titolo="Distribución uniforme en un intervalo"}
El tiempo de espera del autobús tiene densidad constante en $(0,10)$, y una distribución de este tipo se llama uniforme. Para $a<b$, la notación $X\sim U(a,b)$, que se lee «$X$ sigue una distribución **uniforme** en $(a,b)$», indica que $X$ tiene densidad constante $\dfrac1{b-a}$ en $(a,b)$ y cero fuera del intervalo. La altura es el inverso de la longitud $b-a$, por lo que el rectángulo que representa la densidad tiene área unitaria.

Para hallar una probabilidad se calcula la longitud de la parte del intervalo solicitado que queda dentro de $(a,b)$ y se divide por $b-a$, como en el caso del autobús, cuyo tiempo de espera sigue la distribución $U(0,10)$.
:::

:::esempio{titolo="Intervalo que se extiende más allá del soporte"}
Un pedido llega entre las $8$ y las $12$ y la hora de llegada sigue una distribución uniforme en ese intervalo, es decir, la distribución $U(8,12)$. El suceso «después de las $10$ y antes de las $13$» tiene la misma probabilidad que la llegada entre las $10$ y las $12$, porque después de las $12$ la densidad es cero. La parte del intervalo que nos interesa dura dos horas, por lo que la probabilidad es $\dfrac24=\dfrac12$. En efecto, la distribución uniforme asigna la misma probabilidad a intervalos de igual longitud contenidos en el soporte.

::grafico{linee="0,0 8,0;8,0.25 12,0.25;12,0 14.4,0" area="0.25;0;10;12" segmenti="8,0,8,0.25;12,0,12,0.25;13,0,13,0.12;0,0.25,8,0.25" etichette="13,0.15,13;0.9,0.27,0,25" xmin=-0.6 xmax=14.6 ymin=-0.04 ymax=0.34 nomi="x,f_X" legenda=0 titolo="Densidad de $U(8,12)$, de altura $\dfrac14$. Del intervalo de $10$ a $13$ solo cuenta la parte que llega hasta $12$, cuya área es $2\cdot\dfrac14=\dfrac12$"}

:::

::::teorema{#parametri-uniforme titolo="Cuantiles y momentos de la distribución uniforme"}
Si $X\sim U(a,b)$ con $a<b$, entonces
$$
q_p=a+p(b-a),\qquad E[X]=\frac{a+b}{2},
\qquad \operatorname{Var}(X)=\frac{(b-a)^2}{12}.
$$
El cuantil se obtiene recorriendo una fracción $p$ de la longitud del intervalo a partir de $a$. La varianza depende únicamente de la longitud $b-a$ del intervalo. Para la entrega con distribución $U(8,12)$ se obtienen $q_{0{,}25}=8+0{,}25\cdot4=9$, $E[X]=10$ y $\operatorname{Var}(X)=\dfrac{16}{12}=\dfrac43$.
:::dimostrazione
Para $a<x<b$, la función de distribución viene dada por el área del rectángulo entre $a$ y $x$, es decir, $\dfrac{x-a}{b-a}$. Al resolver la ecuación $\dfrac{q_p-a}{b-a}=p$ se obtiene la fórmula del cuantil. Para calcular la media se integra $x$ en $(a,b)$ y se divide por $b-a$. Se obtiene $\dfrac{b^2-a^2}{2(b-a)}=\dfrac{a+b}{2}$. Para la varianza se toma $V=\dfrac{X-a}{b-a}$, que sigue la distribución $U(0,1)$. Como $E[V]=\dfrac12$ y $E[V^2]=\displaystyle\int_0^1 v^2\,dv=\dfrac13$, se tiene $\operatorname{Var}(V)=\dfrac13-\dfrac14=\dfrac1{12}$. Se cumple $X=a+(b-a)V$, de modo que, por el efecto de una transformación afín, la varianza de $X$ es $(b-a)^2\operatorname{Var}(V)=\dfrac{(b-a)^2}{12}$.
:::
::::

## Distribución exponencial

:::definizione{#esponenziale titolo="Tiempo de espera exponencial"}
Los clientes llegan a una ventanilla según un proceso de Poisson homogéneo de intensidad $2$ llegadas por minuto (capítulo 5), por lo que el número de llegadas en $t$ minutos sigue una distribución de Poisson de parámetro $2t$. El tiempo $X$ hasta la primera llegada supera los $t$ minutos exactamente cuando no llega nadie en los primeros $t$ minutos. La masa de probabilidad de la distribución de Poisson en cero es $e^{-2t}\dfrac{(2t)^0}{0!}=e^{-2t}$, por lo que
$$
P(X>t)=P(\text{ninguna llegada en }t\text{ minutos})=e^{-2t},\qquad t\ge0.
$$
Así, la función de distribución es $F_X(t)=1-e^{-2t}$ para $t\ge0$ y, al derivar, se obtiene que la densidad de $X$ es $2e^{-2t}$ para $t>0$.

Una variable $X$ sigue una **distribución exponencial** de tasa $\lambda>0$ si su densidad es $\lambda e^{-\lambda x}$ para $x>0$ y cero en el resto de la recta. La tasa $\lambda$ (se lee lambda) es el número medio de sucesos por unidad de tiempo, como la intensidad del proceso de Poisson, y se mide en unidades de tiempo inversas. En la ventanilla, $\lambda=2\,\mathrm{min}^{-1}$. Para $t\ge0$, al integrar la densidad desde $t$ hasta infinito, se obtiene
$$
P(X>t)=\int_t^{+\infty}\lambda e^{-\lambda x}\,dx=\Bigl[-e^{-\lambda x}\Bigr]_t^{+\infty}=e^{-\lambda t},
\qquad F_X(t)=1-e^{-\lambda t}.
$$
La función $t\mapsto P(X>t)$ se denomina **función de supervivencia**. El nombre procede del estudio de los tiempos de funcionamiento, en el que $P(X>t)$ es la probabilidad de que un componente siga funcionando en el instante $t$. Para $0\le a<b$, la probabilidad entre $a$ y $b$ es $e^{-\lambda a}-e^{-\lambda b}$, porque se resta la cola situada más allá de $b$ de la cola situada más allá de $a$.
:::

:::osservazione{titolo="Escala, varianza y cuantil"}
Al integrar por partes $x\lambda e^{-\lambda x}$ y $x^2\lambda e^{-\lambda x}$ en $(0,+\infty)$ se obtienen $E[X]=\dfrac1\lambda$ y $E[X^2]=\dfrac{2}{\lambda^2}$. Por tanto, $\operatorname{Var}(X)=\dfrac{2}{\lambda^2}-\dfrac{1}{\lambda^2}=\dfrac1{\lambda^2}$. El inverso $\dfrac1\lambda$ de la tasa se llama parámetro de **escala** y coincide con el tiempo medio de espera, por ejemplo, $\dfrac12$ minuto en la ventanilla. De la ecuación $1-e^{-\lambda q_p}=p$ se deduce que $e^{-\lambda q_p}=1-p$ y, al tomar logaritmos, se obtiene
$$
q_p=-\frac{\log(1-p)}{\lambda}.
$$
Aquí $\log$ indica el logaritmo natural. Si la tasa es $\dfrac14\,\mathrm{min}^{-1}$, la media es $4\,\mathrm{min}$ y la mediana es $-4\log\dfrac12=4\log 2\approx2{,}77\,\mathrm{min}$. La mediana es menor que la media porque $\log 2<1$.

::grafico{curve="t,exp(-t/4)/4,0,16" area="exp(-x/4)/4;0;0;2.7726" segmenti="2.7726,0,2.7726,0.125;4,0,4,0.09197" etichette="3.9,0.14,mediana;5.1,0.105,media" xmin=-0.6 xmax=16.5 ymin=-0.025 ymax=0.3 nomi="x,f_X" legenda="f_X(x)=\dfrac14e^{-x/4}" titolo="Densidad exponencial de tasa $\dfrac14$. El área coloreada vale $\dfrac12$ y termina en la mediana $4\log 2\approx2{,}77$, a la izquierda de la media $4$"}

:::

::::teorema{#assenza-di-memoria titolo="Falta de memoria"}
La vida útil de una bombilla sigue una distribución exponencial de media $4\,\mathrm{h}$ y, por tanto, de tasa $\dfrac14\,\mathrm{h}^{-1}$. La bombilla dura más de $4$ horas con probabilidad $e^{-\frac14\cdot4}=e^{-1}$. Si ya lleva $10$ horas encendida, la probabilidad de que dure otras $4$ horas es
$$
P(X>14\mid X>10)=\frac{e^{-\frac{14}{4}}}{e^{-\frac{10}{4}}}=e^{-1},
$$
la misma que para una bombilla nueva. Las horas ya transcurridas no cambian la probabilidad de que la bombilla siga funcionando durante las horas siguientes. De ahí el nombre de falta de memoria.

Si $X$ sigue una distribución exponencial de tasa $\lambda>0$, entonces, para todo $s,t\ge0$,
$$
P(X>s+t\mid X>s)=P(X>t).
$$
:::dimostrazione
La probabilidad condicionada del capítulo 4 es $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$. Como $\{X>s+t\}\subseteq\{X>s\}$, la intersección de los dos sucesos es $\{X>s+t\}$. Además, $P(X>s)=e^{-\lambda s}>0$, por lo que el cociente que define la probabilidad condicionada es
$$
\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}.
$$
El resultado solo depende de $t$ y es independiente del valor de $s$. Por tanto, el tiempo de espera restante, condicionado a la supervivencia hasta $s$, tiene la misma distribución que el tiempo de espera inicial.
:::
::::

:::attenzione{titolo="La falta de memoria es una propiedad del modelo"}
Si $X\sim U(0,10)$, entonces $P(X>6\mid X>5)=\dfrac45$, porque al imponer la condición quedan cinco unidades de longitud y cuatro de ellas se sitúan por encima de $6$. En cambio, $P(X>1)=\dfrac9{10}$. Por tanto, la propiedad de la distribución exponencial no se cumple para cualquier duración continua.
:::

:::esempio{titolo="Cambio de unidad de tiempo"}
Un tiempo de respuesta $T$ sigue una distribución exponencial de media $30\,\mathrm{s}$. Si el tiempo se mide en segundos, la tasa es $\dfrac1{30}\,\mathrm{s}^{-1}$. Para calcular la probabilidad de superar $90\,\mathrm{s}$, el producto de la tasa por la duración es $\dfrac{90}{30}=3$, de modo que $P(T>90\,\mathrm{s})=e^{-3}$. Si la unidad es el minuto, el tiempo medio de espera es $\dfrac12\,\mathrm{min}$ y la tasa es $2\,\mathrm{min}^{-1}$, mientras que el umbral es $\dfrac32\,\mathrm{min}$. El producto sigue siendo $2\cdot\dfrac32=3$. La probabilidad se mantiene porque al cambiar la unidad de tiempo, el umbral y la tasa se multiplican por factores recíprocos.
:::

## Distribución normal y tipificación

:::definizione{#normale titolo="Distribución normal"}
Los pesos de los envases que llena una máquina se concentran en torno a un valor central y son menos frecuentes a medida que se alejan de él, del mismo modo a la derecha y a la izquierda. Para magnitudes de este tipo se utiliza la distribución normal, cuya densidad tiene forma de campana.

Se escribe $X\sim N(\mu,\sigma^2)$ cuando $X$ sigue una **distribución normal** de media $\mu$ (se lee mu) y varianza $\sigma^2$, donde $\sigma>0$ (se lee sigma mayor que cero) indica que la desviación típica es positiva. La densidad es
$$
f_X(x)=\frac{1}{\sigma\sqrt{2\pi}}
          \exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right),
$$
donde $\exp(u)$ representa $e^u$. El exponente depende del cuadrado de la distancia a $\mu$, por lo que los puntos que están a la misma distancia del centro tienen la misma densidad. Así, $f_X(\mu+d)=f_X(\mu-d)$ para todo $d$. Una distribución con esta propiedad se dice **simétrica** respecto de $\mu$ y para todo $d>0$ se cumple $P(X<\mu-d)=P(X>\mu+d)$. En particular, cada una de las dos semirrectas separadas por $\mu$ tiene probabilidad $\dfrac12$.

La altura en el centro es $\dfrac{1}{\sigma\sqrt{2\pi}}$, por lo que, al aumentar $\sigma$, aumenta la dispersión y disminuye la altura en el centro, mientras que el área total sigue siendo uno. La normal con $\mu=0$ y $\sigma=1$, que se denota por $N(0,1)$, se llama **normal estándar**.
:::

::::teorema{#standardizzazione-normale titolo="Tipificación de la normal"}
La densidad normal no tiene una primitiva elemental, por lo que sus probabilidades se consultan en una tabla. La tipificación transforma cualquier normal en la normal estándar, de modo que basta una sola tabla.

Si $X\sim N(\mu,\sigma^2)$ con $\sigma>0$, entonces $Z=\dfrac{X-\mu}{\sigma}$ sigue la distribución $N(0,1)$. Si denotamos por $\Phi$ (se lee fi) la función de distribución de la normal estándar, para $a<b$ se obtiene
$$
P(a<X<b)=
\Phi\!\left(\frac{b-\mu}{\sigma}\right)
-\Phi\!\left(\frac{a-\mu}{\sigma}\right).
$$
Una tabla de la normal estándar recoge $\Phi(z)$, el área a la izquierda de $z$, para valores positivos de $z$. Por ejemplo, $\Phi(1{,}00)\approx0{,}8413$. La probabilidad a la derecha de $z$ es $1-\Phi(z)$.

Recíprocamente, si $Z$ sigue una distribución normal estándar, entonces $\mu+\sigma Z$ sigue la distribución $N(\mu,\sigma^2)$. Sea ahora $Y=aX+b$ con $a\ne0$. Como $X=\mu+\sigma Z$, se tiene $Y=(a\mu+b)+a\sigma Z$.

- Si $a>0$, la regla anterior con desviación típica $a\sigma$ da $Y\sim N(a\mu+b,a^2\sigma^2)$.
- Si $a<0$, se escribe $Y=(a\mu+b)+|a|\sigma\,(-Z)$. Dos variables tienen la misma distribución cuando asignan la misma probabilidad a cada intervalo. La variable $-Z$ tiene la misma distribución que $Z$, porque $P(c<-Z<d)=P(-d<Z<-c)=P(c<Z<d)$, donde la última igualdad se cumple porque la densidad normal estándar es simétrica respecto de $0$. Por tanto, $-Z$ también sigue una distribución normal estándar y de nuevo $Y\sim N(a\mu+b,a^2\sigma^2)$.
:::dimostrazione
Al restar $\mu$ y dividir por $\sigma>0$ se conserva el sentido de las desigualdades, de modo que $P(Z\le z)=P(X\le\mu+\sigma z)$. En la fórmula integral de $P(X\le x)$ se hace la sustitución $u=\dfrac{t-\mu}{\sigma}$. El diferencial $dt=\sigma\,du$ cancela el factor $\dfrac1\sigma$ de la densidad. Queda la densidad de la normal estándar integrada hasta $\dfrac{x-\mu}{\sigma}$, es decir, $P(X\le x)=\Phi\!\left(\dfrac{x-\mu}{\sigma}\right)$. Con $x=\mu+\sigma z$ se obtiene $P(Z\le z)=\Phi(z)$ para todo $z$, por lo que $Z$ tiene la función de distribución de la normal estándar y $Z\sim N(0,1)$. Al restar dos valores de la función de distribución se obtiene la fórmula para el intervalo.

Para demostrar el recíproco, sean $Z\sim N(0,1)$ y $X=\mu+\sigma Z$. Como $\sigma>0$, se tiene $P(X\le x)=P\!\left(Z\le\dfrac{x-\mu}{\sigma}\right)=\Phi\!\left(\dfrac{x-\mu}{\sigma}\right)$. Al derivar mediante la regla de la cadena, se obtiene que la densidad de $X$ es el producto de $\dfrac1\sigma$ por la densidad normal estándar evaluada en $\dfrac{x-\mu}{\sigma}$, es decir, la densidad de $N(\mu,\sigma^2)$.
:::
::::

:::esempio{titolo="Dos colas simétricas"}
Para $X\sim N(40,25)$, la desviación típica es $\sqrt{25}=5$. Los umbrales $35$ y $45$ corresponden a los valores tipificados $\dfrac{35-40}{5}=-1$ y $\dfrac{45-40}{5}=1$. La densidad normal estándar es simétrica respecto de $0$, por lo que el área a la izquierda de $-1$ es igual al área a la derecha de $1$, es decir, $\Phi(-1)=1-\Phi(1)$. Así, utilizando $\Phi(1)\approx0{,}84134$, la probabilidad del intervalo es
$$
P(35<X<45)=\Phi(1)-\Phi(-1)=2\Phi(1)-1\approx0{,}6827.
$$
La probabilidad de quedar fuera del intervalo es la suma de las dos colas y vale aproximadamente $1-0{,}6827=0{,}3173$.

::grafico{f="exp(-x*x/2)/sqrt(2*PI)" area="exp(-x*x/2)/sqrt(2*PI);0;-1;1" segmenti="-1,0,-1,0.24197;1,0,1,0.24197" xmin=-3.8 xmax=3.8 ymin=-0.045 ymax=0.46 nomi="z,y" legenda="f_Z(z)" titolo="Área comprendida entre los valores tipificados −1 y 1"}

:::

:::osservazione{titolo="Cuantiles de la normal"}
Sea $z_p$ el cuantil de orden $p$ de la normal estándar. Por ejemplo, $z_{0{,}95}\approx1{,}645$ y $z_{0{,}975}\approx1{,}96$. Por la simetría respecto de $0$ se cumple $z_{1-p}=-z_p$, de modo que $z_{0{,}025}\approx-1{,}96$. Si $X\sim N(\mu,\sigma^2)$, entonces $q_p=\mu+\sigma z_p$, porque al tipificar ese umbral se obtiene precisamente $z_p$.

Un intervalo central del $95\%$ es el intervalo de centro $\mu$ que contiene una probabilidad de $0{,}95$. Deja un $2{,}5\%$ en cada cola, por lo que sus extremos son los cuantiles de orden $0{,}025$ y $0{,}975$. Para $N(40,25)$ va de $40-5\cdot1{,}96=30{,}2$ a $40+5\cdot1{,}96=49{,}8$. En cambio, para hallar un único umbral superior que deje a la derecha el $5\%$ se necesita el cuantil de orden $0{,}95$, que para $N(40,25)$ vale $40+5\cdot1{,}645\approx48{,}2$.

::grafico{f="exp(-x*x/2)/sqrt(2*PI)" area="exp(-x*x/2)/sqrt(2*PI);0;-4;-1.96|exp(-x*x/2)/sqrt(2*PI);0;1.96;4" segmenti="-1.96,0,-1.96,0.05844;1.96,0,1.96,0.05844" etichette="-1.96,0.1,−1,96;1.96,0.1,1,96" xmin=-4 xmax=4 ymin=-0.045 ymax=0.46 nomi="z,f_Z" legenda="f_Z(z)" titolo="Las dos colas coloreadas más allá de $z_{0{,}025}\approx-1{,}96$ y $z_{0{,}975}\approx1{,}96$ tienen un área de $0{,}025$ cada una"}

:::

## Gamma, chi cuadrado, Student y Fisher

:::definizione{#famiglie titolo="La distribución gamma y las distribuciones para la inferencia"}
En la ventanilla con $2$ llegadas por minuto, el tiempo hasta la primera llegada sigue una distribución exponencial de tasa $2$, mientras que el tiempo hasta la tercera llegada sigue una distribución gamma de parámetro de forma $3$ y tasa $2$. En el capítulo 8 la gamma de parámetro de forma $k$ y tasa $\lambda$ vuelve a aparecer como distribución de la suma de $k$ tiempos de espera exponenciales de tasa $\lambda$.

La distribución **gamma** de parámetro de forma $k>0$ y tasa $\lambda>0$ tiene densidad
$$
f_X(x)=\frac{\lambda^k}{\Gamma(k)}x^{k-1}e^{-\lambda x}
\qquad\text{para }x>0,
$$
y densidad cero en el resto de la recta. Cuando $k$ es entero, la gamma es la distribución del tiempo que transcurre hasta la llegada número $k$. Con $k=1$ la densidad decrece a partir de $x=0$, mientras que con $k>1$ crece desde cero hasta un máximo y después decrece.

El símbolo $\Gamma$ se lee gamma mayúscula y representa la función gamma, $\Gamma(k)=\int_0^\infty t^{k-1}e^{-t}\,dt$. Para $k$ entero se cumple $\Gamma(k)=(k-1)!$, por ejemplo, $\Gamma(3)=2$. El cambio de variable $t=\lambda x$ transforma la integral de la densidad en $\dfrac{1}{\Gamma(k)}\displaystyle\int_0^{\infty}t^{k-1}e^{-t}\,dt=1$. Con $k=1$ se obtiene la exponencial, porque $\Gamma(1)=1$ y $x^0=1$. Con parámetro de forma $k$ y tasa $\lambda$ se tiene $E[X]=\dfrac{k}{\lambda}$ y $\operatorname{Var}(X)=\dfrac{k}{\lambda^2}$. Si el parámetro de forma vale $3$ y la tasa vale $2$, la densidad es $\dfrac{2^3}{2}x^2e^{-2x}=4x^2e^{-2x}$, la media es $\dfrac32$ y la varianza es $\dfrac34$. La derivada $4(2x-2x^2)e^{-2x}$ se anula en $x=1$, donde la densidad es máxima. Este punto se llama moda de la distribución, como la moda de los datos del capítulo 2.

::grafico{curve="t,4*t*t*exp(-2*t),0,5" segmenti="1.5,0,1.5,0.44808" punti="1,0.54134,pieno" etichette="1.85,0.5,media 1,5;0.7,0.6,moda 1" xmin=-0.25 xmax=5.2 ymin=-0.06 ymax=0.68 nomi="x,f_X" legenda="f_X(x)=4x^2e^{-2x}" titolo="Densidad gamma de parámetro de forma $3$ y tasa $2$. El máximo está en $x=1$ y la media, en $x=\dfrac32$"}

:::

:::osservazione{titolo="Momentos de la distribución gamma"}
La integral de $x f_X(x)$ se diferencia de la de normalización en que el integrando contiene una potencia más de $x$. Tras el cambio de variable $t=\lambda x$ se obtiene $E[X]=\dfrac{\Gamma(k+1)}{\lambda\Gamma(k)}$. Al integrar por partes $t^ke^{-t}$ se obtiene $\Gamma(k+1)=k\Gamma(k)$, de modo que $E[X]=\dfrac{k}{\lambda}$. Con dos potencias más se obtiene $E[X^2]=\dfrac{\Gamma(k+2)}{\lambda^2\Gamma(k)}=\dfrac{k(k+1)}{\lambda^2}$. Al restar el cuadrado de la media queda $\operatorname{Var}(X)=\dfrac{k(k+1)-k^2}{\lambda^2}=\dfrac{k}{\lambda^2}$. Con $k=1$ se recuperan la media $\dfrac1\lambda$ y la varianza $\dfrac1{\lambda^2}$ de la exponencial.
:::

:::definizione{#chi-quadrato-student-fisher titolo="Chi cuadrado, t de Student y F de Fisher"}
Las tres distribuciones siguientes se construyen a partir de variables normales estándar. Por ejemplo, en el capítulo 10 la t de Student permite obtener el intervalo de confianza para la media cuando se desconoce la varianza.

Dos variables aleatorias $X$ e $Y$ se llaman **independientes** cuando cada suceso que solo depende de $X$ es independiente, en el sentido del capítulo 4, de cada suceso que solo depende de $Y$. Por ejemplo, $P(X\le1,\,Y\le2)=P(X\le1)\,P(Y\le2)$. La definición para varias variables se presenta en el capítulo 7.

Si $Z_1,\ldots,Z_\nu$ son variables normales estándar independientes, con $\nu$ (se lee nu) entero positivo, la suma $\sum_{i=1}^\nu Z_i^2$ sigue una distribución **chi cuadrado** con $\nu$ grados de libertad, que se denota por $\chi^2_\nu$ (la letra $\chi$ se lee ji). El número $\nu$ de cuadrados que se suman se llama número de **grados de libertad**. En el capítulo 8, la varianza muestral de $n$ observaciones normales, multiplicada por $\dfrac{n-1}{\sigma^2}$, sigue una distribución chi cuadrado con $n-1$ grados de libertad. La $\chi^2_\nu$ es una gamma de parámetro de forma $\dfrac\nu2$ y tasa $\dfrac12$, por lo que las fórmulas $\dfrac{k}{\lambda}$ y $\dfrac{k}{\lambda^2}$ dan una media de $\nu$ y una varianza de $2\nu$. En particular, la suma de los cuadrados de tres normales estándar independientes tiene media $3$ y varianza $6$.

- Si $Z\sim N(0,1)$ y $U\sim\chi^2_\nu$ son independientes, la variable $T=\dfrac{Z}{\sqrt{\frac{U}{\nu}}}$ sigue una distribución $t_\nu$ de Student con $\nu$ grados de libertad.
- Si $U\sim\chi^2_r$ y $V\sim\chi^2_s$ son independientes, la variable $\dfrac{\frac{U}{r}}{\frac{V}{s}}$ sigue una distribución $F_{r,s}$ de Fisher.

Las distribuciones chi cuadrado y F de Fisher toman valores no negativos. La t de Student toma valores de ambos signos y es simétrica respecto de $0$. En efecto, $-T=\dfrac{-Z}{\sqrt{\frac{U}{\nu}}}$, y $-Z$ tiene la misma distribución que $Z$ y es independiente de $U$, por lo que $-T$ tiene la misma distribución que $T$. Con pocos grados de libertad, la t de Student asigna mayor probabilidad que la normal estándar a los valores alejados de $0$, como muestra la figura para la $t_3$. En los capítulos sobre intervalos y contrastes se utilizarán los cuantiles de estas distribuciones, que se consultan en tablas como en el caso de la normal. Para una distribución $F_{r,s}$, el primer índice corresponde a la variable del numerador.

::grafico{f="0.367553*(1+x^2/3)^(-2);exp(-x^2/2)/sqrt(2*PI)" area="0.367553*(1+x^2/3)^(-2);0;-4.5;-1.96|0.367553*(1+x^2/3)^(-2);0;1.96;4.5" segmenti="-1.96,0,-1.96,0.07067;1.96,0,1.96,0.07067" xmin=-4.5 xmax=4.5 ymin=-0.04 ymax=0.46 nomi="t,f" legenda="t_3;N(0,1)" titolo="Densidades de la $t_3$ y de la normal estándar. Más allá de $\pm1{,}96$, la normal deja un $5\%$, mientras que las colas coloreadas de la $t_3$ tienen un área total de aproximadamente $0{,}145$"}

:::

## Transformaciones monótonas

::::teorema{#trasformazioni titolo="Densidad de una transformación monótona"}
Sea $X\sim U(0,1)$ la longitud del lado de un cuadrado y sea $Y=X^2$ su área. Para $0<y<1$ se cumple $Y\le y$ exactamente cuando $X\le\sqrt y$, por lo que $F_Y(y)=\sqrt y$ y, al derivar, $f_Y(y)=\dfrac{1}{2\sqrt y}$. Este mismo procedimiento, aplicado a una transformación monótona cualquiera, da la fórmula general.

Sea $X$ una variable cuya densidad es nula fuera de un intervalo $I$ y sea $Y=g(X)$. Se supone que $g$ es estrictamente monótona y de clase $C^1$, es decir, derivable con derivada continua, en el interior de $I$, y que su derivada nunca se anula. Denotamos por $g^{-1}$ la función inversa y por $g(I)$ el conjunto de valores de $g$ en $I$. Entonces, para todo $y$ interior a $g(I)$, salvo a lo sumo un número finito de puntos, se tiene
$$
f_Y(y)=f_X\bigl(g^{-1}(y)\bigr)
       \left|\frac{d}{dy}g^{-1}(y)\right|.
$$
Fuera del intervalo transformado la densidad es cero. El factor que contiene la derivada convierte la longitud de un intervalo infinitesimal en la variable $y$ en la longitud correspondiente en la variable original.
:::dimostrazione
Si $g$ es creciente, el suceso $\{Y\le y\}$ coincide con $\{X\le g^{-1}(y)\}$. Por tanto, $F_Y(y)=F_X(g^{-1}(y))$. Al derivar mediante la regla de la cadena se obtiene el producto de la densidad evaluada en la función inversa por la derivada de la inversa, que es positiva. Si $g$ es decreciente, se invierte la desigualdad y el suceso $\{Y\le y\}$ coincide con $\{X\ge g^{-1}(y)\}$. Como cada punto tiene probabilidad cero, se tiene $F_Y(y)=1-F_X(g^{-1}(y))$. La derivación introduce un signo menos que compensa el signo negativo de la derivada de la inversa. En ambos casos el resultado se expresa mediante el valor absoluto de la derivada.
:::
::::

:::esempio{titolo="Transformación afín decreciente"}
Si $X\sim U(1,4)$ y $Y=9-2X$, los extremos transformados son $7$ y $1$. Por tanto, la densidad de $Y$ es nula fuera de $(1,7)$. La inversa es $x=\dfrac{9-y}{2}$ y su derivada es $-\dfrac12$. La densidad de $X$ vale $\dfrac13$ en $(1,4)$, por lo que en el interior del soporte se obtiene $f_Y(y)=\dfrac13\cdot\left|-\dfrac12\right|=\dfrac16$. El área sigue siendo $6\cdot\dfrac16=1$ porque la longitud del soporte se ha duplicado al pasar de $3$ a $6$ y la altura se ha reducido a la mitad.
:::

:::esempio{titolo="Dos ramas de una transformación cuadrática"}
Sean $X\sim U(-2,2)$ y $Y=X^2$. La función $x^2$ decrece en $(-2,0)$ y crece en $(0,2)$, por lo que no es monótona y no se puede aplicar el teorema sobre transformaciones monótonas. Se calcula entonces la función de distribución. Para $0<y<4$, $X^2\le y$ equivale a $-\sqrt y\le X\le\sqrt y$. El intervalo tiene longitud $2\sqrt y$ y la densidad de $X$ vale $\dfrac14$, de modo que $F_Y(y)=\dfrac{2\sqrt y}{4}=\dfrac{\sqrt y}{2}$ para $0<y<4$. Al derivar se obtiene que la densidad es $f_Y(y)=\dfrac1{4\sqrt y}$ en el mismo intervalo. Los valores de $F_Y$ son $0$ a la izquierda y $1$ a la derecha. Para el caso de un vector de variables y las transformaciones que dependen de varias componentes, véase el capítulo 7 sobre distribuciones conjuntas.

::grafico{curve="t,t*t,-2,2" linee="-2,1 2,1" punti="-1,1,pieno;1,1,pieno" segmenti="-1,0,-1,1;1,0,1,1" poligoni="-1,0 1,0 1,-0.21 -1,-0.21" xmin=-2.4 xmax=2.4 ymin=-0.45 ymax=4.55 nomi="x,y" legenda="y=x^2" titolo="Al umbral $y=1$ le corresponden dos raíces. La franja del eje horizontal indica los valores de $X$ para los que $Y\le 1$"}
:::

:::osservazione{titolo="Probabilidad y densidad de la variable transformada"}
Para hallar una sola probabilidad de $Y=g(X)$ basta con expresar el suceso en función de $X$. Para $X\sim U(-2,2)$, por ejemplo, $X^2>1$ equivale a $X<-1$ o bien a $X>1$. Los dos sucesos son disjuntos, por lo que
$$
P(X^2>1)=P(X<-1)+P(X>1)=\frac14+\frac14=\frac12.
$$
En cambio, para obtener toda la distribución de $Y$ se calcula la función de distribución para un umbral variable $y$ y se deriva en los tramos en los que varía. Cuando la transformación tiene varias ramas y la pregunta se refiere a un solo umbral, el primer método evita calcular toda la función de distribución.
:::
