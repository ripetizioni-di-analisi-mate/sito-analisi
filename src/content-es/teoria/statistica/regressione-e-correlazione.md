---
titolo: "Regresión lineal y correlación"
sommario: "De los datos emparejados a la recta de mínimos cuadrados, con residuos, correlación e intervalos para la pendiente, la respuesta media y una nueva observación."
---

En un taller se registran, para cinco piezas, el espesor del material en milímetros y el tiempo que se tarda en cortarlo en segundos. A partir de estos datos se quiere averiguar cuántos segundos aumenta, en promedio, el tiempo de corte por cada milímetro adicional de espesor y qué tiempo cabe esperar para una pieza de un espesor dado. En este capítulo calculamos la recta que pasa más cerca de los puntos (espesor, tiempo). Para las cinco piezas del ejemplo que se desarrolla a lo largo del capítulo, la recta es $\hat y=1{,}3+0{,}9x$, por lo que cada milímetro adicional supone, en promedio, $0{,}9$ segundos más. Después calculamos dos números que indican lo cerca que están los puntos de esa recta, el coeficiente de determinación $R^2=0{,}81$ y la correlación $r=0{,}9$.

Las cinco piezas son una muestra. Con otras cinco piezas se obtendría una pendiente distinta de $0{,}9$. Por eso, la segunda parte del capítulo aborda las preguntas de la inferencia estadística. Construimos un intervalo para la pendiente poblacional, realizamos un contraste para decidir si los datos bastan para concluir que el tiempo realmente depende del espesor y calculamos el intervalo en el que se situará, con una probabilidad dada, el tiempo de corte de una pieza nueva.

En este capítulo utilizamos la media y la desviación típica del capítulo 2. La pendiente calculada a partir de los datos corresponde a la pendiente $\dfrac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)}$ de la recta de regresión para dos variables aleatorias, y la correlación $r$ corresponde al coeficiente $\rho$, ambos estudiados en el capítulo 7. Para la inferencia utilizamos la distribución normal del capítulo 6, las distribuciones chi cuadrado y t de Student del capítulo 8, los intervalos de confianza del capítulo 10 y los contrastes del capítulo 11. Este es el último capítulo del curso y en él aplicamos a una recta las herramientas desarrolladas en los capítulos del 8 al 11 para una sola media.

## Datos emparejados y diagrama de dispersión

:::definizione{#dati titolo="Datos emparejados"}
En un taller se registran, para cada pieza, el espesor del material y el tiempo de corte. Cada pieza proporciona, por tanto, dos medidas. Los datos de este tipo se llaman **datos emparejados**. Denotamos por $(x_i,y_i)$ el par observado en la unidad $i$, con $i=1,\ldots,n$. Para la pieza $i$, $x_i$ es el espesor y $y_i$ es el tiempo.

La **regresión** de $y$ sobre $x$ busca una función de $x$, en este capítulo una recta, que dé el valor medio de $y$ para cada valor de $x$. En el taller, la recta da el tiempo medio de corte para cada espesor. La variable $x$, de la que se parte, se llama predictor. La variable $y$, que se quiere predecir, se llama respuesta. En el ejemplo, el predictor es el espesor y la respuesta es el tiempo.

En el **diagrama de dispersión** cada par se representa mediante un punto del plano, con $x_i$ en el eje de abscisas y $y_i$ en el de ordenadas. Se dice que entre $x$ y $y$ hay una asociación creciente si, al recorrer los puntos de izquierda a derecha, las ordenadas tienden a aumentar. Hay una asociación decreciente si tienden a disminuir. El diagrama permite hacer tres comprobaciones antes de efectuar los cálculos.

- Si los puntos se distribuyen en torno a una recta, una recta describe bien cómo varía en promedio la respuesta.
- Si se distribuyen en torno a una curva, una recta describe mal la relación.
- Si la altura de la nube de puntos es similar para todas las abscisas, la dispersión de la respuesta en torno a la media es aproximadamente constante.
:::

:::esempio{titolo="Interpretación de cinco observaciones"}
Para los pares $(1,2)$, $(2,3)$, $(3,5)$, $(4,4)$ y $(5,6)$, la última ordenada es mayor que la primera, por lo que la asociación es creciente. Entre $x=3$ y $x=4$ la ordenada baja de $5$ a $4$. Por tanto, el crecimiento se aprecia en el conjunto de puntos y no en cada par de puntos consecutivos. Una recta describe la tendencia media y deja una distancia vertical respecto de cada dato.

::grafico{xmin=-0.4 xmax=6 ymin=-0.5 ymax=7.5 punti="1,2;2,3;3,5;4,4;5,6" titolo="Diagrama de dispersión de los cinco pares observados"}
:::

:::attenzione
Ordenar las dos columnas por separado empareja medidas de unidades distintas. Por ejemplo, los pares $(1,5)$, $(2,3)$ y $(3,1)$ describen una relación decreciente. Si se ordenan solo las ordenadas, se obtienen $(1,1)$, $(2,3)$ y $(3,5)$ y la asociación pasa a ser creciente. Las medias y las varianzas de las columnas se mantienen porque cada columna contiene los mismos números. Solo ha cambiado la forma de emparejarlos.
:::

:::definizione{#somme-centrate titolo="Sumas centradas"}
En los cinco datos del ejemplo, las medias son $\bar x=\dfrac{1+2+3+4+5}{5}=3$ y $\bar y=\dfrac{2+3+5+4+6}{5}=4$. Al restar las medias se obtienen las desviaciones
$$
\begin{aligned}
x_i-\bar x&\colon\ -2,\ -1,\ 0,\ 1,\ 2,\\[6pt]
y_i-\bar y&\colon\ -2,\ -1,\ 1,\ 0,\ 2.
\end{aligned}
$$
La suma de los cuadrados de las desviaciones de las abscisas es $4+1+0+1+4=10$ y lo mismo ocurre con las ordenadas. La suma de los productos de las desviaciones, par a par, es $4+1+0+0+4=9$.

En general, denotamos por $\bar x$ y $\bar y$ las medias de las abscisas y las ordenadas, y llamamos desviaciones respecto de la media a las diferencias $x_i-\bar x$ y $y_i-\bar y$. Definimos las **sumas centradas** mediante las expresiones
$$
\begin{aligned}
S_{xx}&=\sum_{i=1}^n(x_i-\bar x)^2,\\[6pt]
S_{yy}&=\sum_{i=1}^n(y_i-\bar y)^2,\\[6pt]
S_{xy}&=\sum_{i=1}^n(x_i-\bar x)(y_i-\bar y).
\end{aligned}
$$
Para los cinco datos, $S_{xx}=S_{yy}=10$ y $S_{xy}=9$.

Las dos primeras sumas miden la dispersión de cada variable en torno a su media. Al dividirlas por $n-1$ se obtienen las varianzas corregidas del capítulo 2. En la tercera suma, un par de desviaciones del mismo signo aporta un término positivo y un par de signos opuestos aporta un término negativo. Por tanto, $S_{xy}>0$ cuando predominan los pares en los que ambas medidas están por encima de sus respectivas medias o ambas por debajo, como ocurre en una asociación creciente. Al dividir por $n-1$ la suma $S_{xy}$ se obtiene la covarianza muestral, que para los cinco datos vale $\dfrac{9}{4}=2{,}25$. Las tres sumas sirven para calcular la pendiente de la recta, el coeficiente $R^2$ y la correlación $r$ que se estudian en este capítulo.

::grafico{xmin=-2.7 xmax=2.7 ymin=-2.7 ymax=2.7 nomi="u,v" punti="-2,-2;-1,-1;0,1;1,0;2,2" titolo="Diagrama de las desviaciones u y v respecto de sus respectivas medias. Los tres puntos situados fuera de los ejes tienen desviaciones del mismo signo y aportan 4, 1 y 4."}
:::

:::osservazione
Si se conocen los totales $\sum_i x_i$, $\sum_i y_i$ y $\sum_i x_i y_i$, se puede calcular $S_{xy}$ sin escribir las desviaciones mediante la fórmula
$$
S_{xy}=\sum_{i=1}^n x_i y_i-n\bar x\bar y.
$$
La fórmula se obtiene desarrollando el producto y utilizando $\sum_i x_i=n\bar x$ y $\sum_i y_i=n\bar y$.
$$
\begin{aligned}
S_{xy}&=\sum_i x_iy_i-\bar y\sum_i x_i-\bar x\sum_i y_i+n\bar x\bar y\\[6pt]
&=\sum_i x_iy_i-n\bar x\bar y-n\bar x\bar y+n\bar x\bar y\\[6pt]
&=\sum_i x_iy_i-n\bar x\bar y.
\end{aligned}
$$
Para los cinco datos, $\sum_i x_iy_i=2+6+15+16+30=69$, por lo que $S_{xy}=69-5\cdot3\cdot4=9$. Tomando $y_i=x_i$ se obtiene $S_{xx}=\sum_i x_i^2-n\bar x^2$.

Cuando las medidas son muy grandes y próximas entre sí, es más fiable calcular a partir de las desviaciones. Para las abscisas $1\,000\,001$, $1\,000\,002$ y $1\,000\,003$, los números $\sum_i x_i^2=3\,000\,012\,000\,014$ y $n\bar x^2=3\,000\,012\,000\,012$ resultan iguales en una calculadora de diez cifras, que da por tanto $S_{xx}=0$, mientras que las desviaciones $-1$, $0$, $1$ dan $S_{xx}=2$.
:::

## Recta de mínimos cuadrados

:::definizione{#criterio-minimi-quadrati titolo="Criterio de mínimos cuadrados"}
Consideremos la recta $y=1+x$ para los cinco datos. A las abscisas $1,2,3,4,5$ la recta les asigna los valores $2,3,4,5,6$, mientras que las ordenadas observadas son $2,3,5,4,6$. Las desviaciones verticales, es decir, la ordenada observada menos el valor de la recta, son $0$, $0$, $1$, $-1$, $0$ y la suma de sus cuadrados vale $2$. Para otra recta la suma puede ser distinta y se busca la recta para la cual esta suma sea lo más pequeña posible.

En general, para la recta $a+bx$ denotamos por $a$ la ordenada en el origen y por $b$ la pendiente. A la abscisa de índice $i$ la recta le asigna el valor $a+bx_i$, de modo que la desviación vertical del dato es $y_i-a-bx_i$. El criterio de **mínimos cuadrados** consiste en elegir $a$ y $b$ de forma que se minimice la suma
$$
Q(a,b)=\sum_{i=1}^n(y_i-a-bx_i)^2.
$$
Al elevar al cuadrado, las desviaciones de signos opuestos hacen ambas una aportación positiva. Dos desviaciones $-2$ y $2$ aportan $4+4=8$, mientras que su suma sin elevarlas al cuadrado sería $0$.

La desviación se mide en vertical, es decir, en la dirección de la respuesta. Si se intercambian el predictor y la respuesta, las desviaciones pasan a ser horizontales y el problema de minimización cambia, por lo que también cambia la recta obtenida.
:::

::::teorema{#retta titolo="Recta de mínimos cuadrados con ordenada en el origen"}
Dados $n\ge 2$ pares con $S_{xx}>0$, es decir, con al menos dos abscisas distintas, el mínimo de $Q(a,b)$ es único y se alcanza para
$$
b=\frac{S_{xy}}{S_{xx}},
\qquad
a=\bar y-b\bar x.
$$
Se escribe $\hat y(x)=a+bx$ (se lee «ye sombrero») para denotar el **valor ajustado** en una abscisa cualquiera $x$, es decir, el valor que la recta obtenida asigna a esa abscisa. La recta pasa por el punto de las medias $(\bar x,\bar y)$, ya que al sustituir $\bar x$ se obtiene $\hat y(\bar x)=\bar y-b\bar x+b\bar x=\bar y$.

:::dimostrazione
La idea es escribir $Q$ como suma de un término que contiene la ordenada en el origen y un trinomio de segundo grado que solo depende de la pendiente. Cada desviación se descompone como
$$
y_i-a-bx_i=\big[(y_i-\bar y)-b(x_i-\bar x)\big]+(\bar y-a-b\bar x).
$$
Al sumar el primer sumando sobre $i$ se obtiene cero porque $\sum_i(y_i-\bar y)=n\bar y-n\bar y=0$ y, del mismo modo, $\sum_i(x_i-\bar x)=0$. El segundo sumando no depende de $i$. Al desarrollar el cuadrado y sumar sobre $i$, el doble producto es igual a $2(\bar y-a-b\bar x)$ multiplicado por la suma del primer sumando, de modo que se anula. Queda
$$
\begin{aligned}
Q(a,b)&=\sum_i\big[(y_i-\bar y)-b(x_i-\bar x)\big]^2+n(\bar y-a-b\bar x)^2\\[6pt]
&=S_{yy}-2bS_{xy}+b^2S_{xx}+n(\bar y-a-b\bar x)^2.
\end{aligned}
$$
El término $n(\bar y-a-b\bar x)^2$ es no negativo y solo vale cero para $a=\bar y-b\bar x$. El trinomio $S_{xx}b^2-2S_{xy}b+S_{yy}$ tiene coeficiente principal $S_{xx}>0$, por lo que su gráfica es una parábola abierta hacia arriba con un único mínimo en el vértice $b=\dfrac{S_{xy}}{S_{xx}}$. Por tanto, $Q$ es mínima cuando el trinomio alcanza su mínimo en el vértice y, a la vez, el primer término es cero, es decir, para el par del enunciado. Para cualquier otro par, o bien el trinomio supera su mínimo o bien el primer término es positivo, por lo que el mínimo es único.

El punto de mínimo satisface dos ecuaciones que sirven para estudiar los residuos. Fijada la pendiente, $Q$ es un trinomio de segundo grado en la ordenada en el origen y en el mínimo su derivada respecto de $a$ es nula. Si se fija la ordenada en el origen, ocurre lo mismo con la derivada respecto de $b$. Las derivadas calculadas manteniendo fija la otra variable valen $-2\sum_i(y_i-a-bx_i)$ y $-2\sum_i x_i(y_i-a-bx_i)$. Las dos condiciones se llaman **ecuaciones normales** y se escriben como
$$
\begin{cases}
\sum_i(y_i-a-bx_i)=0,\\
\sum_i x_i(y_i-a-bx_i)=0.
\end{cases}
$$
:::
::::

:::esempio{titolo="Pendiente, ordenada en el origen y unidades de medida"}
Para los cinco datos con $\bar x=3$, $\bar y=4$, $S_{xx}=10$ y $S_{xy}=9$ se obtiene
$$
\begin{aligned}
b&=\frac{9}{10}=0{,}9,\\[6pt]
a&=4-0{,}9\cdot3=1{,}3,\\[6pt]
\hat y(x)&=1{,}3+0{,}9x.
\end{aligned}
$$
Si $x$ se mide en milímetros y $y$ en segundos, la pendiente se mide en segundos por milímetro. A un milímetro más de espesor le corresponde un aumento de $0{,}9\,\mathrm{s}$ en el tiempo estimado. La ordenada en el origen se mide en segundos y es el valor ajustado para $x=0$, es decir, $1{,}3\,\mathrm{s}$. Sin embargo, los espesores observados están entre $1$ y $5\,\mathrm{mm}$, por lo que $1{,}3\,\mathrm{s}$ solo representa el tiempo de corte de una pieza de espesor nulo si la recta sigue siendo válida hasta $x=0$, fuera del intervalo de abscisas observadas.
:::

:::osservazione
En la regresión de $x$ sobre $y$, el predictor pasa a ser $y$, por lo que la pendiente es $\dfrac{S_{xy}}{S_{yy}}$ si $S_{yy}>0$. Por ejemplo, con $S_{xx}=20$, $S_{yy}=45$ y $S_{xy}=18$ las dos pendientes son
$$
\frac{S_{xy}}{S_{xx}}=\frac{18}{20}=0{,}9,\qquad \frac{S_{xy}}{S_{yy}}=\frac{18}{45}=0{,}4.
$$
En cambio, si se despejara $x$ en la recta de $y$ sobre $x$ se obtendría una pendiente igual a $\dfrac{1}{0{,}9}\approx1{,}11$, distinta de $0{,}4$. La diferencia se debe a las desviaciones que se minimizan. En la regresión de $y$ sobre $x$ se mide la desviación en $y$ para un valor fijo de $x$. En la regresión de $x$ sobre $y$ se mide la desviación en $x$ para un valor fijo de $y$.
:::

## Residuos y bondad del ajuste

:::definizione{#residui titolo="Valores ajustados y residuos"}
El **valor ajustado** en la abscisa de índice $i$ es $\hat y_i=a+bx_i$. El **residuo** es la diferencia $e_i=y_i-\hat y_i$ entre la ordenada observada y el valor ajustado. El residuo es positivo si el punto observado está por encima de la recta y negativo si está por debajo.

La primera ecuación normal es $\sum_i(y_i-a-bx_i)=0$, es decir, $\sum_i e_i=0$. La segunda es $\sum_i x_i e_i=0$. De la primera se deduce $\sum_i\hat y_i=\sum_i y_i-\sum_i e_i=\sum_i y_i$, por lo que la media de los valores ajustados coincide con la media $\bar y$ de las ordenadas observadas. Las dos sumas nulas también permiten comprobar los cálculos. Si los residuos calculados no suman cero, hay un error en la recta.
:::

:::esempio{titolo="Desviación vertical respecto de la recta"}
Para la recta $\hat y(x)=1{,}3+0{,}9x$, en la abscisa $4$ el valor ajustado es $1{,}3+3{,}6=4{,}9$. El dato observado es $4$, por lo que el residuo es $4-4{,}9=-0{,}9$. En la abscisa $3$ el valor ajustado es $4$ y la ordenada observada es $5$, de modo que el residuo vale $1$. En la figura, los segmentos discontinuos representan estas dos diferencias verticales.

Para los cinco datos, los valores ajustados son $2{,}2$, $3{,}1$, $4$, $4{,}9$, $5{,}8$ y los residuos son $-0{,}2$, $-0{,}1$, $1$, $-0{,}9$, $0{,}2$. Su suma es $0$ y también se cumple $\sum_i x_ie_i=-0{,}2-0{,}2+3-3{,}6+1=0$. La suma de los cuadrados de los residuos vale $0{,}04+0{,}01+1+0{,}81+0{,}04=1{,}9$, menos que el valor $2$ de la recta $y=1+x$.

::grafico{f="1.3+0.9*x" xmin=-0.4 xmax=6 ymin=-0.5 ymax=7.5 punti="1,2;2,3;3,5;4,4;5,6" segmenti="3,4,3,5;4,4,4,4.9" legenda="\hat y=1{,}3+0{,}9x" titolo="Recta ajustada y desviaciones verticales en las abscisas 3 y 4"}
:::

::::teorema{#scomposizione-regressione titolo="Descomposición de la variabilidad"}
Para los cinco datos, la recta horizontal $y=\bar y=4$, que asigna a cada pieza el tiempo medio, deja desviaciones cuya suma de cuadrados es $S_{yy}=10$. La recta de mínimos cuadrados deja residuos cuya suma de cuadrados es $1{,}9$. La diferencia $10-1{,}9=8{,}1$ es la parte de la variabilidad que la recta atribuye al cambio de espesor.

Para una recta de mínimos cuadrados con ordenada en el origen y $S_{xx}>0$ se utilizan las siguientes denominaciones.
- $SST=\sum_i(y_i-\bar y)^2=S_{yy}$ es la suma total de cuadrados (del inglés *total sum of squares*).
- $SSR=\sum_i(\hat y_i-\bar y)^2$ es la suma de cuadrados de la regresión (*regression*).
- $SSE=\sum_i e_i^2$ es la suma de cuadrados de los residuos (*error*).

Se cumple
$$
SST=SSR+SSE,\qquad SSR=b^2S_{xx}.
$$
Para los cinco datos, $SSR=0{,}9^2\cdot10=8{,}1$ y $10=8{,}1+1{,}9$.

:::dimostrazione
Como $a=\bar y-b\bar x$, el valor ajustado se escribe $\hat y_i=\bar y+b(x_i-\bar x)$, por lo que $\hat y_i-\bar y=b(x_i-\bar x)$. Al elevar al cuadrado y sumar se obtiene $SSR=b^2S_{xx}$.

Cada desviación respecto de la media se escribe como $y_i-\bar y=(\hat y_i-\bar y)+e_i$. Al desarrollar el cuadrado y sumar sobre $i$ se obtienen $SSR$, $SSE$ y el término mixto $2\sum_i(\hat y_i-\bar y)e_i$. Al sustituir $\hat y_i-\bar y=b(x_i-\bar x)$, el término mixto es
$$
2b\left(\sum_i x_i e_i-\bar x\sum_i e_i\right)=0,
$$
porque ambas sumas se anulan por las ecuaciones normales. Por tanto, solo quedan $SSR$ y $SSE$.
:::
::::

:::definizione{#coefficiente-determinazione titolo="Coeficiente de determinación"}
Para los cinco datos, la suma total de cuadrados es $SST=10$ y la recta atribuye al espesor una parte igual a $SSR=8{,}1$, es decir, una proporción de $\dfrac{8{,}1}{10}=0{,}81$.

Si $SST>0$, el **coeficiente de determinación** es
$$
R^2=\frac{SSR}{SST}=1-\frac{SSE}{SST}.
$$
Con ordenada en el origen y el criterio de mínimos cuadrados, $SSR$ y $SSE$ son no negativos y suman $SST$, por lo que $R^2$ pertenece a $[0,1]$. Se obtiene $R^2=1$ cuando todos los residuos son nulos, es decir, cuando los puntos están en una recta. Se obtiene $R^2=0$ cuando $b=0$ y la recta de mínimos cuadrados es horizontal.

La condición $SST>0$ excluye el caso en que todas las ordenadas son iguales. Si todas las ordenadas valen $5$, se tiene $SST=0$ y el denominador del cociente es nulo, aunque la recta horizontal $y=5$ pasa por todos los puntos.
:::

:::attenzione
El valor $0{,}81$ es una proporción de la suma de cuadrados y no indica cuántas predicciones están cerca del dato observado. Para los cinco datos, los residuos son $-0{,}2$, $-0{,}1$, $1$, $-0{,}9$, $0{,}2$, de modo que los valores ajustados que distan como máximo medio segundo del tiempo observado son $3$ de $5$, es decir, el $60\%$. Para obtener este porcentaje hay que contar los residuos que cumplen el umbral. El coeficiente $R^2$ no proporciona ese porcentaje.
:::

## Correlación de Pearson

:::definizione{#pearson titolo="Coeficiente de correlación de Pearson"}
La suma $S_{xy}$ depende de las unidades de medida. Para los cinco datos se tiene $S_{xy}=9$ si el espesor se expresa en milímetros. Al expresarlo en centímetros, las desviaciones de las abscisas se dividen por $10$ y se obtiene $S_{xy}=0{,}9$, aunque las piezas son las mismas. Para obtener un número independiente de las unidades se divide $S_{xy}$ por $\sqrt{S_{xx}S_{yy}}$, que varía de la misma manera al cambiar las unidades. En milímetros se tiene $\dfrac{9}{\sqrt{10\cdot10}}=0{,}9$ y en centímetros, $\dfrac{0{,}9}{\sqrt{0{,}1\cdot10}}=0{,}9$.

Cuando $S_{xx}>0$ y $S_{yy}>0$, la **correlación muestral de Pearson** es
$$
r=\frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}.
$$
El número $r$ es adimensional, es decir, no tiene unidades de medida. Su signo es el de $S_{xy}$, por lo que coincide con el signo de la pendiente de la recta de $y$ sobre $x$. La regresión asigna papeles distintos a la respuesta y al predictor, mientras que la fórmula de $r$ no cambia al intercambiar $x$ y $y$. El coeficiente $r$ calculado a partir de los datos corresponde al coeficiente $\rho$ definido en el capítulo 7 para dos variables aleatorias.

El teorema siguiente muestra que $-1\le r\le1$ y que $|r|=1$ cuando los puntos están en una recta. En cambio, un valor de $r$ próximo a $1$ no indica cuál de las dos variables influye en la otra. En datos recogidos sin fijar el predictor, $x$ y $y$ pueden crecer a la vez incluso cuando ninguna de las dos influye en la otra y ambas dependen de una tercera variable.
:::

::::teorema{#pearson-determinazione titolo="Correlación y determinación"}
Para datos con $S_{xx}>0$ y $S_{yy}>0$, en la regresión lineal simple con ordenada en el origen se cumple $R^2=r^2$. De ello se deducen $|r|\le 1$ y
$$
|S_{xy}|\le\sqrt{S_{xx}S_{yy}}.
$$
Dos conjuntos de datos con $r=0{,}9$ y $r=-0{,}9$ tienen ambos $R^2=0{,}81$ porque $R^2$ es un cuadrado. Solo el signo de $r$ indica si la recta es creciente o decreciente.

:::dimostrazione
Por el teorema de la descomposición de la variabilidad, $SSR=b^2S_{xx}$ y además $SST=S_{yy}$. Al sustituir $b=\dfrac{S_{xy}}{S_{xx}}$ en la fórmula de $R^2$ se obtiene
$$
R^2=\frac{b^2S_{xx}}{S_{yy}}
=\frac{S_{xy}^2}{S_{xx}^2}\cdot\frac{S_{xx}}{S_{yy}}
=\frac{S_{xy}^2}{S_{xx}S_{yy}}
=r^2.
$$
Como $R^2\le 1$, se tiene $r^2\le1$, es decir, $|r|\le 1$. Al multiplicar $|r|\le1$ por $\sqrt{S_{xx}S_{yy}}>0$ se obtiene la desigualdad para $|S_{xy}|$. Si $|r|=1$, entonces $R^2=1$ y $SSE=0$, por lo que todos los residuos son nulos y los puntos están exactamente sobre la recta.
:::
::::

:::osservazione
Si sumamos una constante a las abscisas, por ejemplo, al pasar de $x$ a $x+100$, la media también aumenta en $100$. Por tanto, las desviaciones respecto de la media se mantienen y $r$ no cambia. Al multiplicar las abscisas por una constante positiva $c$, las desviaciones y $S_{xy}$ se multiplican por $c$, mientras que $S_{xx}$ se multiplica por $c^2$. El denominador $\sqrt{S_{xx}S_{yy}}$ se multiplica, por tanto, por $c$ y el factor se simplifica en el cociente. Para $c<0$, el denominador se multiplica por $|c|=-c$ y el numerador por $c$, de modo que se invierte el signo de $r$. Pasar de metros a centímetros multiplica las abscisas por $100$. Esto deja invariable $r$ y divide por $100$ la pendiente, que pasa a expresar una variación por centímetro.
:::

:::osservazione
Estandarizar una variable consiste en restarle su media y dividir por la desviación típica muestral corregida del capítulo 2, $s_x=\sqrt{\dfrac{S_{xx}}{n-1}}$. Las abscisas estandarizadas $u_i=\dfrac{x_i-\bar x}{s_x}$ tienen media cero y suma de cuadrados $\dfrac{S_{xx}}{s_x^2}=n-1$. Lo mismo ocurre con las ordenadas estandarizadas $v_i$. En la regresión de $v$ sobre $u$, la ordenada en el origen es, por tanto, cero porque las dos medias son cero, y la pendiente es
$$
\frac{\sum_i u_iv_i}{\sum_i u_i^2}=\frac{\dfrac{S_{xy}}{s_xs_y}}{n-1}.
$$
El denominador de la correlación de Pearson calculado con las variables estandarizadas vale $\sqrt{(n-1)(n-1)}=n-1$, igual que el denominador de la pendiente, por lo que la pendiente estandarizada coincide con $r$. Si $r=0{,}6$, un aumento de una desviación típica en el predictor corresponde a un aumento de $0{,}6$ desviaciones típicas en la respuesta ajustada.
:::

:::attenzione
Los tres puntos $(-1,1)$, $(0,0)$ y $(1,1)$ tienen $\bar x=0$ y $\bar y=\dfrac23$, de modo que $S_{xy}=(-1)\cdot\dfrac13+0+1\cdot\dfrac13=0$ y $r=0$. Sin embargo, las ordenadas quedan determinadas por las abscisas mediante $y=x^2$. Un coeficiente nulo indica que no hay asociación lineal, es decir, que la recta de mínimos cuadrados es horizontal. Para detectar una relación curvilínea hace falta el diagrama de dispersión. Como $b=0$, la recta de mínimos cuadrados es la recta horizontal $\hat y=\bar y=\dfrac23$.

::grafico{f="x^2;2/3" xmin=-1.8 xmax=1.8 ymin=-0.4 ymax=2.2 punti="-1,1;0,0;1,1" legenda="y=x^2;\hat y=\frac{2}{3}" titolo="Los tres puntos están en la parábola $y=x^2$, pero la recta de mínimos cuadrados es horizontal y $r=0$."}
:::

## Modelo lineal e inferencia sobre la pendiente

:::definizione{#modello-lineare titolo="Modelo lineal con errores independientes"}
Si en el taller se cortan tres piezas del mismo espesor, $3\,\mathrm{mm}$, los tiempos no son iguales. Por ejemplo, pueden ser $4{,}1$, $3{,}8$ y $4{,}4$ segundos. Para un espesor fijo, el tiempo es, por tanto, una variable aleatoria que fluctúa en torno a un tiempo medio. El tiempo medio cambia con el espesor. En cambio, el espesor se elige antes del corte y no es aleatorio. Se dice que los predictores son fijos.

En el **modelo lineal simple** con predictores fijos, los números $x_1,\ldots,x_n$ son conocidos y la respuesta $Y_i$ es una variable aleatoria que satisface
$$
Y_i=\alpha+\beta x_i+\varepsilon_i.
$$
Los parámetros $\alpha$ y $\beta$ (se leen alfa y beta) son la ordenada en el origen y la pendiente de la recta media de la población, que desconocemos. El error $\varepsilon_i$ (se lee épsilon) es la desviación de $Y_i$ respecto de esa recta media. Los errores tienen media cero, por lo que $E[Y_i]=\alpha+\beta x_i$. La recta $\alpha+\beta x$ da el tiempo medio para cada espesor. Los procedimientos de esta sección suponen además que los errores son independientes y tienen todos la misma varianza $\sigma^2>0$ ($\sigma$ se lee sigma).

Entre el modelo y la recta calculada existe la misma relación que en el capítulo 1 entre un parámetro y un estadístico. Los parámetros $\alpha$ y $\beta$ son fijos y desconocidos. Sus estimaciones $a$ y $b$ se calculan a partir de la muestra. Del mismo modo, el error $\varepsilon_i$ es desconocido porque depende de la recta verdadera, mientras que el residuo $e_i$ se calcula después de ajustar la recta a los datos.

Si, además, los errores siguen la distribución normal $N(0,\sigma^2)$ del capítulo 6, los estadísticos de esta sección siguen exactamente la distribución t de Student del capítulo 8 y los intervalos y contrastes tienen exactamente el nivel indicado.
:::

:::teorema{#inferenza titolo="Error estándar y contraste sobre la pendiente"}
En el modelo con predictores fijos y errores independientes $N(0,\sigma^2)$, con $n>2$ y $S_{xx}>0$, se estima la varianza de los errores mediante la **varianza residual**
$$
s_e^2=\frac{SSE}{n-2},
$$
y se llama desviación típica residual a su raíz cuadrada $s_e$. El divisor es $n-2$ en lugar de $n$ porque los residuos satisfacen las dos ecuaciones normales $\sum_ie_i=0$ y $\sum_ix_ie_i=0$. Por ejemplo, con los cinco datos del ejemplo, cuyas abscisas son distintas, si se conocen tres residuos se pueden obtener los otros dos a partir de las dos ecuaciones. Quedan, por tanto, $n-2$ residuos libres, llamados grados de libertad, como las $n-1$ desviaciones respecto de la media del capítulo 8. Para los cinco datos, $s_e^2=\dfrac{1{,}9}{3}$ y $s_e\approx0{,}796$.

El **error estándar** estimado de la pendiente, es decir, la estimación de la desviación típica de $b$, que varía de una muestra a otra, es
$$
SE(b)=\frac{s_e}{\sqrt{S_{xx}}}.
$$
Para los cinco datos, $SE(b)=\dfrac{0{,}796}{\sqrt{10}}\approx0{,}252$. Para un mismo valor de $s_e$, cuanto más separadas están las abscisas, mayor es $S_{xx}$ y más precisa es la estimación de la pendiente.

En el teorema, $b$, $s_e$ y $SE(b)$ denotan las cantidades calculadas a partir de una muestra que aún no se ha observado, por lo que son variables aleatorias. Bajo la hipótesis nula $H_0\colon\beta=\beta_0$, el estadístico
$$
T=\frac{b-\beta_0}{SE(b)}
$$
sigue la distribución $t_{n-2}$, la t de Student con $n-2$ grados de libertad. Aquí denotamos el nivel de significación por $\gamma$ (se lee gamma) porque la letra $\alpha$, utilizada para el nivel en los capítulos 10 y 11, ya representa la ordenada en el origen del modelo. Denotamos por $t_{\nu,p}$ el cuantil de orden $p$ de la t de Student con $\nu$ grados de libertad. Para la alternativa bilateral $H_1\colon\beta\ne\beta_0$ (véase el contraste bilateral del capítulo 11), se rechaza $H_0$ si
$$
|T|\ge t_{n-2,1-\frac{\gamma}{2}}.
$$
El caso más frecuente es $\beta_0=0$. La hipótesis $\beta=0$ afirma que la respuesta media es la misma para todo $x$. Si se rechaza, los datos indican que la respuesta media varía linealmente con $x$. Para los cinco datos, $T=\dfrac{0{,}9}{0{,}252}\approx3{,}57$ y, al nivel $\gamma=0{,}05$, $t_{3;0{,}975}\approx3{,}182$. Como $3{,}57\ge3{,}182$, se rechaza $\beta=0$.

Un intervalo con nivel de confianza $1-\gamma$ para $\beta$ es
$$
b\pm t_{n-2,1-\frac{\gamma}{2}}SE(b).
$$
Para los cinco datos, al $95\%$, $0{,}9\pm3{,}182\cdot0{,}252$ da aproximadamente $[0{,}10;\,1{,}70]$. La semiamplitud es proporcional a $SE(b)$, de modo que, para un mismo nivel de confianza, al reducir a la mitad el error estándar también se reduce a la mitad la amplitud del intervalo.
:::

:::osservazione
Denotamos por $B$ la pendiente como variable aleatoria, es decir, $B=\dfrac{\sum_i(x_i-\bar x)Y_i}{S_{xx}}$. En efecto, $\sum_i(x_i-\bar x)(Y_i-\bar Y)=\sum_i(x_i-\bar x)Y_i$ porque $\bar Y\sum_i(x_i-\bar x)=0$. Al sustituir el modelo $Y_i=\alpha+\beta x_i+\varepsilon_i$ se obtienen tres contribuciones.
- La ordenada en el origen aporta $\alpha\sum_i(x_i-\bar x)=0$.
- La pendiente aporta $\beta\sum_i(x_i-\bar x)x_i=\beta S_{xx}$, ya que $\sum_i(x_i-\bar x)x_i=\sum_i(x_i-\bar x)(x_i-\bar x)$.
- Los errores aportan $\sum_i(x_i-\bar x)\varepsilon_i$.

Por tanto,
$$
B=\beta+\frac{\sum_i (x_i-\bar x)\varepsilon_i}{S_{xx}}.
$$
Los errores tienen media cero, de modo que $E[B]=\beta$. Los errores son independientes y tienen varianza $\sigma^2$. Por la fórmula de la varianza de una combinación lineal del capítulo 7, el numerador aleatorio tiene varianza $\sigma^2\sum_i(x_i-\bar x)^2=\sigma^2S_{xx}$ y la pendiente tiene varianza $\dfrac{\sigma^2S_{xx}}{S_{xx}^2}=\dfrac{\sigma^2}{S_{xx}}$. Con errores normales, $B$ tiene distribución normal por ser combinación lineal de variables normales independientes y $Z=\dfrac{B-\beta}{\dfrac{\sigma}{\sqrt{S_{xx}}}}$ sigue una distribución normal estándar.

Se demuestra además que $V=\dfrac{SSE}{\sigma^2}$ sigue una distribución chi cuadrado con $n-2$ grados de libertad y es independiente de $B$. La demostración utiliza la misma descomposición del vector de observaciones en direcciones perpendiculares que en el capítulo 8 permite obtener la distribución de la varianza muestral. Aquí utilizamos el resultado. Por la definición de la distribución de Student del capítulo 8, el cociente
$$
\frac{Z}{\sqrt{\dfrac{V}{n-2}}}=\frac{\dfrac{B-\beta}{\dfrac{\sigma}{\sqrt{S_{xx}}}}}{\dfrac{s_e}{\sigma}}=\frac{B-\beta}{\dfrac{s_e}{\sqrt{S_{xx}}}}
$$
sigue la distribución $t_{n-2}$, ya que $\sqrt{\dfrac{V}{n-2}}=\sqrt{\dfrac{SSE}{\sigma^2(n-2)}}=\dfrac{s_e}{\sigma}$. Con $\beta=\beta_0$, el cociente es el estadístico $T$ del teorema.
:::

:::esempio{titolo="Contraste de un valor hipotético de la pendiente"}
Con $n=11$, $b=1{,}8$ y $SE(b)=0{,}3$, consideremos $H_0\colon\beta=1{,}2$ frente a una alternativa bilateral al $5\%$. El estadístico observado vale
$$
T=\frac{1{,}8-1{,}2}{0{,}3}=2.
$$
Los grados de libertad son $11-2=9$. Como $|T|=2<2{,}262=t_{9;0{,}975}$, el contraste no permite rechazar $H_0$. Con el mismo cuantil, el intervalo al $95\%$ es $1{,}8\pm2{,}262\cdot0{,}3=1{,}8\pm0{,}6786$, es decir, $[1{,}1214;\,2{,}4786]$. El valor $1{,}2$ pertenece al intervalo, lo que concuerda con el contraste bilateral al nivel de significación correspondiente, como establece la relación entre el contraste bilateral y el intervalo de confianza estudiada en el capítulo 11.

::grafico{f="0.388035*(1+x^2/9)^(-5)" area="0.388035*(1+x^2/9)^(-5);0;-4.6;-2.262|0.388035*(1+x^2/9)^(-5);0;2.262;4.6" punti="2,0.0617,pieno,T" segmenti="2,0,2,0.0617" xmin=-4.6 xmax=4.8 ymin=-0.035 ymax=0.45 nomi="t,f" legenda="t_9" titolo="Densidad de Student con $9$ grados de libertad. Las colas coloreadas más allá de $\pm 2{,}262$ forman la región de rechazo al $5\%$. El valor observado $T=2$ queda entre los dos umbrales."}
:::

:::osservazione
Las alternativas unilaterales se tratan como en el capítulo 11. Para la alternativa unilateral izquierda $H_1\colon\beta<\beta_0$ (alternativa inferior) se rechaza la hipótesis nula si $T\le t_{n-2,\gamma}$. Para la alternativa unilateral derecha $H_1\colon\beta>\beta_0$ (alternativa superior) se rechaza si $T\ge t_{n-2,1-\gamma}$.

Del mismo modo, como en el capítulo 10, el límite superior de confianza de nivel $1-\gamma$ para $\beta$ es $b+t_{n-2,1-\gamma}SE(b)$ y el límite inferior es $b-t_{n-2,1-\gamma}SE(b)$. En el ejemplo, con $t_{9;0{,}95}\approx1{,}833$, el límite superior al $95\%$ es $1{,}8+1{,}833\cdot0{,}3\approx2{,}35$.

En el ejemplo con $T=2$ y $9$ grados de libertad, el valor $p$ bilateral es aproximadamente $0{,}077$, mientras que el de la alternativa derecha es aproximadamente $0{,}038$, la mitad. Al nivel del $5\%$, el contraste unilateral derecho permite rechazar $H_0$ porque $0{,}038<0{,}05$, mientras que el contraste bilateral no permite rechazarla porque $0{,}077>0{,}05$. La diferencia se debe a que el contraste bilateral también considera como evidencia contra $H_0$ las desviaciones de la misma magnitud en sentido contrario. La dirección de la alternativa forma parte de la pregunta y se fija antes de observar el signo de la estimación.
:::

## Respuesta media y predicción individual

:::teorema{#previsione titolo="Intervalos para la respuesta media y para una nueva observación"}
En el taller se quiere saber, para piezas de espesor $x_0=4\,\mathrm{mm}$, cuál es el tiempo medio de corte y en qué intervalo se situará el tiempo de la próxima pieza de ese espesor. Ambas estimaciones parten del valor ajustado de $1{,}3+0{,}9\cdot4=4{,}9$ segundos, pero el segundo intervalo es más amplio porque el tiempo de una pieza individual varía en torno a la media.

Supongamos que se cumple el modelo normal con errores independientes, varianza común, $n>2$ y $S_{xx}>0$. Para una abscisa fija $x_0$, el valor ajustado es $\hat y_0=a+bx_0$. Denotamos por $h_0$ el término
$$
h_0=\frac1n+\frac{(x_0-\bar x)^2}{S_{xx}},
$$
que alcanza su valor mínimo, $\dfrac1n$, para $x_0=\bar x$ y crece con la distancia de $x_0$ a la media de las abscisas. El intervalo con nivel de confianza $1-\gamma$ para la **respuesta media** $\alpha+\beta x_0$ es
$$
\hat y_0\pm t_{n-2,1-\frac{\gamma}{2}}s_e\sqrt{h_0}.
$$
Para predecir una nueva observación $Y_0$, independiente de la muestra y con la misma varianza que los errores, el **intervalo de predicción** de nivel $1-\gamma$ es
$$
\hat y_0\pm t_{n-2,1-\frac{\gamma}{2}}s_e\sqrt{1+h_0}.
$$
El centro es el mismo porque el nuevo error tiene media cero. El margen de predicción es más amplio porque incluye también la varianza del error de esa observación individual, representada por el sumando $1$ bajo la raíz.

Si $x_0$ está fuera del intervalo de las abscisas observadas, el uso de la recta se llama **extrapolación**. En ese caso, los datos no indican si la relación sigue siendo lineal hasta $x_0$, por lo que los intervalos solo son válidos si la recta sigue siendo válida hasta ese punto.
:::

:::osservazione
Como $a=\bar y-b\bar x$, la estimación de la respuesta media se puede escribir como $\hat y_0=\bar y+b(x_0-\bar x)$. En el modelo, donde $\bar Y$ es la media de las respuestas aleatorias, los errores aparecen en $\bar Y$ con coeficientes $\dfrac1n$ y en $B$ con coeficientes $\dfrac{x_i-\bar x}{S_{xx}}$. La covarianza estudiada en el capítulo 7 es lineal en cada variable. Dos errores distintos son independientes y, por tanto, tienen covarianza nula, mientras que cada error tiene varianza $\sigma^2$. Por tanto,
$$
\operatorname{Cov}(\bar Y,B)=\sigma^2\sum_i\frac1n\cdot\frac{x_i-\bar x}{S_{xx}}=\frac{\sigma^2}{nS_{xx}}\sum_i(x_i-\bar x)=0.
$$
Por la fórmula de la varianza de una combinación lineal, si la covarianza es nula las varianzas se suman y se obtiene
$$
\operatorname{Var}\big(\bar Y+B(x_0-\bar x)\big)=\frac{\sigma^2}{n}+(x_0-\bar x)^2\frac{\sigma^2}{S_{xx}}=\sigma^2h_0.
$$
Para la nueva respuesta se considera la diferencia $Y_0-\hat Y_0$. El error de $Y_0$ tiene varianza $\sigma^2$ y es independiente de la muestra, por lo que la varianza de la diferencia es $\sigma^2+\sigma^2h_0=\sigma^2(1+h_0)$. Al sustituir $\sigma$ por $s_e$ y el cuantil normal por el de Student se obtienen los dos intervalos. El margen para la media es mínimo en $x_0=\bar x$, donde se anula la contribución de la pendiente $(x_0-\bar x)^2\dfrac{\sigma^2}{S_{xx}}$.
:::

:::esempio{titolo="Banda para la respuesta media de los cinco datos"}
Para los cinco datos con $\hat y(x)=1{,}3+0{,}9x$ se tiene $SSE=1{,}9$, por lo que
$$
s_e^2=\frac{1{,}9}{5-2}=\frac{19}{30},\qquad s_e\approx0{,}796.
$$
Con $t_{3;0{,}975}\approx3{,}182$, el margen al $95\%$ para la respuesta media en la abscisa $x_0$ es
$$
3{,}182\cdot0{,}796\sqrt{\frac15+\frac{(x_0-3)^2}{10}}.
$$
En $x_0=3$, el término bajo la raíz vale $\dfrac15$ y el margen es aproximadamente $1{,}13$. En $x_0=0$ y en $x_0=6$, el término vale $\dfrac15+\dfrac{9}{10}=\dfrac{11}{10}$, por lo que el margen aumenta hasta aproximadamente $2{,}66$. Al variar $x_0$, los extremos de los intervalos dibujan dos ramas de hipérbola que están más cerca entre sí en el centro de los datos.

::grafico{f="1.3+0.9*x" area="1.3+0.9*x+2.5323*sqrt(0.2+(x-3)^2/10);1.3+0.9*x-2.5323*sqrt(0.2+(x-3)^2/10);0;6" punti="1,2;2,3;3,5;4,4;5,6" segmenti="3,0,3,4" xmin=-0.4 xmax=6.4 ymin=-1.8 ymax=10 legenda="\hat y=1{,}3+0{,}9x" titolo="Banda de confianza al $95\%$ para la respuesta media. La amplitud es mínima en la abscisa media $\bar x=3$."}
:::

:::esempio{titolo="Dos márgenes para el mismo valor de x"}
Sean $n=16$, $s_e=2$ y $\hat y(\bar x)=20$. Para $x_0=\bar x$ se tiene $h_0=\dfrac1{16}$. Los errores estándar estimados son, por tanto,
$$
\begin{aligned}
SE_{\mathrm{media}}&=2\sqrt{\frac1{16}}=\frac12,\\[6pt]
SE_{\mathrm{pred}}&=2\sqrt{1+\frac1{16}}=\frac{\sqrt{17}}2.
\end{aligned}
$$
Al $95\%$ se multiplican ambos por $t_{14;0{,}975}\approx2{,}145$, con $16-2=14$ grados de libertad. El primer margen es aproximadamente $1{,}073$ y el segundo, aproximadamente $4{,}422$. Así, la media se estima con un margen de alrededor de $1$, mientras que una nueva respuesta individual requiere un margen unas cuatro veces mayor.

::grafico{assi=0 xmin=14 xmax=26 ymin=0 ymax=3 linee="18.927,2 21.073,2;15.578,1 24.422,1" punti="18.927,2;21.073,2;15.578,1;24.422,1;20,2;20,1" segmenti="20,0.7,20,2.3" etichette="18.4,2.3,M;15.3,1.3,P;20.1,2.5,20" titolo="Intervalos al 95% en la misma abscisa. M corresponde a la respuesta media y P a la predicción individual. La vertical discontinua indica el centro común 20."}
:::

:::attenzione
El nivel de confianza es la frecuencia con la que el procedimiento cubre el valor buscado al repetir el muestreo en las mismas condiciones. Para la respuesta media, el valor que debe cubrirse es el parámetro fijo $\alpha+\beta x_0$. Para la predicción, en cada repetición se añade una nueva respuesta aleatoria independiente. El intervalo para la media es demasiado estrecho para una respuesta individual. En el ejemplo anterior, si la desviación típica de los errores fuera exactamente $2$ y la media fuera exactamente $20$, una nueva respuesta quedaría fuera de $20\pm1{,}073$ con una probabilidad de alrededor del $0{,}59$, muy superior al $5\%$ indicado.
:::

## Diagnóstico y limitaciones del modelo

:::definizione{#diagnostica titolo="Diagrama de residuos"}
El modelo lineal supone que la respuesta media sigue una recta y que los errores tienen varianza constante y son independientes. Los residuos permiten comprobar estas hipótesis tras ajustar la recta a los datos. En el **diagrama de residuos** se representa en el eje de ordenadas el residuo $e_i$ y en el de abscisas, $x_i$ o el valor ajustado $\hat y_i$. Si se cumplen las hipótesis, los puntos forman una banda horizontal de altura constante en torno a cero, sin un patrón definido. Hay tres patrones que indican un problema.

- Los residuos positivos en los extremos y negativos en el centro, o a la inversa, indican que la respuesta media sigue una curva y que queda una variación sistemática tras ajustar la recta.
- Una banda cuya amplitud vertical aumenta de izquierda a derecha indica que la varianza de los errores crece con $x$.
- Si las observaciones siguen un orden temporal, se representan también los residuos según ese orden. Las secuencias largas del mismo signo, por ejemplo, seis residuos positivos seguidos y luego seis negativos, indican que a un error grande tiende a seguirle otro del mismo signo y, por tanto, que los errores no son independientes.
:::

:::esempio{titolo="Los residuos pueden sumar cero y seguir un patrón curvo"}
En las abscisas $1,2,3,4,5$ se observan los residuos $2,-1,-2,-1,2$. La suma es $2-1-2-1+2=0$ y la suma ponderada por las abscisas también es $2-2-6-4+10=0$. Por tanto, se cumplen las ecuaciones normales. Sin embargo, el diagrama muestra residuos positivos en los extremos y negativos en el centro. Este patrón indica que la respuesta media sigue una curva convexa, como una parábola abierta hacia arriba, que la recta solo aproxima en parte.

::grafico{f="0" xmin=-0.4 xmax=6 ymin=-2.8 ymax=2.8 nomi="x,e" punti="1,2;2,-1;3,-2;4,-1;5,2" legenda="e=0" titolo="Residuos por encima de cero en los extremos y por debajo de cero en el centro"}
:::

:::definizione{#leva titolo="Apalancamiento e influencia"}
En el modelo con ordenada en el origen, el **apalancamiento** de la observación $i$ es
$$
h_i=\frac1n+\frac{(x_i-\bar x)^2}{S_{xx}}.
$$
El valor $h_i$ coincide con el término $h_0$ de los intervalos para la respuesta media calculado en $x_0=x_i$ y solo depende de la distancia horizontal entre la abscisa y el centro de los datos. Para los cinco datos, con $\bar x=3$ y $S_{xx}=10$, los valores de apalancamiento son $0{,}6$, $0{,}3$, $0{,}2$, $0{,}3$, $0{,}6$. El apalancamiento de las abscisas extremas es el triple del de la abscisa central.

El apalancamiento mide en qué medida el valor ajustado en $x_i$ sigue a la ordenada $y_i$. Si solo cambia la ordenada $y_i$ en una cantidad $\Delta$, el valor ajustado $\hat y_i$ cambia en $h_i\Delta$. Con un apalancamiento de $0{,}6$, aumentar en $1$ el dato de la abscisa $5$ aumenta en $0{,}6$ su valor ajustado. Con un apalancamiento de $0{,}2$, en la abscisa $3$, solo lo aumenta en $0{,}2$.

Una observación es **influyente** si al eliminarla cambia mucho la recta ajustada, como en el ejemplo siguiente. Un apalancamiento alto puede dar lugar a una gran influencia, sobre todo cuando el punto se aparta de la tendencia de los demás datos. En cambio, si el punto extremo está exactamente en la recta determinada por los demás puntos, añadirlo no modifica el ajuste. Los pares $(1,2)$, $(2,3)$, $(3,4)$, $(4,5)$ y $(10,11)$ están todos en la recta $y=1+x$, que sigue siendo la recta de mínimos cuadrados.
:::

:::esempio{titolo="Un punto con apalancamiento alto y una ordenada que se aparta de la tendencia"}
Los pares $(1,2)$, $(2,3)$, $(3,4)$ y $(4,5)$ están en la recta $y=1+x$, de pendiente $1$. Se añade el punto $(10,4)$, aunque la recta inicial predice $11$ en esa abscisa. Con los cinco pares se tiene $\bar x=\dfrac{20}{5}=4$ y $\bar y=\dfrac{18}{5}$. Además, $\sum_i x_i^2=1+4+9+16+100=130$ y $\sum_i x_iy_i=2+6+12+20+40=80$, por lo que las sumas centradas valen
$$
\begin{aligned}
S_{xx}&=130-5\cdot4^2=50,\\[6pt]
S_{xy}&=80-5\cdot4\cdot\frac{18}{5}=8,
\end{aligned}
$$
y la nueva pendiente es $b=\dfrac{8}{50}=0{,}16$. El apalancamiento del punto añadido es
$$
h=\frac15+\frac{(10-4)^2}{50}=\frac{23}{25}=0{,}92.
$$
Por tanto, una variación de $\Delta$ en la ordenada del punto añadido desplaza su valor ajustado en $0{,}92\,\Delta$. La recta pasa casi por ese punto. El valor ajustado en $x=10$ es $2{,}96+0{,}16\cdot10=4{,}56$ y dista $0{,}56$ del dato. La mera presencia de este punto reduce la pendiente de $1$ a $0{,}16$.

::grafico{f="1+x;2.96+0.16*x" xmin=-0.5 xmax=11 ymin=-0.5 ymax=12.5 punti="1,2;2,3;3,4;4,5;10,4" segmenti="10,4,10,11" legenda="y=1+x;\hat y=2{,}96+0{,}16x" titolo="El punto $(10,4)$ tiene un apalancamiento de $0{,}92$. La recta inicial dista $7$ del punto y la recta recalculada, representada con una línea discontinua, solo $0{,}56$."}
:::

:::osservazione
La suma de los valores de apalancamiento es $2$. En efecto, hay tantos términos constantes $\dfrac1n$ como observaciones, es decir, $n$, y suman $1$, mientras que los numeradores $(x_i-\bar x)^2$ suman $S_{xx}$, por lo que los segundos sumandos suman $\dfrac{S_{xx}}{S_{xx}}=1$. Para los cinco datos se tiene $0{,}6+0{,}3+0{,}2+0{,}3+0{,}6=2$. El apalancamiento medio es, por tanto, $\dfrac2n$.

La propiedad $\Delta\hat y_i=h_i\Delta$ se deduce de la expresión $\hat y_i=\bar y+b(x_i-\bar x)$. Una variación de $\Delta$ en $y_i$ aumenta $\bar y$ en $\dfrac{\Delta}{n}$ y aumenta $S_{xy}$ en $(x_i-\bar x)\Delta$, de modo que modifica $b$ en $\dfrac{(x_i-\bar x)\Delta}{S_{xx}}$. La variación total de $\hat y_i$ es, por tanto,
$$
\frac{\Delta}{n}+\frac{(x_i-\bar x)\Delta}{S_{xx}}(x_i-\bar x)=h_i\Delta.
$$
:::

:::attenzione
Un valor alto de $R^2$ indica que la recta está cerca de los datos observados, pero no aporta información sobre la relación fuera del intervalo de abscisas observadas. La extrapolación requiere, además, que la relación lineal siga siendo válida fuera del intervalo de abscisas de la muestra. Por ejemplo, una recta $\hat y=500-6x$ que describe bien la demanda diaria de un servicio para precios $x$ entre $10$ y $20$ euros, con valores entre $440$ y $380$, da para un precio de $100$ euros una demanda de $500-600=-100$, que es imposible. Los intervalos del teorema sobre la respuesta media solo miden la incertidumbre debida a la muestra, bajo el supuesto de que el modelo lineal sea válido también en la nueva abscisa.

La interpretación causal, es decir, la afirmación de que al cambiar $x$ cambia $y$, también requiere información adicional. En los datos observacionales, quien recoge los datos registra el valor de $x$ tal como se presenta, sin fijarlo de antemano como se hizo con el espesor de las piezas. En los viajes de una empresa de transporte, por ejemplo, la duración del viaje y el consumo de combustible aumentan juntos porque ambos dependen de la distancia recorrida. La correlación entre la duración y el consumo por sí sola deja abierta la cuestión del papel de esa tercera variable.
:::

## Correlación por rangos

:::definizione{#spearman titolo="Coeficiente de Spearman"}
El **rango** de un valor es su posición al ordenar de menor a mayor los valores de la misma variable. Para los valores $7$, $3$, $9$, los rangos son $2$, $1$, $3$. Cuando varios valores son iguales, es decir, cuando hay empates, se asigna a cada uno la media de las posiciones que ocupan. Para $3$, $5$, $5$, $8$, los dos valores $5$ ocupan las posiciones $2$ y $3$ y ambos reciben el rango $\dfrac{2+3}{2}=2{,}5$.

El **coeficiente de Spearman** $r_S$ es la correlación de Pearson calculada a partir de los rangos de las dos variables, manteniendo cada par. El coeficiente está definido cuando ambos conjuntos de rangos tienen varianza positiva, es decir, cuando ni las abscisas ni las ordenadas son todas iguales. Vale $1$ cuando las dos variables están ordenadas del mismo modo y $-1$ cuando el orden de una es el inverso del de la otra. El coeficiente mide, por tanto, la concordancia entre las dos ordenaciones, incluso cuando la relación es curvilínea. Para $(1,1)$, $(2,4)$, $(3,9)$, la correlación de Pearson vale aproximadamente $0{,}990$, mientras que $r_S=1$. Como solo utiliza el orden, también se aplica a los datos ordinales del capítulo 1, como las valoraciones insuficiente, adecuado y excelente, codificadas con los rangos $1$, $2$, $3$.
:::

:::esempio{titolo="Rangos con un empate"}
Para $x=(10,20,20,40)$, los rangos son $(1;\,2{,}5;\,2{,}5;\,4)$ porque los dos valores centrales comparten el segundo y el tercer puesto. Para $y=(8,4,6,2)$, los rangos son $(4,2,3,1)$. Las medias de ambos conjuntos de rangos son iguales a $2{,}5$. Las desviaciones de los rangos respecto de su media son $(-1{,}5;\,0;\,0;\,1{,}5)$ para $x$ y $(1{,}5;\,-0{,}5;\,0{,}5;\,-1{,}5)$ para $y$. Las sumas de cuadrados centradas valen $2{,}25+0+0+2{,}25=4{,}5$ y $2{,}25+0{,}25+0{,}25+2{,}25=5$ y la suma de productos centrados es $-2{,}25+0+0-2{,}25=-4{,}5$. Por tanto,
$$
r_S=\frac{-4{,}5}{\sqrt{4{,}5\cdot 5}}=-\sqrt{0{,}9}\approx-0{,}949.
$$
El valor está cerca de $-1$ porque a rangos crecientes de $x$ les corresponden en su mayoría rangos decrecientes de $y$.
:::

:::osservazione
Una transformación estrictamente creciente, como el logaritmo de tiempos positivos, conserva el orden y los posibles empates, por lo que no modifica los rangos ni el coeficiente de Spearman. En cambio, la correlación de Pearson puede cambiar porque cambian las distancias entre los valores. Para los tiempos $1$, $10$, $100$ asociados a las respuestas $1$, $2$, $3$, la correlación de Pearson vale aproximadamente $0{,}904$. Al tomar los logaritmos de los tiempos en base $10$, que son $0$, $1$, $2$, los puntos están en una recta y la correlación vale $1$. El coeficiente de Spearman vale $1$ en ambos casos. Una transformación estrictamente decreciente aplicada a una sola de las dos variables invierte el orden y, por tanto, cambia el signo del coeficiente de Spearman.
:::
