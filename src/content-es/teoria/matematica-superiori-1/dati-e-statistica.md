---
titolo: "Datos y estadística descriptiva"
sommario: "Recogida de datos, frecuencias, lectura de gráficos e histogramas, media, mediana, moda y dispersión."
---

## Qué se observa

:::definizione{#dati titolo="Población, muestra y carácter"}
Un estudio estadístico recoge información sobre un grupo de personas u objetos para describirlo mediante números. Cada persona u objeto sobre el que se recoge información es una **unidad estadística**.

La **población** es el conjunto de todas las unidades a las que se refiere el estudio. Cuando solo se observa una parte de la población, las unidades observadas forman la **muestra**. El **carácter**, también llamado variable, es la propiedad que se mide o se registra en cada unidad. Las **modalidades** son los valores o las categorías que puede adoptar el carácter. Para el carácter «medio de transporte», algunas modalidades son la bicicleta, el autobús y el tren.

Se quiere estudiar el trayecto de casa al instituto de los alumnos matriculados en un centro durante el mes de octubre. La población está formada por todos los alumnos matriculados y la unidad estadística es el estudiante. De cada estudiante observado se registran tres caracteres.

- El medio de transporte habitual.
- El número de transbordos.
- El tiempo de viaje en minutos.

Si se miden los tiempos cada mañana, el mismo estudiante aporta varias observaciones, una por cada viaje. Por eso, en el recuento final se especifica si se cuentan viajes o estudiantes.
:::

:::esempio{titolo="Medición y registro"}
Hay dos tipos de caracteres.

- Un carácter **cualitativo** tiene como modalidades palabras o categorías. Es **nominal** si las categorías no tienen un orden y **ordinal** si lo tienen.
- Un carácter **cuantitativo** tiene como modalidades números. Es **discreto** si toma valores aislados, como los números enteros que se obtienen al contar. Es **continuo** si puede tomar cualquier valor de un intervalo, como una duración o una longitud.

En el estudio de los trayectos se distinguen los siguientes casos.

- El medio habitual es **cualitativo nominal** porque la bicicleta, el autobús y el tren son categorías sin orden.
- Una valoración expresada como insuficiente, adecuada o buena es cualitativa ordinal porque insuficiente precede a adecuada y adecuada precede a buena.
- El número de transbordos es cuantitativo discreto porque toma valores enteros como $0$, $1$, $2$, …
- La duración del viaje es cuantitativa continua porque puede tomar cualquier valor positivo de un intervalo, aunque el cuestionario pida registrarla en minutos enteros.

Un tiempo registrado como $12$ minutos, redondeado al minuto más próximo, corresponde a una duración comprendida entre $11{,}5$ minutos, extremo incluido, y $12{,}5$ minutos, extremo excluido. Los medios minutos se redondean hacia arriba, de modo que $11{,}5$ pasa a ser $12$ y $12{,}5$ pasa a ser $13$.
:::

:::attenzione
Para registrar los datos con mayor rapidez se pueden asignar códigos a los medios de transporte, por ejemplo, $1$ a la bicicleta, $2$ al autobús y $3$ al tren. Estos números son etiquetas. Al intercambiar los códigos $1$ y $3$, los viajes siguen siendo los mismos, mientras que la media de los códigos cambia. Con dos viajes en bicicleta y uno en tren, la media de los códigos es
$$
\frac{1+1+3}{3}=\frac53,
$$
y al intercambiar los códigos pasa a ser
$$
\frac{3+3+1}{3}=\frac73.
$$
Por tanto, la media de los códigos depende de la codificación elegida. Los recuentos o las proporciones de cada medio de transporte siguen teniendo sentido.
:::

## Frecuencias y denominadores

:::definizione{#frequenze titolo="Frecuencias absolutas y relativas"}
La **frecuencia absoluta** de una modalidad es el número de veces que aparece en los datos. Se representa por $n_i$, donde el índice $i$ numera las modalidades, de modo que $n_1$ corresponde a la primera, $n_2$ a la segunda y así sucesivamente. El **total** $N$ es el número de todas las observaciones. La **frecuencia relativa** $f_i$ es la frecuencia absoluta dividida entre el total $N>0$, es decir, la parte del total que presenta esa modalidad.

Las modalidades son **disjuntas**, es decir, ninguna observación pertenece a dos modalidades, y **exhaustivas**, es decir, cada observación pertenece a alguna modalidad. Con estas dos condiciones, cada observación se cuenta una sola vez.

El símbolo $\sum$, la letra griega sigma mayúscula, indica una suma. La expresión $\sum_i n_i$ se lee «suma de los $n_i$» y equivale a $n_1+n_2+\cdots$, hasta llegar a la última modalidad.

$$
N=\sum_i n_i,\qquad
f_i=\frac{n_i}{N},\qquad
\sum_i f_i=\frac{\sum_i n_i}{N}=1.
$$

El **porcentaje** se obtiene calculando $100f_i$ y añadiendo el símbolo $\%$. Por ejemplo, $f_i=0{,}4$ corresponde a $40\%$. Si el total es cero, no se puede calcular ninguna frecuencia relativa porque la división entre cero no está definida.

La **frecuencia acumulada** de un valor es el número de observaciones menores o iguales que ese valor. Se obtiene sumando la frecuencia de ese valor y las frecuencias de todos los valores que lo preceden. La frecuencia acumulada tiene sentido cuando los valores tienen un orden. Cabe preguntar cuántos estudiantes han leído como máximo dos libros o cuántas valoraciones son al menos adecuadas. En cambio, los medios de transporte no tienen un orden, por lo que colocar primero la bicicleta o el autobús cambiaría arbitrariamente los resultados de la frecuencia acumulada.
:::

:::esempio{titolo="Lectura de una tabla de frecuencias"}
Veinte estudiantes han registrado el número de libros leídos en un mes, por lo que $N=20$. La fila de los recuentos indica que $8$ estudiantes han leído exactamente dos libros. Su frecuencia relativa es $\dfrac{8}{20}=0{,}4=40\%$. La fila de las frecuencias acumuladas indica que $16$ estudiantes han leído como máximo dos libros. La proporción correspondiente es $\dfrac{16}{20}=80\%$.

| Libros leídos | $0$ | $1$ | $2$ | $3$ |
|---|---:|---:|---:|---:|
| Frecuencia absoluta | $3$ | $5$ | $8$ | $4$ |
| Frecuencia relativa | $15\%$ | $25\%$ | $40\%$ | $20\%$ |
| Frecuencia absoluta acumulada | $3$ | $8$ | $16$ | $20$ |

En el diagrama de barras, el eje horizontal representa el número $x$ de libros y la altura de cada barra es el número $n$ de estudiantes con ese valor.

::grafico{assi=0 xmin=-1.2 xmax=4.15 ymin=-1.3 ymax=10 vettori="-0.62,0,3.95,0;-0.62,0,-0.62,9.5" poligoni="-0.19,0 0.19,0 0.19,3 -0.19,3;0.81,0 1.19,0 1.19,5 0.81,5;1.81,0 2.19,0 2.19,8 1.81,8;2.81,0 3.19,0 3.19,4 2.81,4" etichette="-0.10,3.55,3;0.9,5.55,5;1.9,8.55,8;2.9,4.55,4;-0.1,-0.75,0;0.9,-0.75,1;1.9,-0.75,2;2.9,-0.75,3;3.78,-0.75,x;-0.93,9.45,n" titolo="$x$ es el número de libros y $n$, el número de estudiantes con ese valor"}

La frecuencia acumulada crece al sumar cada vez el recuento de la columna siguiente.
$$
\begin{aligned}
&\text{hasta } 0: && 3,\\[3pt]
&\text{hasta } 1: && 3+5=8,\\[3pt]
&\text{hasta } 2: && 8+8=16,\\[3pt]
&\text{hasta } 3: && 16+4=20.
\end{aligned}
$$
La frecuencia acumulada hasta el valor $x$ se representa por $N(x)$, por lo que $N(1)=8$ y $N(2)=16$. Si solo se dispusiera de la fila de las frecuencias acumuladas, se recuperaría la frecuencia de $2$ mediante la diferencia $N(2)-N(1)=16-8=8$. La última frecuencia acumulada coincide con el total $N=20$.

En el segundo gráfico, la frecuencia acumulada $N(x)$ se mantiene constante entre dos valores observados y aumenta de un salto en cada uno de ellos. La altura del salto es la frecuencia de ese valor. El punto relleno indica el valor de la frecuencia acumulada en el punto del salto y el círculo vacío, el valor que tenía justo antes del salto.

::grafico{xmin=-0.55 xmax=4.2 ymin=-0.65 ymax=22 nomi="x,N(x)" linee="-0.48,0 0,0;0,3 1,3;1,8 2,8;2,16 3,16;3,20 3.9,20" punti="0,0,vuoto;0,3,pieno;1,3,vuoto;1,8,pieno;2,8,vuoto;2,16,pieno;3,16,vuoto;3,20,pieno" etichette="0.23,4.3,3;1.25,9.4,8;2.24,17.4,16;3.30,20.7,20" titolo="El salto en $x=2$ añade a los estudiantes que han leído exactamente dos libros"}
:::

:::osservazione
Se comparan dos turnos de estudiantes.

- En el primer turno, $9$ estudiantes de un total de $18$ van en bicicleta.
- En el segundo turno, $12$ estudiantes de un total de $30$ van en bicicleta.

El segundo turno tiene más ciclistas porque $12>9$. En cambio, las proporciones de ciclistas son
$$
\frac{9}{18}=\frac12=0{,}5,\qquad \frac{12}{30}=\frac25=0{,}4,
$$
por lo que la proporción es mayor en el primer turno. Para comparar el uso de la bicicleta en dos grupos de distinto tamaño se comparan, por tanto, las proporciones, cada una calculada sobre el total de su propio grupo.
:::

## Diagramas de barras, sectores y escalas

:::osservazione{#grafici titolo="Lectura del eje vertical"}
Un **diagrama de barras** es un gráfico en el que se dibuja una barra separada para cada modalidad. Las modalidades se sitúan en el eje horizontal. La altura de la barra es la frecuencia de la modalidad, ya sea absoluta (un recuento) o relativa (una proporción), y se lee en el eje vertical. Antes de leer una altura se observan el nombre del eje vertical, la unidad de medida y la distancia numérica entre dos marcas, es decir, entre dos rayas numeradas del eje. Esta comprobación permite distinguir el valor del carácter, que se lee en el eje horizontal, de la frecuencia con que se ha observado, que se lee en el eje vertical.
:::

:::esempio{titolo="Los mismos datos con dos escalas"}
Una biblioteca presta $48$ libros en una semana y $54$ en la siguiente. En el primer gráfico, $s$ representa la semana y $n$, el número de préstamos. La escala vertical empieza en cero. Al comparar se obtiene
$$
54-48=6\ \text{préstamos más},\qquad \frac{54}{48}=\frac{54\div6}{48\div6}=\frac98.
$$

::grafico{xmin=-0.3 xmax=3.3 ymin=0 ymax=60 nomi="s,n" poligoni="0.73,0 1.27,0 1.27,48 0.73,48;1.73,0 2.27,0 2.27,54 1.73,54" etichette="0.87,51,48;1.87,57,54" titolo="Número de préstamos por semana $s$, con origen en cero"}

En el segundo gráfico, el eje vertical empieza en $45$. De las dos barras solo se ven las partes superiores, cuyas alturas son
$$
48-45=3,\qquad 54-45=9.
$$
La altura de la segunda parte visible es $\dfrac93=3$ veces la de la primera, mientras que la razón entre los recuentos sigue siendo $\dfrac98$. El segundo gráfico hace más visible la diferencia porque dedica el mismo espacio vertical a un intervalo de valores más pequeño.

::grafico{xmin=-0.3 xmax=3.3 ymin=45 ymax=56.5 nomi="s,n" poligoni="0.73,45 1.27,45 1.27,48 0.73,48;1.73,45 2.27,45 2.27,54 1.73,54" etichette="0.87,48.55,48;1.87,54.65,54" titolo="El mismo recuento con la escala visible a partir de 45 préstamos"}
:::

:::esempio{titolo="Del recuento al ángulo"}
Un **diagrama circular**, también llamado diagrama de sectores, divide un círculo en sectores, uno por cada modalidad. Un sector es la parte del círculo comprendida entre dos radios. El ángulo del sector se representa por $\alpha_i$, la letra griega alfa, y vale
$$
\alpha_i=360^\circ\cdot f_i,
$$
porque una vuelta completa mide $360^\circ$ y cada modalidad ocupa la misma proporción del círculo que representa entre las observaciones.

Cuarenta estudiantes eligen una de las tres actividades $A$, $B$ y $C$, que reciben $20$, $10$ y $10$ votos, respectivamente.
$$
\begin{aligned}
A:&\quad f=\frac{20}{40}=\frac12, && \alpha=360^\circ\cdot\frac12=180^\circ,\\[5pt]
B:&\quad f=\frac{10}{40}=\frac14, && \alpha=360^\circ\cdot\frac14=90^\circ,\\[5pt]
C:&\quad f=\frac{10}{40}=\frac14, && \alpha=360^\circ\cdot\frac14=90^\circ.
\end{aligned}
$$
La suma de los tres ángulos es $180^\circ+90^\circ+90^\circ=360^\circ$, una vuelta completa. En el gráfico, $A$ ocupa la mitad superior del círculo, mientras que $B$ y $C$ ocupan un cuarto cada una en la mitad inferior.

::grafico{assi=0 uguale=1 xmin=-1.3 xmax=1.3 ymin=-1.22 ymax=1.22 curve="cos(t),sin(t),0,6.2832" poligoni="-1,0 -0.966,0.259 -0.866,0.5 -0.707,0.707 -0.5,0.866 -0.259,0.966 0,1 0.259,0.966 0.5,0.866 0.707,0.707 0.866,0.5 0.966,0.259 1,0" linee="-1,0 1,0;0,0 0,-1" etichette="-0.25,0.43,A 180°;-0.65,-0.45,B 90°;0.18,-0.45,C 90°" titolo="El ángulo de cada sector es proporcional al número de votos"}
:::

## Clases e histogramas

:::definizione{#istogrammi titolo="Por qué importa el área del rectángulo"}
Un carácter continuo, como una duración, toma muchos valores distintos. Para resumirlos se agrupan en **clases**, es decir, en intervalos consecutivos de valores. La expresión $[a_i,b_i)$ representa los valores $x$ que cumplen $a_i\le x<b_i$. El signo $[$ indica que el extremo $a_i$ está incluido y el signo $)$ indica que el extremo $b_i$ está excluido. Por ejemplo, la clase $[0,3)$ contiene $0$ y $2{,}9$, mientras que el valor $3$ pertenece a la clase siguiente $[3,9)$. Con esta convención, cada valor situado en el límite entre clases pertenece a una sola clase.

Un **histograma** representa las clases mediante rectángulos contiguos. La base de cada rectángulo es la **amplitud** de la clase, es decir, la diferencia $h_i=b_i-a_i$ entre los dos extremos. El número $n_i$ de observaciones de la clase se representa mediante el **área** del rectángulo. El área es la base multiplicada por la altura, por lo que la altura es la **densidad de frecuencia absoluta** $d_i$, es decir, el número de observaciones por cada unidad de amplitud.

$$
h_i d_i=n_i,\qquad d_i=\frac{n_i}{h_i}.
$$

Si la base se mide en minutos, la densidad se mide en observaciones por minuto. El producto de los minutos por las observaciones por minuto devuelve, por tanto, un recuento. También se puede construir un histograma de densidad relativa utilizando $\dfrac{f_i}{h_i}$ como altura. En ese caso, el área de cada rectángulo es la frecuencia relativa de la clase, por lo que la suma de las áreas vale uno.
:::

:::esempio{titolo="La barra más alta y la clase más numerosa"}
Se registran $30$ tiempos de espera en minutos. El tiempo $3$ pertenece a la segunda clase porque la primera clase $[0,3)$ excluye el $3$.

| Duración (min) | Amplitud (min) | Esperas | Densidad (esperas/min) |
|---|---:|---:|---:|
| $[0,3)$ | $3$ | $12$ | $4$ |
| $[3,9)$ | $6$ | $18$ | $3$ |

Las alturas de los rectángulos son las densidades, que se calculan dividiendo el número de esperas entre la amplitud.
$$
d_1=\frac{12}{3}=4,\qquad d_2=\frac{18}{6}=3.
$$

::grafico{xmin=-0.8 xmax=10.2 ymin=-0.35 ymax=5.45 nomi="t,d" poligoni="0,0 3,0 3,4 0,4;3,0 9,0 9,3 3,3" linee="0,4 3,4 3,0;3,3 9,3 9,0" etichette="0.74,2.18,12 esperas;4.55,1.48,18 esperas" titolo="$t$ se expresa en minutos y $d$, en esperas por minuto"}

El rectángulo de la izquierda es más alto y tiene un área de $3\cdot4=12$. El de la derecha tiene un área de $6\cdot3=18$, por lo que representa más esperas. La clase más numerosa es la segunda, aunque su rectángulo sea más bajo.

En cambio, si se usasen los recuentos como alturas, se dibujarían áreas de $3\cdot12=36$ y $6\cdot18=108$. La razón visual sería $\dfrac{108}{36}=3$, mientras que la razón correcta entre los números de esperas es $\dfrac{18}{12}=1{,}5$. Con bases iguales, la comparación de las alturas y la de las áreas darían la misma razón porque las bases iguales se simplifican.
:::

:::osservazione{titolo="Umbrales dentro de las clases y en sus límites"}
La tabla indica que exactamente $12$ esperas duran menos de tres minutos porque el umbral $3$ coincide con el límite entre las dos clases. En cambio, el umbral de cinco minutos se encuentra dentro de la segunda clase $[3,9)$. Las $12$ esperas de la primera clase duran con seguridad menos de cinco minutos. De las $18$ esperas de la segunda clase, pueden durar menos de cinco minutos desde ninguna hasta todas. Sin los valores individuales, el recuento puede ir, por tanto, de $12$ a $12+18=30$. El histograma agrupa las observaciones y el rectángulo, de altura uniforme en toda la clase, representa la densidad de la clase en su conjunto.

La suma de los tiempos de espera también depende de los datos dentro de las clases. Los grupos de valores $1,1,4,4$ y $2,2,8,8$ darían el mismo histograma con las dos clases de la tabla porque cada clase contendría dos esperas. Sin embargo, las medias serían
$$
\frac{1+1+4+4}{4}=\frac{10}{4},\qquad \frac{2+2+8+8}{4}=\frac{20}{4}
$$
minutos. Si solo se conservan las frecuencias de las clases, puede haberse perdido el valor exacto de la media.
:::

## Media aritmética y media ponderada

::::teorema{#media titolo="De la suma de los valores a la media"}
La **media aritmética** de $N>0$ observaciones numéricas es su suma dividida entre $N$. Las observaciones se representan por $x_1,x_2,\ldots,x_N$ y la media por $\bar x$, que se lee «$x$ barra». Para los datos $3,5,10$, la media es $\bar x=\dfrac{3+5+10}{3}=\dfrac{18}{3}=6$.

Cuando un valor se repite, la suma se abrevia mediante una multiplicación. Para los datos $2,2,2,5$, la suma $2+2+2+5$ vale $2\cdot3+5\cdot1=11$. En una tabla de frecuencias, a cada valor distinto $v_i$ le corresponde su frecuencia $n_i$, y el valor contribuye a la suma con el producto $v_i n_i$. El resultado de este cálculo se llama **media ponderada** porque cada valor cuenta tantas veces como indica su frecuencia, también llamada peso.

$$
\bar x=\frac{x_1+\cdots+x_N}{N}
=\frac{\sum_i v_i n_i}{\sum_i n_i}.
$$

:::dimostrazione
Los **sumandos** son los números que se suman. En la suma $x_1+\cdots+x_N$, el valor $v_i$ aparece en $n_i$ sumandos.

Al agrupar estos sumandos iguales, el valor $v_i$ aporta $v_i n_i$ a la suma.

Al sumar las contribuciones de todos los valores distintos se obtiene el numerador $\sum_i v_i n_i$.

Cada observación se cuenta en una sola frecuencia, por lo que el número de sumandos es $\sum_i n_i=N$.

El numerador y el denominador siguen siendo, por tanto, iguales a los calculados con la lista completa, de modo que las dos fracciones son iguales.
:::
::::

:::esempio{titolo="La media como punto de equilibrio"}
Los datos $1,1,4,4,4,7$ contienen el valor $1$ dos veces, el valor $4$ tres veces y el valor $7$ una vez. La media ponderada es
$$
\bar x=\frac{1\cdot2+4\cdot3+7\cdot1}{6}=\frac{2+12+7}{6}=\frac{21}{6}=\frac72=3{,}5.
$$
El resultado está entre el mínimo $1$ y el máximo $7$, aunque no figura entre las observaciones.

La **desviación** de una observación respecto a la media es la diferencia entre la observación y la media. Si los valores representan posiciones en la recta, las desviaciones miden las distancias a $3{,}5$, con signo negativo a la izquierda.

- A la izquierda de $3{,}5$ están las dos observaciones iguales a $1$, cada una a una distancia de $2{,}5$. La contribución es $2\cdot2{,}5=5$.
- A la derecha están las tres observaciones iguales a $4$, a una distancia de $0{,}5$, y la observación $7$, a una distancia de $3{,}5$. Las contribuciones son $3\cdot0{,}5=1{,}5$ y $3{,}5$, cuya suma es $5$.

Las dos contribuciones son iguales, por lo que la suma de las desviaciones es $-5+5=0$. En el gráfico, cada punto es una observación y la línea discontinua señala la media.

::grafico{xmin=-0.7 xmax=8.2 ymin=-0.4 ymax=4.2 nomi="x," punti="1,1;1,2;4,1;4,2;4,3;7,1" segmenti="3.5,0,3.5,3.35" etichette="2.55,3.55,3,5" titolo="Cada punto representa una observación. Las desviaciones a la derecha y a la izquierda de $3{,}5$ se equilibran."}
:::

:::esempio{titolo="Reunir dos grupos"}
Ocho jóvenes tardan una media de $12$ minutos en llegar al campo de deportes y otros doce tardan una media de $7$. Los dos grupos son disjuntos, es decir, ningún joven pertenece a ambos. Al multiplicar cada media por el número de jóvenes del grupo se recuperan las sumas de los tiempos.
$$
\begin{aligned}
\text{primer grupo:}&\quad 8\cdot12=96\ \text{minutos},\\[5pt]
\text{segundo grupo:}&\quad 12\cdot7=84\ \text{minutos},\\[5pt]
\text{total:}&\quad \frac{96+84}{8+12}=\frac{180}{20}=9\ \text{minutos}.
\end{aligned}
$$
La media simple de las dos medias, $\dfrac{12+7}{2}=9{,}5$, asignaría a cada grupo el mismo peso, aunque el segundo grupo contiene más observaciones. Por eso la media de todos está más cerca de $7$.
:::

:::osservazione
Al multiplicar por $N$ los dos miembros de $\bar x=\dfrac{\sum_i x_i}{N}$ se obtiene $N\bar x=\sum_i x_i$. Esta igualdad es una **identidad**, es decir, se cumple para cualquier grupo de datos. Permite pasar de la media a la suma cuando falta un dato. Si tres datos tienen media $10$, su suma es $3\cdot10=30$. Si dos de ellos suman $18$, el tercero vale $30-18=12$.

De la identidad también se deduce que la suma de las desviaciones respecto a la media es cero.
$$
\sum_i (x_i-\bar x)=\sum_i x_i-N\bar x=0.
$$

Si se suma $b$ a cada dato, cada uno de los $N$ sumandos aumenta en $b$. Por tanto, la suma aumenta en $Nb$ y la media aumenta en $b$. Si se multiplica cada valor por $a$, la suma también se multiplica por $a$ y lo mismo ocurre con la media. Los datos $2,5,11$ tienen media $6$. Al sumar $3$ a cada dato se obtienen $5,8,14$, con media $\dfrac{27}{3}=9=6+3$. Al multiplicar por dos cada dato se obtienen $4,10,22$, con media $\dfrac{36}{3}=12=2\cdot6$.

Si cada dato está entre un mínimo $m$ y un máximo $M$, cada uno de los $N$ sumandos está entre $m$ y $M$. Por tanto, la suma está entre $Nm$ y $NM$. Al dividir entre $N>0$ se obtiene $m\le \bar x\le M$. Así pues, la media se mantiene dentro del intervalo de los datos y un resultado fuera de ese intervalo indica un error de cálculo, por ejemplo, un denominador incorrecto.
:::

## Mediana y moda

:::definizione{#mediana-moda titolo="Posición central y frecuencia máxima"}
La **mediana** de un conjunto de datos numéricos es el valor que ocupa la posición central cuando los datos se ordenan de menor a mayor. Se representa por $\operatorname{Med}$. Al ordenar los datos se cuentan las repeticiones, por lo que en los datos $4,4,6$ el valor $4$ ocupa la primera y la segunda posición. El dato que ocupa la posición $k$ se representa por $x_{(k)}$.

- Si el número de datos es impar, $N=2k+1$, se toma el valor que ocupa la posición $k+1$. Con $5$ datos se tiene $k=2$ y la posición central es la tercera. Al ordenar los datos $3,8,5,1,9$ se obtiene $1,3,5,8,9$ y la mediana es $5$.
- Si el número de datos es par, $N=2k>0$, se calcula la media de los valores que ocupan las posiciones $k$ y $k+1$. Con $6$ datos se tiene $k=3$ y las posiciones centrales son la tercera y la cuarta.

En una tabla de frecuencias se pueden localizar esas posiciones mediante la frecuencia acumulada. Un valor de frecuencia $n$, precedido de una frecuencia acumulada $c$, ocupa las posiciones de $c+1$ a $c+n$.

La **moda** es una modalidad de frecuencia máxima, es decir, una de las que más veces aparecen. Varias modalidades son modas cuando comparten la misma frecuencia máxima. También se puede hallar la moda de un carácter cualitativo porque basta con comparar los recuentos. Si $5$ estudiantes van en bicicleta, $8$ en autobús y $2$ en tren, la moda es el autobús.
:::

:::esempio{titolo="La mediana entre dos valores y dos modas"}
Los datos $2,2,4,7,7,9$ incluyen seis observaciones, por lo que $N=6=2\cdot3$ y las posiciones centrales son la tercera y la cuarta. Las posiciones se leen a partir de la frecuencia acumulada.

- El valor $2$ tiene frecuencia acumulada $2$ y ocupa la primera y la segunda posición.
- La frecuencia acumulada pasa de $2$ a $3$ en $4$, por lo que $4$ es el tercer valor.
- El valor $7$ ocupa las posiciones cuarta y quinta, de modo que el cuarto valor es $7$.
- El valor $9$ ocupa la sexta posición.

La mediana es
$$
\operatorname{Med}=\frac{x_{(3)}+x_{(4)}}{2}=\frac{4+7}{2}=5{,}5.
$$
La frecuencia máxima es dos y la alcanzan las modalidades $2$ y $7$, por lo que los datos tienen dos modas.

::grafico{xmin=-0.7 xmax=10.2 ymin=-0.4 ymax=3.4 nomi="x," punti="2,1;2,2;4,1;7,1;7,2;9,1" segmenti="5.5,0,5.5,2.2" etichette="4.64,2.43,5,5" titolo="Los dos valores centrales son $4$ y $7$, a ambos lados de la mediana"}

Ahora se sustituye el valor $9$ por $21$. El valor $21$ sigue ocupando la sexta posición, por lo que los dos valores centrales y las dos frecuencias máximas permanecen iguales y, con ellos, la mediana y las modas. En cambio, la suma de los datos aumenta en $21-9=12$, por lo que la media aumenta en $\dfrac{21-9}{6}=2$. Por tanto, un valor extremo puede modificar la media mucho más que la mediana si conserva su posición en la lista ordenada.
:::

## Dispersión y extremos

:::definizione{#dispersione titolo="Rango"}
La **dispersión** de un conjunto de datos indica en qué medida están separados los valores entre sí. El **rango**, representado por $R$, es el máximo menos el mínimo. Para los datos $3,8,5$ vale $R=8-3=5$. Se expresa en la misma unidad que los datos, de modo que, si los tiempos se miden en minutos, el rango se expresa en minutos.

El rango depende solo de dos observaciones, el mínimo y el máximo. Por eso cambia de inmediato cuando se desplaza un extremo y puede permanecer igual cuando cambian las observaciones interiores. Tanto los datos $3,4,8$ como los datos $3,7,8$ tienen $R=8-3=5$.
:::

:::esempio{titolo="La misma media y distinta dispersión"}
Los conjuntos de datos $6,7,8$ y $2,7,12$ tienen ambos media y mediana iguales a $7$. El primer grupo está contenido en un intervalo de amplitud $8-6=2$ y el segundo ocupa un intervalo de amplitud $12-2=10$. En el gráfico, las dos filas comparten el mismo eje de valores para que las distancias se puedan comparar, y la línea discontinua señala el centro común $7$.

::grafico{xmin=-0.8 xmax=13.2 ymin=-0.35 ymax=3.3 nomi="x," punti="6,2;7,2;8,2;2,1;7,1;12,1" linee="6,2 8,2;2,1 12,1" segmenti="7,0,7,2.6" etichette="2.55,2.2,primero;2.55,1.2,segundo;6.47,2.77,7" titolo="La línea discontinua señala el mismo centro para dos amplitudes distintas"}

A la inversa, los datos $2,3,3,3,12$ y $2,7,10,11,12$ tienen el mismo rango $12-2=10$, pero sus medianas son $3$ y $10$. Por tanto, un conjunto de datos se describe mejor mediante un valor central acompañado de una medida de dispersión y, cuando es posible, de los propios datos o de su representación gráfica.
:::

## Cómo se recogen los datos

:::osservazione{#rilevazione titolo="Quién puede formar parte de la muestra"}
El lugar donde se recogen los datos determina quién puede formar parte de la muestra. Una encuesta sobre los trayectos realizada únicamente junto al aparcamiento de bicicletas del instituto llega con mayor facilidad a quienes utilizan la bicicleta. Aunque se aumente el número de entrevistas en el mismo lugar, la mayoría de los encuestados seguirán siendo ciclistas, por lo que se mantiene ese sesgo de selección. Para describir a todos los alumnos matriculados se puede seleccionar un grupo de estudiantes a partir de las listas de clase y contactar también con quienes llegan al instituto por otros medios.

El momento de la recogida de datos también influye en el resultado. Si se quiere estimar el número de estudiantes que suelen ir a pie, los datos de un día de lluvia describen únicamente los trayectos de ese día. Al recoger datos durante varios días con distintas condiciones meteorológicas se responde a la pregunta sobre el comportamiento habitual. Por último, una pregunta del cuestionario ofrece una opción a cada estudiante cuando incluye todas las respuestas pertinentes, por ejemplo, cuando distingue entre «solo autobús» y «autobús y tren».
:::

:::esempio{titolo="Respuestas válidas y falta de respuesta"}
De los $50$ estudiantes invitados a participar en una encuesta, $32$ responden y $50-32=18$ no responden. La **tasa de respuesta** es la proporción de invitados que han respondido, es decir, $\dfrac{32}{50}=64\%$. Entre quienes responden, $16$ declaran que van a pie. El $50\%$ es, por tanto, la proporción entre las respuestas, ya que la fracción
$$
\frac{16}{32}=\frac12=50\%
$$
tiene denominador $32$. Se desconoce el medio de transporte de los $18$ ausentes, por lo que para el conjunto de los invitados solo se conocen dos extremos.
$$
\begin{aligned}
\text{ningún ausente va a pie:}&\quad \frac{16}{50}=32\%,\\[5pt]
\text{todos los ausentes van a pie:}&\quad \frac{16+18}{50}=\frac{34}{50}=68\%.
\end{aligned}
$$
En el gráfico, el rectángulo representa a los $50$ invitados. A la izquierda aparecen las $32$ respuestas, repartidas entre $16$ que van a pie y $16$ que utilizan otros medios, y a la derecha, los $18$ que no han respondido.

::grafico{assi=0 xmin=-1.0 xmax=51.0 ymin=-0.35 ymax=3.65 linee="0,0 50,0 50,2 0,2 0,0;16,0 16,2;32,0 32,2" poligoni="0,0 16,0 16,2 0,2" etichette="3.6,0.95,16 a pie;19.4,0.95,Otros 16;35.8,0.95,18 sin dato;8.4,2.65,32 respuestas;34.2,2.65,sin respuesta" titolo="Solo se conoce el medio de transporte de quienes han respondido"}
:::

:::osservazione{#controlli titolo="A qué pregunta puede responder el resumen"}
Un mismo conjunto de datos se resume de distintas maneras según la pregunta.

- Para prever las plazas necesarias en un autobús importa el número de estudiantes que lo utilizan, es decir, una frecuencia absoluta.
- Para comparar el uso del autobús en dos centros con distinto número de alumnos matriculados se emplean las proporciones, es decir, las frecuencias relativas.
- Para describir una duración típica del trayecto se compara la mediana con la media y se observa si unos pocos trayectos muy largos explican la diferencia.

El denominador, la unidad de medida y la manera en que se han recogido las observaciones se interpretan junto con el resultado.
:::
