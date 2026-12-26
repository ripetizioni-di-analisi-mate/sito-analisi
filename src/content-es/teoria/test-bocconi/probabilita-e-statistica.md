---
titolo: "Recuento, probabilidad y estadística"
sommario: "Técnicas de recuento, probabilidad condicionada y teorema de Bayes, frecuencias y estadística descriptiva."
---

## Recuento por casos y por etapas

:::definizione{#conteggio titolo="Reglas de la suma y del producto"}
Un problema de conteo comienza con una descripción del resultado. Por ejemplo, una ruta puede identificarse mediante sus dos tramos en el orden en que se recorren. Una forma de clasificar las rutas es agruparlas por el medio de transporte del primer tramo.

La **regla de adición** se aplica cuando los casos son disjuntos y agotan todas las posibilidades. El total es la suma del número de objetos en cada caso. Si dos casos comparten objetos, los objetos contados dos veces pueden ser restados.

La **regla de multiplicación** se aplica a las elecciones hechas en etapas. Si la primera etapa tiene $n_1$ posibilidades y la segunda tiene $n_2$ posibilidades para cada resultado de la primera etapa, el total es $n_1n_2$. El número de posibilidades puede variar de una etapa a otra. En una etapa dada, el número de elecciones debe ser el mismo para cada secuencia de elecciones ya realizadas.
:::

:::esempio{titolo="Dos ramas con distinto número de opciones"}
Cada mañana, un servicio de transporte llega al centro de la ciudad desde tres paradas. Desde cualquiera de las dos primeras paradas, se puede combinar con uno de los cuatro trenes regionales. Desde la tercera parada, hay dos trenes directos para elegir. Cada resultado consiste en una parada y un tren.

Los dos primeros pares dan $2\cdot4=8$ pares. El tercero es $1\cdot2=2$. Como un par pertenece exactamente a uno de los dos casos, el total es $8+2=10$. El producto $3\cdot4$ incluiría dos emparejamientos no disponibles.
:::

:::osservazione{titolo="Recuento mediante la negación de una condición"}
Si se conoce el número total de resultados, a veces es suficiente para contar los resultados que fallan la condición. Para un código de cinco dígitos, por ejemplo, *al menos un cero* ocurre en $10^5-9^5$ casos. El total permite cada dígito en cada posición. Cada código excluido tiene nueve opciones en cada posición, porque cero se descarta en todas ellas.
:::

## Permutaciones y selecciones ordenadas

:::definizione{#permutazioni titolo="Elecciones en las que importa el orden"}
En una **selección ordenada** de $k$ objetos, el orden es parte del resultado. Si hay $n$ objetos distintos y cada uno puede aparecer como máximo una vez, las primeras $k$ posiciones tienen $n,n-1,\ldots,n-k+1$ opciones posibles, respectivamente. Para $0\le k\le n$ se obtiene
$$
D_{n,k}=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}.
$$
Aquí $n!$ es el producto de los primeros $n$ números enteros positivos y $0!=1$. Para $k=0$ hay un resultado, la secuencia vacía. Con $k=n$, estas son las **permutaciones** de los $n$ objetos, y hay $n!$ de ellos.

Si se permite la repetición, cada una de las $k$ posiciones tiene de nuevo $n$ opciones posibles, dando $n^k$ secuencias. La repetición afecta las opciones disponibles. El orden determina si dos secuencias cuentan como objetos distintos.
:::

:::esempio{titolo="Una restricción sobre la primera cifra"}
Considerar todos los números de tres dígitos hechos de dígitos distintos en $0,2,4,7,9$. El primer dígito tiene cuatro posibilidades, porque un cero inicial produciría un número de dos dígitos. Una vez que el primer dígito está fijo, quedan cuatro dígitos, incluido cero. Con el segundo dígito fijo también, hay tres posibilidades para el último dígito. El total es $4\cdot4\cdot3=48$. Si los mismos símbolos forman un código que puede comenzar con cero, los resultados cambian y el total se convierte en $5\cdot4\cdot3=60$.
:::

:::definizione{titolo="Permutaciones con elementos indistinguibles"}
Si se llenan $n$ posiciones con $r_1$ copias de un símbolo, $r_2$ copias de un segundo símbolo, y así sucesivamente, con $r_1+r_2+\cdots=n$, el número de secuencias distintas es
$$
\frac{n!}{r_1!\,r_2!\cdots}.
$$
El etiquetado temporal de todas las copias da $n!$ permutaciones. Una vez que se han eliminado las etiquetas, cada secuencia se ha contado exactamente $r_1!\,r_2!\cdots$ veces, porque las etiquetas en símbolos idénticos se pueden intercambiar en cualquier orden. Las letras de MAMMA dan así $\dfrac{5!}{3!\,2!}=10$ secuencias distintas.
:::

## Combinaciones y grupos

:::definizione{#combinazioni titolo="Elecciones en las que no importa el orden"}
Una **combinación** es un subconjunto de $k$ elementos elegidos entre $n$ elementos distintos. Cualquier grupo de $k$ elementos se puede ordenar de $k!$ maneras. Como todos estos órdenes describen el mismo grupo, el número de combinaciones es
$$
\binom nk=\frac{D_{n,k}}{k!}
         =\frac{n!}{k!(n-k)!},
\qquad 0\le k\le n.
$$
La expresión $\binom nk$ se lee «$n$ sobre $k$». La identidad $\binom nk=\binom n{n-k}$ se deduce porque especificar quién entra en el grupo determina quién queda fuera.
:::

:::esempio{titolo="Miembros y funciones"}
De siete candidatos, se pueden formar $\binom73=35$ comités de tres. Si los tres miembros reciben tres roles diferentes, cada comité da $3!=6$ asignaciones. Esto produce $35\cdot6=210$ resultados, el mismo valor que $D_{7,3}$. Asignar un papel solo a la silla daría $35\cdot3=105$ resultados.
:::

:::esempio{titolo="Recuentos exactos y mínimos"}
Un laboratorio tiene cinco tubos del tipo $A$ y cuatro del tipo $B$, todos distinguibles. Para seleccionar cuatro tubos con *exactamente* dos del tipo $A$, elija un grupo de cada tipo. Esto da $\binom52\binom42=10\cdot6=60$ selecciones.

Para elegir *al menos* dos tubos de tipo $A$, los posibles casos tienen dos, tres o cuatro tubos de ese tipo. Estos casos son disjuntos. El total se convierte
$$
\binom52\binom42+\binom53\binom41+\binom54\binom40
=60+40+5=105.
$$
:::

:::osservazione{titolo="Cuándo es constante el divisor"}
La división por $k!$ se justifica porque cada grupo de $k$ elementos distintos tiene el mismo número de órdenes. Con símbolos repetidos, esta propiedad debe ser verificada. Por ejemplo, las letras $A$ y $B$ producen las secuencias $AA,AB,BA,BB$. Si se ignora el orden, $AB$ y $BA$ se convierten en un resultado. Los tres resultados desordenados están representados por una o dos secuencias.
:::

## Sucesos, uniones y complementarios

:::definizione{#eventi titolo="Espacios muestrales y sucesos"}
El **espacio muestral** $\Omega$ es el conjunto de resultados de un experimento. Un **suceso** $A$ es un subconjunto de $\Omega$. El suceso ocurre cuando el resultado pertenece a $A$. Si $\Omega$ es finito y todos sus resultados tienen la misma probabilidad,
$$
P(A)=\frac{|A|}{|\Omega|}.
$$
Si los resultados tienen diferentes probabilidades, las probabilidades de los resultados favorables individuales se añaden. Por ejemplo, cuando se lanzan dos dados equilibrados, los pares ordenados son igualmente probables. Las sumas de $2$ a $12$ tienen diferentes probabilidades porque surgen de diferentes números de pares.
:::

:::definizione{titolo="Operaciones con sucesos"}
La **intersección** $A\cap B$ se produce cuando se producen ambos sucesos. La **unión** $A\cup B$ se produce cuando se produce al menos uno, incluyendo cuando se producen ambos. El complemento $A^c$ contiene resultados para los cuales no se producen $A$. Las siguientes fórmulas se mantienen:
$$
P(A\cup B)=P(A)+P(B)-P(A\cap B),
\qquad P(A^c)=1-P(A).
$$
La intersección se resta porque se incluyó una vez con $A$ y una vez con $B$. Para sucesos disjuntos la intersección está vacía, por lo que la fórmula se reduce a la suma de las probabilidades.
:::

:::esempio{titolo="Estudiantes en dos actividades"}
De $30$ estudiantes en una clase, $12$ cantan en un coro, $14$ trabajan en un periódico y $5$ hacen ambas cosas. Sea $A$ el suceso «canta en el coro» y $B$ el suceso «trabaja en el periódico». Los estudiantes que participan en exactamente una actividad ocupan dos regiones disjuntas, con $12-5=7$ y $14-5=9$ estudiantes.

::venn{tipo="due" universo=1 ambiente="Ω" zone="a,ab,b" elementi="a:7;ab:5;b:9;u:9" titolo="Número de estudiantes en las cuatro regiones. La unión incluye los grupos de 7, 5 y 9 estudiantes."}

Para un estudiante elegido uniformemente al azar, la probabilidad de al menos una actividad es $\dfrac{12+14-5}{30}=\dfrac{21}{30}$. La probabilidad de que uno sea exactamente $\dfrac{7+9}{30}=\dfrac{16}{30}$, mientras que nueve estudiantes no participan en ninguna actividad.
:::

## Condicionamiento e independencia

:::definizione{#condizionata titolo="Probabilidad condicionada"}
Si se sabe que ha ocurrido $B$ y que $P(B)>0$, la **probabilidad de $A$ dado $B$** es
$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$
El denominador se refiere a la población compatible con la información $B$. El numerador cuenta la parte de esa población para la cual también se produce $A$. Multiplicar por $P(B)$ da la regla de multiplicación para los sucesos:
$$
P(A\cap B)=P(B)P(A\mid B).
$$
La regla sigue siendo aplicable si el resultado de la primera opción cambia las probabilidades de la segunda.
:::

:::esempio{titolo="Dos extracciones sin reemplazamiento"}
Una bolsa contiene cuatro fichas azules y tres verdes. Para el azul seguido del verde, la primera probabilidad es de $\dfrac47$. Al extraer una ficha azul, quedan seis fichas, tres de ellas verdes. Por tanto
$$
P(\text{azul y luego verde})=\frac47\cdot\frac36=\frac27.
$$
Si solo se exige una ficha de cada color, se añade el caso de una verde seguida de una azul, con probabilidad $\dfrac37\cdot\dfrac46=\dfrac27$. El total es $\dfrac47$.
:::

:::definizione{titolo="Independencia"}
Dos sucesos $A$ y $B$ son **independientes** si $P(A\cap B)=P(A)P(B)$. Cuando $P(B)>0$, esto es equivalente a $P(A\mid B)=P(A)$. Sabiendo que se produjo $B$, por tanto, la probabilidad de $A$ no cambia. Por ejemplo, si sale un $6$ en el primero de dos lanzamientos independientes de un dado equilibrado, la probabilidad de que salga un $6$ en el segundo sigue siendo $\dfrac16$.
:::

:::attenzione
*Disjunto* describe sucesos con una intersección vacía. *Independiente* describe los sucesos cuya probabilidad de intersección es el producto de sus probabilidades. Al lanzar una moneda equilibrada, si $A$ es cara y $B$ es cruz, la intersección tiene probabilidad $0$, mientras que $P(A)P(B)=\dfrac14$. Estos dos sucesos disjuntos son dependientes.
:::

## Probabilidad total y teorema de Bayes

:::definizione{#bayes titolo="Particiones y probabilidad total"}
Los sucesos $B_1,\ldots,B_m$ forman una **partición** cuando están separados y su unión es $\Omega$. Si cada $B_i$ tiene una probabilidad positiva, la probabilidad de cada parte de $A$ puede expresarse usando $P(A\mid B_i)$. Esto da
$$
P(A)=\sum_{i=1}^{m} P(B_i)P(A\mid B_i).
$$
Cada término es la probabilidad de una rama completa. Como las ramas son disjuntas, se suman las probabilidades de las que terminan en $A$. El peso de un grupo es su probabilidad en la población. Por tanto, un promedio simple de las probabilidades del grupo es adecuado solo cuando los pesos son iguales, excepto por coincidencias numéricas.
:::

:::esempio{titolo="Dos líneas de inspección"}
La línea $B_1$ produce $70\%$ de las partes y rechaza $2\%$ de su propia salida. La línea $B_2$ produce el $30\%$ restante y rechaza $5\%$ de su salida. Sea $A$ el caso de que una parte sea rechazada. Los recuentos esperados por $1000$ partes hacen que los pesos sean explícitos.

| Línea | Piezas | Rechazadas |
|---|---:|---:|
| $B_1$ | $700$ | $14$ |
| $B_2$ | $300$ | $15$ |
| Total | $1000$ | $29$ |

Como una parte rechazada proviene de una de las dos líneas, $P(A)=\dfrac{29}{1000}$. El cálculo es equivalente a la suma $0{,}70\cdot0{,}02+0{,}30\cdot0{,}05$.
:::

:::teorema{titolo="Teorema de Bayes"}
Para la misma partición, si $P(A)>0$, la **regla de Bayes** es
$$
P(B_j\mid A)=
\frac{P(B_j)P(A\mid B_j)}
     {\displaystyle\sum_{i=1}^{m}P(B_i)P(A\mid B_i)}.
$$
Aplicar la definición de probabilidad condicionada. El numerador es $P(B_j\cap A)$, que es igual a la contribución de la rama $B_j$. El denominador es la probabilidad total de $A$. En el ejemplo de inspección, $15$ de las $29$ partes rechazadas proceden de la segunda línea. $P(B_2\mid A)=\dfrac{15}{29}$, mientras que $P(A\mid B_2)=\dfrac{5}{100}$.
:::

## Frecuencias, tablas y gráficos

:::definizione{#frequenze titolo="Frecuencias absolutas, relativas y condicionadas"}
Una **frecuencia absoluta** es el número de observaciones que satisfacen una condición. Una frecuencia relativa divide este recuento por el número de observaciones en el grupo relevante. Una frecuencia relativa puede escribirse como una fracción, decimal o porcentaje.

Cuando se registran dos variables, la **frecuencia conjunta** cuenta las observaciones con ambos valores en una celda. Una **frecuencia marginal** cuenta las observaciones que tienen un valor dado de una variable, independientemente del valor de la otra. Se lee desde un total de filas o columnas. Una **frecuencia relativa condicional** se calcula dentro de la fila o columna especificada por la condición. El total de ese grupo debe ser positivo.
:::

:::esempio{titolo="¿Qué denominador se debe utilizar?"}
Un curso registra cómo se inscribieron los estudiantes y si asistieron a la primera sesión.

| Registro | Asistieron | No asistieron | Total |
|---|---:|---:|---:|
| Individual | $18$ | $6$ | $24$ |
| Grupo | $12$ | $4$ | $16$ |
| Total | $30$ | $10$ | $40$ |

La frecuencia absoluta conjunta de registro y asistencia es de $18$. La frecuencia relativa de la articulación es $\dfrac{18}{40}$. La frecuencia relativa marginal de asistencia es de $\dfrac{30}{40}$. Entre los registratarios individuales, la frecuencia relativa de asistencia es de $\dfrac{18}{24}$. Entre los que asistieron, la frecuencia relativa de registro individual es de $\dfrac{18}{30}$. Por tanto, una sola celda puede contribuir a varias respuestas porque el grupo de referencia cambia.
:::

:::osservazione{titolo="Lectura de ejes y unidades"}
En un gráfico de barras con una escala lineal, el valor de cada categoría se lee desde la altura de su barra en la escala indicada. El eje vertical puede mostrar recuentos o porcentajes. Los porcentajes iguales en grupos de diferentes tamaños corresponden a diferentes recuentos, por lo que se necesita el total del grupo para recuperar el recuento. En un gráfico circular, el ángulo de un sector es su frecuencia relativa multiplicada por $360^\circ$. Un $54^\circ$ sector representa $\dfrac{54}{360}=\dfrac{3}{20}=15\%$ del total.
:::

## Medidas de tendencia central y dispersión

:::definizione{#sintesi-statistica titolo="Media, mediana y moda"}
Para $N>0$ observaciones numéricas $x_1,\ldots,x_N$, la **media aritmética** es $\bar x=\dfrac{x_1+\cdots+x_N}{N}$. Si cada valor distinto $v_j$ ocurre $f_j$ veces, la misma media puede calcularse como
$$
\bar x=\frac{\sum_j f_jv_j}{\sum_j f_j}.
$$
Para hallar la **mediana**, se ordenan las observaciones. Si $N$ es impar, se toma la observación que ocupa la posición $\dfrac{N+1}{2}$. Si $N$ es par, se calcula la media de los valores que ocupan las posiciones $\dfrac N2$ y $\dfrac N2+1$. En una tabla de frecuencias, las posiciones se encuentran a partir de frecuencias acumulativas. Una **moda** es un valor de frecuencia máxima. Varios valores pueden compartir la frecuencia más alta.
:::

:::esempio{titolo="Posición central en una tabla de frecuencias"}
Los tiempos en minutos son $2,2,4,4,4,10$. De los valores y sus frecuencias,
$$
\bar x=\frac{2\cdot2+4\cdot3+10\cdot1}{6}=\frac{26}{6}=\frac{13}{3}.
$$
La tercera y cuarta observaciones son ambas $4$, por lo que la mediana es $4$. La moda también es $4$, ya que aparece tres veces. Si $10$ se cambia a $16$, la media aumenta en $\dfrac66=1$. La mediana se mantiene en $4$ porque el orden de las observaciones intermedias no ha cambiado.
:::

:::definizione{titolo="Rango, varianza y desviación típica"}
El **rango** es la diferencia entre el máximo y el mínimo. La **varianza descriptiva** $\sigma^2$ es la media de las desviaciones al cuadrado de la media. La **desviación estándar** $\sigma$ es su raíz cuadrada. Para los datos agrupados por valores individuales,
$$
\sigma^2=\frac{\sum_j f_j(v_j-\bar x)^2}{\sum_j f_j}
        =\frac{\sum_j f_jv_j^2}{\sum_j f_j}-\bar x^2,
\qquad
\sigma=\sqrt{\sigma^2}.
$$
La segunda fórmula sigue expandiendo el cuadrado y usando $\sum_j f_jv_j=N\bar x$. Si los datos se miden en minutos, la varianza es en minutos cuadrados y la desviación estándar es en minutos. Si se solicita explícitamente la varianza de muestra corregida, el denominador de la suma de las desviaciones al cuadrado es $N-1$ para $N\ge2$.
:::

:::esempio{titolo="Misma media y distinta dispersión"}
Las mediciones $2,4,6$ y $3,4,5$ tienen ambas una media $4$. Sus rangos son $4$ y $2$, respectivamente. Sus variaciones descriptivas son $\dfrac{4+0+4}{3}=\dfrac83$ y $\dfrac{1+0+1}{3}=\dfrac23$. En el primer conjunto de datos, los valores se encuentran más lejos del centro, por lo que la desviación estándar es mayor.
:::

:::osservazione{titolo="Datos agregados y cambios de escala"}
Para combinar grupos de tamaños $n_1,n_2$ y medios $\bar x_1,\bar x_2$, las sumas de sus valores son $n_1\bar x_1$ y $n_2\bar x_2$. La media combinada es, por tanto, $\dfrac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$. Los pesos son los tamaños de grupo.

La adición de la misma constante a cada medición desplaza la media en la misma cantidad. Las desviaciones de la media permanecen iguales, por lo que la varianza y la desviación estándar no cambian. Multiplicando cada observación por $a$ multiplica cada desviación por $a$. Así, la varianza se multiplica por $a^2$ y la desviación estándar por $|a|$.
:::
