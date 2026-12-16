---
titolo: "Probabilidad condicionada, independencia y teorema de Bayes"
sommario: "Cómo calcular probabilidades cuando se dispone de información previa, reconocer la independencia y actualizar probabilidades con la fórmula de Bayes."
---

En este capítulo calcularemos probabilidades cuando ya disponemos de cierta información. Pensemos en el control de calidad de una sección en la que el $2\%$ de las piezas son defectuosas. Un control automático marca el $90\%$ de las piezas defectuosas y, por error, también el $5\%$ de las piezas en buen estado. Si el control marca una pieza, la probabilidad de que realmente sea defectuosa es aproximadamente $0{,}27$. Así pues, algo más de una de cada cuatro piezas marcadas es defectuosa. El número $0{,}90$ responde a otra pregunta, la de qué proporción de las piezas defectuosas marca el control. En este capítulo veremos cómo distinguir ambas preguntas y cómo pasar de una a otra.

Usaremos cinco herramientas. La probabilidad condicionada es la probabilidad calculada dentro de un grupo, por ejemplo, entre las piezas marcadas. La regla del producto permite calcular la probabilidad de un resultado en un experimento de varias etapas, como dos extracciones sucesivas de una urna. La fórmula de la probabilidad total permite obtener la proporción de piezas rechazadas en toda la producción a partir de las proporciones de rechazo de cada línea. La fórmula de Bayes invierte el condicionamiento, es decir, permite pasar de la proporción de piezas marcadas entre las defectuosas, $0{,}90$, a la proporción de piezas defectuosas entre las marcadas, $0{,}27$. Dos sucesos son independientes cuando saber que se ha producido uno de ellos no altera la probabilidad del otro, como ocurre en los lanzamientos de una moneda.

En este capítulo utilizaremos los sucesos, las probabilidades y las particiones del capítulo 3 y retomaremos, en términos de probabilidades, las frecuencias condicionadas de las tablas de doble entrada del capítulo 1. Junto con los capítulos del 5 al 7, este capítulo completa la parte del curso dedicada a la probabilidad, que permite medir el error que se comete al pasar de la muestra a la población. La independencia vuelve a aparecer en el capítulo 5, donde el número de éxitos en ensayos independientes da lugar a la distribución binomial, en el capítulo 7, al estudiar las variables aleatorias independientes, y en el capítulo 8, donde una muestra está formada por observaciones independientes. En esta última propiedad se basa la inferencia de los capítulos del 8 al 12.

## El grupo de referencia

:::definizione{#condizionata titolo="Probabilidad condicionada"}
Se lanza un dado equilibrado. La cara $6$ sale con probabilidad $\dfrac16$. Si sabemos que ha salido un número par, los resultados que siguen siendo posibles son $2$, $4$ y $6$, todos con la misma probabilidad, y el $6$ es uno de los tres. Por tanto, si sabemos que el resultado es par, la probabilidad de que salga el $6$ pasa a ser $\dfrac13$. La información ha reducido los resultados posibles a un grupo más pequeño y la nueva probabilidad se calcula dentro de ese grupo.

En la notación del capítulo 3, $\Omega$ (se lee «omega») es el espacio muestral, es decir, el conjunto de todos los resultados posibles, y un suceso es un subconjunto de $\Omega$. Sean $A$ y $B$ dos sucesos con $P(B)>0$. Cuando sabemos que se ha producido $B$, los resultados que siguen siendo posibles son los de $B$. Entre ellos, los resultados en los que también se produce $A$ forman la intersección $A\cap B$. La **probabilidad condicionada de $A$ dado $B$** se denota por $P(A\mid B)$, que se lee «probabilidad de $A$ dado $B$», y se define como

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

En el ejemplo del dado, $A=\{6\}$ y $B=\{2,4,6\}$, por lo que $A\cap B=\{6\}$ y $P(A\mid B)=\dfrac{\frac16}{\frac12}=\dfrac13$, como en el cálculo por recuento de casos.

Al dividir por $P(B)$ conseguimos que los resultados de $B$ tengan probabilidad total uno. En efecto, en el dado, cada una de las caras $2$, $4$ y $6$ tiene probabilidad condicionada $\dfrac13$, y la suma es $1$. Como $A\cap B\subseteq B$, por la monotonía de la probabilidad (capítulo 3) se cumple $P(A\cap B)\le P(B)$, de modo que el cociente está entre cero y uno.

La probabilidad condicionada responde a preguntas que contienen expresiones como «sabiendo que» o «entre los…». En el control de la introducción, la probabilidad de que una pieza marcada sea defectuosa es la probabilidad condicionada de «defectuosa» dado «marcada». Es la misma idea que la frecuencia condicionada del capítulo 1, con probabilidades en lugar de frecuencias.
:::

:::esempio{titolo="Dos preguntas sobre la misma tabla"}
De $200$ estudiantes matriculados, $50$ son no residentes y se desplazan desde otra localidad. Entre los no residentes, $20$ viajan en tren. Entre los $150$ estudiantes residentes, $10$ viajan en tren. Sean $B$ el suceso «el estudiante es no residente» y $A$ el suceso «el estudiante viaja en tren». Elegimos un estudiante al azar, de modo que cada estudiante tiene probabilidad $\dfrac1{200}$ de ser elegido y la probabilidad de un suceso es el número de estudiantes correspondientes dividido por $200$.

| Grupo | En tren | En otro medio de transporte | Total |
| --- | ---: | ---: | ---: |
| No residentes | 20 | 30 | 50 |
| Residentes | 10 | 140 | 150 |
| Total | 30 | 170 | 200 |

La probabilidad de viajar en tren dado que el estudiante es no residente se calcula entre los $50$ no residentes, por lo que dividimos por el total de la primera fila. La probabilidad de ser no residente dado que el estudiante viaja en tren se calcula entre los $30$ estudiantes que viajan en tren, por lo que dividimos por el total de la primera columna. El numerador es el mismo en ambos cálculos porque cuenta a los mismos $20$ estudiantes, los no residentes que viajan en tren.

$$
P(A\mid B)=\frac{20}{50}=\frac{2}{5},
\qquad
P(B\mid A)=\frac{20}{30}=\frac{2}{3}.
$$

::venn{nomi="A,B" ambiente="Ω" zone="ab" elementi="a:10;ab:20;b:30;u:140" titolo="A representa a los estudiantes que viajan en tren y B a los no residentes. El grupo B incluye 20 estudiantes en la intersección y 30 fuera de A."}
:::

:::osservazione
Si los resultados de $\Omega$ son finitos y equiprobables, la definición se reduce al cociente entre dos recuentos, $\dfrac{|A\cap B|}{|B|}$. El símbolo $|\cdot|$ indica el número de elementos del conjunto. En efecto, $P(A\cap B)=\dfrac{|A\cap B|}{|\Omega|}$ y $P(B)=\dfrac{|B|}{|\Omega|}$, por lo que en el cociente se cancela el factor común $\dfrac{1}{|\Omega|}$.

Si los resultados tienen pesos distintos, en lugar de contar los resultados sumamos sus pesos. Por ejemplo, en un dado, la probabilidad es $\dfrac{1}{4}$ para la cara $6$ y $\dfrac{3}{20}$ para cada una de las otras cinco caras. Si sabemos que el resultado es par, el suceso conocido comprende las caras $2$, $4$ y $6$, con un peso total de $\dfrac3{20}+\dfrac3{20}+\dfrac14=\dfrac{11}{20}$. La probabilidad condicionada de la cara $6$ es, por tanto, $\dfrac{\frac14}{\frac{11}{20}}=\dfrac{5}{11}$.
:::

:::attenzione
Para aplicar la definición hace falta que $P(B)>0$. Si lanzamos un dado ordinario y $B$ es el suceso «sale $7$», se obtiene $P(B)=0$ y $P(A\cap B)=0$ para todo $A$. El cociente se convierte en $\dfrac00$, que no es un número, por lo que la probabilidad condicionada a $B$ no está definida. En una tabla de recuentos se presenta la misma dificultad cuando el grupo al que queremos condicionar está vacío, es decir, cuando el total de su fila o de su columna es cero.
:::

## Sucesos complementarios y cotas de las probabilidades

:::teorema{#complementi titolo="Suceso complementario bajo la misma condición"}
Entre los estudiantes matriculados en el turno de tarde, el $70\%$ aprueba una prueba. Entonces el $30\%$ de los matriculados *en ese mismo turno* no la aprueba, porque cada estudiante del turno o bien aprueba la prueba o bien la suspende. La misma regla se cumple para las probabilidades condicionadas.

Sean $A$ y $B$ dos sucesos con $P(B)>0$, y sea $A^c$ el complementario de $A$, es decir, el suceso «no se produce $A$» (capítulo 3). Entonces

$$
P(A^c\mid B)=1-P(A\mid B).
$$

En efecto, los sucesos $A\cap B$ y $A^c\cap B$ son disjuntos, es decir, no tienen resultados en común, y su unión es $B$. Por la aditividad de la probabilidad (capítulo 3) se cumple $P(A\cap B)+P(A^c\cap B)=P(B)$. Al dividir por $P(B)$ se obtiene $P(A\mid B)+P(A^c\mid B)=1$.
:::

:::esempio{titolo="Cambio del grupo de referencia"}
De $100$ recibos, $40$ corresponden a pedidos en línea. Se han rectificado $12$ recibos de pedidos en línea y $6$ recibos de los demás pedidos. Sea $A$ el suceso «se ha rectificado el recibo» y $B$ el suceso «el pedido se hizo en línea». Entonces $B^c$ es el suceso «el pedido no se hizo en línea». Al pasar de $B$ a $B^c$, el denominador pasa de $40$ a $100-40=60$. Se tiene

$$
P(A\mid B)=\frac{12}{40}=\frac{3}{10},
\qquad
P(A\mid B^c)=\frac{6}{60}=\frac{1}{10}.
$$

La probabilidad complementaria de la primera es $P(A^c\mid B)=1-\dfrac3{10}=\dfrac{7}{10}$ y sigue refiriéndose a los recibos de pedidos en línea. En efecto, de los $40$ recibos de pedidos en línea, hay $40-12=28$ sin rectificar y $\dfrac{28}{40}=\dfrac7{10}$. En cambio, la probabilidad $P(A\mid B^c)=\dfrac{1}{10}$ se refiere a los recibos de los demás pedidos, por lo que no se deduce de $P(A\mid B)$ y es distinta de $1-P(A\mid B)=\dfrac{7}{10}$.
:::

:::osservazione
Sean $P(A)=0{,}7$ y $P(B)=0{,}6$. La probabilidad de la intersección no puede superar $0{,}6$ porque $A\cap B$ está contenido en $B$. Tampoco puede ser menor que $0{,}3$. Si fuera $P(A\cap B)=0{,}2$, por la fórmula de inclusión y exclusión del capítulo 3 la unión tendría probabilidad $0{,}7+0{,}6-0{,}2=1{,}1$, pero ninguna probabilidad supera la unidad. Por tanto, $P(A\cap B)$ solo puede tomar un valor entre $0{,}3$ y $0{,}6$.

Dos sucesos cualesquiera $A$ y $B$ dividen $\Omega$ en cuatro regiones que son $A\cap B$, la parte de $A$ que queda fuera de $B$, la parte de $B$ que queda fuera de $A$ y la parte exterior a ambos. Si tomamos $x=P(A\cap B)$, las probabilidades de las cuatro regiones son

$$
x,\qquad P(A)-x,\qquad P(B)-x,\qquad 1-P(A)-P(B)+x.
$$

El último valor se obtiene restando de uno las otras tres probabilidades. Toda probabilidad es no negativa. De la primera y la última se deduce que $x\ge0$ y $x\ge P(A)+P(B)-1$. De la segunda y la tercera se deduce que $x\le P(A)$ y $x\le P(B)$. Por tanto,

$$
\max\{0,P(A)+P(B)-1\}\le x\le\min\{P(A),P(B)\}.
$$

Estas cotas permiten determinar si un valor asignado a $P(A\cap B)$ es posible.
:::

:::esempio{titolo="Reconstrucción de una tabla a partir de tres probabilidades"}
Sean $A$ el suceso «una solicitud es urgente» y $B$ el suceso «la solicitud se presenta en línea». Toda solicitud que no se presenta en línea se presenta en ventanilla, por lo que «en ventanilla» es el suceso $B^c$. Se sabe que $P(A)=0{,}4$, $P(B)=0{,}6$ y $P(A\cap B)=0{,}3$.

Las solicitudes urgentes representan una proporción $0{,}4$ y las urgentes presentadas en línea, una proporción $0{,}3$. Por tanto, las solicitudes urgentes presentadas en ventanilla representan una proporción $0{,}4-0{,}3=0{,}1$. Este valor se refiere al total de solicitudes. Del mismo modo, las solicitudes no urgentes presentadas en línea representan una proporción $0{,}6-0{,}3=0{,}3$. Queda una proporción $1-0{,}3-0{,}1-0{,}3=0{,}3$ para las solicitudes no urgentes presentadas en ventanilla. Así se obtiene la tabla completa.

| Canal | Urgente | No urgente | Total |
| --- | ---: | ---: | ---: |
| En línea | $0{,}3$ | $0{,}3$ | $0{,}6$ |
| En ventanilla | $0{,}1$ | $0{,}3$ | $0{,}4$ |
| Total | $0{,}4$ | $0{,}6$ | $1$ |

Cada celda de la tabla contiene la probabilidad de que dos sucesos se produzcan a la vez, calculada sobre el total de solicitudes. Una probabilidad de este tipo se llama probabilidad conjunta, por analogía con la frecuencia conjunta del capítulo 1. Las probabilidades condicionadas se obtienen dividiendo el valor de una celda por el total de su fila o de su columna. Si sabemos que una solicitud se ha presentado en ventanilla, la probabilidad de que sea urgente es $\dfrac{0{,}1}{0{,}4}=\dfrac14$, distinta de la probabilidad conjunta $0{,}1$. Si sabemos que una solicitud se ha presentado en línea, la probabilidad de que sea urgente es $\dfrac{0{,}3}{0{,}6}=\dfrac12$.

::grafico{assi=0 xmin=-0.6 xmax=10.6 ymin=-1.4 ymax=10.6 poligoni="0,0 6,0 6,5 0,5;6,0 10,0 10,2.5 6,2.5" linee="0,0 10,0 10,10 0,10 0,0;6,0 6,10;0,5 6,5;6,2.5 10,2.5" etichette="1.3,2.3,urgentes 0,3;1,7.3,no urgentes 0,3;6.6,1,urgentes 0,1;6.4,6,no urgentes 0,3;2.2,-0.9,En línea;7,-0.9,Ventanilla" titolo="Las bases de las dos columnas miden $P(B)=0{,}6$ y $P(B^c)=0{,}4$. Las partes coloreadas tienen alturas $P(A\mid B)=\dfrac{1}{2}$ y $P(A\mid B^c)=\dfrac{1}{4}$, por lo que el área de cada rectángulo es la probabilidad conjunta indicada en su interior."}
:::

## Regla del producto y diagramas de árbol

::::teorema{#prodotto titolo="Regla del producto"}
En la tabla de solicitudes, el $60\%$ se presenta en línea y, entre las solicitudes presentadas en línea, la mitad son urgentes. Por tanto, las solicitudes urgentes presentadas en línea representan la mitad del $60\%$, es decir, $0{,}6\cdot\dfrac12=0{,}3$, el valor de la tabla.

Si $P(A)>0$, la probabilidad de que se produzcan los dos sucesos $A$ y $B$ es

$$
P(A\cap B)=P(A)P(B\mid A).
$$

Para tres sucesos, si $P(A)>0$ y $P(A\cap B)>0$, se cumple

$$
P(A\cap B\cap C)=P(A)P(B\mid A)P(C\mid A\cap B).
$$

Cada factor posterior al primero está condicionado a todos los sucesos que lo preceden, por lo que el tercer factor tiene como condición $A\cap B$. Por ejemplo, de una urna con tres bolas rojas y dos azules se extraen tres bolas sin devolverlas a la urna. La primera es roja con probabilidad $\dfrac35$. Tras extraer una roja quedan dos rojas de un total de cuatro bolas y, tras extraer dos rojas, queda una roja de un total de tres bolas. La probabilidad de que las tres bolas sean rojas es $\dfrac35\cdot\dfrac24\cdot\dfrac13=\dfrac1{10}$.

Esta regla se utiliza en experimentos de varias etapas, como extracciones sucesivas o controles en serie, en los que cada etapa depende de las anteriores.

:::dimostrazione
Para dos sucesos, la definición de probabilidad condicionada da $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$. Como $P(A)>0$, al multiplicar ambos miembros por $P(A)$ se obtiene la fórmula.

Para tres sucesos, aplicamos la fórmula anterior con $A\cap B$ en lugar de $A$ y $C$ en lugar de $B$. Como $P(A\cap B)>0$, se tiene $P(A\cap B\cap C)=P(A\cap B)P(C\mid A\cap B)$. Por último, sustituimos $P(A\cap B)$ por $P(A)P(B\mid A)$.
:::
::::

:::esempio{titolo="Diagrama de árbol de dos extracciones"}
En una urna hay tres bolas rojas y dos azules. Se realizan dos extracciones sin reemplazamiento, es decir, sin devolver a la urna la primera bola. Denotamos por $R_i$ y $B_i$ los sucesos «sale roja en la extracción $i$» y «sale azul en la extracción $i$».

Un experimento de varias etapas se representa mediante un diagrama de árbol. De cada punto, llamado nodo, salen las ramas correspondientes a los resultados posibles de la etapa siguiente. En cada rama se escribe la probabilidad de ese resultado dado el recorrido ya efectuado. El nodo en el que termina un recorrido completo se llama hoja y a cada hoja le corresponde un único recorrido desde el nodo inicial. En el primer nivel del árbol, las ramas tienen probabilidades $\dfrac{3}{5}$ y $\dfrac{2}{5}$. En el segundo nivel, la composición de la urna depende de la rama que se haya seguido. Si la primera bola es roja, quedan dos rojas y dos azules, por lo que las dos ramas que salen de ese nodo tienen probabilidad $\dfrac24=\dfrac12$ cada una. Si la primera es azul, quedan tres rojas y una azul, por lo que la rama que lleva a la roja tiene probabilidad $\dfrac34$ y la que lleva a la azul, $\dfrac14$.

::grafico{assi=0 xmin=-0.8 xmax=12 ymin=-0.6 ymax=6.5 linee="0,3 4,4.7;0,3 4,1.3;4,4.7 8,5.9;4,4.7 8,3.8;4,1.3 8,2.1;4,1.3 8,0.1" punti="0,3,pieno;4,4.7,pieno;4,1.3,pieno;8,5.9,pieno;8,3.8,pieno;8,2.1,pieno;8,0.1,pieno" etichette="1.45,4.08,⅗;1.45,1.62,⅖;5.55,5.68,½;5.55,3.65,½;5.55,2.33,¾;5.55,0.05,¼;8.2,5.9,roja roja;8.2,3.8,roja azul;8.2,2.1,azul roja;8.2,0.1,azul azul" titolo="Probabilidades de las ramas en las dos extracciones sin reemplazamiento. Las cuatro hojas identifican los órdenes posibles."}

La probabilidad de cada hoja se obtiene mediante la regla del producto, multiplicando las probabilidades de las ramas del recorrido. Las hojas «roja, azul» y «azul, roja» representan sucesos disjuntos, por lo que para hallar la probabilidad de obtener dos colores distintos sumamos las probabilidades de los dos recorridos.

$$
\begin{aligned}
P(R_1\cap B_2)&=\frac{3}{5}\cdot\frac{2}{4}=\frac{3}{10},\\[6pt]
P(B_1\cap R_2)&=\frac{2}{5}\cdot\frac{3}{4}=\frac{3}{10},\\[6pt]
P(\text{dos colores distintos})&=\frac{3}{10}+\frac{3}{10}=\frac{3}{5}.
\end{aligned}
$$
:::

:::osservazione
Del nodo «primera roja» salen las ramas «segunda roja» y «segunda azul», con probabilidades $\dfrac12$ y $\dfrac12$, cuya suma es uno. En efecto, tras una primera bola roja, la segunda bola es roja o azul y no puede ser de ambos colores a la vez. Lo mismo ocurre en cualquier nodo al que se llegue con probabilidad positiva, porque las ramas que salen de él corresponden a resultados que se excluyen mutuamente y abarcan todos los casos que siguen siendo posibles, es decir, forman una partición en el sentido del capítulo 3.

Si un suceso se refiere a una etapa intermedia, su probabilidad es la suma de las probabilidades de las hojas cuyos recorridos cumplen la condición en esa etapa. En la urna, por ejemplo, recuperamos la probabilidad de que la primera bola sea azul al sumar las probabilidades de las dos hojas cuyos recorridos empiezan con una bola azul.

$$
\frac{2}{5}\cdot\frac{3}{4}+\frac{2}{5}\cdot\frac{1}{4}=\frac{3}{10}+\frac{1}{10}=\frac{2}{5}.
$$

El resultado es la probabilidad de la rama «primera azul», porque las probabilidades de las dos ramas que salen de ese nodo suman uno.
:::

:::esempio{titolo="Probabilidad marginal de la segunda extracción"}
Volvamos a la urna con tres bolas rojas y dos azules. Queremos calcular la probabilidad de que la segunda bola sea roja sin conocer el color de la primera. Esta probabilidad sin condiciones se llama probabilidad marginal de $R_2$, por analogía con las frecuencias marginales del capítulo 1. Hay dos recorridos en los que la segunda bola es roja, «roja, roja» y «azul, roja». Como representan sucesos disjuntos, sumamos sus probabilidades y obtenemos

$$
P(R_2)=\frac35\cdot\frac24+\frac25\cdot\frac34=\frac3{10}+\frac3{10}=\frac35.
$$

El valor coincide con la proporción inicial de bolas rojas. En efecto, una bola determinada sale en segundo lugar con probabilidad $\dfrac45\cdot\dfrac14=\dfrac15$ porque debe quedar en la urna tras la primera extracción, lo que ocurre con probabilidad $\dfrac45$, y después debe ser elegida entre las cuatro restantes. El cálculo es válido para cada bola y hay tres rojas, por lo que $P(R_2)=3\cdot\dfrac15=\dfrac35$.

En cambio, si conocemos el primer color, la probabilidad de que la segunda bola sea roja vale $\dfrac24$ tras una roja y $\dfrac34$ tras una azul. Distinguimos así dos preguntas sobre la segunda extracción. Si desconocemos el primer resultado, sumamos las probabilidades de ambos recorridos. Si conocemos el primer resultado, leemos la probabilidad en la rama que parte de ese nodo.
:::

## Independencia de dos sucesos

:::definizione{#indipendenza titolo="Sucesos independientes"}
En la tabla de los no residentes, la probabilidad de viajar en tren es $\dfrac{30}{200}=0{,}15$ entre todos los estudiantes matriculados y $\dfrac{20}{50}=0{,}4$ entre los no residentes. Saber que el estudiante es no residente cambia, por tanto, la probabilidad de que viaje en tren. En cambio, cuando la información $B$ no altera la probabilidad de $A$, es decir, cuando $P(A\mid B)=P(A)$, se dice que los sucesos son independientes. Al multiplicar por $P(B)$ y aplicar la regla del producto, la condición se convierte en $P(A\cap B)=P(A)P(B)$.

Los sucesos $A$ y $B$ son **independientes** si

$$
P(A\cap B)=P(A)P(B).
$$

Dos sucesos que no son independientes se llaman dependientes. En la tabla de los no residentes, $P(A\cap B)=\dfrac{20}{200}=0{,}1$, mientras que $P(A)P(B)=0{,}15\cdot0{,}25=0{,}0375$, por lo que «viajar en tren» y «ser no residente» son dependientes.

La expresión mediante el producto ofrece dos ventajas respecto de $P(A\mid B)=P(A)$. Es simétrica y, por tanto, también nos dice que $P(B\mid A)=P(B)$ cuando $P(A)>0$. Además, se aplica incluso cuando una de las probabilidades es cero. Si $P(B)=0$, entonces $P(A\cap B)=0$ porque $A\cap B\subseteq B$, y el producto $P(A)P(B)$ también vale cero. Por tanto, un suceso de probabilidad cero es independiente de cualquier suceso.

Cuando dos sucesos son independientes, la probabilidad de que ambos se produzcan es el producto de sus probabilidades. Así ocurre en ensayos repetidos, como los lanzamientos de una moneda, de los que en el capítulo 5 se deduce la distribución binomial.
:::

:::esempio{titolo="Comprobación con las caras de un dado"}
Se lanza un dado equilibrado. Sean $A=\{2,4,6\}$ el suceso «sale un número par» y $B=\{3,6\}$ el suceso «sale un múltiplo de tres». La única cara común es $6$, por lo que

$$
P(A\cap B)=\frac{1}{6}
=\frac{1}{2}\cdot\frac{1}{3}
=P(A)P(B).
$$

Los dos sucesos son independientes aunque se refieran al mismo lanzamiento. Saber que ha salido un múltiplo de tres deja dos casos equiprobables, $3$ y $6$, uno impar y otro par. Por tanto, $P(A\mid B)=\dfrac12$, que es igual a $P(A)$.
:::

::::teorema{#indipendenza-complementari titolo="Independencia y sucesos complementarios"}
En el dado del ejemplo, $A^c=\{1,3,5\}$ es el suceso «sale un número impar» y $A^c\cap B=\{3\}$ tiene probabilidad $\dfrac16$. El producto también vale $P(A^c)P(B)=\dfrac12\cdot\dfrac13=\dfrac16$, por lo que $A^c$ y $B$ también son independientes.

Si $A$ y $B$ son independientes, también lo son los pares $(A^c,B)$, $(A,B^c)$ y $(A^c,B^c)$.

El teorema resulta útil cuando conocemos la independencia de los sucesos que indican que los dispositivos funcionan y la pregunta se refiere a los fallos. Por ejemplo, si dos dispositivos funcionan de forma independiente con probabilidades $0{,}9$ y $0{,}8$, la probabilidad de que el primero funcione y el segundo falle es $0{,}9\cdot0{,}2=0{,}18$ y la probabilidad de que ambos fallen es $0{,}1\cdot0{,}2=0{,}02$.

::grafico{assi=0 xmin=-1.4 xmax=6.4 ymin=-1 ymax=6.4 poligoni="0,0 3,0 3,2 0,2" linee="0,0 6,0 6,6 0,6 0,0;3,0 3,6;0,2 6,2" etichette="0.6,0.9,A∩B  ⅙;3.5,0.9,Aᶜ∩B  ⅙;0.6,3.9,A∩Bᶜ  ⅓;3.5,3.9,Aᶜ∩Bᶜ  ⅓;1.3,-0.6,A  ½;4.3,-0.6,Aᶜ  ½;-1.2,0.9,B  ⅓;-1.2,3.9,Bᶜ  ⅔" titolo="Rectángulo de área $1$ para el lanzamiento de un dado, con $A=\{2,4,6\}$ y $B=\{3,6\}$. Las bases miden $P(A)$ y $P(A^c)$ y las alturas son $P(B)$ y $P(B^c)$. Como $A$ y $B$ son independientes, el área de cada rectángulo es el producto de su base por su altura."}

:::dimostrazione
Los sucesos $A\cap B$ y $A^c\cap B$ son disjuntos y su unión es $B$, por lo que $P(A^c\cap B)=P(B)-P(A\cap B)$. Como $A$ y $B$ son independientes, $P(A\cap B)=P(A)P(B)$ y, por tanto,

$$
\begin{aligned}
P(A^c\cap B)&=P(B)-P(A)P(B)\\[6pt]
&=P(B)\bigl(1-P(A)\bigr)=P(B)P(A^c).
\end{aligned}
$$

El mismo cálculo, intercambiando los papeles de $A$ y $B$, muestra que $A$ y $B^c$ son independientes. Aplicamos después el primer cálculo al par independiente $(A,B^c)$, con $B^c$ en lugar de $B$, y obtenemos que $A^c$ y $B^c$ son independientes.
:::
::::

:::attenzione
Dos sucesos disjuntos de probabilidad positiva son dependientes, porque si sabemos que se ha producido uno de ellos, el otro resulta imposible. En un único lanzamiento de un dado, los sucesos «sale $1$» y «sale $2$» tienen intersección vacía, por lo que la intersección tiene probabilidad cero. En cambio, el producto de las dos probabilidades vale $\dfrac16\cdot\dfrac16=\dfrac{1}{36}$.
:::

## Particiones y probabilidad total

::::teorema{#totale titolo="Fórmula de la probabilidad total"}
En la urna con tres bolas rojas y dos azules obtuvimos la probabilidad de que la segunda bola fuera roja sumando las probabilidades de dos recorridos.

$$
P(R_2)=P(R_2\mid R_1)P(R_1)+P(R_2\mid B_1)P(B_1)=\frac24\cdot\frac35+\frac34\cdot\frac25=\frac35.
$$

Las dos condiciones $R_1$ y $B_1$ se excluyen mutuamente y abarcan todos los casos. La siguiente fórmula extiende este cálculo a cualquier número de grupos.

Como vimos en el capítulo 3, una **partición** del espacio muestral es una familia de sucesos disjuntos dos a dos, es decir, incompatibles, cuya unión es $\Omega$. Sean $B_1,\ldots,B_r$ los sucesos de una partición, con $P(B_i)>0$ para todo índice $i$. Para todo suceso $A$ se cumple

$$
P(A)=\sum_{i=1}^{r} P(A\mid B_i)P(B_i).
$$

El número $P(B_i)$ es la proporción que representa el grupo $B_i$ y el número $P(A\mid B_i)$ es la probabilidad de $A$ dentro de ese grupo. La fórmula da, por tanto, una media ponderada de las probabilidades condicionadas, con pesos iguales a las proporciones de los grupos. Es la misma regla que en el capítulo 1 nos permite obtener la frecuencia relativa al reunir varios grupos.

:::dimostrazione
Cada resultado de $A$ pertenece a un único grupo $B_i$. Por tanto, los sucesos $A\cap B_i$ son disjuntos dos a dos y su unión es $A$. Por aditividad, $P(A)$ es la suma de las probabilidades $P(A\cap B_i)$. Como todos los $P(B_i)$ son positivos, la regla del producto da $P(A\cap B_i)=P(B_i)P(A\mid B_i)$ para todo $i$ y al sustituir obtenemos la fórmula.
:::
::::

:::esempio{titolo="Tres líneas con distintos volúmenes de producción"}
Las líneas $B_1$, $B_2$ y $B_3$ producen, respectivamente, el $50\%$, el $30\%$ y el $20\%$ de las piezas. Las tasas de rechazo son, respectivamente, del $2\%$, del $5\%$ y del $10\%$. Por ejemplo, se rechaza el $2\%$ de las piezas de la primera línea. Elegimos una pieza al azar y denotamos por $S$ el suceso «se rechaza la pieza», de modo que $P(S\mid B_1)=0{,}02$, $P(S\mid B_2)=0{,}05$ y $P(S\mid B_3)=0{,}10$. Cada pieza se fabrica en una sola línea, por lo que las tres líneas forman una partición y la probabilidad total es

$$
\begin{aligned}
P(S)&=0{,}50\cdot0{,}02+0{,}30\cdot0{,}05+0{,}20\cdot0{,}10\\[6pt]
&=0{,}010+0{,}015+0{,}020=0{,}045.
\end{aligned}
$$

La figura muestra los mismos cálculos para $1000$ piezas. La primera línea produce $500$ piezas y rechaza el $2\%$, es decir, $10$. Del mismo modo se obtienen $300\cdot0{,}05=15$ y $200\cdot0{,}10=20$. Estos números se llaman cantidades esperadas de piezas rechazadas porque son los recuentos que corresponden exactamente a las probabilidades. En una producción real de $1000$ piezas, cada línea puede rechazar algunas piezas más o algunas menos. En el capítulo 5 daremos a estos números el nombre general de valor esperado.

::grafico{xmin=-0.28 xmax=3.7 ymin=0 ymax=24 nomi="i,n" poligoni="0.72,0 1.28,0 1.28,10 0.72,10;1.72,0 2.28,0 2.28,15 1.72,15;2.72,0 3.28,0 3.28,20 2.72,20" etichette="0.94,11,10;1.94,16,15;2.94,21,20" titolo="Número esperado de piezas rechazadas por cada 1000 piezas producidas. El eje i indica la línea y el eje n el número de piezas rechazadas. Las alturas suman 45."}

La primera línea produce más piezas que la tercera, por lo que su tasa de rechazo tiene más peso en el total. El valor $0{,}045$ está entre la tasa más baja, $0{,}02$, y la más alta, $0{,}10$, porque una media ponderada con pesos positivos siempre está entre el valor más pequeño y el más grande.
:::

:::osservazione
Una partición puede incluir un grupo de probabilidad cero, por ejemplo, una cuarta línea parada por mantenimiento. Para ese grupo la probabilidad condicionada no está definida, pero su intersección con $A$ tiene probabilidad cero porque está contenida en un suceso de probabilidad cero. Por tanto, su contribución a la probabilidad total es cero. Basta aplicar la fórmula a las categorías de peso positivo.
:::

:::osservazione
Con dos grupos $B$ y $B^c$, la fórmula también permite deducir una probabilidad condicionada desconocida. En el ejemplo de las tres líneas, sea $B=B_1$ la primera línea. Conocemos $P(S)=0{,}045$, $P(B)=0{,}5$ y $P(S\mid B)=0{,}02$ y queremos hallar la tasa de rechazo de las piezas de las otras dos líneas, es decir, $P(S\mid B^c)$. La fórmula con dos grupos da $0{,}045=0{,}02\cdot0{,}5+P(S\mid B^c)\cdot0{,}5$, de donde $P(S\mid B^c)=\dfrac{0{,}045-0{,}010}{0{,}5}=0{,}07$.

Para un suceso $B$ cualquiera, si $0<P(B)<1$ y conocemos $P(A)$, $P(B)$ y $P(A\mid B)$, podemos despejar en la fórmula $P(A)=P(A\mid B)P(B)+P(A\mid B^c)\bigl(1-P(B)\bigr)$ la probabilidad $P(A\mid B^c)$ y obtener

$$
P(A\mid B^c)=\frac{P(A)-P(A\mid B)P(B)}{1-P(B)}.
$$

El numerador es la probabilidad de $A\cap B^c$, es decir, una proporción del total de la población (en el ejemplo de las líneas, $0{,}015+0{,}020=0{,}035$). Al dividir por $P(B^c)=1-P(B)$ expresamos esa proporción tomando como referencia únicamente el grupo que queda fuera de $B$.
:::

## Inversión del condicionamiento

::::teorema{#bayes titolo="Fórmula de Bayes"}
En el ejemplo de las tres líneas, la fórmula de la probabilidad total parte de las tasas de rechazo $P(S\mid B_i)$ y da $P(S)=0{,}045$. La pregunta inversa parte de una pieza rechazada y plantea de qué línea procede, es decir, pide $P(B_i\mid S)$. Para la tercera línea, la respuesta es el cociente entre su contribución a los rechazos, $0{,}020$, y la probabilidad total de rechazo, $0{,}045$, es decir, $\dfrac49$. La fórmula de Bayes expresa este cociente en general.

Sean $B_1,\ldots,B_r$ los sucesos de una partición con probabilidades positivas y sea $A$ un suceso con $P(A)>0$. Tras observar $A$, la probabilidad del grupo $B_j$ es

$$
P(B_j\mid A)
=\frac{P(A\mid B_j)P(B_j)}
       {\displaystyle\sum_{i=1}^{r}P(A\mid B_i)P(B_i)}.
$$

La cantidad $P(B_j)$ es la probabilidad **a priori** del grupo, es decir, su probabilidad antes de la observación. La cantidad $P(B_j\mid A)$ es la probabilidad **a posteriori**, calculada tras saber que se ha producido $A$. La fórmula da la probabilidad de una causa (la línea de procedencia, el defecto de una pieza) tras observar un efecto (el rechazo, la marca del control).

:::dimostrazione
Por la definición de probabilidad condicionada, $P(B_j\mid A)=\dfrac{P(B_j\cap A)}{P(A)}$. Por la regla del producto aplicada al grupo $B_j$, el numerador es $P(B_j\cap A)=P(B_j)P(A\mid B_j)$. Por la fórmula de la probabilidad total, el denominador es $P(A)=\sum_{i=1}^{r}P(A\mid B_i)P(B_i)$.
:::
::::

:::esempio{titolo="Procedencia de una pieza rechazada"}
En el ejemplo de las tres líneas, la contribución de la tercera a los rechazos es $P(S\cap B_3)=0{,}20\cdot0{,}10=0{,}020$, por lo que, entre las piezas rechazadas, la proporción que procede de la tercera línea es

$$
P(B_3\mid S)=\frac{0{,}020}{0{,}045}=\frac{4}{9}.
$$

Del mismo modo, $P(B_1\mid S)=\dfrac{0{,}010}{0{,}045}=\dfrac29$ y $P(B_2\mid S)=\dfrac{0{,}015}{0{,}045}=\dfrac13$. La tercera línea aporta el $20\%$ de la producción, pero su tasa de rechazo, $0{,}10$, supera la tasa global $0{,}045$. Por eso la proporción que representa entre las piezas rechazadas, $\dfrac{4}{9}\approx0{,}44$, supera su proporción de la producción.

::grafico{xmin=-0.2 xmax=3.8 ymin=0 ymax=50 nomi="i,%" poligoni="0.6,0 0.95,0 0.95,50 0.6,50;1.6,0 1.95,0 1.95,30 1.6,30;2.6,0 2.95,0 2.95,20 2.6,20" linee="1.05,0 1.05,22.22 1.4,22.22 1.4,0;2.05,0 2.05,33.33 2.4,33.33 2.4,0;3.05,0 3.05,44.44 3.4,44.44 3.4,0" etichette="0.6,46,50;1.06,24,22;1.6,32,30;2.06,35,33;2.6,22,20;3.06,46,44" titolo="Para cada línea $i$, la barra coloreada representa su proporción de la producción $P(B_i)$ y la barra sin relleno, su proporción entre las piezas rechazadas $P(B_i\mid S)$, ambas en porcentaje. Las proporciones a posteriori son $\dfrac{2}{9}$, $\dfrac{1}{3}$ y $\dfrac{4}{9}$."}
:::

:::osservazione
Dos líneas tienen proporciones de producción $0{,}9$ y $0{,}1$ y tasas de rechazo $0{,}02$ y $0{,}10$. Los productos $P(S\mid B_i)P(B_i)$ valen $0{,}02\cdot0{,}9=0{,}018$ y $0{,}10\cdot0{,}1=0{,}010$. Por tanto, es más probable que una pieza rechazada proceda de la primera línea, aunque la segunda tenga la tasa de rechazo más alta.

Para ordenar las probabilidades a posteriori de varios grupos dado un mismo suceso $A$, basta comparar los productos $P(A\mid B_i)P(B_i)$. En efecto, todas las probabilidades a posteriori tienen el mismo denominador positivo $P(A)$.
:::

:::esempio{titolo="Actualización tras dos observaciones"}
Se elige una de dos urnas con la misma probabilidad. La primera contiene tres bolas rojas y una azul y la segunda, una roja y tres azules. Aquí $B_1$ y $B_2$ representan la elección de la primera y de la segunda urna, y $R_1$ y $R_2$ los sucesos «sale roja en la primera extracción» y «sale roja en la segunda extracción». De la urna elegida se extraen dos bolas con reemplazamiento, es decir, se devuelve a la urna la primera bola antes de la segunda extracción.

Una vez elegida la urna, el reemplazamiento restablece su composición, por lo que, en la segunda extracción, la probabilidad de que salga una bola roja es la misma cualquiera que haya sido el color de la primera. Por tanto,

$$
P(R_1\cap R_2\mid B_1)=\frac34\cdot\frac34=\frac9{16},
\qquad
P(R_1\cap R_2\mid B_2)=\frac14\cdot\frac14=\frac1{16}.
$$

La fórmula de Bayes da

$$
P(B_1\mid R_1\cap R_2)
=\frac{\tfrac12\cdot\tfrac9{16}}
       {\tfrac12\cdot\tfrac9{16}+\tfrac12\cdot\tfrac1{16}}
=\frac9{10}.
$$

Tras una sola bola roja, los productos $P(R_1\mid B_i)P(B_i)$ valen $\dfrac12\cdot\dfrac34=\dfrac38$ para la primera urna y $\dfrac12\cdot\dfrac14=\dfrac18$ para la segunda, por lo que están en la proporción de $3$ a $1$ y la primera urna tiene probabilidad a posteriori $\dfrac{\frac38}{\frac38+\frac18}=\dfrac34$. Una segunda bola roja cambia la proporción a $9$ frente a $1$ y la probabilidad de la primera urna sube a $\dfrac9{10}$.

En cambio, si no sabemos qué urna se ha elegido, las dos extracciones son dependientes. Por la fórmula de la probabilidad total, $P(R_2)=\dfrac12\cdot\dfrac34+\dfrac12\cdot\dfrac14=\dfrac12$ y $P(R_1\cap R_2)=\dfrac12\cdot\dfrac9{16}+\dfrac12\cdot\dfrac1{16}=\dfrac5{16}$. Por tanto, $P(R_2\mid R_1)=\dfrac{\frac5{16}}{\frac12}=\dfrac58$, que es distinto de $P(R_2)=\dfrac12$. Una primera bola roja hace más probable que hayamos elegido la urna con más bolas rojas y, por tanto, que la segunda bola también sea roja.

Tras $n$ bolas rojas consecutivas, la razón entre los productos de las dos urnas es de $\left(\dfrac34\right)^n$ a $\left(\dfrac14\right)^n$, es decir, de $3^n$ a $1$. La probabilidad a posteriori de la primera urna es, por tanto, $\dfrac{3^n}{3^n+1}$.

::grafico{xmin=-0.3 xmax=4.6 ymin=0 ymax=100 nomi="n,%" punti="0,50;1,75;2,90;3,96.43;4,98.78" segmenti="1,0,1,75;2,0,2,90;3,0,3,96.43;4,0,4,98.78" etichette="0.15,45,50%;1.15,70,75%;2.15,85,90%" titolo="Probabilidad a posteriori de la primera urna, en porcentaje, tras $n$ bolas rojas consecutivas. Los valores son $\dfrac{3^n}{3^n+1}$ para $n=0,1,2,3,4$."}
:::

## Clasificadores y probabilidad de base

:::definizione{#classificatori titolo="Sensibilidad, especificidad y valores predictivos"}
Un control automático examina cada pieza y la marca como defectuosa o la deja sin marcar. De $100$ piezas defectuosas marca $90$ y deja pasar $10$. De $100$ piezas en buen estado marca $5$ por error y deja pasar $95$. Un procedimiento que asigna cada unidad a una de dos clases, en este caso «marcada» y «sin marcar», se llama clasificador. La probabilidad de que una pieza sea defectuosa antes del control se llama probabilidad de base o prevalencia.

Sea $D$ el suceso «la pieza es defectuosa» y sea $T$ el suceso «el control marca la pieza». Cuando los grupos de referencia tienen probabilidad positiva, se definen las siguientes cantidades.

- La **sensibilidad** es $P(T\mid D)$, es decir, la probabilidad de que el control marque una pieza entre las defectuosas. En el ejemplo vale $\dfrac{90}{100}=0{,}90$.
- La **especificidad** es $P(T^c\mid D^c)$, es decir, la probabilidad de que el control deje sin marcar una pieza entre las que están en buen estado. En el ejemplo vale $\dfrac{95}{100}=0{,}95$.
- Hay dos **valores predictivos**. El valor predictivo positivo es $P(D\mid T)$, la probabilidad de que una pieza marcada sea defectuosa. El valor predictivo negativo es $P(D^c\mid T^c)$, la probabilidad de que una pieza sin marcar esté en buen estado.

En la sensibilidad y la especificidad, el grupo de referencia se define por el estado real de la pieza, defectuosa o en buen estado. En los valores predictivos, el grupo de referencia se define por el resultado del control, marcada o sin marcar. Estos valores dependen también de la prevalencia.

Una pieza defectuosa marcada es un verdadero positivo y una pieza en buen estado marcada es un falso positivo. Una pieza defectuosa sin marcar es un falso negativo. La probabilidad de falso positivo es $P(T\mid D^c)=1-P(T^c\mid D^c)$, en el ejemplo $1-0{,}95=0{,}05$. La probabilidad de falso negativo es $P(T^c\mid D)=1-P(T\mid D)$, en el ejemplo $1-0{,}90=0{,}10$. Ambas se obtienen mediante el suceso complementario bajo la misma condición.
:::

:::esempio{titolo="Un defecto poco frecuente y muchas piezas en buen estado marcadas"}
Supongamos que la prevalencia es $P(D)=0{,}02$ y que el control tiene sensibilidad $0{,}90$ y especificidad $0{,}95$. Aplicamos estas probabilidades a $10\,000$ piezas. Hay $10\,000\cdot0{,}02=200$ defectuosas y el control marca $0{,}90\cdot200=180$ de ellas. Hay $9800$ en buen estado y el control marca $0{,}05\cdot9800=490$ de ellas. Como en el caso de las piezas rechazadas por las tres líneas, se trata de recuentos esperados.

| Estado | Marcadas | Sin marcar | Total |
| --- | ---: | ---: | ---: |
| Defectuosas | 180 | 20 | 200 |
| En buen estado | 490 | 9310 | 9800 |
| Total | 670 | 9330 | 10000 |

Entre las piezas marcadas, la proporción de defectuosas, es decir, el valor predictivo positivo, es $\dfrac{180}{670}=\dfrac{18}{67}\approx0{,}269$. Entre las piezas sin marcar, la proporción de piezas en buen estado, es decir, el valor predictivo negativo, es $\dfrac{9310}{9330}=\dfrac{931}{933}\approx0{,}998$. De las $670$ piezas marcadas, hay $490$ falsos positivos y $180$ verdaderos positivos. Hay más falsos positivos porque el número de piezas en buen estado es $49$ veces el de defectuosas y el $5\%$ de $9800$ piezas supera el $90\%$ de $200$ piezas.
:::

:::osservazione
Sean $p=P(D)$ la prevalencia, $s=P(T\mid D)$ la sensibilidad y $f=P(T\mid D^c)$ la probabilidad de que se marque una pieza dado que está en buen estado (tasa de falsos positivos). Por la regla del producto, para una pieza elegida al azar entre todas las piezas, la probabilidad de un verdadero positivo es $P(D\cap T)=sp$ y la de un falso positivo es $P(D^c\cap T)=f(1-p)$. Su suma es $P(T)$. Para $0<p<1$ y $P(T)>0$, la fórmula de Bayes da entonces el valor predictivo positivo, que se indica con VPP en la figura.

$$
P(D\mid T)=\frac{sp}{sp+f(1-p)}.
$$

Con $s=0{,}9$ y $f=0{,}05$, para una prevalencia del $2\%$ el numerador vale $0{,}018$ y el denominador $0{,}018+0{,}049=0{,}067$, por lo que el valor predictivo positivo es aproximadamente $0{,}27$, como en el ejemplo. Si la prevalencia sube al $10\%$, el numerador sube a $0{,}09$ y el denominador vale $0{,}09+0{,}045=0{,}135$, de modo que el valor predictivo positivo alcanza $\dfrac{2}{3}$. Un mismo control tiene, por tanto, valores predictivos distintos en producciones con prevalencias distintas.

::grafico{f="0.9*x/(0.05+0.0085*x)" xmin=0 xmax=20 ymin=0 ymax=90 nomi="p,VPP" legenda=0 punti="2,26.865672;10,66.666667" segmenti="2,0,2,26.865672;10,0,10,66.666667" etichette="2.7,25,27%;10.8,63,67%" titolo="Valor predictivo positivo VPP en función de la proporción de piezas defectuosas p, ambos en porcentaje. La tasa de falsos positivos es del 5 % y la sensibilidad es del 90 %."}

:::

:::esempio{titolo="Proporción de piezas defectuosas necesaria para que la mitad de las marcas sean correctas"}
Un control marca $\dfrac45$ de las piezas defectuosas y $\dfrac15$ de las piezas en buen estado. Buscamos la prevalencia $p$ para la que exactamente la mitad de las piezas marcadas son defectuosas. Esto ocurre cuando, al elegir una pieza al azar entre todas las piezas, un verdadero positivo y un falso positivo son equiprobables. Por la regla del producto, la probabilidad de un verdadero positivo es $\dfrac45p$ y la de un falso positivo es $\dfrac15(1-p)$, de modo que la condición se escribe

$$
\frac45p=\frac15(1-p).
$$

Al multiplicar por $5$ obtenemos $4p=1-p$, de donde $5p=1$ y $p=\dfrac15$.

Para comprobar el resultado, de $100$ piezas contamos $20$ defectuosas y $80$ en buen estado. El control marca $\dfrac45\cdot20=16$ defectuosas y $\dfrac15\cdot80=16$ en buen estado, por lo que la mitad de las piezas marcadas son defectuosas. Si la prevalencia baja de $\dfrac15$, los verdaderos positivos disminuyen y los falsos positivos aumentan, por lo que el valor predictivo positivo baja de $\dfrac12$.
:::

## Varios sucesos e independencia mutua

:::definizione{#mutua titolo="Independencia mutua"}
Se lanza tres veces una moneda equilibrada. Cada una de las $8$ secuencias de caras y cruces tiene probabilidad $\dfrac18$, por lo que la probabilidad de obtener tres caras es $\dfrac18=\dfrac12\cdot\dfrac12\cdot\dfrac12$. Asimismo, para cada par de lanzamientos la probabilidad de obtener dos caras es $\dfrac14=\dfrac12\cdot\dfrac12$. La independencia de más de dos sucesos exige que la regla de multiplicar las probabilidades se cumpla para cada grupo de sucesos, como ocurre en los tres lanzamientos.

Los sucesos $A_1,\ldots,A_n$ son **mutuamente independientes** si, para todo subconjunto $I$ de al menos dos índices, la probabilidad de la intersección de los sucesos elegidos es el producto de sus probabilidades, es decir, si

$$
P\left(\bigcap_{i\in I} A_i\right)=\prod_{i\in I}P(A_i).
$$

El símbolo $\bigcap_{i\in I}A_i$ indica la intersección de los sucesos $A_i$ cuyos índices pertenecen a $I$ y el símbolo $\prod$ (se lee «productorio») indica el producto de los factores, del mismo modo que $\sum$ indica la suma. Por tanto, para tres sucesos $A$, $B$ y $C$ hay que comprobar cuatro identidades, una por cada par y otra para la terna.

- $P(A\cap B)=P(A)P(B)$;
- $P(A\cap C)=P(A)P(C)$;
- $P(B\cap C)=P(B)P(C)$;
- $P(A\cap B\cap C)=P(A)P(B)P(C)$.

Como en el caso de dos sucesos, si $A_1,\ldots,A_n$ son mutuamente independientes, también lo son los sucesos que se obtienen al sustituir algunos de ellos por sus complementarios. Se demuestra repitiendo el cálculo del teorema **Independencia y sucesos complementarios** para un suceso cada vez.

En ensayos mutuamente independientes, la probabilidad de que todos tengan éxito es el producto de las probabilidades de éxito de cada ensayo. El mismo cálculo da la probabilidad de que funcionen todos los componentes de una instalación.
:::

:::attenzione{titolo="Pares independientes y terna dependiente"}
Se lanzan dos monedas equilibradas de forma independiente. Sean $A$ el suceso «la primera moneda sale cara», $B$ el suceso «la segunda moneda sale cara» y $C$ el suceso «los dos resultados coinciden». Cada suceso tiene probabilidad $\dfrac{1}{2}$. Cada intersección de dos sucesos contiene únicamente el resultado cara-cara y tiene, por tanto, probabilidad $\dfrac{1}{4}$, igual al producto de las probabilidades respectivas.

La intersección de los tres sucesos también contiene únicamente el resultado cara-cara, por lo que tiene probabilidad $\dfrac{1}{4}$, mientras que el producto de las tres probabilidades es $\dfrac{1}{8}$. Los sucesos son independientes dos a dos, pero los tres juntos no son mutuamente independientes. En efecto, si sabemos que las dos monedas han salido cara, los resultados coinciden con certeza, de modo que $P(C\mid A\cap B)=1$, mientras que $P(C)=\dfrac12$.
:::

:::esempio{titolo="Componentes en serie y en paralelo"}
La **fiabilidad** de un sistema es la probabilidad de que el sistema funcione. Tres componentes funcionan de forma mutuamente independiente con probabilidades $p_1$, $p_2$ y $p_3$. El componente $i$ falla con probabilidad $1-p_i$.

- En serie, el sistema solo funciona cuando funcionan los tres componentes. Por la independencia mutua, la fiabilidad es $p_1p_2p_3$.
- En paralelo basta con que funcione un componente, por lo que el sistema solo falla cuando fallan los tres. Los tres fallos son mutuamente independientes porque son los complementarios de sucesos mutuamente independientes. Por tanto, la probabilidad de que fallen los tres es el producto $(1-p_1)(1-p_2)(1-p_3)$ y, por la regla del complementario, la fiabilidad es $1-(1-p_1)(1-p_2)(1-p_3)$.

Con $p_1=0{,}9$, $p_2=0{,}8$ y $p_3=0{,}7$, la configuración en serie tiene fiabilidad $0{,}9\cdot0{,}8\cdot0{,}7=0{,}504$. En la configuración en paralelo, la probabilidad de fallo total es $0{,}1\cdot0{,}2\cdot0{,}3=0{,}006$, por lo que la fiabilidad es $1-0{,}006=0{,}994$.

::grafico{assi=0 xmin=-0.4 xmax=9 ymin=-0.3 ymax=6.6 poligoni="1.4,5.2 3,5.2 3,6 1.4,6;3.8,5.2 5.4,5.2 5.4,6 3.8,6;6.2,5.2 7.8,5.2 7.8,6 6.2,6;3.4,0 5,0 5,0.8 3.4,0.8;3.4,1.4 5,1.4 5,2.2 3.4,2.2;3.4,2.8 5,2.8 5,3.6 3.4,3.6" linee="0.6,5.6 1.4,5.6;3,5.6 3.8,5.6;5.4,5.6 6.2,5.6;7.8,5.6 8.6,5.6;0.6,1.8 2.2,1.8;2.2,0.4 2.2,3.2;2.2,0.4 3.4,0.4;2.2,1.8 3.4,1.8;2.2,3.2 3.4,3.2;5,0.4 6.2,0.4;5,1.8 6.2,1.8;5,3.2 6.2,3.2;6.2,0.4 6.2,3.2;6.2,1.8 7.8,1.8" etichette="1.65,5.5,C₁ · 0,9;4.05,5.5,C₂ · 0,8;6.45,5.5,C₃ · 0,7;3.65,3.1,C₁ · 0,9;3.65,1.7,C₂ · 0,8;3.65,0.3,C₃ · 0,7;0.6,6.25,en serie;0.6,4.1,en paralelo" titolo="Los mismos tres componentes conectados en serie, arriba, y en paralelo, abajo. Junto al nombre se indica la probabilidad de funcionamiento. Las fiabilidades son $0{,}504$ y $0{,}994$."}
:::

:::esempio{titolo="Exactamente dos componentes operativos"}
Tres componentes funcionan de forma mutuamente independiente con probabilidades $\dfrac12$, $\dfrac23$ y $\dfrac34$. Sea $F_i$ el suceso «el componente $i$ funciona», de modo que $F_i^c$ es el suceso «el componente $i$ falla». Hay exactamente dos componentes operativos cuando falla el primero, el segundo o el tercero y los otros dos funcionan. Cada configuración tiene un único fallo en una posición distinta, por lo que los tres casos son disjuntos. Como los sucesos de funcionamiento y fallo de los distintos componentes son mutuamente independientes, la probabilidad de cada configuración es el producto de las probabilidades correspondientes a cada componente.

$$
\begin{aligned}
P(F_1^c\cap F_2\cap F_3)&=\frac12\cdot\frac23\cdot\frac34=\frac14,\\[6pt]
P(F_1\cap F_2^c\cap F_3)&=\frac12\cdot\frac13\cdot\frac34=\frac18,\\[6pt]
P(F_1\cap F_2\cap F_3^c)&=\frac12\cdot\frac23\cdot\frac14=\frac1{12}.
\end{aligned}
$$

La suma es $\dfrac14+\dfrac18+\dfrac1{12}=\dfrac{11}{24}$. Si el sistema requiere *al menos* dos componentes operativos, añadimos la configuración en la que funcionan los tres. Su probabilidad es $\dfrac12\cdot\dfrac23\cdot\dfrac34=\dfrac14$, por lo que la fiabilidad del sistema es $\dfrac{11}{24}+\dfrac{6}{24}=\dfrac{17}{24}$. Al pasar de «exactamente» a «al menos» cambia el suceso que nos interesa, mientras que la probabilidad de cada configuración sigue siendo la misma.
:::
