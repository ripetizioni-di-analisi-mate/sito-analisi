---
titolo: "Probabilidad"
sommario: "Cálculo de probabilidades con dados, monedas, cartas y urnas. Se estudian los sucesos complementarios, las reglas de la suma y del producto, las extracciones con y sin reemplazamiento, la probabilidad condicionada, las técnicas de recuento y las relaciones entre probabilidad, frecuencia relativa y porcentajes."
---

## Experimentos aleatorios y sucesos

:::definizione{#esperimento-aleatorio titolo="Experimentos aleatorios y espacios muestrales"}
Un **experimento aleatorio** es un proceso cuyo resultado no puede predecirse con certeza de antemano, como tirar un dado, lanzar una moneda o sacar una bola de una urna. El conjunto de todos los resultados posibles se llama **espacio muestral** o espacio de resultados y se representa por $\Omega$. Para un lanzamiento de un dado de seis caras,
$$
\Omega = \{1, 2, 3, 4, 5, 6\},
$$
mientras que para un lanzamiento de moneda, $\Omega = \{T, C\}$, donde $T$ denota caras y $C$ denota cruces. Los elementos del espacio muestral son los posibles resultados utilizados para calcular las probabilidades.
:::

:::definizione{#evento titolo="Sucesos"}
Un **suceso** es un enunciado sobre el resultado de un experimento que, una vez terminado este, es verdadero o falso. Cada suceso corresponde al conjunto de resultados para los que la sentencia es verdadera, un subconjunto de $\Omega$. Cuando se lanza un dado, el suceso "el número es par" corresponde a $\{2, 4, 6\}$. Un resultado para el que ocurre el suceso se llama **favorable** a ese suceso.

- El suceso **seguro** se verifica para cualquier resultado y coincide con $\Omega$. Por ejemplo, el número obtenido al lanzar el dado es menor que $7$.
- El suceso **imposible** no tiene resultados favorables y corresponde al conjunto vacío $\emptyset$. La rueda $8$ es un ejemplo.
:::

:::esempio{titolo="Lanzamiento de dos dados"}
Cuando se lanzan dos dados, un resultado es un par ordenado $(a, b)$, donde $a$ es el número en el primer dado y $b$ el número en el segundo. Cada dado tiene $6$ resultados, y, por tanto, el principio del producto del capítulo sobre combinatoria da $6 \cdot 6 = 36$ pares. El suceso "la suma es $7$" tiene $6$ resultados favorables:
$$
(1, 6),\quad (2, 5),\quad (3, 4),\quad (4, 3),\quad (5, 2),\quad (6, 1) .
$$
Los pares $(1, 6)$ y $(6, 1)$ son resultados distintos porque el primer y segundo dados son distinguibles, incluso si se parecen. Piensa en ellos como si tuvieran diferentes colores.

::grafico{punti="1,1,vuoto;1,2,vuoto;1,3,vuoto;1,4,vuoto;1,5,vuoto;1,6,pieno;2,1,vuoto;2,2,vuoto;2,3,vuoto;2,4,vuoto;2,5,pieno;2,6,vuoto;3,1,vuoto;3,2,vuoto;3,3,vuoto;3,4,pieno;3,5,vuoto;3,6,vuoto;4,1,vuoto;4,2,vuoto;4,3,pieno;4,4,vuoto;4,5,vuoto;4,6,vuoto;5,1,vuoto;5,2,pieno;5,3,vuoto;5,4,vuoto;5,5,vuoto;5,6,vuoto;6,1,pieno;6,2,vuoto;6,3,vuoto;6,4,vuoto;6,5,vuoto;6,6,vuoto" segmenti="1,6,6,1" xmin=0 xmax=6.8 ymin=0 ymax=6.8 uguale=1 nomi="a,b" titolo="Los $36$ resultados de tirar dos dados. Aquí $a$ es el número en el primer dado y $b$ el número en el segundo. Los puntos rellenos son los $6$ resultados con la suma $7$."}

:::

## Definición clásica de probabilidad

:::definizione{#probabilita-classica titolo="Probabilidad clásica"}
Se considera un experimento con un número finito de resultados **equiprobables**, es decir, todos con la misma probabilidad de ocurrir. Algunos ejemplos son lanzar un dado equilibrado, lanzar una moneda equilibrada o extraer bolas idénticas al tacto. La **probabilidad** de un suceso $E$ es la relación entre el número de resultados favorables y el número de resultados posibles:
$$
P(E) = \frac{\text{casos favorables}}{\text{casos posibles}} .
$$
Esta definición reduce un cálculo de probabilidad a dos recuentos. La probabilidad de obtener un número par en un dado es $\dfrac{3}{6} = \dfrac{1}{2}$ porque los resultados favorables son $2$, $4$ y $6$, y hay $6$ resultados posibles. Cuando se lanzan dos dados, la probabilidad de que la suma sea $7$ es $\dfrac{6}{36} = \dfrac{1}{6}$.
:::

:::teorema{#proprieta-della-probabilita titolo="Posibles valores de una probabilidad"}
Para cada suceso $E$,
$$
0 \leq P(E) \leq 1 .
$$
De hecho, el número de resultados favorables es de al menos $0$ y como máximo el número total de resultados posibles. El suceso imposible tiene probabilidad $0$, y el suceso determinado tiene probabilidad $1$. Esta propiedad proporciona un primer cheque. Un valor mayor que $1$, tal como $\dfrac{7}{6}$, o un valor negativo indica un error de recuento.

::grafico{assi=0 uguale=1 linee="0,0 10,0;0,-0.2 0,0.2;2.5,-0.2 2.5,0.2;5,-0.2 5,0.2;7.5,-0.2 7.5,0.2;10,-0.2 10,0.2" punti="0,0,pieno;1.67,0,pieno;5,0,pieno;10,0,pieno" etichette="0,-0.8,0;1.67,0.8,sacar un 6;5,0.8,cara;10,-0.8,1;0,1.5,imposible;10,0.8,seguro;5,-0.8,0,5;1.67,-0.8,0,17" xmin=-1.5 xmax=11.5 ymin=-1.6 ymax=1.6 titolo="La escala de probabilidad va de $0$ a $1$. La probabilidad de sacar un $6$ al lanzar un dado es $\dfrac{1}{6} \approx 0{,}17$ y la de obtener cara al lanzar una moneda es $\dfrac{1}{2}$."}

:::

:::attenzione
La definición clásica se aplica *solo* cuando los posibles resultados son igualmente probables. Cuando se lanzan dos dados, las sumas posibles son los $11$ números de $2$ a $12$, pero la probabilidad de una suma de $7$ *no* es $\dfrac{1}{11}$. Solo se produce una suma de $2$ con el par $(1, 1)$, mientras que seis pares dan una suma de $7$, y, por tanto, las sumas no son igualmente probables. Los $36$ pares ordenados son igualmente probables, y, por tanto, cuentan los resultados favorables entre estos pares.

::grafico{poligoni="1.6,0 2.4,0 2.4,1 1.6,1;2.6,0 3.4,0 3.4,2 2.6,2;3.6,0 4.4,0 4.4,3 3.6,3;4.6,0 5.4,0 5.4,4 4.6,4;5.6,0 6.4,0 6.4,5 5.6,5;6.6,0 7.4,0 7.4,6 6.6,6;7.6,0 8.4,0 8.4,5 7.6,5;8.6,0 9.4,0 9.4,4 8.6,4;9.6,0 10.4,0 10.4,3 9.6,3;10.6,0 11.4,0 11.4,2 10.6,2;11.6,0 12.4,0 12.4,1 11.6,1" xmin=0 xmax=13 ymin=0 ymax=7 nomi="s,casi" titolo="El eje vertical cuenta los pares ordenados, de $36$, que dan cada suma $s$ de $2$ a $12$ para dos dados. Una suma de $7$ tiene $6$ resultados favorables. Cada una de las sumas $2$ y $12$ tiene solo uno."}

:::

## Monedas, dados, cartas y urnas

:::osservazione{#lancio-di-monete-e-dadi titolo="Monedas y dados"}
Para una moneda equilibrada, las caras y las cruces tienen cada una probabilidad $\dfrac{1}{2}$. Para un dado equilibrado de seis caras, cada cara tiene probabilidad $\dfrac{1}{6}$. En los lanzamientos repetidos de una moneda o un dado, cada resultado es la secuencia ordenada de los resultados individuales. Por el principio del producto, $n$ lanzamientos de monedas tienen $2^n$ resultados posibles y $n$ lanzamientos de un dado tienen $6^n$. Lanzar dos monedas juntas es equivalente a lanzar una moneda dos veces porque las dos monedas se pueden distinguir.

Para tres lanzamientos de monedas, hay $2^3 = 8$ resultados:
$$
TTT,\quad TTC,\quad TCT,\quad CTT,\quad TCC,\quad CTC,\quad CCT,\quad CCC .
$$
El suceso "exactamente dos caras" tiene $3$ resultados favorables, $TTC$, $TCT$ y $CTT$, y, por tanto, su probabilidad es $\dfrac{3}{8}$.
:::

:::definizione{#mazzi-di-carte titolo="Barajas de cartas"}
Las preguntas usan dos tipos de cubiertas y especifican cuál se entiende.

- Una baraja de $40$ **cartas italianas** tiene $4$ palos (copas, oros, bastos y espadas) con $10$ cartas cada uno. Los valores son as, $2$, $3$, $4$, $5$, $6$, $7$, sota, caballo y rey. Las **figuras** son la sota, el caballo y el rey, por lo que hay $3$ por palo y $12$ en total.
- Una baraja de $52$ **cartas francesas** tiene $4$ palos. Los corazones y los diamantes son rojos, mientras que los tréboles y las picas son negros. Cada palo tiene $13$ cartas, el as, los números $2$ a $10$, la jota, la reina y el rey. Las figuras son la jota, la reina y el rey, por lo que hay $12$ figuras en total. Hay $26$ cartas rojas.

Se supone siempre que las cartas están bien barajadas, de modo que todas tienen la misma probabilidad de salir. La probabilidad de sacar un rey es de $\dfrac{4}{40} = \dfrac{1}{10}$ de la baraja italiana y $\dfrac{4}{52} = \dfrac{1}{13}$ de la baraja francesa. La probabilidad de sacar un corazón de la baraja francesa es de $\dfrac{13}{52} = \dfrac{1}{4}$.
:::

:::definizione{#urne titolo="Urnas y extracciones aleatorias"}
Una **urna** es un contenedor de bolas de la misma forma y peso que difieren solo en color o en los números escritos en ellas. Cuando se saca una bola sin mirar, es igualmente probable que se seleccione cada bola, y, por tanto, el número de resultados posibles es el número total de bolas. En una urna con $3$ bolas rojas, $5$ bolas blancas y $2$ bolas verdes, la probabilidad de extraer una bola blanca es $\dfrac{5}{10} = \dfrac{1}{2}$ y la probabilidad de extraer una bola verde es $\dfrac{2}{10} = \dfrac{1}{5}$.

Muchas preguntas de examen competitivo describen una selección aleatoria de personas, como elegir un empleado al azar de las $40$ personas en una oficina. El cálculo es el mismo que para una urna con una bola por cada persona.
:::

## Sucesos complementarios e incompatibles

:::teorema{#evento-contrario titolo="Probabilidad del suceso complementario"}
El **complemento** de $E$, indicado por $\overline{E}$, se produce cuando no se produce $E$. Sus resultados favorables son los posibles resultados que no son favorables a $E$, por lo que
$$
P(\overline{E}) = 1 - P(E) .
$$
De hecho, si hay $n$ resultados posibles y el número favorable a $E$ es $f$, entonces el número favorable a $\overline{E}$ es $n - f$ y $\dfrac{n - f}{n} = 1 - \dfrac{f}{n}$. Para un solo dado, la probabilidad de *no* obtener un $6$ es $1 - \dfrac{1}{6} = \dfrac{5}{6}$.

La regla es especialmente útil para "al menos un" suceso. El complemento de "al menos un $6$ en dos lanzamientos de un dado" es "no $6$ en dos lanzamientos", que tiene $5 \cdot 5 = 25$ resultados favorables de $36$. Por tanto
$$
P(\text{al menos uno } 6) = 1 - \frac{25}{36} = \frac{11}{36} .
$$
Un recuento directo tendría que distinguir los resultados con exactamente un $6$ del resultado con dos tiradas de $6$. El complemento requiere una sola multiplicación.

::grafico{punti="1,1,vuoto;1,2,vuoto;1,3,vuoto;1,4,vuoto;1,5,vuoto;1,6,pieno;2,1,vuoto;2,2,vuoto;2,3,vuoto;2,4,vuoto;2,5,vuoto;2,6,pieno;3,1,vuoto;3,2,vuoto;3,3,vuoto;3,4,vuoto;3,5,vuoto;3,6,pieno;4,1,vuoto;4,2,vuoto;4,3,vuoto;4,4,vuoto;4,5,vuoto;4,6,pieno;5,1,vuoto;5,2,vuoto;5,3,vuoto;5,4,vuoto;5,5,vuoto;5,6,pieno;6,1,pieno;6,2,pieno;6,3,pieno;6,4,pieno;6,5,pieno;6,6,pieno" segmenti="0.5,5.5,5.5,5.5;5.5,0.5,5.5,5.5" xmin=0 xmax=6.8 ymin=0 ymax=6.8 uguale=1 nomi="a,b" titolo="Los $36$ pares ordenados de dos dados. Los $11$ puntos rellenos de la fila y la columna correspondientes al $6$ indican que sale al menos un $6$. Los $25$ puntos huecos, con ambos números del $1$ al $5$, forman el complemento."}
:::

:::definizione{#eventi-incompatibili titolo="Sucesos incompatibles"}
El suceso "$A$ o $B$", escrito en $A \cup B$, se produce cuando ocurre al menos uno de los dos sucesos. El suceso "$A$ y $B$", escrito en $A \cap B$, ocurre cuando ambos lo hacen. Dos sucesos $A$ y $B$ son **mutuamente excluyentes** si no pueden ocurrir juntos, lo que significa que no comparten resultados favorables. En un solo lanzamiento de un dado, "obtener $1$" y "obtener un número par" son mutuamente excluyentes. Por el contrario, "obtener un número par" y "obtener un número mayor que $3$" pueden ocurrir juntos porque $4$ y $6$ son favorables para ambos.

::venn{tipo="disgiunti" zone="a,b" nomi="A,B" universo=1 ambiente="Ω" titolo="Dos sucesos mutuamente excluyentes. Los conjuntos de resultados favorables a $A$ y $B$ no tienen elementos en común."}

:::

:::teorema{#regola-della-somma titolo="Regla de la suma para sucesos incompatibles"}
Si $A$ y $B$ son mutuamente excluyentes, entonces
$$
P(A \cup B) = P(A) + P(B) .
$$
De hecho, el número de resultados favorables a $A \cup B$ es el número favorable a $A$ más el número favorable a $B$, sin resultado contado dos veces. En una baraja italiana de $40$ cartas, la probabilidad de sacar un as o un rey es
$$
\frac{4}{40} + \frac{4}{40} = \frac{8}{40} = \frac{1}{5} .
$$
La regla también se aplica a más de dos sucesos, siempre que sean mutuamente excluyentes por pares.
:::

:::teorema{#somma-eventi-compatibili titolo="Regla general de la suma"}
Para dos sucesos cualesquiera $A$ y $B$,
$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) .
$$
Sumando los resultados favorables a $A$ y los resultados favorables a $B$ se cuentan los resultados favorables a ambos dos veces, y, por tanto, se restan una vez. En una baraja francesa de $52$ cartas, la probabilidad de sacar un rey o una carta de corazones es
$$
\frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13},
$$
porque el rey de corazones es favorable a ambos sucesos. Si los sucesos son mutuamente excluyentes, $P(A \cap B) = 0$ y la regla anterior sigue.

::venn{zone="a,ab,b" nomi="Ks,♥" etichetteNomi="reyes,♥" elementi="a:3;ab:1;b:12" titolo="Reyes y corazones (♥) en una baraja francesa. Hay $3$ reyes que no son de corazones, el rey de corazones en la intersección y $12$ cartas de corazones que no son reyes. En total hay $16$ cartas favorables."}

:::

## Sucesos independientes

:::definizione{#eventi-indipendenti titolo="Sucesos independientes"}
Dos sucesos son **independientes** si el hecho de que ocurra uno no cambia la probabilidad del otro. Los resultados de lanzamientos separados de una moneda o de un dado son independientes porque las condiciones de cada lanzamiento son las mismas con independencia de los resultados anteriores. Los sucesos que involucran experimentos separados también pueden ser independientes, como cuando se lanza una moneda y se lanza un dado, u observar retrasos en dos rutas de autobús diferentes cuando la pregunta especifica la independencia.
:::

:::teorema{#regola-del-prodotto titolo="Regla del producto para sucesos independientes"}
Si los números $A$ y $B$ son independientes, entonces
$$
P(A \cap B) = P(A) \cdot P(B) .
$$
Lanzar una moneda y tirar un dado da $2 \cdot 6 = 12$ pares posibles, y el suceso "caras y un $6$" tiene $1 \cdot 1 = 1$ resultados favorables. El número de resultados es un producto tanto en el numerador como en el denominador, por lo que
$$
P(T \text{ y } 6) = \frac{1}{12} = \frac{1}{2} \cdot \frac{1}{6} .
$$
La regla también se aplica a más de dos sucesos independientes. La probabilidad de tres caras en tres lanzamientos de moneda es $\left( \dfrac{1}{2} \right)^{3} = \dfrac{1}{8}$.

::grafico{assi=0 uguale=1 linee="0,0 6,0 6,6 0,6 0,0;3,0 3,6;0,1 6,1" poligoni="0,0 3,0 3,1 0,1" etichette="1.5,-0.7,T;4.5,-0.7,C;-1.6,0.5,sacar un 6;-1.6,3.5,otro;1.5,0.5,T y 6" xmin=-3 xmax=7 ymin=-1.5 ymax=7 titolo="El cuadrado representa todos los resultados posibles. Su base se divide en $\dfrac{1}{2}$ y $\dfrac{1}{2}$ para la moneda y su altura en $\dfrac{1}{6}$ y $\dfrac{5}{6}$ para el dado. El rectángulo sombreado, de área $\dfrac{1}{2} \cdot \dfrac{1}{6} = \dfrac{1}{12}$, corresponde a obtener cara y un $6$."}
:::

:::esempio{titolo="Ninguno, ambos, al menos uno y exactamente uno"}
Dos lámparas fallan en un año con probabilidades $0{,}1$ y $0{,}2$, independientemente. Las probabilidades de que permanezcan encendidos son $0{,}9$ y $0{,}8$.

- Ambos fallan con probabilidad $0{,}1 \cdot 0{,}2 = 0{,}02$.
- Tampoco falla con la probabilidad $0{,}9 \cdot 0{,}8 = 0{,}72$.
- Al menos uno falla con la probabilidad $1 - 0{,}72 = 0{,}28$, por la regla del complementario.
- Exactamente uno falla con la probabilidad $0{,}1 \cdot 0{,}8 + 0{,}9 \cdot 0{,}2 = 0{,}08 + 0{,}18 = 0{,}26$ porque "solo el primero falla" y "solo el segundo falla" son mutuamente excluyentes, y, por tanto, sus probabilidades se suman.

Como comprobación, $0{,}02 + 0{,}26 + 0{,}72 = 1$ porque los tres resultados "ambos", "exactamente uno" y "ninguno" son mutuamente excluyentes y cubren todas las posibilidades.
:::

:::attenzione
Dos sucesos mutuamente excluyentes que tienen probabilidad positiva *no* son independientes. En un único lanzamiento de un dado, «obtener $1$» y «obtener $2$» son sucesos incompatibles. Si el resultado es $1$, no puede ser también $2$ en ese lanzamiento, y, por tanto, la ocurrencia del primer suceso cambia la probabilidad del segundo de $\dfrac{1}{6}$ a $0$. Para "$A$ o $B$", sume las probabilidades si los sucesos son mutuamente excluyentes. Para "$A$ y $B$", multiplica las probabilidades si los sucesos son independientes.
:::

## Muestreo y probabilidad condicionada

:::definizione{#estrazioni-con-reimmissione titolo="Muestreo con reemplazamiento"}
En el muestreo **con reemplazamiento**, la bola extraída se devuelve a la urna antes de la siguiente extracción. La composición de la urna sigue siendo la misma, y, por tanto, las extracciones son independientes y se aplica la regla del producto. De una urna con $3$ bolas rojas y $2$ bolas blancas, la probabilidad de sacar dos bolas rojas con reemplazamiento es
$$
\frac{3}{5} \cdot \frac{3}{5} = \frac{9}{25} .
$$
:::

:::definizione{#estrazioni-senza-reimmissione titolo="Muestreo sin reemplazamiento"}
En el muestreo **sin reemplazamiento**, la bola extraída se mantiene fuera de la urna. La composición cambia después de cada extracción, y, por tanto, la probabilidad de un color dado en la segunda extracción depende del resultado del primero. Para la misma urna con $3$ bolas rojas y $2$ blancas, la primera bola es roja con $\dfrac{3}{5}$ de probabilidad. Si es roja, quedan $2$ bolas rojas entre $4$ bolas, por lo que la probabilidad de que la segunda sea roja es $\dfrac{2}{4}$. Por tanto
$$
P(\text{dos rojas}) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10} .
$$
Extraer varias bolas a la vez, o simultáneamente, equivale a extraerlas de una en una sin reemplazamiento. Un **diagrama de árbol** representa los dibujos. Etiqueta cada rama con la probabilidad de su resultado. La probabilidad de un camino es el producto de las probabilidades a lo largo de sus ramas.

::grafico{assi=0 uguale=1 linee="0,0 2.7,1.4;0,0 2.7,-1.4;3.5,1.5 6,2.25;3.5,1.5 6,0.75;3.5,-1.5 6,-0.75;3.5,-1.5 6,-2.25" punti="0,0,pieno" etichette="2.85,1.35,R;2.85,-1.65,B;6.15,2.1,P(RR) = 0,3;6.15,0.6,P(RB) = 0,3;6.15,-0.9,P(BR) = 0,3;6.15,-2.4,P(BB) = 0,1;0.9,1.0,0,6;0.9,-1.35,0,4;4.3,2.25,0,5;4.3,0.55,0,5;4.3,-0.75,0,75;4.3,-2.4,0,25" xmin=-0.5 xmax=9 ymin=-2.9 ymax=2.9 titolo="Dos extracciones sin reposición de una urna con $3$ bolas rojas (R) y $2$ bolas blancas (B). El primer par de ramas tiene probabilidades $\dfrac{3}{5} = 0{,}6$ y $\dfrac{2}{5} = 0{,}4$. Las siguientes ramas usan probabilidades calculadas a partir de las $4$ bolas restantes, por ejemplo $\dfrac{2}{4} = 0{,}5$. Cada trayectoria termina con el producto de sus probabilidades de rama."}

:::

:::definizione{#probabilita-condizionata titolo="Probabilidad condicionada"}
La **probabilidad condicionada** de $A$ dado $B$, denotada por $P(A \mid B)$, es la probabilidad de $A$ cuando sabemos que ha ocurrido $B$. Con resultados igualmente probables, limite los posibles resultados a los favorables a $B$:
$$
P(A \mid B) = \frac{\text{casos favorables a } A \text{ y } B}{\text{casos favorables a } B} = \frac{P(A \cap B)}{P(B)},
\qquad P(B) > 0 .
$$
Al lanzar un dado, la probabilidad de obtener $6$ sabiendo que el número es par es $\dfrac{1}{3}$ porque los resultados posibles son ahora $2$, $4$ y $6$. En un diagrama de árbol para extracciones sin reemplazamiento, las probabilidades del segundo grupo de ramas son probabilidades condicionadas.

::venn{tipo="incluso" zone="ab" nomi="even,6" etichetteNomi="pares,6" universo=1 elementi="a:2,4;ab:6;u:1,3,5" titolo="Dado un resultado par en el dado, los resultados posibles son $2$, $4$ y $6$. Solo uno es un $6$, por lo que la probabilidad condicionada es $\dfrac{1}{3}$."}
:::

:::teorema{#regola-del-prodotto-generale titolo="Regla general del producto"}
Para dos sucesos cualquiera $A$ y $B$ con $P(A) > 0$,
$$
P(A \cap B) = P(A) \cdot P(B \mid A) .
$$
Para derivar la fórmula, intercambie $A$ y $B$ en la definición de probabilidad condicionada, luego multiplique por $P(A)$. Si $A$ y $B$ son independientes, entonces $P(B \mid A) = P(B)$ y la regla del producto para sucesos independientes sigue. Dos personas son seleccionadas al azar para un cambio de una oficina de $20$ personas, incluyendo $12$ mujeres. La probabilidad de que ambos sean mujeres es
$$
\frac{12}{20} \cdot \frac{11}{19} = \frac{132}{380} = \frac{33}{95},
$$
porque después de que la primera mujer es seleccionada, $11$ mujeres permanecen entre $19$ personas.
:::

:::esempio{titolo="Cálculo de probabilidades condicionadas a partir de una tabla"}
Una oficina tiene $50$ empleados, distribuidos como se muestra en la tabla.

| | Part-time | Full-time | Total |
| --- | --- | --- | --- |
| Men | $5$ | $15$ | $20$ |
| Women | $12$ | $18$ | $30$ |
| Total | $17$ | $33$ | $50$ |

Un empleado es seleccionado al azar de entre los que trabajan a tiempo parcial. Los posibles resultados son los $17$ empleados a tiempo parcial, y $12$ son mujeres, por lo que
$$
P(\text{mujer} \mid \text{a tiempo parcial}) = \frac{12}{17} .
$$
Otras probabilidades en la tabla responden a diferentes preguntas. La probabilidad de que un empleado elegido de toda la oficina sea una mujer que trabaja a tiempo parcial es de $\dfrac{12}{50}$. La probabilidad de que alguien elegido entre las mujeres trabaje a tiempo parcial es de $\dfrac{12}{30} = \dfrac{2}{5}$.
:::

## Probabilidad y combinatoria

:::teorema{#probabilita-e-combinatoria titolo="Recuento de casos posibles y favorables"}
Cuando hay demasiados resultados para enumerar, utilizar las fórmulas de contar del capítulo sobre combinatoria. Si se seleccionan $k$ objetos juntos de $n$, el orden no importa, y, por tanto, el número de resultados posibles es el número de combinaciones
$$
C_{n,k} = \binom{n}{k} = \frac{n!}{k!\,(n - k)!} .
$$
Una urna contiene $r$ bolas rojas y $b$ bolas blancas. Si se juntan $k$, la probabilidad de que todos sean rojos es
$$
P = \frac{C_{r,k}}{C_{r+b,k}} .
$$
Con $4$ bolas rojas y $6$ bolas blancas, juntar dos da
$$
P(\text{dos rojas}) = \frac{C_{4,2}}{C_{10,2}} = \frac{6}{45} = \frac{2}{15} .
$$
La regla de multiplicación da el mismo resultado porque $\dfrac{4}{10} \cdot \dfrac{3}{9} = \dfrac{12}{90} = \dfrac{2}{15}$. El conteo de combinaciones es más rápido cuando el grupo seleccionado debe contener objetos de diferentes tipos.
:::

:::esempio{titolo="Grupos con una composición específica"}
De un grupo de $5$ hombres y $4$ mujeres, se selecciona al azar un comité de $3$. Hay $C_{9,3} = 84$ comisiones posibles. Para exactamente una mujer, elija $2$ hombres de $5$ en $C_{5,2} = 10$ formas y $1$ mujeres de $4$ en $C_{4,1} = 4$ formas. Por el principio del producto hay $10 \cdot 4 = 40$ resultados favorables. Por tanto
$$
P(\text{exactamente una mujer}) = \frac{40}{84} = \frac{10}{21} .
$$
:::

:::esempio{titolo="Ordenaciones"}
Cuando el orden importa, cuente los resultados usando permutaciones o selecciones ordenadas. Considerar un anagrama elegido al azar de los anagramas de la palabra LIBRO. Sus $5$ letras son distintas, y, por tanto, hay $P_5 = 5! = 120$ resultados posibles. Para que un anagrama comience y termine con una vocal, su primera letra debe ser I u O, su última letra la otra vocal, y sus letras medias las $3$ consonantes en cualquier orden. Esto da $2 \cdot 1 \cdot 3! = 12$ anagramas favorables, y, por tanto, la probabilidad es $\dfrac{12}{120} = \dfrac{1}{10}$.
:::

## Frecuencia relativa y probabilidad expresada en porcentaje

:::definizione{#frequenza-relativa titolo="Frecuencia relativa"}
Si un experimento se repite $n$ veces en las mismas condiciones y un suceso ocurre $k$ veces, la **frecuencia relativa** del suceso es:
$$
f = \frac{k}{n} .
$$
En muchos ensayos, la frecuencia relativa tiende a ser cercana a la probabilidad. Esta observación se llama la **ley empírica del azar**. Si se lanza un dado $600$ veces, el número de veces que aparece $6$ es generalmente cercano a $\dfrac{600}{6} = 100$.

La frecuencia relativa también es útil a la inversa. Cuando los resultados no son igualmente probables, como con un retraso del tren o una pieza defectuosa, estimamos la probabilidad usando la frecuencia observada. Para un tren que llegó tarde $30$ veces en $200$ días, la probabilidad estimada de un retraso es $\dfrac{30}{200} = 0{,}15$.
:::

:::osservazione{#probabilita-in-percentuale titolo="Probabilidad en porcentaje y número esperado de casos"}
Una probabilidad es un número entre $0$ y $1$, y, por tanto, puede escribirse como una fracción, un decimal o un porcentaje:
$$
\frac{1}{4} = 0{,}25 = 25\%,
\qquad
\frac{3}{8} = 0{,}375 = 37{,}5\% .
$$
Para expresar un decimal como porcentaje, multiplica el número por $100$ y añade un signo de porcentaje. Para convertir de nuevo a un decimal, divida el número antes del signo de porcentaje por $100$. El capítulo sobre proporciones, porcentajes y ratios cubre los cálculos porcentuales.

Si un suceso tiene probabilidad $p$ en cada uno de los $n$ ensayos, el número esperado de ocurrencias es $n \cdot p$. Si cada pieza tiene una probabilidad de $3\%$ de ser defectuosa, un lote de $2000$ piezas tiene un recuento esperado de $2000 \cdot 0{,}03 = 60$ piezas defectuosas. El recuento observado puede diferir del recuento esperado.
:::

## Métodos rápidos para preguntas de opción múltiple

:::osservazione{#metodi-rapidi titolo="Comprobaciones y métodos abreviados"}
Muchas opciones incorrectas pueden ser identificadas antes de completar el cálculo.

- **Comprobar las cotas**. La probabilidad se encuentra entre $0$ y $1$. La probabilidad de "$A$ y $B$" no puede exceder ni $P(A)$ ni $P(B)$, y la probabilidad de "$A$ o $B$" no puede ser menor que cualquier probabilidad individual.
- **Utilice el complemento**. Para "al menos uno", "no todos" o "ninguno", calcule $1 - P(\overline{E})$, lo que generalmente requiere solo un producto.
- **Usar la simetría**. Sin reemplazamiento, la probabilidad de que la *segunda* bola sea roja es igual a la de que la primera sea roja, porque todas las bolas tienen la misma probabilidad de ocupar cualquier posición en la secuencia de extracciones. Con $3$ bolas rojas y $2$ blancas, se tiene $\dfrac{3}{5} \cdot \dfrac{2}{4} + \dfrac{2}{5} \cdot \dfrac{3}{4} = \dfrac{12}{20} = \dfrac{3}{5}$.
- Las elecciones incorrectas generalmente provienen de **errores comunes**, como agregar probabilidades que deben multiplicarse, usar el resultado para tomar muestras con reemplazamiento cuando no hay reemplazamiento, contar dados sin distinguir su orden o contar "ambos" en lugar de "al menos uno"

Las opciones pueden dar el mismo valor en diferentes formas, como $\dfrac{3}{20}$, $0{,}15$ y $15\%$. Conviértalos a la misma forma antes de comparar.
:::

:::esempio{titolo="Un problema de opción múltiple resuelto mediante el suceso complementario"}
Una moneda se lanza $5$ veces. Las opciones para la probabilidad de obtener al menos una cara son $\dfrac{5}{32}$, $\dfrac{1}{2}$, $\dfrac{31}{32}$, $\dfrac{1}{32}$ y $\dfrac{5}{2}$. La opción $\dfrac{5}{2}$ excede de $1$, y, por tanto, la elimina. El complemento, "sin caras", tiene solo un resultado favorable, $CCCCC$, de $2^5 = 32$. La probabilidad requerida es $1 - \dfrac{1}{32} = \dfrac{31}{32}$.
:::
