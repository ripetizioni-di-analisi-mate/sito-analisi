---
titolo: "Estadística descriptiva"
sommario: "De las frecuencias a la forma de la distribución de los datos. Media ponderada, mediana y cuartiles, desviaciones, varianza descriptiva y desviación típica."
---

## Qué nos dicen las observaciones

:::definizione{#dati titolo="Unidad, variable y grupo de referencia"}
La **estadística descriptiva** recoge datos y los resume mediante tablas, gráficos y unos pocos números llamados **parámetros estadísticos**.

Cada dato se refiere a una **unidad**, es decir, al objeto o a la persona que se observa, como un viaje de autobús, un estudiante o una prueba de laboratorio.

- La **población** es el conjunto de todas las unidades a las que se refiere el estudio, por ejemplo, todos los viajes de una línea de autobús durante un mes.
- Una **muestra** es una parte de la población, por ejemplo, veinte viajes elegidos en ese mes.

La **variable estadística** es la propiedad que se observa en cada unidad. Los valores que toma la variable se llaman **modalidades**.

- La variable es **cualitativa** si sus modalidades son categorías que se expresan con palabras, como la línea de autobús utilizada.
- Es **cuantitativa discreta** si sus modalidades son valores numéricos separados entre sí, como el número de paradas ($12$ o $13$, nunca $12{,}5$).
- Es **cuantitativa continua** si la medida puede tomar cualquier valor de un intervalo, como la duración del viaje (por ejemplo, $23{,}4$ minutos).

Se representa mediante $N$ el número de **observaciones**, es decir, de los datos que se están describiendo. Una misma unidad puede dar lugar a varias observaciones. Si se registra cinco veces el tiempo de viaje del mismo autobús, las cinco duraciones son cinco observaciones, por lo que $N=5$, aunque se hayan obtenido de un solo vehículo. Para comparar la puntualidad de dos líneas se especifican el periodo de recogida de datos, la unidad de medida, el horario previsto y el criterio de selección de los viajes, de manera que los datos de las dos líneas se recojan del mismo modo.
:::

:::osservazione
La media de los retrasos registrados a las ocho de la mañana, es decir, la suma de esos retrasos dividida entre el número de viajes, solo describe los viajes de las ocho. Para sacar conclusiones sobre todos los viajes del día, el estudio debe incluir también los demás horarios. Recoger más datos a las ocho solo aporta información más detallada sobre ese horario.
:::

## Frecuencias y grupos de distinto tamaño

:::definizione{#frequenze titolo="Recuentos y proporciones"}
La **frecuencia absoluta** $n_i$ de una modalidad es el número de observaciones que presentan esa modalidad. El subíndice $i$ permite distinguir las modalidades. Así, $n_1$ es el recuento de la primera modalidad, $n_2$ el de la segunda y así sucesivamente.

La **frecuencia relativa** $f_i$ se obtiene dividiendo la frecuencia absoluta entre el número total $N>0$ de observaciones
$$
f_i=\frac{n_i}{N}.
$$
Al multiplicar la frecuencia relativa por $100$ se obtiene la **frecuencia porcentual** $100f_i\,\%$. Si $6$ estudiantes de un total de $N=24$ van al colegio en bicicleta, la frecuencia absoluta es $6$, la frecuencia relativa es $\dfrac{6}{24}=\dfrac14=0{,}25$ y la frecuencia porcentual es $25\%$.

Las modalidades son **mutuamente excluyentes** si ninguna observación presenta dos modalidades a la vez y son **exhaustivas** si toda observación presenta alguna modalidad. En ese caso, cada observación se cuenta una sola vez, de lo que se deducen dos igualdades.

- La suma de las frecuencias absolutas es $N$.
- La suma de las frecuencias relativas es $\dfrac{N}{N}=1$, es decir, el $100\%$.

Si las modalidades son números ordenados de menor a mayor, la **frecuencia acumulada** de un valor es el número de observaciones menores o iguales que ese valor. Se obtiene sumando la frecuencia de ese valor y las frecuencias de todos los valores menores. Para los valores $1$, $2$, $5$ con frecuencias $1$, $4$, $1$, las frecuencias acumuladas son primero $1$, después $1+4=5$ y por último $5+1=6$.
:::

:::esempio{titolo="Mismo recuento, distinta proporción"}
En un laboratorio, cada persona realiza una prueba. Se cuentan las pruebas que hay que repetir en dos turnos disjuntos, es decir, sin personas en común. En el primer turno se repiten $8$ pruebas de $20$ y en el segundo, $8$ de $40$. Las frecuencias absolutas son iguales, mientras que las relativas son distintas, como muestra el cálculo
$$
\frac{8}{20}=\frac{40}{100}=40\%,\qquad \frac{8}{40}=\frac{20}{100}=20\%.
$$
El número de puestos que hay que preparar para quienes repiten la prueba depende del recuento, por lo que es ocho en ambos turnos. En cambio, para saber con qué frecuencia se repite la prueba en cada turno se utilizan las proporciones, porque cada una compara el recuento con el total de su propio turno. En el gráfico, la altura de la barra de cada turno indica su porcentaje.

::grafico{xmin=-0.35 xmax=3.3 ymin=0 ymax=50 nomi="s,p" poligoni="0.73,0 1.27,0 1.27,40 0.73,40;1.73,0 2.27,0 2.27,20 1.73,20" etichette="0.81,43,40%;1.81,23,20%" titolo="Para el turno $s$, la altura indica el porcentaje $p$ de pruebas repetidas sobre el total de ese turno"}

Para calcular la proporción de los dos turnos en conjunto se suman los recuentos por un lado y los totales por otro
$$
\frac{8+8}{20+40}=\frac{16}{60}=\frac4{15}\approx26{,}7\%.
$$
Cada uno de los dos turnos aporta ocho pruebas al numerador. En el denominador, el segundo turno aporta $40$ pruebas, el doble que el primero, por lo que la proporción global está más cerca del $20\%$ que del $40\%$. Por la misma razón, la proporción global es distinta de la media de las dos proporciones, que vale $\dfrac{40\%+20\%}{2}=30\%$.
:::

## Gráficos, escalas e histogramas

:::osservazione{#grafici titolo="Qué representan la altura y el área"}
En un **diagrama de barras**, cada modalidad tiene una barra separada de las demás. La altura de la barra representa el recuento o la proporción, según indique la etiqueta del eje vertical.

En un **diagrama de sectores**, también llamado gráfico circular, el círculo representa el total y cada modalidad ocupa una porción llamada **sector**. Una vuelta completa mide $360^\circ$, por lo que una modalidad con frecuencia relativa $f_i$ ocupa un ángulo de $360^\circ\cdot f_i$. Por ejemplo, una modalidad con el $25\%$ de las respuestas ocupa $360^\circ\cdot\dfrac14=90^\circ$.

Estos gráficos representan el reparto de un total cuando las modalidades son mutuamente excluyentes y abarcan todas las respuestas. En ese caso, las proporciones suman el $100\%$ y los ángulos de los sectores suman $360^\circ$.
:::

:::esempio{titolo="Diferencia entre las medidas y razón entre las alturas visibles"}
En una prueba de laboratorio, dos termómetros marcan $21$ y $24$ grados Celsius. La diferencia entre ambas medidas es de $24-21=3$ grados.

- En el primer gráfico, el eje vertical empieza en $0$. Las barras tienen alturas $21$ y $24$, y la segunda supera por poco a la primera.
- En el segundo gráfico, el eje vertical empieza en $20$, es decir, la **base** del gráfico es $20$. Las partes visibles de las barras tienen alturas $21-20=1$ y $24-20=4$, por lo que la altura visible de la segunda parece cuadruplicar la de la primera.

En ambos gráficos, las medidas difieren en $3$ grados. La razón aparente de $4$ se debe a que en el segundo dibujo se omiten los grados de $0$ a $20$. La razón entre las alturas visibles solo coincide con la razón entre estas medidas cuando el eje vertical empieza en $0$. Por tanto, para comparar dos valores en un gráfico hay que leer la escala y el valor en el que empieza el eje.

::grafico{xmin=-0.35 xmax=3.3 ymin=0 ymax=27 nomi="s,T" poligoni="0.72,0 1.28,0 1.28,21 0.72,21;1.72,0 2.28,0 2.28,24 1.72,24" etichette="0.91,22.1,21;1.91,25.1,24" titolo="Con base 0 se leen las medidas $T$ en grados Celsius de los dos instrumentos $s$"}

::grafico{xmin=-0.35 xmax=3.3 ymin=20 ymax=25.5 nomi="s,T" poligoni="0.72,20 1.28,20 1.28,21 0.72,21;1.72,20 2.28,20 2.28,24 1.72,24" etichette="0.91,21.38,21;1.91,24.38,24" titolo="La base en 20 amplifica visualmente la misma diferencia"}
:::

:::definizione{#istogrammi titolo="El área permite recuperar el recuento"}
Al agrupar medidas, como las duraciones, se forman intervalos llamados **clases**. Un **histograma** representa estas clases mediante rectángulos contiguos. La notación $[2,5)$ indica los valores desde $2$ incluido hasta $5$ excluido. El símbolo $[$ indica un extremo incluido en la clase y el símbolo $)$, un extremo excluido.

Cada clase forma la base de un rectángulo. La **amplitud** $h_i$ de la clase es la longitud de la base. Por ejemplo, la clase $[2,5)$ tiene amplitud $5-2=3$. Si la clase contiene $n_i$ datos, se toma como altura la **densidad de frecuencia**
$$
d_i=\frac{n_i}{h_i},
$$
es decir, el número de datos por unidad de amplitud. Con esta elección, el área del rectángulo, base por altura, es $h_i\cdot\dfrac{n_i}{h_i}=n_i$, el recuento de la clase. Si, en cambio, se toma como altura la **densidad de frecuencia relativa** $\dfrac{f_i}{h_i}$, el área es la frecuencia relativa $f_i$. Por tanto, la suma de las áreas de todos los rectángulos es $N$ en el primer caso y $1$ en el segundo.
:::

:::esempio{titolo="Misma altura, distintos recuentos"}
En un registro de duraciones, las clases $[0,2)$, $[2,5)$ y $[5,9)$ minutos contienen $6$, $9$ y $8$ observaciones. Las amplitudes son $2$, $3$ y $4$ minutos, por lo que las densidades son
$$
\frac{6}{2}=3,\qquad \frac{9}{3}=3,\qquad \frac{8}{4}=2
$$
observaciones por minuto. Las dos primeras barras alcanzan la misma altura $3$. Sin embargo, la segunda tiene área $3\cdot3=9$ y la primera, $2\cdot3=6$, porque la base de la segunda es más ancha. Una duración de cinco minutos exactos pertenece a la tercera clase porque $5$ está incluido en $[5,9)$ y excluido de $[2,5)$.

::grafico{xmin=-0.8 xmax=10.2 ymin=-0.35 ymax=4.35 nomi="t,d" poligoni="0,0 2,0 2,3 0,3;2,0 5,0 5,3 2,3;5,0 9,0 9,2 5,2" linee="0,3 2,3 2,0;2,3 5,3 5,0;5,2 9,2 9,0" etichette="0.68,1.25,6;3.25,1.25,9;6.75,0.89,8" titolo="La densidad $d$ se expresa en observaciones por minuto. Los números de las regiones indican las áreas."}
:::
## Media y desviaciones con signo

::::teorema{#media titolo="Las frecuencias como pesos y la suma de las desviaciones"}
Las $N$ medidas se representan mediante $x_1,x_2,\ldots,x_N$. El símbolo $\sum$ (la letra griega sigma mayúscula) indica una suma. La expresión $\sum_{j=1}^N x_j$ se lee «suma de los $x_j$ para $j$ desde $1$ hasta $N$» y significa $x_1+x_2+\ldots+x_N$.

La **media aritmética** $\bar x$ (se lee «equis barra») de $N>0$ medidas es la suma de las medidas dividida entre $N$.

Si las medidas se repiten, se representan mediante $v_i$ los valores distintos y mediante $n_i$ sus frecuencias. Un valor $v_i$ que aparece $n_i$ veces aporta $n_i v_i$ a la suma. La media calculada de este modo se llama **media ponderada** y las frecuencias son los **pesos**. Al dividir cada peso entre $N$ se obtiene la misma media utilizando las frecuencias relativas, $\bar x=\sum_i v_i f_i$.

La **desviación** de una medida respecto de la media es la diferencia con signo $x_j-\bar x$. Es positiva para las medidas superiores a la media y negativa para las inferiores.

$$
\begin{aligned}
\bar x&=\frac{\sum_{j=1}^N x_j}{N}
=\frac{\sum_i n_i v_i}{\sum_i n_i},\\[5pt]
\sum_{j=1}^N (x_j-\bar x)&=0.
\end{aligned}
$$

:::dimostrazione
Para obtener la primera igualdad se suman las $n_i$ repeticiones de $v_i$, que dan $n_i v_i$. El total no cambia y el número de observaciones sigue siendo $N=\sum_i n_i$.

Para obtener la segunda igualdad se observa que sumar las desviaciones equivale a sumar todos los datos y restar $\bar x$ una vez por cada observación, es decir, $N$ veces
$$
\sum_{j=1}^N (x_j-\bar x)=\sum_{j=1}^N x_j-N\bar x.
$$
Por la definición de la media se cumple $\sum_j x_j=N\bar x$, de modo que la diferencia es cero.
:::
::::

:::esempio{titolo="Un valor repetido tiene más peso"}
Los valores $0$, $3$ y $6$ tienen frecuencias $1$, $2$ y $3$. La media ponderada es
$$
\bar x=\frac{0\cdot1+3\cdot2+6\cdot3}{1+2+3}=\frac{0+6+18}{6}=\frac{24}{6}=4.
$$
Las desviaciones con signo son $0-4=-4$ una vez, $3-4=-1$ dos veces y $6-4=2$ tres veces. Su suma es $-4+2\cdot(-1)+3\cdot2=-4-2+6=0$. Las observaciones situadas a la derecha de la media tienen una distancia total de $3\cdot2=6$, igual a la distancia total de $4+2\cdot1=6$ de las observaciones situadas a la izquierda, por lo que las desviaciones se compensan. En el gráfico, cada punto es una observación y la línea discontinua indica la media.

::grafico{xmin=-0.65 xmax=7.3 ymin=-0.35 ymax=4.25 nomi="x," punti="0,1;3,1;3,2;6,1;6,2;6,3" segmenti="4,0,4,3.6" etichette="3.53,3.94,4" titolo="Cada punto es una observación. La línea discontinua indica la media."}
:::

## Mediana y cuartiles

:::definizione{#mediana titolo="Cómo identificar las posiciones centrales"}
Se ordenan los datos de menor a mayor, contando también las repeticiones. La **posición** de un dato es el lugar que ocupa en esta lista ordenada. En $2,5,5,9$, el dato $9$ ocupa la posición $4$. El dato que ocupa la posición $k$ también se representa mediante $x_{(k)}$.

La **mediana**, que se representa mediante $M_e$, $\operatorname{Med}$ o $Q_2$, es el valor central de la lista ordenada.

- Si $N$ es impar, $N=2k+1$, la mediana es el dato que ocupa la posición $k+1$. Por ejemplo, con $N=5$ se tiene $k=2$ y, en $2,5,5,9,11$, la mediana es el tercer dato, $5$.
- Si $N$ es par, $N=2k>0$, la mediana es la media de los datos que ocupan las posiciones $k$ y $k+1$. Por ejemplo, con $N=4$ se tiene $k=2$ y, en $2,5,7,9$, la mediana es $\dfrac{5+7}{2}=6$.

Si los datos se presentan en una tabla de frecuencias acumuladas, el dato que ocupa una posición determinada es el primer valor cuya frecuencia acumulada es mayor o igual que esa posición.
:::

:::definizione{#quartili titolo="Criterio para determinar las posiciones del primer y del tercer cuartil"}
Los **cuartiles** $Q_1$, $Q_2$ y $Q_3$ dividen la lista ordenada en cuatro partes con aproximadamente el mismo número de datos. Aquí se utiliza el criterio de **redondeo por exceso** para hallar las posiciones.

- Para $Q_1$ se calcula $\dfrac N4$ y para $Q_3$ se calcula $\dfrac{3N}{4}$.
- Si el resultado no es entero, se redondea al entero siguiente. Por ejemplo, $2{,}25$ pasa a ser $3$.
- El cuartil es el dato que ocupa la posición obtenida.

Existen otros criterios que pueden dar valores algo distintos cuando hay pocos datos. El segundo cuartil $Q_2$ es la mediana y se calcula con la regla de la mediana. La diferencia $Q_3-Q_1$ se llama **rango intercuartílico** y es la amplitud del intervalo que contiene aproximadamente la mitad central de los datos.
:::

:::esempio{titolo="Cuartiles y mediana en una lista con repeticiones"}
Los datos ordenados son $1,2,2,3,5,7,7,11$, por lo que $N=8$.

- Para el primer cuartil se calcula $\dfrac{8}{4}=2$, que es un número entero. El dato que ocupa la posición $2$ es $2$, por lo que $Q_1=2$.
- Para el tercer cuartil se calcula $\dfrac{3\cdot8}{4}=6$. El dato que ocupa la posición $6$ es $7$, por lo que $Q_3=7$.
- Como $N=8$ es par, la mediana es la media del cuarto y el quinto dato, $Q_2=\dfrac{3+5}{2}=4$.

El rango intercuartílico vale $Q_3-Q_1=7-2=5$.

::grafico{xmin=-0.3 xmax=9.2 ymin=-0.4 ymax=12.2 nomi="k,xₖ" punti="1,1;2,2;3,2;4,3;5,5;6,7;7,7;8,11" segmenti="2,0,2,2;6,0,6,7" titolo="Los cuartiles $Q_1$ y $Q_3$ ocupan las posiciones $2$ y $6$. Para la mediana se utilizan las posiciones $4$ y $5$."}

Un solo dato, $1$, es estrictamente menor que $Q_1=2$, mientras que hay tres datos menores o iguales que $Q_1$, que son $1,2,2$. Con valores repetidos, estas dos cantidades difieren. Por tanto, al interpretar un cuartil hay que distinguir entre los valores iguales al umbral y los que están estrictamente por debajo de él.

El **rango** es la diferencia entre el dato máximo y el dato mínimo, en este caso $11-1=10$. Si se cambia $11$ por $20$, el máximo pasa a ser $20$ y el rango aumenta hasta $20-1=19$. Las posiciones $2$, $4$, $5$ y $6$ siguen ocupadas por los mismos datos, por lo que los cuartiles y la mediana no cambian.
:::
:::esempio{titolo="Mismos extremos, distinta dispersión central"}
Tanto la lista $A$, formada por $1,3,4,5,6,8$, como la lista $B$, formada por $1,2,3,6,7,8$, tienen un rango de $8-1=7$. También tienen la misma mediana porque $\dfrac{4+5}{2}=\dfrac{3+6}{2}=4{,}5$. Con $N=6$ se obtiene $\dfrac64=1{,}5$ y $\dfrac{3\cdot6}{4}=4{,}5$. Al redondear al entero siguiente se obtienen las posiciones de los cuartiles, la segunda y la quinta. En $A$, el rango intercuartílico es $6-3=3$ y en $B$ es $7-2=5$. Por tanto, en $B$ los datos centrales están más alejados entre sí, es decir, más **dispersos**.

El dibujo es un **diagrama de caja y bigotes**. La caja va de $Q_1$ a $Q_3$, la línea interior indica la mediana y los segmentos exteriores llegan hasta el mínimo y el máximo.

::grafico{xmin=-0.4 xmax=9.5 ymin=-0.35 ymax=3.05 nomi="x," poligoni="3,1.78 6,1.78 6,2.22 3,2.22;2,0.78 7,0.78 7,1.22 2,1.22" linee="1,2 3,2;6,2 8,2;1,1 2,1;7,1 8,1;1,1.81 1,2.19;8,1.81 8,2.19;1,0.81 1,1.19;8,0.81 8,1.19;4.5,0.78 4.5,1.22;4.5,1.78 4.5,2.22" etichette="0.38,2.15,A;0.38,1.15,B" titolo="Las cajas tienen distinta amplitud aunque comparten la mediana y los extremos"}
:::

:::esempio{titolo="Cómo hallar la posición sin escribir todos los datos"}
En la tabla, la última frecuencia acumulada es $9$, por lo que hay nueve observaciones. Las tres posiciones buscadas se obtienen calculando $\dfrac94=2{,}25$ y redondeando a $3$ para $Q_1$, tomando la quinta para la mediana (con $N=9=2\cdot4+1$ se toma la posición $4+1$) y calculando $\dfrac{27}{4}=6{,}75$ y redondeando a $7$ para $Q_3$.

La frecuencia acumulada del valor $1$ es $1$ y la del valor $2$ es $5$, por lo que el valor $2$ ocupa las posiciones de la segunda a la quinta. Por tanto, $Q_1=Q_2=2$. La frecuencia acumulada del valor $5$ es $6$, por lo que la posición $7$ pertenece al bloque del valor $8$, que comienza justo después. El tercer cuartil vale, por tanto, $8$.

| Valor | Frecuencia | Frecuencia acumulada |
|---|---:|---:|
| $1$ | $1$ | $1$ |
| $2$ | $4$ | $5$ |
| $5$ | $1$ | $6$ |
| $8$ | $3$ | $9$ |
:::

## Moda e interpretación del parámetro estadístico

:::definizione{#moda titolo="La modalidad más frecuente"}
Una **moda** es una modalidad con la frecuencia máxima. Varias modalidades pueden tener la misma frecuencia máxima, en cuyo caso hay más de una moda. Las líneas de autobús $A$, $B$ y $C$ se han utilizado $5$, $7$ y $7$ veces. El máximo es $7$ y lo alcanzan $B$ y $C$, por lo que las modas son $B$ y $C$, y $7$ es la frecuencia de cada una. La moda también se puede hallar en categorías sin un orden, como las líneas de autobús, porque solo requiere contar.
:::

:::osservazione
Si una medida se agrupa en clases, se puede indicar la clase con mayor recuento. Cuando las clases tienen distinta amplitud, la barra más alta del histograma es la de mayor densidad y puede corresponder a una clase con menos observaciones. En el ejemplo de las duraciones, la clase $[0,2)$ tiene la misma altura $3$ que la clase $[2,5)$, pero contiene $6$ observaciones frente a $9$. Sin los valores individuales no se sabe qué medida exacta ha aparecido más veces.
:::

## Varianza descriptiva

::::teorema{#varianza titolo="Cuadrados de las desviaciones y frecuencias"}
El **rango** $R$ es el máximo menos el mínimo. La **varianza descriptiva** $\sigma^2$, para $N>0$, es la media de los cuadrados de las desviaciones. Para calcularla se eleva al cuadrado cada desviación, se suman los cuadrados y se divide entre $N$, el número de observaciones que se están describiendo. El símbolo $\sigma$ es la letra griega sigma minúscula y $\sigma^2$ se lee «sigma al cuadrado». Se utilizan los cuadrados porque la suma de las desviaciones con signo siempre es cero, mientras que cada cuadrado es positivo o nulo. Si se agrupan los datos de igual valor, el cuadrado de la desviación de $v_i$ se multiplica por su frecuencia $n_i$.

$$
\begin{aligned}
\sigma^2&=\frac{1}{N}\sum_{j=1}^N(x_j-\bar x)^2\\[5pt]
&=\frac{\sum_i n_i(v_i-\bar x)^2}{\sum_i n_i}.
\end{aligned}
$$

:::dimostrazione
Las $n_i$ observaciones iguales a $v_i$ tienen la misma desviación y, por tanto, el mismo cuadrado de la desviación. En conjunto aportan $n_i(v_i-\bar x)^2$, lo que da la segunda fila.

Cada cuadrado es mayor o igual que cero, por lo que la varianza también es mayor o igual que cero. Una suma de números no negativos solo vale cero si cada sumando (es decir, cada número que se suma) es cero. Por tanto, la varianza solo es cero si todas las desviaciones son cero, es decir, si todas las observaciones son iguales a la media.
:::

Se divide entre $N$ incluso cuando los datos descritos proceden de una muestra. El divisor $N-1$ aparece en un problema distinto, cuando se quiere estimar la varianza de toda la población a partir de los datos de una muestra. Los ejercicios de este capítulo piden la varianza descriptiva, con divisor $N$.
::::

:::esempio{titolo="Misma media y mismo rango, distinta varianza"}
En los conjuntos de datos $A=(0,0,4,4)$ y $B=(0,2,2,4)$, la media es $2$ y el rango es $4-0=4$. En $A$, todos los datos están a dos unidades de la media. En $B$, dos datos coinciden con la media y solo dos se encuentran en los extremos. Las varianzas son
$$
\sigma_A^2=\frac{(-2)^2+(-2)^2+2^2+2^2}{4}=\frac{16}{4}=4,\qquad
\sigma_B^2=\frac{(-2)^2+0^2+0^2+2^2}{4}=\frac{8}{4}=2.
$$
Por tanto, dos distribuciones con la misma media y los mismos extremos pueden tener varianzas distintas, porque la varianza también depende de cuántos datos estén cerca de la media.

::grafico{xmin=-0.7 xmax=5.2 ymin=-0.25 ymax=5.25 nomi="x," punti="0,3;0,4;4,3;4,4;0,0.9;2,0.9;2,1.9;4,0.9" segmenti="2,0,2,4.65" etichette="0.5,4.2,A;0.5,1.85,B;2.25,4.62,2" titolo="Los dos grupos tienen la misma media. En B hay dos observaciones con desviación cero."}
:::

::::teorema{#secondo-momento titolo="Comprobación mediante la media de los cuadrados"}
La **media de los cuadrados** de los datos es $\dfrac{\sum_i n_i v_i^2}{N}$. Al desarrollar los cuadrados de las desviaciones también se obtiene

$$
\sigma^2=\frac{\sum_i n_i v_i^2}{N}-\bar x^2.
$$

La fórmula se lee «la varianza es la media de los cuadrados menos el cuadrado de la media». Sirve para comprobar el cálculo realizado con las desviaciones y para hallar la media de los cuadrados cuando se conocen la media y la varianza.

:::dimostrazione
Por la fórmula del cuadrado de una diferencia se cumple $(v_i-\bar x)^2=v_i^2-2v_i\bar x+\bar x^2$. Se multiplica cada fila por $n_i$ y se suman los resultados para todos los valores
$$
\begin{aligned}
\sum_i n_i(v_i-\bar x)^2&=\sum_i n_i v_i^2-2\bar x\sum_i n_i v_i+\bar x^2\sum_i n_i\\[5pt]
&=\sum_i n_i v_i^2-2\bar x\cdot N\bar x+\bar x^2\cdot N\\[5pt]
&=\sum_i n_i v_i^2-N\bar x^2.
\end{aligned}
$$
En el segundo paso se ha utilizado $\sum_i n_i v_i=N\bar x$, que se deduce de la definición de la media, y $\sum_i n_i=N$, porque las frecuencias suman $N$. Al dividir entre $N$ queda la fórmula indicada.
:::
::::

:::esempio{titolo="Comprobación de la varianza mediante una tabla"}
Los valores $0$, $2$ y $8$ tienen frecuencias $1$, $2$ y $1$. La media es
$$
\bar x=\frac{0\cdot1+2\cdot2+8\cdot1}{4}=\frac{12}{4}=3.
$$
Al ponderar los cuadrados de las desviaciones se obtienen $1\cdot(0-3)^2=9$, $2\cdot(2-3)^2=2$ y $1\cdot(8-3)^2=25$, como se muestra en la tabla. La varianza es
$$
\sigma^2=\frac{9+2+25}{4}=\frac{36}{4}=9.
$$
La media de los cuadrados de los datos es $\dfrac{0^2\cdot1+2^2\cdot2+8^2\cdot1}{4}=\dfrac{0+8+64}{4}=18$. Al restar el cuadrado de la media, $3^2=9$, se obtiene $18-9=9$, la misma varianza.

| Valor $v_i$ | Recuento $n_i$ | $n_i(v_i-3)^2$ |
|---|---:|---:|
| $0$ | $1$ | $9$ |
| $2$ | $2$ | $2$ |
| $8$ | $1$ | $25$ |
:::

:::osservazione
Si se multiplican todas las frecuencias por un mismo número positivo, las frecuencias relativas no cambian. Por ejemplo, al duplicar cada recuento se duplican tanto los numeradores como los denominadores de la media y la varianza, por lo que los resultados no cambian. Si en la tabla anterior se utilizan las frecuencias $2$, $4$, $2$ en lugar de $1$, $2$, $1$, la media sigue siendo $\dfrac{0\cdot2+2\cdot4+8\cdot2}{8}=\dfrac{24}{8}=3$. Por tanto, dos grupos de distinto tamaño tienen los mismos valores de estos parámetros cuando los datos tienen las mismas frecuencias relativas. Para determinar qué grupo presenta mayor dispersión se comparan las proporciones de los valores, porque el número de datos por sí solo no determina la dispersión.
:::

## Desviación típica y cambios de escala

::::teorema{#deviazione titolo="Unidades de medida y transformaciones"}
La **desviación típica** es la raíz cuadrada de la varianza, $\sigma=\sqrt{\sigma^2}$. Si los datos se expresan en centímetros, las desviaciones también se expresan en centímetros y sus cuadrados, en centímetros cuadrados. Por tanto, la unidad de la varianza es el cuadrado de la unidad de los datos, mientras que la desviación típica se expresa en la misma unidad que los datos.

Una **transformación afín** sustituye cada dato $x_j$ por $y_j=ax_j+b$. El número $a$ multiplica a todos los datos, por ejemplo, $a=10$ al pasar de centímetros a milímetros. El número $b$ se suma a todos los datos, por ejemplo, para corregir el cero de un instrumento. La media pasa a ser $a\bar x+b$. El símbolo $|a|$ indica el **valor absoluto** de $a$, es decir, la distancia de $a$ a cero en la recta numérica, por ejemplo, $|-2|=2$.

$$
\begin{aligned}
y_j-\bar y&=a(x_j-\bar x),\\[5pt]
\sigma_y^2&=a^2\sigma_x^2,\qquad
\sigma_y=|a|\sigma_x.
\end{aligned}
$$

:::dimostrazione
La suma de los nuevos datos es $a\sum_j x_j+Nb$ porque cada dato se multiplica por $a$ y al resultado se le suma $b$. Al dividir entre $N$ se obtiene $\bar y=a\bar x+b$.

La constante $b$ aparece tanto en el dato transformado como en su media, por lo que se cancela al calcular la desviación
$$
y_j-\bar y=(ax_j+b)-(a\bar x+b)=a(x_j-\bar x).
$$
Cada desviación se multiplica por $a$, de modo que su cuadrado se multiplica por $a^2$. La media de los cuadrados de las desviaciones se multiplica por el mismo factor, es decir, $\sigma_y^2=a^2\sigma_x^2$. Al extraer la raíz se obtiene $\sigma_y=\sqrt{a^2}\,\sigma_x=|a|\sigma_x$ porque la raíz cuadrada de un número real no negativo siempre es positiva o nula.
:::

Para $a>0$, la transformación conserva el orden de los datos, por lo que cada dato transformado ocupa la misma posición que antes. La mediana pasa a ser $aM_e+b$ y el rango intercuartílico se multiplica por $a$. Para $a<0$, el orden se invierte y la mediana también se transforma en $aM_e+b$.
::::

:::esempio{titolo="Corrección del cero o cambio de unidad"}
Las longitudes de $2,4,6$ centímetros tienen media $4$ y varianza $\dfrac{(-2)^2+0^2+2^2}{3}=\dfrac{8}{3}$ centímetros cuadrados. Para expresarlas en milímetros se multiplica cada longitud por $10$, por lo que los datos pasan a ser $20,40,60$. La media es $10\cdot4=40$ y la varianza es $10^2\cdot\dfrac83=\dfrac{800}{3}$ milímetros cuadrados, porque el cambio de unidad ha multiplicado por diez las distancias a la media. Si después, al calibrar el instrumento, se suman $3$ milímetros a cada medida, los datos pasan a ser $23,43,63$ y la nueva media es $43$. Las desviaciones siguen siendo $-20$, $0$ y $20$, por lo que las distancias al centro no cambian.

::grafico{xmin=-2 xmax=70 ymin=-0.3 ymax=2.8 nomi="x," punti="20,1;40,1;60,1;23,2;43,2;63,2" linee="20,1 60,1;23,2 63,2" etichette="5,1.17,A;5,2.17,B" titolo="Las medidas A en milímetros y las medidas B corregidas en 3 milímetros conservan las desviaciones respecto de sus respectivas medias"}
:::

:::attenzione
La regla $\sigma_y^2=a^2\sigma_x^2$ se cumple cuando se aplica la misma transformación a todos los datos. Para $4,4,4,4$, la varianza es cero. Si solo se duplica la última observación, se obtiene $4,4,4,8$, el nuevo centro es $\dfrac{20}{4}=5$ y la varianza pasa a ser $\dfrac{1+1+1+9}{4}=3$, distinta de $2^2\cdot0=0$. En cambio, al duplicar todas las observaciones se obtienen cuatro valores iguales a $8$ y la varianza sigue siendo cero. Por tanto, antes de aplicar la regla del factor al cuadrado hay que comprobar a qué observaciones afecta el cambio.
:::

## Qué información se pierde al agrupar los valores

:::osservazione{#riepilogo titolo="Estimación mediante las marcas de clase"}
Tanto la lista $A$, formada por $1,2,6,7$, como la lista $B$, formada por $3,3,5,5$, tienen dos observaciones en $[0,4)$ y dos en $[4,8)$. Por tanto, al agrupar los datos en clases se obtienen la misma tabla y el mismo histograma. Ambas listas tienen media $4$, mientras que sus varianzas son distintas, como muestran estos cálculos
$$
\sigma_A^2=\frac{(-3)^2+(-2)^2+2^2+3^2}{4}=\frac{26}{4},\qquad
\sigma_B^2=\frac{(-1)^2+(-1)^2+1^2+1^2}{4}=1.
$$
Los cuadrados de las desviaciones dependen de los valores que hay dentro de las clases y que la tabla no recoge.

::grafico{xmin=-0.7 xmax=9.0 ymin=-0.35 ymax=5.1 nomi="x," punti="1,3;2,3;6,3;7,3;3,0.9;3,1.9;5,0.9;5,1.9" segmenti="4,0,4,4.7" etichette="0.45,3.5,A;0.45,1.6,B;4.24,4.45,4" titolo="Ambas distribuciones tienen dos observaciones por clase, con distintas distancias al centro"}

Si solo se conoce la tabla, se utiliza como valor representativo de cada clase la **marca de clase**, es decir, el punto medio que se obtiene calculando la media de los dos extremos de la clase. Así se obtiene $\dfrac{0+4}{2}=2$ para $[0,4)$ y $\dfrac{4+8}{2}=6$ para $[4,8)$. Esto equivale a calcular los parámetros de la lista $2,2,6,6$, que tiene media $4$ y varianza $\dfrac{4+4+4+4}{4}=4$. El resultado es una aproximación porque a partir de la tabla no se pueden reconstruir los datos individuales. Incluso la media puede cambiar sin que cambie el histograma. Por ejemplo, las medidas $3,3,7,7$ se siguen repartiendo de dos en dos entre las clases y tienen media $5$. Por tanto, los parámetros son exactos cuando se dispone de los datos individuales o agrupados por valores iguales y son aproximados cuando se utilizan las marcas de clase de los datos agrupados en intervalos.
:::
