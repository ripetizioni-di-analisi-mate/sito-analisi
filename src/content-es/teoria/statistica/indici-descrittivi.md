---
titolo: "Medidas de posición y dispersión"
sommario: "Media, mediana, cuantiles y medidas de dispersión para describir y comparar grupos de datos."
---

En el capítulo 1 se resumieron los datos recogidos mediante tablas de frecuencias y gráficos. En este capítulo se resumen con unos pocos números llamados medidas descriptivas. Por ejemplo, cinco pacientes de un centro de salud esperan $5$, $10$, $15$, $20$ y $50$ minutos. La media de los tiempos de espera es de $\dfrac{5+10+15+20+50}{5}=20$ minutos. La mediana, es decir, el tiempo de espera que ocupa el centro de la lista ordenada, es de $15$ minutos. Entre la espera más corta y la más larga hay una diferencia de $50-5=45$ minutos.

La media y la mediana son medidas de posición porque cada una expresa con un solo número la duración típica de una espera. La diferencia de $45$ minutos es una medida de dispersión porque indica cuánto difieren entre sí los tiempos de espera. La media supera a la mediana porque la espera de $50$ minutos eleva por sí sola la suma. En este capítulo se muestra cómo cambia cada medida cuando un dato está alejado de los demás y cómo se calculan estas medidas a partir de las tablas de frecuencias del capítulo 1. También se definen la varianza y la desviación típica, dos medidas de dispersión que se calculan a partir de las distancias de los datos a la media.

En los capítulos 5 y 6, dedicados a la probabilidad, la media y la varianza pasan a ser el valor esperado y la varianza de un número que depende del azar. En los capítulos del 8 al 12, dedicados a la inferencia, la media $\bar x$ y la desviación típica $s$ de una muestra sirven para estimar la media de toda la población y calcular el error de esta estimación. En este capítulo se demuestra que la media minimiza la suma de los cuadrados de las distancias a los datos. Este es el criterio que se utiliza para construir la recta de regresión del capítulo 12.

## Media aritmética y medias ponderadas

:::definizione{#media titolo="Media aritmética"}
Cuatro consultas en un centro de salud duran $20$, $25$, $35$ y $40$ minutos, en total $120$ minutos. Si el tiempo total se repartiera a partes iguales entre las cuatro consultas, cada una duraría $\dfrac{120}{4}=30$ minutos. Este valor es la media aritmética de las cuatro duraciones.

En términos generales, sean $x_1,\ldots,x_n$ las $n\ge 1$ observaciones de una variable cuantitativa (capítulo 1). La **media aritmética** $\bar x$, que se lee «equis barra», se obtiene dividiendo la suma de las observaciones por su número. Así,
$$
\bar x=\frac{1}{n}\sum_{i=1}^n x_i.
$$
El símbolo $\sum_{i=1}^n x_i$ indica la suma $x_1+x_2+\cdots+x_n$.

La media se expresa en la misma unidad de medida que los datos. Al multiplicarla por el número de observaciones se recupera el total porque $n\bar x=\sum_{i=1}^n x_i$, incluso cuando se desconocen los valores individuales. Si de cuatro consultas solo se sabe que duran en promedio $30\,\mathrm{min}$, el tiempo total es $4\cdot30=120\,\mathrm{min}$. Este cálculo permite combinar dos grupos y actualizar una media.
:::

:::definizione{#media-ponderata titolo="Media ponderada y frecuencias"}
Un estudiante ha obtenido un $24$ en un examen de $6$ créditos y un $30$ en un examen de $12$ créditos. El examen de $12$ créditos cuenta el doble, por lo que se multiplica cada nota por el número de créditos correspondiente y se divide la suma por el total de créditos. Se obtiene
$$
\frac{6\cdot24+12\cdot30}{6+12}=\frac{144+360}{18}=28.
$$
La media simple de las dos notas, $\dfrac{24+30}{2}=27$, trata los dos exámenes como si tuvieran los mismos créditos. El número $28$ es una media ponderada de las notas y los créditos son los pesos.

En términos generales, sean $a_1,\ldots,a_k$ valores numéricos con pesos $w_1,\ldots,w_k$ no negativos cuya suma es positiva. La **media ponderada** es
$$
\bar a_w=\frac{\sum_{j=1}^k w_j a_j}{\sum_{j=1}^k w_j}.
$$
El denominador es la suma de los pesos, de modo que si se multiplican todos los pesos por la misma constante positiva, la media no cambia.

Cuando $w_j$ es la frecuencia absoluta (capítulo 1) del valor $a_j$, el producto $w_ja_j$ es la suma de las observaciones iguales a $a_j$ y la suma de los pesos es el número de observaciones. Por tanto, la media de la tabla de frecuencias coincide con la de los datos enumerados uno a uno. Por ejemplo, a los datos $2,2,2,5$ les corresponde la tabla «valor $2$ con frecuencia $3$, valor $5$ con frecuencia $1$» y $\dfrac{3\cdot2+1\cdot5}{4}=2{,}75$ coincide con la media $\dfrac{2+2+2+5}{4}$.
:::

:::esempio{titolo="Reconstrucción del total a partir de los grupos"}
Un laboratorio ha medido una concentración media de $12\,\mathrm{mg/L}$ en diez tubos de ensayo y de $16\,\mathrm{mg/L}$ en otros treinta. Los dos grupos son disjuntos y las mediciones se expresan en la misma unidad. La suma de las mediciones del primer grupo es $10\cdot12=120$, mientras que la del segundo es $30\cdot16=480$. Por tanto, la media global es
$$
\bar x=\frac{120+480}{40}\,\mathrm{mg/L}=15\,\mathrm{mg/L}.
$$
Es la media ponderada de las medias $12$ y $16$ con pesos iguales a los tamaños de los grupos, $10$ y $30$. El resultado está más cerca de $16$ porque el segundo grupo tiene el triple de tubos de ensayo que el primero. La media simple de las dos medias daría $14\,\mathrm{mg/L}$ porque asignaría el mismo peso a los dos grupos.

::grafico{xmin=10.5 xmax=17.5 ymin=-0.7 ymax=35 nomi="x,n" poligoni="11.7,0 12.3,0 12.3,10 11.7,10;15.7,0 16.3,0 16.3,30 15.7,30" segmenti="15,0,15,30" etichette="11.85,12.1,10;15.85,32.2,30" titolo="Las barras representan los dos grupos mediante su media y su tamaño. La recta vertical en 15 indica la media ponderada."}
:::

:::osservazione
Cuando las observaciones se agrupan en clases (capítulo 1), se sabe cuántas observaciones hay en cada clase, pero se desconocen los valores individuales. Se sustituye entonces cada observación por el punto medio de su clase, llamado marca de clase, y se calcula la media ponderada de las marcas de clase con pesos iguales a las frecuencias. El resultado se llama **media aproximada**. Para seis datos en $[0,10)$ y cuatro en $[10,30)$, las marcas de clase son $5$ y $20$ y la media aproximada vale $\dfrac{6\cdot5+4\cdot20}{10}=11$.

La media real depende de cómo se distribuyan los valores dentro de las clases. Si los seis datos de la primera clase valen todos $0$ y los cuatro de la segunda valen todos $10$, la media real es $\dfrac{4\cdot10}{10}=4$, muy alejada de $11$.

::grafico{xmin=-0.5 xmax=33 ymin=-0.07 ymax=0.78 nomi="x,densidad" poligoni="0,0 10,0 10,0.6 0,0.6;10,0 30,0 30,0.2 10,0.2" linee="0,0.6 10,0.6 10,0;10,0.2 30,0.2 30,0" segmenti="11,0,11,0.7" punti="5,0,pieno;20,0,pieno" etichette="3.2,0.66,6 datos;17.2,0.26,4 datos;11.6,0.73,media 11" titolo="Histograma de las dos clases. Las alturas son las densidades $\dfrac{6}{10}$ y $\dfrac{4}{20}$ y las áreas son las frecuencias $6$ y $4$. Los puntos del eje corresponden a las marcas de clase $5$ y $20$. La recta vertical indica la media aproximada $11$."}
:::

:::osservazione
Los extremos de las clases proporcionan dos cotas para la media real. Una tabla recoge tres tiempos en $[10,20)$ y dos en $[20,25)$, en minutos. Cada tiempo de la primera clase es mayor o igual que $10$ y menor que $20$, y cada tiempo de la segunda es mayor o igual que $20$ y menor que $25$. Por tanto, el tiempo total de las cinco observaciones es de al menos $3\cdot10+2\cdot20=70$ minutos y estrictamente inferior a $3\cdot20+2\cdot25=110$ minutos. Al dividir por $5$ se obtiene que la media es mayor o igual que $14\,\mathrm{min}$ y menor que $22\,\mathrm{min}$. La media aproximada con las marcas de clase vale $\dfrac{3\cdot15+2\cdot22{,}5}{5}=18\,\mathrm{min}$, el centro de este intervalo.
:::

:::osservazione
Cinco tiempos tienen media $30\,\mathrm{min}$, por lo que su suma es $150\,\mathrm{min}$. Se añade un sexto tiempo de $42\,\mathrm{min}$. El total pasa a ser $192\,\mathrm{min}$ y la nueva media es $\dfrac{192}{6}=32\,\mathrm{min}$.

En términos generales, si se añade un valor $u$ a $n$ observaciones de media $\bar x$, la nueva media es $\dfrac{n\bar x+u}{n+1}$. Al restar la media anterior se obtiene
$$
\bar x_{\rm nuova}-\bar x=\frac{n\bar x+u-(n+1)\bar x}{n+1}=\frac{u-\bar x}{n+1}.
$$
Por tanto, la media se desplaza hacia el nuevo valor y el desplazamiento es tanto menor cuanto mayor sea el grupo inicial. En el ejemplo vale $\dfrac{42-30}{6}=2\,\mathrm{min}$. Si, en cambio, el tiempo de $42\,\mathrm{min}$ sustituye a un tiempo registrado de $36\,\mathrm{min}$, el número de observaciones sigue siendo cinco y el total aumenta en $6\,\mathrm{min}$, por lo que la media aumenta en $\dfrac{42-36}{5}\,\mathrm{min}=1{,}2\,\mathrm{min}$. Al añadir un dato, el denominador es $n+1$, mientras que al sustituirlo sigue siendo $n$.
:::

## Mediana, moda y cuantiles

:::definizione{#quantili titolo="Mediana y cuantiles empíricos"}
Siete estudiantes tardan $12$, $30$, $8$, $25$, $15$, $40$ y $18$ minutos en llegar a la universidad. En orden creciente, los tiempos son $8,12,15,18,25,30,40$. El tiempo situado en el centro de la lista, $18$, tiene tres tiempos antes y tres después y es la mediana de los siete tiempos.

En términos generales, se ordenan las $n\ge1$ observaciones de menor a mayor y se denota por $x_{(k)}$ el valor que ocupa la posición $k$ en la lista ordenada. La posición $k$ se llama rango del dato. Los valores repetidos ocupan posiciones distintas. En la lista $2,2,4$, por ejemplo, el valor $2$ ocupa los rangos $1$ y $2$. La **mediana** $\operatorname{Med}(x)$ es el dato central si $n$ es impar y la media de los dos datos centrales si $n$ es par. Si se escribe $n=2m+1$ en el primer caso y $n=2m$ en el segundo, se tiene
$$
\begin{aligned}
\operatorname{Med}(x)&=x_{(m+1)} &&\text{si }n=2m+1,\\[6pt]
\operatorname{Med}(x)&=\frac{x_{(m)}+x_{(m+1)}}{2} &&\text{si }n=2m.
\end{aligned}
$$
Con los siete tiempos, $m=3$ y $\operatorname{Med}(x)=x_{(4)}=18$. En ambos casos, al menos la mitad de los datos son menores o iguales que la mediana y al menos la mitad son mayores o iguales que ella.

Del mismo modo se busca un valor que deje por debajo de él una cuarta parte de los datos. Una cuarta parte de los siete tiempos corresponde a $7\cdot0{,}25=1{,}75$ datos. Hasta el rango $1$ hay un solo dato, menos de $1{,}75$. Hasta el rango $2$ hay dos datos, que son al menos $1{,}75$. Por tanto, el valor buscado es el dato de rango $2$, es decir, $12$.

El **cuantil empírico** de nivel $p$, con $0<p<1$, es el dato $q_p$ que ocupa el primer rango $k$ en el que la proporción $\dfrac kn$ de datos hasta esa posición alcanza al menos $p$. La condición $\dfrac kn\ge p$ equivale a $k\ge np$, por lo que el rango buscado es el menor entero mayor o igual que $np$, que se denota por $\lceil np\rceil$. Por ejemplo, $\lceil1{,}75\rceil=2$ y $\lceil2\rceil=2$. En términos matemáticos,
$$
q_p=x_{(\lceil np\rceil)}.
$$
Esta regla se llama regla del **rango superior** y se utiliza en todo el curso, salvo para $p=0{,}5$, en cuyo caso se utiliza la mediana definida anteriormente. Los niveles $0{,}25$ y $0{,}75$ dan el primer y el tercer cuartil, denotados por $Q_1$ y $Q_3$, que junto con la mediana dividen la lista ordenada en cuatro partes de aproximadamente $\dfrac n4$ datos cada una. El cuantil $q_p$ también se llama percentil de orden $100p$.

Los cuartiles sirven para medir la dispersión de la mitad central de los datos y para trazar el diagrama de caja y bigotes, que se estudiará más adelante en este capítulo. Los cuantiles de una variable aleatoria vuelven a aparecer en el capítulo 6 y en los intervalos de confianza del capítulo 10.
:::

:::esempio{titolo="Rango y frecuencias acumuladas"}
Los datos ordenados son $2,2,4,5,7,7,8,10$, por lo que $n=8$. El primer cuartil ocupa el rango $\lceil 8\cdot0{,}25\rceil=2$, de modo que $Q_1=x_{(2)}=2$. El tercer cuartil ocupa el rango $\lceil8\cdot0{,}75\rceil=6$, de modo que $Q_3=x_{(6)}=7$. Para la mediana se utilizan los rangos $4$ y $5$, ocupados por $5$ y $7$, por lo que $\operatorname{Med}(x)=\dfrac{5+7}{2}=6$.

En una tabla de frecuencias, la frecuencia absoluta acumulada de un valor (capítulo 1) es el rango de la última aparición de ese valor. Por tanto, para localizar el rango $6$ se busca el primer valor cuya frecuencia acumulada alcance al menos $6$. Para el valor $5$, la frecuencia acumulada es $2+1+1=4$ y para el valor $7$ es $4+2=6$. Así se obtiene $Q_3=7$ sin volver a escribir la lista completa.

En el gráfico, el eje horizontal representa el rango $k$ y el eje vertical, el valor $x_{(k)}$ que ocupa ese rango.

::grafico{xmin=-0.3 xmax=9 ymin=-0.6 ymax=11.6 nomi="k,xₖ" punti="1,2;2,2;3,4;4,5;5,7;6,7;7,8;8,10" segmenti="2,0,2,2;6,0,6,7" titolo="Los puntos representan los valores en orden de rango. Las rectas verticales en los rangos 2 y 6 llegan al primer y al tercer cuartil, respectivamente."}
:::

:::attenzione
Los programas de cálculo utilizan reglas distintas para los cuantiles y los resultados pueden diferir cuando $np$ no es entero. Para los datos $2,6,10,18,30$, la regla del rango superior da $Q_1=6$ porque $\lceil5\cdot0{,}25\rceil=\lceil1{,}25\rceil=2$. Otra regla habitual utiliza el rango $(n+1)p$ y, cuando no es entero, toma un valor intermedio entre los dos datos contiguos mediante un procedimiento llamado interpolación lineal. Aquí $(5+1)\cdot0{,}25=1{,}5$ está a mitad de camino entre el primer rango y el segundo, por lo que el cuartil es $\dfrac{2+6}{2}=4$. Por tanto, dos cuartiles calculados con reglas distintas no son directamente comparables.
:::

:::definizione{#moda titolo="Moda"}
En una encuesta sobre el color preferido, el rojo, el azul y el verde aparecen $5$, $5$ y $2$ veces, respectivamente. Una **moda** es una modalidad de frecuencia máxima, por lo que en esta encuesta hay dos modas, el rojo y el azul. La moda es la única medida de posición de este capítulo que también se puede calcular para una variable cualitativa nominal (capítulo 1), porque solo requiere contar las respuestas.

Cuando los datos se agrupan en clases de distinta amplitud, se comparan las densidades de frecuencia del histograma (capítulo 1). Con $8$ esperas de duración comprendida en $[0,2)$ minutos y $12$ en $[2,8)$ minutos, la clase con más esperas es $[2,8)$, pero la densidad de la primera clase es de $\dfrac82=4$ esperas por minuto y la de la segunda es de $\dfrac{12}{6}=2$ esperas por minuto. La **clase modal** es la clase de densidad de frecuencia máxima, es decir, la que tiene el rectángulo más alto del histograma. En este caso es $[0,2)$.
:::

:::osservazione
En la serie $1,2,4,4,4,4,6,9$, el tercer cuartil ocupa el rango $\lceil8\cdot0{,}75\rceil=6$ y vale $4$. Hay seis datos menores o iguales que $4$, es decir, el $75\,\%$ de los ocho datos, mientras que solo hay dos datos estrictamente menores que $4$, es decir, el $25\,\%$. Las dos proporciones son muy distintas porque el valor $4$ se repite cuatro veces.

Para todo cuantil calculado con la regla del rango superior, si se toma $k=\lceil np\rceil$, se cumplen dos desigualdades.

- La proporción de datos menores o iguales que $q_p$ es al menos $p$ porque los datos de rango $1$ a $k$ son menores o iguales que $x_{(k)}$ y se cumple $\dfrac kn\ge p$.
- La proporción de datos estrictamente menores que $q_p$ es menor que $p$ porque estos datos ocupan rangos anteriores a $k$, de modo que hay como máximo $k-1$, y se cumple $k-1<np$ dado que $k$ es el menor entero mayor o igual que $np$.

Con la función de distribución empírica del capítulo 1, las dos desigualdades se escriben $F_n(q_p)\ge p$ y $F_n(q_p^-)<p$, por lo que el cuantil es el punto en el que la gráfica de $F_n$ alcanza o supera de un salto el nivel $p$. Por tanto, la frase «el tercer cuartil deja por debajo de él el $75\,\%$ de los datos» debe interpretarse como «al menos el $75\,\%$ de los datos son menores o iguales que $Q_3$».

::grafico{xmin=-1 xmax=10.5 ymin=-0.08 ymax=1.16 nomi="x,Fₙ(x)" linee="-0.6,0 1,0;1,0.125 2,0.125;2,0.25 4,0.25;4,0.75 6,0.75;6,0.875 9,0.875;9,1 10,1" punti="1,0,vuoto;1,0.125,pieno;2,0.125,vuoto;2,0.25,pieno;4,0.25,vuoto;4,0.75,pieno;6,0.75,vuoto;6,0.875,pieno;9,0.875,vuoto;9,1,pieno" segmenti="-0.6,0.75,4,0.75;4,0,4,0.25" etichette="-0.95,0.79,0,75;-0.95,0.29,0,25" titolo="Función de distribución empírica de $1,2,4,4,4,4,6,9$. El salto en $4$ va de $\dfrac{2}{8}$ a $\dfrac{6}{8}$ y alcanza el nivel $\dfrac{3}{4}$, por lo que $Q_3=4$."}
:::

::::teorema{#centro-assoluto titolo="Mínimo de la suma de las distancias absolutas"}
Tres casas se encuentran a lo largo de una carretera recta, en los kilómetros $1$, $2$ y $9$. Si se fija un punto de encuentro en el kilómetro $2$, que es la mediana de los tres datos, la distancia total desde las tres casas es de $1+0+7=8$ kilómetros. En el kilómetro $4$, que corresponde a la media, la distancia total es de $3+2+5=10$ kilómetros.

Sean $x_1,\ldots,x_n$ datos reales, con $n\ge1$. La suma de las distancias de los datos a un número $c$, es decir, $S(c)=\sum_i |x_i-c|$, es mínima cuando $c$ es la mediana. Si $n$ es par, cualquier valor comprendido entre los dos datos centrales minimiza la suma, de modo que tomar su media como mediana es un convenio. El teorema precisa en qué sentido la mediana es un centro de los datos.

::grafico{f="abs(x-1)+abs(x-2)+abs(x-9)" xmin=-0.8 xmax=11 ymin=-1 ymax=23 nomi="c,S(c)" legenda=0 punti="2,8,pieno;4,10,pieno" segmenti="2,0,2,8;4,0,4,10" etichette="2.2,6.2,(2, 8);4.2,11.6,(4, 10)" titolo="Gráfica de $S(c)=|1-c|+|2-c|+|9-c|$. La función es lineal a trozos y alcanza el mínimo $8$ en la mediana $c=2$. En la media $c=4$ vale $10$."}

:::dimostrazione
Se ordenan los datos y se empareja el menor con el mayor, el segundo con el penúltimo y así sucesivamente. Para un par $a\le b$, la suma $|a-c|+|b-c|$ toma los siguientes valores.

- $(c-a)+(b-c)=b-a$ si $c\in[a,b]$.
- $(a-c)+(b-c)=b-a+2(a-c)$, mayor que $b-a$, si $c<a$.
- $(c-a)+(c-b)=b-a+2(c-b)$, mayor que $b-a$, si $c>b$.

Por tanto, la contribución de cada par es mínima exactamente cuando $c$ está en el intervalo $[a,b]$ del par. Los intervalos de los pares están encajados, es decir, cada uno contiene al siguiente, porque al pasar de un par al siguiente el dato de la izquierda aumenta o se mantiene y el de la derecha disminuye o se mantiene. Así, todo $c$ del intervalo del par central pertenece a todos los intervalos y minimiza a la vez todas las contribuciones. Para $n$ par, este es el intervalo entre los dos datos centrales. Para $n$ impar queda además el dato central sin pareja, cuya contribución $|x_{(m+1)}-c|$ alcanza su mínimo, igual a $0$, para $c=x_{(m+1)}$. Con los datos $1,2,9$, el par $(1,9)$ aporta al menos $8$ y el dato $2$ al menos $0$, por lo que el mínimo de $S$ es $8$ y se alcanza en $c=2$.
:::
::::

## Varianza descriptiva y varianza corregida

:::definizione{#varianza titolo="Varianza y desviación típica"}
Los tiempos $4,4,4$ y los tiempos $1,4,7$, en minutos, tienen la misma media, $4$ minutos, pero solo en el segundo grupo son distintos entre sí. Para medir esta diferencia se calcula, para cada dato, la desviación respecto de la media $x_i-\bar x$, positiva si el dato está por encima de la media y negativa si está por debajo. Para $1,4,7$, las desviaciones son $-3$, $0$ y $3$.

La suma de las desviaciones con su signo es siempre cero porque $\sum_i(x_i-\bar x)=\sum_i x_i-n\bar x$ y $\sum_i x_i=n\bar x$ por la definición de media. Por ello se suman los cuadrados de las desviaciones, que son positivos o nulos. Para $1,4,7$, la suma es $9+0+9=18\,\mathrm{min^2}$ y para $4,4,4$ es $0$. Si se denota esta suma por $D$, se definen las siguientes medidas.
$$
D=\sum_{i=1}^{n}(x_i-\bar x)^2,\qquad
v=\frac{D}{n},\qquad
s^2=\frac{D}{n-1}\quad(n>1).
$$

- La **varianza descriptiva** $v$ es la media de los cuadrados de las desviaciones. Para $1,4,7$ vale $\dfrac{18}{3}=6\,\mathrm{min^2}$. Se utiliza cuando solo interesan los datos recogidos.
- La **varianza muestral corregida** $s^2$, que se lee «ese al cuadrado», se obtiene dividiendo la misma suma por $n-1$. Para $1,4,7$ vale $\dfrac{18}{2}=9\,\mathrm{min^2}$. Se utiliza cuando los datos forman una muestra (capítulo 1) y se quiere conocer la dispersión de toda la población de la que proceden.

El divisor $n-1$ se debe a que se desconoce la media de la población, de modo que las desviaciones se calculan respecto de la media de la muestra $\bar x$. Por el teorema sobre el mínimo de la suma de los cuadrados de las desviaciones, que se verá más adelante en este capítulo, la suma de los cuadrados de las distancias de los datos a un número es mínima cuando ese número es $\bar x$. Por tanto, $D$ es menor o igual que la misma suma calculada respecto de la media de la población. Por ejemplo, si la población de la que proceden los tiempos $1,4,7$ tuviera una media de $5$ minutos, esa suma valdría $16+1+4=21\,\mathrm{min^2}$, mientras que $D=18\,\mathrm{min^2}$. Al dividir por $n-1$ en lugar de por $n$ se obtiene un valor mayor que compensa esta diferencia. En el capítulo 9 se demuestra que la compensación es exacta en promedio sobre todas las muestras posibles.

Si los datos corresponden a las $N$ unidades de una población finita, la varianza de la población es su varianza descriptiva, con divisor $N$.

La varianza se expresa en el cuadrado de la unidad de los datos, por ejemplo, en minutos cuadrados. Su raíz cuadrada recupera la unidad de los datos y se llama **desviación típica**. La raíz cuadrada de $v$ es la desviación típica descriptiva, $s=\sqrt{s^2}$ es la desviación típica corregida y la raíz cuadrada de la varianza de la población es la desviación típica de la población. Para $1,4,7$ se tiene $s=\sqrt9=3\,\mathrm{min}$. La desviación típica vuelve a aparecer en los intervalos de confianza y en los contrastes de hipótesis de los capítulos 10 y 11.
:::

:::esempio{titolo="Dos divisores para las mismas desviaciones"}
Tres tiempos de fabricación son $2,4,6$ minutos. La media vale $4\,\mathrm{min}$, por lo que las desviaciones son $-2,0,2$ minutos y la suma de sus cuadrados vale $8\,\mathrm{min^2}$. Las dos medidas valen
$$
v=\frac{8}{3}\,\mathrm{min^2},
\qquad
s^2=\frac{8}{2}\,\mathrm{min^2}=4\,\mathrm{min^2}.
$$
Las desviaciones típicas son $\sqrt v=\sqrt{\dfrac83}\approx1{,}63\,\mathrm{min}$ y $s=2\,\mathrm{min}$.
:::

:::osservazione
Los datos $2,2,2,5$ tienen media $2{,}75$, como se ha visto al estudiar la media ponderada. La desviación $-0{,}75$ aparece tres veces y la desviación $2{,}25$ una vez, por lo que
$$
D=3\cdot(-0{,}75)^2+1\cdot2{,}25^2=1{,}6875+5{,}0625=6{,}75,
$$
de donde $v=\dfrac{6{,}75}{4}=1{,}6875$ y $s^2=\dfrac{6{,}75}{3}=2{,}25$.

En una tabla de frecuencias absolutas, el cuadrado de la desviación del valor $a_j$ aparece $n_j$ veces, por lo que $D=\sum_j n_j(a_j-\bar x)^2$. Con las frecuencias relativas $f_j=\dfrac{n_j}{n}$ se obtiene directamente $v=\sum_j f_j(a_j-\bar x)^2$. El divisor para obtener $s^2$ es $n-1$, donde $n$ es el número de observaciones, no el número de filas de la tabla. En el ejemplo hay dos filas y cuatro observaciones y el divisor es $3$.
:::

## Identidades de cálculo y cambios de escala

::::teorema{#trasformazioni titolo="Desviaciones, fórmula de la varianza y transformaciones"}
Para los datos $1,4,7$, la media de los cuadrados es $\dfrac{1+16+49}{3}=22$ y el cuadrado de la media es $16$. La diferencia $6$ es la varianza descriptiva obtenida a partir de las desviaciones. Al multiplicar los datos por $2$ y sumar $10$ se obtienen $12,18,24$, con media $18=10+2\cdot4$ y varianza descriptiva $\dfrac{36+0+36}{3}=24=2^2\cdot6$.

Una transformación de los datos de la forma $y=a+bx$, con $a$ y $b$ números reales, se llama transformación afín o cambio afín. El número $a$ desplaza el cero de la escala y el número $b$ cambia la unidad de medida. Por ejemplo, la conversión de grados Celsius a grados Fahrenheit viene dada por $y=32+\dfrac95x$.

Para $n\ge1$ datos reales de media $\bar x$ se tiene
$$
\sum_{i=1}^{n}(x_i-\bar x)=0,\qquad
v=\frac{1}{n}\sum_{i=1}^n x_i^2-\bar x^2.
$$
Si cada dato se transforma según $y_i=a+bx_i$ con $a,b$ reales, entonces
$$
\bar y=a+b\bar x,\qquad
v_y=b^2v_x,\qquad
s_y=|b|s_x\quad(n>1).
$$
La fórmula con los cuadrados permite obtener $v$ a partir de la media y de la media de los cuadrados, sin calcular las desviaciones una a una. Las reglas de transformación permiten obtener las medidas descriptivas de los datos convertidos sin volver a escribir los datos.

:::dimostrazione
Por la definición de media, $\sum_i x_i=n\bar x$, por lo que $\sum_i(x_i-\bar x)=n\bar x-n\bar x=0$. Para la varianza se desarrolla el cuadrado $(x_i-\bar x)^2=x_i^2-2\bar xx_i+\bar x^2$, se suma respecto de $i$ y se vuelve a sustituir $\sum_i x_i=n\bar x$. Así se obtiene
$$
\begin{aligned}
D
&=\sum_i x_i^2-2\bar x\sum_i x_i+n\bar x^2\\[6pt]
&=\sum_i x_i^2-2\bar x\cdot n\bar x+n\bar x^2\\[6pt]
&=\sum_i x_i^2-n\bar x^2.
\end{aligned}
$$
Al dividir por $n$ se obtiene la fórmula de $v$. Para los datos transformados se tiene $\bar y=\dfrac1n\sum_i(a+bx_i)=\dfrac{na+b\sum_i x_i}{n}=a+b\bar x$. Se deduce que $y_i-\bar y=b(x_i-\bar x)$, de modo que el cuadrado de cada desviación se multiplica por $b^2$ y el mismo factor multiplica a $D$, $v$ y $s^2$. Como $\sqrt{b^2}=|b|$, la desviación típica se multiplica por $|b|$.
:::
::::

:::esempio{titolo="Desplazamiento del cero y cambio de unidad"}
Tres temperaturas tienen media $20\,^\circ\mathrm{C}$ y desviación típica corregida $5\,^\circ\mathrm{C}$. Para pasar a la escala Fahrenheit se utiliza $y=32+\dfrac{9}{5}x$. La nueva media es $32+\dfrac95\cdot20=68\,^\circ\mathrm{F}$ y la nueva desviación típica es $\dfrac95\cdot5=9\,^\circ\mathrm{F}$. El sumando $32$ interviene en el cálculo de la media. En la desviación típica solo interviene el factor $\dfrac{9}{5}$ porque cada desviación es una diferencia entre dos temperaturas y en la diferencia se cancela el desplazamiento del cero.
:::

:::osservazione
Si $b>0$, la transformación $y=a+bx$ conserva el orden de las observaciones, por lo que cada dato conserva su rango. Así, la mediana y los cuantiles se transforman con la misma fórmula $a+bx$ y la diferencia $Q_3-Q_1$ entre el tercer cuartil y el primero, llamada recorrido intercuartílico, se multiplica por $b$. Si $b<0$, se invierte el orden y el dato de rango $n+1-k$ entre las $x$ pasa a ser el dato de rango $k$ entre las $y$. Para determinar un cuantil se utiliza entonces $y_{(k)}=a+bx_{(n+1-k)}$. La mediana se sigue transformando según $a+b\operatorname{Med}(x)$ porque los dos valores centrales intercambian sus posiciones y su media se transforma con la misma fórmula.
:::

:::attenzione
Con la regla del rango superior, el cambio de signo $y=-x$ puede modificar el recorrido intercuartílico $Q_3-Q_1$, mientras que deja inalterado el recorrido, es decir, la diferencia entre el dato máximo y el mínimo. En los datos $0,1,2,10$, el primer y el tercer cuartil ocupan los rangos $\lceil4\cdot0{,}25\rceil=1$ y $\lceil4\cdot0{,}75\rceil=3$, por lo que valen $0$ y $2$ y el recorrido intercuartílico vale $2$. Tras el cambio de signo, los datos ordenados son $-10,-2,-1,0$ y los mismos rangos dan los cuartiles $-10$ y $-1$, con recorrido intercuartílico $9$. El recorrido vale $10$ tanto antes como después.

La diferencia se debe a que los rangos $1$ y $3$ no son simétricos en la lista de cuatro datos, ya que el simétrico del rango $1$ es el rango $4$. Antes del cambio de signo, el dato alejado de los demás, $10$, ocupa el rango $4$ y queda fuera de los dos cuartiles. Tras el cambio de signo pasa a ser $-10$, ocupa el rango $1$ y coincide con el primer cuartil.
:::

:::osservazione
Los grupos $1,3$ y $7,9$ tienen medias $2$ y $8$ y la media de los cuatro datos juntos es $5$. Las sumas de los cuadrados de las desviaciones dentro de los grupos son $D_1=1+1=2$ y $D_2=1+1=2$. Para los cuatro datos, la suma de los cuadrados de las desviaciones respecto de $5$ es $16+4+4+16=40$, que también es igual a $2+2+2\cdot(2-5)^2+2\cdot(8-5)^2$.

En términos generales, sean dos grupos disjuntos de tamaños $n_1,n_2$, con medias $\bar x_1,\bar x_2$ y sumas de los cuadrados de las desviaciones internas $D_1,D_2$, y sea $\bar x$ la media global. La suma de los cuadrados de las desviaciones respecto de $\bar x$ es
$$
D=D_1+D_2+n_1(\bar x_1-\bar x)^2+n_2(\bar x_2-\bar x)^2.
$$
Para deducir esta expresión se escribe $x_i-\bar x=(x_i-\bar x_1)+(\bar x_1-\bar x)$ para un dato del primer grupo y se suman los cuadrados en ese grupo. Se obtiene
$$
\sum_{i\in\text{gr. 1}}(x_i-\bar x)^2=D_1+2(\bar x_1-\bar x)\sum_{i\in\text{gr. 1}}(x_i-\bar x_1)+n_1(\bar x_1-\bar x)^2=D_1+n_1(\bar x_1-\bar x)^2.
$$
El término central es cero porque las desviaciones respecto de la media de cada grupo suman cero. El mismo cálculo se aplica al segundo grupo y al sumar los dos resultados se obtiene la fórmula. Por tanto, la dispersión global combina la dispersión dentro de los grupos y la que se debe a las distancias entre las medias de los grupos y la media global.
:::

::::teorema{#centro-quadratico titolo="Mínimo de la suma de los cuadrados de las desviaciones"}
Para los datos $0,1,5$, cuya media es $2$, la suma de los cuadrados de las distancias de los datos a $2$ vale $4+1+9=14$. Respecto de $1$, que es la mediana, la misma suma vale $1+0+16=17$.

Sean $x_1,\ldots,x_n$ datos reales con $n\ge1$. Entre todos los números reales $c$, la suma $\sum_i(x_i-c)^2$ alcanza su mínimo en $c=\bar x$. Por tanto, la media es el centro de los datos si se utilizan los cuadrados de las distancias, mientras que si se utilizan las distancias sin elevarlas al cuadrado, el centro es la mediana. El teorema explica el divisor $n-1$ de la varianza corregida y el mismo criterio se utiliza para construir la recta de regresión del capítulo 12.

::grafico{f="x^2+(x-1)^2+(x-5)^2" xmin=-0.8 xmax=5 ymin=-0.5 ymax=45 nomi="c,Q(c)" legenda=0 punti="2,14,pieno;1,17,pieno" segmenti="2,0,2,14;1,0,1,17" etichette="2.2,10,(2, 14);0.15,12.5,(1, 17)" titolo="Gráfica de $Q(c)=c^2+(c-1)^2+(c-5)^2$ para los datos $0,1,5$. La parábola tiene el vértice en la media $c=2$, donde vale $D=14$. En la mediana $c=1$ vale $17$."}

:::dimostrazione
Se escribe $x_i-c=(x_i-\bar x)+(\bar x-c)$ y se desarrolla el cuadrado. Así se obtiene
$$
\sum_i(x_i-c)^2=\sum_i(x_i-\bar x)^2+2(\bar x-c)\sum_i(x_i-\bar x)+n(\bar x-c)^2.
$$
El término central es cero porque $2(\bar x-c)$ no depende de $i$ y se cumple $\sum_i(x_i-\bar x)=0$. Se obtiene
$$
\sum_i(x_i-c)^2=D+n(\bar x-c)^2.
$$
El término que se suma a $D$ es no negativo y solo se anula para $c=\bar x$, por lo que en ese punto se encuentra el mínimo. La fórmula también indica cuánto aumenta la suma cuando el centro se aleja de la media. Para los datos $0,1,5$ y el centro $1$ da $14+3\cdot(2-1)^2=17$, el mismo valor obtenido al sumar $1+0+16$.
:::
::::

## Medidas de dispersión absolutas y relativas

:::definizione{#dispersione titolo="Recorrido, recorrido intercuartílico y coeficiente de variación"}
Los tiempos de espera de $5,10,15,20,50$ minutos de la introducción abarcan $50-5=45$ minutos. El primer y el tercer cuartil ocupan los rangos $\lceil5\cdot0{,}25\rceil=2$ y $\lceil5\cdot0{,}75\rceil=4$, por lo que valen $10$ y $20$ minutos y distan $10$ minutos entre sí. Si la espera más larga fuera de $100$ minutos, la primera distancia pasaría a ser de $95$ minutos y la segunda seguiría siendo de $10$.

El **recorrido** es la diferencia entre el dato máximo y el mínimo. El **recorrido intercuartílico** es la diferencia $\operatorname{IQR}=Q_3-Q_1$. La sigla procede del inglés *interquartile range*. Entre $Q_1$ y $Q_3$ se encuentra aproximadamente la mitad central de los datos, por lo que el recorrido intercuartílico mide la dispersión de la parte central. Ambas medidas se expresan en la misma unidad que los datos. El recorrido depende únicamente de los dos datos extremos. Cuando los cuartiles ocupan rangos intermedios, el recorrido intercuartílico depende de esos dos datos y no cambia si solo varía el valor del máximo o del mínimo.

Una desviación típica de $8\,\mathrm{mL}$ representa el $4\,\%$ de una capacidad media de $200\,\mathrm{mL}$ y el $0{,}4\,\%$ de una capacidad media de $2000\,\mathrm{mL}$. El **coeficiente de variación** es el cociente entre la desviación típica y la media,
$$
\operatorname{CV}=\frac{s}{\bar x},
$$
donde $s$ es la desviación típica corregida. Para una población completa se utiliza la desviación típica de la población. El coeficiente es adimensional, también se expresa en porcentaje y permite comparar la dispersión de grupos con medias distintas. Se calcula para mediciones en una escala de razón (capítulo 1), con un cero que indica la ausencia de la magnitud y con media positiva. Si el cero es convencional, el coeficiente cambia al desplazarlo, como se verá más adelante en el ejemplo de las temperaturas.
:::

:::esempio{titolo="Comparación de procesos con niveles distintos"}
Dos líneas de producción fabrican envases de capacidad media $200\,\mathrm{mL}$ y $500\,\mathrm{mL}$, respectivamente. Las desviaciones típicas corregidas son $8\,\mathrm{mL}$ y $15\,\mathrm{mL}$. Los coeficientes de variación son
$$
\operatorname{CV}_1=\frac{8}{200}=0{,}04,\qquad
\operatorname{CV}_2=\frac{15}{500}=0{,}03,
$$
es decir, el $4\,\%$ y el $3\,\%$. La segunda línea tiene la mayor desviación típica en mililitros, mientras que la primera presenta la mayor dispersión en relación con su propia media. Al convertir las capacidades a litros, el numerador y el denominador de cada cociente se dividen por $1000$, por lo que los coeficientes no cambian.
:::

:::attenzione
El coeficiente de variación depende de la posición del cero de la escala. Unas temperaturas con media $20\,^\circ\mathrm{C}$ y desviación típica $5\,^\circ\mathrm{C}$ dan el cociente $\dfrac{5}{20}=0{,}25$. En kelvin, las mismas mediciones tienen media $293{,}15\,\mathrm{K}$ y desviación típica $5\,\mathrm{K}$ porque al pasar a kelvin se suma $273{,}15$ a cada dato y las desviaciones se mantienen. Por tanto, el cociente pasa a ser $\dfrac{5}{293{,}15}\approx0{,}017$ aunque las temperaturas medidas sean las mismas.

Una media cercana a cero también hace que el coeficiente sea inestable. Con $s=1$ y media $0{,}1$, el coeficiente vale $10$. Si la media pasa a ser $0{,}2$, el coeficiente baja a $5$.
:::

## Diagrama de caja y observaciones fuera de los límites

:::definizione{#boxplot titolo="Diagrama de caja y regla de los límites"}
El **diagrama de caja y bigotes**, también llamado diagrama de caja, resume una lista de datos sobre el eje de valores mediante los siguientes elementos.

- Una caja que va del primer al tercer cuartil, con una línea interior que indica la mediana.
- Dos bigotes, es decir, dos segmentos que parten de los lados de la caja y llegan a dos datos observados.
- Un punto aislado por cada dato alejado de los demás.

La longitud de los bigotes se determina mediante dos umbrales, llamados límites, que se calculan con la regla propuesta por el estadístico John Tukey. Se tiene
$$
L=Q_1-1{,}5\operatorname{IQR},\qquad
U=Q_3+1{,}5\operatorname{IQR}.
$$
Los límites son umbrales que se utilizan en el cálculo y no se dibujan. El bigote inferior llega hasta el menor dato mayor o igual que $L$ y el bigote superior, hasta el mayor dato menor o igual que $U$. Por tanto, un dato igual a uno de los límites se considera interior. Los datos que quedan estrictamente fuera del intervalo $[L,U]$ se representan mediante puntos aislados y se llaman **valores atípicos** según la regla de Tukey (en inglés, *outlier*).

Al representar varios diagramas de caja en la misma escala se pueden comparar varios grupos.
:::

:::esempio{titolo="De los cuartiles a los bigotes"}
Para los datos $2,3,4,5,6,7,8,18$ se tiene $n=8$. Los cuartiles ocupan los rangos $\lceil8\cdot0{,}25\rceil=2$ y $\lceil8\cdot0{,}75\rceil=6$, por lo que $Q_1=3$ y $Q_3=7$, mientras que la mediana es $\dfrac{5+6}{2}=5{,}5$. Como $\operatorname{IQR}=4$ y $1{,}5\cdot4=6$, los límites son $L=3-6=-3$ y $U=7+6=13$. El dato $18$ supera el límite superior, por lo que es un valor atípico. Así, los bigotes terminan en $2$ y en $8$, el menor y el mayor de los datos comprendidos entre los límites. En el gráfico se ven la caja de $3$ a $7$, la mediana $5{,}5$, los bigotes que llegan hasta $2$ y $8$ y el punto aislado $18$.

::grafico{xmin=0 xmax=20 ymin=-0.6 ymax=1.7 nomi="x,y" poligoni="3,0.65 7,0.65 7,1.35 3,1.35" linee="3,0.65 7,0.65 7,1.35 3,1.35 3,0.65;2,1 3,1;7,1 8,1;2,0.86 2,1.14;8,0.86 8,1.14;5.5,0.65 5.5,1.35" punti="18,1,pieno" titolo="Valores observados en el eje x."}
:::

:::osservazione
La longitud de la caja es el recorrido intercuartílico y la posición de la mediana dentro de la caja muestra cómo se distribuye la mitad central de los datos. En el ejemplo anterior, la mediana $5{,}5$ dista $2{,}5$ de $Q_1$ y $1{,}5$ de $Q_3$.

El diagrama de caja solo conserva unos pocos números de la lista, por lo que listas distintas pueden dar el mismo gráfico. Las listas $1,2,3,4,5$ y $1,2,3,3,3,4,5$ tienen ambas $Q_1=2$, mediana $3$, $Q_3=4$ y bigotes que llegan hasta $1$ y $5$. Por tanto, el gráfico no indica cuántos datos hay.

El valor atípico $18$ del ejemplo anterior puede deberse a un error de registro o ser un valor real pero poco frecuente. Para distinguir los dos casos se revisa cómo se recogió el dato.
:::

:::esempio{titolo="Comparación de dos diagramas de caja"}
Dos secciones de una fábrica producen lotes que se miden en la misma unidad. En la primera se observan $Q_1=12$, mediana $14$ y $Q_3=18$. En la segunda se observan $Q_1=16$, mediana $18$ y $Q_3=20$. La mediana de la segunda sección coincide con el tercer cuartil de la primera. Por tanto, en la segunda sección al menos la mitad de los lotes miden como mínimo $18$, mientras que en la primera al menos tres cuartas partes de los lotes miden como máximo $18$. Así, las mediciones de la segunda sección se desplazan hacia valores más altos.

El recorrido intercuartílico vale $20-16=4$ en la segunda sección y $18-12=6$ en la primera, por lo que la mitad central de las mediciones está menos dispersa en la segunda sección. Para comparar los recorridos también se necesitan el dato mínimo y el máximo de cada sección, incluidos los posibles valores atípicos.

::grafico{xmin=0 xmax=23 ymin=-0.3 ymax=3.3 nomi="x,y" poligoni="12,0.6 18,0.6 18,1.4 12,1.4;16,1.9 20,1.9 20,2.7 16,2.7" linee="12,0.6 18,0.6 18,1.4 12,1.4 12,0.6;14,0.6 14,1.4;16,1.9 20,1.9 20,2.7 16,2.7 16,1.9;18,1.9 18,2.7" segmenti="18,1.4,18,1.9" etichette="2,1,sección 1;2,2.3,sección 2" titolo="Cajas de las dos secciones en la misma escala, sin bigotes porque se desconocen los extremos. La línea discontinua une el tercer cuartil de la primera sección con la mediana de la segunda, ambos iguales a $18$."}
:::

## Tipificación y forma de la distribución

:::definizione{#standardizzazione titolo="Puntuación tipificada"}
En un grupo de mediciones con media $70$ y desviación típica $6$, la medición $58$ presenta una desviación de $58-70=-12$ respecto de la media. Como $\dfrac{-12}{6}=-2$, la medición $58$ se sitúa dos desviaciones típicas por debajo de la media y el número $-2$ es su puntuación tipificada.

En términos generales, para un conjunto de $n>1$ observaciones con desviación típica corregida $s>0$, la **puntuación tipificada** de $x_i$ es
$$
z_i=\frac{x_i-\bar x}{s}.
$$
El signo de $z_i$ indica a qué lado de la media se encuentra el dato y el valor absoluto $|z_i|$ indica cuántas desviaciones típicas lo separan de la media. La puntuación es adimensional. Sirve para comparar datos medidos en escalas distintas, como en el ejemplo siguiente, y en el capítulo 6 para calcular las probabilidades de la distribución normal con una sola tabla.

La fórmula inversa $x_i=\bar x+s z_i$ devuelve una puntuación tipificada a la escala de los datos. Con media $70$ y desviación típica $6$, a la puntuación $z=1$ le corresponde el dato $76$. Si todos los datos coinciden, $s=0$ y la división no está definida.
:::

:::esempio{titolo="Comparación de dos mediciones"}
Una prueba tiene media $64$ y desviación típica $8$. La puntuación $76$ se sitúa $\dfrac{76-64}{8}=1{,}5$ desviaciones típicas por encima de la media. En una segunda prueba con media $72$ y desviación típica $4$, la puntuación $78$ tiene el mismo valor tipificado porque $\dfrac{78-72}{4}=1{,}5$.

En cambio, la proporción de resultados inferiores depende también de la forma de la distribución de las puntuaciones, es decir, de cómo se distribuyen en torno a la media. Las listas $-1,-1,2$ y $-2,1,1$, por ejemplo, tienen ambas media $0$ y desviación típica corregida $\sqrt3$, por lo que al valor $0$ le corresponde en ambas la puntuación tipificada $0$. En la primera lista hay dos de los tres datos por debajo del valor $0$ y en la segunda, solo uno.
:::

:::osservazione
En la serie $1,2,2,3,22$ hay cuatro datos entre $1$ y $3$, mientras que el dato $22$ está mucho más a la derecha. La disposición de los datos sobre el eje, es decir, dónde se concentran, si hay huecos entre grupos de valores y hacia qué lado se extienden, se llama **forma de la distribución**. Una distribución tiene una **cola a la derecha** cuando algunos datos se alejan del centro hacia los valores altos mucho más de lo que los demás se alejan hacia los valores bajos. También se dice que es asimétrica a la derecha. En la serie, el dato $22$ forma una cola a la derecha y eleva la media a $6$, mientras que la mediana sigue siendo $2$.

La tipificación es el cambio afín $z=-\dfrac{\bar x}{s}+\dfrac1s\,x$, con coeficiente $b=\dfrac{1}{s}$ positivo. Por tanto, según el teorema sobre las transformaciones, conserva el orden de los datos y hace que la media pase a ser $0$ y la desviación típica corregida, $1$. Desplaza el eje y multiplica todas las distancias entre los datos por el mismo número $\dfrac1s$, de modo que la forma se mantiene. En particular, la cola sigue a la derecha y se conservan los huecos entre grupos de valores.
:::

:::osservazione
Los dos conjuntos $2,3,4,5,6$ y $2,3,4,5,26$ solo difieren en el dato más alto. La mediana y los cuartiles son los datos de rango $3$, $2$ y $4$, de modo que coinciden en ambos conjuntos y valen $4$, $3$ y $5$. En cambio, las medias valen $4$ y $8$ y las desviaciones típicas corregidas, aproximadamente $1{,}58$ y $10{,}12$.

La mediana y el recorrido intercuartílico dependen únicamente de los datos que ocupan determinados rangos, por lo que en este ejemplo no cambian mientras el dato más alto siga siendo el más alto. La media y la desviación típica utilizan los valores de todos los datos, de modo que se ven afectadas por el dato $26$ y la diferencia entre la media y la mediana muestra el peso de ese dato.

::grafico{xmin=0 xmax=28 ymin=-0.2 ymax=3 nomi="x,y" punti="2,2;3,2;4,2;5,2;6,2;2,1;3,1;4,1;5,1;26,1" linee="4,1.7 4,2.3;8,0.7 8,1.3" segmenti="4,0.75,4,1.25" etichette="3.4,2.55,media y mediana 4;8.4,1.5,media 8;3.4,0.4,mediana 4" titolo="Los dos conjuntos $2,3,4,5,6$ (arriba) y $2,3,4,5,26$ (abajo). Las líneas continuas indican las medias $4$ y $8$. La línea discontinua indica la mediana $4$ del segundo conjunto."}
:::
