---
titolo: "Medias, tablas y gráficos"
sommario: "Cómo contar y resumir datos mediante frecuencias, media, mediana, moda y medidas de dispersión. Cómo cambia la media al añadir o quitar un valor y cómo leer tablas de doble entrada, diagramas de barras, histogramas, diagramas de sectores y gráficos de líneas."
---

## Datos y frecuencias

:::definizione{#dati-e-caratteri titolo="Datos y variables"}
Un estudio estadístico recopila información sobre un grupo de personas u objetos llamados **población**. La característica observada para cada miembro se llama **variable**, y el valor observado es un **valor de datos**, o una categoría para datos categóricos. Una variable es *cuantitativa* si sus valores son números, como la edad o el tamaño del hogar, y *cualitativa* si son etiquetas, como el color favorito o el nivel de estudios. Esta distinción tiene una consecuencia práctica. La media se puede calcular solo para una variable cuantitativa, mientras que la moda se puede encontrar para cualquier tipo.
:::

:::definizione{#frequenza-assoluta titolo="Frecuencia absoluta"}
La **frecuencia absoluta** de un valor es el número de veces que se produce. Las frecuencias pueden ser registradas en una tabla, y su suma es el número total de observaciones $N$. En una encuesta de $20$ hogares, se registró el número de personas en cada hogar:

| Household size | $1$ | $2$ | $3$ | $4$ | $5$ | Total |
|---|---|---|---|---|---|---|
| Households | $6$ | $5$ | $4$ | $3$ | $2$ | $20$ |

La frecuencia absoluta del valor $3$ es $4$, lo que significa que $4$ hogares tienen tres miembros. Como comprobación, $6 + 5 + 4 + 3 + 2 = 20$.
:::

:::definizione{#frequenza-relativa titolo="Frecuencia relativa y frecuencia porcentual"}
La **frecuencia relativa** de un valor es la relación de su frecuencia absoluta al total de $N$:
$$
f = \frac{\text{frecuencia absoluta}}{N} .
$$
Multiplicar esta relación por $100$ da el **porcentaje de frecuencia**. Las frecuencias relativas nos permiten comparar grupos de diferentes tamaños. En la tabla doméstica, el valor $1$ tiene una frecuencia relativa $\dfrac{6}{20} = 0{,}3$, o $30\%$. El valor $2$ tiene una frecuencia relativa $\dfrac{5}{20} = 0{,}25$, o $25\%$. Las frecuencias relativas de todos los valores suman $1$, y sus frecuencias porcentuales suman $100\%$.
:::

:::definizione{#frequenze-cumulate titolo="Frecuencias acumuladas"}
Para una variable cuantitativa, la **frecuencia acumulada** de un valor es la suma de las frecuencias de ese valor y todos los valores más pequeños. Permite responder a preguntas como «¿Cuántos tienen *como máximo* esta cantidad?». Para los hogares, las frecuencias acumuladas son
$$
6, \qquad 6 + 5 = 11, \qquad 11 + 4 = 15, \qquad 15 + 3 = 18, \qquad 18 + 2 = 20 .
$$
Así, $15$ de los $20$ hogares, o $75\%$, tienen como máximo tres miembros. Los hogares restantes, $20 - 15 = 5$, tienen *al menos* cuatro miembros.

::grafico{linee="0,0 1,0 1,6 2,6 2,11 3,11 3,15 4,15 4,18 5,18 5,20 6,20" punti="1,6,pieno;2,11,pieno;3,15,pieno;4,18,pieno;5,20,pieno" etichette="1.25,7.6,6;2.25,12.6,11;3.25,16.6,15;4.25,19.6,18;5.25,21.6,20" xmin=0 xmax=7 ymin=0 ymax=23 nomi="x,F" legenda=0 titolo="Frecuencia acumulada $F$ para los $20$ hogares en función del tamaño del hogar $x$. En cada tamaño, la frecuencia acumulada aumenta en la frecuencia de ese tamaño"}

:::

## Media aritmética y media ponderada

:::definizione{#media-aritmetica titolo="Media aritmética"}
La **media aritmética** de $n$ números $x_1, x_2, \ldots, x_n$ es su suma dividida por $n$:
$$
\bar{x} = \frac{x_1 + x_2 + \cdots + x_n}{n} .
$$
La media es el valor que tendría cada observación si todas tuvieran el mismo valor y su suma permaneciera igual. Las puntuaciones $6$, $7$, $7$, $8$, $9$ y $5$ suman $42$, y, por tanto, su media es $\dfrac{42}{6} = 7$. Seis puntuaciones iguales a $7$ tienen la misma suma, $42$. La media siempre se encuentra entre los valores más pequeños y más grandes, lo que proporciona una verificación inicial del resultado.

::grafico{poligoni="0.7,0 0.7,6 1.3,6 1.3,0;1.7,0 1.7,7 2.3,7 2.3,0;2.7,0 2.7,7 3.3,7 3.3,0;3.7,0 3.7,8 4.3,8 4.3,0;4.7,0 4.7,9 5.3,9 5.3,0;5.7,0 5.7,5 6.3,5 6.3,0" segmenti="0.4,7,6.6,7" etichette="6.9,7.5,media 7" xmin=0 xmax=7.6 ymin=0 ymax=10 nomi="i,voto" legenda=0 titolo="Las seis notas $6$, $7$, $7$, $8$, $9$ y $5$ y su media $\bar{x} = 7$. Las partes de las barras que quedan por encima de la recta discontinua compensan lo que falta por debajo de ella."}

:::

:::definizione{#media-ponderata titolo="Media ponderada"}
Cuando los valores no tienen todos la misma importancia, asigne a cada valor $x_i$ un **peso** $p_i$ y calcule la **media ponderada**
$$
\bar{x} = \frac{x_1 \cdot p_1 + x_2 \cdot p_2 + \cdots + x_n \cdot p_n}{p_1 + p_2 + \cdots + p_n} .
$$
Dividir entre la suma de los pesos en lugar del número de observaciones. Un estudiante aprobó cuatro exámenes con calificaciones de $24$, $28$, $30$ y $26$, con $6$, $9$, $6$ y $9$ créditos, respectivamente. La media ponderada por crédito es
$$
\frac{24 \cdot 6 + 28 \cdot 9 + 30 \cdot 6 + 26 \cdot 9}{6 + 9 + 6 + 9} = \frac{810}{30} = 27 .
$$
La media ponderada también puede usarse para datos en una tabla de frecuencias, en cuyo caso las frecuencias son las ponderaciones.
:::

:::esempio{titolo="Hallar la media a partir de una tabla de frecuencias"}
En el cuadro de $20$ hogares, multiplique el tamaño de cada hogar por su frecuencia:
$$
\bar{x} = \frac{1 \cdot 6 + 2 \cdot 5 + 3 \cdot 4 + 4 \cdot 3 + 5 \cdot 2}{20} = \frac{50}{20} = 2{,}5 .
$$
El tamaño medio de la familia es, por tanto, de $2{,}5$ personas. La media de una variable que toma solo valores enteros puede ser un decimal porque describe el grupo como un todo en lugar de un hogar individual.
:::

:::attenzione{#media-di-gruppi}
La media de dos grupos combinados generalmente *no* es la media simple de las medias del grupo. En una clase de $20$ estudiantes la media es $6$, y en otra clase de $30$ estudiantes la media es $7$. La media para los $50$ estudiantes es la media ponderada con pesos $20$ y $30$:
$$
\frac{6 \cdot 20 + 7 \cdot 30}{50} = \frac{330}{50} = 6{,}6 .
$$
Para estos dos medios, su simple media, $6{,}5$, sería correcta solo si los grupos fueran del mismo tamaño. La media global está más cerca de la media del grupo más grande.
:::

## Mediana y moda

:::definizione{#mediana titolo="Mediana"}
La **mediana** de un conjunto de datos numéricos es el valor medio cuando los datos están dispuestos en orden creciente.

- Si el número de observaciones $n$ es impar, la mediana es el valor en la posición media $\dfrac{n + 1}{2}$. En orden creciente, los valores $3$, $8$, $5$, $12$ y $4$ se convierten en $3$, $4$, $5$, $8$ y $12$, y, por tanto, la mediana es $5$.
- Si $n$ es par, hay dos valores medios, y la mediana es su media. En orden creciente, los valores $2$, $9$, $4$ y $7$ se convierten en $2$, $4$, $7$ y $9$, y, por tanto, la mediana es $\dfrac{4 + 7}{2} = 5{,}5$.

La mediana divide los datos por la mitad en el sentido de que al menos la mitad de las observaciones son menores o iguales a ella y al menos la mitad son mayores o iguales a ella. En la tabla de $20$ hogares, las observaciones intermedias son la décima y la undécima. Las frecuencias acumulativas $6$ y $11$ muestran que ambas son iguales a $2$, y, por tanto, la mediana es $2$.
:::

:::definizione{#moda titolo="Moda"}
El **moda** es el valor con la frecuencia más alta. Una variable cualitativa también puede tener una moda. Por ejemplo, si la respuesta más común en una encuesta sobre el transporte es el bus, la moda es "bus". En la tabla doméstica, la moda es $1$ porque $6$ es la frecuencia más alta. Un conjunto de datos puede tener más de una moda si dos o más valores comparten la frecuencia más alta. La moda es un valor de los datos y es distinta de su frecuencia. En el ejemplo de hogar, la moda es $1$, mientras que $6$ es el número de hogares de una persona.
:::

:::osservazione{#valori-anomali titolo="Media y mediana en presencia de un valor atípico"}
La media depende de cada observación, incluyendo un valor lejos de los demás. La mediana depende solo de qué valores ocupan las posiciones medias. En una oficina pequeña, los salarios mensuales son de $1500$, $1600$, $1700$, $1800$ y $9400$ euros. La media es
$$
\frac{1500 + 1600 + 1700 + 1800 + 9400}{5} = \frac{16\,000}{5} = 3200 \text{ euros},
$$
mientras que la mediana es de $1700$ euros. Cuatro de los cinco salarios están por debajo de la media, y, por tanto, en este caso la mediana describe mejor un salario típico. En las preguntas que comparan la media y la mediana, un valor atípico suficientemente grande tira de la media por encima de la mediana, y un valor atípico suficientemente pequeño tira de ella por debajo.

::grafico{poligoni="0.7,0 0.7,1500 1.3,1500 1.3,0;1.7,0 1.7,1600 2.3,1600 2.3,0;2.7,0 2.7,1700 3.3,1700 3.3,0;3.7,0 3.7,1800 4.3,1800 4.3,0;4.7,0 4.7,9400 5.3,9400 5.3,0" segmenti="0.4,3200,5.6,3200;0.4,1700,5.6,1700" etichette="3,3700,media 3200;3,2200,mediana 1700" xmin=0 xmax=6.2 ymin=0 ymax=9600 nomi="i,€" legenda=0 titolo="Los cinco salarios en euros. El valor $9400$ eleva la media a $3200$, mientras que la mediana se mantiene en $1700$"}

:::

## Cómo cambia la media

:::teorema{#somma-dei-dati titolo="Suma de los valores y la media"}
Si los valores de $n$ tienen una media de $\bar{x}$, su suma es
$$
x_1 + x_2 + \cdots + x_n = n \cdot \bar{x} .
$$
La fórmula sigue multiplicando ambos lados de la definición de la media por $n$. Se aplica siempre que se agrega, elimina o falta un valor, dado que agregar o eliminar un valor cambia la suma exactamente por esa cantidad. Si $8$ envases tienen un peso medio de $15$ kg, su peso total es de $8 \cdot 15 = 120$ kg.
:::

:::esempio{#aggiungere-un-dato titolo="Agregar o quitar un valor"}
Diez observaciones tienen una media de $20$, y, por tanto, su suma es $10 \cdot 20 = 200$. Sumando el valor $31$ se obtiene la suma de $231$ y el número de observaciones a $11$, y, por tanto, la nueva media es
$$
\frac{231}{11} = 21 .
$$
De manera similar, cinco observaciones con la media $12$ tienen la suma $60$. La eliminación de $20$ deja cuatro observaciones con la suma $40$ y la media $10$. Sumar un valor por encima de la media aumenta la media, y eliminar dicho valor la reduce. Sumar o eliminar un valor igual a la media deja la media sin cambios.
:::

:::esempio{#dato-mancante titolo="Cálculo de un valor que falta"}
Un estudiante obtuvo $5$, $6$ y $7$ puntos en las primeras tres pruebas y quiere una media de $6{,}5$ en las cuatro. La suma de las cuatro puntuaciones debe ser
$$
4 \cdot 6{,}5 = 26 ,
$$
y los tres primeros puntajes suman $18$, y, por tanto, el cuarto puntaje debe ser $26 - 18 = 8$. En general, resta la suma de los valores conocidos del total requerido, que es el número de observaciones multiplicado por la media objetivo, para encontrar el valor faltante.
:::

:::teorema{#trasformazioni-dei-dati titolo="Media de los datos transformados"}
Si se añade el mismo número $k$ a cada observación, la media aumenta en $k$. Si cada observación se multiplica por el mismo número $k$, la media también se multiplica por $k$. En el primer caso, la suma aumenta en $n \cdot k$ y, por tanto, después de la división en $n$, la media aumenta en $k$. En el segundo caso, la suma se multiplica por $k$. Los valores $5$, $7$, $8$, $9$ y $11$ tienen la media $8$. La adición $10$ da $15$, $17$, $18$, $19$ y $21$, con la media $18$. Multiplicar los valores originales por $3$ da $15$, $21$, $24$, $27$ y $33$, con la media $24$. Aumentar cada valor por el mismo porcentaje equivale a multiplicar por un factor común. Así, si el salario medio es de $2000$ euros y todos reciben un aumento de $10\%$, la nueva media es de $2000 \cdot 1{,}1 = 2200$ euros.
:::

## Medidas de dispersión

:::definizione{#campo-di-variazione titolo="Rango"}
Dos conjuntos de datos pueden tener la misma media, pero difieren considerablemente. Por ejemplo, los conjuntos $7$, $7$, $7$ y $1$, $7$, $13$ tienen ambos una media de $7$. Las medidas de variabilidad describen cuán dispersos están los datos. El más simple es el **rango**, la diferencia entre los valores más grandes y más pequeños. Si las altas temperaturas diarias en una semana oscilan entre $9$ °C y $20$ °C, el rango es de $20 - 9 = 11$ °C. Debido a que el rango depende de solo dos valores, un único valor atípico puede hacerlo muy grande.
:::

:::definizione{#varianza titolo="Varianza y desviación típica"}
La **desviación** de un valor respecto a la media es la diferencia $x_i - \bar{x}$. Las desviaciones siempre suman cero porque las desviaciones positivas y negativas se cancelan. Por eso usamos sus cuadrados. La **varianza poblacional** es la media de los cuadrados de las desviaciones,
$$
\sigma^2 = \frac{(x_1 - \bar{x})^2 + (x_2 - \bar{x})^2 + \cdots + (x_n - \bar{x})^2}{n} ,
$$
y la **desviación típica** (la raíz cuadrada media de las desviaciones) es su raíz cuadrada, $\sigma = \sqrt{\sigma^2}$. Tiene las mismas unidades que los datos. Para los valores $5$, $7$, $8$, $9$ y $11$, con la media $8$, las desviaciones son $-3$, $-1$, $0$, $1$ y $3$, y sus cuadrados son $9$, $1$, $0$, $1$ y $9$. Por tanto
$$
\sigma^2 = \frac{20}{5} = 4, \qquad \sigma = 2 .
$$
Una pequeña desviación típica indica que los datos están agrupados cerca de la media.

::grafico{punti="1,5,pieno;2,7,pieno;3,8,pieno;4,9,pieno;5,11,pieno" segmenti="0.5,8,5.5,8;1,5,1,8;2,7,2,8;4,9,4,8;5,11,5,8" etichette="5.6,8.6,media 8;1.2,6.5,-3;2.2,7.5,-1;4.2,8.5,1;5.2,9.5,3" xmin=0 xmax=6.8 ymin=0 ymax=12 nomi="i,x" legenda=0 titolo="Los valores $5$, $7$, $8$, $9$ y $11$ y sus desviaciones respecto a la media $8$. Los segmentos verticales muestran las diferencias con signo $-3$, $-1$, $0$, $1$ y $3$."}

:::

:::osservazione{#variabilita-e-trasformazioni titolo="Variabilidad de los datos transformados"}
Sumando el mismo número a cada observación, las desviaciones de la media permanecen inalteradas, y, por tanto, la varianza y la desviación típica permanecen iguales. Multiplicando todas las observaciones por $k > 0$ multiplica sus desviaciones por $k$, y, por tanto, la desviación típica se multiplica por $k$ y la varianza por $k^2$. Los valores $5$, $7$, $8$, $9$ y $11$ aumentan cada uno en $10$, y la desviación típica permanece $\sigma = 2$. Multiplicar los valores originales por $3$ da $\sigma = 6$ y $\sigma^2 = 36$.
:::

## Tablas de doble entrada

:::definizione{#tabella-doppia-entrata titolo="Tablas de doble entrada"}
Una **tabla de doble entrada** muestra las frecuencias de dos variables observadas conjuntamente. Las filas representan los valores de una variable y las columnas representan los de la otra. Cada celda da el número de observaciones con ambos valores. La última fila y columna contienen los **totales marginales**. La siguiente tabla registra el sexo y el estado laboral de $120$ empleados en una empresa:

| | Men | Women | Total |
|---|---|---|---|
| Full-time | $42$ | $48$ | $90$ |
| Part-time | $18$ | $12$ | $30$ |
| Total | $60$ | $60$ | $120$ |

Cada fila total es la suma de sus celdas, y lo mismo ocurre para cada columna. Si se conocen el total y todas menos una de las celdas en una fila, resta la suma de las celdas conocidas del total para encontrar la celda que falta.

::grafico{poligoni="0.6,0 0.6,42 1,42 1,0;1,0 1,48 1.4,48 1.4,0;2,0 2,18 2.4,18 2.4,0;2.4,0 2.4,12 2.8,12 2.8,0" etichette="0.8,45,M;1.2,51,W;2.2,21,M;2.6,15,W;1,-6,jornada completa;2.4,-6,a tiempo parcial" xmin=0 xmax=3.4 ymin=0 ymax=56 nomi="c,n" legenda=0 titolo="Empleados por situación laboral y sexo (M para hombres, W para mujeres). Los recuentos a tiempo completo son $42$ y $48$, y los recuentos a tiempo parcial son $18$ y $12$."}

:::

:::osservazione{#percentuali-di-riga-e-colonna titolo="Porcentajes con diferentes totales de referencia"}
La misma celda da diferentes porcentajes dependiendo de qué total se usa como denominador. En la tabla de empleados, la celda para hombres que trabajan a tiempo parcial contiene $18$.

- En relación con el número total de hombres, la proporción es de $\dfrac{18}{60} = 30\%$, y, por tanto, $30\%$ de los hombres trabajan a tiempo parcial.
- En relación con el número total de empleados a tiempo parcial, la proporción es de $\dfrac{18}{30} = 60\%$, y, por tanto, $60\%$ de los empleados a tiempo parcial son hombres.
- En relación con todos los empleados, la proporción es de $\dfrac{18}{120} = 15\%$, y, por tanto, $15\%$ de todos los empleados son hombres que trabajan a tiempo parcial.

Frases como "entre", "de" o "de todos" identifican el grupo de referencia. En "el porcentaje de hombres *entre* los empleados a tiempo parcial", el total de referencia es el número de empleados a tiempo parcial, $30$.
:::

## Gráficos estadísticos

:::definizione{#diagramma-a-barre titolo="Gráficos de barras"}
En un **gráfico de barras**, cada valor se representa por una barra cuya altura es igual a su frecuencia. Las barras tienen anchos y huecos iguales entre ellas. Los gráficos de barras se utilizan para variables cualitativas o variables cuantitativas con solo unos pocos valores distintos. Frecuencias de lectura en el eje vertical. La barra más alta identifica la moda.

::grafico{poligoni="0.7,0 0.7,6 1.3,6 1.3,0;1.7,0 1.7,5 2.3,5 2.3,0;2.7,0 2.7,4 3.3,4 3.3,0;3.7,0 3.7,3 4.3,3 4.3,0;4.7,0 4.7,2 5.3,2 5.3,0" xmin=0 xmax=6 ymin=0 ymax=7 nomi="x,n" legenda=0 titolo="Número $n$ de hogares con $x$ miembros de un total de $20$ hogares. La barra más alta identifica la moda, que corresponde a $1$ miembros"}

:::

:::definizione{#istogramma titolo="Histogramas"}
Cuando una variable cuantitativa tiene muchos valores, las observaciones se agrupan en **clases** o intervalos como "edades $20$ a $30$". Un **histograma** representa cada clase con un rectángulo cuya base abarca el intervalo. Para clases de igual anchura, la altura representa la frecuencia de clase, y los rectángulos adyacentes tocan. El histograma muestra las edades de los $50$ participantes en un curso de $10$ años. Por convención, cada clase incluye su punto final izquierdo y excluye su punto final derecho.

::grafico{poligoni="20,0 20,10 30,10 30,0;30,0 30,16 40,16 40,0;40,0 40,12 50,12 50,0;50,0 50,8 60,8 60,0;60,0 60,4 70,4 70,0" xmin=0 xmax=91 ymin=0 ymax=18 nomi="età,n" legenda=0 titolo="Número $n$ de participantes por grupo de edad, de $50$ participantes: $10$ de $20$ a $30$ años, $16$ de $30$ a $40$ años, $12$ de $40$ a $50$ años, $8$ de $50$ a $60$ años y $4$ de $60$ a $70$ años"}

Entre los mayores de $40$ años, hay $12 + 8 + 4 = 24$ participantes, o $\dfrac{24}{50} = 48\%$ del total. Los datos agrupados no dan una media exacta. Para estimarlo, utilice el punto medio de cada clase como su valor representativo:
$$
\frac{25 \cdot 10 + 35 \cdot 16 + 45 \cdot 12 + 55 \cdot 8 + 65 \cdot 4}{50} = \frac{2050}{50} = 41 .
$$
:::

:::definizione{#diagramma-a-torta titolo="Diagramas de sectores"}
En un **diagrama de sectores**, un círculo se divide en sectores, uno para cada valor, con ángulos proporcionales a las frecuencias. Dado que un círculo completo mide $360°$, el ángulo de cada sector es
$$
\text{ángulo} = \frac{\text{frecuencia}}{\text{total}} \cdot 360° .
$$
Por tanto, cada punto porcentual corresponde a $3{,}6°$. En los $20$ hogares, los sectores miden $\dfrac{6}{20} \cdot 360° = 108°$, seguidos de $90°$, $72°$, $54°$ y $36°$. Sus ángulos suman $360°$. Invertir el cálculo da la frecuencia desde un ángulo. Un sector de $72°$ corresponde a $\dfrac{72}{360} = \dfrac{1}{5}$, o $20\%$ del total.

::grafico{assi=0 uguale=1 curve="3*cos(t),3*sin(t),0,6.29" segmenti="0,0,0,3;0,0,2.853,-0.927;0,0,-0.927,-2.853;0,0,-3,0;0,0,-1.763,2.427" etichette="0.81,1.05,x = 1, 108°;0.19,-1.84,x = 2, 90°;-2.28,-1.25,x = 3, 72°;-2.44,0.79,x = 4, 54°;-1.30,1.75,x = 5, 36°" xmin=-3.4 xmax=3.4 ymin=-3.4 ymax=3.4 legenda=0 titolo="Diagrama de sectores de los $20$ hogares según el número de miembros $x$. A un valor de frecuencia $f$ le corresponde un sector de amplitud $\dfrac{f}{20} \cdot 360°$"}

:::

:::definizione{#diagramma-cartesiano titolo="Gráficos de líneas"}
Un **gráfico de líneas** traza valores en un plano de coordenadas cartesianas para mostrar cómo una cantidad cambia con el tiempo. El tiempo se representa en el eje horizontal, la cantidad en el eje vertical y los puntos consecutivos se unen por segmentos de línea. Un segmento ascendente indica un aumento y un segmento descendente una disminución. La pendiente indica cuánto cambia la cantidad por unidad de tiempo. El gráfico muestra los casos procesados por una oficina en los primeros seis meses del año.

::grafico{linee="1,80 2,100 3,90 4,120 5,150 6,120" punti="1,80,pieno;2,100,pieno;3,90,pieno;4,120,pieno;5,150,pieno;6,120,pieno" etichette="0.8,87,80;1.8,107,100;2.8,97,90;3.8,127,120;4.8,157,150;5.8,127,120" xmin=0 xmax=7 ymin=0 ymax=200 nomi="t,n" legenda=0 titolo="Número $n$ de casos tramitados en el mes $t$, desde enero ($t = 1$) hasta junio ($t = 6$)"}

De marzo a abril y de abril a mayo, el aumento es el mismo, $30$ casos. Los cambios porcentuales difieren porque se calculan utilizando diferentes valores iniciales. El aumento es de $\dfrac{30}{90} \cdot 100\% \approx 33{,}3\%$ de marzo a abril y $\dfrac{30}{120} \cdot 100\% = 25\%$ de abril a mayo. Para obtener más información sobre el cambio porcentual, vea el tema sobre proporciones, proporciones y porcentajes.
:::

:::attenzione
En un gráfico de líneas con intervalos de tiempo iguales, el segmento más pronunciado muestra el mayor cambio *absoluto*, que no tiene por qué ser el mayor cambio porcentual. En el gráfico de procesamiento de casos, los segmentos de marzo a abril y de abril a mayo aumentan en $30$. El primer aumento es mayor en términos porcentuales porque comienza desde un valor más bajo. De manera similar, un aumento de $10$ desde un valor inicial de $20$ es $50\%$, mientras que un aumento de $30$ desde un valor inicial de $150$ es $20\%$.
:::

## Métodos abreviados para preguntas de opción múltiple

:::osservazione{#metodi-rapidi titolo="Cálculo rápido de medias y frecuencias"}
Muchas preguntas de estadísticas sobre pruebas cronometradas se pueden resolver mentalmente.

- **Encuentre una media usando un valor de referencia.** Elija un número cercano a los datos, encuentre la media de las desviaciones de ese número y añádalo al valor de referencia. Para $998$, $1003$, $1005$, $994$ y $1010$, las desviaciones de $1000$ son $-2$, $3$, $5$, $-6$ y $10$, con la suma $10$ y la media $2$. La media original es, por tanto, $1002$. Este método se deriva de la regla para la media de los datos transformados.
- **Trabajar con sumas.** Cuando se añade, se elimina o falta un valor, se transforma cada media en una suma multiplicándola por el número de observaciones. Haga los cálculos con las sumas y divida solo al final.
- **Compruebe el resultado.** La media se encuentra entre los valores más pequeños y más grandes. La media ponderada de dos valores está más cerca de la que tiene el mayor peso. Las frecuencias relativas suman $1$, y los ángulos en un diagrama de sectores suma $360°$.

Las opciones a menudo incluyen la suma de las observaciones en lugar de su media, una mediana encontrada sin clasificar los valores, la media simple de las medias del grupo en lugar de la media ponderada o un porcentaje calculado con el denominador incorrecto. Reconocer estos valores puede ayudarte a eliminarlos antes de hacer el cálculo completo.
:::
