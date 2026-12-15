---
titolo: "Estadística descriptiva y datos de dos variables"
sommario: "Desde las tablas de frecuencias hasta la regresión, con ejemplos resueltos de interpretación, comparación y predicción."
---

## Datos, frecuencias y porcentajes

:::definizione{#frequenze titolo="Frecuencia absoluta y relativa"}
En una encuesta, cada fila representa una **unidad estadística**, por ejemplo, un estudiante, y cada columna recoge una característica. El medio de transporte es un dato cualitativo. El número de viajes es un dato cuantitativo discreto porque se cuenta, mientras que la duración es un dato cuantitativo continuo porque se mide.

Para un valor o una categoría, la **frecuencia absoluta** $n_i$ cuenta cuántas observaciones pertenecen a la categoría $i$. Si cada observación pertenece a una única categoría y las categorías abarcan todos los datos, la suma de las frecuencias absolutas es el número total de observaciones $N$. Para $N>0$ se obtienen la frecuencia relativa $f_i$ y la frecuencia porcentual $p_i$.
$$
f_i=\frac{n_i}{N},\qquad p_i=100f_i\,\%,\qquad \sum_i f_i=1.
$$
El total que aparece en el denominador es el número de observaciones que recoge la tabla. Si los porcentajes se redondean, su suma puede diferir ligeramente de $100\,\%$.
:::

:::esempio{titolo="Comparación de grupos de distinto tamaño"}
Llegan en bicicleta $8$ estudiantes de un total de $20$ en la clase A y $9$ de un total de $30$ en la clase B. Para saber en qué clase está más extendido el uso de la bicicleta comparamos las dos proporciones.
$$
\begin{aligned}
f_A&=\frac{8}{20}=\frac25=0{,}40,\\[4pt]
f_B&=\frac{9}{30}=\frac3{10}=0{,}30.
\end{aligned}
$$
En la clase B hay un ciclista más, mientras que en la clase A el porcentaje de ciclistas es $10$ puntos porcentuales mayor. Entre las dos clases hay $17$ ciclistas de un total de $50$ estudiantes, de modo que la proporción global es $34\,\%$. El denominador conjunto tiene en cuenta la diferencia de tamaño entre las clases.
:::

:::definizione{#cumulata titolo="Frecuencias acumuladas"}
Si la variable toma los valores ordenados $v_1<\cdots<v_k$, la **frecuencia acumulada** en $v_i$ cuenta las observaciones cuyo valor es menor o igual que $v_i$. Se obtiene sumando las frecuencias desde la primera fila hasta la fila de $v_i$, incluida. Al dividir por $N$ se obtiene la proporción de observaciones que no superan el umbral.
:::

:::esempio{titolo="Cómo interpretar un umbral en la tabla"}
La tabla resume el número de faltas de asistencia de $20$ estudiantes en un mes.

| Faltas | Frecuencia absoluta | Frecuencia acumulada |
| --- | --- | --- |
| $0$ | $5$ | $5$ |
| $1$ | $8$ | $13$ |
| $2$ | $4$ | $17$ |
| $3$ | $3$ | $20$ |

Hay $13$ estudiantes con una falta como máximo, por lo que la proporción correspondiente es $\dfrac{13}{20}=65\,\%$. Como quienes tienen más de una falta forman el grupo complementario, el número de estudiantes con dos o tres faltas es $20-13=7$.
:::

:::esempio{titolo="Frecuencias acumuladas en una gráfica escalonada"}
En la tabla de faltas, a un umbral comprendido entre $1$ y $2$ le corresponde la misma frecuencia acumulada que al umbral $1$. En efecto, la observación siguiente corresponde a dos faltas y solo se cuenta al llegar a $2$. En ese punto la gráfica pasa de $13$ a $17$, por lo que la magnitud del salto, $4$, da la frecuencia absoluta de dos faltas. En el umbral $3$ la gráfica llega a $20$ y a partir de ahí se mantiene constante porque ya se ha contado a todos los estudiantes. Así, para una variable discreta, los saltos indican las frecuencias y los tramos horizontales indican los umbrales entre los que no se incorpora ninguna observación nueva.

::grafico{xmin=-0.7 xmax=4.05 ymin=-1.1 ymax=22.4 nomi="x,F" linee="-0.7,0 0,0;0,5 1,5;1,13 2,13;2,17 3,17;3,20 3.89,20" punti="0,0,vuoto;0,5,pieno;1,5,vuoto;1,13,pieno;2,13,vuoto;2,17,pieno;3,17,vuoto;3,20,pieno" etichette="1.44,14.4,13;2.48,18.35,17" titolo="En $x=2$ se incluye el grupo con dos faltas y la frecuencia acumulada sube de $13$ a $17$."}

:::

## Gráficos para valores e intervalos

:::osservazione{#grafici titolo="Barras para categorías y valores discretos"}
Un **diagrama de barras** asigna una barra a cada categoría o valor discreto. Las barras están separadas porque las distintas categorías ocupan posiciones diferentes. Si la variable es cualitativa y carece de un orden natural, se pueden reordenar las barras manteniendo la correspondencia entre las etiquetas y las frecuencias.

El diagrama representa las faltas registradas en la tabla. Al comparar las alturas de las barras se identifica el número de faltas más frecuente. En este caso, la barra más alta corresponde a una falta.

::grafico{xmin=-0.6 xmax=3.8 ymin=-0.7 ymax=9.4 nomi="x,estudiantes" poligoni="-0.24,0 0.24,0 0.24,5 -0.24,5;0.76,0 1.24,0 1.24,8 0.76,8;1.76,0 2.24,0 2.24,4 1.76,4;2.76,0 3.24,0 3.24,3 2.76,3" titolo="En el eje horizontal se lee el número de faltas. A una sola falta le corresponden $8$ estudiantes."}

:::

:::definizione{#istogramma titolo="Histograma y densidad de frecuencia"}
Cuando las medidas se agrupan en clases de amplitud $w_i>0$, el rectángulo de cada clase ocupa todo el intervalo horizontal correspondiente. El **área** es proporcional a la fracción de datos que pertenece a la clase. Si queremos que las áreas sean iguales a las frecuencias absolutas $n_i$, la altura debe ser la **densidad de frecuencia** $d_i$.
$$
d_i=\frac{n_i}{w_i},\qquad w_i d_i=n_i.
$$
También podemos usar las frecuencias relativas en lugar de las absolutas. En ese caso el área total es $1$. El convenio $[a,b)$ asigna una medida igual a $b$ al intervalo siguiente, de modo que cada medida se cuenta una sola vez.
:::

:::esempio{titolo="Clases de distinta amplitud"}
Al agrupar las paradas por su duración, se registran $12$ paradas en $[0,4)$ y $18$ paradas en $[4,13)$. La amplitud de la primera clase es de $4$ minutos y la de la segunda es de $9$.
$$
\begin{aligned}
d_1&=\frac{12}{4}=3,\\[4pt]
d_2&=\frac{18}{9}=2.
\end{aligned}
$$
El rectángulo de la primera clase es más alto porque hay más paradas por cada minuto de amplitud. El de la segunda tiene mayor área porque su mayor amplitud compensa la menor densidad y el área representa $18$ paradas.

::grafico{xmin=-1 xmax=15 ymin=-0.35 ymax=4 nomi="min,densidad" poligoni="0,0 4,0 4,3 0,3;4,0 13,0 13,2 4,2" etichette="1.4,1.3,12;8,1.1,18;4,0.23,4" titolo="Las frecuencias $12$ y $18$ se obtienen a partir de las áreas. El límite entre las clases está en $4$ minutos."}

:::

## Media y ponderaciones

:::definizione{#media titolo="Media aritmética y media con frecuencias"}
La **media aritmética** es el valor que se obtendría al repartir la suma de los datos en $N$ partes iguales. Para las observaciones numéricas $x_1,\ldots,x_N$ con $N>0$ se cumple que
$$
\bar x=\frac{x_1+\cdots+x_N}{N}.
$$
Si la tabla recoge una sola vez cada valor distinto $v_i$ con su frecuencia $n_i$, el valor $v_i$ aporta $n_i v_i$ a la suma. Por tanto,
$$
\bar x=\frac{\sum_i n_i v_i}{\sum_i n_i}.
$$
La misma idea permite combinar dos grupos a partir de sus medias. La media de cada grupo debe multiplicarse por el tamaño del grupo porque ese producto permite recuperar la suma de sus observaciones.
:::

:::esempio{titolo="Media global de dos grupos"}
Un grupo de $10$ estudiantes obtiene una media de $8$ puntos y otro de $20$ estudiantes obtiene una media de $6$ puntos. Recuperamos los totales antes de dividir.
$$
\begin{aligned}
S&=10\cdot 8+20\cdot 6=200,\\[4pt]
\bar x&=\frac{200}{30}=\frac{20}{3}.
\end{aligned}
$$
La media global está más cerca de $6$ porque el segundo grupo tiene el doble de estudiantes. Si los dos grupos tuvieran el mismo tamaño, las dos medias contribuirían por igual.
:::

:::attenzione
Si una tabla solo recoge intervalos de valores, se desconocen los datos concretos de cada clase. Utilizar el punto medio de cada clase, llamado marca de clase, en lugar de cada uno de sus datos proporciona una **estimación**. Por ejemplo, dos medidas en $[0,10)$ podrían ser $1$ y $3$ o bien $7$ y $9$. El punto medio es $5$, mientras que las dos medias reales son $2$ y $8$.
:::

::::teorema{#bilancio-media titolo="Las desviaciones respecto de la media suman cero"}
Para las observaciones $x_1,\ldots,x_N$ con $N>0$, la media es el único número $m$ que hace que la suma de las desviaciones con signo $\sum_i(x_i-m)$ sea cero. Podemos utilizar esta propiedad para comprobar el cálculo de la media o hallar una observación que falta si conocemos la media.

:::dimostrazione
Al sumar las desviaciones restamos $m$ una vez por cada observación, por lo que
$$
\sum_i(x_i-m)=\sum_i x_i-Nm=N(\bar x-m).
$$
Como $N>0$, el producto es cero precisamente para $m=\bar x$.
:::
::::

:::esempio{titolo="La media como punto de equilibrio"}
Para los datos $2,3,7$ la media es $4$ porque las desviaciones $-2,-1,3$ suman cero. La observación $7$ compensa las dos observaciones inferiores a la media, aunque en el lado derecho haya un solo dato. En cambio, la mediana es $3$, que ocupa la segunda posición y deja una observación a cada lado. Con tres datos, la media y la mediana coinciden cuando los extremos están a la misma distancia del dato central.

::grafico{xmin=-0.4 xmax=8.7 ymin=-0.4 ymax=3.5 nomi="x," punti="2,1;3,1;7,1" asintoti="x=4" segmenti="2,1.8,4,1.8;3,2.4,4,2.4;4,1.8,7,1.8" etichette="2.7,1.95,−2;3.22,2.56,−1;5.3,1.95,+3" titolo="Las distancias a la media suman cero si a cada una se le asigna el signo de la desviación correspondiente."}

:::

## Mediana, moda y cuartiles

:::definizione{#mediana titolo="Posición central y valor más frecuente"}
Para hallar la **mediana** de un conjunto de datos numéricos, primero los ordenamos. Si $N$ es impar, la mediana ocupa la posición $\dfrac{N+1}{2}$. Si $N$ es par, es la media de los valores que ocupan las posiciones $\dfrac N2$ y $\dfrac N2+1$. Al contar las posiciones se tienen en cuenta todas las observaciones, incluidas las repeticiones. La **moda** es cualquier valor o categoría cuya frecuencia sea máxima. Si dos valores tienen la misma frecuencia máxima, ambos son modas.
:::

:::esempio{titolo="Cómo hallar la mediana a partir de las frecuencias acumuladas"}
En una distribución de $12$ puntuaciones, los valores $4$, $6$ y $9$ tienen frecuencias $3$, $4$ y $5$, respectivamente. Las tres primeras posiciones corresponden a $4$. Desde la cuarta hasta la séptima posición, ambas incluidas, aparece $6$, de modo que tanto la sexta como la séptima observación valen $6$. La mediana es $6$. La moda es $9$ porque la frecuencia $5$ es la mayor, aunque más de la mitad de las observaciones tenga un valor menor o igual que $6$.
:::

:::definizione{#quartili titolo="Cuartiles e rango intercuartílico"}
Los **cuartiles** señalan posiciones en la serie ordenada. Cuando hay al menos dos observaciones, un convenio habitual en la escuela consiste en tomar $Q_1$ como la mediana de la mitad inferior y $Q_3$ como la mediana de la mitad superior, excluyendo el dato central de ambas mitades cuando $N$ es impar. La diferencia $Q_3-Q_1$ es el **rango intercuartílico**. Mide la distancia entre los dos cuartiles. Cuando los cuartiles dependen de posiciones interiores, modificar un extremo sin cambiar los datos de esas posiciones deja inalterado el rango intercuartílico.
:::

:::esempio{titolo="Un valor alejado aumenta la media"}
En los datos ordenados $2,3,4,5,6$, la mediana es $4$ y los cuartiles son $\dfrac52$ y $\dfrac{11}{2}$. Al sustituir $6$ por $36$, la mediana sigue siendo $4$ porque la posición central la ocupa el mismo dato. La suma aumenta en $30$, por lo que la media aumenta en $\dfrac{30}{5}=6$ y pasa de $4$ a $10$. La mediana describe el centro según la posición, mientras que la media tiene en cuenta también la distancia de los valores extremos.
:::

:::esempio{titolo="Cinco posiciones en un diagrama de caja y bigotes"}
Consideremos los datos ordenados $1,2,4,4,6,8,9,12$. La mediana es $\dfrac{4+6}{2}=5$. Con el convenio de las medianas de las dos mitades se obtiene $Q_1=\dfrac{2+4}{2}=3$ y $Q_3=\dfrac{8+9}{2}=\dfrac{17}{2}$. Representamos estas tres posiciones en un eje. En el diagrama de caja y bigotes más sencillo, los dos segmentos exteriores llegan hasta el mínimo $1$ y el máximo $12$. La anchura de la caja es $\dfrac{17}{2}-3=\dfrac{11}{2}$, es decir, el rango intercuartílico. La línea interior señala la mediana. En cambio, el rango total es $12-1=11$.

::grafico{xmin=-0.45 xmax=14 ymin=-0.5 ymax=2.7 nomi="x," poligoni="3,0.65 8.5,0.65 8.5,1.65 3,1.65" linee="1,1.15 3,1.15;8.5,1.15 12,1.15;1,0.88 1,1.43;12,0.88 12,1.43;5,0.65 5,1.65" etichette="2.8,1.96,Q₁;4.8,1.96,Me;8.3,1.96,Q₃" titolo="La caja se extiende de $3$ a $\dfrac{17}{2}$ y el segmento interior indica la mediana $5$."}

:::

:::attenzione
Cuando el número de datos es impar, algunos convenios incluyen el dato central en ambas mitades o interpolan entre posiciones adyacentes. Para $1,3,7,11,15$, si excluimos el $7$, obtenemos $Q_1=2$ y $Q_3=13$. Si lo incluimos, obtenemos $Q_1=3$ y $Q_3=11$. Por tanto, cambiar de convenio puede modificar también el rango intercuartílico. Cuando se especifica el método, se aplica de la misma forma a las dos mitades.
:::

## Dispersión y unidades de medida

:::definizione{#varianza titolo="Varianza descriptiva y desviación típica"}
Dos grupos pueden tener la misma media y diferir en la distancia de las observaciones al centro. La **desviación** respecto de la media es $x_i-\bar x$. Las desviaciones con signo suman cero, por lo que para medir la dispersión se calcula la media de sus cuadrados. Para describir las $N$ observaciones registradas se utiliza
$$
\sigma^2=\frac1N\sum_i(x_i-\bar x)^2,\qquad \sigma=\sqrt{\sigma^2}.
$$
Si tenemos una tabla de frecuencias, ponderamos cada cuadrado por la frecuencia $n_i$. Si las medidas están en centímetros, la varianza se expresa en centímetros cuadrados y la desviación típica en centímetros. El divisor $N$ se refiere aquí a la varianza descriptiva del conjunto observado.
:::

::::teorema{#formula-varianza titolo="Media de los cuadrados y cuadrado de la media"}
Para $N>0$ la varianza también se puede calcular mediante
$$
\sigma^2=\frac{1}{N}\sum_i x_i^2-\bar x^2.
$$
Esta fórmula resulta práctica cuando ya se conocen la suma de los valores y la de sus cuadrados.

:::dimostrazione
Desarrollamos el cuadrado de la desviación. Como $\sum_i x_i=N\bar x$, el término cruzado queda reducido a $-2\bar x^2$ tras dividir por $N$.
$$
\begin{aligned}
\sigma^2
&=\frac{\sum_i x_i^2}{N}
-\frac{2\bar x\sum_i x_i}{N}+\bar x^2\\[5pt]
&=\frac{\sum_i x_i^2}{N}-2\bar x^2+\bar x^2\\[5pt]
&=\frac{\sum_i x_i^2}{N}-\bar x^2 .
\end{aligned}
$$
:::
::::

:::esempio{titolo="Un mismo centro y distintas dispersiones"}
Los conjuntos de datos $2,4,6$ y $3,4,5$ tienen la misma media $4$. Los cuadrados de sus desviaciones son, respectivamente, $4,0,4$ y $1,0,1$, por lo que
$$
\sigma_A^2=\frac83,\qquad \sigma_B^2=\frac23.
$$
La varianza de A es cuatro veces la de B, pero el cociente entre las desviaciones típicas es $\sqrt{4}=2$. La raíz cuadrada devuelve la medida de la dispersión a la escala de los datos.
:::

## Cambios de unidad y transformaciones afines

::::teorema{#trasformazioni titolo="Efectos de una transformación afín"}
Si cada observación se transforma en $y_i=ax_i+b$, con $a,b\in\mathbb R$, entonces
$$
\bar y=a\bar x+b,\qquad \sigma_y^2=a^2\sigma_x^2,\qquad
\sigma_y=|a|\sigma_x.
$$
El término $b$ desplaza los datos y la media en la misma cantidad. El factor $a$ multiplica las desviaciones y su valor absoluto multiplica las distancias.

:::dimostrazione
Al sumar las $N$ relaciones $y_i=ax_i+b$ y dividir por $N$ se obtiene la fórmula de $\bar y$. Al restar esta media al dato $y_i$ se obtiene la nueva desviación.
$$
\begin{aligned}
y_i-\bar y
&=(ax_i+b)-(a\bar x+b)\\
&=a(x_i-\bar x).
\end{aligned}
$$
El cuadrado de la desviación contiene el factor $a^2$. Como este factor es común a todos los datos, se puede sacar fuera de la media. Por tanto, la desviación típica contiene el factor $\sqrt{a^2}=|a|$.
:::
::::

:::esempio{titolo="Conversión de metros a centímetros"}
Un conjunto de longitudes tiene media $2{,}4\,\mathrm{m}$ y desviación típica $0{,}15\,\mathrm{m}$. Los valores numéricos en centímetros se obtienen con $a=100$ y $b=0$. La nueva media es $240\,\mathrm{cm}$ y la desviación típica es $15\,\mathrm{cm}$. El valor numérico de la varianza pasa de $0{,}0225$ a $225$ porque su factor de conversión es $100^2$.
:::

## Pares de datos, covarianza y correlación

:::definizione{#covarianza titolo="Covarianza y diagrama de dispersión"}
Cuando se registran dos medidas para cada unidad, por ejemplo, las horas de entrenamiento y la distancia recorrida, las observaciones son **pares** $(x_i,y_i)$. En el diagrama de dispersión, cada par es un punto y las rectas $x=\bar x$ e $y=\bar y$ dividen el plano en cuatro regiones. El producto de las desviaciones es positivo donde ambos valores son mayores que sus respectivas medias o ambos son menores. En las otras dos regiones es negativo.

La **covarianza** es la media de estos productos. Su signo indica qué tipo de contribución predomina.
$$
\operatorname{cov}(x,y)
=\frac1N\sum_i (x_i-\bar x)(y_i-\bar y).
$$
Si $\sigma_x$ y $\sigma_y$ son positivas, la covarianza dividida por su producto es el **coeficiente de correlación lineal** $r$.
$$
r=\frac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y},
\qquad -1\le r\le 1.
$$
El denominador tiene la misma unidad que la covarianza, por lo que $r$ carece de unidades. Los valores de $|r|$ cercanos a $1$ indican que los puntos se aproximan a una relación lineal. Si todos los valores de una variable son iguales, el denominador es cero y $r$ no está definido.
:::

:::esempio{titolo="Signo de los productos de las desviaciones"}
Para los pares $(1,1)$, $(2,4)$ y $(3,4)$, las medias son $\bar x=2$ y $\bar y=3$. Los productos de las desviaciones son
$$
(1-2)(1-3)=2,\qquad
(2-2)(4-3)=0,\qquad
(3-2)(4-3)=1.
$$
La covarianza vale $\dfrac{2+0+1}{3}=1$. El primer punto y el tercero contribuyen positivamente porque en cada uno las desviaciones tienen el mismo signo. En el segundo punto la desviación horizontal es cero, por lo que la contribución es nula.

::grafico{xmin=-0.4 xmax=4.4 ymin=-0.4 ymax=5.3 punti="1,1;2,4;3,4" asintoti="x=2;y=3" titolo="Las rectas discontinuas pasan por las medias de las dos variables."}

:::

::::teorema{#limiti-correlazione titolo="Por qué la correlación está comprendida entre −1 y 1"}
Las cantidades $u_i=\dfrac{x_i-\bar x}{\sigma_x}$ y $v_i=\dfrac{y_i-\bar y}{\sigma_y}$ miden las desviaciones en unidades de desviación típica. Por definición, tanto la media de los cuadrados de $u_i$ como la de los cuadrados de $v_i$ valen $1$. La media de los productos $u_iv_i$ es $r$.

:::dimostrazione
La media de los cuadrados de $u_i-v_i$ es $2-2r$, mientras que la de los cuadrados de $u_i+v_i$ es $2+2r$. Ambas medias son no negativas, por lo que $r\le1$ y $r\ge-1$. Si $r=1$, la primera media vale cero y, por tanto, $u_i=v_i$ para todo $i$. Si $r=-1$, la segunda vale cero y $u_i=-v_i$. En ambos casos, los puntos que representan los pares están exactamente sobre una recta.
:::
::::

:::attenzione
Una correlación nula se refiere a la componente lineal de la relación. En los pares $(-2,4)$, $(-1,1)$, $(0,0)$, $(1,1)$ y $(2,4)$ se cumple siempre $y=x^2$. La media de $x$ es cero y las contribuciones a la covarianza de los puntos con abscisas opuestas se compensan, por lo que $r=0$.

::grafico{xmin=-2.6 xmax=2.7 ymin=-0.6 ymax=5.3 punti="-2,4;-1,1;0,0;1,1;2,4" titolo="Los puntos cumplen $y=x^2$ y tienen correlación lineal nula."}

:::

## Regresión lineal y residuos

::::teorema{#regressione titolo="Recta de regresión de y sobre x"}
La recta de regresión utiliza $x$ para predecir $y$. Para el par $(x_i,y_i)$, el valor predicho es $\hat y_i=mx_i+q$ y el **residuo** es $e_i=y_i-\hat y_i$. El criterio de mínimos cuadrados elige la recta que minimiza la suma $\sum_i e_i^2$. Si $\sigma_x^2>0$, los coeficientes son
$$
m=\frac{\operatorname{cov}(x,y)}{\sigma_x^2},\qquad
q=\bar y-m\bar x.
$$
La relación para $q$ implica que la recta pasa por el punto de las medias $(\bar x,\bar y)$.

:::dimostrazione
Fijada una pendiente $m$, buscamos el valor de $q$ que minimiza la suma de los cuadrados de las diferencias entre $y_i-mx_i$ y $q$. Esta suma es mínima cuando $q$ coincide con la media de los primeros valores, $\bar y-m\bar x$. En efecto, para unos números $u_i$ de media $\bar u$,
$$
\sum_i(u_i-q)^2=\sum_i(u_i-\bar u)^2+N(\bar u-q)^2 ,
$$
porque el término cruzado contiene $\sum_i(u_i-\bar u)=0$. Al sustituir $q=\bar y-m\bar x$, el residuo se convierte en $(y_i-\bar y)-m(x_i-\bar x)$. La media de su cuadrado es
$$
\sigma_y^2-2m\operatorname{cov}(x,y)+m^2\sigma_x^2 .
$$
Esta expresión representa una parábola en función de $m$ con coeficiente cuadrático positivo. La fórmula del vértice da la abscisa del mínimo $\dfrac{\operatorname{cov}(x,y)}{\sigma_x^2}$.
:::
::::

:::esempio{titolo="Una predicción y su residuo"}
Volvamos a los pares $(1,1)$, $(2,4)$ y $(3,4)$. Se cumple $\sigma_x^2=\dfrac{1+0+1}{3}=\dfrac23$ y $\operatorname{cov}(x,y)=1$. Los coeficientes y el residuo del punto central son
$$
\begin{aligned}
m&=\frac{1}{\dfrac23}=\frac32,\\[5pt]
q&=3-\frac32\cdot 2=0,\\[5pt]
e_2&=4-\frac32\cdot 2=1.
\end{aligned}
$$
Para $x=2$ la recta predice $3$, mientras que el valor observado es $4$. El residuo es positivo porque el punto se encuentra una unidad por encima de la recta.

::grafico{f="1.5*x" xmin=-0.4 xmax=4.4 ymin=-0.4 ymax=5.5 punti="1,1;2,4;3,4" segmenti="2,3,2,4" titolo="El segmento vertical en $x=2$ mide el residuo $e_2=1$."}

:::

## Interpretación del modelo

:::osservazione{#lettura titolo="Intervalo observado y factores comunes"}
Una predicción para una abscisa comprendida entre la menor y la mayor de las observadas es una **interpolación**. Una predicción fuera de ese intervalo es una **extrapolación**. En ambos casos se aplica la misma ecuación, pero para extrapolar hay que suponer que la relación observada se mantiene más allá de los datos disponibles.

La covarianza y la correlación son simétricas al intercambiar $x$ e $y$. La regresión de $y$ sobre $x$ minimiza la suma de los cuadrados de las desviaciones verticales. Al intercambiar las variables, la nueva regresión minimiza la suma de los cuadrados de las desviaciones medidas a lo largo del eje horizontal de la gráfica inicial.
:::

:::esempio{titolo="Predicción dentro y fuera del intervalo de los datos"}
En un experimento hipotético, el tiempo de calentamiento está comprendido entre $2$ y $8$ minutos. Un modelo lineal predice un aumento de la temperatura de $3\,\mathrm{^\circ C}$ por minuto. Aplicarlo a $5$ minutos es una interpolación. A $40$ minutos es una extrapolación, ya que el experimento termina a los $8$ minutos. Un límite físico o una regulación automática pueden modificar la pendiente más allá del tramo medido.
:::

:::esempio{titolo="Una nueva observación cambia la pendiente"}
Los puntos $(1,2)$, $(2,3)$ y $(3,4)$ están en la recta $y=x+1$, de modo que la regresión con los tres puntos tiene pendiente $1$. Añadimos el par $(8,0)$. Ahora la media de las abscisas es $\dfrac72$ y la de las ordenadas es $\dfrac94$. La media de los productos $x_iy_i$ vale $\dfrac{2+6+12+0}{4}=5$. Al desarrollar el producto de las desviaciones se obtiene que la covarianza es la media de los productos menos el producto de las medias.

$$
\begin{aligned}
\operatorname{cov}(x,y)
&=5-\frac72\cdot\frac94=-\frac{23}{8},\\[4pt]
\sigma_x^2&=\frac{1+4+9+64}{4}-\left(\frac72\right)^2=\frac{29}{4},\\[4pt]
m&=\frac{-\dfrac{23}{8}}{\dfrac{29}{4}}=-\frac{23}{58},\\[4pt]
q&=\frac94+\frac{23}{58}\cdot\frac72=\frac{211}{58}.
\end{aligned}
$$

La nueva pendiente es negativa. La abscisa $8$ está lejos del grupo inicial y su ordenada es baja, por lo que el producto de sus desviaciones es negativo y grande en valor absoluto. Antes de interpretar la pendiente, conviene comprobar si una sola observación ejerce una influencia marcada y averiguar cómo se ha medido.

::grafico{f="x+1;(-23*x+211)/58" xmin=-0.4 xmax=9 ymin=-0.55 ymax=6 punti="1,2;2,3;3,4;8,0,pieno,P" legenda="y=x+1;y=-\dfrac{23}{58}x+\dfrac{211}{58}" titolo="La recta continua se obtiene con los tres primeros puntos. La discontinua se obtiene al incluir también $P$ en el cálculo."}

:::

:::attenzione
Por sí sola, una asociación observada deja abierta la cuestión de la causalidad. Un quiosco puede vender más helados los días en que acude más gente a la piscina. Una temperatura más alta puede aumentar tanto el número de entradas como las ventas, por lo que las dos series pueden crecer a la vez sin que el número de entradas influya en las decisiones de compra. Para evaluar la asociación hay que conocer el contexto en el que se recogieron los datos.
:::

:::esempio{titolo="Residuos con un patrón reconocible"}
La recta de regresión para los puntos $(1,6)$, $(2,4)$, $(3,6)$ y $(4,12)$ es $\hat y=2x+2$. Los residuos correspondientes son $2,-2,-2,2$. Su suma es cero y la suma de los residuos ponderados por las abscisas es $1\cdot2+2(-2)+3(-2)+4\cdot2=0$. Las dos igualdades confirman el equilibrio vertical y el asociado a la pendiente. Sin embargo, en el gráfico de residuos, los dos extremos están por encima del nivel cero y los dos puntos centrales por debajo. Por tanto, el modelo subestima la respuesta en los extremos y la sobrestima en el centro. Un patrón de este tipo sugiere que conviene comprobar si un modelo curvilíneo describe mejor la relación.

::grafico{xmin=-0.5 xmax=5 ymin=-3.5 ymax=3.75 nomi="x,residuo" punti="1,2;2,-2;3,-2;4,2" segmenti="1,0,1,2;2,0,2,-2;3,0,3,-2;4,0,4,2" titolo="Los residuos positivos en ambos extremos y negativos en el centro se compensan, pero siguen un patrón regular."}

:::
