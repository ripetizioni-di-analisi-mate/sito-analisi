---
titolo: "Probabilidad y probabilidad condicionada"
sommario: "Experimentos aleatorios y sucesos, definiciones clásica, frecuentista, subjetiva y axiomática de la probabilidad, reglas de la suma y del producto, probabilidad condicionada y sucesos independientes, extracciones mediante el cálculo combinatorio, probabilidad total, teorema de Bayes y pruebas repetidas."
---

## Experimentos aleatorios y sucesos

:::definizione{#esperimento-aleatorio titolo="Experimento aleatorio y espacio muestral"}
Un **experimento aleatorio** es aquel del que se conocen todos los resultados posibles, pero cuyo resultado no se puede predecir con certeza antes de realizarlo. Lanzar un dado, extraer una carta de una baraja y lanzar una moneda son experimentos aleatorios. Cada una de las posibilidades recibe el nombre de **resultado**.

El conjunto de todos los resultados se llama **espacio muestral** y se representa por $\Omega$. Al lanzar un dado, el espacio muestral es
$$
\Omega = \{ 1, 2, 3, 4, 5, 6 \} .
$$
Al lanzar dos monedas, los resultados son pares ordenados, así que $\Omega = \{ TT, TC, CT, CC \}$, donde $T$ indica cara (del italiano «testa») y $C$ indica cruz (del italiano «croce»). El espacio muestral es el punto de partida de todo cálculo, pues las probabilidades se asignan a sus elementos.
:::

:::esempio{titolo="El espacio muestral del lanzamiento de dos dados"}
Se lanzan un dado rojo y otro azul. Cada resultado es un par ordenado $(a, b)$, donde $a$ es el número del dado rojo y $b$ el del dado azul. El primer número se puede elegir de $6$ formas y el segundo de $6$ formas, por lo que el espacio muestral tiene $6 \cdot 6 = 36$ elementos. Los pares $(1, 2)$ y $(2, 1)$ son resultados distintos, ya que en el primer caso el $2$ aparece en el dado azul y en el segundo en el rojo.

::grafico{punti="1,1;1,2;1,3;1,4;1,5;1,6;2,1;2,2;2,3;2,4;2,5;2,6;3,1;3,2;3,3;3,4;3,5;3,6;4,1;4,2;4,3;4,4;4,5;4,6;5,1;5,2;5,3;5,4;5,5;5,6;6,1;6,2;6,3;6,4;6,5;6,6" f="7-x" xmin=0 xmax=7 ymin=0 ymax=7 uguale=1 nomi="a,b" titolo="Los $36$ resultados del lanzamiento de dos dados representados como puntos $(a, b)$ del plano. Los $6$ puntos de la recta $a + b = 7$ corresponden a los resultados cuya suma es $7$"}

:::

:::definizione{#eventi titolo="Sucesos"}
Un **suceso** es un subconjunto del espacio muestral. Se dice que un suceso ocurre cuando el resultado del experimento pertenece a ese subconjunto. Al lanzar un dado, el suceso «sale un número par» es $A = \{ 2, 4, 6 \}$ y ocurre si sale $2$, $4$ o $6$.

- Un suceso formado por un solo resultado se llama **suceso elemental**, por ejemplo, $\{ 5 \}$.
- El espacio muestral $\Omega$ es el **suceso seguro**, porque siempre ocurre.
- El conjunto vacío $\varnothing$ es el **suceso imposible**, porque nunca ocurre. Al lanzar un dado, «sale $7$» es el suceso imposible.

Expresar los sucesos como conjuntos permite usar las operaciones entre conjuntos para describir sucesos compuestos, como «sale un número par *o* mayor que $4$».
:::

## Operaciones con sucesos

:::definizione{#operazioni-eventi titolo="Unión, intersección y suceso contrario"}
Sean $A$ y $B$ dos sucesos del mismo espacio muestral $\Omega$.

- La **unión** $A \cup B$ es el suceso que ocurre cuando se da *al menos uno* de los dos sucesos. Corresponde a la disyunción «o».
- La **intersección** $A \cap B$ es el suceso que ocurre cuando se dan *ambos* sucesos. Corresponde a la conjunción «y».
- El **suceso contrario** de $A$, que se representa por $\overline{A}$, es el conjunto de los resultados de $\Omega$ que no pertenecen a $A$. Ocurre exactamente cuando no ocurre $A$.

Al lanzar un dado, sean $A = \{ 2, 4, 6 \}$ el suceso «sale un número par» y $B = \{ 5, 6 \}$ el suceso «sale un número mayor que $4$». Entonces
$$
A \cup B = \{ 2, 4, 5, 6 \} ,
\qquad
A \cap B = \{ 6 \} ,
\qquad
\overline{A} = \{ 1, 3, 5 \} .
$$

::venn{zone="a,ab,b" nomi="A,B" universo=1 ambiente="Ω" elementi="a:2,4;ab:6;b:5;u:1,3" titolo="La unión $A \cup B$ es la región coloreada y contiene los resultados que pertenecen al menos a uno de los dos sucesos, es decir, $2$, $4$, $5$ y $6$"}

:::

:::esempio{titolo="Intersección y suceso contrario en el diagrama de Venn"}
Para los mismos sucesos $A = \{ 2, 4, 6 \}$ y $B = \{ 5, 6 \}$, la intersección es la región común a los dos círculos y contiene un único resultado, el $6$. El suceso contrario de $A$ abarca todo lo que queda fuera del círculo de $A$, así que contiene $1$, $3$ y $5$.

::venn{zone="ab" nomi="A,B" universo=1 ambiente="Ω" elementi="a:2,4;ab:6;b:5;u:1,3" titolo="La intersección $A \cap B = \{ 6 \}$ es la región común a los dos sucesos"}

::venn{zone="b,u" nomi="A,B" universo=1 ambiente="Ω" elementi="a:2,4;ab:6;b:5;u:1,3" titolo="El suceso contrario $\overline{A} = \{ 1, 3, 5 \}$ es la parte de $\Omega$ exterior a $A$"}

Un suceso y su contrario no tienen resultados en común y juntos forman todo el espacio muestral, por lo que
$$
A \cap \overline{A} = \varnothing ,
\qquad
A \cup \overline{A} = \Omega .
$$
:::

:::definizione{#eventi-incompatibili titolo="Sucesos incompatibles"}
Dos sucesos $A$ y $B$ se llaman **incompatibles** si no pueden ocurrir a la vez, es decir, si
$$
A \cap B = \varnothing .
$$
En caso contrario, se llaman compatibles. Al lanzar un dado, los sucesos $A = \{ 1, 2 \}$, «sale un número menor que $3$», y $B = \{ 5, 6 \}$, «sale un número mayor que $4$», son incompatibles. Los sucesos «sale un número par» y «sale un múltiplo de $3$» son compatibles, porque tienen en común el resultado $6$. Un suceso y su contrario siempre son incompatibles. Si dos sucesos son incompatibles, la probabilidad de su unión se calcula con una simple suma, como veremos en la regla de la suma.

::venn{tipo="disgiunti" zone="a,b" nomi="A,B" universo=1 ambiente="Ω" elementi="a:1,2;b:5,6;u:3,4" titolo="Los sucesos $A = \{ 1, 2 \}$ y $B = \{ 5, 6 \}$ son incompatibles, porque los dos conjuntos no tienen resultados en común"}

:::

## Definiciones de probabilidad

:::definizione{#probabilita-classica titolo="Definición clásica"}
La probabilidad de un suceso es un número entre $0$ y $1$ que mide la posibilidad de que ocurra. La primera definición se aplica cuando el espacio muestral es finito y los resultados son **equiprobables**, es decir, todos tienen la misma posibilidad de darse, como las caras de un dado equilibrado. En este caso, la probabilidad de un suceso $E$ es el cociente entre el número de casos favorables y el número de casos posibles.
$$
P(E) = \frac{\text{número de casos favorables a } E}{\text{número de casos posibles}} .
$$
Al lanzar un dado equilibrado, el suceso «sale un número par» tiene $3$ casos favorables de $6$ posibles, así que $P(\text{par}) = \dfrac{3}{6} = \dfrac{1}{2}$. Al lanzar dos dados, la suma $7$ se obtiene con los $6$ pares $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$, $(6, 1)$, por lo que $P(\text{suma } 7) = \dfrac{6}{36} = \dfrac{1}{6}$.

De la definición se deduce que $0 \leq P(E) \leq 1$, porque el número de casos favorables no puede superar el de casos posibles. El suceso imposible tiene probabilidad $0$ y el suceso seguro tiene probabilidad $1$.
:::

:::attenzione
La definición clásica se aplica *solo* a resultados equiprobables. Al lanzar dos dados, las sumas posibles son los once números del $2$ al $12$, pero la probabilidad de que la suma sea $2$ es distinta de $\dfrac{1}{11}$. En efecto, la suma $2$ solo se obtiene con el par $(1, 1)$, por lo que $P(\text{suma } 2) = \dfrac{1}{36}$, mientras que la suma $7$ tiene probabilidad $\dfrac{6}{36}$. Los resultados equiprobables son los $36$ pares ordenados y los casos se cuentan a partir de ellos.
:::

:::definizione{#probabilita-frequentista titolo="Definición frecuentista"}
En muchos experimentos los resultados no son equiprobables. Por ejemplo, al lanzar una chincheta sobre la mesa, puede caer con la punta hacia arriba o de lado, y no hay motivo para pensar que los dos resultados tengan la misma probabilidad. En estos casos se repite el experimento muchas veces en las mismas condiciones. Si en $n$ pruebas el suceso $E$ ocurre $k$ veces, la **frecuencia relativa** de $E$ es
$$
f(E) = \frac{k}{n} .
$$
La **ley empírica del azar** establece que, cuando $n$ es grande, la frecuencia relativa toma valores próximos a la probabilidad del suceso y que, por lo general, la aproximación mejora a medida que aumenta $n$. La **definición frecuentista** toma como probabilidad de $E$ la frecuencia relativa calculada a partir de un gran número de pruebas. Por ejemplo, si se lanza una chincheta $500$ veces y cae con la punta hacia arriba $310$ veces, se estima que
$$
P(\text{punta hacia arriba}) \approx \frac{310}{500} = 0{,}62 .
$$
Esta definición se usa con sucesos que pueden repetirse, por ejemplo, para calcular el porcentaje de piezas defectuosas que produce una máquina.
:::

:::definizione{#probabilita-soggettiva titolo="Definición subjetiva"}
Algunos sucesos no se pueden repetir, como la victoria de un equipo en un partido concreto. La **definición subjetiva** mide mediante una apuesta el grado de confianza que tiene una persona en que ocurra el suceso. La probabilidad de $E$ es el cociente entre la cantidad $S$ que la persona está dispuesta a pagar y la cantidad $V$ que recibe si ocurre el suceso.
$$
P(E) = \frac{S}{V} .
$$
La apuesta debe ser **coherente**, es decir, la persona debe estar dispuesta a aceptarla también si se invierten los papeles y le toca recibir $S$ y pagar $V$. Si Luca está dispuesto a pagar $3$ euros para recibir $5$ euros en caso de que gane su equipo, para él la probabilidad de victoria es $\dfrac{3}{5}$.
:::

## Enfoque axiomático

:::definizione{#assiomi-probabilita titolo="Axiomas de la probabilidad"}
Las tres definiciones anteriores comparten algunas propiedades. El **enfoque axiomático** toma estas propiedades como punto de partida y llama probabilidad a toda función que las cumpla. Sea $\Omega$ un espacio muestral finito. Una **probabilidad** es una función $P$ que asigna a cada suceso $E$ un número real $P(E)$ de modo que se cumplan los tres axiomas siguientes.

1. $P(E) \geq 0$ para todo suceso $E$.
2. $P(\Omega) = 1$.
3. Si $A$ y $B$ son incompatibles, entonces $P(A \cup B) = P(A) + P(B)$.

Para un espacio finito basta con asignar a cada resultado un número no negativo de modo que la suma de todos los números sea $1$. La probabilidad de un suceso es entonces la suma de las probabilidades de sus resultados. La definición clásica corresponde al caso en el que todos los resultados tienen la misma probabilidad $\dfrac{1}{n}$, donde $n$ es el número de resultados.
:::

:::esempio{titolo="Un dado trucado"}
Un dado está trucado de modo que la cara $6$ sale con probabilidad $\dfrac{1}{4}$, mientras que las otras cinco caras son equiprobables. Por los axiomas segundo y tercero, la suma de las probabilidades de las seis caras es $1$, así que las cinco caras del $1$ al $5$ tienen en conjunto una probabilidad de $1 - \dfrac{1}{4} = \dfrac{3}{4}$ y cada una tiene una probabilidad de
$$
\frac{3}{4} \cdot \frac{1}{5} = \frac{3}{20} .
$$
La probabilidad de que salga un número par es la suma de las probabilidades de las caras $2$, $4$ y $6$.
$$
P(\text{par}) = \frac{3}{20} + \frac{3}{20} + \frac{1}{4} = \frac{3 + 3 + 5}{20} = \frac{11}{20} .
$$
En este caso no se puede aplicar la definición clásica, porque los resultados no son equiprobables, pero los axiomas permiten calcular la probabilidad de cualquier suceso.
:::

::::teorema{#evento-contrario titolo="Probabilidad del suceso contrario"}
Para todo suceso $E$ se cumple que
$$
P\left( \overline{E} \right) = 1 - P(E) .
$$
Este teorema resulta útil cuando es más sencillo contar los casos favorables al suceso contrario. Por ejemplo, al lanzar tres monedas, el suceso «sale al menos una cara» comprende siete resultados, mientras que su contrario, «salen tres cruces», solo contiene $CCC$. Hay $2^3 = 8$ resultados y son equiprobables, así que
$$
P(\text{al menos una cara}) = 1 - P(CCC) = 1 - \frac{1}{8} = \frac{7}{8} .
$$

:::dimostrazione
La idea es expresar el suceso seguro como unión de dos sucesos incompatibles. Los sucesos $E$ y $\overline{E}$ son incompatibles y su unión es $\Omega$. Por el tercer axioma se tiene entonces $P(\Omega) = P(E) + P\left( \overline{E} \right)$. Por el segundo axioma, $P(\Omega) = 1$, por lo que
$$
P(E) + P\left( \overline{E} \right) = 1 ,
$$
de donde se deduce lo que se quería demostrar.
:::
::::

::::teorema{#proprieta-probabilita titolo="Consecuencias de los axiomas"}
Para toda probabilidad $P$ se cumplen las siguientes propiedades.

- $P(\varnothing) = 0$.
- Si $A \subseteq B$, entonces $P(A) \leq P(B)$.
- $0 \leq P(E) \leq 1$ para todo suceso $E$.

La segunda propiedad indica que, si un suceso contiene a otro, su probabilidad es mayor o igual que la de este. Por ejemplo, al lanzar un dado, el suceso «sale $6$» está contenido en el suceso «sale un número par» y, en efecto, $\dfrac{1}{6} \leq \dfrac{1}{2}$.

:::dimostrazione
El conjunto vacío es el contrario del suceso seguro, así que, por el teorema del suceso contrario, $P(\varnothing) = 1 - P(\Omega) = 1 - 1 = 0$.

Sea $A \subseteq B$. El suceso $B$ es la unión de $A$ y de $B \cap \overline{A}$, que reúne los resultados de $B$ que no pertenecen a $A$. Los dos sucesos son incompatibles, por lo que, según el tercer axioma,
$$
P(B) = P(A) + P\left( B \cap \overline{A} \right) .
$$
El segundo sumando es mayor o igual que $0$ por el primer axioma, así que $P(B) \geq P(A)$.

Por último, todo suceso $E$ está contenido en $\Omega$. Por la propiedad que acabamos de demostrar se tiene $P(E) \leq P(\Omega) = 1$, y por el primer axioma, $P(E) \geq 0$.
:::
::::

## Regla de la suma

:::teorema{#somma-incompatibili titolo="Suma de sucesos incompatibles"}
Si $E_1, E_2, \ldots, E_n$ son sucesos incompatibles dos a dos, es decir, si ningún par de ellos tiene resultados en común, entonces
$$
P(E_1 \cup E_2 \cup \ldots \cup E_n) = P(E_1) + P(E_2) + \ldots + P(E_n) .
$$
Para $n = 2$ se trata del tercer axioma. Para $n$ sucesos se obtiene aplicando el tercer axioma varias veces y añadiendo un suceso cada vez. La regla resulta útil cuando un suceso se divide en casos que se excluyen mutuamente. Por ejemplo, al lanzar dos dados, la suma es menor que $5$ si es $2$, $3$ o $4$. Los tres casos son incompatibles y tienen $1$, $2$ y $3$ pares favorables, respectivamente, por lo que
$$
P(\text{suma} < 5) = \frac{1}{36} + \frac{2}{36} + \frac{3}{36} = \frac{6}{36} = \frac{1}{6} .
$$
:::

::::teorema{#teorema-somma titolo="Regla de la suma para sucesos cualesquiera"}
Para dos sucesos cualesquiera $A$ y $B$ se cumple que
$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) .
$$
En la suma $P(A) + P(B)$, los resultados de la intersección se cuentan dos veces, una en $A$ y otra en $B$, y la fórmula los resta una vez. Si $A$ y $B$ son incompatibles, se tiene $P(A \cap B) = 0$ y se recupera la regla de la suma para sucesos incompatibles.

::venn{zone="a,ab,b" nomi="A,B" universo=1 ambiente="Ω" elementi="a:A ∩ B̅;ab:A ∩ B;b:A̅ ∩ B" titolo="La unión $A \cup B$ está formada por tres partes incompatibles, los resultados que solo pertenecen a $A$, los comunes y los que solo pertenecen a $B$"}

:::dimostrazione
La idea es dividir la unión en tres partes incompatibles, como en el diagrama de Venn. Se tiene
$$
A \cup B = \left( A \cap \overline{B} \right) \cup (A \cap B) \cup \left( \overline{A} \cap B \right) ,
$$
y las tres partes son incompatibles dos a dos. Por la regla de la suma para sucesos incompatibles,
$$
P(A \cup B) = P\left( A \cap \overline{B} \right) + P(A \cap B) + P\left( \overline{A} \cap B \right) .
$$
El suceso $A$ es la unión de las dos partes incompatibles $A \cap \overline{B}$ y $A \cap B$, por lo que $P\left( A \cap \overline{B} \right) = P(A) - P(A \cap B)$. Del mismo modo, $P\left( \overline{A} \cap B \right) = P(B) - P(A \cap B)$. Al sustituir las dos expresiones se obtiene
$$
\begin{aligned}
P(A \cup B) &= P(A) - P(A \cap B) + P(A \cap B) + P(B) - P(A \cap B) \\[6pt]
&= P(A) + P(B) - P(A \cap B) .
\end{aligned}
$$
:::
::::

:::esempio{titolo="Un rey o una carta de oros"}
Se extrae una carta de una baraja napolitana de $40$ cartas, con cuatro palos (copas, oros, bastos y espadas) de $10$ cartas cada uno. Sean $A$ el suceso «sale un rey» y $B$ el suceso «sale una carta de oros». Hay $4$ reyes y $10$ cartas de oros, y el rey de oros pertenece a ambos sucesos. Por la regla de la suma,
$$
P(A \cup B) = \frac{4}{40} + \frac{10}{40} - \frac{1}{40} = \frac{13}{40} .
$$
El recuento directo da el mismo resultado. Las cartas favorables son los $3$ reyes que no son de oros, el rey de oros y las $9$ cartas de oros que no son el rey, es decir, $13$ cartas.

::venn{zone="a,ab,b" nomi="A,B" elementi="a:3;ab:1;b:9" titolo="Los conjuntos A y B representan los reyes y los oros, respectivamente. En la baraja de $40$ cartas hay $3$ reyes que no son de oros, el rey de oros y $9$ cartas de oros distintas del rey, así que hay $13$ cartas favorables a la unión"}

:::

:::osservazione{#somma-tre-eventi titolo="Regla de la suma para tres sucesos"}
Para tres sucesos $A$, $B$ y $C$ el razonamiento es similar. Se suman las tres probabilidades, se restan las de las tres intersecciones dos a dos y se añade la de la intersección de los tres sucesos, que de otro modo no se contaría.
$$
P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C) .
$$
Se elige al azar un número del $1$ al $30$ y se calcula la probabilidad de que sea divisible por $2$, por $3$ o por $5$. De $2$ hay $15$ múltiplos, de $3$ hay $10$ y de $5$ hay $6$. Los múltiplos comunes a cada par de números son los múltiplos de $6$, de $10$ y de $15$, es decir, $5$, $3$ y $2$ números, respectivamente. El número de múltiplos de $30$ es $1$. Por tanto,
$$
P = \frac{15 + 10 + 6 - 5 - 3 - 2 + 1}{30} = \frac{22}{30} = \frac{11}{15} .
$$

::venn{tipo="tre" zone="a,b,c,ab,ac,bc,abc" nomi="M₂,M₃,M₅" elementi="a:8;b:4;c:2;ab:4;ac:2;bc:1;abc:1" titolo="Entre los números del $1$ al $30$, M₂, M₃ y M₅ agrupan los múltiplos de $2$, de $3$ y de $5$, respectivamente. En cada región se indica el número de sus elementos y la suma de las siete regiones coloreadas es $22$"}

:::

## Probabilidad condicionada y regla del producto

:::definizione{#probabilita-condizionata titolo="Probabilidad condicionada"}
A menudo se dispone de información parcial sobre el resultado de un experimento. Se lanza un dado y se sabe que ha salido un número par, de modo que los resultados posibles se reducen a $2$, $4$ y $6$. La probabilidad de un suceso $A$ calculada sabiendo que ha ocurrido el suceso $B$ se llama **probabilidad condicionada** de $A$ dado $B$, se representa por $P(A \mid B)$ y, si $P(B) > 0$, se define como
$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)} .
$$
El suceso $B$ se convierte en el nuevo espacio muestral y de $A$ solo cuenta la parte contenida en $B$. Sean $A = \{ 4, 5, 6 \}$ el suceso «sale un número mayor que $3$» y $B = \{ 2, 4, 6 \}$ el suceso «sale un número par». Se tiene $A \cap B = \{ 4, 6 \}$, por lo que
$$
P(A \mid B) = \frac{\frac{2}{6}}{\frac{3}{6}} = \frac{2}{3} .
$$
Sin esa información, la probabilidad de $A$ es $\dfrac{1}{2}$, mientras que, si se sabe que el número es par, la probabilidad de $A$ es $\dfrac{2}{3}$.

::venn{zone="ab" nomi="A,B" universo=1 ambiente="Ω" elementi="a:5;ab:4,6;b:2;u:1,3" titolo="Si se sabe que ha ocurrido $B$, los resultados posibles son los $3$ de $B$ y los favorables a $A$ son los $2$ de la intersección, por lo que $P(A \mid B) = \dfrac{2}{3}$"}

:::

:::osservazione{#condizionata-equiprobabili titolo="Probabilidad condicionada con resultados equiprobables"}
Cuando los resultados son equiprobables, la probabilidad condicionada se puede calcular contando los casos. Al multiplicar el numerador y el denominador por el número de resultados de $\Omega$, se obtiene
$$
P(A \mid B) = \frac{\text{número de resultados de } A \cap B}{\text{número de resultados de } B} .
$$
En una clase de $30$ estudiantes hay $16$ chicas y $14$ chicos. Llevan gafas $6$ chicas y $4$ chicos. Se elige al azar a un estudiante. Si se sabe que es una chica, la probabilidad de que lleve gafas es $\dfrac{6}{16} = \dfrac{3}{8}$, porque hay $16$ chicas y $6$ de ellas llevan gafas.

| | Con gafas | Sin gafas | Total |
| --- | --- | --- | --- |
| Chicas | $6$ | $10$ | $16$ |
| Chicos | $4$ | $10$ | $14$ |
| Total | $10$ | $20$ | $30$ |
:::

:::attenzione
En general, $P(A \mid B)$ es distinta de $P(B \mid A)$. En la clase anterior, sea $A$ el suceso «el estudiante lleva gafas» y $B$ el suceso «el estudiante es una chica». Entonces
$$
P(A \mid B) = \frac{6}{16} = \frac{3}{8} ,
\qquad
P(B \mid A) = \frac{6}{10} = \frac{3}{5} ,
$$
porque en el primer caso se divide por el número de chicas y en el segundo por el número de estudiantes que llevan gafas.
:::

:::teorema{#teorema-prodotto titolo="Regla del producto"}
Sean $A$ y $B$ dos sucesos con $P(A) > 0$. Entonces
$$
P(A \cap B) = P(A) \cdot P(B \mid A) .
$$
La fórmula se deduce al multiplicar por $P(A)$ ambos miembros de la definición $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)}$. Sirve para calcular la probabilidad de que dos sucesos ocurran uno tras otro cuando la probabilidad del segundo depende del primero. Para tres sucesos, si $P(A \cap B) > 0$, la fórmula se convierte en
$$
P(A \cap B \cap C) = P(A) \cdot P(B \mid A) \cdot P(C \mid A \cap B) .
$$
Una urna contiene $3$ bolas rojas y $2$ azules. Se extraen dos sin devolver la primera a la urna. Sean $R_1$ y $R_2$ los sucesos «la primera es roja» y «la segunda es roja». Se tiene $P(R_1) = \dfrac{3}{5}$. Si la primera es roja, quedan $2$ rojas de un total de $4$ bolas, así que $P(R_2 \mid R_1) = \dfrac{2}{4}$. Por la regla del producto,
$$
P(R_1 \cap R_2) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10} .
$$
:::

:::esempio{titolo="El diagrama de árbol"}
Las extracciones sucesivas se representan mediante un **diagrama de árbol**. En cada rama se indica la probabilidad de un resultado, calculada sabiendo lo que ha ocurrido en las ramas anteriores. Por la regla del producto, la probabilidad de un recorrido completo es el producto de las probabilidades de sus ramas. Para la urna con $3$ bolas rojas (R) y $2$ azules (B, del italiano «blu»), en dos extracciones sin reemplazamiento, se obtiene
$$
P(RR) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10} ,
\quad
P(RB) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10} ,
\quad
P(BR) = \frac{2}{5} \cdot \frac{3}{4} = \frac{3}{10} ,
\quad
P(BB) = \frac{2}{5} \cdot \frac{1}{4} = \frac{1}{10} .
$$
Los cuatro recorridos son incompatibles y la suma de sus probabilidades es $1$. La probabilidad de extraer una bola roja y una azul, en cualquier orden, es por tanto $P(RB) + P(BR) = \dfrac{3}{5}$.

::grafico{assi=0 uguale=1 linee="0,0 3,1.6;0,0 3,-1.6;3,1.6 6,2.4;3,1.6 6,0.8;3,-1.6 6,-0.8;3,-1.6 6,-2.4" punti="0,0,pieno;3,1.6,pieno;3,-1.6,pieno;6,2.4,pieno;6,0.8,pieno;6,-0.8,pieno;6,-2.4,pieno" etichette="3.1,1.95,R;3.1,-1.25,B;6.2,2.4,RR;6.2,0.8,RB;6.2,-0.8,BR;6.2,-2.4,BB;1.2,1.15,⅗;1.2,-1.25,⅖;4.4,2.35,½;4.4,0.85,½;4.4,-0.85,¾;4.4,-2.35,¼" xmin=-0.5 xmax=7.5 ymin=-3 ymax=3 titolo="Dos extracciones sin reemplazamiento de una urna con $3$ bolas rojas y $2$ azules. En las ramas del segundo nivel se indican las probabilidades condicionadas, calculadas con las $4$ bolas restantes"}

:::

## Sucesos independientes

:::definizione{#eventi-indipendenti titolo="Sucesos independientes"}
Puede ocurrir que saber que ha ocurrido $B$ no cambie la probabilidad de $A$. Dos sucesos $A$ y $B$ se llaman **independientes** si
$$
P(A \cap B) = P(A) \cdot P(B) .
$$
Si $P(B) > 0$, esta condición equivale a $P(A \mid B) = P(A)$, ya que basta con dividir por $P(B)$ ambos miembros. Dos sucesos que no son independientes se llaman **dependientes**.

Al lanzar un dado, sean $A = \{ 2, 4, 6 \}$ y $B = \{ 1, 2 \}$. Se tiene $A \cap B = \{ 2 \}$ y
$$
P(A \cap B) = \frac{1}{6} ,
\qquad
P(A) \cdot P(B) = \frac{1}{2} \cdot \frac{1}{3} = \frac{1}{6} ,
$$
por lo que $A$ y $B$ son **independientes**. En cambio, para $C = \{ 1, 2, 3 \}$ se tiene $A \cap C = \{ 2 \}$ y $P(A) \cdot P(C) = \dfrac{1}{4}$, valor distinto de $\dfrac{1}{6}$, por lo que $A$ y $C$ son dependientes.
:::

:::osservazione{#prove-indipendenti titolo="Pruebas independientes"}
La independencia se comprueba mediante la definición o se supone cuando los sucesos se refieren a experimentos que no se influyen entre sí, como distintos lanzamientos de una moneda o de un dado, extracciones con reemplazamiento o tiros de distintas personas. En estos casos, la probabilidad de que ocurran todos los sucesos es el producto de sus probabilidades. Tres sucesos $A$, $B$ y $C$ se llaman independientes si cada par está formado por sucesos independientes y, además,
$$
P(A \cap B \cap C) = P(A) \cdot P(B) \cdot P(C) .
$$
Por ejemplo, la probabilidad de obtener tres caras en tres lanzamientos de una moneda equilibrada es $\dfrac{1}{2} \cdot \dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{8}$.
:::

::::teorema{#indipendenza-contrari titolo="Independencia de los sucesos contrarios"}
Si $A$ y $B$ son independientes, también lo son $A$ y $\overline{B}$, $\overline{A}$ y $B$, y $\overline{A}$ y $\overline{B}$.

El teorema es útil en problemas del tipo «al menos uno». Tres arqueros aciertan en la diana, de forma independiente, con probabilidades $\dfrac{1}{2}$, $\dfrac{2}{3}$ y $\dfrac{3}{4}$. Por el teorema, los tres fallos también son independientes y sus probabilidades son $\dfrac{1}{2}$, $\dfrac{1}{3}$ y $\dfrac{1}{4}$. La diana queda intacta si fallan los tres, por lo que
$$
P(\text{al menos un acierto}) = 1 - \frac{1}{2} \cdot \frac{1}{3} \cdot \frac{1}{4} = 1 - \frac{1}{24} = \frac{23}{24} .
$$

:::dimostrazione
Demostraremos el primer caso. Los demás se deducen aplicándolo varias veces. El suceso $A$ es la unión de los dos sucesos incompatibles $A \cap B$ y $A \cap \overline{B}$, así que
$$
P\left( A \cap \overline{B} \right) = P(A) - P(A \cap B) .
$$
Como $A$ y $B$ son independientes, se tiene $P(A \cap B) = P(A) \cdot P(B)$, por lo que
$$
P\left( A \cap \overline{B} \right) = P(A) - P(A) \cdot P(B) = P(A) \cdot \big( 1 - P(B) \big) = P(A) \cdot P\left( \overline{B} \right) ,
$$
donde en el último paso se ha usado el teorema del suceso contrario. Por tanto, $A$ y $\overline{B}$ son independientes.
:::
::::

:::attenzione
La incompatibilidad y la independencia de sucesos son conceptos distintos. Si $A$ y $B$ son incompatibles y tienen probabilidad positiva, entonces $P(A \cap B) = 0$, mientras que $P(A) \cdot P(B) > 0$, por lo que $A$ y $B$ son *dependientes*. Al lanzar un dado, los sucesos «sale $1$» y «sale $2$» son incompatibles. Si se sabe que ha salido $1$, la probabilidad de que haya salido $2$ es $0$, mientras que sin esa información es $\dfrac{1}{6}$.
:::

:::esempio{titolo="Al menos un seis en cuatro lanzamientos"}
Se lanza un dado cuatro veces y se calcula la probabilidad de obtener al menos un $6$. El suceso contrario es «no sale ningún $6$ en los cuatro lanzamientos». En cada lanzamiento, la probabilidad de no obtener un $6$ es $\dfrac{5}{6}$ y los lanzamientos son independientes, así que
$$
P(\text{ningún } 6) = \left( \frac{5}{6} \right)^4 = \frac{625}{1296} ,
\qquad
P(\text{al menos un } 6) = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 0{,}518 .
$$
La probabilidad es ligeramente superior a $\dfrac{1}{2}$.
:::

## Extracciones y cálculo combinatorio

:::richiamo{titolo="Combinaciones sin repetición"}
El número de subconjuntos de $k$ elementos de un conjunto de $n$ elementos, con $0 \leq k \leq n$, es
$$
C_{n,k} = \binom{n}{k} = \frac{n!}{k!\,(n - k)!} .
$$
:::

:::teorema{#estrazioni-senza-reimmissione titolo="Extracciones sin reemplazamiento"}
Una urna contiene $N$ bolas, de las cuales $r$ son rojas y $N - r$ azules. Se extraen $n$ sin reemplazamiento, es decir, sin devolver a la urna las bolas extraídas. La probabilidad de extraer exactamente $k$ bolas rojas es
$$
P = \frac{\dbinom{r}{k} \dbinom{N - r}{n - k}}{\dbinom{N}{n}} .
$$
Extraer $n$ bolas una tras otra sin reemplazamiento equivale a extraerlas todas a la vez, por lo que los casos posibles son los grupos de $n$ bolas, es decir, $\dbinom{N}{n}$, y son equiprobables. Los casos favorables se obtienen eligiendo $k$ bolas de las $r$ rojas y $n - k$ de las $N - r$ azules. Por el principio fundamental del recuento, su número es el producto de los dos coeficientes binomiales.

Una urna contiene $6$ bolas rojas y $4$ azules y se extraen $3$. La probabilidad de obtener $2$ rojas y $1$ azul es
$$
P = \frac{\dbinom{6}{2} \dbinom{4}{1}}{\dbinom{10}{3}} = \frac{15 \cdot 4}{120} = \frac{1}{2} .
$$
:::

:::esempio{titolo="El mismo resultado con la regla del producto"}
En la urna con $6$ bolas rojas y $4$ azules, la probabilidad de obtener la secuencia ordenada roja, roja, azul es
$$
\frac{6}{10} \cdot \frac{5}{9} \cdot \frac{4}{8} = \frac{120}{720} = \frac{1}{6} .
$$
Las secuencias con $2$ bolas rojas y $1$ azul son $RRB$, $RBR$ y $BRR$, es decir, hay tantas secuencias como posiciones posibles para la bola azul. Cada una tiene probabilidad $\dfrac{1}{6}$, porque en los tres productos solo cambia el orden de los numeradores. Las tres secuencias son incompatibles, así que la probabilidad buscada es $3 \cdot \dfrac{1}{6} = \dfrac{1}{2}$, igual que con las combinaciones.
:::

:::teorema{#estrazioni-con-reimmissione titolo="Extracciones con reemplazamiento"}
Si después de cada extracción se devuelve la bola a la urna, la composición de la urna se mantiene y las extracciones son independientes. Con $r$ bolas rojas de un total de $N$, en cada extracción la probabilidad de obtener una bola roja es $\dfrac{r}{N}$ y la probabilidad de una secuencia concreta es el producto de las probabilidades de sus resultados.

En la urna con $6$ bolas rojas y $4$ azules se realizan $3$ extracciones con reemplazamiento. La secuencia $RRB$ tiene probabilidad $\dfrac{6}{10} \cdot \dfrac{6}{10} \cdot \dfrac{4}{10} = \dfrac{18}{125}$ y lo mismo ocurre con $RBR$ y $BRR$. Por tanto, la probabilidad de obtener exactamente $2$ bolas rojas es
$$
3 \cdot \frac{18}{125} = \frac{54}{125} .
$$
El resultado es distinto del obtenido sin reemplazamiento, ya que en las extracciones sin reemplazamiento la composición de la urna cambia en cada extracción.
:::

:::esempio{titolo="Cartas y dados"}
De una baraja napolitana de $40$ cartas se extraen $2$ a la vez. Hay $4$ ases y $36$ cartas que no son ases. La probabilidad de no extraer ningún as es $\dbinom{36}{2} \Big/ \dbinom{40}{2}$, así que, por el teorema del suceso contrario,
$$
P(\text{al menos un as}) = 1 - \frac{\dbinom{36}{2}}{\dbinom{40}{2}} = 1 - \frac{630}{780} = \frac{150}{780} = \frac{5}{26} .
$$
Se lanzan tres dados y se calcula la probabilidad de que los tres números sean distintos entre sí. Los casos posibles son las ternas ordenadas, es decir, $6^3 = 216$, y los favorables son las variaciones sin repetición de $6$ números tomados de $3$ en $3$, es decir, $D_{6,3} = 6 \cdot 5 \cdot 4 = 120$. Por tanto,
$$
P(\text{números distintos}) = \frac{120}{216} = \frac{5}{9} .
$$
:::

## Probabilidad total y teorema de Bayes

:::definizione{#partizione titolo="Partición del espacio muestral"}
Los sucesos $B_1, B_2, \ldots, B_n$ forman una **partición** de $\Omega$ si tienen probabilidad positiva, son incompatibles dos a dos y su unión es $\Omega$. Por tanto, cada vez que se realiza el experimento ocurre uno y solo uno de ellos. Al lanzar un dado, los sucesos $\{ 1, 2 \}$, $\{ 3, 4 \}$ y $\{ 5, 6 \}$ forman una partición. Un suceso $B$ con $0 < P(B) < 1$ y su contrario $\overline{B}$ siempre forman una partición.

Las particiones describen los casos en que se divide un problema, como la urna de la que se extrae una bola, la máquina que ha fabricado una pieza o el grupo al que pertenece una persona.
:::

::::teorema{#probabilita-totale titolo="Fórmula de la probabilidad total"}
Sea $B_1, B_2, \ldots, B_n$ una partición de $\Omega$ y sea $A$ un suceso. Entonces
$$
P(A) = P(B_1) \cdot P(A \mid B_1) + P(B_2) \cdot P(A \mid B_2) + \ldots + P(B_n) \cdot P(A \mid B_n) .
$$
La fórmula permite calcular la probabilidad de $A$ caso por caso. Para cada caso $B_i$ se multiplica la probabilidad del caso por la probabilidad de $A$ en ese caso y después se suman los resultados. En el diagrama de árbol esto corresponde a sumar las probabilidades de los recorridos que terminan en $A$.

Una empresa tiene dos máquinas. La máquina $M_1$ fabrica el $60\%$ de las piezas y, de ellas, el $5\%$ son defectuosas. La máquina $M_2$ fabrica el $40\%$ restante y, de esas piezas, el $10\%$ son defectuosas. Se elige una pieza al azar y se representa por $D$ el suceso «la pieza es defectuosa». Los sucesos $M_1$ y $M_2$ forman una partición, por lo que
$$
P(D) = 0{,}6 \cdot 0{,}05 + 0{,}4 \cdot 0{,}1 = 0{,}03 + 0{,}04 = 0{,}07 .
$$

::grafico{assi=0 uguale=1 linee="0,0 3,1.6;0,0 3,-1.6;3,1.6 6,2.4;3,1.6 6,0.8;3,-1.6 6,-0.8;3,-1.6 6,-2.4" punti="0,0,pieno;3,1.6,pieno;3,-1.6,pieno;6,2.4,pieno;6,0.8,pieno;6,-0.8,pieno;6,-2.4,pieno" etichette="3.1,1.95,M₁;3.1,-1.25,M₂;6.2,2.4,D;6.2,0.8,D̅;6.2,-0.8,D;6.2,-2.4,D̅;0.9,1.2,0,6;0.9,-1.3,0,4;4.1,2.4,0,05;4.1,0.8,0,95;4.1,-0.8,0,1;4.1,-2.4,0,9" xmin=-0.5 xmax=7.5 ymin=-3 ymax=3 titolo="Diagrama de árbol del problema de las dos máquinas. Los recorridos que terminan en $D$ tienen probabilidades $0{,}6 \cdot 0{,}05 = 0{,}03$ y $0{,}4 \cdot 0{,}1 = 0{,}04$, y su suma es $P(D) = 0{,}07$"}

:::dimostrazione
La idea es dividir $A$ según los casos de la partición. Como los sucesos $B_i$ son incompatibles y su unión es $\Omega$, se tiene
$$
A = (A \cap B_1) \cup (A \cap B_2) \cup \ldots \cup (A \cap B_n) ,
$$
y los sucesos $A \cap B_i$ son incompatibles dos a dos. Por la regla de la suma para sucesos incompatibles,
$$
P(A) = P(A \cap B_1) + P(A \cap B_2) + \ldots + P(A \cap B_n) .
$$
Cada $B_i$ tiene probabilidad positiva, así que, por la regla del producto, $P(A \cap B_i) = P(B_i) \cdot P(A \mid B_i)$. Al sustituir se obtiene lo que se quería demostrar.
:::
::::

::::teorema{#teorema-bayes titolo="Teorema de Bayes"}
Sea $B_1, B_2, \ldots, B_n$ una partición de $\Omega$ y sea $A$ un suceso con $P(A) > 0$. Entonces, para todo $i$,
$$
P(B_i \mid A) = \frac{P(B_i) \cdot P(A \mid B_i)}{P(B_1) \cdot P(A \mid B_1) + \ldots + P(B_n) \cdot P(A \mid B_n)} .
$$
El teorema responde a la pregunta inversa a la de la probabilidad total. Se sabe que ha ocurrido $A$ y se calcula la probabilidad de cada uno de los casos que podrían haberlo producido. Las probabilidades $P(B_i)$ se llaman probabilidades **a priori**, porque se conocen antes del experimento. Las probabilidades $P(B_i \mid A)$ se llaman probabilidades **a posteriori**.

En el problema de las dos máquinas se encuentra una pieza defectuosa. La probabilidad de que la haya fabricado la máquina $M_1$ es
$$
P(M_1 \mid D) = \frac{0{,}6 \cdot 0{,}05}{0{,}07} = \frac{0{,}03}{0{,}07} = \frac{3}{7} .
$$
Antes del control, la probabilidad de $M_1$ es $0{,}6$, mientras que, si se sabe que la pieza es defectuosa, es $\dfrac{3}{7} \approx 0{,}43$. El valor es menor porque el porcentaje de piezas defectuosas de la máquina $M_1$ es inferior al de la máquina $M_2$.

:::dimostrazione
Por la definición de probabilidad condicionada se tiene $P(B_i \mid A) = \dfrac{P(B_i \cap A)}{P(A)}$. Por la regla del producto, el numerador es $P(B_i) \cdot P(A \mid B_i)$. Por la fórmula de la probabilidad total, el denominador es la suma $P(B_1) \cdot P(A \mid B_1) + \ldots + P(B_n) \cdot P(A \mid B_n)$. Al sustituir las dos expresiones se obtiene lo que se quería demostrar.
:::
::::

:::esempio{titolo="Tres urnas"}
Se lanza un dado. Si sale $1$, se extrae una bola de la urna $U_1$, que contiene $2$ rojas y $2$ azules. Si sale $2$ o $3$, se extrae de la urna $U_2$, con $1$ roja y $3$ azules. Si sale $4$, $5$ o $6$, se extrae de la urna $U_3$, con $3$ rojas y $1$ azul. Las probabilidades a priori de las urnas son $\dfrac{1}{6}$, $\dfrac{2}{6}$ y $\dfrac{3}{6}$. Por la fórmula de la probabilidad total,
$$
P(R) = \frac{1}{6} \cdot \frac{2}{4} + \frac{2}{6} \cdot \frac{1}{4} + \frac{3}{6} \cdot \frac{3}{4} = \frac{2 + 2 + 9}{24} = \frac{13}{24} .
$$
Si se sabe que la bola extraída es roja, por el teorema de Bayes la probabilidad de que proceda de la urna $U_3$ es
$$
P(U_3 \mid R) = \frac{\frac{9}{24}}{\frac{13}{24}} = \frac{9}{13} .
$$
:::

## Pruebas repetidas y esquema de Bernoulli

::::teorema{#schema-bernoulli titolo="Esquema de pruebas repetidas"}
Un experimento con solo dos resultados, llamados **éxito** y **fracaso**, se repite $n$ veces de modo que las pruebas sean independientes y en cada prueba el éxito tenga la misma probabilidad $p$. La probabilidad de obtener exactamente $k$ éxitos, con $0 \leq k \leq n$, es
$$
P(k \text{ éxitos en } n) = \binom{n}{k} \, p^k \, (1 - p)^{n - k} .
$$
Este modelo se llama **esquema de Bernoulli**. Se lanza un dado $4$ veces y se considera un éxito que salga el $6$, por lo que $p = \dfrac{1}{6}$. La probabilidad de que salga exactamente dos veces el $6$ es
$$
\binom{4}{2} \left( \frac{1}{6} \right)^2 \left( \frac{5}{6} \right)^2 = 6 \cdot \frac{1}{36} \cdot \frac{25}{36} = \frac{150}{1296} = \frac{25}{216} .
$$

:::dimostrazione
La idea es contar las secuencias de resultados con $k$ éxitos y calcular la probabilidad de cada una. Una secuencia concreta con $k$ éxitos y $n - k$ fracasos, por ejemplo, con los éxitos en las primeras $k$ pruebas, tiene probabilidad $p^k (1 - p)^{n - k}$, porque las pruebas son independientes y la probabilidad de fracaso es $1 - p$ por el teorema del suceso contrario. Cualquier otra secuencia con $k$ éxitos tiene la misma probabilidad, ya que contiene los mismos factores en distinto orden.

Una secuencia con $k$ éxitos queda determinada por las posiciones de los éxitos, es decir, por un subconjunto de $k$ pruebas entre las $n$. Hay, por tanto, $\dbinom{n}{k}$ secuencias y son incompatibles dos a dos. Por la regla de la suma para sucesos incompatibles, la probabilidad buscada es $\dbinom{n}{k} \, p^k (1 - p)^{n - k}$.
:::
::::

:::esempio{titolo="Dos caras en tres lanzamientos"}
Se lanza tres veces una moneda equilibrada. Las secuencias con exactamente dos caras son $TTC$, $TCT$ y $CTT$, es decir, hay $\dbinom{3}{2} = 3$ y cada una tiene probabilidad $\left( \dfrac{1}{2} \right)^3 = \dfrac{1}{8}$. Por tanto, la probabilidad de obtener dos caras es $\dfrac{3}{8}$. La probabilidad de obtener *al menos* dos caras incluye también el caso de tres caras y es $\dfrac{3}{8} + \dfrac{1}{8} = \dfrac{1}{2}$.

::grafico{assi=0 uguale=1 linee="0,0 2,2;0,0 2,-2;2,2 4,3;2,2 4,1;2,-2 4,-1;2,-2 4,-3;4,3 6,3.5;4,3 6,2.5;4,1 6,1.5;4,1 6,0.5;4,-1 6,-0.5;4,-1 6,-1.5;4,-3 6,-2.5;4,-3 6,-3.5" punti="0,0,pieno" etichette="6.2,3.5,TTT;6.2,2.5,TTC;6.2,1.5,TCT;6.2,0.5,TCC;6.2,-0.5,CTT;6.2,-1.5,CTC;6.2,-2.5,CCT;6.2,-3.5,CCC;1.7,2.4,T;1.7,-2.5,C" xmin=-0.5 xmax=8 ymin=-4 ymax=4 titolo="Las $8$ secuencias de tres lanzamientos de una moneda. Cada rama tiene probabilidad $\dfrac{1}{2}$. Las secuencias con dos caras son $TTC$, $TCT$ y $CTT$"}

:::

:::osservazione{#bernoulli-almeno-uno titolo="Probabilidad de al menos un éxito"}
En el esquema de Bernoulli, la probabilidad de no obtener ningún éxito es $\dbinom{n}{0} p^0 (1 - p)^n = (1 - p)^n$. Por el teorema del suceso contrario, la probabilidad de obtener al menos un éxito es
$$
P(\text{al menos un éxito}) = 1 - (1 - p)^n .
$$
Un tirador acierta en la diana con probabilidad $\dfrac{1}{3}$ en cada tiro y realiza $3$ tiros independientes. La probabilidad de acertar al menos una vez es $1 - \left( \dfrac{2}{3} \right)^3 = 1 - \dfrac{8}{27} = \dfrac{19}{27}$. El número de éxitos como variable aleatoria, junto con la distribución binomial, la media y la varianza, se estudia en el tema de probabilidad y distribuciones de 5.º curso.
:::
