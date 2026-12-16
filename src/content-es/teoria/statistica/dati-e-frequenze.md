---
titolo: "Datos, frecuencias y gráficos"
sommario: "Desde la recogida de datos de las unidades estadísticas hasta la interpretación de frecuencias, tablas, distribuciones empíricas e histogramas."
---

La estadística permite obtener, a partir de los datos recogidos, cifras que describen un grupo de personas u objetos. En el caso de los estudiantes de una universidad, estas cifras pueden ser, por ejemplo, la duración media del trayecto hasta el lugar donde asisten a clase o el porcentaje de estudiantes que utiliza el autobús.

El trabajo se divide en dos partes. La primera consiste en resumir los datos recogidos mediante tablas, gráficos y unas pocas medidas, como la media. Se llama estadística descriptiva y es el tema de este capítulo y del siguiente. La segunda parte surge porque, en general, recoger datos de todo el grupo costaría demasiado tiempo y dinero. Por eso se entrevista, por ejemplo, a un grupo de 200 estudiantes de un total de 12000. A partir de las respuestas de los 200 se pretende estimar el porcentaje de usuarios del autobús entre los 12000 estudiantes y cuantificar el posible error de la estimación. Esta segunda parte se llama inferencia estadística y se estudia en los capítulos del 8 al 12. Los capítulos del 3 al 7 introducen la probabilidad, que sirve para medir ese error.

Este capítulo comienza con las cuestiones básicas de a quiénes se estudia, qué se ha medido y cómo se interpretan las cifras recogidas. Se definen la población y la muestra, luego los tipos de datos y las operaciones que tienen sentido para cada tipo y, por último, las frecuencias, las tablas y los gráficos con los que se resumen los datos. Las medidas del capítulo 2, como la media y la varianza, se calculan a partir de estas frecuencias. Las tablas de doble entrada vuelven a aparecer al estudiar la probabilidad condicionada en el capítulo 4.

## Población, unidad y muestra

:::definizione{#popolazione titolo="Población y muestra"}
Supongamos que queremos saber cuánto tardan los estudiantes de una universidad en llegar a ella durante un semestre determinado. Los estudiantes matriculados en ese semestre forman la **población** del estudio. La población es, por tanto, el conjunto de todos los elementos a los que se refiere la pregunta y cada elemento es una **unidad estadística**. En el ejemplo, la unidad estadística es cada estudiante matriculado.

Para definir la población se especifica quiénes forman parte de ella, en qué lugar y en qué periodo. Aquí la forman los estudiantes matriculados en esa universidad en el semestre considerado. Cuando la población es finita, el número de unidades que la componen se denota por $N$. En el ejemplo, $N$ es el número de estudiantes matriculados, que figura en la lista de secretaría.

La recogida de datos de todas las unidades se llama censo. Un censo cuesta tiempo y dinero, por lo que suele recogerse información de una parte de las unidades. El conjunto de unidades seleccionadas para el estudio se llama **muestra** y el número de unidades que la componen, llamado tamaño de la muestra, se denota por $n$. Si se entrevista a 200 estudiantes de una universidad con 12000 matriculados, se tiene $N=12000$ y $n=200$.
:::

:::esempio{titolo="Una unidad y varias mediciones"}
Una empresa produce un lote de 300 baldosas y quiere controlar su masa y su espesor. Se eligen 25 baldosas y se mide la masa de cada una y su espesor en tres puntos distintos. La población es el lote, la unidad estadística es cada baldosa y la muestra está formada por las 25 baldosas elegidas. Por tanto, $N=300$ y $n=25$.

Los datos se anotan en una tabla con una fila por unidad y una columna por medición. Aquí hay 25 filas y cuatro columnas de mediciones, una para la masa y tres para los espesores.

Hay $25\cdot3=75$ mediciones de espesor, pero siguen siendo 25 unidades, porque a cada baldosa le corresponden tres mediciones. Para comparar las baldosas entre sí, primero se calcula el espesor medio de cada una, es decir, la media de sus tres espesores. En la comparación se utilizan, por tanto, 25 valores, uno por baldosa. Para ver cuánto varía el espesor dentro de una misma baldosa se utilizan los tres valores de esa baldosa.
:::

:::definizione{#parametro-statistica titolo="Parámetro y estadístico"}
En el lote de 300 baldosas, algunas tienen un espesor que queda fuera de los límites admitidos por la empresa. Se dice que estas baldosas están fuera de tolerancia. La proporción de baldosas fuera de tolerancia entre las 300 es un número fijo para el lote, aunque se desconoce hasta que se miden todas. Un **parámetro** es un número de este tipo, es decir, una magnitud que describe a toda la población. A partir del capítulo 5, la población se representará también mediante una fórmula que da la probabilidad de cada valor posible y que se denomina modelo. Los números que aparecen en esa fórmula, como la probabilidad $0{,}03$ de que una baldosa esté fuera de tolerancia, también se llamarán parámetros.

La proporción de baldosas fuera de tolerancia entre las 25 elegidas se calcula únicamente con los datos de la muestra. Un número calculado a partir de las observaciones de la muestra se llama **estadístico muestral**. En términos matemáticos, es una función de las observaciones muestrales.

Si se elige otro grupo de 25 baldosas del mismo lote, el parámetro sigue siendo el mismo, porque el lote no ha cambiado. El estadístico puede tomar un valor distinto, porque se han elegido otras baldosas. Por ejemplo, si hay 3 baldosas fuera de tolerancia en la primera muestra y 1 en la segunda, el estadístico vale $\dfrac{3}{25}=0{,}12$ en el primer caso y $\dfrac{1}{25}=0{,}04$ en el segundo.

El parámetro suele ser el número que interesa, pero se desconoce. El estadístico se conoce, porque se calcula a partir de los datos recogidos. Gran parte del curso estudia cómo utilizar un estadístico muestral para extraer conclusiones fiables sobre el parámetro. Este es el tema de los capítulos sobre estimación, intervalos de confianza y contrastes de hipótesis.
:::

:::osservazione
Cada unidad tiene un identificador, por ejemplo, el número impreso en el reverso de la baldosa. El identificador permite saber qué mediciones corresponden a la misma unidad. Por ejemplo, la masa y el espesor medidos en la baldosa número 7 forman un par de datos.

Si se ordenan de menor a mayor la columna de las masas y, por separado, la de los espesores, cada columna sigue conteniendo los mismos valores, pero los pares ya no corresponden a las baldosas. Por eso, para estudiar la relación entre dos propiedades medidas en las mismas unidades, como la masa y el espesor, se ordenan las filas completas de la tabla, de modo que se conserven los pares.
:::

## Variables y escalas de medida

:::definizione{#caratteri titolo="Variables cualitativas y cuantitativas"}
De cada estudiante del estudio sobre el trayecto se pueden recoger varios datos, por ejemplo, el medio de transporte que utiliza, su valoración del servicio de transporte, el número de faltas de asistencia en el semestre y la duración del trayecto. Cada una de estas propiedades es una **variable estadística**. El valor que toma la variable en una unidad concreta, por ejemplo, «autobús» o «35 minutos», se llama **modalidad**.

Las variables se clasifican en cuatro tipos.

- Una variable es cualitativa nominal cuando sus modalidades son categorías sin un orden establecido. El medio de transporte es de este tipo, porque bicicleta, autobús, coche y a pie son categorías distintas y ninguna precede a las demás.
- Una variable es cualitativa ordinal cuando sus modalidades son categorías ordenadas. Es el caso de la valoración del servicio como insuficiente, adecuado o excelente. El orden de los niveles está claro, pero la distancia entre dos niveles queda sin definir. Por tanto, no se puede afirmar que la distancia entre insuficiente y adecuado sea la misma que entre adecuado y excelente.
- Una variable es cuantitativa discreta cuando sus modalidades son números que se pueden enumerar uno a uno. El número de faltas de asistencia es de este tipo, porque toma los valores enteros $0,1,2,\ldots$. El conjunto de valores posibles es finito o bien infinito, pero se puede enumerar como los números naturales. Un conjunto infinito que se puede enumerar de este modo se llama numerable.
- Una variable es cuantitativa continua cuando sus modalidades son números y, en principio, puede tomar cualquier valor de un intervalo. La duración de un trayecto es de este tipo, porque un trayecto puede durar $31$, $31{,}5$ o $31{,}47$ minutos. La variable sigue siendo continua aunque, por comodidad, se registren las duraciones redondeadas al minuto.

El tipo de variable determina qué operaciones tienen sentido. Para el medio de transporte se cuentan los estudiantes que utilizan cada medio. Para la valoración se puede contar también cuántos estudiantes consideran el servicio al menos «adecuado», porque las modalidades están ordenadas. Para la duración se puede calcular la diferencia en minutos entre dos trayectos, porque las modalidades son números.
:::

:::definizione{#scale-di-misura titolo="Escalas de intervalo y de razón"}
Consideremos dos temperaturas, $10\,^\circ\mathrm{C}$ y $20\,^\circ\mathrm{C}$. En grados Celsius su cociente es $\dfrac{20}{10}=2$ y podríamos pensar que la segunda temperatura es el doble de la primera. Sin embargo, esas mismas temperaturas en kelvin son $283{,}15\,\mathrm{K}$ y $293{,}15\,\mathrm{K}$, y su cociente es $\dfrac{293{,}15}{283{,}15}\approx1{,}04$. El «doble» depende, por tanto, de la unidad de medida elegida y no describe las temperaturas. Esto ocurre porque el cero de la escala Celsius se fija por convenio en la temperatura de fusión del hielo y $0\,^\circ\mathrm{C}$ es una temperatura como las demás.

En cambio, la diferencia entre las dos temperaturas es de $20-10=10$ grados Celsius y de $293{,}15-283{,}15=10$ kelvin, por lo que se mantiene igual en ambas unidades.

Una variable como la temperatura en grados Celsius se mide en una **escala de intervalo**. En una escala de intervalo el cero se elige por convenio, de modo que las diferencias entre los valores tienen sentido, pero sus cocientes no. Un cálculo permite ver el motivo. Un cambio de unidad o de origen tiene la forma $y=ax+b$ con $a>0$. Por ejemplo, al pasar de grados Celsius a kelvin, $a=1$ y $b=273{,}15$. La diferencia entre dos valores se transforma en

$$
y_2-y_1=(ax_2+b)-(ax_1+b)=a(x_2-x_1),
$$

porque el término $b$ se cancela. El cociente $\dfrac{y_2}{y_1}=\dfrac{ax_2+b}{ax_1+b}$ sigue conteniendo $b$, por lo que cambia al modificar el origen.

Con las duraciones ocurre algo distinto. Un trayecto de $30\,\mathrm{min}$ dura el doble que uno de $15\,\mathrm{min}$ y, en segundos, las dos duraciones pasan a ser $1800\,\mathrm{s}$ y $900\,\mathrm{s}$, con lo que el cociente sigue siendo $\dfrac{1800}{900}=2$. Aquí el cero no se elige por convenio, porque una duración de $0\,\mathrm{min}$ indica que no ha transcurrido tiempo alguno. Una variable como la duración se mide en una **escala de razón**. En una escala de razón el cero indica la ausencia de la cantidad medida y el cambio de unidad tiene la forma $y=ax$ con $a>0$. Por ejemplo, al pasar de minutos a segundos, $a=60$. Si $x_1\ne0$, el cociente se mantiene, porque

$$
\frac{y_2}{y_1}=\frac{ax_2}{ax_1}=\frac{x_2}{x_1}.
$$

En una escala de razón tienen sentido tanto las diferencias como los cocientes. Las escalas de intervalo y de razón son dos tipos de escalas de medida, es decir, dos formas de asignar números a una variable cuantitativa.
:::

:::attenzione
Para procesar los datos a veces se asignan números a las categorías de una variable cualitativa, por ejemplo, 1 a la bicicleta y 2 al autobús. Estos números son meras etiquetas. Con una respuesta «bicicleta» y una respuesta «autobús», la codificación $(1,2)$ da la media $\dfrac{1+2}{2}=1{,}5$, mientras que la codificación $(10,20)$ da la media $\dfrac{10+20}{2}=15$, aunque las respuestas son las mismas. Por tanto, la media de una variable nominal depende de la codificación elegida. Los datos cualitativos se describen mediante el recuento de las respuestas de cada categoría.
:::

## Frecuencias absolutas y relativas

:::definizione{#frequenze titolo="Distribución de frecuencias"}
Se pide a 40 estudiantes que elijan una de tres modalidades, designadas por A, B y C. Eligen A 13 estudiantes, B 17 y C 10.

El número de observaciones de una modalidad se llama **frecuencia absoluta**. Para la modalidad A es 13. La proporción de observaciones de una modalidad se llama **frecuencia relativa** y se obtiene dividiendo la frecuencia absoluta por el número total de observaciones. Para la modalidad A vale $\dfrac{13}{40}=0{,}325$. Al multiplicar por 100 se obtiene la frecuencia porcentual, que para A es del $32{,}5\,\%$.

En términos generales, sean $x_1,\ldots,x_k$ las $k$ modalidades de la variable y supongamos que disponemos de $n>0$ observaciones. La frecuencia absoluta de la modalidad $x_i$ se denota por $n_i$, la frecuencia relativa por $f_i$ y la frecuencia porcentual es $100 f_i\,\%$. Se cumple que

$$
f_i=\frac{n_i}{n}.
$$

La lista de las modalidades con sus respectivas frecuencias se llama distribución de frecuencias de la variable. Si las modalidades no se solapan y en conjunto abarcan todos los casos, cada observación aparece una sola vez en los recuentos. Por tanto, la suma de las frecuencias absolutas es el número total de observaciones y la suma de las frecuencias relativas es 1.

$$
\sum_{i=1}^k n_i=n,\qquad
\sum_{i=1}^k f_i=\frac{\sum_{i=1}^k n_i}{n}=1.
$$

En el ejemplo, $13+17+10=40$ y $\dfrac{13}{40}+\dfrac{17}{40}+\dfrac{10}{40}=1$. La suma de los recuentos sirve también para hallar una frecuencia absoluta que falta. Si solo se conocen los recuentos de A y B, el de C es $40-13-17=10$.

Hay dos formas de comparar dos frecuencias porcentuales. Si la proporción de estudiantes que utilizan el autobús baja del $25\,\%$ de un año al $20\,\%$ del siguiente, la diferencia $25-20=5$ se expresa como una disminución de 5 **puntos porcentuales**. La variación relativa se obtiene dividiendo la diferencia por el valor de partida y vale $\dfrac{25-20}{25}=0{,}20$, es decir, el $20\,\%$ del valor inicial.

La figura representa los tres recuentos mediante un diagrama de barras en el que cada modalidad tiene una barra de altura igual a su recuento.

::grafico{assi=0 xmin=-0.08 xmax=3.95 ymin=-2.2 ymax=19.5 poligoni="0.69,0 1.31,0 1.31,13 0.69,13;1.69,0 2.31,0 2.31,17 1.69,17;2.69,0 3.31,0 3.31,10 2.69,10" vettori="0.33,0,3.7,0;0.33,0,0.33,18.1" etichette="0.41,18.65,recuento;0.94,13.55,13;1.94,17.55,17;2.94,10.55,10;0.94,-1.23,A;1.94,-1.23,B;2.94,-1.23,C" titolo="Diagrama de barras de las tres modalidades. La separación gráfica entre A, B y C permite distinguir las categorías. Las alturas representan los recuentos."}
:::

::::teorema{#frequenze-aggregate titolo="Frecuencia relativa al reunir varios grupos"}
Cuando se reúnen varios grupos, la frecuencia relativa de una modalidad en el conjunto se obtiene ponderando las frecuencias relativas de los distintos grupos por sus respectivos tamaños.

Sean $g$ grupos disjuntos, es decir, sin unidades en común, de tamaños $m_1,\ldots,m_g$, todos positivos. En cada grupo se observa la misma variable con las mismas modalidades. Si $q_r$ es la frecuencia relativa de una modalidad en el grupo $r$, la frecuencia relativa de la modalidad al reunir todos los grupos es

$$
f=\sum_{r=1}^g w_rq_r,\qquad
w_r=\frac{m_r}{\sum_{j=1}^g m_j}.
$$

El peso $w_r$ es la proporción de unidades que pertenecen al grupo $r$, por lo que los pesos suman 1. La fórmula permite calcular la frecuencia global conociendo únicamente las proporciones de los grupos y sus tamaños.

:::dimostrazione
Como $q_r$ es el cociente entre el recuento de la modalidad en el grupo $r$ y el tamaño $m_r$, el recuento en el grupo $r$ es $m_rq_r$. Cada unidad pertenece a un solo grupo, por lo que el recuento total es $\sum_{r=1}^g m_rq_r$. Al dividir por el tamaño total $\sum_{j=1}^g m_j$ se obtiene la suma ponderada. Cuando todos los grupos tienen el mismo tamaño, $w_r=\dfrac1g$ para todo $r$ y la suma ponderada coincide con la media aritmética de las proporciones.
:::
::::

:::esempio{titolo="Comparación entre grupos de distinto tamaño"}
De los 40 estudiantes del primer turno, 14 llegan al centro en autobús. De los 60 estudiantes del segundo turno, 18 utilizan el autobús. El segundo turno tiene $18-14=4$ usuarios del autobús más, mientras que en el primer turno la proporción es mayor, porque $\dfrac{14}{40}=0{,}35$ y $\dfrac{18}{60}=0{,}30$. Las dos comparaciones responden a preguntas distintas. El recuento sirve para saber cuántas plazas de autobús se necesitan. La proporción indica en qué medida se elige el autobús en cada turno.

Al reunir los dos turnos se cuentan $14+18=32$ usuarios entre $40+60=100$ estudiantes, por lo que la frecuencia relativa global es $\dfrac{32}{100}=0{,}32$. Con el teorema se obtiene el mismo valor. El primer turno comprende 40 estudiantes de los 100 y el segundo 60, por lo que los pesos son $w_1=0{,}40$ y $w_2=0{,}60$, y

$$
f=0{,}40\cdot0{,}35+0{,}60\cdot0{,}30=0{,}14+0{,}18=0{,}32.
$$

La media simple de las dos proporciones, $\dfrac{0{,}35+0{,}30}{2}=0{,}325$, da un valor distinto, porque asigna el mismo peso a dos turnos de distinto tamaño.
:::

:::osservazione
Los porcentajes publicados suelen redondearse al entero más próximo. En un grupo de 200 unidades, una categoría que figura con el $33\%$ puede tener 65 o 66 unidades si los valores equidistantes de dos enteros se redondean hacia arriba. En efecto, $\dfrac{65}{200}$ corresponde al $32{,}5\%$, que se redondea al $33\%$, y $\dfrac{66}{200}$ corresponde exactamente al $33\%$. El porcentaje de cada categoría de una tabla se redondea por separado, de modo que la suma de los porcentajes redondeados puede ser del $99\%$ o del $101\%$ aunque la tabla esté completa.
:::

## Frecuencias acumuladas y distribución empírica

:::definizione{#cumulate titolo="Frecuencias acumuladas"}
Se pide a 20 estudiantes que valoren el servicio de transporte. Lo consideran insuficiente 4 estudiantes, adecuado 10 y excelente 6. Los estudiantes que lo califican como «adecuado» a lo sumo, es decir, insuficiente o adecuado, son $4+10=14$ y su proporción es $\dfrac{14}{20}=0{,}70$. Un recuento de este tipo, que suma las observaciones de una modalidad y de todas las que la preceden, se llama frecuencia acumulada. Se calcula cuando las modalidades tienen un orden, porque hay que saber cuáles van antes.

En términos generales, supongamos que las modalidades están ordenadas, $x_1<\cdots<x_k$. La **frecuencia absoluta acumulada** $N_i$ cuenta las observaciones menores o iguales que $x_i$. La **frecuencia relativa acumulada** $F_i$ expresa la misma información en forma de proporción.

$$
N_i=\sum_{j=1}^i n_j,\qquad F_i=\frac{N_i}{n}.
$$

En el ejemplo, $N_1=4$, $N_2=14$, $N_3=20$ y, por tanto, $F_1=0{,}20$, $F_2=0{,}70$, $F_3=1$.

Por convenio se toma $N_0=F_0=0$. Como $N_i=N_{i-1}+n_i$, la frecuencia de una modalidad se obtiene como diferencia de dos frecuencias acumuladas consecutivas, $n_i=N_i-N_{i-1}$. Del mismo modo, $f_i=F_i-F_{i-1}$. En el ejemplo, el número de estudiantes que consideran adecuado el servicio es $n_2=N_2-N_1=14-4=10$.

En una variable nominal, como el color favorito, quien elabora la tabla elige el orden de las modalidades, por ejemplo, el alfabético. Al cambiar ese orden cambiarían las frecuencias acumuladas. Por eso las frecuencias acumuladas de una variable nominal carecen de significado estadístico.
:::

:::definizione{#ripartizione-empirica titolo="Función de distribución empírica"}
Con datos numéricos se puede calcular la frecuencia acumulada para cualquier umbral, incluso para un valor que nadie ha observado. Entre los cinco datos $1,2,2,4,6$ hay tres observaciones menores o iguales que $3$, por lo que su proporción es $\dfrac35$.

Sean $x_1^{\mathrm{obs}},\ldots,x_n^{\mathrm{obs}}$ las observaciones numéricas individuales, incluidas las repeticiones. La **función de distribución empírica** $F_n(x)$ es la proporción de observaciones menores o iguales que el umbral $x$, para cada número real $x$. El subíndice $n$ recuerda el número de observaciones. Su expresión es

$$
F_n(x)=\frac{1}{n}\sum_{j=1}^n
\mathbf{1}_{\{x_j^{\mathrm{obs}}\le x\}}.
$$

El símbolo $\mathbf{1}_{\{x_j^{\mathrm{obs}}\le x\}}$ se llama indicador y vale 1 cuando la observación $x_j^{\mathrm{obs}}$ satisface la desigualdad y 0 en los demás casos. La suma cuenta, por tanto, las observaciones que no superan el umbral. Al evaluar la función en una modalidad observada $x_i$ se obtiene la frecuencia relativa acumulada, es decir, $F_n(x_i)=F_i$.

Entre dos valores observados consecutivos la función es constante, porque al desplazar el umbral en ese tramo no se añade ninguna observación. En cada valor observado la función aumenta de un salto cuya magnitud es la frecuencia relativa de ese valor. En el punto de salto la función ya toma el valor más alto, porque la desigualdad $x_j^{\mathrm{obs}}\le x$ incluye la igualdad. Por eso se dice que la función es continua por la derecha. El valor de la función justo antes del salto en un punto $x$ se denota por $F_n(x^-)$ y es la proporción de observaciones estrictamente menores que $x$.
:::

:::esempio{titolo="Interpretación de un escalón y de un intervalo"}
Para los datos $1,2,2,4,6$, hasta el umbral $2$ se cuentan tres observaciones, por lo que $F_n(2)=\dfrac35$. Para cualquier umbral del intervalo $[2,4)$ se cuentan siempre las mismas tres observaciones. En $4$ se añade una cuarta observación, por lo que $F_n(4)=\dfrac45$.

::grafico{xmin=-1.1 xmax=7.1 ymin=-0.1 ymax=1.16 nomi="x,F_n(x)" linee="-0.5,0 1,0;1,0.2 2,0.2;2,0.6 4,0.6;4,0.8 6,0.8;6,1 6.8,1" punti="1,0,vuoto;1,0.2,pieno;2,0.2,vuoto;2,0.6,pieno;4,0.6,vuoto;4,0.8,pieno;6,0.8,vuoto;6,1,pieno" etichette="-0.63,0.18,0,2;-0.63,0.58,0,6;-0.63,0.78,0,8" titolo="Función de distribución empírica de los cinco datos"}

En cada salto del gráfico, el punto cerrado, al comienzo del escalón superior, indica el valor de la función en ese punto. El punto abierto, al final del escalón inferior, indica el valor inmediatamente anterior al salto, que la función no toma en ese punto.

Para contar las observaciones de $(2,4]$, se parte de las menores o iguales que $4$ y se restan las menores o iguales que $2$. Se obtiene $F_n(4)-F_n(2)=\dfrac45-\dfrac35=\dfrac15$. Para contar las de $[2,4]$ hay que restar únicamente las observaciones estrictamente menores que $2$. El valor justo antes del salto en $2$ es $F_n(2^-)=\dfrac15$, porque la única observación menor que $2$ es $1$. Por tanto, la frecuencia relativa del intervalo cerrado es $\dfrac45-\dfrac15=\dfrac35$.
:::

## Agrupación en clases

:::definizione{#classi titolo="Clases, amplitudes y marcas de clase"}
Cuando una variable numérica toma muchos valores distintos, como las duraciones de los trayectos de 200 estudiantes, una tabla con una fila por valor resulta demasiado larga. Los valores se agrupan entonces en intervalos disjuntos, llamados **clases**, y se cuenta cuántas observaciones contiene cada clase.

La clase $[a_i,b_i)$ incluye el extremo izquierdo $a_i$ y excluye el extremo derecho $b_i$. Este convenio asigna cada observación que cae exactamente en un límite a una sola clase. Si el último intervalo es cerrado por la derecha, la tabla lo indica de forma explícita. La **amplitud** de la clase es $h_i=b_i-a_i$ y su punto medio o **marca de clase** es

$$
c_i=\frac{a_i+b_i}{2}.
$$

Para las clases de duración $[0,5)$, $[5,10)$ y $[10,20]$ expresadas en minutos, una duración igual a $5\,\mathrm{min}$ pertenece a la segunda clase y una duración de $20\,\mathrm{min}$ pertenece a la última. Las amplitudes son $5$, $5$ y $10\,\mathrm{min}$, y las marcas de clase son $2{,}5$, $7{,}5$ y $15\,\mathrm{min}$.
:::

:::esempio{titolo="Información que se puede recuperar de una tabla"}
Supongamos que las clases $[0,5)$, $[5,10)$ y $[10,20]$ contienen 8, 12 y 5 tiempos de espera. A partir de la tabla sabemos con exactitud que $8+12=20$ tiempos de espera son estrictamente inferiores a $10\,\mathrm{min}$. En cambio, un umbral de $8\,\mathrm{min}$ cae dentro de la segunda clase. Los ocho tiempos de espera de la primera clase quedan por debajo del umbral y los cinco de la última por encima, pero se desconoce a qué lado del umbral quedan los doce de la segunda clase. Por tanto, el número de tiempos de espera estrictamente inferiores a $8\,\mathrm{min}$ está comprendido entre 8, si ninguno de los de la segunda clase queda por debajo del umbral, y $8+12=20$, si todos quedan por debajo. Una estimación más precisa requiere información sobre cómo se distribuyen los valores dentro de la segunda clase.

::grafico{assi=0 xmin=-1.5 xmax=22.5 ymin=-1.3 ymax=2.3 vettori="-0.5,0,21.8,0" poligoni="0,0.3 5,0.3 5,1.2 0,1.2;5,0.3 10,0.3 10,1.2 5,1.2;10,0.3 20,0.3 20,1.2 10,1.2" linee="0,0.12 0,-0.12;5,0.12 5,-0.12;10,0.12 10,-0.12;20,0.12 20,-0.12" segmenti="8,-0.1,8,1.75" etichette="-0.2,-0.55,0;4.8,-0.55,5;9.6,-0.55,10;19.6,-0.55,20;21.3,-0.6,t;2.2,0.65,8;6.0,0.65,12;14.8,0.65,5;7.3,2.0,umbral 8" titolo="Clases de tiempos de espera con 8, 12 y 5 observaciones. El umbral de 8 minutos cae dentro de la clase $[5,10)$, por lo que sus 12 tiempos de espera pueden quedar a uno u otro lado."}
:::

:::osservazione
La marca de clase representa con un solo valor todas las observaciones de la clase. Por ejemplo, asignar $7{,}5\,\mathrm{min}$ a los doce tiempos de espera de la clase $[5,10)$ permite calcular una media aproximada, como se verá en el capítulo sobre medidas descriptivas. La media real de los doce tiempos de espera puede diferir de $7{,}5\,\mathrm{min}$ si estos se concentran cerca de uno de los extremos. Una clase abierta como $[20,+\infty)$ carece de extremo derecho finito, por lo que no se puede determinar su marca de clase.
:::

## Gráficos y densidad de frecuencia

:::definizione{#istogramma titolo="Histograma de densidad relativa"}
Cuando las clases tienen distintas amplitudes, una clase amplia puede contener más observaciones por el mero hecho de abarcar más valores. Para comparar correctamente las clases, en el histograma se representa la proporción de cada clase mediante el área del rectángulo.

Un **histograma** representa cada clase de una variable cuantitativa mediante un rectángulo cuya base es el intervalo de la clase. En un histograma de densidad relativa, el área del rectángulo es la frecuencia relativa $f_i$ de la clase. Por tanto, la altura $d_i$ es la frecuencia relativa dividida por la amplitud $h_i>0$, es decir, la proporción de observaciones por unidad de amplitud, y se llama **densidad** de frecuencia relativa.

$$
d_i=\frac{f_i}{h_i},\qquad d_i h_i=f_i.
$$

Si las clases abarcan todas las observaciones, la suma de las áreas vale 1, porque es la suma de las frecuencias relativas. Si el eje horizontal se expresa en minutos, la altura se mide en frecuencia relativa por minuto, es decir, en $\mathrm{min}^{-1}$. Si se utiliza la densidad absoluta $\dfrac{n_i}{h_i}$, expresada en observaciones por minuto, la suma de las áreas vale $n$.
:::

:::esempio{titolo="El rectángulo más alto y la clase más frecuente"}
De 20 tiempos de espera, 8 están en $[0,2)$ minutos y 12 en $[2,8)$ minutos. Las frecuencias relativas son $\dfrac{8}{20}=0{,}40$ y $\dfrac{12}{20}=0{,}60$. Al dividir por las amplitudes, que son $2$ y $6\,\mathrm{min}$, se obtienen las densidades $d_1=\dfrac{0{,}40}{2}=0{,}20\,\mathrm{min}^{-1}$ y $d_2=\dfrac{0{,}60}{6}=0{,}10\,\mathrm{min}^{-1}$. El primer rectángulo es más alto, porque hay una mayor concentración de tiempos de espera por minuto. El segundo tiene el triple de base y un área mayor, por lo que su clase contiene más observaciones.

::grafico{xmin=-0.99 xmax=8.99 ymin=-0.023 ymax=0.253 nomi="t,d_i" poligoni="0,0 2,0 2,0.2 0,0.2;2,0 8,0 8,0.1 2,0.1" linee="0,0.2 2,0.2 2,0 8,0 8,0.1 2,0.1" etichette="-0.78,0.19,0,20;-0.78,0.09,0,10;0.62,0.12,0,40;4.64,0.055,0,60" titolo="Áreas relativas de las dos clases"}
:::

:::attenzione
Si las clases tienen distintas amplitudes, al tomar alturas proporcionales a los recuentos se asigna un área excesiva a las clases más amplias. Consideremos 30 tiempos de espera en las clases $[0,5)$, $[5,10)$ y $[10,20)$ minutos, con 8, 12 y 10 observaciones. Si todas las alturas se obtienen dividiendo el recuento por la misma amplitud $5\,\mathrm{min}$, el último rectángulo tiene una altura de $\dfrac{10}{5}=2$ observaciones por minuto y un área de $2\cdot10=20$, es decir, el doble de las 10 observaciones que contiene. Las densidades absolutas correctas se obtienen dividiendo cada recuento por la amplitud de su clase y valen $\dfrac{8}{5}=1{,}6$, $\dfrac{12}{5}=2{,}4$ y $\dfrac{10}{10}=1$ observaciones por minuto. Con estas alturas, cada área coincide con el recuento de la clase y la suma de las áreas vale $8+12+10=30$.

::grafico{assi=0 xmin=-2.6 xmax=22.8 ymin=-0.45 ymax=3.05 vettori="-0.6,0,22,0;-0.6,0,-0.6,2.85" poligoni="0,0 5,0 5,1.6 0,1.6;5,0 10,0 10,2.4 5,2.4;10,0 20,0 20,1 10,1" linee="0,1.6 5,1.6 5,0;5,2.4 10,2.4 10,0;10,1 20,1 20,0;-0.75,1 -0.45,1;-0.75,2 -0.45,2" segmenti="10,1,10,2;10,2,20,2;20,2,20,1" etichette="-1.9,0.95,1;-1.9,1.95,2;-0.4,2.95,densidad;-0.2,-0.22,0;4.8,-0.22,5;9.6,-0.22,10;19.6,-0.22,20;21.4,-0.25,t;2.2,0.75,8;7.2,1.15,12;14.6,0.45,10;13.4,2.18,área 20" titolo="Densidades absolutas correctas de las tres clases. El contorno discontinuo delimita el rectángulo de altura $\dfrac{10}{5}$, cuya área de 20 no corresponde a las 10 observaciones de la clase $[10,20)$."}
:::

:::osservazione
En un **diagrama de barras** los rectángulos están separados y la altura representa el recuento o la proporción de una modalidad. La anchura de las barras se elige con fines gráficos. En un histograma, en cambio, la base mide la amplitud de la clase en el eje de valores. En un **gráfico de sectores** la proporción $f_i$ se representa mediante un sector circular de ángulo $360^\circ f_i$. Por ejemplo, un sector de $90^\circ$ corresponde a la cuarta parte del total. En los tres gráficos, la etiqueta del eje o la leyenda indica si se representan recuentos, proporciones o densidades.
:::

:::esempio{titolo="Ángulos de un gráfico de sectores"}
A las tres modalidades A, B y C les corresponden 13, 17 y 10 observaciones de un total de 40. Los ángulos de los sectores son $360^\circ\cdot\dfrac{13}{40}=117^\circ$, $360^\circ\cdot\dfrac{17}{40}=153^\circ$ y $360^\circ\cdot\dfrac{10}{40}=90^\circ$. Su suma es $360^\circ$, porque las frecuencias relativas suman 1. La modalidad C ocupa una cuarta parte del círculo, porque $\dfrac{10}{40}=\dfrac14$. El cociente entre dos ángulos coincide con el cociente entre los recuentos, por ejemplo, $\dfrac{153}{117}=\dfrac{17}{13}$, por lo que el gráfico conserva las relaciones entre las modalidades.

::grafico{assi=0 uguale=1 xmin=-1.35 xmax=1.35 ymin=-1.25 ymax=1.25 curve="cos(t),sin(t),0,6.2832" poligoni="0,0 0,-1 0.174,-0.985 0.342,-0.940 0.500,-0.866 0.643,-0.766 0.766,-0.643 0.866,-0.500 0.940,-0.342 0.985,-0.174 1,0" linee="0,0 1,0;0,0 -0.454,0.891;0,0 0,-1" etichette="0.22,0.47,A 117°;-0.72,-0.13,B 153°;0.30,-0.40,C 90°" titolo="Sectores de ángulo $360^\circ\cdot\dfrac{n_i}{40}$ para las tres modalidades"}
:::

## Tablas de doble entrada

:::definizione{#tabelle titolo="Frecuencias conjuntas, marginales y condicionadas"}
Cuando en cada unidad se observan dos variables, por ejemplo, el turno al que se asiste y el resultado de una prueba, los recuentos se organizan en una tabla de doble entrada. La tabla tiene una fila por cada modalidad de la primera variable y una columna por cada modalidad de la segunda. La celda de la fila $i$ y la columna $j$ contiene $n_{ij}$, el número de unidades que presentan a la vez la modalidad $i$ de la primera variable y la modalidad $j$ de la segunda.

Los totales de las filas y las columnas se llaman **frecuencias marginales**, porque se escriben en los márgenes de la tabla. Se obtienen sumando los valores de una fila o de una columna.

$$
n_{i\cdot}=\sum_j n_{ij},\qquad
n_{\cdot j}=\sum_i n_{ij}.
$$

Un punto en lugar de un índice indica que se ha sumado respecto de ese índice. Así, $n_{i\cdot}$ es el total de la fila $i$ y $n_{\cdot j}$ es el total de la columna $j$.

De una misma celda se obtienen tres frecuencias relativas que difieren en el denominador.

- La **frecuencia relativa conjunta** es $\dfrac{n_{ij}}{n}$, es decir, la proporción que representa la celda respecto al total de unidades.
- Dentro de la fila $i$, la frecuencia relativa de la columna $j$ es $\dfrac{n_{ij}}{n_{i\cdot}}$, definida cuando $n_{i\cdot}>0$. Se llama **frecuencia condicionada** de la columna $j$ a la fila $i$.
- Dentro de la columna $j$, la frecuencia relativa de la fila $i$ es $\dfrac{n_{ij}}{n_{\cdot j}}$, definida cuando $n_{\cdot j}>0$. Es la frecuencia condicionada de la fila $i$ a la columna $j$.

La elección del denominador indica si el grupo de referencia comprende todas las unidades, solo las de la fila $i$ o solo las de la columna $j$.
:::

:::esempio{titolo="Tres preguntas sobre una misma celda"}
Un curso ofrece un turno diurno y otro nocturno. La tabla resume el resultado de la prueba de 80 estudiantes matriculados.

| Turno | Aptos | No aptos | Total |
| --- | ---: | ---: | ---: |
| Diurno | 30 | 20 | 50 |
| Nocturno | 21 | 9 | 30 |
| Total | 51 | 29 | 80 |

La proporción de estudiantes del turno nocturno que han resultado aptos respecto al total de matriculados es la frecuencia conjunta $\dfrac{21}{80}=0{,}2625$. Entre los del turno nocturno, la proporción de aptos es la frecuencia condicionada $\dfrac{21}{30}=0{,}70$. Entre los aptos, la proporción de estudiantes del turno nocturno es $\dfrac{21}{51}=\dfrac7{17}\approx0{,}41$. Los tres numeradores coinciden porque cuentan los casos de la misma celda. El denominador cambia porque las tres preguntas se refieren, respectivamente, a todos los matriculados, solo a los del turno nocturno y solo a los aptos.

Para comparar la proporción de aptos en los dos turnos, se divide por los totales de las dos filas y se obtiene $\dfrac{30}{50}=0{,}60$ para el turno diurno y $\dfrac{21}{30}=0{,}70$ para el nocturno. Hay más aptos en el turno diurno que en el nocturno, 30 frente a 21, porque el diurno tiene 50 matriculados frente a 30. Así, los recuentos responden a una pregunta sobre el número de aptos, mientras que la comparación de las proporciones tiene en cuenta el tamaño de los turnos.

::grafico{assi=0 xmin=-0.7 xmax=4.4 ymin=-16 ymax=112 vettori="0,0,4.1,0;0,0,0,108" poligoni="0.7,0 1.5,0 1.5,60 0.7,60;2.4,0 3.2,0 3.2,70 2.4,70" linee="0.7,60 0.7,100 1.5,100 1.5,60;2.4,70 2.4,100 3.2,100 3.2,70;-0.08,50 0.08,50;-0.08,100 0.08,100" etichette="-0.5,48,50;-0.6,98,100;0.1,108,proporción (%);0.82,28,aptos 60;0.82,78,no 40;2.52,33,aptos 70;2.52,83,no 30;0.85,-8,Diurno;2.6,-8,Nocturno" titolo="Frecuencias relativas de los resultados dentro de cada turno. En cada barra se utiliza como denominador el total de su fila, $\dfrac{n_{ij}}{n_{i\cdot}}$."}
:::

## Selección y datos ausentes

:::definizione{#campionamento titolo="Selección aleatoria, estratificada y por conveniencia"}
Una **muestra aleatoria simple** de tamaño $n$ se obtiene extrayendo al azar $n$ unidades distintas de la población, de modo que cada grupo de $n$ unidades tenga la misma probabilidad de ser elegido. Por ejemplo, se numeran los 2000 estudiantes matriculados en una universidad y se extraen 100 números sin volver a introducir los que ya han salido. Una extracción de este tipo se llama extracción sin reemplazamiento. El cálculo de estas probabilidades se estudia en el capítulo sobre probabilidad y combinatoria.

En el **muestreo estratificado**, antes de la selección se divide la población en grupos disjuntos llamados estratos y se extraen unidades dentro de cada estrato. Si los estratos son las facultades de una universidad, se puede fijar el número de estudiantes que se van a seleccionar en cada facultad.

Si se entrevista a las personas que pasan por delante de una sola aula, la muestra depende de quién se encuentre en ese lugar y a esa hora. Una muestra de este tipo se llama muestra por conveniencia.

La frecuencia calculada entre quienes han respondido describe a ese grupo. Para utilizarla como estimación de la frecuencia en toda la población hay que saber cómo se seleccionaron las unidades y cuáles respondieron. El capítulo sobre muestreo muestra cómo, con una selección aleatoria, se mide la precisión de una estimación mediante una magnitud llamada error estándar.
:::

:::attenzione
Una muestra grande puede describir bien a una parte de la población y dejar de lado a otra. Si se quiere estimar la duración del trayecto de todos los estudiantes, 800 entrevistas realizadas frente a la residencia universitaria describen a los estudiantes que pasan por ese lugar. Los estudiantes que se desplazan a diario desde otras localidades y no frecuentan esa zona tienen pocas oportunidades de ser entrevistados. Repetir las entrevistas en el mismo lugar aumenta su número, pero mantiene intacto este mecanismo de selección.
:::

:::esempio{titolo="Tasa de respuesta y porcentaje sobre las respuestas válidas"}
De 120 estudiantes invitados, 90 responden a la pregunta sobre el medio de transporte. De ellos, 27 afirman que van a pie. La tasa de respuesta, es decir, la proporción de invitados que han respondido, es $\dfrac{90}{120}=0{,}75$. La proporción de quienes van a pie entre las respuestas válidas es $\dfrac{27}{90}=0{,}30$. La proporción de invitados de los que se sabe que van a pie es $\dfrac{27}{120}=0{,}225$.

Si interesa la proporción real entre los 120 invitados y se desconoce todo sobre los 30 que no han respondido, se puede dar un intervalo. El recuento mínimo es 27, si los 30 utilizan otro medio. El máximo es $27+30=57$, si todos van a pie. Las proporciones extremas son, por tanto, $\dfrac{27}{120}=0{,}225$ y $\dfrac{57}{120}=0{,}475$. Así, la proporción real entre los 120 invitados está comprendida entre $0{,}225$ y $0{,}475$, sea cual sea el medio que utilicen los 30 estudiantes que no han respondido.

::grafico{assi=0 xmin=-4 xmax=124 ymin=-0.32 ymax=1.32 uguale=1 poligoni="0,0 27,0 27,1 0,1" linee="0,0 120,0 120,1 0,1 0,0;27,0 27,1;90,0 90,1" etichette="4,0.46,27 a pie;49,0.46,63 otros medios;95,0.60,30 sin;96.2,0.32,respuesta" titolo="De los 120 invitados, 90 han respondido y 30 no lo han hecho. La proporción real de quienes van a pie depende de las respuestas que faltan."}
:::
